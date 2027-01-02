#!/usr/bin/env node
// Example. Copy into scripts/ci/ next to the test launcher and own it.
// bkit install does not write this file and does not overwrite a copy.
// Read the lock budget before Turbo filters the environment.
import fs from "node:fs";
import { fileURLToPath } from "node:url";

function positiveInteger(value, name) {
  if (!/^[1-9]\d*$/.test(String(value)) || !Number.isSafeInteger(Number(value))) {
    throw new Error(`${name} must be a positive integer`);
  }
  return Number(value);
}

export function allocateUnitBudget(packages, budget = process.env.BKIT_TEST_WORKERS) {
  const count = positiveInteger(packages, "--packages");
  if (budget === undefined || budget === "") return null;
  const total = positiveInteger(budget, "BKIT_TEST_WORKERS");
  const concurrency = Math.min(count, total);
  return { concurrency, workers: Math.floor(total / concurrency) };
}

if (
  process.argv[1] &&
  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
) {
  try {
    const args = process.argv.slice(2);
    if (args.length !== 1 || !args[0].startsWith("--packages=")) {
      throw new Error("Expected --packages=<count>");
    }
    const limits = allocateUnitBudget(args[0].slice("--packages=".length));
    if (limits) {
      console.log(`concurrency=${limits.concurrency}\nworkers=${limits.workers}`);
    }
  } catch (error) {
    console.error(`[unit-budget] ${error.message}`);
    process.exitCode = 1;
  }
}
