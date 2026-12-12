import { describe, expect, it } from "vitest";
import entries from "@/data/security-intelligence/incident-patterns.json";
import vocabulary from "@/data/security-intelligence/incident-pattern-vocabulary.json";
import sources from "@/data/security-intelligence/sources.seed.json";
import {
  applyDecision,
  pendingEntries,
  reviewCard,
} from "./incident-pattern-review";
import {
  entryProblems,
  incidentMap,
  isShareable,
  type IncidentPatternEntry,
  type Vocabulary,
} from "./incident-patterns";

const all = entries as IncidentPatternEntry[];
const vocab = vocabulary as unknown as Vocabulary;
// A still-proposed entry, so the fixture keeps working as entries get approved.
const first = all.find((e) => e.status === "proposed")!;

describe("pattern review", () => {
  it("queues only proposed entries", () => {
    const mixed = [first, { ...first, id: "x", status: "reviewed" as const }];
    expect(pendingEntries(mixed).map((e) => e.id)).toEqual([first.id]);
  });

  it("approval records who and when, and leaves the input alone", () => {
    const out = applyDecision(
      first,
      "approve",
      " Kristen ",
      "2026-12-10",
      true,
    );
    expect(out).toMatchObject({
      status: "reviewed",
      reviewedBy: "Kristen",
      reviewedOn: "2026-12-10",
    });
    expect(out.verification.verifiedBy).toMatch(
      /^Kristen \(owner\) confirmed the sources; first checked by Claude \(agent\)/,
    );
    expect(out.verification.verifiedBy).not.toMatch(/owner review pending/);
    expect(first.status).toBe("proposed");
    expect(first.verification.verifiedBy).toMatch(/^Claude/);
    expect(entryProblems(out, incidentMap, vocab)).toEqual([]);
    expect(isShareable(out)).toBe(out.verification.status === "verified");
  });

  it("won't approve a checked entry until the reviewer confirms the sources", () => {
    expect(() => applyDecision(first, "approve", "K", "2026-12-10")).toThrow(
      /confirm the sources/,
    );
  });

  it("flags an approval that only the agent checked", () => {
    const agentOnly = {
      ...first,
      status: "reviewed" as const,
      reviewedBy: "Kristen",
      reviewedOn: "2026-12-10",
    };
    expect(entryProblems(agentOnly, incidentMap, vocab)).toContain(
      "reviewed as verified without the reviewer confirming the sources",
    );
  });

  it("rejection is recorded, and needs a reviewer and a real date", () => {
    expect(applyDecision(first, "reject", "K", "2026-12-10").status).toBe(
      "rejected",
    );
    expect(() =>
      applyDecision(first, "approve", "  ", "2026-12-10", true),
    ).toThrow();
    expect(() =>
      applyDecision(first, "approve", "K", "Dec 10", true),
    ).toThrow();
  });

  it("shows every axis, the check, and each source URL", () => {
    const card = reviewCard(first, {
      patterns: vocab.patterns,
      controls: vocab.controls,
      sources,
    });
    for (const text of [
      "How it got in:",
      "How it worked:",
      "Taken:",
      "Does not imply:",
      "Checked:",
    ])
      expect(card).toContain(text);
    for (const id of first.basedOnSourceIds) {
      const url = sources.find((s) => s.id === id)?.url;
      expect(url, id).toBeTruthy();
      expect(card).toContain(url!);
    }
  });
});
