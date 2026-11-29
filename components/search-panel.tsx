"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@vercel/analytics";
import { Search } from "lucide-react";
import { groupSearchHits, searchHits, type AliasGroups, type SearchHit } from "@/lib/search";
import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

export const OPEN_SEARCH_EVENT = "atlas-search-open";

/** Opens the site search from anywhere, optionally with text already typed. */
export function openSearch(query?: string) {
  window.dispatchEvent(new CustomEvent<string | undefined>(OPEN_SEARCH_EVENT, { detail: typeof query === "string" ? query : undefined }));
}

export function SearchCommand({ hits, aliases = [] }: { hits: SearchHit[]; aliases?: AliasGroups }) {
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const navigating = useRef(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ranked = useMemo(() => searchHits(query, hits, aliases), [query, hits, aliases]);
  const groups = useMemo(() => groupSearchHits(ranked), [ranked]);
  const lastTracked = useRef("");

  // Record what readers look for once they pause typing, including searches that find
  // nothing. Query text and result count only. Custom events need a Vercel Pro plan;
  // on other plans this call is ignored.
  useEffect(() => {
    const text = query.trim().toLowerCase();
    if (text.length < 2 || text === lastTracked.current) return;
    const timer = window.setTimeout(() => {
      lastTracked.current = text;
      track("search", { query: text.slice(0, 100), results: ranked.length });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [query, ranked]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }
    function onOpen(event: Event) {
      const detail = (event as CustomEvent<string | undefined>).detail;
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (typeof detail === "string") setQuery(detail);
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpen);
    };
  }, []);

  function choose(href: string) {
    navigating.current = true;
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="outline"
        size="sm"
        className="min-h-11 min-w-11 px-3"
        onClick={() => setOpen(true)}
        aria-label="Search the map"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <Search />
        <span className="hidden sm:inline">Search</span>
      </Button>
      <CommandDialog
        open={open}
        onOpenAutoFocus={(event) => {
          // Put the caret after any text carried over from the home search, instead of
          // selecting it, so the next key adds to the query rather than replacing it.
          const input = (event.currentTarget as HTMLElement | null)?.querySelector("input");
          if (!input) return;
          event.preventDefault();
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          if (!navigating.current) (openerRef.current ?? triggerRef.current)?.focus();
          navigating.current = false;
          openerRef.current = null;
        }}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setQuery("");
        }}
        title="Search the map"
        description="Search vendors, products, use cases, categories, buyer seats, terms, incidents and claims."
      >
        <CommandInput
          value={query}
          onValueChange={setQuery}
          placeholder="Try a vendor, a problem, or a term like NHI"
          aria-label="Search the map"
        />
        <CommandList aria-label="Search results">
          <CommandEmpty>
            {query.trim().length < 2 ? "Type at least two letters." : "Nothing in the seed matches that."}
          </CommandEmpty>
          {groups.map((group) => (
            <CommandGroup key={group.label} heading={group.label}>
              {group.hits.map((hit) => (
                <CommandItem
                  key={`${hit.kind}-${hit.href}-${hit.title}`}
                  value={`${hit.kind} ${hit.href} ${hit.title}`}
                  onSelect={() => choose(hit.href)}
                >
                  <span className="min-w-0 font-medium">{hit.title}</span>
                  {["Vendors and products", "Categories and domains", "Claims and graph", "Other"].includes(group.label) && (
                    <span className="ml-auto shrink-0 text-xs text-muted-foreground">{hit.kind}</span>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}

export function SearchPanel() {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-sm font-semibold">Search the map</p>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        Vendors, products, use cases, categories, buyer seats, terms and incidents. The same search is in the header.
      </p>
      <Button type="button" variant="outline" className="mt-3" onClick={() => openSearch()}>
        <Search />
        Search
        <span className="text-xs text-muted-foreground">Ctrl K</span>
      </Button>
    </div>
  );
}
