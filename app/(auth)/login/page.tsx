import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { GraduationCap, ShieldCheck, Search, GitCompare, BookmarkCheck } from "lucide-react";

import { LoginForm } from "@/components/LoginForm";
import { authOptions } from "@/lib/auth";

export const metadata = {
  title: "Sign In — College Discovery Platform",
  description: "Sign in with your email to save colleges, compare options, and track your shortlist."
};

const features = [
  { icon: Search, label: "Smart Search", desc: "Server-side filters by state, type, and fee range" },
  { icon: GitCompare, label: "Side-by-side Compare", desc: "Compare up to 3 colleges with one click" },
  { icon: BookmarkCheck, label: "Personal Shortlist", desc: "Save colleges to your protected profile" },
  { icon: ShieldCheck, label: "Secure Sessions", desc: "NextAuth credentials backed by signed sessions" }
];

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session?.user) redirect("/colleges");

  return (
    <main className="grid min-h-[calc(100svh-65px)] lg:grid-cols-2">
      {/* Left — Branding panel */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-slate-950 p-10">
        {/* Campus image background */}
        <Image
          src="/images/campus-1.png"
          alt="Campus"
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-20"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/80 via-slate-950/70 to-teal-950/80" />

        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-lg shadow-emerald-500/40">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="text-xl font-black text-white tracking-tight">CollegeDiscover India</span>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="text-4xl font-black text-white leading-tight tracking-tight">
              Find your perfect<br />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Indian college.
              </span>
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed max-w-sm">
              Browse 45+ top colleges — IITs, NITs, BITS and private universities — with real placement data, courses, and student reviews.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {features.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 mb-3">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-sm font-bold text-white">{label}</div>
                <div className="text-xs text-slate-400 mt-0.5 leading-normal">{desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-500">
          Built with Next.js 14, Prisma, Supabase & NextAuth
        </div>
      </div>

      {/* Right — Form panel */}
      <div className="flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-[400px] space-y-8">
          <div>
            <div className="lg:hidden flex items-center gap-2.5 mb-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-md">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-lg font-black tracking-tight text-ink">CollegeDiscover India</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-ink">Welcome back</h1>
            <p className="mt-2 text-muted text-sm leading-relaxed">
              Enter your email to sign in or create an account instantly. No password required — your secure session will be initialized.
            </p>
          </div>

          <LoginForm />

          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-800 leading-relaxed">
              <strong className="font-bold">Secure Access.</strong> We protect your email and data. Only you have access to your personal college shortlist.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
