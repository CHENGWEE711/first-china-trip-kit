import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import { firstVisitContent, getFirstVisitDays } from "../data/city-first-visit.ts";
import { destinationVisuals } from "../data/images.ts";
import { CITY_VIDEO_LINKS } from "../data/city-videos.ts";
const slugs = ["shanghai", "beijing", "xian", "chengdu", "hangzhou", "suzhou", "guangzhou", "shenzhen"];
const credits = JSON.parse(readFileSync(new URL("../data/image-credits.json", import.meta.url)));

test("Eight cities have local first-visit plans and distinct editorial content", () => {
  for (const slug of slugs) {
    const plan = getFirstVisitDays(slug);
    assert.ok(plan.length >= 2 && plan.length <= 4, slug);
    assert.ok(plan.every(day => day.title && day.route && day.tip), slug);
    if (slug !== "shanghai") {
      const c = firstVisitContent[slug];
      assert.ok(c.topAttractionsDetailed.length >= 4, slug);
      assert.ok(c.localFoodsDetailed.length >= 4, slug);
      assert.ok(c.arrivalTips.length >= 3);
      assert.ok(c.topAttractionsDetailed.every(a => /\p{Script=Han}/u.test(a.chineseName) && a.description.length > 40));
      assert.ok(c.localFoodsDetailed.every(f => /\p{Script=Han}/u.test(f.chineseName) && f.description.length > 40));
    }
  }
  assert.equal(new Set(slugs.flatMap(s => getFirstVisitDays(s).map(d => d.route))).size, slugs.flatMap(s => getFirstVisitDays(s)).length);
});

test("Food imagery has a distinct, licensed source and new assets are valid WebP files", () => {
  for (const slug of slugs) {
    const image = destinationVisuals[slug].foodImage;
    const credit = credits.find(c => c.creditId === image.creditId);
    assert.equal(credit.localFile, image.src);
    assert.equal(credit.licenseChecked, true);
    assert.ok(credit.licenseUrl && credit.photographer);
    assert.notEqual(image.src, destinationVisuals[slug].heroImage.src);
    if (image.src.includes("/phase-3/")) {
      const path = new URL("../public" + image.src, import.meta.url);
      const bytes = readFileSync(path);
      assert.equal(bytes.subarray(0, 4).toString(), "RIFF");
      assert.equal(bytes.subarray(8, 12).toString(), "WEBP");
      assert.ok(statSync(path).size < 400 * 1024);
    }
  }
});

test("Original platform links are unique and no unverifiable engagement is fabricated", () => {
  const urls = new Set();
  for (const slug of slugs) {
    const videos = CITY_VIDEO_LINKS[slug];
    assert.equal(videos.length, 4);
    assert.equal(videos.filter(v => v.platform === "Douyin").length, 2);
    assert.equal(videos.filter(v => v.platform === "Douyin" && v.likes !== null).length, 1);
    assert.equal(videos.filter(v => v.platform === "YouTube").length, 2);
    for (const v of videos) {
      assert.ok(!urls.has(v.url));
      urls.add(v.url);
      if (v.platform === "Douyin") {
        assert.match(v.url, /^https:\/\/www\.douyin\.com\/video\/\d{19}$/);
        assert.equal(v.views, null);
        assert.equal(v.sourceCheck, "public-index");
        if (v.likes === null) {
          assert.equal(v.metricPrecision, undefined);
          assert.equal(v.snapshotNote, undefined);
        } else {
          assert.ok(Number.isInteger(v.likes) && v.likes > 0);
          assert.equal(v.metricPrecision, "rounded");
          assert.match(v.snapshotNote, /Index crawled about \d+ months before editorial review/);
          assert.equal(v.reviewedAt, "2026-12-29");
        }
      } else {
        assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
        assert.ok(v.views >= v.likes && v.likes > 0);
      }
      assert.ok(v.publishedAt <= v.reviewedAt);
    }
  }
  assert.equal(urls.size, 32);
});

test("All navigation anchors resolve to city sections, photos are credited and addresses can be copied", () => {
  const page = readFileSync(new URL("../app/city-kits/[slug]/page.tsx", import.meta.url), "utf8");
  for (const id of ["city-itinerary", "city-attractions", "city-food", "city-arrival", "city-addresses"]) {
    assert.ok(page.includes('id="' + id + '"'), id);
    assert.ok(page.includes('["' + id + '",'), id);
  }
  assert.match(page, /<CityVideoLinks/);
  assert.match(page, /<PhotoCredit image=/);
  assert.match(page, /<CopyChineseAddress address=/);
});
