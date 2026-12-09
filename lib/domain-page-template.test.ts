import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DomainPage from "../app/domains/[slug]/page";
import { catalog } from "./catalog";

const html = async (slug: string) => renderToStaticMarkup(await DomainPage({ params: Promise.resolve({ slug }) }));

describe("domain page template (docs/product/page-templates.md)", () => {
  it("gives every domain the same start box, owner and budget, and copy link", async () => {
    for (const domain of catalog.domains) {
      const page = await html(domain.slug);
      expect(page, domain.slug).toContain("Choose where to start");
      expect(page, domain.slug).toContain("Typical owner");
      expect(page, domain.slug).toContain("Copy link to this page");
      const box = page.match(/<nav aria-label="Explore this page"[\s\S]*?<\/nav>/)?.[0] ?? "";
      const targets = [...box.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
      expect(targets.length, domain.slug).toBe(3);
      for (const id of targets) expect(page, `${domain.slug} #${id}`).toContain(`id="${id}"`);
    }
  });

  it("puts the owner and budget above the categories, and folds long product lists", async () => {
    for (const slug of ["cloud", "ai", "data"]) {
      const page = await html(slug);
      expect(page.indexOf("Typical owner")).toBeLessThan(page.indexOf('id="study-categories"'));
      expect(page).toMatch(/<summary[^>]*>\s*Show all \d+ products/);
      expect(page).toMatch(/<summary[^>]*>\s*Browse the remaining \d+ claims/);
    }
  });

  it("groups every SecOps category under exactly one buyer question", async () => {
    const { domainBuyerGuides } = await import("./data/domain-buyer-guides");
    const grouped = domainBuyerGuides.secops!.groups.flatMap((group) => group.categoryIds);
    const secopsCategories = catalog.categories.filter((category) => category.domainIds.includes("secops")).map((category) => category.id);
    expect(new Set(grouped).size).toBe(grouped.length);
    expect([...grouped].sort()).toEqual([...secopsCategories].sort());
    const page = await html("secops");
    expect(page).toContain("Explore by buyer question");
    expect(page).toContain('id="secops-buyer-guide"');
  });
});
