import { catalog } from "@/lib/catalog";
import { incidentLenses, type IncidentLens } from "@/lib/data/incident-lenses";
import type { FeedIncident } from "@/lib/incident-feed";

export { incidentLenses, type IncidentLens };

/** Every catalog category ID a lens covers, its domains expanded. */
export function lensCategoryIds(lens: IncidentLens): Set<string> {
  const ids = new Set(lens.categoryIds);
  for (const domainId of lens.domainIds) {
    for (const id of catalog.domains.find((d) => d.id === domainId)
      ?.categoryIds ?? [])
      ids.add(id);
  }
  return ids;
}

/** True when the incident has a reviewed category link inside the lens. Feed items carry only reviewed links. */
export function incidentInLens(
  item: Pick<FeedIncident, "categoryLinks">,
  lens: IncidentLens,
): boolean {
  const ids = lensCategoryIds(lens);
  return item.categoryLinks.some((link) => ids.has(link.categoryId));
}
