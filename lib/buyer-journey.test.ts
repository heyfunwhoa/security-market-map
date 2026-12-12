import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { CSV_BOM, emptyAnswers, journeyProblems, localDate, suggestDecision, worksheetCsv, worksheetMarkdown, type WorksheetAnswers } from "./buyer-journey";
import { buyerJourneys, exposedMachineCredentials as journey, journeyForUseCase } from "./data/buyer-journeys";

const ROOT = join(__dirname, "..");

describe("buyer decision journeys", () => {
  it.each(buyerJourneys.map((item) => [item.id, item] as const))("%s references only existing records", (_, item) => {
    expect(journeyProblems(item)).toEqual([]);
  });

  it("walks the eleven steps in order", () => {
    expect(journey.steps.map((step) => step.id)).toEqual([
      "problem", "risk", "frameworks", "controls", "architecture", "roles", "approaches", "lifecycle", "criteria", "worksheet", "decision",
    ]);
    for (const step of journey.steps) expect(step.answer.length, step.id).toBeGreaterThan(20);
  });

  it("cites a source and names an unknown on every explanatory step", () => {
    for (const step of journey.steps.filter((item) => item.id !== "worksheet" && item.id !== "decision")) {
      expect(step.sources.length, step.id).toBeGreaterThan(0);
      expect(step.unknowns.length, step.id).toBeGreaterThan(0);
      for (const ref of step.sources) expect(ref.supports.length, `${step.id}:${ref.sourceId}`).toBeGreaterThan(10);
    }
  });

  it("names no vendor or product, so the foundation stands without them", () => {
    const text = JSON.stringify(journey);
    const names = [...catalog.vendors.map((vendor) => vendor.name), ...catalog.products.map((product) => product.name)]
      .filter((name) => name.length >= 4);
    const escape = (name: string) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const hits = [...new Set(names.filter((name) => new RegExp(`\\b${escape(name)}\\b`).test(text)))];
    expect(hits).toEqual([]);
  });

  it("keeps framework applicability conditional and labels it as no compliance determination", () => {
    const frameworks = journey.steps.find((step) => step.id === "frameworks")!;
    expect(frameworks.detail.join(" ")).toMatch(/not a compliance determination/i);
    expect(frameworks.detail.join(" ")).toMatch(/editorial/i);
    for (const item of journey.frameworks) {
      expect(item.caution.length, item.frameworkId).toBeGreaterThan(10);
      expect(`${item.appliesIf} ${item.relevance}`).not.toMatch(/\b(compliant|guarantee|certif(y|ies) you)\b/i);
    }
  });

  it("treats revocation and recovery as separate proofs", () => {
    const revoke = journey.lifecycle.find((stage) => stage.id === "revoke")!;
    const recover = journey.lifecycle.find((stage) => stage.id === "recover")!;
    expect(journey.lifecycle.map((stage) => stage.id)).toEqual(["detect", "verify", "revoke", "rotate", "recover", "confirm"]);
    expect(revoke.proof).toMatch(/can no longer authenticate/);
    expect(recover.proof).toMatch(/consumer/);
    expect(revoke.seatIds).not.toEqual(recover.seatIds);
    expect(journey.criteria.some((criterion) => criterion.id === "revocation-proof")).toBe(true);
    expect(journey.criteria.some((criterion) => criterion.id === "recovery-proof")).toBe(true);
  });

  it("offers four decisions, including two that buy nothing", () => {
    expect(journey.decisions.map((decision) => decision.id)).toEqual(["improve-process", "research-further", "evaluate-category", "no-purchase"]);
  });

  it("offers a process-only approach alongside product categories", () => {
    expect(journey.approaches[0]).toMatchObject({ id: "process", categoryIds: [] });
  });

  it("is served from its use case", () => {
    expect(journeyForUseCase("uc-detect")).toBe(journey);
    expect(journeyForUseCase("uc-jml")).toBeUndefined();
  });
});

describe("decision suggestion", () => {
  const all = (status: WorksheetAnswers[string]["status"]): WorksheetAnswers =>
    Object.fromEntries(journey.criteria.map((criterion) => [criterion.id, { status, notes: "" }]));

  it("suggests nothing until something is rated", () => {
    expect(suggestDecision(journey, emptyAnswers(journey))).toBeNull();
  });

  it("asks for research while anything is unknown or unrated", () => {
    expect(suggestDecision(journey, { ...all("met"), coverage: { status: "unknown", notes: "" } })?.decisionId).toBe("research-further");
    expect(suggestDecision(journey, { ...all("met"), coverage: { status: "not-assessed", notes: "" } })?.decisionId).toBe("research-further");
  });

  it("suggests no purchase when the current process meets every criterion", () => {
    expect(suggestDecision(journey, all("met"))?.decisionId).toBe("no-purchase");
  });

  it("puts process gaps before tooling", () => {
    const answers = { ...all("met"), authority: { status: "not-met" as const, notes: "" }, coverage: { status: "not-met" as const, notes: "" } };
    expect(suggestDecision(journey, answers)?.decisionId).toBe("improve-process");
  });

  it("points capability gaps at the categories that address them", () => {
    const answers = { ...all("met"), coverage: { status: "not-met" as const, notes: "" }, delivery: { status: "partly" as const, notes: "" } };
    expect(suggestDecision(journey, answers)).toMatchObject({ decisionId: "evaluate-category", categoryIds: ["secrets-detection", "secrets-management"] });
  });
});

