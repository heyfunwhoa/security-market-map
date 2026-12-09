import { describe, expect, it } from "vitest";
import type { Claim } from "./schema";
import type { Deal } from "./deals";
import type { FeedIncident } from "./incident-feed";
import { itemVendorIds, whatsNew } from "./whats-new";
import { deals } from "./deals";
import { incidentFeed } from "./incident-feed";
import { productById, securityClaims } from "./catalog";

const incident = (slug: string, disclosedOn: string) => ({ slug, incident: { disclosedOn } }) as unknown as FeedIncident;
const deal = (id: string, sortDate: string) => ({ id, sortDate, acquirer: { name: "A" }, target: { name: "T" } }) as unknown as Deal;
const claim = (id: string, lastCheckedAt: string, verificationStatus = "needs_review") => ({ id, lastCheckedAt, verificationStatus }) as unknown as Claim;

describe("what's new feed", () => {
  it("merges kinds newest first and caps each kind before merging", () => {
    const items = whatsNew({
      incidents: [incident("old", "2026-01-01"), incident("new", "2026-12-01")],
      deals: [deal("d", "2026-11-15")],
      claims: Array.from({ length: 10 }, (_, i) => claim(`c${i}`, "2026-12-05")).concat(claim("gone", "2026-12-09", "superseded")),
    }, { perKind: 3, limit: 6 });
    expect(items.map((item) => item.key)).toEqual(["claim-c0", "claim-c1", "claim-c2", "incident-new", "deal-d", "incident-old"]);
  });

  it("puts incidents before deals before claims on the same day", () => {
    const items = whatsNew({ incidents: [incident("i", "2026-12-01")], deals: [deal("d", "2026-12-01")], claims: [claim("c", "2026-12-01T10:00:00Z")] });
    expect(items.map((item) => item.kind)).toEqual(["incident", "deal", "claim"]);
  });

  it("keeps one item per vendor across claims and deals", () => {
    const vclaim = (id: string, vendor: string, date: string) => ({ id, lastCheckedAt: date, verificationStatus: "vendor_published", subjectType: "vendor", subjectId: vendor }) as unknown as Claim;
    const pclaim = (id: string, product: string, date: string) => ({ id, lastCheckedAt: date, verificationStatus: "vendor_published", subjectType: "product", subjectId: product }) as unknown as Claim;
    const d = { id: "d1", sortDate: "2026-12-01", acquirer: { name: "A", vendorId: "acme" }, target: { name: "B", vendorId: "beta" } } as unknown as Deal;
    const items = whatsNew(
      { incidents: [], deals: [d], claims: [vclaim("c1", "acme", "2026-12-05"), pclaim("c2", "p-acme", "2026-12-04"), vclaim("c3", "beta", "2026-12-03"), vclaim("c4", "gamma", "2026-12-02")] },
      { productVendor: (id) => (id === "p-acme" ? "acme" : undefined) },
    );
    expect(items.map((item) => item.key)).toEqual(["claim-c1", "claim-c3", "claim-c4"]);
  });

  it("builds a mixed, dated feed from the real catalog with no vendor twice", () => {
    const productVendor = (id: string) => productById(id)?.vendorId;
    const items = whatsNew({ incidents: incidentFeed, deals, claims: securityClaims }, { productVendor });
    const vendors = items.flatMap((item) => itemVendorIds(item, productVendor));
    expect(new Set(vendors).size).toBe(vendors.length);
    expect(items.length).toBeGreaterThan(0);
    expect(items.length).toBeLessThanOrEqual(9);
    expect(new Set(items.map((item) => item.kind)).size).toBeGreaterThan(1);
    for (let i = 1; i < items.length; i += 1) expect(items[i - 1].date.slice(0, 10) >= items[i].date.slice(0, 10)).toBe(true);
  });
});
