import "./styles/base.pcss";
import "./styles/library.pcss";
import "./styles/practice.pcss";
import "./styles/responsive.pcss";
import "./styles/pilot.pcss";
import { changeLevel, checkItem } from "./pages/workspace";
import { $ } from "./components/ui";
import { header } from "./components/header";
import { toggleSave } from "./components/case-card";
import { stopTimer, timer, resetTimer } from "./components/timer";
import { active, route, navigate } from "./navigation";
import { data, save } from "./services/storage";
import {
  renderCases,
  home,
  randomCase,
  filters,
  selectTab,
  reset,
  clearFilters,
  applyFilters,
  setSearch,
  refreshSaved,
} from "./pages/practice";
import {
  syncWorkspace,
  workspace,
  switchPanel,
  finish,
  draft,
  rate,
} from "./pages/workspace";
import { learn, lesson, answer, next, startQuiz } from "./pages/learn";
import { progress, download, importBackup } from "./pages/progress";
const design = new URLSearchParams(location.search).get("design");
if (design === "slate" || design === "grove")
  document.documentElement.dataset.design = design;
function render() {
  stopTimer();
  $("dialog").close();
  navigate();
  header();
  document.title =
    (active?.title ||
      { cases: "Practice", lessons: "Learn", progress: "Progress" }[route]) +
    " · Caseform";
  if (active && "scenario" in active) workspace();
  else if (active) lesson();
  else if (route === "lessons") learn();
  else if (route === "progress") progress();
  else home();
  window.scrollTo(0, 0);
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
      selectTab(index);
      break;
    case "reset":
      reset();
      break;
    case "bookmark":
      void toggleSave(button.dataset.id!, button);
      if (!active && route === "cases") refreshSaved();
      break;
    case "close":
      $("dialog").close();
      break;
    case "clear":
      clearFilters();
      break;
    case "panel":
      switchPanel(index);
      break;
    case "revise":
      document.querySelector("textarea")?.focus();
      break;
    case "finish":
      void finish();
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
    case "restore":
      $("#backup").click();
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
    setSearch(target.value);
  }
});
document.addEventListener("change", ({ target }) => {
  if (target instanceof HTMLSelectElement && target.id === "difficulty")
    changeLevel(target.value);
  if (target instanceof HTMLInputElement && target.dataset.check)
    checkItem(target.dataset.check, Number(target.value));
  if (target instanceof HTMLInputElement && target.id === "backup")
    void importBackup(target, render);
  if (target instanceof HTMLInputElement && target.dataset.action === "rating")
    rate(Number(target.dataset.index), Number(target.value));
});
window.addEventListener("activity", header);
window.onhashchange = render;
render();
window.addEventListener("draft-conflict", () => {
  if (active && "scenario" in active) syncWorkspace();
});
window.addEventListener("progress-sync", () => {
  if (active && "scenario" in active) syncWorkspace();
  header();
  if (!active && route === "progress") progress();
  if (!active && route === "cases") renderCases();
});
