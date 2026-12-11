import { CoverageLine } from "@/components/coverage-line";
import { PageActions } from "@/components/page-actions";
import { vendorCoverage } from "@/lib/research-coverage";
import { GitGuardianBuyerQuestions, GitGuardianPlatformProfile } from "@/components/gitguardian-platform-profile";
import { VendorRoadmap } from "@/components/vendor-roadmap";
import { CompanyResearchGaps, companyResearchGaps } from "@/components/company-research-gaps";
import { productDestination } from "@/lib/product-destination";
import { productComparisonUrl, shortlistUrl } from "@/lib/landscape-shortlist";
import { landscapeFilterUrl, initialLandscapeFilters, productSectionId } from "@/lib/landscape-filters";
import { ProductBuyerContext } from "@/components/product-buyer-context";
import { VendorAtAGlance } from "@/components/vendor-at-a-glance";
import { ProductSectionNav } from "@/components/product-section-nav";
import { Timeline, TimelineContent, TimelineItem } from "@/components/ui/timeline";
import { TRUST_TONES, type TrustLabel } from "@/lib/evidence-labels";
import { ChevronDown } from "lucide-react";
import { isProductResearchSlug } from "@/lib/product-research";
import { ProfileBreadcrumbs, ProfileLink } from "@/components/catalog-profile-navigation";
import Link from "next/link";
import { notFound } from "next/navigation";
import { correctionUrl, vendorAdditionUrl } from "@/lib/corrections";
import { SomethingOff } from "@/components/something-off";
import { capabilitiesWithoutClaims, relationshipGroups, vendorTrail } from "@/lib/vendor-wayfinding";
import { vendorTimeline } from "@/lib/vendor-timeline";
import { VendorPrintBrief } from "@/components/vendor-print-brief";
import { vendorBrief } from "@/lib/vendor-brief";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/page-metadata";
import { ClaimList } from "@/components/claims";
import { PageIntro, StatusPill } from "@/components/chrome";
import { ResearchPanelLive } from "@/components/research-panel-live";
import {
  catalog,
  claimsForSubject,
  productsForVendor,
  productById,
  relationshipsForProduct,
  sourceById,
  vendorById,
  vendorBySlug,
} from "@/lib/catalog";
import { availabilityLabel, formatDate, scopeLabel } from "@/lib/format";
import { evidenceSummary } from "@/lib/evidence-summary";
import { dealsForVendor } from "@/lib/deals";
import { previewHashicorpMonitor } from "@/lib/research/vendor-monitor";

