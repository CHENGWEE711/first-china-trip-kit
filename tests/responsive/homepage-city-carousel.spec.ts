import { expect, test } from "@playwright/test";

const cities = [
  ["Shanghai", "shanghai"], ["Beijing", "beijing"], ["Guangzhou", "guangzhou"],
  ["Shenzhen", "shenzhen"], ["Chengdu", "chengdu"], ["Xi’an", "xian"],
  ["Hangzhou", "hangzhou"], ["Suzhou", "suzhou"],
] as const;

test("City carousel exposes all eight real images and correct city destinations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const carousel = page.getByTestId("home-city-carousel");
  await expect(carousel).toBeVisible();
  await expect(carousel.getByRole("button", { name: "Play city slideshow" })).toBeVisible();
  for (const [name, slug] of cities) {
    await carousel.getByRole("button", { name: `Show ${name}`, exact: true }).click();
    const link = carousel.locator(`a[href="/city-kits/${slug}"]`);
    await expect(link).toBeVisible();
    await expect.poll(() => link.locator("img").evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(carousel.locator('a[href*="license"]')).toBeVisible();
    await expect(carousel.getByRole("button", { name: `Show ${name}`, exact: true })).toHaveAttribute("aria-pressed", "true");
  }
  await carousel.getByRole("button", { name: "Next city" }).click();
  await expect(carousel.locator('a[href="/city-kits/shanghai"]')).toBeVisible();
  await carousel.getByRole("button", { name: "Previous city" }).click();
  await expect(carousel.locator('a[href="/city-kits/suzhou"]')).toBeVisible();
  await carousel.getByRole("button", { name: "Show Beijing", exact: true }).click();
  await carousel.locator('a[href="/city-kits/beijing"]').click();
  await expect(page).toHaveURL(/\/city-kits\/beijing\/?$/);
});

test("City carousel rotates automatically and can be paused @chromium-desktop-only", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const carousel = page.getByTestId("home-city-carousel");
  await expect(carousel.locator('a[href="/city-kits/shanghai"]')).toBeVisible();
  await expect(carousel.locator('a[href="/city-kits/beijing"]')).toBeVisible({ timeout: 9000 });
  await carousel.getByRole("button", { name: "Pause city slideshow" }).click();
  await expect(carousel.getByRole("button", { name: "Play city slideshow" })).toBeVisible();
  const destination = await carousel.locator('a[href^="/city-kits/"]').getAttribute("href");
  await page.waitForTimeout(6500);
  await expect(carousel.locator('a[href^="/city-kits/"]')).toHaveAttribute("href", destination!);
});
