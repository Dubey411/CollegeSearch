import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Search, GitCompare, BookmarkCheck, ArrowRight, BookOpen, ShieldCheck, Zap } from "lucide-react";

export const metadata = {
  title: "College Discovery Platform — Find Your Perfect Indian College",
  description: "Search, filter, compare and save 45+ top Indian colleges including IITs, NITs, BITS and private universities."
};

const stats = [
  { value: "45+", label: "Top Colleges" },
  { value: "18", label: "Indian States" },
  { value: "3", label: "College Types" },
  { value: "100%", label: "Verified Data" }
];

const features = [
  {
    icon: Search,
    title: "Smart Server-side Search",
    desc: "Filter by state, type, fee range and keyword — all computed in Prisma on the backend. Zero client-side array looping.",
    color: "from-blue-500 to-indigo-600"
  },
  {
    icon: GitCompare,
    title: "URL-driven Comparison",
    desc: "Compare up to 3 colleges side-by-side. State lives in the URL so comparisons are shareable and refresh-safe.",
    color: "from-violet-500 to-purple-600"
  },
  {
    icon: BookOpen,
    title: "Detailed Placements & Fees",
    desc: "Analyze comprehensive fee structures, placement statistics, and packages for each branch and program.",
    color: "from-emerald-500 to-teal-600"
  },
  {
    icon: ShieldCheck,
    title: "Secure Accounts",
    desc: "Simple, passwordless secure session management with NextAuth. Shortlist colleges securely.",
    color: "from-amber-500 to-orange-600"
  },
  {
    icon: BookmarkCheck,
    title: "Protected Saved List",
    desc: "Save your shortlist — unique constraint prevents duplicates, 401 on unauthenticated attempts with toast feedback.",
    color: "from-rose-500 to-pink-600"
  },
  {
    icon: Zap,
    title: "Server Components First",
    desc: "Data fetches run in React Server Components. Client components used only where interaction is truly needed.",
    color: "from-sky-500 to-cyan-600"
  }
];

export default function HomePage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-slate-950 min-h-[88vh] flex items-center">
        {/* background grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "64px 64px"
          }}
        />
        {/* background glows */}
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-emerald-500 opacity-10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-teal-500 opacity-10 blur-[120px]" />

        {/* campus image */}
        <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:block">
          <Image
            src="/images/campus-3.png"
            alt="College campus"
            fill
            priority
            sizes="50vw"
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {/* badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Explore Top Institutes
            </div>

            <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.05]">
              Discover your{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                perfect college
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
              Search 45+ top Indian colleges — IITs, NITs, BITS, IIMs and leading private universities — with real placement data, detailed comparison, and a personal shortlist.
            </p>

            {/* stat row */}
            <div className="mt-8 flex flex-wrap gap-6">
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-black text-white">{value}</div>
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{label}</div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/colleges"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Browse Colleges <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/colleges/compare"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-all"
              >
                <GitCompare className="h-4 w-4" /> Compare Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">What&apos;s inside</p>
          <h2 className="mt-2 text-4xl font-black tracking-tight text-ink">Built right, from the ground up</h2>
          <p className="mt-3 text-muted max-w-xl mx-auto">
            Every feature follows a modern and clean architecture — server components, Prisma queries, secure user sessions, and zero client-side data fetching.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-sm hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md mb-4`}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{desc}</p>
              {/* subtle hover accent line */}
              <div className={`absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r ${color} group-hover:w-full transition-all duration-500`} />
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-10 text-center shadow-xl shadow-emerald-500/20">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} />
          <div className="relative z-10">
            <GraduationCap className="mx-auto h-12 w-12 text-white/80 mb-4" />
            <h2 className="text-3xl font-black text-white tracking-tight">Ready to find your college?</h2>
            <p className="mt-3 text-white/80 max-w-sm mx-auto">Browse, compare, and shortlist the best Indian colleges in minutes.</p>
            <Link
              href="/colleges"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-emerald-800 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Start Exploring <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
