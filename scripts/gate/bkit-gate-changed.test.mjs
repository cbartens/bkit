// bkit's own checkout only; never shipped. Run: node --test scripts/gate/bkit-gate-changed.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { delimiter, join, relative, resolve } from "node:path";
import { tmpdir } from "node:os";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import {
  buildStaticJunitXml,
  groupDiagnosticsByFile,
  parseLintJson,
  parseTscOutput,
  planChanged,
  writeStaticJunit,
} from "./bkit-gate-changed.mjs";
import * as gateChanged from "./bkit-gate-changed.mjs";
import {
  buildStaticJunitXml as templateBuildStaticJunitXml,
  groupDiagnosticsByFile as templateGroupDiagnosticsByFile,
  parseLintJson as templateParseLintJson,
  parseTscOutput as templateParseTscOutput,
  writeStaticJunit as templateWriteStaticJunit,
} from "../../.bkit/templates/scripts/ci/bkit-gate-changed.mjs";
import { caseLabel, parseJunit, reportFailures } from "../../dist/commands/workflow/junit.js";

const script = fileURLToPath(new URL("./bkit-gate-changed.mjs", import.meta.url));
const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));

function mechanicalGateFixture(t, { graphify = true } = {}) {
  const repo = gitRepo(t, {
    "package.json": JSON.stringify({
      type: "module",
      scripts: {
        "bkit:slop:delta": "bkit ci slop",
        "bkit:graph:check": "bash scripts/graphify/bkit-graphify.sh check",
        "instructions:sync": "tsx .bkit/core/engine/tools/instructions.ts --write",
        "format:tables:check":
          "node scripts/prettier/bkit-insert-ignore.mjs --check docs .bkit/core/.agents",
      },
    }),
    ".bkit/core/engine/example.ts": "export const example = 1;\n",
    ".bkit/core/.agents/docs.md": "# Agent sources\n",
    "docs/changed.md": "# Changed\n",
    "notes.txt": "unrelated\n",
  });
  for (const file of [
    "scripts/gate/bkit-gate-changed.mjs",
    "scripts/ci/bkit-test-file.mjs",
    "scripts/ci/bkit-test-limits.mjs",
    "scripts/ci/bkit-test-powers.mjs",
    "vitest.timeout-budget.ts",
    "scripts/prettier/bkit-insert-ignore.mjs",
  ]) {
    mkdirSync(join(repo, file, ".."), { recursive: true });
    copyFileSync(join(root, file), join(repo, file));
  }
  const bin = join(repo, "node_modules/.bin");
  mkdirSync(bin, { recursive: true });
  const dispatcher = join(root, "tests/fixtures/gh/bin/gh");
  for (const name of ["pnpm", "vitest", "oxlint", "prettier", "bkit", "tsx"])
    symlinkSync(dispatcher, join(bin, name));
  symlinkSync(process.execPath, join(bin, "node"));
  if (graphify) symlinkSync("/usr/bin/true", join(bin, "graphify"));
  const body = join(repo, "tool.sh");
  const logDir = mkdtempSync(join(tmpdir(), "bkit-mechanical-calls-"));
  t.after(() => rmSync(logDir, { recursive: true, force: true }));
  const log = join(logDir, "calls.log");
  writeFileSync(
    body,
    [
      'printf "%s | lock=%s\\n" "$*" "$LOCAL_STACK_LOCK_WAIT_S" >> "$MECHANICAL_CALLS"',
      // A stage that fails and writes its own failing case, as a Vitest run does.
      'if [ -n "$MECHANICAL_OWN_REPORT" ]; then',
      '  case "$*" in "related --run"*)',
      '    mkdir -p "$BKIT_TEST_REPORT_DIR"',
      '    printf "%s" "$MECHANICAL_OWN_REPORT" > "$BKIT_TEST_REPORT_DIR/vitest-$$.xml"',
      "    exit 1 ;;",
      "  esac",
      "fi",
      // Fails the one command whose arguments match exactly (`check` is part of other commands).
      'if [ "$*" = "$MECHANICAL_FAIL_ONLY" ]; then exit 3; fi',
      'if [ -n "$MECHANICAL_FAIL" ]; then',
      '  case "$*" in *"$MECHANICAL_FAIL"*) echo "mechanical fixture failure: $*" >&2; exit 3 ;; esac',
      "fi",
      "exit 0",
      "",
    ].join("\n"),
  );
  return {
    repo,
    calls: () => (existsSync(log) ? readFileSync(log, "utf-8") : ""),
    run: (files, fail = "", env = {}) => {
      rmSync(log, { force: true });
      return spawnSync(
        process.execPath,
        [join(repo, "scripts/gate/bkit-gate-changed.mjs"), ...files],
        {
          cwd: repo,
          encoding: "utf-8",
          env: {
            ...process.env,
            PATH: `${bin}:/usr/bin:/bin`,
            BKIT_FAKE_TOOL_SCRIPT: body,
            MECHANICAL_CALLS: log,
            MECHANICAL_FAIL: fail,
            LOCAL_STACK_LOCK_WAIT_S: "23",
            ...env,
          },
        },
      );
    },
  };
}

function selectsCheck(plan, name) {
  return Object.entries(plan).some(
    ([key, value]) =>
      (name.test(key) && (value === true || (Array.isArray(value) && value.length > 0))) ||
      (Array.isArray(value) &&
        value.some((entry) => typeof entry === "string" && name.test(entry))),
  );
}

test("planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files", (t) => {
  const fx = mechanicalGateFixture(t);
  for (const [input, expected] of [
    [".bkit/core/.agents/docs.md", [/instruction/i, /mirror|bkit.?check/i, /table/i]],
    [".bkit/core/engine/example.ts", [/graph/i, /slop/i]],
    ["docs/changed.md", [/table/i]],
  ]) {
    const plan = planChanged([input], fx.repo);
    for (const check of expected)
      assert.ok(selectsCheck(plan, check), `${input}: missing ${check} in ${JSON.stringify(plan)}`);
  }
});

test("changed gate executes selected checks and propagates failures", (t) => {
  const fx = mechanicalGateFixture(t);
  const inputs = [".bkit/core/.agents/docs.md", ".bkit/core/engine/example.ts", "docs/changed.md"];
  const clean = fx.run(inputs);
  assert.equal(clean.status, 0, clean.stdout + clean.stderr);
  for (const command of [/instructions/, /\bcheck\b/, /bkit:graph:check/, /bkit:slop:delta/])
    assert.match(fx.calls(), command);
  assert.match(clean.stdout + clean.stderr, /table/i);
  assert.doesNotMatch(fx.calls(), /lock=(?!23)/);
  for (const command of ["instructions", "check", "bkit:graph:check", "bkit:slop:delta"]) {
    const failed = fx.run(inputs, command);
    assert.notEqual(failed.status, 0, `${command}: ${failed.stdout}${failed.stderr}`);
    assert.match(failed.stdout + failed.stderr, /mechanical fixture failure/);
  }
  writeFileSync(join(fx.repo, "docs/changed.md"), "| A | B |\n| --- | --- |\n| a | b |\n");
  const table = fx.run(["docs/changed.md"]);
  assert.notEqual(table.status, 0, table.stdout + table.stderr);
  assert.match(table.stdout + table.stderr, /table|prettier-ignore/i);
});

test("changed gate skips missing Graphify and avoids unrelated stages", (t) => {
  const fx = mechanicalGateFixture(t, { graphify: false });
  const code = fx.run([".bkit/core/engine/example.ts"]);
  assert.equal(code.status, 0, code.stdout + code.stderr);
  assert.match(
    code.stdout + code.stderr,
    /graphify.*(missing|unavailable|not installed|not found).*skip|skip.*graphify/i,
  );
  assert.doesNotMatch(fx.calls(), /bkit:graph:check/);
  const unrelated = fx.run(["notes.txt"]);
  assert.equal(unrelated.status, 0, unrelated.stdout + unrelated.stderr);
  assert.doesNotMatch(fx.calls(), /instructions|bkit:graph:check|bkit:slop:delta|\bcheck\b.*lock/);
  assert.doesNotMatch(
    unrelated.stdout + unrelated.stderr,
    /\[bkit:gate:changed\] (instructions|mirror|graph|slop|tables?):/,
  );
});

