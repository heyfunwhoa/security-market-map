import { incidentFeed, INCIDENT_KIND_LABELS, type FeedIncident } from "@/lib/incident-feed";
import { SITE_URL } from "@/lib/site";

/** Newest incidents first; a reader only needs recent items, and the full list is in /incidents.json. */
export const RSS_ITEM_LIMIT = 50;

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** RFC 822 date at noon UTC, so a date-only value doesn't shift a day in readers west of UTC. */
const rfc822 = (isoDate: string) => new Date(`${isoDate}T12:00:00Z`).toUTCString();

/**
 * RSS 2.0 feed of reviewed incidents. Carries facts only (title, summary, sources, link):
 * talk tracks, category links and other interpretation stay on the site and in the JSON export.
 */
export function buildIncidentRss(feed: readonly FeedIncident[] = incidentFeed): string {
  const items = [...feed]
    .sort((a, b) => b.incident.disclosedOn.localeCompare(a.incident.disclosedOn) || a.slug.localeCompare(b.slug))
    .slice(0, RSS_ITEM_LIMIT);
  const lastBuild = feed.map((item) => item.incident.lastReviewedOn).sort().at(-1);
  const feedUrl = `${SITE_URL}/incidents/feed.xml`;

  const itemXml = items.map(({ slug, incident, sources }) => {
    const url = `${SITE_URL}/incidents/${slug}`;
    const publishers = [...new Set(sources.map((source) => source.publisher))].join(", ");
    const description = `${incident.summary}${publishers ? ` Sources: ${publishers}.` : ""}`;
    return [
      "    <item>",
      `      <title>${escapeXml(incident.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${rfc822(incident.disclosedOn)}</pubDate>`,
      `      <category>${escapeXml(INCIDENT_KIND_LABELS[incident.kind])}</category>`,
      `      <description>${escapeXml(description)}</description>`,
      "    </item>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>stack atlas: security incidents</title>",
    `    <link>${SITE_URL}/incidents</link>`,
    `    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>`,
    "    <description>Reviewed, sourced security incidents by Kristen Aing. Each item links to the full record with its sources and open questions.</description>",
    "    <language>en-us</language>",
    lastBuild ? `    <lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>` : null,
    ...itemXml,
    "  </channel>",
    "</rss>",
    "",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}
