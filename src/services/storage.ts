import { mergeProgress } from "./merge";
import { toast } from "../components/ui";
import type { PracticeCase } from "../catalog";
import { review, dateKey, streakLength } from "./scoring";
import { loadProgress, parseProgress, type Progress } from "./progress";

const key = "caseform-v1";
let failed = false;
const read = () => localStorage.getItem(key);
export let data = loadProgress(read, () => {
  failed = true;
  toast("Could not read progress. Export new work before leaving.");
});
let baseline = structuredClone(data);
export const rec = (t: { id: string }) => (data.records[t.id] ??= {});
export const score = (t: PracticeCase) =>
  review(rec(t), t.scenario.rubric.length).points;
export const streak = () => streakLength(data.days);
export const saveStatus = () =>
  failed ? "Not saved. Export your progress." : "Saved on this device";
function status(error: boolean) {
  failed = error;
  const label = document.getElementById("save-status");
  if (label) label.textContent = saveStatus();
  if (error) toast("Could not save. Export your progress before leaving.");
}
function write(replacement?: Progress) {
  try {
    const raw = replacement ? null : read();
    const latest =
      raw === null ? { days: [], daily: {}, records: {} } : parseProgress(raw);
    const next = replacement ?? mergeProgress(baseline, data, latest);
    const conflict = Object.entries(next.records).some(
      ([id, r]) =>
        r.alternateDrafts?.length !==
          baseline.records[id]?.alternateDrafts?.length ||
        r.draft !== data.records[id]?.draft,
    );
    localStorage.setItem(key, JSON.stringify(next));
    data = next;
    baseline = structuredClone(next);
    status(false);
    if (conflict) window.dispatchEvent(new Event("draft-conflict"));
    return true;
  } catch {
    status(true);
    return false;
  }
}
// Serialize read/merge/write across tabs. Keep an immediate fallback for page exit.
let pending: Promise<boolean> | undefined;
export function save(): Promise<boolean> {
  if (!navigator.locks) return Promise.resolve(write());
  if (pending) return pending;
  const request = navigator.locks
    .request(key, () => {
      if (pending !== request) return false;
      pending = undefined;
      return write();
    })
    .catch(() => {
      pending = undefined;
      status(true);
      return false;
    });
  pending = request;
  return request;
}
window.addEventListener("pagehide", () => {
  if (pending) {
    pending = undefined;
    write();
  }
});
export async function restore(progress: Progress) {
  try {
    return navigator.locks
      ? await navigator.locks.request(key, () => write(progress))
      : write(progress);
  } catch {
    // A denied lock is a storage failure, even when the backup itself is valid.
    status(true);
    return false;
  }
}
export function activity() {
  const today = dateKey();
  if (!data.days.includes(today)) data.days.push(today);
  const result = save();
  window.dispatchEvent(new Event("activity"));
  return result;
}
window.addEventListener("storage", (event) => {
  if (event.key !== key || failed || pending) return;
  try {
    const raw = read();
    if (!raw) return;
    data = parseProgress(raw);
    baseline = structuredClone(data);
    window.dispatchEvent(new Event("progress-sync"));
  } catch {
    status(true);
  }
});
