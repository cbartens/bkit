import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, expect, it } from "vitest";

import { useGateRunner } from "../../../../../vitest.gate-fixture";
import { tierTimeouts } from "../../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../../vitest.tsx-bin";

const CLI = path.resolve(".bkit/core/engine/cli.ts");
const LOG = "docs/plans/202611/logs/1-gate-rerun";
const STATUS = `${LOG}/status.jsonl`;
const ARTIFACT = `${LOG}/build-holistic-gate-1-1.md`;
const GATE = "bkit:gate:static-unit";
const dirs: string[] = [];

useGateRunner();

afterEach(() => {
  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

function failedGateWithPassingFix() {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gate-rerun-")));
  dirs.push(cwd);
  const env = {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))),
    BKIT_ENGINE_JOURNAL: "off",
  };
  const git = (...args: string[]) => {
    const result = spawnSync(
      "git",
      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", ...args],
      { cwd, env, encoding: "utf-8" },
    );
    expect(result.status, result.stderr).toBe(0);
  };
  git("init", "-q", "-b", "feat/1-gate-rerun");
  git("-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init");
  fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
  fs.writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({ scripts: { [GATE]: "exit 23", "bkit:gate:changed": 'node gate.mjs "$@"' } }),
  );
  fs.writeFileSync(
    path.join(cwd, "gate.mjs"),
    [
      'import fs from "node:fs";',
      'import path from "node:path";',
      'fs.mkdirSync("tmp", { recursive: true });',
      'const red = fs.existsSync("gate-red");',
      'fs.appendFileSync("tmp/invocations", red ? "F" : "P");',
      'fs.writeFileSync("tmp/selected.json", JSON.stringify(process.argv.slice(2)));',
      'console.log(red ? "First gate failure" : "Gate recovered");',
      'fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "gate.xml"), `<testsuite tests="1" failures="${red ? 1 : 0}"><testcase name="gate assertion" file="src/gate.test.ts">${red ? \'<failure message="gate is red"/>\' : ""}</testcase></testsuite>`);',
      "process.exit(red ? 1 : 0);",
    ].join("\n"),
  );
  fs.writeFileSync(path.join(cwd, ".gitignore"), "docs/plans/\ntmp/\ngate-red\n");
  fs.writeFileSync(path.join(cwd, "feature.ts"), "export const version = 1;\n");
  git("add", ".gitignore", "package.json", "gate.mjs", "feature.ts");
  git("-c", "commit.gpgsign=false", "commit", "-qm", "declare consumer gates");
  fs.writeFileSync(
    path.join(cwd, STATUS),
    [
      { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z", run: 1 },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-verify-holistic",
        at: "2026-11-01T00:01:00Z",
        status: "DONE",
        attempt: 1,
        verdict: "PASS",
      },
    ]
      .map((row) => JSON.stringify(row))
      .join("\n") + "\n",
  );
  const run = (...args: string[]) => {
    const result = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
      cwd,
      env,
      encoding: "utf-8",
      timeout: tierTimeouts(true).testTimeout,
    });
    expect(result.error, result.stderr).toBeUndefined();
    expect(result.stdout, `CLI exit ${result.status}: ${result.stderr}`).not.toBe("");
    return { ...result, json: JSON.parse(result.stdout) };
  };
  const step = "build-holistic-gate";
  const incremental = ["--changed-since=HEAD^", `--since-pass-of=${step},${step}-fix`];
  const gate = () =>
    run(
      "tests",
      "run",
      `--gate=${GATE}`,
      "--log=tmp/gate.log",
      `--artifact=${ARTIFACT}`,
      "--fid=1-gate-rerun",
      `--file=${STATUS}`,
      "--workflow=build",
      `--step=${step}`,
      "--attempt=1",
      ...incremental,
    );
  const evidence = (artifact: string) => [
    `--derived-artifact=${artifact}`,
    "--clamp-log=build-holistic-gate:<attempt>",
  ];
  const finish = (verdict: string, scope: string, ...attachments: string[]) => {
    const result = run(
      "steps",
      "finish",
      `--file=${STATUS}`,
      "--workflow=build",
      "--step=build-holistic-gate",
      `--verdict=${verdict}`,
      `--scope=${scope}`,
      "--attempt-of=build-plan-verify-holistic:current",
      ...attachments,
      "--commit=none",
    );
    expect(result.status, result.stderr).toBe(0);
    return fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line))
      .filter((row) => row.type === "step-done")
      .filter((row) => row.step === step);
  };
  fs.writeFileSync(path.join(cwd, "gate-red"), "red");
  const first = gate();
  expect(first.status, first.stderr).toBe(1);
  expect(first.json.verdict).toBe("FAIL");
  const firstFinish = finish(
    first.json.verdict,
    first.json.scope,
    ...evidence(first.json.artifact),
  );
  expect(firstFinish).toMatchObject([
    { verdict: "FAIL", attempt: 1, artifacts: [ARTIFACT], clamped: [first.json.clamp] },
  ]);
  expect(fs.readFileSync(path.join(cwd, ARTIFACT), "utf-8")).toContain("First gate failure");

  fs.unlinkSync(path.join(cwd, "gate-red"));
  // The fixer passes without changing source. Its log and clamp are independent of the gate's.
  const fixed = run(
    "tests",
    "run",
    `--gate=${GATE}`,
    "--log=tmp/fix.log",
    `--file=${STATUS}`,
    "--workflow=build",
    `--step=${step}-fix`,
    "--attempt=1",
    ...incremental,
  );
  expect(fixed.status, fixed.stderr).toBe(0);
  expect(fixed.json).toMatchObject({ verdict: "PASS", gate: "bkit:gate:changed" });
  return { cwd, gate, finish, evidence };
}

