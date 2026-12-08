import { catalog } from "@/lib/catalog";
import { incidentLenses, type IncidentLens } from "@/lib/data/incident-lenses";
import type { FeedIncident, LensOption } from "@/lib/incident-feed";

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

/** Lenses with at least one reviewed incident, ready for the list page. Categories listed by catalog name. */
export function lensOptions(
  feed: readonly Pick<FeedIncident, "categoryLinks">[],
): (LensOption & { count: number; categoryNames: string[] })[] {
  return incidentLenses
    .map((lens) => {
      const ids = lensCategoryIds(lens);
      const categoryIds = [...ids];
      return {
        id: lens.id,
        label: lens.label,
        description: lens.description,
        categoryIds,
        // Domain lenses name the domain; category lenses name their categories.
        categoryNames: [
          ...lens.domainIds.flatMap((id) => {
            const domain = catalog.domains.find((d) => d.id === id);
            return domain ? [`${domain.name} (domain)`] : [];
          }),
          ...catalog.categories
            .filter((c) => lens.categoryIds.includes(c.id))
            .map((c) => c.name),
        ],
        count: feed.filter((item) =>
          item.categoryLinks.some((link) => ids.has(link.categoryId)),
        ).length,
      };
    })
    .filter((lens) => lens.count > 0);
}
