import { afterAll } from "vitest";
import { saveCoverage } from "../coverage";
afterAll(() => saveCoverage(Reflect.get(globalThis, "__coverage__")));
