import { z } from "zod";
import { SITE_URL } from "./site";

/**
 * "Something off?" reports from readers. Each report becomes a public GitHub issue that Kristen
 * reviews; nothing on the site changes until a reviewed PR does. Because the issue is public, the
 * form never asks for an email and strips anything that looks like one before filing.
 */

export const FEEDBACK_REPO = "heyfunwhoa/security-market-map";
export const FEEDBACK_EMAIL = "hello@kristenaing.com";
export const FEEDBACK_KINDS = ["correction", "feedback"] as const;
export type FeedbackKind = (typeof FEEDBACK_KINDS)[number];

export const MESSAGE_MAX = 2000;
/** A person needs at least this long to read the form and type something. */
export const MIN_FILL_MS = 3000;

export const feedbackInputSchema = z.object({
  kind: z.enum(FEEDBACK_KINDS),
  message: z.string().trim().min(10, "Add a few more words so the report can be checked.").max(MESSAGE_MAX),
  sourceUrl: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((value) => (value ? value : undefined))
    .refine((value) => value === undefined || /^https?:\/\/[^\s]+$/i.test(value), "Source must be a web link (http or https)."),
  page: z.string().trim().max(300).regex(/^\/[^\s]*$/, "Page must be a path on this site."),
  record: z.string().trim().max(120).regex(/^[a-z_]+:[a-z0-9._-]+$/i).optional(),
  claimId: z.string().trim().max(120).regex(/^[a-z0-9._-]+$/i).optional(),
  /** Honeypot: hidden from people, filled by naive bots. */
  website: z.string().max(200).optional(),
  /** Milliseconds between the form opening and submit. */
  elapsedMs: z.number().int().nonnegative().optional(),
});

export type FeedbackInput = z.infer<typeof feedbackInputSchema>;

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE = /\+?\d[\d\s().-]{8,}\d/g;

/** Remove contact details and neutralise @mentions so a report can't ping anyone. */
export function scrubText(text: string): string {
  return text
    .replace(EMAIL, "[email removed]")
    .replace(PHONE, (match) => (match.replace(/\D/g, "").length >= 10 ? "[number removed]" : match))
    .replace(/@(?=[A-Za-z0-9-])/g, "@​");
}

export function isLikelySpam(input: FeedbackInput): boolean {
  if (input.website && input.website.trim() !== "") return true;
  if (input.elapsedMs !== undefined && input.elapsedMs < MIN_FILL_MS) return true;
  return false;
}

export interface FeedbackIssue {
  title: string;
  body: string;
  labels: string[];
}

export function buildFeedbackIssue(input: FeedbackInput): FeedbackIssue {
  const message = scrubText(input.message);
  const firstLine = message.split("\n")[0].replace(/\s+/g, " ").trim();
  const short = firstLine.length > 60 ? `${firstLine.slice(0, 57)}…` : firstLine;
  const prefix = input.kind === "correction" ? "Correction" : "Feedback";
  const quoted = message.split("\n").map((line) => `> ${line}`).join("\n");
  const lines = [
    `**Page:** ${SITE_URL}${input.page}`,
    input.record ? `**Record:** \`${input.record}\`` : null,
    input.claimId ? `**Claim ID:** \`${input.claimId}\`` : null,
    input.sourceUrl ? `**Source offered:** ${scrubText(input.sourceUrl)}` : "**Source offered:** none",
    "",
    input.kind === "correction" ? "**What looks wrong**" : "**Comment**",
    "",
    quoted,
    "",
    "---",
    "_Sent from the site's \"Something off?\" form. Reader text, unverified. Contact details are stripped before filing._",
    input.kind === "correction"
      ? "_Review like any other claim: a source is required, and vendor-published sources stay labeled \"Vendor said this\"._"
      : null,
  ].filter((line): line is string => line !== null);
  return { title: `${prefix}: ${short}`, body: lines.join("\n"), labels: [input.kind, "from-site"] };
}

/** Fallback when the form can't file: the public GitHub issue form, same as before. */
export function githubFallbackUrl(input: Pick<FeedbackInput, "kind" | "page" | "record" | "claimId">): string {
  const params = new URLSearchParams({
    template: "correction.yml",
    title: input.kind === "correction" ? "Correction: " : "Feedback: ",
    page: `${SITE_URL}${input.page}`,
  });
  if (input.record) params.set("record", input.record);
  if (input.claimId) params.set("claim", input.claimId);
  return `https://github.com/${FEEDBACK_REPO}/issues/new?${params.toString()}`;
}

/**
 * "Prefer email?" link: opens the reader's mail app with this page's context filled in.
 * Email stays private (nothing is filed publicly), so it suits readers who'd rather not post.
 */
export function feedbackMailto(
  input: Pick<FeedbackInput, "kind" | "page" | "record" | "claimId"> & { pageTitle?: string; quote?: string },
): string {
  const where = input.pageTitle?.trim() || input.page;
  const subject = `stack atlas: ${input.kind === "correction" ? "correction" : "feedback"} on ${where}`;
  const lines = [
    input.kind === "correction" ? "What looks wrong, and what should it say?" : "My comment:",
    "",
    "",
    "Source link (if you have one):",
    "",
    "---",
    `Page: ${SITE_URL}${input.page}`,
    input.record ? `Record: ${input.record}` : null,
    input.claimId ? `Claim ID: ${input.claimId}` : null,
    input.quote ? `Statement: "${input.quote}"` : null,
  ].filter((line): line is string => line !== null);
  return `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject.slice(0, 150))}&body=${encodeURIComponent(lines.join("\n"))}`;
}
