import { describe, expect, it } from "vitest";
import { catalog, catalogProblems } from "@/lib/catalog";
import { marketplaceListingSchema } from "@/lib/schema";
import { marketplaceListingsForProduct } from "@/lib/marketplace";

describe("marketplace listings", () => {
  it("passes catalog integrity", () => {
    expect(catalogProblems(catalog).filter((problem) => problem.startsWith("Marketplace listing"))).toEqual([]);
  });

  it("records Bay on AWS Marketplace, with the listing that holds its prices", () => {
    const [aws] = marketplaceListingsForProduct("bay-platform");
    expect(aws.marketplace).toBe("aws");
    expect(aws.status).toBe("listed");
    expect(aws.listingUrl).toBe("https://aws.amazon.com/marketplace/pp/prodview-2sqtxuxrvfows");
  });

  it("orders listings AWS, Azure, Google", () => {
    const order = marketplaceListingsForProduct("bay-platform").map((listing) => listing.marketplace);
    expect(order).toEqual([...order].sort((a, b) => ["aws", "azure", "gcp"].indexOf(a) - ["aws", "azure", "gcp"].indexOf(b)));
  });

  it("stores listing URLs without tracking or session parameters", () => {
    for (const listing of catalog.marketplaceListings) {
      if (listing.listingUrl) expect(listing.listingUrl).not.toMatch(/[?&](ref_|rid|sid|src)=/);
    }
  });

  it("rejects a listed row without a listing URL", () => {
    const row = {
      id: "x",
      productId: "bay-platform",
      marketplace: "aws",
      status: "listed",
      listingTitle: null,
      listingUrl: null,
      checkedAt: "2026-12-10",
      note: null,
    };
    expect(marketplaceListingSchema.safeParse(row).success).toBe(false);
  });
});
