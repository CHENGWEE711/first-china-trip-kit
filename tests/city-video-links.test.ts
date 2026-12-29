import { test, expect } from "@playwright/test";
import { CITY_VIDEO_LINKS, getCityVideoLinks } from "@/data/city-videos";
import { cityKitSlugs } from "@/data/kits";

test("all eight destinations have two documented unique video links", () => {
  expect(Object.keys(CITY_VIDEO_LINKS).sort()).toEqual([...cityKitSlugs].sort());
  const urls = new Set<string>();
  for (const slug of cityKitSlugs) {
    const videos = getCityVideoLinks(slug);
    expect(videos).toHaveLength(2);
    for (const video of videos) {
      expect(video.url).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
      expect(urls.has(video.url)).toBe(false);
      urls.add(video.url);
      expect(video.creator).toBeTruthy();
      expect(video.views).toBeGreaterThanOrEqual(video.likes);
      expect(video.likes).toBeGreaterThan(0);
      expect(video.publishedAt <= video.reviewedAt).toBeTruthy();
    }
  }
  expect(getCityVideoLinks("unknown")).toEqual([]);
});
