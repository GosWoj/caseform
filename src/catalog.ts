import spotify, { feature } from "./curriculum/cases/case-study-spotify";
import { CASEFORM_DATA } from "./curriculum";
const topics = CASEFORM_DATA.levels.flatMap((l) =>
  l.topics.map((t) => ({ ...t, level: l.title, levelId: l.id })),
);
export const lessons = topics.filter((t) => "lesson" in t);
export const cases = topics
  .filter((t) => "scenario" in t)
  .map((t) => ({ ...t, minutes: Number(t.duration.match(/(\d+) min$/)?.[1]) }));
export const order = [...cases].sort((a, b) => a.position - b.position);
export const featured = cases.find((t) => t.id === spotify.id);
export { feature };
export const skills = [...new Set(cases.map((t) => t.skill))];
export type PracticeCase = (typeof cases)[number];
export type Lesson = (typeof lessons)[number];
export type Question = Lesson["quiz"][number];
export type Resource =
  (typeof CASEFORM_DATA.resources)[number]["items"][number];
