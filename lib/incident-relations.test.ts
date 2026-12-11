import { describe, expect, it } from "vitest";
import incidentsSeed from "@/data/security-intelligence/incidents.seed.json";
import type { FeedIncident } from "./incident-feed";
import {
  allIncidentRelations,
  buildRelatedIncidents,
  isPublishableRelation,
  RELATION_GROUPS,
  type IncidentRelation,
} from "./incident-relations";

const incidents = new Map((incidentsSeed as { id: string; sourceIds: string[] }[]).map((i) => [i.id, i]));

describe("incident relations data", () => {
  it("has unique ids", () => {
    const ids = allIncidentRelations.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("points at real incidents or known groups, citing the subject's own sources", () => {
    for (const r of allIncidentRelations) {
      const subject = incidents.get(r.subjectId);
      expect(subject, r.id).toBeDefined();
      if (r.predicate === "follows_from") {
        expect(incidents.has(r.objectId), r.id).toBe(true);
        expect(r.objectId, r.id).not.toBe(r.subjectId);
      } else {
        expect(RELATION_GROUPS[r.objectId], r.id).toBeDefined();
        expect(r.objectId.startsWith(r.predicate === "uses_malware" ? "malware:" : "tool:"), r.id).toBe(true);
      }
      expect(r.basedOnSourceIds.length, r.id).toBeGreaterThan(0);
      for (const id of r.basedOnSourceIds) expect(subject!.sourceIds, r.id).toContain(id);
      expect(r.rationale.trim(), r.id).not.toBe("");
      expect(r.doesNotImply.trim(), r.id).not.toBe("");
    }
  });

  it("only marks entries reviewed with a reviewer and date", () => {
    for (const r of allIncidentRelations) {
      if (r.status === "reviewed") {
        expect(r.reviewedBy?.trim(), r.id).toBeTruthy();
        expect(r.reviewedOn, r.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it("does not repeat the same subject, predicate and object", () => {
    const keys = allIncidentRelations.map((r) => `${r.subjectId}|${r.predicate}|${r.objectId}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

const item = (id: string, sourceIds: string[], disclosedOn: string): FeedIncident =>
  ({ slug: id.replace("incident:", ""), incident: { id, sourceIds, disclosedOn, title: id } }) as unknown as FeedIncident;

const base = {
  rationale: "Source says so.",
  doesNotImply: "A shared attacker.",
  proposedBy: "agent-draft",
  proposedOn: "2026-12-05",
} as const;
const reviewed = { status: "reviewed", reviewedBy: "Reviewer", reviewedOn: "2026-12-06" } as const;

describe("related incidents", () => {
  const feed = [item("incident:a", ["s:a"], "2026-01-01"), item("incident:b", ["s:b"], "2026-02-01"), item("incident:c", ["s:c"], "2026-03-01")];
  const relations: IncidentRelation[] = [
    { ...base, ...reviewed, id: "r1", subjectId: "incident:b", predicate: "follows_from", objectId: "incident:a", basedOnSourceIds: ["s:b"] },
    { ...base, ...reviewed, id: "r2", subjectId: "incident:a", predicate: "uses_malware", objectId: "malware:shai-hulud-family", basedOnSourceIds: ["s:a"] },
    { ...base, ...reviewed, id: "r3", subjectId: "incident:c", predicate: "uses_malware", objectId: "malware:shai-hulud-family", basedOnSourceIds: ["s:c"] },
    { ...base, status: "proposed", reviewedBy: null, reviewedOn: null, id: "r4", subjectId: "incident:b", predicate: "uses_malware", objectId: "malware:shai-hulud-family", basedOnSourceIds: ["s:b"] },
  ];

  it("shows both directions of a follows_from link", () => {
    expect(buildRelatedIncidents("incident:b", relations, feed).followsFrom.map((x) => x.item.slug)).toEqual(["a"]);
    expect(buildRelatedIncidents("incident:a", relations, feed).ledTo.map((x) => x.item.slug)).toEqual(["b"]);
  });

  it("lists other reviewed members of a group, newest first, and leaves out proposed ones", () => {
    const related = buildRelatedIncidents("incident:a", relations, feed);
    expect(related.groups).toHaveLength(1);
    expect(related.groups[0].others.map((x) => x.slug)).toEqual(["c"]);
    expect(buildRelatedIncidents("incident:b", relations, feed).groups).toHaveLength(0);
  });

  it("fails closed on sources from another incident, unknown groups and missing reviewers", () => {
    expect(isPublishableRelation({ ...relations[0], basedOnSourceIds: ["s:a"] }, feed)).toBe(false);
    expect(isPublishableRelation({ ...relations[1], objectId: "malware:unknown" }, feed)).toBe(false);
    expect(isPublishableRelation({ ...relations[1], reviewedBy: " " }, feed)).toBe(false);
    expect(isPublishableRelation({ ...relations[0], objectId: "incident:missing" }, feed)).toBe(false);
  });
});
