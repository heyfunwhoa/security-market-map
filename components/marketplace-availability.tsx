import {
  LISTING_STATUS_LABELS,
  MARKETPLACE_NAMES,
  marketplaceListingsForProduct,
} from "@/lib/marketplace";

const LINK =
  "inline-flex min-h-11 items-center text-primary underline underline-offset-4 [overflow-wrap:anywhere]";

/** Where a buyer can procure the product through a cloud marketplace. Renders nothing when unchecked. */
export function MarketplaceAvailability({ productId }: { productId: string }) {
  const listings = marketplaceListingsForProduct(productId);
  if (!listings.length) return null;
  const checked = listings.map((listing) => listing.checkedAt).sort().at(-1);
  return (
    <>
      <h3 className="mt-4 font-semibold">Cloud marketplaces</h3>
      <ul className="mt-2 grid gap-1 text-sm leading-6">
        {listings.map((listing) => (
          <li key={listing.id} className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-medium">{MARKETPLACE_NAMES[listing.marketplace]}:</span>
            {listing.listingUrl ? (
              <a href={listing.listingUrl} className={LINK}>
                {LISTING_STATUS_LABELS[listing.status]}
                {listing.status === "vendor_listed" ? ` (${listing.listingTitle})` : ""}
              </a>
            ) : (
              <span className="text-muted-foreground">{LISTING_STATUS_LABELS[listing.status]}</span>
            )}
            {listing.note ? <span className="text-muted-foreground">{listing.note}</span> : null}
          </li>
        ))}
      </ul>
      <p className="mt-1 text-xs text-muted-foreground">
        Checked in each marketplace&apos;s own search on {checked}. &quot;Not found&quot; means no matching
        listing appeared then, not that the product can&apos;t be bought that way. Listing prices, when
        published, are under Pricing.
      </p>
    </>
  );
}
