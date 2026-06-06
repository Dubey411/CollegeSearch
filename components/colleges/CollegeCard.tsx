import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, TrendingUp, IndianRupee } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { CompareToggle } from "@/components/colleges/CompareToggle";
import { SaveButton } from "@/components/colleges/SaveButton";
import type { CollegeSummary } from "@/lib/types";
import { formatCurrency, formatLakhs } from "@/lib/utils";

type CollegeCardProps = {
  college: CollegeSummary;
  savedId?: string;
};

export function CollegeCard({ college, savedId }: CollegeCardProps) {
  const latestPlacement = college.placements[0];
  const fullStars = Math.round(college.rating);

  return (
    <article className="group grid overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft hover:border-emerald-200 md:grid-cols-[240px_1fr]">
      {/* Image */}
      <Link href={`/colleges/${college.slug}`} className="relative min-h-52 bg-field overflow-hidden">
        {college.imageUrl ? (
          <Image
            src={college.imageUrl}
            alt={college.name}
            fill
            sizes="(min-width: 768px) 240px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full min-h-52 items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-100">
            <span className="text-4xl font-black text-emerald-600/30">
              {college.name.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
        {/* Type badge overlay */}
        <div className="absolute top-3 left-3">
          <Badge tone={college.type === "Private" ? "blue" : "green"}>{college.type}</Badge>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col gap-4 p-5">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <Link
              href={`/colleges/${college.slug}`}
              className="text-xl font-bold text-ink hover:text-accent transition-colors line-clamp-2 leading-tight"
            >
              {college.name}
            </Link>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {college.city}, {college.state}
              {college.established ? <span className="text-line">·</span> : null}
              {college.established ? <span>Est. {college.established}</span> : null}
            </p>
          </div>
          {/* Star rating */}
          <div className="shrink-0 text-right">
            <div className="flex items-center gap-0.5 justify-end">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${i < fullStars ? "fill-amber-400 text-amber-400" : "fill-line text-line"}`}
                />
              ))}
            </div>
            <div className="text-xs text-muted mt-0.5">{college.reviewCount} reviews</div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-3 text-sm sm:grid-cols-3 border-y border-line py-4">
          <div className="flex items-start gap-2">
            <IndianRupee className="h-4 w-4 text-muted shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-muted">Fees</div>
              <div className="font-semibold text-ink text-sm">
                {college.fees
                  ? `${formatCurrency(college.fees.minFee)} – ${formatCurrency(college.fees.maxFee)}`
                  : "Not listed"}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-muted">Avg Package</div>
              <div className="font-semibold text-ink">{formatLakhs(latestPlacement?.avgPackage)}</div>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">Courses</div>
            <div className="font-semibold text-ink truncate">{college.courses.map((c) => c.name).join(", ") || "—"}</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CompareToggle collegeId={college.id} />
          <div className="flex gap-2">
            <Link
              className="inline-flex h-9 items-center rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-field transition-colors"
              href={`/colleges/${college.slug}`}
            >
              View Details
            </Link>
            <SaveButton collegeId={college.id} savedId={savedId} />
          </div>
        </div>
      </div>
    </article>
  );
}
