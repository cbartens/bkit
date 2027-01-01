#!/usr/bin/env node
// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
/**
 * bkit-gate-changed.mjs — bkit's own `bkit:gate:changed`: checks only the files named as
 * arguments (repo-relative, from `bkit tests changed`). Every stage runs, failing or not,
 * unless `git diff` or `git ls-files` itself fails, which ends the script before any stage:
 *   unit/related → vitest unit suite when Vitest config, setup or manifest files changed;
 *                  else vitest related --run for the Vitest tests that import a changed file
 *   named        → each test file that names a changed path, batched by runner through
 *                  `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into
 *                  `$BKIT_TEST_REPORT_DIR` when set); also the text ceiling test when a changed
 *                  path or a deletion against HEAD is under .bkit/core/workflows/ or
 *                  .bkit/core/prompts/, or is the ceiling record (fails the named stage when
 *                  the ceiling test file is missing); leaves out a Vitest file that a passing
 *                  related run reported as passed, unless `vitest list` does not show that every
 *                  project including it passed it
 *   lint         → oxlint on the changed engine .ts files (writes JUnit XML into `$BKIT_TEST_REPORT_DIR`)
 *   format       → prettier --check on every changed file it knows, symlinks excluded (writes JUnit XML)
 *   prose        → bkit ci prose on changed .md files matching package.json bkit:lint:prose globs, symlinks excluded
 *   types        → pnpm typecheck when a .ts file changed (writes JUnit XML with scope-entry labels)
 *   slop         → pnpm bkit:slop:delta when a code file changed
 *   instructions → the instructions dry-run (tools/instructions.ts, no --write) when an agent source, template or hook changed
 *   mirror       → bkit check when an agent source, template, hook or host mirror changed
 *   graph        → pnpm bkit:graph:check when an engine .ts file changed; skipped with a notice when Graphify is not installed
 *   tables       → the markdown table check on each changed tracked .md outside the plan and audit records
 * Exit: 0 when every stage passed or no file was named; 1 when any stage failed.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { kindOf, runnerCommand } from "../ci/bkit-test-file.mjs";
import { startCommand } from "../ci/bkit-test-powers.mjs";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);

const TEST_GLOBS = ["*.test.ts", "*.test.mjs", "*.bats"];
const GENERIC_NAMES = new Set(["index.ts", "index.mjs", "package.json", "README.md"]);
const INSTRUCTIONS_TOOL = ".bkit/core/engine/tools/instructions.ts";
const TABLE_TOOL = "scripts/prettier/bkit-insert-ignore.mjs";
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

const CEILING_PATHS = [
  ".bkit/core/workflows",
  ".bkit/core/prompts",
  ".bkit/core/.agents/rules.md",
  "scripts/gate/bkit-text-ceiling.json",
];

const touchesCeiling = (f) =>
  f.startsWith(".bkit/core/workflows/") ||
  f.startsWith(".bkit/core/prompts/") ||
  f === ".bkit/core/.agents/rules.md" ||
  f === "scripts/gate/bkit-text-ceiling.json";

/** True when any tracked workflow, prompt, rules-master or ceiling-record file under `root` is deleted against HEAD. */
function hasDeletedCeilingPath(root) {
  const env = { ...process.env };
  delete env.GIT_DIR;
  delete env.GIT_WORK_TREE;
  delete env.GIT_INDEX_FILE;
  const res = spawnSync(
    "git",
    ["-C", root, "diff", "--name-only", "--diff-filter=D", "HEAD", "--", ...CEILING_PATHS],
    { encoding: "utf-8", env, maxBuffer: 64 * 1024 * 1024 },
  );
  if (res.error || res.status !== 0) {
    const cause = res.error?.message ?? (res.stderr.trim() || `exit status ${res.status}`);
    throw new Error(`[bkit:gate:changed] git diff failed — ${cause}`);
  }
  return res.stdout.trim() !== "";
}

