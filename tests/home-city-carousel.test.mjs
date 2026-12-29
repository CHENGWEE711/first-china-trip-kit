import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { homeCitySlides } from "../data/images.ts";

const credits = JSON.parse(readFileSync(new URL("../data/image-credits.json", import.meta.url)));
const citiesSource = readFileSync(new URL("../data/cities.ts", import.meta.url), "utf8");

test("Homepage carousel offers eight unique real, credited city photos", () => {
  assert.deepEqual(homeCitySlides.map(({ slug }) => slug), ["shanghai", "beijing", "guangzhou", "shenzhen", "chengdu", "xian", "hangzhou", "suzhou"]);
  assert.equal(new Set(homeCitySlides.map(({ image }) => image.src)).size, 8);
  for (const { slug, name, landmark, image } of homeCitySlides) {
    assert.match(citiesSource, new RegExp(`slug: "${slug}"`));
    assert.ok(name && landmark && image.alt);
    const credit = credits.find((item) => item.creditId === image.creditId);
    assert.equal(credit.localFile, image.src);
    assert.equal(credit.licenseChecked, true);
    assert.ok(credit.photographer);
    assert.ok(["Unsplash", "Pexels"].includes(credit.sourcePlatform));
    assert.match(credit.sourcePage, /^https:\/\/(unsplash\.com|www\.pexels\.com)\/photos?\//);
    assert.match(credit.licenseUrl, /^https:\/\//);
    assert.match(credit.verificationDate, /^\d{4}-\d{2}-\d{2}$/);
  }
});
