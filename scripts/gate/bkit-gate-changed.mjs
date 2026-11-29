#!/usr/bin/env node
// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
/**
 * bkit-gate-changed.mjs — bkit's own `bkit:gate:changed`: checks only the files named as
 * arguments (repo-relative, from `bkit tests changed`). Every stage runs, failing or not:
 *   unit/related → vitest unit suite when Vitest config, setup or manifest files changed;
 *                  else vitest related --run for the Vitest tests that import a changed file
 *   named        → each test file that names a changed path, batched by runner through
 *                  `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into
 *                  `$BKIT_TEST_REPORT_DIR` when set); also the text ceiling test when a changed
 *                  path is under .bkit/core/workflows/ or .bkit/core/prompts/, or is the ceiling record
 *   lint         → oxlint on the changed engine .ts files (the `lint` script's scope)
 *   format       → prettier --check on every changed file it knows, symlinks excluded
 *   types        → pnpm typecheck when a .ts file changed (tsc checks whole projects only)
 * Exit: 0 when every stage passed or no file was named; 1 when any stage failed.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { kindOf, runnerCommand } from "../ci/bkit-test-file.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);

const TEST_GLOBS = ["*.test.ts", "*.test.mjs", "*.bats"];
const GENERIC_NAMES = new Set(["index.ts", "index.mjs", "package.json", "README.md"]);
const CEILING_TEST = ".bkit/core/engine/audits/repo/agent-text-ceiling.test.ts";

/** Config, setup and manifest files whose edit affects every Vitest test rather than one import subtree. */
export const VITEST_CONFIG_FILES = new Set([
  "package.json",
  "tsconfig.json",
  "tsconfig.test.json",
  "vitest.config.ts",
  "vitest.unit.config.ts",
  "vitest.setup.ts",
  "vitest.timeout-budget.ts",
  "vitest.test-lock.ts",
  "vitest.child-deadline.ts",
  "vitest.repo-config-guard.ts",
]);

const touchesCeiling = (f) =>
  f.startsWith(".bkit/core/workflows/") ||
  f.startsWith(".bkit/core/prompts/") ||
  f === "scripts/gate/bkit-text-ceiling.json";

/** Pure stage plan for a list of repo-relative changed paths. */
export function planChanged(files) {
  return {
    fullVitestUnit: files.some((f) => VITEST_CONFIG_FILES.has(f)),
    touchesCeiling: files.some(touchesCeiling),
    engineTs: files.filter((f) => f.startsWith(".bkit/core/engine/") && f.endsWith(".ts")),
    needsTypecheck: files.some((f) => f.endsWith(".ts")),
  };
}

function run(stage, cmd, args, env = process.env) {
  console.log(`\n[bkit:gate:changed] ${stage}: ${[path.basename(cmd), ...args].join(" ")}`);
  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", env });
  if (res.error) {
    console.error(`[bkit:gate:changed] ${stage}: ${cmd} could not run — ${res.error.message}`);
    return 1;
  }
  return res.status ?? 1;
}

/** Test files (tracked or untracked, never ignored) whose text holds a changed path or a distinctive basename. */
function testsNaming(paths) {
  const needles = [
    ...new Set(paths.flatMap((p) => [p, path.basename(p)]).filter((n) => !GENERIC_NAMES.has(n))),
  ];
  if (needles.length === 0) return [];
  const res = spawnSync(
    "git",
    ["grep", "-l", "-F", "--untracked", ...needles.flatMap((n) => ["-e", n]), "--", ...TEST_GLOBS],
    { cwd: ROOT, encoding: "utf-8" },
  );
  // git grep exits 1 when nothing matches; any other non-zero is a real error.
  if (res.status !== 0 && res.status !== 1) {
    console.error(`[bkit:gate:changed] named: git grep failed — ${res.stderr.trim()}`);
    return null;
  }
  return res.stdout.split("\n").filter((f) => f !== "" && fs.existsSync(path.join(ROOT, f)));
}

function runCli() {
  const files = process.argv.slice(2).filter((f) => fs.existsSync(path.join(ROOT, f)));
  if (files.length === 0) process.exit(0);

  const plan = planChanged(files);
  const reportDir = process.env.BKIT_TEST_REPORT_DIR || "";
  const reportFor = (kind) =>
    reportDir && kind !== "vitest" ? path.join(reportDir, `${kind}-${process.pid}.xml`) : "";

  const failed = [];
  const stage = (name, code) => {
    if (code !== 0) failed.push(name);
  };

  if (plan.fullVitestUnit) {
    stage(
      "unit",
      run("unit", bin("vitest"), [
        "run",
        "-c",
        "vitest.unit.config.ts",
        "--exclude",
        "**/*.integration.test.ts",
      ]),
    );
  } else {
    stage(
      "related",
      run("related", bin("vitest"), ["related", "--run", "--passWithNoTests", ...files]),
    );
  }

  const isTest = (f) => TEST_GLOBS.some((g) => f.endsWith(g.slice(1)));
  const named = testsNaming(files);
  if (named === null) stage("named", 1);
  else {
    const ceiling = plan.touchesCeiling ? [CEILING_TEST] : [];
    const tests = [...new Set([...named, ...files.filter(isTest), ...ceiling])].sort();
    for (const kind of ["vitest", "node", "bats"]) {
      if (kind === "vitest" && plan.fullVitestUnit) continue;
      const batch = tests.filter((f) => kindOf(f) === kind);
      if (batch.length === 0) continue;
      const spec = runnerCommand(kind, batch, {
        report: reportFor(kind),
        passWithNoTests: kind === "vitest",
      });
      const code = run("named", spec.cmd, spec.args, spec.env);
      spec.finish?.();
      stage("named", code);
    }
  }

  if (plan.engineTs.length > 0)
    stage(
      "lint",
      run("lint", bin("oxlint"), [
        "-c",
        ".oxlintrc.json",
        "--type-aware",
        "--tsconfig",
        "tsconfig.test.json",
        "--deny-warnings",
        ...plan.engineTs,
      ]),
    );

  // prettier refuses an explicitly named symlink, so pass only real files.
  const formattable = files.filter((f) => !fs.lstatSync(path.join(ROOT, f)).isSymbolicLink());
  if (formattable.length > 0)
    stage(
      "format",
      run("format", bin("prettier"), ["--check", "--ignore-unknown", ...formattable]),
    );

  if (plan.needsTypecheck) stage("types", run("types", "pnpm", ["typecheck"]));

  if (failed.length > 0) {
    console.error(`\n[bkit:gate:changed] failed: ${[...new Set(failed)].join(", ")}`);
    process.exit(1);
  }
  console.log("\n[bkit:gate:changed] every stage passed");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runCli();
}
