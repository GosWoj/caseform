import { it, expect } from "vitest";
import { review, words, streakLength, loadProgress } from "../../src/progress";
import { order, cases, lessons } from "../../src/catalog";
it("lists every case once and preserves the lesson collection", () => {
  expect(new Set(order.map((t) => t.id)).size).toBe(15);
  expect(order).toHaveLength(cases.length);
  expect(lessons).toHaveLength(7);
  expect(lessons.flatMap((l) => l.quiz)).toHaveLength(35);
});
it("validates each quiz answer and explanation", () => {
  for (const q of lessons.flatMap((l) => l.quiz)) {
    expect(q.options[q.correct]).toBeTruthy();
    expect(q.explanation.trim()).toBeTruthy();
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
it("recovers when storage is disabled or unreadable", () => {
  for (const value of [null, "null", "{", "{}"])
    expect(loadProgress(() => value).records).toEqual({});
  expect(
    loadProgress(() => {
      throw Error();
    }).days,
  ).toEqual([]);
});
