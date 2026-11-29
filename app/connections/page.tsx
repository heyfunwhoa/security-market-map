import { ScrollToTopButton } from "@/components/ui/scroll-to-top-button";
import { PageJourney } from "@/components/page-journey";
import Link from "next/link";
import { AreaDiagram, CredentialChainDiagram, IdentityStructureDiagram } from "@/components/area-diagram";
import { CloudAppShortlist, DataSecurityShortlist } from "@/components/cloud-app-shortlist";
import { PageIntro } from "@/components/chrome";
import {
  companyLenses,
  credentialChain,
  estateAreas,
  groups,
  identityEras,
  nhiEcosystem,
  nhiTypes,
  namedShortlists,
  sacrLanes,
  owaspRisks,
  segments,
  type SeedLink,
} from "@/lib/data/connections";

export const metadata = { title: "Connections" };

function SeedLinks({ items }: { items: SeedLink[] }) {
  return (
    <span>
      {items.map((item, index) => (
        <span key={`${item.label}-${item.href ?? "plain"}`}>
          {index > 0 ? ", " : null}
          {item.href ? (
            <Link href={item.href} className="text-primary underline underline-offset-4">
              {item.label}
            </Link>
          ) : (
            <span>
              {item.label}
              <span className="text-muted-foreground"> (not seeded)</span>
            </span>
          )}
        </span>
      ))}
    </span>
  );
}

