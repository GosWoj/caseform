import { currentCase } from "../navigation";
import { rec, save } from "../services/storage";
import { $, icon, toast } from "./ui";
let clock: number | undefined;
export function stopTimer() {
  clearInterval(clock);
  clock = undefined;
}
export function drawTime() {
  const s = rec(currentCase()).remaining ?? currentCase().minutes * 60;
  $("#timer").innerHTML =
    icon(clock ? "pause" : "play", 16) +
    " " +
    Math.floor(s / 60) +
    ":" +
    String(s % 60).padStart(2, "0");
  $("#timer").ariaLabel =
    (clock ? "Pause timer" : "Start timer") +
    " " +
    $("#timer").textContent?.trim();
}
export function resetTimer() {
  stopTimer();
  delete rec(currentCase()).remaining;
  save();
  drawTime();
}
export function timer() {
  const r = rec(currentCase());
  if (clock) {
    stopTimer();
    drawTime();
    return;
  }
  const end = Date.now() + (r.remaining || currentCase().minutes * 60) * 1000;
  function tick() {
    const r = rec(currentCase());
    r.remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    if (!r.remaining) {
      stopTimer();
      toast("Time is up. You can keep editing.");
    }
    save();
    drawTime();
  }
  clock = window.setInterval(tick, 1000);
  tick();
}
