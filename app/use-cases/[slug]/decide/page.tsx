import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BuyerWorksheet } from "@/components/buyer-worksheet";
import { PageIntro } from "@/components/chrome";
import { OpenStepForHash } from "@/components/open-step-for-hash";
import { catalog, findUseCase, sourceById } from "@/lib/catalog";
import { buyerJourneys, journeyForUseCase, type BuyerJourney, type JourneyStep } from "@/lib/data/buyer-journeys";
import { complianceFrameworks, csfCategories } from "@/lib/data/compliance-frameworks";
import { OBLIGATION_LABEL } from "@/lib/framework-labels";
import { pageMetadata } from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return buyerJourneys.flatMap((journey) => {
    const useCase = catalog.useCases.find((item) => item.id === journey.useCaseId);
    return useCase ? [{ slug: useCase.slug }] : [];
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const useCase = findUseCase(slug);
  const journey = useCase && journeyForUseCase(useCase.id);
  if (!useCase || !journey) return { title: "Buyer decision guide" };
  return pageMetadata({ title: journey.title, description: journey.question, path: `/use-cases/${useCase.slug}/decide` });
}

const link = "underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const seatName = new Map([...catalog.personas, ...catalog.stakeholders].map((seat) => [seat.id, seat.name]));
const csfName = new Map(csfCategories.map((category) => [category.id, category.name]));
const categoryById = new Map(catalog.categories.map((category) => [category.id, category]));
const useCaseById = new Map(catalog.useCases.map((useCase) => [useCase.id, useCase]));

function navLabel(title: string) {
  const label = title.split(" and ")[0].replace(/^The /, "");
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function Csf({ ids }: { ids: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="NIST CSF 2.0 Categories (editorial)">
      {ids.map((id) => (
        <li key={id} className="rounded-md border border-border px-1.5 py-0.5 text-xs" title={csfName.get(id)}>
          <abbr title={csfName.get(id)} className="no-underline">{id}</abbr>
        </li>
      ))}
    </ul>
  );
}

function Seats({ ids }: { ids: string[] }) {
  return <>{ids.map((id, index) => <span key={id}>{index > 0 && ", "}<Link className={link} href={`/personas/${id}`}>{seatName.get(id) ?? id}</Link></span>)}</>;
}

function StepEvidence({ step }: { step: JourneyStep }) {
  if (step.sources.length === 0 && step.unknowns.length === 0 && !step.links?.length) return null;
  return (
    <div className="mt-5 grid gap-4 border-t border-border pt-4 text-sm md:grid-cols-2">
      {step.sources.length > 0 && <div>
        <h3 className="font-semibold">Sources</h3>
        <ul className="mt-1 space-y-2">
          {step.sources.map((ref) => {
            const source = sourceById(ref.sourceId)!;
            return (
              <li key={ref.sourceId}>
                <a className={link} href={source.url} rel="noreferrer">{source.title}</a>
                <span className="block text-muted-foreground">{source.publisher} · checked {source.retrievedAt}. Cited for: {ref.supports}</span>
              </li>
            );
          })}
        </ul>
      </div>}
      <div className="space-y-4">
        {step.unknowns.length > 0 && <div>
          <h3 className="font-semibold">What this guide cannot tell you</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5">{step.unknowns.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>}
        {step.links && step.links.length > 0 && <div>
          <h3 className="font-semibold">Go deeper</h3>
          <ul className="mt-1 space-y-1">
            {step.links.map((item) => (
              <li key={item.href}>
                {item.href.startsWith("/")
                  ? <Link className={`${link} inline-flex min-h-11 items-center`} href={item.href}>{item.label}</Link>
                  : <a className={`${link} inline-flex min-h-11 items-center`} href={item.href} rel="noreferrer">{item.label}</a>}
              </li>
            ))}
          </ul>
        </div>}
      </div>
    </div>
  );
}

function StepBody({ step, journey }: { step: JourneyStep; journey: BuyerJourney }): ReactNode {
  switch (step.id) {
    case "frameworks":
      return (
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {journey.frameworks.map((item) => {
            const framework = complianceFrameworks.find((record) => record.id === item.frameworkId)!;
            return (
              <li key={item.frameworkId} className="rounded-lg border border-border p-3">
                <p className="font-semibold"><Link className={link} href={`/standards/frameworks/${framework.id}`}>{framework.shortName}</Link></p>
                <p className="text-xs text-muted-foreground">{framework.issuer}{framework.version ? ` · ${framework.version}` : ""} · {OBLIGATION_LABEL[framework.obligation]}</p>
                <p className="mt-2"><span className="font-medium">May apply if: </span>{item.appliesIf}</p>
                <p className="mt-1"><span className="font-medium">What it touches: </span>{item.relevance}</p>
                {!item.requirementTextVerified && <p className="mt-1 text-xs font-medium">Requirement wording not yet verified against the current text.</p>}
                <p className="mt-1 text-muted-foreground"><span className="font-medium text-foreground">Caution: </span>{item.caution}</p>
                <div className="mt-2"><Csf ids={item.csfCategoryIds} /></div>
              </li>
            );
          })}
        </ul>
      );
    case "controls":
      return (
        <ol className="mt-4 space-y-3">
          {journey.controls.map((control) => (
            <li key={control.id} className="rounded-lg border border-border p-3">
              <p className="font-medium">{control.objective}</p>
              <p className="mt-1 text-muted-foreground"><span className="font-medium text-foreground">Proof: </span>{control.proof}</p>
              <div className="mt-2"><Csf ids={control.csfCategoryIds} /></div>
            </li>
          ))}
        </ol>
      );
    case "architecture":
      return (
        <ol className="mt-4 grid gap-3 md:grid-cols-5" aria-label="Systems a machine credential passes through">
          {journey.architecture.map((node, index) => (
            <li key={node.id} className="rounded-lg border border-border p-3">
              <p className="text-xs font-semibold text-muted-foreground">{index + 1}</p>
              <p className="font-semibold">{node.system}</p>
              <p className="mt-1">{node.holds}</p>
              <p className="mt-2 text-xs text-muted-foreground">Usually: <Seats ids={node.seatIds} /></p>
            </li>
          ))}
        </ol>
      );
    case "roles":
      return (
        <div className="mt-4 overflow-x-auto focus-visible:outline-2 focus-visible:outline-ring" tabIndex={0} role="region" aria-label="Who does what when a machine credential is exposed (scrollable table)">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Who does what when a machine credential is exposed</caption>
            <thead><tr className="border-b border-border"><th scope="col" className="py-2 pr-3">Role</th><th scope="col" className="py-2 pr-3">Responsibility</th><th scope="col" className="py-2">Decides</th></tr></thead>
            <tbody>
              {journey.roles.map((role) => (
                <tr key={role.seatId} className="border-b border-border align-top">
                  <th scope="row" className="py-2 pr-3 font-medium"><Seats ids={[role.seatId]} /></th>
                  <td className="py-2 pr-3">{role.responsibility}</td>
                  <td className="py-2">{role.decides}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "approaches":
      return (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {journey.approaches.map((approach) => (
            <li key={approach.id} className="rounded-lg border border-border p-3">
              <p className="font-semibold">{approach.label}</p>
              <p className="mt-1"><span className="font-medium">Answers: </span>{approach.answers}</p>
              <p className="mt-1"><span className="font-medium">Does not answer: </span>{approach.doesNotAnswer}</p>
              <p className="mt-1 text-muted-foreground"><span className="font-medium text-foreground">Consider when: </span>{approach.considerWhen}</p>
              {(approach.categoryIds.length > 0 || approach.useCaseId) && (
                <p className="mt-2 flex flex-wrap gap-x-4">
                  {approach.categoryIds.map((id) => <Link key={id} className={`${link} inline-flex min-h-11 items-center`} href={`/categories/${categoryById.get(id)?.slug ?? id}`}>Category: {categoryById.get(id)?.name}</Link>)}
                  {approach.useCaseId && approach.useCaseId !== journey.useCaseId && <Link className={`${link} inline-flex min-h-11 items-center`} href={`/use-cases/${useCaseById.get(approach.useCaseId)?.slug}`}>Use case: {useCaseById.get(approach.useCaseId)?.name}</Link>}
                </p>
              )}
            </li>
          ))}
        </ul>
      );
    case "lifecycle":
      return (
        <ol className="mt-4 space-y-3">
          {journey.lifecycle.map((stage, index) => (
            <li key={stage.id} className={`rounded-lg border p-3 ${stage.id === "revoke" || stage.id === "recover" ? "border-primary" : "border-border"}`}>
              <p className="font-semibold">{index + 1}. {stage.label}: <span className="font-normal">{stage.question}</span></p>
              <p className="mt-1"><span className="font-medium">Proof: </span>{stage.proof}</p>
              <p className="mt-1"><span className="font-medium">Stops too early when: </span>{stage.stopsTooEarlyWhen}</p>
              <p className="mt-1 text-xs text-muted-foreground">Usually: <Seats ids={stage.seatIds} /></p>
            </li>
          ))}
        </ol>
      );
    case "criteria":
      return (
        <ul className="mt-4 list-disc space-y-1 pl-5">
          {journey.criteria.map((criterion) => (
            <li key={criterion.id}><span className="font-medium">{criterion.question}</span> <span className="text-muted-foreground">({criterion.kind}) Evidence: {criterion.evidence}</span></li>
          ))}
        </ul>
      );
    case "worksheet": {
      const categoryNames = Object.fromEntries(catalog.categories.map((category) => [category.id, { name: category.name, slug: category.slug }]));
      return <div className="mt-4"><BuyerWorksheet journey={journey} categoryNames={categoryNames} /></div>;
    }
    case "decision":
      return (
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {journey.decisions.map((option) => (
            <li key={option.id} className="rounded-lg border border-border p-3">
              <p className="font-semibold">{option.label}</p>
              <p className="mt-1"><span className="font-medium">Fits when: </span>{option.fitsWhen}</p>
              <p className="mt-1"><span className="font-medium">Record: </span>{option.record}</p>
              <p className="mt-1 text-muted-foreground"><span className="font-medium text-foreground">Next: </span>{option.next}</p>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

export default async function BuyerDecisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const useCase = findUseCase(slug);
  const journey = useCase && journeyForUseCase(useCase.id);
  if (!useCase || !journey) notFound();
  const category = categoryById.get(journey.categoryId);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <OpenStepForHash />
      <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: `/use-cases/${useCase.slug}`, label: useCase.name }]} current="Buyer decision guide" />
      <PageIntro kicker="Buyer decision guide" title={journey.title} lede={journey.question} />

      <div className="mt-6 grid gap-4 text-sm lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-3">
          <p>{journey.audience}</p>
          <p className="rounded-lg border border-border bg-card p-3">{journey.scenario}</p>
        </div>
        <aside className="space-y-2 rounded-lg border border-border bg-card p-3" aria-label="About this guide">
          <p><span className="font-semibold">Status. </span>{journey.status}</p>
          <p><span className="font-semibold">Independence. </span>No vendor is named, ranked or recommended here, and nothing you do on this page is shared. Product pages are one optional step at the end.</p>
          <p><span className="font-semibold">Dates. </span>Written {journey.editorialDate}. {journey.reviewTrigger}</p>
        </aside>
      </div>

      <nav aria-label="Guide steps" className="mt-8">
        <ol className="flex flex-wrap gap-2 text-sm">
          {journey.steps.map((step, index) => (
            <li key={step.id}><a className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring" href={`#step-${step.id}`}>{index + 1}. {navLabel(step.title)}</a></li>
          ))}
        </ol>
      </nav>

      <ol className="mt-6 space-y-3">
        {journey.steps.map((step, index) => (
          <li key={step.id}>
            <details id={`step-${step.id}`} open={index === 0} className="group scroll-mt-24 rounded-xl border border-border bg-card">
              <summary className="flex min-h-11 cursor-pointer list-none gap-3 rounded-xl p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-sm font-semibold">{index + 1}</span>
                <span className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold"><span className="sr-only">Step {index + 1}: </span>{step.title}</h2>
                  <span className="mt-1 block text-sm text-muted-foreground">{step.answer}</span>
                </span>
                <span aria-hidden="true" className="mt-1 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none">▾</span>
              </summary>
              <div className="border-t border-border px-4 pt-4 pb-5 text-sm leading-6">
                <div className="max-w-3xl space-y-2">{step.detail.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
                <StepBody step={step} journey={journey} />
                <StepEvidence step={step} />
              </div>
            </details>
          </li>
        ))}
      </ol>

      <nav aria-label="Broaden or narrow" className="mt-10 flex flex-wrap gap-x-6 text-sm">
        <Link className={`${link} inline-flex min-h-11 items-center`} href={`/use-cases/${useCase.slug}`}>Back to the use case</Link>
        {category && <Link className={`${link} inline-flex min-h-11 items-center`} href={`/categories/${category.slug}`}>Category: {category.name}</Link>}
        <Link className={`${link} inline-flex min-h-11 items-center`} href="/standards/frameworks">All compliance frameworks</Link>
        <Link className={`${link} inline-flex min-h-11 items-center`} href="/methodology">How the map handles evidence</Link>
      </nav>
    </main>
  );
}
