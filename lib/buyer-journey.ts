import { catalog, sourceById } from "./catalog";
import { complianceFrameworks, csfCategories } from "./data/compliance-frameworks";
import type { BuyerJourney, Criterion, DecisionId } from "./data/buyer-journeys";

export const CRITERION_STATUSES = [
  { id: "not-assessed", label: "Not assessed" },
  { id: "met", label: "Met by current process" },
  { id: "partly", label: "Partly met" },
  { id: "not-met", label: "Not met" },
  { id: "unknown", label: "Unknown" },
] as const;

export type CriterionStatus = (typeof CRITERION_STATUSES)[number]["id"];
export type CriterionAnswer = { status: CriterionStatus; notes: string };
export type WorksheetAnswers = Record<string, CriterionAnswer>;
export type WorksheetDecision = { decisionId: DecisionId | ""; rationale: string; owner: string; reviewDate: string };

const statusLabel = new Map<string, string>(CRITERION_STATUSES.map((status) => [status.id, status.label]));

/** Every ID a journey references must resolve to an existing record. Returns human-readable problems. */
export function journeyProblems(journey: BuyerJourney): string[] {
  const problems: string[] = [];
  const seats = new Set([...catalog.personas, ...catalog.stakeholders].map((seat) => seat.id));
  const categories = new Set(catalog.categories.map((category) => category.id));
  const useCases = new Set(catalog.useCases.map((useCase) => useCase.id));
  const frameworks = new Set(complianceFrameworks.map((framework) => framework.id));
  const csf = new Set(csfCategories.map((category) => category.id));
  const stages = new Set(journey.lifecycle.map((stage) => stage.id));
  const need = (ok: boolean, message: string) => { if (!ok) problems.push(message); };

  need(useCases.has(journey.useCaseId), `use case ${journey.useCaseId}`);
  need(categories.has(journey.categoryId), `category ${journey.categoryId}`);
  for (const step of journey.steps) for (const ref of step.sources) need(Boolean(sourceById(ref.sourceId)), `source ${ref.sourceId} (step ${step.id})`);
  for (const item of journey.frameworks) {
    need(frameworks.has(item.frameworkId), `framework ${item.frameworkId}`);
    for (const id of item.csfCategoryIds) need(csf.has(id), `CSF category ${id} (framework ${item.frameworkId})`);
  }
  for (const control of journey.controls) for (const id of control.csfCategoryIds) need(csf.has(id), `CSF category ${id} (control ${control.id})`);
  for (const node of journey.architecture) for (const id of node.seatIds) need(seats.has(id), `seat ${id} (architecture ${node.id})`);
  for (const role of journey.roles) need(seats.has(role.seatId), `seat ${role.seatId} (roles)`);
  for (const stage of journey.lifecycle) for (const id of stage.seatIds) need(seats.has(id), `seat ${id} (lifecycle ${stage.id})`);
  for (const approach of journey.approaches) {
    for (const id of approach.categoryIds) need(categories.has(id), `category ${id} (approach ${approach.id})`);
    if (approach.useCaseId) need(useCases.has(approach.useCaseId), `use case ${approach.useCaseId} (approach ${approach.id})`);
  }
  for (const criterion of journey.criteria) {
    need(stages.has(criterion.stageId), `stage ${criterion.stageId} (criterion ${criterion.id})`);
    for (const id of criterion.categoryIds) need(categories.has(id), `category ${id} (criterion ${criterion.id})`);
    need(criterion.kind === "capability" || criterion.categoryIds.length === 0, `process criterion ${criterion.id} names a category`);
  }
  return problems;
}

