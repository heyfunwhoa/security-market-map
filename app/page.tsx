import Link from "next/link";
import { StatusPill } from "@/components/chrome";
import { HeroSearch } from "@/components/hero-search";
import { HomeJobs } from "@/components/home-jobs";
import { StackAtlasHero } from "@/components/stack-atlas-hero";
import { catalog, productById, securityClaims, securityDomains, sourceById, vendorById } from "@/lib/catalog";
import {
  productsWithoutCapabilityEvidence,
  reviewQueue,
  staleSources,
} from "@/lib/coverage";
import { TRUST_FAMILIES, type TrustFamily } from "@/lib/evidence-labels";
import { formatDate } from "@/lib/format";
import { claimSubject, domainProductCounts, featuredUseCases, SAMPLE_CLAIM_ID, trustBreakdown } from "@/lib/home-sections";
import { WHATS_NEW_KIND_LABEL, whatsNew } from "@/lib/whats-new";
import { INCIDENT_KIND_LABELS, incidentFeed } from "@/lib/incident-feed";
import { DEAL_STATUS_LABELS, deals, openDeals } from "@/lib/deals";
import { productDestination } from "@/lib/product-destination";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: SITE_URL } };

/** Domain tiles shown on phones before "See all"; tablet and desktop show every domain. */
const PHONE_DOMAIN_TILES = 6;

const FAMILY_BAR: Record<TrustFamily, string> = {
  Checked: "bg-emerald-700 dark:bg-emerald-400",
  "Has a source": "bg-sky-700 dark:bg-sky-400",
  "Not settled": "bg-amber-600 dark:bg-amber-400",
  "No evidence": "bg-stone-400",
};

function productHref(productId: string): string | undefined {
  const product = productById(productId);
  const vendor = product && vendorById(product.vendorId);
  return product && vendor ? productDestination(product, vendor.slug) : undefined;
}

