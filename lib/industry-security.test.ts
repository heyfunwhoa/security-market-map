import { describe, expect, it } from "vitest";
import { catalog, productById, searchHits, searchIndex, sourceById } from "./catalog";
import { industryProductPilots } from "./data/industry-product-evidence";
import { industryDataControls, industryDataPriorities } from "./data/industry-data-controls";
import { industryAiReferences, industrySecurity, industrySecurityDomains, industrySecurityPath } from "./data/industry-security";

describe("Industry AppSec, cloud and AI guidance", () => {
  it("resolves every source and covers all three domains in each industry", () => {
    expect(new Set(industrySecurity.map((item) => item.id)).size).toBe(industrySecurity.length);
    for (const item of industrySecurity) {
      expect([item.app, item.cloud, item.ai, item.evidence].every((text) => text.trim())).toBe(true);
      expect(item.references.length).toBeGreaterThan(0);
    }
    for (const reference of [...industrySecurity.flatMap((item) => item.references), ...industryAiReferences]) {
      expect(sourceById(reference.sourceId)?.canonicalUrl, reference.sourceId).toMatch(/^https:\/\//);
    }
    for (const id of industrySecurityDomains) expect(catalog.domains.some((domain) => domain.id === id)).toBe(true);
  });

  it("links every industry to sourced data controls and indexes them in Data Security", () => {
    const controlIds = new Set(industryDataControls.map((control) => control.id));
    expect(controlIds.size).toBe(industryDataControls.length);
    for (const industry of industrySecurity) {
      const priorities = industryDataPriorities[industry.id];
      expect(priorities.length).toBeGreaterThan(0);
      for (const id of priorities) expect(controlIds.has(id)).toBe(true);
    }
    for (const control of industryDataControls) {
      expect(control.owner && control.evidence).toBeTruthy();
      for (const entry of control.references) expect(sourceById(entry.sourceId)?.canonicalUrl).toMatch(/^https:/);
    }
    const scoped = searchIndex().filter((hit) => hit.domainIds?.includes("data"));
    expect(searchHits("verify data boundaries in AI features", scoped).map((hit) => hit.href))
      .toContain(`${industrySecurityPath}#data-ai-exposure`);
  });

  it("uses curated product claims and provides a pilot for each data control", () => {
    expect(Object.keys(industryProductPilots).sort()).toEqual(industryDataControls.map((item) => item.id).sort());
    for (const pilot of Object.values(industryProductPilots)) {
      expect(catalog.categories.some((item) => item.id === pilot.categoryId)).toBe(true);
      expect(pilot.check.trim()).not.toBe("");
      for (const id of pilot.claimIds ?? []) {
        const claim = catalog.claims.find((item) => item.id === id);
        expect(claim?.subjectType, id).toBe("product");
        expect(claim?.verificationStatus, id).toBe("vendor_published");
        expect(productById(claim!.subjectId), id).toBeDefined();
        expect(sourceById(claim!.sourceId)?.canonicalUrl, id).toBe(claim!.sourceUrl);
      }
    }
  });

  it("finds industry overlays and AI guidance from AppSec, Cloud and AI search", () => {
    const index = searchIndex();
    for (const domain of industrySecurityDomains) {
      const scoped = index.filter((item) => item.domainIds?.includes(domain));
      expect(searchHits("HIPAA", scoped).map((hit) => hit.href)).toContain(`${industrySecurityPath}#healthcare`);
      expect(searchHits("shared AI governance guidance", scoped).map((hit) => hit.href)).toContain(`${industrySecurityPath}#ai-guidance`);
    }
  });
});
