import "./styles/base.pcss";
import "./styles/library.pcss";
import "./styles/practice.pcss";
import "./styles/responsive.pcss";
import { CASEFORM_DATA } from "./data";
import {
  cases,
  lessons,
  order,
  type PracticeCase,
  type Lesson,
  type Question,
  type Resource,
} from "./catalog";
import { loadProgress, review, dateKey, streakLength, words } from "./progress";
function $(s: "dialog"): HTMLDialogElement;
function $(s: "#finish"): HTMLButtonElement;
function $(s: string): HTMLElement;
function $(s: string) {
  const el = document.querySelector<HTMLElement>(s);
  if (!el) throw new Error("Missing element " + s);
  return el;
}
const icon = (name: string, size = 18) =>
  `<i aria-hidden="true" style="--image:url(${new URL(`assets/${name}.svg`, document.baseURI).href});--size:${size}px"></i>`;
const escapeText = (s: string) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const key = "caseform-v1";
const data = loadProgress(() => localStorage.getItem(key));
const rec = (t: { id: string }) => (data.records[t.id] ??= {});
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    toast(
      "Storage full or unavailable. Download your progress before leaving.",
    );
  }
}
const streak = () => streakLength(data.days);
function activity() {
  if (!data.days.includes(dateKey())) data.days.push(dateKey());
  save();
  header();
}
let hide: number;
function toast(s: string) {
  clearTimeout(hide);
  $("#toast").textContent = s;
  hide = window.setTimeout(() => ($("#toast").textContent = ""), 3500);
}
let active: PracticeCase | Lesson | undefined;
let route: "cases" | "lessons" | "progress";
let tab = 0,
  search = "",
  skill = "",
  industry = "",
  duration = "";
let quiz: { q: Question; i: number; points: number; choice?: number | null };
let clock: number | undefined;
function currentCase() {
  if (!active?.scenario) throw new Error("No active case");
  return active;
}
function currentLesson() {
  if (!active?.lesson) throw new Error("No active lesson");
  return active;
}
function header() {
  document.documentElement.classList.toggle("dark", !!data.dark);
  $("header").innerHTML =
    `<div class="wrap bar"><a class="brand" href="#cases"><img width="35" alt="" src="assets/brand.svg">Caseform</a>
 <nav>${[
   ["cases", "briefcase-business", "Practice"],
   ["lessons", "book-open", "Learn"],
   ["progress", "chart-no-axes-column", "Progress"],
 ]
   .map(
     ([id, i, label]) =>
       `<a href="#${id}" class="${route === id ? "on" : ""}">${icon(i)}${label}</a>`,
   )
   .join("")}</nav>
 <div class="actions"><a href="#progress" title="Consecutive days of practice">${icon("flame", 20)}${streak()} day${streak() === 1 ? "" : "s"}</a><button aria-label="Toggle theme" data-action="theme">${icon(data.dark ? "sun" : "moon", 20)}</button></div></div>`;
}
function render() {
  clearInterval(clock);
  clock = undefined;
  $("dialog").close();
  active = [...cases, ...lessons].find((t) => t.id === location.hash.slice(1));
  route = active?.lesson
    ? "lessons"
    : active
      ? "cases"
      : location.hash === "#lessons"
        ? "lessons"
        : location.hash === "#progress"
          ? "progress"
          : "cases";
  header();
  document.title =
    (active?.title ||
      { cases: "Practice", lessons: "Learn", progress: "Progress" }[route]) +
    " · Caseform";
  if (active?.scenario) workspace();
  else if (active) lesson();
  else if (route === "lessons") learn();
  else if (route === "progress") progress();
  else home();
  window.scrollTo(0, 0);
}
const inProgress = (t: PracticeCase) =>
  !rec(t).done &&
  !!(rec(t).draft?.trim() || rec(t).ratings || rec(t).remaining != null);
