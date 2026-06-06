import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BookmarkCheck, Search, Bookmark } from "lucide-react";

import { CollegeCard } from "@/components/colleges/CollegeCard";
import { authOptions } from "@/lib/auth";
import { collegeListInclude } from "@/lib/college-query";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Saved Colleges — College Discovery Platform",
  description: "Your personal shortlist of saved Indian colleges."
};

export default async function SavedPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login?callbackUrl=/saved");

  const saved = await prisma.savedCollege.findMany({
    where: { userId: session.user.id },
    include: { college: { include: collegeListInclude } },
    orderBy: { createdAt: "desc" }
  });

  const firstName = session.user.name?.split(" ")[0] ?? "there";

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero header */}
      <section className="mb-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-10 shadow-xl">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "28px 28px" }} />
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-teal-500 opacity-10 blur-[80px]" />
        <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">Personal Shortlist</p>
            <h1 className="mt-1.5 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Hey {firstName} 👋
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Your saved colleges — loaded securely server-side. Only you can see this list.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-3 text-center">
              <div className="text-2xl font-black text-white">{saved.length}</div>
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Saved</div>
            </div>
          </div>
        </div>
      </section>

      {saved.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line bg-white p-14 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-100">
            <Bookmark className="h-8 w-8 text-emerald-500" />
          </div>
          <h2 className="text-2xl font-bold text-ink">No saved colleges yet</h2>
          <p className="mt-2 text-muted max-w-sm mx-auto">
            Hit the <strong>Save</strong> button on any college to add it to your personal shortlist.
          </p>
          <Link
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 px-6 py-3 text-sm font-bold text-white shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all"
            href="/colleges"
          >
            <Search className="h-4 w-4" /> Browse Colleges
          </Link>
        </section>
      ) : (
        <section className="grid gap-5">
          {saved.map((item) => (
            <CollegeCard key={item.id} college={item.college} savedId={item.id} />
          ))}
        </section>
      )}
    </main>
  );
}
