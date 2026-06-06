import Image from "next/image";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { Globe, MapPin } from "lucide-react";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";
import { SaveButton } from "@/components/colleges/SaveButton";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency, formatLakhs } from "@/lib/utils";

type DetailPageProps = {
  params: {
    slug: string;
  };
};

export default async function CollegeDetailPage({ params }: DetailPageProps) {
  const session = await getServerSession(authOptions);
  const college = await prisma.college.findUnique({
    where: { slug: params.slug },
    include: {
      fees: true,
      courses: { orderBy: { name: "asc" } },
      placements: { orderBy: { year: "desc" } },
      reviews: { orderBy: { createdAt: "desc" } },
      savedBy: { where: { userId: session?.user?.id ?? "__anonymous__" }, select: { id: true } }
    }
  });

  if (!college) notFound();

  const latestPlacement = college.placements[0];

  return (
    <main>
      <section className="relative min-h-[360px] overflow-hidden bg-ink">
        {college.imageUrl ? (
          <Image src={college.imageUrl} alt={college.name} fill priority sizes="100vw" className="object-cover opacity-45" />
        ) : (
          <div className="absolute inset-0 bg-[#dce8df]" />
        )}
        <div className="relative mx-auto flex min-h-[360px] max-w-7xl flex-col justify-end px-4 pb-10 pt-20 text-white sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge tone="green">{college.type}</Badge>
            <Badge>{college.state}</Badge>
          </div>
          <h1 className="max-w-4xl text-4xl font-black tracking-tight md:text-6xl">{college.name}</h1>
          <p className="mt-4 flex items-center gap-2 text-lg text-white/85">
            <MapPin className="h-5 w-5" /> {college.location}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <div className="grid gap-8">
          <div className="grid gap-4 rounded-lg border border-line bg-white p-5 shadow-sm sm:grid-cols-4">
            <Metric label="Rating" value={college.rating.toFixed(1)} detail={`${college.reviewCount} reviews`} />
            <Metric label="Fee range" value={college.fees ? `${formatCurrency(college.fees.minFee)} - ${formatCurrency(college.fees.maxFee)}` : "Not listed"} />
            <Metric label="Avg package" value={formatLakhs(latestPlacement?.avgPackage)} />
            <Metric label="Established" value={college.established ?? "Not listed"} />
          </div>


          <section>
            <h2 className="text-2xl font-bold text-ink">Courses</h2>
            <div className="mt-4 overflow-hidden rounded-lg border border-line bg-white">
              {college.courses.map((course) => (
                <div key={course.id} className="grid gap-2 border-b border-line p-4 last:border-b-0 sm:grid-cols-4">
                  <div className="font-semibold text-ink">{course.name}</div>
                  <div className="text-sm text-muted">{course.duration} years</div>
                  <div className="text-sm text-muted">{course.seats ? `${course.seats} seats` : "Seats not listed"}</div>
                  <div className="text-sm font-semibold text-ink">{formatCurrency(course.fees)}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink">Placements</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {college.placements.map((placement) => (
                <div key={placement.id} className="rounded-lg border border-line bg-white p-5 shadow-sm">
                  <div className="text-sm font-semibold text-muted">{placement.year}</div>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    <Metric label="Avg" value={formatLakhs(placement.avgPackage)} />
                    <Metric label="Highest" value={formatLakhs(placement.highestPackage)} />
                    <Metric label="Rate" value={`${placement.placementRate}%`} />
                  </div>
                  <p className="mt-4 text-sm text-muted">Top recruiters: {placement.topRecruiters.join(", ")}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-ink">Reviews</h2>
            <div className="mt-4 grid gap-4">
              {college.reviews.map((review) => (
                <article key={review.id} className="rounded-lg border border-line bg-white p-5 shadow-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-ink">{review.title}</h3>
                      <p className="text-sm text-muted">By {review.authorName}</p>
                    </div>
                    <Badge tone="green">{review.rating.toFixed(1)}</Badge>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted">{review.body}</p>
                  <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
                    <p><span className="font-semibold text-ink">Pros:</span> {review.pros ?? "Not listed"}</p>
                    <p><span className="font-semibold text-ink">Cons:</span> {review.cons ?? "Not listed"}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-lg border border-line bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold text-ink">Overview</h2>
          <dl className="mt-4 grid gap-4 text-sm">
            <Info label="City" value={`${college.city}, ${college.state}`} />
            <Info label="Hostel fee" value={formatCurrency(college.fees?.hostelFee)} />
            <Info label="Website" value={college.website ? <a className="inline-flex items-center gap-2 font-semibold text-accent" href={college.website} target="_blank" rel="noreferrer"><Globe className="h-4 w-4" /> Visit official site</a> : "Not listed"} />
          </dl>
          <div className="mt-5">
            <SaveButton collegeId={college.id} savedId={college.savedBy[0]?.id} />
          </div>
        </aside>
      </section>
    </main>
  );
}

function Metric({ label, value, detail }: { label: string; value: ReactNode; detail?: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</div>
      <div className="mt-1 text-lg font-bold text-ink">{value}</div>
      {detail ? <div className="text-xs text-muted">{detail}</div> : null}
    </div>
  );
}

function Info({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-1 text-ink">{value}</dd>
    </div>
  );
}
