import { buildIncidentFeedExport } from "@/lib/incident-feed-export";

export const dynamic = "force-static";

/** The reviewed incident export (same as data/security-intelligence/exports/incident-feed.v1.json), served at a stable URL. */
export function GET() {
  return Response.json(buildIncidentFeedExport(), {
    headers: { "Access-Control-Allow-Origin": "*" },
  });
}
