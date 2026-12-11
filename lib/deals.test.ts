import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { DEAL_SEEDS, DEAL_STATUS_LABELS, DEAL_STATUS_MEANINGS, buildDeals, closedDeals, daysOpen, dealSearchHits, deals, dealsForVendor, medianDaysToClose, openDeals, timelineLayout } from "./deals";
import { groupSearchHits, searchHits } from "./search";

describe("deals and acquisitions", () => {
  it("only references existing acquisition events", () => {
    const ids = DEAL_SEEDS.flatMap((seed) => [seed.announcedEventId, seed.closedEventId]).filter(Boolean) as string[];
    for (const id of ids) {
      const event = catalog.events.find((item) => item.id === id);
      expect(event, id).toBeDefined();
      expect(event?.kind, id).toBe("acquisition");
    }
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("lists every acquisition event in the catalog under some deal", () => {
    const listed = new Set(DEAL_SEEDS.flatMap((seed) => [seed.announcedEventId, seed.closedEventId]));
    // The CrowdStrike copy of the Zscaler agreement and Astrix's undated "part of Cisco" note duplicate listed events.
    // Older ownership notes on CIAM profiles (Auth0 2021, ForgeRock into Ping 2023, OneWelcome 2022) explain who owns a
    // product today; they aren't tracked as deals on the 2025+ timeline. Zimperium's 2022 sale to Liberty is the same kind of note.
    const duplicates = new Set([
      "evt-crowdstrike-zscaler-agree",
      "evt-astrix",
      "event-ciam-auth0-acquisition",
      "event-ciam-pingone-acquisition",
      "evt-thales-onewelcome",
      "evt-vf-zimperium-liberty",
    ]);
    const missing = catalog.events.filter((event) => event.kind === "acquisition" && !listed.has(event.id) && !duplicates.has(event.id));
    expect(missing.map((event) => event.id)).toEqual([]);
  });

  it("marks a deal closed only when a separate close event exists", () => {
    for (const deal of deals) {
      expect(deal.status === "closed").toBe(Boolean(deal.closed));
    }
    expect(openDeals.map((deal) => deal.id)).toEqual(
      expect.arrayContaining(["f5-zenity", "crowdstrike-zscaler", "workday-c1", "panw-applied-compute", "crowdstrike-fiddler", "ibm-authmind"]),
    );
    expect(closedDeals.every((deal) => deal.closed?.date)).toBe(true);
  });

  it("never dates a close before its announcement", () => {
    for (const deal of deals) {
      if (deal.announced?.date && deal.closed?.date) expect(deal.closed.date >= deal.announced.date, deal.id).toBe(true);
    }
  });

  it("links parties only to vendors on the map and every step to a source", () => {
    for (const deal of deals) {
      for (const party of [deal.acquirer, deal.target]) if (party.href) expect(party.href).toMatch(/^\/vendors\//);
      for (const item of [deal.announced, deal.closed]) if (item) expect(item.sourceUrl, deal.id).toMatch(/^https:\/\//);
    }
  });

  it("orders newest first and fails loudly on a missing event", () => {
    const dates = deals.map((deal) => deal.sortDate);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(() => buildDeals([{ id: "x", acquirer: "A", target: "B", announcedEventId: "evt-does-not-exist" }])).toThrow(/missing event/);
  });

  it("places on-map targets in their real categories", () => {
    const zscaler = deals.find((deal) => deal.id === "crowdstrike-zscaler");
    expect(zscaler?.targetCategories.map((category) => category.id)).toContain("network-edge");
    for (const deal of deals) {
      const seed = DEAL_SEEDS.find((item) => item.id === deal.id)!;
      if (!deal.target.vendorId && !seed.targetProductId) expect(deal.targetCategories).toEqual([]);
      for (const category of deal.targetCategories) expect(category.href).toMatch(/^\/categories\//);
    }
  });

  it("counts days open only for deals that have not closed", () => {
    const open = deals.find((deal) => deal.id === "crowdstrike-zscaler")!;
    expect(daysOpen(open, "2026-11-30")).toBe(7);
    expect(daysOpen(open, "2026-11-01")).toBeNull();
    const closed = deals.find((deal) => deal.status === "closed")!;
    expect(daysOpen(closed, "2026-11-30")).toBeNull();
  });

  it("finds a vendor's deals whether it is buying or being bought", () => {
    expect(dealsForVendor("crowdstrike").map((deal) => deal.id)).toEqual(expect.arrayContaining(["crowdstrike-zscaler", "crowdstrike-fiddler"]));
    expect(dealsForVendor("zscaler").map((deal) => deal.id).sort()).toEqual(["crowdstrike-zscaler", "zscaler-red-canary"]);
    expect(dealsForVendor("no-such-vendor")).toEqual([]);
  });

  it("keeps expected-close timing on open deals only", () => {
    expect(deals.find((deal) => deal.id === "crowdstrike-zscaler")?.expectedClose).toBe("2H of CrowdStrike FY2028");
    for (const deal of closedDeals) expect(deal.expectedClose).toBeUndefined();
  });

  it("puts every deal in site search, grouped under deals and pointing at its card", () => {
    const hits = dealSearchHits();
    expect(hits).toHaveLength(deals.length);
    for (const hit of hits) expect(hit.href).toMatch(/^\/deals#deal-/);
    const found = searchHits("Zscaler", hits);
    expect(found.map((hit) => hit.title)).toContain("CrowdStrike → Zscaler (announced, not closed)");
    expect(groupSearchHits(searchHits("acquisition", hits)).map((group) => group.label)).toContain("Deals and acquisitions");
  });

  it("explains every status in the legend", () => {
    expect(Object.keys(DEAL_STATUS_MEANINGS).sort()).toEqual(Object.keys(DEAL_STATUS_LABELS).sort());
  });

  it("lays every deal on a calendar-year timeline in date order", () => {
    const layout = timelineLayout(deals, catalog.asOf);
    expect(layout.years.map((year) => year.year)).toEqual([2025, 2026]);
    expect(deals.find((deal) => deal.id === "menlo-votiro")?.targetCategories.length).toBeGreaterThan(0);
    expect(layout.years.reduce((sum, year) => sum + year.widthPct, 0)).toBeCloseTo(100);
    expect(layout.rows).toHaveLength(deals.length);
    const keys = layout.rows.map((row) => row.deal.announced?.date ?? row.deal.closed?.date ?? "");
    expect(keys).toEqual([...keys].sort());
    for (const row of layout.rows) {
      expect(row.endPct).toBeGreaterThanOrEqual(row.startPct ?? 0);
      expect(row.ongoing).toBe(row.deal.status !== "closed");
      if (row.ongoing) expect(row.endPct).toBeCloseTo(layout.asOfPct);
    }
    // IBM/HashiCorp has only a close on record, so it is a point, not a bar.
    expect(layout.rows.find((row) => row.deal.id === "ibm-hashicorp")?.startPct).toBeNull();
  });

  it("counts announcement-to-close days only when both dates are on record", () => {
    const byId = Object.fromEntries(deals.map((deal) => [deal.id, deal.daysToClose]));
    expect(byId["panw-cyberark"]).toBe(196);
    expect(byId["akamai-layerx"]).toBe(49);
    expect(byId["sentinelone-observo"]).toBe(14);
    expect(byId["google-wiz"]).toBe(358);
    expect(byId["sailpoint-entro"]).toBe(14);
    expect(byId["ibm-hashicorp"]).toBeNull();
    expect(byId["crowdstrike-zscaler"]).toBeNull();
    expect(byId["panw-protect-ai"]).toBe(85);
    expect(byId["okta-permiso"]).toBe(27);
    expect(byId["crowdstrike-sgnl"]).toBe(43);
    expect(byId["a10-trojai"]).toBeNull();
    expect(byId["chkp-lakera"]).toBe(36);
    expect(byId["delinea-strongdm"]).toBe(49);
    expect(byId["servicenow-armis"]).toBe(118);
    expect(byId["mitsubishi-nozomi"]).toBe(141);
    expect(byId["accenture-dragos"]).toBe(95);
    expect(byId["commvault-satori"]).toBe(35);
    expect(medianDaysToClose(deals)).toEqual({ days: 46, count: 20 });
    expect(byId["harness-traceable"]).toBe(22);
    expect(medianDaysToClose([])).toBeNull();
  });

  it("shows a value only with the source that states it", () => {
    const valued = deals.filter((deal) => deal.value);
    expect(valued.map((deal) => deal.id).sort()).toEqual(["a10-trojai", "accenture-dragos", "akamai-layerx", "chkp-lakera", "commvault-satori", "crowdstrike-pangea", "crowdstrike-sgnl", "crowdstrike-zscaler", "cyera-oasis", "f5-calypsoai", "f5-zenity", "google-wiz", "ibm-hashicorp", "panw-applied-compute", "panw-cyberark", "proofpoint-varonis", "securonix-opentext-smbc", "sentinelone-observo", "servicenow-armis", "sophos-secureworks"]);
    for (const deal of valued) {
      expect(deal.value?.sourceUrl).toMatch(/^https:\/\//);
      const seed = DEAL_SEEDS.find((item) => item.id === deal.id)!;
      const source = catalog.sources.find((item) => item.id === seed.value?.sourceId)!;
      // The figure must appear in the cited source's own excerpt.
      const figure = deal.value!.amount.match(/\$[\d.]+/)?.[0] ?? deal.value!.detail.match(/\$[\d.]+/)?.[0];
      expect(source.excerpt, deal.id).toContain(figure!.replace(/B$/, ""));
    }
  });
});
