import Link from "next/link";
import { BuyerExampleCard, GuidanceLinks } from "./practice-guidance";
import { PageIntro } from "@/components/chrome";
import { catalog, vendorById } from "@/lib/catalog";
import type { DomainBuyerGuide as Guide } from "@/lib/data/domain-buyer-guides";
import { domainStatusLabel } from "@/lib/domain-evidence";
import { formatDate } from "@/lib/format";
import { initialLandscapeFilters, landscapeFilterUrl } from "@/lib/landscape-filters";
import type { Category, Domain, Product } from "@/lib/schema";
import { productDestination } from "@/lib/product-destination";

const textLink = "text-primary underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const panel = "min-w-0 rounded-xl border border-border bg-card p-4";
const anchor = "scroll-mt-24 focus-visible:outline-2 focus-visible:outline-ring";
const linkNames: Record<string, string> = {
  iast: "Interactive application testing (IAST)",
  sca: "Software composition analysis (SCA)",
  aspm: "Application security posture management (ASPM)",
  "waf-waap": "Web application and API protection (WAAP)",
};

function CategoryLinks({ categories }: { categories: Category[] }) {
  return <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
    {categories.map((category) => <li key={category.id}>
      <Link href={`/categories/${category.slug}`} className={`inline-flex min-h-11 items-center text-sm font-medium ${textLink}`}>
        {linkNames[category.id] ?? category.name}
      </Link>
    </li>)}
  </ul>;
}

