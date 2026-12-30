import { expect, test, type Page } from "@playwright/test";

const representativeRoutes = [
  "/",
  "/start-here",
  "/guides",
  "/guides/how-to-pay-in-china-as-a-foreigner",
  "/guides/best-apps-for-traveling-in-china",
  "/guides/china-240-hour-visa-free-transit-guide",
  "/city-kits",
  "/city-kits/beijing",
  "/city-kits/shanghai",
  "/city-kits/shenzhen",
  "/itinerary-kits",
  "/itinerary-kits/3-days-in-shanghai",
  "/itinerary-kits/10-days-classic-china-itinerary",
  "/itinerary-kits/240-hour-visa-free-china-itinerary",
  "/store",
  "/tools",
  "/tools/china-trip-duration-planner",
  "/tools/city-route-picker",
  "/tools/essential-apps-checklist",
  "/tools/visa-free-eligibility-checker",
  "/contact",
  "/about",
] as const;

const legacyRoutes = [
  ["/cities", "/city-kits"],
  ["/cities/beijing", "/city-kits/beijing"],
  ["/cities/chengdu", "/city-kits/chengdu"],
  ["/cities/guangzhou", "/city-kits/guangzhou"],
  ["/cities/hangzhou", "/city-kits/hangzhou"],
  ["/cities/shanghai", "/city-kits/shanghai"],
  ["/cities/shenzhen", "/city-kits/shenzhen"],
  ["/cities/suzhou", "/city-kits/suzhou"],
  ["/cities/xian", "/city-kits/xian"],
  ["/itineraries", "/itinerary-kits"],
  ["/itineraries/10-days-classic-china-itinerary", "/itinerary-kits/10-days-classic-china-itinerary"],
  ["/itineraries/240-hour-visa-free-china-itinerary", "/itinerary-kits/240-hour-visa-free-china-itinerary"],
  ["/itineraries/3-days-in-beijing", "/itinerary-kits/3-days-in-beijing"],
  ["/itineraries/3-days-in-shanghai", "/itinerary-kits/3-days-in-shanghai"],
  ["/itineraries/4-days-in-beijing", "/itinerary-kits/4-days-in-beijing"],
  ["/itineraries/5-days-beijing-and-xian", "/itinerary-kits/5-days-beijing-and-xian"],
  ["/itineraries/7-days-shanghai-hangzhou-suzhou", "/itinerary-kits/7-days-shanghai-hangzhou-suzhou"],
] as const;

async function installAnalyticsRecorder(page: Page) {
  await page.evaluate(() => {
    sessionStorage.setItem("__phaseEEvents", "[]");
    window.gtag = (_command, eventName) => {
      const events = JSON.parse(sessionStorage.getItem("__phaseEEvents") || "[]") as string[];
      events.push(eventName);
      sessionStorage.setItem("__phaseEEvents", JSON.stringify(events));
    };
  });
}

async function analyticsEvents(page: Page) {
  return page.evaluate(() =>
    JSON.parse(sessionStorage.getItem("__phaseEEvents") || "[]") as string[],
  );
}