it("same-attempt holistic gate rerun records a zero-file pass without attaching earlier evidence", () => {
  const { cwd, gate, finish } = failedGateWithPassingFix();
  const unchanged = gate();
  expect(unchanged.status, unchanged.stderr).toBe(0);
  expect(unchanged.json).toMatchObject({ verdict: "PASS", artifact: null, clamp: null });
  expect(unchanged.json.scope).toContain("(0 changed files)");
  const rows = finish(unchanged.json.verdict, unchanged.json.scope);
  expect(rows).toMatchObject([
    { attempt: 1, verdict: "FAIL" },
    { attempt: 1, verdict: "PASS", scope: unchanged.json.scope, artifacts: [] },
  ]);
  expect(rows[1]).not.toHaveProperty("clamped");
  expect(fs.readFileSync(path.join(cwd, "tmp/invocations"), "utf-8")).toBe("FP");
});

it("same-attempt holistic gate rerun accepts both rows and updates the gate artifact", () => {
  const { cwd, gate, finish, evidence } = failedGateWithPassingFix();
  fs.appendFileSync(path.join(cwd, "feature.ts"), "export const enabled = true;\n");
  const second = gate();
  expect(second.status, second.stderr).toBe(0);
  expect(second.json.verdict).toBe("PASS");
  expect(second.json.gate).toBe("bkit:gate:changed");
  expect(second.json.scope).toContain("(1 changed file)");
  expect(second.json.artifact).toBe(ARTIFACT);
  expect(JSON.parse(fs.readFileSync(path.join(cwd, "tmp/selected.json"), "utf-8"))).toEqual([
    "feature.ts",
  ]);
  expect(second.json.clamp).toMatchObject({ clamped: false, raw: null, source: second.json.scope });
  expect(fs.readFileSync(path.join(cwd, "tmp/invocations"), "utf-8")).toBe("FPP");
  const rows = finish(second.json.verdict, second.json.scope, ...evidence(second.json.artifact));
  expect(rows).toMatchObject([
    { attempt: 1, verdict: "FAIL" },
    {
      attempt: 1,
      verdict: "PASS",
      scope: second.json.scope,
      artifacts: [ARTIFACT],
      clamped: [second.json.clamp],
    },
  ]);
  const artifact = fs.readFileSync(path.join(cwd, ARTIFACT), "utf-8");
  expect(artifact).toContain("Gate recovered");
  expect(artifact).not.toContain("First gate failure");
});

const PLAN = "docs/plans/202611/1-gate-rerun-plan.md";
const GROUP_STEP = "build-group-gate-1";
type FailingCase = { file: string; name: string };
/** The test group 2's open task names; the gate reports it as `{file} > {name}`. */
const LATER: FailingCase = { file: "src/gate.test.ts", name: "later suite > gate assertion" };

