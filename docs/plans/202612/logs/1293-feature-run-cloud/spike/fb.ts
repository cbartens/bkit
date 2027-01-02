// Throwaway probe: run the real featureBase / defaultRange in the checkout named by argv[2].
import { defaultRange, featureBase } from "../../../../../../.bkit/core/engine/commands/workflow/feature-base.ts";

const cwd = process.argv[2] ?? ".";
const logs: string[] = [];
const base = featureBase(cwd, (l) => logs.push(l));
const range = defaultRange(cwd);
console.log(JSON.stringify({ featureBase: base, defaultRange: range, logs }));
