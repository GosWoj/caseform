import { test, expect } from "./fixtures";
import { AxeBuilder } from "@axe-core/playwright";
test("keyboard users can open filters, dismiss them and select a view", async ({
  page,
  browserName,
}) => {
  // Safari on macOS uses Option-Tab to include buttons in the tab order.
  const tabKey =
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab";
  await page.goto("/");
  const themeToggle = page.getByLabel("Toggle theme");
  await themeToggle.focus();
  await page.keyboard.press("Enter");
  await expect(themeToggle).toBeFocused();
  const search = page.getByRole("searchbox", { name: "Search cases" });
  await search.focus();
  await page.keyboard.press(tabKey);
  const filters = page.getByRole("button", { name: "Filters", exact: true });
  await expect(filters).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Filters" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(filters).toBeFocused();
  await page.keyboard.press(tabKey);
  await page.keyboard.press(tabKey);
  await page.keyboard.press("Space");
  const tab = page.getByRole("button", { name: "In progress" });
  await expect(tab).toBeFocused();
  await expect(tab).toHaveAttribute("aria-pressed", "true");
});
test("primary screens pass automated WCAG A and AA checks", async ({
  page,
}) => {
  for (const hash of ["cases", "case-study-spotify", "lessons", "progress"]) {
    await page.goto("/#" + hash);
    await expect(page.locator("h1")).toBeVisible();
    for (const dark of [false, true]) {
      const theme = dark ? "dark" : "light";
      if (
        (await page
          .locator("html")
          .evaluate((el) => el.classList.contains("dark"))) !== dark
      )
        await page.getByLabel("Toggle theme").click();
      await expect(page.locator("html")).toHaveClass(dark ? "dark" : "");
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect
        .soft(
          result.violations.map((v) => [
            v.id,
            v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
          ]),
          hash + " " + theme,
        )
        .toEqual([]);
    }
  }
});
