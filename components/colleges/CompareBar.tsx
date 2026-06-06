"use client";

import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/Button";

export function CompareBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const ids = (searchParams.get("compare") ?? "").split(",").filter(Boolean);

  if (ids.length === 0) return null;

  function clear() {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("compare");
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  }

  return (
    <div className="fixed bottom-5 left-1/2 z-30 flex w-[min(92vw,680px)] -translate-x-1/2 items-center justify-between rounded-lg border border-line bg-white px-4 py-3 shadow-soft">
      <div className="text-sm">
        <span className="font-semibold text-ink">{ids.length} selected</span>
        <span className="ml-2 text-muted">Choose 2 to 3 colleges.</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" className="h-9 px-3" onClick={clear}>
          <X className="h-4 w-4" />
        </Button>
        <Link
          className="inline-flex h-9 items-center gap-2 rounded-md bg-accent px-3 text-sm font-semibold text-white"
          href={`/colleges/compare?ids=${ids.join(",")}`}
        >
          Open <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
