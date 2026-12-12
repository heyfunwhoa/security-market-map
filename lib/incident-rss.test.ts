import { describe, expect, it } from "vitest";
import { incidentFeed } from "@/lib/incident-feed";
import { buildIncidentFeedExport } from "@/lib/incident-feed-export";
import { buildIncidentRss, RSS_ITEM_LIMIT } from "@/lib/incident-rss";
import { GET as getJson } from "@/app/incidents.json/route";
import { GET as getRss } from "@/app/incidents/feed.xml/route";

const items = (xml: string) => [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => match[1]);

describe("incident RSS feed", () => {
  const xml = buildIncidentRss();

  it("is RSS 2.0 with a self link", () => {
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain('<atom:link href="https://stack.kristenaing.com/incidents/feed.xml" rel="self"');
  });

  it("lists the newest reviewed incidents first, up to the limit", () => {
    const list = items(xml);
    expect(list.length).toBe(Math.min(incidentFeed.length, RSS_ITEM_LIMIT));
    const dates = list.map((item) => new Date(item.match(/<pubDate>(.*?)<\/pubDate>/)![1]).getTime());
    expect([...dates].sort((a, b) => b - a)).toEqual(dates);
  });

  it("links every item to its incident page", () => {
    const slugs = new Set(incidentFeed.map((item) => item.slug));
    for (const item of items(xml)) {
      const link = item.match(/<link>https:\/\/stack\.kristenaing\.com\/incidents\/([^<]+)<\/link>/)![1];
      expect(slugs.has(link)).toBe(true);
    }
  });

  it("carries facts only: no talk tracks", () => {
    for (const entry of incidentFeed) {
      if (entry.salesNote) expect(xml).not.toContain(entry.salesNote.discoveryQuestion.slice(0, 40));
    }
  });

  it("escapes XML special characters", () => {
    const [first] = incidentFeed;
    const tricky = { ...first, incident: { ...first.incident, title: `Tom & Jerry <script>"x"</script>` } };
    const out = buildIncidentRss([tricky]);
    expect(out).toContain("<title>Tom &amp; Jerry &lt;script&gt;&quot;x&quot;&lt;/script&gt;</title>");
    expect(out).not.toContain("<script>");
  });
});

describe("incident feed routes", () => {
  it("/incidents/feed.xml serves RSS", async () => {
    const response = getRss();
    expect(response.headers.get("Content-Type")).toBe("application/rss+xml; charset=utf-8");
    expect(await response.text()).toBe(buildIncidentRss());
  });

  it("/incidents.json serves the committed export with open CORS", async () => {
    const response = getJson();
    expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");
    expect(await response.json()).toEqual(JSON.parse(JSON.stringify(buildIncidentFeedExport())));
  });
});
