export const DEFAULT_UTM_CAMPAIGN = "china_first_trip_launch";
export const UTM_STORAGE_KEY = "fctk_utm_attribution";

export type UtmAttribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
};

const emptyAttribution: UtmAttribution = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
};

// Campaign values are identifiers, not free-text or user data.
export function sanitizeCampaignValue(value: unknown): string {
  if (typeof value !== "string") return "";
  const clean = value.trim();
  return clean.length <= 100 && /^[A-Za-z0-9_ .-]+$/.test(clean) ? clean : "";
}

export function readUtmParams(search: string): UtmAttribution {
  const params = new URLSearchParams(search);

  return {
    utm_source: sanitizeCampaignValue(params.get("utm_source")),
    utm_medium: sanitizeCampaignValue(params.get("utm_medium")),
    utm_campaign: sanitizeCampaignValue(params.get("utm_campaign")),
    utm_content: sanitizeCampaignValue(params.get("utm_content")),
  };
}

export function hasUtmAttribution(attribution: UtmAttribution) {
  return Object.values(attribution).some(Boolean);
}

export function captureUtmAttribution() {
  if (typeof window === "undefined") {
    return emptyAttribution;
  }

  const current = readUtmParams(window.location.search);

  if (hasUtmAttribution(current)) {
    try { window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(current)); } catch { /* Private browsing/storage denial must not block signup. */ }
    return current;
  }

  return getStoredUtmAttribution();
}

export function getStoredUtmAttribution(): UtmAttribution {
  if (typeof window === "undefined") {
    return emptyAttribution;
  }

  try {
    const stored = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!stored) return emptyAttribution;
    const parsed = JSON.parse(stored) as Partial<UtmAttribution>;
    return {
      utm_source: sanitizeCampaignValue(parsed.utm_source),
      utm_medium: sanitizeCampaignValue(parsed.utm_medium),
      utm_campaign: sanitizeCampaignValue(parsed.utm_campaign),
      utm_content: sanitizeCampaignValue(parsed.utm_content),
    };
  } catch {
    return emptyAttribution;
  }
}

export function buildUtmUrl(
  destination: string,
  attribution: Partial<UtmAttribution> & Pick<UtmAttribution, "utm_source" | "utm_medium">,
) {
  const url = new URL(destination);
  const values: UtmAttribution = {
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign || DEFAULT_UTM_CAMPAIGN,
    utm_content: attribution.utm_content || "",
  };

  Object.entries(values).forEach(([key, value]) => {
    if (value) {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}
