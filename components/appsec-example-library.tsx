"use client";

import { useState } from "react";

export type LibraryTopic = {
  id: string;
  label: string;
  workflow: string;
};

export type LibraryExample = {
  id: string;
  topicId: string;
  decision: string;
  evidence: string;
  limitation: string;
  source: { title: string; href: string };
  category?: { name: string; href: string };
};

const field = "mt-1.5 min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring";
const link = "text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring";

export function AppSecExampleLibrary({ examples, topics, workflows }: {
  examples: LibraryExample[];
  topics: LibraryTopic[];
  workflows: [string, string][];
}) {
  const [query, setQuery] = useState("");
  const [workflow, setWorkflow] = useState("");
  const [topic, setTopic] = useState("");
  const availableTopics = topics.filter((item) => !workflow || item.workflow === workflow);
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const groups = availableTopics.flatMap((item) => {
    if (topic && topic !== item.id) return [];
    const matches = examples.filter((example) => example.topicId === item.id && terms.every((term) =>
      `${item.label} ${example.decision} ${example.evidence} ${example.limitation}`.toLowerCase().includes(term),
    ));
    return matches.length ? [{ ...item, matches }] : [];
  });
  const count = groups.reduce((total, group) => total + group.matches.length, 0);

  return (
    <section aria-label="Worked examples">
      <div className="mt-6 grid gap-3 rounded-xl border border-border bg-card p-4 md:grid-cols-[2fr_1fr_1fr]">
        <div className="min-w-0">
          <label className="text-sm font-medium" htmlFor="example-search">Search examples</label>
          <input id="example-search" type="search" className={field} placeholder="Try VEX, staging or checkout" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <div className="min-w-0">
          <label className="text-sm font-medium" htmlFor="example-workflow">Workflow</label>
          <select id="example-workflow" className={field} value={workflow} onChange={(event) => {
            const next = event.target.value;
            setWorkflow(next);
            if (next && topics.find((item) => item.id === topic)?.workflow !== next) setTopic("");
          }}>
            <option value="">All workflows</option>
            {workflows.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </div>
        <div className="min-w-0">
          <label className="text-sm font-medium" htmlFor="example-topic">Technology or topic</label>
          <select id="example-topic" className={field} value={topic} onChange={(event) => setTopic(event.target.value)}>
            <option value="">All topics</option>
            {availableTopics.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-3 flex min-h-11 items-center justify-between gap-4 text-sm">
        <p role="status" className="text-muted-foreground">{count} of {examples.length} examples</p>
        {(query || workflow || topic) && <button type="button" className={`${link} min-h-11`} onClick={() => {
          setQuery("");
          setWorkflow("");
          setTopic("");
        }}>Clear filters</button>}
      </div>
      {count === 0 && <p className="mt-4 rounded-lg border border-border p-4">No examples match. Try another phrase or clear the filters.</p>}
      {groups.map(({ id, label, matches }) => (
        <section key={id} className="mt-6" aria-labelledby={`topic-${id}`}>
          <h2 id={`topic-${id}`} className="mb-3 text-xl font-semibold">{label}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {matches.map(({ id: exampleId, decision, evidence, limitation, source, category }) => (
              <article key={exampleId} id={exampleId} tabIndex={-1} className="scroll-mt-24 rounded-xl border border-border bg-card p-4 text-sm leading-6 focus-visible:outline-2 focus-visible:outline-ring target:outline-2 target:outline-ring">
                <h3 className="text-base font-semibold"><a href={`#${exampleId}`} className="hover:underline">{decision}</a></h3>
                <dl className="mt-2 space-y-2">
                  <div><dt className="font-semibold">Illustrative evidence</dt><dd>{evidence}</dd></div>
                  <div><dt className="font-semibold">What to verify</dt><dd>{limitation}</dd></div>
                </dl>
                <ul className="mt-2 flex flex-wrap gap-x-4">
                  <li><a data-atlas-citation className={`${link} inline-flex min-h-11 items-center`} href={source.href}>{source.title}</a></li>
                  {category && <li><a className={`${link} inline-flex min-h-11 items-center`} href={category.href}>{category.name} products</a></li>}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
