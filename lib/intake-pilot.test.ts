import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { vendorAdditionUrl } from "./corrections";
import { landscapeEmptyAction } from "./landscape-filters";
import type { LandscapeRow } from "@/components/landscape-browser";

describe("two-company research intake pilot", () => {
  it("keeps the new-company candidate separate from the existing Intezer profile", () => {
    const sondera = catalog.vendors.filter((v) => v.id === "sondera");
    const intezer = catalog.vendors.filter((v) => v.id === "intezer");
    expect(sondera).toHaveLength(1);
    expect(intezer).toHaveLength(1);
    expect(catalog.products.filter((p) => p.vendorId === "sondera").map((p) => p.id).sort())
      .toEqual(["sondera-coding-agent-hooks", "sondera-harness"]);
    const products = catalog.products.filter((p) => p.vendorId === "intezer");
    expect(products.map((p) => p.id)).toEqual(["intezer-ai-soc"]);
    expect(products[0].primaryCategoryIds).toContain("ai-soc-investigation");
    expect(products[0].deployment).toEqual(["saas"]);
    expect(products[0].useCaseIds).toContain("uc-alert-investigation");
  });
  it("retains the original source and claim IDs and attributes the nine scoped Intezer claims", () => {
    const claims = catalog.claims.filter((c) => c.subjectType === "product" && c.subjectId === "intezer-ai-soc" && c.id.startsWith("claim-fill-intezer-"));
    expect(claims).toHaveLength(9);
    expect(claims.some((c) => c.id === "claim-fill-intezer-ai-soc" && c.sourceId === "src-fill-intezer-ai-soc")).toBe(true);
    for (const claim of claims) {
      const sources = catalog.sources.filter((s) => s.id === claim.sourceId);
      expect(sources).toHaveLength(1);
      expect(sources[0].url).toBe(claim.sourceUrl);
      expect(sources[0].sourceType).toBe(claim.sourceType);
      expect(sources[0].publishedAt).toBe(claim.publishedAt);
      expect(claim.verificationStatus).toBe("vendor_published");
    }
    expect(claims.find((c) => c.id === "claim-fill-intezer-workflows-launch")?.statement).toContain("early access");
  });
  it("distinguishes the existing profile from an absent query and pre-fills only canonical identity", () => {
    const companies = catalog.vendors.map((v) => ({ slug: v.slug, name: v.name, formerNames: v.formerNames }));
    const rows: LandscapeRow[] = [];
    expect(landscapeEmptyAction(rows, companies, "Intezer", false)).toBe("broaden");
    expect(landscapeEmptyAction(rows, companies, "Sondera", true)).toBe("none");
    expect(landscapeEmptyAction(rows, companies, "zz-no-catalog-fixture-914bf", false)).toBe("suggest");
    const url = new URL(vendorAdditionUrl({ id: "intezer", name: "Intezer" }));
    expect(url.searchParams.get("record")).toBe("vendor:intezer");
    expect([...new URL(vendorAdditionUrl()).searchParams.keys()]).toEqual(["template"]);
  });
});
