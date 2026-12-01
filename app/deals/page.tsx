import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { DEAL_STATUS_LABELS, closedDeals, openDeals, type Deal, type DealParty, type DealStep } from "@/lib/deals";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Deals & acquisitions",
  description: "Security mergers and acquisitions on the map: deals announced but not closed, and recently closed deals, each with its source.",
};

const linkClass = "text-primary underline underline-offset-4";

function Party({ party }: { party: DealParty }) {
  return party.href ? <Link href={party.href} className={linkClass}>{party.name}</Link> : <span>{party.name}</span>;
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

function DealCard({ deal }: { deal: Deal }) {
  return (
    <li className="rounded-xl border border-border p-4 text-sm leading-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold">
          <Party party={deal.acquirer} /> <span className="font-normal text-muted-foreground">→</span> <Party party={deal.target} />
        </h3>
        <span className="rounded-full border border-border px-2 py-0.5 text-xs">{DEAL_STATUS_LABELS[deal.status]}</span>
      </div>
      <dl className="mt-2 space-y-2">
        {deal.announced ? <Step step={deal.announced} /> : null}
        {deal.closed ? <Step step={deal.closed} /> : null}
      </dl>
    </li>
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

      <section className="mt-8" aria-labelledby="open-deals">
        <h2 id="open-deals" className="text-2xl">Announced, not closed</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {openDeals.length} deals. Each shows the announcement, including any expected-close timing the companies gave. Nothing here is a forecast.
        </p>
        <ol className="mt-3 space-y-3">{openDeals.map((deal) => <DealCard key={deal.id} deal={deal} />)}</ol>
      </section>

      <section className="mt-10" aria-labelledby="closed-deals">
        <h2 id="closed-deals" className="text-2xl">Closed</h2>
        <p className="mt-1 text-sm text-muted-foreground">{closedDeals.length} deals, newest close first.</p>
        <ol className="mt-3 space-y-3">{closedDeals.map((deal) => <DealCard key={deal.id} deal={deal} />)}</ol>
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        Each deal also appears in the &ldquo;Acquisitions and renames&rdquo; section of the vendor&rsquo;s own page. To see where a company sits in the market, start from{" "}
        <Link href="/domains" className={linkClass}>Explore domains</Link> or <Link href="/landscape" className={linkClass}>Browse products</Link>.
      </p>
    </main>
  );
}
