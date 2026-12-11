import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StatusPill } from "@/components/chrome";
import { CopyTalkTrack } from "@/components/copy-talk-track";
import { catalog } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import {
  attackUrl,
  ecosystemLabel,
  INCIDENT_KIND_LABELS,
  incidentBySlug,
  exposureLocationLabel,
  industryLabel,
  secretTypeLabel,
  incidentFeed,
  incidentFilterUrl,
  NO_INCIDENT_FILTERS,
  sourceTypeLabel,
  talkTrackText,
} from "@/lib/incident-feed";
import { relatedIncidentsFor } from "@/lib/incident-relations";

const personaName = (id: string) => catalog.personas.find((persona) => persona.id === id)?.name ?? id;

export function generateStaticParams() {
  return incidentFeed.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: incidentBySlug(slug)?.incident.title ?? "Incident" };
}

const SECRET_INVOLVED_LABELS = { yes: "Yes", no: "No", unknown: "Not stated" } as const;

const linkClass =
  "rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default async function IncidentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = incidentBySlug(slug);
  if (!item) notFound();
  const { incident, sources, salesNote, categoryLinks } = item;
  const copyText = talkTrackText(item);
  const related = relatedIncidentsFor(incident.id);
  const hasRelated = related.followsFrom.length + related.ledTo.length + related.groups.length > 0;
  const noteSources = salesNote ? sources.filter((source) => salesNote.basedOnSourceIds.includes(source.id)) : [];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/incidents", label: "Incidents" }]} current={incident.title} />
      <header className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">{INCIDENT_KIND_LABELS[incident.kind]}</p>
        <h1 className="mt-2 text-3xl tracking-tight text-balance sm:text-4xl">{incident.title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <StatusPill status={incident.reviewStatus} />
          <StatusPill status={incident.epistemicStatus} />
          <span>Disclosed {formatDate(incident.disclosedOn)}</span>
          <span aria-hidden="true">·</span>
          <span>Occurred: {incident.occurredOn ? formatDate(incident.occurredOn) : "not stated"}</span>
          <span aria-hidden="true">·</span>
          <span>Last reviewed {formatDate(incident.lastReviewedOn)}</span>
        </div>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <aside aria-labelledby="talk-track" className="h-fit rounded-xl border border-border bg-card p-5 lg:order-2">
          <h2 id="talk-track" className="flex flex-wrap items-center gap-2 text-lg font-semibold">
            Talk track {salesNote && <StatusPill status={salesNote.status} />}
          </h2>
          {salesNote ? (
            <>
              {salesNote.status === "draft" && (
                <p className="mt-2 text-xs text-muted-foreground">Drafted {formatDate(salesNote.draftedOn)}. Not editorially reviewed yet.</p>
              )}
              <p className="mt-3 leading-7">{salesNote.headline}</p>
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold">Ask</dt>
                  <dd className="mt-1">{salesNote.discoveryQuestion}</dd>
                </div>
                {salesNote.sellerCaveat && (
                  <div>
                    <dt className="font-semibold">Caveat</dt>
                    <dd className="mt-1">{salesNote.sellerCaveat}</dd>
                  </div>
                )}
                {salesNote.roleNotes?.length ? (
                  <div>
                    <dt className="font-semibold">By role</dt>
                    <dd className="mt-1">
                      <ul className="space-y-1">
                        {salesNote.roleNotes.map((role) => (
                          <li key={role.roleId}>
                            <span className="font-medium">{personaName(role.roleId)}:</span> {role.note}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="font-semibold">Avoid</dt>
                  <dd className="mt-1">{salesNote.avoid}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Based on</dt>
                  <dd className="mt-1">
                    {noteSources.map((source) => `${source.publisher}, ${formatDate(source.publishedOn)}`).join("; ")}
                  </dd>
                </div>
              </dl>
              {copyText && <div className="mt-4"><CopyTalkTrack text={copyText} /></div>}
            </>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">No talk track yet.</p>
          )}
        </aside>

        <div className="space-y-8 lg:order-1">
          {item.brief && (
            <section
              aria-labelledby="at-a-glance"
              className="rounded-lg border border-border p-4"
            >
              <h2 id="at-a-glance" className="text-lg font-semibold">
                At a glance
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.brief.headline}
              </p>
              <p className="mt-2 leading-7">{item.brief.overview}</p>
              <ul className="mt-3 space-y-1 text-sm leading-6">
                <li>
                  <span className="font-semibold">Scale:</span> {item.brief.bullets.scale}
                </li>
                <li>
                  <span className="font-semibold">Key detail:</span> {item.brief.bullets.keyDetail}
                </li>
                <li>
                  <span className="font-semibold">Unknown:</span> {item.brief.bullets.unknown}
                </li>
              </ul>
            </section>
          )}

          <section aria-labelledby="reported">
            <h2 id="reported" className="text-lg font-semibold">What was reported</h2>
            <p className="mt-2 leading-7">{incident.summary}</p>
          </section>

          <section aria-labelledby="unknowns">
            <h2 id="unknowns" className="text-lg font-semibold">What is not known</h2>
            {incident.uncertaintyNotes.length ? (
              <ul className="mt-2 list-disc space-y-1 pl-6 leading-7">
                {incident.uncertaintyNotes.map((note) => <li key={note}>{note}</li>)}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">No open questions recorded. That does not mean the record is complete.</p>
            )}
          </section>

          <section aria-labelledby="sources">
            <h2 id="sources" className="text-lg font-semibold">Sources ({sources.length})</h2>
            <ul className="mt-3 space-y-3">
              {sources.map((source) => (
                <li key={source.id} className="rounded-lg border border-border p-4 text-sm">
                  <p className="font-semibold">
                    {source.publisher} <span className="font-normal text-muted-foreground">· {sourceTypeLabel(source.type)}</span>
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    Published {formatDate(source.publishedOn)} · Reviewed {formatDate(source.lastReviewedOn)}
                  </p>
                  {source.rightsNote && <p className="mt-1 text-muted-foreground">Rights: {source.rightsNote}</p>}
                  <a data-atlas-citation href={source.url} className={`mt-2 inline-block break-all ${linkClass}`} rel="noreferrer">
                    Open source<span className="sr-only"> from {source.publisher} (external site)</span> ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="classification">
            <h2 id="classification" className="text-lg font-semibold">Classification</h2>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-muted-foreground">MITRE ATT&CK</dt>
                <dd className="mt-1">
                  {item.brief?.attack.length ? (
                    <ul className="space-y-1">
                      {item.brief.attack.map((m) => (
                        <li key={m.attackId}>
                          <a
                            href={attackUrl(m.attackId)}
                            className={linkClass}
                            rel="noreferrer"
                          >
                            {m.attackId} {m.name}
                            <span className="sr-only">
                              {" "}
                              on the MITRE ATT&CK site (external site)
                            </span>
                          </a>
                        </li>
                      ))}
                      <li className="text-muted-foreground">
                        {item.brief.attackVersion}
                      </li>
                    </ul>
                  ) : incident.techniqueIds.length ? (
                    incident.techniqueIds.join(", ")
                  ) : (
                    <StatusPill status="not_evaluated" />
                  )}
                </dd>
              </div>
              {item.brief && (
                <>
                  <div>
                    <dt className="text-muted-foreground">How they got in</dt>
                    <dd className="mt-1">{item.brief.entry}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">What was taken</dt>
                    <dd className="mt-1">
                      {item.brief.taken}
                      {item.brief.notTaken && <span className="text-muted-foreground"> · Not taken: {item.brief.notTaken}</span>}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Secret involved</dt>
                    <dd className="mt-1">{SECRET_INVOLVED_LABELS[item.brief.secretInvolved]}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Attacker used AI</dt>
                    <dd className="mt-1">{SECRET_INVOLVED_LABELS[item.brief.attackerUsedAi]}</dd>
                  </div>
                </>
              )}
              <div>
                <dt className="text-muted-foreground">Ecosystems</dt>
                <dd className="mt-1">{incident.affectedEcosystems.map(ecosystemLabel).join(", ") || "Not stated"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Industry</dt>
                <dd className="mt-1">
                  {item.industries.length ? (
                    item.industries.map((industry, index) => (
                      <span key={industry}>
                        {index > 0 && ", "}
                        <Link
                          href={incidentFilterUrl({ ...NO_INCIDENT_FILTERS, industry })}
                          className="rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          {industryLabel(industry)}
                        </Link>
                      </span>
                    ))
                  ) : (
                    "Not stated"
                  )}
                </dd>
              </div>
              <FilterLinks
                label="Secret type"
                ids={item.secretTypes}
                labelFor={secretTypeLabel}
                hrefFor={(secret) => incidentFilterUrl({ ...NO_INCIDENT_FILTERS, secret })}
              />
              <FilterLinks
                label="Where it was exposed"
                ids={item.exposureLocations}
                labelFor={exposureLocationLabel}
                hrefFor={(location) => incidentFilterUrl({ ...NO_INCIDENT_FILTERS, location })}
              />
              <div>
                <dt className="text-muted-foreground">Packages</dt>
                <dd className="mt-1">{incident.packageIds.length ? incident.packageIds.join(", ") : "None linked"}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-muted-foreground">
              {item.exposureNote && <>Secret details: {item.exposureNote} </>}
              Secret type and location are only what the sources state; “Not stated” means the sources don’t say.
              Location is where the first exposed secret sat. Techniques are listed only after a sourced mapping review. “Not evaluated” means nobody has reviewed it yet,
              not that the technique was absent.
            </p>
          </section>

          <section aria-labelledby="related-incidents">
            <h2 id="related-incidents" className="text-lg font-semibold">Related incidents</h2>
            {hasRelated ? (
              <ul className="mt-3 space-y-3">
                {related.followsFrom.map(({ item: other, relation }) => (
                  <li key={relation.id} className="rounded-lg border border-border p-4 text-sm">
                    <p className="text-muted-foreground">Followed from</p>
                    <Link href={`/incidents/${other.slug}`} className={`font-semibold ${linkClass}`}>{other.incident.title}</Link>
                    <p className="mt-1 leading-6">{relation.rationale}</p>
                    <p className="mt-1 text-muted-foreground">Does not imply: {relation.doesNotImply}</p>
                  </li>
                ))}
                {related.ledTo.map(({ item: other, relation }) => (
                  <li key={relation.id} className="rounded-lg border border-border p-4 text-sm">
                    <p className="text-muted-foreground">Led to</p>
                    <Link href={`/incidents/${other.slug}`} className={`font-semibold ${linkClass}`}>{other.incident.title}</Link>
                    <p className="mt-1 leading-6">{relation.rationale}</p>
                    <p className="mt-1 text-muted-foreground">Does not imply: {relation.doesNotImply}</p>
                  </li>
                ))}
                {related.groups.map((group) => (
                  <li key={group.relation.id} className="rounded-lg border border-border p-4 text-sm">
                    <p className="font-semibold">
                      {group.name}
                      {group.relation.nameAsReported && <span className="font-normal text-muted-foreground"> (source calls it {group.relation.nameAsReported})</span>}
                    </p>
                    <p className="mt-1 leading-6">{group.relation.rationale}</p>
                    {group.others.length ? (
                      <>
                        <p className="mt-2 text-muted-foreground">
                          {group.others.length} other {group.others.length === 1 ? "incident" : "incidents"} in this feed:
                        </p>
                        <ul className="mt-1 list-disc space-y-1 pl-5">
                          {group.others.map((other) => (
                            <li key={other.slug}>
                              <Link href={`/incidents/${other.slug}`} className={linkClass}>{other.incident.title}</Link>
                              <span className="text-muted-foreground"> · {formatDate(other.incident.disclosedOn)}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                    <p className="mt-2 text-muted-foreground">{group.note}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                No reviewed links to other incidents yet. Shared ecosystems or timing alone are not treated as a link.
              </p>
            )}
          </section>

          <section aria-labelledby="market-categories">
            <h2 id="market-categories" className="text-lg font-semibold">Related market categories</h2>
            {categoryLinks.length ? (
              <ul className="mt-3 space-y-3">
                {categoryLinks.map((link) => {
                  const category = catalog.categories.find((entry) => entry.id === link.categoryId);
                  if (!category) return null;
                  return (
                    <li key={link.id} className="rounded-lg border border-border p-4 text-sm">
                      <Link href={`/categories/${category.slug}`} className={`font-semibold ${linkClass}`}>
                        {category.name}
                      </Link>
                      <p className="mt-1 leading-6">{link.rationale}</p>
                      <p className="mt-1 text-muted-foreground">Does not imply: {link.doesNotImply}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Reviewed {formatDate(link.reviewedOn)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                No reviewed category links yet. A category sharing a label with this incident is not evidence that it addresses it.
              </p>
            )}
          </section>
        </div>
      </div>

      <nav aria-label="Back to incidents" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-sm">
        <Link href="/incidents" className={linkClass}>← All incidents</Link>
        {incident.affectedEcosystems.map((ecosystem) => (
          <Link key={ecosystem} href={incidentFilterUrl({ ...NO_INCIDENT_FILTERS, ecosystem })} className={linkClass}>
            ← More {ecosystemLabel(ecosystem)} incidents
          </Link>
        ))}
      </nav>
    </main>
  );
}

function FilterLinks({
  label,
  ids,
  labelFor,
  hrefFor,
}: {
  label: string;
  ids: string[];
  labelFor: (id: string) => string;
  hrefFor: (id: string) => string;
}) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-1">
        {ids.length
          ? ids.map((id, index) => (
              <span key={id}>
                {index > 0 && ", "}
                <Link href={hrefFor(id)} className="rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
                  {labelFor(id)}
                </Link>
              </span>
            ))
          : "Not stated"}
      </dd>
    </div>
  );
}
