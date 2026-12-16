import { dashboard } from "../components/assessment";
import { parseProgress } from "../services/progress";
import { cases, lessons } from "../catalog";
import { rec, data, score, streak, restore } from "../services/storage";
import { dateKey } from "../services/scoring";
import { $, icon, toast } from "../components/ui";
import { card, inProgress, logo } from "../components/case-card";
export function progress() {
  const done = cases.filter((t) => rec(t).done),
    read = lessons.filter((t) => rec(t).done);
  $("main").innerHTML =
    `<div class="line progress-heading"><h1>Progress</h1><div class="row"><input hidden type="file" id="backup" accept=".json,application/json"><button class="border" data-action="restore">Restore</button><button class="border" data-action="download">${icon("download")} Export</button></div></div>
 ${dashboard()}<h2>All practice</h2><div class="grid">${[
   [done.length + "/" + cases.length, "Cases completed"],
   [read.length + "/" + lessons.length, "Quizzes completed"],
   [streak(), "Day streak"],
 ]
   .map(([n, s]) => `<div class="panel"><h2>${n}</h2>${s}</div>`)
   .join("")}</div>
 <h2>In progress</h2><div class="grid">${cases.filter(inProgress).map(card).join("") || "No unfinished cases."}</div>
 <h2>Other self-review scores</h2>${
   done
     .filter((t) => !rec(t).attempts?.length)
     .map(
       (t) =>
         `<a class="panel line" href="#${t.id}"><strong>${logo(t)}${t.name}</strong><b>${score(t)}/${3 * t.scenario.rubric.length}</b></a>`,
     )
     .join("") || '<a class="back" href="#cases">Browse case library →</a>'
 }
 <h2>Quiz scores</h2>${read.map((t) => `<a class="panel line" href="#${t.id}">${t.title}<b>${rec(t).points}/${t.quiz.length}</b></a>`).join("") || '<a class="back" href="#lessons">Explore lessons →</a>'}`;
}
export function download() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  a.download = "caseform-" + dateKey() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export async function importBackup(
  input: HTMLInputElement,
  render: () => void,
) {
  const file = input.files?.[0];
  input.value = "";
  if (!file) return;
  try {
    const backup = parseProgress(await file.text());
    if (
      !window.confirm(
        "Replace your current progress and drafts with this backup?",
      )
    )
      return;
    if (await restore(backup)) {
      render();
      toast("Progress restored.");
    }
  } catch {
    toast("Invalid backup. Your progress is unchanged.");
  }
}
