import type { BeforeSendEvent } from "@vercel/analytics";

const milestones = [30, 60] as const;
type Milestone = (typeof milestones)[number];

export function isReaderPage(pathname: string) {
  return pathname !== "/review" && !pathname.startsWith("/review/");
}

/** Used for both page views and Speed Insights vitals: reader pages only, without query or hash. */
export function pageOnlyEvent<T extends Pick<BeforeSendEvent, "url">>(event: T): T | null {
  const url = new URL(event.url, window.location.origin);
  if (!isReaderPage(url.pathname)) return null;
  return { ...event, url: url.origin + url.pathname };
}

/** Start a new measurement for one visit to a pathname. */
export function observePageEngagement(pathname: string, report: (seconds: Milestone) => void) {
  return observeVisibleMilestones(pathname, milestones, report);
}

export function observeVisibleMilestones<T extends number>(
  pathname: string,
  milestones: readonly T[],
  report: (seconds: T) => void,
  section?: HTMLElement,
) {
  if (section && typeof IntersectionObserver === "undefined") return () => {};
  let inView = !section;
  let elapsed = 0;
  let started: number | null = null;
  let timer: number | undefined;
  let next = 0;

  function pause() {
    window.clearTimeout(timer);
    if (started === null) return;
    elapsed += performance.now() - started;
    started = null;

    // A navigation can update the browser URL before React cleans up this visit.
    if (window.location.pathname !== pathname) return;
    while (next < milestones.length && elapsed >= milestones[next] * 1000) {
      report(milestones[next]);
      next += 1;
    }
  }

  function resume() {
    if (!inView || started !== null || next === milestones.length || document.visibilityState !== "visible") return;
    if (window.location.pathname !== pathname) return;
    started = performance.now();
    timer = window.setTimeout(sync, milestones[next] * 1000 - elapsed);
  }

  function sync() {
    pause();
    resume();
  }

  // Use the central half of the viewport so a sliver at the edge does not count.
  let observer: IntersectionObserver | undefined;
  function watchSection() {
    if (!section) return;
    observer?.disconnect();
    inView = false;
    pause();
    const inset = Math.floor(document.documentElement.clientHeight / 4);
    observer = new IntersectionObserver((entries, source) => {
      if (source !== observer) return;
      for (const entry of entries) {
        inView = entry.isIntersecting;
        sync();
      }
    }, { rootMargin: `-${inset}px 0px` });
    observer.observe(section);
  }
  watchSection();
  if (section) window.addEventListener("resize", watchSection);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pagehide", pause);
  window.addEventListener("pageshow", resume);
  resume();

  return () => {
    window.clearTimeout(timer);
    observer?.disconnect();
    observer = undefined;
    if (section) window.removeEventListener("resize", watchSection);
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pagehide", pause);
    window.removeEventListener("pageshow", resume);
  };
}
