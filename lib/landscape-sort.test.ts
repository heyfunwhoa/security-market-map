import { describe, expect, it } from "vitest";
import { sortLandscapeRows } from "../components/landscape-results";
import type { LandscapeRow } from "../components/landscape-browser";

const row = (productName: string, vendorName: string, availability: string) => ({ productId: productName, productName, vendorName, availability }) as unknown as LandscapeRow;
const rows = [row("Beta", "Zeta Co", "announced"), row("Alpha", "Yota Co", "unknown"), row("Gamma", "Acme", "generally_available")];

describe("landscape table sort", () => {
  it("sorts by product, company and availability with name as the tie-breaker", () => {
    expect(sortLandscapeRows(rows, "product").map((r) => r.productName)).toEqual(["Alpha", "Beta", "Gamma"]);
    expect(sortLandscapeRows(rows, "company").map((r) => r.vendorName)).toEqual(["Acme", "Yota Co", "Zeta Co"]);
    expect(sortLandscapeRows(rows, "availability").map((r) => r.productName)).toEqual(["Gamma", "Beta", "Alpha"]);
  });

  it("does not reorder the input array", () => {
    const input = [...rows];
    sortLandscapeRows(input, "company");
    expect(input.map((r) => r.productName)).toEqual(["Beta", "Alpha", "Gamma"]);
  });
});