const planTask = (n: number, file: string, name: string, box = " ") =>
  [
    `<!-- bkit:task ${n} start -->`,
    `- [${box}] **TASK ${n}:** a task`,
    "  - **DONE WHEN:** passes",
    "  - **TEST FIRST:**",
    `    - \`${file}\` \`${name}\` fails`,
    `<!-- bkit:task ${n} end -->`,
  ].join("\n");
const planGroup = (n: number, ...tasks: string[]) =>
  [
    `<!-- bkit:group ${n} start -->`,
    `### TASK GROUP ${n}: group`,
    ...tasks,
    `<!-- bkit:group ${n} end -->`,
  ].join("\n");

/** A build whose group 1 verify is recorded and whose group gate is red on `failing`. */
function redGroupGate(failing: FailingCase[], verify: object = { verdict: "PASS" }) {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-group-gate-")));
  dirs.push(cwd);
  const env = {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))),
    BKIT_ENGINE_JOURNAL: "off",
  };
  const git = (...args: string[]) => {
    const result = spawnSync(
      "git",
      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", ...args],
      { cwd, env, encoding: "utf-8" },
    );
    expect(result.status, result.stderr).toBe(0);
  };
  git("init", "-q", "-b", "feat/1-gate-rerun");
  git("-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init");
  fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
  fs.mkdirSync(path.join(cwd, "tmp"), { recursive: true });
  fs.writeFileSync(path.join(cwd, "tmp/failing.json"), JSON.stringify(failing));
  fs.writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({ scripts: { [GATE]: "exit 23", "bkit:gate:changed": 'node gate.mjs "$@"' } }),
  );
  fs.writeFileSync(
    path.join(cwd, "gate.mjs"),
    [
      'import fs from "node:fs";',
      'import path from "node:path";',
      'const failing = JSON.parse(fs.readFileSync("tmp/failing.json", "utf-8"));',
      'const xml = (s) => s.replaceAll(">", "&gt;");',
      'const cases = failing.map((c) => `<testcase name="${xml(c.name)}" file="${c.file}"><failure message="red"/></testcase>`);',
      'if (cases.length === 0) cases.push(\'<testcase name="passes" file="src/ok.test.ts"/>\');',
      'fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "gate.xml"), `<testsuite tests="${cases.length}" failures="${failing.length}">${cases.join("")}</testsuite>`);',
      "process.exit(1);",
    ].join("\n"),
  );
  fs.writeFileSync(path.join(cwd, ".gitignore"), "docs/plans/\ntmp/\n");
  fs.writeFileSync(path.join(cwd, "feature.ts"), "export const version = 1;\n");
  git("add", ".gitignore", "package.json", "gate.mjs", "feature.ts");
  git("-c", "commit.gpgsign=false", "commit", "-qm", "declare consumer gates");
  fs.writeFileSync(
    path.join(cwd, PLAN),
    [
      "# Plan",
      planGroup(1, planTask(1, "src/own.test.ts", "own case")),
      planGroup(
        2,
        planTask(2, LATER.file, "gate assertion"),
        planTask(3, "src/done.test.ts", "done case", "x"),
      ),
    ].join("\n\n") + "\n",
  );
  const append = (...rows: object[]) =>
    fs.appendFileSync(
      path.join(cwd, STATUS),
      rows.map((row) => JSON.stringify(row) + "\n").join(""),
    );
  append(
    { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z", run: 1 },
    {
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      at: "2026-11-01T00:01:00Z",
      status: "DONE",
      attempt: 1,
      group: 1,
      ...verify,
    },
  );
  const run = (...args: string[]) => {
    const result = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
      cwd,
      env,
      encoding: "utf-8",
      timeout: tierTimeouts(true).testTimeout,
    });
    expect(result.error, result.stderr).toBeUndefined();
    expect(result.stdout, `CLI exit ${result.status}: ${result.stderr}`).not.toBe("");
    return { ...result, json: JSON.parse(result.stdout) };
  };
  const gate = () => {
    const result = run(
      "tests",
      "run",
      `--gate=${GATE}`,
      "--log=tmp/gate.log",
      `--artifact=${LOG}/build-group-gate-1-1.md`,
      "--fid=1-gate-rerun",
      `--file=${STATUS}`,
      "--workflow=build",
      `--step=${GROUP_STEP}`,
      "--attempt=1",
      "--changed-since=HEAD^",
      `--since-pass-of=${GROUP_STEP},${GROUP_STEP}-fix`,
    );
    expect(result.status, result.stderr).toBe(1);
  };
  /** The gate's last `test-run` row, as the engine wrote it. */
  const gateRow = () =>
    fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line))
      .filter((row) => row.type === "test-run" && row.step === GROUP_STEP)
      .at(-1);
  const next = () => {
    const result = run(
      "loops",
      "next",
      `--file=${STATUS}`,
      "--workflow=build",
      "--loop=verify",
      "--group=1",
      "--outbox=tmp",
      "--bkit=bkit",
    );
    expect(result.status, result.stderr).toBe(0);
    return result.json as { next: string; gateVerdict: string; pauseQuestion: string | null };
  };
  /** A pause answered by running the gate again. */
  const pauseForRerun = () => {
    const file = `${LOG}/build-decision-1-1.md`;
    fs.writeFileSync(path.join(cwd, file), "From: verify\nGroup: 1\n");
    const at = "2026-11-01T00:02:00Z";
    append(
      {
        type: "decision-answer",
        workflow: "build",
        at,
        file,
        q: 1,
        answer: "Try again",
        by: "rerun",
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-decision",
        at,
        status: "DONE",
        route: "retry",
        artifacts: [file],
      },
    );
  };
  gate();
  return { gate, gateRow, next, pauseForRerun };
}

