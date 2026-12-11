import { catalog } from "@/lib/catalog";
import type { MarketplaceListing } from "@/lib/schema";

export const MARKETPLACE_ORDER = ["aws", "azure", "gcp"] as const;

export const MARKETPLACE_NAMES: Record<MarketplaceListing["marketplace"], string> = {
  aws: "AWS Marketplace",
  azure: "Microsoft Marketplace (Azure)",
  gcp: "Google Cloud Marketplace",
};

export const LISTING_STATUS_LABELS: Record<MarketplaceListing["status"], string> = {
  listed: "Listed",
  vendor_listed: "Vendor listed, different product",
  not_found: "Not found",
  first_party: "Sold directly by the cloud provider",
};

/** Listings for a product in AWS, Azure, Google order. Marketplaces never checked are left out. */
export function marketplaceListingsForProduct(productId: string): MarketplaceListing[] {
  return catalog.marketplaceListings
    .filter((listing) => listing.productId === productId)
    .sort((a, b) => MARKETPLACE_ORDER.indexOf(a.marketplace) - MARKETPLACE_ORDER.indexOf(b.marketplace));
}
