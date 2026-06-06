import { Skeleton } from "@/components/ui/Skeleton";

export default function LoginLoading() {
  return (
    <main className="mx-auto grid min-h-[calc(100svh-65px)] max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <Skeleton className="h-80 w-full" />
    </main>
  );
}
