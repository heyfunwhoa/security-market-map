import { describe, expect, it } from "vitest";
import { PREP_NUMBERS_SHOWN, PREP_SEAT_IDS, prepSeats, prepView } from "./prep";

describe("prep for a call", () => {
  it("resolves every picker seat to a full prep view built from existing records", () => {
    expect(prepSeats().map((seat) => seat.id)).toEqual([...PREP_SEAT_IDS]);
    for (const id of PREP_SEAT_IDS) {
      const view = prepView(id);
      expect(view, id).toBeDefined();
      expect(view!.profile.pains.length, id).toBeGreaterThan(0);
      expect(view!.qualification.length, id).toBeGreaterThan(0);
      // Only the CISO spans every domain; every other seat is tied to one.
      if (id === "ciso") expect(view!.domain).toBeUndefined();
      else expect(view!.domain, id).toBeDefined();
    }
    // Domains with recorded buyer questions. Platform has none yet; the page says so instead of inventing them.
    const withQuestions = PREP_SEAT_IDS.filter((id) => (prepView(id)?.questions.length ?? 0) > 0);
    expect(withQuestions).toEqual(["identity-security", "appsec", "cloud-sec", "soc-lead", "data-security", "grc-owner"]);
    {
    }
  });

  it("lists the team around a seat, outgoing links first, each with its evidence label", () => {
    const team = prepView("identity-security")!.team;
    expect(team.length).toBeGreaterThan(0);
    expect(team.some((link) => link.seatId === "ai-owner" && link.edge.type === "co-owns")).toBe(true);
    const firstIn = team.findIndex((link) => link.direction === "in");
    if (firstIn !== -1) expect(team.slice(firstIn).every((link) => link.direction === "in")).toBe(true);
    for (const link of team) expect(link.edge.evidence).toBeTruthy();
  });

  it("brings at most three numbers per seat, independent research first, each with its source", () => {
    for (const id of PREP_SEAT_IDS) {
      const numbers = prepView(id)!.numbers;
      expect(numbers.length, id).toBeLessThanOrEqual(PREP_NUMBERS_SHOWN);
      const firstVendor = numbers.findIndex(({ stat }) => stat.vendorRun);
      if (firstVendor !== -1) expect(numbers.slice(firstVendor).every(({ stat }) => stat.vendorRun), id).toBe(true);
      for (const { stat, source } of numbers) expect(source.id).toBe(stat.sourceId);
    }
    // Pins which picker seats have numbers, so a gap filled or a stat lost shows up. Platform has none yet.
    expect(PREP_SEAT_IDS.filter((id) => prepView(id)!.numbers.length > 0)).toEqual(["identity-security", "ciso", "appsec", "cloud-sec", "soc-lead", "data-security", "grc-owner"]);
  });

  it("returns nothing for an unknown seat", () => {
    expect(prepView("not-a-seat")).toBeUndefined();
  });
});
