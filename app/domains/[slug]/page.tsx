import { CopyTalkTrack } from "@/components/copy-talk-track";
import { CoverageLine } from "@/components/coverage-line";
import { categoryCoverage } from "@/lib/research-coverage";
import { industrySecurityDomains, industrySecurityPath } from "@/lib/data/industry-security";
import { formatDate, verificationLabel } from "@/lib/format";
import type { Category, Domain, Product } from "@/lib/schema";
import { DomainSearchButton } from "@/components/search-panel";
import { DomainBuyerGuide } from "@/components/domain-buyer-guide";
import { domainBuyerGuides } from "@/lib/data/domain-buyer-guides";
import { productDestination } from "@/lib/product-destination";
import { SecOpsBuyerGuide } from "@/components/secops-buyer-guide";
import { PageJourney } from "@/components/page-journey";
import { Breadcrumbs } from "@/components/breadcrumbs";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaDiagram } from "@/components/area-diagram";
import { ClaimList } from "@/components/claims";
import { CloudAppShortlist, DataSecurityShortlist } from "@/components/cloud-app-shortlist";
import { domainStatusLabel } from "@/lib/domain-evidence";
import { AnnotatedText } from "@/components/annotated-text";
import { PageIntro } from "@/components/chrome";
import { catalog, domainBySlug, sourceById, vendorById } from "@/lib/catalog";
import { claimsForDomain, claimsForGlossaryTerm, glossaryForDomain, questionsForDomain } from "@/lib/domain-study";
import { aiIntersections, ecpZones, REVIEWED } from "@/lib/data/brief";
import { subAreasForDomain } from "@/lib/data/domain-sub-areas";