export default function ConnectionsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 pb-24">
      <PageIntro
        id="connections-introduction"
        kicker="Connections"
        title="Non-human identity is a discipline, not one product category"
        lede="It overlaps identity governance, secrets management, privileged access, cloud permissions, and agent authorization. An API key is a credential. The identity is the application, workload, service account, or agent that credential represents. This page is a synthesis of that landscape. It is not a Magic Quadrant, a Wave, or a feature comparison."
      />
      <p className="mt-4 max-w-3xl text-sm leading-6">
        <Link href="/evidence-graph" className="text-primary underline underline-offset-4">
          Open the identity, secrets, and non-human identity evidence graph
        </Link>
        . It projects catalog relationships and claims. Category membership stays a taxonomy mapping.
      </p>

      <PageJourney steps={[
        { href: "#identity-jobs", title: "Understand the model", description: "See identity types and the jobs they share." },
        { href: "#credential-jobs", title: "Follow a real problem", description: "Walk through the different jobs created by a leaked key." },
        { href: "#where-to-start", title: "Choose where to explore", description: "Find a starting point, then inspect product evidence before comparing." },
      ]} back={{ href: "/domains", label: "Broaden to the full security landscape" }} />
      <section className="mt-10">
        <h2 id="identity-jobs" tabIndex={-1} className="scroll-mt-24 text-3xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring">Three kinds of identity, four jobs</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          Workforce identity, machine identity, and agent identity share discovery, authentication,
          governance, and lifecycle. They do not share a buyer. A cell on a vendor page stays Unknown
          until a source is attached.
        </p>
        <div className="mt-4">
          <IdentityStructureDiagram />
        </div>
      </section>

      <section className="mt-12">
        <h2 id="credential-jobs" tabIndex={-1} className="scroll-mt-24 text-3xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring">One leaked key, seven different jobs</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          TruffleHog and Akeyless can be bought together. Detection does not replace issuance, and a
          vault does not prove who owns the identity.{" "}
          <Link href="/categories/secrets-management" className="text-primary underline underline-offset-4">
            Gartner&apos;s 12 Aug 2024 public abstract
          </Link>{" "}
          says secrets management is part of machine identity management and is not the same thing. It
          does not say a vault proves who owns the identity. The jobs below are this map&apos;s split.
        </p>
        <div className="mt-4">
          <CredentialChainDiagram steps={credentialChain} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-3xl tracking-tight">Four eras of enterprise identity</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          Software Analyst Cyber Research describes these eras in its September 2026 ARISE note. Each
          era keeps the previous controls. The gap is what those controls were not built to decide.
          This is their framing, not a ranking of products.
        </p>
        <ol className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {identityEras.map((era) => (
            <li key={era.era}>
              <Link href={era.href} className="block h-full rounded-xl border border-border bg-card p-4 hover:bg-muted">
                <span className="text-xs font-semibold tracking-wide text-primary uppercase">{era.era}</span>
                <span className="mt-2 block text-base leading-6">{era.name}</span>
                <span className="mt-3 block text-sm leading-6 text-muted-foreground">Actor: {era.actor}</span>
                <span className="mt-2 block text-sm leading-6">Control: {era.control}</span>
                <span className="mt-2 block text-sm leading-6 text-muted-foreground">{era.gap}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl tracking-tight">The non-human identity ecosystem</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          Boxes follow SACR&apos;s 2024 NHI guide and ecosystem graphic: authentication is not
          governance, and a vault is not either one. Names are who they place in the box. A name
          here is not a sourced capability.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {nhiEcosystem.map((box) => (
            <article key={box.name} className="rounded-xl border border-border bg-card p-4">
              <h3 className="text-lg">
                <Link href={box.href} className="hover:underline">
                  {box.name}
                </Link>
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{box.note}</p>
              <p className="mt-3 text-sm leading-6">
                <SeedLinks items={box.examples} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl tracking-tight">Where SACR files the research</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          Their publication is organized as security operations, cloud and AppSec, data and AI agent
          security, and identity and network security. Each lane below opens the closest place in
          this map. The essays were read. Their vendor scores were not copied.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {sacrLanes.map((lane) => (
            <article key={lane.name} className="rounded-xl border border-border bg-card p-4">
              <h3 className="text-lg">
                <Link href={lane.local} className="hover:underline">
                  {lane.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6">{lane.note}</p>
              {lane.topic ? (
                <a className="mt-2 inline-block text-sm text-primary hover:underline" href={lane.topic}>
                  SACR topic
                </a>
              ) : null}
            </article>
          ))}
        </div>
        <ul className="mt-4 space-y-2 text-sm leading-6">
          <li>
            <a className="text-primary underline underline-offset-4" href="https://softwareanalyst.substack.com/p/the-complete-guide-to-the-growing">
              NHI guide, September 2024
            </a>
          </li>
          <li>
            <a className="text-primary underline underline-offset-4" href="https://softwareanalyst.substack.com/p/runtime-security-for-ai-agents-an">
              Runtime security for AI agents, March 2026
            </a>
          </li>
          <li>
            <a className="text-primary underline underline-offset-4" href="https://softwareanalyst.substack.com/p/the-ciso-guide-to-endpoint-control">
              Endpoint control and prevention, July 2026
            </a>
          </li>
          <li>
            <a className="text-primary underline underline-offset-4" href="https://softwareanalyst.substack.com/p/fast-take-cyeras-acquisition-of-oasis">
              Cyera and Oasis, July 2026
            </a>
          </li>
          <li>
            <a className="text-primary underline underline-offset-4" href="https://softwareanalyst.substack.com/p/arise-agentic-runtime-identity-security">
              ARISE, September 2026
            </a>
          </li>
        </ul>
      </section>

      <CloudAppShortlist />
      <DataSecurityShortlist />





      <section className="mt-12">
        <h2 className="text-3xl tracking-tight">What counts as a non-human identity</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-ring" tabIndex={0} role="region" aria-label="What counts as a non-human identity (scrollable table)">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="p-3 font-semibold">Type</th>
                <th className="p-3 font-semibold">Example</th>
                <th className="p-3 font-semibold">Questions that are not the same</th>
              </tr>
            </thead>
            <tbody>
              {nhiTypes.map((row) => (
                <tr key={row.type} className="border-t border-border align-top">
                  <td className="p-3 font-medium">{row.type}</td>
                  <td className="p-3 text-muted-foreground">{row.example}</td>
                  <td className="p-3">{row.questions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl tracking-tight">Segments, and where they overlap</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          Each group names a problem and lists example companies. Card layout does not indicate rank. A name in two diagrams is not a claim that both capabilities are licensed.
        </p>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {segments.map((segment, index) => (
            <AreaDiagram
              key={segment.name}
              title={segment.name}
              problem={segment.problem}
              href={segment.href}
              examples={segment.examples}
              fill={
                [
                  "oklch(0.84 0.05 240)",
                  "oklch(0.84 0.05 155)",
                  "oklch(0.84 0.05 80)",
                  "oklch(0.84 0.05 300)",
                  "oklch(0.84 0.05 30)",
                  "oklch(0.84 0.04 200)",
                  "oklch(0.84 0.05 55)",
                  "oklch(0.84 0.04 130)",
                  "oklch(0.84 0.05 220)",
                  "oklch(0.84 0.05 190)",
                ][index]
              }
            />
          ))}
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-ring" tabIndex={0} role="region" aria-label="Segments, and where they overlap (scrollable table)">
          <table className="w-full min-w-[52rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="p-3 font-semibold">Segment</th>
                <th className="p-3 font-semibold">Primary problem</th>
                <th className="p-3 font-semibold">Examples</th>
              </tr>
            </thead>
            <tbody>
              {segments.map((segment) => (
                <tr key={segment.name} className="border-t border-border align-top">
                  <td className="p-3 font-medium">
                    {segment.href ? (
                      <Link href={segment.href} className="text-primary underline underline-offset-4">
                        {segment.name}
                      </Link>
                    ) : (
                      segment.name
                    )}
                  </td>
                  <td className="p-3">{segment.problem}</td>
                  <td className="p-3 text-muted-foreground">
                    <SeedLinks items={segment.examples} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl tracking-tight">Four competitive groups</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {groups.map((group) => (
            <article key={group.name} className="rounded-xl border border-border bg-card p-4">
              <h3 className="text-xl">{group.name}</h3>
              <p className="mt-2 text-sm font-medium">{group.problem}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{group.body}</p>
              <p className="mt-3 text-sm">
                <SeedLinks items={group.examples} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 id="where-to-start" tabIndex={-1} className="scroll-mt-24 text-3xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring">Where to look first</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-ring" tabIndex={0} role="region" aria-label="Where to look first (scrollable table)">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="p-3 font-semibold">Company</th>
                <th className="p-3 font-semibold">Start here</th>
                <th className="p-3 font-semibold">The adjacent question</th>
              </tr>
            </thead>
            <tbody>
              {companyLenses.map((row) => (
                <tr key={row.company} className="border-t border-border align-top">
                  <td className="p-3 font-medium">
                    <Link href={row.href} className="text-primary underline underline-offset-4">
                      {row.company}
                    </Link>
                  </td>
                  <td className="p-3">{row.focus}</td>
                  <td className="p-3 text-muted-foreground">{row.beside}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl tracking-tight">OWASP NHI Top 10, 2025</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          Retrieved from the{" "}
          <a
            className="text-primary underline underline-offset-4"
            href="https://owasp.org/www-project-non-human-identities-top-10/2025/table-of-contents/"
          >
            OWASP table of contents
          </a>
          . Each risk points at the closest category or use case in this atlas. The link is a place to
          look, not a statement that a product on that page solves the risk.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-ring" tabIndex={0} role="region" aria-label="OWASP NHI Top 10, 2025 (scrollable table)">
          <table className="w-full min-w-[48rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="p-3 font-semibold">Risk</th>
                <th className="p-3 font-semibold">What it means</th>
                <th className="p-3 font-semibold">Closest place in this map</th>
              </tr>
            </thead>
            <tbody>
              {owaspRisks.map((risk) => (
                <tr key={risk.id} className="border-t border-border align-top">
                  <td className="p-3 font-medium">
                    {risk.id} {risk.name}
                  </td>
                  <td className="p-3 text-muted-foreground">{risk.meaning}</td>
                  <td className="p-3">
                    <Link href={risk.href} className="text-primary underline underline-offset-4">
                      {risk.capability}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-3xl tracking-tight">The names, not the report titles</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          This list is who shows up in a competitive conversation on this map. A retrieved public
          abstract is a category claim. None of these names is an analyst placement.
        </p>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {estateAreas.map((area) => (
            <AreaDiagram
              key={area.name}
              title={area.name}
              problem={area.problem}
              href={area.href}
              examples={area.examples}
            />
          ))}
        </div>
        <div className="mt-4 grid gap-3">
          {namedShortlists.map((row) => (
            <article key={row.market} className="rounded-xl border border-border bg-card p-4">
              <h3 className="text-xl">{row.market}</h3>
              <p className="mt-2 text-sm leading-6">
                <SeedLinks items={row.examples} />
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{row.frame}</p>
            </article>
          ))}
        </div>
      </section>
      <ScrollToTopButton targetId="connections-introduction" />
    </main>
  );
}
