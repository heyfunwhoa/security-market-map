import Link from "next/link";
import { StatusPill } from "@/components/chrome";
import { catalog, vendorById } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { productDestination } from "@/lib/product-destination";
import type { Category, Product } from "@/lib/schema";

/** Same order as the Landscape availability sort: documented first, Unknown last. */
const AVAILABILITY_ORDER = ["generally_available", "limited", "announced", "legacy_name", "unknown"];

export function sortByAvailability(products: Product[]): Product[] {
  const rank = (product: Product) => {
    const index = AVAILABILITY_ORDER.indexOf(product.availability);
    return index === -1 ? AVAILABILITY_ORDER.length : index;
  };
  return [...products].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

/**
 * Products placed in a domain, with company, main category in this domain, and availability as recorded.
 * Folded by default so long domains stay short. Availability is what a source documents, not a test.
 */
export function DomainProductTable({ products, categories, className = "mt-3", compact = false }: { products: Product[]; categories: Category[]; className?: string; /** Narrow side panels: category goes under the product name at every width. */ compact?: boolean }) {
  const wide = compact ? "hidden" : "hidden sm:table-cell";
  const under = compact ? "block text-xs text-muted-foreground" : "block text-xs text-muted-foreground sm:hidden";
  if (products.length === 0) return null;
  const byId = new Map(categories.map((category) => [category.id, category]));
  const documented = products.filter((product) => product.availability === "generally_available").length;
  const rows = sortByAvailability(products);
  return (
    <details className={`${className} rounded-xl border border-border bg-card p-3`}>
      <summary className="min-h-11 cursor-pointer py-2.5 text-sm font-medium text-primary focus-visible:outline-2 focus-visible:outline-ring">
        Show all {products.length} products ({documented} documented as available)
      </summary>
      <p className="mt-1 text-xs text-muted-foreground">Availability as of {formatDate(catalog.asOf)}, from the cited source. Not a test. Documented first, Unknown last.</p>
      <div className="mt-2 max-h-[32rem] overflow-auto">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">Products in this domain with their company, category and availability</caption>
          <thead className="sticky top-0 bg-card">
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th scope="col" className="py-2 pr-3 font-medium">Product</th>
              <th scope="col" className={`${wide} py-2 pr-3 font-medium`}>Category</th>
              <th scope="col" className="py-2 font-medium">Availability</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((product) => {
              const vendor = vendorById(product.vendorId);
              const category = product.primaryCategoryIds.map((id) => byId.get(id)).find(Boolean);
              return (
                <tr key={product.id} className="border-b border-border align-top">
                  <td className="py-2 pr-3">
                    {vendor ? (
                      <Link href={productDestination(product, vendor.slug)} className="font-medium text-primary underline-offset-4 hover:underline">{product.name}</Link>
                    ) : (
                      <span className="font-medium">{product.name}</span>
                    )}
                    {vendor && vendor.name !== product.name ? <span className="block text-xs text-muted-foreground">{vendor.name}</span> : null}
                    {category ? <span className={under}>{category.name}</span> : null}
                  </td>
                  <td className={`${wide} py-2 pr-3 text-muted-foreground`}>{category?.name ?? "—"}</td>
                  <td className="py-2"><StatusPill status={product.availability} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </details>
  );
}
