"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef, type ReactNode } from "react";
import { observeVisibleMilestones } from "@/lib/page-engagement";

export function WorkedExampleSection({ page, section, children }: {
  page: string;
  section: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return observeVisibleMilestones(page, [0, 30], (seconds) => {
      track(seconds === 0 ? "section_reached" : "section_visible_30s", { page, section });
    }, ref.current);
  }, [page, section]);

  return <section ref={ref} aria-labelledby={section}>{children}</section>;
}
