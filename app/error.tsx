"use client";

import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/Button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-ink">Something went wrong</h1>
      <p className="mt-3 text-muted">The page could not be loaded. Please try again.</p>
      <Button className="mt-6" onClick={reset}>
        <RotateCcw className="h-4 w-4" />
        Retry
      </Button>
    </main>
  );
}
