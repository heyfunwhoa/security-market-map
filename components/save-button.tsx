"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { readSaved, readSavedOnServer, subscribeSaved, toggleSaved, writeSaved, type SavedKind } from "@/lib/saved";

/** Save or unsave this page to the visitor's own Saved list (this browser only). */
export function SaveButton({ kind, href, name, asOf }: { kind: SavedKind; href: string; name: string; asOf?: string }) {
  const items = useSyncExternalStore(subscribeSaved, readSaved, readSavedOnServer);
  const saved = items.some((item) => item.href === href);
  const [message, setMessage] = useState("");

  const onClick = () => {
    const ok = writeSaved(toggleSaved(readSaved(), { kind, href, name, asOf }));
    if (!ok) setMessage("This browser blocked saving. Try a normal (not private) window.");
    else setMessage(saved ? "Removed from Saved." : "Saved in this browser.");
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button type="button" variant="outline" size="sm" onClick={onClick} aria-pressed={saved}>
        {saved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
        {saved ? "Saved" : "Save"}
      </Button>
      <span role="status" className="text-sm text-muted-foreground">
        {message}
        {message && !message.startsWith("This browser") ? (
          <>
            {" "}
            <Link href="/saved" className="underline underline-offset-4 hover:text-foreground">
              View Saved
            </Link>
          </>
        ) : null}
      </span>
    </div>
  );
}
