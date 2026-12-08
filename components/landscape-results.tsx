"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import type { LandscapeEdge, LandscapeRow } from "@/components/landscape-browser";
import { ProductInspector } from "@/components/product-inspector";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusPill } from "@/components/chrome";
import { withCatalogReturn } from "@/lib/landscape-filters";
import { shortlistUrl } from "@/lib/landscape-shortlist";

type SortKey = "product" | "company" | "availability";
const SORT_LABELS: Record<SortKey, string> = { product: "Product A–Z", company: "Company A–Z", availability: "Availability (documented first)" };
const AVAILABILITY_ORDER = ["generally_available", "limited", "announced", "legacy_name", "unknown"];

/** Orders table rows; ties fall back to product name so the order never jumps between renders. */
export function sortLandscapeRows(rows: LandscapeRow[], key: SortKey): LandscapeRow[] {
  const byName = (a: LandscapeRow, b: LandscapeRow) => a.productName.localeCompare(b.productName);
  const rank = (row: LandscapeRow) => {
    const index = AVAILABILITY_ORDER.indexOf(row.availability);
    return index === -1 ? AVAILABILITY_ORDER.length : index;
  };
  return [...rows].sort((a, b) =>
    key === "company" ? a.vendorName.localeCompare(b.vendorName) || byName(a, b)
    : key === "availability" ? rank(a) - rank(b) || byName(a, b)
    : byName(a, b));
}

function CopyLinkButton() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };
  return <>
    <button type="button" onClick={copy} className={action}>Copy link to this view</button>
    <span role="status" aria-live="polite" className="inline-flex min-h-11 items-center text-sm text-muted-foreground">
      {status === "copied" ? "Link copied. It includes your filters and shortlist." : status === "failed" ? "Couldn't copy. Copy the address bar instead." : ""}
    </span>
  </>;
}

