import { readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import IndustriesPage from "../app/standards/industries/page";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { cisaSectors, industries, naicsCodeTitles, naicsSectors } from "./data/industries";
import { industrySecurity } from "./data/industry-security";
import { complianceFrameworks } from "./data/compliance-frameworks";
import { frameworksForIndustry, industriesForFramework, industryForNaics, naicsSectorFor, renderIndustries, seatsForIndustry } from "./industries";

const DOC = join(__dirname, "..", "docs", "market-research", "industries.md");

describe("industry reference layer", () => {
  it("lists the 20 NAICS 2022 sectors and CISA's 16 sectors", () => {
    expect(naicsSectors).toHaveLength(20);
    expect(cisaSectors).toHaveLength(16);
  });

  it("links only to codes, sectors, segments, practice entries and sources that exist", () => {
    const cisa = new Set(cisaSectors.map((sector) => sector.id));
    const segments = new Set(catalog.segmentOverlays.map((segment) => segment.id));
    const practice = new Set(industrySecurity.map((item) => item.id));
    const sources = new Set(catalog.sources.map((source) => source.id));
    const ids = new Set<string>();
    for (const industry of industries) {
      expect(ids.has(industry.id), industry.id).toBe(false);
      ids.add(industry.id);
      expect(industry.naicsCodes.length, industry.id).toBeGreaterThan(0);
      for (const code of industry.naicsCodes) {
        expect(code, industry.id).toMatch(/^(\d{2}(-\d{2})?|\d{3,6})$/);
        expect(naicsSectorFor(code), `${industry.id} ${code}`).toBeDefined();
      }
      for (const id of industry.cisaSectorIds) expect(cisa.has(id), `${industry.id} ${id}`).toBe(true);
      for (const id of industry.segmentIds) expect(segments.has(id), `${industry.id} ${id}`).toBe(true);
      if (industry.practiceId) expect(practice.has(industry.practiceId), industry.id).toBe(true);
      for (const id of industry.sourceIds) expect(sources.has(id), `${industry.id} ${id}`).toBe(true);
    }
  });

  it("has an official Census title for every NAICS code below the sector level", () => {
    for (const industry of industries) {
      for (const code of industry.naicsCodes) {
        if (naicsSectors.some((sector) => sector.code === code)) continue;
        expect(naicsCodeTitles[code], `${industry.id} ${code}`).toBeTruthy();
      }
    }
  });

  it("places every industry-kind ICP segment in exactly one industry", () => {
    for (const segment of catalog.segmentOverlays.filter((item) => item.kind === "industry")) {
      const homes = industries.filter((industry) => industry.segmentIds.includes(segment.id));
      expect(homes.map((home) => home.id), segment.id).toHaveLength(1);
    }
  });

  it("matches a company's NAICS code to the most specific industry", () => {
    expect(industryForNaics("524126")?.id).toBe("insurance");
    expect(industryForNaics("336411")?.id).toBe("defense-aerospace");
    expect(industryForNaics("332710")?.id).toBe("manufacturing");
    expect(industryForNaics("622110")?.id).toBe("healthcare-providers");
    expect(industryForNaics("921110")?.id).toBe("state-local-government");
    expect(industryForNaics("721110")).toBeUndefined();
  });

  it("derives frameworks and rule-required seats from segments", () => {
    expect(frameworksForIndustry("insurance").map((fw) => fw.id)).toContain("naic-668");
    const seats = seatsForIndustry("insurance");
    expect(seats[0]).toEqual({ seatId: "ciso", mandated: true });
    expect(frameworksForIndustry("telecom").filter((fw) => fw.when === null).map((fw) => fw.id)).toEqual(["fcc-cpni"]);
    expect(frameworksForIndustry("legal-professional-services").every((fw) => fw.when !== null)).toBe(true);
  });

  it("shows every industry on the industries page with framework links", () => {
    const html = renderToStaticMarkup(IndustriesPage());
    for (const industry of industries) expect(html, industry.id).toContain(`id="industry-${industry.id}"`);
    expect(html).toContain('href="/standards/frameworks/naic-668"');
  });

  it("links only to real frameworks, with a condition, and gives every industry at least one", () => {
    const ids = new Set(complianceFrameworks.map((fw) => fw.id));
    for (const industry of industries) {
      for (const link of industry.frameworkLinks ?? []) {
        expect(ids.has(link.frameworkId), `${industry.id} ${link.frameworkId}`).toBe(true);
        expect(link.when.length, `${industry.id} ${link.frameworkId}`).toBeGreaterThan(5);
      }
      expect(frameworksForIndustry(industry.id).length, industry.id).toBeGreaterThan(0);
    }
    const saas = frameworksForIndustry("software-saas");
    expect(saas.find((fw) => fw.id === "soc-2")?.when).toBeTruthy();
    expect(industriesForFramework("circia").length).toBeGreaterThan(3);
    expect(frameworksForIndustry("insurance").find((fw) => fw.id === "naic-668")?.when).toBeNull();
  });

  it("keeps the industries doc in sync", () => {
    const rendered = renderIndustries();
    if (process.env.UPDATE_INDUSTRIES_DOC) writeFileSync(DOC, rendered);
    expect(readFileSync(DOC, "utf8")).toBe(rendered);
  });
});
