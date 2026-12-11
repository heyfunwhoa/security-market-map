import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { catalog } from "@/lib/catalog";

// The weekly intake (scripts/watch-deal-funding-intake.ts) runs under plain Node and can't load
// the catalog, so the workflow writes vendor names to a temp file first:
//   INTAKE_VENDOR_NAMES=/tmp/vendor-names.json npx vitest run lib/intake-vendor-names.test.ts
describe("intake vendor names", () => {
  const names = [...new Set(catalog.vendors.map((vendor) => vendor.name.trim()))].sort();

  it("lists every vendor on the map once", () => {
    expect(names.length).toBe(new Set(catalog.vendors.map((vendor) => vendor.name.trim())).size);
    expect(names.length).toBeGreaterThan(50);
    const out = process.env.INTAKE_VENDOR_NAMES;
    if (out) writeFileSync(out, `${JSON.stringify(names)}\n`);
  });
});
