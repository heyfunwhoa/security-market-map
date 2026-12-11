"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Bookmark } from "lucide-react";
import { readSaved, readSavedOnServer, subscribeSaved } from "@/lib/saved";

/** Header shortcut to /saved, shown once something is saved in this browser. */
export function SavedCount({ className = "" }: { className?: string }) {
  const count = useSyncExternalStore(subscribeSaved, readSaved, readSavedOnServer).length;
  if (count === 0) return null;
  return (
    <Link
      href="/saved"
      aria-label={`Saved pages: ${count}`}
      className={`inline-flex min-h-11 items-center gap-1.5 rounded-md border border-border px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`}
    >
      <Bookmark className="size-4" aria-hidden="true" />
      <span aria-hidden="true">Saved · {count}</span>
    </Link>
  );
}
