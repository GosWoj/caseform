import { ratingGroup } from "./ratings";
import { skills, type PracticeCase } from "../catalog";
import { levels, pilots } from "../curriculum/pilot";
import { checklist } from "./assessment";
import { bookmark, logo } from "./case-card";
import { words, type TopicProgress } from "../services/scoring";
import { saveStatus } from "../services/storage";
import { icon, escapeText, back } from "./ui";
function rubric(dimensions: PracticeCase["scenario"]["rubric"]) {
  const fields = dimensions.map(
    ({ dimension, strong, weak }, index) => `
 <fieldset>
   <legend>${dimension}</legend>
   <p><b>Strong</b> · ${strong}</p>
   <p><b>Weak</b> · ${weak}</p>
   ${ratingGroup({ index })}
 </fieldset>`,
  );
  return `<h3>Score your answer</h3>
 <p>Choose the closest rating for each dimension. Editing your answer clears these ratings.</p>
 ${fields.join("")}`;
}
export function workspaceView(topic: PracticeCase, record: TopicProgress) {
  const scenario = topic.scenario;
  const pilot = pilots[topic.id];
  return (
    back() +
    `<div class="line"><strong>${logo(topic)}${topic.brand}<span class="tag c${skills.indexOf(topic.skill)}">${topic.skill}</span></strong>${bookmark(topic)}</div>
 <h1>${scenario.title}</h1>
 <div class="split"><div class="panel prose">
 <div class="tabs">${["Brief", "Model answer", "Self-review"].map((x, i) => `<button data-action="panel" data-index="${i}">${x}</button>`).join("")}</div>
 <div id="brief">${pilot ? `<label class="level">Difficulty <select id="difficulty">${levels.map((l) => `<option>${l}</option>`).join("")}</select></label>` : ""}<h3>Scenario</h3><div class="pre">${escapeText(scenario.context)}</div><h3>Your task</h3><div class="pre" id="task">${escapeText(scenario.prompt)}</div></div>
 <div id="model" hidden>${scenario.modelAnswer}</div>
 <div id="review" hidden>${
   pilot ? checklist(pilot) : rubric(scenario.rubric)
 } <p id="score"></p><button class="primary" id="finish" data-action="finish">Mark complete ${icon("check")}</button><div id="feedback" tabindex="-1"></div></div></div>
 <div class="panel editor"><div class="line"><h3>Your answer</h3><div class="row"><button id="timer" data-action="timer"></button><button aria-label="Reset timer" data-action="resetTimer">${icon("rotate-ccw", 16)}</button></div></div>
 <div id="draft-notice" role="status"></div><div id="versions" hidden></div>
 <textarea aria-label="Your answer" data-action="draft" placeholder="Write your approach here…">${escapeText(record.draft || "")}</textarea>
 <div class="line meta"><span id="words">${words(record.draft || "")} words</span><span id="save-status" role="status">${saveStatus()}</span></div>
 <div class="line"><button class="border" data-action="panel" data-index="1">Model answer</button><button class="primary" data-action="panel" data-index="2">Self-review ${icon("arrow-right")}</button></div>
 </div></div>`
  );
}
