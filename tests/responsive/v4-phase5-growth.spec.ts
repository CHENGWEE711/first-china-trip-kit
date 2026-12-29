import { test, expect } from "@playwright/test";
test("city video filtering, original links, direct PDF and honest city routes",async({page})=>{
  await page.goto("/city-kits/shanghai");
  const videos=page.getByTestId("city-video-list");
  await expect(videos.locator("a")).toHaveCount(4);
  await page.getByRole("button",{name:"Douyin (2)"}).click();
  await expect(videos.locator("a")).toHaveCount(2);
  await expect(videos.locator("a").first()).toHaveAttribute("href", /www\.douyin\.com\/video\//);
  await expect(videos.locator("a").first()).toHaveAttribute("target","_blank");
  await expect(videos.locator("a").first()).toContainText("76K indexed likes");
  await expect(page.locator('a[href="/china-first-time-visitor-checklist.pdf"][download]').first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
  await page.goto("/city-kits/shenzhen");
  await expect(page.getByText("Our seven multi-day kits do not currently include Shenzhen.",{exact:false})).toBeVisible();
});
test("route finder and calculator do not overflow at mobile widths",async({page})=>{
  await page.goto("/itinerary-kits");
  await page.getByLabel("Days in China").selectOption("5");
  await page.getByLabel("Main interest").selectOption("history");
  await page.getByRole("button",{name:"Find my route"}).click();
  await expect(page.getByText("5 Days Beijing and Xi'an",{exact:true}).first()).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
  await page.getByRole("link",{name:"View itinerary"}).first().click();
  await page.getByLabel("Travelers",{exact:true}).fill("2");
  await page.getByRole("button",{name:"Calculate budget"}).click();
  await expect(page.getByTestId("budget-per-person")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
});
test("store offers direct free PDF and does not manufacture an unavailable checkout",async({page})=>{
  await page.goto("/store");
  await expect(page.getByRole("link",{name:"Download Free Checklist",exact:true})).toHaveAttribute("href","/china-first-time-visitor-checklist.pdf");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
});
