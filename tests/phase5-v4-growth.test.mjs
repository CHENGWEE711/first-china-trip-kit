import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CITY_VIDEO_LINKS, getCityVideoLinks, isOriginalVideoUrl } from "../data/city-videos.ts";
import { verifiedPayhipUrl } from "../lib/payhip.ts";
import { readUtmParams, sanitizeCampaignValue, captureUtmAttribution } from "../lib/utm.ts";

const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("32 distinct original links across eight cities, with one high-engagement Douyin snapshot each",()=>{
  assert.equal(Object.keys(CITY_VIDEO_LINKS).length,8);
  const all=Object.keys(CITY_VIDEO_LINKS).flatMap(getCityVideoLinks);
  assert.equal(all.length,32);assert.equal(new Set(all.map(v=>v.url)).size,32);
  for(const city of Object.keys(CITY_VIDEO_LINKS)){
    const links=getCityVideoLinks(city);
    assert.equal(links.length,4);
    assert.equal(links.filter(v=>v.platform==="Douyin"&&v.likes!==null&&v.likes>=10000&&v.metricPrecision==="rounded"&&v.snapshotNote).length,1);
    assert.ok(links.every(isOriginalVideoUrl));
  }
  assert.equal(isOriginalVideoUrl({platform:"Douyin",url:"https://www.douyin.com.evil.com/video/7392926125413895465"}),false);
  assert.equal(isOriginalVideoUrl({platform:"TikTok",url:"https://www.tiktok.com/@travel/video/123456789"}),true);
  assert.equal(isOriginalVideoUrl({platform:"TikTok",url:"https://www.tiktok.com/tag/chinatravel"}),false);
});
test("Payhip only accepts validated product links and falls back safely",()=>{
  assert.equal(verifiedPayhipUrl("javascript:alert(1)","https://evil.example/b/real"),"");
  assert.equal(verifiedPayhipUrl("https://payhip.com.evil.example/b/abc"),"");
  assert.equal(verifiedPayhipUrl("https://payhip.com/b/abc"),"https://payhip.com/b/abc");
  assert.equal(verifiedPayhipUrl("https://invalid.test","https://payhip.com/b/abc"),"https://payhip.com/b/abc");
  assert.equal(verifiedPayhipUrl("https://payhip.com/buy?link=abc"),"https://payhip.com/buy?link=abc");
  assert.match(read("lib/seo.ts"),/product.status === "available" && purchaseUrl/);
});
test("UTM campaign identifier hygiene and storage denial",()=>{
  assert.equal(sanitizeCampaignValue("  holiday_2027 "),"holiday_2027");
  assert.equal(sanitizeCampaignValue("name@example.com"),"");
  assert.equal(sanitizeCampaignValue("a".repeat(101)),"");
  assert.deepEqual(readUtmParams("?utm_source=tiktok&utm_medium=organic_social&utm_content=email%40example.net"),{utm_source:"tiktok",utm_medium:"organic_social",utm_campaign:"",utm_content:""});
  globalThis.window={location:{search:"?utm_source=youtube"},sessionStorage:{setItem(){throw Error("blocked")},getItem(){throw Error("blocked")}}};
  try{assert.equal(captureUtmAttribution().utm_source,"youtube");globalThis.window.location.search="";assert.equal(captureUtmAttribution().utm_source,"");}finally{delete globalThis.window;}
});
test("search metadata, breadcrumb, sitemap and preview controls remain consistent",()=>{
  assert.match(read("app/city-kits/[slug]/page.tsx"),/title: city.seoTitle/);
  assert.match(read("app/itinerary-kits/[slug]/page.tsx"),/title: itinerary.seoTitle/);
  assert.match(read("lib/seo.ts"),/name: "Destinations", path: "\/city-kits"/);
  assert.doesNotMatch(read("app/sitemap.ts"),/lastModified: new Date\(\)/);
  assert.match(read("app/robots.ts"),/disallow: "\/"/);
  assert.match(read("app/layout.tsx"),/index: false/);
});
test("conversion is direct and no fake purchase events or mismatched itineraries",()=>{
  for(const file of ["components/ChecklistCTA.tsx","components/NewsletterSignup.tsx","app/store/page.tsx"]){const s=read(file);assert.ok(s.includes("/china-first-time-visitor-checklist.pdf"));assert.ok(s.includes("checklist_download_clicked"));}
  assert.doesNotMatch(read("app/city-kits/[slug]/page.tsx"),/suggestedPlan/);
  assert.match(read("app/city-kits/[slug]/page.tsx"),/do not currently include/);
  assert.match(read("components/GoogleAnalytics.tsx"),/manualPageViews && <GoogleAnalyticsPageView/);
  assert.match(read("components/GoogleAnalytics.tsx"),/send_page_view: false/);
  assert.match(read("lib/analytics.ts"),/source_page: window.location.pathname/);
});
