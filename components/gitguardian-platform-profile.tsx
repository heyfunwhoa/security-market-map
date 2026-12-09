import Link from "next/link";
import { gitguardianGuides, guideIndex } from "@/lib/gitguardian-source-guides";
import { gitguardianBuyerQuestions, gitguardianProfileSections } from "@/lib/data/gitguardian-profile";
import { catalog, sourceById } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { productDetailUrl } from "@/lib/landscape-filters";

export function GitGuardianBuyerQuestions() {
  return (
    <section className="mt-8" aria-labelledby="gitguardian-pilot">
      <h2 id="gitguardian-pilot" className="text-2xl">What would GitGuardian add to our GitLab workflow?</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6">
        Use these questions to evaluate a pilot. The sources describe product behavior. Results for your team stay unknown until you collect the evidence.
      </p>
      <div className="mt-4 divide-y rounded-xl border border-border bg-card px-4">
        {gitguardianBuyerQuestions.map((item) => (
          <details key={item.id} id={item.id} open={item.id === "historical-token"} className="scroll-mt-24">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold focus-visible:outline-2 focus-visible:outline-ring">{item.question}</summary>
            <div className="max-w-3xl space-y-2 pb-4 text-sm leading-6">
              <p><strong>Evidence to request</strong> · {item.proof}</p>
              <p><strong>Who to ask</strong> · {item.owner}</p>
              <ul aria-label="Vendor documentation" className="space-y-2 border-l-2 border-border pl-3 text-muted-foreground">
                {item.claimIds.map((id) => {
                  const claim = catalog.claims.find((entry) => entry.id === id && entry.verificationStatus !== "superseded");
                  if (!claim) return <li key={id}>Source needs review.</li>;
                  return (
                    <li key={id}>
                      <p>{claim.statement}</p>
                      <a data-atlas-citation className="inline-flex min-h-11 items-center text-primary underline underline-offset-4" href={claim.sourceUrl}>
                        {sourceById(claim.sourceId)?.title ?? "GitGuardian documentation"} · checked {formatDate(claim.lastCheckedAt)}
                      </a>
                    </li>
                  );
                })}
              </ul>
              {item.guideSlug && <Link className="inline-flex min-h-11 items-center text-primary underline" href={`${guideIndex}/${item.guideSlug}`}>{item.guideLabel}</Link>}
            </div>
          </details>
        ))}
      </div>
      <nav aria-label="Related pilot evidence" className="mt-2 flex flex-wrap gap-x-6 text-sm">
        <Link className="inline-flex min-h-11 items-center text-primary underline" href={productDetailUrl("gitlab", "gitlab-secrets")}>Review GitLab native Secret Detection</Link>
        <a className="inline-flex min-h-11 items-center text-primary underline" href="#customer-stories">Read the Orange Business and Inhabit accounts</a>
      </nav>
    </section>
  );
}

export function GitGuardianPlatformProfile() {
  return (
    <section aria-labelledby="platform-coverage" className="mt-8">
      <h2 id="platform-coverage" className="text-2xl">Where GitGuardian looks</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
        Start with where a credential lives. A connected repository, a public leak and a credential stored in a vault each lead to a different investigation.
        These are vendor-documented capabilities. Select an area to see the scan modes, limits and supporting guides.
      </p>
      <nav aria-label="GitGuardian coverage guides" className="my-2 flex flex-wrap gap-x-6 text-sm font-medium text-primary underline">
        <a className="inline-flex min-h-11 items-center" href="https://secrets.kristenaing.com/connectors/compare">Compare scanning sources with TruffleHog (reviewer access)</a>
        <Link className="inline-flex min-h-11 items-center" href={guideIndex}>Browse {gitguardianGuides.length} identity and credential inventory guides</Link>
      </nav>
      <div className="mt-4 divide-y rounded-xl border border-border bg-card px-4">
        {gitguardianProfileSections.map((section) => (
          <details key={section.title}>
            <summary className="min-h-11 cursor-pointer py-3 font-semibold focus-visible:outline-2 focus-visible:outline-ring">{section.title}</summary>
            <dl className="space-y-4 pb-5">
              {section.rows.map(({ label, claimId }) => {
                const claim = catalog.claims.find((item) => item.id === claimId && item.verificationStatus !== "superseded");
                return (
                  <div key={claimId} className="sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold">{label}</dt>
                    <dd className="text-sm leading-6">
                      {claim ? <>
                        <p>{claim.statement}</p>
                        {claim.notes && <p className="mt-1 text-muted-foreground">{claim.notes}</p>}
                        <a data-atlas-citation href={claim.sourceUrl} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
                          {label} guide · checked {formatDate(claim.lastCheckedAt)}
                        </a>
                      </> : "Coverage needs review."}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </details>
        ))}
      </div>
      <nav aria-label="More GitGuardian research" className="mt-2 flex flex-wrap gap-x-6 text-sm">
        <a className="inline-flex min-h-11 items-center text-primary underline" href="https://secrets.kristenaing.com/gitguardian">Compare detector coverage</a>
        <Link className="inline-flex min-h-11 items-center text-primary underline" href="/products/gitguardian-developer-endpoint">Explore endpoint protection</Link>
        <a className="inline-flex min-h-11 items-center text-primary underline" href="#change-log">What changed</a>
        <a className="inline-flex min-h-11 items-center text-primary underline" href="#roadmap">What is planned</a>
      </nav>
    </section>
  );
}