export function generateStaticParams() {
  return catalog.vendors.map((vendor) => ({ slug: vendor.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = vendorBySlug(slug);
  if (!vendor) return { title: "Vendor" };
  return pageMetadata({ title: vendor.name, description: vendor.positioning, path: `/vendors/${vendor.slug}` });
}

export default async function VendorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = vendorBySlug(slug);
  if (!vendor) notFound();
  const products = productsForVendor(vendor.id);
  const gaps = companyResearchGaps[vendor.id];
  const vendorClaims = claimsForSubject("vendor", vendor.id);
  const productClaims = products.flatMap((product) => claimsForSubject("product", product.id));
  const events = catalog.events
    .filter((event) => event.vendorId === vendor.id)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const stories = catalog.stories.filter((story) => story.vendorId === vendor.id);
  const vendorDeals = dealsForVendor(vendor.id);
  const prices = catalog.pricing.filter((price) => products.some((product) => product.id === price.productId));
  const timeline = vendorTimeline(events, [...vendorClaims, ...productClaims], catalog.sources);
  const monitor = vendor.id === "hashicorp" ? await previewHashicorpMonitor() : null;
  const summary = evidenceSummary([...vendorClaims, ...productClaims], catalog.capabilities);
  const unknownCapabilities = capabilitiesWithoutClaims(products, [...vendorClaims, ...productClaims], catalog.capabilities);
  const related = relationshipGroups(products.flatMap((product) => relationshipsForProduct(product.id)));
  const productFor = (edgeProductIds: string[]) => products.find((product) => edgeProductIds.includes(product.id));

  const trail = vendorTrail(vendor, catalog.categories, catalog.domains);
  const briefScenario = related.map((group) => ({
    heading: group.heading,
    lines: [...new Set(group.edges.flatMap((edge) => {
      const product = productFor([edge.fromProductId, edge.toProductId]);
      const other = product && productById(edge.fromProductId === product.id ? edge.toProductId : edge.fromProductId);
      return other ? [other.name] : [];
    }))],
  }));

  const notResearched = [
    related.length === 0 && "related products",
    vendorDeals.length === 0 && events.length === 0 && "acquisitions or renames",
    vendorClaims.length === 0 && "company-level claims",
    stories.length === 0 && "customer stories",
    prices.length === 0 && "pricing",
  ].filter((item): item is string => Boolean(item));

  // Template order for every vendor page (docs/product/page-templates.md): what it is, what it
  // does, what it sells, where it's bought, what changed, commercial signals, then the questions
  // still open for the call.
  const pageSections = [
    { id: "at-a-glance", label: "At a glance" },
    { id: "evidence", label: "Evidence" },
    ...(vendorClaims.length > 0 ? [{ id: "company-claims", label: "Company claims" }] : []),
    { id: "products", label: products.length === 1 ? "Product" : `Products (${products.length})` },
    ...(related.length > 0 ? [{ id: "related-heading", label: "Where it's bought" }] : []),
    ...(vendorDeals.length > 0 || events.length > 0 ? [{ id: "deals", label: "Acquisitions" }] : []),
    { id: "change-log", label: "What changed" },
    { id: gaps ? "research-gaps" : "open-questions", label: "Questions for the call" },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <VendorPrintBrief
        name={vendor.name}
        trail={trail.map((crumb) => crumb.label)}
        positioning={vendor.positioning}
        brief={vendorBrief(products.flatMap((product) => product.primaryCategoryIds), [...vendorClaims, ...productClaims], catalog)}
        scenario={briefScenario}
        questions={vendor.openQuestions}
        changes={events.filter((event) => event.date).slice(0, 4).map((event) => `${formatDate(event.date)} ${event.title}`)}
        asOf={catalog.asOf}
        url={`${SITE_URL.replace(/^https:\/\//, "")}/vendors/${vendor.slug}`}
      />
      <ProfileBreadcrumbs catalogFallback={{ href: landscapeFilterUrl(initialLandscapeFilters, vendor.name), label: "Catalog results" }} trail={trail} current={vendor.name} />
      <PageIntro kicker="Company" title={vendor.name} lede={vendor.positioning} />
      <CoverageLine coverage={vendorCoverage(vendor.id)} kind="vendor" className="mt-2" />
      <PageActions kind="vendor" href={`/vendors/${vendor.slug}`} name={vendor.name} />
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <StatusPill status={vendor.verificationStatus} />
        {vendor.formerNames.map((name) => (
          <span key={name} className="text-sm text-muted-foreground">
            Formerly {name}
          </span>
        ))}
        <span className="text-sm text-muted-foreground">
          <SomethingOff label="Suggest a correction" record={`vendor:${vendor.id}`} />
        </span>
        <a
          className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href={vendorAdditionUrl({ id: vendor.id, name: vendor.name })}
          referrerPolicy="no-referrer"
          data-print="hide"
        >
          Suggest profile research (public GitHub issue)
        </a>
      </div>
      <ProductSectionNav sections={pageSections} />
      <VendorAtAGlance vendor={vendor} categories={catalog.categories} sourceFor={sourceById} lastChecked={summary.lastChecked ?? null} />
      {vendor.id === "gitguardian" && <>
        <GitGuardianBuyerQuestions />
        <GitGuardianPlatformProfile />
      </>}
      <VendorRoadmap vendorId={vendor.id} vendorName={vendor.name} />
      {gaps && <a href="#research-gaps" className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">Research gaps</a>}
      {products.length > 1 && <nav aria-label="Find a product on this company page" className="mt-4" data-print="hide">
        <details className="rounded-lg border border-border bg-card px-4">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">Jump to a product ({products.length})</summary>
          <ul className="grid gap-x-5 pb-2 sm:grid-cols-2">
            {[...products].sort((a, b) => a.name.localeCompare(b.name)).map((product) => <li key={product.id}>
              <a className="inline-flex min-h-11 items-center text-sm text-primary underline" href={`#${productSectionId(product.id)}`}>{product.name}</a>
            </li>)}
          </ul>
        </details>
      </nav>}
      <section id="evidence" tabIndex={-1} aria-labelledby="evidence-summary" className="vp-section mt-6 scroll-mt-24 rounded-xl border border-border bg-card p-4">
        <h2 id="evidence-summary" className="text-lg font-semibold">Evidence on this page</h2>
        {summary.total === 0 ? (
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            No current sourced claim yet. Everything below is the map&apos;s placement, not evidence about the product.
          </p>
        ) : (
          <>
            <ul aria-label="Claims by how far they were checked" className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              {summary.labelCounts.map(([label, count]) => (
                <li key={label} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${TRUST_TONES[label as TrustLabel] ?? "border-border"}`}>
                  <span className="font-semibold tabular-nums">{count}</span> {label}
                </li>
              ))}
              {summary.lastChecked ? <li className="text-muted-foreground">Last checked {formatDate(summary.lastChecked)}</li> : null}
            </ul>
            {summary.capabilityNames.length > 0 ? (
              <ul aria-label="Capabilities with a claim" className="mt-3 flex flex-wrap gap-2">
                {summary.capabilityNames.map((name) => (
                  <li key={name} className="rounded-full border border-border px-3 py-1 text-sm">{name}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">No claim is tied to a specific capability yet.</p>
            )}
          </>
        )}
        {unknownCapabilities.length > 0 ? (
          <div className="mt-4 border-t border-border pt-4">
            <h3 className="text-sm font-semibold">Unknown: no source found yet</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Capabilities in this company&apos;s categories with no recorded claim. Unknown is not the same as not supported.
            </p>
            <ul aria-label="Capabilities without a claim" className="mt-3 flex flex-wrap gap-2">
              {unknownCapabilities.map((capability) => (
                <li key={capability.id} className="rounded-full border border-dashed border-stone-500 px-3 py-1 text-sm">{capability.name}</li>
              ))}
            </ul>
            <a
              className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4"
              href={correctionUrl({ path: `/vendors/${vendor.slug}`, title: `Source for ${vendor.name}`, record: `vendor:${vendor.id}` })}
              data-print="hide"
            >
              Know a source? Suggest it
            </a>
          </div>
        ) : null}
      </section>
      {monitor ? <ResearchPanelLive initial={monitor} /> : null}

      {vendorClaims.length > 0 ? <section id="company-claims" tabIndex={-1} className="vp-section mt-10 scroll-mt-24">
        <h2 className="text-2xl">Company-level claims</h2>
        <div className="mt-3">
          <ClaimList claims={vendorClaims} />
        </div>
      </section> : null}

      <section id="products" tabIndex={-1} className="vp-section mt-8 scroll-mt-24">
        <h2 className="text-2xl">Products</h2>
        {products.length === 0 && <div className="mt-2 text-sm">
          <p>No product is mapped to this company yet.</p>
          <ul className="flex flex-wrap gap-x-4" aria-label="Company categories">
            {catalog.categories.filter((category) => vendor.primaryCategoryIds.includes(category.id)).map((category) => <li key={category.id}>
              <Link href={`/categories/${category.slug}`} className="inline-flex min-h-11 items-center text-primary underline">{category.name}</Link>
            </li>)}
          </ul>
        </div>}
        <ul className="mt-3 grid gap-3">
          {products.map((product) => (
            <li key={product.id} id={productSectionId(product.id)} tabIndex={-1} className="scroll-mt-24 rounded-xl border border-border bg-card p-4 target:ring-2 target:ring-ring">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold">{isProductResearchSlug(product.slug) ? <ProfileLink href={`/products/${product.slug}`} className="inline-flex min-h-11 items-center break-words text-primary underline underline-offset-4 hover:underline">{product.name}</ProfileLink> : product.name}</h3>
                {product.availability !== "unknown" && <StatusPill status={product.availability} />}
              </div>
              <p className="mt-2 text-sm leading-6">{product.positioning}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                {availabilityLabel(product.availability)}. {product.availabilityNote}
              </p>
              <a className="mt-1 inline-flex min-h-11 items-center text-sm text-primary underline-offset-4 hover:underline" href={product.officialUrl}>
                Product source
              </a>
              <ProfileLink href={productComparisonUrl(product)} className="ml-3 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4">Compare {product.name}</ProfileLink>
              <div className="mt-3">
                <h4 className="mb-3 font-semibold">Product evidence and research gaps</h4>
                <ClaimList claims={claimsForSubject("product", product.id)} linkable />
                <details className="vp-disclosure group mt-4 rounded-lg border border-border px-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                    Who buys this, and the decision they make
                    <ChevronDown aria-hidden="true" className="vp-chevron size-4 shrink-0 text-muted-foreground group-open:rotate-180" />
                  </summary>
                  <div className="pb-4">
                    <ProductBuyerContext categories={catalog.categories} primaryIds={product.primaryCategoryIds} adjacentIds={product.adjacentCategoryIds} />
                  </div>
                </details>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {related.length > 0 ? <section className="mt-10" aria-labelledby="related-heading">
        <h2 id="related-heading" tabIndex={-1} className="scroll-mt-24 text-2xl">Related products by use case</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Only links recorded with a reason, in a named buyer scenario. Products are never paired because they share a category.</p>
        {related.map((group) => (
          <div key={group.heading} className="mt-5">
            <h3 className="text-lg font-semibold">{group.heading}</h3>
            {group.note ? <p className="mt-1 text-sm text-muted-foreground">{group.note}</p> : null}
            <ul className="mt-3 space-y-3">
              {group.edges.map((edge) => {
                const product = productFor([edge.fromProductId, edge.toProductId]);
                if (!product) return null;
                const otherId = edge.fromProductId === product.id ? edge.toProductId : edge.fromProductId;
                const other = productById(otherId);
                const otherVendor = other && vendorById(other.vendorId);
                const source = edge.sourceId && sourceById(edge.sourceId);
                const useCase = catalog.useCases.find((item) => item.id === edge.useCaseId);
              return (
                <li key={`${product.id}-${edge.id}`} className="rounded-xl border border-border p-4 text-sm leading-6">
                  <StatusPill status={edge.type} />
                  <p className="mt-2">
                    <span className="font-medium">{product.name}</span> and{" "}
                    {other && otherVendor ? (
                      <ProfileLink href={productDestination(other, otherVendor.slug)} className="font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
                        {other.name}
                      </ProfileLink>
                    ) : other?.name} for{" "}
                    <Link href={`/use-cases/${useCase?.slug ?? ""}`} className="text-primary underline underline-offset-4">
                      {useCase?.name}
                    </Link>
                    .
                  </p>
                  <p className="mt-1 text-muted-foreground">{edge.rationale}</p>
                  {other && edge.type === "direct_competitor" && <ProfileLink href={shortlistUrl([product.id, other.id], edge.useCaseId)} className="mr-4 inline-flex min-h-11 items-center text-primary underline underline-offset-4">Compare {product.name} and {other.name}</ProfileLink>}
                  {source && (
                    <a data-atlas-citation href={source.url} className="mt-1 inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
                      {source.publisher} · {source.title}
                    </a>
                  )}
                </li>
              );
              })}
            </ul>
          </div>
        ))}
      </section> : null}

      {vendorDeals.length > 0 || events.length > 0 ? <section id="deals" tabIndex={-1} className="vp-section mt-10 scroll-mt-24">
        <h2 className="text-2xl">Acquisitions and renames</h2>
        {vendorDeals.length ? (
          <p className="mt-1 text-sm text-muted-foreground">
            {vendorDeals.map((deal, index) => (
              <span key={deal.id}>
                {index ? ", " : null}
                <a href={`/deals#deal-${deal.id}`} className="text-primary underline underline-offset-4">
                  {deal.acquirer.name} → {deal.target.name}
                </a>
              </span>
            ))}{" "}
            · <Link href="/deals" className="text-primary underline underline-offset-4">See all deals and acquisitions</Link>
          </p>
        ) : null}
        {events.length > 0 ? (
          <ol className="mt-3 space-y-3">
            {events.map((event) => (
              <li key={event.id} className="rounded-xl border border-border p-4 text-sm leading-6">
                <p className="text-xs text-muted-foreground">{formatDate(event.date)}</p>
                <p className="font-semibold">{event.title}</p>
                <p className="mt-1">{event.summary}</p>
                <a data-atlas-citation className="text-primary underline underline-offset-4" href={sourceById(event.sourceId)?.url}>
                  Source
                </a>
              </li>
            ))}
          </ol>
        ) : null}
      </section> : null}

      <section id="change-log" tabIndex={-1} className="vp-section mt-10 scroll-mt-24" aria-labelledby="change-log-heading">
        <h2 id="change-log-heading" className="text-2xl">What changed</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Built from the dates on this company&apos;s events and claims. Nothing here is added by hand. The full claims are above.</p>
        {timeline.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">No dated change yet.</p>
        ) : (
          <Timeline className="mt-4">
            {timeline.slice(0, 12).map((entry, index, shown) => (
              <TimelineItem key={`${entry.date}-${entry.kind}-${index}`} state={entry.kind === "checked" ? "future" : "past"} last={index === shown.length - 1}>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{formatDate(entry.date)} · {entry.label}</p>
                <TimelineContent className="mt-0.5">
                  <p className="line-clamp-3">{entry.text}</p>
                  {entry.href ? <a href={entry.href} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Source</a> : null}
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        )}
        {timeline.length > 12 ? <p className="mt-3 text-sm text-muted-foreground">Showing the 12 most recent of {timeline.length} entries.</p> : null}
      </section>

      {stories.length > 0 ? <section className="mt-10">
        <h2 id="customer-stories" className="scroll-mt-24 text-2xl">Customer stories</h2>
        <ul className="mt-3 space-y-3">
            {stories.map((story) => (
              <li key={story.id} className="rounded-xl border border-border p-4 text-sm leading-6">
                <StatusPill status={story.proofType} />
                <h3 className="mt-2 font-semibold">
                  <a data-atlas-citation className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring" href={sourceById(story.sourceId)?.url}>
                    {story.title}
                  </a>
                </h3>
                <p className="mt-1">{story.summary}</p>
              </li>
            ))}
          </ul>
      </section> : null}

      {prices.length > 0 ? <section className="mt-10">
        <h2 className="text-2xl">Pricing signals</h2>
          <ul className="mt-3 space-y-3">
            {prices.map((price) => (
              <li key={price.id} className="rounded-xl border border-border p-4 text-sm leading-6">
                <StatusPill status={price.signalType} />
                <p className="mt-2">{price.statement}</p>
                <p className="mt-1 text-muted-foreground">{price.caveats}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
                  {sourceById(price.sourceId)?.url ? (
                    <a
                      className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                      href={sourceById(price.sourceId)?.url}
                      aria-label={`Open pricing source: ${price.statement}`}
                    >
                      {sourceById(price.sourceId)?.title ?? "Pricing source"}
                    </a>
                  ) : null}
                  <span>Checked <time dateTime={price.asOf}>{price.asOf}</time></span>
                </div>
              </li>
            ))}
          </ul>
      </section> : null}

      {gaps ? (
        <CompanyResearchGaps gaps={gaps} questions={vendor.openQuestions} claims={productClaims} />
      ) : (
        <section id="open-questions" tabIndex={-1} className="vp-section mt-10 scroll-mt-24">
          <h2 className="text-2xl">Open questions</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
            {vendor.openQuestions.map((question) => <li key={question}>{question}</li>)}
          </ul>
        </section>
      )}

      {notResearched.length > 0 ? (
        <section className="mt-10" aria-labelledby="not-researched">
          <h2 id="not-researched" className="text-lg font-semibold">Not researched yet</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            Nothing is recorded for {notResearched.join(", ")}. Missing here means no one has looked yet, not that none exists.
          </p>
        </section>
      ) : null}

      <section className="mt-10 border-t border-border pt-6 text-sm leading-6 text-muted-foreground" aria-labelledby="about-profile">
        <h2 id="about-profile" className="text-base font-semibold text-foreground">About this profile</h2>
        <p className="mt-1">
          Status: <StatusPill status={vendor.verificationStatus} />. The status says how far this company record has been reviewed, not how good the company is.
        </p>
        {vendor.identityScopes.length > 0 ? (
          <p className="mt-2">
            Scope tags used for filtering: {vendor.identityScopes.map(scopeLabel).join(", ")}. These are a research starting point, not a certified coverage claim.
          </p>
        ) : null}
      </section>
    </main>
  );
}