describe("worksheet export", () => {
  it("keeps the blank CSV in public/worksheets in step with the criteria", () => {
    const path = join(ROOT, "public", journey.worksheetPath);
    const expected = worksheetCsv(journey);
    if (process.env.UPDATE_BUYER_WORKSHEET) writeFileSync(path, expected);
    expect(readFileSync(path, "utf8")).toBe(expected);
  });

  it("quotes cells that contain commas, quotes or line breaks", () => {
    const answers = { ...emptyAnswers(journey), coverage: { status: "partly" as const, notes: 'CI logs, not chat\n"tickets" pending' } };
    const csv = worksheetCsv(journey, answers, { decisionId: "research-further", rationale: "", owner: "", reviewDate: "" });
    expect(csv).toContain('"CI logs, not chat\n""tickets"" pending"');
    expect(csv).toContain(",Research further,");
  });

  it("exports every criterion, status, note and the decision as Markdown", () => {
    const answers = { ...emptyAnswers(journey), authority: { status: "not-met" as const, notes: "No issuer owner | listed" } };
    const markdown = worksheetMarkdown(journey, answers, { decisionId: "improve-process", rationale: "Ownership gap", owner: "Platform lead", reviewDate: "2027-03-01" }, "2026-12-11");
    for (const criterion of journey.criteria) expect(markdown).toContain(criterion.question.replace(/\|/g, "\\|"));
    expect(markdown).toContain("| Not met | No issuer owner \\| listed |");
    expect(markdown).toContain("**Decision:** Improve the existing process");
    expect(markdown).toContain("**Owner:** Platform lead");
    expect(markdown).toContain("not a vendor assessment or a compliance determination");
  });

  it("neutralises cells that a spreadsheet would run as a formula", () => {
    const answers = { ...emptyAnswers(journey), coverage: { status: "partly" as const, notes: "=HYPERLINK(\"x\")" }, routing: { status: "met" as const, notes: "@SUM(1)" } };
    const csv = worksheetCsv(journey, answers, { decisionId: "", rationale: "+1", owner: "-owner", reviewDate: "" });
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`);
    expect(csv).toContain(",'@SUM(1)");
    expect(csv).toContain(",'+1");
    expect(csv).toContain(",'-owner");
  });

  it("writes UTF-8 with a byte order mark, CRLF rows and the preparation date", () => {
    const csv = worksheetCsv(journey, emptyAnswers(journey), { decisionId: "", rationale: "", owner: "", reviewDate: "" }, "2026-12-12");
    expect(csv.startsWith(CSV_BOM)).toBe(true);
    expect(csv.slice(1).split("\r\n")[0]).toBe("id,stage,kind,criterion,evidence_to_request,status,notes");
    expect(csv).toContain("prepared-on,,,Prepared on,,,2026-12-12\r\n");
  });

  it("dates exports in the reader's local time zone", () => {
    expect(localDate(new Date(2026, 11, 12, 23, 30))).toBe("2026-12-12");
  });

  it("keeps unverified framework requirement wording visibly open", () => {
    for (const item of journey.frameworks) expect(typeof item.requirementTextVerified, item.frameworkId).toBe("boolean");
    const page = readFileSync(join(ROOT, "app", "use-cases", "[slug]", "decide", "page.tsx"), "utf8");
    expect(page).toContain("Requirement wording not yet verified against the current text.");
    const verified = Object.fromEntries(journey.frameworks.map((item) => [item.frameworkId, item.requirementTextVerified]));
    // Licensed or unreachable texts stay open until someone checks them against the current text.
    expect(verified).toMatchObject({ "pci-dss": false, "soc-2": false, "iso-27001": false });
    expect(journey.status).toMatch(/PCI DSS, SOC 2 and ISO\/IEC 27001 texts were not/);
  });

  it("keeps the worksheet local: no network, storage or form submission", () => {
    const source = readFileSync(join(ROOT, "components", "buyer-worksheet.tsx"), "utf8");
    expect(source).not.toMatch(/\bfetch\(|localStorage|sessionStorage|sendBeacon|XMLHttpRequest|<form[^>]*action=|track\(/);
  });
});