function home() {
  const f = cases[0];
  $("main").innerHTML = `<section class="hero">
 <img src="assets/player.svg" alt="">
 <small>${icon("target")} Featured case</small>
 <h1>Spotify engagement drop</h1>
 <p>Discover Weekly’s listen-through rate has dropped 15% in eight weeks. How would you find out why?</p>
 <div class="row"><a class="primary" href="#${f.id}">${rec(f).done ? "Review" : inProgress(f) ? "Resume" : "Start"} case ${icon("arrow-right")}</a>
 <button class="random" data-action="randomCase">${icon("shuffle")} Random case</button></div></section>
 <div class="line heading"><h2>Case library <span id="count"></span></h2>
 <div class="tools"><label>${icon("search")}<input type="search" aria-label="Search cases" placeholder="Search cases..." value="${escapeText(search)}" data-action="search"></label><button class="border" id="filter" data-action="filters"></button></div></div>
 <div class="tabs"></div><div class="grid" id="cards"></div>`;
  renderCases();
}
function randomCase() {
  const pool = cases.slice(1).filter((t) => !rec(t).done);
  const options = pool.length ? pool : cases.slice(1);
  location.hash = options[Math.floor(Math.random() * options.length)].id;
}
function renderCases() {
  const filters: Array<(t: PracticeCase) => boolean | undefined> = [
    () => true,
    inProgress,
    (t) => rec(t).done,
    (t) => rec(t).saved,
  ];
  const filtered = order.filter(
    (t) =>
      filters[tab](t) &&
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
        .includes(search.trim().toLowerCase()),
  );
  $("#count").textContent = String(filtered.length);
  const n = [skill, industry, duration].filter(Boolean).length;
  $("#filter").innerHTML =
    icon("sliders-horizontal") + " Filters" + (n ? " (" + n + ")" : "");
  $(".tabs").innerHTML = ["All cases", "In progress", "Completed", "Saved"]
    .map(
      (s, i) =>
        `<button class="${tab === i ? "on" : ""}" data-action="tab" data-index="${i}">${i === 3 ? icon("bookmark", 16) : ""}${s}</button>`,
    )
    .join("");
  $("#cards").innerHTML =
    filtered.map(card).join("") ||
    `<div class="empty"><h3>${["No cases match your search", "No cases in progress here", "No completed cases here", "No saved cases here"][tab]}</h3><p>${tab === 3 ? "Use the bookmark on a case to save it." : "Try another view or clear your filters."}</p><button class="border" data-action="reset">Show all cases</button></div>`;
}
function logo(t: PracticeCase) {
  const file = [
    "spotify",
    "linkedin",
    "chessdotcom",
    "",
    "",
    "flipkart",
    "swiggy",
    "notion",
    "revolut",
    "zalando",
    "slack",
    "netflix",
    "airbnb",
    "googlemaps",
    "figma",
  ][t.j];
  const color = [
    "#1dd760",
    "#0a66c2",
    "#73a341",
    "#067448",
    "#007678",
    "#2365ef",
    "#f97618",
    "#111",
    "#111",
    "#fc6800",
    "#571b52",
    "#e50914",
    "#ff405c",
    "#298a53",
    "#932dfa",
  ][t.j];
  return `<span class="logo l${t.j}" style="--brand:${color}">${file ? icon(file, 25) : t.brand[0]}</span>`;
}
function bookmark(t: PracticeCase) {
  return `<button aria-label="Save ${t.brand} case" aria-pressed="${!!rec(t).saved}" class="bookmark" data-action="bookmark" data-index="${t.j}">${icon("bookmark", 20)}</button>`;
}
function toggleSave(j: number, b: HTMLElement) {
  let r = rec(cases[j]);
  r.saved = !r.saved;
  save();
  b.setAttribute("aria-pressed", String(r.saved));
  if (!active && route === "cases" && tab === 3) renderCases();
  toast(r.saved ? "Case saved" : "Removed from saved cases");
}
const skills = [...new Set(cases.map((t) => t.skill))];
function card(t: PracticeCase) {
  const state = rec(t).done ? "Completed" : inProgress(t) ? "In progress" : "";
  return `<article><div class="line"><strong>${logo(t)}${t.brand}</strong>${bookmark(t)}</div>
 <a href="#${t.id}">${t.name}</a><div class="row meta"><span class="tag c${skills.indexOf(t.skill)}">${t.skill}</span>${icon("clock", 15)} ${t.duration.replace("-", "–")}${state ? `<b>${state}</b>` : ""}</div></article>`;
}
function filters() {
  const select = (
    title: string,
    values: (string | number)[],
    current: string,
  ) =>
    `<label>${title}<select><option value="">All</option>${values.map((v) => `<option value="${v}" ${v == current ? "selected" : ""}>${v}${typeof v === "number" ? " minutes" : ""}</option>`).join("")}</select></label>`;
  $("dialog").innerHTML =
    `<form method="dialog" data-action="apply"><div class="line"><h2>Filters</h2><button type="button" aria-label="Close" data-action="close">${icon("x")}</button></div>${select("Skill", skills, skill)}${select("Industry", [...new Set(cases.map((t) => t.category))], industry)}${select("Time limit", [20, 25], duration)}
 <div class="line"><button type="button" data-action="clear">Clear filters</button><button class="primary">Apply filters</button></div></form>`;
  $("dialog").showModal();
}
function applyFilters() {
  [skill, industry, duration] = Array.from(
    document.querySelectorAll("select"),
    (s) => s.value,
  );
  renderCases();
}
const back = (where = "cases") =>
  `<a class="back" href="#${where}">${icon("arrow-left")} ${where === "cases" ? "Case library" : "Learn"}</a>`;
