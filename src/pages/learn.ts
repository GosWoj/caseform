import { CASEFORM_DATA } from "../curriculum";
import { lessons, type Question, type Resource } from "../catalog";
import { active, currentLesson } from "../navigation";
import { rec, data, activity, save } from "../services/storage";
import { dateKey } from "../services/scoring";
import { shuffleOptions } from "../services/quiz";
import { $, icon, back, escapeText } from "../components/ui";
let quiz: {
  q: Question;
  i: number;
  points: number;
  order: number[];
  choice?: number;
  day?: string;
};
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
  const q = pool[Math.floor(Date.parse(day) / 86400000) % pool.length];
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
  const q = currentLesson().quiz[0];
  quiz = { i: 0, points: 0, q, order: shuffleOptions(q) };
  question();
}
function question() {
  const { q, choice, i, order } = quiz;
  const answered = choice !== undefined;
  const options = order
    .map((index) => {
      const selected = choice === index;
      const correct = index === q.correct;
      const state = answered
        ? correct
          ? "correct"
          : selected
            ? "wrong"
            : ""
        : "";
      const text = escapeText(q.options[index].text);
      return `<button class="option ${state}" data-action="answer" data-index="${index}" ${answered ? "disabled" : ""}>${text}${answered && correct ? icon("check") : ""}</button>`;
    })
    .join("");
  let feedback = "";
  if (choice !== undefined) {
    const correct = choice === q.correct;
    const others = order.filter((j) => j !== q.correct && j !== choice);
    feedback = `<p role="status"><b>${correct ? "Correct!" : "Incorrect."}</b> ${escapeText(q.options[choice].feedback)}</p>
 ${correct ? "" : `<div><b>Best answer · ${escapeText(q.options[q.correct].text)}</b><br>${escapeText(q.options[q.correct].feedback)}</div>`}
 <details class="alternatives"><summary>Why the other answers fall short</summary>
 ${others.map((j) => `<div><strong>${escapeText(q.options[j].text)}</strong><br>${escapeText(q.options[j].feedback)}</div>`).join("")}</details>
 ${active ? `<button class="primary" data-action="next">${i + 1 === currentLesson().quiz.length ? "See results" : "Next question"}</button>` : ""}`;
  }
  $("#question").innerHTML =
    `${active ? `<small>Quiz · ${i + 1} of ${currentLesson().quiz.length}</small>` : ""}<h3>${escapeText(q.question)}</h3>${options}${feedback}`;
}
export function answer(j: number) {
  if (quiz.choice != null) return;
  quiz.choice = j;
  if (quiz.day) data.daily[quiz.day] = quiz.q.options[j].text;
  else if (j === quiz.q.correct) quiz.points++;
  activity();
  question();
  document.querySelector<HTMLButtonElement>("#question .primary")?.focus();
}
export function next() {
  const nextQuestion = currentLesson().quiz[++quiz.i];
  quiz.choice = undefined;
  if (nextQuestion) {
    quiz.q = nextQuestion;
    quiz.order = shuffleOptions(nextQuestion);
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
