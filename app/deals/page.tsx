import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DealTimeline } from "@/components/deal-timeline";
import { PageIntro } from "@/components/chrome";
import { ArrowRight, CircleCheck, CircleHelp, Clock, ExternalLink, Info, type LucideIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { catalog } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import {
  DEAL_STATUS_LABELS,
  DEAL_STATUS_MEANINGS,
  DEAL_STATUS_TONES,
  closedDeals,
  daysOpen,
  deals,
  medianDaysToClose,
  openDeals,
  type Deal,
  type DealParty,
  type DealStatus,
  type DealStep,
} from "@/lib/deals";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Deals & acquisitions",
  description: "Security mergers and acquisitions on the map: deals announced but not closed, and recently closed deals, each with its source.",
};

const linkClass = "text-primary underline underline-offset-4";
const asOf = catalog.asOf;

const STATUS_ICONS: Record<DealStatus, LucideIcon> = { pending: Clock, close_not_stated: CircleHelp, closed: CircleCheck };

/** shadcn Badge with a lucide icon; the text label always carries the meaning, the icon and tone only reinforce it. */
function StatusBadge({ status }: { status: DealStatus }) {
  const Icon = STATUS_ICONS[status];
  return (
    <Badge variant="outline" className={cn("h-auto", DEAL_STATUS_TONES[status])}>
      <Icon aria-hidden="true" data-icon="inline-start" />
      {DEAL_STATUS_LABELS[status]}
    </Badge>
  );
}

function DealName({ deal, linkParties = false }: { deal: Deal; linkParties?: boolean }) {
  return (
    <>
      {linkParties ? <Party party={deal.acquirer} /> : deal.acquirer.name}
      <ArrowRight aria-hidden="true" className="mx-1 inline size-3.5 align-[-0.125em] text-muted-foreground" />
      <span className="sr-only">: acquisition of </span>
      {linkParties ? <Party party={deal.target} /> : deal.target.name}
    </>
  );
}

function SourceIcon() {
  return <ExternalLink aria-hidden="true" className="ml-0.5 inline size-3 align-[-0.1em]" />;
}

function Party({ party }: { party: DealParty }) {
  return party.href ? <Link href={party.href} className={linkClass}>{party.name}</Link> : <span>{party.name}</span>;
}

function latestStep(deal: Deal): DealStep | undefined {
  return deal.closed ?? deal.announced;
}

function Step({ step }: { step: DealStep }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{step.label} · {formatDate(step.date)}</dt>
      <dd className="mt-0.5">
        {step.summary}{" "}
        {step.sourceUrl ? <a data-atlas-citation className={linkClass} href={step.sourceUrl}>Source<SourceIcon /><span className="sr-only">: {step.sourceTitle}</span></a> : null}
      </dd>
    </div>
  );
}

