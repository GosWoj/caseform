import { pilots, entries } from "../../src/curriculum/pilot";
import { test, expect, reload } from "./fixtures";
import { at } from "../../src/services/quiz";
import { cases, lessons, featured } from "../../src/catalog";

test("search, filters, saved cases and theme survive the intended transitions", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator("article");
  await expect(cards).toHaveCount(cases.length);
  await cards.first().locator("button").click();
  await page.getByLabel("Toggle theme").click();
  await reload(page);
  await expect(page.locator("html")).toHaveClass("dark");
  await page.getByText("Saved", { exact: true }).click();
  await expect(cards).toHaveCount(1);
  await page.getByText("All cases").click();
  await page.click("#filter");
  await page.locator("select").first().selectOption({ label: "Root cause" });
  await page.getByText("Apply filters").click();
  await expect(cards).toHaveCount(
    cases.filter((t) => t.skill === "Root cause").length,
  );
  await page.fill("input", "Chess");
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText("Chess.com");
});
test("restores legacy drafts safely and pauses the timer on navigation", async ({
  page,
}) => {
  await page.goto("/");
  if (!featured) throw new Error("Missing featured case");
  const draft = "<b>My analysis</b> & notes";
  await page.evaluate(
    ({ draft, id }) =>
      localStorage.setItem(
        "caseform-v1",
        JSON.stringify({
          records: { [id]: { draft } },
          days: [],
          daily: {},
        }),
      ),
    { draft, id: featured.id },
  );
  await reload(page);
  await page.click(".hero a");
  await expect(page.locator("textarea")).toHaveValue(draft);
  await page.clock.install();
  await page.click("#timer");
  await page.clock.fastForward(1000);
  await expect(page.locator("#timer")).toHaveText(featured.minutes - 1 + ":59");
  await page.click("#timer");
  await page.clock.fastForward(60000);
  await expect(page.locator("#timer")).toHaveText(featured.minutes - 1 + ":59");
  await page.click("#timer");
  await page.click(".back");
  await page.click(".hero a");
  await expect(page.locator("#timer")).toHaveAccessibleName(
    /^Start timer \d+:\d{2}$/,
  );
  await page.click("[data-action=resetTimer]");
  await expect(page.locator("#timer")).toContainText(featured.minutes + ":00");
});
test("all case briefs, model answers, self-reviews and scores", async ({
  page,
}) => {
  for (const t of cases) {
    await page.goto("/#" + t.id);
    await expect(page.locator("h1")).toHaveText(t.scenario.title);
    await page.fill("textarea", "My case analysis");
    await page.click(".editor .border");
    await expect(page.locator("#model")).toBeVisible();
    await expect(page.locator("#model")).toContainText(/.{30}/);
    await page.click(".editor .primary");
    await expect(page.locator("#finish")).toBeDisabled();
    const pilot = pilots[t.id];
    const strong = page.locator(
      pilot ? 'input[data-check][value="2"]' : 'input[value="3"]',
    );
    await expect(strong).toHaveCount(
      pilot ? entries(pilot).length : t.scenario.rubric.length,
    );
    for (const option of await strong.all()) await option.check();
    await page.click("#finish");
    await expect(page.locator("#finish")).toHaveText("Completed");
  }
  await reload(page);
  await page.click('nav a[href="#progress"]');
  await expect(page.locator("main")).toContainText(
    `${cases.length}/${cases.length}`,
  );
  await page.goto("/#case-study-spotify");
  const pageChecks = await page.locator(".criterion").count();
  await page.fill("textarea", "Updated");
  await page.click(".editor .primary");
  await expect(page.locator("#finish")).toBeDisabled();
  await expect(page.locator("#score")).toContainText("0 of " + pageChecks);
});
test("daily question and all lesson quizzes", async ({ page }) => {
  await page.goto("/#lessons");
  const daily = page.locator(".option").first();
  const chosen = await daily.innerText();
  await daily.click();
  await reload(page);
  await expect(
    page.getByRole("button", { name: chosen, exact: true }),
  ).toBeDisabled();
  await expect(
    page.locator(".option.wrong,.option.correct").filter({ hasText: chosen }),
  ).toHaveCount(1);
  for (const t of lessons) {
    await page.goto("/#" + t.id);
    await expect(page.locator("h1")).toHaveText(t.lesson.title);
    for (const q of t.quiz) {
      await page
        .getByRole("button", {
          name: at(q.options, q.correct).text,
          exact: true,
        })
        .click();
      await expect(page.locator("#question p")).toContainText("Correct!");
      await page.click("#question .primary");
    }
    await expect(page.locator("#question")).toContainText(
      `${t.quiz.length}/${t.quiz.length}`,
    );
  }
});
test("responsive layouts and local assets", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  for (const hash of ["cases", "case-study-spotify", "lessons", "progress"]) {
    await page.goto("/#" + hash);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 430, 700, 768, 850, 1024, 1440]) {
      await page.setViewportSize({ width, height: 810 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        hash + " at " + width,
      ).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test("clearing filters preserves search and resetting restores the library", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("searchbox").fill("Spotify");
  await page.click("#filter");
  await page.getByLabel("Time limit").selectOption({ index: 1 });
  await page.getByText("Apply filters").click();
  await page.click("#filter");
  await page.getByText("Clear filters").click();
  await expect(page.getByRole("searchbox")).toHaveValue("Spotify");
  await page.getByRole("searchbox").fill("missing company");
  await page.getByText("Show all cases").click();
  await expect(page.locator("article")).toHaveCount(cases.length);
  await page.getByText("Random case").click();
  await expect(page.locator("textarea")).toBeVisible();
  expect(page.url()).not.toContain("#" + featured?.id);
});
test("removing a saved case updates the saved view immediately", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("article .bookmark").first().click();
  await page.getByText("Saved", { exact: true }).click();
  await page.locator("article .bookmark").click();
  await expect(page.getByText("No saved cases here")).toBeVisible();
});
