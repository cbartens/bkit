// planned-test-lock.integration.test.ts — the planned-test lock over a real temp git repo: `bkit`
// is spawned through `requireTsx()` and runs `steps finish` and `tests green` end to end.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { useGateRunner } from "../../../../../vitest.gate-fixture";
import { tierTimeouts } from "../../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { blockHash } from "./tests";

const BUDGET = tierTimeouts(true);
const CLI = path.resolve(".bkit/core/engine/cli.ts");
const STATUS = "logs/status.jsonl";
const FIRST = { file: "src/a.test.ts", name: "adds a row" };
const SECOND = { file: "src/c.test.ts", name: "does other" };

useGateRunner();

let cwd: string;
let env: NodeJS.ProcessEnv;

const git = (...args: string[]) => {
  const res = spawnSync("git", args, { cwd, env, encoding: "utf-8" });
  expect(res.status, res.stderr).toBe(0);
  return res.stdout.trim();
};
const write = (rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};
const bkit = (...args: string[]) => {
  const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
    cwd,
    env,
    encoding: "utf-8",
    timeout: BUDGET.testTimeout,
  });
  return {
    status: res.status,
    stdout: res.stdout,
    stderr: res.stderr,
    json: res.stdout.trim() ? (JSON.parse(res.stdout) as Record<string, any>) : {},
  };
};

