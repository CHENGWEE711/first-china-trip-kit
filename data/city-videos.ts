import type { cityKitSlugs } from "./kits";

export type CityVideoPlatform = "YouTube" | "TikTok" | "Douyin";
export type CityVideo = {
  platform: CityVideoPlatform;
  url: string;
  title: string;
  creator: string;
  topic: string;
  publishedAt: string;
  views: number | null;
  likes: number | null;
  reviewedAt: string;
  language?: string;
  sourceCheck?: "public-index";
  metricPrecision?: "rounded";
  snapshotNote?: string;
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

// These are original creator pages found in public search, not verified live playback.
const douyin = (id: string, title: string, creator: string, topic: string, publishedAt: string, indexedLikes: number | null = null, snapshotNote?: string): CityVideo => ({
  platform: "Douyin", url: `https://www.douyin.com/video/${id}`, title, creator, topic,
  publishedAt, views: null, likes: indexedLikes, reviewedAt, language: "Chinese", sourceCheck: "public-index",
  ...(indexedLikes !== null ? { metricPrecision: "rounded" as const, snapshotNote } : {}),
});

export const CITY_VIDEO_LINKS: Record<CitySlug, readonly CityVideo[]> = {
  shanghai: [
    youtube("tUNUlnnQxdg", "First impressions of Shanghai", "Jan and Ann", "City life & first impressions", "2025-06-21", 564011, 5900),
    youtube("h0kwPkqVx94", "Shanghai on a budget: a first-timer's vlog", "Ms. Kusakari wants to travel on a budget", "Solo travel & budget", "2025-07-04", 125012, 1500),
    douyin("7392926125413895465", "Shanghai city walk: landmarks and route ideas", "白菜根难吃", "The Bund & city walking route", "2024-07-18", 76000, "Index crawled about 3 months before editorial review"),
    douyin("7621537121706375345", "A walk around Nanjing Road and the Bund", "奶酪夹心🧀🍒（逛吃旅游版）", "Riverside walk & city food", "2026-03-26"),
  ],
  beijing: [
    youtube("ndAJTy8X3eU", "Five days in Beijing: first-visit itinerary", "Roseanne Ducut", "Itinerary & sightseeing", "2024-04-13", 379404, 3800),
    youtube("uopDxdGYS1M", "Four days in Beijing", "Yul Daze", "First visit & city experiences", "2026-05-24", 59002, 571),
    douyin("7561741759332535606", "The architecture of the Forbidden City", "极地理", "Palace architecture & history", "2025-10-16", 28000, "Index crawled about 3 months before editorial review"),
    douyin("7722520561217258473", "A local guide to the Forbidden City route", "小花北京攻略", "Palace sightseeing", "2026-12-23"),
  ],
  xian: [
    youtube("fjzXqHiV7CA", "Exploring China's ancient capital", "Vincy Lau", "History & city life", "2026-09-12", 43019, 1400),
    youtube("QgNyQMQ5VM8", "Xi'an travel guide for first-timers", "PhatLife Project", "Sightseeing & planning", "2025-06-06", 52945, 1000),
    douyin("7256610768295152952", "A guide to the Grand Tang Mall night district", "主持人谭江海", "Night scenery & walking route", "2023-07-17", 321000, "Index crawled about 2 months before editorial review"),
    douyin("7718667603796277369", "Xi’an travel scenes: Terracotta Army and City Wall", "钟姐·西安慢走", "Ancient capital & sightseeing", "2026-12-13"),
  ],
  chengdu: [
    youtube("RDM0mLsIkVY", "Chengdu in 48 hours", "JoeyP", "Pandas, parks & Sichuan food", "2025-05-09", 100932, 2000),
    youtube("POcSqOhtfaU", "A food tour of Chengdu", "Chi's Gourmet Journey", "Hotpot, mapo tofu & culture", "2026-05-14", 135676, 2300),
    douyin("7384039112925302070", "A one-day city walk around Chengdu", "暴躁小帅·攻略版", "Neighborhoods & local city life", "2024-06-24", 112000, "Index crawled about 3 months before editorial review"),
    douyin("7533493230051052857", "A family visit to the Dujiangyan panda center", "灰灰", "Pandas outside central Chengdu", "2025-08-01"),
  ],
  hangzhou: [
    youtube("Ta8Xi4Lz7bk", "Two days around Hangzhou and West Lake", "yuzhu time", "West Lake & itinerary", "2025-12-12", 372763, 2100),
    youtube("ZJ97-qs-enA", "A day at West Lake and the tea mountains", "小白Ethan", "West Lake & tea country", "2026-04-10", 134319, 1400),
    douyin("7510183048403537191", "West Lake sightseeing and photo spots", "小梨涡涡", "Lake views & walking ideas", "2025-05-30", 15000, "Index crawled about 3 months before editorial review"),
    douyin("7552474024535608636", "Walking around Hangzhou’s West Lake", "塔吊于野", "Lake scenery & walking", "2025-09-21"),
  ],
  suzhou: [
    youtube("zuLeDuipbBQ", "A day trip to Suzhou from Shanghai", "Expat Natt", "Day trip & sightseeing", "2025-10-19", 38405, 587),
    youtube("Ffi0BaoYJeM", "Classical gardens and night markets in Suzhou", "Caro Pensieve", "Gardens & local food", "2025-07-06", 128263, 1100),
    douyin("7224803334736104707", "A closer look at Suzhou’s classical gardens", "杭州胡娜娜", "Gardens & architecture", "2023-04-22", 55000, "Index crawled about 3 months before editorial review"),
    douyin("7553235272429227324", "Exploring local food around Pingjiang Road", "平江路小麦麦", "Canal neighborhood & snacks", "2025-09-23"),
  ],
  guangzhou: [
    youtube("-wIB1Xy1v-Y", "First impressions of Guangzhou", "Jay and Karolina", "City life & first impressions", "2024-10-18", 348594, 6400),
    youtube("tT_Z6KwmfAU", "Guangzhou itinerary and Canton Tower", "Vanessa Huang", "Sightseeing & itinerary", "2025-06-14", 41635, 403),
    douyin("7472735953501605171", "A first-visit Guangzhou travel itinerary", "大橘小狸环游记", "City sightseeing & neighborhoods", "2025-02-18", 61000, "Index crawled about 2 months before editorial review"),
    douyin("7723971431008066290", "Pearl River scenery by Canton Tower", "干饭小糯米", "Modern skyline & river views", "2026-12-28"),
  ],
  shenzhen: [
    youtube("wgBlACG927Y", "First time in futuristic Shenzhen", "TriFate Lifestyle", "Modern city & technology", "2024-03-11", 157670, 4300),
    youtube("5t8EO1vph7U", "Exploring Shenzhen on a first day in China", "Wandering Monk", "First arrival & city exploration", "2025-06-15", 36891, 723),
    douyin("7392907086276971811", "Explore parks, coast and landmarks in Shenzhen", "鹿久玖", "Parks, coastline & modern city", "2024-07-18", 118000, "Index crawled about 3 months before editorial review"),
    douyin("7701270705081437475", "Walking through Huaqiangbei electronics markets", "悦悦爱逛街", "Technology & shopping district", "2026-10-27"),
  ],
};

export function isOriginalVideoUrl(video: Pick<CityVideo, "platform" | "url">): boolean {
  try {
    const u = new URL(video.url);
    if (u.protocol !== "https:" || u.username || u.password || u.port || u.hash) return false;
    if (video.platform === "YouTube") return u.hostname === "www.youtube.com" && u.pathname === "/watch" && /^[\w-]{11}$/.test(u.searchParams.get("v") || "") && [...u.searchParams.keys()].length === 1;
    if (video.platform === "Douyin") return u.hostname === "www.douyin.com" && /^\/video\/\d{19}$/.test(u.pathname) && !u.search;
    return (u.hostname === "www.tiktok.com" || u.hostname === "tiktok.com") && /^\/@[\w.]+\/video\/\d+$/.test(u.pathname) && !u.search;
  } catch { return false; }
}
export function getCityVideoLinks(slug: string): readonly CityVideo[] {
  return Object.hasOwn(CITY_VIDEO_LINKS, slug) ? CITY_VIDEO_LINKS[slug as CitySlug].filter(isOriginalVideoUrl) : [];
}

