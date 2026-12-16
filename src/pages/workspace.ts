import { levels, pilots } from "../curriculum/pilot";
import { complete } from "../services/assessment";
import { brief, checklist, feedback } from "../components/assessment";
import { skills } from "../catalog";
import { currentCase } from "../navigation";
import { rec, save, activity, score, saveStatus } from "../services/storage";
import { review, words } from "../services/scoring";
import { $, icon, escapeText, back, toast } from "../components/ui";
import { bookmark, logo } from "../components/case-card";
import { stopTimer, drawTime } from "../components/timer";
let editorDraft = "";
export function syncWorkspace() {
  const r = rec(currentCase());
  const editor = document.querySelector<HTMLTextAreaElement>("textarea")!;
  const remote = r.draft ?? "";
  const stale = remote !== editorDraft;
  if (stale && document.activeElement !== editor) {
    editor.value = editorDraft = remote;
    $("#words").textContent = words(remote) + " words";
  }
  const conflict = remote !== editorDraft;
  $("#draft-notice").textContent = conflict
    ? "Another tab changed this answer. Keep typing to save both versions."
    : "";
  const copies = new Set(r.alternateDrafts);
  if (conflict && remote) copies.add(remote);
  copies.delete(editorDraft);
  const versions = $("#versions");
  versions.hidden = !copies.size;
  versions.innerHTML = [...copies]
    .reverse()
    .map(
      (text) =>
        `<details><summary>View another draft from this case</summary><div class="pre">${escapeText(text)}</div></details>`,
    )
    .join("");
  document
    .querySelectorAll<HTMLInputElement>("[data-action=rating]")
    .forEach(
      (input) =>
        (input.checked =
          r.ratings?.[Number(input.dataset.index)] === Number(input.value)),
    );
  const t = currentCase();
  if (pilots[t.id]) {
    const select = document.querySelector<HTMLSelectElement>("#difficulty")!;
    select.value = r.level ?? "Guided";
    $("#task").innerHTML = brief(t, r.level ?? "Guided");
    syncChecks();
  }
  $(".bookmark").setAttribute("aria-pressed", String(!!r.saved));
  drawTime();
  refreshScore();
  if (conflict) $("#finish").disabled = true;
}
export function workspace() {
  const t = currentCase(),
    r = rec(t),
    s = t.scenario;
  const pilot = pilots[t.id];
  editorDraft = r.draft ?? "";
  $("main").innerHTML =
    back() +
    `<div class="line"><strong>${logo(t)}${t.brand}<span class="tag c${skills.indexOf(t.skill)}">${t.skill}</span></strong>${bookmark(t)}</div>
 <h1>${s.title}</h1>
 <div class="split"><div class="panel prose">
 <div class="tabs">${["Brief", "Model answer", "Self-review"].map((x, i) => `<button data-action="panel" data-index="${i}">${x}</button>`).join("")}</div>
 <div id="brief">${pilot ? `<label class="level">Difficulty <select id="difficulty">${levels.map((l) => `<option>${l}</option>`).join("")}</select></label>` : ""}<h3>Scenario</h3><div class="pre">${escapeText(s.context)}</div><h3>Your task</h3><div class="pre" id="task">${escapeText(s.prompt)}</div></div>
 <div id="model" hidden>${s.modelAnswer}</div>
 <div id="review" hidden>${
   pilot
     ? checklist(pilot)
     : `<h3>Score your answer</h3><p>Choose the closest rating for each dimension. Use “Partial” when your answer covers only some of the strong points.</p>
 ${s.rubric.map((d, i) => `<fieldset><legend>${d.dimension}</legend><p><b>Strong</b> · ${d.strong}</p><p><b>Weak</b> · ${d.weak}</p><div class="ratings">${["Weak", "Partial", "Strong"].map((x, j) => `<label><input type="radio" name="d${i}" value="${j + 1}" data-action="rating" data-index="${i}" ${r.ratings?.[i] === j + 1 ? "checked" : ""}>${x}</label>`).join("")}</div></fieldset>`).join("")}
`
 } <p id="score"></p><button class="primary" id="finish" data-action="finish">Mark complete ${icon("check")}</button><div id="feedback" tabindex="-1"></div></div></div>
 <div class="panel editor"><div class="line"><h3>Your answer</h3><div class="row"><button id="timer" data-action="timer"></button><button aria-label="Reset timer" data-action="resetTimer">${icon("rotate-ccw", 16)}</button></div></div>
 <div id="draft-notice" role="status"></div><div id="versions" hidden></div>
 <textarea aria-label="Your answer" data-action="draft" placeholder="Write your approach here…">${escapeText(r.draft || "")}</textarea>
 <div class="line meta"><span id="words">${words(r.draft || "")} words</span><span id="save-status" role="status">${saveStatus()}</span></div>
 <div class="line"><button class="border" data-action="panel" data-index="1">Model answer</button><button class="primary" data-action="panel" data-index="2">Self-review ${icon("arrow-right")}</button></div>
 </div></div>`;
  switchPanel(0);
  syncWorkspace();
}
export function switchPanel(i: number) {
  ["brief", "model", "review"].forEach((id, j) => {
    $("#" + id).hidden = i !== j;
    const button = document.querySelectorAll(".tabs button")[j];
    button.classList.toggle("on", i === j);
    button.setAttribute("aria-pressed", String(i === j));
  });
  if ($(".split").getBoundingClientRect().top < 60)
    $(".split").scrollIntoView();
}
export function draft(s: string) {
  const r = rec(currentCase());
  if (r.draft && r.draft !== editorDraft && r.draft !== s) {
    (r.alternateDrafts ??= []).push(r.draft);
  }
  editorDraft = r.draft = s;
  if (pilots[currentCase().id]) {
    r.checks = {};
    syncChecks();
  }
  if (r.done) {
    r.done = false;
    toast("Draft changed. Review your ratings to complete again.");
  }
  $("#words").textContent = words(s) + " words";
  save();
  refreshScore();
}
export function rate(i: number, v: number) {
  const r = rec(currentCase());
  (r.ratings ??= {})[i] = v;
  save();
  refreshScore();
}
function refreshScore() {
  let r = rec(currentCase()),
    total = currentCase().scenario.rubric.length;
  if (pilots[currentCase().id]) {
    const checks = r.checks ?? {};
    const done = r.done && complete(checks);
    $("#score").textContent =
      Object.keys(checks).length +
      " of " +
      document.querySelectorAll(".criterion").length +
      " checked" +
      (!r.draft?.trim() ? " · Write an answer first." : "");
    $("#finish").disabled =
      !r.draft?.trim() ||
      editorDraft !== r.draft ||
      !complete(checks) ||
      !!done;
    $("#finish").textContent = done ? "Completed" : "Save self-review";
    $("#feedback").innerHTML = done ? feedback(currentCase(), checks) : "";
    return;
  }
  const { rated: n, ready } = review(r, total);
  $("#score").textContent =
    `${n} of ${total} rated · ${score(currentCase())}/${total * 3} points` +
    (!r.draft?.trim() ? " · Write an answer to complete this case." : "");
  $("#finish").disabled =
    editorDraft !== (r.draft ?? "") || !ready || r.done === true;
  $("#finish").textContent = r.done ? "Completed" : "Mark complete";
}
export async function finish() {
  const t = currentCase(),
    r = rec(t);
  if ($("#finish").disabled) return;
  if (pilots[t.id]) {
    (r.attempts ??= []).push({
      id: crypto.randomUUID(),
      draft: r.draft!,
      at: Date.now(),
      level: r.level ?? "Guided",
      checks: { ...r.checks! },
    });
  }
  r.done = true;
  syncChecks();
  const saved = activity();
  refreshScore();
  stopTimer();
  drawTime();
  if (pilots[t.id]) $("#feedback").focus();
  if (await saved) toast("Case completed · Score saved to Progress");
}
function syncChecks() {
  const r = rec(currentCase());
  document
    .querySelectorAll<HTMLInputElement>("[data-check]")
    .forEach((input) => {
      input.checked = r.checks?.[input.dataset.check!] === Number(input.value);
      input.disabled = !!r.done && complete(r.checks ?? {});
    });
}
export function changeLevel(value: string) {
  const level = levels.find((l) => l === value);
  if (!level) return;
  const t = currentCase(),
    r = rec(t);
  r.level = level;
  r.checks = {};
  r.done = false;
  $("#task").innerHTML = brief(t, level);
  syncChecks();
  refreshScore();
  save();
}
export function checkItem(id: string, n: number) {
  const r = rec(currentCase());
  (r.checks ??= {})[id] = n;
  if (r.done) r.done = false;
  refreshScore();
  save();
}
