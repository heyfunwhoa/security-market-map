import { catalog } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { roadmapLanes, roadmapStages } from "@/lib/vendor-roadmaps";
import { describeTiming, diffIsEmpty, type RoadmapDiff } from "@/lib/roadmap-diff";
import { getVendorRoadmap, latestRoadmapDiff, roadmapItemChanges } from "@/lib/data/roadmaps";
import { RoadmapTimeline } from "@/components/roadmap-timeline";

/* "What changed since the last snapshot", across the vendor's whole roadmap, not only the curated items. */
function SinceLastCheck({ diff }: { diff: RoadmapDiff }) {
  if (diffIsEmpty(diff)) {
    return <p className="mt-3 text-sm text-muted-foreground">No changes since {formatDate(diff.from)}.</p>;
  }
  const groups = [
    { title: "Moved", rows: diff.moved.map((m) => `${m.item.title}: ${m.fromStatus} → ${m.toStatus}`) },
    { title: "Timing changed", rows: diff.retimed.map((r) => `${r.item.title}: ${r.fromTarget ?? "no date"} → ${r.toTarget ?? "no date"} (${describeTiming(r.change)})`) },
    { title: "New", rows: diff.added.map((i) => `${i.title} (${i.vendorStatus})`) },
    { title: "No longer listed", rows: diff.removed.map((i) => `${i.title} (was ${i.vendorStatus})`) },
  ].filter((g) => g.rows.length);
  return (
    <details className="mt-4 rounded-xl border border-border bg-card px-4">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold focus-visible:outline-2 focus-visible:outline-ring">
        Since {formatDate(diff.from)}: {groups.map((g) => `${g.rows.length} ${g.title.toLowerCase()}`).join(" · ")}
      </summary>
      <div className="grid gap-4 pb-4 sm:grid-cols-2">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="text-sm font-semibold">{g.title}</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6">
              {g.rows.map((row) => <li key={row}>{row}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

export function VendorRoadmap({ vendorId, vendorName }: { vendorId: string; vendorName: string }) {
  const roadmap = getVendorRoadmap(vendorId);
  const source = roadmap && catalog.sources.find((s) => s.id === roadmap.sourceId);
  if (!roadmap || !source) return null;
  const diff = latestRoadmapDiff(vendorId);
  const totals = roadmapStages
    .filter((stage) => roadmap.totals[stage] && roadmap.stageLabels[stage])
    .map((stage) => `${roadmap.totals[stage]} ${roadmap.stageLabels[stage]!.toLowerCase()}`);
  return (
    <section aria-labelledby="roadmap" className="mt-8">
      <h2 id="roadmap" className="text-2xl">What {vendorName} says is coming</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
        These are vendor-stated plans, not capabilities, and the vendor can change or delay them. We kept the ones that change a buyer question on this profile
        {totals.length ? `, out of ${totals.join(", ")} items` : ""}. Each item sits at its target quarter. Items listed as released still need a dated
        changelog entry before they count as a change. {roadmap.note}
      </p>
      {diff && <SinceLastCheck diff={diff} />}
      <RoadmapTimeline
        lanes={roadmapLanes(roadmap.items, roadmap.checkedAt)}
        stageLabels={roadmap.stageLabels}
        asOfLabel={formatDate(roadmap.checkedAt)}
        changes={roadmapItemChanges(roadmap, diff)}
        label={`${vendorName} roadmap by target quarter`}
      />
      <a data-atlas-citation href={source.url} className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
        {vendorName} roadmap · checked {formatDate(roadmap.checkedAt)}
      </a>
    </section>
  );
}
