import { parseProgress } from "../../src/services/progress";
import {
  reload,
  exportAndClear,
  restoreBackup,
  test,
  expect,
} from "./fixtures";

import { featured } from "../../src/catalog";
const spotify = "/#case-study-spotify";
test("separate tabs preserve drafts, bookmarks and theme", async ({
  page,
  context,
}) => {
  const other = await context.newPage();
  await Promise.all([page.goto(spotify), other.goto("/")]);
  await page.fill("textarea", "First draft");
  await other.getByLabel("Toggle theme").click();
  await expect(page.locator("html")).toHaveClass("dark");
  await reload(page);
  await expect(page.locator("textarea")).toHaveValue("First draft");
  await Promise.all([
    page.fill("textarea", "Updated draft"),
    other.getByLabel("Save Spotify case").click(),
  ]);
  await expect(page.locator("html")).toHaveClass("dark");
  await expect
    .poll(async () => {
      const raw = await page.evaluate(() =>
        localStorage.getItem("caseform-v1"),
      );
      return raw ? parseProgress(raw).records["case-study-spotify"] : undefined;
    })
    .toMatchObject({ draft: "Updated draft", saved: true });
  await reload(page);
  await expect(page.locator("textarea")).toHaveValue("Updated draft");
  await expect(page.getByLabel("Save Spotify case")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});
test("blocked writes keep drafts in memory and show a persistent warning", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Full", "QuotaExceededError");
    };
  });
  await page.goto(spotify);
  await page.fill("textarea", "Keep this");
  await expect(page.locator("#save-status")).toContainText("Not saved");
  await page.click(".back");
  await page.click(".hero a");
  await expect(page.locator("textarea")).toHaveValue("Keep this");
  await expect(page.locator("#save-status")).toContainText("Not saved");
});
test("corrupt nested progress cannot render markup or crash the editor", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "caseform-v1",
      JSON.stringify({
        records: { "case-study-spotify": { draft: 42 } },
        days: [],
        daily: {},
      }),
    ),
  );
  await reload(page);
  await page.click(".hero a");
  await expect(page.locator("textarea")).toHaveValue("");
  await expect(page.locator("#save-status")).toContainText("Not saved");
});
test("expired timer stops, leaves the answer editable and resets", async ({
  page,
}) => {
  if (!featured) throw new Error("Missing featured case");
  await page.clock.install();
  await page.goto("/#" + featured.id);
  await page.click("#timer");
  await page.clock.fastForward(featured.minutes * 60000);
  await expect(page.locator("#timer")).toHaveText("0:00");
  await expect(page.locator("#toast")).toContainText("Time is up");
  await page.fill("textarea", "Still editing");
  await reload(page);
  await expect(page.locator("textarea")).toHaveValue("Still editing");
  await expect(page.locator("#timer")).toHaveText("0:00");
  await page.getByLabel("Reset timer").click();
  await expect(page.locator("#timer")).toHaveText(featured.minutes + ":00");
});
test("export and restore a real backup, reject malformed input", async ({
  page,
}) => {
  await page.goto(spotify);
  await page.fill("textarea", "<b>My reasoning</b>");
  await page.click('nav a[href="#progress"]');
  const path = await exportAndClear(page);
  await expect(page.getByText("No unfinished cases.")).toBeVisible();
  await restoreBackup(page, path);
  await expect(page.locator("#toast")).toHaveText("Progress restored.");
  await page.locator("#backup").setInputFiles({
    name: "broken.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      '{"days":[],"daily":{},"records":{"bad":{"points":"HTML"}}}',
    ),
  });
  await expect(page.locator("#toast")).toContainText("Invalid backup");
  await reload(page);
  await page.click("article a");
  await expect(page.locator("textarea")).toHaveValue("<b>My reasoning</b>");
});
test("overlapping edits preserve both answers after a reload", async ({
  page,
  context,
}) => {
  const other = await context.newPage();
  await Promise.all([page.goto(spotify), other.goto(spotify)]);
  await page.locator("textarea").focus();
  await other.fill("textarea", "<b>Other version</b>");
  await expect(page.locator("#draft-notice")).toContainText("Another tab");
  await expect(page.locator("[data-check]").first()).toBeDisabled();
  await page.fill("textarea", "My version");
  await expect(page.locator("[data-check]").first()).toBeEnabled();
  await expect(page.locator("#draft-notice")).toBeEmpty();
  await reload(page);
  await expect(page.locator("textarea")).toHaveValue("My version");
  await page.locator("#versions summary").click();
  await expect(page.locator("#versions .pre")).toHaveText(
    "<b>Other version</b>",
  );
  await expect(page.locator("#versions b")).toHaveCount(0);
});

test("cancelling restore leaves the saved answer untouched", async ({
  page,
}) => {
  await page.goto(spotify);
  await page.fill("textarea", "Keep this");
  await page.click('nav a[href="#progress"]');
  await restoreBackup(page, undefined, "dismiss");
  await reload(page);
  await page.goto(spotify);
  await expect(page.locator("textarea")).toHaveValue("Keep this");
});
test("without Web Locks the fallback still saves on this device", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "locks", { value: undefined }),
  );
  await page.goto(spotify);
  await page.fill("textarea", "Local copy");
  await reload(page);
  await expect(page.locator("textarea")).toHaveValue("Local copy");
});
