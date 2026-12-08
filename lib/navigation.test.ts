import { describe, expect, it } from "vitest";
import { HEADER_LINKS, NAV_GROUP_TITLES, NAV_HREFS } from "../components/chrome";

// The 17 pages the menu linked before it was regrouped by job (UX audit item 1).
const PAGES_BEFORE_REGROUP = [
  "/about", "/attack-path", "/budget", "/compare", "/connections", "/control-map", "/domains", "/evidence-graph", "/frameworks",
  "/incidents", "/landscape", "/learn", "/methodology", "/personas", "/sources", "/territory", "/use-cases",
];

describe("site menu", () => {
  it("is grouped by what a visitor is trying to do", () => {
    expect(NAV_GROUP_TITLES).toEqual(["Explore the market", "Prepare a conversation", "Research"]);
  });

  it("keeps every previous destination and lists the category and standards indexes once", () => {
    expect([...NAV_HREFS].sort()).toEqual([...PAGES_BEFORE_REGROUP, "/categories", "/deals", "/standards"].sort());
    expect(new Set(NAV_HREFS).size).toBe(NAV_HREFS.length);
  });

  it("shows every group as a desktop dropdown and Incidents as a direct header link", () => {
    expect(HEADER_LINKS.map((link) => link.href)).toEqual(["/incidents"]);
    expect(NAV_HREFS).toContain("/incidents");
  });
});
