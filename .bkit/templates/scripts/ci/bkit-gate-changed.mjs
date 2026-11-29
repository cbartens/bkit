#!/usr/bin/env node
// Example. Copy into scripts/ci/ and own it.
// bkit install does not write this file and does not overwrite a copy.
//
// bkit-gate-changed.mjs — reference `bkit:gate:changed` script.
//
// Contract (`.bkit/workflows.md` § Local gate scripts):
// - Called by `bkit tests changed` and `bkit tests run --changed-since` with repo-relative
//   changed file paths as arguments (bkit already filters out its own bookkeeping records).
// - Runs the tests that import or name those files, plus static checks on them.
// - Writes JUnit XML into `$BKIT_TEST_REPORT_DIR` when set (one unique `*.xml` per runner
//   invocation so stages never overwrite each other).
// - Respects `$BKIT_TEST_WORKERS` when `bkit-machine-lock.sh` sets it.
// - Runs every stage/batch before exiting non-zero so one run reports every failure.
// - Wrap in `package.json` with sleep prevention and the machine lock (no `sh -c`, so file
//   arguments reach the script):
//     "bkit:gate:changed": "node scripts/ci/bkit-test-awake.mjs bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/ci/bkit-gate-changed.mjs"
//
// Five patterns that keep per-group gates fast (minutes instead of running the whole suite):
//
// 1. Select tests by real usage, not whole packages (`planChanged`):
//    - Single-package Vitest repos can use `vitest related --run` plus a text search (`git grep`)
//      for tests that read a changed file by path.
//    - Monorepos with cross-package imports, Jest, or pytest should build a lightweight import
//      index (relative imports, per-workspace `tsconfig.json` `paths`, and `package.json`
//      `exports` / `main`) instead of widening every change to all tests in dependent packages.
//      Note: strip JSONC comments from `tsconfig.json` with a string-aware scanner, not a regex
//      (a naive `/*...*/` regex breaks `"@/*": ["./src/*"]`).
//    - Runner configs (`vitest*.config.*`, `jest.config.*`) name setup/teardown files as strings
//      (`setupFiles`, `globalTeardown`, `<rootDir>/...`) rather than imports. Resolve string
//      literals in each runner config back to module keys so a change reaching a config or its
//      setup file selects every test owned by THAT config (without widening unrelated configs).
//    - Widen to all tests of a package only when its `package.json` or `tsconfig*.json` changes.
//    - Keep lint and typecheck widened across transitive dependent workspaces (walking
//      `dependencies`, `devDependencies`, `peerDependencies`, `optionalDependencies`), because a
//      changed export can break a dependent package even if no test imports it.
//
// 2. Classify non-package paths explicitly (no blind "run everything" fallback):
//    - Treat `docs/**/*.md` prose pages by finding only the code/shell files that read that page
//      or scan `docs/` (stripping comments with TypeScript's parser rather than a regex so URLs
//      like `"https://..."` and globs like `"**/*.js"` are untouched), then walk their tests.
//    - Reserve full-suite `global` fallback for root manifests/lockfiles or shared root configs.
//
// 3. Share one `routeTestFile` + `runnerCommand` helper with `bkit:test:file`:
//    - Put pure file-to-runner routing (`vitest`, `jest`, `integration`, `pytest`, `node`, or
//      `refuse` for CI-only E2E / `@live` tiers) and command construction in `bkit-test-file.mjs`.
//    - Both `pnpm bkit:test:file` (single file + `$BKIT_TEST_REPORT`) and `bkit:gate:changed`
//      (batched files + `--maxWorkers="$BKIT_TEST_WORKERS"`) then share one definition of flags,
//      working directories, and JUnit XML reporters.
//
// 4. Batch by runner and package — never spawn one cold process per test file:
//    - Group selected tests by `${route.kind}:${route.dir}` (`testBatches`), running batches
//      sequentially so each batch gets the slot's full `$BKIT_TEST_WORKERS` budget.
//    - Run every batch even after a failure and return the first non-zero exit code so one gate
//      run surfaces every failing batch.
//
// 5. Scope integration / database tests to selected files, running last:
//    - Support repeatable `--file=<repo-relative path>` flags in your integration runner script
//      (defaulting to `--no-reset` for fast single-file red/green runs, with `--reset` forcing a
//      freshly migrated DB). Pass `--reset` plus the selected `--file=...` args from this gate
//      (running one Vitest process per package), and run the full integration tier only when
//      `global` fallback is active.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);