const score = (t: PracticeCase) =>
  review(rec(t), t.scenario.rubric.length).points;
function workspace() {
  const t = currentCase(),
    r = rec(t),
    s = t.scenario;
  $("main").innerHTML =
    back() +
    `<div class="line"><strong>${logo(t)}${t.brand}<span class="tag c${skills.indexOf(t.skill)}">${t.skill}</span></strong>${bookmark(t)}</div>
 <h1>${s.title}</h1>
 <div class="split"><div class="panel prose">
 <div class="tabs">${["Brief", "Model answer", "Self-review"].map((x, i) => `<button data-action="panel" data-index="${i}">${x}</button>`).join("")}</div>
 <div id="brief"><h3>Scenario</h3><div class="pre">${escapeText(s.context)}</div><h3>Your task</h3><div class="pre">${escapeText(s.prompt)}</div></div>
 <div id="model" hidden>${s.modelAnswer}</div>
 <div id="review" hidden><h3>Score your answer</h3><p>Choose the closest rating for each dimension. Use “Partial” when your answer covers only some of the strong points.</p>
 ${s.rubric.map((d, i) => `<fieldset><legend>${d.dimension}</legend><p><b>Strong</b> · ${d.strong}</p><p><b>Weak</b> · ${d.weak}</p><div class="ratings">${["Weak", "Partial", "Strong"].map((x, j) => `<label><input type="radio" name="d${i}" value="${j + 1}" data-action="rating" data-index="${i}" ${r.ratings?.[i] === j + 1 ? "checked" : ""}>${x}</label>`).join("")}</div></fieldset>`).join("")}
 <p id="score"></p><button class="primary" id="finish" data-action="finish">Mark complete ${icon("check")}</button></div></div>
 <div class="panel editor"><div class="line"><h3>Your answer</h3><div class="row"><button id="timer" data-action="timer"></button><button aria-label="Reset timer" data-action="resetTimer">${icon("rotate-ccw", 16)}</button></div></div>
 <textarea aria-label="Your answer" data-action="draft" placeholder="Write your approach here…">${escapeText(r.draft || "")}</textarea>
 <div class="line meta"><span id="words">${words(r.draft || "")} words</span>Saved on this device</div>
 <div class="line"><button class="border" data-action="panel" data-index="1">Model answer</button><button class="primary" data-action="panel" data-index="2">Self-review ${icon("arrow-right")}</button></div>
 </div></div>`;
  switchPanel(0);
  refreshScore();
  drawTime();
}
function switchPanel(i: number) {
  ["brief", "model", "review"].forEach((id, j) => {
    $("#" + id).hidden = i !== j;
    document
      .querySelectorAll(".tabs button")
      [j].classList.toggle("on", i === j);
  });
  if ($(".split").getBoundingClientRect().top < 60)
    $(".split").scrollIntoView();
}
function draft(s: string) {
  const r = rec(currentCase());
  r.draft = s;
  if (r.done) {
    r.done = false;
    toast("Draft changed. Review your ratings to complete again.");
  }
  $("#words").textContent = words(s) + " words";
  save();
  refreshScore();
}
function rate(i: number, v: number) {
  const r = rec(currentCase());
  (r.ratings ??= {})[i] = v;
  save();
  refreshScore();
}
function refreshScore() {
  let r = rec(currentCase()),
    total = currentCase().scenario.rubric.length;
  const { rated: n, ready } = review(r, total);
  $("#score").textContent =
    `${n} of ${total} rated · ${score(currentCase())}/${total * 3} points` +
    (!r.draft?.trim() ? " · Write an answer to complete this case." : "");
  $("#finish").disabled = !ready || r.done === true;
  $("#finish").textContent = r.done ? "Completed" : "Mark complete";
}
function finish() {
  rec(currentCase()).done = true;
  activity();
  refreshScore();
  if (clock) timer();
  toast("Case completed · Score saved to Progress");
}
function drawTime() {
  const s = rec(currentCase()).remaining ?? currentCase().minutes * 60;
  $("#timer").innerHTML =
    icon(clock ? "pause" : "play", 16) +
    " " +
    Math.floor(s / 60) +
    ":" +
    String(s % 60).padStart(2, "0");
  $("#timer").ariaLabel = clock ? "Pause timer" : "Start timer";
}
function resetTimer() {
  clearInterval(clock);
  clock = undefined;
  delete rec(currentCase()).remaining;
  save();
  drawTime();
}
function timer() {
  let r = rec(currentCase());
  if (clock) {
    clearInterval(clock);
    clock = undefined;
    drawTime();
    return;
  }
  const end = Date.now() + (r.remaining || currentCase().minutes * 60) * 1000;
  function tick() {
    r.remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    if (!r.remaining) {
      clearInterval(clock);
      clock = undefined;
      toast("Time is up. You can keep editing.");
    }
    save();
    drawTime();
  }
  clock = window.setInterval(tick, 1000);
  tick();
}
function resources(items: Resource[]) {
  return items
    .map(
      (x) =>
        `<a class="resource" href="${x.url}" target="_blank" rel="noopener noreferrer"><b>${x.title} ${icon("external-link", 15)}</b><p>${x.description}</p></a>`,
    )
    .join("");
}
function learn() {
  $("main").innerHTML =
    `<div class="reading"><h1>Learn</h1><section class="panel daily"><small>Daily question</small><div id="question"></div></section>
 ${CASEFORM_DATA.levels
   .map(
     (l) =>
       `<h2>${l.title}</h2>${lessons
         .filter((t) => t.level === l.title)
         .map(
           (t) =>
             `<a class="panel line" href="#${t.id}"><b>${t.title}</b><span>${rec(t).done ? rec(t).points + "/5" : t.duration} ${icon("chevron-right")}</span></a>`,
         )
         .join("")}`,
   )
   .join("")}
 <h2>Resource library</h2>${CASEFORM_DATA.resources.map((g) => `<details class="panel"><summary>${g.category}</summary>${resources(g.items)}</details>`).join("")}</div>`;
  const pool = lessons.flatMap((t) => t.quiz);
  quiz = {
    i: 0,
    points: 0,
    q: pool[Math.floor(Date.parse(dateKey()) / 86400000) % pool.length],
    choice: data.daily[dateKey()],
  };
  question();
}
function lesson() {
  const t = currentLesson();
  $("main").innerHTML =
    `<div class="reading">${back("lessons")}<small>${t.level} · ${t.duration}</small><h1>${t.lesson.title}</h1>
 <div class="prose">${t.lesson.content}</div><section class="panel daily" id="question"></section><h2>Further reading</h2>${resources(t.resources)}</div>`;
  startQuiz();
}
function startQuiz() {
  quiz = { i: 0, points: 0, q: currentLesson().quiz[0] };
  question();
}
function question() {
  const { q, choice, i } = quiz,
    answered = choice != null;
  $("#question").innerHTML =
    `${active ? `<small>Quiz · ${i + 1} of 5</small>` : ""}<h3>${q.question}</h3>
 ${q.options.map((x, j) => `<button class="option ${answered ? (j === q.correct ? "correct" : j === choice ? "wrong" : "") : ""}" data-action="answer" data-index="${j}" ${answered ? "disabled" : ""}>${x}${answered && j === q.correct ? icon("check") : ""}</button>`).join("")}
 ${answered ? `<p><b>${choice === q.correct ? "Correct!" : "Incorrect."}</b> ${q.explanation}</p>${active ? `<button class="primary" data-action="next">${i === 4 ? "See results" : "Next question"}</button>` : ""}` : ""}`;
}
function answer(j: number) {
  quiz.choice = j;
  if (!active) data.daily[dateKey()] = j;
  else if (j === quiz.q.correct) quiz.points++;
  activity();
  question();
}
function next() {
  quiz.q = currentLesson().quiz[++quiz.i];
  quiz.choice = null;
  if (quiz.q) question();
  else {
    Object.assign(rec(currentLesson()), { done: true, points: quiz.points });
    save();
    $("#question").innerHTML =
      `<h2>Quiz completed · ${quiz.points}/5</h2><div class="row"><button class="border" data-action="startQuiz">Try again</button><a class="primary" href="#lessons">All lessons</a></div>`;
  }
  $("#question").scrollIntoView();
}
function progress() {
  const done = cases.filter((t) => rec(t).done),
    read = lessons.filter((t) => rec(t).done);
  $("main").innerHTML =
    `<div class="line"><h1>Progress</h1><button class="border" data-action="download">${icon("download")} Export</button></div>
 <div class="grid">${[
   [done.length + "/15", "Cases completed"],
   [read.length + "/7", "Quizzes completed"],
   [streak(), "Day streak"],
 ]
   .map(([n, s]) => `<div class="panel"><h2>${n}</h2>${s}</div>`)
   .join("")}</div>
 <h2>In progress</h2><div class="grid">${cases.filter(inProgress).map(card).join("") || "No unfinished cases."}</div>
 <h2>Self-review scores</h2>${done.map((t) => `<a class="panel line" href="#${t.id}">${t.name}<b>${score(t)}/${3 * t.scenario.rubric.length}</b></a>`).join("") || '<a class="back" href="#cases">Practice your first case →</a>'}
 <h2>Quiz scores</h2>${read.map((t) => `<a class="panel line" href="#${t.id}">${t.title}<b>${rec(t).points}/5</b></a>`).join("") || '<a class="back" href="#lessons">Explore lessons →</a>'}`;
}
function download() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  a.download = "caseform-" + dateKey() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button");
  if (!button) return;
  const index = Number(button.dataset.index);
  switch (button.dataset.action) {
    case "theme":
      data.dark = !data.dark;
      save();
      header();
      break;
    case "randomCase":
      randomCase();
      break;
    case "filters":
      filters();
      break;
    case "tab":
      tab = index;
      renderCases();
      break;
    case "reset":
      tab = 0;
      search = skill = industry = duration = "";
      home();
      break;
    case "bookmark":
      toggleSave(index, button);
      break;
    case "close":
      $("dialog").close();
      break;
    case "clear":
      skill = industry = duration = "";
      renderCases();
      $("dialog").close();
      break;
    case "panel":
      switchPanel(index);
      break;
    case "finish":
      finish();
      break;
    case "timer":
      timer();
      break;
    case "resetTimer":
      resetTimer();
      break;
    case "answer":
      answer(index);
      break;
    case "next":
      next();
      break;
    case "startQuiz":
      startQuiz();
      break;
    case "download":
      download();
      break;
  }
});
$("dialog").addEventListener("submit", applyFilters);
document.addEventListener("input", ({ target }) => {
  if (target instanceof HTMLTextAreaElement) draft(target.value);
  if (
    target instanceof HTMLInputElement &&
    target.dataset.action === "search"
  ) {
    search = target.value;
    renderCases();
  }
});
document.addEventListener("change", ({ target }) => {
  if (target instanceof HTMLInputElement && target.dataset.action === "rating")
    rate(Number(target.dataset.index), Number(target.value));
});
window.onhashchange = render;
render();
