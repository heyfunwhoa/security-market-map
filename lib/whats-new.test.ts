import { describe, expect, it } from "vitest";
import type { Claim } from "./schema";
import type { Deal } from "./deals";
import type { FeedIncident } from "./incident-feed";
import { whatsNew } from "./whats-new";
import { deals } from "./deals";
import { incidentFeed } from "./incident-feed";
import { securityClaims } from "./catalog";

const incident = (slug: string, disclosedOn: string) => ({ slug, incident: { disclosedOn } }) as unknown as FeedIncident;
const deal = (id: string, sortDate: string) => ({ id, sortDate }) as unknown as Deal;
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

  it("builds a mixed, dated feed from the real catalog", () => {
    const items = whatsNew({ incidents: incidentFeed, deals, claims: securityClaims });
    expect(items.length).toBeGreaterThan(0);
    expect(items.length).toBeLessThanOrEqual(9);
    expect(new Set(items.map((item) => item.kind)).size).toBeGreaterThan(1);
    for (let i = 1; i < items.length; i += 1) expect(items[i - 1].date.slice(0, 10) >= items[i].date.slice(0, 10)).toBe(true);
  });
});
