import { describe, expect, it } from "vitest";
import { assessFixture } from "./data/tenant-pilot";

describe("synthetic tenant pilot evidence", () => {
  it.each([
    [true, true, "Pass"],
    [false, false, "Pass"],
    [false, true, "Fail"],
    [true, false, "Fail"],
    [false, null, "Untested"],
  ] as const)("expected %s and observed %s gives %s", (permitted, observed, status) => {
    expect(assessFixture({ layer: "retrieval", permitted, observed })).toBe(status);
  });
});
