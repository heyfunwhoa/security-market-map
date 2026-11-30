import { describe, expect, it } from "vitest";
import { catalog, searchHits, searchIndex, sourceById } from "./catalog";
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

  it("finds industry overlays and AI guidance from AppSec, Cloud and AI search", () => {
    const index = searchIndex();
    for (const domain of industrySecurityDomains) {
      const scoped = index.filter((item) => item.domainIds?.includes(domain));
      expect(searchHits("HIPAA", scoped).map((hit) => hit.href)).toContain(`${industrySecurityPath}#healthcare`);
      expect(searchHits("shared AI governance guidance", scoped).map((hit) => hit.href)).toContain(`${industrySecurityPath}#ai-guidance`);
    }
  });
});
