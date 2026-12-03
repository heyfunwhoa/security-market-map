import * as React from "react"
import { cn } from "cn"

/*
 * Timeline primitive.
 *
 * An ordered list of steps on one rail. Each step's marker carries its state in shape,
 * so it never relies on color alone:
 * - past: filled dot
 * - current: filled dot with an outer ring (pair it with a visible "Now" label)
 * - future: hollow dot
 * - undated: hollow dashed dot, for items with no place on the axis
 *
 * orientation="vertical" keeps one column at every width.
 * orientation="responsive" is vertical on small screens and runs left to right,
 * one column per step, from the lg breakpoint. Reading order is the same in both.
 * No motion.
 */

type TimelineState = "past" | "current" | "future" | "undated"
type TimelineOrientation = "vertical" | "responsive"

const markerClass: Record<TimelineState, string> = {
  past: "bg-foreground",
  current: "bg-primary ring-4 ring-primary/25",
  future: "border-2 border-foreground bg-card",
  undated: "border-2 border-dashed border-muted-foreground bg-card",
}

function Timeline({
  orientation = "vertical",
  className,
  ...props
}: React.ComponentProps<"ol"> & { orientation?: TimelineOrientation }) {
  return (
    <ol
      data-slot="timeline"
      data-orientation={orientation}
      className={cn("group/timeline relative", orientation === "responsive" && "lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-6", className)}
      {...props}
    />
  )
}

function TimelineItem({
  state = "future",
  last = false,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { state?: TimelineState; last?: boolean }) {
  const dashed = state === "undated"
  return (
    <li
      data-slot="timeline-item"
      data-state={state}
      className={cn(
        "relative grid grid-cols-[1.25rem_1fr] gap-x-3 pb-6 last:pb-0",
        "lg:group-data-[orientation=responsive]/timeline:grid-cols-1 lg:group-data-[orientation=responsive]/timeline:content-start lg:group-data-[orientation=responsive]/timeline:gap-y-3 lg:group-data-[orientation=responsive]/timeline:pb-0",
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="relative flex justify-center lg:group-data-[orientation=responsive]/timeline:h-5 lg:group-data-[orientation=responsive]/timeline:justify-start">
        {!last && (
          <span
            className={cn(
              "absolute top-4 bottom-[-1.5rem] w-px",
              dashed ? "border-l border-dashed border-border" : "bg-border",
              "lg:group-data-[orientation=responsive]/timeline:top-[0.6875rem] lg:group-data-[orientation=responsive]/timeline:right-[-1.5rem] lg:group-data-[orientation=responsive]/timeline:bottom-auto lg:group-data-[orientation=responsive]/timeline:left-4 lg:group-data-[orientation=responsive]/timeline:h-px lg:group-data-[orientation=responsive]/timeline:w-auto",
              dashed && "lg:group-data-[orientation=responsive]/timeline:border-t lg:group-data-[orientation=responsive]/timeline:border-l-0",
            )}
          />
        )}
        <span data-slot="timeline-marker" data-state={state} className={cn("relative mt-1 size-3 rounded-full", markerClass[state])} />
      </span>
      <div className="min-w-0">{children}</div>
    </li>
  )
}

function TimelineHeading({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="timeline-heading" className={cn("text-base font-semibold leading-5", className)} {...props} />
}

function TimelineContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="timeline-content" className={cn("mt-2 text-sm leading-6", className)} {...props} />
}

export { Timeline, TimelineItem, TimelineHeading, TimelineContent, type TimelineState, type TimelineOrientation }
