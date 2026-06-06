import Link from "next/link";

import { CompareTable } from "@/components/colleges/CompareTable";
import { prisma } from "@/lib/prisma";
import type { CompareCollege } from "@/lib/types";

type ComparePageProps = {
  searchParams: {
    ids?: string;
  };
};

export default async function ComparePage({ searchParams }: ComparePageProps) {
  const ids = (searchParams.ids ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
    .slice(0, 3);

  const colleges =
    ids.length >= 2
      ? await prisma.college.findMany({
          where: { id: { in: ids } },
          include: {
            fees: true,
            courses: { orderBy: { name: "asc" } },
            placements: { orderBy: { year: "desc" } }
          }
        })
      : [];

  const ordered = ids
    .map((id) => colleges.find((college) => college.id === id))
    .filter((college): college is CompareCollege => Boolean(college));

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Side-by-side</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-ink">Compare colleges</h1>
          <p className="mt-3 max-w-2xl text-muted">This page reads selected college IDs from the URL, so comparisons can be shared or refreshed.</p>
        </div>
        <Link className="inline-flex h-10 items-center rounded-md border border-line bg-white px-4 text-sm font-semibold hover:bg-field" href="/colleges">
          Add colleges
        </Link>
      </section>

      {ids.length < 2 ? (
        <section className="rounded-lg border border-dashed border-line bg-white p-10 text-center">
          <h2 className="text-2xl font-bold text-ink">Select at least two colleges</h2>
          <p className="mt-2 text-muted">Use the Compare button on the listing page to build a 2- or 3-college comparison.</p>
          <Link className="mt-5 inline-flex h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-white" href="/colleges">
            Browse colleges
          </Link>
        </section>
      ) : ordered.length < 2 ? (
        <section className="rounded-lg border border-dashed border-line bg-white p-10 text-center">
          <h2 className="text-2xl font-bold text-ink">Those colleges were not found</h2>
          <p className="mt-2 text-muted">The IDs in the URL may be stale. Start a new comparison from the listing page.</p>
        </section>
      ) : (
        <div className="grid gap-8">
          <CompareTable colleges={ordered} />
        </div>
      )}
    </main>
  );
}
