import { test as base, type Page } from "@playwright/test";
import { saveCoverage } from "../coverage";
declare global {
  interface Window {
    __coverage__?: unknown;
  }
}
export type { Page };
export { expect } from "@playwright/test";

async function capture(page: Page) {
  if (process.env.CASEFORM_COVERAGE === "1")
    saveCoverage(await page.evaluate(() => window.__coverage__));
}

export const test = base.extend({
  context: async ({ context }, use) => {
    await use(context);
    for (const page of context.pages()) await capture(page);
  },
});

// The old document and its counters disappear on reload. Await the snapshot before navigating.
export async function reload(page: Page) {
  await capture(page);
  await page.reload();
}

export async function exportAndClear(page: Page) {
  const download = page.waitForEvent("download");
  await page.getByText("Export", { exact: true }).click();
  const path = await (await download).path();
  await page.evaluate(() => localStorage.clear());
  await reload(page);
  return path;
}
export async function restoreBackup(
  page: Page,
  path?: string,
  action: "accept" | "dismiss" = "accept",
) {
  const confirmation = page
    .waitForEvent("dialog")
    .then((dialog) => dialog[action]());
  await page.locator("#backup").setInputFiles(
    path ?? {
      name: "empty.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify({ days: [], daily: {}, records: {} })),
    },
  );
  await confirmation;
}
