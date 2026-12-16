import { validAttempt, validChecks } from "./assessment";
import { levels } from "../curriculum/pilot";
import type { TopicProgress } from "./scoring";
export interface Progress {
  records: Record<string, TopicProgress>;
  days: string[];
  daily: Record<string, number | string>;
  dark?: boolean;
}
function map(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
const integer = (n: unknown): n is number =>
  typeof n === "number" && Number.isSafeInteger(n) && n >= 0;
const date = (s: unknown) =>
  typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
function validRecord(r: unknown): r is TopicProgress {
  return (
    map(r) &&
    Object.entries(r).every(([key, v]) => {
      switch (key) {
        case "level":
          return levels.some((l) => l === v);
        case "checks":
          return validChecks(v);
        case "attempts":
          return (
            Array.isArray(v) &&
            v.every(validAttempt) &&
            new Set(v.map((a) => a.id)).size === v.length
          );
        case "done":
        case "saved":
          return typeof v === "boolean";
        case "alternateDrafts":
          return (
            Array.isArray(v) && v.every((item) => typeof item === "string")
          );
        case "draft":
          return typeof v === "string";
        case "remaining":
        case "points":
          return integer(v);
        case "ratings":
          return (
            map(v) &&
            Object.entries(v).every(
              ([i, n]) => /^\d+$/.test(i) && integer(n) && n >= 1 && n <= 3,
            )
          );
        default:
          return false;
      }
    })
  );
}
export function parseProgress(raw: string): Progress {
  const p = JSON.parse(raw);
  if (
    !map(p) ||
    !map(p.records) ||
    !map(p.daily) ||
    !Array.isArray(p.days) ||
    !p.days.every(date) ||
    !Object.entries(p.daily).every(
      ([key, value]) =>
        date(key) && (integer(value) || typeof value === "string"),
    ) ||
    !Object.entries(p.records).every(
      ([id, r]) =>
        /^[\w-]+$/.test(id) && !(id in Object.prototype) && validRecord(r),
    ) ||
    (p.dark !== undefined && typeof p.dark !== "boolean")
  )
    throw Error("Invalid progress");
  return p as unknown as Progress;
}
export function loadProgress(
  read: () => string | null,
  onError?: () => void,
): Progress {
  try {
    const raw = read();
    if (raw !== null) return parseProgress(raw);
  } catch {
    onError?.();
  }
  return { records: {}, days: [], daily: {} };
}

// Apply only fields edited since this tab's last snapshot to the latest shared copy.
export function mergeProgress(
  base: Progress,
  local: Progress,
  latest: Progress,
) {
  const merged = structuredClone(latest);
  if (local.dark !== base.dark) merged.dark = local.dark;
  for (const day of local.days)
    if (!base.days.includes(day) && !merged.days.includes(day))
      merged.days.push(day);
  for (const [day, value] of Object.entries(local.daily))
    if (value !== base.daily[day]) merged.daily[day] = value;
  for (const [id, r] of Object.entries(local.records)) {
    const before = base.records[id] ?? {};
    const target = merged.records[id] ?? {};
    const versions = new Set([
      ...(target.alternateDrafts ?? []),
      ...(r.alternateDrafts ?? []),
    ]);
    const changed = r.draft !== before.draft;
    if (
      changed &&
      target.draft &&
      target.draft !== before.draft &&
      target.draft !== r.draft
    )
      versions.add(target.draft);
    if (versions.size) target.alternateDrafts = [...versions];
    for (const key of [
      "level",
      "draft",
      "done",
      "saved",
      "remaining",
      "points",
    ] as const) {
      if (r[key] === before[key]) continue;
      if (r[key] === undefined) delete target[key];
      else Object.assign(target, { [key]: r[key] });
    }
    // A review belongs to one draft. Never apply stale ratings to another answer.
    if (r.attempts) {
      const known = new Set(
        [...(before.attempts ?? []), ...(target.attempts ?? [])].map(
          (a) => a.id,
        ),
      );
      for (const attempt of r.attempts)
        if (!known.has(attempt.id)) (target.attempts ??= []).push(attempt);
    }
    if (changed && !r.done && target.done) target.done = false;
    if (r.checks && r.draft === target.draft) {
      if (changed || r.level !== before.level) target.checks = {};
      if (r.level === target.level)
        for (const [id, n] of Object.entries(r.checks)) {
          if (changed || r.level !== before.level || n !== before.checks?.[id])
            (target.checks ??= {})[id] = n;
        }
    }
    if (
      r.checks &&
      (target.draft !== r.draft || target.level !== r.level) &&
      r.done !== before.done
    )
      target.done = latest.records[id]?.done;

    for (const [i, n] of Object.entries(r.ratings ?? {}))
      if (n !== before.ratings?.[+i]) (target.ratings ??= {})[+i] = n;
    if (Object.keys(target).length) merged.records[id] = target;
  }
  return merged;
}
