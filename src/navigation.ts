import { cases, lessons, type PracticeCase, type Lesson } from "./catalog";
export let active: PracticeCase | Lesson | undefined;
export let route: "cases" | "lessons" | "progress";
export function currentCase() {
  if (!active || !("scenario" in active)) throw new Error("No active case");
  return active;
}
export function currentLesson() {
  if (!active || !("lesson" in active)) throw new Error("No active lesson");
  return active;
}
export function navigate() {
  active = [...cases, ...lessons].find((t) => t.id === location.hash.slice(1));
  route =
    active && "lesson" in active
      ? "lessons"
      : active
        ? "cases"
        : location.hash === "#lessons"
          ? "lessons"
          : location.hash === "#progress"
            ? "progress"
            : "cases";
}
