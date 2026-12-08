import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import VendorPage from "../app/vendors/[slug]/page";

async function vendorHtml(slug: string) {
  return renderToStaticMarkup(await VendorPage({ params: Promise.resolve({ slug }) }));
}

function navTargets(html: string) {
  const nav = html.match(/<nav aria-label="On this page"[\s\S]*?<\/nav>/)?.[0] ?? "";
  return [...nav.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
}

describe("vendor profile page", () => {
  it("shows sourced company facts at a glance, each with a source link", async () => {
    const html = await vendorHtml("zimperium");
    expect(html).toContain("At a glance");
    expect(html).toContain("Dallas, Texas, United States");
    expect(html).toContain("Liberty Strategic Capital");
    expect(html).toMatch(/Vendor source<span class="sr-only">/);
  });

  it("links every On this page entry to a focusable section that exists", async () => {
    for (const slug of ["zimperium", "halcyon", "descope"]) {
      const html = await vendorHtml(slug);
      const targets = navTargets(html);
      expect(targets.length).toBeGreaterThanOrEqual(4);
      for (const id of targets) expect(html).toMatch(new RegExp(`id="${id}"[^>]*tabindex="-1"|tabindex="-1"[^>]*id="${id}"`));
    }
  });

  it("folds empty sections into one honest line instead of empty headings", async () => {
    const html = await vendorHtml("guardsquare");
    expect(html).toContain("Not researched yet");
    expect(html).toContain("not that none exists");
    expect(html).not.toContain("Customer stories</h2>");
  });

  it("keeps buyer context collapsed and the status explained at the bottom", async () => {
    const html = await vendorHtml("zimperium");
    expect(html).toContain("Who buys this, and the decision they make");
    expect(html).not.toMatch(/<details[^>]*vp-disclosure[^>]*open/);
    expect(html.indexOf("About this profile")).toBeGreaterThan(html.indexOf("What changed"));
  });

  it("renders sections in the vendor template order (docs/product/page-templates.md)", async () => {
    for (const slug of ["okta", "saviynt", "descope", "zimperium"]) {
      const html = await vendorHtml(slug);
      const targets = navTargets(html);
      expect(targets.slice(0, 2)).toEqual(["at-a-glance", "evidence"]);
      expect(targets.at(-1)).toMatch(/^(open-questions|research-gaps)$/);
      const positions = targets.map((id) => html.indexOf(`id="${id}"`));
      expect(positions.every((pos) => pos >= 0)).toBe(true);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    }
  });
});