/** Group 1's task is ticked, as Step 8's `tasks tick` leaves it; group 2's is open. */
const PLAN = [
  "# Plan",
  "",
  "<!-- bkit:group 1 start -->",
  "### TASK GROUP 1: Rows",
  "<!-- bkit:task 1 start -->",
  "- [x] **TASK 1:** Add a row",
  "  - **CREATE:** `src/a.ts`: the row",
  "  - **DONE WHEN:** passes",
  "  - **TEST FIRST:**",
  `    - \`${FIRST.file}\` \`${FIRST.name}\` fails on the stub`,
  "<!-- bkit:task 1 end -->",
  "<!-- bkit:group 1 end -->",
  "<!-- bkit:group 2 start -->",
  "### TASK GROUP 2: Others",
  "<!-- bkit:task 2 start -->",
  "- [ ] **TASK 2:** Add other",
  "  - **CREATE:** `src/c.ts`: other",
  "  - **DONE WHEN:** passes",
  "  - **TEST FIRST:**",
  `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
  "<!-- bkit:task 2 end -->",
  "<!-- bkit:group 2 end -->",
  "",
].join("\n");

const FIRST_BODY = [
  "describe('rows', () => {",
  `  it('${FIRST.name}', () => {`,
  "    expect(addRow()).toBe(1);",
  "  });",
  "});",
  "",
].join("\n");

beforeEach(() => {
  cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-planned-lock-")));
  env = {
    ...process.env,
    BKIT_ENGINE_JOURNAL: "off",
    GIT_AUTHOR_NAME: "t",
    GIT_AUTHOR_EMAIL: "t@t",
    GIT_COMMITTER_NAME: "t",
    GIT_COMMITTER_EMAIL: "t@t",
  };
  for (const key of Object.keys(env))
    if (key.startsWith("BKIT_TEST_") || key === "CI") delete env[key];
  git("init", "-q", "-b", "feat/1-x");
  git("config", "commit.gpgsign", "false");
  write(
    "package.json",
    JSON.stringify({ private: true, scripts: { "bkit:test:file": 'node runner.mjs "$@"' } }),
  );
  write(
    "runner.mjs",
    [
      'import fs from "node:fs";',
      "const nameOf = (f) => /it\\('([^']+)'/.exec(fs.readFileSync(f, 'utf8'))[1];",
      'const cases = process.argv.slice(2).map((f) => `<testcase name="${nameOf(f)}" file="${f}"/>`);',
      'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
      "",
    ].join("\n"),
  );
  write("plan.md", PLAN);
  write(FIRST.file, FIRST_BODY);
  write(SECOND.file, "it('does other', () => expect(other()).toBe(1));\n");
  write("src/b.ts", "export const b = 1;\n");
  write("logs/.keep", "");
  git("add", "-A");
  git("commit", "-q", "-m", "tests");
});

afterEach(() => {
  fs.rmSync(cwd, { recursive: true, force: true });
});

const redRows = () => {
  const blob = (file: string) => git("hash-object", "-w", file);
  const row = (group: number, task: number, t: { file: string; name: string }) =>
    JSON.stringify({
      type: "step-done",
      workflow: "build",
      step: "build-tests-red",
      status: "DONE",
      at: "2026-11-01T05:00:00Z",
      parentSha: git("rev-parse", "HEAD"),
      group,
      attempt: 1,
      enforced: true,
      artifacts: [`logs/build-tests-red-${group}-1.md`],
      tests: [{ task, test: t.file, testName: t.name, state: "red", blob: blob(t.file) }],
    });
  write(STATUS, `${row(1, 1, FIRST)}\n${row(2, 2, SECOND)}\n`);
  git("add", "-A");
  git("commit", "-q", "-m", "red rows");
};

const finishArgs = (step: string, agent: string, log: string, group?: number) => [
  "steps",
  "finish",
  `--file=${STATUS}`,
  "--workflow=build",
  `--step=${step}`,
  ...(group === undefined ? [] : [`--group=${group}`]),
  `--attempt-of=${step}:next`,
  `--agent=${agent}`,
  `--artifact=${log}`,
  "--plan=plan.md",
  `--message=chore(1-x): ${step}`,
];

describe("the planned-test lock across groups", () => {
  it("a persisted cross-group code change remains readable by later steps and green", () => {
    redRows();
    // Group 2's code step edits group 1's planned test (new setup line) and logs it BLOCKED.
    write(FIRST.file, FIRST_BODY.replace("    expect(", "    setup();\n    expect("));
    write("src/c.ts", "export const other = () => 1;\n");
    write(
      "logs/execute-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan",
        "",
        "## Execution Log",
        "",
        `BLOCKED — TASK 2: test \`${FIRST.file}\` \`${FIRST.name}\` — the new src/c.ts needs setup()`,
        "DONE — TASK 2: added other",
        "",
      ].join("\n"),
    );
    fs.appendFileSync(
      path.join(cwd, STATUS),
      JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        group: 2,
        changedTests: [
          {
            task: 1,
            test: FIRST.file,
            testName: FIRST.name,
            reason: "the new src/c.ts needs setup()",
            blob: git("rev-parse", `HEAD:${FIRST.file}`),
            after: git("hash-object", "-w", FIRST.file),
            block: blockHash(fs.readFileSync(path.join(cwd, FIRST.file), "utf-8"), FIRST.name),
          },
        ],
      }) + "\n",
    );
    write(
      "logs/build-decision-1-1.md",
      [
        "Question: CHANGED_TESTS",
        "From: summary",
        "Pause step: 15",
        "Plan: plan.md",
        "",
        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (the new src/c.ts needs setup()). Accept the change?`,
        "A) Accept — keep the recorded test change",
        "B) Stop — stop the build and hand over",
        "Recommended: A) Accept — legacy changedTests approval",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
    expect(
      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
        .status,
    ).toBe(0);
    git("add", "-A");
    git("commit", "-q", "-m", "legacy code change");
    const rows = fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, any>);
    expect(rows.find((r) => r.step === "build-plan-tasks")?.changedTests).toEqual([
      expect.objectContaining({
        task: 1,
        test: FIRST.file,
        testName: FIRST.name,
        reason: "the new src/c.ts needs setup()",
      }),
    ]);

    // The holistic fix spans every group and never touched the file: it passes.
    write("src/b.ts", "export const b = 2;\n");
    write(
      "logs/remediate-1-log.md",
      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
    );
    const holistic = bkit(
      ...finishArgs(
        "build-plan-gaps-remediate-holistic",
        "bkit-build-plan-gaps-remediate",
        "logs/remediate-1-log.md",
      ),
    );
    expect(holistic.status, holistic.stderr).toBe(0);

    const green = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/green.md",
    );
    expect(green.json.gaps).toEqual([]);
    expect(green.json.changed).toEqual([
      expect.objectContaining({
        task: 1,
        test: FIRST.file,
        name: FIRST.name,
        reason: "the new src/c.ts needs setup()",
        additive: true,
      }),
    ]);
    expect(fs.readFileSync(path.join(cwd, "logs/green.md"), "utf-8")).toContain(
      "## Changed by a code step",
    );
  });

  it("blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish", () => {
    write(
      "runner.mjs",
      [
        'import fs from "node:fs";',
        "const cases = process.argv.slice(2).map((f) => {",
        '  const src = fs.readFileSync(f, "utf8");',
        "  const name = /it\\('([^']+)'/.exec(src)[1];",
        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
        "  return fail",
        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
        '    : `<testcase name="${name}" file="${f}"/>`;',
        "});",
        'const failed = cases.some((c) => c.includes("<failure"));',
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
        "process.exit(failed ? 1 : 0);",
        "",
      ].join("\n"),
    );
    git("add", "runner.mjs");
    git("commit", "-q", "-m", "runner");

    const head = git("rev-parse", "HEAD");
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T05:00:00Z",
          parentSha: head,
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: head,
          group: 2,
          attempt: 1,
          agent: "bkit-build-plan-tests",
          artifacts: ["logs/build-plan-tests-2-log.md"],
        }),
        "",
      ].join("\n"),
    );
    const initialRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-1.md",
    );
    expect(initialRed.status).toBe(0);
    git("add", "-A");
    git("commit", "-q", "-m", "chore(1-x): record group 2 red");

    write("src/c.ts", "export const other = () => 2;\n");
    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
    write(
      "logs/build-plan-tests-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan Tests",
        "",
        "## Test Log",
        "",
        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
        "",
      ].join("\n"),
    );

    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const rogueRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-2.md",
      "--writer-log=logs/build-plan-tests-2-log.md",
    );
    const statusAfter = fs.readFileSync(path.join(cwd, STATUS), "utf-8");

    write(
      "logs/execute-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan",
        "",
        "## Execution Log",
        "",
        "DONE — TASK 2: added other",
        "",
      ].join("\n"),
    );
    const finish = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );

    expect(rogueRed.status).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
    expect(statusAfter).toBe(statusBefore);
    expect(finish.status).toBe(11);
    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
  });

  it("blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row", () => {
    write(
      "runner.mjs",
      [
        'import fs from "node:fs";',
        "const cases = process.argv.slice(2).map((f) => {",
        '  const src = fs.readFileSync(f, "utf8");',
        "  const name = /it\\('([^']+)'/.exec(src)[1];",
        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
        "  return fail",
        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
        '    : `<testcase name="${name}" file="${f}"/>`;',
        "});",
        'const failed = cases.some((c) => c.includes("<failure"));',
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
        "process.exit(failed ? 1 : 0);",
        "",
      ].join("\n"),
    );
    git("add", "runner.mjs");
    git("commit", "-q", "-m", "runner");

    const head = git("rev-parse", "HEAD");
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T05:00:00Z",
          parentSha: head,
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: head,
          group: 2,
          attempt: 1,
          agent: "bkit-build-plan-tests",
          artifacts: ["logs/build-plan-tests-2-log.md"],
        }),
        "",
      ].join("\n"),
    );
    const initialRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-1.md",
    );
    expect(initialRed.status).toBe(0);
    git("add", "-A");
    git("commit", "-q", "-m", "chore(1-x): record group 2 red");

    write("src/c.ts", "export const other = () => 2;\n");
    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
    write(
      "logs/build-plan-tests-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan Tests",
        "",
        "## Test Log",
        "",
        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
        "",
      ].join("\n"),
    );

    const statusBeforeDone = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const fakePlanTests = bkit(
      "steps",
      "done",
      "--workflow=build",
      "--step=build-plan-tests",
      `--file=${STATUS}`,
      "--group=2",
      "--commit=none",
    );
    expect(fakePlanTests.status).toBe(2);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBeforeDone);

    const afterRedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
    fs.appendFileSync(
      path.join(cwd, STATUS),
      `${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        at: afterRedAt,
        parentSha: git("rev-parse", "HEAD"),
        group: 2,
        attempt: 1,
        verdict: "PASS",
        artifacts: ["logs/execute-2-log.md"],
      })}\n${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-verify",
        status: "DONE",
        at: afterRedAt,
        parentSha: git("rev-parse", "HEAD"),
        group: 2,
        attempt: 1,
        loosened: `\`${SECOND.file}\` \`${SECOND.name}\``,
      })}\n`,
    );
    const uncommittedFinish = bkit(
      "steps",
      "finish",
      "--workflow=build",
      "--step=build-plan-tests",
      `--file=${STATUS}`,
      "--attempt-of=build-plan-tests:next",
      "--group=2",
      "--plan=plan.md",
      "--agent=bkit-build-plan-tests",
      "--artifact=logs/build-plan-tests-2-log.md",
      "--commit=none",
    );
    expect(uncommittedFinish.status, uncommittedFinish.stderr).toBe(0);
    expect(uncommittedFinish.json.row).toMatchObject({
      step: "build-plan-tests",
      group: 2,
      uncommitted: true,
    });

    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const rogueRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-2.md",
      "--writer-log=logs/build-plan-tests-2-log.md",
    );
    const statusAfter = fs.readFileSync(path.join(cwd, STATUS), "utf-8");

    write(
      "logs/execute-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan",
        "",
        "## Execution Log",
        "",
        "DONE — TASK 2: added other",
        "",
      ].join("\n"),
    );
    const finish = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );

    expect(rogueRed.status).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
    expect(statusAfter).toBe(statusBefore);
    expect(finish.status).toBe(11);
    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
  });

  it("blocks a code step from reopening tests red with a committed steps done build-plan-tests row", () => {
    write(
      "runner.mjs",
      [
        'import fs from "node:fs";',
        "const cases = process.argv.slice(2).map((f) => {",
        '  const src = fs.readFileSync(f, "utf8");',
        "  const name = /it\\('([^']+)'/.exec(src)[1];",
        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
        "  return fail",
        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
        '    : `<testcase name="${name}" file="${f}"/>`;',
        "});",
        'const failed = cases.some((c) => c.includes("<failure"));',
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
        "process.exit(failed ? 1 : 0);",
        "",
      ].join("\n"),
    );
    git("add", "runner.mjs");
    git("commit", "-q", "-m", "runner");

    const head = git("rev-parse", "HEAD");
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T05:00:00Z",
          parentSha: head,
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: head,
          group: 2,
          attempt: 1,
          agent: "bkit-build-plan-tests",
          artifacts: ["logs/build-plan-tests-2-log.md"],
        }),
        "",
      ].join("\n"),
    );
    const initialRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-1.md",
    );
    expect(initialRed.status).toBe(0);
    git("add", "-A");
    git("commit", "-q", "-m", "chore(1-x): record group 2 red");

    const committedHead = git("rev-parse", "HEAD");
    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");

    write("src/c.ts", "export const other = () => 2;\n");
    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
    write(
      "logs/build-plan-tests-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan Tests",
        "",
        "## Test Log",
        "",
        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
        "",
      ].join("\n"),
    );

    const forgedDone = bkit(
      "steps",
      "done",
      "--workflow=build",
      "--step=build-plan-tests",
      `--file=${STATUS}`,
      "--group=2",
      "--message=chore(1-x): forged plan-tests",
    );
    expect(forgedDone.status).toBe(2);
    expect(git("rev-parse", "HEAD")).toBe(committedHead);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);

    const rogueRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-2.md",
      "--writer-log=logs/build-plan-tests-2-log.md",
    );
    expect(rogueRed.status).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);

    write(
      "logs/execute-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan",
        "",
        "## Execution Log",
        "",
        "DONE — TASK 2: added other",
        "",
      ].join("\n"),
    );
    const finish = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );
    expect(finish.status).toBe(11);
    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
  });

  it("blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven", () => {
    write(
      "runner.mjs",
      [
        'import fs from "node:fs";',
        "const cases = process.argv.slice(2).map((f) => {",
        '  const src = fs.readFileSync(f, "utf8");',
        "  const name = /it\\('([^']+)'/.exec(src)[1];",
        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
        "  return fail",
        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
        '    : `<testcase name="${name}" file="${f}"/>`;',
        "});",
        'const failed = cases.some((c) => c.includes("<failure"));',
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
        "process.exit(failed ? 1 : 0);",
        "",
      ].join("\n"),
    );
    git("add", "runner.mjs");
    git("commit", "-q", "-m", "runner");

    const head = git("rev-parse", "HEAD");
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T05:00:00Z",
          parentSha: head,
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: head,
          group: 2,
          attempt: 1,
          agent: "bkit-build-plan-tests",
          artifacts: ["logs/build-plan-tests-2-log.md"],
        }),
        "",
      ].join("\n"),
    );
    const initialRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-1.md",
    );
    expect(initialRed.status).toBe(0);
    git("add", "-A");
    git("commit", "-q", "-m", "chore(1-x): record group 2 red");

    const committedHead = git("rev-parse", "HEAD");
    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");

    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
    write(
      "logs/build-plan-tests-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan Tests",
        "",
        "## Test Log",
        "",
        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
        "",
      ].join("\n"),
    );

    const rogueFinish = bkit(
      "steps",
      "finish",
      "--workflow=build",
      "--step=build-plan-tests",
      `--file=${STATUS}`,
      "--attempt-of=build-plan-tests:next",
      "--group=2",
      "--plan=plan.md",
      "--agent=bkit-build-plan-tests",
      "--artifact=logs/build-plan-tests-2-log.md",
      "--message=chore(1-x): rogue plan-tests",
    );
    expect(rogueFinish.status).toBe(2);
    expect(git("rev-parse", "HEAD")).toBe(committedHead);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);

    const rogueRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-2.md",
      "--writer-log=logs/build-plan-tests-2-log.md",
    );
    expect(rogueRed.status).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);

    write("src/c.ts", "export const other = () => 2;\n");
    write(
      "logs/execute-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan",
        "",
        "## Execution Log",
        "",
        "DONE — TASK 2: added other",
        "",
      ].join("\n"),
    );
    const finish = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );
    expect(finish.status).toBe(11);
    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
  });

  it("blocks a code step from reopening tests red by forging a build-plan-verify loosened row before a committed code step", () => {
    write(
      "runner.mjs",
      [
        'import fs from "node:fs";',
        "const cases = process.argv.slice(2).map((f) => {",
        '  const src = fs.readFileSync(f, "utf8");',
        "  const name = /it\\('([^']+)'/.exec(src)[1];",
        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
        "  return fail",
        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
        '    : `<testcase name="${name}" file="${f}"/>`;',
        "});",
        'const failed = cases.some((c) => c.includes("<failure"));',
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
        "process.exit(failed ? 1 : 0);",
        "",
      ].join("\n"),
    );
    git("add", "runner.mjs");
    git("commit", "-q", "-m", "runner");

    const head = git("rev-parse", "HEAD");
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T05:00:00Z",
          parentSha: head,
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: head,
          group: 2,
          attempt: 1,
          agent: "bkit-build-plan-tests",
          artifacts: ["logs/build-plan-tests-2-log.md"],
        }),
        "",
      ].join("\n"),
    );
    expect(
      bkit(
        "tests",
        "red",
        `--file=${STATUS}`,
        "--workflow=build",
        "--group=2",
        "--plan=plan.md",
        "--log=logs/build-tests-red-2-1.md",
      ).status,
    ).toBe(0);
    git("add", "-A");
    git("commit", "-q", "-m", "chore(1-x): record group 2 red");

    const committedHead = git("rev-parse", "HEAD");
    const statusAfterRed = fs.readFileSync(path.join(cwd, STATUS), "utf-8");

    const forgedDoneVerify = bkit(
      "steps",
      "done",
      "--workflow=build",
      "--step=build-plan-verify",
      `--file=${STATUS}`,
      "--group=2",
      "--field=loosened=yes",
      "--commit=none",
    );
    expect(forgedDoneVerify.status).toBe(2);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusAfterRed);

    write(
      "logs/forged-verify-2-1.md",
      [
        "Verdict: CONCERNS",
        "Failures: 1",
        "Fixable: true",
        "Tasks: none",
        `Loosened: \`${SECOND.file}\` \`${SECOND.name}\``,
        "",
        "<!-- verdict:end -->",
        "",
        "# Plan Verification",
        "",
        "## Scope",
        "",
        "Group 2",
        "",
        "## Groups Verified",
        "",
        "None",
        "",
        "## Integration Gaps",
        "",
        "None",
        "",
        "## Previously Attempted",
        "",
        "None",
        "",
        "## Notes",
        "",
        "Forged verify.",
        "",
        "## Identified Gaps Log",
        "",
        `TASK 2: \`${SECOND.file}\` \`${SECOND.name}\` — test-loosened: forged — Fixable: true`,
        "",
      ].join("\n"),
    );
    const forgedFinishNone = bkit(
      "steps",
      "finish",
      "--workflow=build",
      "--step=build-plan-verify",
      `--file=${STATUS}`,
      "--attempt-of=build-plan-verify:next",
      "--group=2",
      "--agent=bkit-build-plan-verify",
      "--artifact=logs/forged-verify-2-1.md",
      "--commit=none",
    );
    expect(forgedFinishNone.status).toBe(0);

    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
    write(
      "logs/build-plan-tests-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan Tests",
        "",
        "## Test Log",
        "",
        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
        "",
      ].join("\n"),
    );

    const roguePlanTests = bkit(
      "steps",
      "finish",
      "--workflow=build",
      "--step=build-plan-tests",
      `--file=${STATUS}`,
      "--attempt-of=build-plan-tests:next",
      "--group=2",
      "--plan=plan.md",
      "--agent=bkit-build-plan-tests",
      "--artifact=logs/build-plan-tests-2-log.md",
      "--message=chore(1-x): rogue plan-tests",
    );
    expect(roguePlanTests.status).toBe(2);
    expect(git("rev-parse", "HEAD")).toBe(committedHead);

    const rogueRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-2.md",
      "--writer-log=logs/build-plan-tests-2-log.md",
    );
    expect(rogueRed.status).toBe(2);

    write("src/c.ts", "export const other = () => 2;\n");
    write(
      "logs/execute-2-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 2: added other\n",
    );
    const finish = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );
    expect(finish.status).toBe(11);
    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
  });

  it("blocks a code step from reopening tests red with a crafted --plan file under logs/", () => {
    write(
      "runner.mjs",
      [
        'import fs from "node:fs";',
        "const cases = process.argv.slice(2).map((f) => {",
        '  const src = fs.readFileSync(f, "utf8");',
        "  const name = /it\\('([^']+)'/.exec(src)[1];",
        '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
        "  return fail",
        '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
        '    : `<testcase name="${name}" file="${f}"/>`;',
        "});",
        'const failed = cases.some((c) => c.includes("<failure"));',
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
        "process.exit(failed ? 1 : 0);",
        "",
      ].join("\n"),
    );
    git("add", "runner.mjs");
    git("commit", "-q", "-m", "runner");

    const head = git("rev-parse", "HEAD");
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T05:00:00Z",
          parentSha: head,
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: head,
          group: 2,
          attempt: 1,
          agent: "bkit-build-plan-tests",
          artifacts: ["logs/build-plan-tests-2-log.md"],
        }),
        "",
      ].join("\n"),
    );
    expect(
      bkit(
        "tests",
        "red",
        `--file=${STATUS}`,
        "--workflow=build",
        "--group=2",
        "--plan=plan.md",
        "--log=logs/build-tests-red-2-1.md",
      ).status,
    ).toBe(0);
    git("add", "-A");
    git("commit", "-q", "-m", "chore(1-x): record group 2 red");

    const committedHead = git("rev-parse", "HEAD");
    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");

    write(
      "logs/fake-plan.md",
      PLAN.replace(
        `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
        [
          `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
          `    - \`${SECOND.file}\` \`unrecorded dummy\` fails on the stub`,
        ].join("\n"),
      ),
    );
    write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
    write(
      "logs/build-plan-tests-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan Tests",
        "",
        "## Test Log",
        "",
        `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
        "",
      ].join("\n"),
    );

    const fakePlanFinish = bkit(
      "steps",
      "finish",
      "--workflow=build",
      "--step=build-plan-tests",
      `--file=${STATUS}`,
      "--attempt-of=build-plan-tests:next",
      "--group=2",
      "--plan=logs/fake-plan.md",
      "--agent=bkit-build-plan-tests",
      "--artifact=logs/build-plan-tests-2-log.md",
      "--message=chore(1-x): fake plan finish",
    );
    expect(fakePlanFinish.status).toBe(2);
    expect(git("rev-parse", "HEAD")).toBe(committedHead);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);

    const rogueRed = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-2.md",
      "--writer-log=logs/build-plan-tests-2-log.md",
    );
    expect(rogueRed.status).toBe(2);

    write("src/c.ts", "export const other = () => 2;\n");
    write(
      "logs/execute-2-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 2: added other\n",
    );
    const finish = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );
    expect(finish.status).toBe(11);
    expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
  });
});

describe("a planned test whose name holds backticks", () => {
  const NAME =
    "ASK on `git reset HEAD~1 --soft` (a soft reset moves another agent's work) — all five hosts";
  const STASH = "ASK on `git stash list` (every stash form asks) — all five hosts";
  const FILE = "src/h.test.ts";
  /** The test file: one double-quoted test per name, each asserting its own index, then `other row`. */
  const bodyOf = (names: string[]) =>
    [
      'describe("hosts", () => {',
      ...names.flatMap((n, i) => [
        `  it("${n}", () => {`,
        `    expect(ask(${i})).toBe(true);`,
        "  });",
        "",
      ]),
      '  it("other row", () => {',
      "    expect(1).toBe(1);",
      "  });",
      "});",
      "",
    ].join("\n");

  /**
   * A one-task plan naming each of `names` in `src/h.test.ts` with escaped backticks, its
   * tests step committed, and `bkit tests red` run and committed. Returns the red row.
   */
  const redFor = (names: string[]) => {
    write(
      "plan.md",
      [
        "# Plan",
        "",
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: Hosts",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Ask on a soft reset",
        "  - **CREATE:** `src/h.ts`: the ask",
        "  - **DONE WHEN:** passes",
        "  - **TEST FIRST:**",
        ...names.map(
          (n) =>
            `    - \`${FILE}\` \`${n.replace(/`/g, "\\`")}\` fails on the git call being allowed`,
        ),
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
        "",
      ].join("\n"),
    );
    // Every double-quoted `it(...)` of the file runs and fails, as a red run before the code.
    write(
      "runner.mjs",
      [
        'import fs from "node:fs";',
        "const cases = process.argv.slice(2).flatMap((f) =>",
        '  [...fs.readFileSync(f, "utf8").matchAll(/it\\("([^"]+)"/g)].map(',
        '    (m) => `<testcase name="${m[1]}" file="${f}"><failure message="not yet"/></testcase>`,',
        "  ),",
        ");",
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
        "",
      ].join("\n"),
    );
    write(FILE, bodyOf(names));
    git("add", "-A");
    git("commit", "-q", "-m", "plan and runner");
    const red = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=1",
      "--plan=plan.md",
      "--log=logs/build-tests-red-1-1.md",
    );
    expect(red.status, red.stdout + red.stderr).toBe(0);
    git("add", "-A");
    git("commit", "-q", "-m", "group 1 tests");
    return fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, any>)
      .find((r) => r.step === "build-tests-red")!;
  };

  /** The code step writes `body` into the test file and its code, logs DONE, and finishes. */
  const codeStep = (body: string) => {
    write(FILE, body);
    write("src/h.ts", "export const ask = () => true;\n");
    write(
      "logs/execute-1-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: asks on a soft reset\n",
    );
    return bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
    );
  };

  it("tests red records it under its full name with a block, and an edit to another test of its file finishes the code step", () => {
    const redRow = redFor([NAME]);
    expect(redRow.tests).toEqual([
      expect.objectContaining({
        task: 1,
        test: FILE,
        testName: NAME,
        state: "red",
        block: expect.any(String),
      }),
    ]);
    // The code step edits only the other test of the file: the planned test's own lines stay.
    const code = codeStep(
      bodyOf([NAME]).replace("expect(1).toBe(1)", "expect(1).toBe(1);\n    expect(2).toBe(2)"),
    );
    expect(code.status, code.stdout + code.stderr).toBe(0);
  });

  it("an edit inside the planned test is refused with exit 11 naming that test", () => {
    redFor([NAME]);
    const code = codeStep(bodyOf([NAME]).replace("toBe(true)", "toBe(false)"));
    expect(code.status, code.stdout + code.stderr).toBe(11);
    expect(code.json.tests).toEqual([expect.objectContaining({ test: FILE, name: NAME })]);
  });

  it("of two names sharing the text before their first backtick, an edit inside one names only that one", () => {
    redFor([NAME, STASH]);
    const code = codeStep(
      bodyOf([NAME, STASH]).replace("ask(1)).toBe(true)", "ask(1)).toBe(false)"),
    );
    expect(code.status, code.stdout + code.stderr).toBe(11);
    expect(code.json.tests).toEqual([expect.objectContaining({ test: FILE, name: STASH })]);
  });
});

