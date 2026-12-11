import type { ReactNode } from "react";
import Link from "next/link";
import { Banknote, Building2, CalendarDays, Clock, Globe, MapPin, Tag, type LucideIcon } from "lucide-react";
import type { Category, Source, Vendor } from "@/lib/schema";
import { formatDate } from "@/lib/format";

const FACT_ICONS: Record<string, LucideIcon> = { Headquarters: MapPin, Founded: CalendarDays, Ownership: Building2, Funding: Banknote };

function Term({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      {children}
    </dt>
  );
}

/** How strong a fact's source is, in plain words. Neutral styling: colour on this site means trust, and these are source types. */
export function factSourceKind(source: Source | undefined): string {
  if (!source) return "No source";
  switch (source.sourceType) {
    case "vendor_marketing":
    case "official_docs":
    case "press_release":
    case "customer_story":
      return "Vendor source";
    case "news":
      return "News report";
    case "analyst":
      return "Analyst";
    case "review":
      return "Directory";
    default:
      return "Source";
  }
}

/**
 * Company facts as a scannable list, each with the source it came from. Facts are only shown when the record
 * has them; missing facts stay in Open questions instead of appearing as blanks here.
 */
export function VendorAtAGlance({
  vendor,
  categories,
  sourceFor,
  lastChecked,
}: {
  vendor: Vendor;
  categories: Category[];
  sourceFor: (id: string) => Source | undefined;
  lastChecked: string | null;
}) {
  const primary = categories.filter((category) => vendor.primaryCategoryIds.includes(category.id));
  const facts = vendor.facts ?? [];
  return (
    <section id="at-a-glance" tabIndex={-1} aria-labelledby="at-a-glance-heading" className="vp-section mt-6 scroll-mt-24 rounded-xl border border-border bg-card p-4">
      <h2 id="at-a-glance-heading" className="text-lg font-semibold">At a glance</h2>
      <dl className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map((fact) => {
          const source = sourceFor(fact.sourceId);
          return (
            <div key={`${fact.label}-${fact.value}`} className="min-w-0">
              <Term icon={FACT_ICONS[fact.label] ?? Tag}>{fact.label}</Term>
              <dd className="mt-1 text-sm leading-6 break-words">{fact.value}</dd>
              <dd className="text-xs text-muted-foreground">
                {source ? (
                  <a data-atlas-citation
                    href={source.url}
                    className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:min-h-0"
                  >
                    {factSourceKind(source)}
                    <span className="sr-only">: {source.title}</span>
                  </a>
                ) : (
                  "No source"
                )}
              </dd>
            </div>
          );
        })}
        <div className="min-w-0">
          <Term icon={Globe}>Website</Term>
          <dd className="mt-1 text-sm leading-6 break-all">
            <a href={vendor.website} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 sm:min-h-0">
              {vendor.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
            </a>
          </dd>
        </div>
        {primary.length > 0 ? (
          <div className="min-w-0">
            <Term icon={Tag}>{primary.length > 1 ? "Categories" : "Category"}</Term>
            <dd className="mt-1 text-sm leading-6">
              {primary.map((category, index) => (
                <span key={category.id}>
                  {index ? ", " : null}
                  <Link href={`/categories/${category.slug}`} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 sm:min-h-0">
                    {category.name}
                  </Link>
                </span>
              ))}
            </dd>
          </div>
        ) : null}
        {lastChecked ? (
          <div className="min-w-0">
            <Term icon={Clock}>Last checked</Term>
            <dd className="mt-1 text-sm leading-6">{formatDate(lastChecked)}</dd>
          </div>
        ) : null}
      </dl>
      {facts.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">No company facts with a source yet. See open questions below.</p>
      ) : null}
    </section>
  );
}
