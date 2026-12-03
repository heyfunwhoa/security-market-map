import { catalog } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { gitguardianRoadmap, roadmapLanes } from "@/lib/data/gitguardian-roadmap";
import { RoadmapTimeline } from "@/components/roadmap-timeline";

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
        Each item sits at its target quarter. Filter by status or area. Items listed as released still need a dated changelog entry before they count as a change.
      </p>
      <RoadmapTimeline lanes={lanes} asOfLabel={formatDate(checkedAt)} atlasUrl="https://detector-coverage-atlas.vercel.app/gitguardian" />
      <a href={source.url} className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
        GitGuardian roadmap · checked {formatDate(checkedAt)}
      </a>
    </section>
  );
}
