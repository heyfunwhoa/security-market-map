import { CopyTalkTrack } from "@/components/copy-talk-track";
import { PageJourney } from "@/components/page-journey";
import Link from "next/link";
import { appsecSsdlcPath } from "@/lib/data/appsec-ssdlc";
import { checkoutReleasePath } from "@/lib/data/appsec-checkout";
import { appsecExamplesPath } from "@/lib/data/appsec-examples";
import { AppsecWorkflowPicker } from "./appsec-workflow-picker";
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

  const productsPanel = <section className={panel}>
    <h2 id="study-products" tabIndex={-1} className={`text-xl ${anchor}`}>{domain.id === "appsec" ? "Explore products" : "Products and evidence"}</h2>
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
  </section>;
  const useCasesPanel = useCases.length > 0 && <section className={panel}>
    <h2 id="study-use-cases" tabIndex={-1} className={`text-xl ${anchor}`}>Use cases</h2>
    <ul className="mt-2">{useCases.map((item) => <li key={item.id}><Link href={`/use-cases/${item.slug}`} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{item.name}</Link></li>)}</ul>
  </section>;
  const guidancePanel = <section aria-labelledby="study-guidance" className={panel}>
    <h2 id="study-guidance" tabIndex={-1} className={`text-xl ${anchor}`}>Standards &amp; practices</h2>
    <div className="mt-3 text-sm leading-6"><GuidanceLinks links={guide.overviewGuidance} showScope /></div>
    <Link href="/standards" className={`mt-2 inline-flex min-h-11 items-center text-sm ${textLink}`}>Browse all standards and practices</Link>
  </section>;
  const relatedPanel = <section className={panel}>
    <h2 id="study-related" tabIndex={-1} className={`text-xl ${anchor}`}>Related markets</h2>
    {guide.related.map((entry) => {
      const neighbor = catalog.domains.find((item) => item.id === entry.domainId);
      return neighbor && <div key={entry.domainId} className="mt-3 border-t border-border pt-1">
        <Link href={`/domains/${neighbor.slug}`} className={`inline-flex min-h-11 items-center font-semibold ${textLink}`}>{neighbor.name}</Link>
        <p className="text-sm leading-6 text-muted-foreground">{entry.reason}</p>
        <CategoryLinks categories={resolve(entry.categoryIds)} />
      </div>;
    })}
    {domain.id === "appsec" && <ul className="mt-3 flex flex-wrap gap-x-4 border-t border-border">
      {catalog.domains.filter((item) => domain.neighborIds.includes(item.id) && !guide.related.some((entry) => entry.domainId === item.id)).map((item) =>
        <li key={item.id}><Link href={`/domains/${item.slug}`} className={`inline-flex min-h-11 items-center text-sm ${textLink}`}>{item.name}</Link></li>)}
    </ul>}
  </section>;
  const evaluationPanel = evaluation && guide.evaluation && <section className="rounded-xl border border-border bg-accent p-4 text-accent-foreground">
    <h2 className="text-xl">Evaluation question</h2>
    <p className="mt-2 text-sm leading-6">{guide.evaluation.question}</p>
    <Link href={`/categories/${evaluation.slug}`} className={`mt-1 inline-flex min-h-11 items-center text-sm ${textLink}`}>{evaluation.name}</Link>
  </section>;

  if (domain.id === "appsec" && guide.startingExample) {
    const workflows = guide.groups.map((group) => ({
      id: group.workflowId!, title: group.title,
      exampleIds: (group.examples ?? []).map((example) => example.id),
      panel: <>
        <h3 className="text-2xl sm:text-3xl">{group.title}</h3>
        <p className="mt-2 max-w-prose text-base leading-6 text-muted-foreground">{group.question}</p>
        <h4 className="mt-5 text-sm font-semibold">{group.examples?.length === 1 ? "Worked example" : "Worked examples"}</h4>
        <div className="mt-1 text-sm leading-6">{group.examples?.map((example, index) =>
          <BuyerExampleCard key={example.id} example={example} variant={index === 0 ? "lead" : "compact"} />,
        )}</div>
        <h4 className="mt-6 text-sm font-semibold">Tool categories</h4>
        <CategoryLinks categories={resolve(group.categoryIds)} />
        {group.categoryIds.includes("aspm") && evaluation && guide.evaluation && <aside className="mt-4 border-t border-border pt-3 text-sm leading-6">
          <p>{guide.evaluation.question}</p><Link className={textLink} href={`/categories/${evaluation.slug}`}>{evaluation.name}</Link>
        </aside>}
      </>,
    }));
    return <>
      <div className="appsec-hero">
        <div>
          <h1 id="study-question" tabIndex={-1} className="font-heading text-4xl tracking-tight sm:text-5xl">{domain.name}</h1>
          <p id="study-charter" tabIndex={-1} className="mt-3 max-w-prose text-lg leading-7">{domain.charter}</p>
          <p className="mt-2 max-w-prose leading-6 text-muted-foreground">A signed-in customer should be able to read their own invoice. AppSec helps the team design that rule, test that another customer is denied access, and verify the fix if the rule fails.</p>
          <details className="mt-2 text-sm leading-6">
            <summary className={`w-fit min-h-11 cursor-pointer py-2.5 ${textLink}`}>Ownership and budget</summary>
            <dl className="space-y-1"><div><dt className="font-semibold">Typical owner</dt><dd>{domain.typicalOwner}</dd></div>
              <div><dt className="font-semibold">Budget</dt><dd>{domain.budget}</dd></div></dl>
          </details>
        </div>
        <BuyerExampleCard example={guide.startingExample} heading="h2" />
      </div>
      <PageJourney steps={[
        { href: "#study-categories", title: "What are you trying to do?", description: "Pick a workflow and see worked examples and tool categories." },
        { href: "#study-products", title: "See products and guidance", description: "Products, use cases and the standards behind them." },
        { href: "#study-evidence", title: "Check the evidence", description: "Inspect attributed claims and what is still Unknown." },
      ]} back={{ href: "/domains", label: "Broaden to all domains" }} />
      <p className="mt-3 flex flex-wrap gap-x-5 text-sm">
        <Link className={`${textLink} inline-flex min-h-11 items-center`} href={appsecExamplesPath}>Example library</Link>
        <Link className={`${textLink} inline-flex min-h-11 items-center`} href={checkoutReleasePath}>Checkout release</Link>
        <Link className={`${textLink} inline-flex min-h-11 items-center`} href={appsecSsdlcPath}>Secure development crosswalk</Link>
      </p>
      <div className="mt-1"><CopyTalkTrack label="Copy link to this page" copiedMessage="Link copied. Paste it to your SE or into call notes." /></div>
      <section aria-labelledby="study-categories" className="mt-6 sm:mt-9">
        <div id="study-examples" tabIndex={-1} className={anchor}>
          <h2 id="study-categories" tabIndex={-1} className={`text-2xl sm:text-3xl ${anchor}`}>What are you trying to do?</h2>
        </div>
        <AppsecWorkflowPicker workflows={workflows} />
        <Link className={`${textLink} mt-3 inline-flex min-h-11 items-center text-sm font-semibold`} href={appsecExamplesPath}>Browse all AppSec worked examples</Link>
        {additional.length > 0 && <section className="mt-4"><h3 className="text-xl">More categories</h3><CategoryLinks categories={additional} /></section>}
      </section>
      <div className="mt-8 grid items-start gap-4 sm:grid-cols-2">{productsPanel}{useCasesPanel}</div>
      <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">{guidancePanel}{relatedPanel}</div>
    </>;
  }
  return <>
    <div id="study-question" tabIndex={-1} className={anchor}>
      <PageIntro title={domain.name} kicker={domainStatusLabel(domain.depth)} lede={guide.question} />
    </div>
    <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm leading-6">
      <div><dt className="inline font-semibold">Typical owner</dt>{" "}<dd className="inline">{domain.typicalOwner}</dd></div>
      <div><dt className="inline font-semibold">Budget</dt>{" "}<dd className="inline">{domain.budget}</dd></div>
    </dl>
    <p id="study-charter" tabIndex={-1} className={`mt-2 max-w-3xl text-sm leading-6 text-muted-foreground ${anchor}`}>{domain.charter}</p>

    <PageJourney steps={[
      { href: "#study-categories", title: "Explore by buyer question", description: "Pick the job the buyer is trying to do, then open its categories." },
      { href: "#study-products", title: "See products and evidence", description: "Products placed in this domain and the claims behind them." },
      { href: "#study-evidence", title: "Check the evidence", description: "Inspect attributed claims and what is still Unknown." },
    ]} back={{ href: "/domains", label: "Broaden to all domains" }} />
    <div className="mt-3"><CopyTalkTrack label="Copy link to this page" copiedMessage="Link copied. Paste it to your SE or into call notes." /></div>
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div className="min-w-0 space-y-6">
        {guide.startingExample && <BuyerExampleCard example={guide.startingExample} heading="h2" />}
        <section aria-labelledby="study-categories">
          <h2 id="study-categories" tabIndex={-1} className={`text-2xl ${anchor}`}>Explore by buyer question</h2>
          <div className="mt-2 divide-y divide-border border-y border-border">
            {guide.groups.map((group) => <section key={group.title} id={group.workflowId} tabIndex={-1} className={`py-4 ${anchor}`}>
              <h3 className="text-xl">{group.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{group.question}</p>
              <CategoryLinks categories={resolve(group.categoryIds)} />
            </section>)}
            {additional.length > 0 && <section className="py-4"><h3 className="text-xl">More categories</h3><CategoryLinks categories={additional} /></section>}
          </div>
        </section>
      </div>

      <div className="grid gap-4">{productsPanel}{useCasesPanel}{guidancePanel}{relatedPanel}{evaluationPanel}</div>
    </div>
  </>;
}
