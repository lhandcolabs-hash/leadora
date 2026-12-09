import { expect, test } from "@playwright/test";
import { build } from "esbuild";
import { readFile } from "node:fs/promises";

test("tooltip stays open over its description and Escape dismisses hover and keyboard focus", async ({
  page,
}) => {
  // Exercise the shared component without adding a public demonstration route.
  const { outputFiles } = await build({
    stdin: {
      contents: `
        import { createRoot } from "react-dom/client";
        import { Tooltip } from "./packages/ui/interactive";
        createRoot(document.getElementById("fixture")).render(
          <Tooltip id="explanation" label="Details" description="Source details" />
        );`,
      resolveDir: process.cwd(),
      loader: "tsx",
    },
    define: { "process.env.NODE_ENV": '"production"' },
    jsx: "automatic",
    bundle: true,
    write: false,
  });
  await page.setContent('<!doctype html><div id="fixture"></div>');
  await page.addStyleTag({
    content: await readFile("packages/ui/components.css", "utf8"),
  });
  await page.addScriptTag({ content: outputFiles[0]!.text });
  const trigger = page.getByRole("button", { name: "Details" });
  const tooltip = page.getByRole("tooltip");
  await trigger.hover();
  await expect(tooltip).toBeVisible();
  await tooltip.hover();
  await expect(tooltip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tooltip).toBeHidden();
  await page.mouse.move(300, 300);
  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();
  await expect(tooltip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tooltip).toBeHidden();
  await expect(trigger).toBeFocused();
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`theme toggle has an accessible name and contrasting keyboard focus in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    const control = page.getByRole("button", {
      name: "Dark theme",
      exact: true,
    });
    await page.keyboard.press("Tab");
    await control.focus();
    const ratio = await control.evaluate((el) => {
      function luminance(rgb: string) {
        const values = rgb
          .match(/\d+/g)!
          .map((value) => Number(value) / 255)
          .map((value) =>
            value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
          );
        return values[0]! * 0.2126 + values[1]! * 0.7152 + values[2]! * 0.0722;
      }
      const focus = getComputedStyle(el);
      if (focus.outlineStyle === "none" || parseFloat(focus.outlineWidth) < 2)
        return 0;
      const ring = luminance(focus.outlineColor);
      const surface = luminance(
        getComputedStyle(el.closest("header")!).backgroundColor,
      );
      return (
        (Math.max(ring, surface) + 0.05) / (Math.min(ring, surface) + 0.05)
      );
    });
    expect(ratio).toBeGreaterThanOrEqual(3);
  });
}

test("header and footer use the selected transparent logo across navigation", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  for (const theme of ["dark", "light", "dark"] as const) {
    for (const region of ["banner", "contentinfo"] as const) {
      const home = page
        .getByRole(region)
        .getByRole("link", { name: "LEADORA home" });
      const image = home.getByRole("img", { name: "LEADORA" });
      await expect(image).toHaveClass(`brand-${theme}`);
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((img) => (img as HTMLImageElement).naturalHeight),
        )
        .toBe(156);
      await expect(home).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
      await expect(home).toHaveCSS("box-shadow", "none");
    }
    await page.getByRole("button", { name: "Dark theme" }).click();
    await page.goto("/docs/");
  }
});
