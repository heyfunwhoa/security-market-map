"use client";

import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isReaderPage, observePageEngagement, pageOnlyEvent } from "@/lib/page-engagement";

export function PageAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || !isReaderPage(pathname)) return;
    return observePageEngagement(pathname, (seconds) => {
      track(`page_visible_${seconds}s`, { page: pathname });
    });
  }, [pathname]);

  useEffect(() => {
    function onCitation(event: MouseEvent) {
      if (event.button !== (event.type === "auxclick" ? 1 : 0)) return;
      const link = event.target instanceof Element ? event.target.closest("a[data-atlas-citation]") : null;
      if (!(link instanceof HTMLAnchorElement) || !/^https?:$/.test(link.protocol)) return;
      const page = window.location.pathname;
      if (link.origin !== window.location.origin && isReaderPage(page)) track("source_opened", { page });
    }
    document.addEventListener("click", onCitation, true);
    document.addEventListener("auxclick", onCitation, true);
    return () => {
      document.removeEventListener("click", onCitation, true);
      document.removeEventListener("auxclick", onCitation, true);
    };
  }, []);

  return (
    <>
      <Analytics beforeSend={pageOnlyEvent} />
      <SpeedInsights beforeSend={pageOnlyEvent} />
    </>
  );
}
