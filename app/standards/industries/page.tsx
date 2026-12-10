import Link from "next/link";
import { tenantPilotPath } from "@/lib/data/tenant-pilot";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { catalog, productById, sourceById, vendorById } from "@/lib/catalog";
import { industryDataControls, industryDataPriorities } from "@/lib/data/industry-data-controls";
import { industryProductPilots } from "@/lib/data/industry-product-evidence";
import { productDestination } from "@/lib/product-destination";
import { formatDate } from "@/lib/format";
import { appsecSsdlcPath } from "@/lib/data/appsec-ssdlc";
import { industryAiReferences, industrySecurity, industrySecurityPath } from "@/lib/data/industry-security";
import { pageMetadata } from "@/lib/page-metadata";
import { cisaSectors, industries } from "@/lib/data/industries";
import { frameworksForIndustry } from "@/lib/industries";

const title = "Industry security and AI requirements";
const description = "Compare application security, cloud controls and AI oversight across six industries. Use the example evidence and publisher guidance to scope each deployment.";
export const metadata = pageMetadata({ title, description, path: industrySecurityPath });
const link = "inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring";

function PublisherReferences({ entries }: { entries: { sourceId: string; scope: string }[] }) {
  return <ul className="space-y-2">
    {entries.map(({ sourceId, scope }) => {
      const source = sourceById(sourceId)!;
      return <li key={sourceId}>
        <p>{scope}</p>
        <a data-atlas-citation className={link} href={source.canonicalUrl}>{source.title}</a>
      </li>;
    })}
  </ul>;
}

function ProductPilot({ controlId }: { controlId: string }) {
  const pilot = industryProductPilots[controlId];
  const category = catalog.categories.find((item) => item.id === pilot.categoryId);
  const claims = (pilot.claimIds ?? []).flatMap((id) => {
    const claim = catalog.claims.find((item) => item.id === id && item.subjectType === "product" && item.verificationStatus === "vendor_published");
    const product = claim && productById(claim.subjectId);
    const vendor = product && vendorById(product.vendorId);
    const source = claim && sourceById(claim.sourceId);
    return claim && product && vendor && source ? [{ claim, product, vendor, source }] : [];
  });
  return <details className="mt-3 border-t border-border pt-1">
    <summary className="min-h-11 cursor-pointer py-2.5 font-semibold focus-visible:outline-2 focus-visible:outline-ring">
      Product evidence and pilot
    </summary>
    <p><strong>Pilot check.</strong> {pilot.check}</p>
    {claims.length === 0 && <p className="mt-2 text-muted-foreground"><strong>Unknown.</strong> This check has no product-specific evidence linked in the map yet.</p>}
    {claims.map(({ claim, product, vendor, source }) => <section key={claim.id} className="mt-3 rounded-lg border border-border p-3">
      <h4 className="font-semibold"><Link className={link} href={productDestination(product, vendor.slug)}>{product.name}</Link></h4>
      <p><strong>Vendor-published.</strong> {claim.statement}</p>
      {claim.notes && <p className="mt-2">{claim.notes}</p>}
      <p className="mt-2"><strong>Buyer-specific edition, scope and pilot result.</strong> Unknown until verified.</p>
      <a data-atlas-citation className={link} href={source.canonicalUrl}>{source.title}</a>
      <p className="text-xs text-muted-foreground">Source checked {formatDate(claim.lastCheckedAt)}</p>
    </section>)}
    {category && <Link className={`${link} mt-1`} href={`/categories/${category.slug}#category-products`}>Explore {category.name.toLowerCase()} products</Link>}
  </details>;
}