export function DomainBuyerGuide({ domain, guide, categories, primaryProducts, claimCount }: {
  domain: Domain; guide: Guide; categories: Category[]; primaryProducts: Product[]; claimCount: number;
}) {
  const byId = new Map(categories.map((category) => [category.id, category]));
  const resolve = (ids: string[]) => ids.flatMap((id) => byId.get(id) ?? []);
  const placed = new Set([...guide.groups, ...guide.related].flatMap((group) => group.categoryIds));
  if (guide.evaluation) placed.add(guide.evaluation.categoryId);
  const additional = categories.filter((category) => !placed.has(category.id));
  const evaluation = guide.evaluation && byId.get(guide.evaluation.categoryId);
  const matches = catalog.products.filter((product) =>
    [...product.primaryCategoryIds, ...product.adjacentCategoryIds].some((id) => byId.has(id)),
  );
  const useCases = guide.useCaseIds.flatMap((id) => catalog.useCases.find((item) => item.id === id) ?? []);

  const sections = [
    ...(guide.startingExample ? [["Coverage", guide.startingExample.id]] : []),
    ["Categories", "study-categories"],
    ...(guide.examples?.length ? [["Examples", "study-examples"]] : []),
    ["Products", "study-products"], ["Use cases", "study-use-cases"], ["Standards", "study-guidance"],
    ["Related markets", "study-related"], ["Evidence", "study-evidence"],
  ];

  return <>
    <div id="study-question" tabIndex={-1} className={anchor}>
      <PageIntro title={domain.name} kicker={domainStatusLabel(domain.depth)} lede={guide.question} />
    </div>
    <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm leading-6">
      <div><dt className="inline font-semibold">Typical owner</dt>{" "}<dd className="inline">{domain.typicalOwner}</dd></div>
      <div><dt className="inline font-semibold">Budget</dt>{" "}<dd className="inline">{domain.budget}</dd></div>
    </dl>
    <p id="study-charter" tabIndex={-1} className={`mt-2 max-w-3xl text-sm leading-6 text-muted-foreground ${anchor}`}>{domain.charter}</p>

    <nav aria-label="On this page" className="mt-4 flex flex-wrap gap-x-5 border-y border-border lg:hidden">
      {sections.map(([label, id]) => (
        <a key={id} href={`#${id}`} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{label}</a>
      ))}
    </nav>
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div className="min-w-0 space-y-6">
        {guide.startingExample && <BuyerExampleCard example={guide.startingExample} heading="h2" />}
        <section aria-labelledby="study-categories">
          <h2 id="study-categories" tabIndex={-1} className={`text-2xl ${anchor}`}>Explore by buyer question</h2>
          <div className="mt-2 divide-y divide-border border-y border-border">
            {guide.groups.map((group) => <section key={group.title} className="py-4">
              <h3 className="text-xl">{group.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{group.question}</p>
              <CategoryLinks categories={resolve(group.categoryIds)} />
            </section>)}
            {additional.length > 0 && <section className="py-4"><h3 className="text-xl">More categories</h3><CategoryLinks categories={additional} /></section>}
          </div>
        </section>

        {guide.examples && <section aria-labelledby="study-examples">
          <h2 id="study-examples" tabIndex={-1} className={`text-2xl ${anchor}`}>{domain.name} in practice</h2>
          <div className="mt-3 grid gap-3">{guide.examples.map((example) => <BuyerExampleCard key={example.id} example={example} />)}</div>
        </section>}
      </div>

      <div className="grid gap-4">
        <section className={panel}>
          <h2 id="study-products" tabIndex={-1} className={`text-xl ${anchor}`}>Products and evidence</h2>
          <p className="mt-1 text-sm text-muted-foreground">Map as of {formatDate(catalog.asOf)}</p>
          <details className="mt-2">
            <summary className={`min-h-11 cursor-pointer py-3 text-sm font-medium ${textLink}`}>{primaryProducts.length} primary product placements</summary>
            {primaryProducts.length > 0 && <ul className="mb-3 max-h-72 overflow-y-auto border-l border-border pl-3">
              {primaryProducts.map((product) => <li key={product.id}><Link className={`inline-flex min-h-11 items-center text-sm ${textLink}`} href={productDestination(product, vendorById(product.vendorId)!.slug)}>{product.name}</Link></li>)}
            </ul>}
          </details>
          <Link className={`flex min-h-11 items-center text-sm ${textLink}`} href={landscapeFilterUrl({ ...initialLandscapeFilters, domain: domain.id })}>
            Browse {matches.length} primary or adjacent product matches
          </Link>
          <a className={`flex min-h-11 items-center text-sm ${textLink}`} href="#study-evidence">Inspect {claimCount} linked claims</a>
          {domain.id === "identity" && <Link href="/evidence-graph" className={`flex min-h-11 items-center text-sm ${textLink}`}>Open the identity, secrets and non-human identity evidence graph</Link>}
          {domain.id === "appsec" && <a href="#study-shortlist" className={`flex min-h-11 items-center text-sm ${textLink}`}>Explore the cloud and application security shortlist</a>}
        </section>
        {useCases.length > 0 && <section className={panel}>
          <h2 id="study-use-cases" tabIndex={-1} className={`text-xl ${anchor}`}>Use cases</h2>
          <ul className="mt-2">{useCases.map((item) => <li key={item.id}><Link href={`/use-cases/${item.slug}`} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{item.name}</Link></li>)}</ul>
        </section>}
        <section aria-labelledby="study-guidance" className={panel}>
          <h2 id="study-guidance" tabIndex={-1} className={`text-xl ${anchor}`}>Standards &amp; practices</h2>
          <div className="mt-3 text-sm leading-6"><GuidanceLinks links={guide.overviewGuidance} showScope /></div>
          <Link href="/standards" className={`mt-2 inline-flex min-h-11 items-center text-sm ${textLink}`}>Browse all standards and practices</Link>
        </section>
        <section className={panel}>
          <h2 id="study-related" tabIndex={-1} className={`text-xl ${anchor}`}>Related markets</h2>
          {guide.related.map((entry) => {
            const neighbor = catalog.domains.find((item) => item.id === entry.domainId);
            return neighbor && <div key={entry.domainId} className="mt-3 border-t border-border pt-1">
              <Link href={`/domains/${neighbor.slug}`} className={`inline-flex min-h-11 items-center font-semibold ${textLink}`}>{neighbor.name}</Link>
              <p className="text-sm leading-6 text-muted-foreground">{entry.reason}</p>
              <CategoryLinks categories={resolve(entry.categoryIds)} />
            </div>;
          })}
        </section>
        {evaluation && guide.evaluation && <section className="rounded-xl border border-border bg-accent p-4 text-accent-foreground">
          <h2 className="text-xl">Evaluation question</h2>
          <p className="mt-2 text-sm leading-6">{guide.evaluation.question}</p>
          <Link href={`/categories/${evaluation.slug}`} className={`mt-1 inline-flex min-h-11 items-center text-sm ${textLink}`}>{evaluation.name}</Link>
        </section>}
      </div>
    </div>
  </>;
}
