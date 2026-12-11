import { describe, expect, it } from "vitest";
import { DESKTOP_DROPDOWNS, FOOTER_LINKS, HEADER_LINKS, NAV_GROUP_TITLES, NAV_HREFS } from "../components/chrome";

// The 17 pages the menu linked before it was regrouped by job (UX audit item 1).
const PAGES_BEFORE_REGROUP = [
  "/about", "/attack-path", "/budget", "/compare", "/connections", "/control-map", "/domains", "/evidence-graph", "/frameworks",
  "/incidents", "/landscape", "/learn", "/methodology", "/personas", "/sources", "/territory", "/use-cases",
];

describe("site menu", () => {
  it("is grouped by what a visitor is trying to do", () => {
    expect(NAV_GROUP_TITLES).toEqual(["Map", "Prep", "What's new", "Learn", "About"]);
  });

  it("keeps every previous destination and lists the category, standards and Saved pages once", () => {
    expect([...NAV_HREFS].sort()).toEqual([...PAGES_BEFORE_REGROUP, "/categories", "/deals", "/prep", "/saved", "/standards"].sort());
    expect(new Set(NAV_HREFS).size).toBe(NAV_HREFS.length);
  });

  it("orders Map from broad to specific", () => {
    expect(DESKTOP_DROPDOWNS[0].links.map((link) => link.href)).toEqual(["/domains", "/use-cases", "/categories", "/landscape", "/compare"]);
  });

  it("shows four desktop dropdowns in job order, What's new holding Incidents and Deals, and site pages in the footer", () => {
    expect(HEADER_LINKS).toEqual([]);
    expect(DESKTOP_DROPDOWNS.map((group) => group.title)).toEqual(["Map", "Prep", "What's new", "Learn"]);
    expect(DESKTOP_DROPDOWNS[2].links.map((link) => link.href)).toEqual(["/incidents", "/deals"]);
    const dropdownHrefs = DESKTOP_DROPDOWNS.flatMap((group) => group.links.map((link) => link.href));
    expect(FOOTER_LINKS.map((link) => link.href)).toEqual(["/methodology", "/sources", "/about"]);
    // Every page is still reachable on desktop: dropdowns, the direct link, or the footer.
    expect([...dropdownHrefs, ...HEADER_LINKS.map((link) => link.href), ...FOOTER_LINKS.map((link) => link.href)].sort()).toEqual([...NAV_HREFS].sort());
  });
});
