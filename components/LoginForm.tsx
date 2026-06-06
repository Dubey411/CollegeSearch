"use client";

import { LogIn, Mail, User, Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const name = String(form.get("name") ?? "");

    const result = await signIn("credentials", {
      email,
      name,
      redirect: false
    });

    setPending(false);

    if (result?.error) {
      toast.error("Please enter a valid email address.");
      return;
    }

    toast.success("Signed in successfully.");
    router.push(searchParams.get("callbackUrl") ?? "/colleges");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-ink">Your Name</span>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
          <input
            name="name"
            placeholder="Aarav Sharma"
            className="h-11 w-full rounded-lg border border-line bg-field pl-9 pr-3 text-sm text-ink placeholder-muted outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/10"
          />
        </div>
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-semibold text-ink">Email Address <span className="text-rose-500">*</span></span>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="h-11 w-full rounded-lg border border-line bg-field pl-9 pr-3 text-sm text-ink placeholder-muted outline-none transition focus:border-accent focus:bg-white focus:ring-2 focus:ring-accent/10"
          />
        </div>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 text-sm font-bold text-white shadow-md shadow-emerald-500/30 transition-all hover:shadow-emerald-500/50 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:pointer-events-none"
      >
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in…
          </>
        ) : (
          <>
            <LogIn className="h-4 w-4" />
            Continue with Email
          </>
        )}
      </button>

      <p className="text-center text-xs text-muted">
        No account needed. Enter any valid email to sign in instantly.
      </p>
    </form>
  );
}

