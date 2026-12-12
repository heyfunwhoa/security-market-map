import { buildIncidentRss } from "@/lib/incident-rss";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildIncidentRss(), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
