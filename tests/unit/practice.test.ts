import { shuffleOptions } from "../../src/services/quiz";
import { it, expect } from "vitest";
import { review, words, streakLength } from "../../src/services/scoring";
import { order, cases, lessons } from "../../src/catalog";
import { CASEFORM_DATA } from "../../src/curriculum";
it("indexes every curriculum topic once with a stable ID", () => {
  const topics = CASEFORM_DATA.levels.flatMap((l) => l.topics.map((t) => t.id));
  expect(new Set(topics).size).toBe(topics.length);
  expect([...order, ...lessons].map((t) => t.id).sort()).toEqual(topics.sort());
  expect(order).toHaveLength(cases.length);
  for (const t of cases) {
    expect(t.brand).toBeTruthy();
    expect(t.minutes).toBeGreaterThan(0);
  }
  for (const t of lessons) expect(t.quiz.length).toBeGreaterThan(0);
});
it("validates each quiz answer and explanation", () => {
  for (const q of lessons.flatMap((l) => l.quiz)) {
    expect(q.options[q.correct]).toBeTruthy();
    expect(new Set(q.options.map((o) => o.text)).size).toBe(q.options.length);
    for (const o of q.options) expect(o.feedback.trim()).toBeTruthy();
    const order = shuffleOptions(q, () => 0);
    expect(order).not.toEqual(q.options.map((_, i) => i));
    expect(order.slice().sort((a, b) => a - b)).toEqual(
      q.options.map((_, i) => i),
    );
  }
});
it("requires a draft and every rating in range", () => {
  const draft = "Idea";
  expect(review({ draft, ratings: { 0: 1, 1: 3 } }, 2)).toEqual({
    ready: true,
    points: 4,
    rated: 2,
  });
  expect(review({ draft: " ", ratings: { 0: 3 } }, 1).ready).toBe(false);
  for (const ratings of [
    { 0: 3 },
    { 0: 0, 1: 3 },
    { 0: 1, 1: 4 },
    { 0: 1, 2: 2 },
  ] as Record<number, number>[])
    expect(review({ draft, ratings }, 2).ready).toBe(false);
});
it("counts words across line breaks", () => {
  expect(words("  A\n B  C ")).toBe(3);
  expect(words(" ")).toBe(0);
});
it("keeps yesterday’s streak through midnight and stops at gaps", () => {
  const now = new Date(2026, 0, 1, 1);
  const days = ["2025-12-29", "2025-12-31", "2025-12-31"];
  expect(streakLength(days, now)).toBe(1);
  expect(streakLength([...days, "2026-01-01"], now)).toBe(2);
  expect(streakLength([], now)).toBe(0);
});
it("keeps length shortcuts close to guessing", () => {
  const questions = lessons.flatMap((l) => l.quiz);
  for (const extreme of [Math.min, Math.max]) {
    const hits = questions.filter(
      (q) =>
        q.options[q.correct]?.text.length ===
        extreme(...q.options.map((o) => o.text.length)),
    );
    expect(hits.length / questions.length).toBeLessThanOrEqual(0.35);
  }
});
