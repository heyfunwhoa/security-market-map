"use client";

import { useEffect, useRef, useState } from "react";

type SectionLink = { id: string; label: string };

/**
 * "On this page" jump bar. Highlights the section being read (aria-current="location") and, on narrow screens,
 * fades the edge that has more chips to scroll to. Both are progressive: without JavaScript the bar is a plain
 * list of anchor links.
 */
export function ProductSectionNav({ sections }: { sections: readonly SectionLink[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ids = sections.map((section) => section.id);
    let frame = 0;
    const update = () => {
      frame = 0;
      // The last section whose top has passed the upper third of the screen is the one being read.
      const line = window.innerHeight * 0.3;
      let found: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) found = id;
      }
      // At the bottom of the page, short last sections can't reach the line: pick the last one on screen.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top < window.innerHeight) found = id;
        }
      }
      setCurrent(found);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => setEdges({
      start: list.scrollLeft > 4,
      end: list.scrollLeft + list.clientWidth < list.scrollWidth - 4,
    });
    update();
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      list.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  // Keep the highlighted chip in view on narrow screens without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const chip = current ? list?.querySelector<HTMLElement>(`[data-section="${current}"]`) : null;
    if (!list || !chip || list.scrollWidth <= list.clientWidth) return;
    const left = chip.offsetLeft - list.offsetLeft;
    if (left < list.scrollLeft || left + chip.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: Math.max(0, left - 16) });
    }
  }, [current]);

  const fade = [
    edges.start ? "transparent, black 2rem" : "black",
    edges.end ? "black calc(100% - 2.5rem), transparent" : "black",
  ].join(", ");

  return (
    <nav
      aria-label="On this page"
      className="mt-6 max-w-full min-w-0 rounded-xl border border-border bg-background/95 p-3 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/85 lg:sticky lg:top-2 lg:z-10"
    >
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">On this page</p>
      <ul
        ref={listRef}
        className="flex min-w-0 gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible"
        style={{ maskImage: `linear-gradient(to right, ${fade})`, WebkitMaskImage: `linear-gradient(to right, ${fade})` }}
      >
        {sections.map((section) => {
          const active = current === section.id;
          return (
            <li key={section.id} className="shrink-0 lg:shrink">
              <a
                href={`#${section.id}`}
                data-section={section.id}
                aria-current={active ? "location" : undefined}
                onClick={(event) => {
                  const target = document.getElementById(section.id);
                  if (!target) return;
                  event.preventDefault();
                  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  target.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
                  target.focus({ preventScroll: true });
                  history.pushState(null, "", `#${section.id}`);
                  setCurrent(section.id);
                }}
                className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-md border px-3 text-sm underline-offset-4 hover:bg-muted hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  active ? "border-foreground/40 bg-muted font-semibold text-foreground" : "border-border text-primary"
                }`}
              >
                {section.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
