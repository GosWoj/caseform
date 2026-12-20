import { ratingGroup } from "./ratings";
import {
  entries,
  pilotFor,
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
  const p = pilotFor(t.id);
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
             `<fieldset class="criterion"><legend>${c.question}</legend>${ratingGroup({ check: c.id })}</fieldset>`,
         )
         .join("")}`,
   )
   .join("")}`;
}
export function breakdown(t: PracticeCase, c: Checks) {
  const checks = entries(pilotFor(t.id));
  const gaps = checks
    .filter((q) => (c[q.id] ?? 0) < 2)
    .sort((a, b) => (c[a.id] ?? 0) - (c[b.id] ?? 0));
  const strengths = checks.filter((q) => c[q.id] === 2);
  return `${gaps.length ? `<h3>What to revise</h3>${gaps.map((q) => `<div class="advice"><b>${c[q.id] ? "Partial" : "Missing"} · ${skills[q.skill]}</b><div>${q.question}</div><p>${q.advice}</p></div>`).join("")}` : "<p>You marked every check Yes. Try defending the same answer under the advanced constraint.</p>"}
 ${strengths.length ? `<details><summary>Checks marked Yes (${strengths.length})</summary><ul>${strengths.map((q) => `<li>${q.question}</li>`).join("")}</ul></details>` : ""}`;
}
export function recommendation({ next, reason } = insights(data)) {
  return `<section class="suggestion"><small>Recommended practice</small><h2>${logo(next)}${next.brand}</h2><p>${reason}</p><a class="primary" href="#${next.id}">Open case ${icon("arrow-right", 16)}</a></section>`;
}
export function feedback(t: PracticeCase, c: Checks) {
  return `<h2>${percentage(c)}% · Self-assessed</h2><p>Based on your selections. Caseform doesn’t grade the text.</p><button class="border" data-action="revise">Revise answer</button>${breakdown(t, c)}${recommendation()}<a class="back" href="#progress">Compare attempts →</a>`;
}
