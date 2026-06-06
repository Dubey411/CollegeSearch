import { Skeleton } from "@/components/ui/Skeleton";

export default function CollegesLoading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-14 w-96 max-w-full" />
      <Skeleton className="mt-6 h-20 w-full" />
      <div className="mt-8 grid gap-5">
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
        <Skeleton className="h-72 w-full" />
      </div>
    </main>
  );
}
