import { describe, expect, it } from "vitest";
import { PREP_STAT_MAX_AGE_YEARS } from "./prep";
import { catalog, sourceById } from "./catalog";
import { stats } from "./data/stats";
import { seatById } from "./persona-graph";

describe("key numbers", () => {
  it("gives every stat a unique id", () => {
    const ids = stats.map((stat) => stat.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("points every stat at a catalog source whose excerpt states the figure", () => {
    for (const stat of stats) {
      const source = sourceById(stat.sourceId);
      expect(source, `${stat.id}: unknown source ${stat.sourceId}`).toBeDefined();
      expect(source?.excerpt ?? "", `${stat.id}: "${stat.figure}" not in ${stat.sourceId} excerpt`).toContain(stat.figure);
    }
  });

  it("marks research a source describes as vendor-run, sponsored or commissioned", () => {
    for (const stat of stats) {
      const excerpt = sourceById(stat.sourceId)?.excerpt ?? "";
      if (/vendor-run|vendor survey|vendor analysis|vendor report|sponsor|commissioned/i.test(excerpt)) {
        expect(stat.vendorRun, `${stat.id}: source says vendor-run research`).toBe(true);
      }
    }
  });

  it("dates every stat to its source's publication year when the source has one", () => {
    for (const stat of stats) {
      const publishedAt = sourceById(stat.sourceId)?.publishedAt;
      if (publishedAt) expect(stat.year, `${stat.id}: source published ${publishedAt}`).toBe(Number(publishedAt.slice(0, 4)));
    }
  });

  it("has no stat a year past its prep window: refresh it from a newer report or delete it", () => {
    const oldestKept = Number(catalog.asOf.slice(0, 4)) - PREP_STAT_MAX_AGE_YEARS - 1;
    for (const stat of stats) expect(stat.year, `${stat.id} (${stat.year}) is out of date`).toBeGreaterThanOrEqual(oldestKept);
  });

  it("records a check date for every checked stat, and none for unchecked ones", () => {
    for (const stat of stats) {
      const { status, checkedAt, note } = stat.verification;
      if (status === "unverified") expect(checkedAt, stat.id).toBeNull();
      else expect(checkedAt, stat.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (status === "disputed" || status === "partially_verified") expect(note, `${stat.id}: say why`).toBeTruthy();
    }
  });

  it("only tags seats and categories that exist", () => {
    const categoryIds = new Set(catalog.categories.map((category) => category.id));
    for (const stat of stats) {
      for (const id of stat.seatIds) expect(seatById(id), `${stat.id}: unknown seat ${id}`).toBeDefined();
      for (const id of stat.categoryIds) expect(categoryIds.has(id), `${stat.id}: unknown category ${id}`).toBe(true);
    }
  });
});
