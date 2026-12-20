import type { Attempt, Checks } from "./assessment";
import type { Level } from "../curriculum/pilot";
export interface TopicProgress {
  attempts?: Attempt[];
  checks?: Checks;
  level?: Level;
  done?: boolean;
  draft?: string;
  alternateDrafts?: string[];
  ratings?: Record<number, number>;
  remaining?: number;
  points?: number;
  saved?: boolean;
}
export function dateKey(offset = 0, now = new Date()) {
  const d = new Date(now);
  d.setDate(d.getDate() - offset);
  return d.toLocaleDateString("sv-SE");
}
export function streakLength(days: string[], now = new Date()) {
  const seen = new Set(days);
  const start = seen.has(dateKey(0, now)) ? 0 : 1;
  let length = 0;
  while (seen.has(dateKey(start + length, now))) length++;
  return length;
}
export function review(progress: TopicProgress, total: number) {
  const ratings = progress.ratings ?? {};
  const scores = Object.values(ratings);
  const ready =
    !!progress.draft?.trim() &&
    scores.length === total &&
    Array.from({ length: total }, (_, i) => ratings[i]).every((n) =>
      [1, 2, 3].includes(n ?? 0),
    );
  return {
    points: scores.reduce((a, b) => a + b, 0),
    rated: scores.length,
    ready,
  };
}
export const words = (s: string) =>
  s.trim() ? s.trim().split(/\s+/).length : 0;
