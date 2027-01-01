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
//   or static-check stage so stages never overwrite each other; per-file lint/static failures
//   include the file, failing rule(s), and how the file entered scope so `bkit tests run`
//   never reports `failures: null` when only lint warnings or static checks fail the gate).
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
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = process.cwd();
const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);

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

const ANSI_RE = new RegExp(String.raw`\x1b\[[0-9;]*m`, "g");
const INVALID_XML_CTRL_RE = new RegExp(String.raw`[\x00-\x08\x0b\x0c\x0e-\x1f]`, "g");
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

function stripAnsi(value) {
  return String(value).replace(ANSI_RE, "");
}

/** Escape XML special characters and strip ANSI / invalid XML 1.0 control bytes. */
export function escapeXml(value) {
  return stripAnsi(value)
    .replace(INVALID_XML_CTRL_RE, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Normalize an absolute or repo-relative path to a POSIX repo-relative path. */
export function normalizeRelPath(filePath, root = ROOT) {
  if (!filePath) return "";
  const abs = path.isAbsolute(filePath) ? filePath : path.resolve(root, filePath);
  const rel = path.relative(root, abs).split(path.sep).join("/");
  return rel.replace(/^\.\//, "");
}

/** Classify how a file entered static-check scope (`directly changed` vs `in scope by import`). */
export function scopeLabelFor(file, changedSet, scopeReasons) {
  if (scopeReasons instanceof Map && scopeReasons.has(file)) return scopeReasons.get(file);
  if (scopeReasons && typeof scopeReasons === "object" && !(scopeReasons instanceof Map)) {
    if (Object.hasOwn(scopeReasons, file)) return scopeReasons[file];
  }
  return changedSet.has(file) ? "directly changed" : "in scope by import";
}

/**
 * Parse ESLint (`--format json`) or Oxlint (`-f json`) stdout into normalized diagnostics.
 * Returns null when stdout is not recognized lint JSON so callers fall back to stage output.
 */
export function parseLintJson(text, root = ROOT) {
  const trimmed = stripAnsi(text).trim();
  if (!trimmed) return null;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    if (!(err instanceof SyntaxError)) throw err;
    return null;
  }
  if (
    Array.isArray(parsed) &&
    parsed.every(
      (entry) =>
        entry &&
        typeof entry === "object" &&
        typeof entry.filePath === "string" &&
        Array.isArray(entry.messages),
    )
  ) {
    const out = [];
    for (const entry of parsed) {
      const file = normalizeRelPath(entry.filePath, root);
      for (const msg of entry.messages) {
        out.push({
          file,
          rule: msg.ruleId || (msg.fatal ? "parse-error" : "eslint"),
          severity: msg.severity === 1 ? "warning" : "error",
          line: msg.line ?? null,
          column: msg.column ?? null,
          message: String(msg.message || ""),
        });
      }
    }
    return out;
  }
  if (parsed && typeof parsed === "object" && Array.isArray(parsed.diagnostics)) {
    return parsed.diagnostics.map((d) => {
      const span = d.labels?.[0]?.span;
      const sev = String(d.severity || "error").toLowerCase();
      return {
        file: d.filename ? normalizeRelPath(d.filename, root) : null,
        rule: d.code || "oxlint",
        severity: sev.startsWith("warn") ? "warning" : "error",
        line: span?.line ?? null,
        column: span?.column ?? null,
        message: String(d.message || ""),
      };
    });
  }
  return null;
}

/** Parse `prettier --check` output into per-file diagnostics. */
export function parsePrettierOutput(text, root = ROOT) {
  const diagnostics = [];
  for (const rawLine of stripAnsi(text).split(/\r?\n/)) {
    const warn = /^\[warn\]\s+(.+?)\s*$/.exec(rawLine);
    if (warn) {
      const target = warn[1];
      if (
        /^Code style issues found\b/.test(target) ||
        /^All matched files\b/.test(target) ||
        /\bRun Prettier with --write to fix\.$/.test(target)
      ) {
        continue;
      }
      diagnostics.push({
        file: normalizeRelPath(target, root),
        rule: "prettier",
        severity: "error",
        line: null,
        column: null,
        message: "Code style issues found (run prettier --write)",
      });
      continue;
    }
    const err = /^\[error\]\s+([^\s:][^:]*?):\s+(.+)$/.exec(rawLine);
    if (err && !/^No parser\b/.test(err[1])) {
      diagnostics.push({
        file: normalizeRelPath(err[1], root),
        rule: "prettier",
        severity: "error",
        line: null,
        column: null,
        message: err[2],
      });
    }
  }
  return diagnostics;
}

/** Parse `tsc` plain or pretty diagnostics into per-file diagnostics. */
export function parseTscOutput(text, root = ROOT) {
  const plain = /^(.+?)\((\d+),(\d+)\):\s*(error|warning)\s+(TS\d+):\s*(.+)$/;
  const pretty = /^(.+?):(\d+):(\d+)\s+-\s+(error|warning)\s+(TS\d+):\s*(.+)$/;
  const diagnostics = [];
  for (const rawLine of stripAnsi(text).split(/\r?\n/)) {
    const m = plain.exec(rawLine) || pretty.exec(rawLine);
    if (!m) continue;
    diagnostics.push({
      file: normalizeRelPath(m[1].trim(), root),
      rule: m[5],
      severity: m[4],
      line: Number(m[2]),
      column: Number(m[3]),
      message: m[6].trim(),
    });
  }
  return diagnostics;
}

/** Group normalized diagnostics into one deterministic record per failing file with scope labels. */
export function groupDiagnosticsByFile(diagnostics, changedFiles, scopeReasons, root = ROOT) {
  const changedSet = new Set(changedFiles.map((f) => normalizeRelPath(f, root)));
  const byFile = new Map();
  for (const d of diagnostics) {
    const file = d.file ? normalizeRelPath(d.file, root) : null;
    const key = file ?? "";
    let entry = byFile.get(key);
    if (!entry) {
      entry = {
        file,
        scope: file ? scopeLabelFor(file, changedSet, scopeReasons) : "stage",
        rules: new Set(),
        errors: 0,
        warnings: 0,
        details: [],
      };
      byFile.set(key, entry);
    }
    if (d.rule) entry.rules.add(d.rule);
    if (d.severity === "warning") entry.warnings += 1;
    else entry.errors += 1;
    const loc =
      file && d.line != null
        ? `${file}:${d.line}${d.column != null ? `:${d.column}` : ""}`
        : file || "stage";
    entry.details.push(`${loc} ${d.severity} [${d.rule || "check"}] ${d.message}`.trim());
  }
  return [...byFile.values()]
    .map((entry) => ({
      file: entry.file,
      scope: entry.scope,
      rules: [...entry.rules].sort(),
      errors: entry.errors,
      warnings: entry.warnings,
      details: entry.details,
    }))
    .sort((a, b) => (a.file ?? "").localeCompare(b.file ?? ""));
}

/** Render a static stage's per-file failures (or clean pass) as JUnit XML for `$BKIT_TEST_REPORT_DIR`. */
export function buildStaticJunitXml(
  stage,
  fileFailures,
  {
    exitCode = fileFailures.length > 0 ? 1 : 0,
    checkedFiles = [],
    changedFiles = [],
    scopeReasons,
    fallbackOutput = "",
    root = ROOT,
  } = {},
) {
  const attr = (v) => escapeXml(String(v).replace(/[\r\n]+/g, " "));
  const cases = [];

  if (exitCode !== 0 && fileFailures.length > 0) {
    for (const f of fileFailures) {
      const rules = f.rules.length > 0 ? f.rules.join(", ") : stage;
      const name = `${stage} [${f.scope}]: ${rules}`;
      const counts = `${plural(f.errors, "error")}, ${plural(f.warnings, "warning")}`;
      const message = `${f.file || stage} (${f.scope}): ${counts} — ${rules}`;
      const fileAttr = f.file ? ` file="${attr(f.file)}"` : "";
      const detail = escapeXml(f.details.join("\n"));
      cases.push(
        `  <testcase classname="${attr(stage)}"${fileAttr} name="${attr(name)}">\n` +
          `    <failure message="${attr(message)}">${detail}</failure>\n` +
          `  </testcase>`,
      );
    }
    return (
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<testsuite name="${attr(stage)}" tests="${cases.length}" failures="${cases.length}">\n` +
      `${cases.join("\n")}\n` +
      `</testsuite>\n`
    );
  }

  if (exitCode !== 0) {
    const name = `${stage} [stage]: exit ${exitCode}`;
    const message = `${stage} failed (exit ${exitCode})`;
    const snippet = escapeXml(stripAnsi(fallbackOutput).trim().slice(0, 4000) || message);
    return (
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<testsuite name="${attr(stage)}" tests="1" failures="1">\n` +
      `  <testcase classname="${attr(stage)}" name="${attr(name)}">\n` +
      `    <failure message="${attr(message)}">${snippet}</failure>\n` +
      `  </testcase>\n` +
      `</testsuite>\n`
    );
  }

  const changedSet = new Set(changedFiles.map((f) => normalizeRelPath(f, root)));
  const targets =
    checkedFiles.length > 0
      ? [...new Set(checkedFiles.map((f) => normalizeRelPath(f, root)))].sort()
      : [];
  if (targets.length === 0) {
    cases.push(`  <testcase classname="${attr(stage)}" name="${attr(stage)}"/>`);
  } else {
    for (const file of targets) {
      const scope = scopeLabelFor(file, changedSet, scopeReasons);
      cases.push(
        `  <testcase classname="${attr(stage)}" file="${attr(file)}" name="${attr(`${stage} [${scope}]`)}"/>`,
      );
    }
  }
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<testsuite name="${attr(stage)}" tests="${cases.length}" failures="0">\n` +
    `${cases.join("\n")}\n` +
    `</testsuite>\n`
  );
}

/** Write a static-check JUnit report into `reportDir` when set; no-op when unset or empty. */
export function writeStaticJunit(reportDir, stage, xml) {
  if (!reportDir) return null;
  fs.mkdirSync(reportDir, { recursive: true });
  const target = path.join(reportDir, `${stage}-${process.pid}.xml`);
  fs.writeFileSync(target, xml, "utf-8");
  return target;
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

/** The modification time of each JUnit report under `reportDir` that holds a failing case. */
function failingReports(reportDir) {
  const found = new Map();
  if (!reportDir || !fs.existsSync(reportDir)) return found;
  for (const name of fs.readdirSync(reportDir, { recursive: true })) {
    if (!name.endsWith(".xml")) continue;
    const file = path.join(reportDir, name);
    const stat = fs.statSync(file, { bigint: true, throwIfNoEntry: false });
    if (stat?.isFile() && /<(?:failure|error)\b/.test(fs.readFileSync(file, "utf-8")))
      found.set(file, stat.mtimeNs);
  }
  return found;
}

/**
 * Returns `stage(name, code)`, called right after each stage runs: a non-zero code adds `name` to
 * `failed` and, when the stage wrote no failing case into `reportDir`, writes one that names it.
 * A stage you add therefore reports its failure by going through `stage`.
 */
function stageRecorder(reportDir, failed) {
  let seen = failingReports(reportDir);
  return (name, code) => {
    if (code !== 0) {
      failed.push(name);
      const reported = [...failingReports(reportDir)].some(
        ([file, time]) => seen.get(file) !== time,
      );
      if (!reported)
        writeStaticJunit(
          reportDir,
          `stage-${name.replace(/[^\w.-]/g, "-")}`,
          buildStaticJunitXml(name, [], { exitCode: code }),
        );
    }
    seen = failingReports(reportDir);
  };
}

/**
 * Run a static stage (lint, format, typecheck) and emit per-file JUnit XML into `$BKIT_TEST_REPORT_DIR`
 * when set, labelling every failing file with its rule(s) and scope-entry reason.
 */
export function runStaticStage(
  stage,
  cmd,
  args,
  {
    reportDir = process.env.BKIT_TEST_REPORT_DIR || "",
    changedFiles = [],
    checkedFiles = [],
    scopeReasons,
    parseOutput,
    suppressRawStdoutOnParsed = false,
    env = process.env,
  } = {},
) {
  console.log(`\n[bkit:gate:changed] ${stage}: ${[path.basename(cmd), ...args].join(" ")}`);
  const res = spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: "utf-8",
    maxBuffer: 16 * 1024 * 1024,
    env,
  });
  if (res.error) {
    const errText = `[bkit:gate:changed] ${stage}: ${cmd} could not run — ${res.error.message}`;
    console.error(errText);
    writeStaticJunit(
      reportDir,
      stage,
      buildStaticJunitXml(stage, [], { exitCode: 1, fallbackOutput: errText }),
    );
    return 1;
  }
  const code = res.status ?? 1;
  const stdout = res.stdout || "";
  const stderr = res.stderr || "";
  const parsed = parseOutput ? parseOutput(stdout, stderr) : null;
  const fileFailures =
    code !== 0 && Array.isArray(parsed)
      ? groupDiagnosticsByFile(parsed, changedFiles, scopeReasons)
      : [];

  if (suppressRawStdoutOnParsed && parsed !== null) {
    for (const f of fileFailures) {
      const rules = f.rules.length > 0 ? f.rules.join(", ") : stage;
      console.error(
        `[bkit:gate:changed] ${stage}: ${f.file || stage} (${f.scope}) — ${plural(f.errors, "error")}, ${plural(f.warnings, "warning")}: ${rules}`,
      );
      for (const line of f.details) console.error(`  ${line}`);
    }
    if (stderr) process.stderr.write(stderr);
  } else {
    if (stdout) process.stdout.write(stdout);
    if (stderr) process.stderr.write(stderr);
  }

  writeStaticJunit(
    reportDir,
    stage,
    buildStaticJunitXml(stage, fileFailures, {
      exitCode: code,
      checkedFiles,
      changedFiles,
      scopeReasons,
      fallbackOutput: [stderr, stdout].filter(Boolean).join("\n"),
    }),
  );
  return code;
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
    { cwd: ROOT, encoding: "utf-8", maxBuffer: 64 * 1024 * 1024 },
  );
  if (res.error || (res.status !== 0 && res.status !== 1)) {
    const cause = res.stderr?.trim() || res.error?.message;
    console.error(`[bkit:gate:changed] named: git grep failed — ${cause}`);
    return null;
  }
  return res.stdout.split("\n").filter((f) => f !== "" && fs.existsSync(path.join(ROOT, f)));
}

/**
 * Repo-relative test files the Vitest JSON report at `report` shows only as passed, each with its
 * number of passed entries (one per project that ran it). A missing or unreadable report shows
 * none, so `named` runs every file.
 */
function passedTestFiles(report) {
  const none = (why) => {
    console.error(`[bkit:gate:changed] related: ${why}, so named leaves no file out`);
    return new Map();
  };
  if (!fs.existsSync(report)) return none("no JSON report");
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(report, "utf-8"));
  } catch (err) {
    if (!(err instanceof SyntaxError)) throw err;
    return none(`unreadable JSON report (${err.message})`);
  }
  if (!Array.isArray(parsed?.testResults)) return none("the JSON report lists no files");
  const passed = countFiles(
    parsed.testResults.filter((result) => result?.status === "passed").map((result) => result.name),
  );
  for (const result of parsed.testResults)
    if (result?.status !== "passed") passed.delete(normalizeRelPath(result?.name));
  return passed;
}

/** How often each file occurs in `names`, keyed by repo-relative path. */
function countFiles(names) {
  const counts = new Map();
  for (const name of names) {
    const file = normalizeRelPath(name);
    counts.set(file, (counts.get(file) ?? 0) + 1);
  }
  return counts;
}

/**
 * The files of `passed` among `tests` that every project including them passed: the report holds at
 * least as many passed entries as `vitest list` prints. Without a readable list, none.
 */
function passedInEveryProject(tests, passed) {
  const candidates = tests.filter((f) => passed.has(f));
  if (candidates.length === 0) return new Set();
  // `--json` stays last: Vitest reads a path after it as the file to write the list to.
  const res = spawnSync(bin("vitest"), ["list", "--filesOnly", ...candidates, "--json"], {
    cwd: ROOT,
    encoding: "utf-8",
    maxBuffer: 64 * 1024 * 1024,
  });
  let listed;
  if (res.status === 0) {
    try {
      listed = JSON.parse(res.stdout);
    } catch (err) {
      if (!(err instanceof SyntaxError)) throw err;
    }
  }
  if (!Array.isArray(listed)) {
    console.error(
      "[bkit:gate:changed] related: vitest list failed or is unreadable, so named leaves no file out",
    );
    return new Set();
  }
  const included = countFiles(listed.map((entry) => entry?.file));
  return new Set(candidates.filter((f) => passed.get(f) >= included.get(f)));
}

// Child process source: writes the configured reporters to the file named in its first argument,
// because config code may print to stdout.
const READ_REPORTERS = `
import fs from "node:fs";
import { resolveConfig } from "vitest/node";
const { test } = await resolveConfig();
const reporters = Array.isArray(test.reporters)
  ? test.reporters.map((entry) =>
      Array.isArray(entry) && typeof entry[0] === "string"
        ? [entry[0], Object.keys(entry[1] ?? {}).length]
        : null,
    )
  : null;
fs.writeFileSync(process.argv[1], JSON.stringify({ root: test.root, reporters }));
process.exit(0);
`;

/**
 * The `--reporter` arguments that keep the reporters the project's Vitest config sets, read in a
 * child process so config code cannot change this one. Null when the config cannot be read or a
 * reporter cannot be named without losing it or its options.
 */
function configuredReporterArgs(dir) {
  const unnamed = () => {
    console.error(
      "[bkit:gate:changed] related: cannot name the configured reporters, so it runs without --reporter and named leaves no file out",
    );
    return null;
  };
  const answer = path.join(dir, "reporters.json");
  const res = spawnSync(process.execPath, ["--input-type=module", "-e", READ_REPORTERS, answer], {
    cwd: ROOT,
    stdio: "ignore",
  });
  if (res.status !== 0 || !fs.existsSync(answer)) return unnamed();
  const { root, reporters } = JSON.parse(fs.readFileSync(answer, "utf-8"));
  if (!reporters) return unnamed();
  const names = new Set();
  for (const entry of reporters) {
    if (!entry) return unnamed();
    const [name, options] = entry;
    // Vitest resolves a relative `--reporter` path against the working directory and drops its
    // options. The project's own `json` would clash with the report this gate reads.
    const lost =
      /^\.\.?\//.test(name) && (options > 0 || path.resolve(root ?? ROOT) !== path.resolve(ROOT));
    if (lost || name === "json" || names.has(name)) return unnamed();
    names.add(name);
  }
  return [...names].map((name) => `--reporter=${name}`);
}

function runCli() {
  const files = process.argv.slice(2).filter((f) => fs.existsSync(path.join(ROOT, f)));
  if (files.length === 0) process.exit(0);

  const widensToFullUnit = files.some((f) => RUNNER_CONFIG_FILES.has(f));
  const workerArgs = process.env.BKIT_TEST_WORKERS
    ? [`--maxWorkers=${process.env.BKIT_TEST_WORKERS}`]
    : [];
  const reportDir = process.env.BKIT_TEST_REPORT_DIR || "";
  // A repo whose Vitest config names other reporters names them here too: `--reporter` replaces them.
  const junitArgs = (label) =>
    reportDir
      ? [
          "--reporter=default",
          "--reporter=junit",
          `--outputFile.junit=${path.join(reportDir, `${label}-${process.pid}.xml`)}`,
        ]
      : [];

  const failed = [];
  const stage = stageRecorder(reportDir, failed);

  // ---------------------------------------------------------------------------
  // 2. Test batches (one invocation per runner and package, never per file)
  // ---------------------------------------------------------------------------
  if (widensToFullUnit) {
    stage("unit", run("unit", bin("vitest"), ["run", ...workerArgs, ...junitArgs("vitest-unit")]));
  } else {
    // A `--reporter` argument replaces the configured reporters, so the JSON report is named
    // beside the JUnit ones, or beside the configured ones.
    const reportHome = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-related-"));
    const report = path.join(reportHome, "related.json");
    const reporters = reportDir ? junitArgs("vitest-related") : configuredReporterArgs(reportHome);
    const code = run("related", bin("vitest"), [
      "related",
      "--run",
      "--passWithNoTests",
      ...workerArgs,
      ...(reporters ? [...reporters, "--reporter=json", `--outputFile.json=${report}`] : []),
      ...files,
    ]);
    // A failed run, or one without the JSON report, leaves nothing out.
    const passed = code === 0 && reporters ? passedTestFiles(report) : new Map();
    fs.rmSync(reportHome, { recursive: true, force: true });
    stage("related", code);

    const isTest = (f) => TEST_GLOBS.some((g) => f.endsWith(g.slice(1)));
    const named = testsNaming(files);
    if (named === null) stage("named", 1);
    else {
      const all = [...new Set([...named, ...files.filter(isTest)])].sort();
      const done = passedInEveryProject(all, passed);
      const tests = all.filter((f) => !done.has(f));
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
    stage(
      "format",
      runStaticStage("format", bin("prettier"), ["--check", "--ignore-unknown", ...formattable], {
        reportDir,
        changedFiles: files,
        checkedFiles: formattable,
        parseOutput: (stdout, stderr) => parsePrettierOutput(`${stdout}\n${stderr}`, ROOT),
      }),
    );
  }

  // Lint example (uncomment and adapt for your linter / workspace runner; pass `scopeReasons`
  // when your planner widens lint beyond directly changed files so untouched importers are
  // labelled `in scope by import` in the JUnit XML):
  // const lintable = files.filter((f) => /\.[cm]?[jt]sx?$/.test(f));
  // if (lintable.length > 0) {
  //   stage(
  //     "lint",
  //     runStaticStage(
  //       "lint",
  //       bin("eslint"),
  //       ["--max-warnings=0", "--no-error-on-unmatched-pattern", "--format", "json", ...lintable],
  //       {
  //         reportDir,
  //         changedFiles: files,
  //         checkedFiles: lintable,
  //         parseOutput: (stdout) => parseLintJson(stdout, ROOT),
  //         suppressRawStdoutOnParsed: true,
  //       },
  //     ),
  //   );
  // }

  // Typecheck example (tsc checks whole projects; untouched importers failing tsc are
  // automatically labelled `in scope by import` because they are not in `changedFiles`):
  // if (files.some((f) => /\.[cm]?tsx?$/.test(f))) {
  //   stage(
  //     "types",
  //     runStaticStage("types", "pnpm", ["typecheck"], {
  //       reportDir,
  //       changedFiles: files,
  //       checkedFiles: files.filter((f) => /\.[cm]?tsx?$/.test(f)),
  //       parseOutput: (stdout, stderr) => parseTscOutput(`${stdout}\n${stderr}`, ROOT),
  //     }),
  //   );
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
}

if (
  process.argv[1] &&
  fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))
) {
  runCli();
}
