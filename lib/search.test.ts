import { describe, expect, it } from "vitest";
import { aliasesFromGlossary, groupSearchHits, searchHits, type SearchHit } from "./search";
import { catalog, searchHits as catalogSearch, searchIndex } from "./catalog";

const hit = (kind: string, title: string, text = ""): SearchHit => ({ kind, title, text, href: `/${kind}/${title}` });

describe("ranked search", () => {
  const hits = [
    hit("Claim", "Acme says it finds entro-style secrets", "entro"),
    hit("Product", "Something", "works with Entro"),
    hit("Vendor", "Entro Security"),
    hit("Product", "Entro"),
  ];

  it("puts an exact title first, then titles that start with the word, then descriptions", () => {
    expect(searchHits("entro", hits).map((h) => h.title)).toEqual([
      "Entro",
      "Entro Security",
      "Acme says it finds entro-style secrets",
      "Something",
    ]);
  });

  it("caps claims so they cannot crowd out named records", () => {
    const many = Array.from({ length: 10 }, (_, i) => hit("Claim", `entro claim ${i}`));
    const results = searchHits("entro", [...many, hit("Vendor", "Entro Security")]);
    expect(results.filter((h) => h.kind === "Claim")).toHaveLength(2);
    expect(results[0].kind).toBe("Vendor");
  });

  it("ignores one-letter queries", () => {
    expect(searchHits("e", hits)).toEqual([]);
  });
});

describe("aliases from the glossary", () => {
  const aliases = aliasesFromGlossary(catalog.glossary);

  it("pairs acronyms with their full names", () => {
    expect(aliases.find((group) => group.includes("nhi"))).toContain("non-human identity");
    expect(aliases.find((group) => group.includes("edr"))).toContain("endpoint detection and response");
    expect(aliases.find((group) => group.includes("ciem"))).toContain("cloud infrastructure entitlement management");
  });

  it("finds the NHI category from either wording", () => {
    for (const query of ["NHI", "non-human identity"]) {
      expect(catalogSearch(query).some((h) => h.kind === "Category" && h.href === "/categories/nhi")).toBe(true);
    }
  });
});

describe("catalog search", () => {
  it("indexes buyer seats with working links", () => {
    const seats = searchIndex().filter((h) => h.kind === "Buyer seat");
    expect(seats.length).toBe(catalog.personas.length);
    expect(seats.every((h) => h.href.startsWith("/personas/"))).toBe(true);
    expect(catalogSearch("CISO").some((h) => h.kind === "Buyer seat")).toBe(true);
  });

  it("shows a named vendor before claims that mention it", () => {
    const results = catalogSearch("Entro");
    expect(["Vendor", "Product"]).toContain(results[0].kind);
  });

  it("groups results in the order of their best match", () => {
    const groups = groupSearchHits(catalogSearch("Entro"));
    expect(groups[0].label).toBe("Vendors and products");
    expect(groups.every((g) => g.hits.length <= 5)).toBe(true);
  });
});

describe("multi-word and common aliases", () => {
  it("matches every word in any order", () => {
    const results = searchHits("leaked key", [hit("Incident", "Key leaked in a public repo")]);
    expect(results).toHaveLength(1);
  });

  it("finds the PAM category from 'privileged access'", () => {
    expect(catalogSearch("privileged access").some((h) => h.kind === "Category" && /PAM/.test(h.title))).toBe(true);
  });
});

describe("domain and whole-map search", () => {
  const index = searchIndex();
  const find = (query: string, scope?: string) => searchHits(query, index, [], scope);
  const hrefs = (query: string, scope?: string) => find(query, scope).map((hit) => hit.href);

  it("finds AppSec examples and guide workflows from either entry point", () => {
    for (const scope of ["appsec", undefined]) {
      expect(hrefs("customer isolation", scope)).toContain("/domains/appsec#customer-isolation");
      expect(hrefs("vulnerable dependency", scope)).toContain("/domains/appsec#trace-component");
      expect(hrefs("can we trust", scope)).toContain("/domains/appsec#workflow-build");
    }
    expect(hrefs("govern access and privilege", "identity")).toContain("/domains/identity#workflow-govern-access");
  });

  it("connects a buyer's wording to the credential example", () => {
    expect(catalogSearch("leaked API key").some((hit) => hit.href === "/domains/appsec#close-exposure")).toBe(true);
  });

  it("finds the new buyer scenarios using domain search", () => {
    const cases = [
      ["SAST vs DAST", "compare-sast-dast"], ["security champions", "security-champions"],
      ["malicious package", "malicious-package"], ["build provenance", "verify-release-artifact"],
      ["container image", "infrastructure-and-image"], ["shadow APIs", "retire-forgotten-api"],
      ["reservation", "reservation-abuse"], ["third-party scripts", "checkout-scripts"],
    ];
    const scoped = index.filter((hit) => hit.domainIds?.includes("appsec"));
    for (const [query, id] of cases) {
      const displayed = groupSearchHits(catalogSearch(query, scoped)).flatMap((group) => group.hits);
      expect(displayed.map((result) => result.href), query).toContain(`/domains/appsec#${id}`);
    }
  });

  it("finds AppSec concepts and their worked examples by acronym or buyer language", () => {
    const scoped = index.filter((hit) => hit.domainIds?.includes("appsec"));
    for (const [query, term, example] of [
      ["IAST", "iast", "compare-sast-dast"],
      ["VEX", "vex", "trace-component"],
      ["SRI", "sri", "checkout-scripts"],
      ["customer can see another customer’s invoice", "bola", "customer-isolation"],
    ]) {
      const hits = catalogSearch(query, scoped);
      expect(hits.map((hit) => hit.href), query).toContain(`/learn#${term}`);
      expect(hits.map((hit) => hit.href), query).toContain(`/domains/appsec#${example}`);
    }
  });

  it("uses linked references in scope and finds exact sections anywhere", () => {
    expect(hrefs("PCI DSS 6.5.1", "appsec")).toContain("/standards#pci-dss-change");
    expect(hrefs("PCI DSS 6.5.1", "identity")).not.toContain("/standards#pci-dss-change");
    expect(hrefs("PCI DSS 6.5.1")).toContain("/standards#pci-dss-change");
    expect(hrefs("OWASP ASVS", "appsec")).toContain("/standards#asvs");
  });

  it("filters by catalog relationships before ranking and capping results", () => {
    const many = Array.from({ length: 30 }, (_, i) => ({ ...hit("Vendor", "Outside " + i), domainIds: ["identity"] }));
    const local = { ...hit("Category", "One local record", "outside"), domainIds: ["appsec"] };
    expect(searchHits("outside", [...many, local], [], "appsec")).toEqual([local]);
    expect(hrefs("customer isolation", "identity")).not.toContain("/domains/appsec#customer-isolation");
    expect(find("SAST", "appsec").some((hit) => hit.kind === "Category")).toBe(true);
  });
});