const action = "inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function LandscapeResults({ rows, allRows, edges, categories, useCases, useCase, relation, selected, updateShortlist, catalogUrl, children }: {
  selected: string[]; updateShortlist: (productId: string | null) => string[]; catalogUrl: string;
  rows: LandscapeRow[]; allRows: LandscapeRow[]; edges: LandscapeEdge[];
  categories: { id: string; label: string; slug: string }[]; useCases: { id: string; label: string }[];
  useCase: string; relation: string; children: ReactNode;
}) {
  const [view, setView] = useState("table");
  const [sort, setSort] = useState<SortKey>("product");
  const sorted = sortLandscapeRows(rows, sort);
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const [announcement, setAnnouncement] = useState("");
  const hidden = selected.filter((id) => !rows.some((row) => row.productId === id)).length;
  const toggle = (id: string, restoreFocus = false) => {
    const next = updateShortlist(id);
    const name = allRows.find((row) => row.productId === id)?.productName ?? id;
    setAnnouncement(`${name} ${next.includes(id) ? "added to" : "removed from"} shortlist. ${next.length} of 4 selected.${next.length === 4 ? " Limit reached; remove a product to select another." : ""}`);
    if (restoreFocus) summaryRef.current?.focus();
  };
  if (rows.length === 0 && selected.length === 0) return null;
  return <div className="mt-4 space-y-4">
    <div role="group" aria-label="Result view" className="flex flex-wrap gap-2">
      {["table", "cards"].map((mode) => <button key={mode} type="button" aria-pressed={view === mode} onClick={() => setView(mode)} className={`${action} ${view === mode ? "bg-muted font-semibold" : ""}`}>{mode === "table" ? "Selection table" : "Detailed cards"}</button>)}
    </div>
    <section aria-label="Comparison shortlist" className={`rounded-xl border border-border bg-card p-3 ${selected.length ? "sticky top-0 z-10 shadow-sm" : ""}`}>
      <p ref={summaryRef} tabIndex={-1} className="font-medium rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{selected.length} of 4 selected{hidden ? ` · ${hidden} outside current filters` : ""}</p>
      <p role="status" aria-atomic="true" className="sr-only">{announcement}</p>
      {selected.length > 0 && <ul className="mt-3 flex flex-wrap gap-2">{selected.map((id) => <li key={id}><button type="button" className={action} onClick={() => toggle(id, true)} aria-label={`Remove ${allRows.find((row) => row.productId === id)?.productName ?? id} from comparison`}>{allRows.find((row) => row.productId === id)?.productName ?? id} ×</button></li>)}</ul>}
      <div className="mt-3 flex flex-wrap gap-2">
        {selected.length >= 2 ? <Link href={withCatalogReturn(shortlistUrl(selected, useCase), catalogUrl)} className={`${action} bg-primary text-primary-foreground`}>Compare selected</Link> : <button type="button" disabled className={`${action} opacity-50 max-sm:hidden`}>Select at least 2 to compare</button>}
        <CopyLinkButton />
        {selected.length > 0 && <button type="button" onClick={() => { updateShortlist(null); setAnnouncement("Shortlist cleared. 0 of 4 selected."); summaryRef.current?.focus(); }} className={action}>Clear shortlist</button>}
      </div>
    </section>
    {view === "cards" ? children : <div className="rounded-xl border border-border">
      <div className="flex flex-wrap items-center gap-2 border-b border-border p-3">
        <label htmlFor="landscape-sort" className="text-sm font-medium">Sort by</label>
        <select id="landscape-sort" value={sort} onChange={(event) => setSort(event.target.value as SortKey)} className="min-h-11 rounded-md border border-border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          {(Object.keys(SORT_LABELS) as SortKey[]).map((key) => <option key={key} value={key}>{SORT_LABELS[key]}</option>)}
        </select>
        <span className="text-sm text-muted-foreground">{rows.length} {rows.length === 1 ? "product" : "products"}</span>
      </div>
      <Table scrollLabel="Products matching your filters">
        <TableCaption className="p-3">Products matching your filters. Scroll horizontally on narrow screens. Select at most four; deselect one to replace it.</TableCaption>
        <TableHeader><TableRow><TableHead scope="col">Select</TableHead><TableHead scope="col">Product / vendor</TableHead><TableHead scope="col" className="hidden sm:table-cell">Category context</TableHead><TableHead scope="col" className="hidden sm:table-cell">Availability</TableHead><TableHead scope="col">Inspect</TableHead></TableRow></TableHeader>
        <TableBody>{sorted.map((row) => <TableRow key={row.productId} data-state={selected.includes(row.productId) ? "selected" : undefined}>
          <TableCell><label className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center"><Checkbox checked={selected.includes(row.productId)} disabled={selected.length >= 4 && !selected.includes(row.productId)} onCheckedChange={() => toggle(row.productId)} aria-label={`Select ${row.productName} for comparison`} className="motion-reduce:transition-none" /></label></TableCell>
          <TableHead scope="row" className="min-w-24 whitespace-normal sm:min-w-48"><Link className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring" href={withCatalogReturn(row.detailHref, catalogUrl)}>{row.productName}</Link><p><Link href={withCatalogReturn(`/vendors/${row.vendorSlug}`, catalogUrl)} className="inline-flex min-h-11 items-center font-normal text-primary underline">Company · {row.vendorName}</Link></p></TableHead>
          <TableCell className="hidden min-w-48 max-w-72 whitespace-normal sm:table-cell">{categories.filter((item) => row.categoryIds.includes(item.id)).map((item) => item.label).join(" · ") || "Unknown"}</TableCell>
          <TableCell className="hidden sm:table-cell"><StatusPill status={row.availability} /></TableCell>
          <TableCell><ProductInspector catalogUrl={catalogUrl} row={row} categories={categories} useCases={useCases} related={edges.filter((edge) => edge.productId === row.productId && (useCase === "all" || edge.useCaseId === useCase) && (relation === "all" || edge.type === relation))} /></TableCell>
        </TableRow>)}{rows.length === 0 && <TableRow><TableCell colSpan={5}>No products match these filters. Your shortlist is retained above.</TableCell></TableRow>}</TableBody>
      </Table>
    </div>}
  </div>;
}
