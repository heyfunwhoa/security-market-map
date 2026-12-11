import relationsSeed from "@/data/security-intelligence/incident-relations.json";
import { incidentFeed, type FeedIncident } from "@/lib/incident-feed";

/**
 * Links between incidents, kept in their own reviewed file like category links, so incident
 * records are unchanged. See docs/security-intelligence/relationship-vocabulary.md.
 *
 * - follows_from: the subject's own source says it resulted from the object incident.
 * - uses_malware / uses_tool: the subject's own source names the malware family or open-source
 *   attack tool. Incidents sharing a group are shown together; that never implies one operator.
 */
export type IncidentRelation = {
  id: string;
  subjectId: string;
  predicate: "follows_from" | "uses_malware" | "uses_tool";
  objectId: string;
  /** The name the subject's source uses, e.g. "Miasma" for the Shai-Hulud family. */
  nameAsReported?: string;
  rationale: string;
  doesNotImply: string;
  basedOnSourceIds: string[];
  status: "proposed" | "reviewed" | "rejected";
  proposedBy: string;
  proposedOn: string;
  reviewedBy: string | null;
  reviewedOn: string | null;
};

/** Groups an incident can belong to. Add a group here before using it in the data file. */
export const RELATION_GROUPS: Record<string, { name: string; note: string }> = {
  "malware:shai-hulud-family": {
    name: "Shai-Hulud worm family",
    note: "Sources use several names: Shai-Hulud, Shai-Hulud 2.0, Miasma and Mini Shai-Hulud. The toolkit is public, so a shared family does not mean a shared attacker.",
  },
  "tool:cairn": {
    name: "Cairn AI attack framework",
    note: "Cairn is an open-source AI penetration-testing framework. A shared tool does not mean a shared attacker.",
  },
};

export const allIncidentRelations: readonly IncidentRelation[] = relationsSeed as IncidentRelation[];

export function isPublishableRelation(relation: IncidentRelation, feed: readonly FeedIncident[]): boolean {
  const subject = feed.find((item) => item.incident.id === relation.subjectId);
  if (!subject) return false;
  const objectOk =
    relation.predicate === "follows_from"
      ? relation.objectId !== relation.subjectId && feed.some((item) => item.incident.id === relation.objectId)
      : relation.objectId in RELATION_GROUPS;
  return (
    objectOk &&
    relation.status === "reviewed" &&
    !!relation.reviewedBy?.trim() &&
    !!relation.reviewedOn &&
    relation.rationale.trim().length > 0 &&
    relation.doesNotImply.trim().length > 0 &&
    relation.basedOnSourceIds.length > 0 &&
    relation.basedOnSourceIds.every((id) => subject.incident.sourceIds.includes(id))
  );
}

export type RelatedIncidents = {
  /** Incidents this one's sources say it resulted from. */
  followsFrom: { item: FeedIncident; relation: IncidentRelation }[];
  /** Incidents whose sources say they resulted from this one. */
  ledTo: { item: FeedIncident; relation: IncidentRelation }[];
  /** Each group this incident belongs to, with the other incidents in it, newest first. */
  groups: { groupId: string; name: string; note: string; relation: IncidentRelation; others: FeedIncident[] }[];
};

export function buildRelatedIncidents(
  incidentId: string,
  relations: readonly IncidentRelation[],
  feed: readonly FeedIncident[],
): RelatedIncidents {
  const published = relations.filter((relation) => isPublishableRelation(relation, feed));
  const byId = new Map(feed.map((item) => [item.incident.id, item]));
  const follows = published.filter((relation) => relation.predicate === "follows_from");
  const grouped = published.filter((relation) => relation.predicate !== "follows_from");
  return {
    followsFrom: follows
      .filter((relation) => relation.subjectId === incidentId)
      .map((relation) => ({ item: byId.get(relation.objectId)!, relation })),
    ledTo: follows
      .filter((relation) => relation.objectId === incidentId)
      .map((relation) => ({ item: byId.get(relation.subjectId)!, relation })),
    groups: grouped
      .filter((relation) => relation.subjectId === incidentId)
      .map((relation) => ({
        groupId: relation.objectId,
        ...RELATION_GROUPS[relation.objectId],
        relation,
        others: [
          ...new Set(
            grouped
              .filter((other) => other.objectId === relation.objectId && other.subjectId !== incidentId)
              .map((other) => other.subjectId),
          ),
        ]
          .map((id) => byId.get(id)!)
          .sort((a, b) => b.incident.disclosedOn.localeCompare(a.incident.disclosedOn)),
      })),
  };
}

export function relatedIncidentsFor(incidentId: string): RelatedIncidents {
  return buildRelatedIncidents(incidentId, allIncidentRelations, incidentFeed);
}
