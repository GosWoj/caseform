import {
  entries,
  pilots,
  skillKeys,
  skills,
  type Pilot,
  type Level,
} from "../curriculum/pilot";

import { type PracticeCase } from "../catalog";
import { data } from "../services/storage";
import { insights, percentage, type Checks } from "../services/assessment";
import { logo } from "./case-card";
import { escapeText as esc, icon } from "./ui";

export function brief(t: PracticeCase, level: Level) {
  const p = pilots[t.id];
  if (level === "Advanced")
    return (
      p.challenge +
      " Give a recommendation, defend your reasoning and set measurable launch criteria."
    );
  return (
    esc(t.scenario.prompt) +
    (level === "Guided"
      ? `<div class="hint"><b>Starting point</b><br>${p.hint}</div>`
      : "")
  );
}
export function checklist(p: Pilot) {
  return `<h3>Review your answer</h3><p>Find a sentence in your answer that supports each check. Choose Partial if you mentioned it without explaining your reasoning. Editing your answer resets these checks.</p>
 ${skillKeys
   .map(
     (skill) =>
       `<h3>${skills[skill]}</h3>${entries(p)
         .filter((c) => c.skill === skill)
         .map(
           (c) =>
             `<fieldset class="criterion"><legend>${c.question}</legend><div class="ratings">${["No", "Partial", "Yes"].map((label, i) => `<label><input type="radio" name="${c.id}" data-check="${c.id}" value="${i}">${label}</label>`).join("")}</div></fieldset>`,
         )
         .join("")}`,
   )
   .join("")}`;
}
function breakdown(t: PracticeCase, c: Checks) {
  const checks = entries(pilots[t.id]);
  const gaps = checks
    .filter((q) => c[q.id] < 2)
    .sort((a, b) => c[a.id] - c[b.id]);
  const strengths = checks.filter((q) => c[q.id] === 2);
  return `${gaps.length ? `<h3>What to revise</h3>${gaps.map((q) => `<div class="advice"><b>${c[q.id] ? "Partial" : "Missing"} · ${skills[q.skill]}</b><div>${q.question}</div><p>${q.advice}</p></div>`).join("")}` : "<p>You marked every check Yes. Try defending the same answer under the advanced constraint.</p>"}
 ${strengths.length ? `<details><summary>Checks marked Yes (${strengths.length})</summary><ul>${strengths.map((q) => `<li>${q.question}</li>`).join("")}</ul></details>` : ""}`;
}
function recommendation() {
  const { next, reason } = insights(data);
  return `<section class="suggestion"><small>Recommended practice</small><h2>${logo(next)}${next.brand}</h2><p>${reason}</p><a class="primary" href="#${next.id}">Open case ${icon("arrow-right", 16)}</a></section>`;
}
export function feedback(t: PracticeCase, c: Checks) {
  return `<h2>${percentage(c)}% · Self-assessed</h2><p>Based on your selections. Caseform doesn’t grade the text.</p><button class="border" data-action="revise">Revise answer</button>${breakdown(t, c)}${recommendation()}<a class="back" href="#progress">Compare attempts →</a>`;
}
export function dashboard() {
  const { all, latest, metrics } = insights(data);
  const repeated = metrics.filter((m) => m.misses >= 2);
  return `<section class="insights"><div class="skills"><small>Self-assessment</small><h2>Skill development</h2>
 <p>${all.length} ${all.length === 1 ? "attempt" : "attempts"} · ${latest.length} distinct ${latest.length === 1 ? "case" : "cases"} · ${latest.length < 2 ? "Limited evidence" : "Latest review per case"}</p>
 ${metrics.map(({ skill, score }) => `<div class="meter"><span>${skills[skill]}</span><div><span style="width:${score ?? 0}%"></span></div><b>${score === null ? "—" : score + "%"}</b></div>`).join("")}
 <details><summary>How scoring works</summary>Each Yes earns two points, Partial one and No zero. We average each skill across the latest self-review of each pilot case. Repeating a case replaces its contribution. These ratings reflect your judgment, not a prediction of interview success.</details></div>
 ${recommendation()}</section>
 ${repeated.length ? `<section class="misses"><h2>Recurring gaps</h2>${repeated.map((m) => `<p>${skills[m.skill]} · You selected “No” in ${m.misses} of ${latest.length} cases.</p>`).join("")}</section>` : ""}
 <section class="history"><h2>Attempt history</h2>
 ${
   all
     .map((a, i) => {
       const previous = all.slice(i + 1).find((b) => b.t.id === a.t.id);
       const score = percentage(a.checks);
       const delta = previous ? score - percentage(previous.checks) : 0;
       const diff = previous
         ? `${delta > 0 ? "+" : ""}${delta} pp`
         : "First attempt";
       return `<details class="attempt"><summary><span class="attempt-company">${logo(a.t)}${a.t.brand} <em>${a.level}</em></span><time>${new Date(a.at).toLocaleString("en-GB", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</time><b>${score}%</b><span>${diff}</span></summary>
 ${previous ? `<p>Change in percentage points since your previous ${a.t.brand} review (${previous.level}).</p>` : ""}
 <div class="compare">${previous ? `<div><h3>Previous answer · ${percentage(previous.checks)}%</h3><div class="pre">${esc(previous.draft)}</div></div>` : ""}<div><h3>This answer · ${score}%</h3><div class="pre">${esc(a.draft)}</div></div></div>
 ${skillKeys.map((k) => `<p>${skills[k]} · ${previous ? percentage(previous.checks, k) + "% → " : ""}${percentage(a.checks, k)}%</p>`).join("")}
 ${breakdown(a.t, a.checks)}<a class="back" href="#${a.t.id}">Practise again →</a></details>`;
     })
     .join("") ||
   "<p>Save a self-review in Spotify, Google Maps or Airbnb to compare answers and track changes here.</p>"
 }</section>`;
}
