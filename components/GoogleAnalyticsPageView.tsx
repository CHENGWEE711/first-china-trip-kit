"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

export function GoogleAnalyticsPageView() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (previousPath.current === pathname) {
      return;
    }

    previousPath.current = pathname;
    trackEvent("page_view", {
      page_location: window.location.origin + pathname,
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}
