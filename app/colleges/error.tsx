"use client";

import { Button } from "@/components/ui/Button";

export default function CollegesError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-ink">Colleges could not be loaded</h1>
      <p className="mt-3 text-muted">Check the database connection and try again.</p>
      <Button className="mt-6" onClick={reset}>Retry</Button>
    </main>
  );
}
