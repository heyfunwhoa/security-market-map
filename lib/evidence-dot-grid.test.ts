import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { cellAnchorId, DOT_ORDER, EvidenceDotGrid, summarizeCells, TrustDot } from "../components/evidence-dot-grid";
import type { EvidenceCell } from "./compare";
import type { Claim } from "./schema";

const claim = (verificationStatus: Claim["verificationStatus"]): Claim => ({
  id: `fixture-${verificationStatus}`,
  statement: "Fictional statement.",
  subjectType: "product",
  subjectId: "fixture-a",
  capabilityId: "fixture-cap",
  polarity: "asserts",
  sourceId: "fixture-source",
  sourceUrl: "https://example.test/docs",
  sourceType: "official_docs",
  publishedAt: null,
  observedAt: "2026-10-01",
  effectiveFrom: null,
  effectiveTo: null,
  confidence: "medium",
  verificationStatus,
  lastCheckedAt: "2026-10-01",
  conflictsWith: [],
  notes: "",
});

const rows: { capabilityId: string; cells: Record<string, EvidenceCell> }[] = [
  {
    capabilityId: "fixture-cap",
    cells: {
      "fixture-a": { status: "evidenced", claims: [claim("verified")] },
      "fixture-b": { status: "unknown", claims: [] },
    },
  },
  {
    capabilityId: "fixture-cap-2",
    cells: {
      "fixture-a": { status: "evidenced", claims: [claim("vendor_published")] },
      "fixture-b": { status: "not_supported", claims: [] },
    },
  },
];

const html = renderToStaticMarkup(
  createElement(EvidenceDotGrid, {
    rows,
    productIds: ["fixture-a", "fixture-b"],
    productName: (id: string) => (id === "fixture-a" ? "Product A" : "Product B"),
    capabilityName: (id: string) => (id === "fixture-cap" ? "Checks a key" : "Rotates a key"),
    caption: "Fixture comparison",
  }),
);

describe("evidence dot grid", () => {
  it("links every dot to its evidence cell with a spoken label", () => {
    expect(html).toContain(`href="#${cellAnchorId("fixture-cap", "fixture-b")}"`);
    expect(html).toContain('aria-label="Product B, Checks a key: Unknown. Read the evidence."');
    expect(html).toContain('aria-label="Product A, Rotates a key: Vendor said this. Read the evidence."');
    expect((html.match(/Read the evidence\./g) ?? []).length).toBe(4);
  });

  it("summarizes counts in words, keeping Not supported apart from Unknown", () => {
    expect(html).toContain("4 cells:");
    expect(html).toContain("Not supported");
    expect(summarizeCells(["unknown", "unknown", "verified"])).toEqual([
      { status: "verified", count: 1 },
      { status: "unknown", count: 2 },
    ]);
  });

  it("uses a semantic table with row and column headers and no ranking", () => {
    expect(html).toContain('<th scope="col"');
    expect(html).toContain('<th scope="row"');
    expect(html).not.toMatch(/score|rank #|winner/i);
  });

  it("draws a distinct shape for every status", () => {
    const shapes = new Set(DOT_ORDER.map((status) => renderToStaticMarkup(createElement(TrustDot, { status })).replace(/class="[^"]*"/, "")));
    expect(shapes.size).toBe(DOT_ORDER.length);
  });
});
