import { test, expect, reload, restoreBackup } from "./fixtures";
import { parseProgress } from "../../src/services/progress";

const spotify = "/#case-study-spotify";
test("a rejected browser lock shows a warning and keeps the unsaved draft", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "locks", {
      value: { request: () => Promise.reject(new Error("Lock denied")) },
    }),
  );
  await page.clock.install();
  await page.goto(spotify);
  await page.fill("textarea", "Unsaved answer");
  await expect(page.locator("#save-status")).toContainText("Not saved");
  await expect(page.locator("textarea")).toHaveValue("Unsaved answer");
  await page.click('nav a[href="#progress"]');
  await page.clock.fastForward(4000);
  await expect(page.locator("#toast")).toBeEmpty();
  await restoreBackup(page);
  await expect(page.locator("#toast")).toContainText("Could not save");
  await page.goto(spotify);
  await expect(page.locator("textarea")).toHaveValue("Unsaved answer");
});

test("reloading flushes an edit even when another tab holds the save lock", async ({
  page,
  context,
}) => {
  const other = await context.newPage();
  await other.goto("/");
  // Hold the real origin lock until the editor has reloaded.
  await other.evaluate(
    () =>
      new Promise<void>((resolve) => {
        void navigator.locks.request(
          "caseform-v1",
          () =>
            new Promise<void>((release) => {
              window.addEventListener("release-lock", () => release(), {
                once: true,
              });
              resolve();
            }),
        );
      }),
  );
  await page.goto(spotify);
  await page.fill("textarea", "Pending edit");
  expect(
    await page.evaluate(() => localStorage.getItem("caseform-v1")),
  ).toBeNull();
  await reload(page);
  await other.evaluate(() => window.dispatchEvent(new Event("release-lock")));
  await expect(page.locator("textarea")).toHaveValue("Pending edit");
  const raw = await page.evaluate(() => localStorage.getItem("caseform-v1"));
  expect(parseProgress(raw ?? "").records["case-study-spotify"]?.draft).toBe(
    "Pending edit",
  );
});

test("a corrupt storage event leaves the open draft visible", async ({
  page,
  context,
}) => {
  await page.goto(spotify);
  await page.fill("textarea", "Good draft");
  const other = await context.newPage();
  await other.goto("/");
  await expect
    .poll(() => other.evaluate(() => localStorage.getItem("caseform-v1")))
    .toContain("Good draft");
  await other.evaluate(() => localStorage.setItem("caseform-v1", "{"));
  await expect(page.locator("#save-status")).toContainText("Not saved");
  await expect(page.locator("textarea")).toHaveValue("Good draft");
});
