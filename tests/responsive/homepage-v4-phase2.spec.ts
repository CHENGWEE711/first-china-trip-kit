import { expect, test } from "@playwright/test";

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`V4 homepage planning entry points at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your first China trip, made easy.");
    const hero = page.locator("#home-hero");
    await expect(hero.getByRole("link", { name: "Plan Your First China Trip" })).toHaveAttribute("href", "/start-here");
    await expect(hero.getByRole("link", { name: "Set Up Payments & Apps" })).toHaveAttribute("href", "/payments-and-apps");
    await expect(hero.getByRole("link", { name: "Check my arrival readiness" })).toHaveAttribute("href", "/tools/china-arrival-readiness-checker");
    const tasks = page.locator("#home-tasks a");
    await expect(tasks).toHaveCount(4);
    expect(await tasks.evaluateAll((links) => links.map((link) => link.getAttribute("href")))).toEqual([
      "/visa-free-transit", "/payments-and-apps", "/city-kits", "/itinerary-kits",
    ]);
    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      tasks: Array.from(document.querySelectorAll("#home-tasks a"), (link) => {
        const box = link.getBoundingClientRect();
        return { width: box.width, height: box.height, left: box.left, right: box.right };
      }),
      destinationBeforeGuides: !!(document.querySelector("#home-trending")!.compareDocumentPosition(document.querySelector("#home-popular")!) & Node.DOCUMENT_POSITION_FOLLOWING),
    }));
    expect(layout.overflow).toBe(false);
    expect(layout.tasks.every((box) => box.width >= 44 && box.height >= 44 && box.left >= -1 && box.right <= width + 1)).toBe(true);
    expect(layout.destinationBeforeGuides).toBe(true);
    if (width < 1280) {
      await page.getByRole("button", { name: "Open navigation menu" }).click();
      await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("button", { name: "Open navigation menu" })).toBeFocused();
    }
    await tasks.filter({ hasText: "Choose My First Cities" }).click();
    await expect(page).toHaveURL(/\/city-kits$/);
  });
}