const CODE_FILE = /\.[cm]?[jt]sx?$/;
const AGENT_SOURCE_PREFIXES = [
  ".bkit/core/workflows/",
  ".bkit/core/prompts/",
  ".bkit/core/.agents/",
  ".bkit/core/.bkit/",
  ".bkit/core/docs/",
  ".bkit/core/hooks/",
  ".bkit/core/.claude/",
  ".bkit/core/.codex/",
  ".bkit/core/.cursor/",
  ".bkit/core/.opencode/",
  ".bkit/shared/",
  ".bkit/templates/",
];
const AGENT_SOURCE_FILES = new Set([
  ".bkit/instructions.md",
  ".bkit/authoring.md",
  ".bkit/core/AGENTS.md",
]);
const MIRROR_PREFIXES = [
  ".claude/",
  ".cursor/",
  ".opencode/",
  ".codex/",
  ".agents/",
  "docs/templates/",
];
const ROOT_MIRROR_FILES = new Set(["AGENTS.md", "CLAUDE.md", "GEMINI.md"]);
const INSTALLED_AUDIT_TEMPLATE = /^docs\/templates\/bkit-audit-[^/]+\.md$/;
const isInstalledBkitMirror = (f) =>
  f.startsWith(".bkit/") &&
  !f.slice(".bkit/".length).includes("/") &&
  !f.endsWith(".jsonl") &&
  f !== ".bkit/stats.md";
const isMirrorFile = (f) =>
  MIRROR_PREFIXES.some((p) => f.startsWith(p)) ||
  ROOT_MIRROR_FILES.has(f) ||
  isInstalledBkitMirror(f);
const isInstructionsFile = (f) =>
  isAgentSource(f) || f === ".agents/rules.md" || INSTALLED_AUDIT_TEMPLATE.test(f);
const HARVEST_SOURCE = /^scripts\/harvest\/[^/]+\.(?:mjs|js|ts)$/;
const GRAPHIFY_RULES = /^scripts\/graphify\/bkit-graph-[^/]+-rules\.json$/;
const GRAPH_OUTPUT_DOCS = new Set(["docs/capabilities.md", "DETAILS.md"]);
const isGraphInput = (f) =>
  (f.startsWith(".bkit/core/engine/") && f.endsWith(".ts")) ||
  HARVEST_SOURCE.test(f) ||
  GRAPHIFY_RULES.test(f) ||
  GRAPH_OUTPUT_DOCS.has(f);
const RECORD_TREES = ["docs/plans/", "docs/audits/"];
/** Extensions and dotfile names prettier formats; any other changed file would only be skipped by --ignore-unknown. */
const PRETTIER_EXTENSIONS = new Set([
  "md",
  "mdx",
  "ts",
  "tsx",
  "mts",
  "cts",
  "js",
  "jsx",
  "mjs",
  "cjs",
  "json",
  "jsonc",
  "json5",
  "yml",
  "yaml",
  "css",
  "scss",
  "less",
  "html",
  "vue",
  "graphql",
  "gql",
  "hbs",
]);
const PRETTIER_DOTFILES = new Set([
  ".prettierrc",
  ".babelrc",
  ".swcrc",
  ".eslintrc",
  ".stylelintrc",
  ".lintstagedrc",
]);

const isPrettierFile = (f) =>
  PRETTIER_EXTENSIONS.has(path.extname(f).slice(1).toLowerCase()) ||
  PRETTIER_DOTFILES.has(path.basename(f));

const isAgentSource = (f) =>
  AGENT_SOURCE_FILES.has(f) || AGENT_SOURCE_PREFIXES.some((prefix) => f.startsWith(prefix));

/** The files of `files` that git tracks under `root`. */
function trackedFiles(files, root) {
  if (files.length === 0) return new Set();
  const env = { ...process.env };
  delete env.GIT_DIR;
  delete env.GIT_WORK_TREE;
  delete env.GIT_INDEX_FILE;
  const res = spawnSync("git", ["-C", root, "ls-files", "-z", "--", ...files], {
    encoding: "utf-8",
    env,
    maxBuffer: 64 * 1024 * 1024,
  });
  if (res.error || res.status !== 0) {
    const cause = res.error?.message ?? (res.stderr.trim() || `exit status ${res.status}`);
    throw new Error(`[bkit:gate:changed] git ls-files failed — ${cause}`);
  }
  return new Set(res.stdout.split("\0").filter(Boolean));
}

