import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ControlTimingLanes, controlsInLane, LANES } from "../components/control-timing-lanes";
import { attackSteps } from "./data/brief";

const html = renderToStaticMarkup(createElement(ControlTimingLanes, { steps: attackSteps }));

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
      expect(html).toContain(`Evidence: ${control.evidence}`);
    }
  });
});
