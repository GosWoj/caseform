import { skills, type PracticeCase } from "../catalog";
import { rec, save } from "../services/storage";
import { icon, toast } from "./ui";
export const inProgress = (t: PracticeCase) =>
  !rec(t).done &&
  !!(rec(t).draft?.trim() || rec(t).ratings || rec(t).remaining != null);
export function logo(t: PracticeCase) {
  const { logo: file, color } = t;
  if (file.includes("."))
    return `<span aria-hidden="true" class="logo logo-${file.split(".")[0]}"><img src="assets/${file}" alt=""></span>`;
  return `<span aria-hidden="true" class="logo logo-${file}" style="--brand:${color}">${icon(file, 25)}</span>`;
}
export function bookmark(t: PracticeCase) {
  return `<button aria-label="Save ${t.brand} case" aria-pressed="${!!rec(t).saved}" class="bookmark" data-action="bookmark" data-id="${t.id}">${icon("bookmark", 20)}</button>`;
}
export async function toggleSave(id: string, b: HTMLElement) {
  const r = rec({ id });
  r.saved = !r.saved;
  const saved = save();
  b.setAttribute("aria-pressed", String(r.saved));

  if (await saved) toast(r.saved ? "Case saved" : "Removed from saved cases");
}
export function card(t: PracticeCase) {
  const state = rec(t).done ? "Completed" : inProgress(t) ? "In progress" : "";
  return `<article><div class="line"><strong>${logo(t)}${t.brand}</strong>${bookmark(t)}</div>
 <a href="#${t.id}">${t.name}</a><div class="row meta"><span class="tag c${skills.indexOf(t.skill)}">${t.skill}</span>${icon("clock", 15)} ${t.duration.replace("-", "–")}${state ? `<b>${state}</b>` : ""}</div></article>`;
}
