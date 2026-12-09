import { healthResponse } from "@leadora/core";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function checkAxe(page: Page) {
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
}

test("the local Worker serves the health contract over HTTP", async ({
  request,
}) => {
  const result = await request.get("http://127.0.0.1:8787/api/health");
  expect(result.status()).toBe(200);
  expect(healthResponse.safeParse(await result.json()).success).toBe(true);
});

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`the public site works at ${width}px in ${colorScheme} mode`, async ({
      page,
    }) => {
      const errors: string[] = [];
      const external: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("request", (request) => {
        if (!request.url().startsWith("http://127.0.0.1:4173/"))
          external.push(request.url());
      });
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        /Discover\. Qualify\.\s*Connect\. Grow\./,
      );
      await expect(page.getByText("Product concept")).toBeVisible();
      const logo = page
        .getByRole("banner")
        .getByRole("img", { name: "LEADORA" });
      expect(
        await logo.evaluate(
          (element) => (element as HTMLImageElement).naturalWidth,
        ),
      ).toBe(584);
      await expect(logo).toHaveClass(`brand-${colorScheme}`);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await expect(page.locator("html")).toHaveCSS("color-scheme", colorScheme);
      await expect(page.locator(".concept")).toHaveCSS(
        "animation-name",
        "none",
      );
      await page.keyboard.press("Tab");
      await expect(
        page.getByRole("link", { name: "Skip to content" }),
      ).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.locator("main")).toBeFocused();
      await expect(page).toHaveURL(/#main$/);
      await page
        .getByRole("link", { name: "Explore the workflow", exact: true })
        .click();
      await expect(page).toHaveURL(/#workflow$/);
      await page.locator(".faq-item summary").first().focus();
      await page.keyboard.press("Enter");
      await expect(page.getByText(/The plan is a free core/)).toBeVisible();
      await checkAxe(page);
      expect(errors).toEqual([]);
      expect(external).toEqual([]);
    });
  }
}

test("mobile menu works with Tab, Escape and Enter", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  const menu = page.locator(".mobile-menu > summary");
  const navigation = page.getByRole("navigation", {
    name: "Mobile navigation",
  });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(navigation).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    navigation.getByRole("link", { name: "Features" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(navigation).toBeHidden();
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#features$/);
  await expect(page.locator("#features")).toBeFocused();
  await expect(navigation).toBeHidden();
});

test("theme toggle persists on refresh and across routes", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Dark theme" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("link", { name: "Browse documentation" }).click();
  await expect(page).toHaveURL(/\/docs\/$/);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await toggle.click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
});

test("theme handles an invalid stored preference", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(() =>
    localStorage.setItem("leadora-theme", "invalid"),
  );
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
  await expect(
    page.getByRole("button", { name: "Dark theme" }),
  ).toHaveAttribute("aria-pressed", "true");
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`documentation tabs and dialog work with a keyboard in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/docs/");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
    const setup = page.getByRole("tab", { name: "Setup" });
    const contribute = page.getByRole("tab", { name: "Contribute" });
    await setup.focus();
    await page.keyboard.press("ArrowRight");
    await expect(contribute).toBeFocused();
    await expect(contribute).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("tabpanel", { name: "Contribute" }),
    ).toBeVisible();
    await page.keyboard.press("Home");
    await expect(setup).toBeFocused();
    const trigger = page.getByRole("button", {
      name: "What to include securely",
    });
    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Before reporting" });
    await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
    await checkAxe(page);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await checkAxe(page);
  });
}

test("static export metadata, headers, sitemap and not-found page", async ({
  page,
  request,
}) => {
  const response = await page.goto("/docs/");
  const headers = response?.headers();
  expect(headers?.["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers?.["content-security-policy"]).not.toContain("unsafe-");
  expect(headers?.["x-content-type-options"]).toBe("nosniff");
  expect(headers?.["permissions-policy"]).toContain("geolocation=()");
  expect(headers?.["referrer-policy"]).toBe("no-referrer");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://leadora.lhandcolabs.com/docs/",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://leadora.lhandcolabs.com/social.png",
  );
  for (const path of [
    "/social.png",
    "/icon.png",
    "/licenses/inter.txt",
    "/licenses/outfit.txt",
    "/licenses/lucide.txt",
  ]) {
    expect((await request.get(path)).ok()).toBe(true);
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://leadora.lhandcolabs.com/docs/");
  expect(sitemap).not.toContain("/app/");
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /app/",
  );
  expect((await page.goto("/app/private/"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "We couldn’t find that page.",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await expect(page).toHaveTitle("Page unavailable | LEADORA");
  await checkAxe(page);
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL("/");
});

test("local public links and fragment destinations resolve", async ({
  page,
  request,
}) => {
  for (const route of ["/", "/docs/"]) {
    await page.goto(route);
    const { hrefs, base } = await page
      .locator("a[href]")
      .evaluateAll((links) => ({
        hrefs: links.map((link) => link.getAttribute("href") ?? ""),
        base: document.baseURI,
      }));
    for (const href of new Set(hrefs)) {
      const link = new URL(href, base);
      if (link.origin !== new URL(base).origin) continue;
      const response = await request.get(link.pathname);
      expect(response.ok(), href).toBe(true);
      if (link.hash)
        expect(await response.text(), href).toContain(
          `id="${link.hash.slice(1)}"`,
        );
    }
  }
});

test("text reflows when the base type size doubles", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    640,
  );
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page
    .getByRole("link", { name: "Explore the workflow", exact: true })
    .click();
  await expect(page).toHaveURL(/#workflow$/);
});

test("the static homepage prioritizes Outfit and loads no framework runtime", async ({
  page,
  request,
}) => {
  const scripts: string[] = [];
  page.on("request", (entry) => {
    if (entry.resourceType() === "script") scripts.push(entry.url());
  });
  const homepage = await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  expect(scripts).toEqual([]);
  expect(homepage?.headers()["cache-control"]).toBe("no-cache");
  const font = await page
    .locator('link[rel="preload"][as="font"]')
    .getAttribute("href");
  expect(font).toMatch(/outfit-latin-wght-normal\.[\w-]+\.woff2$/);
  const fontResponse = await request.get(font!);
  expect(fontResponse.ok()).toBe(true);
  expect(fontResponse.headers()["cache-control"]).toContain("immutable");
  const logo = page.getByRole("banner").getByRole("img", { name: "LEADORA" });
  await expect(logo).toHaveAttribute("fetchpriority", "low");
  await expect(
    page.getByRole("button", { name: "Dark theme" }),
  ).toHaveAttribute("aria-pressed", /true|false/);
});
