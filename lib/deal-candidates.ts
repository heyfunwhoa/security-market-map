import { z } from "zod";
import type { DealStatus } from "./deals";

/**
 * Candidate acquisitions waiting for review. See data/deals/README.md.
 *
 * A deal moves through stages, and each stage needs its own source:
 * watching (talks or rumours, never published) → announced → pending_approval → closed,
 * or → ended when it is called off. After a close, the acquired product's integration
 * status is tracked separately, because absorption can take months or years.
 */
export const dealStageSchema = z.enum(["watching", "announced", "pending_approval", "closed", "ended"]);
export type DealStage = z.infer<typeof dealStageSchema>;

export const dealTypeSchema = z.enum([
  /** The whole company is bought. */
  "whole_company",
  /** Product lines or a business unit are bought; the seller stays on the map. */
  "carve_out",
  /** Mostly a team; usually no products move. */
  "acqui_hire",
  /** A listed company is taken private, often by a private-equity-owned buyer. */
  "take_private",
  /** Two companies combine. */
  "merger",
  /** The sources do not say enough to tell. */
  "unknown",
]);
export type DealType = z.infer<typeof dealTypeSchema>;

export const integrationStatusSchema = z.enum(["standalone", "rebranded", "folded_in", "retired", "unknown"]);
export type IntegrationStatus = z.infer<typeof integrationStatusSchema>;

/**
 * primary: the buyer, target or seller's own announcement, or a regulatory filing.
 * coverage: a named outlet reporting what a party said or filed.
 * reported: a named outlet citing unnamed sources; never enough on its own to move a stage.
 */
export const sourceRoleSchema = z.enum(["primary", "coverage", "reported"]);

const sourceSchema = z.object({
  url: z.url({ protocol: /^https$/ }),
  publisher: z.string().min(1),
  role: sourceRoleSchema,
  published: z.iso.date().nullable(),
  checkedAt: z.iso.date(),
});

const partySchema = z.object({
  name: z.string().min(1),
  /** Existing catalog vendor id, when the company is already on the map. */
  vendorId: z.string().min(1).optional(),
});

const stepSchema = z.object({
  date: z.iso.date().nullable(),
  /** One plain sentence in our words; no copied text. */
  summary: z.string().min(1),
  sources: z.array(sourceSchema).min(1),
});

const valueSchema = z.object({
  amount: z.string().min(1),
  /** stated: a party or filing gives it. reported: an outlet estimates it. */
  basis: z.enum(["stated", "reported"]),
  sourceUrl: z.url({ protocol: /^https$/ }),
});

export const dealCandidateSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    acquirer: partySchema,
    target: partySchema,
    /** For a carve-out: the company selling the business. */
    seller: partySchema.optional(),
    /** What changes hands, for carve-outs and partial deals. */
    scope: z.string().min(1).optional(),
    dealType: dealTypeSchema,
    stage: dealStageSchema,
    /** The announcement said the deal was already done, so there is no separate close step. */
    announcedAsCompleted: z.boolean().default(false),
    /** Reports seen before any announcement (talks, unnamed sources). Never enough to move a stage. */
    signals: z.array(stepSchema).default([]),
    announced: stepSchema.optional(),
    approvals: z.array(stepSchema).default([]),
    closed: stepSchema.optional(),
    ended: stepSchema.optional(),
    expectedClose: z.string().min(1).optional(),
    value: valueSchema.optional(),
    integration: integrationStatusSchema.default("unknown"),
    reviewStatus: z.literal("candidate"),
    /** What a reviewer still has to settle before promotion. */
    openQuestions: z.array(z.string().min(1)).default([]),
  })
  .superRefine((deal, ctx) => {
    const hasPrimary = (step?: z.infer<typeof stepSchema>) => Boolean(step?.sources.some((s) => s.role === "primary"));
    const need = (ok: boolean, message: string) => {
      if (!ok) ctx.addIssue({ code: "custom", message: `${deal.id}: ${message}` });
    };
    if (deal.stage === "watching") {
      need(!deal.closed && !deal.ended, "a watched deal cannot have a close or end step");
      need(deal.signals.length > 0, "a watched deal needs at least one dated report in signals");
      need(!deal.announced, "a watched deal has no announcement yet; put reports in signals");
      need(deal.openQuestions.length > 0, "a watched deal must say what would confirm it");
      return;
    }
    const doneAtAnnouncement = deal.stage === "closed" && deal.announcedAsCompleted;
    need(Boolean(deal.announced) || doneAtAnnouncement, "every stage past watching needs an announcement step");
    if (deal.announced && !hasPrimary(deal.announced)) {
      need(
        deal.openQuestions.some((q) => q.startsWith("Primary source needed")),
        "an announcement without a primary source must list 'Primary source needed' in openQuestions",
      );
    }
    if (deal.stage === "closed") {
      need(Boolean(deal.closed), "a closed deal needs a close step");
      if (deal.closed && !hasPrimary(deal.closed)) {
        need(
          deal.openQuestions.some((q) => q.startsWith("Primary source needed")),
          "a close without a primary source must list 'Primary source needed' in openQuestions",
        );
      }
    } else {
      need(!deal.closed, "only a closed deal can have a close step");
      need(deal.integration === "unknown", "integration status is tracked only after a close");
    }
    if (deal.stage === "ended") need(Boolean(deal.ended), "an ended deal needs an end step with its reason");
    if (deal.dealType === "carve_out") need(Boolean(deal.seller && deal.scope), "a carve-out names the seller and what changes hands");
    if (deal.value?.basis === "reported") {
      need(deal.openQuestions.some((q) => q.toLowerCase().includes("value")), "a reported value must be flagged in openQuestions");
    }
  });
export type DealCandidate = z.infer<typeof dealCandidateSchema>;

export const dealCandidateBatchSchema = z.object({
  batch: z.string().regex(/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/),
  status: z.literal("candidate_only"),
  publishable: z.literal(false),
  discoveryContext: z.string().min(1),
  candidates: z.array(dealCandidateSchema).min(1),
});
export type DealCandidateBatch = z.infer<typeof dealCandidateBatchSchema>;

/**
 * The status a reviewed candidate gets on the published /deals page, or null when the
 * stage is not published yet (watching never is; ended needs a page state first).
 */
export function publishedStatusFor(deal: Pick<DealCandidate, "stage">): DealStatus | null {
  switch (deal.stage) {
    case "announced":
    case "pending_approval":
      return "pending";
    case "closed":
      return "closed";
    default:
      return null;
  }
}

/** What has to happen when a candidate reaches a stage, in the order a reviewer does it. */
export const STAGE_ACTIONS: Record<DealStage, string[]> = {
  watching: ["Keep in candidates only. Re-check for an announcement at the next intake run."],
  announced: [
    "Add an acquisition event dated to the announcement, citing the primary source.",
    "Add a deal seed in lib/deals.ts; it shows as 'Announced, not closed'.",
    "Leave the target's vendor record independent until the close.",
  ],
  pending_approval: ["Note each approval or vote with its date and source; keep the published status pending."],
  closed: [
    "Add a close event citing the closing announcement or filing, and point the deal seed at it.",
    "Mark the target's vendor record acquired by the buyer, with the close date. Keep its history.",
    "List the target's products under the buyer, noting where each came from.",
    "Add the close to What's new.",
    "From here, track integration: standalone → rebranded → folded in → retired.",
  ],
  ended: ["Record the reason and date with its source. Do not delete the deal."],
};
