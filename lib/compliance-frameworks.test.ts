import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { frameworkMentions, renderComplianceFrameworks } from "./compliance-frameworks";
import { complianceFrameworks, csfCategories, resolveFramework } from "./data/compliance-frameworks";

const DOC = join(__dirname, "..", "docs", "market-research", "compliance-frameworks.md");

describe("compliance framework registry", () => {
  it("has unique ids and aliases", () => {
    const ids = complianceFrameworks.map((fw) => fw.id);
    expect(new Set(ids).size).toBe(ids.length);
    const aliases = complianceFrameworks.flatMap((fw) => fw.aliases.map((a) => a.toLowerCase()));
    expect(new Set(aliases).size).toBe(aliases.length);
  });

  it("resolves every framework name used by segments and seat profiles", () => {
    const unresolved = frameworkMentions().filter((mention) => !resolveFramework(mention.name));
    expect(unresolved).toEqual([]);
  });

  it("links only to seats, categories, sources, CSF categories and frameworks that exist", () => {
    const seats = new Set([...catalog.personas, ...catalog.stakeholders].map((seat) => seat.id));
    const categories = new Set(catalog.categories.map((c) => c.id));
    const sources = new Set(catalog.sources.map((source) => source.id));
    const csf = new Set(csfCategories.map((c) => c.id));
    const frameworks = new Set(complianceFrameworks.map((fw) => fw.id));
    for (const fw of complianceFrameworks) {
      expect(fw.sourceIds.length, fw.id).toBeGreaterThan(0);
      for (const id of fw.sourceIds) expect(sources.has(id), `${fw.id} source ${id}`).toBe(true);
      for (const id of fw.categoryIds) expect(categories.has(id), `${fw.id} category ${id}`).toBe(true);
      for (const id of fw.csfCategoryIds) expect(csf.has(id), `${fw.id} csf ${id}`).toBe(true);
      for (const id of fw.relatedFrameworkIds) expect(frameworks.has(id), `${fw.id} related ${id}`).toBe(true);
      expect(fw.seats.length, fw.id).toBeGreaterThan(0);
      for (const link of fw.seats) {
        expect(seats.has(link.seatId), `${fw.id} seat ${link.seatId}`).toBe(true);
        if (link.evidence === "sourced") {
          expect(link.sourceIds?.length, `${fw.id} ${link.seatId}`).toBeGreaterThan(0);
          for (const id of link.sourceIds ?? []) expect(sources.has(id), `${fw.id} ${link.seatId} ${id}`).toBe(true);
        }
      }
    }
  });

  it("keeps the registry doc in sync", () => {
    const rendered = renderComplianceFrameworks();
    if (process.env.UPDATE_FRAMEWORKS_DOC) writeFileSync(DOC, rendered);
    expect(readFileSync(DOC, "utf8")).toBe(rendered);
  });
});
