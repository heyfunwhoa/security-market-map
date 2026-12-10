import { describe, expect, it } from "vitest";
import { buildFeedbackIssue, feedbackInputSchema, feedbackMailto, githubFallbackUrl, isLikelySpam, scrubText } from "./feedback";

const base = { kind: "correction" as const, message: "The acquisition closed in June, not May.", page: "/vendors/jit" };

describe("feedback form input", () => {
  it("accepts a normal report and drops an empty source", () => {
    const parsed = feedbackInputSchema.parse({ ...base, sourceUrl: "", record: "vendor:jit", claimId: "claim-vf-torq-jit" });
    expect(parsed.sourceUrl).toBeUndefined();
    expect(parsed.record).toBe("vendor:jit");
  });

  it("rejects too-short messages, off-site pages and non-web sources", () => {
    expect(feedbackInputSchema.safeParse({ ...base, message: "wrong" }).success).toBe(false);
    expect(feedbackInputSchema.safeParse({ ...base, page: "https://evil.example/x" }).success).toBe(false);
    expect(feedbackInputSchema.safeParse({ ...base, sourceUrl: "javascript:alert(1)" }).success).toBe(false);
    expect(feedbackInputSchema.safeParse({ ...base, message: "x".repeat(2001) }).success).toBe(false);
  });

  it("flags the honeypot and too-fast submits as spam", () => {
    expect(isLikelySpam(feedbackInputSchema.parse({ ...base, website: "http://spam" }))).toBe(true);
    expect(isLikelySpam(feedbackInputSchema.parse({ ...base, elapsedMs: 500 }))).toBe(true);
    expect(isLikelySpam(feedbackInputSchema.parse({ ...base, elapsedMs: 9000 }))).toBe(false);
  });
});

describe("filed issue", () => {
  it("strips contact details and neutralises @mentions", () => {
    const text = scrubText("Email me at jane.doe@example.com or call +1 (512) 555-0134, cc @kristen");
    expect(text).not.toContain("jane.doe@example.com");
    expect(text).not.toContain("555-0134");
    expect(text).not.toMatch(/@kristen/);
  });

  it("builds a labelled, quoted issue with the page and claim", () => {
    const issue = buildFeedbackIssue(feedbackInputSchema.parse({ ...base, claimId: "claim-vf-torq-jit", sourceUrl: "https://example.com/news" }));
    expect(issue.title).toBe("Correction: The acquisition closed in June, not May.");
    expect(issue.labels).toEqual(["correction", "from-site"]);
    expect(issue.body).toContain("/vendors/jit");
    expect(issue.body).toContain("`claim-vf-torq-jit`");
    expect(issue.body).toContain("> The acquisition closed in June, not May.");
    expect(issue.body).toContain("https://example.com/news");
  });

  it("labels comments as feedback and shortens long titles", () => {
    const issue = buildFeedbackIssue(feedbackInputSchema.parse({ ...base, kind: "feedback", message: "It would help to see which seats usually sign off on budget for each category." }));
    expect(issue.labels[0]).toBe("feedback");
    expect(issue.title.startsWith("Feedback: ")).toBe(true);
    expect(issue.title.length).toBeLessThanOrEqual(70);
  });

  it("falls back to the GitHub form with the context filled in", () => {
    const url = githubFallbackUrl({ ...base, claimId: "claim-x" });
    expect(url).toContain("template=correction.yml");
    expect(url).toContain("claim=claim-x");
  });
});

describe("email option", () => {
  it("opens a mail to hello@ with this page, record, claim and statement filled in", () => {
    const url = feedbackMailto({ ...base, record: "vendor:jit", claimId: "claim-vf-torq-jit", quote: "Torq acquired Jit in May 2026.", pageTitle: "Jit | stack atlas" });
    expect(url.startsWith("mailto:hello@kristenaing.com?")).toBe(true);
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe("stack atlas: correction on Jit | stack atlas");
    const body = params.get("body") ?? "";
    expect(body).toContain("/vendors/jit");
    expect(body).toContain("Record: vendor:jit");
    expect(body).toContain("Claim ID: claim-vf-torq-jit");
    expect(body).toContain('Statement: "Torq acquired Jit in May 2026."');
  });

  it("falls back to the page path when there's no title", () => {
    const params = new URLSearchParams(feedbackMailto({ ...base, kind: "feedback" }).split("?")[1]);
    expect(params.get("subject")).toBe("stack atlas: feedback on /vendors/jit");
  });
});
