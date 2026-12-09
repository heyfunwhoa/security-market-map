import { describe, expect, it } from "vitest";
import { PREP_SEAT_IDS, prepSeats, prepView } from "./prep";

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

  it("returns nothing for an unknown seat", () => {
    expect(prepView("not-a-seat")).toBeUndefined();
  });
});
