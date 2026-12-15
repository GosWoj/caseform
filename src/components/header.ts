import { $, icon } from "./ui";
import { route } from "../navigation";
import { data, streak } from "../services/storage";
export function header() {
  document.documentElement.classList.toggle("dark", !!data.dark);
  $("header").innerHTML =
    `<div class="wrap bar"><a class="brand" href="#cases"><img width="35" alt="" src="assets/brand.svg">Caseform</a>
 <nav>${[
   ["cases", "briefcase-business", "Practice"],
   ["lessons", "book-open", "Learn"],
   ["progress", "chart-no-axes-column", "Progress"],
 ]
   .map(
     ([id, i, label]) =>
       `<a href="#${id}" ${route === id ? 'aria-current="page"' : ""} class="${route === id ? "on" : ""}">${icon(i)}${label}</a>`,
   )
   .join("")}</nav>
 <div class="actions"><a href="#progress" title="Consecutive days of practice">${icon("flame", 20)}${streak()} day${streak() === 1 ? "" : "s"}</a><button aria-label="Toggle theme" data-action="theme">${icon(data.dark ? "sun" : "moon", 20)}</button></div></div>`;
}
