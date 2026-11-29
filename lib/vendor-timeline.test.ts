import { describe, expect, it } from "vitest";
import { catalog, claimsForSubject, productsForVendor, vendorBySlug } from "./catalog";
import { vendorTimeline } from "./vendor-timeline";

function entroTimeline() {
  const entro = vendorBySlug("entro")!;
  const claims = [...claimsForSubject("vendor", entro.id), ...productsForVendor(entro.id).flatMap((product) => claimsForSubject("product", product.id))];
  return vendorTimeline(catalog.events.filter((event) => event.vendorId === entro.id), claims, catalog.sources);
}

describe("vendor timeline", () => {
  it("is newest first", () => {
    const entries = entroTimeline();
    for (let index = 1; index < entries.length; index++) expect(entries[index - 1].date >= entries[index].date).toBe(true);
  });

  it("shows Entro's acquisition once per day and folds same-day checks into one line", () => {
    const entries = entroTimeline();
    expect(entries.filter((entry) => entry.date === "2026-06-29" && entry.kind !== "checked")).toHaveLength(1);
    const checkDays = entries.filter((entry) => entry.kind === "checked").map((entry) => entry.date);
    expect(new Set(checkDays).size).toBe(checkDays.length);
  });

  it("leaves out superseded claims and undated events", () => {
    const claim = { ...catalog.claims[0], verificationStatus: "superseded" as const };
    const event = { ...catalog.events[0], date: null };
    expect(vendorTimeline([event], [claim], catalog.sources)).toEqual([]);
  });
});
