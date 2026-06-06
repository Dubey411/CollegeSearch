import { Skeleton } from "@/components/ui/Skeleton";

export default function CompareLoading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Skeleton className="h-14 w-80" />
      <Skeleton className="mt-8 h-[520px] w-full" />
    </main>
  );
}
