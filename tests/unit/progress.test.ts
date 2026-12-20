import { it, expect } from "vitest";
import { mergeProgress } from "../../src/services/merge";
import {
  loadProgress,
  parseProgress,
  type Progress,
} from "../../src/services/progress";
import { lessons } from "../../src/catalog";
it("merges independent ratings, timer resets on the same draft without reviving stale fields", () => {
  const base: Progress = {
    records: { spotify: { remaining: 9, draft: "old", ratings: { 0: 1 } } },
    daily: {},
    days: [],
  };
  const local: Progress = {
    records: { spotify: { draft: "old", ratings: { 0: 1, 1: 3 } } },
    daily: {},
    days: ["2026-01-02"],
  };
  const latest: Progress = {
    records: { spotify: { remaining: 9, draft: "old", ratings: { 0: 2 } } },
    daily: { "2026-01-01": 0 },
    days: ["2026-01-01"],
    dark: true,
  };
  expect(mergeProgress(base, local, latest)).toEqual({
    ...latest,
    days: ["2026-01-01", "2026-01-02"],
    records: { spotify: { draft: "old", ratings: { 0: 2, 1: 3 } } },
  });
});
it("rejects unsafe and malformed backup records", () => {
  for (const r of [
    { draft: 1 },
    { ratings: { 0: 4 } },
    { points: "<img>" },
    { remaining: -1 },
    { done: "yes" },
  ]) {
    expect(() =>
      parseProgress(
        JSON.stringify({ days: [], daily: {}, records: { case: r } }),
      ),
    ).toThrow();
  }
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
it("retains competing edits even when both tabs write before storage events arrive", () => {
  const base = {
    records: { spotify: { draft: "start" } },
    days: [],
    daily: {},
  };
  const local = structuredClone(base),
    remote = structuredClone(base);
  local.records.spotify.draft = "first";
  remote.records.spotify.draft = "second";
  expect(mergeProgress(base, local, remote).records.spotify).toEqual({
    draft: "first",
    alternateDrafts: ["second"],
  });
});

it("never completes a newer answer with an older draft's review", () => {
  const base: Progress = {
    records: { example: { draft: "old" } },
    days: [],
    daily: {},
  };
  const local = {
    ...base,
    records: {
      example: { draft: "old", done: true, ratings: { 0: 3 }, saved: true },
    },
  };
  const latest = {
    ...base,
    records: { example: { draft: "new", ratings: { 0: 1 } } },
  };
  expect(mergeProgress(base, local, latest).records.example).toEqual({
    draft: "new",
    ratings: { 0: 1 },
    saved: true,
  });
});
it("checks actual calendar dates including leap days and legacy choices", () => {
  const valid = {
    records: {},
    days: ["2024-02-29"],
    daily: { "2024-02-29": 0 },
  };
  expect(parseProgress(JSON.stringify(valid))).toEqual(valid);
  for (const invalid of [
    { days: ["2025-02-29"] },
    { daily: { "2024-13-01": "x" } },
    { days: ["2026-04-31"] },
    { daily: { "2024-01-01": -1 } },
  ])
    expect(() =>
      parseProgress(JSON.stringify({ ...valid, ...invalid })),
    ).toThrow();
});
it("rejects impossible quiz results but accepts zero", () => {
  for (const lesson of lessons) {
    const backup = (record: unknown) =>
      parseProgress(
        JSON.stringify({
          days: [],
          daily: {},
          records: { [lesson.id]: record },
        }),
      );
    expect(() => backup({ done: true })).toThrow();
    expect(() => backup({ points: lesson.quiz.length + 1 })).toThrow();
    expect(() => backup({ done: true, points: 0 })).not.toThrow();
  }
});