export function generateStaticParams() {
  return catalog.domains.map((domain) => ({ slug: domain.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: domainBySlug(slug)?.name ?? "Domain" };
}

function StandardDomainOverview({ domain, categories, products, claimCount, seen }: {
  domain: Domain; categories: Category[]; products: Product[]; claimCount: number; seen: Set<string>;
}) {
  const questions = questionsForDomain(domain.id);
  const subAreas = subAreasForDomain(domain.id);
  return (
    <>
      <PageIntro kicker={domainStatusLabel(domain.depth)} title={domain.name} lede={domain.charter} />
      <DomainHeaderFacts domain={domain} categoryCount={categories.length} productCount={products.length} claimCount={claimCount} />
      {domain.id === "secops" && <p className="mt-4 text-sm"><a href="#secops-buyer-guide" className="text-primary underline underline-offset-4">Compare seven SecOps buying decisions</a></p>}
      <PageJourney steps={[
        { href: "#study-categories", title: "Explore categories", description: "Choose a category to narrow the map and find relevant tools." },
        { href: "#study-question", title: "Understand the problem", description: "Read the buyer questions this domain answers." },
        { href: "#study-evidence", title: "Check the evidence", description: "Inspect attributed claims and what is still Unknown." },
      ]} back={{ href: "/domains", label: "Broaden to all domains" }} />
      <div className="mt-3"><CopyTalkTrack label="Copy link to this page" copiedMessage="Link copied. Paste it to your SE or into call notes." /></div>
      <section className="mt-8" aria-labelledby="study-categories">
        <h2 id="study-categories" tabIndex={-1} className="scroll-mt-24 text-2xl focus-visible:outline-2 focus-visible:outline-ring">
          Categories
        </h2>
        <div className="mt-4">
          <AreaDiagram
            title={domain.name}
            problem="Categories in this domain. A category in two domains is drawn again on the neighboring page."
            href={null}
            examples={categories.map((category) => ({
              label: category.name,
              href: `/categories/${category.slug}`,
            }))}
          />
        </div>
        <div className="mt-6 grid items-start gap-4 md:grid-cols-2">
          {categories.map((category) => (
            <article key={category.id} className="flex flex-col rounded-xl border border-border bg-card p-4">
              <h3 className="text-lg leading-snug">
                <Link href={`/categories/${category.slug}`} className="text-primary underline underline-offset-4">
                  {category.name}
                </Link>
              </h3>
              <CoverageLine coverage={categoryCoverage(category.id)} kind="category" className="mt-1" />
              <p className="mt-2 text-sm leading-6">
                <span className="font-semibold">Buyer question. </span>
                {category.buyerQuestion}
              </p>
              <details className="pt-3">
                <summary className="min-h-11 cursor-pointer rounded-sm py-2 text-sm font-medium text-primary focus-visible:ring-2 focus-visible:ring-ring">What it is</summary>
                <p className="mt-1 text-sm leading-6"><AnnotatedText text={category.definition} seen={seen} /></p>
                <Link href={`/categories/${category.slug}#category-workflow`} className="mt-2 inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">
                  See how it works
                </Link>
              </details>
            </article>
          ))}
        </div>
      </section>
      <p className="mt-6 max-w-3xl text-sm leading-6 text-muted-foreground">
        The charter, buyer questions, categories, and words are teaching notes. They are not sourced claims.
      </p>
      <section className="mt-8" aria-labelledby="study-question">
        <h2 id="study-question" tabIndex={-1} className="scroll-mt-24 text-2xl focus-visible:outline-2 focus-visible:outline-ring">
          Buyer questions
        </h2>
        {questions.length > 0 ? (
          <ul className="mt-3 grid gap-3">
            {questions.map((item) => (
              <li key={item.id} className="rounded-xl border border-border bg-card p-4">
                <p className="text-sm font-medium text-muted-foreground">{item.name}</p>
                <p className="mt-1 text-lg leading-7">{item.question}</p>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-3 grid gap-2">
            {categories.map((category) => (
              <li key={category.id} className="rounded-xl border border-border bg-card p-4 text-sm leading-6">
                {category.buyerQuestion}
              </li>
            ))}
          </ul>
        )}
      </section>
      {domain.id === "secops" && <SecOpsBuyerGuide />}
      {subAreas.length > 0 ? (
        <section className="mt-8" aria-labelledby="study-sub-areas">
          <h2 id="study-sub-areas" className="text-2xl">
            Areas inside this domain
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {subAreas.map((area) => (
              <li key={area.id}>
                <a href={`#${area.id}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  {area.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-6">
            {subAreas.map((area) => (
              <article key={area.id} id={area.id} tabIndex={-1} className="scroll-mt-24 rounded-xl border border-border bg-card p-4 focus-visible:outline-2 focus-visible:outline-ring">
                <h3 className="text-xl">{area.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground"><AnnotatedText text={area.lede} seen={seen} /></p>
                <dl className="mt-3 grid gap-3 md:grid-cols-3">
                  {area.body.map((item) => (
                    <div key={item.heading} className="rounded-lg border border-border p-3">
                      <dt className="font-semibold">
                        {item.href ? (
                          <Link href={item.href} className="text-primary underline underline-offset-4">
                            {item.heading}
                          </Link>
                        ) : (
                          item.heading
                        )}
                      </dt>
                      <dd className="mt-1 text-sm leading-6"><AnnotatedText text={item.text} seen={seen} /></dd>
                    </div>
                  ))}
                </dl>
                {area.id === "endpoint" ? (
                  <div className="mt-4">
                    <h4 className="font-semibold">Endpoint control labels</h4>
                    <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">
                      <a
                        className="text-primary underline underline-offset-4"
                        href="https://softwareanalyst.io/reports/the-ciso-guide-to-endpoint-control-and-prevention-ecp-the-next-architecture-for-endpoint-security"
                      >
                        SACR&apos;s 22 Jul 2026 report
                      </a>
                      , updated 29 Jul 2026 and re-read 27 Oct 2026, defines endpoint control and prevention as
                      visibility beyond operating systems, files, and processes. These five labels were not
                      copied into capability cells. The page did not rank products and did not say this
                      replaces endpoint detection.
                    </p>
                    <ol className="mt-3 grid gap-2 md:grid-cols-2">
                      {ecpZones.map((zone, index) => (
                        <li key={zone.zone} className="rounded-lg border border-border p-3 text-sm leading-6">
                          <span className="font-semibold">
                            {index + 1}. {zone.zone}.{" "}
                          </span>
                          {zone.meaning}
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Reviewed {REVIEWED}. Not an analyst or vendor classification.</p>
        </section>
      ) : null}
      <section className="mt-8" aria-labelledby="study-products">
        <h2 id="study-products" tabIndex={-1} className="scroll-mt-24 text-2xl focus-visible:outline-2 focus-visible:outline-ring">Products</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {products.length} products list a category in this domain as primary. That is placement on the
          map, not a capability verdict.
        </p>
        {products.length === 0 ? (
          <p className="mt-3 text-sm">No product in the seed uses a category here as its primary placement.</p>
        ) : (
          <details className="mt-3 rounded-xl border border-border bg-card p-3">
            <summary className="min-h-11 cursor-pointer py-2.5 text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-ring">
              Show all {products.length} products
            </summary>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {products.map((product) => (
              <li key={product.id}>
                <Link
                  href={productDestination(product, vendorById(product.vendorId)!.slug)}
                  className="block rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted"
                >
                  <span className="font-medium">{product.name}</span>
                  <span className="mt-0.5 block text-muted-foreground">{product.positioning}</span>
                </Link>
              </li>
            ))}
          </ul>
          </details>
        )}
      </section>
    </>
  );
}

/** Owner, budget and research counts, shown under the title on every domain page. */
export function DomainHeaderFacts({ domain, categoryCount, productCount, claimCount }: {
  domain: Domain; categoryCount: number; productCount: number; claimCount: number;
}) {
  return (
    <>
      <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm leading-6">
        <div><dt className="inline font-semibold">Typical owner</dt>{" "}<dd className="inline">{domain.typicalOwner}</dd></div>
        <div><dt className="inline font-semibold">Budget</dt>{" "}<dd className="inline">{domain.budget}</dd></div>
      </dl>
      <p className="mt-2 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">
          {categoryCount} {categoryCount === 1 ? "category" : "categories"} · {productCount} {productCount === 1 ? "product" : "products"} · {claimCount} sourced {claimCount === 1 ? "claim" : "claims"}
        </span>
      </p>
    </>
  );
}

export default async function DomainPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const domain = domainBySlug(slug);
  if (!domain) notFound();

  const categories = catalog.categories.filter((category) => domain.categoryIds.includes(category.id));
  const guide = domainBuyerGuides[domain.id];
  const terms = glossaryForDomain(domain.categoryIds, catalog.glossary);
  const claims = claimsForDomain(domain.categoryIds, catalog.claims, catalog.products, catalog.vendors);
  const seen = new Set<string>();
  const neighbors = catalog.domains.filter((item) => domain.neighborIds.includes(item.id));
  const products = catalog.products.filter((product) =>
    product.primaryCategoryIds.some((id) => domain.categoryIds.includes(id)),
  );

  const glossary = terms.length > 0 ? (
    <ul className="mt-3 grid gap-3 md:grid-cols-2">
      {terms.map((term) => (
        <li key={term.id} className="rounded-xl border border-border bg-card p-4">
          <h3 className="text-lg">
            <Link href={`/learn#${term.id}`} className="text-primary underline underline-offset-4">
              {term.term}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-6">{term.definition}</p>
              {term.sourceId && <a className="mt-2 inline-block text-sm text-primary underline underline-offset-4" href={sourceById(term.sourceId)?.canonicalUrl}>
                {sourceById(term.sourceId)?.title}
              </a>}
          {claimsForGlossaryTerm(term.id, catalog.claims).map((claim) => (
            <p key={claim.id} className="mt-3 text-sm leading-6">
              <a href={claim.sourceUrl} className="text-primary underline underline-offset-4">
                {sourceById(claim.sourceId)?.title ?? "Source"}
              </a>
            </p>
          ))}
        </li>
      ))}
    </ul>
  ) : (
    <p className="mt-3 max-w-3xl rounded-xl border border-border bg-card p-4 text-sm leading-6">
      Words for this area are not written yet.
    </p>
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/domains", label: "Domains" }]} current={domain.name} />
        <DomainSearchButton />
      </div>
      {industrySecurityDomains.includes(domain.id) && <p className="mb-4">
        <Link href={industrySecurityPath} className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">Compare industry security and AI requirements</Link>
      </p>}
      {guide ? (
        <>
          <DomainBuyerGuide domain={domain} guide={guide} categories={categories} primaryProducts={products} claimCount={claims.length} />
          {domain.id === "secops" && <SecOpsBuyerGuide />}
        </>
      ) : (
        <StandardDomainOverview domain={domain} categories={categories} products={products} claimCount={claims.length} seen={seen} />
      )}
      {domain.id === "appsec" ? (
        <details id="study-words" className="mt-6 scroll-mt-20 border-y border-border">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold">AppSec glossary ({terms.length})</summary>
          {glossary}
        </details>
      ) : (
        <section className="mt-8" aria-labelledby="study-words">
          <h2 id="study-words" tabIndex={-1} className="scroll-mt-24 text-2xl focus-visible:outline-2 focus-visible:outline-ring">Words</h2>
          {glossary}
        </section>
      )}
      <section className="mt-8" aria-labelledby="study-evidence">
        <h2 id="study-evidence" tabIndex={-1} className="scroll-mt-24 text-2xl focus-visible:outline-2 focus-visible:outline-ring">
          Evidence
        </h2>
        {domain.depth === "mapped" ? (
          <p className="mt-3 max-w-3xl rounded-xl border border-border bg-card p-4 text-sm leading-6">
            This domain has {claims.length} linked {claims.length === 1 ? "claim" : "claims"}. A product without documented capability evidence stays Unknown.
          </p>
        ) : (
          <div className="mt-3 max-w-3xl rounded-xl border border-border bg-card p-4 text-sm leading-6">
            <p>
              Claims in this domain carry a source, a date, and a label. Vendor said this means the
              company published it. Verified means an independent or primary public source. A blank cell is Unknown.
            </p>
            <p className="mt-3">
              <Link href="/learn" className="text-primary underline underline-offset-4">
                Open the learn page
              </Link>
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {catalog.scenarios.map((scenario) => (
                <li key={scenario.id}>
                  <Link href={`/learn?scenario=${scenario.id}#scenarios`} className="text-primary underline underline-offset-4">
                    {scenario.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-4">
          {claims.length > 2 ? (
            <>
              <ClaimList claims={claims.slice(0, 2)} />
              <details className="mt-4 rounded-xl border border-border bg-card p-4">
                <summary className="min-h-11 cursor-pointer py-3 font-medium focus-visible:outline-2 focus-visible:outline-ring">
                  Browse the remaining {claims.length - 2} claims
                </summary>
                <ul className="divide-y divide-border">
                  {claims.slice(2).map((claim) => (
                    <li key={claim.id} className="py-3">
                      <p className="text-xs text-muted-foreground">
                        {verificationLabel(claim.verificationStatus)} · {sourceById(claim.sourceId)?.publisher} · Checked {formatDate(claim.lastCheckedAt)}
                      </p>
                      <Link href={`/sources?claim=${encodeURIComponent(claim.id)}`} className="block min-h-11 py-2 text-sm leading-6 text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
                        {claim.statement}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </>
          ) : <ClaimList claims={claims} />}
        </div>
      </section>
      {domain.id === "ai" ? (
        <section className="mt-6">
          <p className="text-sm text-muted-foreground">Reviewed {REVIEWED}. That label is not a review of the 3 Sep 2026 and 22 Jul 2026 sentences in the charter. Those sentences are not Gartner categories, and they are not capability cells.</p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-muted/60">
                <tr>
                  <th className="p-3">Neighboring control</th>
                  <th className="p-3">Where it meets AI security</th>
                </tr>
              </thead>
              <tbody>
                {aiIntersections.map((row) => (
                  <tr key={row.domain} className="border-t border-border align-top">
                    <td className="p-3">
                      <Link href={row.href} className="text-primary underline underline-offset-4">
                        {row.domain}
                      </Link>
                    </td>
                    <td className="p-3">{row.intersection}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {domain.id !== "appsec" && <section className="mt-8">
        <h2 className="text-2xl">Neighboring domains</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {neighbors.map((item) => (
            <li key={item.id}>
              <Link
                href={`/domains/${item.slug}`}
                className="rounded-full border border-border px-3 py-1 text-sm hover:bg-muted"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>}
      {domain.id === "appsec" ? (
        <details id="study-shortlist" tabIndex={-1} className="mt-6 scroll-mt-20 border-y border-border">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold">Cloud and application security shortlist</summary>
          <CloudAppShortlist domainId={domain.id} />
        </details>
      ) : <CloudAppShortlist domainId={domain.id} />}
      <DataSecurityShortlist domainId={domain.id} />

    </main>
  );
}
