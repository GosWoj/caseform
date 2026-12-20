import { CASEFORM_DATA } from "../curriculum";
import { lessons, type Resource } from "../catalog";
import { active, currentLesson } from "../navigation";
import { rec, data, activity, save } from "../services/storage";
import { dateKey } from "../services/scoring";
import { at, shuffleOptions } from "../services/quiz";
import { $, icon, back } from "../components/ui";
import { question, type Quiz } from "../components/question";
let quiz: Quiz;
function showQuestion() {
  question(quiz, active ? currentLesson().quiz.length : undefined);
}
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
  const day = dateKey();
  const dayNumber = Math.floor(Date.parse(day) / 86_400_000);
  const q = at(pool, dayNumber % pool.length);
  // Old backups store a position in the retired quiz. Never apply it to a new question.
  const choice = q.options.findIndex(
    (option) => option.text === data.daily[day],
  );
  quiz = {
    day,
    q,
    i: 0,
    points: 0,
    order: shuffleOptions(q),
    choice: choice < 0 ? undefined : choice,
  };
  showQuestion();
}
export function lesson() {
  const t = currentLesson();
  $("main").innerHTML =
    `<div class="reading">${back("lessons")}<small>${t.level} · ${t.duration}</small><h1>${t.lesson.title}</h1>
 <div class="prose">${t.lesson.content}</div><section class="panel daily" id="question"></section><h2>Further reading</h2>${resources(t.resources)}</div>`;
  startQuiz();
}
export function startQuiz() {
  const q = at(currentLesson().quiz, 0);
  quiz = { i: 0, points: 0, q, order: shuffleOptions(q) };
  showQuestion();
}
export function answer(j: number) {
  const option = quiz.q.options[j];
  if (!option || quiz.choice != null) return;
  quiz.choice = j;
  if (quiz.day) data.daily[quiz.day] = option.text;
  else if (j === quiz.q.correct) quiz.points++;
  activity();
  showQuestion();
  document.querySelector<HTMLButtonElement>("#question .primary")?.focus();
}
export function next() {
  if (quiz.choice === undefined || quiz.day) return;
  const nextQuestion = currentLesson().quiz[++quiz.i];
  quiz.choice = undefined;
  if (nextQuestion) {
    quiz.q = nextQuestion;
    quiz.order = shuffleOptions(nextQuestion);
    showQuestion();
  } else {
    Object.assign(rec(currentLesson()), { done: true, points: quiz.points });
    save();
    $("#question").innerHTML =
      `<h2>Quiz completed · ${quiz.points}/${currentLesson().quiz.length}</h2><div class="row"><button class="border" data-action="startQuiz">Try again</button><a class="primary" href="#lessons">All lessons</a></div>`;
  }
  document.querySelector<HTMLButtonElement>("#question button")?.focus();
  $("#question").scrollIntoView();
}
