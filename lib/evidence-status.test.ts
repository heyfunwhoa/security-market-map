import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { evidenceStatus, renderEvidenceStatus } from "./evidence-status";

const DOC = join(__dirname, "..", "docs", "market-research", "evidence-status.md");

describe("evidence status", () => {
  it("keeps sourcing floors that should never regress", () => {
    const rows = new Map(evidenceStatus().map((row) => [row.layer, row]));
    const all = (layer: string) => {
      const row = rows.get(layer)!;
      expect(row.sourced, layer).toBe(row.total);
    };
    all("Seats with at least one sourced pain");
    all("Compliance frameworks with a cited source");
    all("NAICS codes checked against the Census 2022 code list");
  });

  it("keeps the evidence status doc in sync", () => {
    const rendered = renderEvidenceStatus();
    if (process.env.UPDATE_EVIDENCE_DOC) writeFileSync(DOC, rendered);
    expect(readFileSync(DOC, "utf8")).toBe(rendered);
  });
});
