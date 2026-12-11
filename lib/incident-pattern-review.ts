/**
 * One-at-a-time owner review of proposed incident pattern entries.
 * Used by scripts/review-patterns.ts; kept pure so it can be tested.
 */
import type {
  IncidentPatternEntry,
  PatternDefinition,
  ControlDefinition,
} from "./incident-patterns";

export type ReviewDecision = "approve" | "reject";

type SourceLike = { id: string; publisher?: string; url: string };
type IncidentLike = { id: string; title: string; disclosedOn?: string };

/** Entries still waiting for the owner, in file order. */
export function pendingEntries(
  entries: IncidentPatternEntry[],
): IncidentPatternEntry[] {
  return entries.filter((e) => e.status === "proposed");
}

/**
 * Marks an entry reviewed or rejected. Returns a new object; the input is unchanged.
 * Approving a checked entry requires the reviewer to confirm they read the sources; the
 * reviewer is then recorded as a verifier, ahead of any earlier (agent) check.
 */
export function applyDecision(
  entry: IncidentPatternEntry,
  decision: ReviewDecision,
  reviewer: string,
  today: string,
  confirmedSources = false,
): IncidentPatternEntry {
  const who = reviewer.trim();
  if (!who) throw new Error("reviewer is required");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today))
    throw new Error("today must be YYYY-MM-DD");
  const v = entry.verification;
  const checked = v.status === "verified" || v.status === "partially_verified";
  if (decision === "approve" && checked && !confirmedSources)
    throw new Error("confirm the sources before approving a checked entry");
  const earlier = v.verifiedBy
    ?.replace(/;\s*owner review pending\.?$/i, "")
    .trim();
  return {
    ...entry,
    status: decision === "approve" ? "reviewed" : "rejected",
    reviewedBy: who,
    reviewedOn: today,
    ...(decision === "approve" && checked
      ? {
          verification: {
            ...v,
            verifiedAt: today,
            verifiedBy: `${who} (owner) confirmed the sources${earlier ? `; first checked by ${earlier}` : ""}`,
          },
        }
      : {}),
  };
}

/** Plain-text card with everything needed to decide, sources first-hand. */
export function reviewCard(
  entry: IncidentPatternEntry,
  ctx: {
    incident?: IncidentLike;
    patterns: PatternDefinition[];
    controls: ControlDefinition[];
    sources: SourceLike[];
  },
): string {
  const label = (id: string) => ctx.patterns.find((p) => p.id === id);
  const byAxis = (axis: PatternDefinition["axis"]) =>
    entry.patternIds
      .map(label)
      .filter((p): p is PatternDefinition => p?.axis === axis)
      .map((p) => p.label)
      .join("; ") || "(not stated)";
  const controls = entry.controlIds
    .map((id) => ctx.controls.find((c) => c.id === id)?.label ?? id)
    .join("; ");
  const sources = entry.basedOnSourceIds.map((id) => {
    const s = ctx.sources.find((x) => x.id === id);
    return s
      ? `  - ${s.publisher ?? id}: ${s.url}`
      : `  - ${id} (missing from sources)`;
  });
  const timeline = entry.timeline.length
    ? entry.timeline.map((t) => `${t.event} ${t.on}`).join(", ")
    : "(none stated)";
  const v = entry.verification;
  return [
    `${ctx.incident?.title ?? entry.incidentId}${ctx.incident?.disclosedOn ? ` (${ctx.incident.disclosedOn})` : ""}`,
    `How it got in:  ${byAxis("entry")}`,
    `How it worked:  ${byAxis("method")}`,
    `Taken:          ${byAxis("taken")}`,
    `Controls:       ${controls || "(none)"}`,
    `Timeline:       ${timeline}`,
    "",
    `Why: ${entry.rationale}`,
    `Does not imply: ${entry.doesNotImply}`,
    "",
    `Checked: ${v.status}, ${v.confidence} confidence, by ${v.verifiedBy ?? "nobody"}${v.verifiedAt ? ` on ${v.verifiedAt}` : ""}`,
    v.limitations ? `Limits: ${v.limitations}` : "",
    "Sources:",
    ...sources,
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n");
}
