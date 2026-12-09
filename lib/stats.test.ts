import { describe, expect, it } from "vitest";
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

  it("only tags seats and categories that exist", () => {
    const categoryIds = new Set(catalog.categories.map((category) => category.id));
    for (const stat of stats) {
      for (const id of stat.seatIds) expect(seatById(id), `${stat.id}: unknown seat ${id}`).toBeDefined();
      for (const id of stat.categoryIds) expect(categoryIds.has(id), `${stat.id}: unknown category ${id}`).toBe(true);
    }
  });
});
