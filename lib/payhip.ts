export function verifiedPayhipUrl(...candidates: (string | undefined)[]): string {
  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      const u = new URL(candidate.trim());
      if (u.protocol === "https:" && ["payhip.com","www.payhip.com"].includes(u.hostname) &&
          !u.username && !u.password && !u.port &&
          (/^\/b\/[A-Za-z0-9_-]+\/?$/.test(u.pathname) ||
            (u.pathname === "/buy" && /^[A-Za-z0-9_-]+$/.test(u.searchParams.get("link") || "")))) return u.toString();
    } catch { /* ignore malformed URLs */ }
  }
  return "";
}

export const payhipUrls = {
  freeChecklist: verifiedPayhipUrl(process.env.NEXT_PUBLIC_PAYHIP_FREE_CHECKLIST_URL, process.env.NEXT_PUBLIC_PAYHIP_CHECKLIST_URL),
  paymentGuide: verifiedPayhipUrl(process.env.NEXT_PUBLIC_PAYHIP_PAYMENT_GUIDE_URL, process.env.NEXT_PUBLIC_PAYMENT_APPS_GUIDE_BUY_URL, "https://payhip.com/b/Gu2XB"),
  arrivalBundle: verifiedPayhipUrl(process.env.NEXT_PUBLIC_PAYHIP_ARRIVAL_BUNDLE_URL, process.env.NEXT_PUBLIC_ARRIVAL_SETUP_BUNDLE_BUY_URL, "https://payhip.com/b/aHw81"),
} as const;
