import patternsSeed from "@/data/security-intelligence/incident-patterns.json";
import vocabularySeed from "@/data/security-intelligence/incident-pattern-vocabulary.json";
import incidentsSeed from "@/data/security-intelligence/incidents.seed.json";
import sourcesSeed from "@/data/security-intelligence/sources.seed.json";

/**
 * Pattern layer for incidents: stated timeline and impact (facts), failure patterns
 * (placement) and control candidates (interpretation). See
 * docs/security-intelligence/incident-patterns.md. Only reviewed entries count toward
 * themes; proposed entries appear in a separate preview for the owner's review.
 */

export type TimelineEvent = {
  event:
    | "exposure"
    | "attacker_activity_start"
    | "attacker_activity_end"
    | "detected"
    | "contained";
  /** YYYY-MM-DD, or YYYY-MM when the source gives only the month. */
  on: string;
  sourceId: string;
};

/** Claim-level verification, per Technical Docs standards/source-verification-v1. */
export type Verification = {
  status:
    "unverified" | "partially_verified" | "verified" | "disputed" | "stale";
  /** Set only after someone opened the primary source and checked these claims. */
  verifiedAt: string | null;
  verifiedBy: string | null;
  confidence: "high" | "moderate" | "low" | "unassessed";
  method: string;
  limitations: string;
};

export type IncidentPatternEntry = {
  id: string;
  incidentId: string;
  patternIds: string[];
  controlIds: string[];
  timeline: TimelineEvent[];
  rationale: string;
  doesNotImply: string;
  basedOnSourceIds: string[];
  verification: Verification;
  status: "proposed" | "reviewed" | "rejected";
  proposedBy: string;
  proposedOn: string;
  reviewedBy?: string;
  reviewedOn?: string;
};

export type PatternAxis = "entry" | "method" | "taken";

export type PatternDefinition = {
  id: string;
  /** entry: how it got in; method: how the attacker worked; taken: what was taken or exposed. */
  axis: PatternAxis;
  label: string;
  definition: string;
  controlIds: string[];
};

export type ControlDefinition = {
  id: string;
  label: string;
  definition: string;
  /** NIST CSF 2.0 Categories (editorial, coarse), shared with the compliance registry. */
  csfCategoryIds: string[];
  /** Catalog category IDs for the tool categories that address this control. */
  categoryIds: string[];
};

export type FrameworkRef = {
  registerId: string;
  version: string;
  field: string;
  register: string;
  localId?: string;
  note?: string;
};

export type Vocabulary = {
  status: string;
  frameworkRefs: FrameworkRef[];
  patterns: PatternDefinition[];
  controls: ControlDefinition[];
  axes: { id: PatternAxis; label: string }[];
};

type SeedIncident = {
  id: string;
  title: string;
  disclosedOn: string;
  sourceIds: string[];
  reviewStatus: string;
};
type SeedSource = { id: string; publisher: string; url: string };

export const vocabulary = vocabularySeed as Vocabulary;
export const allPatternEntries = patternsSeed as IncidentPatternEntry[];

/**
 * Method patterns ("how the attacker worked", such as an attacker using an AI agent) per incident,
 * from shareable entries only: reviewed by the owner and verified against the source. Feeds the
 * public incident filter, which stays hidden until at least one entry is shareable.
 */
export function shareableMethodsByIncident(
  entries: readonly IncidentPatternEntry[] = allPatternEntries,
  vocab: Vocabulary = vocabulary,
): Map<string, string[]> {
  const methodIds = new Set(vocab.patterns.filter((p) => p.axis === "method").map((p) => p.id));
  const byIncident = new Map<string, string[]>();
  for (const entry of entries) {
    if (!isShareable(entry)) continue;
    const methods = entry.patternIds.filter((id) => methodIds.has(id));
    if (!methods.length) continue;
    byIncident.set(entry.incidentId, [...new Set([...(byIncident.get(entry.incidentId) ?? []), ...methods])]);
  }
  return byIncident;
}

