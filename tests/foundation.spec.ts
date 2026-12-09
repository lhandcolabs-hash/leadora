import { healthResponse } from "@leadora/core";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the local Worker serves the health contract over HTTP", async ({
  request,
}) => {
  const result = await request.get("http://127.0.0.1:8787/api/health");
  expect(result.status()).toBe(200);
  expect(healthResponse.safeParse(await result.json()).success).toBe(true);
});

for (const width of [320, 768, 1440, 1920]) {
  test(`the static foundation works at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Discover. Qualify.Connect. Grow.",
    );
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page
        .getByRole("img", { name: "LEADORA", exact: true })
        .evaluate((element) => (element as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
    await page.getByRole("link", { name: "Explore the foundation" }).click();
    await expect(page).toHaveURL(/#notes$/);
    await page.locator("summary").first().focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText(/This page is exported/)).toBeVisible();
    const scan = await new AxeBuilder({ page })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22a",
        "wcag22aa",
      ])
      .analyze();
    expect(scan.violations).toEqual([]);
  });
}
