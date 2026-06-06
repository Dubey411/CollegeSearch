import { getServerSession } from "next-auth";
import Link from "next/link";
import type { ReactNode } from "react";

import { CollegeCard } from "@/components/colleges/CollegeCard";
import { CollegeFilters } from "@/components/colleges/CollegeFilters";
import { CollegeTable } from "@/components/colleges/CollegeTable";
import { CompareBar } from "@/components/colleges/CompareBar";
import { authOptions } from "@/lib/auth";
import { getCollegeList } from "@/lib/college-query";
import { prisma } from "@/lib/prisma";

type CollegesPageProps = {
  searchParams: {
    search?: string;
    state?: string;
    type?: string;
    minFee?: string;
    maxFee?: string;
    sort?: string;
    page?: string;
    limit?: string;
    compare?: string;
  };
};

export default async function CollegesPage({ searchParams }: CollegesPageProps) {
  const session = await getServerSession(authOptions);
  const [{ data: colleges, total, page, limit }, states, saved] = await Promise.all([
    getCollegeList(searchParams),
    prisma.college.findMany({ select: { state: true }, distinct: ["state"], orderBy: { state: "asc" } }),
    session?.user?.id
      ? prisma.savedCollege.findMany({
          where: { userId: session.user.id },
          select: { id: true, collegeId: true }
        })
      : Promise.resolve([])
  ]);
  const savedByCollege = new Map(saved.map((item) => [item.collegeId, item.id]));
  const totalPages = Math.max(Math.ceil(total / limit), 1);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero header */}
      <section className="mb-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-10 shadow-xl">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-emerald-500 opacity-10 blur-[80px]" />
        <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">Explore & Discover</p>
            <h1 className="mt-1.5 text-3xl font-black tracking-tight text-white sm:text-4xl">College Discovery Platform</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Search Indian colleges with server-side filters, detailed comparisons, and personal saved lists.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-3 text-center">
              <div className="text-2xl font-black text-white">{total}</div>
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Colleges found</div>
            </div>
          </div>
        </div>
      </section>

      <CollegeFilters states={states.map((item) => item.state)} />

      {colleges.length === 0 ? (
        <section className="mt-8 rounded-lg border border-dashed border-line bg-white p-10 text-center">
          <h2 className="text-2xl font-bold text-ink">No colleges match these filters</h2>
          <p className="mt-2 text-muted">Try clearing the search text or widening the fee range.</p>
          <Link className="mt-5 inline-flex h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-white" href="/colleges">
            Reset filters
          </Link>
        </section>
      ) : (
        <>
          <section className="mt-8 grid gap-5">
            {colleges.map((college) => (
              <CollegeCard key={college.id} college={college} savedId={savedByCollege.get(college.id)} />
            ))}
          </section>

          <section className="mt-8 hidden lg:block">
            <CollegeTable colleges={colleges} />
          </section>

          <div className="mt-8 flex items-center justify-between text-sm text-muted">
            <span>
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <PageLink disabled={page <= 1} page={page - 1} searchParams={searchParams}>
                Previous
              </PageLink>
              <PageLink disabled={page >= totalPages} page={page + 1} searchParams={searchParams}>
                Next
              </PageLink>
            </div>
          </div>
        </>
      )}

      <CompareBar />
    </main>
  );
}

function PageLink({ page, disabled, searchParams, children }: { page: number; disabled: boolean; searchParams: CollegesPageProps["searchParams"]; children: ReactNode }) {
  const next = new URLSearchParams();
  Object.entries(searchParams).forEach(([key, value]) => {
    if (value && key !== "page") next.set(key, value);
  });
  next.set("page", String(page));

  return disabled ? (
    <span className="inline-flex h-10 items-center rounded-md border border-line px-4 opacity-50">{children}</span>
  ) : (
    <Link className="inline-flex h-10 items-center rounded-md border border-line bg-white px-4 font-semibold text-ink hover:bg-field" href={`/colleges?${next.toString()}`}>
      {children}
    </Link>
  );
}
