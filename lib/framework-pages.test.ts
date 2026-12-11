import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import FrameworksPage from "../app/standards/frameworks/page";
import FrameworkPage from "../app/standards/frameworks/[id]/page";
import OrganizationMapPage from "../app/personas/organization/page";
import PersonaPage from "../app/personas/[id]/page";
import { complianceFrameworks } from "./data/compliance-frameworks";
import { personaModel } from "./persona-model";
import { seats } from "./persona-graph";

describe("framework and organization pages", () => {
  it("lists every framework once on the index", () => {
    const html = renderToStaticMarkup(FrameworksPage());
    for (const framework of complianceFrameworks) {
      expect(html.split(`href="/standards/frameworks/${framework.id}"`)).toHaveLength(2);
    }
  });

  it("renders each framework with its seats and sources, marking rule-named owners", async () => {
    for (const framework of complianceFrameworks) {
      const html = renderToStaticMarkup(await FrameworkPage({ params: Promise.resolve({ id: framework.id }) }));
      for (const link of framework.seats) expect(html).toContain(`href="/personas/${link.seatId}"`);
      if (framework.seats.some((link) => link.evidence === "sourced")) expect(html).toContain("named by the rule");
    }
  });

  it("puts every seat on the organization map and links frameworks back", () => {
    const html = renderToStaticMarkup(OrganizationMapPage());
    for (const seat of seats()) expect(html).toContain(`href="/personas/${seat.id}"`);
    expect(html).toContain('href="/standards/frameworks/glba-safeguards"');
  });

  it("shows work roles and frameworks on a seat page", async () => {
    const html = renderToStaticMarkup(await PersonaPage({ params: Promise.resolve({ id: "ciso" }) }));
    expect(html).toContain("OG-WRL-007");
    expect(html).toContain('href="/standards/frameworks/nydfs-500"');
  });

  it("exports crosswalk and frameworks additively (model 1.3+) and industries (1.4+)", () => {
    const model = personaModel();
    expect(model.version).toMatch(/^1\.([3-9]|\d{2,})\./);
    expect(model.industries.length).toBeGreaterThan(0);
    expect(model.naicsSectors).toHaveLength(20);
    const ciso = model.seats.find((seat) => seat.id === "ciso");
    expect(ciso?.crosswalk.nice.map((link) => link.id)).toContain("OG-WRL-007");
    expect(ciso?.frameworks.some((link) => link.frameworkId === "glba-safeguards" && link.evidence === "sourced")).toBe(true);
    expect(model.complianceFrameworks).toHaveLength(complianceFrameworks.length);
  });
});
