import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { catalog } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import {
  DEAL_STATUS_LABELS,
  DEAL_STATUS_TONES,
  closedDeals,
  daysOpen,
  deals,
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

function StatusBadge({ status }: { status: DealStatus }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap", DEAL_STATUS_TONES[status])}>
      {DEAL_STATUS_LABELS[status]}
    </span>
  );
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
        {step.sourceUrl ? <a className={linkClass} href={step.sourceUrl}>Source<span className="sr-only">: {step.sourceTitle}</span></a> : null}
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

function SourceLinks({ deal }: { deal: Deal }) {
  const steps = [deal.announced, deal.closed].filter((step): step is DealStep => Boolean(step?.sourceUrl));
  return (
    <>
      {steps.map((step, index) => (
        <span key={step.label}>
          {index ? " · " : null}
          <a className={linkClass} href={step.sourceUrl}>{step.label} source<span className="sr-only">: {step.sourceTitle}</span></a>
        </span>
      ))}
    </>
  );
}

function DealCard({ deal }: { deal: Deal }) {
  const open = daysOpen(deal, asOf);
  return (
    <li id={`deal-${deal.id}`} className="scroll-mt-24 rounded-xl border border-border p-4 text-sm leading-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <StatusBadge status={deal.status} />
        {open !== null ? <span className="text-xs text-muted-foreground">Open {open} {open === 1 ? "day" : "days"} as of {formatDate(asOf)}</span> : null}
        {deal.expectedClose ? <span className="text-xs text-muted-foreground">Expected close: {deal.expectedClose}</span> : null}
      </div>
      <h3 className="mt-1.5 text-base font-semibold">
        <Party party={deal.acquirer} /> <span aria-hidden="true" className="font-normal text-muted-foreground">→</span>
        <span className="sr-only">: acquisition of </span> <Party party={deal.target} />
      </h3>
      <CategoryChips deal={deal} />
      {deal.status === "closed" ? (
        <>
          <p className="mt-2 text-muted-foreground">
            {deal.announced ? `Announced ${formatDate(deal.announced.date)} · ` : null}Closed {formatDate(deal.closed?.date)} · <SourceLinks deal={deal} />
          </p>
          <details className="group mt-2">
            <summary className="inline-flex min-h-11 cursor-pointer items-center rounded-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              What the sources say
            </summary>
            <dl className="mt-1 space-y-2">
              {deal.announced ? <Step step={deal.announced} /> : null}
              {deal.closed ? <Step step={deal.closed} /> : null}
            </dl>
          </details>
        </>
      ) : (
        <dl className="mt-3 space-y-2">
          {deal.announced ? <Step step={deal.announced} /> : null}
        </dl>
      )}
    </li>
  );
}

function SummaryTable() {
  return (
    <Table scrollLabel="All deals at a glance">
      <TableCaption className="sr-only">All deals at a glance, open deals first. Select a deal to jump to its sources.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Deal</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="hidden sm:table-cell">Latest step</TableHead>
          <TableHead className="hidden sm:table-cell">Target&rsquo;s area</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[...openDeals, ...closedDeals].map((deal) => {
          const step = latestStep(deal);
          const stepText = step ? `${step.label} ${formatDate(step.date)}` : "Not stated";
          return (
            <TableRow key={deal.id}>
              <TableCell className="whitespace-normal">
                <a href={`#deal-${deal.id}`} className={linkClass}>
                  {deal.acquirer.name} <span aria-hidden="true">→</span><span className="sr-only">: acquisition of</span> {deal.target.name}
                </a>
              </TableCell>
              <TableCell className="whitespace-normal">
                <StatusBadge status={deal.status} />
                <span className="mt-1 block text-xs text-muted-foreground sm:hidden">{stepText}</span>
              </TableCell>
              <TableCell className="hidden whitespace-nowrap text-muted-foreground sm:table-cell">{stepText}</TableCell>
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

export default function DealsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }]} current="Deals & acquisitions" />
      <PageIntro
        kicker="Market changes"
        title="Deals & acquisitions"
        lede="Mergers and acquisitions that touch vendors on the map. An announced deal is not a closed one: until a close is announced, treat the target as an independent vendor. Reports of talks are not listed until a company confirms them."
      />

      <section className="mt-8" aria-labelledby="deals-at-a-glance">
        <h2 id="deals-at-a-glance" className="text-2xl">At a glance</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {deals.length} deals: {openDeals.length} open, {closedDeals.length} closed. Select a deal for its announcement, close and sources.
        </p>
        <div className="mt-3"><SummaryTable /></div>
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
