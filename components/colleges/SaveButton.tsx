"use client";

import { Bookmark, BookmarkCheck, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

type SaveButtonProps = {
  collegeId: string;
  savedId?: string;
};

export function SaveButton({ collegeId, savedId }: SaveButtonProps) {
  const [isSaved, setIsSaved] = useState(Boolean(savedId));
  const [currentSavedId, setCurrentSavedId] = useState(savedId);
  const [pending, setPending] = useState(false);
  const router = useRouter();

  async function toggleSave() {
    setPending(true);
    try {
      const response = await fetch(
        isSaved && currentSavedId ? `/api/user/saved/${currentSavedId}` : "/api/user/saved",
        {
          method: isSaved && currentSavedId ? "DELETE" : "POST",
          headers: { "Content-Type": "application/json" },
          body: isSaved && currentSavedId ? undefined : JSON.stringify({ collegeId })
        }
      );

      if (response.status === 401) {
        toast.error("Please sign in to save colleges.");
        router.push("/login");
        return;
      }

      if (response.status === 409) {
        toast.info("This college is already saved.");
        setIsSaved(true);
        router.refresh();
        return;
      }

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
        toast.error(data?.message ?? "Could not update saved colleges.");
        return;
      }

      const data = (await response.json()) as { id?: string };
      setIsSaved(!isSaved);
      setCurrentSavedId(isSaved ? undefined : data.id);
      toast.success(isSaved ? "Removed from saved." : "College saved to your shortlist! 🎉");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      onClick={toggleSave}
      disabled={pending}
      className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-sm font-bold transition-all duration-200 disabled:opacity-60 disabled:pointer-events-none ${
        isSaved
          ? "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
          : "bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-sm shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98]"
      }`}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isSaved ? (
        <BookmarkCheck className="h-4 w-4" />
      ) : (
        <Bookmark className="h-4 w-4" />
      )}
      {pending ? "…" : isSaved ? "Saved" : "Save"}
    </button>
  );
}
