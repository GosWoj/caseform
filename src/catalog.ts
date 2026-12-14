import { CASEFORM_DATA } from "./data";
const topics = CASEFORM_DATA.levels.flatMap((l) =>
  l.topics.map((t) => ({ ...t, level: l.title })),
);
export const lessons = topics.filter((t) => t.lesson !== undefined);
const meta = [
  ["Spotify", "Discover Weekly engagement drop", "Root cause"],
  ["LinkedIn", "Design for job seekers", "Product design"],
  ["Chess.com", "Daily puzzle completion drop", "Root cause"],
  ["FotMob", "Keeping fans engaged between games", "Product design"],
  ["Cricbuzz", "Three features, one team", "Prioritization"],
  ["Flipkart", "Defining success for Flipkart", "Metrics"],
  ["Swiggy", "Order cancellations spike", "Root cause"],
  ["Notion", "New user onboarding drop-off", "Product design"],
  ["Revolut", "Choosing the next banking feature", "Prioritization"],
  ["Zalando", "Responding to a new competitor", "Strategy"],
  ["Slack", "Turning workspaces into teams", "Growth"],
  ["Netflix", "A cheaper subscription tier", "Strategy"],
  ["Airbnb", "Reducing misleading listings", "Product design"],
  ["Google Maps", "Testing route recommendations", "Experimentation"],
  ["Figma", "Improving plugin quality", "Strategy"],
];
export const cases = topics
  .filter((t) => t.scenario !== undefined)
  .map((t, j) => {
    const [brand, name, skill] = meta[j];
    return { ...t, brand, name, skill, j, minutes: parseInt(t.duration) + 5 };
  });
export const order = [0, 12, 11, 7, 1, 13, 10, 14, 8, 2, 5, 6, 9, 3, 4].map(
  (i) => cases[i],
);

export type PracticeCase = (typeof cases)[number];
export type Lesson = (typeof lessons)[number];
export type Question = Lesson["quiz"][number];
export type Resource =
  (typeof CASEFORM_DATA.resources)[number]["items"][number];
