import { cases } from "../../src/catalog";
import { pilots } from "../../src/curriculum/pilot";
import {
  reload,
  exportAndClear,
  restoreBackup,
  test,
  expect,
  type Page,
} from "./fixtures";
async function assess(page: Page, answer: string, miss: boolean) {
  await page.locator("textarea").fill(answer);
  await page.click(".editor .primary");
  await expect(page.locator("#finish")).toBeDisabled();
  for (const input of await page.locator('[data-check][value="2"]').all()) {
    const id = await input.getAttribute("data-check");
    if (miss && id?.startsWith("experiment"))
      await page.locator(`[data-check="${id}"][value="0"]`).check();
    else await input.check();
  }
  await page.click("#finish");
  await expect(page.locator("#feedback")).toContainText(miss ? "80%" : "100%");
}
test("submissions keep immutable answers and skill changes across export and restore", async ({
  page,
}) => {
  await page.goto("/#case-study-spotify");
  await expect(page.locator(".hint")).toBeVisible();
  await page.locator("#difficulty").selectOption("Advanced");
  await expect(page.locator("#task")).toContainText("one experiment");
  await reload(page);
  await expect(page.locator("#difficulty")).toHaveValue("Advanced");
  await assess(page, "<b>First draft</b>", true);
  await expect(page.locator("#feedback .suggestion")).toContainText(
    "Google Maps",
  );
  await expect(page.locator("#feedback")).toContainText("lost minutes");
  await page.getByText("Revise answer").click();
  await assess(page, "Revised answer", false);
  await page.click('nav a[href="#progress"]');
  await expect(page.locator(".attempt")).toHaveCount(2);
  const path = await exportAndClear(page);
  await expect(page.locator(".attempt")).toHaveCount(0);
  await restoreBackup(page, path);
  await expect(page.locator(".attempt")).toHaveCount(2);
  const item = page.locator(".attempt").first();
  await item.locator("summary").first().click();
  await expect(item).toContainText("+20 pp");
  await expect(item.locator(".compare")).toContainText("<b>First draft</b>");
  await expect(item.locator(".compare")).toContainText("Revised answer");
  await expect(item.locator(".compare b")).toHaveCount(0);
  await expect(page.locator(".skills")).toContainText("1 distinct case");
});
test("Grove shows the correct case logos in both themes at mobile and desktop widths", async ({
  page,
}) => {
  for (const id of ["airbnb", "google-maps"]) {
    await page.goto("/#case-study-" + id);
    await assess(page, "Review", true);
  }
  await page.goto("/#progress");
  await expect(page.locator(".attempt .logo-maps")).toBeVisible();
  await expect(page.locator(".attempt .logo-airbnb")).toBeVisible();
  await expect(page.locator(".suggestion .logo-spotify")).toBeVisible();
  for (const theme of ["light", "dark"]) {
    await expect(page.locator(".misses")).toContainText("2 of 2");
    await expect(page.locator("html")).toHaveClass(
      theme === "dark" ? "dark" : "",
    );
    for (const width of [320, 390, 768, 1100, 1440]) {
      await page.setViewportSize({ width, height: 840 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        theme + " " + width,
      ).toBe(true);
    }
    await page.getByLabel("Toggle theme").click();
  }
});
test("the library, featured case and guided links display company marks", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".hero .logo-spotify")).toBeVisible();
  for (const name of ["spotify", "maps", "airbnb"])
    await expect(page.locator(".pilot-links .logo-" + name)).toBeVisible();
  await expect(page.locator("article .logo img, article .logo i")).toHaveCount(
    await page.locator("article").count(),
  );
  await page
    .locator("article .logo img")
    .evaluateAll((images) =>
      Promise.all(
        images.map((img) =>
          img instanceof HTMLImageElement
            ? img.decode()
            : Promise.reject(new Error("Missing logo image")),
        ),
      ),
    );
});

test("editing a standard case invalidates its completed review after reload", async ({
  page,
}) => {
  const topic = cases.find((t) => !pilots[t.id]);
  if (!topic) throw new Error("Missing standard case");
  await page.goto("/#" + topic.id);
  await page.fill("textarea", "Initial answer");
  await page.click(".editor .primary");
  for (const option of await page
    .locator('[data-action=rating][value="3"]')
    .all())
    await option.check();
  await page.click("#finish");
  await expect(page.locator("#finish")).toHaveText("Completed");
  await page.fill("textarea", "Another answer");
  await reload(page);
  await page.click(".editor .primary");
  await expect(page.locator("#finish")).toBeDisabled();
  await expect(page.locator("[data-action=rating]:checked")).toHaveCount(0);
  await expect(page.locator("#score")).toContainText(
    "0 of " + topic.scenario.rubric.length,
  );
});
