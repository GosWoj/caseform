import { randomUUID } from "node:crypto";
import { writeFileSync, mkdirSync } from "node:fs";

export function saveCoverage(counters: unknown) {
  if (!counters) return;
  mkdirSync(".nyc_output", { recursive: true });
  writeFileSync(`.nyc_output/${randomUUID()}.json`, JSON.stringify(counters));
}
