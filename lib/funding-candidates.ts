import { z } from "zod";

/**
 * Candidate venture funding rounds waiting for review. See data/funding/README.md.
 *
 * Funding is simpler than an acquisition: watching → announced → reflected on the
 * company's profile. There is no close step and no integration track.
 */
export const fundingStageSchema = z.enum([
  "pre_seed",
  "seed",
  "series_a",
  "series_b",
  "series_c",
  "series_d_plus",
  "growth",
  "debt",
  "strategic",
  "undisclosed",
]);

const sourceSchema = z.object({
  url: z.url({ protocol: /^https$/ }),
  publisher: z.string().min(1),
  /** primary: the company's or lead investor's own announcement. coverage: a named outlet. aggregator: a data feed. */
  role: z.enum(["primary", "coverage", "aggregator"]),
  published: z.iso.date().nullable(),
  checkedAt: z.iso.date(),
});

export const fundingCandidateSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    company: z.object({
      name: z.string().min(1),
      domain: z.string().min(1),
      vendorId: z.string().min(1).optional(),
    }),
    /** One plain sentence on what the company does, in our words. */
    whatTheyDo: z.string().min(1),
    stage: fundingStageSchema,
    /** The round name as the primary source writes it, or null when it gives none. */
    stageAsWritten: z.string().min(1).nullable(),
    amount: z.object({ asWritten: z.string().min(1).nullable(), usdMillions: z.number().positive().nullable() }),
    /** Valuation exactly as the primary source states it; null when it states none. */
    valuationAsWritten: z.string().min(1).nullable(),
    totalRaisedAsWritten: z.string().min(1).nullable(),
    announcedOn: z.iso.date(),
    /** Only investors the primary source says led. Empty when it names no lead. */
    leadInvestors: z.array(z.string().min(1)),
    otherInvestors: z.array(z.string().min(1)),
    /** watching: talks or reported only. announced: the company or lead investor said it. */
    certainty: z.enum(["watching", "announced"]),
    sources: z.array(sourceSchema).min(1),
    /** Where the aggregator and the primary source disagreed, and which one this record follows. */
    corrections: z.array(z.string().min(1)).default([]),
    reviewStatus: z.literal("candidate"),
    openQuestions: z.array(z.string().min(1)).default([]),
  })
  .superRefine((round, ctx) => {
    const hasPrimary = round.sources.some((s) => s.role === "primary");
    if (round.certainty === "announced" && !hasPrimary) {
      ctx.addIssue({ code: "custom", message: `${round.id}: an announced round needs a primary source` });
    }
    if (round.amount.usdMillions !== null && round.amount.asWritten === null) {
      ctx.addIssue({ code: "custom", message: `${round.id}: a USD figure needs the amount as written` });
    }
  });
export type FundingCandidate = z.infer<typeof fundingCandidateSchema>;

export const fundingCandidateBatchSchema = z.object({
  batch: z.string().regex(/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/),
  status: z.literal("candidate_only"),
  publishable: z.literal(false),
  discoveryContext: z.string().min(1),
  /** Items the feed listed as funding that turned out to be something else, and where they went. */
  rerouted: z.array(z.object({ name: z.string().min(1), reason: z.string().min(1), routedTo: z.string().min(1) })).default([]),
  candidates: z.array(fundingCandidateSchema).min(1),
});
export type FundingCandidateBatch = z.infer<typeof fundingCandidateBatchSchema>;
