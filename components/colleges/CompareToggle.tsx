"use client";

import { GitCompareArrows } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/Button";

export function CompareToggle({ collegeId }: { collegeId: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const ids = (searchParams.get("compare") ?? "").split(",").filter(Boolean);
  const selected = ids.includes(collegeId);

  function toggle() {
    const next = new URLSearchParams(searchParams.toString());
    const updated = selected ? ids.filter((id) => id !== collegeId) : [...ids, collegeId].slice(0, 3);

    if (updated.length) next.set("compare", updated.join(","));
    else next.delete("compare");

    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  }

  return (
    <Button type="button" variant={selected ? "primary" : "secondary"} onClick={toggle} className="h-9 px-3">
      <GitCompareArrows className="h-4 w-4" />
      {selected ? "Selected" : "Compare"}
    </Button>
  );
}
