import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { segmentsForFramework } from "@/lib/compliance-frameworks";
import { complianceFrameworks, type ComplianceFramework } from "@/lib/data/compliance-frameworks";
import { pageMetadata } from "@/lib/page-metadata";
import { FRAMEWORK_KIND_LABEL, FRAMEWORK_KIND_ORDER, OBLIGATION_LABEL } from "@/lib/framework-labels";

const title = "Compliance frameworks";
const description = "Laws, standards and frameworks buyers cite, who carries each one, and which ICP segments it applies to.";
export const metadata = pageMetadata({ title, description, path: "/standards/frameworks" });

const cardClass =
  "block h-full min-h-11 rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function FrameworkCard({ framework }: { framework: ComplianceFramework }) {
  const sourcedOwners = framework.seats.filter((link) => link.evidence === "sourced").length;
  const segments = segmentsForFramework(framework.id).length;
  return (
    <Link href={`/standards/frameworks/${framework.id}`} className={cardClass}>
      <span className="font-medium">{framework.shortName}</span>
      <span className="mt-1 block text-muted-foreground">
        {OBLIGATION_LABEL[framework.obligation]} · {framework.jurisdiction}
      </span>
      <span className="mt-1 block">{framework.appliesTo}</span>
      <span className="mt-1 block text-muted-foreground">
        {framework.seats.length} seats{sourcedOwners ? ` (${sourcedOwners} named by the rule)` : ""} · {segments} ICP segments
      </span>
    </Link>
  );
}

export default function FrameworksRegistryPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/standards", label: "Standards & practices" }]} current={title} />
      <PageIntro
        kicker="Compliance frameworks"
        title="What buyers have to comply with, and who carries it"
        lede="One record per framework, cited to its publisher. Seats named by the rule text are marked; every other owner is a hypothesis. Linked product categories address some controls; they never make a vendor compliant."
      />
      <p className="mt-4 text-sm">
        <Link className="text-primary underline underline-offset-4" href="/personas/organization">
          See which seats carry which frameworks across the organization
        </Link>
      </p>
      <div className="mt-8 space-y-10">
        {FRAMEWORK_KIND_ORDER.map((kind) => {
          const group = complianceFrameworks.filter((framework) => framework.kind === kind);
          if (group.length === 0) return null;
          return (
            <section key={kind} aria-labelledby={`kind-${kind}`}>
              <h2 id={`kind-${kind}`} className="text-2xl">
                {FRAMEWORK_KIND_LABEL[kind]} <span className="text-base text-muted-foreground">({group.length})</span>
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {group.map((framework) => (
                  <li key={framework.id}>
                    <FrameworkCard framework={framework} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <p className="mt-10 text-sm text-muted-foreground">
        Status and deadlines change faster than this registry; check the publisher before using a date with a buyer. ISO and PCI texts are copyrighted, so records paraphrase and cite.
      </p>
    </main>
  );
}
