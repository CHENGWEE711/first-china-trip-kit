"use client";

import { captureUtmAttribution, sanitizeCampaignValue } from "@/lib/utm";

type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: "event", eventName: string, params?: AnalyticsParams) => void;
  }
}

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") {
    return;
  }

  // Preserve source and campaign across ordinary internal navigation without adding UTMs to internal links.
  const attribution = captureUtmAttribution();
  const eventParams: AnalyticsParams = { source_page: window.location.pathname, ...attribution, ...params };
  // Never trust campaign strings supplied by individual event callers.
  for (const key of ["utm_source","utm_medium","utm_campaign","utm_content"]) {
    eventParams[key] = sanitizeCampaignValue(eventParams[key]) || undefined;
  }
  if (process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === "true") {
    console.info("[analytics]", eventName, eventParams);
  }

  if (window.gtag) {
    window.gtag("event", eventName, eventParams);
    return;
  }

  window.dataLayer?.push({ event: eventName, ...eventParams });
}

