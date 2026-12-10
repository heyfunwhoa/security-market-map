import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { vendorById } from "@/lib/catalog";
import { DEAL_SEEDS, DEAL_STATUS_LABELS } from "@/lib/deals";
import {
  STAGE_ACTIONS,
  dealCandidateBatchSchema,
  dealCandidateSchema,
  dealStageSchema,
  publishedStatusFor,
  type DealCandidate,
} from "@/lib/deal-candidates";

// Candidate batches follow data/deals/README.md. They stay candidate-only and never publish.
const dir = join(process.cwd(), "data/deals/candidates");
const files = readdirSync(dir).filter((file) => file.endsWith(".json"));
const raw = files.map((file) => [file, JSON.parse(readFileSync(join(dir, file), "utf8"))] as const);

describe.each(raw)("deal candidate batch %s", (file, json) => {
  const parsed = dealCandidateBatchSchema.safeParse(json);

  it("passes the lifecycle rules", () => {
    expect(parsed.error?.issues ?? []).toEqual([]);
  });

  it("is named after its batch id", () => {
    expect(file).toBe(`${json.batch}.json`);
  });

  it("points only at vendors that are on the map", () => {
    for (const deal of parsed.data?.candidates ?? []) {
      for (const party of [deal.acquirer, deal.target, deal.seller]) {
        if (party?.vendorId) expect(vendorById(party.vendorId), `${deal.id} → ${party.vendorId}`).toBeDefined();
      }
    }
  });
});

describe("deal candidates across batches", () => {
  const all = raw.flatMap(([, json]) => dealCandidateBatchSchema.parse(json).candidates);

  it("never reuses an id, including published deal ids", () => {
    const ids = all.map((deal) => deal.id);
    expect(new Set(ids).size).toBe(ids.length);
    const published = new Set(DEAL_SEEDS.map((seed) => seed.id));
    expect(ids.filter((id) => published.has(id))).toEqual([]);
  });
});

const base: DealCandidate = dealCandidateSchema.parse({
  id: "acme-widget",
  acquirer: { name: "Acme" },
  target: { name: "Widget" },
  dealType: "whole_company",
  stage: "announced",
  announced: {
    date: "2026-12-01",
    summary: "Acme agreed to buy Widget.",
    sources: [{ url: "https://example.com/a", publisher: "Acme", role: "primary", published: "2026-12-01", checkedAt: "2026-12-02" }],
  },
  reviewStatus: "candidate",
});
const problems = (patch: Record<string, unknown>) =>
  dealCandidateSchema.safeParse({ ...base, ...patch }).error?.issues.map((issue) => issue.message) ?? [];
const reported = [{ url: "https://example.com/r", publisher: "Outlet", role: "reported", published: null, checkedAt: "2026-12-02" }];

describe("deal lifecycle rules", () => {
  it("accepts a sourced announcement", () => {
    expect(problems({})).toEqual([]);
  });

  it("keeps talks and rumours in watching, with a report and a way to confirm", () => {
    expect(problems({ stage: "watching", announced: undefined })).toEqual(
      expect.arrayContaining([expect.stringContaining("signals"), expect.stringContaining("what would confirm")]),
    );
    expect(problems({ stage: "watching", announced: undefined, signals: [{ date: null, summary: "Talks.", sources: reported }], openQuestions: ["Wait for an announcement."] })).toEqual([]);
    expect(problems({ stage: "watching", signals: [{ date: null, summary: "Talks.", sources: reported }], openQuestions: ["x"] })).toEqual([
      expect.stringContaining("no announcement yet"),
    ]);
  });

  it("needs a primary source, or an open question saying so, before a stage counts", () => {
    const unsourced = { ...base.announced, sources: reported };
    expect(problems({ announced: unsourced })).toEqual([expect.stringContaining("Primary source needed")]);
    expect(problems({ announced: unsourced, openQuestions: ["Primary source needed: find the release."] })).toEqual([]);
  });

  it("only lets a closed deal carry a close step and an integration status", () => {
    expect(problems({ closed: base.announced })).toEqual([expect.stringContaining("only a closed deal")]);
    expect(problems({ integration: "folded_in" })).toEqual([expect.stringContaining("after a close")]);
    expect(problems({ stage: "closed" })).toEqual([expect.stringContaining("needs a close step")]);
    expect(problems({ stage: "closed", closed: base.announced, integration: "rebranded" })).toEqual([]);
  });

  it("allows a deal announced as already done to skip the announcement step", () => {
    expect(problems({ stage: "closed", announced: undefined, announcedAsCompleted: true, closed: base.announced })).toEqual([]);
    expect(problems({ stage: "closed", announced: undefined, closed: base.announced })).toEqual([expect.stringContaining("announcement step")]);
  });

  it("asks an ended deal for its reason and a carve-out for its seller and scope", () => {
    expect(problems({ stage: "ended" })).toEqual([expect.stringContaining("end step")]);
    expect(problems({ dealType: "carve_out" })).toEqual([expect.stringContaining("carve-out")]);
  });

  it("flags a press-estimated value", () => {
    const value = { amount: "About $70M", basis: "reported", sourceUrl: "https://example.com/r" };
    expect(problems({ value })).toEqual([expect.stringContaining("reported value")]);
    expect(problems({ value, openQuestions: ["The value is a press estimate."] })).toEqual([]);
  });

  it("maps each stage to a published status, or keeps it off the page", () => {
    expect(publishedStatusFor({ stage: "watching" })).toBeNull();
    expect(publishedStatusFor({ stage: "announced" })).toBe("pending");
    expect(publishedStatusFor({ stage: "pending_approval" })).toBe("pending");
    expect(publishedStatusFor({ stage: "closed" })).toBe("closed");
    expect(publishedStatusFor({ stage: "ended" })).toBeNull();
    for (const stage of dealStageSchema.options) {
      const status = publishedStatusFor({ stage });
      if (status) expect(DEAL_STATUS_LABELS[status]).toBeTruthy();
      expect(STAGE_ACTIONS[stage].length).toBeGreaterThan(0);
    }
  });
});
