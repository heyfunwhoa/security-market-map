import Link from "next/link";
import { industrySecurityPath } from "@/lib/data/industry-security";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { catalog, sourceById } from "@/lib/catalog";
import { appsecSsdlcPath, appsecSsdlcStages } from "@/lib/data/appsec-ssdlc";
import { domainBuyerGuides, examplesForGuide } from "@/lib/data/domain-buyer-guides";
import { practiceReferences, sourceForPracticeSection, type ReferenceId } from "@/lib/data/practice-references";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/page-metadata";

const title = "Standards & practices";
const description = "Find the security guidance behind each buyer question, check its scope and edition, and open the publisher’s source.";
export const metadata = pageMetadata({ title, description, path: "/standards" });
const textLink = "text-primary underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const target = "scroll-mt-16 focus-visible:outline-2 focus-visible:outline-ring";

function usedIn(id: ReferenceId) {
  const appsecControls = appsecSsdlcStages.flatMap((stage) => stage.controls)
    .filter((control) => [...control.guidance, ...(control.paymentRequirements ?? [])].some((link) => link.id === id))
    .map((control) => ({ href: `${appsecSsdlcPath}#control-${control.exampleId}`, label: control.problem }));
  return [...appsecControls, ...catalog.domains.flatMap((domain) => {
    const guide = domainBuyerGuides[domain.id];
    if (!guide) return [];
    const domainPath = `/domains/${domain.slug}`;
    const links = guide.overviewGuidance.some((link) => link.id === id)
      ? [{ href: `${domainPath}#study-guidance`, label: `${domain.name} overview` }]
      : [];
    for (const example of examplesForGuide(guide)) {
      if (!example.guidance.some((link) => link.id === id)) continue;
      links.push({ href: `${domainPath}#${example.id}`, label: example.title });
      const workflow = catalog.useCases.find((item) => item.id === example.useCaseId);
      if (workflow) links.push({ href: `/use-cases/${workflow.slug}#${example.id}`, label: workflow.name });
    }
    return links;
  })];
}

export default function StandardsPage() {
  const ids = Object.keys(practiceReferences) as ReferenceId[];
  return <main className="mx-auto max-w-5xl px-4 py-10">
    <Breadcrumbs parents={[{ href: "/", label: "Home" }]} current={title} />
    <PageIntro title={title} kicker="Learn" lede={description} />
    <Link className={`mt-3 inline-flex min-h-11 items-center ${textLink}`} href={industrySecurityPath}>Compare industry security and AI requirements</Link>
    <Link className={`ml-6 mt-3 inline-flex min-h-11 items-center ${textLink}`} href="/standards/frameworks">Compliance frameworks and who carries them</Link>
    <nav aria-label="Reference index" className="my-6 flex flex-wrap gap-x-5 border-y border-border py-2 text-sm">
      {ids.map((id) => <a key={id} className={`inline-flex min-h-11 items-center ${textLink}`} href={`#${id}`}>{practiceReferences[id].name}</a>)}
    </nav>
    <div className="grid gap-4 md:grid-cols-2">
      {ids.map((id) => {
        const ref = practiceReferences[id];
        const source = sourceById(ref.sourceId)!;
        const sections = Object.entries(ref.sections);
        const links = usedIn(id);
        return <article key={id} aria-labelledby={id} className="min-w-0 rounded-xl border border-border bg-card p-5 text-sm leading-6">
          <p className="text-muted-foreground">{ref.kind} · {ref.edition}</p>
          <h2 id={id} tabIndex={-1} className={`mt-1 text-xl ${target}`}>{ref.name}</h2>
          <p className="mt-2">{ref.scope}</p>
          {sections.length > 0 && <ul className="mt-3 space-y-1 border-l-2 border-border pl-3">
            {sections.map(([key, label]) => {
              const sourceId = sourceForPracticeSection(id, key);
              const sectionSource = sourceId && sourceById(sourceId);
              return <li key={key} id={`${id}-${key}`} tabIndex={-1} className={target}>
                {sectionSource ? <a className={textLink} href={sectionSource.canonicalUrl}>{label}</a> : label}
              </li>;
            })}
          </ul>}
          <p className="mt-3"><a data-atlas-citation href={source.canonicalUrl} className={textLink}>Read the {source.publisher} source</a></p>
          <p className="text-muted-foreground"><Link href={`/sources?source=${source.id}`} className={textLink}>Source record</Link> · Retrieved {formatDate(source.retrievedAt)}</p>
          {links.length > 0 && <div className="mt-4 border-t border-border pt-3">
            <h3 className="font-semibold">Where it applies on the map</h3>
            <ul className="mt-1">{links.map((link) => <li key={link.href}><Link href={link.href} className={textLink}>{link.label}</Link></li>)}</ul>
          </div>}
        </article>;
      })}
    </div>
  </main>;
}
