"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { Timeline, TimelineContent, TimelineHeading, TimelineItem } from "@/components/ui/timeline";
import { roadmapStages, type RoadmapLane, type RoadmapStage } from "@/lib/vendor-roadmaps";

/*
 * Interactive roadmap timeline.
 * - Status and area chips filter every lane at once; a live region reports the count.
 * - Long lanes show the first few items, with a button to show the rest.
 * - Motion (cards settling in after a filter change, the Now marker pinging once)
 *   lives in globals.css and only runs when the visitor allows motion.
 * Before JavaScript loads, each lane shows its first five items.
 */

const LANE_LIMIT = 5;

const stageBadge: Record<RoadmapStage, "default" | "secondary" | "outline"> = {
  released: "default",
  in_progress: "secondary",
  planned: "outline",
  exploring: "outline",
};

const chip =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border px-3 text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:bg-muted aria-pressed:font-semibold disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent";

function Chip({ pressed, onClick, label, count }: { pressed: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className={chip} disabled={count === 0 && !pressed}>
      {label}
      <span className="text-xs tabular-nums text-muted-foreground">{count}</span>
    </button>
  );
}

type Props = {
  lanes: RoadmapLane[];
  /** The vendor's word for each stage. */
  stageLabels: Partial<Record<RoadmapStage, string>>;
  asOfLabel: string;
  /** Short "what changed since the last snapshot" note per item id. */
  changes?: Record<string, string>;
  label: string;
};

export function RoadmapTimeline({ lanes, stageLabels, asOfLabel, changes = {}, label }: Props) {
  const [status, setStatus] = useState<RoadmapStage | "all">("all");
  const [area, setArea] = useState<string>("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const all = useMemo(() => lanes.flatMap((lane) => lane.items), [lanes]);
  const areas = useMemo(() => [...new Set(all.map((i) => i.area ?? "Other"))].sort(), [all]);
  const matches = (item: (typeof all)[number], s = status, a = area) =>
    (s === "all" || item.stage === s) && (a === "all" || (item.area ?? "Other") === a);
  const shown = all.filter((item) => matches(item));
  const filterKey = `${status}|${area}`;

  const choose = (next: () => void) => {
    next();
    setExpanded({});
  };

  return (
    <div>
      <div className="mt-4 space-y-2" role="group" aria-label="Filter the roadmap">
        <div className="flex flex-wrap gap-2" role="group" aria-label="By status">
          <Chip pressed={status === "all"} onClick={() => choose(() => setStatus("all"))} label="All statuses" count={all.filter((i) => matches(i, "all")).length} />
          {roadmapStages.filter((s) => stageLabels[s]).map((s) => (
            <Chip key={s} pressed={status === s} onClick={() => choose(() => setStatus(s))} label={stageLabels[s]!} count={all.filter((i) => matches(i, s)).length} />
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="By product area">
          <Chip pressed={area === "all"} onClick={() => choose(() => setArea("all"))} label="All areas" count={all.filter((i) => matches(i, status, "all")).length} />
          {areas.map((a) => (
            <Chip key={a} pressed={area === a} onClick={() => choose(() => setArea(a))} label={a} count={all.filter((i) => matches(i, status, a)).length} />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-3">
          <p role="status" className="text-sm text-muted-foreground">Showing {shown.length} of {all.length} items.</p>
          {(status !== "all" || area !== "all") && (
            <button type="button" className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring" onClick={() => choose(() => { setStatus("all"); setArea("all"); })}>
              Clear filters
            </button>
          )}
        </div>
      </div>

      <Timeline orientation="responsive" className="mt-4" aria-label={label}>
        {lanes.map((lane, index) => {
          const items = lane.items.filter((item) => matches(item));
          const open = expanded[lane.key] ?? false;
          const visible = open ? items : items.slice(0, LANE_LIMIT);
          const hidden = items.length - visible.length;
          const listId = `roadmap-lane-${lane.key}`;
          return (
            <TimelineItem key={lane.key} state={lane.state} last={index === lanes.length - 1}>
              <TimelineHeading>
                {lane.label}
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  {lane.state === "current" ? `Now · as of ${asOfLabel}` : lane.state === "undated" ? "Not dated or not committed" : null}
                </span>
              </TimelineHeading>
              <TimelineContent>
                {items.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-border p-3 text-muted-foreground">Nothing in this quarter for these filters.</p>
                ) : (
                  <ul id={listId} key={filterKey} className="space-y-3">
                    {visible.map((item, i) => (
                      <li key={item.id} className="roadmap-card rounded-lg border border-border bg-card p-3 transition-colors hover:border-foreground/30" style={{ "--i": i } as CSSProperties}>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={stageBadge[item.stage]}>{stageLabels[item.stage] ?? item.stage}</Badge>
                          <span className="font-semibold">{item.title}</span>
                        </div>
                        <p className="mt-1">{item.summary}</p>
                        {changes[item.id] && (
                          <p className="mt-1 text-sm font-medium">
                            <span className="text-muted-foreground">Since last check: </span>
                            {changes[item.id]}
                          </p>
                        )}
                        <p className="mt-1 text-muted-foreground">
                          {[item.area, item.target && item.target !== lane.label ? `Target ${item.target}` : null].filter(Boolean).join(" · ")}
                          {item.area || (item.target && item.target !== lane.label) ? ". " : ""}
                          {item.buyerNote}
                        </p>
                        {item.handoff && (
                          <a className="inline-flex min-h-11 items-center text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring" href={item.handoff.href}>
                            {item.handoff.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {items.length > LANE_LIMIT && (
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={listId}
                    onClick={() => setExpanded((e) => ({ ...e, [lane.key]: !open }))}
                    className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {open ? "Show fewer" : `Show ${hidden} more in ${lane.label}`}
                  </button>
                )}
              </TimelineContent>
            </TimelineItem>
          );
        })}
      </Timeline>
    </div>
  );
}
