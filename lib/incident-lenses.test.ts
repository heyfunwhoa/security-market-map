import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalog } from "@/lib/catalog";
import {
  filterIncidents,
  incidentFilterUrl,
  NO_INCIDENT_FILTERS,
  readIncidentFilters,
  type FeedIncident,
} from "@/lib/incident-feed";
import {
  incidentInLens,
  incidentLenses,
  lensCategoryIds,
  lensOptions,
} from "@/lib/incident-lenses";

const categoryIds = new Set(catalog.categories.map((c) => c.id));
const domainIds = new Set(catalog.domains.map((d) => d.id));

/** Collect every value stored under a category or domain key anywhere in a JSON value. */
function collectIds(
  value: unknown,
  out: { categories: string[]; domains: string[] },
) {
  if (Array.isArray(value)) value.forEach((v) => collectIds(v, out));
  else if (value && typeof value === "object") {
    for (const [key, v] of Object.entries(value)) {
      if (key === "categoryId" && typeof v === "string") out.categories.push(v);
      else if (key === "categoryIds" && Array.isArray(v))
        out.categories.push(...v.filter((x) => typeof x === "string"));
      else if (key === "domainId" && typeof v === "string") out.domains.push(v);
      else if (key === "domainIds" && Array.isArray(v))
        out.domains.push(...v.filter((x) => typeof x === "string"));
      else collectIds(v, out);
    }
  }
}

describe("one category vocabulary", () => {
  it("every lens uses only catalog category and domain IDs", () => {
    for (const lens of incidentLenses) {
      expect(
        lens.categoryIds.length + lens.domainIds.length,
        lens.id,
      ).toBeGreaterThan(0);
      for (const id of lens.categoryIds)
        expect(categoryIds.has(id), `${lens.id}: ${id}`).toBe(true);
      for (const id of lens.domainIds)
        expect(domainIds.has(id), `${lens.id}: ${id}`).toBe(true);
    }
    expect(new Set(incidentLenses.map((l) => l.id)).size).toBe(
      incidentLenses.length,
    );
  });

  it("every category or domain ID in the security-intelligence data exists in the catalog", () => {
    const dir = join(process.cwd(), "data/security-intelligence");
    const files = [
      ...readdirSync(dir)
        .filter((f) => f.endsWith(".json"))
        .map((f) => join(dir, f)),
      ...readdirSync(join(dir, "candidates"))
        .filter((f) => f.endsWith(".json"))
        .map((f) => join(dir, "candidates", f)),
    ];
    for (const file of files) {
      const out = { categories: [] as string[], domains: [] as string[] };
      collectIds(JSON.parse(readFileSync(file, "utf8")), out);
      for (const id of out.categories)
        expect(categoryIds.has(id), `${file}: category ${id}`).toBe(true);
      for (const id of out.domains)
        expect(domainIds.has(id), `${file}: domain ${id}`).toBe(true);
    }
  });
});

describe("lens membership", () => {
  const link = (categoryId: string) => ({ categoryId }) as never;
  const ai = incidentLenses.find((l) => l.id === "ai")!;
  const secrets = incidentLenses.find((l) => l.id === "secrets")!;

  it("expands a domain lens to its catalog categories", () => {
    expect(lensCategoryIds(ai).has("ai-coding-assistant-security")).toBe(true);
  });

  it("matches only through category links", () => {
    expect(
      incidentInLens({ categoryLinks: [link("ai-data-security")] }, ai),
    ).toBe(true);
    expect(
      incidentInLens({ categoryLinks: [link("ai-data-security")] }, secrets),
    ).toBe(false);
    expect(incidentInLens({ categoryLinks: [] }, ai)).toBe(false);
  });
});

describe("lens filter on the list page", () => {
  const item = (slug: string, categoryIds: string[]) =>
    ({
      slug,
      incident: { kind: "breach", affectedEcosystems: [] },
      industries: [],
      secretTypes: [],
      exposureLocations: [],
      categoryLinks: categoryIds.map((categoryId) => ({ categoryId })),
    }) as unknown as FeedIncident;
  const feed = [
    item("a", ["ai-data-security"]),
    item("b", ["sca"]),
    item("c", []),
  ];
  const options = lensOptions(feed);

  it("offers only lenses with at least one incident, with catalog names", () => {
    const ids = options.map((o) => o.id);
    expect(ids).toContain("ai");
    expect(ids).toContain("supply-chain");
    expect(ids).not.toContain("secrets");
    expect(options.find((o) => o.id === "ai")?.categoryNames[0]).toMatch(
      /\(domain\)$/,
    );
    expect(
      options.find((o) => o.id === "supply-chain")?.categoryNames,
    ).toContain("Third-party risk");
    expect(options.every((o) => o.count > 0)).toBe(true);
  });

  it("filters by lens, reads it from the URL and writes it back", () => {
    expect(
      filterIncidents(
        feed,
        { ...NO_INCIDENT_FILTERS, lens: "ai" },
        options,
      ).map((i) => i.slug),
    ).toEqual(["a"]);
    expect(
      filterIncidents(feed, { ...NO_INCIDENT_FILTERS, lens: "all" }, options),
    ).toHaveLength(3);
    expect(
      readIncidentFilters(new URLSearchParams("lens=ai"), feed, options).lens,
    ).toBe("ai");
    expect(
      readIncidentFilters(new URLSearchParams("lens=secrets"), feed, options)
        .lens,
    ).toBe("all");
    expect(
      incidentFilterUrl({ ...NO_INCIDENT_FILTERS, lens: "supply-chain" }),
    ).toBe("/incidents?lens=supply-chain");
  });
});
