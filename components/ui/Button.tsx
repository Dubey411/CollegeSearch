import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  children: ReactNode;
};

export function Button({ className, variant = "primary", children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-55",
        variant === "primary" && "bg-accent text-white hover:bg-[#0f6544]",
        variant === "secondary" && "border border-line bg-white text-ink hover:bg-field",
        variant === "ghost" && "text-ink hover:bg-field",
        variant === "danger" && "bg-[#b42318] text-white hover:bg-[#912018]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
