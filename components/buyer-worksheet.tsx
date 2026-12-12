"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  CRITERION_STATUSES, emptyAnswers, localDate, suggestDecision, worksheetCsv, worksheetMarkdown,
  type CriterionStatus, type WorksheetAnswers, type WorksheetDecision,
} from "@/lib/buyer-journey";
import type { BuyerJourney, DecisionId } from "@/lib/data/buyer-journeys";

const fieldClass =
  "h-11 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

/** Downloads a file built in the browser. Nothing is sent anywhere. */
function download(name: string, type: string, body: string) {
  const url = URL.createObjectURL(new Blob([body], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  // Revoking in the same tick can cancel the download in some browsers.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function BuyerWorksheet({ journey, categoryNames }: { journey: BuyerJourney; categoryNames: Record<string, { name: string; slug: string }> }) {
  const id = useId();
  const [answers, setAnswers] = useState<WorksheetAnswers>(() => emptyAnswers(journey));
  const [decision, setDecision] = useState<WorksheetDecision>({ decisionId: "", rationale: "", owner: "", reviewDate: "" });
  const suggestion = useMemo(() => suggestDecision(journey, answers), [journey, answers]);
  const stageLabel = new Map(journey.lifecycle.map((stage) => [stage.id, stage.label]));
  const rated = journey.criteria.filter((criterion) => answers[criterion.id]?.status !== "not-assessed").length;

  const update = (criterionId: string, change: Partial<WorksheetAnswers[string]>) =>
    setAnswers((current) => ({ ...current, [criterionId]: { ...current[criterionId], ...change } }));

  return (
    <div className="space-y-8">
      <section aria-labelledby={`${id}-criteria`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 id={`${id}-criteria`} className="text-lg font-semibold">Rate your current process</h3>
          <p className="text-sm text-muted-foreground" aria-live="polite">{rated} of {journey.criteria.length} rated</p>
        </div>
        <ol className="mt-3 space-y-3">
          {journey.criteria.map((criterion, index) => {
            const statusId = `${id}-${criterion.id}-status`;
            const notesId = `${id}-${criterion.id}-notes`;
            const evidenceId = `${id}-${criterion.id}-evidence`;
            return (
              <li key={criterion.id} className="rounded-xl border border-border bg-card p-4">
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  {index + 1}. {stageLabel.get(criterion.stageId)} · {criterion.kind === "process" ? "Process" : "Capability"}
                </p>
                <p className="mt-1 font-medium">{criterion.question}</p>
                <p id={evidenceId} className="mt-1 text-sm text-muted-foreground"><span className="font-medium text-foreground">Evidence to ask for: </span>{criterion.evidence}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-[14rem_1fr]">
                  <div>
                    <label htmlFor={statusId} className="text-sm font-medium">Status</label>
                    <select
                      id={statusId}
                      className={`${fieldClass} mt-1`}
                      value={answers[criterion.id]?.status}
                      aria-describedby={evidenceId}
                      onChange={(event) => update(criterion.id, { status: event.target.value as CriterionStatus })}
                    >
                      {CRITERION_STATUSES.map((status) => <option key={status.id} value={status.id}>{status.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={notesId} className="text-sm font-medium">Notes and evidence <span className="font-normal text-muted-foreground">(optional)</span></label>
                    <Textarea
                      id={notesId}
                      className="mt-1 min-h-11"
                      value={answers[criterion.id]?.notes}
                      onChange={(event) => update(criterion.id, { notes: event.target.value })}
                      placeholder="What you checked and what it showed. Never paste a credential value."
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby={`${id}-decision`} className="rounded-xl border border-border bg-card p-4">
        <h3 id={`${id}-decision`} className="text-lg font-semibold">Record your decision</h3>
        <div aria-live="polite" className="mt-2 text-sm">
          {suggestion ? (
            <p className="rounded-lg bg-muted px-3 py-2">
              <span className="font-semibold">A starting point from your ratings, not a recommendation: </span>
              {journey.decisions.find((item) => item.id === suggestion.decisionId)?.label}. {suggestion.reason}
              {suggestion.categoryIds.length > 0 && <> Categories to study: {suggestion.categoryIds.map((categoryId, index) => (
                <span key={categoryId}>{index > 0 && ", "}<Link className="underline underline-offset-4" href={`/categories/${categoryNames[categoryId]?.slug ?? categoryId}`}>{categoryNames[categoryId]?.name ?? categoryId}</Link></span>
              ))}.</>}
            </p>
          ) : (
            <p className="text-muted-foreground">Rate at least one criterion to see a starting point. You choose the decision either way.</p>
          )}
        </div>
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">Decision</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {journey.decisions.map((option) => {
              const optionId = `${id}-decision-${option.id}`;
              return (
                <label key={option.id} htmlFor={optionId} className="flex min-h-11 cursor-pointer gap-3 rounded-lg border border-border p-3 has-[:checked]:border-primary has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50">
                  <input
                    id={optionId}
                    type="radio"
                    name={`${id}-decision`}
                    value={option.id}
                    checked={decision.decisionId === option.id}
                    onChange={() => setDecision((current) => ({ ...current, decisionId: option.id as DecisionId }))}
                    className="mt-1 size-4 accent-[var(--primary)]"
                  />
                  <span>
                    <span className="block font-medium">{option.label}</span>
                    <span className="block text-sm text-muted-foreground">{option.fitsWhen}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-rationale`} className="text-sm font-medium">Rationale</label>
            <Textarea id={`${id}-rationale`} className="mt-1" value={decision.rationale} onChange={(event) => setDecision((current) => ({ ...current, rationale: event.target.value }))} />
          </div>
          <div>
            <label htmlFor={`${id}-owner`} className="text-sm font-medium">Decision owner (role)</label>
            <Input id={`${id}-owner`} className="mt-1 h-11" value={decision.owner} onChange={(event) => setDecision((current) => ({ ...current, owner: event.target.value }))} />
          </div>
          <div>
            <label htmlFor={`${id}-review`} className="text-sm font-medium">Revisit by</label>
            <Input id={`${id}-review`} type="date" className="mt-1 h-11" value={decision.reviewDate} onChange={(event) => setDecision((current) => ({ ...current, reviewDate: event.target.value }))} />
          </div>
        </div>
        {decision.decisionId && (
          <p className="mt-3 text-sm">
            <span className="font-medium">Record: </span>{journey.decisions.find((item) => item.id === decision.decisionId)?.record}{" "}
            <span className="font-medium">Next: </span>{journey.decisions.find((item) => item.id === decision.decisionId)?.next}
          </p>
        )}
      </section>

      <section aria-labelledby={`${id}-export`}>
        <h3 id={`${id}-export`} className="text-lg font-semibold">Download your worksheet</h3>
        <p className="mt-1 text-sm text-muted-foreground">Files are built in this browser. Nothing you entered is sent or saved; closing the page clears it.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Button type="button" size="lg" className="min-h-11" onClick={() => download(`${journey.id}-worksheet.md`, "text/markdown;charset=utf-8", worksheetMarkdown(journey, answers, decision, localDate()))}>
            Download Markdown
          </Button>
          <Button type="button" size="lg" variant="outline" className="min-h-11" onClick={() => download(`${journey.id}-worksheet.csv`, "text/csv;charset=utf-8", worksheetCsv(journey, answers, decision, localDate()))}>
            Download CSV
          </Button>
          <a href={journey.worksheetPath} download className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">Blank worksheet (CSV)</a>
        </div>
      </section>
    </div>
  );
}