const files = process.argv.slice(2).filter((f) => fs.existsSync(path.join(ROOT, f)));
if (files.length === 0) process.exit(0);

// ---------------------------------------------------------------------------
// 1. Classify changed paths (adapt to your repo's layout)
// ---------------------------------------------------------------------------
const TEST_GLOBS = ["*.test.ts", "*.test.tsx", "*.spec.ts", "*.test.mjs"];
const GENERIC_NAMES = new Set(["index.ts", "index.tsx", "index.mjs", "package.json", "README.md"]);

// Files whose edit invalidates the runner itself rather than one import subtree.
// Widen to the unit suite when root manifest, compiler, or Vitest setup files change.
const RUNNER_CONFIG_FILES = new Set([
  "package.json",
  "tsconfig.json",
  "vitest.config.ts",
  "vitest.setup.ts",
]);
const widensToFullUnit = files.some((f) => RUNNER_CONFIG_FILES.has(f));

// Monorepo planner sketch (uncomment and adapt for workspaces under `apps/*`, `packages/*`):
//
// const OWNED = /^(?:(?:apps|packages|tooling)\/[^/]+|scripts)\/package\.json$/;
// const RUNNER_CONFIG = /(?:^|\/)(?:vitest(?:\.[\w-]+)*\.config|jest\.config)\.[cm]?[jt]s$/;
// const PACKAGE_CONFIG = /\/(?:package\.json|tsconfig(?:\.[\w-]+)*\.json)$/;
// const DOC_PAGE = /^docs\/.+\.md$/;
//
// function planChanged(changed) {
//   // 1. Build import graph across workspaces (relative, tsconfig `paths`, package `exports`).
//   // 2. Scan every RUNNER_CONFIG for string literals (`setupFiles`, `<rootDir>/...`) → configRefs.
//   // 3. BFS from `changed` (plus `readersOf(page)` for each DOC_PAGE):
//   //    - collect tests that import a node or mention its path (with comments stripped via TS AST);
//   //    - follow `importers` and `configRefs` transitively.
//   // 4. Add all tests owned by a package whose PACKAGE_CONFIG changed, or owned by any reached
//   //    RUNNER_CONFIG (so changing an integration setup file runs only integration tests).
//   // 5. Only set `global = true` for unowned non-DOC_PAGE files (e.g. root config, migrations).
//   // 6. Compute dependent `workspaces` transitively for lint/typecheck (e.g. `turbo run lint
//   //    typecheck --filter=./apps/web --filter=./packages/api`).
// }

const workerArgs = process.env.BKIT_TEST_WORKERS
  ? [`--maxWorkers=${process.env.BKIT_TEST_WORKERS}`]
  : [];

const reportDir = process.env.BKIT_TEST_REPORT_DIR || "";
const junitArgs = (label) =>
  reportDir
    ? [
        "--reporter=default",
        "--reporter=junit",
        `--outputFile.junit=${path.join(reportDir, `${label}-${process.pid}.xml`)}`,
      ]
    : [];

function run(stage, cmd, args, env = process.env) {
  console.log(`\n[bkit:gate:changed] ${stage}: ${[path.basename(cmd), ...args].join(" ")}`);
  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", env });
  if (res.error) {
    console.error(`[bkit:gate:changed] ${stage}: ${cmd} could not run — ${res.error.message}`);
    return 1;
  }
  return res.status ?? 1;
}

/** Test files whose text mentions a changed path or distinctive basename (catches path-based reads). */
function testsNaming(changed) {
  const needles = [
    ...new Set(changed.flatMap((p) => [p, path.basename(p)]).filter((n) => !GENERIC_NAMES.has(n))),
  ];
  if (needles.length === 0) return [];
  const res = spawnSync(
    "git",
    ["grep", "-l", "-F", "--untracked", ...needles.flatMap((n) => ["-e", n]), "--", ...TEST_GLOBS],
    { cwd: ROOT, encoding: "utf-8" },
  );
  if (res.status !== 0 && res.status !== 1) {
    console.error(`[bkit:gate:changed] named: git grep failed — ${res.stderr.trim()}`);
    return null;
  }
  return res.stdout.split("\n").filter((f) => f !== "" && fs.existsSync(path.join(ROOT, f)));
}