test("planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", (t) => {
  const plan = planChanged(
    [
      ".claude/commands/manage.md",
      ".bkit/templates/tracker/bkit-tracker-guide.md",
      ".github/SECURITY.md",
      "docs/testing.md",
      "docs/plans/202612/plan.md",
    ],
    root,
  );
  assert.deepEqual(plan.tableFiles, ["docs/testing.md"]);

  const noTablesRepo = gitRepo(t, {
    "package.json": JSON.stringify({ scripts: {} }),
    "docs/testing.md": "# Testing\n",
  });
  assert.deepEqual(planChanged(["docs/testing.md"], noTablesRepo).tableFiles, []);
});

test("planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", () => {
  for (const input of [
    ".bkit/core/.claude/hooks/bkit-guardrails.cjs",
    ".bkit/core/.codex/hooks/bkit-guardrails.cjs",
    ".bkit/core/.cursor/hooks/bkit-guardrails.cjs",
    ".bkit/core/.opencode/plugin/bkit-guardrails.js",
    ".bkit/core/AGENTS.md",
  ]) {
    const plan = planChanged([input], root);
    assert.equal(plan.instructions, true, `${input}: expected instructions=true`);
    assert.equal(plan.bkitCheck, true, `${input}: expected bkitCheck=true`);
  }
});

test("planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md", () => {
  for (const input of [
    ".bkit/workflows.md",
    ".bkit/version",
    "docs/templates/bkit-plan.md",
    "docs/templates/bkit-audit-security.md",
    "AGENTS.md",
    "CLAUDE.md",
    "GEMINI.md",
  ]) {
    const plan = planChanged([input], root);
    assert.equal(plan.bkitCheck, true, `${input}: expected bkitCheck=true`);
  }

  for (const input of ["docs/templates/bkit-audit-security.md", ".agents/rules.md"]) {
    const plan = planChanged([input], root);
    assert.equal(plan.instructions, true, `${input}: expected instructions=true`);
  }

  for (const input of [".bkit/issues.jsonl", ".bkit/stats.md", "README.md"]) {
    const plan = planChanged([input], root);
    assert.equal(plan.bkitCheck, false, `${input}: expected bkitCheck=false`);
    assert.equal(plan.instructions, false, `${input}: expected instructions=false`);
  }
});

test("planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs", () => {
  for (const input of [
    "scripts/harvest/bkit-harvest.mjs",
    "scripts/graphify/bkit-graph-drift-rules.json",
    "scripts/graphify/bkit-graph-eager-rules.json",
    "docs/capabilities.md",
    "DETAILS.md",
  ]) {
    const plan = planChanged([input], root);
    assert.equal(plan.graphCheck, true, `${input}: expected graphCheck=true`);
  }

  for (const input of ["README.md", "docs/testing.md", "scripts/gate/bkit-gate-changed.mjs"]) {
    const plan = planChanged([input], root);
    assert.equal(plan.graphCheck, false, `${input}: expected graphCheck=false`);
  }
});

/**
 * A scratch dir next to this test, removed when the test ends. Not under tmp/: prettier skips
 * .gitignore'd paths, so a probe there would never reach the format check.
 */