export default function IndustrySecurityPage() {
  return <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
    <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/standards", label: "Standards & practices" }]} current={title} />
    <PageIntro kicker="Standards & practices" title={title} lede={description} />
    <nav aria-label="Industries and shared controls" className="my-5 flex flex-wrap gap-x-5 border-y border-border text-sm">
      {industrySecurity.map(({ id, name }) => <a key={id} className={link} href={`#${id}`}>{name}</a>)}
      <a className={link} href="#data-controls">Data security and governance</a>
      <a className={link} href="#ai-guidance">Shared AI guidance</a>
    </nav>
    <p className="max-w-3xl text-sm leading-6">Begin with the system, data and intended use. Apply the shared control baseline, then check whether the organization, product and deployment fall within each requirement. The scenarios and evidence below are illustrative.</p>
    <div className="mt-2 flex flex-wrap gap-x-5 text-sm">
      <Link className={link} href={appsecSsdlcPath}>Secure development crosswalk</Link>
      <Link className={link} href="/domains/cloud">Cloud security</Link>
      <Link className={link} href="/domains/data">Data security</Link>
      <Link className={link} href="/domains/ai">AI security</Link>
    </div>
    {industrySecurity.map(({ id, name, scenario, references, app, cloud, ai, evidence }) => (
      <section key={id} aria-labelledby={id} className="mt-7 rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 id={id} className="scroll-mt-24 text-xl font-semibold">{name}</h2>
        <p className="mt-2">{scenario}</p>
        {id === "saas" && <Link className={link} href={tenantPilotPath}>Run the SaaS AI search pilot</Link>}
        <dl className="mt-4 grid gap-3 text-sm leading-6 md:grid-cols-3">
          {[["AppSec", app], ["Cloud", cloud], ["AI", ai]].map(([label, detail]) => <div key={label} className="rounded border border-border p-3">
            <dt className="font-semibold">{label}</dt><dd>{detail}</dd>
          </div>)}
          <div className="md:col-span-3">
            <dt className="font-semibold">Data controls to review</dt>
            <dd><ul className="flex flex-wrap gap-x-4">{industryDataPriorities[id].map((controlId) => (
              <li key={controlId}><a className={link} href={`#data-${controlId}`}>{industryDataControls.find((control) => control.id === controlId)?.name}</a></li>
            ))}</ul></dd>
          </div>
          <div className="md:col-span-3"><dt className="font-semibold">Evidence to retain</dt><dd>{evidence}</dd></div>
          <div className="md:col-span-3"><dt className="font-semibold">Applicability and publisher guidance</dt><dd><PublisherReferences entries={references} /></dd></div>
        </dl>
      </section>
    ))}
    <section aria-labelledby="data-controls" className="mt-8">
      <h2 id="data-controls" className="scroll-mt-24 text-xl font-semibold">Data security and governance</h2>
      <p className="my-2 max-w-3xl text-sm leading-6">Use these shared controls to choose tests and evidence. Confirm the framework edition, system boundary and applicability before treating a reference as an assessment requirement.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {industryDataControls.map(({ id, name, practice, evidence, owner, references }) => (
          <article key={id} id={`data-${id}`} className="scroll-mt-24 rounded-xl border border-border bg-card p-4 text-sm leading-6 target:outline-2 target:outline-ring">
            <h3 className="text-base font-semibold">{name}</h3>
            <p className="mt-2">{practice}</p>
            <dl className="mt-3 space-y-2">
              <div><dt className="font-semibold">Typical owner</dt><dd>{owner}</dd></div>
              <div><dt className="font-semibold">Illustrative evidence to retain</dt><dd>{evidence}</dd></div>
              <div><dt className="font-semibold">Control and requirement references</dt><dd><PublisherReferences entries={references} /></dd></div>
            </dl>
            <ProductPilot controlId={id} />
          </article>
        ))}
      </div>
    </section>
    <section aria-labelledby="ai-guidance" className="mt-8 text-sm leading-6">
      <h2 id="ai-guidance" className="scroll-mt-24 text-xl font-semibold">Shared AI guidance</h2>
      <p className="my-2">Record the intended use, data sources, provider and deployment roles, approval authority, evaluation results and review triggers. Apply sector requirements alongside the AI review where both are in scope.</p>
      <PublisherReferences entries={industryAiReferences} />
    </section>
    <section aria-labelledby="industry-reference" className="mt-8 text-sm leading-6">
      <h2 id="industry-reference" className="scroll-mt-24 text-xl font-semibold">Industry reference: NAICS and CISA sectors</h2>
      <p className="my-2 max-w-3xl">One list that ICP segments, frameworks and accounts point to. Codes are NAICS 2022 (U.S. Census Bureau); sectors are CISA&apos;s 16 critical infrastructure sectors. The groupings are an editorial mapping, not an official crosswalk. Frameworks come from each industry&apos;s ICP segments; ones marked &ldquo;if&rdquo; apply only when the stated condition holds.</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <thead><tr className="border-b border-border"><th scope="col" className="py-2 pr-3">Industry</th><th scope="col" className="py-2 pr-3">NAICS 2022</th><th scope="col" className="py-2 pr-3">CISA sector</th><th scope="col" className="py-2 pr-3">ICP segments</th><th scope="col" className="py-2">Frameworks</th></tr></thead>
          <tbody>
            {industries.map((industry) => (
              <tr key={industry.id} id={`industry-${industry.id}`} className="scroll-mt-24 border-b border-border align-top">
                <th scope="row" className="py-2 pr-3 font-semibold">{industry.practiceId ? <a className="text-primary underline underline-offset-4" href={`#${industry.practiceId}`}>{industry.name}</a> : industry.name}</th>
                <td className="py-2 pr-3">{industry.naicsCodes.join(", ")}</td>
                <td className="py-2 pr-3">{industry.cisaSectorIds.map((id) => cisaSectors.find((sector) => sector.id === id)?.name.replace(/ Sector$/, "")).join(", ") || "None"}</td>
                <td className="py-2 pr-3">{industry.segmentIds.map((id) => catalog.segmentOverlays.find((segment) => segment.id === id)?.name).join("; ") || "None yet"}</td>
                <td className="py-2">{frameworksForIndustry(industry.id).map((fw, index) => <span key={fw.id}>{index ? ", " : ""}<Link className="text-primary underline underline-offset-4" href={`/standards/frameworks/${fw.id}`}>{fw.shortName}</Link>{fw.when ? <span className="text-muted-foreground"> (if: {fw.when.charAt(0).toLowerCase() + fw.when.slice(1)})</span> : null}</span>)}{frameworksForIndustry(industry.id).length ? null : "None"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2">Full table with seats and notes: <a className={link} href="https://github.com/heyfunwhoa/security-market-map/blob/main/docs/market-research/industries.md">industries.md</a>.</p>
    </section>
  </main>;
}