/** Today's date in the reader's own time zone, as YYYY-MM-DD. */
export function localDate(now: Date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function emptyAnswers(journey: BuyerJourney): WorksheetAnswers {
  return Object.fromEntries(journey.criteria.map((criterion) => [criterion.id, { status: "not-assessed", notes: "" }]));
}

export type DecisionSuggestion = { decisionId: DecisionId; reason: string; categoryIds: string[] } | null;

/**
 * A starting point derived from the reader's own ratings, never a recommendation. Unknowns come first
 * because a decision built on them is premature. Process gaps are fixed before tooling is considered.
 */
export function suggestDecision(journey: BuyerJourney, answers: WorksheetAnswers): DecisionSuggestion {
  const rated = journey.criteria.map((criterion) => ({ criterion, status: answers[criterion.id]?.status ?? "not-assessed" }));
  if (rated.every(({ status }) => status === "not-assessed")) return null;
  const unknown = rated.filter(({ status }) => status === "unknown" || status === "not-assessed");
  if (unknown.length > 0) {
    return { decisionId: "research-further", reason: `${unknown.length} of ${rated.length} criteria are unknown or not yet assessed. Find those answers before choosing.`, categoryIds: [] };
  }
  const gaps = rated.filter(({ status }) => status === "not-met" || status === "partly");
  if (gaps.length === 0) return { decisionId: "no-purchase", reason: "Your current process meets every criterion you rated.", categoryIds: [] };
  const processGaps = gaps.filter(({ criterion }) => criterion.kind === "process");
  if (processGaps.length > 0) {
    return { decisionId: "improve-process", reason: `${processGaps.length} gap${processGaps.length === 1 ? " is" : "s are"} about process or ownership. Fix those first; they often change what tooling you need.`, categoryIds: [] };
  }
  const categoryIds = [...new Set(gaps.flatMap(({ criterion }) => criterion.categoryIds))];
  return { decisionId: "evaluate-category", reason: `The remaining ${gaps.length === 1 ? "gap is a capability" : `${gaps.length} gaps are capabilities`} your process cannot supply on its own.`, categoryIds };
}

/**
 * Quotes a CSV cell. A cell that starts with =, +, -, @, tab or carriage return is prefixed with an apostrophe
 * so spreadsheet software shows it as text instead of running it as a formula (OWASP CSV injection guidance).
 */
function csvCell(value: string) {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

/** Byte order mark so spreadsheet software reads the file as UTF-8 (the criteria use typographic apostrophes). */
export const CSV_BOM = "\uFEFF";

const csvRow = (cells: string[]) => cells.map(csvCell).join(",");

/** CSV worksheet (UTF-8 with BOM, CRLF rows per RFC 4180). Without answers it is the blank worksheet served from public/worksheets. */
export function worksheetCsv(journey: BuyerJourney, answers?: WorksheetAnswers, decision?: WorksheetDecision, preparedOn?: string): string {
  const stageLabel = new Map(journey.lifecycle.map((stage) => [stage.id, stage.label]));
  const rows = [csvRow(["id", "stage", "kind", "criterion", "evidence_to_request", "status", "notes"])];
  for (const criterion of journey.criteria) {
    const answer = answers?.[criterion.id];
    rows.push(csvRow([criterion.id, stageLabel.get(criterion.stageId) ?? criterion.stageId, criterion.kind, criterion.question, criterion.evidence,
      answer ? statusLabel.get(answer.status) ?? "" : "", answer?.notes ?? ""]));
  }
  const decisionLabel = journey.decisions.find((item) => item.id === decision?.decisionId)?.label ?? "";
  rows.push(csvRow(["decision", "", "", "Decision", journey.decisions.map((item) => item.label).join(" | "), decisionLabel, decision?.rationale ?? ""]));
  rows.push(csvRow(["decision-owner", "", "", "Decision owner", "", "", decision?.owner ?? ""]));
  rows.push(csvRow(["review-date", "", "", "Revisit by", "", "", decision?.reviewDate ?? ""]));
  rows.push(csvRow(["prepared-on", "", "", "Prepared on", "", "", preparedOn ?? ""]));
  return CSV_BOM + rows.join("\r\n") + "\r\n";
}

const mdCell = (value: string) => value.replace(/\r?\n/g, " ").replace(/\|/g, "\\|").trim() || "—";

export function worksheetMarkdown(journey: BuyerJourney, answers: WorksheetAnswers, decision: WorksheetDecision, preparedOn: string): string {
  const stageLabel = new Map(journey.lifecycle.map((stage) => [stage.id, stage.label]));
  const chosen = journey.decisions.find((item) => item.id === decision.decisionId);
  const lines = [
    `# ${journey.title}`,
    "",
    `**Question.** ${journey.question}`,
    "",
    `Prepared ${preparedOn} with the Stack Atlas buyer decision guide (draft, ${journey.editorialDate}). Ratings describe the reader’s own process; they are not a vendor assessment or a compliance determination.`,
    "",
    "## Criteria",
    "",
    "| Stage | Criterion | Kind | Status | Notes and evidence |",
    "| --- | --- | --- | --- | --- |",
    ...journey.criteria.map((criterion: Criterion) => {
      const answer = answers[criterion.id];
      return `| ${stageLabel.get(criterion.stageId)} | ${mdCell(criterion.question)} | ${criterion.kind} | ${statusLabel.get(answer?.status ?? "not-assessed")} | ${mdCell(answer?.notes ?? "")} |`;
    }),
    "",
    "## Decision",
    "",
    `- **Decision:** ${chosen?.label ?? "Not decided"}`,
    `- **Rationale:** ${mdCell(decision.rationale)}`,
    `- **Owner:** ${mdCell(decision.owner)}`,
    `- **Revisit by:** ${mdCell(decision.reviewDate)}`,
  ];
  if (chosen) lines.push(`- **Record:** ${chosen.record}`, `- **Next step:** ${chosen.next}`);
  lines.push("");
  return lines.join("\n");
}
