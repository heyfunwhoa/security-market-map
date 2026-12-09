import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { GuidanceLinks } from "@/components/practice-guidance";
import { sourceById } from "@/lib/catalog";
import { appsecExamplesPath } from "@/lib/data/appsec-examples";
import { appsecApplicability, appsecSsdlcPath, appsecSsdlcStages } from "@/lib/data/appsec-ssdlc";
import { pageMetadata } from "@/lib/page-metadata";

const title = "AppSec secure development crosswalk";
const description = "Connect application security problems to secure development practices, verification evidence and applicable requirements.";
export const metadata = pageMetadata({ title, description, path: appsecSsdlcPath });
const link = "inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring";

export default function AppSecSecureDevelopmentPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/domains/appsec", label: "Application security" }]} current={title} />
      <PageIntro kicker="Secure software development lifecycle" title={title} lede={description} />
      <nav aria-label="Lifecycle stages" className="my-5 flex flex-wrap gap-x-5 border-y border-border">
        {appsecSsdlcStages.map(({ id, title }) => <a key={id} className={link} href={`#${id}`}>{title}</a>)}
        <a className={link} href="#applicability">Compliance applicability</a>
      </nav>
      {appsecSsdlcStages.map(({ id, title, controls }) => (
        <section key={id} aria-labelledby={id} className="mt-8">
          <h2 id={id} className="scroll-mt-24 text-2xl font-semibold">{title}</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {controls.map(({ exampleId, problem, practice, owner, evidence, guidance, paymentRequirements }) => (
              <article key={exampleId} id={`control-${exampleId}`} className="scroll-mt-24 rounded-xl border border-border bg-card p-4 text-sm leading-6">
                <h3 className="text-base font-semibold">{problem}</h3>
                <dl className="mt-3 space-y-2">
                  <div><dt className="font-semibold">Secure development practice</dt><dd>{practice}</dd></div>
                  <div><dt className="font-semibold">Typical owner</dt><dd>{owner}</dd></div>
                  <div><dt className="font-semibold">Evidence to retain</dt><dd>{evidence}</dd></div>
                  {guidance.length > 0 && <div><dt className="font-semibold">Practice and verification guidance</dt><dd><GuidanceLinks links={guidance} /></dd></div>}
                  {paymentRequirements && <div><dt className="font-semibold">Payment requirements to assess when in scope</dt><dd><GuidanceLinks links={paymentRequirements} /></dd></div>}
                </dl>
                <Link className={link} href={`${appsecExamplesPath}#${exampleId}`}>Open worked example</Link>
              </article>
            ))}
          </div>
        </section>
      ))}
      <section className="mt-9" aria-labelledby="applicability">
        <h2 id="applicability" className="scroll-mt-24 text-2xl font-semibold">Compliance applicability</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6">Start with the product, deployment, customer commitments and assessment boundary. For each applicable requirement, record the edition, exact section, scope, accountable owner, saved evidence, any exception and the next review date. A mapping identifies candidate evidence for review. Compliance conclusions require the applicable assessment.</p>
        <ul className="mt-3 space-y-3">
          {appsecApplicability.map(({ label, edition, sourceId, scope }) => {
            const source = sourceById(sourceId)!;
            return <li key={sourceId} className="rounded-xl border border-border p-4 text-sm leading-6">
              <h3 className="font-semibold">{label} · {edition}</h3>
              <p>{scope}</p>
              <a data-atlas-citation className={link} href={source.canonicalUrl}>{source.publisher} source</a>
            </li>;
          })}
        </ul>
        <Link className={link} href="/standards">Open the shared standards and practices catalog</Link>
      </section>
    </main>
  );
}