it("a gate red only on a later group's tests goes on to that group", () => {
  const { gate, gateRow, next, pauseForRerun } = redGroupGate([LATER]);
  expect(gateRow()).toMatchObject({
    verdict: "FAIL",
    failedTests: [`${LATER.file} > ${LATER.name}`],
  });
  expect(next()).toMatchObject({ next: "continue", gateVerdict: "FAIL", pauseQuestion: null });

  // The same holds for the gate run again after a pause.
  pauseForRerun();
  gate();
  expect(next()).toMatchObject({ next: "continue", gateVerdict: "FAIL", pauseQuestion: null });
});

it("a gate also red on another test starts a fix round", () => {
  expect(redGroupGate([LATER]).next().next).toBe("continue");

  const others: FailingCase[] = [
    { file: "src/other.test.ts", name: "other case" },
    // The later group's test name in another file.
    { file: "src/other.test.ts", name: "gate assertion" },
    // Another test in the later group's file.
    { file: LATER.file, name: "another assertion" },
    // Named by this group's own task, and by a later task that is already ticked.
    { file: "src/own.test.ts", name: "own case" },
    { file: "src/done.test.ts", name: "done case" },
  ];
  for (const other of others)
    expect(redGroupGate([LATER, other]).next().next, `${other.file} ${other.name}`).toBe("fix");

  const unnamed = redGroupGate([]);
  expect(unnamed.gateRow()).toMatchObject({ verdict: "FAIL" });
  expect(unnamed.gateRow()).not.toHaveProperty("failedTests");
  expect(unnamed.next().next).toBe("fix");

  // Every listed name is the later task's, but the list is cut.
  const cut = redGroupGate(
    Array.from({ length: 101 }, (_, k) => ({
      file: LATER.file,
      name: `suite ${k} > gate assertion`,
    })),
  );
  expect(cut.gateRow()).toMatchObject({ failedTestsTruncated: true });
  expect(cut.next().next).toBe("fix");

  // A verify that is not clean still has gaps to fix.
  const gaps = redGroupGate([LATER], { verdict: "CONCERNS", failures: 1 });
  expect(gaps.next().next).toBe("fix");
});

it("a bare planned name that fits two failing tests starts a fix round", () => {
  const other = { file: LATER.file, name: "other suite > gate assertion" };
  const red = redGroupGate([LATER, other]);
  expect(red.gateRow()).toMatchObject({
    failedTests: [`${LATER.file} > ${LATER.name}`, `${LATER.file} > ${other.name}`],
  });
  expect(red.next()).toMatchObject({ next: "fix", gateVerdict: "FAIL" });
});
