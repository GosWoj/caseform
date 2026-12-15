import { test, expect } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { featured, lessons } from "../../src/catalog";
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
  await page.reload();
  await expect(page.locator("textarea")).toHaveValue("First draft");
  await Promise.all([
    page.fill("textarea", "Updated draft"),
    other.getByLabel("Save Spotify case").click(),
  ]);
  await expect(page.locator("html")).toHaveClass("dark");
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          JSON.parse(localStorage.getItem("caseform-v1")!).records[
            "case-study-spotify"
          ],
      ),
    )
    .toMatchObject({ draft: "Updated draft", saved: true });
  await page.reload();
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
  await page.reload();
  await page.click(".hero a");
  await expect(page.locator("textarea")).toHaveValue("");
  await expect(page.locator("#save-status")).toContainText("Not saved");
});
test("expired timer stops, leaves the answer editable and resets", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto(spotify);
  await page.click("#timer");
  await page.clock.fastForward(featured!.minutes * 60000);
  await expect(page.locator("#timer")).toHaveText("0:00");
  await expect(page.locator("#toast")).toContainText("Time is up");
  await page.fill("textarea", "Still editing");
  await page.reload();
  await expect(page.locator("textarea")).toHaveValue("Still editing");
  await expect(page.locator("#timer")).toHaveText("0:00");
  await page.getByLabel("Reset timer").click();
  await expect(page.locator("#timer")).toHaveText(featured!.minutes + ":00");
});
test("incorrect answers show feedback and a retry replaces the score", async ({
  page,
}) => {
  const lesson = lessons[0];
  await page.goto("/#" + lesson.id);
  for (const retry of [false, true]) {
    for (const q of lesson.quiz) {
      const picked =
        q.options[retry ? q.correct : (q.correct + 1) % q.options.length];
      await page
        .getByRole("button", { name: picked.text, exact: true })
        .click();
      await expect(page.locator("#question p")).toContainText(picked.feedback);
      await page.locator("#question summary").click();
      for (const opt of q.options)
        await expect(page.locator("#question")).toContainText(opt.feedback);
      await expect(page.locator("#question p")).toContainText(
        retry ? "Correct!" : "Incorrect.",
      );
      await expect(page.locator("#question .correct")).toBeDisabled();
      await page.click("#question .primary");
    }
    await expect(page.locator("#question")).toContainText(
      (retry ? lesson.quiz.length : 0) + "/" + lesson.quiz.length,
    );
    if (!retry) await page.getByText("Try again").click();
  }
  await page.click('nav a[href="#progress"]');
  await expect(
    page.locator("main a").filter({ hasText: lesson.title }),
  ).toContainText(lesson.quiz.length + "/" + lesson.quiz.length);
});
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
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect
      .soft(
        result.violations.map((v) => [
          v.id,
          v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
        ]),
        hash,
      )
      .toEqual([]);
  }
});
test("export and restore a real backup, reject malformed input", async ({
  page,
}) => {
  await page.goto(spotify);
  await page.fill("textarea", "<b>My reasoning</b>");
  await page.click('nav a[href="#progress"]');
  const download = page.waitForEvent("download");
  await page.getByText("Export", { exact: true }).click();
  const path = await (await download).path();
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByText("No unfinished cases.")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.locator("#backup").setInputFiles(path);
  await expect(page.locator("#toast")).toHaveText("Progress restored.");
  await page.locator("#backup").setInputFiles({
    name: "broken.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      '{"days":[],"daily":{},"records":{"bad":{"points":"HTML"}}}',
    ),
  });
  await expect(page.locator("#toast")).toContainText("Invalid backup");
  await page.reload();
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
  await page.fill("textarea", "My version");
  await expect(page.locator("#draft-notice")).toBeEmpty();
  await page.reload();
  await expect(page.locator("textarea")).toHaveValue("My version");
  await page.locator("#versions summary").click();
  await expect(page.locator("#versions .pre")).toHaveText(
    "<b>Other version</b>",
  );
  await expect(page.locator("#versions b")).toHaveCount(0);
});
