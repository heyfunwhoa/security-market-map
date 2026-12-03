import { catalog } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { gitguardianRoadmap, roadmapStatuses, type RoadmapStatus } from "@/lib/data/gitguardian-roadmap";

const statusNote: Record<RoadmapStatus, string> = {
  Ongoing: "GitGuardian says these are being built now.",
  Next: "Planned next.",
  "Under consideration": "Not committed and not dated.",
  Released: "Listed as released on the roadmap. Confirm the date and plan in the SaaS changelog before treating one as a change.",
};

export function GitGuardianRoadmapWatch() {
  const source = catalog.sources.find((s) => s.id === gitguardianRoadmap.sourceId);
  if (!source) return null;
  const { totals, items, checkedAt } = gitguardianRoadmap;
  return (
    <section aria-labelledby="roadmap" className="mt-8">
      <h2 id="roadmap" className="text-2xl">What GitGuardian says is coming</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
        These are vendor-stated plans, not capabilities. GitGuardian says roadmap items can change or slip. We kept the ones that change a buyer question on this
        profile, out of {totals.ongoing} ongoing, {totals.next} next, {totals.underConsideration} under consideration and {totals.released} released items.
        Plans for detectors and scanning sources are tracked in Secret Scanning Atlas.
      </p>
      <div className="mt-4 divide-y rounded-xl border border-border bg-card px-4">
        {roadmapStatuses.map((status) => {
          const group = items.filter((item) => item.status === status);
          if (group.length === 0) return null;
          return (
            <details key={status}>
              <summary className="min-h-11 cursor-pointer py-3 font-semibold focus-visible:outline-2 focus-visible:outline-ring">
                {status} ({group.length})
              </summary>
              <p className="text-sm text-muted-foreground">{statusNote[status]}</p>
              <dl className="space-y-4 py-4">
                {group.map((item) => (
                  <div key={item.id} className="sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold">{item.title}</dt>
                    <dd className="text-sm leading-6">
                      <p>{item.summary}</p>
                      <p className="mt-1 text-muted-foreground">
                        {[item.area, item.target ?? "No date shown"].filter(Boolean).join(" · ")}. {item.buyerNote}
                      </p>
                      {item.owner === "secret-scanning-atlas" && (
                        <a className="inline-flex min-h-11 items-center text-primary underline underline-offset-4" href="https://detector-coverage-atlas.vercel.app/gitguardian">
                          Track in Secret Scanning Atlas
                        </a>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </details>
          );
        })}
      </div>
      <a href={source.url} className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
        GitGuardian roadmap · checked {formatDate(checkedAt)}
      </a>
    </section>
  );
}