/** True when `script` is declared in the package.json under `root`. */
function declaresScript(root, script) {
  const pkgPath = path.join(root, "package.json");
  if (!fs.existsSync(pkgPath)) return false;
  const body = JSON.parse(fs.readFileSync(pkgPath, "utf-8"))?.scripts?.[script];
  return typeof body === "string" && body.trim() !== "";
}

/** True when an executable `name` is on PATH. */
function onPath(name) {
  for (const dir of (process.env.PATH ?? "").split(path.delimiter)) {
    if (dir === "") continue;
    try {
      const file = path.join(dir, name);
      fs.accessSync(file, fs.constants.X_OK);
      if (fs.statSync(file).isFile()) return true;
    } catch {
      // not in this directory
    }
  }
  return false;
}

/** A `/`-separated glob (`*`, `**`, `?`) as an anchored regex over `/`-separated paths. */
function globToRegExp(glob) {
  let re = "";
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === "*" && glob[i + 1] === "*") {
      const slash = glob[i + 2] === "/";
      re += slash ? "(?:.*/)?" : ".*";
      i += slash ? 2 : 1;
    } else if (c === "*") re += "[^/]*";
    else if (c === "?") re += "[^/]";
    else re += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${re}$`);
}

/** Parse `--glob` patterns from `scripts["bkit:lint:prose"]` in `package.json` under `root`. */
function readProseGlobs(root) {
  const pkgPath = path.join(root, "package.json");
  if (!fs.existsSync(pkgPath)) return [];
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
  const script = pkg?.scripts?.["bkit:lint:prose"];
  if (typeof script !== "string") return [];
  const globs = [];
  for (const match of script.matchAll(/--glob(?:=|\s+)(?:'([^']+)'|"([^"]+)"|(\S+))/g)) {
    const value = (match[1] ?? match[2] ?? match[3] ?? "").replace(/^\.\//, "");
    if (value) globs.push(value);
  }
  return globs;
}

/** Parse target paths from `scripts["format:tables:check"]` in `package.json` under `root`; null when absent. */
function readTableRoots(root) {
  const pkgPath = path.join(root, "package.json");
  if (!fs.existsSync(pkgPath)) return null;
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
  const script = pkg?.scripts?.["format:tables:check"];
  if (typeof script !== "string") return null;
  const tokens = [];
  for (const match of script.matchAll(/'([^']*)'|"([^"]*)"|(\S+)/g)) {
    const value = match[1] ?? match[2] ?? match[3] ?? "";
    if (value) tokens.push(value);
  }
  const scriptIndex = tokens.findIndex((t) => /bkit-insert-ignore\.(?:m?js|cjs)$/.test(t));
  const rest = scriptIndex >= 0 ? tokens.slice(scriptIndex + 1) : tokens.slice(1);
  const targets = rest
    .filter((t) => !t.startsWith("-"))
    .map((t) => t.replace(/^\.\//, "").replace(/\/+$/, ""))
    .filter(Boolean);
  return targets.length > 0 ? targets : [".agents", "docs", "README.md"];
}

/**
 * Stage plan for a list of repo-relative changed paths under `root`.
 * Reads `git -C <root> diff --name-only --diff-filter=D HEAD` for deleted workflow, prompt,
 * rules-master or ceiling-record files, reads `scripts["bkit:lint:prose"]` globs from `package.json`, and checks
 * whether `CEILING_TEST` exists under `root`.
 */
export function planChanged(files, root = ROOT) {
  const ceilingTouched = files.some(touchesCeiling) || hasDeletedCeilingPath(root);
  const proseMatchers = readProseGlobs(root).map(globToRegExp);
  const proseFiles = [
    ...new Set(
      files.filter(
        (f) => f.endsWith(".md") && proseMatchers.some((re) => re.test(f.replace(/^\.\//, ""))),
      ),
    ),
  ].sort();
  const normalised = files.map((f) => f.replace(/^\.\//, ""));
  const tracked = trackedFiles(
    normalised.filter((f) => f.endsWith(".md")),
    root,
  );
  const tableRoots = readTableRoots(root);
  const agentChanged = normalised.some(isAgentSource);
  return {
    slopDelta: normalised.some((f) => CODE_FILE.test(f)),
    instructions: normalised.some(isInstructionsFile),
    bkitCheck: agentChanged || normalised.some(isMirrorFile),
    graphCheck: normalised.some(isGraphInput),
    tableFiles:
      tableRoots === null
        ? []
        : normalised.filter(
            (f) =>
              tracked.has(f) &&
              tableRoots.some((target) => f === target || f.startsWith(`${target}/`)) &&
              !RECORD_TREES.some((tree) => f.startsWith(tree)) &&
              !f.split("/").includes("skills"),
          ),
    fullVitestUnit: files.some((f) => VITEST_CONFIG_FILES.has(f)),
    touchesCeiling: ceilingTouched,
    ceilingMissing: ceilingTouched && !fs.existsSync(path.join(root, CEILING_TEST)),
    engineTs: files.filter((f) => f.startsWith(".bkit/core/engine/") && f.endsWith(".ts")),
    proseFiles,
    needsTypecheck: files.some((f) => f.endsWith(".ts")),
  };
}

/** Resolves the text ceiling test for the `named` stage, failing closed when it is missing. */
export function namedCeilingTarget(plan, reportError = console.error) {
  if (!plan.touchesCeiling) return { tests: [], failed: false };
  if (plan.ceilingMissing) {
    reportError(`[bkit:gate:changed] named: the text ceiling test ${CEILING_TEST} is missing`);
    return { tests: [], failed: true };
  }
  return { tests: [CEILING_TEST], failed: false };
}

function run(stage, cmd, args, env = process.env) {
  console.log(`\n[bkit:gate:changed] ${stage}: ${[path.basename(cmd), ...args].join(" ")}`);
  const start = cmd === bin("vitest") ? startCommand(cmd, args) : { cmd, args };
  const res = spawnSync(start.cmd, start.args, { cwd: ROOT, stdio: "inherit", env });
  if (res.error) {
    console.error(`[bkit:gate:changed] ${stage}: ${cmd} could not run — ${res.error.message}`);
    return 1;
  }
  return res.status ?? 1;
}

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

function runStaticStage(
  stage,
  cmd,
  args,
  {
    reportDir,
    changedFiles,
    checkedFiles = [],
    scopeReasons,
    parseOutput,
    suppressRawStdoutOnParsed = false,
    env = process.env,
  },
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

/** Test files (tracked or untracked, never ignored) whose text holds a changed path or a distinctive basename. */
function testsNaming(paths) {
  const needles = [
    ...new Set(paths.flatMap((p) => [p, path.basename(p)]).filter((n) => !GENERIC_NAMES.has(n))),
  ];
  if (needles.length === 0) return [];
  const res = spawnSync(
    "git",
    ["grep", "-l", "-F", "--untracked", ...needles.flatMap((n) => ["-e", n]), "--", ...TEST_GLOBS],
    { cwd: ROOT, encoding: "utf-8", maxBuffer: 64 * 1024 * 1024 },
  );
  // git grep exits 1 when nothing matches; any other non-zero is a real error.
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
    if (result?.status !== "passed") passed.delete(normalizeRelPath(result?.name, ROOT));
  return passed;
}

/** How often each file occurs in `names`, keyed by repo-relative path. */
function countFiles(names) {
  const counts = new Map();
  for (const name of names) {
    const file = normalizeRelPath(name, ROOT);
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

function runCli() {
  const files = process.argv.slice(2).filter((f) => fs.existsSync(path.join(ROOT, f)));
  if (files.length === 0) process.exit(0);

  const plan = planChanged(files);
  const reportDir = process.env.BKIT_TEST_REPORT_DIR || "";
  const reportFor = (kind) =>
    reportDir && kind !== "vitest" ? path.join(reportDir, `${kind}-${process.pid}.xml`) : "";

  const failed = [];
  const stage = stageRecorder(reportDir, failed);

  let passed = new Map();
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
    // A `--reporter` argument replaces the reporters `vitest.config.ts` sets, so they are named
    // beside the JSON report.
    const configured = reportDir
      ? "junit"
      : process.env.GITHUB_ACTIONS === "true" && "github-actions";
    const reportHome = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-related-"));
    const report = path.join(reportHome, "related.json");
    const code = run("related", bin("vitest"), [
      "related",
      "--run",
      "--passWithNoTests",
      "--reporter=default",
      ...(configured ? [`--reporter=${configured}`] : []),
      "--reporter=json",
      `--outputFile.json=${report}`,
      ...files,
    ]);
    // A failed run leaves nothing out.
    if (code === 0) passed = passedTestFiles(report);
    fs.rmSync(reportHome, { recursive: true, force: true });
    stage("related", code);
  }

  const isTest = (f) => TEST_GLOBS.some((g) => f.endsWith(g.slice(1)));
  const ceiling = namedCeilingTarget(plan);
  if (ceiling.failed) stage("named", 1);
  const named = testsNaming(files);
  if (named === null) stage("named", 1);
  else {
    const tests = [...new Set([...named, ...files.filter(isTest), ...ceiling.tests])].sort();
    // Only Vitest files can be in the `related` report.
    const done = passedInEveryProject(
      tests.filter((f) => kindOf(f) === "vitest"),
      passed,
    );
    for (const kind of ["vitest", "node", "bats"]) {
      if (kind === "vitest" && plan.fullVitestUnit) continue;
      const batch = tests.filter((f) => kindOf(f) === kind && !done.has(f));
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
      runStaticStage(
        "lint",
        bin("oxlint"),
        [
          "-c",
          ".oxlintrc.json",
          "--type-aware",
          "--tsconfig",
          "tsconfig.test.json",
          "--deny-warnings",
          "-f",
          "json",
          ...plan.engineTs,
        ],
        {
          reportDir,
          changedFiles: files,
          checkedFiles: plan.engineTs,
          parseOutput: (stdout) => parseLintJson(stdout, ROOT),
          suppressRawStdoutOnParsed: true,
        },
      ),
    );

  // prettier refuses an explicitly named symlink, so pass only real files.
  const formattable = files.filter(
    (f) => isPrettierFile(f) && !fs.lstatSync(path.join(ROOT, f)).isSymbolicLink(),
  );
  if (formattable.length > 0)
    stage(
      "format",
      runStaticStage("format", bin("prettier"), ["--check", "--ignore-unknown", ...formattable], {
        reportDir,
        changedFiles: files,
        checkedFiles: formattable,
        parseOutput: (stdout, stderr) => parsePrettierOutput(`${stdout}\n${stderr}`, ROOT),
      }),
    );

  // Exclude symlinks and non-regular files to match the format stage guard.
  const proseTargets = plan.proseFiles.filter((f) => fs.lstatSync(path.join(ROOT, f)).isFile());
  if (proseTargets.length > 0)
    stage(
      "prose",
      run("prose", bin("bkit"), ["ci", "prose", ...proseTargets.map((f) => `--glob=${f}`)]),
    );

  if (plan.needsTypecheck)
    stage(
      "types",
      runStaticStage("types", "pnpm", ["typecheck"], {
        reportDir,
        changedFiles: files,
        checkedFiles: files.filter((f) => f.endsWith(".ts")),
        parseOutput: (stdout, stderr) => parseTscOutput(`${stdout}\n${stderr}`, ROOT),
      }),
    );

  if (plan.slopDelta && declaresScript(ROOT, "bkit:slop:delta"))
    stage("slop", run("slop", "pnpm", ["bkit:slop:delta"]));

  if (plan.instructions)
    stage("instructions", run("instructions", bin("tsx"), [INSTRUCTIONS_TOOL]));

  if (plan.bkitCheck && fs.existsSync(bin("bkit")))
    stage("mirror", run("mirror", bin("bkit"), ["check"]));

  if (plan.graphCheck && declaresScript(ROOT, "bkit:graph:check")) {
    if (onPath("graphify")) stage("graph", run("graph", "pnpm", ["bkit:graph:check"]));
    else console.log("\n[bkit:gate:changed] graph: skipped — graphify is not installed");
  }

  if (plan.tableFiles.length > 0 && fs.existsSync(path.join(ROOT, TABLE_TOOL)))
    stage("tables", run("tables", process.execPath, [TABLE_TOOL, "--check", ...plan.tableFiles]));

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
