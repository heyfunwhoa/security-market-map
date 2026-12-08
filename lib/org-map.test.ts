import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { niceWorkRoles, seatCrosswalk, socOccupations } from "./data/role-crosswalk";
import { orgSeats, renderOrgMap } from "./org-map";

const DOC = join(__dirname, "..", "docs", "market-research", "organization-map.md");

describe("organization map crosswalk", () => {
  it("has a crosswalk entry for every seat and no stray entries", () => {
    const seatIds = new Set(orgSeats().map((seat) => seat.id));
    for (const id of seatIds) expect(seatCrosswalk[id], id).toBeDefined();
    for (const id of Object.keys(seatCrosswalk)) expect(seatIds.has(id), id).toBe(true);
  });

  it("uses only codes listed in the reference tables", () => {
    const nice = new Set(niceWorkRoles.map((role) => role.id));
    const soc = new Set(socOccupations.map((occ) => occ.code));
    expect(nice.size).toBe(42);
    for (const [seat, cw] of Object.entries(seatCrosswalk)) {
      for (const link of cw.nice) expect(nice.has(link.id), `${seat} ${link.id}`).toBe(true);
      for (const link of cw.soc) expect(soc.has(link.id), `${seat} ${link.id}`).toBe(true);
      if (cw.nice.length === 0 && cw.soc.length === 0) expect(cw.note, seat).toBeTruthy();
    }
  });

  it("cites reference sources that exist", () => {
    const ids = new Set(catalog.sources.map((source) => source.id));
    expect(ids.has("src-ref-nice-components-v220")).toBe(true);
    expect(ids.has("src-ref-bls-soc-2018")).toBe(true);
  });

  it("keeps the organization map doc in sync", () => {
    const rendered = renderOrgMap();
    if (process.env.UPDATE_ORG_MAP) writeFileSync(DOC, rendered);
    expect(readFileSync(DOC, "utf8")).toBe(rendered);
  });
});