test("representative routes stay usable without console errors, broken images, or overflow", async ({ page }) => {
  test.setTimeout(150_000);

  for (const route of representativeRoutes) {
    await test.step(route, async () => {
      const routePage = await page.context().newPage();
      const errors: string[] = [];
      routePage.on("console", (message) => {
        if (["error", "assert"].includes(message.type())) errors.push(message.text());
      });
      routePage.on("pageerror", (error) => errors.push(error.message));
      const response = await routePage.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.status(), route).toBe(200);
      await expect(routePage.locator("h1"), `${route} H1`).toHaveCount(1);
      await routePage.waitForTimeout(100);
      const state = await routePage.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        mixedContent: Array.from(document.querySelectorAll<HTMLImageElement | HTMLScriptElement>('img[src^="http:"], script[src^="http:"]')).map((node) => node.getAttribute("src")),
        missingAlt: Array.from(document.images).filter((image) => !image.hasAttribute("alt")).length,
        brokenVisibleImages: Array.from(document.images).filter((image) => {
          const box = image.getBoundingClientRect();
          return box.width > 0 && box.height > 0 && image.complete && image.naturalWidth === 0;
        }).length,
      }));
      expect(state.overflow, `${route} overflow`).toBe(false);
      expect(state.mixedContent, `${route} mixed content`).toEqual([]);
      expect(state.missingAlt, `${route} missing alt`).toBe(0);
      expect(state.brokenVisibleImages, `${route} broken image`).toBe(0);
      expect(errors, `${route} browser errors`).toEqual([]);
      await routePage.close();
    });
  }

  const missingPage = await page.context().newPage();
  const missing = await missingPage.goto("/phase-e-page-that-does-not-exist");
  expect(missing?.status()).toBe(404);
  const robotsDirectives = await missingPage.locator('meta[name="robots"]').evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("content") || ""),
  );
  expect(robotsDirectives.length).toBeGreaterThan(0);
  expect(robotsDirectives.every((directive) => directive.includes("noindex"))).toBe(true);
  await missingPage.close();
});

test("Itinerary Kits runtime ItemList matches all visible cards and canonical routes", { tag: "@chromium-desktop-only" }, async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-desktop", "Structured data needs one runtime verification.");
  await page.goto("/itinerary-kits");
  const visibleCards = await page.locator("main article").count();
  const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
    scripts.map((script) => JSON.parse(script.textContent || "{}")),
  );
  const itemList = schemas.flatMap((schema) => Array.isArray(schema) ? schema : [schema])
    .find((schema) => schema["@type"] === "ItemList");
  expect(itemList).toBeTruthy();
  expect(itemList.numberOfItems).toBe(visibleCards);
  expect(itemList.itemListElement).toHaveLength(visibleCards);
  expect(itemList.itemListElement.map((item: { position: number }) => item.position)).toEqual(
    Array.from({ length: visibleCards }, (_, index) => index + 1),
  );
  for (const item of itemList.itemListElement as Array<{ url: string; image: string }>) {
    expect(item.url).toMatch(/^https:\/\/www\.firstchinatripkit\.com\/itinerary-kits\//);
    expect(item.url).not.toContain("/itineraries/");
    expect(item.image).toMatch(/^https:\/\/www\.firstchinatripkit\.com\//);
  }
});

test("all 17 legacy URLs are single-hop 301 and every sitemap URL is canonical 200", { tag: "@chromium-desktop-only" }, async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-desktop", "Network matrix needs one verification.");
  for (const [legacy, destination] of legacyRoutes) {
    const response = await request.get(legacy, { maxRedirects: 0 });
    expect(response.status(), legacy).toBe(301);
    expect(response.headers().location, legacy).toBe(destination);
    const target = await request.get(destination, { maxRedirects: 0 });
    expect(target.status(), destination).toBe(200);
  }

  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse.status()).toBe(200);
  const sitemap = await sitemapResponse.text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  expect(urls).toHaveLength(64);
  expect(urls).toEqual(
    expect.arrayContaining([
      "https://www.firstchinatripkit.com/landing/pay-in-china",
      "https://www.firstchinatripkit.com/landing/china-visa-free",
      "https://www.firstchinatripkit.com/landing/china-checklist",
      "https://www.firstchinatripkit.com/tools/china-arrival-readiness-checker",
      "https://www.firstchinatripkit.com/products/china-arrival-setup-bundle",
      "https://www.firstchinatripkit.com/guides/can-i-link-a-foreign-card-to-alipay-in-china",
    ]),
  );
  for (const url of urls) {
    const path = new URL(url).pathname;
    expect(path).not.toMatch(/^\/(cities|itineraries)(?:\/|$)/);
    expect(path).not.toContain("thank-you");
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    const contentType = response.headers()["content-type"] || "";
    if (contentType.includes("text/html")) {
      const html = await response.text();
      expect(html, `${path} noindex`).not.toMatch(/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i);
      const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];
      expect(canonical, `${path} canonical`).toBeTruthy();
      expect(canonical!.replace(/\/$/, ""), `${path} canonical`).toBe(url.replace(/\/$/, ""));
    }
  }
});

