import { cases } from "../catalog";
import {
  entries,
  levels,
  pilots,
  skillKeys,
  skills,
  type Level,
  type Skill,
} from "../curriculum/pilot";
import type { Progress } from "./progress";

export type Checks = Record<string, number>;
export interface Attempt {
  id: string;
  at: number;
  draft: string;
  level: Level;
  checks: Checks;
}
export const pilotCases = cases.filter((t) => pilots[t.id]);
const checkIds = skillKeys.flatMap((k) => [k + "0", k + "1"]);
export function validChecks(v: unknown): v is Checks {
  return (
    !!v &&
    typeof v === "object" &&
    !Array.isArray(v) &&
    Object.entries(v).every(
      ([key, n]) => checkIds.includes(key) && [0, 1, 2].includes(n),
    )
  );
}
export function complete(c: Checks) {
  return checkIds.every((k) => c[k] !== undefined);
}
export function validAttempt(a: unknown): a is Attempt {
  if (!a || typeof a !== "object") return false;
  const v = a as Partial<Attempt>;
  return (
    typeof v.id === "string" &&
    !!v.id &&
    typeof v.at === "number" &&
    Number.isSafeInteger(v.at) &&
    v.at > 0 &&
    v.at < 8640000000000000 &&
    typeof v.draft === "string" &&
    !!v.draft.trim() &&
    levels.some((l) => l === v.level) &&
    validChecks(v.checks) &&
    complete(v.checks)
  );
}
export function percentage(c: Checks, skill?: Skill) {
  const ids = checkIds.filter((id) => !skill || id.startsWith(skill));
  return Math.round(
    (100 * ids.reduce((sum, id) => sum + c[id], 0)) / (2 * ids.length),
  );
}
export function history(data: Progress) {
  return pilotCases
    .flatMap((t) =>
      (data.records[t.id]?.attempts ?? []).map((a) => ({ ...a, t })),
    )
    .sort((a, b) => b.at - a.at || a.id.localeCompare(b.id));
}
export function insights(data: Progress) {
  const all = history(data);
  const latest = all.filter(
    (a, i) => all.findIndex((b) => a.t.id === b.t.id) === i,
  );
  const metrics = skillKeys.map((skill) => {
    const scores = latest.map((a) => percentage(a.checks, skill));
    const misses = latest.filter(
      (a) => a.checks[skill + "0"] === 0 || a.checks[skill + "1"] === 0,
    ).length;
    return {
      skill,
      score: scores.length
        ? Math.round(scores.reduce((sum, n) => sum + n, 0) / scores.length)
        : null,
      misses,
    };
  });
  const weakest = metrics
    .filter((m) => m.score !== null && m.score < 100)
    .sort((a, b) => a.score! - b.score!)[0]?.skill;
  const options = pilotCases.filter((t) => t.id !== all[0]?.t.id);
  const rank = (id: string) =>
    (weakest && pilots[id].focus.includes(weakest) ? 2 : 0) +
    (latest.some((a) => a.t.id === id) ? 0 : 1);
  const next = options.sort((a, b) => rank(b.id) - rank(a.id))[0];
  const reason = weakest
    ? `Practise ${skills[weakest].toLowerCase()}. ${entries(pilots[next.id]).find((c) => c.skill === weakest)!.advice}`
    : all.length
      ? "Try the advanced brief and defend your choice under a new constraint."
      : "Complete your first self-review to see where to focus.";
  return { all, latest, metrics, next, reason };
}
