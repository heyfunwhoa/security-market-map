"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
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
type SearchRequest = { query?: string; inDomain?: boolean };

export function openSearch(query?: string, inDomain = false) {
  window.dispatchEvent(new CustomEvent<SearchRequest>(OPEN_SEARCH_EVENT, { detail: { query, inDomain } }));
}

export function DomainSearchButton() {
  return <Button type="button" variant="outline" size="sm" className="mb-5 min-h-11" onClick={() => openSearch("", true)}>
    <Search aria-hidden="true" />Search this domain
  </Button>;
}

type SearchData = { hits: SearchHit[]; aliases: AliasGroups };
let searchData: Promise<SearchData> | null = null;

/** Fetches the search index once per page load; later calls reuse the same request. */
export function loadSearchData(): Promise<SearchData> {
  searchData ??= fetch("/api/search-index")
    .then((response) => {
      if (!response.ok) throw new Error(`search index ${response.status}`);
      return response.json() as Promise<SearchData>;
    })
    .catch((error) => {
      searchData = null; // allow a retry on the next open
      throw error;
    });
  return searchData;
}

export function SearchCommand() {
  const [data, setData] = useState<SearchData | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const hits = useMemo(() => data?.hits ?? [], [data]);
  const aliases = useMemo(() => data?.aliases ?? [], [data]);
  // Fetch the index the first time search is opened or about to be (button hover or focus,
  // the home search, Ctrl K). loadSearchData reuses one request, so repeat calls are cheap.
  const ensureData = () => {
    setLoadFailed(false);
    loadSearchData().then(setData, () => setLoadFailed(true));
  };
  const router = useRouter();
  const pathname = usePathname();
  const domain = useMemo(() => hits.find((hit) => hit.kind === "Domain" && hit.href === pathname), [hits, pathname]);
  const [inDomain, setInDomain] = useState(false);
  const domainId = inDomain ? domain?.domainIds?.[0] : undefined;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const navigating = useRef(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ranked = useMemo(() => searchHits(query, hits, aliases, domainId), [query, hits, aliases, domainId]);
  const groups = useMemo(() => groupSearchHits(ranked), [ranked]);
  const lastTracked = useRef("");

  // Keep the query in memory only, to avoid duplicate events while typing.
  useEffect(() => {
    const term = query.trim().toLowerCase();
    if (!open || term.length < 2) {
      lastTracked.current = "";
      return;
    }
    if (!data || term === lastTracked.current) return;
    const timer = window.setTimeout(() => {
      lastTracked.current = term;
      track("search", { results: ranked.length });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [open, query, ranked, data]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) {
          setOpen(false);
          setQuery("");
        } else {
          openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          setInDomain(false);
          ensureData();
          setOpen(true);
        }
      }
    }
    function onOpen(event: Event) {
      const detail = (event as CustomEvent<SearchRequest>).detail;
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setQuery(detail?.query ?? "");
      setInDomain(detail?.inDomain ?? false);
      ensureData();
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpen);
    };
  }, [open]);

  function choose(hit: SearchHit) {
    const term = query.trim().toLowerCase();
    if (term.length >= 2 && term !== lastTracked.current) {
      lastTracked.current = term;
      track("search", { results: ranked.length });
    }
    track("search_result_selected", { kind: hit.kind });
    const href = hit.href;
    navigating.current = true;
    setOpen(false);
    setQuery("");
    const target = new URL(href, window.location.href);
    if (target.hash && target.pathname === window.location.pathname && target.search === window.location.search) {
      // A native fragment change also reveals results inside an inactive workflow.
      if (window.location.hash === target.hash) {
        const element = document.getElementById(decodeURIComponent(target.hash.slice(1)));
        element?.scrollIntoView({ block: "start" });
        element?.focus({ preventScroll: true });
        window.dispatchEvent(new Event("hashchange"));
      } else window.location.assign(target.href);
      return;
    }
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
        onClick={() => openSearch()}
        onPointerEnter={ensureData}
        onFocus={ensureData}
        aria-label="Search the map"
        aria-keyshortcuts="Control+K Meta+K"
      >
        <Search />
        <span className="hidden sm:inline lg:hidden xl:inline">Search</span>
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
        description="Find products, categories, buyer workflows, worked examples, standards and evidence across the map."
      >
        <CommandInput
          ref={inputRef}
          value={query}
          onValueChange={setQuery}
          placeholder="Search a problem, product or standard"
          aria-label="Search the map"
        />
        {domain && <div role="group" aria-label="Search scope" className="flex shrink-0 flex-wrap gap-1 border-b border-border px-2 py-1">
          {[{ label: domain.title, local: true }, { label: "Whole map", local: false }].map(({ label, local }) => (
            <Button key={label} type="button" size="sm" variant={inDomain === local ? "secondary" : "ghost"}
              className="min-h-11" aria-pressed={inDomain === local}
              onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") event.stopPropagation(); }}
              onClick={() => { setInDomain(local); inputRef.current?.focus(); }}>{label}</Button>
          ))}
        </div>}
        <CommandList aria-label="Search results">
          <CommandEmpty>
            {loadFailed ? "Search didn't load. Close and try again." : !data ? "Loading search…" : query.trim().length < 2 ? "Type at least two letters." : domainId ? "No matches in this domain. Try Whole map or another term." : "No matches. Try another name, acronym or problem."}
          </CommandEmpty>
          {groups.map((group) => (
            <CommandGroup key={group.label} heading={group.label}>
              {group.hits.map((hit) => (
                <CommandItem
                  key={`${hit.kind}-${hit.href}-${hit.title}`}
                  value={`${hit.kind} ${hit.href} ${hit.title}`}
                  onSelect={() => choose(hit)}
                >
                  <span className="min-w-0 font-medium">{hit.title}</span>
                  {["Vendors and products", "Categories and domains", "Buyer workflows and examples", "Standards and practices", "Claims and graph", "Other"].includes(group.label) && (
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
        Find vendors, products, buyer workflows, worked examples and standards from any page.
      </p>
      <Button type="button" variant="outline" className="mt-3" onClick={() => openSearch()}>
        <Search />
        Search
        <span className="text-xs text-muted-foreground">Ctrl K</span>
      </Button>
    </div>
  );
}
