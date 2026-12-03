import { catalog } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { gitguardianRoadmap, roadmapLanes, type RoadmapStatus } from "@/lib/data/gitguardian-roadmap";
import { Badge } from "@/components/ui/badge";
import { Timeline, TimelineContent, TimelineHeading, TimelineItem } from "@/components/ui/timeline";

/* Status is always written out; the badge style only reinforces it. */
const statusBadge: Record<RoadmapStatus, "default" | "secondary" | "outline"> = {
  Released: "default",
  Ongoing: "secondary",
  Next: "outline",
  "Under consideration": "outline",
};

export function GitGuardianRoadmapWatch() {
  const source = catalog.sources.find((s) => s.id === gitguardianRoadmap.sourceId);
  if (!source) return null;
  const { totals, items, checkedAt } = gitguardianRoadmap;
  const lanes = roadmapLanes(items, checkedAt);
  return (
    <section aria-labelledby="roadmap" className="mt-8">
      <h2 id="roadmap" className="text-2xl">What GitGuardian says is coming</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
        These are vendor-stated plans, not capabilities. GitGuardian says roadmap items can change or slip. We kept the ones that change a buyer question on this
        profile, out of {totals.ongoing} ongoing, {totals.next} next, {totals.underConsideration} under consideration and {totals.released} released items.
        Each item sits at its target quarter. Items listed as released still need a dated changelog entry before they count as a change.
      </p>
      <Timeline orientation="responsive" className="mt-6" aria-label="GitGuardian roadmap by target quarter">
        {lanes.map((lane, index) => (
          <TimelineItem key={lane.key} state={lane.state} last={index === lanes.length - 1}>
            <TimelineHeading>
              {lane.label}
              {lane.state === "current" && <span className="ml-2 text-sm font-normal text-muted-foreground">Now · as of {formatDate(checkedAt)}</span>}
              {lane.state === "undated" && <span className="ml-2 text-sm font-normal text-muted-foreground">Not dated or not committed</span>}
            </TimelineHeading>
            <TimelineContent>
              <ul className="space-y-4">
                {lane.items.map((item) => (
                  <li key={item.id} className="rounded-lg border border-border bg-card p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={statusBadge[item.status]}>{item.status}</Badge>
                      <span className="font-semibold">{item.title}</span>
                    </div>
                    <p className="mt-1">{item.summary}</p>
                    <p className="mt-1 text-muted-foreground">
                      {[item.area, item.target && item.target !== lane.label ? `Target ${item.target}` : null].filter(Boolean).join(" · ")}
                      {item.area || (item.target && item.target !== lane.label) ? ". " : ""}
                      {item.buyerNote}
                    </p>
                    {item.owner === "secret-scanning-atlas" && (
                      <a
                        className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                        href="https://detector-coverage-atlas.vercel.app/gitguardian"
                      >
                        Track in Secret Scanning Atlas
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
      <a href={source.url} className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
        GitGuardian roadmap · checked {formatDate(checkedAt)}
      </a>
    </section>
  );
}
