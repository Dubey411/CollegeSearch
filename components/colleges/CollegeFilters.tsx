"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useRef } from "react";

type CollegeFiltersProps = {
  states: string[];
};

export function CollegeFilters({ states }: CollegeFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);

  const hasActiveFilters = ["search", "state", "type", "minFee", "maxFee", "sort"].some(
    (k) => searchParams.get(k)
  );

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = new URLSearchParams(searchParams.toString());

    ["search", "state", "type", "minFee", "maxFee", "sort"].forEach((key) => {
      const value = String(form.get(key) ?? "").trim();
      if (value) next.set(key, value);
      else next.delete(key);
    });

    next.set("page", "1");
    router.push(`/colleges?${next.toString()}`);
  }

  function resetFilters() {
    formRef.current?.reset();
    router.push("/colleges");
  }

  return (
    <div className="rounded-xl border border-line bg-white shadow-sm overflow-hidden">
      {/* Filter header */}
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 bg-field">
        <div className="flex items-center gap-2 text-sm font-bold text-ink">
          <SlidersHorizontal className="h-4 w-4 text-accent" />
          Filters
          {hasActiveFilters && (
            <span className="rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white">Active</span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1 text-xs font-semibold text-muted hover:text-rose-600 transition-colors"
          >
            <X className="h-3 w-3" /> Clear all
          </button>
        )}
      </div>

      {/* Filter form */}
      <form ref={formRef} onSubmit={applyFilters} className="grid gap-3 p-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]">
        {/* Search */}
        <label className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            name="search"
            defaultValue={searchParams.get("search") ?? ""}
            placeholder="Search college, city, or state…"
            className="h-10 w-full rounded-lg border border-line bg-field pl-9 pr-3 text-sm outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/10"
          />
        </label>

        {/* State */}
        <select
          name="state"
          defaultValue={searchParams.get("state") ?? ""}
          className="h-10 rounded-lg border border-line bg-field px-3 text-sm text-ink outline-none transition focus:border-accent focus:bg-white"
        >
          <option value="">All states</option>
          {states.map((state) => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>

        {/* Type */}
        <select
          name="type"
          defaultValue={searchParams.get("type") ?? ""}
          className="h-10 rounded-lg border border-line bg-field px-3 text-sm text-ink outline-none transition focus:border-accent focus:bg-white"
        >
          <option value="">All types</option>
          <option value="Public">Public</option>
          <option value="Private">Private</option>
          <option value="Deemed">Deemed</option>
        </select>

        {/* Min fee */}
        <input
          name="minFee"
          type="number"
          min="0"
          defaultValue={searchParams.get("minFee") ?? ""}
          placeholder="Min fee (₹)"
          className="h-10 rounded-lg border border-line bg-field px-3 text-sm outline-none transition focus:border-accent focus:bg-white"
        />

        {/* Max fee */}
        <input
          name="maxFee"
          type="number"
          min="0"
          defaultValue={searchParams.get("maxFee") ?? ""}
          placeholder="Max fee (₹)"
          className="h-10 rounded-lg border border-line bg-field px-3 text-sm outline-none transition focus:border-accent focus:bg-white"
        />

        {/* Sort + Submit */}
        <div className="flex gap-2">
          <select
            name="sort"
            defaultValue={searchParams.get("sort") ?? ""}
            className="h-10 flex-1 rounded-lg border border-line bg-field px-3 text-sm text-ink outline-none transition focus:border-accent focus:bg-white"
          >
            <option value="">Sort: Name</option>
            <option value="rating">Rating</option>
            <option value="fees-low">Fees ↑</option>
            <option value="fees-high">Fees ↓</option>
            <option value="newest">Newest</option>
          </select>
          <button
            type="submit"
            className="h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 px-4 text-sm font-bold text-white shadow-sm shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all whitespace-nowrap"
          >
            Apply
          </button>
        </div>
      </form>
    </div>
  );
}
