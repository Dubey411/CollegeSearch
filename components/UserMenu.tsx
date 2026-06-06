"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { BookmarkCheck, LogOut, ChevronDown, User } from "lucide-react";

type UserMenuProps = {
  name: string | null | undefined;
  email: string | null | undefined;
  initials: string;
};

export function UserMenu({ name, email, initials }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Trigger button */}
      <button
        id="user-menu-button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink hover:bg-field transition-colors shadow-sm"
      >
        {/* Avatar */}
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-white text-xs font-bold shrink-0">
          {initials}
        </div>
        <span className="hidden sm:block max-w-[110px] truncate">{name ?? email}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="menu"
          aria-labelledby="user-menu-button"
          className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-xl border border-line bg-white shadow-soft z-50 animate-in fade-in slide-in-from-top-1"
        >
          {/* User info header */}
          <div className="border-b border-line px-4 py-3 bg-field">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-white text-sm font-bold shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink">{name ?? "User"}</p>
                <p className="truncate text-xs text-muted">{email}</p>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div className="p-1">
            <Link
              href="/saved"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-field transition-colors"
            >
              <BookmarkCheck className="h-4 w-4 text-accent" />
              Saved Colleges
            </Link>

            <Link
              href="/colleges"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-ink hover:bg-field transition-colors"
            >
              <User className="h-4 w-4 text-muted" />
              Browse Colleges
            </Link>
          </div>

          {/* Sign out — separated */}
          <div className="border-t border-line p-1">
            <button
              role="menuitem"
              onClick={() => {
                setOpen(false);
                signOut({ callbackUrl: "/" });
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
