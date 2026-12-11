import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DomainsPage from "../app/domains/page";
import HomePage from "../app/page";
import { catalog, catalogProblems, otherFamilyDomains, securityClaims, securityDomains } from "./catalog";
import { aiModelsClaims } from "./data/ai-models-inference";
import { anthropicClaims } from "./data/anthropic-2026-12";
import { observabilityCategories, observabilityClaims, observabilityProducts } from "./data/observability-pilot";

// KRU-398: the first domain outside cybersecurity. These tests pin the guardrails, not the copy.
describe("observability pilot (KRU-398)", () => {
  const securityIds = new Set(securityDomains.map((domain) => domain.id));

  it("adds one non-security domain and leaves the security family untouched", () => {
    expect(securityDomains).toHaveLength(11);
    expect(otherFamilyDomains.map((domain) => [domain.id, domain.family])).toEqual([
      ["observability", "observability-reliability"],
      ["ai-models", "ai-models-inference"],
    ]);
    const observability = otherFamilyDomains.find((domain) => domain.id === "observability")!;
    expect(observability.categoryIds.sort()).toEqual(observabilityCategories.map((category) => category.id).sort());
    // No pilot category is placed in a security domain, and no security category moved family.
    for (const category of observabilityCategories) expect(category.domainIds.some((id) => securityIds.has(id))).toBe(false);
  });

  it("still requires the access-control flow on every security category", () => {
    for (const category of catalog.categories) {
      if (category.domainIds.some((id) => securityIds.has(id))) expect(category.flow, category.id).toBeDefined();
    }
    const victim = catalog.categories.find((category) => category.id === "secrets-detection")!;
    const broken = catalog.categories.map((category) => (category === victim ? { ...category, flow: undefined } : category));
    expect(catalogProblems({ ...catalog, categories: broken })).toContain("Security category secrets-detection missing flow");
  });

  it("still requires identity scope on security vendors and products, but not on pilot products", () => {
    const secretsProduct = catalog.products.find((product) => product.id === "datadog-secrets")!;
    const products = catalog.products.map((product) => (product === secretsProduct ? { ...product, identityScopes: [] } : product));
    expect(catalogProblems({ ...catalog, products })).toContain("Product datadog-secrets in a security category missing identityScopes");
    for (const product of observabilityProducts) expect(product.identityScopes).toEqual([]);
    expect(catalogProblems(catalog)).toEqual([]);
  });

  it("extends the existing Datadog vendor instead of adding a second one", () => {
    expect(catalog.vendors.filter((vendor) => vendor.name === "Datadog").map((vendor) => vendor.id)).toEqual(["datadog"]);
    for (const product of observabilityProducts) expect(product.vendorId).toBe("datadog");
    expect(catalog.vendors.find((vendor) => vendor.id === "datadog")?.verificationStatus).toBe("research_candidate");
  });

  it("keeps every pilot claim vendor-published, cited to an official page, with Unknown left unfilled", () => {
    for (const claim of observabilityClaims) {
      const source = catalog.sources.find((item) => item.id === claim.sourceId)!;
      expect(source.sourceType).toBe("official_docs");
      expect(source.publisher).toBe("Datadog");
      expect(claim.sourceUrl).toBe(source.url);
      expect(claim.verificationStatus).toBe("vendor_published");
      expect(claim.notes).toMatch(/Vendor documentation/);
    }
    for (const product of observabilityProducts) {
      expect(product.availability).toBe("unknown");
      expect(product.deployment).toEqual(["unknown"]);
    }
  });

  it("keeps pilot-only claims off the security home page's recently checked list", () => {
    const pilotIds = new Set(observabilityClaims.map((claim) => claim.id));
    expect(securityClaims.some((claim) => pilotIds.has(claim.id))).toBe(false);
    // Datadog's secret-scanning claim is still a security claim.
    expect(securityClaims.some((claim) => claim.id === "claim-secrets-sweep-datadog-secrets")).toBe(true);
    // Only claims from domains outside security are left off: the observability pilot, the AI models
    // domain, and Anthropic's vendor-level claim (Anthropic's primary category is a model category).
    const securityIdSet = new Set(securityClaims.map((claim) => claim.id));
    const outside = new Set([...observabilityClaims, ...aiModelsClaims, ...anthropicClaims].map((claim) => claim.id));
    for (const claim of catalog.claims) if (!securityIdSet.has(claim.id)) expect(outside.has(claim.id), claim.id).toBe(true);
    const html = renderToStaticMarkup(createElement(HomePage));
    for (const product of observabilityProducts) expect(html).not.toContain(`#product-${product.id}`);
  });

  it("lists the pilot on /domains, separate from the security explorer, with a way into the landscape", () => {
    const html = renderToStaticMarkup(createElement(DomainsPage));
    expect(html).toContain("Beyond security · pilot");
    expect(html).toContain('href="/domains/observability"');
    expect(html).toContain("domain=observability");
  });
});