export default function HomePage() {
  const sample = catalog.claims.find((claim) => claim.id === SAMPLE_CLAIM_ID);
  const sampleSource = sample && sourceById(sample.sourceId);
  const sampleSubject = sample && claimSubject(sample, catalog, productHref);
  const featured = featuredUseCases(catalog);
  const productCounts = domainProductCounts(catalog);
  const breakdown = trustBreakdown(catalog.claims);
  const totalClaims = breakdown.reduce((sum, item) => sum + item.count, 0);
  // Security claims only: pilot families (KRU-398) show their claims on their own domain pages.
  const unsourcedProducts = productsWithoutCapabilityEvidence(catalog.products, catalog.claims);
  const stale = staleSources(catalog.sources, catalog.asOf);
  const queue = reviewQueue(catalog.claims);
  const feed = whatsNew({ incidents: incidentFeed, deals, claims: securityClaims });

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start lg:gap-10">
      <section aria-labelledby="home-title" className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          For AEs, SEs, and analysts preparing customer conversations
        </p>
        <h1 id="home-title" className="mt-3 text-4xl tracking-tight text-balance sm:text-5xl">
          Start with a vendor, a problem or a term
        </h1>
        <HeroSearch />
        <nav aria-label="Popular starting points" className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Popular:</span>
          {featured.slice(0, 3).map(({ useCase }) => (
            <Link key={useCase.id} href={`/use-cases/${useCase.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              {useCase.name}
            </Link>
          ))}
        </nav>

      </section>
      <StackAtlasHero className="hidden w-full lg:mt-6 lg:block" />
      </div>

      <HomeJobs />

      {sample && sampleSubject ? (
        <figure aria-labelledby="sample-claim" className="mt-10 max-w-3xl rounded-xl border border-border border-l-4 border-l-sky-700 bg-card p-5 dark:border-l-sky-400">
          <figcaption id="sample-claim" className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            What every claim here looks like
          </figcaption>
          <p className="mt-2 text-base leading-7">{sample.statement}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <StatusPill status={sample.verificationStatus} />
            {sampleSubject.href ? <Link href={sampleSubject.href} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">{sampleSubject.name}</Link> : <span>{sampleSubject.name}</span>}
            <a href={sample.sourceUrl} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Source{sampleSource ? `: ${sampleSource.publisher}` : ""}</a>
            <span>Checked {formatDate(sample.lastCheckedAt)}</span>
            <Link href="/methodology" className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">What the labels mean</Link>
          </div>
        </figure>
      ) : null}

      <section className="mt-14" aria-labelledby="market-domains">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 id="market-domains" tabIndex={-1} className="scroll-mt-24 text-3xl tracking-tight">Security domains</h2>
          <div className="flex flex-wrap gap-x-4 text-sm text-primary">
            <Link href="/domains" className="inline-flex min-h-11 items-center underline">Open the full domain map</Link>
            <Link href="/categories" className="inline-flex min-h-11 items-center underline">Categories A–Z</Link>
          </div>
        </div>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {securityDomains.map((domain, index) => (
            // Phones show the first few domains and a link to the rest, to shorten the scroll
            // before use cases. Hidden tiles stay out of the tab order with display: none.
            <li key={domain.id} className={index >= PHONE_DOMAIN_TILES ? "hidden sm:block" : undefined}>
              <Link href={`/domains/${domain.slug}`} className="flex h-full min-h-11 flex-col gap-1 rounded-xl border border-border bg-card px-4 py-3 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <span className="font-medium">{domain.name}</span>
                <span className="text-sm text-muted-foreground">{domain.categoryIds.length} categories · {productCounts[domain.id]} products</span>
              </Link>
            </li>
          ))}
        </ul>
        {securityDomains.length > PHONE_DOMAIN_TILES ? (
          <Link href="/domains" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4 sm:hidden">
            See all {securityDomains.length} domains
          </Link>
        ) : null}
      </section>

      <section className="mt-14" aria-labelledby="questions-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 id="questions-heading" className="text-3xl tracking-tight">Use cases</h2>
          <Link href="/use-cases" className="inline-flex min-h-11 items-center text-sm text-primary underline">All {catalog.useCases.length} use cases</Link>
        </div>
        <ul className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ useCase, category }) => (
            <li key={useCase.id}>
              <Link href={`/use-cases/${useCase.slug}`} className="flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-4 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                {category ? <span className="text-sm text-muted-foreground">{category}</span> : null}
                <span className="font-heading text-xl leading-snug">{useCase.buyerQuestion}</span>
                <span className="mt-auto text-sm text-primary">{useCase.name} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 rounded-xl border border-border bg-card p-5" aria-labelledby="evidence-heading">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <h2 id="evidence-heading" className="text-lg font-semibold">{totalClaims} claims, each labelled</h2>
          <div role="img" aria-label={breakdown.map((item) => `${item.count} ${item.label}`).join(", ")} className="flex h-2.5 min-w-48 flex-1 overflow-hidden rounded-full bg-muted">
            {breakdown.map((item) => (
              <span key={item.label} className={FAMILY_BAR[TRUST_FAMILIES[item.label]]} style={{ width: `${(item.count / totalClaims) * 100}%` }} />
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {breakdown.map((item) => `${item.count} ${item.label}`).join(" · ")}. As of {formatDate(catalog.asOf)}. Not a ranking, and Unknown stays Unknown.
        </p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {unsourcedProducts.length} products have no capability claim yet, {queue.length} claims are waiting for review, and {stale.length} sources are past their recrawl window.
        </p>
        <div className="mt-2 flex flex-wrap gap-x-5 text-sm">
          <Link href="/methodology" className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">How to read this map</Link>
          <Link href="/sources?view=review" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Open the source ledger</Link>
          <Link href="/learn" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Glossary</Link>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="whats-new-heading">
        <h2 id="whats-new-heading" tabIndex={-1} className="scroll-mt-24 text-3xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring">What&apos;s new</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Incidents, deals and claims checked against their sources, newest first. Map as of {formatDate(catalog.asOf)}.
        </p>
        <ul className="mt-3">
          {feed.map((item) => (
            <li key={item.key} className="min-w-0 border-b border-border py-3 text-sm leading-6">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <span className="font-semibold tracking-[0.12em] text-primary uppercase">{WHATS_NEW_KIND_LABEL[item.kind]}</span>
                <span className="text-muted-foreground">{formatDate(item.date)}</span>
                {item.incident ? <span className="text-muted-foreground">· {INCIDENT_KIND_LABELS[item.incident.incident.kind]}</span> : null}
                {item.deal ? <span className="text-muted-foreground">· {DEAL_STATUS_LABELS[item.deal.status]}</span> : null}
                {item.claim ? <StatusPill status={item.claim.verificationStatus} /> : null}
              </p>
              {item.incident ? (
                <>
                  <Link href={`/incidents/${item.incident.slug}`} className="mt-1 block font-semibold underline-offset-4 hover:underline">{item.incident.incident.title}</Link>
                  <p className="text-xs text-muted-foreground">Source: {item.incident.sources.map((source) => source.publisher).join(", ")}</p>
                </>
              ) : null}
              {item.deal ? (
                <>
                  <a href={`/deals#deal-${item.deal.id}`} className="mt-1 block font-semibold underline-offset-4 hover:underline">
                    {item.deal.acquirer.name} <span aria-hidden="true">→</span><span className="sr-only">: acquisition of</span> {item.deal.target.name}
                  </a>
                  {item.deal.targetCategories[0] ? <p className="text-xs text-muted-foreground">{item.deal.targetCategories[0].name}</p> : null}
                </>
              ) : null}
              {item.claim ? (() => {
                const subject = claimSubject(item.claim, catalog, productHref);
                return (
                  <p className="mt-1">
                    {subject.href ? <Link href={subject.href} className="font-semibold text-primary underline underline-offset-4">{subject.name}</Link> : <span className="font-semibold">{subject.name}</span>}
                    {" · "}
                    <span className="line-clamp-2 inline">{item.claim.statement}</span>
                  </p>
                );
              })() : null}
            </li>
          ))}
        </ul>
        <p className="mt-3 flex flex-wrap gap-x-6 text-sm">
          <Link href="/incidents" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">All {incidentFeed.length} reviewed incidents</Link>
          <Link href="/deals" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">All {deals.length} deals ({openDeals.length} not closed)</Link>
          <Link href="/methodology#trust-labels" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">How claims are labelled</Link>
        </p>
      </section>
    </main>
  );
}
