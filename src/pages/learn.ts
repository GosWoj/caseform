import { CASEFORM_DATA } from "../curriculum";
import { lessons, type Question, type Resource } from "../catalog";
import { active, currentLesson } from "../navigation";
import { rec, data, activity, save } from "../services/storage";
import { dateKey } from "../services/scoring";
import { $, icon, back } from "../components/ui";
let quiz: { q: Question; i: number; points: number; choice?: number | null };
function resources(items: Resource[]) {
  return items
    .map(
      (x) =>
        `<a class="resource" href="${x.url}" target="_blank" rel="noopener noreferrer"><b>${x.title} ${icon("external-link", 15)}</b><p>${x.description}</p></a>`,
    )
    .join("");
}
export function learn() {
  $("main").innerHTML =
    `<div class="reading"><h1>Learn</h1><section class="panel daily"><small>Daily question</small><div id="question"></div></section>
 ${CASEFORM_DATA.levels
   .map(
     (l) =>
       `<h2>${l.title}</h2>${lessons
         .filter((t) => t.levelId === l.id)
         .map(
           (t) =>
             `<a class="panel line" href="#${t.id}"><b>${t.title}</b><span>${rec(t).done ? rec(t).points + "/" + t.quiz.length : t.duration} ${icon("chevron-right")}</span></a>`,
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
export function lesson() {
  const t = currentLesson();
  $("main").innerHTML =
    `<div class="reading">${back("lessons")}<small>${t.level} · ${t.duration}</small><h1>${t.lesson.title}</h1>
 <div class="prose">${t.lesson.content}</div><section class="panel daily" id="question"></section><h2>Further reading</h2>${resources(t.resources)}</div>`;
  startQuiz();
}
export function startQuiz() {
  quiz = { i: 0, points: 0, q: currentLesson().quiz[0] };
  question();
}
function question() {
  const { q, choice, i } = quiz,
    answered = choice != null;
  $("#question").innerHTML =
    `${active ? `<small>Quiz · ${i + 1} of ${currentLesson().quiz.length}</small>` : ""}<h3>${q.question}</h3>
 ${q.options.map((x, j) => `<button class="option ${answered ? (j === q.correct ? "correct" : j === choice ? "wrong" : "") : ""}" data-action="answer" data-index="${j}" ${answered ? "disabled" : ""}>${x}${answered && j === q.correct ? icon("check") : ""}</button>`).join("")}
 ${answered ? `<p><b>${choice === q.correct ? "Correct!" : "Incorrect."}</b> ${q.explanation}</p>${active ? `<button class="primary" data-action="next">${i + 1 === currentLesson().quiz.length ? "See results" : "Next question"}</button>` : ""}` : ""}`;
}
export function answer(j: number) {
  if (quiz.choice != null) return;
  quiz.choice = j;
  if (!active) data.daily[dateKey()] = j;
  else if (j === quiz.q.correct) quiz.points++;
  activity();
  question();
  document.querySelector<HTMLButtonElement>("#question .primary")?.focus();
}
export function next() {
  const nextQuestion = currentLesson().quiz[++quiz.i];
  quiz.choice = null;
  if (nextQuestion) {
    quiz.q = nextQuestion;
    question();
  } else {
    Object.assign(rec(currentLesson()), { done: true, points: quiz.points });
    save();
    $("#question").innerHTML =
      `<h2>Quiz completed · ${quiz.points}/${currentLesson().quiz.length}</h2><div class="row"><button class="border" data-action="startQuiz">Try again</button><a class="primary" href="#lessons">All lessons</a></div>`;
  }
  document.querySelector<HTMLButtonElement>("#question button")?.focus();
  $("#question").scrollIntoView();
}
