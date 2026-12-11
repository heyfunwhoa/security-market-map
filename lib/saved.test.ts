import { describe, expect, it } from "vitest";
import { groupSaved, parseSaved, removeSaved, SAVED_LIMIT, toggleSaved, type SavedItem } from "./saved";

const item = (href: string, kind: SavedItem["kind"] = "vendor"): SavedItem => ({ kind, href, name: href, savedAt: "2026-12-08T00:00:00.000Z" });

describe("saved list", () => {
  it("ignores missing, broken or hostile stored text", () => {
    expect(parseSaved(null)).toEqual([]);
    expect(parseSaved("not json")).toEqual([]);
    expect(parseSaved('{"a":1}')).toEqual([]);
    const raw = JSON.stringify([item("/vendors/a"), { ...item("//evil.example"), kind: "vendor" }, { ...item("https://x.test") }, { ...item("/x"), kind: "nope" }, item("/vendors/a")]);
    expect(parseSaved(raw).map((entry) => entry.href)).toEqual(["/vendors/a"]);
  });

  it("toggles an item on and off, newest first", () => {
    const one = toggleSaved([], { kind: "vendor", href: "/vendors/a", name: "A" });
    const two = toggleSaved(one, { kind: "category", href: "/categories/b", name: "B" });
    expect(two.map((entry) => entry.href)).toEqual(["/categories/b", "/vendors/a"]);
    expect(toggleSaved(two, { kind: "vendor", href: "/vendors/a", name: "A" }).map((entry) => entry.href)).toEqual(["/categories/b"]);
    expect(removeSaved(two, "/categories/b").map((entry) => entry.href)).toEqual(["/vendors/a"]);
  });

  it("caps the list and groups by page type in map order", () => {
    let items: SavedItem[] = [];
    for (let i = 0; i < SAVED_LIMIT + 5; i += 1) items = toggleSaved(items, { kind: "vendor", href: `/vendors/${i}`, name: `${i}` });
    expect(items).toHaveLength(SAVED_LIMIT);
    expect(groupSaved([item("/v"), item("/p", "persona"), item("/d", "domain")]).map((group) => group.kind)).toEqual(["domain", "vendor", "persona"]);
  });
});
