import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { vendorById } from "@/lib/catalog";
import { fundingCandidateBatchSchema, fundingCandidateSchema } from "@/lib/funding-candidates";

// Candidate batches follow data/funding/README.md. They stay candidate-only and never publish.
const dir = join(process.cwd(), "data/funding/candidates");
const raw = readdirSync(dir)
  .filter((file) => file.endsWith(".json"))
  .map((file) => [file, JSON.parse(readFileSync(join(dir, file), "utf8"))] as const);

describe.each(raw)("funding candidate batch %s", (file, json) => {
  const parsed = fundingCandidateBatchSchema.safeParse(json);

  it("passes the funding rules", () => {
    expect(parsed.error?.issues ?? []).toEqual([]);
  });

  it("is named after its batch id", () => {
    expect(file).toBe(`${json.batch}.json`);
  });

  it("points only at vendors on the map and never repeats an id", () => {
    const rounds = parsed.data?.candidates ?? [];
    for (const round of rounds) {
      if (round.company.vendorId) expect(vendorById(round.company.vendorId), round.id).toBeDefined();
    }
    expect(new Set(rounds.map((round) => round.id)).size).toBe(rounds.length);
  });

  it("routes anything that is not a funding round to an existing file", () => {
    for (const item of parsed.data?.rerouted ?? []) {
      const [path] = item.routedTo.split("#");
      expect(() => readFileSync(join(process.cwd(), path), "utf8")).not.toThrow();
    }
  });
});

describe("funding rules", () => {
  const base = {
    id: "acme-seed",
    company: { name: "Acme", domain: "acme.example" },
    whatTheyDo: "Security tooling.",
    stage: "seed",
    stageAsWritten: "Seed",
    amount: { asWritten: "$5M", usdMillions: 5 },
    valuationAsWritten: null,
    totalRaisedAsWritten: null,
    announcedOn: "2026-12-01",
    leadInvestors: ["Fund"],
    otherInvestors: [],
    certainty: "announced",
    sources: [{ url: "https://acme.example/blog", publisher: "Acme", role: "primary", published: "2026-12-01", checkedAt: "2026-12-02" }],
    reviewStatus: "candidate",
  };

  it("needs the company's own announcement before a round counts as announced", () => {
    expect(fundingCandidateSchema.safeParse(base).success).toBe(true);
    const aggregatorOnly = { ...base, sources: [{ ...base.sources[0], role: "aggregator" }] };
    expect(fundingCandidateSchema.safeParse(aggregatorOnly).success).toBe(false);
    expect(fundingCandidateSchema.safeParse({ ...aggregatorOnly, certainty: "watching" }).success).toBe(true);
  });

  it("keeps the amount as written beside any converted figure", () => {
    expect(fundingCandidateSchema.safeParse({ ...base, amount: { asWritten: null, usdMillions: 5 } }).success).toBe(false);
    expect(fundingCandidateSchema.safeParse({ ...base, amount: { asWritten: null, usdMillions: null } }).success).toBe(true);
  });
});
