"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const WIDE = "(min-width: 768px)";

/**
 * One homepage map lane. Phones get it folded to its heading and domain names so
 * Prep for a call and What's new sit closer to the top; tablet and up always show it open.
 * Server markup is open, so the lane never renders empty before hydration or without JS.
 */
export function HomeLane({ id, label, owner, domainNames, children }: {
  id: string;
  label: string;
  owner: string;
  domainNames: string[];
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const query = window.matchMedia(WIDE);
    const sync = () => {
      setWide(query.matches);
      if (ref.current) ref.current.open = query.matches;
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <details
      ref={ref}
      open
      onToggle={(event) => {
        // Tablet and up: the lane is a plain section, so it can't be closed.
        if (wide && !event.currentTarget.open) event.currentTarget.open = true;
      }}
      className="group rounded-xl border border-border p-3"
    >
      <summary
        tabIndex={wide ? -1 : undefined}
        className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:cursor-default [&::-webkit-details-marker]:hidden"
      >
        <span className="min-w-0">
          <h3 id={`lane-${id}`} className="text-lg font-semibold">{label}</h3>
          <span className="block text-sm text-muted-foreground">{owner}</span>
          <span className="mt-1 block text-sm group-open:hidden md:hidden">
            {domainNames.length} domains: {domainNames.join(", ")}
          </span>
        </span>
        <ChevronDown aria-hidden="true" size={18} className="mt-1.5 shrink-0 text-muted-foreground group-open:rotate-180 md:hidden" />
      </summary>
      {children}
    </details>
  );
}
