import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { claimsForDomain, claimsForGlossaryTerm, glossaryForDomain, questionsForDomain } from "./domain-study";
import { domainBuyerGuides } from "./data/domain-buyer-guides";
import { domainQuestions } from "./data/domain-questions";

describe("domain study path", () => {
  it("keys every buyer question to a canonical catalog domain", () => {
    const domainIds = new Set(catalog.domains.map((domain) => domain.id));
    expect(domainQuestions.map((area) => area.domainId)).toEqual([
      "corporate",
      "identity",
      "corporate",
      "ai",
      "appsec",
      "corporate",
      "corporate",
      "cloud",
      "platform",
      "secops",
      "data",
      "grc",
    ]);
    for (const area of domainQuestions) expect(domainIds.has(area.domainId)).toBe(true);
  });

  it.each(["appsec", "identity"])("routes each %s category once and links existing workflows", (domainId) => {
    const guide = domainBuyerGuides[domainId]!;
    const domain = catalog.domains.find((item) => item.id === domainId)!;
    const ids = [...guide.groups, ...guide.related].flatMap((group) => group.categoryIds);
    if (guide.evaluation) ids.push(guide.evaluation.categoryId);
    expect(ids.sort()).toEqual([...domain.categoryIds].sort());
    for (const entry of guide.related) {
      const neighbor = catalog.domains.find((item) => item.id === entry.domainId);
      expect(neighbor?.categoryIds).toEqual(expect.arrayContaining(entry.categoryIds));
    }
    for (const id of guide.useCaseIds) expect(catalog.useCases.some((item) => item.id === id)).toBe(true);
  });

  it("gives each AppSec workflow its own address and evidence examples", () => {
    const groups = domainBuyerGuides.appsec!.groups;
    const destinations = groups.flatMap((group) => {
      expect(group.workflowId).toMatch(/^workflow-/);
      expect(group.examples?.length).toBeGreaterThan(0);
      return [group.workflowId, ...group.examples!.map((example) => example.id)];
    });
    expect(new Set(destinations).size).toBe(destinations.length);
    expect(destinations).toEqual(expect.arrayContaining(["close-exposure", "trace-component", "secure-defaults", "api-traffic", "review-business-rule", "mobile-data"]));
  });

  it("routes release reviews to Cloud and browser-side checkout to named AppSec products", () => {
    const examples = domainBuyerGuides.appsec!.groups.flatMap((group) => group.examples ?? []);
    const tools = (exampleId: string) => examples.find((item) => item.id === exampleId)?.tools?.map((tool) => tool.categoryId);
    expect(tools("compare-sast-dast")).toEqual(["sast", "dast"]);
    expect(tools("infrastructure-and-image")).toEqual(["iac-security", "container-security"]);
    expect(tools("checkout-scripts")).toEqual(["client-side-web-security"]);
    const products = catalog.products.filter((product) => product.primaryCategoryIds.includes("client-side-web-security"));
    expect(products.map((product) => product.vendorId).sort()).toEqual(["akamai", "cloudflare"]);
    for (const product of products) {
      const claims = catalog.claims.filter((claim) => claim.subjectType === "product" && claim.subjectId === product.id);
      expect(claims.some((claim) => claim.verificationStatus === "vendor_published" && claim.sourceUrl === product.officialUrl)).toBe(true);
    }
  });

  it("keeps cloud, endpoint and identity terms on the right lessons", () => {
    expect(questionsForDomain("identity").map((item) => item.question)).toEqual([
      "Who or what can access a system?",
    ]);
    const identity = catalog.domains.find((domain) => domain.id === "identity");
    const cloud = catalog.domains.find((domain) => domain.id === "cloud");
    const identityTerms = glossaryForDomain(identity?.categoryIds ?? [], catalog.glossary).map((term) => term.id);
    const cloudTerms = glossaryForDomain(cloud?.categoryIds ?? [], catalog.glossary).map((term) => term.id);
    expect(identityTerms).toContain("ciem");
    expect(identityTerms).toContain("itdr");
    expect(identityTerms).not.toContain("csie");
    expect(identityTerms).not.toContain("epp");
    expect(identityTerms).not.toContain("edr");
    expect(cloudTerms).toContain("csie");
    for (const domainId of ["corporate", "secops"]) {
      const domain = catalog.domains.find((item) => item.id === domainId);
      const terms = glossaryForDomain(domain?.categoryIds ?? [], catalog.glossary).map((term) => term.id);
      expect(terms).toEqual(expect.arrayContaining(["epp", "edr"]));
    }
  });

  it("has no written words for data security", () => {
    const data = catalog.domains.find((domain) => domain.id === "data");
    expect(glossaryForDomain(data?.categoryIds ?? [], catalog.glossary)).toEqual([]);
  });

  it("puts sourced identity claims on the identity lesson", () => {
    const identity = catalog.domains.find((domain) => domain.id === "identity");
    const claims = claimsForDomain(
      identity?.categoryIds ?? [],
      catalog.claims,
      catalog.products,
      catalog.vendors,
    );
    const ids = claims.map((claim) => claim.id);
    expect(ids).toContain("claim-owasp-nhi");
    expect(ids).toContain("claim-owasp-nhi-top10");
    expect(ids).toContain("claim-wid-definition");
    expect(ids).toContain("claim-infisical-store");
    expect(claims.find((claim) => claim.id === "claim-owasp-nhi")?.verificationStatus).toBe("verified");
    expect(claims.find((claim) => claim.id === "claim-wid-definition")?.verificationStatus).toBe(
      "vendor_published",
    );
  });

  it("links a glossary term only when a claim already states that idea", () => {
    const workload = claimsForGlossaryTerm("workload-identity", catalog.claims);
    expect(workload.map((claim) => claim.sourceId)).toEqual(["src-entra-wid"]);
    expect(claimsForGlossaryTerm("secret", catalog.claims)).toEqual([]);
    expect(claimsForGlossaryTerm("agent", catalog.claims)).toEqual([]);
  });

  it("shares a term when its category also sits in another domain", () => {
    const appsec = catalog.domains.find((domain) => domain.id === "appsec");
    const terms = glossaryForDomain(appsec?.categoryIds ?? [], catalog.glossary).map((term) => term.id);
    expect(terms).toContain("secret");
  });
});
