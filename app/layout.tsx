import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { getServerSession } from "next-auth";
import type { ReactNode } from "react";
import { GraduationCap, BookmarkCheck, GitCompare, LogIn } from "lucide-react";

import { UserMenu } from "@/components/UserMenu";

import { Providers } from "@/components/providers";
import { authOptions } from "@/lib/auth";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "College Discovery Platform — Find Your Perfect College",
  description: "Search, compare, and save top Indian colleges. Filter by state, type, and fees. Built with Next.js 14, Prisma, and PostgreSQL.",
  keywords: "college discovery, India colleges, IIT, NIT, BITS, compare colleges, college search",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  const initials = session?.user?.name
    ? session.user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : null;

  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>
          <header className="sticky top-0 z-20 border-b border-line bg-white/80 backdrop-blur-md shadow-sm">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
              {/* Logo */}
              <Link href="/colleges" className="flex items-center gap-2.5 group">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-md shadow-emerald-500/30 group-hover:shadow-emerald-500/50 transition-shadow">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-base font-black tracking-tight text-ink leading-none">
                    CollegeDiscover
                  </span>
                  <span className="block text-[10px] font-semibold text-accent leading-none tracking-widest uppercase">
                    India
                  </span>
                </div>
              </Link>

              {/* Nav Links */}
              <div className="hidden sm:flex items-center gap-1 text-sm font-semibold text-muted">
                <Link
                  className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-field hover:text-ink transition-colors"
                  href="/colleges"
                >
                  <GraduationCap className="h-4 w-4" /> Colleges
                </Link>
                <Link
                  className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-field hover:text-ink transition-colors"
                  href="/colleges/compare"
                >
                  <GitCompare className="h-4 w-4" /> Compare
                </Link>
                <Link
                  className="flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-field hover:text-ink transition-colors"
                  href="/saved"
                >
                  <BookmarkCheck className="h-4 w-4" /> Saved
                </Link>
              </div>

              {/* Auth Section */}
              {session?.user ? (
                <UserMenu
                  name={session.user.name}
                  email={session.user.email}
                  initials={initials ?? "?"}
                />
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 px-4 py-2 text-sm font-bold text-white shadow-md shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
                >
                  <LogIn className="h-4 w-4" /> Sign In
                </Link>
              )}
            </nav>
          </header>
          {children}
        </Providers>
      </body>
    </html>
  );
}
