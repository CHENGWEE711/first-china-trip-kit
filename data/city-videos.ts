import type { cityKitSlugs } from "./kits";

export type CityVideoPlatform = "YouTube" | "TikTok" | "Douyin";
export type CityVideo = {
  platform: CityVideoPlatform;
  url: string;
  title: string;
  creator: string;
  topic: string;
  publishedAt: string;
  views: number;
  likes: number;
  reviewedAt: string;
};

type CitySlug = (typeof cityKitSlugs)[number];

// Editorial links only. Counts are public search-index snapshots reviewed on
// this date, not live counters or claims that these are the world's top videos.
const reviewedAt = "2026-12-29";
const youtube = (
  id: string, title: string, creator: string, topic: string, publishedAt: string,
  views: number, likes: number,
): CityVideo => ({
  platform: "YouTube", url: `https://www.youtube.com/watch?v=${id}`,
  title, creator, topic, publishedAt, views, likes, reviewedAt,
});

export const CITY_VIDEO_LINKS: Record<CitySlug, readonly CityVideo[]> = {
  shanghai: [
    youtube("tUNUlnnQxdg", "First impressions of Shanghai", "Jan and Ann", "City life & first impressions", "2025-06-21", 564011, 5900),
    youtube("h0kwPkqVx94", "Shanghai on a budget: a first-timer's vlog", "Ms. Kusakari wants to travel on a budget", "Solo travel & budget", "2025-07-04", 125012, 1500),
  ],
  beijing: [
    youtube("ndAJTy8X3eU", "Five days in Beijing: first-visit itinerary", "Roseanne Ducut", "Itinerary & sightseeing", "2024-04-13", 379404, 3800),
    youtube("uopDxdGYS1M", "Four days in Beijing", "Yul Daze", "First visit & city experiences", "2026-05-24", 59002, 571),
  ],
  xian: [
    youtube("fjzXqHiV7CA", "Exploring China's ancient capital", "Vincy Lau", "History & city life", "2026-09-12", 43019, 1400),
    youtube("QgNyQMQ5VM8", "Xi'an travel guide for first-timers", "PhatLife Project", "Sightseeing & planning", "2025-06-06", 52945, 1000),
  ],
  chengdu: [
    youtube("RDM0mLsIkVY", "Chengdu in 48 hours", "JoeyP", "Pandas, parks & Sichuan food", "2025-05-09", 100932, 2000),
    youtube("POcSqOhtfaU", "A food tour of Chengdu", "Chi's Gourmet Journey", "Hotpot, mapo tofu & culture", "2026-05-14", 135676, 2300),
  ],
  hangzhou: [
    youtube("Ta8Xi4Lz7bk", "Two days around Hangzhou and West Lake", "yuzhu time", "West Lake & itinerary", "2025-12-12", 372763, 2100),
    youtube("ZJ97-qs-enA", "A day at West Lake and the tea mountains", "小白Ethan", "West Lake & tea country", "2026-04-10", 134319, 1400),
  ],
  suzhou: [
    youtube("zuLeDuipbBQ", "A day trip to Suzhou from Shanghai", "Expat Natt", "Day trip & sightseeing", "2025-10-19", 38405, 587),
    youtube("Ffi0BaoYJeM", "Classical gardens and night markets in Suzhou", "Caro Pensieve", "Gardens & local food", "2025-07-06", 128263, 1100),
  ],
  guangzhou: [
    youtube("-wIB1Xy1v-Y", "First impressions of Guangzhou", "Jay and Karolina", "City life & first impressions", "2024-10-18", 348594, 6400),
    youtube("tT_Z6KwmfAU", "Guangzhou itinerary and Canton Tower", "Vanessa Huang", "Sightseeing & itinerary", "2025-06-14", 41635, 403),
  ],
  shenzhen: [
    youtube("wgBlACG927Y", "First time in futuristic Shenzhen", "TriFate Lifestyle", "Modern city & technology", "2024-03-11", 157670, 4300),
    youtube("5t8EO1vph7U", "Exploring Shenzhen on a first day in China", "Wandering Monk", "First arrival & city exploration", "2025-06-15", 36891, 723),
  ],
};

export function getCityVideoLinks(slug: string): readonly CityVideo[] {
  return Object.hasOwn(CITY_VIDEO_LINKS, slug) ? CITY_VIDEO_LINKS[slug as CitySlug] : [];
}
