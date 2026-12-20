import { at } from "../services/quiz";
import type { Question } from "../catalog";
import { $, escapeText, icon } from "./ui";
export type Quiz = {
  q: Question;
  i: number;
  points: number;
  order: number[];
  choice?: number;
  day?: string;
};
export function question(quiz: Quiz, total?: number) {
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
      const text = escapeText(at(q.options, index).text);
      return `<button class="option ${state}" data-action="answer" data-index="${index}" ${answered ? "disabled" : ""}>${text}${answered && correct ? icon("check") : ""}</button>`;
    })
    .join("");
  let feedback = "";
  if (choice !== undefined) {
    const correct = choice === q.correct;
    const explanation = (index: number, prefix = "") => {
      const option = at(q.options, index);
      return `<div><strong>${prefix}${escapeText(option.text)}</strong><br>${escapeText(option.feedback)}</div>`;
    };
    const others = order.filter((j) => j !== q.correct && j !== choice);
    feedback = `<p role="status"><b>${correct ? "Correct!" : "Incorrect."}</b> ${escapeText(at(q.options, choice).feedback)}</p>
 ${correct ? "" : explanation(q.correct, "Best answer · ")}
 <details class="alternatives"><summary>Why the other answers fall short</summary>
 ${others.map((j) => explanation(j)).join("")}</details>
 ${total ? `<button class="primary" data-action="next">${i + 1 === total ? "See results" : "Next question"}</button>` : ""}`;
  }
  $("#question").innerHTML =
    `${total ? `<small>Quiz · ${i + 1} of ${total}</small>` : ""}<h3>${escapeText(q.question)}</h3>${options}${feedback}`;
}
