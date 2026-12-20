import { skills, skillKeys } from "../curriculum/pilot";
import { breakdown, recommendation } from "./assessment";
import { data } from "../services/storage";
import { insights, percentage, pilotCases } from "../services/assessment";
import { escapeText as esc } from "./ui";
import { logo } from "./case-card";

export function dashboard() {
  const report = insights(data);
  const { all, latest, metrics } = report;
  const repeated = metrics.filter((m) => m.misses >= 2);
  return `<section class="insights"><div class="skills"><small>Self-assessment</small><h2>Skill development</h2>
 <p>${all.length} ${all.length === 1 ? "attempt" : "attempts"} · ${latest.length} distinct ${latest.length === 1 ? "case" : "cases"} · ${latest.length < 2 ? "Limited evidence" : "Latest review per case"}</p>
 ${metrics.map(({ skill, score }) => `<div class="meter"><span>${skills[skill]}</span><div><span style="width:${score ?? 0}%"></span></div><b>${score === null ? "—" : score + "%"}</b></div>`).join("")}
 <details><summary>How scoring works</summary>Each Yes earns two points, Partial one and No zero. We average each skill across the latest self-review of each pilot case. Repeating a case replaces its contribution. These ratings reflect your judgment, not a prediction of interview success.</details></div>
 ${recommendation(report)}</section>
 ${repeated.length ? `<section class="misses"><h2>Recurring gaps</h2>${repeated.map((m) => `<p>${skills[m.skill]} · You selected “No” in ${m.misses} of ${latest.length} cases.</p>`).join("")}</section>` : ""}
 <section class="history"><h2>Attempt history</h2>
 ${
   all
     .map((a) => {
       const previous = report.previous.get(a);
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
   `<p>Save a self-review in ${new Intl.ListFormat("en", { type: "disjunction" }).format(pilotCases.map((topic) => topic.brand))} to compare answers and track changes here.</p>`
 }</section>`;
}
