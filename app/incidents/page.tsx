import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { IncidentCardList } from "@/components/incident-card";
import { IncidentFeed, type CategoryVendors } from "@/components/incident-feed";
import { catalog, vendorById } from "@/lib/catalog";
import { incidentFeed } from "@/lib/incident-feed";
import { lensOptions } from "@/lib/incident-lenses";
import { patternLabel, shareableMethodsByIncident } from "@/lib/incident-patterns";

export const metadata = {
  title: "Incidents",
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/incidents/feed.xml", title: "stack atlas: security incidents" }],
      "application/json": [{ url: "/incidents.json", title: "stack atlas incident feed (JSON)" }],
    },
  },
};

const feedLinkClass =
  "inline-flex min-h-11 items-center rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function IncidentsPage() {
  const linkedCategoryIds = new Set(incidentFeed.flatMap((item) => item.categoryLinks.map((link) => link.categoryId)));
  const categories = catalog.categories
    .filter((category) => linkedCategoryIds.has(category.id))
    .map((category) => ({ id: category.id, label: category.name }));
  const lenses = lensOptions(incidentFeed);
  // "How the attacker worked" comes only from reviewed, verified pattern entries.
  const methodsByIncident = shareableMethodsByIncident();
  const feed = incidentFeed.map((item) => ({ ...item, methods: methodsByIncident.get(item.incident.id) ?? [] }));
  const methodLabels = Object.fromEntries(
    [...new Set(feed.flatMap((item) => item.methods))].map((id) => [id, patternLabel(id)]),
  );
  const vendorsByCategory: Record<string, CategoryVendors> = {};
  for (const category of catalog.categories.filter((item) => linkedCategoryIds.has(item.id))) {
    const vendorIds = [
      ...new Set(catalog.products.filter((product) => product.primaryCategoryIds.includes(category.id)).map((product) => product.vendorId)),
    ];
    const vendors = vendorIds.flatMap((id) => {
      const vendor = vendorById(id);
      return vendor ? [{ name: vendor.name, href: `/vendors/${vendor.slug}` }] : [];
    });
    if (vendors.length) {
      vendorsByCategory[category.id] = {
        label: category.name,
        href: `/categories/${category.slug}#category-products`,
        total: vendors.length,
        vendors: vendors.slice(0, 6),
      };
    }
  }
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }]} current="Incidents" />
      <PageIntro
        kicker="Security incidents"
        title="Incidents"
        lede="Publicly reported incidents that passed editorial review. Each one cites its sources, and gaps stay labeled Unknown. Candidate incidents still under review are not shown."
      />
      <p className="mt-3 flex flex-wrap items-center gap-x-5 text-sm">
        <span className="text-muted-foreground">Follow new incidents:</span>
        <a href="/incidents/feed.xml" className={feedLinkClass}>
          RSS feed
        </a>
        <a href="/incidents.json" className={feedLinkClass}>
          JSON
        </a>
      </p>
      {/* The fallback is the full, unfiltered list so the first paint and no-JS readers get every card. */}
      <Suspense fallback={<div className="mt-8"><IncidentCardList items={incidentFeed} /></div>}>
        <IncidentFeed
          feed={feed}
          lenses={lenses}
          categories={categories}
          vendorsByCategory={vendorsByCategory}
          methodLabels={methodLabels}
        />
      </Suspense>
    </main>
  );
}
