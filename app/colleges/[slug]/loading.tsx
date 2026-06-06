import { Skeleton } from "@/components/ui/Skeleton";

export default function CollegeDetailLoading() {
  return (
    <main>
      <Skeleton className="h-[360px] w-full rounded-none" />
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="mt-8 h-64 w-full" />
      </section>
    </main>
  );
}
