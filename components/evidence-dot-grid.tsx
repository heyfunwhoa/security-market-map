import { cellPillStatus, type EvidenceCell } from "@/lib/compare";
import { cellStatusLabel } from "@/lib/format";
import { TRUST_MEANINGS, trustLabel } from "@/lib/evidence-labels";

/**
 * At-a-glance overview of a comparison: one dot per product and capability. Each dot links to
 * the full evidence cell in the table below it. Shape and words carry the meaning, never colour
 * alone. This is a summary of the same cells, not a score or a ranking.
 */

export const DOT_ORDER = [
  "verified",
  "vendor_published",
  "limited",
  "unverified",
  "conflicting",
  "not_supported",
  "unknown",
] as const;

const DOT_MEANINGS: Record<string, string> = {
  limited: "Evidence supports it only for a named edition, scope or condition.",
  not_supported: "A source says the product does not do this. Different from Unknown.",
};

export function dotMeaning(status: string): string {
  const trust = trustLabel(status);
  return trust ? TRUST_MEANINGS[trust] : (DOT_MEANINGS[status] ?? "");
}

export function cellAnchorId(capabilityId: string, productId: string): string {
  return `cell-${capabilityId}-${productId}`;
}

export function TrustDot({ status, className = "" }: { status: string; className?: string }) {
  const common = { width: 14, height: 14, viewBox: "0 0 14 14", "aria-hidden": true as const, focusable: false as const };
  switch (status) {
    case "verified":
      return (
        <svg {...common} className={`text-emerald-700 dark:text-emerald-400 ${className}`}>
          <circle cx="7" cy="7" r="6" fill="currentColor" />
        </svg>
      );
    case "vendor_published":
      return (
        <svg {...common} className={`text-sky-700 dark:text-sky-400 ${className}`}>
          <circle cx="7" cy="7" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case "unverified":
      return (
        <svg {...common} className={`text-amber-700 dark:text-amber-400 ${className}`}>
          <circle cx="7" cy="7" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="7" cy="7" r="2" fill="currentColor" />
        </svg>
      );
    case "conflicting":
      return (
        <svg {...common} className={`text-rose-700 dark:text-rose-400 ${className}`}>
          <circle cx="7" cy="7" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <path d="M7 1.75A5.25 5.25 0 0 1 7 12.25Z" fill="currentColor" />
        </svg>
      );
    case "limited":
      return (
        <svg {...common} className={`text-stone-700 dark:text-stone-300 ${className}`}>
          <circle cx="7" cy="7" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <path d="M1.75 7A5.25 5.25 0 0 0 12.25 7Z" fill="currentColor" />
        </svg>
      );
    case "not_supported":
      return (
        <svg {...common} className={`text-stone-700 dark:text-stone-300 ${className}`}>
          <circle cx="7" cy="7" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <path d="M3.3 10.7L10.7 3.3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...common} className={`text-stone-500 dark:text-stone-400 ${className}`}>
          <circle cx="7" cy="7" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.2 2" />
        </svg>
      );
  }
}

export function summarizeCells(statuses: string[]): { status: string; count: number }[] {
  return DOT_ORDER.map((status) => ({
    status,
    count: statuses.filter((item) => item === status).length,
  })).filter((item) => item.count > 0);
}

export function EvidenceDotGrid({
  rows,
  productIds,
  productName,
  capabilityName,
  caption,
}: {
  rows: { capabilityId: string; cells: Record<string, EvidenceCell> }[];
  productIds: string[];
  productName: (id: string) => string;
  capabilityName: (id: string) => string;
  caption: string;
}) {
  const statuses = rows.flatMap((row) => productIds.map((id) => cellPillStatus(row.cells[id])));
  const summary = summarizeCells(statuses);

  return (
    <section aria-labelledby="dot-grid-heading" className="mt-6 rounded-xl border border-border bg-card p-4">
      <h3 id="dot-grid-heading" className="text-base font-medium">
        Overview
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {statuses.length} cells:{" "}
        {summary.map((item, index) => (
          <span key={item.status}>
            {index > 0 ? ", " : ""}
            {item.count} {cellStatusLabel(item.status)}
          </span>
        ))}
        . Choose a dot to read its evidence.
      </p>
      <div
        role="region"
        aria-label="Evidence overview"
        tabIndex={0}
        className="relative mt-3 max-w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <table className="w-full min-w-[36rem] border-collapse text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col" className="p-2 text-left font-medium text-muted-foreground">
                Capability
              </th>
              {productIds.map((id) => (
                <th key={id} scope="col" className="p-2 text-center font-medium">
                  {productName(id)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.capabilityId} className="border-t border-border">
                <th scope="row" className="p-2 text-left font-normal">
                  {capabilityName(row.capabilityId)}
                </th>
                {productIds.map((id) => {
                  const status = cellPillStatus(row.cells[id]);
                  const label = cellStatusLabel(status);
                  return (
                    <td key={id} className="p-1 text-center">
                      <a
                        href={`#${cellAnchorId(row.capabilityId, id)}`}
                        aria-label={`${productName(id)}, ${capabilityName(row.capabilityId)}: ${label}. Read the evidence.`}
                        title={`${label}. ${dotMeaning(status)}`}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <TrustDot status={status} />
                      </a>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul aria-label="What the dots mean" className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
        {DOT_ORDER.filter((status) => summary.some((item) => item.status === status)).map((status) => (
          <li key={status} className="inline-flex items-center gap-1.5" title={dotMeaning(status)}>
            <TrustDot status={status} />
            {cellStatusLabel(status)}
          </li>
        ))}
      </ul>
    </section>
  );
}
