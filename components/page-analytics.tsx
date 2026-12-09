"use client";

import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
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

  return <Analytics beforeSend={pageOnlyEvent} />;
}