test("representative OG images load and official links use safe HTTPS behavior", { tag: "@chromium-desktop-only" }, async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-desktop", "Metadata and external-link audit needs one verification.");
  for (const route of [
    "/",
    "/guides/how-to-pay-in-china-as-a-foreigner",
    "/city-kits/beijing",
    "/itinerary-kits/240-hour-visa-free-china-itinerary",
    "/store",
  ]) {
    await page.goto(route);
    const imageUrl = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(imageUrl, route).toBeTruthy();
    const response = await request.get(new URL(imageUrl!).pathname);
    expect(response.status(), imageUrl!).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/^image\//);
  }

  for (const route of [
    "/guides/how-to-pay-in-china-as-a-foreigner",
    "/guides/china-240-hour-visa-free-transit-guide",
    "/itinerary-kits/240-hour-visa-free-china-itinerary",
  ]) {
    await page.goto(route);
    const officialLinks = page.locator('main a[target="_blank"]');
    for (let index = 0; index < await officialLinks.count(); index += 1) {
      const link = officialLinks.nth(index);
      await expect(link).toHaveAttribute("href", /^https:\/\//);
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAttribute("rel", /noreferrer/);
    }
  }
});

test("configured form stubs expose loading, success, privacy-safe URLs, and single analytics events", { tag: "@chromium-desktop-only" }, async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-desktop", "One deterministic form integration test is sufficient.");
  await page.route("**/api/contact", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, message: "Thanks! Your China trip question has been saved.", provider: "supabase" }) });
  });
  await page.goto("/contact");
  await installAnalyticsRecorder(page);
  await page.getByLabel("Name", { exact: true }).focus();
  await page.getByRole("textbox", { name: "Email", exact: true }).focus();
  await page.getByLabel("Name", { exact: true }).fill("Site QA Test");
  await page.getByRole("textbox", { name: "Email", exact: true }).fill("site-qa@example.com");
  await page.getByLabel("Main question", { exact: true }).fill("Automated production connectivity test. No response required.");
  await page.getByRole("button", { name: "Send question", exact: true }).click();
  await expect(page.getByRole("button", { name: "Saving...", exact: true })).toBeDisabled();
  await expect(page.getByText("Thanks! Your China trip question has been saved.")).toBeVisible();
  let events = await analyticsEvents(page);
  expect(events.filter((event) => event === "contact_form_started")).toHaveLength(1);
  expect(events.filter((event) => event === "contact_form_submitted")).toHaveLength(1);

  await page.unroute("**/api/contact");
  await page.route("**/api/newsletter", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, message: "Thanks! You're subscribed.", provider: "supabase+brevo", delivery_status: "active" }) });
  });
  await page.goto("/");
  await installAnalyticsRecorder(page);
  await page.getByLabel("Email address").fill("site-qa@example.com");
  await page.getByRole("button", { name: "Get the checklist", exact: true }).click();
  await expect(page.getByRole("button", { name: "Saving...", exact: true })).toBeDisabled();
  await expect(page).toHaveURL("/thank-you");
  expect(page.url()).not.toContain("email=");
  events = await analyticsEvents(page);
  expect(events.filter((event) => event === "newsletter_subscribed")).toHaveLength(1);
});

