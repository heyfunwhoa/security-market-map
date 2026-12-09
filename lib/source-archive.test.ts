import { describe, expect, it } from "vitest";
import { archivedCopyUrl, availabilityApiUrl, daysApart, needsCapture, parseAvailability, savePageNowUrl } from "./source-archive";

describe("source archive links", () => {
  it("links to the archive copy nearest the retrieval date", () => {
    expect(archivedCopyUrl("https://example.com/a?b=1", "2026-12-09")).toBe("https://web.archive.org/web/20261209/https://example.com/a?b=1");
    expect(availabilityApiUrl("https://example.com/a?b=1", "2026-03-17")).toBe("https://archive.org/wayback/available?url=https%3A%2F%2Fexample.com%2Fa%3Fb%3D1&timestamp=20260317");
    expect(savePageNowUrl("https://example.com/a")).toBe("https://web.archive.org/save/https://example.com/a");
  });

  it("reads the availability API and decides when a new capture is needed", () => {
    const found = parseAvailability({ archived_snapshots: { closest: { available: true, url: "http://web.archive.org/web/20260320000000/https://example.com/a", timestamp: "20260320000000" } } });
    expect(found).toEqual({ archived: true, snapshotUrl: "http://web.archive.org/web/20260320000000/https://example.com/a", timestamp: "20260320000000" });
    expect(parseAvailability({ archived_snapshots: {} })).toEqual({ archived: false });
    expect(parseAvailability(null)).toEqual({ archived: false });
    expect(daysApart("20260320000000", "2026-03-17")).toBe(3);
    expect(needsCapture(found, "2026-03-17")).toBe(false);
    expect(needsCapture(found, "2027-12-01")).toBe(true);
    expect(needsCapture({ archived: false }, "2026-03-17")).toBe(true);
  });
});
