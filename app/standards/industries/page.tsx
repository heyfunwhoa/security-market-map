import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { sourceById } from "@/lib/catalog";
import { appsecSsdlcPath } from "@/lib/data/appsec-ssdlc";
import { industryAiReferences, industrySecurity, industrySecurityPath } from "@/lib/data/industry-security";
import { pageMetadata } from "@/lib/page-metadata";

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
        <a className={link} href={source.canonicalUrl}>{source.title}</a>
      </li>;
    })}
  </ul>;
}

export default function IndustrySecurityPage() {
  return <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
    <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/standards", label: "Standards & practices" }]} current={title} />
    <PageIntro kicker="Standards & practices" title={title} lede={description} />
    <nav aria-label="Industries and AI guidance" className="my-5 flex flex-wrap gap-x-5 border-y border-border text-sm">
      {industrySecurity.map(({ id, name }) => <a key={id} className={link} href={`#${id}`}>{name}</a>)}
      <a className={link} href="#ai-guidance">Shared AI guidance</a>
    </nav>
    <p className="max-w-3xl text-sm leading-6">Begin with the system, data and intended use. Apply the shared control baseline, then check whether the organization, product and deployment fall within each requirement. The scenarios and evidence below are illustrative.</p>
    <div className="mt-2 flex flex-wrap gap-x-5 text-sm">
      <Link className={link} href={appsecSsdlcPath}>Secure development crosswalk</Link>
      <Link className={link} href="/domains/cloud">Cloud security</Link>
      <Link className={link} href="/domains/ai">AI security</Link>
    </div>
    {industrySecurity.map(({ id, name, scenario, references, app, cloud, ai, evidence }) => (
      <section key={id} aria-labelledby={id} className="mt-7 rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 id={id} className="scroll-mt-24 text-xl font-semibold">{name}</h2>
        <p className="mt-2">{scenario}</p>
        <dl className="mt-4 grid gap-3 text-sm leading-6 md:grid-cols-3">
          {[["AppSec", app], ["Cloud", cloud], ["AI", ai]].map(([label, detail]) => <div key={label} className="rounded border border-border p-3">
            <dt className="font-semibold">{label}</dt><dd>{detail}</dd>
          </div>)}
          <div className="md:col-span-3"><dt className="font-semibold">Evidence to retain</dt><dd>{evidence}</dd></div>
          <div className="md:col-span-3"><dt className="font-semibold">Applicability and publisher guidance</dt><dd><PublisherReferences entries={references} /></dd></div>
        </dl>
      </section>
    ))}
    <section aria-labelledby="ai-guidance" className="mt-8 text-sm leading-6">
      <h2 id="ai-guidance" className="scroll-mt-24 text-xl font-semibold">Shared AI guidance</h2>
      <p className="my-2">Record the intended use, data sources, provider and deployment roles, approval authority, evaluation results and review triggers. Apply sector requirements alongside the AI review where both are in scope.</p>
      <PublisherReferences entries={industryAiReferences} />
    </section>
  </main>;
}
