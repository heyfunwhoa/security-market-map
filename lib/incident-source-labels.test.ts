import { describe, expect, it } from "vitest";
import incidents from "@/data/security-intelligence/incidents.seed.json";
import sources from "@/data/security-intelligence/sources.seed.json";

// Incidents that rest only on social posts carry a "Single source:" note,
// so anything quoted publicly keeps that caveat (intake runbook, "Source checks and corrections").
const SOCIAL_HOSTS = new Set([
  "x.com",
  "twitter.com",
  "www.linkedin.com",
  "linkedin.com",
  "bsky.app",
  "mastodon.social",
]);
const urlById = new Map(
  (sources as { id: string; url: string }[]).map((s) => [s.id, s.url]),
);

const socialOnly = (
  incidents as { id: string; sourceIds: string[]; uncertaintyNotes: string[] }[]
).filter((i) =>
  i.sourceIds.every((id) => {
    const url = urlById.get(id);
    return url ? SOCIAL_HOSTS.has(new URL(url).hostname) : false;
  }),
);

describe("single-source labels", () => {
  it("finds the known social-post-only incidents", () => {
    expect(socialOnly.map((i) => i.id)).toEqual(
      expect.arrayContaining([
        "incident:opencode-console-provider-keys-2026",
        "incident:warp-vendor-agent-logs-2026",
      ]),
    );
  });

  it("labels each one", () => {
    for (const i of socialOnly) {
      expect(
        i.uncertaintyNotes.some((n) => n.startsWith("Single source:")),
        i.id,
      ).toBe(true);
    }
  });
});
