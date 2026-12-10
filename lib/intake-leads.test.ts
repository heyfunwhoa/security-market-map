import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { daysBefore, fundingFlags, isSecurityDeal, mergeLeads, normalizeUrl, type LeadsFile } from "@/lib/intake-leads";

const lead = (key: string, date: string | null = "2026-12-01") => ({
  key,
  kind: "deal" as const,
  source: "news" as const,
  title: key,
  url: `https://example.com/${key}`,
  date,
  flags: [],
  feed: {},
});

describe("intake leads", () => {
  it("dedupes article URLs that differ only by tracking parameters, fragments or www", () => {
    expect(normalizeUrl("https://www.example.com/a/?utm_source=x&id=2#top")).toBe("https://example.com/a?id=2");
    expect(normalizeUrl("https://example.com/a?.tsrc=rss")).toBe("https://example.com/a");
  });

  it("adds only unseen leads and keeps the reviewer's statuses", () => {
    const first = mergeLeads(null, [lead("a"), lead("b"), lead("a")], "2026-12-07");
    expect(first.added.map((item) => item.key)).toEqual(["a", "b"]);
    const reviewed: LeadsFile = {
      ...first.file,
      leads: first.file.leads.map((item) => (item.key === "a" ? { ...item, status: "dismissed" } : item)),
    };
    const second = mergeLeads(reviewed, [lead("a"), lead("c", "2026-12-08")], "2026-12-14");
    expect(second.added.map((item) => item.key)).toEqual(["c"]);
    expect(second.file.leads.find((item) => item.key === "a")?.status).toBe("dismissed");
    expect(second.file.leads[0].key).toBe("c");
    expect(second.file.checkedAt).toBe("2026-12-14");
  });

  it("flags funding rows that are really sales, and unverified rows", () => {
    expect(fundingFlags("Netcraft announced that it has entered into a definitive agreement to be acquired by PSG Equity.", false)).toHaveLength(2);
    expect(fundingFlags("Acme raised $10 million in Series A funding.", true)).toEqual([]);
  });

  it("keeps M&A records with security wording or a vendor on the map", () => {
    expect(isSecurityDeal({ acquirer_name: "Securonix, Inc", target_name: "Open Text", notes: "OpenText to Divest Non-Core Cybersecurity SMB/C Business" }, [])).toBe(true);
    expect(isSecurityDeal({ acquirer_name: "Big Buyer", target_name: "Varonis Systems", notes: "" }, ["Varonis"])).toBe(true);
    expect(isSecurityDeal({ acquirer_name: "Blackstone", target_name: "Eckart Supply", notes: "Acquires a majority stake in Eckart" }, ["Varonis", "SOC"])).toBe(false);
  });

  it("counts back whole days in UTC", () => {
    expect(daysBefore("2026-12-14", 7)).toBe("2026-12-07");
    expect(daysBefore("2026-03-02", 2)).toBe("2026-02-28");
  });

  it("keeps the committed leads file in shape", () => {
    const file = JSON.parse(readFileSync(join(process.cwd(), "data/intake/leads.json"), "utf8")) as LeadsFile;
    expect(file.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const keys = file.leads.map((item) => item.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const item of file.leads) {
      expect(["deal", "funding"]).toContain(item.kind);
      expect(["new", "checked", "dismissed"]).toContain(item.status);
      expect(new URL(item.url).protocol).toBe("https:");
    }
  });
});
