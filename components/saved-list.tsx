"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Copy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { groupSaved, readSaved, readSavedOnServer, removeSaved, subscribeSaved, writeSaved } from "@/lib/saved";
import { SITE_URL } from "@/lib/site";

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

export function SavedList() {
  const items = useSyncExternalStore(subscribeSaved, readSaved, readSavedOnServer);
  const [message, setMessage] = useState("");
  const groups = groupSaved(items);

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded-lg border border-dashed border-border p-6 text-sm leading-6">
        <p className="font-semibold">Nothing saved yet.</p>
        <p className="mt-2 text-muted-foreground">
          Use the <span className="font-medium text-foreground">Save</span> button at the top of a domain, category, vendor or buyer seat page.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <Link href="/domains" className="text-primary underline underline-offset-4">Explore domains</Link>
          <Link href="/personas" className="text-primary underline underline-offset-4">Buyer seats</Link>
          <Link href="/landscape" className="text-primary underline underline-offset-4">Products & vendors</Link>
        </p>
        <span role="status" className="sr-only">{message}</span>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-8">
      <p className="text-sm text-muted-foreground">{items.length} saved {items.length === 1 ? "page" : "pages"}, newest first.</p>
      {groups.map((group) => (
        <section key={group.kind} aria-labelledby={`saved-${group.kind}`}>
          <h2 id={`saved-${group.kind}`} className="text-xl">{group.label}</h2>
          <ul className="mt-3 divide-y divide-border rounded-lg border border-border">
            {group.items.map((item) => (
              <li key={item.href} className="flex items-center gap-3 px-4 py-2">
                <div className="min-w-0 flex-1">
                  <Link href={item.href} className="font-medium underline-offset-4 hover:underline">{item.name}</Link>
                  <p className="text-xs text-muted-foreground">
                    Saved {dateFormat.format(new Date(item.savedAt))}
                    {item.asOf ? ` · map data as of ${dateFormat.format(new Date(`${item.asOf}T12:00:00Z`))}` : ""}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`Copy link to ${item.name}`}
                  className="min-h-11"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(`${SITE_URL}${item.href}`);
                      setMessage(`Link to ${item.name} copied. It opens the live page, which may have newer data.`);
                    } catch {
                      setMessage("Copy failed. Open the page and copy its address instead.");
                    }
                  }}
                >
                  <Copy aria-hidden="true" />
                  <span className="hidden sm:inline">Copy link</span>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`Remove ${item.name} from Saved`}
                  onClick={() => {
                    writeSaved(removeSaved(readSaved(), item.href));
                    setMessage(`Removed ${item.name}.`);
                  }}
                  className="min-h-11 min-w-11"
                >
                  <X aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            if (window.confirm(`Remove all ${items.length} saved pages from this browser?`)) {
              writeSaved([]);
              setMessage("Saved list cleared.");
            }
          }}
        >
          Clear all
        </Button>
        <span role="status" className="text-sm text-muted-foreground">{message}</span>
      </div>
    </div>
  );
}
