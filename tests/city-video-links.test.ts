import { test, expect } from "@playwright/test";
import { CITY_VIDEO_LINKS, getCityVideoLinks } from "@/data/city-videos";
import { cityKitSlugs } from "@/data/kits";

test("all eight destinations have four documented unique video links", () => {
  expect(Object.keys(CITY_VIDEO_LINKS).sort()).toEqual([...cityKitSlugs].sort());
  const urls = new Set<string>();
  for (const slug of cityKitSlugs) {
    const videos = getCityVideoLinks(slug);
    expect(videos).toHaveLength(4);
    expect(videos.filter(v => v.platform === "Douyin")).toHaveLength(2);
    expect(videos.filter(v => v.platform === "Douyin" && v.likes !== null)).toHaveLength(1);
    for (const video of videos) {
      if (video.platform === "YouTube") {
        expect(video.url).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
        expect(video.views).toBeGreaterThanOrEqual(video.likes!);
        expect(video.likes).toBeGreaterThan(0);
      } else {
        expect(video.platform).toBe("Douyin");
        expect(video.url).toMatch(/^https:\/\/www\.douyin\.com\/video\/\d{19}$/);
        if (video.likes !== null) {
          expect(video.likes).toBeGreaterThanOrEqual(10000);
          expect(video.metricPrecision).toBe("rounded");
          expect(video.snapshotNote).toBeTruthy();
        }
        expect(video.views).toBeNull();
        expect(video.sourceCheck).toBe("public-index");
      }
      expect(urls.has(video.url)).toBe(false);
      urls.add(video.url);
      expect(video.creator).toBeTruthy();
      expect(video.publishedAt <= video.reviewedAt).toBeTruthy();
    }
  }
  expect(getCityVideoLinks("unknown")).toEqual([]);
});

