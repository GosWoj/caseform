import { mergeProgress } from "../../src/services/merge";
import { it, expect } from "vitest";
import { entries, pilotFor } from "../../src/curriculum/pilot";
import {
  insights,
  percentage,
  pilotCases,
  type Attempt,
} from "../../src/services/assessment";
import { parseProgress, type Progress } from "../../src/services/progress";
function attempt(at: number, value: number): Attempt {
  return {
    id: String(at),
    at,
    level: "Standard",
    draft: "I would test this.",
    checks: Object.fromEntries(
      entries(pilotFor(spotify)).map((c) => [c.id, value]),
    ),
  };
}
const blank = (): Progress => ({ daily: {}, days: [], records: {} });
const spotify = "case-study-spotify";
it("keeps every pilot comparable and leaves unseen skills unrated", () => {
  expect(pilotCases.map((t) => t.brand).sort()).toEqual([
    "Airbnb",
    "Google Maps",
    "Spotify",
  ]);
  for (const t of pilotCases) {
    const items = entries(pilotFor(t.id));
    expect(new Set(items.map((item) => item.id)).size).toBe(10);
    expect(items.every((i) => i.advice && i.question)).toBe(true);
  }
  const p = blank();
  p.records[spotify] = { done: true, ratings: { 0: 3 } };
  expect(insights(p).metrics.every((m) => m.score === null)).toBe(true);
  expect(insights(p).all).toHaveLength(0);
});
it("weights distinct cases equally, highlights recurring misses and targets experimentation", () => {
  const p = blank();
  const latest = attempt(3, 2);
  latest.checks.experiment0 = 0;
  latest.checks.experiment1 = 0;
  const earlier = attempt(2, 1);
  earlier.checks.experiment1 = 0;
  p.records[spotify] = { attempts: [attempt(1, 0), latest] };
  p.records["case-study-airbnb"] = { attempts: [earlier] };
  const result = insights(p);
  expect(percentage(latest.checks)).toBe(80);
  expect(result.all.map((a) => a.at)).toEqual([3, 2, 1]);
  expect(result.metrics.find((m) => m.skill === "framing")?.score).toBe(75);
  expect(result.metrics.find((m) => m.skill === "experiment")).toMatchObject({
    score: 13,
    misses: 2,
  });
  const [newest] = result.all;
  if (!newest) throw new Error("Missing review");
  expect(result.previous.get(newest)).toMatchObject({ at: 1 });
  expect(result.next.brand).toBe("Google Maps");
});
it("merges independent submissions exactly once across tabs and validates backups", () => {
  const one = blank(),
    two = blank();
  one.records[spotify] = { attempts: [attempt(1, 2)] };
  two.records[spotify] = { attempts: [attempt(2, 0)] };
  const merged = mergeProgress(blank(), one, two);
  expect(mergeProgress(blank(), one, merged)).toEqual(merged);
  expect(insights(parseProgress(JSON.stringify(merged))).all).toHaveLength(2);
  const invalid = attempt(3, 2);
  invalid.checks.decision0 = 9;
  merged.records[spotify] = { attempts: [invalid] };
  expect(() => parseProgress(JSON.stringify(merged))).toThrow();
});

it("does not apply an old checklist after a difficulty change", () => {
  const base = blank();
  base.records[spotify] = { draft: "a", level: "Standard" };
  const local = structuredClone(base);
  local.records[spotify] = {
    draft: "a",
    level: "Standard",
    done: true,
    checks: attempt(1, 2).checks,
  };
  const remote = structuredClone(base);
  remote.records[spotify] = {
    draft: "a",
    level: "Advanced",
    done: false,
    checks: {},
  };
  expect(mergeProgress(base, local, remote)).toEqual(remote);
});
