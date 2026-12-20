import { createInstrumenter } from "istanbul-lib-instrument";
import { relative } from "node:path";
import type { Plugin } from "vite";

// Use the same counters for Vitest and Playwright, after Vite strips TS types.
export function instrument(): Plugin {
  const instrumenter = createInstrumenter({
    esModules: true,
    produceSourceMap: true,
  });
  return {
    name: "caseform-coverage",
    enforce: "post",
    transform(code, id) {
      const path = relative(process.cwd(), id).replaceAll("\\", "/");
      if (
        !path.startsWith("src/") ||
        !path.endsWith(".ts") ||
        (path.startsWith("src/curriculum/") &&
          path !== "src/curriculum/pilot.ts")
      )
        return;
      const input = this.getCombinedSourcemap();
      const result = instrumenter.instrumentSync(code, id, {
        ...input,
        sourcesContent: input.sourcesContent?.map((source) => source ?? ""),
        version: String(input.version),
      });
      return {
        code: result,
        map: JSON.stringify(instrumenter.lastSourceMap()),
      };
    },
  };
}
