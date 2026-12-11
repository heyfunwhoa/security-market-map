import { WorkedExampleSection } from "@/components/worked-example-section";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { catalog, claimsForSubject, productById, sourceById, vendorById } from "@/lib/catalog";
import { checkoutComparisons, checkoutCoverage, checkoutPilotCriteria, checkoutPilotOffers, checkoutReleasePath, checkoutSteps } from "@/lib/data/appsec-checkout";
import { appsecExamplesPath, appsecLibraryExamples } from "@/lib/data/appsec-examples";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/page-metadata";
import { productDestination } from "@/lib/product-destination";

const title = "Secure a checkout release";
const description = "Follow a checkout release from design to production and evaluate controls against the evidence they produce.";
export const metadata = pageMetadata({ title, description, path: checkoutReleasePath });
const link = "min-h-11 inline-flex items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring";
const heading = "scroll-mt-24 text-2xl font-semibold";
const cell = "px-3 py-2.5 align-top";
const panel = "rounded-xl border border-border bg-card p-4";

export default function CheckoutReleasePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/domains/appsec", label: "Application security" }]} current={title} />
      <PageIntro kicker="Application security" title={title} lede={description} />
      <nav aria-label="On this page" className="my-5 flex flex-wrap gap-x-5 border-y border-border">
        {[["release-journey", "Release walkthrough"], ["control-boundaries", "Technology comparisons"], ["sample-coverage", "Coverage"], ["vendor-pilot", "Vendor pilot"]].map(([id, label]) => (
          <a className={link} key={id} href={`#${id}`}>{label}</a>
        ))}
      </nav>

      <WorkedExampleSection page={checkoutReleasePath} section="release-journey">
        <h2 id="release-journey" className={heading}>Release walkthrough</h2>
        <p className="mt-2 text-sm text-muted-foreground">Illustrative scenario for a checkout service that handles customer invoices and loads third-party browser scripts.</p>
        <ol className="mt-4 space-y-3">
          {checkoutSteps.map((step) => (
            <li className={panel} key={step.example}>
              <p className="text-sm text-muted-foreground">{step.workflow} · {step.owner}</p>
              <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1">{step.decision}</p>
              <p className="mt-2"><strong>Handoff.</strong> {step.handoff}</p>
              <Link className={link} href={`${appsecExamplesPath}#${step.example}`}>Open worked example</Link>
            </li>
          ))}
        </ol>
      </WorkedExampleSection>

      <section className="mt-10" aria-labelledby="control-boundaries">
        <h2 id="control-boundaries" className={heading}>Technology comparisons</h2>
        {checkoutComparisons.map(({ title, rows, sourceIds }) => (
          <div key={title} className="mt-4">
            <div className="overflow-x-auto rounded-xl border border-border" tabIndex={0} role="region" aria-label={title}>
              <table className="w-full min-w-[36rem] text-left text-sm">
                <caption className="border-b border-border bg-card p-3 text-left font-semibold">{title}</caption>
                <thead className="bg-muted"><tr>{["Technology", "Where it looks", "What it produces", "What to verify separately"].map((label) => <th className={cell} key={label} scope="col">{label}</th>)}</tr></thead>
                <tbody>{rows.map(([name, place, evidence, gap]) => <tr className="border-t border-border" key={name}><th scope="row" className={cell}>{name}</th><td className={cell}>{place}</td><td className={cell}>{evidence}</td><td className={cell}>{gap}</td></tr>)}</tbody>
              </table>
            </div>
            <ul className="flex flex-wrap gap-x-4 text-sm">{sourceIds.map((id) => {
              const source = sourceById(id)!;
              return <li key={id}><a data-atlas-citation className={link} href={source.canonicalUrl}>{source.title}</a></li>;
            })}</ul>
          </div>
        ))}
      </section>

      <section className="mt-10" aria-labelledby="sample-coverage">
        <h2 id="sample-coverage" className={heading}>Coverage for the sample release</h2>
        <p className="mt-2 text-sm text-muted-foreground">These coverage states describe the illustrative checkout release. Select an asset to see the corresponding example.</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {checkoutCoverage.map(({ asset, stage, status, decision, example }) => {
            const workedExample = appsecLibraryExamples.find((item) => item.id === example)!;
            const guide = sourceById(workedExample.sourceId)!;
            const category = catalog.categories.find((item) => item.id === workedExample.categoryId);
            return (
              <li key={asset} className={panel}>
                <h3 className="font-semibold">{asset}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{stage} · {status}</p>
                <p className="mt-2 text-sm">{decision}</p>
                <ul className="mt-1 flex flex-wrap gap-x-4 text-sm">
                  <li><Link className={link} href={`${appsecExamplesPath}#${example}`}>Worked example</Link></li>
                  <li><a className={link} href={guide.canonicalUrl}>Publisher guidance</a></li>
                  {category && <li><Link className={link} href={`/categories/${category.slug}#category-products`}>Category products and evidence</Link></li>}
                </ul>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="vendor-pilot">
        <h2 id="vendor-pilot" className={heading}>Vendor pilot for checkout scripts</h2>
        <p className="mt-2 text-sm text-muted-foreground">Use the same checkout page, observation window and approved change for both pilots. Record the offering and plan or edition before testing.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {checkoutPilotOffers.map(({ productId, claimId, prerequisite }) => {
            const product = productById(productId)!;
            const vendor = vendorById(product.vendorId)!;
            const claim = claimsForSubject("product", productId).find((item) => item.id === claimId)!;
            const source = sourceById(claim.sourceId)!;
            return (
              <article className={panel} key={productId}>
                <h3 className="text-lg font-semibold"><Link className={link} href={productDestination(product, vendor.slug)}>{product.name}</Link></h3>
                <dl className="space-y-2 text-sm">
                  <div><dt className="font-semibold">Vendor-published evidence</dt><dd>{claim.statement}</dd></div>
                  <div><dt className="font-semibold">Plan or edition in this pilot</dt><dd>Unknown until scoped. {prerequisite}</dd></div>
                  <div><dt className="font-semibold">Pilot outcome</dt><dd>Unknown until measured against the scorecard below.</dd></div>
                </dl>
                <a data-atlas-citation className={`${link} text-sm`} href={source.canonicalUrl}>{source.title}</a>
                <p className="text-xs text-muted-foreground">Source checked {formatDate(claim.lastCheckedAt)}</p>
              </article>
            );
          })}
        </div>
        <h3 className="mt-5 text-lg font-semibold">Pilot scorecard</h3>
        <dl className="mt-2 space-y-3">
          {checkoutPilotCriteria.map(({ check, evidence }) => <div className={panel} key={check}><dt className="font-semibold">{check}</dt><dd className="mt-1 text-sm">{evidence}</dd></div>)}
        </dl>
      </section>
      <Link className={`${link} mt-5`} href={appsecExamplesPath}>Browse the AppSec example library</Link>
    </main>
  );
}
