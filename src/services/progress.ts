import { lessons } from "../catalog";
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
function date(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  // Date.parse normalizes some impossible dates, including February 30.
  const time = Date.parse(value + "T00:00:00Z");
  return (
    Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value
  );
}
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
function validTopic(id: string, record: unknown) {
  if (!/^[\w-]+$/.test(id) || id in Object.prototype || !validRecord(record))
    return false;
  const lesson = lessons.find((item) => item.id === id);
  if (!lesson) return true;
  return record.points === undefined
    ? !record.done
    : record.points <= lesson.quiz.length;
}

function isProgress(value: unknown): value is Progress {
  return (
    map(value) &&
    map(value.records) &&
    map(value.daily) &&
    Array.isArray(value.days) &&
    value.days.every(date) &&
    Object.entries(value.daily).every(
      ([day, choice]) =>
        date(day) && (integer(choice) || typeof choice === "string"),
    ) &&
    Object.entries(value.records).every(([id, record]) =>
      validTopic(id, record),
    ) &&
    (value.dark === undefined || typeof value.dark === "boolean")
  );
}

export function parseProgress(raw: string): Progress {
  const value: unknown = JSON.parse(raw);
  if (!isProgress(value)) throw new Error("Invalid progress");
  return value;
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
