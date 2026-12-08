import { domainIdsForCategories, searchAliases, searchIndex } from "@/lib/catalog";
import { incidentSearchHits } from "@/lib/incident-feed";
import { dealSearchHits } from "@/lib/deals";

export const dynamic = "force-static";

/**
 * The full site search index, built once at build time and fetched by the search box the
 * first time a reader opens it. Keeping it out of the page payload saves every page from
 * carrying it in its HTML.
 */
export function GET() {
  return Response.json({
    hits: [...searchIndex(), ...incidentSearchHits(domainIdsForCategories), ...dealSearchHits(domainIdsForCategories)],
    aliases: searchAliases(),
  });
}
