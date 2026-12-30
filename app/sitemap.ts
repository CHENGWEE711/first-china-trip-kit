import type { MetadataRoute } from "next";
import { guides } from "@/data/guides";
import { cityKitSlugs, itineraryKitSlugs, toolKits } from "@/data/kits";
import { landingPages } from "@/data/landings";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/start-here",
    "/visa-free-transit",
    "/payments-and-apps",
    "/city-kits",
    "/itinerary-kits",
    "/travel-essentials",
    "/travel-tools",
    "/guides",
    "/tools",
    "/store",
    "/products/china-payment-apps-kit",
    "/products/china-arrival-setup-bundle",
    "/custom-itinerary",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/refund-policy",
    "/affiliate-disclosure",
  ].map((path) => ({
    url: absoluteUrl(path || "/"),
    ...(["", "/city-kits", "/itinerary-kits", "/store"].includes(path) ? { lastModified: "2026-12-29" } : {}),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const guideRoutes = guides.map((guide) => ({
    url: absoluteUrl(`/guides/${guide.slug}`),
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const cityKitRoutes = cityKitSlugs.map((slug) => ({
    url: absoluteUrl(`/city-kits/${slug}`),
    lastModified: "2026-12-29",
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const itineraryKitRoutes = itineraryKitSlugs.map((slug) => ({
    url: absoluteUrl(`/itinerary-kits/${slug}`),
    lastModified: "2026-12-29",
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const toolRoutes = toolKits.filter((tool) => tool.type !== "visa").map((tool) => ({
    url: absoluteUrl(`/tools/${tool.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const landingRoutes = landingPages.map((landing) => ({
    url: absoluteUrl(landing.path),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const routes = [
    ...staticRoutes,
    ...landingRoutes,
    ...cityKitRoutes,
    ...itineraryKitRoutes,
    ...guideRoutes,
    ...toolRoutes,
  ];
  return [...new Map(routes.map(route=>[route.url,route])).values()];
}
