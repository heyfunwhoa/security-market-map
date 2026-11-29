import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { vendorShareCard } from "./vendor-share";

describe("vendor share card", () => {
  it("places Entro in its domain and category and counts its claims", () => {
    const card = vendorShareCard("entro", catalog)!;
    expect(card.trail).toEqual(["Identity security", "NHI and workload identity"]);
    expect(card.claims).toBeGreaterThan(0);
    expect(card.labelCounts.reduce((sum, [, count]) => sum + count, 0)).toBe(card.claims);
  });

  it("returns nothing for an unknown slug", () => {
    expect(vendorShareCard("no-such-vendor", catalog)).toBeUndefined();
  });
});
