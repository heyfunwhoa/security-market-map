import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { TenantPilot } from "@/components/tenant-pilot";
import { tenantPilotChecks, tenantPilotPath } from "@/lib/data/tenant-pilot";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Evaluate tenant isolation in SaaS AI search";
const description = "Trace an access decision across six layers, check synthetic evidence and export a pilot scorecard.";
export const metadata = pageMetadata({ title, description, path: tenantPilotPath });
const link = "text-primary underline underline-offset-4";

export default function TenantIsolationPage() {
  return <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
    <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/standards/industries#saas", label: "B2B SaaS" }]} current={title} />
    <PageIntro kicker="Security Market Map" title={title} lede={description} />
    <nav aria-label="Pilot sections" className="my-5 flex flex-wrap gap-4">
      <a className={link} href="#architecture">Architecture</a><a className={link} href="#checker">Checker</a>
      <a className={link} href="#scorecard">Scorecard</a><a className={link} href="#decision">Build or buy</a>
      <a className={link} href="#exercise">Hands-on exercise</a>
    </nav>
    <section id="architecture" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">Follow the access decision</h2>
      <p className="my-2">Use two synthetic tenants. Establish an authorized baseline, then review how a revoked permission is reflected at each layer. Record the agreed time for the change to take effect.</p>
      <ol className="grid gap-3 sm:grid-cols-2">{tenantPilotChecks.map(({ id, layer, owner, evidence }) =>
        <li key={id} className="rounded-xl border border-border p-4">
          <h3 className="font-semibold">{layer}</h3><p>{owner}</p><p>{evidence}</p>
        </li>)}</ol>
      <p className="mt-3"><Link className={link} href="/standards#asvs-authorization">OWASP authorization guidance</Link>{" · "}
      <a className={link} href="https://doi.org/10.6028/NIST.AI.600-1">NIST Generative AI Profile</a>{" · "}
      <Link className={link} href="/standards/industries#data-access">Product evidence for row-level access</Link></p>
    </section>
    <TenantPilot />
    <section id="decision" className="mt-8 scroll-mt-24">
      <h2 className="text-xl font-semibold">Build or buy decision</h2>
      <ul className="my-3 space-y-2">
        <li><strong>Extend the existing stack.</strong> Estimate policy wiring, test coverage and who will maintain each integration.</li>
        <li><strong>Buy a dedicated control.</strong> Ask which integrations enforce the policy, what evidence can be exported and what the proposed edition includes.</li>
        <li><strong>Combine both.</strong> Use a dedicated control where it can enforce the policy, and assign an owner to the remaining app and AI checks.</li>
      </ul>
      <p>Compare engineering time, ongoing ownership, licensing, and time to produce reviewable evidence. Launch when required checks have evidence, narrow scope to verified paths, or hold for a fix. Record the reason in the scorecard.</p>
    </section>
    <section id="exercise" className="mt-8 scroll-mt-24">
      <h2 className="text-xl font-semibold">Hands-on exercise</h2>
      <ol className="mt-2 list-decimal space-y-2 pl-5">
        <li><strong>Understand.</strong> Draw the six layers and explain where the access decision belongs at each.</li>
        <li><strong>Implement.</strong> Run the fixtures, explain the difference between a missing observation and a mismatch, then fill the scorecard using only sample data. For a follow-on build, configure your own synthetic workspace permissions and retain the resulting evidence.</li>
        <li><strong>Lead.</strong> Present a launch, narrow-scope or hold decision in a mock buyer review. Name the tradeoff, the evidence reviewed and the owner of each open item.</li>
      </ol>
      <p className="mt-3"><a className={link} href="https://linear.app/krusty/issue/KRU-310/academy-gtm-engineering-and-ai-revenue-systems-specialization-and">Builder Academy GTM specialization</a></p>
    </section>
  </main>;
}