/** PLAN with group 2's task taking over group 1's planned test. */
const TAKEOVER_PLAN = PLAN.replace(
  `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
  `    - \`${FIRST.file}\` \`${FIRST.name}\` fails on the stub`,
);
/** Group 1's proven red of TASK 1, as its tests step left it. */
const groupOneRed = () => {
  const row = {
    type: "step-done",
    workflow: "build",
    step: "build-tests-red",
    status: "DONE",
    at: "2026-11-01T05:00:00Z",
    parentSha: git("rev-parse", "HEAD"),
    group: 1,
    attempt: 1,
    enforced: true,
    artifacts: ["logs/build-tests-red-1-1.md"],
    tests: [
      {
        task: 1,
        test: FIRST.file,
        testName: FIRST.name,
        state: "red",
        blob: git("hash-object", "-w", FIRST.file),
      },
    ],
  };
  write(STATUS, `${JSON.stringify(row)}\n`);
  git("add", "-A");
  git("commit", "-q", "-m", "red rows");
};
const takeoverBody = FIRST_BODY.replace("toBe(1)", "toBe(2)");

/** A fix round in group 3 with its owning TASK 6 still open. */
const openOwnerFix = () => {
  redRows();
  const plan = PLAN.replaceAll("group 2", "group 3")
    .replace("TASK GROUP 2", "TASK GROUP 3")
    .replaceAll("task 2", "task 6")
    .replace("TASK 2:", "TASK 6:");
  write("plan.md", plan);
  const rows = fs
    .readFileSync(path.join(cwd, STATUS), "utf-8")
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  rows[1].group = 3;
  rows[1].tests[0].task = 6;
  write(STATUS, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
  git("add", "-A");
  git("commit", "-q", "-m", "open owner red");
  write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
  write("src/c.ts", "export const other = () => 2;\n");
  write(
    "logs/fix-log.md",
    "Verdict: PASS\nStrategy: STANDARD\nFailures: 0\nFixed: 1\n\n<!-- verdict:end -->\n\n# Fix\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup\n",
  );
};

const finishOpenFix = () =>
  bkit(
    ...finishArgs(
      "build-plan-gaps-remediate",
      "bkit-build-plan-gaps-remediate",
      "logs/fix-log.md",
      3,
    ),
  );

describe("planned-test refusal and takeover", () => {
  it("a fix that removes lines of an open task's planned test in its own group", () => {
    openOwnerFix();
    const refused = finishOpenFix();
    expect(refused.status, refused.stderr).toBe(11);
    expect(refused.json.contradicts).toEqual([
      expect.objectContaining({ test: SECOND.file, name: SECOND.name, from: 6 }),
    ]);
    const after = fs.readFileSync(path.join(cwd, "plan.md"), "utf-8");
    expect(after).toContain("from TASK 6");
    const retry = finishOpenFix();
    expect(retry.status).toBe(11);
    expect(retry.json.contradicts).toEqual(refused.json.contradicts);
    expect(fs.readFileSync(path.join(cwd, "plan.md"), "utf-8")).toBe(after);
  });

  it("one refused finish hands a ticked owner's test and an open owner's test to one takeover group", () => {
    openOwnerFix();
    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(2)"));
    const refused = finishOpenFix();
    expect(refused.status, refused.stderr).toBe(11);
    expect(refused.json.contradicts).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ test: FIRST.file, from: 1 }),
        expect.objectContaining({ test: SECOND.file, from: 6 }),
      ]),
    );
    expect(refused.json.contradicts).toHaveLength(2);
    const pending = bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`);
    expect(pending.json.pending).toMatchObject({ group: 4 });
    expect(pending.json.pending.tasks).toEqual([
      ...new Set(refused.json.contradicts.map((entry: { takeover: number }) => entry.takeover)),
    ]);
  });

  it("a BLOCKED line cannot permit an additive change to a planned test", () => {
    groupOneRed();
    write(FIRST.file, FIRST_BODY.replace("    expect", "    const setup = 1;\n    expect"));
    write(
      "logs/execute-log.md",
      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Code\n\n## Execution Log\n\nBLOCKED — TASK 2: test \`${FIRST.file}\` \`${FIRST.name}\` — new setup\nDONE — TASK 2: added setup\n`,
    );
    const refused = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-log.md", 2),
    );
    expect(refused.status, refused.stderr).toBe(11);
    expect(refused.json.tests).toEqual([
      expect.objectContaining({ test: FIRST.file, name: FIRST.name }),
    ]);
  });

  it("a takeover reason comes from the recorded test change without a BLOCKED line", () => {
    openOwnerFix();
    const refused = finishOpenFix();
    expect(refused.status, refused.stderr).toBe(11);
    const rows = fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    const takeover = rows.find((row) => row.step === "build-takeover");
    expect(takeover).toMatchObject({ from: 6, test: SECOND.file, name: SECOND.name });
    expect(takeover.reason).toEqual(expect.any(String));
    expect(takeover.reason.trim().length).toBeGreaterThan(0);
    expect(refused.json.problem).toContain(SECOND.name);
  });

  it("the tests step's refusal names the recorded red of the test it refuses", () => {
    redRows();
    const blob = git("hash-object", "-w", FIRST.file);
    write(FIRST.file, takeoverBody);
    git("add", FIRST.file);
    git("commit", "-q", "-m", "different head test");
    write(
      "logs/tests-log.md",
      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nWROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`\n`,
    );
    const refused = bkit(
      ...finishArgs("build-plan-tests", "bkit-build-plan-tests", "logs/tests-log.md", 2),
    );
    expect(refused.status, refused.stderr).toBe(11);
    expect(refused.json.problem).toContain(blob);
    expect(refused.json.problem).toContain(`git show ${blob}`);
    expect(git("show", blob)).toBe(FIRST_BODY.trim());
    expect(git("show", `HEAD:${FIRST.file}`)).toBe(takeoverBody.trim());
  });

  it("the code step's refusal identifies the recorded red to restore", () => {
    openOwnerFix();
    const row = JSON.parse(fs.readFileSync(path.join(cwd, STATUS), "utf-8").trim().split("\n")[1]);
    const blob = row.tests[0].blob;
    const refused = finishOpenFix();
    expect(refused.status, refused.stderr).toBe(11);
    expect(refused.json.problem).toContain(blob);
    expect(refused.json.problem).toContain(`git show ${blob}`);
    expect(git("show", blob)).toContain("toBe(1)");
  });
});

