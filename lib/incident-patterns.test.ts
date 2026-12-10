import { readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  allPatternEntries,
  buildThemes,
  daysBetween,
  derivedTiming,
  entryProblems,
  incidentMap,
  renderThemesDoc,
  sourceMap,
  vocabulary,
} from "@/lib/incident-patterns";

const DOC = "docs/security-intelligence/incident-pattern-themes.md";

describe("incident pattern vocabulary", () => {
  it("has unique ids", () => {
    for (const list of [
      vocabulary.patterns,
      vocabulary.controls,
      vocabulary.impacts,
    ]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("gives every pattern all three questions and known controls", () => {
    const controls = new Set(vocabulary.controls.map((c) => c.id));
    for (const p of vocabulary.patterns) {
      for (const text of [
        p.definition,
        p.operatorQuestion,
        p.businessQuestion,
        p.discoveryQuestion,
      ]) {
        expect(text.trim(), p.id).not.toBe("");
      }
      expect(p.controlIds.length, p.id).toBeGreaterThan(0);
      for (const id of p.controlIds)
        expect(controls.has(id), `${p.id} → ${id}`).toBe(true);
    }
  });

  it("stays vendor-neutral", () => {
    const text = JSON.stringify([
      vocabulary.patterns,
      vocabulary.controls,
    ]).toLowerCase();
    for (const name of [
      "github",
      "npm",
      "okta",
      "aws",
      "claude",
      "cursor",
      "salesforce",
      "microsoft",
      "google",
    ]) {
      expect(text, name).not.toContain(name);
    }
  });
});

describe("incident pattern entries", () => {
  it("has unique ids and one entry per incident", () => {
    expect(new Set(allPatternEntries.map((e) => e.id)).size).toBe(
      allPatternEntries.length,
    );
    expect(new Set(allPatternEntries.map((e) => e.incidentId)).size).toBe(
      allPatternEntries.length,
    );
  });

  it("is well-formed and cites the incident's own sources", () => {
    for (const e of allPatternEntries)
      expect(entryProblems(e, incidentMap), e.id).toEqual([]);
  });

  it("only links reviewed incidents", () => {
    for (const e of allPatternEntries)
      expect(incidentMap.get(e.incidentId)?.reviewStatus, e.id).toBe(
        "seed_reviewed",
      );
  });

  it("flags problems", () => {
    const bad = {
      ...allPatternEntries[0],
      patternIds: ["nope"],
      basedOnSourceIds: ["source:other"],
    };
    expect(entryProblems(bad, incidentMap)).toEqual(
      expect.arrayContaining([
        "unknown pattern nope",
        "source source:other is not one of the incident's own",
      ]),
    );
  });
});

describe("derived timing", () => {
  it("only computes with two day-precision dates", () => {
    expect(daysBetween("2026-11-01", "2026-11-02")).toBe(1);
    expect(daysBetween("2026-10", "2026-11-02")).toBeNull();
    expect(daysBetween(undefined, "2026-11-02")).toBeNull();
  });

  it("reads the timeline", () => {
    const t = derivedTiming({
      timeline: [
        { event: "attacker_activity_start", on: "2025-08-08", sourceId: "s" },
        { event: "attacker_activity_end", on: "2025-08-18", sourceId: "s" },
        { event: "contained", on: "2025-08-20", sourceId: "s" },
      ],
    });
    expect(t).toEqual({
      attackerWindowDays: 10,
      daysToDetect: null,
      daysToContain: 12,
      exposureToUseDays: null,
    });
  });
});

describe("pattern themes", () => {
  it("counts only entries with the requested status", () => {
    const reviewed = buildThemes(
      allPatternEntries,
      "reviewed",
      incidentMap,
      sourceMap,
    );
    const expected = allPatternEntries.filter(
      (e) => e.status === "reviewed",
    ).length;
    const counted = new Set(
      reviewed.flatMap((t) => t.incidents.map((i) => i.incidentId)),
    ).size;
    expect(counted).toBe(expected);
  });

  it("matches the generated doc", () => {
    const rendered = renderThemesDoc();
    if (process.env.UPDATE_PATTERN_THEMES) writeFileSync(DOC, rendered);
    expect(readFileSync(DOC, "utf8")).toBe(rendered);
  });
});
