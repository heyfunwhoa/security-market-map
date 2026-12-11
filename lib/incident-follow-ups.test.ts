import { describe, expect, it } from "vitest";
import followUps from "@/data/security-intelligence/incident-follow-ups.json";
import incidentsSeed from "@/data/security-intelligence/incidents.seed.json";

// Open questions on published incidents, rechecked on a schedule (npm run followups:due).
type FollowUp = {
  id: string;
  incidentId: string;
  question: string;
  whyItMatters: string;
  watchSourceIds: string[];
  openedOn: string;
  lastCheckedOn: string | null;
  nextCheckOn: string;
  status: "open" | "answered" | "closed";
  answer: { note: string; sourceId: string | null; answeredOn: string } | null;
};
const items = followUps as FollowUp[];
const incidents = new Map((incidentsSeed as { id: string; sourceIds: string[] }[]).map((i) => [i.id, i]));
const date = /^\d{4}-\d{2}-\d{2}$/;

describe("incident follow-ups", () => {
  it("has unique ids", () => {
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
  });

  it("refers to real incidents and their own sources", () => {
    for (const i of items) {
      const incident = incidents.get(i.incidentId);
      expect(incident, i.id).toBeDefined();
      for (const id of i.watchSourceIds) expect(incident!.sourceIds, i.id).toContain(id);
      expect(i.question.trim(), i.id).not.toBe("");
      expect(i.whyItMatters.trim(), i.id).not.toBe("");
    }
  });

  it("has valid, ordered dates", () => {
    for (const i of items) {
      expect(i.openedOn, i.id).toMatch(date);
      expect(i.nextCheckOn, i.id).toMatch(date);
      expect(i.nextCheckOn >= i.openedOn, i.id).toBe(true);
      if (i.lastCheckedOn) {
        expect(i.lastCheckedOn, i.id).toMatch(date);
        expect(i.lastCheckedOn >= i.openedOn, i.id).toBe(true);
      }
    }
  });

  it("records an answer only when the item is no longer open", () => {
    for (const i of items) {
      if (i.status === "open") expect(i.answer, i.id).toBeNull();
      if (i.status === "answered") {
        expect(i.answer?.note.trim(), i.id).toBeTruthy();
        expect(i.answer?.answeredOn, i.id).toMatch(date);
      }
    }
  });
});
