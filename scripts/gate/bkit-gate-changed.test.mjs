// bkit's own checkout only; never shipped. Run: node --test scripts/gate/bkit-gate-changed.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import {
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

/**
 * A scratch dir next to this test, removed when the test ends. Not under tmp/: prettier skips
 * .gitignore'd paths, so a probe there would never reach the format check.
 */
function scratch(t) {
  const dir = mkdtempSync(join(root, "scripts", "gate", "probe-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

const gate = (files, env = {}) => {
  const { BKIT_TEST_REPORT_DIR: _outerReportDir, ...inherited } = process.env;
  const mergedEnv = { ...inherited, ...env };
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
