import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BadgeProps = {
  children: ReactNode;
  tone?: "neutral" | "green" | "blue";
};

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        tone === "neutral" && "border-line bg-white text-muted",
        tone === "green" && "border-[#b7ddc8] bg-[#edf8f1] text-[#12613f]",
        tone === "blue" && "border-[#bfd7ea] bg-[#eef7fd] text-[#245b7a]"
      )}
    >
      {children}
    </span>
  );
}
