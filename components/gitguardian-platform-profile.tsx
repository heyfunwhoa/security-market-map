import Link from "next/link";
import { GitGuardianSourceTable } from "./gitguardian-source-table";
import { gitguardianGuides, guideIndex } from "@/lib/gitguardian-source-guides";
import { gitguardianProfileSections } from "@/lib/data/gitguardian-profile";
import { catalog } from "@/lib/catalog";
import { formatDate } from "@/lib/format";

export function GitGuardianPlatformProfile() {
  const sample = ["connected-docker-hub", "public-docker-hub", "public-github-commits", "public-github-gists", "inventory-aws-secrets-manager"];
  const rows = sample.flatMap((slug) => gitguardianGuides.filter((guide) => guide.slug === slug));
  return (
    <section aria-labelledby="platform-coverage" className="mt-8">
      <h2 id="platform-coverage" className="text-2xl">Where GitGuardian looks</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
        Start with where a credential lives. A connected repository, a public leak and a credential stored in a vault each lead to a different investigation.
        These are vendor-documented capabilities. Select an area to see the scan modes, limits and supporting guides.
      </p>
      <GitGuardianSourceTable caption="GitGuardian source coverage examples" rows={rows}/>
      <Link className="my-2 inline-flex min-h-11 items-center font-semibold text-primary underline" href={guideIndex}>Browse all {gitguardianGuides.length} GitGuardian source guides</Link>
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
                        <a href={claim.sourceUrl} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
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
        <a className="inline-flex min-h-11 items-center text-primary underline" href="https://detector-coverage-atlas.vercel.app/gitguardian">Compare detector coverage</a>
        <Link className="inline-flex min-h-11 items-center text-primary underline" href="/products/gitguardian-developer-endpoint">Explore endpoint protection</Link>
        <a className="inline-flex min-h-11 items-center text-primary underline" href="#change-log">What changed</a>
      </nav>
    </section>
  );
}