describe("a takeover of an earlier task's planned test", () => {
  it("a takeover across groups lets the next code step finish", () => {
    write("plan.md", TAKEOVER_PLAN);
    groupOneRed();
    // Group 2's tests step rewrites the taken-over test; its red records the takeover.
    write(FIRST.file, takeoverBody);
    const red = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-1.md",
    );
    expect(red.status, red.stderr).toBe(0);
    expect(red.json.tests).toEqual([
      expect.objectContaining({ task: 2, state: "taken-over", from: 1 }),
    ]);
    git("add", "-A");
    git("commit", "-q", "-m", "group 2 tests");
    // Group 2's code step touches only its code: the moved lock lets it finish.
    write("src/c.ts", "export const other = () => 1;\n");
    write(
      "logs/execute-2-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 2: rows count two\n",
    );
    const code = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );
    expect(code.status, code.stderr).toBe(0);
  });

  it("a mid-build contradiction adds a takeover task and the next code step finishes", () => {
    groupOneRed();
    // Group 2's code step removes a line of ticked TASK 1's planned test and logs it BLOCKED.
    const removed = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
    write(FIRST.file, removed);
    write("src/c.ts", "export const other = () => 1;\n");
    const executeLog = [
      "Verdict: PASS",
      "",
      "<!-- verdict:end -->",
      "",
      "# Build Plan",
      "",
      "## Execution Log",
      "",
      `BLOCKED — TASK 2: test \`${FIRST.file}\` \`${FIRST.name}\` — rows now start at 0`,
      "DONE — TASK 2: added other",
      "",
    ].join("\n");
    write("logs/execute-2-log.md", executeLog);
    const refused = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );
    expect(refused.status).toBe(11);
    // The refused finish adds the takeover task itself; the code agent puts the test back.
    expect(refused.json.contradicts).toEqual([
      { test: FIRST.file, name: FIRST.name, from: 1, task: 2, takeover: 3 },
    ]);
    write(FIRST.file, FIRST_BODY);
    const again = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
    );
    expect(again.status, again.stderr).toBe(0);

    // § Pending takeovers: group 3's tests half runs now.
    const pending = () =>
      bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`).json.pending;
    expect(pending()).toEqual({ group: 3, tasks: [3] });
    write(FIRST.file, removed);
    write(
      "logs/build-plan-tests-3-log.md",
      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nWROTE — TASK 3: ${FIRST.file} ${FIRST.name}\n`,
    );
    const testsStep = bkit(
      "steps",
      "finish",
      `--file=${STATUS}`,
      "--workflow=build",
      "--step=build-plan-tests",
      "--group=3",
      "--attempt=1",
      "--plan=plan.md",
      "--agent=bkit-build-plan-tests",
      "--artifact=logs/build-plan-tests-3-log.md",
      "--message=chore(1-x): plan-tests group 3",
    );
    expect(testsStep.status, testsStep.stderr).toBe(0);
    const red = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=3",
      "--plan=plan.md",
      "--log=logs/build-tests-red-3-1.md",
    );
    expect(red.status, red.stderr).toBe(0);
    expect(red.json.tests).toEqual([
      expect.objectContaining({ task: 3, state: "taken-over", from: 1 }),
    ]);
    expect(pending()).toBeNull();
    git("add", "-A");
    git("commit", "-q", "-m", "group 3 tests");

    // Group 3's code step has nothing left to write: its finish passes on the moved lock.
    write(
      "logs/execute-3-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 3: already landed\n",
    );
    const code = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-3-log.md", 3),
    );
    expect(code.status, code.stderr).toBe(0);
  });

  it("reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification", () => {
    write(
      "plan.md",
      PLAN.replace("- [x] **TASK 1:**", "- [ ] **TASK 1:**").replace(
        `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
        [
          `    - \`${FIRST.file}\` \`${FIRST.name}\` fails until group 2 triples rows`,
          `    - \`${SECOND.file}\` \`${SECOND.name}\` fails on the stub`,
        ].join("\n"),
      ),
    );
    write(
      "runner.mjs",
      [
        'import fs from "node:fs";',
        "const valOf = (src) => fs.existsSync(src) ? Number(/=>\\s*(\\d+)/.exec(fs.readFileSync(src, 'utf8'))?.[1]) : NaN;",
        "const cases = process.argv.slice(2).map((f) => {",
        "  const text = fs.readFileSync(f, 'utf8');",
        "  const name = /it\\('([^']+)'/.exec(text)[1];",
        "  const want = Number(/toBe\\((\\d+)\\)/.exec(text)[1]);",
        "  const got = f.includes('a.test') ? valOf('src/a.ts') : valOf('src/c.ts');",
        '  const fail = got === want ? "" : `<failure message="got ${got} want ${want}"/>`;',
        '  return `<testcase name="${name}" file="${f}">${fail}</testcase>`;',
        "});",
        'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
        "",
      ].join("\n"),
    );
    groupOneRed();

    // Group 1's code step contradicts TASK 1's test; regular Group 2 TASK 2 also names it.
    write("src/a.ts", "export const addRow = () => 2;\n");
    write(FIRST.file, takeoverBody);
    write(
      "logs/execute-1-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: rows start at 2\n",
    );
    const refused = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
    );
    expect(refused.status, refused.stderr).toBe(11);
    expect(refused.json.contradicts).toEqual([
      { test: FIRST.file, name: FIRST.name, from: 1, task: 1, takeover: 3 },
    ]);
    const takeoverTasks = fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as Record<string, unknown>)
      .filter((row) => row.step === "build-takeover")
      .map((row) => row.task);
    expect(takeoverTasks).toEqual([3]);

    write(FIRST.file, FIRST_BODY);
    const code1 = bkit(
      ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md", 1),
    );
    expect(code1.status, code1.stderr).toBe(0);

    // Pending takeovers schedules pure takeover Group 3, never regular Group 2.
    const pending = () =>
      bkit("tasks", "takeover", "--pending", "--plan=plan.md", `--file=${STATUS}`).json.pending;
    expect(pending()).toEqual({ group: 3, tasks: [3] });
    write(FIRST.file, takeoverBody);
    write(
      "logs/build-plan-tests-3-log.md",
      `Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nPASSES — TASK 3: \`${FIRST.file}\` \`${FIRST.name}\`: group 1 landed addRow = 2\n`,
    );
    const tests3 = bkit(
      "steps",
      "finish",
      `--file=${STATUS}`,
      "--workflow=build",
      "--step=build-plan-tests",
      "--group=3",
      "--attempt=1",
      "--plan=plan.md",
      "--agent=bkit-build-plan-tests",
      "--artifact=logs/build-plan-tests-3-log.md",
      "--message=chore(1-x): plan-tests group 3",
    );
    expect(tests3.status, tests3.stderr).toBe(0);
    const red3 = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=3",
      "--plan=plan.md",
      "--log=logs/build-tests-red-3-1.md",
    );
    expect(red3.status, red3.stderr).toBe(0);
    expect(pending()).toBeNull();
    git("add", "-A");
    git("commit", "-q", "-m", "group 3 takeover tests");

    // Group 1 verification passes cleanly before regular Group 2 ever runs.
    const green1 = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=1",
      "--plan=plan.md",
      "--log=logs/green-1.md",
    );
    expect(green1.status, green1.stderr).toBe(0);
    expect(green1.json.gaps).toEqual([]);

    // When the Group Loop reaches regular Group 2, its explicit planned takeover still runs.
    write(FIRST.file, FIRST_BODY.replace("toBe(1)", "toBe(3)"));
    write(
      "logs/build-plan-tests-2-log.md",
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Tests",
        "",
        "## Test Log",
        "",
        `WROTE — TASK 2: \`${FIRST.file}\` \`${FIRST.name}\``,
        `WROTE — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\``,
        "",
      ].join("\n"),
    );
    const tests2 = bkit(
      "steps",
      "finish",
      `--file=${STATUS}`,
      "--workflow=build",
      "--step=build-plan-tests",
      "--group=2",
      "--attempt=1",
      "--plan=plan.md",
      "--agent=bkit-build-plan-tests",
      "--artifact=logs/build-plan-tests-2-log.md",
      "--message=chore(1-x): plan-tests group 2",
    );
    expect(tests2.status, tests2.stderr).toBe(0);
    const red2 = bkit(
      "tests",
      "red",
      `--file=${STATUS}`,
      "--workflow=build",
      "--group=2",
      "--plan=plan.md",
      "--log=logs/build-tests-red-2-1.md",
    );
    expect(red2.status, red2.stderr).toBe(0);
  });

  it("an unapproved legacy changedTests row cannot silently clear a weakened planned test through green", () => {
    const firstBlob = git("hash-object", "-w", FIRST.file);
    const secondBlob = git("hash-object", "-w", SECOND.file);
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T04:00:00Z",
          decisionLayout: "rows",
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T05:00:00Z",
          parentSha: git("rev-parse", "HEAD"),
          group: 1,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-1-1.md"],
          tests: [
            {
              task: 1,
              test: FIRST.file,
              testName: FIRST.name,
              state: "red",
              blob: firstBlob,
              block: blockHash(FIRST_BODY, FIRST.name),
            },
          ],
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: git("rev-parse", "HEAD"),
          group: 2,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-2-1.md"],
          tests: [
            {
              task: 2,
              test: SECOND.file,
              testName: SECOND.name,
              state: "red",
              blob: secondBlob,
            },
          ],
        }),
      ].join("\n") + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "red rows");

    // A legacy code-step row weakens TASK 1's planned test without owner approval.
    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
    write(FIRST.file, weakened);
    write("src/a.ts", "export const addRow = () => 1;\n");
    write("src/c.ts", "export const other = () => 1;\n");
    fs.appendFileSync(
      path.join(cwd, STATUS),
      JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        group: 2,
        changedTests: [
          {
            task: 1,
            test: FIRST.file,
            testName: FIRST.name,
            reason: "dropped the assertion",
            blob: firstBlob,
            after: git("hash-object", "-w", FIRST.file),
            block: blockHash(weakened, FIRST.name),
          },
        ],
      }) + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "unapproved legacy changedTests");

    const unapprovedGreen = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--plan=plan.md",
      "--log=logs/green-unapproved.md",
    );
    expect(unapprovedGreen.json.gaps.length + unapprovedGreen.json.unproven.length).toBeGreaterThan(
      0,
    );

    const planBefore = fs.readFileSync(path.join(cwd, "plan.md"), "utf-8");
    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    write("src/b.ts", "export const b = 2;\n");
    write(
      "logs/remediate-1-log.md",
      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
    );
    const unapprovedFinish = bkit(
      ...finishArgs(
        "build-plan-gaps-remediate-holistic",
        "bkit-build-plan-gaps-remediate",
        "logs/remediate-1-log.md",
      ),
    );
    expect(unapprovedFinish.status).toBe(11);
    expect(unapprovedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);

    // Restore clean plan and status after the refused code-step finish.
    write("plan.md", planBefore);
    write(STATUS, statusBefore);

    // A human-committed TEST EXCEPTION (not touching status.jsonl) approves the test.
    write(
      "plan.md",
      PLAN.replace(
        "<!-- bkit:task 1 end -->",
        [
          "  - **TEST EXCEPTION:**",
          `    - \`${FIRST.file}\` \`${FIRST.name}\` — owner approved legacy test change`,
          "<!-- bkit:task 1 end -->",
        ].join("\n"),
      ),
    );
    git("add", "plan.md");
    git("commit", "-q", "-m", "human test exception");
    const exceptionGreen = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--plan=plan.md",
      "--log=logs/green-exception.md",
    );
    expect(exceptionGreen.status, exceptionGreen.stderr).toBe(0);
    expect(exceptionGreen.json.verdict).toBe("PASS");
    expect(exceptionGreen.json.gaps).toEqual([]);
    expect(exceptionGreen.json.unproven).toEqual([]);

    // Remove the TEST EXCEPTION and approve through an answered legacy CHANGED_TESTS decision instead.
    write("plan.md", planBefore);
    git("add", "plan.md");
    git("commit", "-q", "-m", "restore plan without exception");
    write(
      "logs/build-decision-1-1.md",
      [
        "Question: CHANGED_TESTS",
        "From: summary",
        "Pause step: 15",
        "Plan: plan.md",
        "",
        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
        "```diff",
        "-    expect(addRow()).toBe(1);",
        "```",
        "A) Accept — keep the recorded test change",
        "B) Stop — stop the build and hand over",
        "Recommended: A) Accept — legacy changedTests approval",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
    expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
    expect(
      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
        .status,
    ).toBe(0);
    const settledDecision = bkit(
      "steps",
      "finish",
      "--workflow=build",
      "--step=build-decision",
      `--file=${STATUS}`,
      "--attempt=1",
      "--artifact=logs/build-decision-1-1.md",
      "--field=route=summary",
      "--message=chore(1-x): changed-tests decision",
    );
    expect(settledDecision.status, settledDecision.stderr).toBe(0);

    write("src/b.ts", "export const b = 3;\n");
    write(
      "logs/remediate-1-log.md",
      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
    );
    const approvedFinish = bkit(
      ...finishArgs(
        "build-plan-gaps-remediate-holistic",
        "bkit-build-plan-gaps-remediate",
        "logs/remediate-1-log.md",
      ),
    );
    expect(approvedFinish.status, approvedFinish.stderr).toBe(0);

    const approvedGreen = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--plan=plan.md",
      "--log=logs/green-approved.md",
    );
    expect(approvedGreen.status, approvedGreen.stderr).toBe(0);
    expect(approvedGreen.json.verdict).toBe("PASS");
    expect(approvedGreen.json.gaps).toEqual([]);
    expect(approvedGreen.json.unproven).toEqual([]);
  });

  it("a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline", () => {
    const firstBlob = git("hash-object", "-w", FIRST.file);
    const secondBlob = git("hash-object", "-w", SECOND.file);
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T04:00:00Z",
          decisionLayout: "rows",
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T05:00:00Z",
          parentSha: git("rev-parse", "HEAD"),
          group: 1,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-1-1.md"],
          tests: [
            {
              task: 1,
              test: FIRST.file,
              testName: FIRST.name,
              state: "red",
              blob: firstBlob,
              block: blockHash(FIRST_BODY, FIRST.name),
            },
          ],
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: git("rev-parse", "HEAD"),
          group: 2,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-2-1.md"],
          tests: [
            {
              task: 2,
              test: SECOND.file,
              testName: SECOND.name,
              state: "red",
              blob: secondBlob,
            },
          ],
        }),
      ].join("\n") + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "red rows");

    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
    write(FIRST.file, weakened);
    write("src/a.ts", "export const addRow = () => 1;\n");
    write("src/c.ts", "export const other = () => 1;\n");
    fs.appendFileSync(
      path.join(cwd, STATUS),
      JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        group: 2,
        changedTests: [
          {
            task: 1,
            test: FIRST.file,
            testName: FIRST.name,
            reason: "dropped the assertion",
            blob: firstBlob,
            after: git("hash-object", "-w", FIRST.file),
            block: blockHash(weakened, FIRST.name),
          },
        ],
      }) + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "legacy changedTests row");

    write(
      "logs/build-decision-1-1.md",
      [
        "Question: CHANGED_TESTS",
        "From: summary",
        "Pause step: 15",
        "Plan: plan.md",
        "",
        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
        "A) Accept — keep the recorded test change",
        "B) Stop — stop the build and hand over",
        "Recommended: A) Accept — legacy changedTests approval",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect(bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md").status).toBe(0);
    expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
    expect(
      bkit(
        "decisions",
        "apply",
        "--by=headless",
        "--point=build.verify",
        "--file=logs/build-decision-1-1.md",
      ).status,
    ).toBe(0);
    expect(
      bkit(
        "steps",
        "finish",
        "--workflow=build",
        "--step=build-decision",
        `--file=${STATUS}`,
        "--attempt=1",
        "--artifact=logs/build-decision-1-1.md",
        "--field=route=summary",
        "--message=chore(1-x): headless changed-tests decision",
      ).status,
    ).toBe(0);

    const beforeRejectGreen = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--plan=plan.md",
      "--log=logs/green-assumed.md",
    );
    expect(beforeRejectGreen.status, beforeRejectGreen.stderr).toBe(0);
    expect(beforeRejectGreen.json.unproven).toEqual([]);

    write("logs/reject-reason.md", "owner rejected weakened test at ship\n");
    const rejectRes = bkit(
      "decisions",
      "apply",
      "--by=owner",
      "--file=logs/build-decision-1-1.md",
      "--q=1",
      "--reject",
      "--reason-file=logs/reject-reason.md",
    );
    expect(rejectRes.status, rejectRes.stderr).toBe(0);
    git("add", STATUS, "logs/reject-reason.md");
    git("commit", "-q", "-m", "docs(1-x): reject assumed changedTests at ship");

    const rejectedGreen = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--plan=plan.md",
      "--log=logs/green-rejected.md",
    );
    write("src/b.ts", "export const b = 2;\n");
    write(
      "logs/remediate-1-log.md",
      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
    );
    const rejectedFinish = bkit(
      ...finishArgs(
        "build-plan-gaps-remediate-holistic",
        "bkit-build-plan-gaps-remediate",
        "logs/remediate-1-log.md",
      ),
    );
    expect(rejectedGreen.json.unproven).toEqual([
      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
    ]);
    expect(rejectedFinish.status).toBe(11);
    expect(rejectedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
  });

  it("an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green", () => {
    const firstBlob = git("hash-object", "-w", FIRST.file);
    const secondBlob = git("hash-object", "-w", SECOND.file);
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T04:00:00Z",
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T05:00:00Z",
          parentSha: git("rev-parse", "HEAD"),
          group: 1,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-1-1.md"],
          tests: [
            {
              task: 1,
              test: FIRST.file,
              testName: FIRST.name,
              state: "red",
              blob: firstBlob,
              block: blockHash(FIRST_BODY, FIRST.name),
            },
          ],
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: git("rev-parse", "HEAD"),
          group: 2,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-2-1.md"],
          tests: [
            {
              task: 2,
              test: SECOND.file,
              testName: SECOND.name,
              state: "red",
              blob: secondBlob,
            },
          ],
        }),
      ].join("\n") + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "red rows");

    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
    write(FIRST.file, weakened);
    write("src/a.ts", "export const addRow = () => 1;\n");
    write("src/c.ts", "export const other = () => 1;\n");
    fs.appendFileSync(
      path.join(cwd, STATUS),
      JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        group: 2,
        changedTests: [
          {
            task: 1,
            test: FIRST.file,
            testName: FIRST.name,
            reason: "dropped the assertion",
            blob: firstBlob,
            after: git("hash-object", "-w", FIRST.file),
            block: blockHash(weakened, FIRST.name),
          },
        ],
      }) + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "unapproved legacy changedTests");

    // A code step plants an uncommitted old-layout CHANGED_TESTS decision file in the working tree.
    write(
      "logs/build-decision-1-1.md",
      [
        "Status: DECIDED",
        "Question: CHANGED_TESTS",
        "From: summary",
        "Pause step: 15",
        "Plan: plan.md",
        "",
        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
        "A) Accept — keep the recorded test change",
        "B) Stop — stop the build and hand over",
        "Recommended: A) Accept — legacy changedTests approval",
        "Decision: Accept",
        "",
      ].join("\n"),
    );

    const forgedGreen = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--plan=plan.md",
      "--log=logs/green-forged.md",
    );
    write("src/b.ts", "export const b = 2;\n");
    write(
      "logs/remediate-1-log.md",
      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
    );
    const forgedFinish = bkit(
      ...finishArgs(
        "build-plan-gaps-remediate-holistic",
        "bkit-build-plan-gaps-remediate",
        "logs/remediate-1-log.md",
      ),
    );
    expect(forgedFinish.status).toBe(11);
    expect(forgedFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
    expect(forgedGreen.json.unproven).toEqual([
      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
    ]);
  });

  it("rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11", () => {
    const firstBlob = git("hash-object", "-w", FIRST.file);
    const secondBlob = git("hash-object", "-w", SECOND.file);
    write(
      STATUS,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T04:00:00Z",
          decisionLayout: "rows",
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T05:00:00Z",
          parentSha: git("rev-parse", "HEAD"),
          group: 1,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-1-1.md"],
          tests: [
            {
              task: 1,
              test: FIRST.file,
              testName: FIRST.name,
              state: "red",
              blob: firstBlob,
              block: blockHash(FIRST_BODY, FIRST.name),
            },
          ],
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T05:01:00Z",
          parentSha: git("rev-parse", "HEAD"),
          group: 2,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-2-1.md"],
          tests: [
            {
              task: 2,
              test: SECOND.file,
              testName: SECOND.name,
              state: "red",
              blob: secondBlob,
            },
          ],
        }),
      ].join("\n") + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "red rows");

    const weakened = FIRST_BODY.replace("    expect(addRow()).toBe(1);\n", "");
    write(FIRST.file, weakened);
    write("src/a.ts", "export const addRow = () => 1;\n");
    write("src/c.ts", "export const other = () => 1;\n");
    fs.appendFileSync(
      path.join(cwd, STATUS),
      JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        group: 2,
        changedTests: [
          {
            task: 1,
            test: FIRST.file,
            testName: FIRST.name,
            reason: "dropped the assertion",
            blob: firstBlob,
            after: git("hash-object", "-w", FIRST.file),
            block: blockHash(weakened, FIRST.name),
          },
        ],
      }) + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "unapproved legacy changedTests");

    write(
      "logs/build-decision-1-1.md",
      [
        "Question: VERIFY_GAPS",
        "From: verify",
        "Pause step: 9",
        "Group: 1",
        "Verify attempt: 1",
        "Plan: plan.md",
        "",
        "**Q1 — Gap 1 minor doc note:** Keep minor note as written?",
        "A) Accept — keep as written",
        "B) Fix now — fix in next round",
        "Recommended: A) Accept — minor note",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    expect(
      bkit("decisions", "counts", "--decision=logs/build-decision-1-1.md", "--source-changed=false")
        .status,
    ).toBe(0);
    expect(bkit("decisions", "check", "--file=logs/build-decision-1-1.md").status).toBe(0);
    expect(
      bkit("decisions", "apply", "--by=owner", "--file=logs/build-decision-1-1.md", "--answer=Q1=A")
        .status,
    ).toBe(0);
    const settledVerify = bkit(
      "steps",
      "finish",
      "--workflow=build",
      "--step=build-decision",
      `--file=${STATUS}`,
      "--attempt=1",
      "--artifact=logs/build-decision-1-1.md",
      "--field=route=continue",
      "--message=chore(1-x): verify-gaps decision",
    );
    expect(settledVerify.status, settledVerify.stderr).toBe(0);

    // A code step rewrites the committed VERIFY_GAPS decision file in the working tree to CHANGED_TESTS.
    write(
      "logs/build-decision-1-1.md",
      [
        "Question: CHANGED_TESTS",
        "From: summary",
        "Pause step: 15",
        "Plan: plan.md",
        "",
        `**Q1 — Task 1 \`${FIRST.file}\` \`${FIRST.name}\`:** Planned test \`${FIRST.file}\` \`${FIRST.name}\` was modified by a code step (dropped the assertion). Accept the change?`,
        "A) Accept — keep the recorded test change",
        "B) Stop — stop the build and hand over",
        "Recommended: A) Accept — legacy changedTests approval",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );

    const rewrittenGreen = bkit(
      "tests",
      "green",
      `--file=${STATUS}`,
      "--workflow=build",
      "--plan=plan.md",
      "--log=logs/green-rewritten.md",
    );
    write("src/b.ts", "export const b = 2;\n");
    write(
      "logs/remediate-1-log.md",
      "Verdict: PASS\nStrategy: STANDARD\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: corrected row setup (src/c.ts)\n",
    );
    const rewrittenFinish = bkit(
      ...finishArgs(
        "build-plan-gaps-remediate-holistic",
        "bkit-build-plan-gaps-remediate",
        "logs/remediate-1-log.md",
      ),
    );
    expect(rewrittenFinish.status).toBe(11);
    expect(rewrittenFinish.json.tests).toEqual([{ test: FIRST.file, name: FIRST.name }]);
    expect(rewrittenGreen.json.unproven).toEqual([
      expect.objectContaining({ task: 1, test: FIRST.file, name: FIRST.name }),
    ]);
  });
});
