import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { catalog, sourceById } from "@/lib/catalog";
import { segmentsForFramework } from "@/lib/compliance-frameworks";
import { industries } from "@/lib/data/industries";
import { industriesForFramework } from "@/lib/industries";
import { complianceFrameworks, csfCategories } from "@/lib/data/compliance-frameworks";
import { FRAMEWORK_KIND_LABEL, OBLIGATION_LABEL, SEAT_ROLE_LABEL } from "@/lib/framework-labels";
import { seatById } from "@/lib/persona-graph";
import { humanize } from "@/lib/persona-labels";

const linkClass =
  "underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function generateStaticParams() {
  return complianceFrameworks.map((framework) => ({ id: framework.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: complianceFrameworks.find((framework) => framework.id === id)?.shortName ?? "Compliance framework" };
}

const csfName = new Map(csfCategories.map((category) => [category.id, category.name]));

export default async function FrameworkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const framework = complianceFrameworks.find((item) => item.id === id);
  if (!framework) notFound();
  const segments = segmentsForFramework(framework.id)
    .map((segmentId) => catalog.segmentOverlays.find((segment) => segment.id === segmentId))
    .filter((segment) => segment !== undefined);
  const inIndustries = industriesForFramework(framework.id).flatMap((link) => {
    const industry = industries.find((item) => item.id === link.industryId);
    return industry ? [{ ...link, name: industry.name }] : [];
  });
  const related = framework.relatedFrameworkIds
    .map((relatedId) => complianceFrameworks.find((item) => item.id === relatedId))
    .filter((item) => item !== undefined);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs
        parents={[
          { href: "/", label: "Home" },
          { href: "/standards", label: "Standards & practices" },
          { href: "/standards/frameworks", label: "Compliance frameworks" },
        ]}
        current={framework.shortName}
      />
      <PageIntro kicker={FRAMEWORK_KIND_LABEL[framework.kind]} title={framework.name} lede={framework.appliesTo} />

      <dl className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
        <dt className="text-muted-foreground">Obligation</dt>
        <dd>{OBLIGATION_LABEL[framework.obligation]}</dd>
        <dt className="text-muted-foreground">Issuer</dt>
        <dd>{framework.issuer}</dd>
        <dt className="text-muted-foreground">Jurisdiction</dt>
        <dd>{framework.jurisdiction}</dd>
        {framework.version ? (
          <>
            <dt className="text-muted-foreground">Version</dt>
            <dd>{framework.version}</dd>
          </>
        ) : null}
      </dl>

      <section className="mt-10" aria-labelledby="who">
        <h2 id="who" className="text-2xl">Who carries it</h2>
        <p className="mt-1 text-sm text-muted-foreground">&ldquo;Named by the rule&rdquo; means the text assigns the role. Everything else is a hypothesis to test in discovery.</p>
        <ul className="mt-3 space-y-2 text-sm">
          {framework.seats.map((link) => {
            const seat = seatById(link.seatId);
            return (
              <li key={`${link.seatId}-${link.role}`}>
                <span className="font-medium">{SEAT_ROLE_LABEL[link.role]}:</span>{" "}
                {seat ? (
                  <Link href={`/personas/${link.seatId}`} className={linkClass}>
                    {seat.name}
                  </Link>
                ) : (
                  humanize(link.seatId)
                )}
                <span className="text-muted-foreground">
                  {" "}
                  ({link.evidence === "sourced" ? "named by the rule" : "hypothesis"}
                  {link.note ? `; ${link.note}` : ""})
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="segments">
        <h2 id="segments" className="text-2xl">ICP segments</h2>
        {segments.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">No segment names this framework yet.</p>
        ) : (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {segments.map((segment) => (
              <li key={segment.id}>
                <span className="font-medium">{segment.name}.</span> {segment.appliesTo}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10" aria-labelledby="industries">
        <h2 id="industries" className="text-2xl">Industries</h2>
        {inIndustries.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">Not linked to an industry yet.</p>
        ) : (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {inIndustries.map((item) => (
              <li key={item.industryId}>
                <Link className="font-medium text-primary underline underline-offset-4" href={`/standards/industries#industry-${item.industryId}`}>{item.name}</Link>
                {item.when ? <>: when {item.when.charAt(0).toLowerCase() + item.when.slice(1)}</> : <> (through its ICP segment)</>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10" aria-labelledby="controls">
        <h2 id="controls" className="text-2xl">Control areas (NIST CSF 2.0)</h2>
        <p className="mt-1 text-sm text-muted-foreground">Coarse, editorial mapping to CSF 2.0 Categories. For control-level crosswalks use NIST&rsquo;s informative references.</p>
        <ul className="mt-2 flex flex-wrap gap-2 text-sm">
          {framework.csfCategoryIds.map((csfId) => (
            <li key={csfId} className="rounded-md border border-border px-2 py-1">
              <span className="font-mono">{csfId}</span> {csfName.get(csfId)}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="categories">
        <h2 id="categories" className="text-2xl">Product categories that address some controls</h2>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {framework.categoryIds.map((categoryId) => {
            const category = catalog.categories.find((item) => item.id === categoryId);
            return (
              <li key={categoryId}>
                {category ? (
                  <Link href={`/categories/${category.slug}`} className={linkClass}>
                    {category.name}
                  </Link>
                ) : (
                  humanize(categoryId)
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {related.length > 0 ? (
        <section className="mt-10" aria-labelledby="related">
          <h2 id="related" className="text-2xl">Related frameworks</h2>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {related.map((item) => (
              <li key={item.id}>
                <Link href={`/standards/frameworks/${item.id}`} className={linkClass}>
                  {item.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-10 text-sm" aria-labelledby="sources">
        <h2 id="sources" className="text-2xl">Sources</h2>
        <ul className="mt-2 space-y-1">
          {framework.sourceIds.map((sourceId) => {
            const source = sourceById(sourceId);
            return source ? (
              <li key={sourceId}>
                <a data-atlas-citation href={source.url} className={linkClass} rel="noreferrer">
                  {source.title}
                </a>
                <span className="text-muted-foreground"> · {source.publisher}</span>
              </li>
            ) : null;
          })}
        </ul>
      </section>

      <nav aria-label="Broaden" className="mt-10 flex flex-wrap gap-4 text-sm">
        <Link href="/standards/frameworks" className={linkClass}>All compliance frameworks</Link>
        <Link href="/personas/organization" className={linkClass}>Organization map</Link>
        <Link href="/standards" className={linkClass}>Standards & practices</Link>
      </nav>
    </main>
  );
}