const failed = [];
const stage = (name, code) => {
  if (code !== 0) failed.push(name);
};

// ---------------------------------------------------------------------------
// 2. Test batches (one invocation per runner and package, never per file)
// ---------------------------------------------------------------------------
if (widensToFullUnit) {
  stage("unit", run("unit", bin("vitest"), ["run", ...workerArgs, ...junitArgs("vitest-unit")]));
} else {
  stage(
    "related",
    run("related", bin("vitest"), [
      "related",
      "--run",
      "--passWithNoTests",
      ...workerArgs,
      ...junitArgs("vitest-related"),
      ...files,
    ]),
  );

  const isTest = (f) => TEST_GLOBS.some((g) => f.endsWith(g.slice(1)));
  const named = testsNaming(files);
  if (named === null) stage("named", 1);
  else {
    const tests = [...new Set([...named, ...files.filter(isTest)])].sort();
    if (tests.length > 0) {
      stage(
        "named",
        run("named", bin("vitest"), [
          "run",
          "--passWithNoTests",
          ...workerArgs,
          ...junitArgs("vitest-named"),
          ...tests,
        ]),
      );
    }
  }
}

// Multi-runner / monorepo batching sketch (uncomment and adapt):
//
// // Group tests by `${route.kind}:${route.dir}` (`integration` last), using `routeTestFile`
// // and `runnerCommand` exported from `scripts/ci/bkit-test-file.mjs`:
// //   - Vitest package batch:
// //       pnpm --dir packages/api exec vitest run -c vitest.config.ts <absFiles...> \
// //         --maxWorkers="$BKIT_TEST_WORKERS" --reporter=default \
// //         --reporter=junit --outputFile.junit="$BKIT_TEST_REPORT_DIR/vitest-api-<pid>.xml"
// //   - Jest package batch (e.g. `apps/mobile` — always `--runTestsByPath`, because bare paths
// //     are regexes and Expo Router `(group)` folders match nothing without it):
// //       JEST_JUNIT_OUTPUT_FILE="$BKIT_TEST_REPORT_DIR/jest-mobile-<pid>.xml" \
// //         pnpm --dir apps/mobile exec jest --ci --runTestsByPath <absFiles...> \
// //         --maxWorkers="$BKIT_TEST_WORKERS" --reporters=default --reporters=jest-junit
// //   - Python / pytest batch:
// //       pytest <absFiles...> --junitxml="$BKIT_TEST_REPORT_DIR/pytest-<pkg>-<pid>.xml"
// //   - Scoped database / integration batch (run last; `--reset` ensures a freshly migrated DB,
// //     and `run-integration.sh` runs one Vitest process per package; omit `--file=` only on a
// //     true global fallback):
// //       bash scripts/ci/run-integration.sh --reset \
// //         --file=packages/api/src/a.integration.test.ts \
// //         --file=packages/api/src/b.integration.test.ts

// ---------------------------------------------------------------------------
// 3. Static checks on changed files (widen lint/typecheck to dependent workspaces in a monorepo)
// ---------------------------------------------------------------------------
const formattable = files.filter((f) => !fs.lstatSync(path.join(ROOT, f)).isSymbolicLink());
if (formattable.length > 0) {
  stage("format", run("format", bin("prettier"), ["--check", "--ignore-unknown", ...formattable]));
}

// Lint example (uncomment and adapt for your linter / workspace runner):
// const lintable = files.filter((f) => /\.[cm]?[jt]sx?$/.test(f));
// if (lintable.length > 0) {
//   stage("lint", run("lint", bin("eslint"), ["--max-warnings=0", "--no-error-on-unmatched-pattern", ...lintable]));
// }

// Typecheck example (tsc checks whole projects; in a monorepo, filter to changed + dependent workspaces):
// if (files.some((f) => /\.[cm]?tsx?$/.test(f))) {
//   stage("types", run("types", "pnpm", ["typecheck"]));
//   // Monorepo:
//   // stage("workspace-checks", run("workspace-checks", "pnpm", [
//   //   "exec", "turbo", "run", "lint", "typecheck",
//   //   ...plan.workspaces.map((dir) => `--filter=./${dir}`),
//   // ]));
// }

if (failed.length > 0) {
  console.error(`\n[bkit:gate:changed] failed: ${[...new Set(failed)].join(", ")}`);
  process.exit(1);
}
console.log("\n[bkit:gate:changed] every stage passed");
