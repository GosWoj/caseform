export function $(s: "textarea"): HTMLTextAreaElement;
export function $(s: "#difficulty"): HTMLSelectElement;
export function $(s: "dialog"): HTMLDialogElement;
export function $(s: "#finish"): HTMLButtonElement;
export function $(s: string): HTMLElement;
export function $(s: string) {
  const el = document.querySelector<HTMLElement>(s);
  if (!el) throw new Error("Missing element " + s);
  return el;
}
export const icon = (name: string, size = 18) =>
  `<i aria-hidden="true" style="--image:url(${new URL(`assets/${name}.svg`, document.baseURI).href});--size:${size}px"></i>`;
export const escapeText = (s: string) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
let hide: number;
export function toast(s: string) {
  clearTimeout(hide);
  $("#toast").textContent = s;
  hide = window.setTimeout(() => ($("#toast").textContent = ""), 3500);
}
export const back = (where = "cases") =>
  `<a class="back" href="#${where}">${icon("arrow-left")} ${where === "cases" ? "Case library" : "Learn"}</a>`;
