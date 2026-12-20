import type { Progress } from "./progress";
import type { TopicProgress } from "./scoring";

function mergeAttempts(
  before: TopicProgress,
  local: TopicProgress,
  target: TopicProgress,
) {
  if (!local.attempts) return;
  // A submitted attempt is immutable, even when another tab edits the draft.
  const known = new Set(
    [...(before.attempts ?? []), ...(target.attempts ?? [])].map((a) => a.id),
  );
  for (const attempt of local.attempts)
    if (!known.has(attempt.id)) (target.attempts ??= []).push(attempt);
}

function mergeDraft(
  before: TopicProgress,
  local: TopicProgress,
  target: TopicProgress,
) {
  const changed = local.draft !== before.draft;
  const versions = new Set([
    ...(target.alternateDrafts ?? []),
    ...(local.alternateDrafts ?? []),
  ]);
  if (
    changed &&
    target.draft &&
    target.draft !== before.draft &&
    target.draft !== local.draft
  )
    versions.add(target.draft);
  if (versions.size) target.alternateDrafts = [...versions];
  if (changed) target.draft = local.draft;
  // Ratings describe a specific answer at one difficulty. Bookmarks and timers are independent.
  if (local.draft !== target.draft) return;
  const levelChanged = local.level !== before.level;
  if (levelChanged) target.level = local.level;
  if (changed || levelChanged) {
    delete target.ratings;
    delete target.checks;
    if (target.done) target.done = false;
  }
  if (local.level !== target.level) return;
  if (changed || levelChanged || local.done !== before.done) {
    if (local.done === undefined) delete target.done;
    else target.done = local.done;
  }
  for (const [id, value] of Object.entries(local.checks ?? {}))
    if (changed || levelChanged || value !== before.checks?.[id])
      (target.checks ??= {})[id] = value;
  for (const [id, value] of Object.entries(local.ratings ?? {}))
    if (changed || value !== before.ratings?.[+id])
      (target.ratings ??= {})[+id] = value;
}

// Apply only edits since this tab's snapshot to the latest shared copy.
export function mergeProgress(
  base: Progress,
  local: Progress,
  latest: Progress,
): Progress {
  const merged = structuredClone(latest);
  if (local.dark !== base.dark) merged.dark = local.dark;
  for (const day of local.days)
    if (!base.days.includes(day) && !merged.days.includes(day))
      merged.days.push(day);
  for (const [day, value] of Object.entries(local.daily))
    if (value !== base.daily[day]) merged.daily[day] = value;
  for (const [id, record] of Object.entries(local.records)) {
    const before = base.records[id] ?? {};
    const target = merged.records[id] ?? {};
    for (const key of ["saved", "remaining", "points"] as const) {
      if (record[key] === before[key]) continue;
      if (record[key] === undefined) delete target[key];
      else Object.assign(target, { [key]: record[key] });
    }
    mergeAttempts(before, record, target);
    mergeDraft(before, record, target);
    if (Object.keys(target).length) merged.records[id] = target;
  }
  return merged;
}
