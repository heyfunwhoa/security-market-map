import { DEAL_STATUS_LABELS, timelineLayout, type Deal, type TimelineRow } from "@/lib/deals";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

/*
 * Yearly deal timeline. One row per deal on a shared calendar axis:
 * - closed: a solid blue bar from announcement to close;
 * - open: a solid amber bar from announcement to the data date, ending in a hollow marker;
 * - close not stated: the same amber bar with a diagonal texture and a dashed end marker, so it never relies on colour alone,
 *   even when the bar is too short to show the texture.
 * Colours were checked with the dataviz palette validator against the light and dark card surfaces
 * (blue-600/amber-600 light, blue-500/amber-600 dark): lightness band, chroma, CVD and contrast all pass.
 * Each bar is a link to the deal's card, with a hover/focus detail; the summary table above is the text view.
 */

const BAR = {
  closed: "bg-blue-600 dark:bg-blue-500",
  pending: "bg-amber-600",
  close_not_stated:
    "bg-amber-600 bg-[repeating-linear-gradient(135deg,transparent_0_4px,rgb(255_255_255/0.45)_4px_6px)] dark:bg-[repeating-linear-gradient(135deg,transparent_0_4px,rgb(0_0_0/0.35)_4px_6px)]",
} as const;

function describe(row: TimelineRow): string {
  const { deal } = row;
  const parts = [`${deal.acquirer.name} acquisition of ${deal.target.name}`];
  if (deal.announced) parts.push(`announced ${formatDate(deal.announced.date)}`);
  if (deal.closed) parts.push(`closed ${formatDate(deal.closed.date)}`);
  else parts.push(DEAL_STATUS_LABELS[deal.status].toLowerCase());
  if (deal.daysToClose !== null) parts.push(`${deal.daysToClose} days to close`);
  if (deal.value) parts.push(`value ${deal.value.amount}`);
  return parts.join(", ");
}

function Bar({ row, asOf }: { row: TimelineRow; asOf: string }) {
  const { deal } = row;
  const left = row.startPct ?? row.endPct;
  const width = Math.max(row.endPct - left, 0);
  const label = describe(row);
  return (
    <a
      href={`#deal-${deal.id}`}
      aria-label={label}
      className="group absolute inset-y-0 flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      style={{ right: `${100 - row.endPct}%`, width: `max(${width}%, 0.75rem)` }}
    >
      {row.startPct !== null ? (
        <span aria-hidden="true" className={cn("h-2.5 w-full rounded-full ring-2 ring-card", BAR[deal.status])} />
      ) : null}
      {row.startPct !== null ? (
        <span aria-hidden="true" className={cn("absolute left-0 size-3 -translate-x-1/2 rounded-full ring-2 ring-card", deal.status === "closed" ? BAR.closed : "bg-amber-600")} />
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "absolute right-0 size-3 translate-x-1/2 rounded-full ring-2 ring-card",
          !row.ongoing ? BAR.closed : deal.status === "close_not_stated" ? "border-2 border-dashed border-amber-600 bg-card" : "border-2 border-amber-600 bg-card",
        )}
      />
      <span
        role="presentation"
        className={cn("pointer-events-none absolute bottom-full z-10 mb-2 hidden w-max max-w-64 rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs leading-5 text-popover-foreground shadow-md group-hover:block group-focus-visible:block", row.endPct > 55 ? "right-0" : "left-0")}
      >
        <span className="block font-semibold">{deal.acquirer.name} → {deal.target.name}</span>
        {deal.announced ? <span className="block">Announced {formatDate(deal.announced.date)}</span> : null}
        <span className="block">{deal.closed ? `Closed ${formatDate(deal.closed.date)}` : `${DEAL_STATUS_LABELS[deal.status]} as of ${formatDate(asOf)}`}</span>
        {deal.expectedClose ? <span className="block text-muted-foreground">Expected {deal.expectedClose}</span> : null}
        {deal.daysToClose !== null ? <span className="block">{deal.daysToClose} days from announcement to close</span> : null}
        {deal.value ? <span className="block">Value: {deal.value.amount}</span> : null}
      </span>
    </a>
  );
}

function Swatch({ className, hollow = false, dashed = false }: { className?: string; hollow?: boolean; dashed?: boolean }) {
  return hollow ? (
    <span aria-hidden="true" className={cn("inline-block size-3 rounded-full border-2 border-amber-600 bg-card", dashed && "border-dashed")} />
  ) : (
    <span aria-hidden="true" className={cn("inline-block h-2.5 w-6 rounded-full", className)} />
  );
}

export function DealTimeline({ deals, asOf }: { deals: Deal[]; asOf: string }) {
  const layout = timelineLayout(deals, asOf);
  const asOfLabel = formatDate(asOf);
  return (
    <figure className="mt-3" aria-labelledby="deal-timeline-caption">
      <figcaption id="deal-timeline-caption" className="sr-only">
        Timeline of {deals.length} deals by year, {layout.years[0]?.year} to {layout.years.at(-1)?.year}. Each bar runs from announcement to close, or to {asOfLabel} if no close is on record. The table above lists the same deals as text.
      </figcaption>

      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground" aria-label="Legend">
        <li className="inline-flex items-center gap-2"><Swatch className={BAR.closed} />Closed: announcement to close</li>
        <li className="inline-flex items-center gap-2"><Swatch className={BAR.pending} />Announced, not closed: runs to {asOfLabel}</li>
        <li className="inline-flex items-center gap-2"><Swatch className={BAR.close_not_stated} /><Swatch hollow dashed />Close not stated</li>
        <li className="inline-flex items-center gap-2"><Swatch hollow />No close announced yet</li>
      </ul>

      <div className="mt-4 rounded-xl border border-border bg-card p-3 sm:p-4">
        {/* Year axis, aligned with the bar column. */}
        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-[minmax(0,14rem)_1fr]">
          <div className="hidden sm:block" />
          <div className="relative h-6 text-xs font-medium text-muted-foreground" aria-hidden="true">
            {layout.years.map((year) => (
              <span key={year.year} className="absolute top-0 border-l border-border pl-1.5" style={{ left: `${year.startPct}%`, width: `${year.widthPct}%` }}>
                {year.year}
              </span>
            ))}
          </div>
        </div>

        <ol className="relative">
          {layout.rows.map((row) => (
            <li key={row.deal.id} className="grid grid-cols-1 items-center gap-x-4 py-1.5 sm:grid-cols-[minmax(0,14rem)_1fr]">
              <span className="truncate text-xs sm:text-sm" title={`${row.deal.acquirer.name} → ${row.deal.target.name}`}>
                {row.deal.acquirer.name} <span aria-hidden="true" className="text-muted-foreground">→</span> {row.deal.target.name}
              </span>
              <div className="relative h-5">
                {/* Year boundaries and the data date sit behind the bars. */}
                {layout.years.slice(1).map((year) => (
                  <span key={year.year} aria-hidden="true" className="absolute inset-y-0 border-l border-border" style={{ left: `${year.startPct}%` }} />
                ))}
                <span aria-hidden="true" className="absolute inset-y-0 border-l border-dashed border-muted-foreground/60" style={{ left: `${layout.asOfPct}%` }} />
                <Bar row={row} asOf={asOf} />
              </div>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-[minmax(0,14rem)_1fr]" aria-hidden="true">
          <div className="hidden sm:block" />
          <div className="relative h-5 text-[0.7rem] text-muted-foreground">
            <span className="absolute top-1 -translate-x-full pr-1 whitespace-nowrap" style={{ left: `${layout.asOfPct}%` }}>Data date {asOfLabel}</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
