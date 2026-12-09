import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnnotatedText } from "./annotated-text";
import { catalog, sourceById } from "@/lib/catalog";
import type { BuyerExample } from "@/lib/data/domain-buyer-guides";
import { resolveGuidance, type GuidanceLink } from "@/lib/data/practice-references";

const textLink = "text-primary underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function GuidanceLinks({ links, showScope = false }: { links: GuidanceLink[]; showScope?: boolean }) {
  return <ul className="space-y-1">
    {links.map((link, index) => {
      const { reference, href, label } = resolveGuidance(link);
      return <li key={href}>
        <Link className={textLink} href={href}>{label}</Link>
        {(showScope || reference.kind === "Compliance standard") && links.findIndex((other) => other.id === link.id) === index && <p className="mt-1 text-muted-foreground">{reference.scope}</p>}
      </li>;
    })}
  </ul>;
}

export function BuyerExampleCard({ example, currentUseCaseId, variant = "card", heading: Heading = "h3" }: {
  variant?: "card" | "compact" | "lead";
  example: BuyerExample;
  currentUseCaseId?: string;
  heading?: "h2" | "h3";
}) {
  const workflow = example.useCaseId && example.useCaseId !== currentUseCaseId && catalog.useCases.find((item) => item.id === example.useCaseId);
  const tools = (example.tools ?? []).flatMap(({ categoryId, reason }) => {
    const category = catalog.categories.find((item) => item.id === categoryId);
    return category ? [{ category, reason }] : [];
  });
  const evidence = <div><dt className="font-semibold">Evidence of success</dt><dd>{example.evidence}</dd></div>;
  const technology = example.technology?.length ? <details className="mt-3 rounded-lg border border-border px-3">
    <summary className="min-h-11 cursor-pointer py-2.5 font-semibold"><span>How it works</span><ChevronDown aria-hidden="true" size={17} /></summary>
    <dl className="space-y-4 pb-3">
      {example.technology.map(({ termId, sample, question }) => {
        const term = catalog.glossary.find((item) => item.id === termId);
        if (!term) return null;
        const source = term.sourceId && sourceById(term.sourceId);
        return <div key={termId}>
          <dt className="font-semibold"><AnnotatedText text={term.term} seen={new Set()} /></dt>
          <dd className="mt-1 space-y-1">
            <p>{term.definition}</p>
            <p><strong>Illustrative evidence</strong> {sample}</p>
            <p><strong>Ask in a pilot</strong> {question}</p>
            {source && <p><a data-atlas-citation className={textLink} href={source.canonicalUrl}>{source.title}</a></p>}
          </dd>
        </div>;
      })}
    </dl>
  </details> : null;
  const detail = <div>
    <p>{example.task}</p>
    <dl className="my-3 space-y-2">
      {variant !== "lead" && evidence}
      {tools.length > 0 && <div><dt className="font-semibold">Which tools help?</dt><dd>
        <ul className="space-y-1">{tools.map(({ category, reason }) => <li key={category.id}>
          <Link className={textLink} href={`/categories/${category.slug}#category-products`}>{category.name}</Link>{" · "}{reason}
        </li>)}</ul>
      </dd></div>}
      <div><dt className="font-semibold">Example owner</dt><dd>{example.owner}</dd></div>
      <div><dt className="font-semibold">Relevant guidance</dt><dd><GuidanceLinks links={example.guidance} /></dd></div>
    </dl>
    {workflow && <Link className={`mr-4 inline-block py-2 ${textLink}`} href={`/use-cases/${workflow.slug}`}>{workflow.name}</Link>}
  </div>;
  if (variant === "lead") return <article id={example.id} tabIndex={-1} className="workflow-example scroll-mt-20 py-3">
    <h5 className="font-semibold">{example.question}</h5>
    <dl className="mt-2">{evidence}</dl>
    {technology}
    <details>
      <summary><span>Verification steps, owner and guidance</span><ChevronDown aria-hidden="true" size={17} /></summary>
      {detail}
    </details>
  </article>;
  if (variant === "compact") return <article id={example.id} tabIndex={-1} className="workflow-example scroll-mt-20">
    <details>
      <summary><span>{example.title}</span><ChevronDown aria-hidden="true" size={17} /></summary>
      <div className="pb-3"><p className="mb-2 font-semibold">{example.question}</p>{detail}{technology}</div>
    </details>
  </article>;
  return <article id={example.id} tabIndex={-1} className="scroll-mt-20 rounded-xl border border-border bg-card p-4 text-sm leading-6 focus-visible:outline-2 focus-visible:outline-ring">
    <Heading className="text-lg">{example.title}</Heading>
    <p className="mt-1">{example.question}</p>
    {technology}
    <details className="mt-1">
      <summary className={`w-fit min-h-11 cursor-pointer py-2.5 ${textLink}`}>Evidence of success and guidance</summary>
      {detail}
    </details>
  </article>;
}
