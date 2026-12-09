import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ProductPage from "../app/products/[slug]/page";
import VendorPage from "../app/vendors/[slug]/page";
import { ProductEvidenceExplorer } from "../components/product-evidence-explorer";
import { catalog, catalogProblems, claimsForSubject, searchIndex } from "./catalog";
import { moveFocusStage, productResearchSections, unknownControlBoundaries } from "./product-research";

async function pageHtml(slug: string) {
  const element = await ProductPage({ params: Promise.resolve({ slug }) });
  return renderToStaticMarkup(element);
}

function anchorIds(html: string) {
  return [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
}

describe("product research pages", () => {
  it("routes product search to standalone research or its exact company section", () => {
    const index = searchIndex();
    expect(index.find((hit) => hit.kind === "Vendor" && hit.title === "WorkOS")?.href).toBe("/vendors/workos");
    expect(index.find((hit) => hit.kind === "Product" && hit.title === "WorkOS")?.href).toBe("/products/workos");
    expect(index.find((hit) => hit.kind === "Product" && hit.title === "Descope")?.href).toBe("/vendors/descope#product-descope");
  });

  it("links the Descope customer story and source evidence from its CIAM profile", async () => {
    const html = renderToStaticMarkup(await VendorPage({ params: Promise.resolve({ slug: "descope" }) }));
    expect(html).toContain('href="/categories/ciam"');
    expect(html).toContain('href="https://docs.descope.com/auth-methods/sso"');
    expect(html).toContain('href="https://docs.descope.com/agentic-identity-hub/enterprise-managed-authorization"');
    expect(html).toContain('href="https://www.descope.com/customers/gofundme"');
    expect(html).toContain("GoFundMe adds more ways for donors to sign in");
  });

  it("links each Descope CIAM alternative to its product, use case, and cited evidence", async () => {
    const html = renderToStaticMarkup(await VendorPage({ params: Promise.resolve({ slug: "descope" }) }));
    const alternatives = ["auth0", "workos", "frontegg", "stytch", "clerk", "amazon-cognito"];
    const edges = catalog.relationships.filter((edge) => edge.fromProductId === "descope" && edge.useCaseId === "uc-ciam");
    for (const id of alternatives) {
      const edge = edges.find((row) => row.toProductId === id);
      const product = catalog.products.find((item) => item.id === id)!;
      const evidence = claimsForSubject("product", id).find((claim) => claim.sourceId === edge?.sourceId);
      expect(evidence?.capabilityId).toBe("cap-ciam");
      expect(evidence?.verificationStatus).toBe("vendor_published");
      expect(html).toContain(`href="/products/${product.slug}"`);
      expect(html).toContain(`href="${evidence?.sourceUrl}"`);
    }
  });

  it("opens all six standalone CIAM profiles from their vendor and keeps evidence, pricing and pilot questions product-specific", async () => {
    const cases = [
      ["auth0", "okta"], ["workos", "workos"], ["frontegg", "frontegg"],
      ["stytch", "stytch"], ["clerk", "clerk"], ["amazon-cognito", "amazon-web-services"],
    ] as const;
    for (const [slug, vendor] of cases) {
      const html = await pageHtml(slug);
      const vendorHtml = renderToStaticMarkup(await VendorPage({ params: Promise.resolve({ slug: vendor }) }));
      expect(vendorHtml).toContain(`href="/products/${slug}"`);
      expect(html).toContain('href="/categories/ciam"');
      expect(html).toContain(`href="/vendors/${vendor}"`);
      expect(html).toContain("Who buys and operates it");
      expect(html).toContain("What drives the bill");
      expect(html).toContain("Questions to validate in a pilot");
      expect(html).not.toContain("Compare GitGuardian and Aikido");
      expect(html).not.toContain("Unknown control boundaries");
      for (const id of [`src-ciam-sso-${slug}`, `src-ciam-workflow-${slug}`, `src-ciam-pricing-${slug}`, `src-ciam-customer-${slug}`, `src-ciam-owner-${slug}`]) {
        const url = catalog.sources.find((source) => source.id === id)?.url;
        expect(url).toBeTruthy();
        expect(html).toContain(`href="${url}"`);
      }
      expect(catalog.pricing.some((row) => row.productId === slug)).toBe(true);
      expect(catalog.stories.some((row) => row.id === `story-ciam-${slug}` && row.vendorId === vendor)).toBe(true);
      expect(anchorIds(html).every((id) => html.includes(`id="${id}"`))).toBe(true);
    }
    expect(catalog.events.find((event) => event.id === "event-ciam-stytch-acquisition")?.date).toBe("2025-11-14");
  });

  it("renders dated primary pricing evidence for the eight NHI and secrets vendor profiles", async () => {
    const cases = [
      ["hush-security", "hush-security-platform", ["src-price-hush-free", "src-price-hush-aws"]],
      ["aembit", "aembit", ["src-price-aembit"]],
      ["entro", "entro", ["src-price-entro-aws"]],
      ["oasis", "oasis", ["src-price-oasis-aws"]],
      ["token-security", "token-security", ["src-price-token-aws"]],
      ["clutch", "clutch", ["src-price-clutch-aws"]],
      ["infisical", "infisical", ["src-price-infisical"]],
      ["akeyless", "akeyless", ["src-price-akeyless"]],
    ] as const;
    for (const [slug, productId, sourceIds] of cases) {
      const html = renderToStaticMarkup(await VendorPage({ params: Promise.resolve({ slug }) }));
      expect(html).toContain("Pricing signals");
      expect(html).toContain('datetime="2026-12-09"');
      for (const id of sourceIds) {
        const source = catalog.sources.find((row) => row.id === id);
        expect(source).toBeDefined();
        const prices = catalog.pricing.filter((row) => row.productId === productId && row.sourceId === id);
        expect(prices.length).toBeGreaterThan(0);
        expect(prices.every((row) => row.asOf === "2026-12-09" && row.caveats.length > 0)).toBe(true);
        expect(html).toContain(`href="${source?.url}"`);
      }
      expect(html).toContain('aria-label="Open pricing source:');
    }
    expect(catalogProblems(catalog)).toEqual([]);
  }, 20000);

  it("keeps canonical vendor and product ids unique", () => {
    expect(catalogProblems(catalog)).toEqual([]);
    for (const kind of ["vendors", "products", "sources", "claims"] as const) {
      const ids = catalog[kind].map((item) => item.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
    expect(catalog.products.filter((product) => product.id === "kingfisher")).toHaveLength(1);
    expect(catalog.products.filter((product) => product.id === "gitguardian")).toHaveLength(1);
    expect(catalog.products.filter((product) => product.id === "gitguardian-developer-endpoint")).toHaveLength(1);
    expect(catalog.vendors.filter((vendor) => vendor.id === "mongodb")).toHaveLength(1);
    expect(catalog.vendors.filter((vendor) => vendor.id === "aikido")).toHaveLength(1);
    expect(catalog.products.find((product) => product.id === "kingfisher")?.primaryCategoryIds).toEqual(["secrets-detection"]);
    expect(catalog.products.find((product) => product.id === "gitguardian-developer-endpoint")?.primaryCategoryIds).toContain("endpoint-control");
    expect(catalog.products.find((product) => product.id === "aikido-device-protection")?.primaryCategoryIds).toContain("endpoint-control");
  });

  it("leaves Kingfisher detector coverage not evaluated", () => {
    const claims = claimsForSubject("product", "kingfisher");
    expect(claims.length).toBeGreaterThan(0);
    expect(claims.every((claim) => claim.verificationStatus === "vendor_published")).toBe(true);
    expect(claims.some((claim) => claim.verificationStatus === "verified")).toBe(false);
    expect(unknownControlBoundaries("kingfisher", catalog.asOf)).toEqual([]);
    expect(claims.every((claim) => claim.sourceUrl.startsWith("https://"))).toBe(true);
  });

  it("names endpoint boundaries that have no evidenced claim", () => {
    expect(unknownControlBoundaries("gitguardian-developer-endpoint", catalog.asOf)).toEqual([
      "Supported package install interception",
      "AI provider and MCP usage inventory",
    ]);
    expect(unknownControlBoundaries("aikido-device-protection", catalog.asOf)).toEqual([
      "AI coding assistant tool-call hooks",
      "Endpoint honeytoken alert",
    ]);
  });

  it("moves the focused workflow without leaving the stage list", () => {
    expect(moveFocusStage(null, "previous", 5)).toBeNull();
    expect(moveFocusStage(null, "next", 5)).toBeNull();
    expect(moveFocusStage(2, "all", 5)).toBeNull();
    expect(moveFocusStage(0, "previous", 5)).toBe(0);
    expect(moveFocusStage(1, "previous", 5)).toBe(0);
    expect(moveFocusStage(3, "next", 5)).toBe(4);
    expect(moveFocusStage(4, "next", 5)).toBe(4);
  });

  it("renders Kingfisher as a source-based profile in secrets detection with atlas handoff", async () => {
    const html = await pageHtml("kingfisher");
    expect(html).toContain('href="/categories/secrets-detection"');
    expect(html).toContain("Secrets detection");
    expect(html).not.toContain("/compare?category=endpoint-control");
    expect(html).toContain("Buyer question");
    expect(html).toContain("How it works, with proof");
    expect(html).toContain("1. Detect");
    expect(html).toContain("5. Revoke");
    // Steps without a recorded claim say so instead of implying support.
    expect(html).toContain("No recorded source for this step.");
    expect(html).toContain("not evaluated");
    expect(html).not.toContain("detector coverage is evaluated");
    expect(html).toMatch(/Vendor published\. Not independently tested\./);
    expect(html).toContain("Vendor said this");
    expect(html).toContain("https://github.com/mongodb/kingfisher");
    expect(html).toContain("https://github.com/heyfunwhoa/detector-coverage-atlas");
    expect(html).toContain("No sourced pricing recorded.");
    for (const section of productResearchSections("kingfisher")) {
      expect(anchorIds(html)).toContain(section.id);
      expect(html).toContain(`id="${section.id}"`);
      expect(html).toContain("scroll-mt-48");
    }
  });

  it("renders endpoint products with proof per step, stated gaps and comparison as secondary", async () => {
    const gitguardian = await pageHtml("gitguardian-developer-endpoint");
    expect(gitguardian).toContain('href="/categories/endpoint-control"');
    expect(gitguardian).toContain("1. Scan the workstation");
    expect(gitguardian).toContain("https://docs.gitguardian.com/endpoint-protection/home");
    expect(gitguardian).toContain("Unknown: AI provider and MCP usage inventory.");
    expect(gitguardian).toContain("Not shown by any recorded source");
    expect(gitguardian).toContain("Supported package install interception");
    expect(gitguardian).toContain("Compare GitGuardian and Aikido");
    expect(gitguardian).not.toContain("product-focus-title");
    expect(anchorIds(gitguardian).every((id) => gitguardian.includes(`id="${id}"`))).toBe(true);

    const aikido = await pageHtml("aikido-device-protection");
    expect(aikido).toContain("Availability unknown");
    expect(aikido).toContain("1. Intercept installs");
    expect(aikido).toContain("Not shown by any recorded source");
    expect(aikido).toContain("AI coding assistant tool-call hooks");
    expect(aikido).toContain("Endpoint honeytoken alert");
    expect(aikido).toContain("https://help.aikido.dev/aikido-device-protection/miscellaneous-aikido-endpoint/how-does-endpoint-protection-work");
    expect(aikido).toMatch(/not independently tested/i);
    expect(anchorIds(aikido).every((id) => aikido.includes(`id="${id}"`))).toBe(true);
  });

  it("renders Bay as a source-based profile with peers, proof per step and grouped sources", async () => {
    const html = await pageHtml("bay-platform");
    expect(html).toContain('href="/categories/agentic-runtime"');
    expect(html).toContain('href="/vendors/bay-security"');
    expect(html).toContain("Buyer question");
    expect(html).toContain("Can we see and stop risky AI agent actions on our devices without deploying a new agent?");
    expect(html).toContain("Compare with peers");
    expect(html).not.toContain("Compare GitGuardian and Aikido");
    // One "Where it fits" section: market context plus categories.
    expect(html.match(/id="where-it-fits"/g)).toHaveLength(1);
    expect(html).not.toContain('id="market-fit"');
    expect(html).not.toContain('id="adjacency"');
    expect(html).toContain("Nearest peers by approach");
    expect(html).toContain('href="/products/crowdstrike-falcon-guardian"');
    expect(html).toContain("products=bay-platform,crowdstrike-falcon-guardian,island-agentic-endpoint-posture,palo-alto-koi");
    expect(html).toContain("3. Decide");
    expect(html).toContain("Unknown: Coverage for AI tools without hooks.");
    expect(html).toContain("detection mode");
    expect(html).toContain("Company, customers and news");
    expect(html).toContain("Bay launches from stealth");
    expect(html).toContain("prices Bay Endpoint at $24,000 for 100 endpoints");
    expect(html).toContain("What the vendor says");
    expect(html).toContain("What analysts say");
    expect(html).toContain("Press and third parties");
    expect(html).toContain("https://softwareanalyst.substack.com/p/the-ciso-guide-to-endpoint-control");
    expect(anchorIds(html).every((id) => html.includes(`id="${id}"`))).toBe(true);
    expect(unknownControlBoundaries("bay-platform", catalog.asOf)).toEqual([
      "Coverage for AI tools without hooks",
      "Agent action audit trail",
    ]);
  });

  it("links the seven workflow comparisons from Bay to profiles with matching product evidence", async () => {
    const bay = await pageHtml("bay-platform");
    const sources = {
      "geordie-platform": "src-peer-geordie-beam",
      "neo-platform": "src-peer-neo-node",
      "noma-platform": "src-peer-noma-runtime",
      "zenity-platform": "src-peer-zenity-copilot",
      "crowdstrike-falcon-guardian": "src-peer-guardian-platform",
      "palo-alto-koi": "src-peer-cortex-packaging",
      "sentinelone-prompt-security": "src-peer-prompt-agentcore",
    };
    for (const [slug, sourceId] of Object.entries(sources)) {
      const product = catalog.products.find((item) => item.slug === slug)!;
      const source = catalog.sources.find((item) => item.id === sourceId)!;
      const html = await pageHtml(slug);
      expect(bay).toContain(`href="/products/${slug}"`);
      expect(product.useCaseIds).toContain("uc-agentic-endpoint");
      expect(html).toContain(`href="/vendors/${product.vendorId}"`);
      expect(html).toContain(`href="${source.url}"`);
      expect(html).toContain('href="/categories/agentic-runtime"');
      expect(anchorIds(html).every((id) => html.includes(`id="${id}"`))).toBe(true);
    }
    const prompt = await pageHtml("sentinelone-prompt-security");
    expect(prompt).toContain('href="/vendors/sentinelone#product-sentinelone-singularity-adr"');
    expect(catalog.products.find((item) => item.id === "sentinelone-singularity-adr")?.availability).toBe("limited");
  });

  it("renders Island, Koi and Falcon Guardian as source-based agentic endpoint profiles", async () => {
    const island = await pageHtml("island-agentic-endpoint-posture");
    expect(island).toContain('href="/categories/agentic-runtime"');
    expect(island).toContain("No analyst coverage recorded.");
    expect(island).toContain("AI Runtime Protection");
    expect(island).not.toContain("Unknown: Decide before an agent action runs.");
    expect(island).toContain("https://www.island.io/blog/see-score-and-control-every-ai-asset-on-your-endpoints");
    expect(island).toContain("products=island-agentic-endpoint-posture,bay-platform,crowdstrike-falcon-guardian,palo-alto-koi");
    expect(anchorIds(island).every((id) => island.includes(`id="${id}"`))).toBe(true);

    const koi = await pageHtml("palo-alto-koi");
    expect(koi).toContain("2. Govern installs");
    expect(koi).toContain("Cursor, Claude Code and Antigravity");
    expect(koi).toContain("Unknown: Coverage for AI tools without hooks.");
    expect(koi).toContain("https://www.paloaltonetworks.com/blog/security-operations/a-quarter-of-innovation-with-koi-agentic-endpoint-security/");
    expect(koi).toContain("What analysts say");
    expect(koi).toContain('href="/products/crowdstrike-falcon-guardian"');
    expect(anchorIds(koi).every((id) => koi.includes(`id="${id}"`))).toBe(true);

    const guardian = await pageHtml("crowdstrike-falcon-guardian");
    expect(guardian).toContain("2. Decide");
    expect(guardian).toContain("OpenCode");
    expect(guardian).toContain("evolution of Falcon AIDR");
    expect(guardian).toContain("Unknown: Agent action audit trail.");
    expect(anchorIds(guardian).every((id) => guardian.includes(`id="${id}"`))).toBe(true);

    expect(unknownControlBoundaries("palo-alto-koi", catalog.asOf)).toEqual([
      "Policy drafted from observed activity",
      "Coverage for AI tools without hooks",
      "Agent action audit trail",
    ]);
    expect(unknownControlBoundaries("crowdstrike-falcon-guardian", catalog.asOf)).not.toContain("Decide before an agent action runs");
  });

  it("renders Backslash, Knostic and Zenity as source-based agentic endpoint profiles", async () => {
    const backslash = await pageHtml("backslash-agentic-endpoint");
    expect(backslash).toContain("cannot block anything");
    expect(backslash).toContain("No analyst coverage recorded.");
    const knostic = await pageHtml("knostic-kirin");
    expect(knostic).toContain("1. Vet installs");
    expect(knostic).toContain("Prevented alerts");
    const zenity = await pageHtml("zenity-platform");
    expect(zenity).toContain("Zenity MCP gateway");
    expect(zenity).toContain("products=zenity-platform,bay-platform");
    for (const html of [backslash, knostic, zenity]) {
      expect(html).toContain('href="/categories/agentic-runtime"');
      expect(anchorIds(html).every((id) => html.includes(`id="${id}"`))).toBe(true);
    }
  });

  it("keeps an explicit unknown state and distinct evidence controls", () => {
    const empty = renderToStaticMarkup(createElement(ProductEvidenceExplorer, { claims: [] }));
    expect(empty).toContain("Evidence status: Unknown");
    expect(empty).toContain("not evidence that the capability is unsupported");

    const claims = claimsForSubject("product", "gitguardian-developer-endpoint");
    const html = renderToStaticMarkup(createElement(ProductEvidenceExplorer, { claims }));
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("hidden=\"\"");
    expect(html.match(/aria-label="Open original source:/g)?.length).toBe(claims.length);
    expect(new Set(claims.map((claim) => `Open original source: ${claim.statement}`)).size).toBe(claims.length);
    for (const claim of claims) {
      expect(html).toContain(`Open original source: ${claim.statement}`);
      expect(html).toContain(`Evidence details: ${claim.statement}`);
      expect(html).toContain("Publication date Unknown");
    }
  });
  it("opens the four SecOps profiles from their vendor with buyer, pricing, customer and pilot questions", async () => {
    const cases = [
      ["stairwell-platform", "stairwell"], ["google-secops", "google"],
      ["cortex-xsoar", "palo-alto-networks"], ["tines-platform", "tines"],
    ] as const;
    for (const [slug, vendor] of cases) {
      const html = await pageHtml(slug);
      const vendorHtml = renderToStaticMarkup(await VendorPage({ params: Promise.resolve({ slug: vendor }) }));
      expect(vendorHtml).toContain(`href="/products/${slug}"`);
      expect(html).toContain('href="/use-cases/alert-file-investigation"');
      expect(html).toContain(`href="/vendors/${vendor}"`);
      expect(html).toContain("Who buys and operates it");
      expect(html).toContain("What drives the bill");
      expect(html).toContain("Questions to validate in a pilot");
      expect(html).not.toContain("Compare GitGuardian and Aikido");
      expect(html).not.toContain("Unknown control boundaries");
      expect(catalog.pricing.some((row) => row.productId === slug)).toBe(true);
      expect(catalog.stories.some((row) => row.id === `story-secops-${slug}`)).toBe(true);
      for (const id of anchorIds(html)) expect(html).toContain(`id="${id}"`);
    }
    expect(catalogProblems(catalog)).toEqual([]);
  });
});
