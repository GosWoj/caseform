import { levels, pilots } from "../curriculum/pilot";
import { complete } from "../services/assessment";
import { brief, feedback } from "../components/assessment";
import { workspaceView } from "../components/workspace";
import { currentCase } from "../navigation";
import { rec, save, activity } from "../services/storage";
import { review, words } from "../services/scoring";
import { $, escapeText, toast } from "../components/ui";

import { stopTimer, drawTime } from "../components/timer";
let editorDraft = "";
function syncRatings() {
  const ratings = rec(currentCase()).ratings;
  document
    .querySelectorAll<HTMLInputElement>("[data-action=rating]")
    .forEach((input) => {
      input.checked =
        ratings?.[Number(input.dataset.index)] === Number(input.value);
    });
}
export function syncWorkspace() {
  const record = rec(currentCase());
  const editor = $("textarea");
  const remote = record.draft ?? "";
  const stale = remote !== editorDraft;
  if (stale && document.activeElement !== editor) {
    editor.value = editorDraft = remote;
    $("#words").textContent = words(remote) + " words";
  }
  const conflict = remote !== editorDraft;
  $("#draft-notice").textContent = conflict
    ? "Another tab changed this answer. Keep typing to save both versions."
    : "";
  const copies = new Set(record.alternateDrafts);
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
  syncRatings();
  const topic = currentCase();
  if (pilots[topic.id]) {
    const select = $("#difficulty");
    select.value = record.level ?? "Guided";
    $("#task").innerHTML = brief(topic, record.level ?? "Guided");
    syncChecks();
  }
  $(".bookmark").setAttribute("aria-pressed", String(!!record.saved));
  drawTime();
  refreshScore();
  // Keep the focused editor intact, but prevent a review of text from the other tab.
  document
    .querySelectorAll<HTMLFieldSetElement>("#review fieldset")
    .forEach((field) => (field.disabled = conflict));
}
export function workspace() {
  const topic = currentCase();
  const record = rec(topic);
  editorDraft = record.draft ?? "";
  $("main").innerHTML = workspaceView(topic, record);
  switchPanel(0);
  syncWorkspace();
}
export function switchPanel(i: number) {
  ["brief", "model", "review"].forEach((id, j) => {
    $("#" + id).hidden = i !== j;
  });
  document.querySelectorAll(".tabs button").forEach((button, j) => {
    button.classList.toggle("on", i === j);
    button.setAttribute("aria-pressed", String(i === j));
  });
  if ($(".split").getBoundingClientRect().top < 60)
    $(".split").scrollIntoView();
}
export function draft(answer: string) {
  const record = rec(currentCase());
  const resolvingConflict = (record.draft ?? "") !== editorDraft;
  if (resolvingConflict && record.draft && record.draft !== answer) {
    (record.alternateDrafts ??= []).push(record.draft);
  }
  editorDraft = record.draft = answer;
  if (pilots[currentCase().id]) {
    record.checks = {};
    syncChecks();
  }
  if (record.ratings) {
    delete record.ratings;
    syncRatings();
  }
  if (record.done) {
    record.done = false;
    toast("Draft changed. Review your ratings to complete again.");
  }
  $("#words").textContent = words(answer) + " words";
  save();
  if (resolvingConflict) syncWorkspace();
  else refreshScore();
}
export function rate(i: number, v: number) {
  const record = rec(currentCase());
  (record.ratings ??= {})[i] = v;
  save();
  refreshScore();
}
function refreshScore() {
  const record = rec(currentCase()),
    total = currentCase().scenario.rubric.length;
  if (pilots[currentCase().id]) {
    const checks = record.checks ?? {};
    const done = record.done && complete(checks);
    $("#score").textContent =
      Object.keys(checks).length +
      " of " +
      document.querySelectorAll(".criterion").length +
      " checked" +
      (!record.draft?.trim() ? " · Write an answer first." : "");
    $("#finish").disabled =
      !record.draft?.trim() ||
      editorDraft !== record.draft ||
      !complete(checks) ||
      !!done;
    $("#finish").textContent = done ? "Completed" : "Save self-review";
    $("#feedback").innerHTML = done ? feedback(currentCase(), checks) : "";
    return;
  }
  const { rated: n, ready, points } = review(record, total);
  $("#score").textContent =
    `${n} of ${total} rated · ${points}/${total * 3} points` +
    (!record.draft?.trim() ? " · Write an answer to complete this case." : "");
  $("#finish").disabled =
    editorDraft !== (record.draft ?? "") || !ready || record.done === true;
  $("#finish").textContent = record.done ? "Completed" : "Mark complete";
}
export async function finish() {
  const topic = currentCase(),
    record = rec(topic);
  if ($("#finish").disabled) return;
  if (pilots[topic.id]) {
    if (!record.draft?.trim() || !record.checks || !complete(record.checks))
      return;
    (record.attempts ??= []).push({
      id: crypto.randomUUID(),
      draft: record.draft,
      at: Date.now(),
      level: record.level ?? "Guided",
      checks: { ...record.checks },
    });
  }
  record.done = true;
  syncChecks();
  const saved = activity();
  refreshScore();
  stopTimer();
  drawTime();
  if (pilots[topic.id]) $("#feedback").focus();
  if (await saved) toast("Case completed · Score saved to Progress");
}
function syncChecks() {
  const record = rec(currentCase());
  document
    .querySelectorAll<HTMLInputElement>("[data-check]")
    .forEach((input) => {
      input.checked =
        record.checks?.[input.dataset.check ?? ""] === Number(input.value);
      input.disabled = !!record.done && complete(record.checks ?? {});
    });
}
export function changeLevel(value: string) {
  const level = levels.find((l) => l === value);
  if (!level) return;
  const topic = currentCase(),
    record = rec(topic);
  record.level = level;
  record.checks = {};
  record.done = false;
  $("#task").innerHTML = brief(topic, level);
  syncChecks();
  refreshScore();
  save();
}
export function checkItem(id: string, n: number) {
  const record = rec(currentCase());
  (record.checks ??= {})[id] = n;
  if (record.done) record.done = false;
  refreshScore();
  save();
}
