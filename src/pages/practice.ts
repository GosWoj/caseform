import {
  cases,
  order,
  skills,
  feature,
  featured,
  type PracticeCase,
} from "../catalog";
import { pilots } from "../curriculum/pilot";
import { rec } from "../services/storage";
import { $, icon, escapeText } from "../components/ui";
import { card, inProgress, logo } from "../components/case-card";
interface CaseView {
  title: string;
  empty: string;
  matches: (topic: PracticeCase) => boolean | undefined;
}
const all: CaseView = {
  title: "All cases",
  empty: "No cases match your search",
  matches: () => true,
};
const saved: CaseView = {
  title: "Saved",
  empty: "No saved cases here",
  matches: (topic) => rec(topic).saved,
};
const views: CaseView[] = [
  all,
  {
    title: "In progress",
    empty: "No cases in progress here",
    matches: inProgress,
  },
  {
    title: "Completed",
    empty: "No completed cases here",
    matches: (topic) => rec(topic).done,
  },
  saved,
];
let tab = all;
let search = "",
  skill = "",
  industry = "",
  duration = "";
export function home() {
  const f = featured;
  $("main").innerHTML = `${
    f
      ? `<section class="hero">
 <small>${icon("target")} Featured case</small>
 <h1>${logo(f)}<span>${feature.heading}</span></h1>
 <p>${feature.summary}</p>
 <div class="row"><a class="primary" href="#${f.id}">${rec(f).done ? "Review" : inProgress(f) ? "Resume" : "Start"} case ${icon("arrow-right")}</a>
 <button class="random" data-action="randomCase">${icon("shuffle")} Random case</button></div></section>`
      : ""
  }
 <div class="pilot-links"><b>Guided self-review</b>${cases
   .filter((t) => pilots[t.id])
   .map((t) => `<a href="#${t.id}">${logo(t)}${t.brand} ↗</a>`)
   .join("")}</div>
 <div class="line heading"><h2>Case library <span id="count"></span></h2>
 <div class="tools"><label>${icon("search")}<input type="search" aria-label="Search cases" placeholder="Search cases..." value="${escapeText(search)}" data-action="search"></label><button class="border" id="filter" data-action="filters"></button></div></div>
 <div class="tabs"></div><div class="grid" id="cards"></div>`;
  renderCases();
}
export function randomCase() {
  const others = cases.filter((t) => t !== featured);
  const pool = others.filter((t) => !rec(t).done);
  const options = pool.length ? pool : others.length ? others : cases;
  const selected = options[Math.floor(Math.random() * options.length)];
  if (selected) location.hash = selected.id;
}
export function renderCases() {
  const query = search.trim().toLowerCase();
  const filtered = order.filter(
    (t) =>
      tab.matches(t) &&
      (!skill || skill === t.skill) &&
      (!industry || industry === t.category) &&
      (!duration || Number(duration) === t.minutes) &&
      [
        t.brand,
        t.name,
        t.skill,
        t.category,
        t.scenario.title,
        t.scenario.context,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query),
  );
  $("#count").textContent = String(filtered.length);
  const n = [skill, industry, duration].filter(Boolean).length;
  $("#filter").innerHTML =
    icon("sliders-horizontal") + " Filters" + (n ? " (" + n + ")" : "");
  $(".tabs").innerHTML = views
    .map(
      (view, i) =>
        `<button class="${tab === view ? "on" : ""}" aria-pressed="${tab === view}" data-action="tab" data-index="${i}">${view === saved ? icon("bookmark", 16) : ""}${view.title}</button>`,
    )
    .join("");
  $("#cards").innerHTML =
    filtered.map(card).join("") ||
    `<div class="empty"><h3>${tab.empty}</h3><p>${tab === saved ? "Use the bookmark on a case to save it." : "Try another view or clear your filters."}</p><button class="border" data-action="reset">Show all cases</button></div>`;
}
export function filters() {
  const select = (
    title: string,
    values: (string | number)[],
    current: string,
  ) =>
    `<label>${title}<select><option value="">All</option>${values.map((v) => `<option value="${v}" ${String(v) === current ? "selected" : ""}>${v}${typeof v === "number" ? " minutes" : ""}</option>`).join("")}</select></label>`;
  $("dialog").innerHTML =
    `<form method="dialog"><div class="line"><h2>Filters</h2><button type="button" aria-label="Close" data-action="close">${icon("x")}</button></div>${select("Skill", skills, skill)}${select("Industry", [...new Set(cases.map((t) => t.category))], industry)}${select(
      "Time limit",
      [...new Set(cases.map((t) => t.minutes))].sort((a, b) => a - b),
      duration,
    )}
 <div class="line"><button type="button" data-action="clear">Clear filters</button><button class="primary">Apply filters</button></div></form>`;
  $("dialog").showModal();
}
export function applyFilters() {
  [skill = "", industry = "", duration = ""] = Array.from(
    document.querySelectorAll<HTMLSelectElement>("dialog select"),
    (s) => s.value,
  );
  renderCases();
}

export function setSearch(value: string) {
  search = value;
  renderCases();
}
export function selectTab(index: number) {
  tab = views[index] ?? all;
  renderCases();
  document.querySelector<HTMLButtonElement>(".tabs .on")?.focus();
}
export function clearFilters() {
  skill = industry = duration = "";
  renderCases();
  $("dialog").close();
}
export function reset() {
  tab = all;
  search = skill = industry = duration = "";
  home();
}
export function refreshSaved() {
  if (tab === saved) renderCases();
}
