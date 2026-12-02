import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { categoryEvidence, ControlTimingLanes, controlsInLane, LANES } from "../components/control-timing-lanes";
import { catalog } from "./catalog";
import { attackSteps } from "./data/brief";

const html = renderToStaticMarkup(createElement(ControlTimingLanes, { steps: attackSteps, categories: catalog.categories, claims: catalog.claims }));

describe("control timing lanes", () => {
  it("places every control in exactly one lane", () => {
    for (const step of attackSteps) {
      const placed = LANES.flatMap((lane) => controlsInLane(step, lane.timing));
      expect(placed.length).toBe(step.controls.length);
    }
  });

  it("renders each step as a column and each timing as a row header", () => {
    for (const step of attackSteps) expect(html).toContain(step.title);
    expect((html.match(/<th scope="row"/g) ?? []).length).toBe(LANES.length);
    expect(html).toContain("Controls by step and timing");
  });

  it("keeps the source evidence words, including ones without a dot", () => {
    for (const control of attackSteps.flatMap((step) => step.controls)) {
      expect(html).toContain(`This step: ${control.evidence}`);
    }
  });

  it("pulls each control's owner and category statements from the catalog", () => {
    for (const control of attackSteps.flatMap((step) => step.controls)) {
      const evidence = categoryEvidence(control.href, catalog.categories, catalog.claims);
      expect(evidence, control.href).not.toBeNull();
      const category = catalog.categories.find((item) => item.slug === evidence!.slug)!;
      expect(html).toContain(`Owner: ${category.buyerOwner}`.replaceAll("'", "&#x27;"));
      const counted = evidence!.byLabel.reduce((sum, item) => sum + item.count, 0);
      expect(counted).toBeLessThanOrEqual(evidence!.total);
    }
  });

  it("leaves superseded statements out and ignores non-category links", () => {
    const category = catalog.categories[0];
    const claim = catalog.claims[0];
    const fixture = [
      { ...claim, id: "a", subjectType: "category" as const, subjectId: category.id, verificationStatus: "verified" as const },
      { ...claim, id: "b", subjectType: "category" as const, subjectId: category.id, verificationStatus: "superseded" as const },
    ];
    const result = categoryEvidence(`/categories/${category.slug}`, catalog.categories, fixture);
    expect(result?.total).toBe(1);
    expect(result?.byLabel).toEqual([{ label: "Verified", count: 1 }]);
    expect(categoryEvidence("/domains/secops", catalog.categories, fixture)).toBeNull();
  });
});