function CategoryChips({ deal }: { deal: Deal }) {
  if (!deal.targetCategories.length) return null;
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={`Where ${deal.target.name} sits on the map`}>
      {deal.targetCategories.map((category) => (
        <li key={category.id}>
          <Link
            href={category.href}
            className="inline-flex min-h-8 items-center rounded-md border border-border px-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {category.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Progress track: a filled dot per step on record. An unfinished deal ends in a hollow
 * "Close" dot on a dashed line, so where a deal stands is visible before reading the text.
 */
function DealTrack({ deal, withSummaries }: { deal: Deal; withSummaries: boolean }) {
  const pending = deal.status !== "closed";
  const steps = [deal.announced, deal.closed].filter((step): step is DealStep => Boolean(step));
  return (
    <ol aria-label="Deal progress" className={cn("mt-3 space-y-3 border-l-2 pl-4", pending ? "border-dashed border-border" : "border-border")}>
      {steps.map((step) => (
        <li key={step.label} className="relative">
          <span aria-hidden="true" className="absolute top-1.5 -left-[1.3rem] size-3 rounded-full bg-primary ring-4 ring-card" />
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{step.label}</span> · {formatDate(step.date)}
            {!withSummaries && step.sourceUrl ? (
              <> · <a data-atlas-citation className={linkClass} href={step.sourceUrl}>Source<SourceIcon /><span className="sr-only">: {step.sourceTitle}</span></a></>
            ) : null}
          </p>
          {withSummaries ? (
            <p className="mt-0.5">
              {step.summary}{" "}
              {step.sourceUrl ? <a data-atlas-citation className={linkClass} href={step.sourceUrl}>Source<SourceIcon /><span className="sr-only">: {step.sourceTitle}</span></a> : null}
            </p>
          ) : null}
        </li>
      ))}
      {pending ? (
        <li className="relative">
          <span aria-hidden="true" className="absolute top-1.5 -left-[1.3rem] size-3 rounded-full border-2 border-muted-foreground bg-card ring-4 ring-card" />
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Close</span> ·{" "}
            {deal.status === "close_not_stated" ? "date not stated" : "not announced yet"}
            {deal.expectedClose ? <> · expected {deal.expectedClose}</> : null}
          </p>
        </li>
      ) : null}
    </ol>
  );
}

/** The deal value exactly as its cited source states it, linked to that source; otherwise an explicit "not stated". */
function DealValueLine({ deal, compact = false }: { deal: Deal; compact?: boolean }) {
  if (!deal.value) return <span className="text-muted-foreground">{compact ? "Not stated" : "Value: not stated in the cited sources"}</span>;
  return (
    <span>
      {compact ? null : <span className="text-muted-foreground">Value: </span>}
      <a data-atlas-citation className={cn(linkClass, "font-medium")} href={deal.value.sourceUrl}>
        {deal.value.amount}
        <SourceIcon />
        <span className="sr-only">, source: {deal.value.sourceTitle}</span>
      </a>
      {compact ? null : <span className="text-muted-foreground"> · {deal.value.detail}</span>}
    </span>
  );
}

function DealCard({ deal }: { deal: Deal }) {
  const open = daysOpen(deal, asOf);
  return (
    <li id={`deal-${deal.id}`} className="deal-card scroll-mt-24 rounded-xl border border-border bg-card p-4 text-sm leading-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <StatusBadge status={deal.status} />
        {open !== null ? <span className="text-xs text-muted-foreground">Open {open} {open === 1 ? "day" : "days"} as of {formatDate(asOf)}</span> : null}
        {deal.daysToClose !== null ? <span className="text-xs text-muted-foreground">Closed in {deal.daysToClose} days</span> : null}
      </div>
      <h3 className="mt-1.5 text-base font-semibold"><DealName deal={deal} linkParties /></h3>
      <CategoryChips deal={deal} />
      <p className="mt-2 text-sm"><DealValueLine deal={deal} /></p>
      {deal.status === "closed" ? (
        <>
          <DealTrack deal={deal} withSummaries={false} />
          <Accordion type="single" collapsible className="mt-1">
            <AccordionItem value="sources" className="border-0">
              <AccordionTrigger className="min-h-11 items-center text-primary">What the sources say</AccordionTrigger>
              <AccordionContent>
                <dl className="space-y-2">
                  {deal.announced ? <Step step={deal.announced} /> : null}
                  {deal.closed ? <Step step={deal.closed} /> : null}
                </dl>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </>
      ) : (
        <DealTrack deal={deal} withSummaries />
      )}
    </li>
  );
}

function StatusLegend() {
  return (
    <Popover>
      <PopoverTrigger className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm text-primary underline underline-offset-4 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        <Info aria-hidden="true" className="size-4" />What the statuses mean
      </PopoverTrigger>
      <PopoverContent aria-label="What the statuses mean">
        <ul className="space-y-3">
          {(Object.keys(DEAL_STATUS_LABELS) as DealStatus[]).map((status) => (
            <li key={status}>
              <StatusBadge status={status} />
              <p className="mt-1 leading-6 text-muted-foreground">{DEAL_STATUS_MEANINGS[status]}</p>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

function SummaryTable({ rows, label }: { rows: Deal[]; label: string }) {
  return (
    <Table scrollLabel={label}>
      <TableCaption className="sr-only">{label}. Select a deal to jump to its sources.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Deal</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden sm:table-cell">Latest step</TableHead>
          <TableHead className="hidden md:table-cell">Value</TableHead>
          <TableHead className="hidden sm:table-cell">Target&rsquo;s area</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((deal) => {
          const step = latestStep(deal);
          const stepText = step ? `${step.label} ${formatDate(step.date)}` : "Not stated";
          return (
            <TableRow key={deal.id}>
              <TableCell className="whitespace-normal">
                <a href={`#deal-${deal.id}`} className={linkClass}><DealName deal={deal} /></a>
              </TableCell>
              <TableCell className="whitespace-normal">
                <StatusBadge status={deal.status} />
                <span className="mt-1 block text-xs text-muted-foreground sm:hidden">{stepText}</span>
              </TableCell>
              <TableCell className="hidden whitespace-nowrap text-muted-foreground sm:table-cell">
                {stepText}
                {deal.daysToClose !== null ? <span className="block text-xs">{deal.daysToClose} days to close</span> : null}
              </TableCell>
              <TableCell className="hidden whitespace-normal md:table-cell"><DealValueLine deal={deal} compact /></TableCell>
              <TableCell className="hidden whitespace-normal text-muted-foreground sm:table-cell">
                {deal.targetCategories[0]?.name ?? "Not on the map"}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

const TABS = [
  { value: "all", label: "All", rows: [...openDeals, ...closedDeals] },
  { value: "open", label: "Open", rows: openDeals },
  { value: "closed", label: "Closed", rows: closedDeals },
];

/** Radix Tabs filter the summary. "All" is the default, so the first paint and no-JS readers see every deal. */
function SummaryTabs() {
  return (
    <Tabs defaultValue="all" className="mt-3">
      <TabsList aria-label="Filter deals by status" className="h-11! group-data-horizontal/tabs:h-11">
        {TABS.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} className="min-h-9 px-3">
            {tab.label} <span className="text-muted-foreground">({tab.rows.length})</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map((tab) => (
        <TabsContent
          key={tab.value}
          value={tab.value}
          className="data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:duration-150 motion-reduce:animate-none"
        >
          <SummaryTable rows={tab.rows} label={`${tab.label} deals at a glance`} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

export default function DealsPage() {
  const median = medianDaysToClose(deals);
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }]} current="Deals & acquisitions" />
      <PageIntro
        kicker="Market changes"
        title="Deals & acquisitions"
        lede="Mergers and acquisitions that touch vendors on the map. An announced deal is not a closed one: until a close is announced, treat the target as an independent vendor. Reports of talks are not listed until a company confirms them."
      />

      <section className="mt-8" aria-labelledby="deals-at-a-glance">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="deals-at-a-glance" className="text-2xl">At a glance</h2>
          <StatusLegend />
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {deals.length} deals: {openDeals.length} open, {closedDeals.length} closed. Select a deal for its announcement, close and sources.
        </p>
        <SummaryTabs />
      </section>

      <section className="mt-10" aria-labelledby="deal-timeline">
        <h2 id="deal-timeline" className="text-2xl">Timeline by year</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Every deal on one calendar, oldest first. Hover or focus a bar for its dates; select it to jump to the deal.
          {median ? ` Median time from announcement to close: ${median.days} days, across the ${median.count} closed deals with both dates on record.` : null}
        </p>
        <DealTimeline deals={deals} asOf={asOf} />
      </section>

      <section className="mt-10" aria-labelledby="open-deals">
        <h2 id="open-deals" className="text-2xl">Announced, not closed</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Each shows the announcement, including any expected-close timing the companies gave. Nothing here is a forecast.
        </p>
        <ol className="mt-3 space-y-3">{openDeals.map((deal) => <DealCard key={deal.id} deal={deal} />)}</ol>
      </section>

      <section className="mt-10" aria-labelledby="closed-deals">
        <h2 id="closed-deals" className="text-2xl">Closed</h2>
        <p className="mt-1 text-sm text-muted-foreground">Newest close first. Open &ldquo;What the sources say&rdquo; for the full announcement and close wording.</p>
        <ol className="mt-3 space-y-3">{closedDeals.map((deal) => <DealCard key={deal.id} deal={deal} />)}</ol>
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        Each deal also appears in the &ldquo;Acquisitions and renames&rdquo; section of the vendor&rsquo;s own page. To see where a company sits in the market, start from{" "}
        <Link href="/domains" className={linkClass}>Explore domains</Link> or <Link href="/landscape" className={linkClass}>Browse products</Link>.
      </p>
    </main>
  );
}
