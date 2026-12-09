import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { isSourceStale } from "./coverage";
import { buildReport, classifyStatus, extractFigures, missingFigures, pageText, toRow, type SourceToCheck } from "./source-recheck";

const source = (overrides: Partial<SourceToCheck> = {}): SourceToCheck => ({
  id: "src-x",
  url: "https://example.com/report",
  publisher: "Example",
  excerpt: "Survey of 650 CISOs: 78% are concerned about liability; 543,699 credentials; about 29 million secrets; $4.9 million average.",
  claimCount: 2,
  stale: false,
  ...overrides,
});

describe("weekly source recheck", () => {
  it("pulls the cited figures out of an excerpt", () => {
    expect(extractFigures(source().excerpt)).toEqual(expect.arrayContaining(["78%", "543,699", "29 million", "$4.9 million"]));
    expect(extractFigures("Describes certificate management as a program.")).toEqual([]);
    expect(extractFigures("Free plan at $0, Pro at $249 a month, $1,200 a year.")).toEqual(expect.arrayContaining(["$0", "$249", "$1,200"]));
    expect(extractFigures("Free plan at $0, Pro at $249 a month.")).not.toContain("$0,");
  });

  it("reads visible text and finds figures with or without spaces", () => {
    const text = pageText('<html><script>var x="99%"</script><p>Of 650 CISOs, 78 &#37; said so. About 29 million leaked.</p></html>');
    expect(text).not.toContain("99%");
    expect(missingFigures(["78%", "29 million", "64%"], text)).toEqual(["64%"]);
  });

  it("sorts statuses into loaded, broken and could-not-check", () => {
    expect(classifyStatus(200)).toBe("ok");
    expect(classifyStatus(404)).toBe("broken");
    expect(classifyStatus(410)).toBe("broken");
    expect(classifyStatus(403)).toBe("unchecked");
    expect(classifyStatus(429)).toBe("unchecked");
    expect(classifyStatus(405)).toBe("unchecked");
    expect(classifyStatus(502)).toBe("unchecked");
  });

  it("flags redirects to another page but not a trailing slash or www", () => {
    const ok = (finalUrl: string) => toRow(source(), { result: "ok", status: 200, finalUrl, contentType: "text/html", text: null });
    expect(ok("https://www.example.com/report/").moved).toBe(false);
    expect(ok("https://example.com/new-report").moved).toBe(true);
  });

  it("only compares figures when the page text was read", () => {
    const pdf = toRow(source(), { result: "ok", status: 200, finalUrl: "https://example.com/report", contentType: "application/pdf", text: null });
    expect(pdf.textChecked).toBe(false);
    expect(pdf.missing).toEqual([]);
    const html = toRow(source(), { result: "ok", status: 200, finalUrl: "https://example.com/report", contentType: "text/html", text: "78% of 650 CISOs" });
    expect(html.textChecked).toBe(true);
    expect(html.missing).toEqual(expect.arrayContaining(["543,699"]));
  });

  it("writes a report with the most-cited sources first and caps long lists", () => {
    const rows = [
      toRow(source({ id: "src-a", claimCount: 1 }), { result: "broken", status: 404 }),
      toRow(source({ id: "src-b", claimCount: 9 }), { result: "broken", status: 410 }),
      toRow(source({ id: "src-c" }), { result: "unchecked", status: 403 }),
    ];
    const report = buildReport(rows, { date: "2026-12-14", staleCount: 5, cap: 1 });
    expect(report).toContain("Checked 3 source links: 0 loaded, 2 broken, 1 could not be checked.");
    expect(report.indexOf("src-b")).toBeLessThan(report.indexOf("…and 1 more"));
    expect(report).not.toContain("src-a`");
    expect(report).toContain("does not mean a claim is wrong");
  });

  it("exports every catalog source URL once for the weekly job", () => {
    const counts = new Map<string, number>();
    for (const claim of catalog.claims) counts.set(claim.sourceId, (counts.get(claim.sourceId) ?? 0) + 1);
    const byUrl = new Map<string, SourceToCheck>();
    for (const item of catalog.sources) {
      const existing = byUrl.get(item.url);
      const claimCount = (existing?.claimCount ?? 0) + (counts.get(item.id) ?? 0);
      byUrl.set(item.url, {
        id: existing?.id ?? item.id,
        url: item.url,
        publisher: item.publisher,
        excerpt: [existing?.excerpt, item.excerpt].filter(Boolean).join(" "),
        claimCount,
        stale: (existing?.stale ?? false) || isSourceStale(item, catalog.asOf),
        retrievedAt: [existing?.retrievedAt, item.retrievedAt].filter((date): date is string => Boolean(date)).sort()[0],
      });
    }
    const list = [...byUrl.values()];
    expect(list.length).toBeGreaterThan(1000);
    expect(new Set(list.map((item) => item.url)).size).toBe(list.length);
    if (process.env.SOURCE_LIST_OUT) writeFileSync(process.env.SOURCE_LIST_OUT, JSON.stringify(list));
  });
});