test("Store exposes only working commercial actions and an honest paid-product state", { tag: "@chromium-desktop-only" }, async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-desktop", "One commercial-state verification is sufficient.");
  await page.goto("/store");

  const freeChecklist = page.getByRole("link", { name: "Download Free Checklist", exact: true }).first();
  await expect(freeChecklist).toBeVisible();
  const freeHref = await freeChecklist.getAttribute("href");
  expect(freeHref).toBeTruthy();
  if (freeHref!.startsWith("http")) {
    expect(freeHref).toMatch(/^https:\/\//);
    await expect(freeChecklist).toHaveAttribute("target", "_blank");
    await expect(freeChecklist).toHaveAttribute("rel", /noopener/);
  } else {
    expect(freeHref).toBe("/china-first-time-visitor-checklist.pdf");
    await expect(freeChecklist).toHaveAttribute("download", "");
  }

  for (const [name, slug] of [["Kit", "china-payment-apps-kit"], ["Bundle", "china-arrival-setup-bundle"]]) {
    await expect(page.getByRole("link", { name: "Explore the " + name + " →" })).toHaveAttribute("href", "/products/" + slug);
  }
  await expect(page.getByRole("button", { name: "Open the 5-page preview" })).toBeVisible();

  const payhipLinks = page.locator('a[href^="https://payhip.com"]');
  for (let index = 0; index < await payhipLinks.count(); index += 1) {
    const href = await payhipLinks.nth(index).getAttribute("href");
    const url = new URL(href!);
    expect(url.searchParams.get("utm_source"), href!).toBe("firstchinatripkit");
    expect(url.searchParams.get("utm_medium"), href!).toBe("website");
    expect(url.searchParams.get("utm_campaign"), href!).toBe("china_first_trip_launch");
    expect(url.searchParams.get("utm_content"), href!).toBeTruthy();
  }
});

test("tracked interactions emit each required event once", { tag: "@chromium-desktop-only" }, async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-desktop", "One analytics verification is sufficient.");
  await page.goto("/store");
  await installAnalyticsRecorder(page);
  const checklistAction = page.getByRole("link", { name: "Download Free Checklist", exact: true }).first();
  const checklistHref = await checklistAction.getAttribute("href");
  if (checklistHref?.startsWith("http")) {
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      checklistAction.click(),
    ]);
    await popup.close();
    await expect(page).toHaveURL("/store");
  } else {
    await checklistAction.click();
    await expect(page).toHaveURL("/thank-you");
  }
  let events = await analyticsEvents(page);
  const expectedChecklistEvent = checklistHref?.startsWith("http")
    ? "payhip_checklist_clicked"
    : "checklist_download_clicked";
  expect(events.filter((event) => event === expectedChecklistEvent)).toHaveLength(1);

  await page.goto("/tools/essential-apps-checklist");
  await installAnalyticsRecorder(page);
  for (const checkbox of await page.locator('input[type="checkbox"]').all()) await checkbox.check();
  events = await analyticsEvents(page);
  expect(events.filter((event) => event === "essential_apps_checklist_completed")).toHaveLength(1);

  await page.goto("/tools/visa-free-eligibility-checker");
  await installAnalyticsRecorder(page);
  for (const checkbox of await page.locator('input[type="checkbox"]').all()) await checkbox.check();
  events = await analyticsEvents(page);
  expect(events.filter((event) => event === "visa_free_checker_completed")).toHaveLength(1);
});

test("2027 product pages link to the original Payhip listings", async ({ page }) => {
  for (const [slug, id, price] of [
    ["china-payment-apps-kit", "Gu2XB", "$9.99"],
    ["china-arrival-setup-bundle", "aHw81", "$24.99"],
  ]) {
    for (const width of [390, 1366]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/products/" + slug);
      const buy = page.getByRole("link", {name: "Buy on Payhip · " + price});
      await expect(buy).toBeVisible();
      const url = new URL((await buy.getAttribute("href"))!);
      expect(url.origin + url.pathname).toBe("https://payhip.com/b/" + id);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator('img[alt$="2027 cover"]').first()).toHaveJSProperty("complete", true);
      expect(await page.locator('img[alt$="2027 cover"]').first().evaluate(e => (e as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
  }
});
