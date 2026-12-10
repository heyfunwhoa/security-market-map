import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { correctionUrl, vendorAdditionUrl } from "./corrections";
import { pageMetadata, shareDescription } from "./page-metadata";

describe("correction links", () => {
  it("pre-fills the issue form with the page, record and claim", () => {
    const url = new URL(correctionUrl({ path: "/vendors/entro", title: "Entro Security", record: "vendor:entro", claimId: "c-1" }));
    expect(url.origin + url.pathname).toBe("https://github.com/heyfunwhoa/security-market-map/issues/new");
    expect(url.searchParams.get("template")).toBe("correction.yml");
    expect(url.searchParams.get("title")).toBe("Correction: Entro Security");
    expect(url.searchParams.get("page")).toBe("https://stack.kristenaing.com/vendors/entro");
    expect(url.searchParams.get("record")).toBe("vendor:entro");
    expect(url.searchParams.get("claim")).toBe("c-1");
  });

  it("uses field ids that exist in the issue form", () => {
    const form = readFileSync(".github/ISSUE_TEMPLATE/correction.yml", "utf8");
    for (const id of ["page", "record", "claim", "correction", "source"]) expect(form).toContain(`id: ${id}`);
  });
});

describe("page metadata", () => {
  it("keeps share descriptions to 160 characters on a word boundary", () => {
    const text = shareDescription("word ".repeat(80));
    expect(text.length).toBeLessThanOrEqual(160);
    expect(text.endsWith("…")).toBe(true);
  });

  it("sets a canonical URL and link-preview text", () => {
    const meta = pageMetadata({ title: "Entro Security", description: "Short.", path: "/vendors/entro" });
    expect(meta.alternates?.canonical).toBe("https://stack.kristenaing.com/vendors/entro");
    expect(meta.openGraph?.description).toBe("Short.");
  });
});

describe("vendor research intake links", () => {
  it("does not forward search text for an unmatched company", () => {
    const url = new URL(vendorAdditionUrl());
    expect([...url.searchParams.keys()]).toEqual(["template"]);
    expect(url.searchParams.get("template")).toBe("vendor-addition.yml");
  });
  it("prefills only canonical public identity for existing company enrichment", () => {
    const url = new URL(vendorAdditionUrl({ id: "hush-security", name: "Hush Security" }));
    expect(url.searchParams.get("company")).toBe("Hush Security");
    expect(url.searchParams.get("record")).toBe("vendor:hush-security");
    expect(url.searchParams.get("title")).toBe("Enrichment: Hush Security");
    expect([...url.searchParams.keys()]).toEqual(["template", "title", "company", "record"]);
  });
  it("matches the existing-profile fields in the shared public intake form", () => {
    const form = readFileSync(".github/ISSUE_TEMPLATE/vendor-addition.yml", "utf8");
    for (const id of ["company", "record", "product", "source", "buyer_problem", "public_only"]) expect(form).toContain(`id: ${id}`);
  });
});
