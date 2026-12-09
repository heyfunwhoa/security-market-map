import { describe, expect, it } from "vitest";
import { securityDomains } from "./catalog";
import { lifecycleDomainIds } from "./lifecycle";

describe("lifecycle map", () => {
  it("places every security domain exactly once and nothing else", () => {
    const placed = lifecycleDomainIds();
    expect(new Set(placed).size).toBe(placed.length);
    expect([...placed].sort()).toEqual(securityDomains.map((domain) => domain.id).sort());
  });
});
