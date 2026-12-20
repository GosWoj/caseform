import { test, expect } from "./fixtures";
import { lessons } from "../../src/catalog";
import { at } from "../../src/services/quiz";
test("incorrect answers show feedback and a retry replaces the score", async ({
  page,
}) => {
  const lesson = at(lessons, 0);
  await page.goto("/#" + lesson.id);
  for (const retry of [false, true]) {
    for (const q of lesson.quiz) {
      const picked = at(
        q.options,
        retry ? q.correct : (q.correct + 1) % q.options.length,
      );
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
