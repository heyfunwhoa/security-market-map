import { readFileSync, writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { csfCategories } from "@/lib/data/compliance-frameworks";
// Pinned copy of the shared contract validator from technical-docs-platform.
import { validateIncidentPatterns } from "@/lib/contracts/incident-patterns-v1/validate.mjs";
import { catalog } from "@/lib/catalog";
import {
  allPatternEntries,
  buildPatternExport,
  buildThemes,
  daysBetween,
  derivedTiming,
  entryProblems,
  incidentMap,
  isShareable,
  patternLabel,
  renderThemesDoc,
  shareableMethodsByIncident,
  sourceMap,
  vocabulary,
} from "@/lib/incident-patterns";

const DOC = "docs/security-intelligence/incident-pattern-themes.md";
const EXPORT = "data/security-intelligence/exports/incident-patterns.v1.json";

describe("incident pattern vocabulary", () => {
  it("has unique ids", () => {
    for (const list of [
      vocabulary.patterns,
      vocabulary.controls,
      vocabulary.axes,
    ]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("puts every pattern on a known axis", () => {
    const axes = new Set(vocabulary.axes.map((a) => a.id));
    for (const p of vocabulary.patterns)
      expect(axes.has(p.axis), p.id).toBe(true);
  });

  it("defines every pattern with known controls", () => {
    const controls = new Set(vocabulary.controls.map((c) => c.id));
    for (const p of vocabulary.patterns) {
      expect(p.definition.trim(), p.id).not.toBe("");
      if (p.axis !== "taken")
        expect(p.controlIds.length, p.id).toBeGreaterThan(0);
      for (const id of p.controlIds)
        expect(controls.has(id), `${p.id} → ${id}`).toBe(true);
    }
  });

  it("maps controls to real CSF Categories and catalog categories", () => {
    const csf = new Set(csfCategories.map((c) => c.id));
    const categories = new Set(catalog.categories.map((c) => c.id));
    for (const c of vocabulary.controls) {
      expect(c.csfCategoryIds.length, c.id).toBeGreaterThan(0);
      expect(c.categoryIds.length, c.id).toBeGreaterThan(0);
      for (const id of c.csfCategoryIds)
        expect(csf.has(id), `${c.id} → ${id}`).toBe(true);
      for (const id of c.categoryIds)
        expect(categories.has(id), `${c.id} → ${id}`).toBe(true);
    }
  });

  it("stays audience-neutral", () => {
    const keys = [...vocabulary.patterns, ...vocabulary.controls]
      .flatMap((x) => Object.keys(x))
      .join(" ")
      .toLowerCase();
    for (const word of ["question", "objection", "seat", "persona", "seller"])
      expect(keys, word).not.toContain(word);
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

describe("verification gate", () => {
  const base = {
    ...allPatternEntries[0],
    verification: {
      status: "unverified" as const,
      verifiedAt: null,
      verifiedBy: null,
      confidence: "unassessed" as const,
      method: "Test fixture.",
      limitations: "not_assessed",
    },
  };
  const verified = {
    ...base,
    status: "reviewed" as const,
    reviewedBy: "Owner",
    reviewedOn: "2026-12-10",
    verification: {
      ...base.verification,
      status: "verified" as const,
      verifiedAt: "2026-12-10",
      verifiedBy: "Owner",
    },
  };

  it("shares only reviewed and verified entries", () => {
    expect(isShareable(verified)).toBe(true);
    expect(isShareable({ ...verified, status: "proposed" })).toBe(false);
    expect(
      isShareable({
        ...verified,
        verification: { ...verified.verification, status: "unverified" },
      }),
    ).toBe(false);
  });

  it("requires a date and verifier for verified claims, and none otherwise", () => {
    expect(entryProblems(verified, incidentMap)).toEqual([]);
    expect(
      entryProblems(
        {
          ...verified,
          verification: { ...verified.verification, verifiedAt: null },
        },
        incidentMap,
      ),
    ).toContain("verified without date and verifier");
    expect(
      entryProblems(
        {
          ...base,
          verification: { ...base.verification, verifiedAt: "2026-12-10" },
        },
        incidentMap,
      ),
    ).toContain("verification date set without a verified status");
  });

  it("keeps unverified entries out of shareable themes", () => {
    expect(
      renderThemesDoc([{ ...verified, verification: base.verification }]),
    ).toContain("## Ready to share (0)");
  });

  it("points CSF links at the shared framework register", () => {
    expect(vocabulary.frameworkRefs).toContainEqual(
      expect.objectContaining({
        registerId: "nist-csf",
        version: "2.0",
        field: "controls[].csfCategoryIds",
      }),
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

  it("passes the shared incident-patterns-v1 contract", () => {
    expect(validateIncidentPatterns(buildPatternExport())).toEqual([]);
  });

  it("matches the generated export", () => {
    const rendered = `${JSON.stringify(buildPatternExport(), null, 2)}\n`;
    if (process.env.UPDATE_PATTERN_THEMES) writeFileSync(EXPORT, rendered);
    expect(readFileSync(EXPORT, "utf8")).toBe(rendered);
  });
});

describe("shareableMethodsByIncident (incident page filter)", () => {
  const base = allPatternEntries.find((e) => e.patternIds.includes("ai_agent_attacker"))!;

  it("leaves proposed or unverified entries out of the public filter", () => {
    expect(shareableMethodsByIncident([{ ...base, status: "proposed" }]).size).toBe(0);
    expect(
      shareableMethodsByIncident([
        { ...base, status: "reviewed", reviewedBy: "Kristen Aing", reviewedOn: "2026-12-12", verification: { ...base.verification, status: "unverified" } },
      ]).size,
    ).toBe(0);
  });

  it("keeps only method-axis patterns from reviewed, verified entries", () => {
    const reviewed = { ...base, status: "reviewed" as const, reviewedBy: "Kristen Aing", reviewedOn: "2026-12-12" };
    const methods = shareableMethodsByIncident([reviewed]).get(base.incidentId)!;
    expect(methods).toContain("ai_agent_attacker");
    const methodIds = new Set(vocabulary.patterns.filter((p) => p.axis === "method").map((p) => p.id));
    for (const id of methods) expect(methodIds.has(id)).toBe(true);
  });

  it("matches today's data: only shareable entries count", () => {
    const shareable = allPatternEntries.filter((e) => isShareable(e)).map((e) => e.incidentId);
    for (const id of shareableMethodsByIncident().keys()) expect(shareable).toContain(id);
    expect(patternLabel("ai_agent_attacker")).toBe("An attacker used an AI agent");
  });
});