function scratch(t) {
  const dir = mkdtempSync(join(root, "scripts", "gate", "probe-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

/**
 * A `pnpm` ahead of the real one on PATH that answers the slop-delta and graph checks with success
 * and passes every other script through, so a probe file under the real checkout does not run a
 * repository-wide scan.
 */
const heavyChecksShim = (() => {
  const dir = mkdtempSync(join(tmpdir(), "bkit-gate-shim-"));
  process.on("exit", () => rmSync(dir, { recursive: true, force: true }));
  const real = spawnSync("sh", ["-c", "command -v pnpm"], { encoding: "utf-8" }).stdout.trim();
  writeFileSync(
    join(dir, "pnpm"),
    [
      "#!/bin/sh",
      'case "$1" in bkit:slop:delta|bkit:graph:check) exit 0 ;; esac',
      `exec '${real}' "$@"`,
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
  return dir;
})();

const gate = (files, env = {}) => {
  const { BKIT_TEST_REPORT_DIR: _outerReportDir, ...inherited } = process.env;
  const mergedEnv = {
    ...inherited,
    PATH: `${heavyChecksShim}${delimiter}${process.env.PATH}`,
    ...env,
  };
  for (const [k, v] of Object.entries(mergedEnv)) {
    if (v === undefined) delete mergedEnv[k];
  }
  return spawnSync(process.execPath, [script, ...(Array.isArray(files) ? files : [files])], {
    cwd: root,
    encoding: "utf-8",
    env: mergedEnv,
  });
};

test("format skips a changed symlink instead of failing on it", (t) => {
  const dir = scratch(t);
  const target = `probe-${process.pid}-target.md`;
  const link = `probe-${process.pid}-link.md`;
  writeFileSync(join(dir, target), "# Probe\n");
  symlinkSync(target, join(dir, link));
  const res = gate(relative(root, join(dir, link)));
  assert.equal(res.status, 0, res.stdout + res.stderr);
  assert.doesNotMatch(res.stdout + res.stderr, /is a symbolic link/);
});

test("format still fails a changed regular file prettier would rewrite", (t) => {
  const dir = scratch(t);
  const file = `probe-${process.pid}-unformatted.md`;
  writeFileSync(join(dir, file), "#   Probe\n\n\n\n*  item\n");
  const res = gate(relative(root, join(dir, file)));
  assert.equal(res.status, 1, res.stdout + res.stderr);
  assert.match(res.stderr, /failed: format/);
});

test("passes the limit args to the node --test stage", (t) => {
  const dir = scratch(t);
  const probe = join(dir, `probe-${process.pid}-limit.test.mjs`);
  writeFileSync(
    probe,
    'import { test } from "node:test";\n\ntest("limit probe passes", () => {});\n',
  );
  const res = gate(relative(root, probe));
  const out = res.stdout + res.stderr;
  assert.match(out, /named: node --test .*--test-timeout=\d+/, out);
  assert.match(out, /named: node --test .*--test-force-exit/, out);
});

test("a changed workflow or prompt file runs the text ceiling test", () => {
  for (const dir of [".bkit/core/workflows", ".bkit/core/prompts"]) {
    const file = readdirSync(join(root, dir)).find((f) => f.endsWith(".md"));
    const res = gate(`${dir}/${file}`);
    const out = res.stdout + res.stderr;
    assert.match(out, /named: vitest run .*agent-text-ceiling\.test\.ts/, out);
  }
});

test("a changed or deleted rules master runs the text ceiling test", (t) => {
  assert.equal(planChanged([".bkit/core/.agents/rules.md"], root).touchesCeiling, true);
  assert.equal(planChanged([".bkit/core/.agents/docs.md"], root).touchesCeiling, false);
  const repo = gitRepo(t, {
    ".bkit/core/.agents/rules.md": "hello\n",
    ".bkit/core/engine/audits/repo/agent-text-ceiling.test.ts": "// test\n",
    ".bkit/prompts.md": "# Prompts\n",
  });
  rmSync(join(repo, ".bkit/core/.agents/rules.md"));
  assert.equal(planChanged([".bkit/prompts.md"], repo).touchesCeiling, true);
});

function gitRepo(t, files) {
  mkdirSync(join(root, "tmp"), { recursive: true });
  const dir = mkdtempSync(join(root, "tmp", "gate-changed-git-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const env = { ...process.env };
  delete env.GIT_DIR;
  delete env.GIT_WORK_TREE;
  delete env.GIT_INDEX_FILE;
  const runGit = (...args) =>
    spawnSync(
      "git",
      ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", ...args],
      { cwd: dir, encoding: "utf-8", env },
    );
  assert.equal(runGit("init", "-q", "-b", "main").status, 0);
  for (const [rel, content] of Object.entries(files)) {
    const full = join(dir, rel);
    mkdirSync(join(full, ".."), { recursive: true });
    writeFileSync(full, content);
  }
  assert.equal(runGit("add", "-A").status, 0);
  assert.equal(runGit("commit", "-q", "-m", "baseline").status, 0);
  return dir;
}

/**
 * Give `repo` its own `node_modules` with links to the two installed tools a gate runs on a plain
 * script. Returns the environment that keeps Vitest's module cache there too: by default Vitest
 * puts it in the `node_modules` of the workspace around `repo`, which is the real one.
 */
function linkGateTools(repo) {
  const modules = join(repo, "node_modules");
  mkdirSync(join(modules, ".bin"), { recursive: true });
  for (const tool of ["vitest", "prettier"])
    for (const entry of [tool, `.bin/${tool}`])
      symlinkSync(join(root, "node_modules", entry), join(modules, entry));
  return { VITEST_FS_MODULE_CACHE_PATH: join(modules, ".vitest-cache") };
}

test("a deleted tracked prompt file runs the text ceiling test", (t) => {
  const repo = gitRepo(t, {
    ".bkit/core/prompts/a.md": "hello\n",
    ".bkit/core/engine/audits/repo/agent-text-ceiling.test.ts": "// test\n",
    ".bkit/prompts.md": "# Prompts\n",
  });
  rmSync(join(repo, ".bkit/core/prompts/a.md"));
  const plan = planChanged([".bkit/prompts.md"], repo);
  assert.equal(plan.touchesCeiling, true);
  assert.equal(plan.ceilingMissing, false);
});

test("a missing ceiling test file fails the named stage when a text path changed", (t) => {
  const repo = gitRepo(t, {
    ".bkit/core/prompts/a.md": "hello\n",
  });
  const plan = planChanged([".bkit/core/prompts/a.md"], repo);
  assert.equal(plan.touchesCeiling, true);
  assert.equal(plan.ceilingMissing, true);
  assert.equal(typeof gateChanged.namedCeilingTarget, "function");
  const errors = [];
  const target = gateChanged.namedCeilingTarget(plan, (line) => errors.push(line));
  assert.equal(target.failed, true);
  assert.deepEqual(target.tests, []);
  assert.equal(errors.length, 1);
  assert.match(
    errors[0],
    /\[bkit:gate:changed\] named: the text ceiling test \.bkit\/core\/engine\/audits\/repo\/agent-text-ceiling\.test\.ts is missing/,
  );
});

test("planChanged widens to the unit suite when Vitest config, setup, or manifest files change", () => {
  for (const file of [
    "vitest.config.ts",
    "vitest.setup.ts",
    "package.json",
    "tsconfig.json",
    "tsconfig.test.json",
  ]) {
    assert.equal(planChanged([file]).fullVitestUnit, true, file);
  }
  assert.equal(
    planChanged([".bkit/core/engine/commands/workflow/tests-changed.ts"]).fullVitestUnit,
    false,
  );
});

test("planChanged selects changed .md files matching package.json bkit:lint:prose globs", (t) => {
  const covered = [
    "README.md",
    "docs/testing.md",
    ".agents/rules.md",
    ".bkit/core/workflows/bkit-build.md",
    ".bkit/core/prompts/sub/example.md",
    ".bkit/core/.bkit/cli.md",
    ".bkit/core/.agents/rules.md",
    ".bkit/core/docs/templates/bkit-plan.md",
    ".bkit/templates/docs/testing.md",
    "nonexistent-root.md",
  ];
  assert.deepEqual(planChanged(covered).proseFiles, [...covered].sort());

  const customRepo = gitRepo(t, {
    "package.json": JSON.stringify({
      scripts: {
        "bkit:lint:prose": "bkit ci prose --glob='custom/**/*.md' --glob='top?.md'",
      },
    }),
  });
  assert.deepEqual(
    planChanged(["custom/a/b.md", "custom/c.md", "top1.md", "top12.md", "README.md"], customRepo)
      .proseFiles,
    ["custom/a/b.md", "custom/c.md", "top1.md"],
  );
});

test("planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files", () => {
  const excluded = [
    "docs/plans/202612/plan.md",
    "docs/audits/202612/audit.md",
    ".agents/skills/bash-scripting/SKILL.md",
    "scripts/gate/probe.md",
    "notes/README.md",
    "docs/testing.ts",
    "package.json",
    "README.txt",
    ".bkit/core/engine/cli.ts",
  ];
  assert.deepEqual(planChanged(excluded).proseFiles, []);
  assert.deepEqual(planChanged([...excluded, "docs/testing.md"]).proseFiles, ["docs/testing.md"]);
});

function fakeVale(t) {
  mkdirSync(join(root, "tmp"), { recursive: true });
  const bin = mkdtempSync(join(root, "tmp", "gate-changed-vale-"));
  t.after(() => rmSync(bin, { recursive: true, force: true }));
  const writeGoodDir = join(root, ".vale", "styles", "write-good");
  const hadWriteGood = existsSync(writeGoodDir);
  t.after(() => {
    if (!hadWriteGood && existsSync(writeGoodDir)) {
      rmSync(writeGoodDir, { recursive: true, force: true });
    }
  });
  const log = join(bin, "calls.log");
  writeFileSync(
    join(bin, "vale"),
    [
      "#!/bin/sh",
      'echo "$*" >> "$FAKE_VALE_LOG"',
      'if [ "$1" = "sync" ]; then',
      "  [ ! -d .vale/styles/write-good ] && mkdir -p .vale/styles/write-good",
      "  exit 0",
      "fi",
      'if command grep -q "FAKE-VALE-ERROR" "$@" 2>/dev/null; then',
      '  echo "FAKE-VALE-ERROR" >&2',
      "  exit 1",
      "fi",
      "exit 0",
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
  return {
    env: {
      PATH: `${bin}${delimiter}${process.env.PATH ?? ""}`,
      FAKE_VALE_LOG: log,
    },
    calls: () => (existsSync(log) ? readFileSync(log, "utf-8").trim() : ""),
  };
}

function rootProbeMd(t, content) {
  const name = `probe-${randomBytes(6).toString("hex")}.md`;
  const full = join(root, name);
  writeFileSync(full, content);
  t.after(() => rmSync(full, { force: true }));
  return name;
}

test("prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error", (t) => {
  const probe = rootProbeMd(t, "# Probe\n\nFAKE-VALE-ERROR\n");
  const vale = fakeVale(t);
  const res = gate(probe, vale.env);
  const out = res.stdout + res.stderr;
  assert.equal(res.status, 1, out);
  assert.match(res.stderr, /failed: prose/);
  assert.doesNotMatch(res.stderr, /failed: .*\bformat\b/);
  assert.match(out, /\[bkit:gate:changed\] format:/);
  assert.match(
    out,
    new RegExp(
      `\\[bkit:gate:changed\\] prose: bkit ci prose --glob=${probe.replace(/\./g, "\\.")}`,
    ),
  );
  assert.ok(
    vale.calls().includes(probe),
    `expected fake vale to receive ${probe}, got: ${vale.calls()}`,
  );
  assert.doesNotMatch(out, /slop/);
});

test("prose stage passes on a clean changed covered .md file", (t) => {
  const probe = rootProbeMd(t, "# Probe\n\nClean prose line.\n");
  const vale = fakeVale(t);
  const res = gate(probe, vale.env);
  const out = res.stdout + res.stderr;
  assert.equal(res.status, 0, out);
  assert.match(
    out,
    new RegExp(
      `\\[bkit:gate:changed\\] prose: bkit ci prose --glob=${probe.replace(/\./g, "\\.")}`,
    ),
  );
  assert.ok(
    vale.calls().includes(probe),
    `expected fake vale to receive ${probe}, got: ${vale.calls()}`,
  );
  assert.match(out, /every stage passed/);
});

test("prose stage is skipped when no changed file matches bkit:lint:prose globs", (t) => {
  const dir = scratch(t);
  const probe = join(dir, `probe-${process.pid}-uncovered.md`);
  writeFileSync(probe, "# Probe\n\nFAKE-VALE-ERROR\n");
  const vale = fakeVale(t);
  const res = gate(relative(root, probe), vale.env);
  const out = res.stdout + res.stderr;
  assert.equal(res.status, 0, out);
  assert.equal(vale.calls(), "");
  assert.doesNotMatch(out, /\[bkit:gate:changed\] prose:/);
});

test("named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR", (t) => {
  const dir = scratch(t);
  const reports = join(dir, "reports");
  const probe = join(dir, `gate-junit-${process.pid}.test.mjs`);
  writeFileSync(
    probe,
    'import { test } from "node:test";\n\ntest("junit probe passes", () => {});\n',
  );
  const res = gate(relative(root, probe), { BKIT_TEST_REPORT_DIR: reports });
  assert.equal(res.status, 0, res.stdout + res.stderr);
  const xmlFiles = readdirSync(reports).filter((f) => f.startsWith("node-") && f.endsWith(".xml"));
  assert.equal(xmlFiles.length, 1, `expected one node-*.xml report, got ${xmlFiles.join(", ")}`);
  assert.match(readFileSync(join(reports, xmlFiles[0]), "utf-8"), /junit probe passes/);
});

test("lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures", (t) => {
  const dir = scratch(t);
  const reports = join(dir, "reports");
  const engineProbeDir = mkdtempSync(join(root, ".bkit", "core", "engine", "probe-lint-"));
  t.after(() => rmSync(engineProbeDir, { recursive: true, force: true }));
  const probe = join(engineProbeDir, `lint-only-${process.pid}.test.ts`);
  writeFileSync(
    probe,
    'import { it } from "vitest";\n\nit("lint probe without assertion", () => {});\n',
  );
  const rel = relative(root, probe);
  const res = gate(rel, { BKIT_TEST_REPORT_DIR: reports });
  assert.equal(res.status, 1, res.stdout + res.stderr);
  assert.match(res.stderr, /failed: .*\blint\b/);
  assert.doesNotMatch(res.stderr, /failed: .*\b(format|types)\b/);
  const xmlFiles = readdirSync(reports).filter((f) => f.startsWith("lint-") && f.endsWith(".xml"));
  assert.equal(xmlFiles.length, 1, `expected one lint-*.xml report, got ${xmlFiles.join(", ")}`);
  const parsed = reportFailures(reports);
  assert.ok(Array.isArray(parsed), "expected reportFailures to return non-null array");
  assert.equal(parsed.length, 1, `expected 1 lint failure, got ${JSON.stringify(parsed)}`);
  assert.equal(parsed[0].file, rel);
  assert.match(parsed[0].name, /directly changed/);
  assert.match(parsed[0].name, /vitest\(expect-expect\)/);
  assert.match(caseLabel(parsed[0]), /directly changed/);
  assert.match(caseLabel(parsed[0]), /vitest\(expect-expect\)/);
});

test("format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures", (t) => {
  const dir = scratch(t);
  const failReports = join(dir, "fail-reports");
  const bad = join(dir, `probe-${process.pid}-bad.md`);
  writeFileSync(bad, "#   Probe\n\n\n\n*  item\n");
  const badRel = relative(root, bad);
  const badRes = gate(badRel, { BKIT_TEST_REPORT_DIR: failReports });
  assert.equal(badRes.status, 1, badRes.stdout + badRes.stderr);
  const failParsed = reportFailures(failReports);
  assert.ok(Array.isArray(failParsed));
  assert.equal(failParsed.length, 1);
  assert.equal(failParsed[0].file, badRel);
  assert.match(failParsed[0].name, /directly changed/);
  assert.match(failParsed[0].name, /prettier/);

  const okReports = join(dir, "ok-reports");
  const ok = join(dir, `probe-${process.pid}-ok.md`);
  writeFileSync(ok, "# Probe\n\n- item\n");
  const okRes = gate(relative(root, ok), { BKIT_TEST_REPORT_DIR: okReports });
  assert.equal(okRes.status, 0, okRes.stdout + okRes.stderr);
  assert.deepEqual(reportFailures(okReports), []);
});

test("unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files", (t) => {
  const dir = scratch(t);
  const bad = join(dir, `probe-${process.pid}-no-report.md`);
  writeFileSync(bad, "#   Probe\n\n\n\n*  item\n");
  for (const env of [{ BKIT_TEST_REPORT_DIR: "" }, { BKIT_TEST_REPORT_DIR: undefined }]) {
    const res = gate(relative(root, bad), env);
    assert.equal(res.status, 1, res.stdout + res.stderr);
    assert.match(res.stderr, /failed: format/);
  }
  assert.deepEqual(
    readdirSync(dir).filter((f) => f.endsWith(".xml")),
    [],
  );
  // Direct helper call is also a safe no-op when reportDir is empty.
  const unused = join(dir, "should-not-exist");
  writeStaticJunit("", "lint", "<testsuite/>");
  templateWriteStaticJunit("", "lint", "<testsuite/>");
  assert.equal(readdirSync(dir).includes("should-not-exist"), false);
  void unused;
});

test("both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc", () => {
  const impls = [
    {
      label: "gate",
      parseLintJson,
      parseTscOutput,
      groupDiagnosticsByFile,
      buildStaticJunitXml,
    },
    {
      label: "template",
      parseLintJson: templateParseLintJson,
      parseTscOutput: templateParseTscOutput,
      groupDiagnosticsByFile: templateGroupDiagnosticsByFile,
      buildStaticJunitXml: templateBuildStaticJunitXml,
    },
  ];

  const eslintWarningsOnly = JSON.stringify([
    {
      filePath: join(root, "src/changed.ts"),
      messages: [
        {
          ruleId: "no-unused-vars",
          severity: 1,
          message: "Type 'Array<string>' & \"quoted\" 'x' is unused",
          line: 4,
          column: 7,
        },
      ],
    },
    {
      filePath: join(root, "src/importer.ts"),
      messages: [
        {
          ruleId: "@typescript-eslint/no-explicit-any",
          severity: 1,
          message: "Unexpected any",
          line: 12,
          column: 3,
        },
      ],
    },
  ]);

  const oxlintWarningsOnly = JSON.stringify({
    diagnostics: [
      {
        message: "Avoid empty function",
        code: "eslint(no-empty-function)",
        severity: "warning",
        filename: "src/importer.ts",
        labels: [{ span: { line: 8, column: 2 } }],
      },
    ],
  });

  const tscOutput = [
    "src/changed.ts(5,3): error TS2322: Type 'string' is not assignable to type 'number'.",
    "src/importer.ts(19,10): error TS2345: Argument of type 'Array<string>' is not assignable.",
  ].join("\n");

  for (const impl of impls) {
    const eslintDiags = impl.parseLintJson(eslintWarningsOnly, root);
    assert.ok(eslintDiags, `${impl.label}: parseLintJson failed on ESLint JSON`);
    const grouped = impl.groupDiagnosticsByFile(eslintDiags, ["src/changed.ts"]);
    const xml = impl.buildStaticJunitXml("lint", grouped, { exitCode: 1 });
    const cases = parseJunit(xml);
    assert.equal(cases.length, 2, `${impl.label}: expected 2 per-file cases`);
    assert.equal(cases[0].file, "src/changed.ts");
    assert.equal(cases[0].state, "failure");
    assert.match(cases[0].name, /directly changed/);
    assert.match(cases[0].name, /no-unused-vars/);
    assert.match(cases[0].detail, /Type 'Array<string>' & "quoted" 'x' is unused/);
    assert.equal(cases[1].file, "src/importer.ts");
    assert.equal(cases[1].state, "failure");
    assert.match(cases[1].name, /in scope by import/);
    assert.match(cases[1].name, /@typescript-eslint\/no-explicit-any/);

    const oxDiags = impl.parseLintJson(oxlintWarningsOnly, root);
    assert.ok(oxDiags, `${impl.label}: parseLintJson failed on Oxlint JSON`);
    const oxGrouped = impl.groupDiagnosticsByFile(oxDiags, ["src/changed.ts"]);
    const oxCases = parseJunit(impl.buildStaticJunitXml("lint", oxGrouped, { exitCode: 1 }));
    assert.equal(oxCases.length, 1);
    assert.equal(oxCases[0].file, "src/importer.ts");
    assert.match(oxCases[0].name, /in scope by import/);
    assert.match(oxCases[0].name, /eslint\(no-empty-function\)/);

    const tscDiags = impl.parseTscOutput(tscOutput, root);
    const tscGrouped = impl.groupDiagnosticsByFile(tscDiags, ["src/changed.ts"]);
    const tscCases = parseJunit(impl.buildStaticJunitXml("types", tscGrouped, { exitCode: 2 }));
    assert.equal(tscCases.length, 2);
    assert.match(tscCases[0].name, /directly changed/);
    assert.match(tscCases[0].name, /TS2322/);
    assert.match(tscCases[1].name, /in scope by import/);
    assert.match(tscCases[1].name, /TS2345/);

    // Stage-level fallback when exitCode !== 0 and no per-file diagnostics exist.
    const fallbackCases = parseJunit(
      impl.buildStaticJunitXml("lint", [], { exitCode: 2, fallbackOutput: "fatal <config> error" }),
    );
    assert.equal(fallbackCases.length, 1);
    assert.equal(fallbackCases[0].state, "failure");
    assert.match(fallbackCases[0].detail, /fatal <config> error/);
  }
});

/** A new empty report folder, removed when the test ends. */
function reportDirectory(t) {
  const dir = mkdtempSync(join(tmpdir(), "bkit-gate-reports-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

/** The names of the failing cases in `dir`, sorted; none when no report holds a failure. */
const failingNames = (dir) => (reportFailures(dir) ?? []).map((c) => c.name).sort();

/** `names` is exactly one failing case, and it names `stage`. */
function assertOnlyStage(names, stage, message) {
  assert.equal(names.length, 1, `${message}: ${JSON.stringify(names)}`);
  assert.match(names[0], new RegExp(`\\b${stage}\\b`), message);
}

/** `names` is the stage's own failing case and one more that names `stage`, in either order. */
function assertOwnCaseAndStage(names, stage, message) {
  assert.equal(names.length, 2, `${message}: ${JSON.stringify(names)}`);
  assert.ok(names.includes("later group assertion"), `${message}: ${JSON.stringify(names)}`);
  assert.ok(
    names.some((name) => new RegExp(`\\b${stage}\\b`).test(name)),
    `${message}: ${JSON.stringify(names)}`,
  );
}

const ownFailingReport =
  '<testsuite tests="1" failures="1"><testcase name="later group assertion">' +
  '<failure message="red"/></testcase></testsuite>';

test("every failing stage writes a JUnit case", (t) => {
  const fx = mechanicalGateFixture(t);
  const manifest = JSON.parse(readFileSync(join(fx.repo, "package.json"), "utf-8"));
  manifest.scripts["bkit:lint:prose"] = "bkit ci prose --glob='docs/**/*.md'";
  writeFileSync(join(fx.repo, "package.json"), JSON.stringify(manifest));
  const inputs = [".bkit/core/.agents/docs.md", ".bkit/core/engine/example.ts", "docs/changed.md"];
  const gateRun = (files, { exact = "", fail = "", own = "" } = {}) => {
    const reports = reportDirectory(t);
    const res = fx.run(files, fail, {
      BKIT_TEST_REPORT_DIR: reports,
      MECHANICAL_FAIL_ONLY: exact,
      MECHANICAL_OWN_REPORT: own,
    });
    return { res, out: res.stdout + res.stderr, names: failingNames(reports) };
  };

  const clean = gateRun(inputs);
  assert.equal(clean.res.status, 0, clean.out);
  assert.deepEqual(clean.names, []);

  for (const [stage, how] of [
    ["slop", { exact: "bkit:slop:delta" }],
    ["prose", { exact: "ci prose --glob=docs/changed.md" }],
    // A Vitest run that fails before it writes its report.
    ["related", { fail: "related --run" }],
    ["instructions", { exact: ".bkit/core/engine/tools/instructions.ts" }],
    ["mirror", { exact: "check" }],
    ["graph", { exact: "bkit:graph:check" }],
    // Stages that write their own report get no second case.
    ["lint", { fail: "--type-aware" }],
    ["types", { exact: "typecheck" }],
  ]) {
    const red = gateRun(inputs, how);
    assert.equal(red.res.status, 1, `${stage}: ${red.out}`);
    assertOnlyStage(red.names, stage, `${stage}: ${red.out}`);
  }

  // The ceiling test is missing, so the named stage fails without running anything.
  mkdirSync(join(fx.repo, ".bkit/core/prompts"), { recursive: true });
  writeFileSync(join(fx.repo, ".bkit/core/prompts/a.md"), "# Prompt\n");
  const missing = gateRun([".bkit/core/prompts/a.md"]);
  assert.equal(missing.res.status, 1, missing.out);
  assert.ok(
    missing.names.some((name) => /\bnamed\b/.test(name)),
    `named: ${JSON.stringify(missing.names)} ${missing.out}`,
  );

  // A stage with its own failing case keeps that one only, and a second red stage still shows.
  writeFileSync(join(fx.repo, "docs/changed.md"), "| A | B |\n| --- | --- |\n| a | b |\n");
  const tables = gateRun(["docs/changed.md"], { own: ownFailingReport });
  assert.equal(tables.res.status, 1, tables.out);
  assertOwnCaseAndStage(tables.names, "tables", tables.out);
});

/**
 * A scratch consumer holding the template gate with two stages of its own added: `licences`, and
 * `audit`, which writes its own report. `LICENCES_EXIT` and `AUDIT_EXIT` set their exit codes.
 */
function templateGateFixture(t) {
  const repo = gitRepo(t, { "src/a.ts": "export const a = 1;\n" });
  const template = readFileSync(
    join(root, ".bkit/templates/scripts/ci/bkit-gate-changed.mjs"),
    "utf-8",
  );
  const exitWith = (name) => `["-e", "process.exit(Number(process.env.${name} || 0))"]`;
  const added = [
    `  stage("licences", run("licences", process.execPath, ${exitWith("LICENCES_EXIT")}));`,
    `  stage("audit", runStaticStage("audit", process.execPath, ${exitWith("AUDIT_EXIT")}, { reportDir }));`,
    "",
    "  if (failed.length > 0) {",
  ].join("\n");
  const copy = template.replace("  if (failed.length > 0) {", () => added);
  assert.notEqual(copy, template, "the template no longer holds the anchor for an added stage");
  mkdirSync(join(repo, "scripts/ci"), { recursive: true });
  writeFileSync(join(repo, "scripts/ci/bkit-gate-changed.mjs"), copy);
  const bin = join(repo, "node_modules/.bin");
  mkdirSync(bin, { recursive: true });
  for (const name of ["vitest", "prettier"])
    symlinkSync(join(root, "tests/fixtures/gh/bin/gh"), join(bin, name));
  const body = join(repo, "tool.sh");
  writeFileSync(
    body,
    [
      'case "$*" in',
      '  "related --run"*)',
      '    for arg in "$@"; do',
      '      case "$arg" in --outputFile.junit=*) out="${arg#*=}" ;; esac',
      "    done",
      '    if [ -n "$TEMPLATE_OWN_REPORT" ]; then',
      '      mkdir -p "$BKIT_TEST_REPORT_DIR"',
      '      printf "%s" "$TEMPLATE_OWN_REPORT" > "$out"',
      "      exit 1",
      "    fi",
      '    exit "${RELATED_EXIT:-0}" ;;',
      "esac",
      "exit 0",
      "",
    ].join("\n"),
  );
  return (env = {}) => {
    const reports = reportDirectory(t);
    const res = spawnSync(process.execPath, ["scripts/ci/bkit-gate-changed.mjs", "src/a.ts"], {
      cwd: repo,
      encoding: "utf-8",
      env: {
        ...process.env,
        BKIT_FAKE_TOOL_SCRIPT: body,
        BKIT_TEST_REPORT_DIR: reports,
        ...env,
      },
    });
    return { res, out: res.stdout + res.stderr, names: failingNames(reports) };
  };
}

test("the template gate writes a JUnit case for a failing stage without a report", (t) => {
  const gateRun = templateGateFixture(t);

  const clean = gateRun();
  assert.equal(clean.res.status, 0, clean.out);
  assert.deepEqual(clean.names, []);

  for (const [stage, env] of [
    ["licences", { LICENCES_EXIT: "3" }],
    ["related", { RELATED_EXIT: "3" }],
    // Its own report already holds the failure, so no second case.
    ["audit", { AUDIT_EXIT: "3" }],
  ]) {
    const red = gateRun(env);
    assert.equal(red.res.status, 1, `${stage}: ${red.out}`);
    assertOnlyStage(red.names, stage, `${stage}: ${red.out}`);
  }

  const both = gateRun({ TEMPLATE_OWN_REPORT: ownFailingReport, LICENCES_EXIT: "3" });
  assert.equal(both.res.status, 1, both.out);
  assertOwnCaseAndStage(both.names, "licences", both.out);
});

test("both gates stay green with a folder named like a report in the report folder", (t) => {
  const fx = mechanicalGateFixture(t);
  const reports = reportDirectory(t);
  mkdirSync(join(reports, "x.xml"));
  const env = { BKIT_TEST_REPORT_DIR: reports };
  for (const [label, res] of [
    ["repo gate", fx.run(["docs/changed.md"], "", env)],
    ["template gate", templateGateFixture(t)(env).res],
  ])
    assert.equal(res.status, 0, `${label}: ${res.stdout}${res.stderr}`);
});

/**
 * Put a `git` in `bin` that answers the call matching `pattern` with more blank lines than the
 * gate's 64 MiB limit and still exits 0; ignoring TERM and PIPE lets it outlive Node's kill.
 * Every other call runs the system git.
 */
function cutGitList(bin, pattern) {
  writeFileSync(
    join(bin, "git"),
    [
      "#!/bin/sh",
      'case "$*" in',
      `${pattern})`,
      "  trap '' TERM PIPE",
      `  { yes '' | head -c ${68 * 1024 * 1024}; } 2>/dev/null`,
      "  exit 0 ;;",
      "esac",
      'PATH=/usr/bin:/bin exec git "$@"',
      "",
    ].join("\n"),
    { mode: 0o755 },
  );
}

test("the gate ends with an error when git's list of tracked files is cut", (t) => {
  const fx = mechanicalGateFixture(t);
  cutGitList(join(fx.repo, "node_modules/.bin"), '*"ls-files -z"*');
  const res = fx.run(["docs/changed.md"]);
  assert.notEqual(res.status, 0, res.stdout + res.stderr);
  assert.match(res.stderr, /git ls-files.*ENOBUFS/);
});

test("the gate ends with an error when git's list of deleted ceiling files is cut", (t) => {
  const fx = mechanicalGateFixture(t);
  cutGitList(join(fx.repo, "node_modules/.bin"), '*"--diff-filter=D"*');
  const res = fx.run(["docs/changed.md"]);
  assert.notEqual(res.status, 0, res.stdout + res.stderr);
  assert.match(res.stderr, /git diff.*ENOBUFS/);
});

test("the gate fails its named stage when git grep's list of tests is cut", (t) => {
  const fx = mechanicalGateFixture(t);
  cutGitList(join(fx.repo, "node_modules/.bin"), '"grep "*');
  const res = fx.run(["docs/changed.md"]);
  assert.notEqual(res.status, 0, res.stdout + res.stderr);
  assert.match(res.stderr, /named: git grep failed.*ENOBUFS/);
  assert.match(res.stderr, /failed:.*named/);
});

test("the template gate fails its named stage when git grep's list of tests is cut", (t) => {
  const repo = gitRepo(t, { "package.json": "{}", "notes.txt": "changed\n" });
  const bin = join(repo, "node_modules/.bin");
  mkdirSync(bin, { recursive: true });
  for (const name of ["vitest", "prettier"])
    writeFileSync(join(bin, name), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
  cutGitList(bin, '"grep "*');
  const template = join(root, ".bkit/templates/scripts/ci/bkit-gate-changed.mjs");
  const res = spawnSync(process.execPath, [template, "notes.txt"], {
    cwd: repo,
    encoding: "utf-8",
    env: { ...process.env, PATH: `${bin}:/usr/bin:/bin`, BKIT_TEST_REPORT_DIR: "" },
  });
  assert.notEqual(res.status, 0, res.stdout + res.stderr);
  assert.match(res.stderr, /named: git grep failed.*ENOBUFS/);
  assert.match(res.stderr, /failed:.*named/);
});

// ---------------------------------------------------------------------------
// A test file that a passing `related` run has reported does not run again in `named`.
// ---------------------------------------------------------------------------

test("a test reported by related is left out of named", (t) => {
  const repo = gitRepo(t, {
    ".gitignore": "node_modules\n",
    "package.json": JSON.stringify({ type: "module" }),
    "vitest.config.mjs": 'export default { test: { include: ["**/*.test.ts"] } };\n',
    "thing.js": "export const thing = 1;\n",
    // Imports the changed file and, by doing so, names it.
    "thing.test.ts": [
      'import { appendFileSync } from "node:fs";',
      'import { expect, test } from "vitest";',
      'import { thing } from "./thing.js";',
      'test("thing", () => {',
      '  appendFileSync(process.env.RUN_LOG, "run\\n");',
      "  expect(thing).toBe(1);",
      "});",
      "",
    ].join("\n"),
  });
  const toolEnv = linkGateTools(repo);
  for (const file of [
    "scripts/gate/bkit-gate-changed.mjs",
    "scripts/ci/bkit-test-file.mjs",
    "scripts/ci/bkit-test-limits.mjs",
    "scripts/ci/bkit-test-powers.mjs",
    "vitest.timeout-budget.ts",
  ]) {
    mkdirSync(join(repo, file, ".."), { recursive: true });
    copyFileSync(join(root, file), join(repo, file));
  }
  const logDir = mkdtempSync(join(tmpdir(), "bkit-gate-runs-"));
  t.after(() => rmSync(logDir, { recursive: true, force: true }));
  const runLog = join(logDir, "runs.log");
  const { NODE_TEST_CONTEXT: _context, ...env } = process.env;
  const res = spawnSync(process.execPath, ["scripts/gate/bkit-gate-changed.mjs", "thing.js"], {
    cwd: repo,
    encoding: "utf-8",
    env: { ...env, ...toolEnv, BKIT_TEST_REPORT_DIR: "", RUN_LOG: runLog },
  });
  assert.equal(res.status, 0, res.stdout + res.stderr);
  assert.equal(readFileSync(runLog, "utf-8"), "run\n", res.stdout + res.stderr);
});

/**
 * Stands in for every tool of a gate. It logs each call, and on `related` writes the JSON report
 * the gate asked for, as `FAKE_REPORT` says: `full`, `empty`, `truncated` or `missing`. The report
 * holds one passed entry per name in `FAKE_PASSED` and one failed entry per name in
 * `FAKE_NOT_PASSED`.
 *
 * On `list` it prints one entry for each project that passed each asked file (at least one), plus
 * one per name in `FAKE_LISTED`. `FAKE_LIST` says how: `full`, `fail` (prints it and exits 1),
 * `unreadable` (cut short), `silent` (prints nothing) or `empty` (prints no entry).
 */
const REPORTING_TOOL = [
  'import { appendFileSync, writeFileSync } from "node:fs";',
  'import { resolve } from "node:path";',
  "const args = process.argv.slice(2);",
  'appendFileSync(process.env.FAKE_CALLS, JSON.stringify(args) + "\\n");',
  "const named = (variable) => JSON.parse(process.env[variable]).map((file) => resolve(file));",
  'if (args[0] === "list") {',
  '  const passed = named("FAKE_PASSED");',
  '  const listed = named("FAKE_LISTED");',
  "  const count = (list, file) => list.filter((name) => name === file).length;",
  "  const entries = args",
  "    .slice(1)",
  '    .filter((arg) => !arg.startsWith("-"))',
  "    .map((arg) => resolve(arg))",
  "    .flatMap((file) =>",
  "      Array.from(",
  "        { length: Math.max(1, count(passed, file)) + count(listed, file) },",
  "        (_, i) => ({ file, projectName: `p${i}` }),",
  "      ),",
  "    );",
  "  const full = JSON.stringify(entries);",
  "  const mode = process.env.FAKE_LIST;",
  "  const body = { full, fail: full, unreadable: full.slice(0, -3), silent: '', empty: '[]' };",
  "  process.stdout.write(body[mode]);",
  '  process.exit(mode === "fail" ? 1 : 0);',
  "}",
  'if (args[0] !== "related") process.exit(0);',
  "let report;",
  "args.forEach((arg, i) => {",
  "  const joined = /^--outputFile(?:\\.json)?=(.+)$/.exec(arg);",
  "  if (joined) report = joined[1];",
  "  else if (/^--outputFile(?:\\.json)?$/.test(arg)) report = args[i + 1];",
  "});",
  'if (report && process.env.FAKE_REPORT !== "missing") {',
  "  const entry = (status) => (name) => ({ name, status, assertionResults: [{ status }] });",
  "  const testResults = [",
  '    ...named("FAKE_PASSED").map(entry("passed")),',
  '    ...named("FAKE_NOT_PASSED").map(entry("failed")),',
  "  ];",
  "  const full = JSON.stringify({ success: true, testResults });",
  "  const body = { full, empty: '', truncated: full.slice(0, -10) }[process.env.FAKE_REPORT];",
  "  writeFileSync(report, body);",
  '  appendFileSync(process.env.FAKE_REPORTS, resolve(report) + "\\n");',
  "}",
  "process.exit(Number(process.env.FAKE_STATUS));",
  "",
].join("\n");

/** A scratch repository holding one changed file, the tests naming it, and the fake tools. */
function reportingGate(t, gateScript, copies, testFiles) {
  const repo = gitRepo(t, {
    "package.json": JSON.stringify({ type: "module" }),
    "subject.js": "export const subject = 1;\n",
    ...testFiles,
  });
  for (const [from, to] of copies) {
    mkdirSync(join(repo, to, ".."), { recursive: true });
    copyFileSync(join(root, from), join(repo, to));
  }
  const logDir = mkdtempSync(join(tmpdir(), "bkit-gate-report-"));
  t.after(() => rmSync(logDir, { recursive: true, force: true }));
  const tool = join(logDir, "tool.mjs");
  writeFileSync(tool, REPORTING_TOOL);
  const body = join(logDir, "tool.sh");
  writeFileSync(body, `exec '${process.execPath}' '${tool}' "$@"\n`);
  const bin = join(repo, "node_modules/.bin");
  mkdirSync(bin, { recursive: true });
  const dispatcher = join(root, "tests/fixtures/gh/bin/gh");
  for (const name of ["vitest", "prettier", "bats", "pnpm"])
    symlinkSync(dispatcher, join(bin, name));
  const calls = join(logDir, "calls.log");
  const reports = join(logDir, "reports.log");
  const lines = (file) =>
    existsSync(file) ? readFileSync(file, "utf-8").split("\n").filter(Boolean) : [];
  return ({
    passed,
    notPassed = [],
    listed = [],
    list = "full",
    report = "full",
    status = 0,
    reportDir = false,
  }) => {
    rmSync(calls, { force: true });
    rmSync(reports, { force: true });
    const { NODE_TEST_CONTEXT: _context, ...env } = process.env;
    const res = spawnSync(process.execPath, [join(repo, gateScript), "subject.js"], {
      cwd: repo,
      encoding: "utf-8",
      env: {
        ...env,
        PATH: `${bin}:/usr/bin:/bin`,
        BKIT_FAKE_TOOL_SCRIPT: body,
        BKIT_TEST_REPORT_DIR: reportDir ? join(logDir, "junit") : "",
        FAKE_CALLS: calls,
        FAKE_REPORTS: reports,
        FAKE_PASSED: JSON.stringify(passed),
        FAKE_NOT_PASSED: JSON.stringify(notPassed),
        FAKE_LISTED: JSON.stringify(listed),
        FAKE_LIST: list,
        FAKE_REPORT: report,
        FAKE_STATUS: String(status),
      },
    });
    const ran = lines(calls).map((line) => JSON.parse(line));
    return {
      status: res.status,
      out: res.stdout + res.stderr,
      related: ran.find((args) => args[0] === "related") ?? [],
      lists: ran.filter((args) => args[0] === "list"),
      // The files of each `vitest run` and `bats` call of the named stage.
      vitest: ran
        .filter((args) => args[0] === "run")
        .map((args) => args.slice(1).filter((arg) => !arg.startsWith("-"))),
      bats: ran.filter((args) => args.at(-1).endsWith(".bats")).map((args) => args.at(-1)),
      written: lines(reports),
    };
  };
}

/**
 * The cases both gates share. `alpha` and `beta` are Vitest files that name the changed file.
 * `related` keeps the reporters it has without the JSON report, and the report is removed.
 * `reportDir` says whether the runs that name no report folder of their own get one.
 */
function assertOnlyReportedFilesAreLeftOut(gateRun, { reportDir = false } = {}) {
  const run = (options) => gateRun({ reportDir, ...options });
  const both = ["alpha.test.ts", "beta.test.ts"];
  const reporters = (args) =>
    args.flatMap((arg, i) => {
      if (arg === "--reporter") return [args[i + 1]];
      return arg.startsWith("--reporter=") ? [arg.slice("--reporter=".length)] : [];
    });

  const partial = run({ passed: ["alpha.test.ts"] });
  assert.equal(partial.status, 0, partial.out);
  assert.deepEqual(partial.vitest, [["beta.test.ts"]], partial.out);

  const all = run({ passed: both });
  assert.equal(all.status, 0, all.out);
  assert.deepEqual(all.vitest, [], "no Vitest run may start with an empty file list");
  assert.equal(all.written.length, 1, all.out);
  assert.ok(!existsSync(all.written[0]), "the JSON report is removed afterwards");
  assert.ok(reporters(all.related).includes("default"), all.related.join(" "));

  const junit = run({ passed: both, reportDir: true });
  assert.ok(reporters(junit.related).includes("default"), junit.related.join(" "));
  assert.ok(reporters(junit.related).includes("junit"), junit.related.join(" "));

  const failed = run({ passed: both, status: 1 });
  assert.notEqual(failed.status, 0, failed.out);
  assert.deepEqual(failed.vitest, [both], failed.out);
  assert.ok(!failed.written.some((file) => existsSync(file)), "a failed run removes its report");

  for (const report of ["missing", "empty", "truncated"]) {
    const res = run({ passed: both, report });
    assert.equal(res.status, 0, `${report}: ${res.out}`);
    assert.deepEqual(res.vitest, [both], `${report}: ${res.out}`);
  }
}

const namingTests = {
  "alpha.test.ts": "// subject.js\n",
  "beta.test.ts": "// subject.js\n",
};

/** The template gate without a report folder names no reporter and leaves no file out. */
function assertRunsEveryFileWithoutReportFolder(run) {
  const both = ["alpha.test.ts", "beta.test.ts"];
  const res = run({ passed: both });
  const message = `template gate without a report folder: ${res.out}`;
  assert.equal(res.status, 0, message);
  assert.equal(res.related[0], "related", message);
  assert.deepEqual(
    res.related.filter((arg) => /^--(?:reporter|outputFile)/.test(arg)),
    [],
    message,
  );
  assert.deepEqual(res.lists, [], message);
  assert.deepEqual(res.vitest, [both], message);
}

test("the gate leaves out only what a passing related run reported", (t) => {
  const run = reportingGate(
    t,
    "scripts/gate/bkit-gate-changed.mjs",
    [
      "scripts/gate/bkit-gate-changed.mjs",
      "scripts/ci/bkit-test-file.mjs",
      "scripts/ci/bkit-test-limits.mjs",
      "scripts/ci/bkit-test-powers.mjs",
      "vitest.timeout-budget.ts",
    ].map((file) => [file, file]),
    {
      ...namingTests,
      "gamma.test.mjs":
        'import { test } from "node:test";\n// subject.js\ntest("gamma", () => {});\n',
      "delta.bats": "# subject.js\n",
    },
  );
  assertOnlyReportedFilesAreLeftOut(run);

  // `node` and `bats` files are never left out, whatever the report says.
  const res = run({ passed: ["alpha.test.ts", "beta.test.ts", "gamma.test.mjs", "delta.bats"] });
  assert.equal(res.status, 0, res.out);
  assert.match(res.out, /named: node --test .*gamma\.test\.mjs/);
  assert.deepEqual(res.bats, ["delta.bats"], res.out);
});

test("the template gate leaves out only what a passing related run reported", (t) => {
  const script = "scripts/ci/bkit-gate-changed.mjs";
  const run = reportingGate(
    t,
    script,
    // Adopted by copying the template to its consumer path.
    [[`.bkit/templates/${script}`, script]],
    namingTests,
  );
  assertOnlyReportedFilesAreLeftOut(run, { reportDir: true });
  assertRunsEveryFileWithoutReportFolder(run);
});

// ---------------------------------------------------------------------------
// The project's own reporters and projects still decide: `related` keeps the configured reporters,
// and a file is left out of `named` only when every project that includes it passed it.
// ---------------------------------------------------------------------------

/** The two gates, each with the files its copy needs in a scratch repository. */
const REPO_GATE = {
  label: "repo gate",
  script: "scripts/gate/bkit-gate-changed.mjs",
  copies: [
    "scripts/gate/bkit-gate-changed.mjs",
    "scripts/ci/bkit-test-file.mjs",
    "scripts/ci/bkit-test-limits.mjs",
    "scripts/ci/bkit-test-powers.mjs",
    "vitest.timeout-budget.ts",
  ].map((file) => [file, file]),
};
const TEMPLATE_GATE = {
  label: "template gate",
  script: "scripts/ci/bkit-gate-changed.mjs",
  copies: [
    [".bkit/templates/scripts/ci/bkit-gate-changed.mjs", "scripts/ci/bkit-gate-changed.mjs"],
  ],
};

/** Run `gate` on `changed` in a scratch repository that holds `files` and the installed tools. */
function gateWithInstalledVitest(t, gate, files, changed) {
  const repo = gitRepo(t, {
    ".gitignore": "node_modules\n",
    "package.json": JSON.stringify({ type: "module" }),
    ...files,
  });
  const toolEnv = linkGateTools(repo);
  for (const [from, to] of gate.copies) {
    mkdirSync(join(repo, to, ".."), { recursive: true });
    copyFileSync(join(root, from), join(repo, to));
  }
  const { NODE_TEST_CONTEXT: _context, ...env } = process.env;
  const res = spawnSync(process.execPath, [gate.script, changed], {
    cwd: repo,
    encoding: "utf-8",
    env: { ...env, ...toolEnv, BKIT_TEST_REPORT_DIR: "" },
  });
  return { status: res.status, out: res.stdout + res.stderr };
}

test("the template gate keeps the reporters the project configures", (t) => {
  const res = gateWithInstalledVitest(
    t,
    TEMPLATE_GATE,
    {
      "vitest.config.mjs":
        'export default { test: { include: ["**/*.test.ts"], reporters: ["default", "./strict.mjs"] } };\n',
      // Fails a run in which a test file ran no test, which Vitest itself passes.
      "strict.mjs": [
        "export default class {",
        "  onTestModuleEnd(module) {",
        '    const ran = [...module.children.allTests()].some((c) => c.result().state !== "skipped");',
        "    if (ran) return;",
        '    console.error("strict reporter: a test file ran no test");',
        "    process.exitCode = 1;",
        "  }",
        "}",
        "",
      ].join("\n"),
      "thing.js": "export const thing = 1;\n",
      "thing.test.ts": [
        'import { expect, test } from "vitest";',
        'import { thing } from "./thing.js";',
        'test.runIf(false)("thing", () => {',
        "  expect(thing).toBe(1);",
        "});",
        "",
      ].join("\n"),
    },
    "thing.js",
  );
  assert.equal(res.status, 1, res.out);
  assert.match(res.out, /strict reporter: a test file ran no test/);
  assert.match(res.out, /failed:.*related/, res.out);
});

test("both gates run a file again that one of its projects has not run", (t) => {
  // `two.test.ts` runs in both projects. It imports `impl.a.js` only in project `a`, so `related`
  // runs it there alone, and it fails in project `b`.
  const files = {
    "vitest.config.mjs": [
      'import { fileURLToPath } from "node:url";',
      "const project = (name) => ({",
      '  resolve: { alias: { "@impl": fileURLToPath(new URL(`./impl.${name}.js`, import.meta.url)) } },',
      '  test: { name, include: ["two.test.ts"] },',
      "});",
      'export default { test: { projects: [project("a"), project("b")] } };',
      "",
    ].join("\n"),
    "impl.a.js": 'export const impl = "a";\n',
    "impl.b.js": 'export const impl = "b";\n',
    "two.test.ts": [
      'import { expect, test } from "vitest";',
      'import { impl } from "@impl";',
      "// Holds for impl.a.js only.",
      'test("two", () => {',
      '  expect(impl).toBe("a");',
      "});",
      "",
    ].join("\n"),
  };
  for (const gate of [REPO_GATE, TEMPLATE_GATE]) {
    const res = gateWithInstalledVitest(t, gate, files, "impl.a.js");
    assert.equal(res.status, 1, `${gate.label}: ${res.out}`);
    assert.match(res.out, /failed:.*named/, `${gate.label}: ${res.out}`);
  }
});

test("both gates leave a file out only when every project passed it", (t) => {
  const both = ["alpha.test.ts", "beta.test.ts"];
  const alpha = ["alpha.test.ts"];
  for (const gate of [REPO_GATE, TEMPLATE_GATE]) {
    const gateRun = reportingGate(t, gate.script, gate.copies, namingTests);
    // The template gate leaves a file out only with a report folder.
    const run = (options) => gateRun({ ...options, reportDir: gate === TEMPLATE_GATE });
    const check = (label, options, ran) => {
      const res = run(options);
      const message = `${gate.label}, ${label}: ${res.out}`;
      assert.equal(res.status, 0, message);
      assert.deepEqual(res.vitest, ran, message);
      return res;
    };

    check("fewer passed entries than listed", { passed: both, listed: alpha }, [alpha]);
    check("an entry that is not passed", { passed: both, notPassed: alpha }, [alpha]);

    for (const [label, passed] of [
      ["one project", both],
      ["two projects", [...both, ...both]],
    ]) {
      const res = check(`passed in ${label}`, { passed }, []);
      assert.equal(res.lists.length, 1, `${gate.label}: ${res.out}`);
      const [args] = res.lists;
      assert.ok(args.includes("--filesOnly"), args.join(" "));
      // Vitest reads a path after `--json` as the file to write the list to.
      assert.equal(args.at(-1), "--json", args.join(" "));
    }

    for (const list of ["fail", "unreadable", "silent"]) {
      const res = check(`list ${list}`, { passed: both, list }, [both]);
      assert.match(res.out, /leaves (no file|nothing) out/, `${gate.label}, list ${list}`);
    }
    check("an empty list", { passed: both, list: "empty" }, [both]);

    for (const [label, options] of [
      ["nothing passed", { passed: [] }],
      ["related failed", { passed: both, status: 1 }],
      ["no report", { passed: both, report: "missing" }],
    ]) {
      const res = run(options);
      assert.deepEqual(res.vitest, [both], `${gate.label}, ${label}: ${res.out}`);
      assert.deepEqual(res.lists, [], `${gate.label}, ${label}: no file can be left out`);
    }

    if (gate === TEMPLATE_GATE) assertRunsEveryFileWithoutReportFolder(gateRun);
  }
});