/** Plain label for a pattern ID. */
export function patternLabel(id: string, vocab: Vocabulary = vocabulary): string {
  return vocab.patterns.find((p) => p.id === id)?.label ?? id.replaceAll("_", " ");
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const VERIFICATION_STATUSES: readonly Verification["status"][] = [
  "unverified",
  "partially_verified",
  "verified",
  "disputed",
  "stale",
];
const CONFIDENCE: readonly Verification["confidence"][] = [
  "high",
  "moderate",
  "low",
  "unassessed",
];

/** Shareable publicly: reviewed by the owner and its claims checked against the primary source. */
export function isShareable(
  entry: Pick<IncidentPatternEntry, "status" | "verification">,
): boolean {
  return (
    entry.status === "reviewed" && entry.verification?.status === "verified"
  );
}
const MONTH_OR_DAY = /^\d{4}-\d{2}(-\d{2})?$/;

/** Problems with an entry; an empty list means it is well-formed. */
export function entryProblems(
  entry: IncidentPatternEntry,
  incidents: ReadonlyMap<string, SeedIncident>,
  vocab: Vocabulary = vocabulary,
): string[] {
  const problems: string[] = [];
  const incident = incidents.get(entry.incidentId);
  if (!incident) return [`unknown incident ${entry.incidentId}`];
  const patterns = new Set(vocab.patterns.map((p) => p.id));
  const controls = new Set(vocab.controls.map((c) => c.id));
  if (entry.patternIds.length === 0) problems.push("no patterns");
  for (const id of entry.patternIds)
    if (!patterns.has(id)) problems.push(`unknown pattern ${id}`);
  for (const id of entry.controlIds)
    if (!controls.has(id)) problems.push(`unknown control ${id}`);
  if (entry.basedOnSourceIds.length === 0) problems.push("no sources");
  for (const id of entry.basedOnSourceIds) {
    if (!incident.sourceIds.includes(id))
      problems.push(`source ${id} is not one of the incident's own`);
  }
  for (const t of entry.timeline) {
    if (!MONTH_OR_DAY.test(t.on)) problems.push(`bad date ${t.on}`);
    if (!incident.sourceIds.includes(t.sourceId))
      problems.push(`timeline source ${t.sourceId} is not the incident's own`);
  }
  const v = entry.verification;
  if (!v) problems.push("no verification record");
  else {
    if (!VERIFICATION_STATUSES.includes(v.status))
      problems.push(`bad verification status ${v.status}`);
    if (!CONFIDENCE.includes(v.confidence))
      problems.push(`bad confidence ${v.confidence}`);
    const checked =
      v.status === "verified" || v.status === "partially_verified";
    if (checked && (!v.verifiedAt || !DAY.test(v.verifiedAt) || !v.verifiedBy))
      problems.push("verified without date and verifier");
    if (!checked && (v.verifiedAt || v.verifiedBy))
      problems.push("verification date set without a verified status");
    if (!v.method.trim()) problems.push("empty verification method");
  }
  if (!entry.rationale.trim()) problems.push("empty rationale");
  if (!entry.doesNotImply.trim()) problems.push("empty doesNotImply");
  if (entry.status === "reviewed" && (!entry.reviewedBy || !entry.reviewedOn))
    problems.push("reviewed without reviewer");
  // An agent's check alone never makes an entry shareable: the owner confirms the sources on approval.
  if (
    entry.status === "reviewed" &&
    entry.reviewedBy &&
    v?.status === "verified" &&
    !v.verifiedBy?.includes(entry.reviewedBy)
  )
    problems.push(
      "reviewed as verified without the reviewer confirming the sources",
    );
  return problems;
}

/** Whole days between two day-precision dates, or null when either is missing or month-only. */
export function daysBetween(
  from: string | undefined,
  to: string | undefined,
): number | null {
  if (!from || !to || !DAY.test(from) || !DAY.test(to)) return null;
  return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

export type DerivedTiming = {
  /** Days from first to last stated attacker activity. */
  attackerWindowDays: number | null;
  /** Days from first stated attacker activity to detection. */
  daysToDetect: number | null;
  /** Days from first stated attacker activity to containment. */
  daysToContain: number | null;
  /** Days from exposure to first attacker use. */
  exposureToUseDays: number | null;
};

export function derivedTiming(
  entry: Pick<IncidentPatternEntry, "timeline">,
): DerivedTiming {
  const at = (event: TimelineEvent["event"]) =>
    entry.timeline.find((t) => t.event === event)?.on;
  const start = at("attacker_activity_start");
  return {
    attackerWindowDays: daysBetween(start, at("attacker_activity_end")),
    daysToDetect: daysBetween(start, at("detected")),
    daysToContain: daysBetween(start, at("contained")),
    exposureToUseDays: daysBetween(at("exposure"), start),
  };
}

export type ThemeIncident = {
  incidentId: string;
  title: string;
  disclosedOn: string;
  timing: string;
  sources: SeedSource[];
};
export type Theme = {
  pattern: PatternDefinition;
  incidents: ThemeIncident[];
  firstDisclosed: string | null;
  lastDisclosed: string | null;
};

const EVENT_LABELS: Record<TimelineEvent["event"], string> = {
  exposure: "exposed",
  attacker_activity_start: "activity from",
  attacker_activity_end: "activity to",
  detected: "detected",
  contained: "contained",
};

/** Plain timing summary: derived day counts when both ends are stated, otherwise the stated dates. */
export function timingText(
  entry: Pick<IncidentPatternEntry, "timeline">,
): string {
  const t = derivedTiming(entry);
  const plural = (n: number) => `${n} day${n === 1 ? "" : "s"}`;
  const parts = [
    t.exposureToUseDays !== null
      ? `used ${plural(t.exposureToUseDays)} after exposure`
      : null,
    t.attackerWindowDays !== null
      ? `activity across ${t.attackerWindowDays + 1} calendar days`
      : null,
    t.daysToDetect !== null ? `detected after ${plural(t.daysToDetect)}` : null,
    t.daysToContain !== null
      ? `contained after ${plural(t.daysToContain)}`
      : null,
  ].filter((x): x is string => x !== null);
  if (parts.length > 0) return parts.join(", ");
  if (entry.timeline.length > 0)
    return entry.timeline
      .map((e) => `${EVENT_LABELS[e.event]} ${e.on}`)
      .join(", ");
  return "Not stated";
}

/** One theme per pattern, from entries with the given status, most incidents first. */
export function buildThemes(
  entries: readonly IncidentPatternEntry[],
  status: IncidentPatternEntry["status"],
  incidents: ReadonlyMap<string, SeedIncident>,
  sources: ReadonlyMap<string, SeedSource>,
  vocab: Vocabulary = vocabulary,
): Theme[] {
  return vocab.patterns
    .map((pattern) => {
      const matched = entries
        .filter((e) => e.status === status && e.patternIds.includes(pattern.id))
        .map((e) => {
          const incident = incidents.get(e.incidentId)!;
          return {
            incidentId: e.incidentId,
            title: incident.title,
            disclosedOn: incident.disclosedOn,
            timing: timingText(e),
            sources: e.basedOnSourceIds
              .map((id) => sources.get(id))
              .filter((s): s is SeedSource => !!s),
          };
        })
        .sort((a, b) => b.disclosedOn.localeCompare(a.disclosedOn));
      return {
        pattern,
        incidents: matched,
        firstDisclosed: matched.at(-1)?.disclosedOn ?? null,
        lastDisclosed: matched[0]?.disclosedOn ?? null,
      };
    })
    .filter((t) => t.incidents.length > 0)
    .sort(
      (a, b) =>
        b.incidents.length - a.incidents.length ||
        a.pattern.label.localeCompare(b.pattern.label),
    );
}

/** Minimum reviewed incidents before a pattern counts as a theme worth sharing. */
export const THEME_MINIMUM = 3;

export const incidentMap: ReadonlyMap<string, SeedIncident> = new Map(
  (incidentsSeed as SeedIncident[]).map((i) => [i.id, i]),
);
export const sourceMap: ReadonlyMap<string, SeedSource> = new Map(
  (sourcesSeed as SeedSource[]).map((s) => [s.id, s]),
);

function controlLine(id: string, vocab: Vocabulary): string {
  const control = vocab.controls.find((c) => c.id === id);
  if (!control) return id;
  return `${control.label} (CSF ${control.csfCategoryIds.join(", ")}; categories ${control.categoryIds.join(", ")})`;
}

function renderTheme(theme: Theme, total: number, vocab: Vocabulary): string[] {
  const { pattern, incidents } = theme;
  const lines = [
    `#### ${pattern.label} (${incidents.length} of ${total})`,
    "",
    pattern.definition,
    "",
    `- **Disclosed:** ${theme.firstDisclosed} to ${theme.lastDisclosed}`,
    "- **Controls:**",
    ...pattern.controlIds.map((id) => `  - ${controlLine(id, vocab)}`),
    "",
    "| Incident | Disclosed | Stated timing | Sources |",
    "| --- | --- | --- | --- |",
  ];
  for (const i of incidents) {
    const links = i.sources.map((s) => `[${s.publisher}](${s.url})`).join(", ");
    lines.push(`| ${i.title} | ${i.disclosedOn} | ${i.timing} | ${links} |`);
  }
  lines.push("");
  return lines;
}

function renderByAxis(
  themes: readonly Theme[],
  total: number,
  vocab: Vocabulary,
): string[] {
  const lines: string[] = [];
  for (const axis of vocab.axes) {
    const group = themes.filter((t) => t.pattern.axis === axis.id);
    if (group.length === 0) continue;
    lines.push(`### ${axis.label}`, "");
    for (const t of group) lines.push(...renderTheme(t, total, vocab));
  }
  return lines;
}

/** The generated evidence pack in docs/security-intelligence/incident-pattern-themes.md. */
export function renderThemesDoc(
  entries: readonly IncidentPatternEntry[] = allPatternEntries,
  incidents: ReadonlyMap<string, SeedIncident> = incidentMap,
  sources: ReadonlyMap<string, SeedSource> = sourceMap,
  vocab: Vocabulary = vocabulary,
): string {
  const live = entries.filter((e) => e.status !== "rejected");
  const shareable = live.filter(isShareable);
  const notYet = live
    .filter((e) => !isShareable(e))
    .map((e) => ({ ...e, status: "proposed" as const }));
  const ready = buildThemes(
    shareable,
    "reviewed",
    incidents,
    sources,
    vocab,
  ).filter((t) => t.incidents.length >= THEME_MINIMUM);
  const preview = buildThemes(notYet, "proposed", incidents, sources, vocab);
  const shareableCount = new Set(shareable.map((e) => e.incidentId)).size;
  const notYetCount = new Set(notYet.map((e) => e.incidentId)).size;
  const reviewedUnverified = live.filter(
    (e) => e.status === "reviewed" && !isShareable(e),
  ).length;
  const out = [
    "# Incident pattern themes",
    "",
    "Generated from `incident-patterns.json` and `incident-pattern-vocabulary.json` by `npm run docs:pattern-themes`. Don't edit by hand. Rules are in [incident-patterns.md](incident-patterns.md).",
    "",
    `Counts describe this feed only. ${shareableCount} incidents are reviewed and source-verified today; quote a theme as "N of those incidents, as of <date>", never "most companies".`,
    "",
    `## Ready to share (${ready.length})`,
    "",
    `Patterns with at least ${THEME_MINIMUM} incidents that are both reviewed and verified against their primary sources.`,
    "",
  ];
  if (ready.length === 0)
    out.push("None yet. Review and verify the entries below.", "");
  out.push(...renderByAxis(ready, shareableCount, vocab));
  out.push(
    `## Not for sharing yet (${notYetCount} incidents)`,
    "",
    `Proposed, or reviewed but not yet verified against the primary source (${reviewedUnverified} reviewed and unverified). Don't quote these counts.`,
    "",
  );
  out.push(...renderByAxis(preview, notYetCount, vocab));
  return `${out.join("\n").trimEnd()}\n`;
}

/**
 * Audience-neutral export for other repositories to slice by their own personas.
 * CSF Categories are the join key to the compliance registry; frameworks are not listed
 * here because the registry's CSF links are coarse and would overstate the fit.
 */
export function buildPatternExport(
  entries: readonly IncidentPatternEntry[] = allPatternEntries,
  incidents: ReadonlyMap<string, SeedIncident> = incidentMap,
  sources: ReadonlyMap<string, SeedSource> = sourceMap,
  vocab: Vocabulary = vocabulary,
) {
  const controlsById = new Map(vocab.controls.map((c) => [c.id, c]));
  const union = (lists: string[][]) => [...new Set(lists.flat())].sort();
  return {
    schemaVersion: "1",
    schema: "incident-patterns.v1",
    note: "Audience-neutral. Quote only entries with shareable: true (reviewed by the owner and verified against the primary source). csfCategoryIds join to the compliance registry; a control candidate never means it would have prevented the incident.",
    frameworkRefs: vocab.frameworkRefs,
    vocabulary: {
      patterns: vocab.patterns.map(
        ({ id, axis, label, definition, controlIds }) => ({
          axis,
          id,
          label,
          definition,
          controlIds,
        }),
      ),
      controls: vocab.controls,
      axes: vocab.axes,
    },
    incidents: entries
      .filter((e) => e.status !== "rejected")
      .map((e) => {
        const incident = incidents.get(e.incidentId)!;
        const controls = e.controlIds
          .map((id) => controlsById.get(id)!)
          .filter(Boolean);
        const csf = union(controls.map((c) => c.csfCategoryIds));
        return {
          incidentId: e.incidentId,
          title: incident.title,
          disclosedOn: incident.disclosedOn,
          status: e.status,
          patternIds: e.patternIds,
          controlIds: e.controlIds,
          csfCategoryIds: csf,
          categoryIds: union(controls.map((c) => c.categoryIds)),
          timeline: e.timeline,
          derivedTiming: derivedTiming(e),
          shareable: isShareable(e),
          verification: e.verification,
          rationale: e.rationale,
          doesNotImply: e.doesNotImply,
          sources: e.basedOnSourceIds
            .map((id) => sources.get(id))
            .filter((s): s is SeedSource => !!s),
        };
      })
      .sort(
        (a, b) =>
          b.disclosedOn.localeCompare(a.disclosedOn) ||
          a.incidentId.localeCompare(b.incidentId),
      ),
  };
}
