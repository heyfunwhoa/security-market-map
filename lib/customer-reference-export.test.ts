import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { buildCustomerReferenceExport, CUSTOMER_REFERENCE_EXPORT_PATH, customerReferences, renderCustomerReferenceExport } from "./customer-reference-export";

const ROOT = join(__dirname, "..");
const exported = buildCustomerReferenceExport();
const claimById = new Map(catalog.claims.map((c) => [c.id, c]));
const sourceIds = new Set(catalog.sources.map((s) => s.id));

describe("customer reference consumer export", () => {
  it("exports only reviewed references", () => {
    const reviewed = customerReferences.filter((r) => r.reviewStatus === "reviewed").map((r) => r.id);
    expect(exported.references.map((r) => r.id)).toEqual(reviewed);
    expect(exported.references.length).toBeGreaterThan(0);
  });

  it("uses unique ids and existing vendors and products", () => {
    const ids = customerReferences.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of exported.references) {
      expect(r.vendorName, `${r.id} vendor`).toBeTruthy();
      if (r.productId) expect(r.productName, `${r.id} product`).toBeTruthy();
    }
  });

  it("grounds every reference in a published claim about the same vendor or product", () => {
    for (const r of customerReferences) {
      expect(r.basisClaimIds.length, r.id).toBeGreaterThan(0);
      for (const id of r.basisClaimIds) {
        const claim = claimById.get(id);
        expect(claim, `${r.id} -> ${id}`).toBeDefined();
        expect([r.vendorId, r.productId]).toContain(claim!.subjectId);
      }
      expect(r.basisClaimIds.some((id) => claimById.get(id)!.statement.includes(r.customerName.split(" ")[0])), `${r.id} names the customer in a basis claim`).toBe(true);
    }
  });

  it("cites existing https sources and keeps caveats", () => {
    for (const r of exported.references) {
      expect(r.sources.length).toBeGreaterThan(0);
      for (const s of r.sources) {
        expect(sourceIds.has(s.id), s.id).toBe(true);
        expect(new URL(s.url!).protocol).toBe("https:");
      }
      expect(r.caveats.trim()).not.toBe("");
      expect(r.customerIndustry.name).toBeTruthy();
    }
  });

  it("states usage rules that keep references from being read as buying intent", () => {
    expect(exported.usageRules.some((rule) => /not evidence .* buying intent/i.test(rule))).toBe(true);
  });

  it("accepts only well-formed candidate batches, which are never exported", () => {
    const dir = join(ROOT, "data/customer-references/candidates");
    for (const f of readdirSync(dir).filter((n) => n.endsWith(".json"))) {
      expect(f).toMatch(/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.json$/);
      const batch = JSON.parse(readFileSync(join(dir, f), "utf8")) as { vendorId: string; customerName: string; statement: string; sourceUrl: string }[];
      for (const c of batch) {
        expect(c.vendorId && c.customerName && c.statement, `${f} required fields`).toBeTruthy();
        expect(new URL(c.sourceUrl).protocol, `${f} ${c.customerName}`).toBe("https:");
      }
    }
    expect(exported.references.every((r) => r.reviewedOn)).toBe(true);
  });

  it("matches the committed file (run npm run export:customer-references to update)", () => {
    const path = join(ROOT, CUSTOMER_REFERENCE_EXPORT_PATH);
    if (process.env.UPDATE_CUSTOMER_REFERENCE_EXPORT) writeFileSync(path, renderCustomerReferenceExport());
    expect(existsSync(path)).toBe(true);
    expect(readFileSync(path, "utf8")).toBe(renderCustomerReferenceExport());
  });
});
