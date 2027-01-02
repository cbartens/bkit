import { spawnSync } from "node:child_process";
import * as childProcess from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from "vitest";

import { appendFrictionRow, frictionRow } from "../../ledgers/journal";
import { DEFERRAL_WRITERS, KIND_WRITERS } from "../../ledgers/telemetry";
import { parseText } from "../../shared/text";
import { clampLogPath } from "../../ledgers/clamp-log";
import { runCommand } from "../lib";
import { COMMANDS } from "../registry";
import { newRecord, readRecord, writeRecord } from "./ledgers";
import { appendRecord, clampFile } from "./context";
import {
  EXIT_INVALID,
  EXIT_SOURCE_TOUCHED,
  EXIT_TESTS_TOUCHED,
  ROW_FIELDS,
  TEST_RUN_STEPS,
  generateFailure,
  headerDeclaration,
  placeholderLines,
  promptHeader,
  promptVerdicts,
  readHeader,
  stepsCommand,
} from "./steps";
import { blockHash, runPlanPath } from "./tests";
import { preparePlanTick } from "./tasks";

vi.mock("node:child_process", { spy: true });
const originalChildProcess =
  await vi.importActual<typeof import("node:child_process")>("node:child_process");

/** A scratch root the engine's package-root lookup answers with, or null for the real one. */
const pkgRootOverride = vi.hoisted(() => ({ dir: null as string | null }));
/** When set, forces `readAntigravityContextSize` to throw for fail-open step tests. */
const agySizeThrow = vi.hoisted(() => ({ message: null as string | null }));
vi.mock("../../shared/chats", async (importOriginal) => {
  const actual = await importOriginal<
    typeof import("../../shared/chats") & {
      readAntigravityContextSize?: (...args: unknown[]) => unknown;
    }
  >();
  const readAntigravityContextSize = (...args: unknown[]) => {
    if (agySizeThrow.message !== null) throw new Error(agySizeThrow.message);
    return actual.readAntigravityContextSize?.(...args);
  };
  return { ...actual, readAntigravityContextSize };
});
vi.mock("node:fs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:fs")>();
  const readFileSync = vi.fn(actual.readFileSync);
  return { ...actual, readFileSync, default: { ...actual, readFileSync } };
});
vi.mock("node:url", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:url")>();
  const fileURLToPath = (u: string | URL, o?: { windows?: boolean }) => {
    const s = String(u);
    if (pkgRootOverride.dir !== null && /\/shared\/package-roots\.(ts|js)$/.test(s))
      return `${pkgRootOverride.dir}/.bkit/core/engine/shared/package-roots.ts`;
    return actual.fileURLToPath(u, o);
  };
  return { ...actual, fileURLToPath, default: { ...actual, fileURLToPath } };
});

const REPO_ROOT = path.resolve(__dirname, "../../../../..");

function assertDecisionPreparationRefused(
  cwd: string,
  escaped: string,
  target: string,
  error: string,
) {
  expect(error).toContain("unknown flag --decision");
  expect(() =>
    preparePlanTick({ cwd, planArg: "plan.md", group: 1, decisionArg: escaped }),
  ).toThrowError(expect.objectContaining({ code: 2 }));
  const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
  expect(reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target)).toEqual(
    [],
  );
}

async function finishContainmentMatrix() {
  for (const step of ["build-plan-verify", "build-plan-verify-holistic"]) {
    const cwd = repo();
    const outside = repo();
    const body =
      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
    const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
    const decision = `Status: DECIDED\nQuestion: VERIFY_GAPS\nFrom: ${step.endsWith("holistic") ? "holistic" : "verify"}\nGroup: 1\n`;
    write(
      cwd,
      "logs/verify-1.md",
      `Verdict: PASS\nFailures: 0\nFixable: false\nTasks: 1\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\n${step.endsWith("holistic") ? "Holistic" : "Group 1"}\n\n## Groups Verified\nGroup 1\n\n## Integration Gaps\nNone\n\n## Previously Attempted\nNone\n\n## Notes\nSatisfied.\n\n## Identified Gaps Log\nNone\n`,
    );
    for (const root of [cwd, outside]) {
      write(root, "plan.md", body);
      write(root, "green.md", green);
      write(root, "decision.md", decision);
    }
    write(
      cwd,
      "package.json",
      JSON.stringify({
        scripts: {
          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
        },
      }),
    );
    fs.symlinkSync(outside, path.join(cwd, "parent"));
    for (const flag of ["plan", "green", "decision"])
      fs.symlinkSync(path.join(outside, `${flag}.md`), path.join(cwd, `link-${flag}.md`));
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "fixture");
    const args = [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=build",
      `--step=${step}`,
      "--group=1",
      `--attempt-of=${step}:next`,
      "--agent=bkit-build-plan-verify",
      "--artifact=logs/verify-1.md",
      "--message=chore(1-x): verify",
    ];
    for (const flag of ["plan", "green", "decision"]) {
      const target = path.join(outside, `${flag}.md`);
      for (const escaped of [
        path.relative(cwd, target),
        target,
        `link-${flag}.md`,
        `parent/${flag}.md`,
      ]) {
        const head = git(cwd, "rev-parse", "HEAD");
        const status = git(cwd, "status", "--porcelain");
        const index = git(cwd, "write-tree");
        vi.mocked(fs.readFileSync).mockClear();
        const result = await run(cwd, [
          ...args,
          `--plan=${flag === "plan" ? escaped : "plan.md"}`,
          ...(flag === "plan" ? [] : [`--${flag}=${escaped}`]),
        ]);
        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
        expect(result.code, `${step} ${flag} ${escaped}: ${result.err}`).toBe(2);
        if (flag === "decision") {
          assertDecisionPreparationRefused(cwd, escaped, target, result.err);
        }
        expect(
          reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target),
        ).toEqual([]);
        expect(fs.readFileSync(target, "utf8")).toBe(
          flag === "plan" ? body : flag === "green" ? green : decision,
        );
        expect(fs.readFileSync(path.join(cwd, "plan.md"), "utf8")).toBe(body);
        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
        expect(git(cwd, "status", "--porcelain")).toBe(status);
        expect(git(cwd, "write-tree")).toBe(index);
        expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
      }
    }
    const positive = await run(cwd, [
      ...args,
      `--plan=${path.join(cwd, "plan.md")}`,
      `--green=${path.join(cwd, "green.md")}`,
    ]);
    expect(positive.code, positive.err).toBe(0);
  }
}
it("steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd", async () => {
  await expect(finishContainmentMatrix()).resolves.toBeUndefined();
});

it("steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd", async () => {
  const cwd = repo();
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-plan-"));
  try {
    const outsidePlan = path.join(outside, "external-plan.md");
    fs.writeFileSync(
      outsidePlan,
      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Challenge round 2 findings\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n",
    );
    const traversal = path.relative(cwd, outsidePlan);
    fs.symlinkSync(outsidePlan, path.join(cwd, "link-plan.md"));
    write(
      cwd,
      "logs/tests.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan Tests\n\n## Test Log\n\nNo behavior tests are required for the documentation task.\n",
    );
    write(
      cwd,
      "logs/tasks.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n",
    );
    write(
      cwd,
      "package.json",
      JSON.stringify({
        scripts: {
          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
        },
      }),
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "fixture");

    const outsideReal = fs.realpathSync(outsidePlan);
    const gitHeadReal = fs.realpathSync(path.join(cwd, ".git/HEAD"));

    for (const item of [
      { step: "build-plan-tests", agent: "bkit-build-plan-tests", artifact: "logs/tests.md" },
      { step: "build-plan-tasks", agent: "bkit-build-plan-tasks", artifact: "logs/tasks.md" },
    ]) {
      for (const [planArg, target] of [
        [traversal, outsideReal],
        ["link-plan.md", outsideReal],
        [".git/HEAD", gitHeadReal],
      ] as const) {
        const statusFile = `logs/status-${item.step}.jsonl`;
        fs.rmSync(path.join(cwd, statusFile), { force: true });
        vi.mocked(fs.readFileSync).mockClear();
        const result = await run(cwd, [
          "steps",
          "finish",
          `--file=${statusFile}`,
          "--workflow=build",
          `--step=${item.step}`,
          `--agent=${item.agent}`,
          `--artifact=${item.artifact}`,
          `--plan=${planArg}`,
          "--group=1",
          "--attempt=1",
          "--commit=none",
        ]);
        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
        expect(result.code, `${item.step} --plan=${planArg}: ${result.err}`).toBe(2);
        expect(readsMatchingTarget(reads, target)).toEqual([]);
        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
        expect(fs.existsSync(path.join(cwd, statusFile))).toBe(false);
      }

      // Also guard the runPlanPath(file) fallback when --plan is omitted and workflow-started points outside cwd.
      const fallbackStatus = `logs/status-fallback-${item.step}.jsonl`;
      write(
        cwd,
        fallbackStatus,
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-01T00:00:00Z",
          plan: traversal,
        }) + "\n",
      );
      vi.mocked(fs.readFileSync).mockClear();
      await run(cwd, [
        "steps",
        "finish",
        `--file=${fallbackStatus}`,
        "--workflow=build",
        `--step=${item.step}`,
        `--agent=${item.agent}`,
        `--artifact=${item.artifact}`,
        "--group=1",
        "--attempt=1",
        "--commit=none",
      ]);
      const fallbackReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
      expect(readsMatchingTarget(fallbackReads, outsideReal)).toEqual([]);
    }
  } finally {
    fs.rmSync(outside, { recursive: true, force: true });
  }
});

const readsMatchingTarget = (reads: string[], target: string) =>
  reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target);

it("steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target", async () => {
  const cwd = repo();
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-runplan-"));
  try {
    const planBody =
      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
    const taskArtifact =
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n";
    const outsidePlan = path.join(outside, "external-plan.md");
    fs.writeFileSync(outsidePlan, planBody);
    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/fid"), { recursive: true });
    fs.symlinkSync(outsidePlan, path.join(cwd, "docs/plans/202612/fid-plan.md"));
    const statusFile = "docs/plans/202612/logs/fid/status.jsonl";
    write(
      cwd,
      statusFile,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
    );
    write(cwd, "logs/tasks.md", taskArtifact);
    git(cwd, "add", "logs/tasks.md");
    git(cwd, "commit", "-qm", "fixture");

    const outsideReal = fs.realpathSync(outsidePlan);
    vi.mocked(fs.readFileSync).mockClear();
    await run(cwd, [
      "steps",
      "finish",
      `--file=${statusFile}`,
      "--workflow=build",
      "--step=build-plan-tasks",
      "--agent=bkit-build-plan-tasks",
      "--artifact=logs/tasks.md",
      "--group=1",
      "--attempt=1",
      "--commit=none",
    ]);
    const symlinkReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
    expect(readsMatchingTarget(symlinkReads, outsideReal)).toEqual([]);

    // Outside-checkout runPlanPath: logs/status.jsonl resolves runPlanPath to ../logs-plan.md.
    const nestedRepo = path.join(outside, "repo");
    fs.mkdirSync(nestedRepo, { recursive: true });
    git(nestedRepo, "init", "-q");
    git(nestedRepo, "config", "user.name", "test");
    git(nestedRepo, "config", "user.email", "test@example.invalid");
    const parentPlan = path.join(outside, "logs-plan.md");
    fs.writeFileSync(parentPlan, planBody);
    write(
      nestedRepo,
      "logs/status.jsonl",
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
    );
    write(nestedRepo, "logs/tasks.md", taskArtifact);
    git(nestedRepo, "add", "logs/tasks.md");
    git(nestedRepo, "commit", "-qm", "fixture");

    const parentPlanReal = fs.realpathSync(parentPlan);
    vi.mocked(fs.readFileSync).mockClear();
    await run(nestedRepo, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-plan-tasks",
      "--agent=bkit-build-plan-tasks",
      "--artifact=logs/tasks.md",
      "--group=1",
      "--attempt=1",
      "--commit=none",
    ]);
    const parentReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
    expect(readsMatchingTarget(parentReads, parentPlanReal)).toEqual([]);
  } finally {
    fs.rmSync(outside, { recursive: true, force: true });
  }
});

it("steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate", async () => {
  const cwd = repo();
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-codesteps-"));
  try {
    const planBody =
      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
    const outsidePlan = path.join(outside, "external-plan.md");
    fs.writeFileSync(outsidePlan, planBody);
    const traversal = path.relative(cwd, outsidePlan);
    fs.symlinkSync(outsidePlan, path.join(cwd, "link-plan.md"));
    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/fid"), { recursive: true });
    fs.symlinkSync(outsidePlan, path.join(cwd, "docs/plans/202612/fid-plan.md"));
    write(
      cwd,
      "logs/tasks.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n",
    );
    write(
      cwd,
      "logs/remediate.md",
      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: the fixture gap — fixed (src/a.ts)\n",
    );
    write(
      cwd,
      "package.json",
      JSON.stringify({
        scripts: {
          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
        },
      }),
    );
    git(cwd, "add", "logs/tasks.md", "logs/remediate.md", "package.json");
    git(cwd, "commit", "-qm", "fixture");

    const nested = path.join(cwd, ".worktrees/child");
    git(cwd, "worktree", "add", "-q", "-b", "feat/child-codesteps", nested);
    const nestedPlan = path.join(nested, "plan.md");
    fs.writeFileSync(nestedPlan, planBody);

    const outsideReal = fs.realpathSync(outsidePlan);
    const gitHeadReal = fs.realpathSync(path.join(cwd, ".git/HEAD"));
    const nestedReal = fs.realpathSync(nestedPlan);

    // 1. All CODE_STEPS without --plan must not read an escaping symlink at runPlanPath(statusAbs).
    const codeSteps = [
      {
        step: "build-plan-tasks",
        agent: "bkit-build-plan-tasks",
        artifact: "logs/tasks.md",
        flags: ["--group=1"],
      },
      {
        step: "build-plan-gaps-remediate",
        agent: "bkit-build-plan-gaps-remediate",
        artifact: "logs/remediate.md",
        flags: ["--group=1"],
      },
      {
        step: "build-plan-gaps-remediate-holistic",
        agent: "bkit-build-plan-gaps-remediate",
        artifact: "logs/remediate.md",
        flags: [],
      },
    ];
    for (const item of codeSteps) {
      const statusFile = "docs/plans/202612/logs/fid/status.jsonl";
      write(
        cwd,
        statusFile,
        `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
      );
      vi.mocked(fs.readFileSync).mockClear();
      await run(cwd, [
        "steps",
        "finish",
        `--file=${statusFile}`,
        "--workflow=build",
        `--step=${item.step}`,
        `--agent=${item.agent}`,
        `--artifact=${item.artifact}`,
        "--attempt=1",
        "--commit=none",
        ...item.flags,
      ]);
      const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
      expect(readsMatchingTarget(reads, outsideReal), `${item.step} runPlanPath symlink`).toEqual(
        [],
      );
    }

    // 2. Explicit uncontained --plan on gaps-remediate steps must exit 2 before bkit:generate and file reads.
    for (const item of codeSteps.slice(1)) {
      for (const [planArg, target] of [
        [traversal, outsideReal],
        ["link-plan.md", outsideReal],
        [".git/HEAD", gitHeadReal],
        [".worktrees/child/plan.md", nestedReal],
      ] as const) {
        const statusFile = `logs/status-${item.step}.jsonl`;
        fs.rmSync(path.join(cwd, statusFile), { force: true });
        fs.rmSync(path.join(cwd, "generated-marker"), { force: true });
        vi.mocked(fs.readFileSync).mockClear();
        const result = await run(cwd, [
          "steps",
          "finish",
          `--file=${statusFile}`,
          "--workflow=build",
          `--step=${item.step}`,
          `--agent=${item.agent}`,
          `--artifact=${item.artifact}`,
          `--plan=${planArg}`,
          "--attempt=1",
          "--commit=none",
          ...item.flags,
        ]);
        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
        expect(result.code, `${item.step} --plan=${planArg}: ${result.err}`).toBe(2);
        expect(readsMatchingTarget(reads, target)).toEqual([]);
        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
        expect(fs.existsSync(path.join(cwd, statusFile))).toBe(false);
      }
    }
  } finally {
    fs.rmSync(outside, { recursive: true, force: true });
  }
});

it("steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout", async () => {
  const cwd = repo();
  const body =
    "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
  const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
  write(
    cwd,
    "logs/verify-1.md",
    "Verdict: PASS\nFailures: 0\nFixable: false\nTasks: 1\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\nGroup 1\n\n## Groups Verified\nGroup 1\n\n## Integration Gaps\nNone\n\n## Previously Attempted\nNone\n\n## Notes\nSatisfied.\n\n## Identified Gaps Log\nNone\n",
  );
  write(cwd, "plan.md", body);
  write(cwd, "green.md", green);
  write(
    cwd,
    "package.json",
    JSON.stringify({
      scripts: {
        "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
      },
    }),
  );
  git(cwd, "add", "-A");
  git(cwd, "commit", "-qm", "fixture");

  const nested = path.join(cwd, ".worktrees/child");
  git(cwd, "worktree", "add", "-q", "-b", "feat/child", nested);
  const nestedPlan = path.join(nested, "plan.md");
  const nestedGreen = path.join(nested, "green.md");
  const baseArgs = [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    "--workflow=build",
    "--step=build-plan-verify",
    "--group=1",
    "--attempt-of=build-plan-verify:next",
    "--agent=bkit-build-plan-verify",
    "--artifact=logs/verify-1.md",
    "--message=chore(1-x): verify",
  ];

  for (const [extra, target] of [
    [["--plan=.worktrees/child/plan.md", "--green=green.md"], nestedPlan],
    [["--plan=plan.md", "--green=.worktrees/child/green.md"], nestedGreen],
    [["--plan=.git/HEAD", "--green=green.md"], path.join(cwd, ".git/HEAD")],
  ] as const) {
    const head = git(cwd, "rev-parse", "HEAD");
    const status = git(cwd, "status", "--porcelain");
    const index = git(cwd, "write-tree");
    vi.mocked(fs.readFileSync).mockClear();
    const result = await run(cwd, [...baseArgs, ...extra]);
    const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
    expect(result.code, `${extra.join(" ")}: ${result.err}`).toBe(2);
    expect(readsMatchingTarget(reads, target)).toEqual([]);
    expect(fs.readFileSync(nestedPlan, "utf8")).toBe(body);
    expect(fs.readFileSync(path.join(cwd, "plan.md"), "utf8")).toBe(body);
    expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    expect(git(cwd, "status", "--porcelain")).toBe(status);
    expect(git(cwd, "write-tree")).toBe(index);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  }
});

it("steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root", async () => {
  const realRoot = repo();
  const body =
    "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
  const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
  write(
    realRoot,
    "logs/verify-1.md",
    "Verdict: PASS\nFailures: 0\nFixable: false\nTasks: 1\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\nGroup 1\n\n## Groups Verified\nGroup 1\n\n## Integration Gaps\nNone\n\n## Previously Attempted\nNone\n\n## Notes\nSatisfied.\n\n## Identified Gaps Log\nNone\n",
  );
  write(realRoot, "plan.md", body);
  write(realRoot, "green.md", green);
  git(realRoot, "add", "-A");
  git(realRoot, "commit", "-qm", "fixture");

  const linkParent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-steps-link-")));
  dirs.push(linkParent);
  const symlinkRoot = path.join(linkParent, "checkout-link");
  fs.symlinkSync(realRoot, symlinkRoot);

  const result = await run(realRoot, [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    "--workflow=build",
    "--step=build-plan-verify",
    "--group=1",
    "--attempt-of=build-plan-verify:next",
    "--agent=bkit-build-plan-verify",
    "--artifact=logs/verify-1.md",
    "--message=chore(1-x): verify",
    `--plan=${path.join(symlinkRoot, "plan.md")}`,
    `--green=${path.join(symlinkRoot, "green.md")}`,
  ]);
  expect(result.code, result.err).toBe(0);
  expect(fs.readFileSync(path.join(realRoot, "plan.md"), "utf8")).toContain("- [x] **TASK 1:**");
});

const dirs: string[] = [];
afterEach(() => {
  pkgRootOverride.dir = null;
  agySizeThrow.message = null;
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const git = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();

/** A repo with one commit, a log dir, and a finished artifact. */
function repo() {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-steps-")));
  dirs.push(cwd);
  git(cwd, "init", "-q", "-b", "feat/1-x");
  git(cwd, "config", "user.email", "t@t");
  git(cwd, "config", "user.name", "t");
  git(cwd, "commit", "-q", "--allow-empty", "-m", "init");
  fs.mkdirSync(path.join(cwd, "logs"));
  write(
    cwd,
    "logs/verify-1.md",
    "Verdict: FAIL\nFailures: 2\nFixable: true\nTasks: none\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\n\nGroup 1\n\n## Groups Verified\n\nNone\n\n## Integration Gaps\n\nNone\n\n## Previously Attempted\n\nNone\n\n## Notes\n\nTwo tasks miss their checks.\n\n## Identified Gaps Log\n\n- Gap one at `a.ts:1` — Fixable: true\n- Gap two at `b.ts:2` — Fixable: true\n",
  );
  return cwd;
}

const write = (cwd: string, rel: string, body: string) => {
  const file = path.join(cwd, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, body);
};

async function run(cwd: string, argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand([...argv, "--json"], COMMANDS, {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

const STEP = ["--file=logs/status.jsonl", "--workflow=build", "--step=build-plan-verify"];
const doneArgs = (...extra: string[]) => [
  "steps",
  "done",
  ...STEP,
  "--verdict=FAIL",
  "--failures=2",
  "--group=1",
  "--artifact=logs/verify-1.md",
  "--message=chore(1-x): plan-verify",
  ...extra,
];

const REVIEW_REPORTS = [
  {
    agent: "bkit-plan-review-1",
    workflow: "plan",
    step: "plan-review",
    fields: ["Failures: 0", "Redesign: false"],
    sections: ["CRITICAL", "OPTIONAL", "OUT OF SCOPE", "SUGGESTED SCOPE EXPANSION"],
  },
  {
    agent: "bkit-plan-review-2",
    workflow: "plan",
    step: "plan-review",
    fields: ["Failures: 0", "Redesign: false"],
    sections: ["Surface-Area Map", "CRITICAL", "OPTIONAL", "OUT OF SCOPE"],
  },
  {
    agent: "bkit-plan-scope-check",
    workflow: "plan",
    step: "plan-review",
    fields: ["Failures: 0", "Redesign: false"],
    sections: ["CRITICAL", "OPTIONAL", "OUT OF SCOPE"],
  },
  {
    agent: "bkit-design-review-1",
    workflow: "design",
    step: "design-review",
    fields: ["Spike: false"],
    sections: [
      "Prior Art Search",
      "Stack Feasibility",
      "Library / API Evaluation",
      "Integration Risk",
      "PoC Approach",
      "Unknowns & Blockers",
      "Verdict Reasoning",
      "CRITICAL",
      "OPTIONAL",
      "OUT OF SCOPE",
    ],
  },
  {
    agent: "bkit-design-review-2",
    workflow: "design",
    step: "design-review",
    fields: [],
    sections: [
      "Failure-Mode Enumeration",
      "Observability Coverage",
      "On-Call Ergonomics",
      "Operational Dependencies",
      "Verdict Reasoning",
      "CRITICAL",
      "OPTIONAL",
      "OUT OF SCOPE",
    ],
  },
  {
    agent: "bkit-build-challenge-1",
    workflow: "build",
    step: "build-challenge",
    fields: ["Failures: 0"],
    sections: ["Findings Log"],
  },
  {
    agent: "bkit-build-challenge-2",
    workflow: "build",
    step: "build-challenge",
    fields: ["Failures: 0"],
    sections: ["Findings Log"],
  },
] as const;

type ReviewReport = (typeof REVIEW_REPORTS)[number];

const reviewerHeader = (review: ReviewReport) =>
  [
    "Verdict: PASS",
    ...review.fields,
    "<!-- verdict:end -->",
    "",
    `# ${{ plan: "Plan Review", design: "Design Review", build: "Build Challenge" }[review.workflow]}`,
    "",
  ].join("\n");

const reviewerBody = (review: ReviewReport) =>
  review.sections
    .map((heading) =>
      [
        `## ${heading}`,
        [
          "CRITICAL",
          "OPTIONAL",
          "OUT OF SCOPE",
          "SUGGESTED SCOPE EXPANSION",
          "Findings Log",
        ].includes(heading)
          ? "None"
          : "Reviewed the affected components and their consumers against the supplied inputs.",
        "",
      ].join("\n"),
    )
    .join("\n");

const reviewerFinish = (review: ReviewReport, artifact = "logs/review.md") => [
  "steps",
  "finish",
  "--file=logs/status.jsonl",
  `--workflow=${review.workflow}`,
  `--step=${review.step}`,
  "--attempt=next",
  `--agent=${review.agent}`,
  `--artifact=${artifact}`,
  "--commit=none",
];

describe("reviewer repair paths", () => {
  it("preserves a shorter fenced example inside a longer Markdown quote", async () => {
    const review = REVIEW_REPORTS[1];
    const cwd = repo();
    const evidence = [
      "Reviewed the queue reader and its authored documentation.",
      "````markdown",
      "Example queue statuses:",
      "```yaml",
      "statuses:",
      "  - PENDING",
      "  - COMPLETE",
      "```",
      "````",
    ].join("\n");
    const report = (reviewerHeader(review) + reviewerBody(review)).replace(
      "Reviewed the affected components and their consumers against the supplied inputs.",
      evidence,
    );
    write(cwd, "logs/review.md", report);
    const result = await run(cwd, reviewerFinish(review));
    expect(result.code).toBe(0);
    expect(result.json.row).toMatchObject({ verdict: "PASS", attempt: 1 });
    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(report);
  });

  it("requires content in an unfinished list section before recording the review", async () => {
    const review = REVIEW_REPORTS[1];
    const cwd = repo();
    const complete = reviewerHeader(review) + reviewerBody(review);
    const evidence =
      "Reviewed the affected components and their consumers against the supplied inputs.";
    for (const unfinished of ["-", "- [ ]", "1.\n2. [ ]"]) {
      write(cwd, "logs/review.md", complete.replace(evidence, unfinished));
      const result = await run(cwd, reviewerFinish(review));
      expect(result.code, unfinished).toBe(6);
      expect(result.json.reask).toEqual({ agent: review.agent, artifact: "logs/review.md" });
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    }
    write(cwd, "logs/review.md", complete.replace(evidence, "- [x] Checked the affected callers."));
    const result = await run(cwd, reviewerFinish(review));
    expect(result.code).toBe(0);
    expect(result.json.row).toMatchObject({ attempt: 1, verdict: "PASS" });
  });

  it("accepts an ordinary status example as evidence in a completed reviewer report", async () => {
    const review = REVIEW_REPORTS[1];
    const cwd = repo();
    const report = (reviewerHeader(review) + reviewerBody(review)).replace(
      "Reviewed the affected components and their consumers against the supplied inputs.",
      [
        "Checked the queue reader and its status list.",
        "```yaml",
        "statuses:",
        "  - PENDING",
        "  - COMPLETE",
        "```",
      ].join("\n"),
    );
    write(cwd, "logs/review.md", report);
    const result = await run(cwd, reviewerFinish(review));
    expect(result.code).toBe(0);
    expect(result.json.row).toMatchObject({ verdict: "PASS", attempt: 1 });
    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(report);
  });

  it("refuses an unfilled output-template section", async () => {
    const report = REVIEW_REPORTS[1];
    const cwd = repo();
    const partial = (reviewerHeader(report) + reviewerBody(report)).replace(
      "## Surface-Area Map\nReviewed the affected components and their consumers against the supplied inputs.",
      "## Surface-Area Map\n[For each task: the files, symbols, schemas and endpoints it touches, and their consumers. Initially set to `PENDING`.]",
    );
    write(cwd, "logs/review.md", partial);
    const result = await run(cwd, reviewerFinish(report));
    expect(result.code).toBe(6);
    expect(result.json.reask).toEqual({ agent: report.agent, artifact: "logs/review.md" });
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it.each([
    ["Surface-Area Map", "- None"],
    ["Surface-Area Map", "1. None.\n2. None"],
    ["OUT OF SCOPE", "<!-- Draft note about documentation\n"],
    ["OUT OF SCOPE", "None\n<!-- Draft note about documentation\n"],
  ])("requires visible content in %s containing %s", async (heading, body) => {
    const review = REVIEW_REPORTS[1];
    const cwd = repo();
    const complete = reviewerHeader(review) + reviewerBody(review);
    const partial = complete.replace(new RegExp(`(## ${heading}\\n)[^\\n]+`), `$1${body}`);
    write(cwd, "logs/review.md", partial);
    const result = await run(cwd, reviewerFinish(review));
    expect(result.code).toBe(6);
    expect(result.json.reask).toEqual({ agent: review.agent, artifact: "logs/review.md" });
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it("preserves comment examples, completed comments and explicitly allowed None", async () => {
    const review = REVIEW_REPORTS[1];
    const cwd = repo();
    const complete = reviewerHeader(review) + reviewerBody(review);
    const report = complete
      .replace(
        "Reviewed the affected components and their consumers against the supplied inputs.",
        [
          "Reviewed the guide's `<!--` notation and its examples.",
          "```html",
          "<!-- Example note",
          "PENDING",
          "```",
          "<!-- Notes from the review:",
          "PENDING",
          "```html",
          "-->",
        ].join("\n"),
      )
      .replace("## OUT OF SCOPE\nNone", "## OUT OF SCOPE\nNone <!-- confirmed -->");
    write(cwd, "logs/review.md", report);
    const result = await run(cwd, reviewerFinish(review));
    expect(result.code).toBe(0);
    expect(result.json.row).toMatchObject({ attempt: 1, verdict: "PASS" });
  });

  it("accepts section suffixes and ignores commented completion sections", async () => {
    const report = REVIEW_REPORTS[1];
    const complete = (reviewerHeader(report) + reviewerBody(report)).replace(
      "## CRITICAL\n",
      "## CRITICAL — regression findings\n",
    );
    const ordinary = repo();
    write(ordinary, "logs/review.md", complete);
    expect((await run(ordinary, reviewerFinish(report))).code).toBe(0);
    const interrupted = repo();
    write(
      interrupted,
      "logs/review.md",
      complete.replace(
        /## Surface-Area Map[\s\S]*?(?=## CRITICAL)/,
        "<!--\n## Surface-Area Map\nReviewed consumers.\n-->\n",
      ),
    );
    const result = await run(interrupted, reviewerFinish(report));
    expect(result.code).toBe(6);
    expect(result.json.reask).toEqual({ agent: report.agent, artifact: "logs/review.md" });
    expect(fs.existsSync(path.join(interrupted, "logs/status.jsonl"))).toBe(false);
  });

  it("keeps redirected reviewer files and parents ineligible for repair", async () => {
    const cwd = repo();
    const outside = repo();
    write(outside, "logs/target.md", "private report");
    fs.symlinkSync(path.join(outside, "logs/target.md"), path.join(cwd, "logs/link.md"));
    fs.symlinkSync(path.join(outside, "logs/missing.md"), path.join(cwd, "logs/dangling.md"));
    fs.symlinkSync(path.join(outside, "logs"), path.join(cwd, "logs/redirect"));
    for (const artifact of ["logs/link.md", "logs/dangling.md", "logs/redirect/new.md"]) {
      const result = await run(cwd, reviewerFinish(REVIEW_REPORTS[1], artifact));
      expect(result.code).toBe(7);
      expect(result.json?.reask).toBeUndefined();
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    }
    expect(fs.readFileSync(path.join(outside, "logs/target.md"), "utf-8")).toBe("private report");
    expect(fs.existsSync(path.join(outside, "logs/new.md"))).toBe(false);
  });
});

describe("interrupted reviewer reports", () => {
  const regressionReview = REVIEW_REPORTS[1];

  it("requires copied context while repairing only the authored review", async () => {
    const cwd = repo();
    const packet = "logs/plan-context.md";
    const report = "logs/review.md";
    const args = [
      ...reviewerFinish(regressionReview, report),
      `--required-derived-artifact=${packet}`,
    ];
    const absent = await run(cwd, args);
    expect(absent.code).toBe(7);
    expect(absent.json?.reask).toBeUndefined();

    write(cwd, packet, "Meeting notes for the plan review.");
    const interrupted = await run(cwd, args);
    expect(interrupted.json.reask).toEqual({ agent: regressionReview.agent, artifact: report });
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);

    write(cwd, report, reviewerHeader(regressionReview) + reviewerBody(regressionReview));
    const finished = await run(cwd, args);
    expect(finished.code).toBe(0);
    expect(finished.json.row.artifacts).toEqual([report, packet]);
  });

  it("repairs two unfinished siblings individually before recording the review", async () => {
    const cwd = repo();
    const reports = REVIEW_REPORTS.slice(0, 3);
    const files = reports.map((review) => `logs/${review.agent}.md`);
    const completed = reports.map((review) => reviewerHeader(review) + reviewerBody(review));
    const first = completed[0]!.replace("## OPTIONAL\nNone", "## OPTIONAL\n- PENDING");
    const second = completed[1]!.replace("## OPTIONAL\nNone", "## OPTIONAL\n- [PENDING]");
    [first, second, completed[2]!].forEach((body, index) => write(cwd, files[index]!, body));
    const args = [
      ...reviewerFinish(reports[0]!, files[0]),
      ...reports.slice(1).map((review) => `--agent=${review.agent}`),
      ...files.slice(1).map((file) => `--artifact=${file}`),
    ];

    for (const i of [0, 1]) {
      const refused = await run(cwd, args);
      expect(refused.code).toBe(6);
      expect(refused.json.reask).toEqual({ agent: reports[i]!.agent, artifact: files[i] });
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
      const repaired = completed[i]!.replace(
        "## OPTIONAL\nNone",
        "## OPTIONAL\n- Document how the PENDING status appears in the review screen.",
      );
      write(cwd, files[i]!, repaired);
      completed[i] = repaired;
    }
    const result = await run(cwd, args);
    expect(result.code).toBe(0);
    expect(result.json.row).toMatchObject({ attempt: 1, failures: 0, verdict: "PASS" });
    const rows = fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8").trim().split("\n");
    expect(rows.filter((line) => JSON.parse(line).type === "step-done")).toHaveLength(1);
    for (const [i, file] of files.entries())
      expect(fs.readFileSync(path.join(cwd, file), "utf-8")).toBe(completed[i]);
  });

  it("re-asks for missing and empty reviewer reports without writing status", async () => {
    for (const prepare of [() => undefined, (cwd: string) => write(cwd, "logs/review.md", "")]) {
      const cwd = repo();
      prepare(cwd);
      const result = await run(cwd, reviewerFinish(regressionReview));
      expect([5, 6]).toContain(result.code);
      expect(result.json.reask).toEqual({
        agent: regressionReview.agent,
        artifact: "logs/review.md",
      });
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    }

    const cwd = repo();
    write(cwd, "logs/review.md", reviewerHeader(regressionReview) + reviewerBody(regressionReview));
    for (const artifact of ["../escape.md", "logs"]) {
      const result = await run(cwd, reviewerFinish(regressionReview, artifact));
      expect(result.code).toBe(7);
      expect(result.json?.reask).toBeUndefined();
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    }
    const unrelated = await run(cwd, [
      ...reviewerFinish(regressionReview),
      "--artifact=logs/unrelated-input.md",
    ]);
    expect(unrelated.code).toBe(7);
    expect(unrelated.json?.reask).toBeUndefined();
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it("re-asks for a pending reviewer body beneath a final header", async () => {
    const cwd = repo();
    const partial = (reviewerHeader(regressionReview) + reviewerBody(regressionReview)).replace(
      "## Surface-Area Map\nReviewed the affected components and their consumers against the supplied inputs.",
      "## Surface-Area Map\nPENDING",
    );
    write(cwd, "logs/review.md", partial);
    const result = await run(cwd, reviewerFinish(regressionReview));
    expect([5, 6]).toContain(result.code);
    expect(result.json.reask).toEqual({
      agent: regressionReview.agent,
      artifact: "logs/review.md",
    });
    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(partial);
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it("refuses header-only and truncated reports for every scoped reviewer", async () => {
    for (const review of REVIEW_REPORTS) {
      const ordinaryCwd = repo();
      const complete = reviewerHeader(review) + reviewerBody(review);
      write(ordinaryCwd, "logs/review.md", complete);
      const ordinary = await run(ordinaryCwd, reviewerFinish(review));
      expect(ordinary.code, review.agent).toBe(0);
      const truncated = complete.slice(0, complete.indexOf(`## ${review.sections.at(-1)}`));
      for (const partial of [reviewerHeader(review), truncated]) {
        const cwd = repo();
        write(cwd, "logs/review.md", partial);
        const interrupted = await run(cwd, reviewerFinish(review));
        expect([5, 6], review.agent).toContain(interrupted.code);
        expect(interrupted.json.reask, review.agent).toEqual({
          agent: review.agent,
          artifact: "logs/review.md",
        });
        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
      }
    }
  });

  it("requires nonempty unfenced reviewer sections", async () => {
    for (const body of [
      "## Surface-Area Map\n\n",
      "> ## Surface-Area Map\n> Reviewed consumers.\n",
      "```markdown\n## Surface-Area Map\nReviewed consumers.\n```\n",
      "## Surface-Area Map\n```text\nExample content only.\n```\n",
    ]) {
      const cwd = repo();
      const remainder = reviewerBody(regressionReview).slice(
        reviewerBody(regressionReview).indexOf("## CRITICAL"),
      );
      write(cwd, "logs/review.md", reviewerHeader(regressionReview) + body + remainder);
      const result = await run(cwd, reviewerFinish(regressionReview));
      expect([5, 6]).toContain(result.code);
      expect(result.json.reask).toEqual({
        agent: regressionReview.agent,
        artifact: "logs/review.md",
      });
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    }
  });

  it("repairs one review in place and completes the original attempt once", async () => {
    const cwd = repo();
    const reviewer = REVIEW_REPORTS[0];
    const scope = REVIEW_REPORTS[2];
    const sibling = reviewerHeader(reviewer) + reviewerBody(reviewer);
    const scopeReport = reviewerHeader(scope) + reviewerBody(scope);
    const finding = "- Guard the old schema's missing field (plan edit).";
    const partial = (reviewerHeader(regressionReview) + reviewerBody(regressionReview))
      .replace("Verdict: PASS", "Verdict: CONCERNS")
      .replace("Failures: 0", "Failures: 1")
      .replace("## CRITICAL\nNone", `## CRITICAL\n${finding}`)
      .replace("## OUT OF SCOPE\nNone", "## OUT OF SCOPE\nPENDING");
    write(cwd, "logs/sibling.md", sibling);
    write(cwd, "logs/review.md", partial);
    write(cwd, "logs/scope.md", scopeReport);
    const args = [
      ...reviewerFinish(reviewer, "logs/sibling.md"),
      `--agent=${regressionReview.agent}`,
      `--agent=${scope.agent}`,
      "--artifact=logs/review.md",
      "--artifact=logs/scope.md",
    ];
    const refused = await run(cwd, args);
    expect([5, 6]).toContain(refused.code);
    expect(refused.json.reask).toEqual({
      agent: regressionReview.agent,
      artifact: "logs/review.md",
    });
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(partial);
    expect(fs.readFileSync(path.join(cwd, "logs/sibling.md"), "utf-8")).toBe(sibling);
    expect(fs.readFileSync(path.join(cwd, "logs/scope.md"), "utf-8")).toBe(scopeReport);

    const repaired = partial.replace("## OUT OF SCOPE\nPENDING", "## OUT OF SCOPE\nNone");
    write(cwd, "logs/review.md", repaired);
    const finished = await run(cwd, args);
    expect(finished.code).toBe(0);
    expect(finished.json).toMatchObject({ verdict: "CONCERNS", failures: 1, attempt: 1 });
    const events = fs
      .readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    expect(events.filter((event) => event.type === "step-done")).toHaveLength(1);
    expect(finished.json.row).toMatchObject({ step: "plan-review", attempt: 1, failures: 1 });
    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(repaired);
    expect(repaired).toContain(finding);
    expect(fs.readFileSync(path.join(cwd, "logs/sibling.md"), "utf-8")).toBe(sibling);
    expect(fs.readFileSync(path.join(cwd, "logs/scope.md"), "utf-8")).toBe(scopeReport);
  });
});

function ciFinishFixture() {
  const cwd = repo();
  const selection = {
    mode: "ci",
    provider: "github",
    repo: "example/example",
    runId: "123",
    runAttempt: 2,
    runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
    workflowId: "456",
    workflowPath: ".github/workflows/consumer-ci.yml",
    headBranch: "feat/1-x",
    headSha: git(cwd, "rev-parse", "HEAD"),
    conclusion: "failure",
    redTiers: ["integration"],
    via: "prompt-run",
  };
  const artifact = "logs/ci-round-1.md";
  const row = {
    type: "test-run",
    workflow: "debug",
    step: "debug-run-tests",
    at: "2026-10-01T00:00:02Z",
    attempt: 1,
    run: 1,
    source: "ci",
    verdict: "FAIL",
    scope: "ci:123",
    gate: null,
    exitCode: null,
    failures: null as number | null,
    ciRun: "123",
    ciUrl: selection.runUrl,
    runAttempt: 2,
    ciGeneration: 1,
    repo: selection.repo,
    workflowId: selection.workflowId,
    workflowPath: selection.workflowPath,
    headSha: selection.headSha,
    log: artifact,
    artifact,
  };
  const rows = [
    { type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" },
    {
      type: "workflow-meta",
      workflow: "debug",
      at: "2026-10-01T00:00:01Z",
      ciSelection: selection,
      ciGeneration: 1,
    },
    row,
  ];
  const save = () =>
    write(cwd, "logs/status.jsonl", rows.map((value) => JSON.stringify(value)).join("\n") + "\n");
  save();
  write(
    cwd,
    artifact,
    [
      "Verdict: FAIL",
      "Source: ci",
      "Scope: ci:123",
      `Repository: ${selection.repo}`,
      `Workflow: ${selection.workflowPath} (${selection.workflowId})`,
      "Run: 123",
      "Run attempt: 2",
      "CI generation: 1",
      `Commit: ${selection.headSha}`,
      `URL: ${selection.runUrl}`,
      "",
      "<!-- verdict:end -->",
      "",
      "# CI evidence",
      "",
      "The local gate was not run.",
      "",
    ].join("\n"),
  );
  const args = [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    "--workflow=debug",
    "--step=debug-run-tests",
    "--attempt=1",
    `--artifact=${artifact}`,
    "--field=source=ci",
    "--field=ciGeneration=1",
    "--clamp-log=debug-run-tests:1",
    "--commit=none",
  ];
  return { cwd, selection, artifact, row, rows, save, args };
}

function localFinishFixture(workflow = "debug", step = "debug-run-tests") {
  const cwd = repo();
  const artifact = "logs/local-round-1.md";
  write(cwd, artifact, "Test runner status\nPENDING\nconsumer checks passed\n");
  const row = {
    type: "test-run",
    workflow,
    step,
    at: "2026-10-01T00:00:01Z",
    attempt: 1,
    run: 1,
    source: "local",
    verdict: "PASS",
    exitCode: 0,
    failures: 0,
    scope: "pnpm bkit:gate:static-unit",
    log: "logs/local.log",
    artifact,
  };
  const status =
    [{ type: "workflow-started", workflow, at: "2026-10-01T00:00:00Z" }, row]
      .map((value) => JSON.stringify(value))
      .join("\n") + "\n";
  write(cwd, "logs/status.jsonl", status);
  const clamp = clampFile(path.join(cwd, artifact), "debug-evidence", artifact, {
    rawDir: null,
    source: row.scope,
    original: row.log,
  });
  const clampLog = clampLogPath(cwd, "logs", step, 1);
  fs.mkdirSync(path.dirname(clampLog), { recursive: true });
  appendRecord(clampLog, clamp);
  const args = [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    `--workflow=${workflow}`,
    `--step=${step}`,
    "--attempt=1",
    `--derived-artifact=${artifact}`,
    "--field=source=local",
    `--clamp-log=${step}:1`,
    "--commit=none",
  ];
  return { cwd, artifact, status, args };
}

function withArtifactFlag(args: string[], artifact: string, replacement: string): string[] {
  return args.map((arg) => (arg === `--derived-artifact=${artifact}` ? replacement : arg));
}

function incompleteLocalEvidence(disposition: string) {
  const local = localFinishFixture();
  if (disposition === "missing") fs.unlinkSync(path.join(local.cwd, local.artifact));
  if (disposition === "empty") write(local.cwd, local.artifact, "");
  if (disposition === "different") {
    write(local.cwd, "logs/other.md", "Ordinary capture from a different round.\n");
    local.args = withArtifactFlag(local.args, local.artifact, "--derived-artifact=logs/other.md");
  }
  return local;
}

function aliasedContext(alias: string): string {
  const cwd = repo();
  write(cwd, "logs/related.md", "Ordinary context.\n");
  if (alias === "logs/alias.md") fs.symlinkSync("related.md", path.join(cwd, alias));
  return cwd;
}

describe("test-round completion evidence", () => {
  it("finishes local runner evidence containing ordinary pending status text", async () => {
    const local = localFinishFixture("build", "build-run-tests");
    const workflow = fs.readFileSync(
      path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
      "utf-8",
    );
    const completion = workflow
      .split("\n")
      .find((line) => / steps finish .*--step=build-run-tests\b/.test(line));
    expect(completion).toBeDefined();
    const flag = completion?.match(/--(derived-artifact|artifact)=/)?.[1];
    expect(flag).toBeDefined();
    const args = withArtifactFlag(local.args, local.artifact, `--${flag}=${local.artifact}`);
    const result = await run(local.cwd, args);
    expect(result.code).toBe(0);
    expect(result.json.row).toMatchObject({
      step: "build-run-tests",
      source: "local",
      verdict: "PASS",
      failures: 0,
      artifacts: [local.artifact],
    });
    expect(result.json.row.clamped).toHaveLength(1);
    expect(fs.readFileSync(path.join(local.cwd, local.artifact), "utf-8")).toContain("\nPENDING\n");
  });

  it("requires the recorded local test artifact when capture is derived", async () => {
    for (const disposition of ["missing", "empty", "different"] as const) {
      const local = incompleteLocalEvidence(disposition);
      const result = await run(local.cwd, local.args);
      expect(result.code, disposition).not.toBe(0);
      expect(fs.readFileSync(path.join(local.cwd, "logs/status.jsonl"), "utf-8"), disposition).toBe(
        local.status,
      );
    }
  });

  it("requires local evidence for the Build producer named by its clamp log", async () => {
    for (const { producer, finish, extra } of [
      { producer: "build-group-gate-1", finish: "build-group-gate", extra: ["--group=1"] },
      { producer: "build-holistic-gate", finish: "build-holistic-gate", extra: [] },
      { producer: "build-run-tests", finish: "build-run-tests", extra: [] },
    ]) {
      const local = localFinishFixture("build", producer);
      local.args.splice(local.args.indexOf(`--step=${producer}`), 1, `--step=${finish}`);
      local.args.push(...extra);
      const present = await run(local.cwd, local.args);
      expect(present.code, producer).toBe(0);
      fs.unlinkSync(path.join(local.cwd, local.artifact));
      const missing = await run(local.cwd, local.args);
      expect(missing.code, producer).not.toBe(0);
    }
  });

  it("refuses a group gate finish backed only by its fix run's test row", async () => {
    // The fix run's row belongs to another step, so it is no evidence for the group gate.
    const local = localFinishFixture("build", "build-group-gate-1-fix");
    local.args.splice(
      local.args.indexOf("--step=build-group-gate-1-fix"),
      1,
      "--step=build-group-gate",
    );
    local.args.push("--group=1");
    const result = await run(local.cwd, local.args);
    expect(result.code, result.err).toBe(2);
    expect(fs.readFileSync(path.join(local.cwd, "logs/status.jsonl"), "utf-8")).toBe(local.status);
  });

  it("finishes an empty changed test scope with no named artifact", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/status.jsonl",
      [
        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
        {
          type: "test-run",
          workflow: "build",
          step: "build-group-gate-1",
          at: "2026-10-01T00:00:01Z",
          attempt: 1,
          run: 1,
          source: "local",
          verdict: "PASS",
          exitCode: 0,
          failures: 0,
          scope: "pnpm bkit:gate:changed (0 changed files)",
          log: "logs/local.log",
        },
      ]
        .map((value) => JSON.stringify(value))
        .join("\n") + "\n",
    );
    const result = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-group-gate",
      "--group=1",
      "--attempt=1",
      "--derived-artifact=logs/absent.md",
      "--clamp-log=build-group-gate-1:1",
      "--commit=none",
    ]);
    expect(result.code).toBe(0);
    expect(result.json.row.artifacts).toEqual([]);
  });

  it("finishes validated CI evidence rounds without local clamp records", async () => {
    const valid = ciFinishFixture();
    const finished = await run(valid.cwd, valid.args);
    expect(finished.code).toBe(0);
    expect(finished.json).toMatchObject({ pass: true, verdict: "FAIL", attempt: 1 });
    expect(finished.json.row).toMatchObject({
      step: "debug-run-tests",
      source: "ci",
      ciGeneration: 1,
      scope: "ci:123",
    });
    expect(finished.json.row.artifacts).toContain(valid.artifact);
    expect(finished.json.row.failures).not.toBe(0);
    const wrongAttempt = ciFinishFixture();
    wrongAttempt.row.runAttempt = 3;
    wrongAttempt.save();
    const refused = await run(wrongAttempt.cwd, wrongAttempt.args);
    expect(refused.code).not.toBe(0);
    expect(
      fs.readFileSync(path.join(wrongAttempt.cwd, "logs/status.jsonl"), "utf-8"),
    ).not.toContain('"type":"step-done"');
  });

  it("finishes a CI round only with its own failed job count", async () => {
    const stepDone = (f: ReturnType<typeof ciFinishFixture>) =>
      fs
        .readFileSync(path.join(f.cwd, "logs/status.jsonl"), "utf-8")
        .includes('"type":"step-done"');
    const counted = ciFinishFixture();
    counted.row.failures = 2;
    counted.save();
    const finished = await run(counted.cwd, counted.args);
    expect(finished.code).toBe(0);
    expect(finished.json.row).toMatchObject({ step: "debug-run-tests", source: "ci", failures: 2 });
    expect(stepDone(counted)).toBe(true);

    const different = ciFinishFixture();
    different.row.failures = 2;
    different.save();
    const wrong = await run(different.cwd, [...different.args, "--failures=3"]);
    expect(wrong.code).not.toBe(0);
    expect(stepDone(different)).toBe(false);

    const uncounted = ciFinishFixture();
    const refused = await run(uncounted.cwd, [...uncounted.args, "--failures=2"]);
    expect(refused.code).not.toBe(0);
    expect(stepDone(uncounted)).toBe(false);
  });

  it("preserves local clamp enforcement when completing test rounds", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/local-round-1.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Local checks\n\nOne local test passed.\n",
    );
    write(
      cwd,
      "logs/status.jsonl",
      [
        { type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" },
        {
          type: "test-run",
          workflow: "debug",
          step: "debug-run-tests",
          at: "2026-10-01T00:00:01Z",
          attempt: 1,
          run: 1,
          source: "local",
          verdict: "PASS",
          exitCode: 0,
          failures: 0,
          scope: "pnpm bkit:gate:static-unit",
          log: "logs/local.log",
          artifact: "logs/local-round-1.md",
        },
      ]
        .map((value) => JSON.stringify(value))
        .join("\n") + "\n",
    );
    const result = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=debug",
      "--step=debug-run-tests",
      "--attempt=1",
      "--artifact=logs/local-round-1.md",
      "--field=source=local",
      "--clamp-log=debug-run-tests:1",
      "--commit=none",
    ]);
    expect(result.code).not.toBe(0);
    expect(`${result.err} ${JSON.stringify(result.json)}`).toMatch(/clamp/i);
    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).not.toContain(
      '"type":"step-done"',
    );
  });
});

describe("progress command output", () => {
  it("finish prints progressLine", async () => {
    const cwd = repo();
    const r = await run(cwd, [
      "steps",
      "finish",
      ...STEP,
      "--group=1",
      "--attempt=1",
      "--verdict=FAIL",
      "--failures=2",
      "--artifact=logs/verify-1.md",
      "--commit=none",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.progressLine).toBe(
      "Progress: █████░░░░░ 50% · Step 8/16 Plan Verify · Group 1 of 1",
    );
    expect(r.json.row).not.toHaveProperty("progressLine");
    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf8")).not.toContain(
      "progressLine",
    );
  });

  it("done prints progressLine", async () => {
    const cwd = repo();
    const r = await run(cwd, ["steps", "done", ...STEP, "--group=1", "--commit=none"]);
    expect(r.code).toBe(0);
    expect(r.json.progressLine).toBe(
      "Progress: █████░░░░░ 50% · Step 8/16 Plan Verify · Group 1 of 1",
    );
    const out: string[] = [];
    const code = await runCommand(
      ["steps", "done", ...STEP, "--group=1", "--commit=none"],
      COMMANDS,
      {
        classicVerbs: new Set(),
        cwd,
        io: { stdout: (text) => out.push(text), stderr: () => undefined },
      },
    );
    expect(code).toBe(0);
    expect(out.join("")).toContain(`progressLine: ${r.json.progressLine}`);
    expect(r.json.row).not.toHaveProperty("progressLine");
  });

  it("progress output metadata", () => {
    for (const [noun, verbs] of [
      ["steps", ["done", "finish", "gate"]],
      ["context", ["finalise"]],
      ["runs", ["dispatch"]],
      ["workflows", ["close"]],
    ] as const) {
      const spec = COMMANDS.find((entry) => entry.noun === noun)!;
      for (const verb of verbs)
        expect(spec.verbs[verb]!.output, `${noun} ${verb}`).toHaveProperty("progressLine");
    }
    expect(stepsCommand.verbs.gate!.flags?.some((flag) => flag.name === "progress-number")).toBe(
      true,
    );
  });

  it("gate progress number validation", async () => {
    const cwd = repo();
    await run(cwd, ["steps", "done", ...STEP, "--group=1", "--attempt=1", "--commit=none"]);
    const args = ["steps", "gate", ...STEP, "--group=1", "--attempt=1"];
    for (const value of ["0", "17", "1.5", "not-a-number"]) {
      const result = await run(cwd, [...args, `--progress-number=${value}`]);
      expect(result.code, value).not.toBe(0);
      expect(result.json?.progressLine).toBeUndefined();
    }
    const good = await run(cwd, [...args, "--progress-number=8"]);
    expect(good.code).toBe(0);
    expect(good.json.progressLine).toBe(
      "Progress: █████░░░░░ 50% · Step 8/16 Plan Verify · Group 1 of 1",
    );
    const badGate = await run(cwd, [...args, "--artifact=logs/missing.md", "--progress-number=8"]);
    expect(badGate.code).not.toBe(0);
    expect(badGate.json?.progressLine).toBeUndefined();
  });
});

describe("bkit steps done", () => {
  it("captures parentSha first, writes the row, then commits on top of it", async () => {
    const cwd = repo();
    const before = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, doneArgs("--attempt=next"));
    expect(r.code).toBe(0);
    expect(r.json.row).toMatchObject({
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      status: "DONE",
      parentSha: before,
      verdict: "FAIL",
      failures: 2,
      group: 1,
      attempt: 1,
      artifacts: ["logs/verify-1.md"],
    });
    expect(r.json.commit).toBe(git(cwd, "rev-parse", "HEAD"));
    expect(git(cwd, "rev-parse", "HEAD~1")).toBe(before);
    expect(git(cwd, "status", "--porcelain")).toBe("");
    expect(JSON.parse(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8"))).toEqual(
      r.json.row,
    );
  });

  it("done --group writes group on the row", async () => {
    const cwd = repo();
    const r = await run(cwd, [...doneArgs().filter((a) => a !== "--group=1"), "--group=2"]);
    expect(r.code).toBe(0);
    expect(r.json.row).toMatchObject({ group: 2 });
    expect(r.json.row).not.toHaveProperty("subPlan");
  });

  it("--attempt=next advances with each row, so the next parentSha differs", async () => {
    const cwd = repo();
    const first = await run(cwd, doneArgs("--attempt=next"));
    const second = await run(cwd, doneArgs("--attempt=next"));
    expect(second.json.row.attempt).toBe(2);
    expect(second.json.row.parentSha).toBe(first.json.commit);
  });

  it("--commit=none writes the row and leaves it uncommitted", async () => {
    const cwd = repo();
    const r = await run(cwd, [
      "steps",
      "done",
      ...STEP,
      "--commit=none",
      "--artifact=logs/verify-1.md",
    ]);
    expect(r.json.commit).toBeNull();
    expect(r.json.row.uncommitted).toBe(true);
    expect(git(cwd, "status", "--porcelain")).toContain("logs/");
  });

  it("build-group-start records parentSha and group", async () => {
    const cwd = repo();
    const before = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, [
      "steps",
      "done",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-group-start",
      "--group=2",
      "--commit=none",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.row).toMatchObject({
      step: "build-group-start",
      status: "DONE",
      parentSha: before,
      group: 2,
    });
    expect(r.json.commit).toBeNull();
  });

  it("carries extra fields, parsed as JSON when they are JSON", async () => {
    const cwd = repo();
    const r = await run(
      cwd,
      doneArgs(
        '--field=ciDispatch={"verdict":"PASS"}',
        "--field=clamped=true",
        "--field=note=plain text",
      ),
    );
    expect(r.json.row).toMatchObject({
      ciDispatch: { verdict: "PASS" },
      clamped: true,
      note: "plain text",
    });
  });

  it.each([
    [["--artifact=logs/missing.md"], 7, "does not exist"],
    [["--artifact=../outside.md"], 7, "is outside"],
  ])("refuses artifact %j before writing anything", async (flags, code, problem) => {
    const cwd = repo();
    const r = await run(cwd, ["steps", "done", ...STEP, "--message=m", ...flags]);
    expect(r.code).toBe(code);
    expect(r.err).toContain(problem);
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it("refuses an empty artifact", async () => {
    const cwd = repo();
    write(cwd, "logs/empty.md", "");
    expect(
      (await run(cwd, ["steps", "done", ...STEP, "--message=m", "--artifact=logs/empty.md"])).code,
    ).toBe(7);
  });

  it.each([
    [["--verdict=PASS", "--failures=1"], "PASS needs failures=0"],
    [["--verdict=FAIL", "--failures=0"], "FAIL needs failures>0"],
    [["--verdict=MAYBE"], "--verdict must be"],
    [["--strategy=STANDARD"], "unknown flag"],
    [["--failures=-1"], "non-negative integer"],
    [["--field=verdict=PASS"], "cannot set verdict"],
    [["--status=SKIPPED"], "--status must be"],
  ])("rejects %j", async (flags, problem) => {
    const cwd = repo();
    const r = await run(cwd, ["steps", "done", ...STEP, "--message=m", ...flags]);
    expect(r.code).toBe(2);
    expect(r.err).toContain(problem);
  });

  it("needs a message unless --commit=none", async () => {
    expect((await run(repo(), ["steps", "done", ...STEP])).code).toBe(2);
  });

  it("reports a failed commit with exit 8 without writing the row", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, ".git/hooks"), { recursive: true });
    write(cwd, ".git/hooks/pre-commit", "#!/bin/sh\necho blocked >&2\nexit 1\n");
    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);
    const r = await run(cwd, doneArgs());
    expect(r.code).toBe(8);
    expect(r.err).toContain("blocked");
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it("a failed commit leaves no row staged in the index", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, ".git/hooks"), { recursive: true });
    write(cwd, ".git/hooks/pre-commit", "#!/bin/sh\necho blocked >&2\nexit 1\n");
    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);
    const r = await run(cwd, doneArgs());
    expect(r.code).toBe(8);
    // The rollback takes the row off disk, so the index must lose it too: a pathspec-less
    // commit would otherwise carry the row the failed attempt was refused. Nothing else
    // the attempt staged is left behind either — the index matches the rolled-back tree.
    const staged = git(cwd, "diff", "--cached", "--name-only");
    expect(staged).not.toContain("status.jsonl");
    expect(staged).toBe("");
  });

  /** `repo()` with a failing pre-commit `hook`; `rows` seeds a committed `logs/status.jsonl`. */
  function hookedRepo(hook: string, rows = '{"type":"x","n":1}\n') {
    const cwd = repo();
    if (rows !== "") {
      write(cwd, "logs/status.jsonl", rows);
      git(cwd, "add", "-A");
      git(cwd, "commit", "-q", "-m", "base");
    }
    fs.mkdirSync(path.join(cwd, ".git/hooks"), { recursive: true });
    write(cwd, ".git/hooks/pre-commit", `#!/bin/sh\n${hook}\n`);
    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);
    return cwd;
  }
  /** A pre-commit body standing in for a writer that appends during the commit window. */
  const OTHER_WRITER = `printf '{"type":"other-writer"}\\n' >> logs/status.jsonl\necho blocked >&2\nexit 1`;
  const statusText = (cwd: string) => fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8");

  it("a failed commit restores an already-staged status.jsonl to its pre-attempt index entry", async () => {
    const cwd = hookedRepo("echo blocked >&2\nexit 1");
    fs.appendFileSync(path.join(cwd, "logs/status.jsonl"), '{"type":"x","n":2}\n');
    git(cwd, "add", "logs/status.jsonl");
    // A partially staged file: one change staged, a later one left in the working tree.
    write(cwd, "logs/verify-1.md", "staged\n");
    git(cwd, "add", "logs/verify-1.md");
    write(cwd, "logs/verify-1.md", "Verdict: FAIL\nFailures: 2\n\n<!-- verdict:end -->\n");
    const indexBefore = git(cwd, "ls-files", "-s");
    const r = await run(cwd, doneArgs());
    expect(r.code).toBe(8);
    expect(git(cwd, "show", ":logs/status.jsonl")).toBe('{"type":"x","n":1}\n{"type":"x","n":2}');
    expect(git(cwd, "ls-files", "-s")).toBe(indexBefore);
    expect(git(cwd, "show", ":logs/verify-1.md")).toBe("staged");
  });

  it("a failed commit keeps a caller-staged path that a bracketed new path glob-matches", async () => {
    const cwd = hookedRepo("echo blocked >&2\nexit 1");
    fs.mkdirSync(path.join(cwd, "src"));
    write(cwd, "src/i.tsx", "caller staged\n");
    git(cwd, "add", "src/i.tsx");
    write(cwd, "src/[id].tsx", "run made\n");
    const r = await run(cwd, doneArgs());
    expect(r.code).toBe(8);
    expect(git(cwd, "diff", "--cached", "--name-only")).toBe("src/i.tsx");
  });

  it("a failed commit whose status.jsonl gained another writer's row does not report nothing written", async () => {
    const cwd = hookedRepo(OTHER_WRITER);
    const r = await run(cwd, doneArgs());
    expect(r.code).toBe(82);
    expect(r.err).toContain("blocked");
    expect(r.err).not.toContain("no row written");
    expect(r.err).toContain(`stays in ${path.join(cwd, "logs/status.jsonl")}`);
    expect(statusText(cwd).match(/"step-done"/g)).toHaveLength(1);
    expect(statusText(cwd)).toContain("other-writer");
  });

  it("a failed first-row commit keeps a row another writer appended during the commit", async () => {
    const cwd = hookedRepo(OTHER_WRITER, "");
    const r = await run(cwd, doneArgs());
    expect(r.code).toBe(82);
    expect(statusText(cwd)).toContain("other-writer");
  });

  it("a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index", async () => {
    const cwd = hookedRepo("rm -f logs/status.jsonl\necho blocked-by-hook >&2\nexit 1");
    const r = await run(cwd, doneArgs());
    expect(r.code).toBe(8);
    expect(r.err).toContain("blocked-by-hook");
    expect(git(cwd, "diff", "--cached", "--name-only")).toBe("");
  });
});

describe("bkit steps verdict", () => {
  it("returns the verdict and every header field", async () => {
    const r = await run(repo(), [
      "steps",
      "verdict",
      "--file=logs/verify-1.md",
      "--field=Failures",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      verdict: "FAIL",
      fields: { Verdict: "FAIL", Failures: "2", Fixable: "true", Tasks: "none", Loosened: "none" },
    });
  });

  it("reads a header with a leftover Fingerprint line", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/old.md",
      "Verdict: PASS\nFingerprint: 0000000000000000\n<!-- verdict:end -->\n\n# Body edited later\n",
    );
    const r = await run(cwd, ["steps", "verdict", "--file=logs/old.md"]);
    expect(r.err).not.toMatch(/Fingerprint mismatch|stale/);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "PASS" });
  });

  it("a missing artifact exits 4", async () => {
    const cwd = repo();
    expect((await run(cwd, ["steps", "verdict", "--file=logs/a.md"])).code).toBe(4);
  });

  it.each([
    ["empty", "", 4],
    ["pending", "Verdict: PENDING\n<!-- verdict:end -->\n", 5],
    ["no marker", "Verdict: PASS\n", 6],
    ["disallowed", "Verdict: GREAT\n<!-- verdict:end -->\n", 6],
    ["bad failures", "Verdict: PASS\nFailures: some\n<!-- verdict:end -->\n", 6],
  ])("%s artifact exits %#", async (_, body, code) => {
    const cwd = repo();
    write(cwd, "logs/a.md", body);
    expect((await run(cwd, ["steps", "verdict", "--file=logs/a.md"])).code).toBe(code);
  });

  it("a required field that is absent is invalid (re-prompt)", async () => {
    const cwd = repo();
    write(cwd, "logs/a.md", "Verdict: PASS\n<!-- verdict:end -->\n");
    expect(
      (await run(cwd, ["steps", "verdict", "--file=logs/a.md", "--field=Strategy"])).code,
    ).toBe(6);
  });

  it("takes the allowed values from the subagent's own prompt, or from --allowed", async () => {
    expect(promptVerdicts("bkit-build-plan-verify")).toEqual(["PASS", "CONCERNS", "FAIL"]);
    const cwd = repo();
    write(cwd, "logs/c.md", "Verdict: SPLIT\n<!-- verdict:end -->\n");
    expect((await run(cwd, ["steps", "verdict", "--file=logs/c.md"])).code).toBe(6);
    expect(
      (await run(cwd, ["steps", "verdict", "--file=logs/c.md", "--agent=bkit-build-plan-verify"]))
        .code,
    ).toBe(6);
    expect(
      (await run(cwd, ["steps", "verdict", "--file=logs/c.md", "--allowed=SINGLE,SPLIT"])).code,
    ).toBe(0);
  });

  it("only reads above the marker", () => {
    const cwd = repo();
    write(
      cwd,
      "logs/b.md",
      "Verdict: PASS\n<!-- verdict:end -->\nVerdict: FAIL\nStatus: PENDING\n",
    );
    expect(readHeader(path.join(cwd, "logs/b.md"), ["PASS", "FAIL"])).toMatchObject({
      ok: true,
      verdict: "PASS",
    });
  });
});

describe("bkit steps gate", () => {
  const gate = (cwd: string, ...extra: string[]) =>
    run(cwd, ["steps", "gate", ...STEP, "--group=1", "--artifact=logs/verify-1.md", ...extra]);

  it("passes after done wrote the row for the artifact", async () => {
    const cwd = repo();
    await run(cwd, doneArgs("--attempt=next"));
    const r = await gate(cwd, "--verdict-required", "--attempt=1");
    expect(r.code).toBe(0);
    expect(r.json.pass).toBe(true);
    expect(r.json.checks.map((c: { check: string }) => c.check)).toEqual([
      "artifact logs/verify-1.md",
      "placeholders logs/verify-1.md",
      "verdict logs/verify-1.md",
      "status row",
    ]);
  });

  it("fails when no row was written for the step", async () => {
    const cwd = repo();
    write(cwd, "logs/status.jsonl", "");
    const r = await gate(cwd);
    expect(r.code).toBe(1);
    expect(r.err).toContain("no DONE build-plan-verify row");
  });

  it("--ref reads the status file as committed on that ref, not from disk", async () => {
    const cwd = repo();
    await run(cwd, doneArgs("--attempt=next"));
    fs.rmSync(path.join(cwd, "logs/status.jsonl"));
    expect((await gate(cwd)).code).toBe(3);
    const r = await gate(cwd, "--ref=HEAD");
    expect(r.code).toBe(0);
    expect(r.json.pass).toBe(true);
  });

  it("--ref exits 3 when the ref does not carry the status file", async () => {
    const cwd = repo();
    await run(cwd, doneArgs("--attempt=next"));
    const r = await gate(cwd, "--ref=HEAD~1");
    expect(r.code).toBe(3);
    expect(r.err).toContain("HEAD~1:logs/status.jsonl");
  });

  it("fails on a placeholder left in the artifact", async () => {
    const cwd = repo();
    await run(cwd, doneArgs());
    fs.appendFileSync(path.join(cwd, "logs/verify-1.md"), "\n## Notes\n\nPENDING\n");
    const r = await gate(cwd);
    expect(r.code).toBe(1);
    expect(r.err).toMatch(/placeholders logs\/verify-1.md: PENDING left on line\(s\) \d+/);
  });

  it("fails when the row's verdict differs from the artifact's", async () => {
    const cwd = repo();
    await run(cwd, [
      "steps",
      "done",
      ...STEP,
      "--verdict=PASS",
      "--failures=0",
      "--group=1",
      "--artifact=logs/verify-1.md",
      "--message=m",
    ]);
    const r = await gate(cwd, "--verdict-required");
    expect(r.code).toBe(1);
    expect(r.err).toContain("row verdict PASS differs from the artifact's FAIL");
  });

  it("fails when the row does not list the artifact, or carries another attempt", async () => {
    const cwd = repo();
    write(cwd, "logs/other.md", "x\n");
    await run(cwd, [
      "steps",
      "done",
      ...STEP,
      "--group=1",
      "--attempt=1",
      "--artifact=logs/other.md",
      "--message=m",
    ]);
    expect((await gate(cwd)).err).toContain("row does not list logs/verify-1.md");
    expect((await gate(cwd, "--attempt=2")).err).toContain("with attempt 2");
  });

  it("fails on a missing artifact", async () => {
    const cwd = repo();
    await run(cwd, doneArgs());
    fs.rmSync(path.join(cwd, "logs/verify-1.md"));
    expect((await gate(cwd)).err).toContain(
      "artifact logs/verify-1.md: logs/verify-1.md does not exist",
    );
  });
});

describe("status row field names", () => {
  it("writes attempt 0 rather than dropping it", async () => {
    const cwd = repo();
    const r = await run(cwd, doneArgs("--attempt=0"));
    expect(r.code).toBe(0);
    expect(r.json.row.attempt).toBe(0);
    expect(JSON.parse(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).attempt).toBe(
      0,
    );
  });

  it("refuses a negative or non-integer attempt (2)", async () => {
    const cwd = repo();
    expect((await run(cwd, doneArgs("--attempt=-1"))).code).toBe(2);
    expect((await run(cwd, doneArgs("--attempt=1.5"))).code).toBe(2);
  });

  it("records a verdict outside PASS|CONCERNS|FAIL as `verdict`, from the --allowed set", async () => {
    const cwd = repo();
    write(cwd, "logs/check.md", "Verdict: STOP\n\n<!-- verdict:end -->\n");
    const args = [
      "steps",
      "done",
      "--file=logs/status.jsonl",
      "--workflow=plan",
      "--step=plan-generate",
      "--verdict=STOP",
      "--attempt=1",
      "--artifact=logs/check.md",
      "--commit=none",
    ];
    const r = await run(cwd, [...args, "--allowed=GO,STOP"]);
    expect(r.code).toBe(0);
    expect(r.json.row).toMatchObject({ verdict: "STOP" });
    // Without --allowed the default PASS|CONCERNS|FAIL set refuses it.
    expect((await run(cwd, args)).code).toBe(2);
    const g = await run(cwd, [
      "steps",
      "gate",
      "--file=logs/status.jsonl",
      "--workflow=plan",
      "--step=plan-generate",
      "--attempt=1",
      "--artifact=logs/check.md",
      "--verdict-required",
      "--allowed=GO,STOP",
    ]);
    expect(g.code).toBe(0);
  });

  it("records a create-PR row's URL in artifacts, not a prUrl field", async () => {
    const cwd = repo();
    const url = "https://github.com/o/r/pull/7";
    const r = await run(cwd, [
      "steps",
      "done",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-create-pr",
      `--artifact=${url}`,
      "--commit=none",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.row.artifacts).toEqual([url]);
    expect(r.json.row).not.toHaveProperty("prUrl");
  });

  it("the ship timeout row keeps its snake_case timeout_s key", async () => {
    const cwd = repo();
    write(cwd, "logs/status.jsonl", "");
    const r = await run(cwd, [
      "status",
      "row",
      "--file=logs/status.jsonl",
      "--workflow=ship",
      "--type=ship-revalidate-timeout",
      "--field=attempt=0",
      "--field=timeout_s=600",
    ]);
    expect(r.code).toBe(0);
    const row = JSON.parse(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8").trim());
    expect(row).toMatchObject({ attempt: 0, timeout_s: 600 });
    expect(row).not.toHaveProperty("timeoutS");
  });
});

/** The text of every shipped workflow file. */
function shippedWorkflows(): string[] {
  const dir = path.join(REPO_ROOT, ".bkit", "core", "workflows");
  return fs
    .readdirSync(dir)
    .filter((n) => /^bkit-.*\.md$/.test(n))
    .map((n) => fs.readFileSync(path.join(dir, n), "utf-8"));
}

/** The row fields each workflow's `steps done|finish` call writes, read from the workflow texts. */
function workflowRowFields(texts: string[] = shippedWorkflows()): Record<string, string[]> {
  const written: Record<string, string[]> = {};
  for (const source of texts) {
    const text = source.replace(/\\\n\s*/g, " ");
    for (const line of text.split("\n")) {
      // `context finalise --record` writes the context-fetch row with this run's attempt.
      if (/"\{BKIT\}" context finalise\b.*--record\b/.test(line)) {
        written["debug/context-fetch"] = ["attempt"];
        continue;
      }
      if (!/"\{BKIT\}" steps (done|finish)\b/.test(line)) continue;
      const workflow = /--workflow=([a-z]+)/.exec(line)?.[1];
      const step = /--step=([a-z0-9-]+)/.exec(line)?.[1];
      if (!workflow || !step) continue;
      // `steps finish` takes a test step's scope from its test-run row, not from a flag.
      const derived = / steps finish /.test(line) && TEST_RUN_STEPS.has(`${workflow}/${step}`);
      const fields = [
        /--attempt(-of)?[= ]/.test(line) ? "attempt" : "",
        derived || /--field="?scope=|--scope=/.test(line) ? "scope" : "",
      ].filter(Boolean);
      if (fields.length) written[`${workflow}/${step}`] = fields;
    }
  }
  return written;
}

describe("bkit steps gate checks attempt / scope where the step writes them", () => {
  /** Write a row with `steps done --commit=none`, then gate it. */
  async function rowThenGate(workflow: string, step: string, done: string[], gate: string[] = []) {
    const cwd = repo();
    const base = ["--file=logs/status.jsonl", `--workflow=${workflow}`, `--step=${step}`];
    expect((await run(cwd, ["steps", "done", ...base, ...done, "--commit=none"])).code).toBe(0);
    return run(cwd, ["steps", "gate", ...base, ...gate]);
  }

  it("fails a row missing its attempt", async () => {
    const r = await rowThenGate("build", "build-plan-verify", ["--group=1"], ["--group=1"]);
    expect(r.code).toBe(1);
    expect(r.err).toContain("row is missing attempt");
  });

  it("passes attempt 0, and gate --attempt=0 matches it", async () => {
    const r = await rowThenGate("build", "build-challenge", ["--attempt=0"], ["--attempt=0"]);
    expect(r.code).toBe(0);
  });

  it("passes a diagnose row with only attempt (no strategy)", async () => {
    const withAttempt = await rowThenGate("build", "build-failure-diagnose", ["--attempt=1"]);
    expect(withAttempt.code).toBe(0);
  });

  it("fails a run-tests row missing its scope, and an empty scope", async () => {
    const without = await rowThenGate("build", "build-run-tests", ["--attempt=1"]);
    expect(without.err).toContain("row is missing scope");
    const empty = await rowThenGate("debug", "debug-run-tests", ["--attempt=1", "--field=scope="]);
    expect(empty.code).toBe(1);
    expect(empty.err).toContain("row is missing scope");
    const ok = await rowThenGate("build", "build-run-tests", ["--attempt=1", "--field=scope=unit"]);
    expect(ok.code).toBe(0);
  });

  it("steps finish records attempt and scope on a build-holistic-gate row", async () => {
    const cwd = repo();
    const finish = (...extra: string[]) =>
      run(cwd, [
        "steps",
        "finish",
        "--file=logs/status.jsonl",
        "--workflow=build",
        "--step=build-holistic-gate",
        "--attempt=2",
        "--commit=none",
        ...extra,
      ]);
    const unrecorded = await finish();
    expect(unrecorded.code).toBe(2);
    expect(unrecorded.err).toContain("test-run");
    write(
      cwd,
      "logs/status.jsonl",
      [
        { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
        {
          type: "test-run",
          workflow: "build",
          step: "build-holistic-gate",
          at: "2026-10-01T00:00:01Z",
          attempt: 2,
          verdict: "FAIL",
          scope: "pnpm bkit:gate:changed",
        },
      ]
        .map((value) => JSON.stringify(value))
        .join("\n") + "\n",
    );
    const r = await finish();
    expect(r.code, r.err).toBe(0);
    expect(r.json.row).toMatchObject({
      step: "build-holistic-gate",
      attempt: 2,
      scope: "pnpm bkit:gate:changed",
    });
    expect(r.json.progressLine).toContain("Plan Verify Holistic");
  });

  it("names every missing field at once", async () => {
    const r = await rowThenGate("build", "build-run-tests", []);
    expect(r.err).toContain("row is missing attempt, scope");
  });

  it("asks nothing of a step that writes none of them", async () => {
    expect((await rowThenGate("build", "build-branch-sync", [])).code).toBe(0);
  });

  it("ROW_FIELDS lists exactly the fields each workflow's `steps done|finish` call writes", () => {
    const table = Object.fromEntries(Object.entries(ROW_FIELDS).map(([k, v]) => [k, [...v]]));
    expect(workflowRowFields()).toEqual(table);
  });
});

describe("ledger writer references", () => {
  it("every configured writer has a prompt file", () => {
    const prompts = path.join(REPO_ROOT, ".bkit", "core", "prompts");
    const named = [
      ...DEFERRAL_WRITERS,
      ...Object.values(KIND_WRITERS)
        .map((w) => w.subagents)
        .filter((s): s is ReadonlySet<string> => s instanceof Set)
        .flatMap((s) => [...s]),
    ];
    expect(named.filter((n) => !fs.existsSync(path.join(prompts, `${n}.md`)))).toEqual([]);
  });
});

describe("placeholderLines", () => {
  it("locates visible reviewer draft markers beside completed editor comments", () => {
    const file = path.join(repo(), "logs/notes.md");
    fs.writeFileSync(
      file,
      [
        "# Documentation review",
        "PENDING <!-- Assigned to the author -->",
        "- [ ] PENDING <!-- Waiting for the revised guide -->",
        "The guide documents the PENDING status.",
        "```text",
        "PENDING",
        "```",
      ].join("\n"),
    );
    expect(placeholderLines(file)).toEqual([2, 3]);
  });

  it("flags a bare PENDING or a field left at PENDING, not prose that mentions it", () => {
    const d = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ph-"));
    dirs.push(d);
    const f = path.join(d, "a.md");
    fs.writeFileSync(f, "Scope: PENDING\nPENDING\n[PENDING]\nThe PENDING rows were cleared.\n");
    expect(placeholderLines(f)).toEqual([1, 2, 3]);
  });

  it("flags a placeholder behind a list marker, table pipe, bold label or code span, not prose naming it", () => {
    const file = path.join(repo(), "logs/notes.md");
    fs.writeFileSync(
      file,
      [
        "# Report",
        "`PENDING`",
        "**Root cause:** PENDING",
        "| Task 3 | PENDING |",
        "- PENDING",
        "2. [PENDING].",
        "Status was PENDING before the rerun.",
        "`PENDING` → `COMPLETE` is the next transition.",
        "| PENDING rows | 3 |",
        "Initially set to `PENDING`.",
        "DONE — Gap 1: finish now refuses a header left at `Strategy: PENDING`.",
        "- TASK 2: the stub's Scope line reads `Scope: PENDING`.",
        "The check now flags a line left at `Scope: PENDING`.",
        "```text",
        "PENDING",
        "```",
        "<!-- PENDING -->",
      ].join("\n"),
    );
    expect(placeholderLines(file)).toEqual([2, 3, 4, 5, 6]);
  });

  it.each([
    "Root cause: PENDING",
    "**Root cause:** PENDING",
    "`Strategy: PENDING`",
    "Strategy: `PENDING`.",
    "| Scope: PENDING |",
  ])("flags the short label left at PENDING in %s", (line) => {
    const file = path.join(repo(), "logs/notes.md");
    fs.writeFileSync(file, `# Report\n${line}\n`);
    expect(placeholderLines(file)).toEqual([2]);
  });
});

// ---------------------------------------------------------------------------

describe("bkit steps finish", () => {
  const FINISH = ["steps", "finish", "--file=logs/status.jsonl", "--workflow=build"];

  it("a commit hook does not see the settings of bkit's own Git calls", async () => {
    // Only the environment of the call may give the hook a `safe.bareRepository`.
    vi.stubEnv("GIT_CONFIG_GLOBAL", "/dev/null");
    vi.stubEnv("GIT_CONFIG_NOSYSTEM", "1");
    onTestFinished(() => void vi.unstubAllEnvs());
    const cwd = repo();
    const scratch = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-hook-saw-")));
    dirs.push(scratch);
    const saw = path.join(scratch, "saw");
    fs.mkdirSync(path.join(cwd, ".git/hooks"), { recursive: true });
    write(
      cwd,
      ".git/hooks/pre-commit",
      `#!/bin/sh\necho "bare=$(git config --get safe.bareRepository)" > "${saw}"\necho "count=$GIT_CONFIG_COUNT" >> "${saw}"\n`,
    );
    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);
    const artifact = "logs/build-install-skills.md";
    write(
      cwd,
      artifact,
      "## Already Installed\n\nNone.\n\n## Newly Installed\n\nNone.\n\n## Skills by Group\n\n- Group 1: None.\n",
    );
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-install-skills",
      "--attempt=1",
      `--artifact=${artifact}`,
      "--message=chore(1-x): install-skills",
    ]);
    expect(r.code, r.err).toBe(0);
    expect(fs.readFileSync(saw, "utf-8")).toBe("bare=\ncount=\n");
  });

  it("build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed", async () => {
    const cwd = repo();
    const artifact = "logs/build-install-skills.md";
    const bullet = "- `.agents/skills/keep-me/` — `owner/repo@keep-me`";
    write(
      cwd,
      artifact,
      `## Already Installed\n\nNone.\n\n## Newly Installed\n\n${bullet}\n\n## Skills by Group\n\n- Group 1: None.\n`,
    );
    git(cwd, "add", artifact);
    git(cwd, "commit", "-q", "-m", "first install run");
    // The second run finds the skill on disk and rewrites the file without the record.
    write(
      cwd,
      artifact,
      "## Already Installed\n\n- `.agents/skills/keep-me/`\n\n## Newly Installed\n\nNone.\n\n## Skills by Group\n\n- Group 1: None.\n",
    );
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-install-skills",
      "--attempt=1",
      `--artifact=${artifact}`,
      "--message=chore(1-x): install-skills",
    ]);
    expect(r.code).toBe(0);
    expect(fs.readFileSync(path.join(cwd, artifact), "utf-8")).toContain(bullet);
    expect(git(cwd, "show", `HEAD:${artifact}`)).toContain(bullet);
  });

  it("preserves challenge findings in the event when a later round overwrites the report", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/challenge.md",
      [
        "Verdict: FAIL",
        "Failures: 1",
        "<!-- verdict:end -->",
        "## Findings Log",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Handle missing value.",
        "  **Severity:** CRITICAL · **Fixable:** true · **Location:** `a.ts:10`",
        "  - **DONE WHEN:** Missing values work.",
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `missing value` fails on null",
        "<!-- bkit:task 1 end -->",
      ].join("\n"),
    );
    const args = [
      ...FINISH,
      "--step=build-challenge",
      "--attempt=1",
      "--field=round=1",
      "--agent=bkit-build-challenge-1",
      "--artifact=logs/challenge.md",
      "--commit=none",
    ];
    const r = await run(cwd, args);
    expect(r.code).toBe(0);
    expect(r.json.row.challengeFindings).toEqual([
      {
        id: "C1-1",
        key: "a.ts:10|CRITICAL|Handle missing value.",
        severity: "CRITICAL",
        location: "a.ts:10",
        title: "Handle missing value.",
        goal: "in",
        confidence: "likely",
        confidenceMarked: false,
      },
    ]);
    write(
      cwd,
      "logs/challenge.md",
      "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n## Findings Log\nNone\n",
    );
    const events = fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8");
    expect(events).toContain('"location":"a.ts:10"');
    expect(events).toContain('"severity":"CRITICAL"');
    expect(events).toContain('"goal":"in"');
  });

  it("records each challenge finding's goal in the step row's snapshot", async () => {
    const cwd = repo();
    /** `mark` is the whole ` · **Goal:** x` tail, or empty for a finding with no mark. */
    const block = (n: number, sev: string, loc: string, mark: string) => [
      `<!-- bkit:task ${n} start -->`,
      `- [ ] **TASK ${n}:** Finding ${n}.`,
      `  **Severity:** ${sev} · **Fixable:** true · **Location:** \`${loc}\`${mark}`,
      `  - **DONE WHEN:** finding ${n} is gone.`,
      "  - **TEST FIRST:**",
      `    - \`a.test.ts\` \`finding ${n}\` fails on the bug`,
      `<!-- bkit:task ${n} end -->`,
    ];
    write(
      cwd,
      "logs/challenge.md",
      [
        "Verdict: CONCERNS",
        "Failures: 0",
        "<!-- verdict:end -->",
        "## Findings Log",
        ...block(1, "MEDIUM", "a.ts:10", " · **Goal:** out"),
        ...block(2, "MEDIUM", "b.ts:20", " · **Goal:** unnamed-attacker"),
        ...block(3, "HIGH", "c.ts:30", " · **Goal:** unnamed-attacker"),
        ...block(4, "MEDIUM", "d.ts:40", " · **Goal:** in"),
        ...block(5, "MEDIUM", "e.ts:50", ""),
      ].join("\n"),
    );
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-challenge",
      "--attempt=1",
      "--field=round=1",
      "--agent=bkit-build-challenge-1",
      "--artifact=logs/challenge.md",
      "--commit=none",
    ]);
    expect(r.code).toBe(0);
    const goals = Object.fromEntries(
      (r.json.row.challengeFindings as Array<{ location: string; goal: string }>).map((f) => [
        f.location,
        f.goal,
      ]),
    );
    expect(goals).toEqual({
      "a.ts:10": "out",
      "b.ts:20": "out",
      "c.ts:30": "in",
      "d.ts:40": "in",
      "e.ts:50": "in",
    });
  });

  it("steps finish refuses route=continue that decisions skip would refuse", async () => {
    const cwd = repo();
    const pause = (gate: string[]) =>
      [
        "Status: DECIDED",
        "From: verify",
        "Group: 1",
        ...gate,
        "Source changed: false",
        "",
        "**Q1 — Task 3 gap:** accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — minor",
        "Decision: Accept — minor",
        "",
      ].join("\n");
    // Run 1 started before the engine marked its start row, so these old files read as written.
    const started = `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`;
    const verified = `${JSON.stringify({
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      status: "DONE",
      at: "2026-10-01T00:10:00Z",
      artifacts: [],
      parentSha: git(cwd, "rev-parse", "HEAD"),
      group: 1,
    })}\n`;
    write(cwd, "logs/status.jsonl", started + verified);
    git(cwd, "add", "logs/status.jsonl");
    git(cwd, "commit", "-q", "-m", "verify step");
    write(cwd, "logs/build-decision-1-1.md", pause(["Gate: FAIL"]));
    write(cwd, "logs/build-decision-1-2.md", pause([]));
    const finishDecision = (n: number) =>
      run(cwd, [
        ...FINISH,
        "--step=build-decision",
        `--attempt=${n}`,
        `--artifact=logs/build-decision-1-${n}.md`,
        "--field=route=continue",
        "--commit=none",
      ]);
    const refused = await finishDecision(1);
    expect(refused.code).toBe(1);
    expect(refused.err).toContain("Gate: FAIL");
    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).toBe(started + verified);
    const clean = await finishDecision(2);
    expect(clean.code).toBe(0);
    expect(clean.json.row).toMatchObject({ step: "build-decision", route: "continue" });
  });

  it("steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false", async () => {
    const cwd = repo();
    write(cwd, "a.ts", "export const a = 1;\n");
    git(cwd, "add", "a.ts");
    git(cwd, "commit", "-q", "-m", "source");
    const sha = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      "logs/build-decision-1-1.md",
      [
        "Status: DECIDED",
        "From: verify",
        "Group: 1",
        "Source changed: false",
        "",
        "**Q1 — Task 3 gap:** accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — minor",
        "Decision: Accept — minor",
        "",
      ].join("\n"),
    );
    const started = `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`;
    const verified = `${JSON.stringify({
      type: "step-done",
      workflow: "build",
      step: "build-plan-verify",
      status: "DONE",
      at: "2026-10-01T00:10:00Z",
      artifacts: [],
      parentSha: sha,
      group: 1,
    })}\n`;
    const finish = () =>
      run(cwd, [
        ...FINISH,
        "--step=build-decision",
        "--attempt=1",
        "--artifact=logs/build-decision-1-1.md",
        "--field=route=continue",
        "--commit=none",
      ]);
    const statusFile = path.join(cwd, "logs/status.jsonl");

    // No applicable verification row: the evidence is unknown, so the saved false header refuses.
    write(cwd, "logs/status.jsonl", started);
    const unknown = await finish();
    expect(unknown.code).toBe(1);
    expect(unknown.err).toMatch(/verif/i);
    expect(fs.readFileSync(statusFile, "utf-8")).toBe(started);

    // The verify step's own commit holds the row; an uncommitted edit is no source change since it.
    write(cwd, "logs/status.jsonl", started + verified);
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "chore(1-x): plan-verify attempt 1");
    write(cwd, "a.ts", "export const a = 2;\n");
    const uncommitted = await finish();
    expect(uncommitted.code).toBe(0);
    expect(uncommitted.json.row).toMatchObject({ step: "build-decision", route: "continue" });

    // The same edit committed after the verify step's commit is a source change: the engine's reading wins.
    write(cwd, "logs/status.jsonl", started + verified);
    git(cwd, "add", "a.ts");
    git(cwd, "commit", "-q", "-m", "fix: change a");
    const changed = await finish();
    expect(changed.code).toBe(1);
    expect(changed.err).toMatch(/source/i);
    expect(fs.readFileSync(statusFile, "utf-8")).toBe(started + verified);
  });

  it("steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause", async () => {
    const cwd = repo();
    const header = (status: string, attempt: number) => [
      `Status: ${status}`,
      "Question: VERIFY",
      "From: verify",
      "Pause step: 9",
      "Group: 1",
      `Verify attempt: ${attempt}`,
      "Plan: docs/plans/x-plan.md",
      "",
    ];
    // The first pause was left OPEN; a later verification (attempt 2) replaced its findings.
    write(
      cwd,
      "logs/build-decision-1-1.md",
      [
        ...header("OPEN", 1),
        "**Q1 — Task 3 gap:** accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — minor",
        "",
      ].join("\n"),
    );
    // The new pause that counters derive named after the superseded one, already answered.
    write(
      cwd,
      "logs/build-decision-1-2.md",
      [
        ...header("DECIDED", 2),
        "**Q1 — Task 4 gap:** accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: B) Fix now — real gap",
        "Decision: Fix now — real gap",
        "",
      ].join("\n"),
    );
    const rows = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-verify",
        status: "DONE",
        at: "2026-10-01T00:10:00Z",
        artifacts: [],
        parentSha: git(cwd, "rev-parse", "HEAD"),
        group: 1,
        attempt: 1,
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:20:00Z",
        file: "logs/build-decision-1-1.md",
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-verify",
        status: "DONE",
        at: "2026-10-01T00:30:00Z",
        artifacts: [],
        parentSha: git(cwd, "rev-parse", "HEAD"),
        group: 1,
        attempt: 2,
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-10-01T00:40:00Z",
        file: "logs/build-decision-1-2.md",
      },
    ];
    const statusText = rows.map((r) => JSON.stringify(r)).join("\n") + "\n";
    write(cwd, "logs/status.jsonl", statusText);

    const derived = await run(cwd, [
      "counters",
      "derive",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-decision",
      "--position=next",
    ]);
    expect(derived.code).toBe(0);
    expect(derived.json).toMatchObject({ value: 2, count: 0 });

    const r = await run(cwd, [
      ...FINISH,
      "--step=build-decision",
      "--attempt-of=build-decision:next",
      "--artifact=logs/build-decision-1-<attempt>.md",
      "--field=route=verify",
      "--commit=none",
    ]);
    expect(r.err).not.toContain("build-decision-1-2.md");
    expect(r.code).toBe(0);
    expect(r.json.attempt).toBe(2);
    expect(r.json.row).toMatchObject({
      step: "build-decision",
      route: "verify",
      attempt: 2,
      artifacts: ["logs/build-decision-1-2.md"],
    });
    const written = fs
      .readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")
      .split("\n")
      .filter((l) => l.includes('"step":"build-decision"'));
    expect(written).toHaveLength(1);
    expect(JSON.parse(written[0]!)).toMatchObject({
      attempt: 2,
      artifacts: ["logs/build-decision-1-2.md"],
    });

    // A third pause after the settled one takes a new number and never reuses pause 2's.
    const third = await run(cwd, [
      "counters",
      "derive",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-decision",
      "--position=next",
    ]);
    expect(third.code).toBe(0);
    expect(third.json).toMatchObject({ value: 3, count: 1 });
    write(
      cwd,
      "logs/build-decision-1-3.md",
      [
        ...header("DECIDED", 2),
        "**Q1 — Task 5 gap:** accept it?",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: B) Fix now — real gap",
        "Decision: Fix now — real gap",
        "",
      ].join("\n"),
    );
    // A new parentSha, so the fold never collapses this row into pause 2's row of the same second.
    git(cwd, "commit", "-q", "--allow-empty", "-m", "chore: later work");
    const thirdRow = await run(cwd, [
      ...FINISH,
      "--step=build-decision",
      "--attempt-of=build-decision:next",
      "--artifact=logs/build-decision-1-<attempt>.md",
      "--field=route=verify",
      "--commit=none",
    ]);
    expect(thirdRow.code, thirdRow.err).toBe(0);
    expect(thirdRow.json.row).toMatchObject({
      attempt: 3,
      artifacts: ["logs/build-decision-1-3.md"],
    });
  });

  it("reads the agent's header, derives the attempt, writes and commits the row, prints the comment", async () => {
    const cwd = repo();
    const before = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-plan-verify",
      "--group=1",
      "--attempt-of=build-plan-verify:next",
      "--agent=bkit-build-plan-verify",
      "--artifact=logs/verify-<attempt>.md",
      "--message=chore(1-x): plan-verify attempt <attempt>",
      "--number=7",
      "--title=Plan Verify",
      "--group-count=2",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "FAIL", failures: 2, attempt: 1, pass: true });
    expect(r.json.row).toMatchObject({
      step: "build-plan-verify",
      verdict: "FAIL",
      failures: 2,
      attempt: 1,
      group: 1,
      parentSha: before,
      artifacts: ["logs/verify-1.md"],
    });
    expect(r.json.parentSha).toBe(before);
    expect(git(cwd, "log", "-1", "--format=%s")).toBe("chore(1-x): plan-verify attempt 1");
    expect(r.json.comment).toContain(
      "### Step 7 — Plan Verify - Verdict: FAIL - Failures: 2 - Group: 1/2 - Attempt: 1",
    );
    expect(fs.readFileSync(r.json.commentFile, "utf-8")).toBe(r.json.comment);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).not.toContain("tmp/");
  });

  it("re-asks on a PENDING header (exit 5) and writes nothing", async () => {
    const cwd = repo();
    write(cwd, "logs/verify-1.md", "Verdict: PENDING\nFailures: 0\n<!-- verdict:end -->\n");
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-plan-verify",
      "--attempt=1",
      "--agent=bkit-build-plan-verify",
      "--artifact=logs/verify-1.md",
      "--commit=none",
    ]);
    expect(r.code).toBe(5);
    expect(r.json.reask).toEqual({ agent: "bkit-build-plan-verify", artifact: "logs/verify-1.md" });
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  describe("--derived-artifact", () => {
    const DERIVED = ["--step=build-create-pr", "--commit=none"];

    it("rejects an agent request supplied only derived context before report reads", async () => {
      const cwd = repo();
      const artifact = path.join(cwd, "logs/related.md");
      write(cwd, "logs/related.md", "Ordinary related issue context.\n");
      const reader = vi.mocked(fs.readFileSync);
      reader.mockClear();
      const result = await run(cwd, [
        ...FINISH,
        "--step=build-plan-verify",
        "--group=1",
        "--attempt=1",
        "--agent=bkit-build-plan-verify",
        "--derived-artifact=logs/related.md",
        "--commit=none",
      ]);
      expect(result.code).toBe(2);
      expect(reader.mock.calls.map(([file]) => String(file))).not.toContain(artifact);
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    });

    it("keeps derived paths out of authored readers while recording and linking them", async () => {
      const later = repo();
      write(later, "logs/related-1.md", "Ordinary context for attempt one.\n");
      write(later, "logs/related-2.md", "Ordinary context for attempt two.\n");
      const refused = await run(later, [
        ...FINISH,
        ...DERIVED,
        "--attempt=1",
        "--derived-artifact=logs/related-<attempt>.md",
      ]);
      expect(refused.code).toBe(12);
      expect(fs.existsSync(path.join(later, "logs/status.jsonl"))).toBe(false);

      const cwd = repo();
      write(
        cwd,
        "logs/challenge.md",
        "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n\n## Findings Log\nNone\n",
      );
      write(cwd, "logs/related-1.md", "Ordinary related issue context.\n");
      const reader = vi.mocked(fs.readFileSync);
      reader.mockClear();
      const result = await run(cwd, [
        ...FINISH,
        "--step=build-challenge",
        "--attempt=1",
        "--agent=bkit-build-challenge-1",
        "--artifact=logs/challenge.md",
        "--derived-artifact=logs/related-<attempt>.md",
        "--number=11",
        "--title=Build Challenge",
        "--owner-repo=example/example",
        "--link-ref=dev",
        "--commit=none",
      ]);
      expect(result.code).toBe(0);
      const reads = reader.mock.calls.map(([file]) => String(file));
      expect(reads).toContain(path.join(cwd, "logs/challenge.md"));
      expect(reads).not.toContain(path.join(cwd, "logs/related-1.md"));
      expect(result.json.row).toMatchObject({
        challengeFindings: [],
        artifacts: ["logs/challenge.md", "logs/related-1.md"],
      });
      expect(result.json.comment).toContain("/blob/dev/logs/challenge.md");
      expect(result.json.comment).toContain("/blob/dev/logs/related-1.md");
    });

    it("keeps derived text out of comment bodies and commit descriptions", async () => {
      const cwd = repo();
      const context = "Ordinary related issue context.\n";
      write(cwd, "logs/related.md", context);
      const reader = vi.mocked(fs.readFileSync);
      reader.mockClear();
      const result = await run(cwd, [
        ...FINISH,
        "--step=build-create-pr",
        "--derived-artifact=logs/related.md",
        "--number=16",
        "--title=Completion",
        "--comment-body",
        "--message=chore(1-x): <done>",
        "--done-fallback=recorded context",
      ]);
      expect(result.code).toBe(0);
      expect(reader.mock.calls.map(([file]) => String(file))).not.toContain(
        path.join(cwd, "logs/related.md"),
      );
      expect(result.json.comment).not.toContain(context.trim());
      expect(git(cwd, "log", "-1", "--format=%s")).toBe("chore(1-x): recorded context");
      expect(result.json.row.artifacts).toEqual(["logs/related.md"]);
    });

    it("rejects overlapping artifact roles after attempt expansion", async () => {
      for (const role of ["artifact", "optional-artifact"]) {
        const cwd = repo();
        write(cwd, "logs/related-1.md", "Ordinary context.\n");
        const reader = vi.mocked(fs.readFileSync);
        reader.mockClear();
        const result = await run(cwd, [
          ...FINISH,
          ...DERIVED,
          "--attempt=1",
          `--${role}=logs/related-1.md`,
          "--derived-artifact=logs/related-<attempt>.md",
        ]);
        expect(result.code, role).toBe(2);
        expect(
          reader.mock.calls.map(([file]) => String(file)),
          role,
        ).not.toContain(path.join(cwd, "logs/related-1.md"));
        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl")), role).toBe(false);
      }
    });

    it("rejects filesystem aliases across authored and derived roles", async () => {
      for (const alias of ["logs/./related.md", "logs/alias.md"]) {
        const cwd = aliasedContext(alias);
        const reader = vi.mocked(fs.readFileSync);
        reader.mockClear();
        const result = await run(cwd, [
          ...FINISH,
          ...DERIVED,
          "--artifact=logs/related.md",
          `--derived-artifact=${alias}`,
        ]);
        expect(result.code, alias).toBe(2);
        expect(
          reader.mock.calls.map(([file]) => String(file)),
          alias,
        ).not.toContain(path.join(cwd, "logs/related.md"));
        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl")), alias).toBe(false);
      }
    });

    it("requires copied evidence without reading it as authored content", async () => {
      const cwd = repo();
      write(cwd, "logs/copy.md", "Ordinary runner status\nPENDING\n");
      const reader = vi.mocked(fs.readFileSync);
      reader.mockClear();
      const result = await run(cwd, [
        ...FINISH,
        ...DERIVED,
        "--required-derived-artifact=logs/copy.md",
        "--number=4",
        "--title=Context",
        "--owner-repo=example/example",
        "--link-ref=dev",
        "--comment-body",
      ]);
      expect(reader.mock.calls.map(([file]) => String(file))).not.toContain(
        path.join(cwd, "logs/copy.md"),
      );
      expect(result.code).toBe(0);
      expect(result.json.row.artifacts).toEqual(["logs/copy.md"]);
      expect(result.json.comment).toContain("/blob/dev/logs/copy.md");
      expect(result.json.comment).not.toContain("Ordinary runner status");
    });

    it("refuses missing and empty required copied evidence before a row is written", async () => {
      for (const artifact of ["logs/absent.md", "logs/empty.md"]) {
        const cwd = repo();
        write(cwd, "logs/empty.md", "");
        const result = await run(cwd, [
          ...FINISH,
          ...DERIVED,
          `--required-derived-artifact=${artifact}`,
        ]);
        expect(result.code, artifact).toBe(7);
        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl")), artifact).toBe(false);
      }
    });

    it("requires a local file for required copied evidence", async () => {
      const cwd = repo();
      const result = await run(cwd, [
        ...FINISH,
        ...DERIVED,
        "--required-derived-artifact=https://example.com/evidence",
      ]);
      expect(result.code).toBe(2);
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
      fs.mkdirSync(path.join(cwd, "logs/context"));
      const directory = await run(cwd, [
        ...FINISH,
        ...DERIVED,
        "--required-derived-artifact=logs/context",
      ]);
      expect(directory.code).toBe(7);
    });

    it("checks required copied evidence for later attempts and overlapping roles", async () => {
      const cwd = repo();
      write(cwd, "logs/copy-1.md", "Ordinary context.\n");
      write(cwd, "logs/copy-2.md", "Ordinary later context.\n");
      const later = await run(cwd, [
        ...FINISH,
        ...DERIVED,
        "--attempt=1",
        "--required-derived-artifact=logs/copy-<attempt>.md",
      ]);
      expect(later.code).toBe(12);
      const overlap = await run(cwd, [
        ...FINISH,
        ...DERIVED,
        "--artifact=logs/copy-1.md",
        "--required-derived-artifact=logs/./copy-1.md",
      ]);
      expect(overlap.code).toBe(2);
      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    });

    it("a --derived-artifact holding a whole-line PENDING passes and is recorded", async () => {
      const cwd = repo();
      write(cwd, "logs/related.md", "Quoted from another issue:\nPENDING\nStatus: PENDING\n");
      const r = await run(cwd, [...FINISH, ...DERIVED, "--derived-artifact=logs/related.md"]);
      expect(r.code).toBe(0);
      expect(r.json.row.artifacts).toContain("logs/related.md");
    });

    it("a PENDING in --artifact still refuses while a --derived-artifact is passed", async () => {
      const cwd = repo();
      write(cwd, "logs/related.md", "PENDING\n");
      write(cwd, "logs/own.md", "# Own\n\nPENDING\n");
      const r = await run(cwd, [
        ...FINISH,
        ...DERIVED,
        "--artifact=logs/own.md",
        "--derived-artifact=logs/related.md",
      ]);
      expect(r.code).not.toBe(0);
      expect(r.err).toContain("placeholders logs/own.md");
      expect(r.err).not.toContain("placeholders logs/related.md");
    });

    it("a PENDING in --optional-artifact still refuses while a --derived-artifact is passed", async () => {
      const cwd = repo();
      write(cwd, "logs/related.md", "PENDING\n");
      write(cwd, "logs/opt.md", "# Opt\n\nPENDING\n");
      const r = await run(cwd, [
        ...FINISH,
        ...DERIVED,
        "--optional-artifact=logs/opt.md",
        "--derived-artifact=logs/related.md",
      ]);
      expect(r.code).not.toBe(0);
      expect(r.err).toContain("placeholders logs/opt.md");
      expect(r.err).not.toContain("placeholders logs/related.md");
    });

    it("a missing --derived-artifact is skipped and not recorded", async () => {
      const cwd = repo();
      const r = await run(cwd, [...FINISH, ...DERIVED, "--derived-artifact=logs/absent.md"]);
      expect(r.code).toBe(0);
      expect(r.json.row.artifacts).not.toContain("logs/absent.md");
    });
  });

  it("re-asks (exit 6) when a field the prompt declares is missing", async () => {
    const cwd = repo();
    write(cwd, "logs/verify-1.md", "Verdict: PASS\n<!-- verdict:end -->\n");
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-plan-verify",
      "--attempt=1",
      "--agent=bkit-build-plan-verify",
      "--artifact=logs/verify-1.md",
      "--commit=none",
    ]);
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("Failures");
  });

  it("refuses (exit 1) a row that would miss a field its gate requires, writing nothing", async () => {
    const cwd = repo();
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-plan-verify",
      "--agent=bkit-build-plan-verify",
      "--artifact=logs/verify-1.md",
      "--commit=none",
    ]);
    expect(r.code).toBe(1);
    expect(r.err).toContain("row would miss attempt");
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it("pairs agents with artifacts by position: worst verdict, failures summed", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/c1.md",
      [
        "Verdict: FAIL",
        "Failures: 1",
        "<!-- verdict:end -->",
        "## Findings Log",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Handle missing value.",
        "  **Severity:** CRITICAL · **Fixable:** true · **Location:** `a.ts:10`",
        "  - **DONE WHEN:** Missing values work.",
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `missing value` fails on null",
        "<!-- bkit:task 1 end -->",
        "",
      ].join("\n"),
    );
    write(
      cwd,
      "logs/c2.md",
      "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n## Findings Log\nNone\n",
    );
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-challenge",
      "--attempt=0",
      "--agent=bkit-build-challenge-1",
      "--agent=bkit-build-challenge-2",
      "--artifact=logs/c1.md",
      "--artifact=logs/c2.md",
      "--commit=none",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.row).toMatchObject({ verdict: "FAIL", failures: 1, attempt: 0 });
  });

  it("a true | false header field is true when any agent sets it true", async () => {
    const cwd = repo();
    const review = (redesign: string, report: ReviewReport) =>
      `Verdict: FAIL\nFailures: 1\nRedesign: ${redesign}\n<!-- verdict:end -->\n` +
      reviewerBody(report).replace(
        "## CRITICAL\nNone",
        "## CRITICAL\n- One critical finding at `a.ts:1`.",
      );
    write(cwd, "logs/r1.md", review("false", REVIEW_REPORTS[0]));
    write(cwd, "logs/r2.md", review("true", REVIEW_REPORTS[1]));
    write(cwd, "logs/s.md", review("false", REVIEW_REPORTS[2]));
    const r = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=plan",
      "--step=plan-review",
      "--attempt=1",
      "--agent=bkit-plan-review-1",
      "--agent=bkit-plan-review-2",
      "--agent=bkit-plan-scope-check",
      "--artifact=logs/r1.md",
      "--artifact=logs/r2.md",
      "--artifact=logs/s.md",
      "--commit=none",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ verdict: "FAIL", fields: { Redesign: "true" } });
  });

  it("text output leaves out the row and passing checks, and prints parentSha", async () => {
    const cwd = repo();
    const before = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      "logs/c1.md",
      "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n## Findings Log\nNone\n",
    );
    const out: string[] = [];
    const argv = [
      ...FINISH,
      "--step=build-challenge",
      "--attempt=0",
      "--agent=bkit-build-challenge-1",
      "--artifact=logs/c1.md",
      "--commit=none",
    ];
    const code = await runCommand(argv, COMMANDS, {
      classicVerbs: new Set(),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: () => {} },
    });
    expect(code).toBe(0);
    const text = parseText(out.join(""));
    expect(text).toMatchObject({ verdict: "PASS", parentSha: before, pass: true });
    expect(text).not.toHaveProperty("row");
    expect(text).not.toHaveProperty("checks");
  });

  it("finishes debug-failure-remediate without a Strategy header", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/rem.md",
      "Verdict: PASS\n<!-- verdict:end -->\n\n## Remediation Log\n\nDONE — Step 1: retry — fixed (src/a.ts)\n",
    );
    const r = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=debug",
      "--step=debug-failure-remediate",
      "--attempt=2",
      "--agent=bkit-debug-failure-remediate",
      "--artifact=logs/rem.md",
      "--commit=none",
      "--number=6",
      "--title=Failure Remediate",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.row).toMatchObject({ attempt: 2 });
    expect("strategy" in (r.json.row as Record<string, unknown>)).toBe(false);
    expect(r.json.fields).toEqual({});
    expect(r.json.comment).not.toContain("Strategy:");
    // A given --attempt is not derived, so the comment names no Attempt.
    expect(r.json.comment).not.toContain("Attempt:");
  });

  it("--attempt=next counts this step's DONE rows; --count-field derives another counter", async () => {
    const cwd = repo();
    const args = (n: number) => [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=debug",
      "--step=debug-failure-soak",
      "--attempt=next",
      "--count-field=soakAttempt=debug-failure-soak:next",
      "--verdict=PASS",
      "--commit=none",
      `--field=n=${n}`,
    ];
    const first = await run(cwd, args(1));
    const second = await run(cwd, args(2));
    expect(first.json.row).toMatchObject({ attempt: 1, soakAttempt: 1 });
    expect(second.json.row).toMatchObject({ attempt: 2, soakAttempt: 2 });
  });

  it("fills <done> from the artifact's first DONE line, else the fallback", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/exec.md",
      "Verdict: PASS\n<!-- verdict:end -->\nDONE — Task 1: add the export — ok\n",
    );
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-branch-sync",
      "--verdict=PASS",
      "--artifact=logs/exec.md",
      "--message=chore(1-x): <done>",
      "--done-fallback=plan-execute",
    ]);
    expect(r.code).toBe(0);
    expect(git(cwd, "log", "-1", "--format=%s")).toBe("chore(1-x): add the export");
  });

  it("rejects --attempt with --attempt-of, and --agent with --verdict", async () => {
    const cwd = repo();
    const base = [...FINISH, "--step=build-branch-sync", "--commit=none"];
    expect((await run(cwd, [...base, "--attempt=1", "--attempt-of=x:next"])).code).toBe(2);
    expect(
      (
        await run(cwd, [
          ...base,
          "--agent=bkit-build-plan-verify",
          "--artifact=logs/verify-1.md",
          "--verdict=PASS",
        ])
      ).code,
    ).toBe(2);
  });

  it("--docs-only refuses a step that wrote outside docs/plans/ (exit 9)", async () => {
    const cwd = repo();
    write(cwd, "src.ts", "export {};\n");
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-branch-sync",
      "--artifact=logs/verify-1.md",
      "--docs-only",
      "--message=m",
    ]);
    expect(r.code).toBe(9);
    expect(r.json.outside).toContain("src.ts");
  });

  /** A repo whose worktree.copy names `.env` and `config/local`, both copied in and not gitignored. */
  function copiedRepo() {
    const cwd = repo();
    write(
      cwd,
      "package.json",
      JSON.stringify({ bkit: { workflows: { worktrees: { copy: [".env", "config/local"] } } } }),
    );
    git(cwd, "add", "package.json");
    git(cwd, "commit", "-q", "-m", "config");
    write(cwd, ".env", "SECRET=1\n");
    fs.mkdirSync(path.join(cwd, "config"));
    write(cwd, "config/local", "x\n");
    return cwd;
  }

  it("--commit=auto never stages a copied-in worktree.copy file", async () => {
    const cwd = copiedRepo();
    write(cwd, "src.ts", "export {};\n");
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-branch-sync",
      "--artifact=logs/verify-1.md",
      "--message=m",
    ]);
    expect(r.code).toBe(0);
    const committed = git(cwd, "show", "--name-only", "--format=", "HEAD").split("\n");
    expect(committed).toContain("src.ts");
    expect(committed).not.toContain(".env");
    expect(committed).not.toContain("config/local");
    expect(git(cwd, "status", "--porcelain").split("\n").sort()).toEqual(["?? .env", "?? config/"]);
  });

  it("--docs-only does not count a copied-in worktree.copy file as outside docs/plans/", async () => {
    const cwd = copiedRepo();
    git(cwd, "add", "logs");
    git(cwd, "commit", "-q", "-m", "logs");
    fs.mkdirSync(path.join(cwd, "docs/plans/202610"), { recursive: true });
    write(cwd, "docs/plans/202610/sync.md", "Verdict: PASS\nFailures: 0\n\n<!-- verdict:end -->\n");
    const r = await run(cwd, [
      "steps",
      "finish",
      "--file=docs/plans/202610/status.jsonl",
      "--workflow=build",
      "--step=build-branch-sync",
      "--artifact=docs/plans/202610/sync.md",
      "--docs-only",
      "--message=m",
    ]);
    expect(r.code).toBe(0);
    expect(git(cwd, "ls-files", ".env", "config/local")).toBe("");
  });

  /** Like `copiedRepo`, but a copy entry is gitignored — the #700 shape. */
  function copiedRepoGitignored() {
    const cwd = repo();
    write(cwd, ".gitignore", ".bkit/.env\n");
    write(
      cwd,
      "package.json",
      JSON.stringify({ bkit: { workflows: { worktrees: { copy: [".env", ".bkit/.env"] } } } }),
    );
    git(cwd, "add", ".gitignore", "package.json");
    git(cwd, "commit", "-q", "-m", "config");
    fs.mkdirSync(path.join(cwd, ".bkit"), { recursive: true });
    write(cwd, ".bkit/.env", "SECRET=1\n");
    return cwd;
  }

  it("--commit=auto commits when a copied-in worktree.copy entry is gitignored (#700)", async () => {
    const cwd = copiedRepoGitignored();
    write(cwd, "src.ts", "export {};\n");
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-branch-sync",
      "--artifact=logs/verify-1.md",
      "--message=m",
    ]);
    expect(r.code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("src.ts");
    expect(git(cwd, "ls-files", ".bkit/.env")).toBe("");
  });
});

describe("bkit steps finish --post", () => {
  const LOG = "docs/plans/202610/logs/eng-4-x";
  const saved = process.env.BKIT_LINEAR_API_KEY;
  beforeEach(() => {
    delete process.env.BKIT_LINEAR_API_KEY;
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    if (saved === undefined) delete process.env.BKIT_LINEAR_API_KEY;
    else process.env.BKIT_LINEAR_API_KEY = saved;
  });

  function linearRepo() {
    const cwd = repo();
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { tracker: { default: "linear" } } }),
    );
    fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
    write(
      cwd,
      `${LOG}/verify-1.md`,
      [
        "Verdict: PASS\nFailures: 0\nFixable: false\nTasks: none\nLoosened: none\n<!-- verdict:end -->\n",
        "## Scope\n\nGroup 1\n\n## Groups Verified\n\nNone\n\n## Integration Gaps\n\nNone\n",
        "## Previously Attempted\n\nNone\n\n## Notes\n\nEvery task landed.\n\n## Identified Gaps Log\n\nNone\n",
      ].join("\n"),
    );
    return cwd;
  }
  const args = (...extra: string[]) => [
    "steps",
    "finish",
    `--file=${LOG}/status.jsonl`,
    "--workflow=build",
    "--step=build-plan-verify",
    "--group=1",
    "--attempt=1",
    "--agent=bkit-build-plan-verify",
    `--artifact=${LOG}/verify-1.md`,
    "--message=chore(eng-4-x): plan-verify",
    "--number=7",
    "--title=Plan Verify",
    ...extra,
  ];
  function stubLinear() {
    const sent: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_u: string, init: RequestInit) => {
        const q = JSON.parse(String(init.body)) as { variables: { input: { body: string } } };
        sent.push(q.variables.input.body);
        return new Response(
          JSON.stringify({
            data: { commentCreate: { success: true, comment: { url: "https://l/c/1" } } },
          }),
        );
      }),
    );
    return sent;
  }
  const rows = (cwd: string) =>
    fs
      .readFileSync(path.join(cwd, LOG, "status.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);

  it("posts, records the engine-action row before the step row, and commits both", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = linearRepo();
    const sent = stubLinear();
    const r = await run(cwd, args("--post"));
    expect(r.code).toBe(0);
    expect(r.json.tracker).toEqual({ done: true, action: "comment", url: "https://l/c/1" });
    expect(sent).toEqual([r.json.comment]);
    const [action, step] = rows(cwd);
    expect(action).toMatchObject({
      type: "engine-action",
      action: "comment",
      key: "build/1/build-plan-verify/1/1/comment",
      ref: "https://l/c/1",
    });
    expect(step).toMatchObject({ type: "step-done", step: "build-plan-verify" });
    expect(git(cwd, "status", "--porcelain", "--", LOG)).toBe("");
  });

  it("a re-run of the same step and body is deduped: nothing posted again", async () => {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = linearRepo();
    const sent = stubLinear();
    await run(cwd, args("--post"));
    const again = await run(cwd, args("--post"));
    expect(again.json.tracker).toEqual({
      done: true,
      action: "comment",
      url: "https://l/c/1",
      deduped: true,
    });
    expect(sent).toHaveLength(1);
  });

  it("a failed post keeps the exit code and prints done false; the row still lands", async () => {
    const cwd = linearRepo();
    const r = await run(cwd, args("--post"));
    expect(r.code).toBe(0);
    expect(r.json.tracker).toEqual({ done: false, action: "comment", reason: "auth" });
    expect(rows(cwd).map((x) => x.type)).toEqual(["step-done"]);
  });

  it("--post needs --number; without --post there is no tracker key", async () => {
    const cwd = linearRepo();
    const noNumber = args("--post").filter((a) => !/^--(number|title)=/.test(a));
    expect((await run(cwd, noNumber)).code).toBe(2);
    const plain = await run(cwd, args("--commit=none"));
    expect(plain.json).not.toHaveProperty("tracker");
  });
});

// ---------------------------------------------------------------------------

describe("bkit steps stub", () => {
  it("copies the prior version under a PENDING header", async () => {
    const cwd = repo();
    write(cwd, "logs/v1.md", "# Design\n\nBody.\n");
    const r = await run(cwd, ["steps", "stub", "--from=logs/v1.md", "--to=logs/v2.md"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ file: "logs/v2.md", stripped: false });
    expect(fs.readFileSync(path.join(cwd, "logs/v2.md"), "utf-8")).toBe(
      "Verdict: PENDING\n<!-- verdict:end -->\n\n# Design\n\nBody.\n",
    );
  });

  it("--strip-header drops the prior version's own header", async () => {
    const cwd = repo();
    await run(cwd, [
      "steps",
      "stub",
      "--from=logs/verify-1.md",
      "--to=logs/v2.md",
      "--strip-header",
    ]);
    const text = fs.readFileSync(path.join(cwd, "logs/v2.md"), "utf-8");
    expect(text.startsWith("Verdict: PENDING\n<!-- verdict:end -->\n\n")).toBe(true);
    expect(text).not.toContain("Verdict: FAIL");
    expect(text).toContain("# Verify");
  });

  it("refuses --result-file as an unknown flag", async () => {
    const cwd = repo();
    write(cwd, "logs/v1.md", "# Design\n\nBody.\n");
    write(cwd, "logs/r.json", "{}");
    const r = await run(cwd, [
      "steps",
      "stub",
      "--from=logs/v1.md",
      "--to=logs/v2.md",
      "--result-file=logs/r.json",
    ]);
    expect(r.code).toBe(2);
    expect(r.err).toContain("unknown flag --result-file");
    expect(fs.existsSync(path.join(cwd, "logs/v2.md"))).toBe(false);
  });

  it("exits 4 when the prior version is missing or empty", async () => {
    const cwd = repo();
    write(cwd, "logs/empty.md", "");
    expect((await run(cwd, ["steps", "stub", "--from=logs/none.md", "--to=logs/v2.md"])).code).toBe(
      4,
    );
    expect(
      (await run(cwd, ["steps", "stub", "--from=logs/empty.md", "--to=logs/v2.md"])).code,
    ).toBe(4);
    expect(fs.existsSync(path.join(cwd, "logs/v2.md"))).toBe(false);
  });
});

// ---------------------------------------------------------------------------

describe("bkit steps gate — placeholders, FID, derived attempt", () => {
  it("checks held placeholders without a status file (Step 1)", async () => {
    const cwd = repo();
    const gate = (...p: string[]) =>
      run(cwd, ["steps", "gate", "--workflow=ship", "--step=ship-start-workflow", ...p]);
    expect((await gate("--placeholder=BRANCH=feat/1-x", "--placeholder=OWNER_REPO=o/r")).code).toBe(
      0,
    );
    const empty = await gate("--placeholder=BRANCH=", "--placeholder=OWNER_REPO=o/r");
    expect(empty.code).toBe(1);
    expect(empty.err).toContain("placeholder BRANCH: empty");
    expect((await gate("--placeholder=BRANCH")).code).toBe(2);
    expect((await gate("--placeholder=BRANCH={BRANCH}")).code).toBe(2);
  });

  it("checks the FID's shape for the wired tracker", async () => {
    const cwd = repo();
    const gate = (fid: string) =>
      run(cwd, [
        "steps",
        "gate",
        "--workflow=design",
        "--step=design-start-workflow",
        `--fid=${fid}`,
      ]);
    expect((await gate("1-export-csv")).code).toBe(0);
    expect((await gate("../escape")).code).toBe(1);
  });

  describe("--issue", () => {
    function wired(tracker = "github") {
      const cwd = repo();
      write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: tracker } } }));
      return cwd;
    }
    const gate = (cwd: string, fid: string, ...extra: string[]) =>
      run(cwd, [
        "steps",
        "gate",
        "--workflow=design",
        "--step=design-start-workflow",
        `--fid=${fid}`,
        ...extra,
      ]);

    it('gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github', async () => {
      const bad = await gate(wired(), "Fix_CI", "--issue=");
      expect(bad.code).toBe(1);
      expect(bad.json.checks[0]).toMatchObject({ check: "fid Fix_CI", ok: false });
      expect(bad.err).toContain("not a slug");
      expect((await gate(wired(), "123-fix", "--issue=")).code).toBe(0);
    });

    it('gate --issue="" passes the fid check for dev-ci-failures under github', async () => {
      const r = await gate(wired(), "dev-ci-failures", "--issue=");
      expect(r.code).toBe(0);
      expect(r.json.checks[0]).toMatchObject({ check: "fid dev-ci-failures", ok: true });
    });

    it("gate with --issue=<id> requires the tracker shape and a tracker issue id", async () => {
      expect((await gate(wired(), "650-x", "--issue=650")).code).toBe(0);
      expect((await gate(wired(), "dev-ci", "--issue=650")).code).toBe(1);
      expect((await gate(wired(), "650-x", "--issue=ABC-1")).code).toBe(1);
      expect((await gate(wired("linear"), "abc-1-x", "--issue=ABC-1")).code).toBe(0);
    });

    it("gate with --issue absent is unchanged: the tracker shape alone", async () => {
      expect((await gate(wired(), "650-x")).code).toBe(0);
      expect((await gate(wired(), "dev-ci-failures")).code).toBe(1);
      expect((await gate(wired(), "Fix_CI", "--issue=")).code).toBe(1);
    });

    it("gate --fid=123-foo --issue=456 fails: the FID embeds another issue", async () => {
      const r = await gate(wired(), "123-foo", "--issue=456");
      expect(r.code).toBe(1);
      expect(r.json.checks[0]).toMatchObject({ check: "fid 123-foo", ok: false });
      expect(r.err).toContain("embeds issue 123, not the run's issue 456");
      expect((await gate(wired(), "123-foo", "--issue=123")).code).toBe(0);
    });

    it("gate --issue without --fid is a usage error", async () => {
      expect(
        (
          await run(wired(), [
            "steps",
            "gate",
            "--workflow=design",
            "--step=design-start-workflow",
            "--issue=",
          ])
        ).code,
      ).toBe(2);
    });

    it('gate --issue="" under none keeps today\'s check', async () => {
      expect((await gate(repo(), "123-fix", "--issue=")).code).toBe(0);
    });
  });

  it("--attempt-of checks the row carries the derived counter", async () => {
    const cwd = repo();
    await run(cwd, doneArgs("--attempt=next"));
    const gate = (spec: string) =>
      run(cwd, [
        "steps",
        "gate",
        ...STEP,
        "--group=1",
        `--attempt-of=${spec}`,
        "--artifact=logs/verify-<attempt>.md",
      ]);
    expect((await gate("build-plan-verify:current")).code).toBe(0);
    expect((await gate("build-plan-verify:next")).code).toBe(1);
    expect(
      (await run(cwd, ["steps", "gate", "--workflow=build", "--step=x", "--attempt-of=x:next"]))
        .code,
    ).toBe(2);
  });
});

describe("bkit steps done — a run in place on dev that shares its checkout", () => {
  const FID = "650-shared";
  const LOGS = `docs/plans/202610/logs/${FID}`;

  /** A repo on dev holding foreign work (modified, untracked, staged) and the run's record. */
  function shared() {
    const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-steps-shared-")));
    dirs.push(cwd);
    git(cwd, "init", "-q", "-b", "dev");
    git(cwd, "config", "user.email", "t@t");
    git(cwd, "config", "user.name", "t");
    fs.mkdirSync(path.join(cwd, "src"));
    write(cwd, "src/a.txt", "a\n");
    write(cwd, "src/staged.txt", "s\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "base");
    write(cwd, "src/a.txt", "a\nforeign\n");
    write(cwd, "notes.md", "foreign notes\n");
    write(cwd, "src/staged.txt", "s\nforeign\n");
    git(cwd, "add", "src/staged.txt");
    writeRecord(cwd, newRecord(cwd, FID, "dev"));
    fs.mkdirSync(path.join(cwd, LOGS), { recursive: true });
    write(cwd, `${LOGS}/verify-1.md`, "Verdict: PASS\nFailures: 0\n\n<!-- verdict:end -->\n");
    return cwd;
  }
  const step = (cwd: string) =>
    run(cwd, [
      "steps",
      "done",
      `--file=${LOGS}/status.jsonl`,
      "--workflow=debug",
      "--step=debug-verify",
      "--verdict=PASS",
      "--failures=0",
      `--artifact=${LOGS}/verify-1.md`,
      `--message=chore(${FID}): verify`,
    ]);
  const committed = (cwd: string) =>
    git(cwd, "show", "--name-only", "--format=", "HEAD").split("\n").sort();
  const staged = (cwd: string) => git(cwd, "diff", "--cached", "--name-only");

  it("writeStepRow with a shared-checkout record never commits a recorded path", async () => {
    const cwd = shared();
    const r = await step(cwd);
    expect(r.code).toBe(0);
    expect(committed(cwd)).toEqual([`${LOGS}/status.jsonl`, `${LOGS}/verify-1.md`]);
    expect(staged(cwd)).toBe("src/staged.txt");
    expect(fs.readFileSync(path.join(cwd, "src/a.txt"), "utf-8")).toBe("a\nforeign\n");
  });

  it("writeStepRow refuses when a recorded path changed", async () => {
    const cwd = shared();
    const head = git(cwd, "rev-parse", "HEAD");
    write(cwd, "src/a.txt", "a\nforeign\nedited mid-run\n");
    const r = await step(cwd);
    expect(r.code).toBe(10);
    expect(r.err).toContain("src/a.txt");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    // No row is written, so the re-run after the human's fix writes it once.
    expect(fs.existsSync(path.join(cwd, LOGS, "status.jsonl"))).toBe(false);
    write(cwd, "src/a.txt", "a\nforeign\n");
    expect((await step(cwd)).code).toBe(0);
    const rows = fs
      .readFileSync(path.join(cwd, LOGS, "status.jsonl"), "utf-8")
      .trim()
      .split("\n");
    expect(rows).toHaveLength(1);
  });

  it("writeStepRow exits 14 with no row and no commit when the run has no record on dev", async () => {
    const cwd = shared();
    fs.rmSync(
      path.resolve(cwd, git(cwd, "rev-parse", "--git-path", `bkit/shared-checkout/${FID}.json`)),
    );
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await step(cwd);
    expect(r.code).toBe(14);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.existsSync(path.join(cwd, LOGS, "status.jsonl"))).toBe(false);
    expect(staged(cwd)).toBe("src/staged.txt");
  });

  it("writeStepRow appends its commit sha to the record", async () => {
    const cwd = shared();
    const r = await step(cwd);
    expect(r.code).toBe(0);
    expect(readRecord(cwd, FID)?.commits).toEqual([git(cwd, "rev-parse", "HEAD")]);
  });

  it("a hook-refused own-path commit exits without staging a recorded path or writing the row", async () => {
    const cwd = shared();
    const head = git(cwd, "rev-parse", "HEAD");
    fs.mkdirSync(path.join(cwd, ".git/hooks"), { recursive: true });
    write(cwd, ".git/hooks/pre-commit", "#!/bin/sh\necho blocked >&2\nexit 1\n");
    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);
    const r = await step(cwd);
    expect(r.code).toBe(8);
    expect(r.err).toContain("blocked");
    expect(staged(cwd)).toBe("src/staged.txt");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(readRecord(cwd, FID)).toMatchObject({ commits: [] });
    expect(fs.existsSync(path.join(cwd, LOGS, "status.jsonl"))).toBe(false);
  });
});

describe("bkit steps finish — the tests step touches only tests, the code steps never touch a test", () => {
  const TEST = { file: "src/a.test.ts", name: "adds a row" };
  const PLAN = [
    "# Plan",
    "",
    "<!-- bkit:group 1 start -->",
    "### GROUP 1: Rows",
    "<!-- bkit:task 1 start -->",
    "- [ ] **TASK 1:** Add a row",
    "  - **CREATE:** `src/a.ts`: the row",
    "  - **UPDATE:** `src/b.ts`: calls it",
    "  - **DONE WHEN:** passes",
    "  - **TEST FIRST:**",
    `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
    "<!-- bkit:task 1 end -->",
    "<!-- bkit:group 1 end -->",
    "",
  ].join("\n");
  const STATUS = "logs/status.jsonl";
  const codeStep = (step: string, agent: string, log: string) => [
    "steps",
    "finish",
    `--file=${STATUS}`,
    "--workflow=build",
    `--step=${step}`,
    "--group=1",
    `--attempt-of=${step}:next`,
    `--agent=${agent}`,
    `--artifact=${log}`,
    `--message=chore(1-x): ${step} group 1`,
  ];
  const EXECUTE = codeStep("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md");
  const REMEDIATE = codeStep(
    "build-plan-gaps-remediate",
    "bkit-build-plan-gaps-remediate",
    "logs/remediate-1-log.md",
  );
  const TESTS = [
    "steps",
    "finish",
    `--file=${STATUS}`,
    "--workflow=build",
    "--step=build-plan-tests",
    "--group=1",
    "--attempt=1",
    "--plan=plan.md",
    "--verdict=PASS",
    "--artifact=logs/build-plan-tests-1-log.md",
    "--message=chore(1-x): plan-tests group 1",
  ];

  /** A repo holding the plan, a source file and the planned test, all committed, plus the step logs. */
  function planned() {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, "src"));
    write(cwd, "plan.md", PLAN);
    write(cwd, "src/b.ts", "export const b = 1;\n");
    write(cwd, TEST.file, "it('adds a row', () => expect(addRow()).toBe(1));\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "tests");
    write(
      cwd,
      "logs/execute-1-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: added\n",
    );
    write(
      cwd,
      "logs/remediate-1-log.md",
      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: a row — fixed (src/a.ts)\n",
    );
    write(
      cwd,
      "logs/build-plan-tests-1-log.md",
      "# Tests\n\n## Test Log\n\nWROTE — TASK 1: src/a.test.ts adds a row\n",
    );
    return cwd;
  }
  const blobOf = (cwd: string, file: string) => git(cwd, "hash-object", file);

  function graphFinishFixture(
    options: { graphify?: boolean; declared?: boolean; extra?: string; fail?: boolean } = {},
  ) {
    const cwd = planned();
    const bin = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-graph-bin-"));
    dirs.push(bin);
    fs.mkdirSync(path.join(cwd, "docs"));
    write(cwd, "docs/capabilities.md", "old capabilities\n");
    write(cwd, "DETAILS.md", "old details\n");
    const marker = path.join(bin, "refresh-count");
    write(
      cwd,
      "refresh.sh",
      [
        `printf 'refresh\\n' >> '${marker}'`,
        "printf 'new capabilities\\n' > docs/capabilities.md",
        "printf 'new details\\n' > DETAILS.md",
        options.extra ? `printf 'unexpected\\n' > '${options.extra}'` : "",
        options.fail ? "exit 3" : "",
        "",
      ].join("\n"),
    );
    write(
      cwd,
      "package.json",
      JSON.stringify({
        scripts: options.declared === false ? {} : { "bkit:graph:refresh": "/bin/sh refresh.sh" },
      }) + "\n",
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "graph fixture");
    write(cwd, TEST.file, "it('adds a row', () => expect(addRow()).toBe(2));\n");
    fs.symlinkSync(path.join(REPO_ROOT, "tests/fixtures/gh/bin/gh"), path.join(bin, "pnpm"));
    if (options.graphify !== false) fs.symlinkSync("/usr/bin/true", path.join(bin, "graphify"));
    const body = path.join(bin, "tool.sh");
    const runner = path.join(bin, "runner.cjs");
    fs.writeFileSync(body, `exec '${process.execPath}' '${runner}' "$@"\n`);
    fs.writeFileSync(
      runner,
      [
        'const fs = require("node:fs");',
        'const { spawnSync } = require("node:child_process");',
        'const script = JSON.parse(fs.readFileSync("package.json", "utf8")).scripts[process.argv[2]];',
        `if (!script) { fs.writeFileSync(${JSON.stringify(path.join(bin, "undeclared-attempt"))}, "attempted"); process.exit(97); }`,
        'const result = spawnSync("/bin/sh", ["-c", script], { stdio: "inherit" });',
        "process.exit(result.status ?? 1);",
        "",
      ].join("\n"),
    );
    return {
      cwd,
      bin,
      head: git(cwd, "rev-parse", "HEAD"),
      calls: () =>
        fs.existsSync(marker) ? fs.readFileSync(marker, "utf-8").trim().split("\n") : [],
      finish: async (args = TESTS) => {
        vi.stubEnv("PATH", `${bin}:/usr/bin:/bin`);
        vi.stubEnv("BKIT_FAKE_TOOL_SCRIPT", body);
        try {
          return await run(cwd, args);
        } finally {
          vi.unstubAllEnvs();
        }
      },
    };
  }

  function graphTakeoverFixture() {
    const fx = graphFinishFixture();
    const plan =
      PLAN.replace("- [ ] **TASK 1:**", "- [x] **TASK 1:**") +
      [
        "<!-- bkit:group 2 start -->",
        "### TASK GROUP 2: Takeover",
        "<!-- bkit:task 2 start -->",
        "- [ ] **TASK 2:** Take over `adds a row` from TASK 1",
        "  - **UPDATE:** `src/a.test.ts`: new row behavior",
        "  - **DEPENDS ON:** 1",
        "  - **DONE WHEN:** row starts at two",
        "  - **TEST FIRST:**",
        "    - `src/a.test.ts` `adds a row` fails on old row",
        "<!-- bkit:task 2 end -->",
        "<!-- bkit:group 2 end -->",
        "",
      ].join("\n");
    write(fx.cwd, "plan.md", plan);
    git(fx.cwd, "add", "plan.md");
    git(fx.cwd, "commit", "-qm", "takeover plan");
    redRow(fx.cwd);
    write(
      fx.cwd,
      "logs/build-plan-tests-2-log.md",
      "# Tests\n\n## Test Log\n\nWROTE — TASK 2: src/a.test.ts adds a row\n",
    );
    const args = TESTS.map((arg) =>
      arg === "--group=1" ? "--group=2" : arg.replace("plan-tests-1-log", "plan-tests-2-log"),
    );
    return { ...fx, finish: () => fx.finish(args) };
  }

  it("affected normal and takeover tests refresh exactly two graph outputs after existing locks", async () => {
    for (const fx of [graphFinishFixture(), graphTakeoverFixture()]) {
      const result = await fx.finish();
      expect(result.code, result.err).toBe(0);
      expect(fx.calls()).toEqual(["refresh"]);
      expect(git(fx.cwd, "show", "HEAD:src/a.test.ts")).toContain("toBe(2)");
      expect(git(fx.cwd, "show", "HEAD:docs/capabilities.md")).toBe("new capabilities");
      expect(git(fx.cwd, "show", "HEAD:DETAILS.md")).toBe("new details");
      expect(git(fx.cwd, "status", "--porcelain")).toBe("");
    }
    const unaffected = graphFinishFixture();
    git(unaffected.cwd, "checkout", "--", TEST.file);
    expect((await unaffected.finish()).code).toBe(0);
    expect(unaffected.calls()).toEqual([]);
    const locked = graphFinishFixture();
    write(locked.cwd, "src/b.ts", "export const b = 2;\n");
    expect((await locked.finish()).code).toBe(EXIT_SOURCE_TOUCHED);
    expect(locked.calls()).toEqual([]);
    expect(git(locked.cwd, "rev-parse", "HEAD")).toBe(locked.head);
  });

  it("steps finish refuses a third output from a successful graph refresh", async () => {
    const fx = graphFinishFixture({ extra: "unexpected.txt" });
    const result = await fx.finish();
    expect(fx.calls()).toEqual(["refresh"]);
    expect(fs.readFileSync(path.join(fx.cwd, "docs/capabilities.md"), "utf-8")).toBe(
      "old capabilities\n",
    );
    expect(fs.readFileSync(path.join(fx.cwd, "DETAILS.md"), "utf-8")).toBe("old details\n");
    expect(fs.readFileSync(path.join(fx.cwd, "unexpected.txt"), "utf-8")).toBe("unexpected\n");
    expect(result.code).not.toBe(0);
    expect(result.err).toContain("unexpected.txt");
    expect(git(fx.cwd, "rev-parse", "HEAD")).toBe(fx.head);
  });

  it("steps finish skips an undeclared graph refresh script with Graphify available", async () => {
    for (const { declared, calls, capabilities, details } of [
      {
        declared: true,
        calls: ["refresh"],
        capabilities: "new capabilities",
        details: "new details",
      },
      { declared: false, calls: [], capabilities: "old capabilities", details: "old details" },
    ]) {
      const fx = graphFinishFixture({ declared });
      const result = await fx.finish();
      expect(result.code, result.err).toBe(0);
      expect(git(fx.cwd, "rev-parse", "HEAD")).not.toBe(fx.head);
      expect(git(fx.cwd, "show", "HEAD:src/a.test.ts")).toContain("toBe(2)");
      expect(fx.calls()).toEqual(calls);
      expect(fs.existsSync(path.join(fx.bin, "undeclared-attempt"))).toBe(false);
      expect(git(fx.cwd, "show", "HEAD:docs/capabilities.md")).toBe(capabilities);
      expect(git(fx.cwd, "show", "HEAD:DETAILS.md")).toBe(details);
    }
  });

  it("test graph refresh skips missing Graphify and refuses failed refresh", async () => {
    const absent = graphFinishFixture({ graphify: false });
    const skipped = await absent.finish();
    expect(skipped.code, skipped.err).toBe(0);
    expect(absent.calls()).toEqual([]);
    expect(git(absent.cwd, "show", "HEAD:src/a.test.ts")).toContain("toBe(2)");
    expect(git(absent.cwd, "show", "HEAD:docs/capabilities.md")).toBe("old capabilities");
    expect(git(absent.cwd, "show", "HEAD:DETAILS.md")).toBe("old details");
    const failed = graphFinishFixture({ fail: true });
    const result = await failed.finish();
    expect(failed.calls()).toEqual(["refresh"]);
    expect(result.code).not.toBe(0);
    expect(result.err).toMatch(/graph|refresh/i);
    expect(git(failed.cwd, "rev-parse", "HEAD")).toBe(failed.head);
  });

  it("steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15", async () => {
    const stray = graphFinishFixture();
    const strayGate = path.join(stray.bin, "stray-once");
    fs.writeFileSync(strayGate, "1");
    write(
      stray.cwd,
      "refresh.sh",
      [
        "printf 'new capabilities\\n' > docs/capabilities.md",
        "printf 'new details\\n' > DETAILS.md",
        `if [ -f '${strayGate}' ]; then printf 'unexpected\\n' > unexpected.txt; fi`,
        "",
      ].join("\n"),
    );
    git(stray.cwd, "add", "refresh.sh");
    git(stray.cwd, "commit", "-qm", "stray once");
    const strayFirst = await stray.finish();
    expect(strayFirst.code).not.toBe(0);
    expect(strayFirst.err).toContain("unexpected.txt");
    expect(fs.readFileSync(path.join(stray.cwd, "docs/capabilities.md"), "utf-8")).toBe(
      "old capabilities\n",
    );
    expect(fs.readFileSync(path.join(stray.cwd, "DETAILS.md"), "utf-8")).toBe("old details\n");
    fs.rmSync(path.join(stray.cwd, "unexpected.txt"), { force: true });
    fs.rmSync(strayGate, { force: true });
    const strayRetry = await stray.finish();
    expect(strayRetry.code, strayRetry.err).toBe(0);
    expect(git(stray.cwd, "show", "HEAD:docs/capabilities.md")).toBe("new capabilities");
    expect(git(stray.cwd, "show", "HEAD:DETAILS.md")).toBe("new details");

    const hooked = graphFinishFixture();
    const hookGate = path.join(hooked.bin, "fail-hook-once");
    fs.writeFileSync(hookGate, "1");
    write(
      hooked.cwd,
      ".git/hooks/pre-commit",
      [
        "#!/bin/sh",
        `if [ -f '${hookGate}' ]; then rm -f '${hookGate}'; echo 'hook failed once' >&2; exit 1; fi`,
        "exit 0",
        "",
      ].join("\n"),
    );
    fs.chmodSync(path.join(hooked.cwd, ".git/hooks/pre-commit"), 0o755);
    const hookFirst = await hooked.finish();
    expect(hookFirst.code).toBe(8);
    expect(fs.readFileSync(path.join(hooked.cwd, "docs/capabilities.md"), "utf-8")).toBe(
      "old capabilities\n",
    );
    expect(fs.readFileSync(path.join(hooked.cwd, "DETAILS.md"), "utf-8")).toBe("old details\n");
    const hookRetry = await hooked.finish();
    expect(hookRetry.code, hookRetry.err).toBe(0);
    expect(git(hooked.cwd, "show", "HEAD:docs/capabilities.md")).toBe("new capabilities");
    expect(git(hooked.cwd, "show", "HEAD:DETAILS.md")).toBe("new details");

    const handEdited = graphFinishFixture();
    write(handEdited.cwd, "docs/capabilities.md", "hand edit\n");
    const refused = await handEdited.finish();
    expect(refused.code).toBe(EXIT_SOURCE_TOUCHED);
    expect(handEdited.calls()).toEqual([]);
  });
  /** The group's build-tests-red row, naming the planned test at its committed blob. */
  const redRow = (cwd: string, extra: Record<string, unknown> = {}) =>
    fs.appendFileSync(
      path.join(cwd, STATUS),
      `${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-tests-red",
        status: "DONE",
        at: "2026-11-01T05:00:00Z",
        parentSha: git(cwd, "rev-parse", "HEAD"),
        group: 1,
        attempt: 1,
        enforced: true,
        artifacts: ["logs/build-tests-red-1-1.md"],
        tests: [
          {
            task: 1,
            test: TEST.file,
            testName: TEST.name,
            state: "red",
            blob: blobOf(cwd, TEST.file),
          },
        ],
        ...extra,
      })}\n`,
    );
  const unchanged = (cwd: string, head: string, status: string) => {
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(status);
  };

  it("refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files", async () => {
    const cwd = planned();
    redRow(cwd);
    write(cwd, TEST.file, "it('adds a row', () => expect(true).toBe(true));\n");
    write(cwd, "src/a.ts", "export const addRow = () => 1;\n");
    const head = git(cwd, "rev-parse", "HEAD");
    const status = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
    expect(r.code).toBe(11);
    expect(r.json.touched).toEqual([TEST.file]);
    expect(r.json.reask).toEqual({
      agent: "bkit-build-plan-tasks",
      artifact: "logs/execute-1-log.md",
    });
    expect(r.json.problem).toContain(TEST.file);
    expect(r.json.problem).toContain("recorded planned-test baseline");
    unchanged(cwd, head, status);
  });

  /** A test file holding the planned test and an unplanned one, and a red row naming the planned test's lines. */
  function twoTests() {
    const cwd = planned();
    const body = (planned: string, other: string) =>
      [
        "describe('rows', () => {",
        "  it('adds a row', () => {",
        `    expect(addRow()).toBe(${planned});`,
        "  });",
        "",
        "  it('counts rows', () => {",
        `    expect(count()).toBe(${other});`,
        "  });",
        "});",
        "",
      ].join("\n");
    write(cwd, TEST.file, body("1", "0"));
    git(cwd, "commit", "-qam", "tests");
    const text = fs.readFileSync(path.join(cwd, TEST.file), "utf-8");
    redRow(cwd, {
      tests: [
        {
          task: 1,
          test: TEST.file,
          testName: TEST.name,
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(text, TEST.name),
        },
      ],
    });
    write(cwd, "src/a.ts", "export const addRow = () => 1;\n");
    return { cwd, body };
  }

  it("derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused", async () => {
    const { cwd, body } = twoTests();
    const status = path.join(cwd, STATUS);
    fs.writeFileSync(
      status,
      fs.readFileSync(status, "utf-8").replace(/"block":"[0-9a-f]+"/, '"block":null'),
    );
    write(cwd, TEST.file, body("1", "2"));
    expect((await run(cwd, EXECUTE)).code).toBe(0);
    write(cwd, TEST.file, body("2", "2"));
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  it("locks the planned test case, not its file: an edit to another test of the file passes", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, body("1", "2"));
    expect((await run(cwd, EXECUTE)).code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain(TEST.file);
  });

  it("skips a red record for a test name the plan no longer holds, and still locks the planned test", async () => {
    const cwd = planned();
    const body = (planned: string, other: string) =>
      [
        "describe('mirror suite', () => {",
        "  it('adds a row', () => {",
        `    expect(addRow()).toBe(${planned});`,
        "  });",
        "  it('counts rows', () => {",
        `    expect(count()).toBe(${other});`,
        "  });",
        "});",
        "",
      ].join("\n");
    write(cwd, TEST.file, body("1", "0"));
    git(cwd, "commit", "-qam", "tests");
    const text = fs.readFileSync(path.join(cwd, TEST.file), "utf-8");
    const entry = (testName: string, state: string) => ({
      task: 1,
      test: TEST.file,
      testName,
      state,
      blob: blobOf(cwd, TEST.file),
      block: blockHash(text, testName),
    });
    // An earlier plan named the suite; the plan now names only the test inside it.
    redRow(cwd, { tests: [entry("mirror suite", "missing"), entry(TEST.name, "red")] });
    write(cwd, "src/a.ts", "export const addRow = () => 1;\n");
    write(cwd, TEST.file, body("1", "2"));
    expect((await run(cwd, EXECUTE)).code).toBe(11);
    const withPlan = await run(cwd, [...EXECUTE, "--plan=plan.md"]);
    expect(withPlan.code).toBe(0);

    write(cwd, TEST.file, body("2", "2"));
    const r = await run(cwd, [...EXECUTE, "--plan=plan.md"]);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  it("finds the run's plan beside its status file", () => {
    expect(runPlanPath("docs/plans/202611/logs/787-x/status.jsonl")).toBe(
      path.join("docs/plans/202611", "787-x-plan.md"),
    );
  });

  describe("fix-step tier telemetry", () => {
    afterEach(() => vi.unstubAllEnvs());

    function tierHost(cwd: string, agent: string) {
      const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tier-home-")));
      dirs.push(home);
      const bin = path.join(home, "bin");
      fs.mkdirSync(bin);
      fs.writeFileSync(
        path.join(bin, "ps"),
        `#!/bin/sh\ncat <<'PS'\n${process.ppid} 1 Sat Dec 12 10:00:00 2026 /bin/sh\nPS\n`,
        { mode: 0o755 },
      );
      spawnSync(path.join(bin, "ps"), { encoding: "utf8" });
      vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
      vi.stubEnv("HOME", home);
      for (const name of [
        "CLAUDE_CODE_SESSION_ID",
        "CODEX_THREAD_ID",
        "OPENCODE_SESSION_ID",
        "CURSOR_CONVERSATION_ID",
        "ANTIGRAVITY_CONVERSATION_ID",
        "ANTIGRAVITY_APP_DATA_DIR",
        "AGY_CLI_AUTO_COMPACT_OVERRIDE",
        "BKIT_COMPACTION_ADVICE",
      ])
        vi.stubEnv(name, "");
      const diagnose = agent === "bkit-debug-failure-diagnose";
      const normal = {
        model: diagnose ? "gpt-6-astra" : "gpt-6.1-sol",
        effort: diagnose ? "high" : "medium",
      };
      const raised = { model: "gpt-6-astra", effort: diagnose ? "xhigh" : "medium" };
      const variants = [
        { tier: "normal", attempt: 1, flags: [], expected: { tier: "normal", ...normal } },
        {
          tier: "raised",
          attempt: 2,
          flags: ["--trend=stuck"],
          expected: { tier: "raised", trend: "stuck", ...raised },
        },
      ];
      fs.mkdirSync(path.join(cwd, ".codex/agents"), { recursive: true });
      for (const pin of [
        { name: agent, ...normal },
        { name: `${agent}-raised`, ...raised },
      ])
        write(
          cwd,
          `.codex/agents/${pin.name}.toml`,
          `model = "${pin.model}"\nmodel_reasoning_effort = "${pin.effort}"\n`,
        );
      return variants;
    }

    function tierReport(cwd: string, agent: string, file = "logs/tier.md") {
      const body =
        agent === "bkit-debug-failure-diagnose"
          ? [
              "Verdict: PASS\nMode: NORMAL\n\n<!-- verdict:end -->\n\n# Diagnosis",
              ...promptHeader(agent).sections.map(
                (section) => `${section.heading}\n\nThe fixture contains complete evidence.`,
              ),
            ].join("\n\n")
          : "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: the fixture gap — fixed (src/a.ts)\n";
      write(cwd, file, body);
    }

    function tierRows(cwd: string): Record<string, unknown>[] {
      return fs
        .readFileSync(path.join(cwd, STATUS), "utf8")
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as Record<string, unknown>)
        .filter((row) => row.type === "step-done");
    }

    function challengeTierFixture(agent: string, title: string) {
      const cwd = repo();
      tierHost(cwd, agent);
      write(cwd, "README.md", "The task is complete.\n");
      write(
        cwd,
        "plan.md",
        [
          "<!-- bkit:group 1 start -->",
          `### TASK GROUP 1: ${title}`,
          "<!-- bkit:task 1 start -->",
          "- [ ] **TASK 1:** Document the result",
          "  - **UPDATE:** `README.md`: document the result",
          "  - **DONE WHEN:** README.md exists",
          "  - **TEST FIRST:** n/a — documentation only",
          "<!-- bkit:task 1 end -->",
          "<!-- bkit:group 1 end -->",
          "",
        ].join("\n"),
      );
      write(
        cwd,
        "logs/tier.md",
        agent === "bkit-build-plan-tests"
          ? "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan Tests\n\n## Test Log\n\nNo behavior tests are required for the documentation task.\n"
          : "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n",
      );
      write(
        cwd,
        STATUS,
        [
          { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" },
          {
            type: "challenge-merge",
            workflow: "build",
            at: "2026-11-01T00:01:00Z",
            round: 2,
            trend: "worse",
          },
          { type: "workflow-done", workflow: "build", at: "2026-11-01T00:02:00Z" },
          { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" },
          {
            type: "challenge-merge",
            workflow: "build",
            at: "2026-12-01T00:01:00Z",
            round: 2,
            trend: "closing",
          },
          {
            type: "challenge-merge",
            workflow: "build",
            at: "2026-12-01T00:02:00Z",
            round: 2,
            trend: "stuck",
          },
          {
            type: "challenge-merge",
            workflow: "build",
            at: "2026-12-01T00:03:00Z",
            round: 3,
            trend: "worse",
          },
        ]
          .map((row) => JSON.stringify(row))
          .join("\n") + "\n",
      );
      git(cwd, "add", "-A");
      git(cwd, "commit", "-qm", "fixture");
      const args = [
        "steps",
        "finish",
        `--file=${STATUS}`,
        "--workflow=build",
        `--step=${agent.slice("bkit-".length)}`,
        `--agent=${agent}`,
        "--artifact=logs/tier.md",
        "--plan=plan.md",
        "--group=1",
        "--attempt=1",
        "--host=codex",
        "--commit=none",
      ];
      return { cwd, args };
    }

    it("steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured", async () => {
      for (const item of [
        { flags: ["--trend=first-round"], key: "trend" },
        { flags: ["--trend=unexpected"], key: "trend" },
        { flags: ["--trend="], key: "trend" },
        { flags: ["--tier=higher"], key: "tier" },
        { flags: ["--tier="], key: "tier" },
      ]) {
        const cwd = planned();
        tierHost(cwd, "bkit-build-plan-gaps-remediate");
        const result = await run(cwd, [
          ...REMEDIATE,
          "--host=codex",
          "--commit=none",
          ...item.flags,
        ]);
        expect(result.code).toBe(2);
        expect(result.err).toContain(item.key);
        expect(fs.existsSync(path.join(cwd, STATUS))).toBe(false);
      }
      for (const item of [
        { tier: "normal", agent: "bkit-build-plan-gaps-remediate" },
        { tier: "raised", agent: "bkit-build-plan-gaps-remediate-raised" },
      ]) {
        const cwd = planned();
        tierHost(cwd, "bkit-build-plan-gaps-remediate");
        fs.rmSync(path.join(cwd, `.codex/agents/${item.agent}.toml`));
        const result = await run(cwd, [
          ...REMEDIATE,
          `--tier=${item.tier}`,
          "--host=codex",
          "--commit=none",
        ]);
        expect(result.code).not.toBe(0);
        expect(result.err).toContain(item.agent);
        expect(result.err).toMatch(/missing|unconfigured|not found|pin|agent file/i);
        expect(result.json?.row).toBeUndefined();
        expect(fs.existsSync(path.join(cwd, STATUS))).toBe(false);
      }
    });

    it("steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS", async () => {
      for (const report of [
        { code: 5, body: "Verdict: PENDING\nFixed: 0\n\n<!-- verdict:end -->\n" },
        { code: 6, body: "Verdict: PASS\n\n<!-- verdict:end -->\n" },
      ]) {
        const cwd = planned();
        tierHost(cwd, "bkit-build-plan-gaps-remediate");
        write(cwd, "logs/remediate-1-log.md", report.body);
        const result = await run(cwd, [
          ...REMEDIATE,
          "--tier=raised",
          "--host=codex",
          "--commit=none",
        ]);
        expect(result.code, result.err).toBe(report.code);
        expect(result.json.reask).toEqual({
          agent: "bkit-build-plan-gaps-remediate-raised",
          artifact: "logs/remediate-1-log.md",
        });
        expect(fs.existsSync(path.join(cwd, STATUS))).toBe(false);
      }
      const edited = planned();
      tierHost(edited, "bkit-build-plan-gaps-remediate");
      redRow(edited);
      write(edited, TEST.file, "it('adds a row', () => expect(addRow()).toBe(2));\n");
      const refused = await run(edited, [
        ...REMEDIATE,
        "--tier=raised",
        "--host=codex",
        "--commit=none",
      ]);
      expect(refused.code, refused.err).toBe(11);
      expect(refused.json.reask).toEqual({
        agent: "bkit-build-plan-gaps-remediate-raised",
        artifact: "logs/remediate-1-log.md",
      });
      expect(refused.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
      expect(refused.json.touched).toEqual([TEST.file]);
      expect(tierRows(edited)).toHaveLength(1);

      for (const field of [
        { key: "trend", value: "first-round" },
        { key: "tier", value: "normal" },
        { key: "model", value: "other-model" },
        { key: "effort", value: "other-effort" },
      ]) {
        const cwd = planned();
        tierHost(cwd, "bkit-build-plan-gaps-remediate");
        write(
          cwd,
          STATUS,
          `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
        );
        const before = fs.readFileSync(path.join(cwd, STATUS), "utf8");
        const result = await run(cwd, [
          ...REMEDIATE,
          "--tier=raised",
          "--trend=stuck",
          "--host=codex",
          "--commit=none",
          `--field=${field.key}=${field.value}`,
        ]);
        expect(result.code).toBe(2);
        expect(result.err).toContain(field.key);
        expect(fs.readFileSync(path.join(cwd, STATUS), "utf8")).toBe(before);
      }
    });

    it("steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier", async () => {
      for (const agent of ["bkit-build-plan-tests", "bkit-build-plan-tasks"]) {
        const f = challengeTierFixture(agent, "Challenge round 2 findings");
        const resumed = await run(f.cwd, f.args);
        expect(resumed.code, resumed.err).toBe(0);
        expect(resumed.json.row).toMatchObject({
          trend: "stuck",
          tier: "normal",
          model: "gpt-6.1-sol",
          effort: "medium",
        });
        expect(tierRows(f.cwd)[0]).toMatchObject({
          trend: "stuck",
          tier: "normal",
          model: "gpt-6.1-sol",
          effort: "medium",
        });
        const explicit = await run(f.cwd, [
          ...f.args.filter((arg) => arg !== "--attempt=1"),
          "--attempt=2",
          "--trend=closing",
        ]);
        expect(explicit.code, explicit.err).toBe(0);
        expect(explicit.json.row).toMatchObject({ trend: "closing", tier: "normal" });
        const refused = await run(f.cwd, [...f.args, "--tier=raised"]);
        expect(refused.code).toBe(2);
        expect(refused.err).toMatch(/raised|normal/i);
        expect(tierRows(f.cwd)).toHaveLength(2);
      }
      for (const item of [
        {
          title: "Initial implementation",
          expected: {},
          absent: ["tier", "trend", "model", "effort"],
        },
        {
          title: "Takeover from task 1",
          expected: {},
          absent: ["tier", "trend", "model", "effort"],
        },
        {
          title: "Challenge round 1 findings",
          expected: { tier: "normal", model: "gpt-6.1-sol", effort: "medium" },
          absent: ["trend"],
        },
      ]) {
        const f = challengeTierFixture("bkit-build-plan-tasks", item.title);
        const result = await run(f.cwd, f.args);
        expect(result.code, result.err).toBe(0);
        expect(result.json.row).toMatchObject({ step: "build-plan-tasks", ...item.expected });
        for (const field of item.absent) expect(tierRows(f.cwd)[0]).not.toHaveProperty(field);
      }
    });

    it("steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1", async () => {
      for (const agent of ["bkit-build-plan-tests", "bkit-build-plan-tasks"]) {
        for (const title of ["Initial implementation", "Takeover from task 1"]) {
          const f = challengeTierFixture(agent, title);
          const result = await run(f.cwd, [...f.args, "--tier=normal", "--trend=stuck"]);
          expect(result.code, result.err).toBe(0);
          for (const field of ["tier", "trend", "model", "effort"]) {
            expect(result.json.row).not.toHaveProperty(field);
            expect(tierRows(f.cwd)[0]).not.toHaveProperty(field);
          }
        }

        const round1 = challengeTierFixture(agent, "Challenge round 1 findings");
        const r1 = await run(round1.cwd, [...round1.args, "--tier=normal", "--trend=stuck"]);
        expect(r1.code, r1.err).toBe(0);
        expect(r1.json.row).toMatchObject({
          tier: "normal",
          model: "gpt-6.1-sol",
          effort: "medium",
        });
        expect(r1.json.row).not.toHaveProperty("trend");
        expect(tierRows(round1.cwd)[0]).not.toHaveProperty("trend");
      }
    });

    it("steps finish records trend, tier, model, and effort on raised and normal fix-step rows", async () => {
      const cases = [
        {
          workflow: "build",
          step: "build-plan-gaps-remediate",
          agent: "bkit-build-plan-gaps-remediate",
          flags: ["--group=1"],
        },
        {
          workflow: "build",
          step: "build-plan-gaps-remediate-holistic",
          agent: "bkit-build-plan-gaps-remediate",
          flags: [],
        },
        {
          workflow: "build",
          step: "build-failure-diagnose",
          agent: "bkit-debug-failure-diagnose",
          flags: [],
        },
        {
          workflow: "debug",
          step: "debug-failure-diagnose",
          agent: "bkit-debug-failure-diagnose",
          flags: [],
        },
      ];
      for (const item of cases) {
        const cwd = repo();
        const variants = tierHost(cwd, item.agent);
        tierReport(cwd, item.agent);
        write(
          cwd,
          STATUS,
          `${JSON.stringify({ type: "workflow-started", workflow: item.workflow, at: "2026-12-01T00:00:00Z" })}\n`,
        );
        for (const variant of variants) {
          const result = await run(cwd, [
            "steps",
            "finish",
            `--file=${STATUS}`,
            `--workflow=${item.workflow}`,
            `--step=${item.step}`,
            `--agent=${item.agent}`,
            "--artifact=logs/tier.md",
            `--attempt=${variant.attempt}`,
            `--tier=${variant.tier}`,
            "--host=codex",
            "--commit=none",
            ...item.flags,
            ...variant.flags,
          ]);
          expect(result.code, result.err).toBe(0);
          expect(result.json.row).toMatchObject({ step: item.step, ...variant.expected });
        }
        const rows = tierRows(cwd);
        expect(rows).toHaveLength(2);
        expect(rows[0]).toMatchObject(variants[0]!.expected);
        expect(rows[0]).not.toHaveProperty("trend");
        expect(rows[1]).toMatchObject(variants[1]!.expected);
      }
    });
  });

  it("refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, body("2", "2"));
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    const r = await run(cwd, EXECUTE);
    vi.unstubAllEnvs();
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(r.json.touched).toEqual([TEST.file]);
    expect(r.json.problem).toContain(`"${TEST.name}"`);
    expect(r.json.problem).toContain("Other edits to those files stay");
    const friction = fs
      .readFileSync(path.join(cwd, ".bkit/friction.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(friction).toEqual([
      expect.objectContaining({
        kind: "friction",
        category: "agent-rework",
        by: { workflow: "build", step: "build-plan-tasks" },
      }),
    ]);
  });

  it("passes the execute step when every planned test file matches the row, and checks nothing without a row", async () => {
    const cwd = planned();
    redRow(cwd);
    write(cwd, "src/a.ts", "export const addRow = () => 1;\n");
    expect((await run(cwd, EXECUTE)).code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("src/a.ts");

    const bare = planned();
    write(bare, TEST.file, "it('adds a row', () => expect(true).toBe(true));\n");
    expect((await run(bare, EXECUTE)).code).toBe(0);
  });

  it("applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at", async () => {
    const cwd = planned();
    redRow(cwd, {
      tests: [
        { task: 1, test: TEST.file, testName: TEST.name, state: "red", blob: "0".repeat(40) },
      ],
    });
    redRow(cwd);
    // A later row of the group naming only another file leaves this file's blob standing.
    write(cwd, "src/other.test.ts", "it('other', () => expect(1).toBe(1));\n");
    redRow(cwd, {
      attempt: 3,
      tests: [
        {
          task: 2,
          test: "src/other.test.ts",
          testName: "other",
          state: "red",
          blob: blobOf(cwd, "src/other.test.ts"),
        },
      ],
    });
    write(cwd, "src/a.ts", "export const addRow = () => 1;\n");
    expect((await run(cwd, REMEDIATE)).code).toBe(0);
    write(cwd, TEST.file, "it('adds a row', () => expect(true).toBe(true));\n");
    write(
      cwd,
      "logs/remediate-2-log.md",
      fs.readFileSync(path.join(cwd, "logs/remediate-1-log.md"), "utf-8"),
    );
    const r = await run(
      cwd,
      REMEDIATE.map((a) => a.replace("remediate-1-log", "remediate-2-log")),
    );
    expect(r.code).toBe(11);
    expect(r.json.touched).toEqual([TEST.file]);
  });

  it("refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11", async () => {
    const cwd = planned();
    redRow(cwd);
    const holistic = codeStep(
      "build-plan-gaps-remediate-holistic",
      "bkit-build-plan-gaps-remediate",
      "logs/remediate-1-log.md",
    ).filter((a) => a !== "--group=1");
    write(cwd, "src/a.ts", "export const addRow = () => 1;\n");
    expect((await run(cwd, holistic)).code).toBe(0);
    write(cwd, TEST.file, "it('adds a row', () => expect(true).toBe(true));\n");
    write(
      cwd,
      "logs/remediate-2-log.md",
      fs.readFileSync(path.join(cwd, "logs/remediate-1-log.md"), "utf-8"),
    );
    const r = await run(
      cwd,
      holistic.map((a) => a.replace("remediate-1-log", "remediate-2-log")),
    );
    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
    expect(r.json.touched).toEqual([TEST.file]);
    expect(r.json.reask).toMatchObject({ agent: "bkit-build-plan-gaps-remediate" });
  });

  it("refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15", async () => {
    const cwd = planned();
    write(cwd, TEST.file, "it('adds a row', () => expect(addRow()).toBe(2));\n");
    write(cwd, "src/b.ts", "export const b = 2;\n");
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, TESTS);
    expect(r.code).toBe(EXIT_SOURCE_TOUCHED);
    expect(r.code).toBe(15);
    expect(r.json.source).toEqual(["src/b.ts"]);
    expect(r.err).toContain("src/b.ts");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.existsSync(path.join(cwd, STATUS))).toBe(false);
  });

  it("allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names", async () => {
    const cwd = planned();
    write(cwd, TEST.file, "it('adds a row', () => expect(addRow()).toBe(2));\n");
    fs.mkdirSync(path.join(cwd, "src/fixtures"));
    write(cwd, "src/fixtures/rows.json", "[]\n");
    expect((await run(cwd, TESTS)).code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain(
      "src/fixtures/rows.json",
    );

    const created = planned();
    write(created, "src/a.ts", "export const addRow = () => 1;\n");
    const r = await run(created, TESTS);
    expect(r.code).toBe(15);
    expect(r.json.source).toEqual(["src/a.ts"]);
  });

  it("steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits", async () => {
    const FIXTURE_PLAN = [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: Rows",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Add a row",
      "  - **CREATE:** `src/a.ts`: the row",
      "  - **CREATE:** `tests/fixtures/new.json`: the new fixture",
      "  - **UPDATE:** `tests/fixtures/existing.json`: the existing fixture",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:task 2 start -->",
      "- [x] **TASK 2:** Closed work",
      "  - **CREATE:** `tests/fixtures/closed.json`: a closed task's fixture",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:** n/a — fixtures only",
      "<!-- bkit:task 2 end -->",
      "<!-- bkit:group 1 end -->",
      "<!-- bkit:group 2 start -->",
      "### GROUP 2: Others",
      "<!-- bkit:task 3 start -->",
      "- [ ] **TASK 3:** Add other",
      "  - **CREATE:** `tests/fixtures/later.json`: another group's fixture",
      "  - **UPDATE:** `tests/fixtures/other-existing.json`: another group's fixture",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      "    - `src/c.test.ts` `does other` fails on the stub",
      "<!-- bkit:task 3 end -->",
      "<!-- bkit:group 2 end -->",
      "",
    ].join("\n");
    const fixtureRepo = () => {
      const cwd = planned();
      fs.mkdirSync(path.join(cwd, "tests/fixtures"), { recursive: true });
      write(cwd, "plan.md", FIXTURE_PLAN);
      for (const f of ["existing", "stale", "other-existing"])
        write(cwd, `tests/fixtures/${f}.json`, "{}\n");
      git(cwd, "add", "-A");
      git(cwd, "commit", "-q", "-m", "fixtures");
      write(cwd, TEST.file, "it('adds a row', () => expect(addRow()).toBe(2));\n");
      return cwd;
    };

    // The group's open task names one created and one updated fixture: both are accepted.
    const ok = fixtureRepo();
    write(ok, "tests/fixtures/new.json", '{"rows":1}\n');
    write(ok, "tests/fixtures/existing.json", '{"rows":2}\n');
    const accepted = await run(ok, TESTS);
    expect(accepted.code, accepted.err).toBe(0);
    const committedFiles = git(ok, "show", "--name-only", "--format=", "HEAD");
    expect(committedFiles).toContain("tests/fixtures/new.json");
    expect(committedFiles).toContain("tests/fixtures/existing.json");

    // An existing fixture no open task of the group names is still refused.
    const stale = fixtureRepo();
    write(stale, "tests/fixtures/stale.json", '{"edited":true}\n');
    const staleRun = await run(stale, TESTS);
    expect(staleRun.code).toBe(15);
    expect(staleRun.json.source).toEqual(["tests/fixtures/stale.json"]);

    // A fixture only a closed task, or only another group's task, names is refused.
    const closed = fixtureRepo();
    write(closed, "tests/fixtures/closed.json", "{}\n");
    const closedRun = await run(closed, TESTS);
    expect(closedRun.code).toBe(15);
    expect(closedRun.json.source).toEqual(["tests/fixtures/closed.json"]);

    const other = fixtureRepo();
    write(other, "tests/fixtures/later.json", "{}\n");
    write(other, "tests/fixtures/other-existing.json", '{"edited":true}\n');
    const otherRun = await run(other, TESTS);
    expect(otherRun.code).toBe(15);
    expect(otherRun.json.source).toEqual([
      "tests/fixtures/later.json",
      "tests/fixtures/other-existing.json",
    ]);

    // A planned fixture does not open the door to source files.
    const source = fixtureRepo();
    write(source, "tests/fixtures/new.json", "{}\n");
    write(source, "src/a.ts", "export const addRow = () => 1;\n");
    const sourceRun = await run(source, TESTS);
    expect(sourceRun.code).toBe(15);
    expect(sourceRun.json.source).toEqual(["src/a.ts"]);
  });

  /** The plan with group 1's task ticked (as Step 8's `tasks tick` leaves it) and a group 2 task after it. */
  const TWO_GROUP_PLAN = [
    PLAN.replace("- [ ] **TASK 1:**", "- [x] **TASK 1:**").trimEnd(),
    "<!-- bkit:group 2 start -->",
    "### GROUP 2: Others",
    "<!-- bkit:task 2 start -->",
    "- [ ] **TASK 2:** Add other",
    "  - **CREATE:** `src/c.ts`: other",
    "  - **DONE WHEN:** passes",
    "  - **TEST FIRST:**",
    "    - `src/c.test.ts` `does other` fails on the stub",
    "<!-- bkit:task 2 end -->",
    "<!-- bkit:group 2 end -->",
    "",
  ].join("\n");
  const inGroup2 = (argv: string[]) => [
    ...argv.map((a) => (a === "--group=1" ? "--group=2" : a)),
    "--plan=plan.md",
  ];

  /** A repo whose group 1 red row stands, whose plan ticks group 1, and whose group 1 planned test is changed. */
  function changedInOtherGroup() {
    const cwd = planned();
    write(cwd, "plan.md", TWO_GROUP_PLAN);
    git(cwd, "commit", "-qam", "plan");
    redRow(cwd);
    write(cwd, TEST.file, "it('adds a row', () => expect(true).toBe(true));\n");
    write(cwd, "src/c.ts", "export const other = 1;\n");
    return cwd;
  }

  it("refuses the execute step when it changes another group's planned test, exit 11", async () => {
    const cwd = changedInOtherGroup();
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, inGroup2(EXECUTE));
    expect(r.code).toBe(11);
    expect(r.json.touched).toEqual([TEST.file]);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("refuses the gaps-remediate step when it changes another group's planned test, exit 11", async () => {
    const cwd = changedInOtherGroup();
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, inGroup2(REMEDIATE));
    expect(r.code).toBe(11);
    expect(r.json.touched).toEqual([TEST.file]);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  /**
   * Group 1 (ticked) names `adds a row`; group 2's task names `counts rows` in the same file,
   * plus each of `extra` names. Group 1's red row stands on both tests' first lines.
   */
  function testsStepInGroup2(extra: string[] = []) {
    const { cwd, body } = twoTests();
    fs.rmSync(path.join(cwd, "src/a.ts"));
    write(
      cwd,
      "plan.md",
      TWO_GROUP_PLAN.replace(
        "    - `src/c.test.ts` `does other` fails on the stub",
        [`    - \`${TEST.file}\` \`counts rows\` fails on the stub`, ...extra].join("\n"),
      ),
    );
    write(
      cwd,
      "logs/build-plan-tests-2-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nWROTE — TASK 2: src/a.test.ts counts rows\n",
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "plan");
    const args = [
      ...TESTS.filter((a) => a !== "--verdict=PASS").map((a) =>
        a === "--group=1" ? "--group=2" : a.replace("plan-tests-1-log", "plan-tests-2-log"),
      ),
      "--agent=bkit-build-plan-tests",
    ];
    return { cwd, body, args };
  }

  it("the tests step's finish refuses an earlier task's changed planned test with exit 11", async () => {
    const { cwd, body, args } = testsStepInGroup2();
    write(cwd, TEST.file, body("2", "1"));
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, args);
    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(r.json.touched).toEqual([TEST.file]);
    expect(r.json.reask).toEqual({
      agent: "bkit-build-plan-tests",
      artifact: "logs/build-plan-tests-2-log.md",
    });
    expect(r.json.problem).toContain("an earlier task's planned test");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("the tests step's refusal names the code step's takeover route next to the restore", async () => {
    const { cwd, body, args } = testsStepInGroup2();
    write(cwd, TEST.file, body("2", "1"));
    const r = await run(cwd, args);
    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
    expect(r.json.problem).toContain("Restore its recorded lines");
    expect(r.json.problem).toContain("`bkit steps finish --step=build-plan-tasks`");
    expect(r.json.problem).toContain("adds a takeover task whose tests step rewrites it");
  });

  it("the tests step's finish passes its own group's and taken-over tests", async () => {
    const { cwd, body, args } = testsStepInGroup2([
      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
    ]);
    write(cwd, TEST.file, body("2", "1"));
    const r = await run(cwd, args);
    expect(r.code, r.err).toBe(0);
  });

  const blockedLine = (kind: "TASK" | "Gap", n: number, name: string, reason: string) =>
    `BLOCKED — ${kind} ${n}: test \`${TEST.file}\` \`${name}\` — ${reason}\n`;
  const appendTo = (cwd: string, rel: string, text: string) =>
    fs.appendFileSync(path.join(cwd, rel), text);
  const stepRows = (cwd: string, step: string) =>
    fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r.type === "step-done" && r.step === step);
  /** The log of a later attempt: the first log's text, then `extra`. */
  const copyLog = (cwd: string, from: string, to: string, extra = "") =>
    write(cwd, to, fs.readFileSync(path.join(cwd, from), "utf-8") + extra);
  const later = (argv: string[], from: string, to: string) => argv.map((a) => a.replace(from, to));
  const textOfTest = (cwd: string) => fs.readFileSync(path.join(cwd, TEST.file), "utf-8");

  /** A persisted code-step change written by an earlier engine and accepted at CHANGED_TESTS. */
  const legacyChange = (cwd: string) => {
    const blob = git(cwd, "rev-parse", `HEAD:${TEST.file}`);
    write(
      cwd,
      "logs/build-decision-1-1.md",
      [
        "Question: CHANGED_TESTS",
        "From: summary",
        "Pause step: 15",
        "Plan: plan.md",
        "",
        `**Q1 — Task 1 \`${TEST.file}\` \`${TEST.name}\`:** Planned test \`${TEST.file}\` \`${TEST.name}\` was modified by a code step (legacy setup). Accept the change?`,
        "A) Accept — keep the recorded test change",
        "B) Stop — stop the build and hand over",
        "Recommended: A) Accept — legacy changedTests approval",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    fs.appendFileSync(
      path.join(cwd, STATUS),
      [
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tasks",
          status: "DONE",
          group: 1,
          attempt: 1,
          changedTests: [
            {
              task: 1,
              test: TEST.file,
              testName: TEST.name,
              block: blockHash(textOfTest(cwd), TEST.name),
              reason: "legacy setup",
              blob,
              after: blobOf(cwd, TEST.file),
            },
          ],
        }),
        JSON.stringify({
          type: "decision-counts",
          workflow: "build",
          at: "2026-11-01T05:10:00Z",
          file: "logs/build-decision-1-1.md",
        }),
        JSON.stringify({
          type: "decision-answer",
          workflow: "build",
          at: "2026-11-01T05:10:01Z",
          file: "logs/build-decision-1-1.md",
          q: 1,
          answer: "Accept — keep the recorded test change",
          by: "owner",
        }),
      ].join("\n") + "\n",
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "legacy recorded change");
  };

  /** The two-test file with `a` expectation lines added to the planned test and `b` to the other (changes that only add). */
  const grown = (body: (p: string, o: string) => string, a: number, b: number) =>
    body("1", "0")
      .replace(
        "    expect(addRow()).toBe(1);",
        [
          "    expect(addRow()).toBe(1);",
          ...Array.from({ length: a }, (_, i) => `    expect(addRow()).toBeGreaterThan(${i});`),
        ].join("\n"),
      )
      .replace(
        "    expect(count()).toBe(0);",
        [
          "    expect(count()).toBe(0);",
          ...Array.from({ length: b }, (_, i) => `    expect(count()).toBeGreaterThan(${i});`),
        ].join("\n"),
      );

  it("refuses a code step whose BLOCKED line names its changed planned test", async () => {
    const { cwd, body } = twoTests();
    write(
      cwd,
      TEST.file,
      body("1", "0").replace(
        "  it('adds a row', () => {",
        "  it('adds a row', () => {\n    setup();",
      ),
    );
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "new setup line"));
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  it("refuses a changed planned test named by its last segment in a BLOCKED line", async () => {
    const { cwd, body } = twoTests();
    const status = path.join(cwd, STATUS);
    fs.writeFileSync(
      status,
      fs
        .readFileSync(status, "utf-8")
        .replace(`"testName":"${TEST.name}"`, `"testName":"rows > ${TEST.name}"`),
    );
    write(cwd, TEST.file, grown(body, 1, 0));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: `rows > ${TEST.name}` }]);
  });

  it("refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, grown(body, 1, 0));
    appendTo(cwd, "logs/remediate-1-log.md", blockedLine("Gap", 1, TEST.name, "gap fix needs a 2"));
    const r = await run(cwd, REMEDIATE);
    expect(r.code).toBe(11);
    expect(stepRows(cwd, "build-plan-gaps-remediate")).toEqual([]);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  /** twoTests, plus a second planned test ("counts rows") recorded red at its committed lines. */
  function withCountsRow() {
    const fx = twoTests();
    const text = fs.readFileSync(path.join(fx.cwd, TEST.file), "utf-8");
    redRow(fx.cwd, {
      attempt: 2,
      tests: [
        {
          task: 2,
          test: TEST.file,
          testName: "counts rows",
          state: "red",
          blob: blobOf(fx.cwd, TEST.file),
          block: blockHash(text, "counts rows"),
        },
      ],
    });
    return fx;
  }

  it("refuses only the changed test when a BLOCKED line also names an unchanged one", async () => {
    const { cwd, body } = withCountsRow();
    write(cwd, TEST.file, grown(body, 1, 0));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
    appendTo(
      cwd,
      "logs/execute-1-log.md",
      blockedLine("TASK", 2, "counts rows", "thought it changed"),
    );
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  it("refuses all changed planned tests whether a BLOCKED line names them", async () => {
    const { cwd, body } = withCountsRow();
    write(cwd, TEST.file, grown(body, 1, 1));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 2, "counts rows", "needs a 3"));
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([
      { test: TEST.file, name: TEST.name },
      { test: TEST.file, name: "counts rows" },
    ]);
  });

  it("the refusal names the recorded baseline to restore", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, grown(body, 1, 1));
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.problem).toContain("git show ");
  });

  it("the exit 11 help names restoration and takeover", () => {
    const codes = stepsCommand.verbs.finish!.exitCodes as Record<number, string>;
    expect(codes[11]).toContain("restore the recorded baseline");
    expect(codes[11]).toContain("takeover");
  });

  it("refuses a later code step that changes a BLOCKED change again", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, grown(body, 1, 0));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
    legacyChange(cwd);
    expect(stepRows(cwd, "build-plan-tasks")[0]!.changedTests).toEqual([
      expect.objectContaining({ testName: TEST.name }),
    ]);
    write(cwd, TEST.file, grown(body, 2, 0));
    copyLog(cwd, "logs/execute-1-log.md", "logs/execute-2-log.md");
    const r = await run(cwd, later(EXECUTE, "execute-1-log", "execute-2-log"));
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  it("refuses a new BLOCKED reason for another edit of a legacy recorded change", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, grown(body, 1, 0));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
    legacyChange(cwd);
    write(cwd, TEST.file, grown(body, 2, 0));
    copyLog(
      cwd,
      "logs/execute-1-log.md",
      "logs/execute-2-log.md",
      blockedLine("TASK", 1, TEST.name, "needs a 3 after all"),
    );
    const r = await run(cwd, later(EXECUTE, "execute-1-log", "execute-2-log"));
    expect(r.code).toBe(11);
    expect(stepRows(cwd, "build-plan-tasks")).toHaveLength(1);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  it("uses a red the tests step recorded after a code step's change as the baseline", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, grown(body, 1, 0));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "needs a 2"));
    legacyChange(cwd);
    expect(stepRows(cwd, "build-plan-tasks")[0]!.changedTests).toEqual([
      expect.objectContaining({ testName: TEST.name }),
    ]);
    // The tests step proves a newer red at other lines.
    write(cwd, TEST.file, body("5", "0"));
    redRow(cwd, {
      attempt: 3,
      tests: [
        {
          task: 1,
          test: TEST.file,
          testName: TEST.name,
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(textOfTest(cwd), TEST.name),
        },
      ],
    });
    copyLog(cwd, "logs/remediate-1-log.md", "logs/remediate-2-log.md");
    write(cwd, "src/b.ts", "export const b = 3;\n");
    const same = await run(cwd, later(REMEDIATE, "remediate-1-log", "remediate-2-log"));
    expect(same.code).toBe(0);
    write(cwd, TEST.file, body("6", "0"));
    copyLog(cwd, "logs/remediate-1-log.md", "logs/remediate-3-log.md");
    const r = await run(cwd, later(REMEDIATE, "remediate-1-log", "remediate-3-log"));
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  /** The planned test's lines with `extra` expectation lines added after its first expect (a change that only adds). */
  const addsLines = (body: string, ...extra: string[]) =>
    body.replace(
      "    expect(addRow()).toBe(1);",
      ["    expect(addRow()).toBe(1);", ...extra.map((e) => `    ${e}`)].join("\n"),
    );

  it("refuses a code step that writes a planned test whose red recorded its file missing, exit 11", async () => {
    const cwd = planned();
    git(cwd, "rm", "-q", TEST.file);
    git(cwd, "commit", "-qm", "the test file is not written yet");
    redRow(cwd, {
      tests: [{ task: 1, test: TEST.file, testName: TEST.name, state: "missing", blob: null }],
    });
    write(cwd, TEST.file, "it('adds a row', () => expect(true).toBe(true));\n");
    write(cwd, "src/a.ts", "export const addRow = () => 1;\n");
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.touched).toEqual([TEST.file]);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "the check is wrong"));
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(r.json.problem).toContain("recorded planned-test baseline");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
  });

  /**
   * twoTests under the two-group plan, TASK 1's box ticked or open, and TASK 2's BLOCKED line
   * removing a line of TASK 1's test. Returns the repo and the finish to run.
   */
  function contradicting(ticked: boolean) {
    const { cwd, body } = twoTests();
    write(
      cwd,
      "plan.md",
      ticked ? TWO_GROUP_PLAN : TWO_GROUP_PLAN.replace("- [x] **TASK 1:**", "- [ ] **TASK 1:**"),
    );
    git(cwd, "commit", "-qam", "plan");
    write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
    appendTo(
      cwd,
      "logs/execute-1-log.md",
      blockedLine("TASK", 2, TEST.name, "rows now start at 0"),
    );
    return { cwd, finish: () => run(cwd, [...EXECUTE, "--plan=plan.md"]) };
  }
  const planOf = (cwd: string) => fs.readFileSync(path.join(cwd, "plan.md"), "utf-8");

  it("a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11", async () => {
    const { cwd, finish } = contradicting(true);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await finish();
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(r.json.contradicts).toEqual([
      { test: TEST.file, name: TEST.name, from: 1, task: 1, takeover: 3 },
    ]);
    const plan = planOf(cwd);
    expect(plan).toContain("<!-- bkit:group 3 start -->");
    expect(plan).toContain("- [ ] **TASK 3:** Take over `adds a row` from TASK 1");
    expect(plan).toContain("  - **DEPENDS ON:** 1");
    expect(stepRows(cwd, "build-takeover")).toEqual([
      expect.objectContaining({ task: 3, from: 1, test: TEST.file, name: TEST.name }),
    ]);
    expect(stepRows(cwd, "build-takeover")[0]!.reason).toContain(
      "changed the recorded planned test from TASK 1",
    );
    expect(stepRows(cwd, "build-plan-tasks")).toEqual([]);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it", async () => {
    const r = await contradicting(true).finish();
    expect(r.json.problem).toContain("recorded planned-test baseline");
    expect(r.json.problem).toContain("The build assigned takeover TASK 3");
    expect(r.json.problem).toContain("Restore each test's recorded lines");
    expect(r.json.problem).toContain("rewrite the tests in its tests step");
    expect(r.json.problem).not.toContain("or keep the edit and log");
  });

  it("the same contradicted finish run again adds no second task or row", async () => {
    const { cwd, finish } = contradicting(true);
    expect((await finish()).code).toBe(11);
    const once = planOf(cwd);
    const again = await finish();
    expect(again.code).toBe(11);
    expect(again.json.contradicts).toEqual([
      { test: TEST.file, name: TEST.name, from: 1, task: 1, takeover: 3 },
    ]);
    expect(planOf(cwd)).toBe(once);
    expect(stepRows(cwd, "build-takeover")).toHaveLength(1);
  });

  it("exit 11 adds a takeover while the owning task is open", async () => {
    const { cwd, finish } = contradicting(false);
    const before = planOf(cwd);
    const r = await finish();
    expect(r.code).toBe(11);
    expect(r.json.contradicts).toEqual([expect.objectContaining({ from: 1, takeover: 3 })]);
    expect(planOf(cwd)).not.toBe(before);
    expect(stepRows(cwd, "build-takeover")).toHaveLength(1);
  });

  it("a mixed refusal names both tests and words the problem for each kind", async () => {
    const { cwd, body } = twoTests();
    write(cwd, "plan.md", SHARED_FILE_PLAN);
    git(cwd, "commit", "-qam", "plan");
    redRow(cwd, {
      group: 2,
      tests: [
        {
          task: 2,
          test: TEST.file,
          testName: "counts rows",
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(textOfTest(cwd), "counts rows"),
        },
      ],
    });
    write(cwd, TEST.file, body("1", "5").replace("    expect(addRow()).toBe(1);\n", ""));
    appendTo(
      cwd,
      "logs/execute-1-log.md",
      blockedLine("TASK", 2, TEST.name, "rows now start at 0"),
    );
    const r = await run(cwd, [...EXECUTE, "--plan=plan.md"]);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([
      { test: TEST.file, name: TEST.name },
      { test: TEST.file, name: "counts rows" },
    ]);
    expect(r.json.contradicts).toEqual([
      expect.objectContaining({ test: TEST.file, name: TEST.name, from: 1, takeover: 3 }),
      expect.objectContaining({ test: TEST.file, name: "counts rows", from: 2, takeover: 4 }),
    ]);
    expect(r.json.problem).toContain("Restore each test's recorded lines");
    expect(r.json.problem).toContain("The build assigned takeover TASK 3, 4");
    expect(r.json.problem).toContain("git show ");
    expect(r.json.problem).not.toContain("or keep the edit");
  });

  it("a chain of takeovers gives one contradiction, from the latest owner", async () => {
    const { cwd, body } = twoTests();
    write(
      cwd,
      "plan.md",
      TWO_GROUP_PLAN.replace("- [ ] **TASK 2:**", "- [x] **TASK 2:**").replace(
        "`src/c.test.ts` `does other`",
        `\`${TEST.file}\` \`${TEST.name}\``,
      ),
    );
    git(cwd, "commit", "-qam", "plan");
    redRow(cwd, {
      group: 2,
      tests: [
        {
          task: 2,
          from: 1,
          test: TEST.file,
          testName: TEST.name,
          state: "taken-over",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(textOfTest(cwd), TEST.name),
        },
      ],
    });
    write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
    appendTo(cwd, "logs/remediate-1-log.md", blockedLine("Gap", 1, TEST.name, "rows start at 0"));
    const r = await run(cwd, [...REMEDIATE, "--plan=plan.md"]);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(r.json.contradicts).toEqual([
      { test: TEST.file, name: TEST.name, from: 2, task: null, takeover: 3 },
    ]);
    expect(planOf(cwd)).toContain("- [ ] **TASK 3:** Take over `adds a row` from TASK 2");
  });

  it("refuses a code step whose BLOCKED-named change renames a planned test away, exit 11", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, body("1", "0").replace(TEST.name, "a renamed test"));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "renamed it"));
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(r.json.problem).toContain("recorded planned-test baseline");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("preserves the baseline blob in a legacy additive change record", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, addsLines(body("1", "0"), "expect(addRow()).toBeDefined();"));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "an added check"));
    legacyChange(cwd);
    const [row] = stepRows(cwd, "build-plan-tasks");
    const [record] = row!.changedTests as Array<Record<string, unknown>>;
    expect(typeof record!.blob).toBe("string");
    const read = spawnSync("git", ["cat-file", "-p", record!.blob as string], {
      cwd,
      encoding: "utf-8",
    });
    expect(read.status).toBe(0);
    expect(read.stdout).toContain("expect(addRow()).toBe(1);");
  });

  /** A plan whose group 1 and group 2 tasks both name tests in `TEST.file`. */
  const SHARED_FILE_PLAN = TWO_GROUP_PLAN.replace(
    "`src/c.test.ts` `does other`",
    `\`${TEST.file}\` \`counts rows\``,
  );
  const PARAM_V1 = "it.each([1])('row %i', (n) => {\n  expect(addRow()).toBe(n);\n});\n";
  const PARAM_V2 = `${PARAM_V1}\nit('counts rows', () => {\n  expect(count()).toBe(0);\n});\n`;

  /** Group 1's test is parameterised (its name is in no line, so no block), and group 2's red row appended a test to the file. */
  function laterTestsStepAppended() {
    const cwd = planned();
    write(cwd, "plan.md", SHARED_FILE_PLAN);
    write(cwd, TEST.file, PARAM_V1);
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "group 1 tests");
    redRow(cwd, {
      tests: [
        {
          task: 1,
          test: TEST.file,
          testName: TEST.name,
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: null,
        },
      ],
    });
    write(cwd, TEST.file, PARAM_V2);
    git(cwd, "commit", "-qam", "group 2 tests");
    redRow(cwd, {
      group: 2,
      attempt: 1,
      tests: [
        {
          task: 2,
          test: TEST.file,
          testName: "counts rows",
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(PARAM_V2, "counts rows"),
        },
      ],
    });
    write(cwd, "src/c.ts", "export const other = 1;\n");
    return cwd;
  }

  it("passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block", async () => {
    const cwd = laterTestsStepAppended();
    const r = await run(cwd, inGroup2(EXECUTE));
    expect(r.code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("src/c.ts");
  });

  it("still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11", async () => {
    const cwd = laterTestsStepAppended();
    write(cwd, TEST.file, PARAM_V2.replace("toBe(n)", "toBeDefined()"));
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, inGroup2(EXECUTE));
    expect(r.code).toBe(11);
    expect(r.json.touched).toEqual([TEST.file]);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  /** A shared-file plan repo and group 2's tests-step finish, run after group 2's tests step wrote `after`. */
  function group2TestsStep(after: string) {
    const cwd = planned();
    write(cwd, "plan.md", SHARED_FILE_PLAN);
    write(
      cwd,
      "logs/build-plan-tests-2-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Tests\n\n## Test Log\n\nWROTE — TASK 2: src/a.test.ts counts rows\n",
    );
    const finish = () => {
      write(cwd, TEST.file, after);
      return run(cwd, [
        ...TESTS.filter((a) => a !== "--verdict=PASS").map((a) =>
          a === "--group=1" ? "--group=2" : a.replace("plan-tests-1-log", "plan-tests-2-log"),
        ),
        "--agent=bkit-build-plan-tests",
      ]);
    };
    return { cwd, finish };
  }

  it("passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red", async () => {
    const { cwd, finish } = group2TestsStep(PARAM_V2);
    write(cwd, TEST.file, PARAM_V1);
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "group 1 tests");
    redRow(cwd, {
      tests: [
        {
          task: 1,
          test: TEST.file,
          testName: TEST.name,
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: null,
        },
      ],
    });
    const r = await finish();
    expect(r.code, r.err).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain(TEST.file);
  });

  it("passes group 2's tests step that creates the file a group 1 test was recorded missing in", async () => {
    const { cwd, finish } = group2TestsStep(
      "it('counts rows', () => {\n  expect(count()).toBe(0);\n});\n",
    );
    fs.rmSync(path.join(cwd, TEST.file));
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "no tests yet");
    redRow(cwd, {
      tests: [
        {
          task: 1,
          test: TEST.file,
          testName: TEST.name,
          state: "missing",
          blob: null,
          block: null,
        },
      ],
    });
    const r = await finish();
    expect(r.code, r.err).toBe(0);
  });

  it("a changedTests record on a non-code-step row does not move the lock's baseline", async () => {
    const { cwd, body } = twoTests();
    const weakened = body("1", "0").replace("    expect(addRow()).toBe(1);\n", "");
    fs.appendFileSync(
      path.join(cwd, STATUS),
      `${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-verify",
        status: "DONE",
        at: "2026-11-01T06:00:00Z",
        parentSha: git(cwd, "rev-parse", "HEAD"),
        group: 1,
        attempt: 1,
        artifacts: ["logs/verify-1.md"],
        changedTests: [
          { task: 1, test: TEST.file, testName: TEST.name, block: blockHash(weakened, TEST.name) },
        ],
      })}\n`,
    );
    write(cwd, TEST.file, weakened);
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
  });

  it("the exit 11 refusal says verify reads a BLOCKED change's added lines", async () => {
    const { cwd, body } = twoTests();
    write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
    appendTo(cwd, "logs/execute-1-log.md", blockedLine("TASK", 1, TEST.name, "the check is wrong"));
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(11);
    expect(r.json.problem).toContain("Restore each test's recorded lines");
    expect(r.json.problem).toContain("git show ");
  });

  it("exit codes list 11 as planned tests touched and 15 as source touched in the tests step", () => {
    const codes = stepsCommand.verbs.finish!.exitCodes as Record<number, string>;
    expect(codes[11]).toMatch(/planned test/);
    expect(codes[11]).not.toMatch(/red/);
    expect(codes[15]).toMatch(/tests step/);
    expect(codes[15]).toMatch(/TEST FIRST/);
  });

  it("latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task", async () => {
    const { cwd, body } = twoTests();
    const decisionPlan = [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: Rows",
      "<!-- bkit:task 1 start -->",
      "- [x] **TASK 1:** Setup",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:** n/a — docs only",
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:task 5 start -->",
      "- [x] **TASK 5:** Decision Pause row",
      "  - **CREATE:** `src/a.ts`: the row",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
      "<!-- bkit:task 5 end -->",
      "<!-- bkit:group 1 end -->",
      "<!-- bkit:group 2 start -->",
      "### GROUP 2: Takeover owner",
      "<!-- bkit:task 2 start -->",
      "- [x] **TASK 2:** Later owner",
      "  - **CREATE:** `src/c.ts`: other",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
      "<!-- bkit:task 2 end -->",
      "<!-- bkit:group 2 end -->",
      "",
    ].join("\n");
    write(cwd, "plan.md", decisionPlan);
    fs.writeFileSync(path.join(cwd, STATUS), "");
    git(cwd, "commit", "-qam", "decision plan");
    redRow(cwd, {
      group: 1,
      tests: [
        {
          task: 5,
          test: TEST.file,
          testName: TEST.name,
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(textOfTest(cwd), TEST.name),
        },
      ],
    });
    redRow(cwd, {
      group: 2,
      tests: [
        {
          task: 2,
          from: 5,
          test: TEST.file,
          testName: TEST.name,
          state: "taken-over",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(textOfTest(cwd), TEST.name),
        },
      ],
    });
    write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
    const r = await run(cwd, [...REMEDIATE, "--plan=plan.md"]);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(r.json.contradicts).toEqual([
      { test: TEST.file, name: TEST.name, from: 2, task: null, takeover: 6 },
    ]);
    expect(planOf(cwd)).toContain("- [ ] **TASK 6:** Take over `adds a row` from TASK 2");
  });

  it("a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner", async () => {
    const { cwd, body } = twoTests();
    const chainPlan = [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### GROUP 1: Rows",
      "<!-- bkit:task 1 start -->",
      "- [x] **TASK 1:** Initial row",
      "  - **CREATE:** `src/a.ts`: the row",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST.file}\` \`rows > ${TEST.name}\` fails on the stub`,
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:group 1 end -->",
      "<!-- bkit:group 2 start -->",
      "### GROUP 2: Bare owner",
      "<!-- bkit:task 2 start -->",
      "- [x] **TASK 2:** Takeover owner",
      "  - **CREATE:** `src/c.ts`: other",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
      "<!-- bkit:task 2 end -->",
      "<!-- bkit:group 2 end -->",
      "",
    ].join("\n");
    write(cwd, "plan.md", chainPlan);
    fs.writeFileSync(path.join(cwd, STATUS), "");
    git(cwd, "commit", "-qam", "suite path to bare name plan");
    redRow(cwd, {
      group: 1,
      tests: [
        {
          task: 1,
          test: TEST.file,
          testName: `rows > ${TEST.name}`,
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(textOfTest(cwd), `rows > ${TEST.name}`),
        },
      ],
    });
    redRow(cwd, {
      group: 2,
      tests: [
        {
          task: 2,
          from: 1,
          test: TEST.file,
          testName: TEST.name,
          state: "taken-over",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(textOfTest(cwd), TEST.name),
        },
      ],
    });
    write(cwd, TEST.file, body("1", "0").replace("    expect(addRow()).toBe(1);\n", ""));
    const r = await run(cwd, [...REMEDIATE, "--plan=plan.md"]);
    expect(r.code).toBe(11);
    expect(r.json.tests).toEqual([{ test: TEST.file, name: TEST.name }]);
    expect(r.json.contradicts).toEqual([
      { test: TEST.file, name: TEST.name, from: 2, task: null, takeover: 3 },
    ]);
    const once = planOf(cwd);
    expect(once).toContain("- [ ] **TASK 3:** Take over `adds a row` from TASK 2");
    expect(once).not.toContain("TASK 4");
    expect(stepRows(cwd, "build-takeover")).toHaveLength(1);

    const again = await run(cwd, [...REMEDIATE, "--plan=plan.md"]);
    expect(again.code).toBe(11);
    expect(again.json.contradicts).toEqual(r.json.contradicts);
    expect(planOf(cwd)).toBe(once);
    expect(stepRows(cwd, "build-takeover")).toHaveLength(1);
  });

  it("code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason", async () => {
    const injected = "deadbeef; touch pwned #";
    const { cwd, body } = twoTests();
    write(cwd, "plan.md", TWO_GROUP_PLAN);
    git(cwd, "commit", "-qam", "plan");
    fs.writeFileSync(
      path.join(cwd, STATUS),
      `${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-tests-red",
        status: "DONE",
        at: "2026-11-01T05:00:00Z",
        parentSha: git(cwd, "rev-parse", "HEAD"),
        group: 1,
        attempt: 1,
        enforced: true,
        artifacts: ["logs/build-tests-red-1-1.md"],
        tests: [
          {
            task: 1,
            test: TEST.file,
            testName: TEST.name,
            state: "red",
            blob: injected,
            block: blockHash(textOfTest(cwd), TEST.name),
          },
        ],
      })}\n`,
    );
    write(cwd, TEST.file, body("2", "0"));
    const r = await run(cwd, [...EXECUTE, "--plan=plan.md"]);
    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
    expect(r.json.problem).toContain(
      "`src/a.test.ts` `adds a row` has no recorded file blob. Read its TASK 1 red record before restoring it.",
    );
    expect(r.json.problem).not.toContain(injected);
    expect(r.json.problem).not.toContain("git show");
    expect(fs.existsSync(path.join(cwd, "pwned"))).toBe(false);
    const takeovers = stepRows(cwd, "build-takeover");
    expect(takeovers).toHaveLength(1);
    expect(takeovers[0]!.reason).toBe(
      "build-plan-tasks in group 1 changed the recorded planned test from TASK 1",
    );
    expect(String(takeovers[0]!.reason)).not.toContain("at blob");
    expect(String(takeovers[0]!.reason)).not.toContain(injected);
    const updatedPlan = planOf(cwd);
    expect(updatedPlan).toContain("changed the recorded planned test from TASK 1");
    expect(updatedPlan).not.toContain("at blob");
    expect(updatedPlan).not.toContain(injected);

    // Non-SHA git revspecs must also be rejected in blobText when deriving an unrecorded block.
    const revspecRepo = planned();
    redRow(revspecRepo, {
      tests: [
        {
          task: 1,
          test: TEST.file,
          testName: TEST.name,
          state: "red",
          blob: `HEAD:${TEST.file}`,
          block: null,
        },
      ],
    });
    write(revspecRepo, "src/a.ts", "export const addRow = () => 1;\n");
    const revspecResult = await run(revspecRepo, [...EXECUTE, "--plan=plan.md"]);
    expect(revspecResult.code).toBe(EXIT_TESTS_TOUCHED);
    expect(revspecResult.json.problem).toContain("has no recorded file blob");
    expect(revspecResult.json.problem).not.toContain(`HEAD:${TEST.file}`);
    expect(revspecResult.json.problem).not.toContain("git show");
  });

  it("tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show", async () => {
    const injected = "--output=pwned HEAD";
    const { cwd, body, args } = testsStepInGroup2();
    const statusPath = path.join(cwd, STATUS);
    fs.writeFileSync(
      statusPath,
      fs.readFileSync(statusPath, "utf-8").replace(/"blob":"[0-9a-f]+"/, `"blob":"${injected}"`),
    );
    write(cwd, TEST.file, body("2", "1"));
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, args);
    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
    expect(r.json.problem).toContain(
      "`src/a.test.ts` `adds a row` has no recorded file blob. Read its TASK 1 red record before restoring it.",
    );
    expect(r.json.problem).not.toContain(injected);
    expect(r.json.problem).not.toContain("git show");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status", async () => {
    const { cwd, body } = twoTests();
    const capsPkg = (maxTestsPerGroup: number) =>
      `${JSON.stringify(
        {
          name: "x",
          bkit: {
            workflows: {
              plan: {
                tasks: {
                  maxPerGroup: 5,
                  maxTestsPerGroup,
                  maxTestsPerTask: 10,
                  maxTestFilesPerTask: 3,
                },
              },
            },
          },
        },
        null,
        2,
      )}\n`;
    write(cwd, "plan.md", SHARED_FILE_PLAN);
    write(cwd, "package.json", capsPkg(1));
    git(cwd, "add", "plan.md", "package.json");
    git(cwd, "commit", "-qm", "plan and head task caps");
    redRow(cwd, {
      group: 2,
      tests: [
        {
          task: 2,
          test: TEST.file,
          testName: "counts rows",
          state: "red",
          blob: blobOf(cwd, TEST.file),
          block: blockHash(textOfTest(cwd), "counts rows"),
        },
      ],
    });
    const head = git(cwd, "rev-parse", "HEAD");
    const planBefore = planOf(cwd);
    const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");

    write(cwd, "package.json", capsPkg(10));
    write(cwd, TEST.file, body("2", "5"));
    const r = await run(cwd, [...EXECUTE, "--plan=plan.md"]);
    expect(r.code).toBe(13);
    expect(r.json.changed).toContain("plan.tasks.maxTestsPerGroup");
    expect(planOf(cwd)).toBe(planBefore);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBefore);
    expect(stepRows(cwd, "build-takeover")).toEqual([]);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);

    // Even when package.json was pre-dirty in a shared checkout, takeover allocation reads HEAD caps.
    write(cwd, TEST.file, body("1", "0"));
    writeRecord(cwd, newRecord(cwd, "1-x", "feat/1-x"));
    const sharedStatus = "docs/plans/202611/logs/1-x/status.jsonl";
    const sharedPlan = "docs/plans/202611/1-x-plan.md";
    fs.mkdirSync(path.join(cwd, path.dirname(sharedStatus)), { recursive: true });
    fs.writeFileSync(path.join(cwd, sharedStatus), statusBefore);
    write(cwd, sharedPlan, planBefore);
    write(cwd, TEST.file, body("2", "5"));
    const shared = await run(cwd, [
      ...later(EXECUTE, STATUS, sharedStatus),
      `--plan=${sharedPlan}`,
    ]);
    expect(shared.code).toBe(1);
    expect(shared.err).toContain("takeover allocation conflict");
    expect(fs.readFileSync(path.join(cwd, sharedPlan), "utf-8")).toBe(planBefore);
    expect(fs.readFileSync(path.join(cwd, sharedStatus), "utf-8")).toBe(statusBefore);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });
});

describe("bkit steps finish — the attempt matches the saved artifacts", () => {
  const GATE = [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    "--workflow=build",
    "--step=build-group-gate",
    "--group=3",
    "--artifact=logs/gate-3-<attempt>.md",
    "--message=chore(1-x): group-gate group 3 attempt <attempt>",
  ];
  const gate = (cwd: string, attempt: number) =>
    write(cwd, `logs/gate-3-${attempt}.md`, `Verdict: PASS\n\n<!-- verdict:end -->\n`);
  /** The active build run with group 3's gate result for `attempt`; returns the file's text. */
  const seedRun = (cwd: string, attempt: number, started: Record<string, unknown> = {}) => {
    const text =
      [
        { type: "workflow-started", workflow: "build", at: "2026-01-01T00:00:00Z", ...started },
        {
          type: "test-run",
          workflow: "build",
          step: "build-group-gate-3",
          at: "2026-01-01T00:00:01Z",
          attempt,
          verdict: "PASS",
          failures: 0,
          scope: "unit",
        },
      ]
        .map((row) => JSON.stringify(row))
        .join("\n") + "\n";
    write(cwd, "logs/status.jsonl", text);
    return text;
  };

  it("refuses (exit 12) an attempt below the highest saved artifact, writing nothing", async () => {
    const cwd = repo();
    for (const n of [2, 3, 6]) gate(cwd, n);
    const status = seedRun(cwd, 2);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, [...GATE, "--attempt=2"]);
    expect(r.code).toBe(12);
    expect(r.json.later).toEqual(["logs/gate-3-3.md", "logs/gate-3-6.md"]);
    expect(r.err).toContain("logs/gate-3-6.md");
    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).toBe(status);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("passes the highest saved attempt, and ignores another group's artifacts", async () => {
    const cwd = repo();
    for (const n of [1, 2]) gate(cwd, n);
    seedRun(cwd, 2);
    write(cwd, "logs/gate-13-5.md", "Verdict: PASS\n\n<!-- verdict:end -->\n");
    expect((await run(cwd, [...GATE, "--attempt=2"])).code).toBe(0);
  });

  it("does not count an artifact the run found committed when it started", async () => {
    const cwd = repo();
    gate(cwd, 4);
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "an earlier run");
    seedRun(cwd, 1, { parentSha: git(cwd, "rev-parse", "HEAD") });
    gate(cwd, 1);
    expect((await run(cwd, [...GATE, "--attempt=1"])).code).toBe(0);
  });
});

describe("bkit steps finish — a step commit never changes bkit.workflows", () => {
  const pkg = (workflows: Record<string, unknown>, extra: Record<string, unknown> = {}) =>
    `${JSON.stringify({ name: "x", ...extra, bkit: { workflows } }, null, 2)}\n`;
  const FINISH_SYNC = [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    "--workflow=build",
    "--step=build-branch-sync",
    "--artifact=logs/verify-1.md",
    "--message=m",
  ];

  /** A repo whose committed package.json sets build.verify.maxAttempts to 2. */
  function configured() {
    const cwd = repo();
    write(cwd, "package.json", pkg({ build: { verify: { ask: true, maxAttempts: 2 } } }));
    git(cwd, "add", "package.json");
    git(cwd, "commit", "-q", "-m", "config");
    return cwd;
  }

  it("refuses (exit 13) a commit that would change a bkit.workflows key, naming it", async () => {
    const cwd = configured();
    write(
      cwd,
      "package.json",
      pkg({ build: { verify: { ask: true, maxAttempts: 5 } }, tasks: { maxPerGroup: 4 } }),
    );
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, FINISH_SYNC);
    expect(r.code).toBe(13);
    expect(r.json.changed).toEqual(["build.verify.maxAttempts", "tasks"]);
    expect(r.err).toContain("build.verify.maxAttempts");
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it", async () => {
    const cwd = repo();
    const load = (maxLoadPerCore?: number) =>
      `${JSON.stringify({ name: "x", bkit: { testing: { maxLoadPerCore } } }, null, 2)}\n`;
    write(cwd, "package.json", load(2));
    git(cwd, "add", "package.json");
    git(cwd, "commit", "-q", "-m", "config");
    write(cwd, "package.json", load(9));
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, FINISH_SYNC);
    expect(r.code).toBe(13);
    expect(r.json.changed).toEqual(["testing.maxLoadPerCore"]);
    expect(r.err).toContain("bkit.testing.maxLoadPerCore");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("commits a bkit.testing.maxLoadPerCore written at the default a missing key already means", async () => {
    const cwd = configured();
    const verify = { build: { verify: { ask: true, maxAttempts: 2 } } };
    write(
      cwd,
      "package.json",
      `${JSON.stringify({ name: "x", bkit: { workflows: verify, testing: { maxLoadPerCore: 3 } } }, null, 2)}\n`,
    );
    expect((await run(cwd, FINISH_SYNC)).code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("package.json");
  });

  it("commits a bkit.workflows change that only rewords comments", async () => {
    const cwd = configured();
    write(
      cwd,
      "package.json",
      pkg({ comments: "a", build: { comments: "b", verify: { ask: true, maxAttempts: 2 } } }),
    );
    expect((await run(cwd, FINISH_SYNC)).code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("package.json");
  });

  it("commits a package.json change outside bkit.workflows", async () => {
    const cwd = configured();
    write(
      cwd,
      "package.json",
      pkg({ build: { verify: { ask: true, maxAttempts: 2 } } }, { scripts: { t: "x" } }),
    );
    expect((await run(cwd, FINISH_SYNC)).code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("package.json");
  });

  it("in a shared checkout, a bkit.workflows edit dirty before the run is not the step's", async () => {
    const cwd = configured();
    git(cwd, "checkout", "-q", "-b", "dev");
    write(cwd, "package.json", pkg({ build: { verify: { ask: true, maxAttempts: 5 } } }));
    writeRecord(cwd, newRecord(cwd, "1-x", "dev"));
    const status = "docs/plans/202611/logs/1-x/status.jsonl";
    fs.mkdirSync(path.join(cwd, path.dirname(status)), { recursive: true });
    write(cwd, "docs/plans/202611/logs/1-x/verify-1.md", "Verdict: PASS\n");
    const r = await run(cwd, [
      "steps",
      "finish",
      `--file=${status}`,
      "--workflow=build",
      "--step=build-branch-sync",
      "--artifact=docs/plans/202611/logs/1-x/verify-1.md",
      "--message=m",
    ]);
    expect(r.code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).not.toContain("package.json");
    expect(
      JSON.parse(git(cwd, "show", "HEAD:package.json")).bkit.workflows.build.verify,
    ).toMatchObject({ maxAttempts: 2 });
    expect(
      JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8")).bkit.workflows,
    ).toMatchObject({ build: { verify: { maxAttempts: 5 } } });
  });
});

describe("promptHeader", () => {
  it("reads the Failures count rule of bkit-plan-review-1", () => {
    const failures = promptHeader("bkit-plan-review-1").fields.find((f) => f.name === "Failures");
    expect(failures).toMatchObject({ name: "Failures", integer: true });
    expect(JSON.stringify(failures)).toContain("## CRITICAL");
  });
});

describe("headerDeclaration", () => {
  it("refuses an unknown count declaration", () => {
    expect(() => headerDeclaration("Failures: <count of widgets under ## Widgets>")).toThrow(
      "unknown count declaration",
    );
  });
});

describe("bkit steps finish", () => {
  const FINISH = ["steps", "finish", "--file=logs/status.jsonl", "--workflow=build"];
  const REVIEW = [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    "--workflow=plan",
    "--step=plan-review",
    "--attempt=1",
    "--agent=bkit-plan-review-1",
    "--artifact=logs/review.md",
    "--commit=none",
  ];
  const block = (n: number, severity: string, extra = "") =>
    [
      `<!-- bkit:task ${n} start -->`,
      `- [ ] **TASK ${n}:** Finding ${n}.`,
      `  **Severity:** ${severity} · **Fixable:** true · **Location:** \`a.ts:${n}\``,
      `  - **DONE WHEN:** Finding ${n} is fixed.`,
      "  - **TEST FIRST:**",
      `    - \`a.test.ts\` \`finding ${n}\` fails on null`,
      extra,
      `<!-- bkit:task ${n} end -->`,
    ].filter((l) => l !== "");
  const challenge = (verdict: string, failures: number, blocks: string[][]) =>
    [
      `Verdict: ${verdict}`,
      `Failures: ${failures}`,
      "<!-- verdict:end -->",
      "## Findings Log",
      ...(blocks.length ? blocks.flat() : ["None"]),
      "",
    ].join("\n");
  const CHALLENGE = (extra: string[] = []) => [
    ...FINISH,
    "--step=build-challenge",
    "--attempt=1",
    "--agent=bkit-build-challenge-1",
    "--artifact=logs/c1.md",
    "--commit=none",
    ...extra,
  ];
  const VERIFY = [
    ...FINISH,
    "--step=build-plan-verify",
    "--attempt=1",
    "--agent=bkit-build-plan-verify",
    "--artifact=logs/verify-1.md",
    "--commit=none",
  ];
  const VERIFY_SECTIONS = [
    "## Scope",
    "Group 1",
    "## Groups Verified",
    "None",
    "## Integration Gaps",
    "None",
    "## Previously Attempted",
    "None",
    "## Notes",
    "Checked each task against the group diff.",
  ];
  const verifyReport = (fixable: string, failures: number, gaps: string[]) =>
    [
      "Verdict: FAIL",
      `Failures: ${failures}`,
      `Fixable: ${fixable}`,
      "Tasks: none",
      "Loosened: none",
      "<!-- verdict:end -->",
      ...VERIFY_SECTIONS,
      "## Identified Gaps Log",
      ...gaps,
      "",
    ].join("\n");
  const reviewReport = (failures: number, critical: string[]) =>
    [
      `Verdict: ${failures ? "CONCERNS" : "PASS"}`,
      `Failures: ${failures}`,
      "Redesign: false",
      "<!-- verdict:end -->",
      "## CRITICAL",
      ...critical,
      "## OPTIONAL",
      "None",
      "## OUT OF SCOPE",
      "None",
      "## SUGGESTED SCOPE EXPANSION",
      "None",
      "",
    ].join("\n");

  it("checks Failures against the ## CRITICAL items and ignores OPTIONAL ones", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/review.md",
      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\nNone\n## OPTIONAL\n- A nicety.\n- Another nicety.\n## OUT OF SCOPE\nNone\n## SUGGESTED SCOPE EXPANSION\nNone\n",
    );
    const ok = await run(cwd, REVIEW);
    expect(ok.code).toBe(0);
    write(
      cwd,
      "logs/review.md",
      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\n- A real problem.\n## OPTIONAL\n- A nicety.\n## OUT OF SCOPE\nNone\n## SUGGESTED SCOPE EXPANSION\nNone\n",
    );
    const bad = await run(cwd, REVIEW);
    expect(bad.code).toBe(6);
    expect(bad.json.problem).toContain("counted 1");
    expect(bad.json.reask).toMatchObject({ agent: "bkit-plan-review-1" });
  });

  it("reads None under ## CRITICAL as zero items", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/review.md",
      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\n\nNone\n## OPTIONAL\nNone\n## OUT OF SCOPE\nNone\n## SUGGESTED SCOPE EXPANSION\nNone\n",
    );
    const r = await run(cwd, REVIEW);
    expect(r.code).toBe(0);
    expect(r.json.problem).toBeUndefined();
  });

  it("refuses a verify Fixable that disagrees with its gap lines", async () => {
    const cwd = repo();
    write(cwd, "logs/verify-1.md", verifyReport("false", 1, ["- Gap at `a.ts:1` — Fixable: true"]));
    const r = await run(cwd, VERIFY);
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("Fixable is false");
  });

  it("counts only the Fixable gap lines under a verify gap-count line", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/verify-1.md",
      verifyReport("true", 2, [
        "Gaps found: 2",
        "- Gap one at `a.ts:1` — Fixable: true",
        "- Gap two at `b.ts:2` — Fixable: true",
      ]),
    );
    const r = await run(cwd, VERIFY);
    expect(r.code).toBe(0);
    expect(r.json.failures).toBe(2);
  });

  it("does not count a Fixable line inside a code fence under the verify gaps log", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/verify-1.md",
      verifyReport("false", 1, [
        "- Gap at `a.ts:1` — Fixable: false",
        "```text",
        "quoted log: Gap at b.ts:2 — Fixable: true",
        "```",
      ]),
    );
    const r = await run(cwd, VERIFY);
    expect(r.code).toBe(0);
    expect(r.json.problem).toBeUndefined();
    expect(r.json.failures).toBe(1);
  });

  it("refuses a challenge PASS with a HIGH task block", async () => {
    const cwd = repo();
    write(cwd, "logs/c1.md", challenge("PASS", 0, [block(1, "HIGH")]));
    const r = await run(cwd, CHALLENGE());
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("PASS needs no findings");
  });

  it("refuses a challenge CONCERNS with a CRITICAL task block", async () => {
    const cwd = repo();
    write(cwd, "logs/c1.md", challenge("CONCERNS", 1, [block(1, "CRITICAL")]));
    const r = await run(cwd, CHALLENGE());
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("CONCERNS allows HIGH or lower");
  });

  it("hands back a challenge task block it cannot read", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/c1.md",
      challenge("FAIL", 1, [
        [
          "<!-- bkit:task 1 start -->",
          "- [ ] **TASK 1:** Half a block.",
          "<!-- bkit:task 1 end -->",
        ],
      ]),
    );
    const r = await run(cwd, CHALLENGE());
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("incomplete task block");
    expect(r.json.reask).toMatchObject({ agent: "bkit-build-challenge-1" });
  });

  it("steps finish re-asks a build-challenge report whose Goal mark is out of set", async () => {
    const cwd = repo();
    const marked = (goal: string) =>
      block(1, "HIGH").map((l) =>
        l.replace("**Location:** `a.ts:1`", `**Location:** \`a.ts:1\` · **Goal:** ${goal}`),
      );
    // A mark in the closed set is read as it stands.
    write(cwd, "logs/c1.md", challenge("CONCERNS", 0, [marked("unnamed-attacker")]));
    const ok = await run(cwd, CHALLENGE());
    expect(ok.code).toBe(0);
    expect(ok.json.problem).toBeUndefined();
    // A mark outside it is handed back as an incomplete task block.
    write(cwd, "logs/c1.md", challenge("CONCERNS", 0, [marked("maybe")]));
    const r = await run(cwd, CHALLENGE());
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("incomplete task block");
    expect(r.json.problem).toContain("has a **Goal:** other than");
    expect(r.json.reask).toMatchObject({ agent: "bkit-build-challenge-1" });
  });

  it("refuses a report the old render wrote whose Failures counted an OPTIONAL item", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/review.md",
      "Verdict: FAIL\nFailures: 1\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\nNone\n## OPTIONAL\n- A nicety.\n## OUT OF SCOPE\nNone\n## SUGGESTED SCOPE EXPANSION\nNone\n",
    );
    const r = await run(cwd, REVIEW);
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("counted 0");
  });

  it("checks each agent's count in a two-agent finish", async () => {
    const cwd = repo();
    write(cwd, "logs/c1.md", challenge("FAIL", 2, [block(1, "CRITICAL")]));
    write(cwd, "logs/c2.md", challenge("FAIL", 1, [block(1, "CRITICAL"), block(2, "CRITICAL")]));
    const r = await run(cwd, [
      ...FINISH,
      "--step=build-challenge",
      "--attempt=1",
      "--agent=bkit-build-challenge-1",
      "--agent=bkit-build-challenge-2",
      "--artifact=logs/c1.md",
      "--artifact=logs/c2.md",
      "--commit=none",
    ]);
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("bkit-build-challenge-1");
  });

  it("does not count a fenced line under ## CRITICAL as an item", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/review.md",
      [
        "Verdict: FAIL",
        "Failures: 1",
        "Redesign: false",
        "<!-- verdict:end -->",
        "## CRITICAL",
        "- The plan quotes a task block it never defines.",
        "",
        "```markdown",
        "- [ ] **TASK 3:** quoted from the plan",
        "```",
        "## OPTIONAL",
        "None",
        "## OUT OF SCOPE",
        "None",
        "## SUGGESTED SCOPE EXPANSION",
        "None",
        "",
      ].join("\n"),
    );
    const r = await run(cwd, REVIEW);
    expect(r.code).toBe(0);
    expect(r.json.problem).toBeUndefined();
  });

  it("a fenced ## line under ## CRITICAL does not end the section", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/review.md",
      [
        "Verdict: FAIL",
        "Failures: 2",
        "Redesign: false",
        "<!-- verdict:end -->",
        "## CRITICAL",
        "- The first problem.",
        "",
        "```markdown",
        "## Example heading quoted from the plan",
        "```",
        "",
        "- The second problem.",
        "## OPTIONAL",
        "None",
        "## OUT OF SCOPE",
        "None",
        "## SUGGESTED SCOPE EXPANSION",
        "None",
        "",
      ].join("\n"),
    );
    const r = await run(cwd, REVIEW);
    expect(r.code).toBe(0);
    expect(r.json.problem).toBeUndefined();
  });

  it.each([
    ["numbered", ["1. The first problem.", "2) The second problem."]],
    ["plus", ["+ The first problem.", "+ The second problem."]],
  ])("counts %s items under ## CRITICAL", async (_, critical) => {
    const cwd = repo();
    write(cwd, "logs/review.md", reviewReport(2, critical));
    const r = await run(cwd, REVIEW);
    expect(r.code).toBe(0);
    expect(r.json.failures).toBe(2);
  });

  it("refuses a line under ## CRITICAL that is no item, naming the line, instead of reading zero", async () => {
    const cwd = repo();
    const heading = "### C1 — The plan drops the migration task.";
    const report = reviewReport(0, [heading, "Task 4 removes the column before the backfill."]);
    write(cwd, "logs/review.md", report);
    const r = await run(cwd, REVIEW);
    expect(r.code).toBe(6);
    expect(r.json.reask).toEqual({ agent: "bkit-plan-review-1", artifact: "logs/review.md" });
    expect(r.json.problem).toContain(`line ${report.split("\n").indexOf(heading) + 1}`);
    expect(r.json.problem).toContain(heading);
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it.each([
    ["a trailing period", "— Fixable: true."],
    ["a bold label", "— **Fixable:** true"],
    ["a code span", "— `Fixable: true`"],
  ])("counts a verify gap line ending Fixable with %s", async (_, ending) => {
    const cwd = repo();
    write(
      cwd,
      "logs/verify-1.md",
      verifyReport("true", 2, [
        `- Gap one at \`a.ts:1\` ${ending}`,
        `- Gap two at \`b.ts:2\` ${ending}`,
      ]),
    );
    const r = await run(cwd, VERIFY);
    expect(r.code).toBe(0);
    expect(r.json.failures).toBe(2);
  });

  it("refuses a verify gap line whose Fixable value it cannot read, naming the line", async () => {
    const cwd = repo();
    const odd = "- Gap two at `b.ts:2` — Fixable: maybe";
    const report = verifyReport("false", 1, ["- Gap one at `a.ts:1` — Fixable: false", odd]);
    write(cwd, "logs/verify-1.md", report);
    const r = await run(cwd, VERIFY);
    expect(r.code).toBe(6);
    expect(r.json.reask).toEqual({ agent: "bkit-build-plan-verify", artifact: "logs/verify-1.md" });
    expect(r.json.problem).toContain(`line ${report.split("\n").indexOf(odd) + 1}`);
    expect(r.json.problem).toContain(odd);
  });

  it("reads a gap-count line that names Fixable values without counting it", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/verify-1.md",
      verifyReport("true", 2, [
        "Gaps: 2 (0 `Fixable: false`, 2 `Fixable: true`).",
        "- Gap one at `a.ts:1` — Fixable: true",
        "- Gap two at `b.ts:2` — Fixable: true",
      ]),
    );
    const r = await run(cwd, VERIFY);
    expect(r.code).toBe(0);
    expect(r.json.failures).toBe(2);
  });

  it.each([
    ["7 gaps: 6 `Fixable: true`, 1 `Fixable: false`.", "true", ["true", "true", "false"]],
    ["4 gaps: 2 `Fixable: true`, 2 `Fixable: false`.", "true", ["true", "false"]],
    ["2 gaps: 0 `Fixable: true`, 2 `Fixable: false`.", "false", ["false", "false"]],
    ["6 gaps, all `Fixable: true`.", "true", ["true", "true"]],
    ["2 gaps, both `Fixable: true`.", "true", ["true", "true"]],
    ["Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8)", "true", ["true"]],
  ])("never counts the gap-count line %s, however it ends", async (count, fixable, values) => {
    const cwd = repo();
    const gaps = values.map((v, i) => `- TASK ${i + 1}: gap at \`a.ts:${i + 1}\` — Fixable: ${v}`);
    write(cwd, "logs/verify-1.md", verifyReport(fixable, values.length, [count, ...gaps]));
    const r = await run(cwd, VERIFY);
    expect(r.code, r.err).toBe(0);
    expect(r.json.failures).toBe(values.length);
  });

  it("counts a first gap line that carries no list marker", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/verify-1.md",
      verifyReport("true", 2, [
        "TASK 1: `a.ts:1` misses its check — Fixable: true",
        "TASK 2: `b.ts:2` misses its check — Fixable: true",
      ]),
    );
    const r = await run(cwd, VERIFY);
    expect(r.code, r.err).toBe(0);
    expect(r.json.failures).toBe(2);
  });
});

describe("required sections in every agent's report", () => {
  /** Each non-review agent whose prompt declares report sections, with its workflow and step. */
  const AGENT_STEPS: Record<string, [string, string]> = {
    "bkit-build-plan-current": ["build", "build-plan-current"],
    "bkit-build-plan-gaps-remediate": ["build", "build-plan-gaps-remediate"],
    "bkit-build-plan-tasks": ["build", "build-plan-tasks"],
    "bkit-build-plan-tests": ["build", "build-plan-tests"],
    "bkit-build-plan-verify": ["build", "build-plan-verify"],
    "bkit-build-test-proof": ["build", "build-test-proof"],
    "bkit-debug-failure-diagnose": ["debug", "debug-failure-diagnose"],
    "bkit-debug-failure-remediate": ["debug", "debug-failure-remediate"],
    "bkit-debug-failure-reproduce": ["debug", "debug-failure-reproduce"],
    "bkit-debug-failure-soak": ["debug", "debug-failure-soak"],
    "bkit-design-organise": ["design", "design-organise"],
    "bkit-design-spike": ["design", "design-spike"],
    "bkit-ship-conflict-resolve": ["ship", "ship-conflict-resolve"],
    "bkit-ship-deferred-sweep": ["ship", "ship-deferred-sweep"],
  };
  const finishArgs = (agent: string, ...extra: string[]) => [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    `--workflow=${AGENT_STEPS[agent]![0]}`,
    `--step=${AGENT_STEPS[agent]![1]}`,
    "--attempt=1",
    `--agent=${agent}`,
    "--artifact=logs/report.md",
    "--commit=none",
    ...extra,
  ];
  /** A header the prompt's declared fields accept: the given value, else its first listed value, 0 or none. */
  const header = (agent: string, values: Record<string, string> = {}) =>
    [
      "Verdict: PASS",
      ...promptHeader(agent).fields.map(
        (f) => `${f.name}: ${values[f.name] ?? f.values?.[0] ?? (f.integer ? "0" : "none")}`,
      ),
      "<!-- verdict:end -->",
      "",
    ].join("\n");
  /** Every declared section filled: `None` where the prompt allows it, else the given or a plain line. */
  const body = (agent: string, filled: Record<string, string> = {}) =>
    promptHeader(agent)
      .sections.map(({ heading, allowNone }) =>
        [
          heading,
          "",
          filled[heading] ?? (allowNone ? "None" : "Checked the supplied inputs against the code."),
          "",
        ].join("\n"),
      )
      .join("\n");

  it("names every non-review prompt that declares report sections", () => {
    const reviewers = new Set<string>(REVIEW_REPORTS.map((r) => r.agent));
    const prompts = path.join(REPO_ROOT, ".bkit/core/prompts");
    const sectioned = fs
      .readdirSync(prompts)
      .filter((f) => /^Verdict: /m.test(fs.readFileSync(path.join(prompts, f), "utf-8")))
      .map((f) => f.replace(/\.md$/, ""))
      .filter((agent) => promptHeader(agent).sections.length > 0);
    expect(sectioned.filter((agent) => !reviewers.has(agent)).sort()).toEqual(
      Object.keys(AGENT_STEPS).sort(),
    );
  });

  it.each(Object.keys(AGENT_STEPS))("re-asks %s for a header-only report", async (agent) => {
    const cwd = repo();
    write(cwd, "logs/report.md", header(agent, { Fixable: "false" }));
    const r = await run(cwd, finishArgs(agent));
    expect(r.code).toBe(6);
    expect(r.json.reask).toEqual({ agent, artifact: "logs/report.md" });
    expect(r.json.problem).toContain(
      `missing section(s) ${promptHeader(agent)
        .sections.map((s) => s.heading)
        .join(", ")}`,
    );
    expect(r.json.problem).not.toContain("incomplete");
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });

  it("names a missing heading apart from one left without content", async () => {
    const agent = "bkit-build-plan-verify";
    const cwd = repo();
    const filled = body(agent, { "## Notes": "None" }).replace("## Integration Gaps\n\nNone\n", "");
    write(cwd, "logs/report.md", header(agent, { Fixable: "false" }) + filled);
    const r = await run(cwd, finishArgs(agent));
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("missing section(s) ## Integration Gaps");
    expect(r.json.problem).toContain("incomplete section(s) ## Notes");
  });

  it("refuses None in a verify section whose prompt asks for content", async () => {
    const agent = "bkit-build-plan-verify";
    const cwd = repo();
    write(
      cwd,
      "logs/report.md",
      header(agent, { Fixable: "false" }) + body(agent, { "## Notes": "None" }),
    );
    const r = await run(cwd, finishArgs(agent));
    expect(r.code).toBe(6);
    expect(r.json.problem).toContain("incomplete section(s) ## Notes");
  });

  it.each([
    ["bkit-build-plan-verify", { "## Notes": "`PENDING`" }],
    ["bkit-debug-failure-diagnose", { "## Root Cause": "**Root cause:** PENDING" }],
    ["bkit-ship-deferred-sweep", { "## Planned vs Delivered": "| Task 3 | PENDING |" }],
    ["bkit-build-plan-current", { "## Affected Tasks": "- PENDING" }],
  ])("re-asks %s for a placeholder left in a section", async (agent, filled) => {
    const cwd = repo();
    const report = header(agent, { Fixable: "false" }) + body(agent, filled);
    write(cwd, "logs/report.md", report);
    const r = await run(cwd, finishArgs(agent));
    const line = report.split("\n").indexOf(Object.values(filled)[0]!) + 1;
    expect(r.code).toBe(6);
    expect(r.json.reask).toEqual({ agent, artifact: "logs/report.md" });
    expect(r.json.problem).toContain(`PENDING left on line(s) ${line}`);
  });

  it.each([
    ["bkit-build-plan-verify", { "## Scope": "Group 1" }, []],
    ["bkit-debug-failure-diagnose", { "## Verification Commands": "```bash\npnpm test\n```" }, []],
    ["bkit-ship-deferred-sweep", {}, []],
    ["bkit-build-plan-current", {}, []],
  ])("finishes a filled %s report", async (agent, filled, extra) => {
    const cwd = repo();
    write(cwd, "logs/report.md", header(agent, { Fixable: "false" }) + body(agent, filled));
    const r = await run(cwd, finishArgs(agent, ...extra));
    expect(r.code, r.err).toBe(0);
    expect(r.json.row).toMatchObject({ verdict: "PASS", attempt: 1 });
  });
});

describe("generateFailure", () => {
  it("an output buffer overflow is a failure that names the buffer limit, though the exit status is 0", () => {
    const error = Object.assign(new Error("spawnSync pnpm ENOBUFS"), { code: "ENOBUFS" });
    const text = generateFailure({ status: 0, signal: null, error });
    expect(text).toContain("buffer limit");
  });

  it("a kill by a signal is a failure that names the signal", () => {
    const text = generateFailure({ status: null, signal: "SIGKILL" });
    expect(text).toContain("SIGKILL");
    expect(text).not.toContain("undefined");
  });

  it("a non-zero exit is a failure that names the exit code", () => {
    expect(generateFailure({ status: 3, signal: null })).toContain("3");
  });

  it("no exit code, no signal and no error is a failure whose text holds no null", () => {
    const text = generateFailure({ status: null, signal: null });
    expect(text).toBe("ended with no exit code");
  });

  it("exit 0 with no signal and no error is no failure", () => {
    expect(generateFailure({ status: 0, signal: null })).toBeNull();
  });
});

describe("bkit steps finish — a build code step makes the generated output current first", () => {
  const STATUS = "logs/status.jsonl";
  const STALE_HOOK =
    '#!/bin/sh\nif [ "$(cat built.txt)" != "$(cat source.txt)" ]; then echo stale built output >&2; exit 1; fi\n';
  const SEED = '{"type":"x","n":1}\n';
  const OTHER_HOOK = "#!/bin/sh\necho unrelated refusal >&2\nexit 1\n";
  const codeFinish = (step: string, agent: string, log: string, extra: string[] = []) => [
    "steps",
    "finish",
    `--file=${STATUS}`,
    "--workflow=build",
    `--step=${step}`,
    "--group=1",
    `--attempt-of=${step}:next`,
    `--agent=${agent}`,
    `--artifact=${log}`,
    `--message=chore(1-x): ${step} group 1`,
    ...extra,
  ];
  const EXECUTE = codeFinish("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-1-log.md");
  const REMEDIATE = codeFinish(
    "build-plan-gaps-remediate",
    "bkit-build-plan-gaps-remediate",
    "logs/remediate-1-log.md",
  );
  const HOLISTIC = codeFinish(
    "build-plan-gaps-remediate-holistic",
    "bkit-build-plan-gaps-remediate",
    "logs/remediate-1-log.md",
  ).filter((a) => a !== "--group=1");
  const SYNC = [
    "steps",
    "finish",
    `--file=${STATUS}`,
    "--workflow=build",
    "--step=build-branch-sync",
    "--artifact=logs/verify-1.md",
    "--message=m",
  ];

  /** A repo whose committed built.txt equals source.txt, then source.txt is edited (the agent's last edit), leaving built.txt stale. */
  function stale(generate: string | undefined, hook = STALE_HOOK) {
    const cwd = repo();
    const scripts: Record<string, string> = {};
    if (generate !== undefined) scripts["bkit:generate"] = generate;
    write(cwd, "package.json", `${JSON.stringify({ name: "x", scripts }, null, 2)}\n`);
    write(cwd, "source.txt", "v1\n");
    write(cwd, "built.txt", "v1\n");
    write(cwd, STATUS, SEED);
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "base");
    write(
      cwd,
      "logs/execute-1-log.md",
      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: added\n",
    );
    write(
      cwd,
      "logs/remediate-1-log.md",
      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: a row — fixed (src/a.ts)\n",
    );
    write(cwd, "source.txt", "v2\n");
    fs.mkdirSync(path.join(cwd, ".git/hooks"), { recursive: true });
    write(cwd, ".git/hooks/pre-commit", hook);
    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);
    return cwd;
  }
  const COPY = "cp source.txt built.txt && echo ran >> generate-ran.txt";

  it("steps finish refuses failing bkit:generate instead of silently landing stale outputs", async () => {
    const cwd = stale("echo generation-failed >&2; exit 1", "#!/bin/sh\nexit 0\n");
    const head = git(cwd, "rev-parse", "HEAD");
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    let result: Awaited<ReturnType<typeof run>>;
    try {
      result = await run(cwd, EXECUTE);
    } finally {
      vi.unstubAllEnvs();
    }
    expect(result.code).not.toBe(0);
    expect(result.err).toContain("generation-failed");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
    expect(fs.readFileSync(path.join(cwd, "built.txt"), "utf-8")).toBe("v1\n");
    expect(frictionRows(cwd)).toEqual([
      expect.objectContaining({ key: "steps-finish-generate/build-plan-tasks" }),
    ]);
  });

  function malformedGenerationFixture(bkit: Record<string, unknown>) {
    const cwd = stale("printf '{broken' > package.json", "#!/bin/sh\nexit 0\n");
    const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"));
    Object.assign(pkg, bkit);
    write(cwd, "package.json", JSON.stringify(pkg) + "\n");
    git(cwd, "add", "package.json");
    git(cwd, "commit", "-qm", "package shape");
    return cwd;
  }

  it("steps finish rejects malformed post-generation package for both HEAD workflow shapes", async () => {
    for (const cwd of [
      malformedGenerationFixture({}),
      malformedGenerationFixture({ bkit: { workflows: { plan: { tasks: 5 } } } }),
    ]) {
      const head = git(cwd, "rev-parse", "HEAD");
      const result = await run(cwd, EXECUTE);
      expect(result.code).not.toBe(0);
      expect(result.err).toMatch(
        /package\.json.*(parse|invalid|malformed|JSON)|(parse|invalid|malformed).*package\.json/i,
      );
      expect(result.err).not.toContain("changed bkit.workflows");
      expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
    }
  });

  describe("steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes", () => {
    const cases: Array<[string, string]> = [
      ["null", "printf 'null\\n' > package.json"],
      ["array", "printf '[]\\n' > package.json"],
      ["string", "printf '\"text\"\\n' > package.json"],
      ["deleted", "rm -f package.json"],
    ];
    const shapes: Array<[string, Record<string, unknown>]> = [
      ["no-workflows", {}],
      ["with-workflows", { bkit: { workflows: { plan: { tasks: 5 } } } }],
    ];
    for (const [kind, cmd] of cases) {
      for (const [shapeName, bkit] of shapes) {
        const label = `${kind}/${shapeName}`;
        it(label, async () => {
          const cwd = stale(cmd, "#!/bin/sh\nexit 0\n");
          const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"));
          Object.assign(pkg, bkit);
          write(cwd, "package.json", JSON.stringify(pkg) + "\n");
          git(cwd, "add", "package.json");
          git(cwd, "commit", "-qm", "package shape");
          const beforeBytes = fs.readFileSync(path.join(cwd, "package.json"), "utf-8");
          const head = git(cwd, "rev-parse", "HEAD");
          vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
          let result: Awaited<ReturnType<typeof run>>;
          try {
            result = await run(cwd, EXECUTE);
          } finally {
            vi.unstubAllEnvs();
          }
          expect(result.code, `${label}: ${result.err}`).toBe(1);
          expect(result.err, label).not.toContain("changed bkit.workflows");
          expect(result.err, label).toMatch(
            /package\.json.*(malformed|missing|object|deleted|invalid|JSON)|(malformed|missing|deleted).*package\.json/i,
          );
          expect(git(cwd, "rev-parse", "HEAD"), label).toBe(head);
          expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8"), label).toBe(SEED);
          expect(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"), label).toBe(beforeBytes);
          expect(frictionRows(cwd), label).toEqual([
            expect.objectContaining({ key: "steps-finish-generate/build-plan-tasks" }),
          ]);
        });
      }
    }
  });

  describe("steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes", () => {
    const cases: Array<[string, string]> = [
      ["deleted", "rm -f package.json"],
      ["null", "printf 'null\\n' > package.json"],
      ["array", "printf '[]\\n' > package.json"],
      ["string", "printf '\"text\"\\n' > package.json"],
      ["number", "printf '42\\n' > package.json"],
    ];
    const shapes: Array<[string, Record<string, unknown>]> = [
      ["no-workflows", {}],
      ["with-workflows", { bkit: { workflows: { plan: { tasks: 5 } } } }],
    ];
    for (const [kind, cmd] of cases) {
      for (const [shapeName, bkit] of shapes) {
        const label = `${kind}/${shapeName}`;
        it(label, async () => {
          const cwd = stale(cmd, "#!/bin/sh\nexit 0\n");
          const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"));
          Object.assign(pkg, bkit);
          write(cwd, "package.json", JSON.stringify(pkg) + "\n");
          git(cwd, "add", "package.json");
          git(cwd, "commit", "-qm", "package shape");
          const beforeBytes = fs.readFileSync(path.join(cwd, "package.json"), "utf-8");
          const head = git(cwd, "rev-parse", "HEAD");
          vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
          let result: Awaited<ReturnType<typeof run>>;
          try {
            result = await run(cwd, EXECUTE);
          } finally {
            vi.unstubAllEnvs();
          }
          expect(result.code, `${label}: ${result.err}`).toBe(1);
          expect(result.err, label).not.toContain("changed bkit.workflows");
          expect(result.err, label).toMatch(
            /package\.json.*(malformed|deleted|object|invalid|JSON)|(malformed|deleted).*package\.json/i,
          );
          expect(git(cwd, "rev-parse", "HEAD"), label).toBe(head);
          expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8"), label).toBe(SEED);
          expect(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"), label).toBe(beforeBytes);
          expect(frictionRows(cwd), label).toEqual([
            expect.objectContaining({ key: "steps-finish-generate/build-plan-tasks" }),
          ]);
        });
      }
    }
  });

  function shortGenerationTimeout() {
    const realSpawn = originalChildProcess.spawnSync;
    const bounds: Array<number | undefined> = [];
    const spy = vi.spyOn(childProcess, "spawnSync").mockImplementation((command, args, options) => {
      if (Array.isArray(args) && args.includes("bkit:generate")) {
        bounds.push(options?.timeout);
        return realSpawn(command, args, { ...options, timeout: 1000, killSignal: "SIGKILL" });
      }
      return realSpawn(command, args, options);
    });
    return { spy, bounds };
  }

  it("steps finish bounds generation and records timeout without committing", async () => {
    const cwd = stale("exec sleep 10", "#!/bin/sh\nexit 0\n");
    const head = git(cwd, "rev-parse", "HEAD");
    const { spy, bounds } = shortGenerationTimeout();
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    let result: Awaited<ReturnType<typeof run>>;
    try {
      result = await run(cwd, EXECUTE);
    } finally {
      spy.mockRestore();
      vi.unstubAllEnvs();
    }
    expect(bounds).toHaveLength(1);
    expect(bounds[0]).toBeGreaterThan(0);
    expect(Number.isFinite(bounds[0])).toBe(true);
    expect(result.code).not.toBe(0);
    expect(result.err).toMatch(/timed?\s*out|ETIMEDOUT/i);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
    expect(frictionRows(cwd)).toEqual([
      expect.objectContaining({ key: "steps-finish-generate/build-plan-tasks" }),
    ]);
  });

  it("a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through", async () => {
    const cwd = stale(COPY);
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(0);
    expect(r.json.generate).toBe("ran");
    expect(git(cwd, "show", "HEAD:built.txt")).toBe("v2");
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("built.txt");
  });

  it("the gaps-remediate and holistic steps build the output too", async () => {
    const cwd = stale(COPY);
    const r = await run(cwd, REMEDIATE);
    expect(r.code).toBe(0);
    expect(r.json.generate).toBe("ran");
    expect(git(cwd, "show", "HEAD:built.txt")).toBe("v2");
    write(cwd, "source.txt", "v3\n");
    const h = await run(cwd, HOLISTIC);
    expect(h.code).toBe(0);
    expect(h.json.generate).toBe("ran");
    expect(git(cwd, "show", "HEAD:built.txt")).toBe("v3");
  });

  it("a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8", async () => {
    const cwd = stale(undefined);
    const r = await run(cwd, EXECUTE);
    expect(r.json.generate).toBe("undeclared");
    expect(r.code).toBe(8);
    expect(fs.readFileSync(path.join(cwd, "built.txt"), "utf-8")).toBe("v1\n");
  });

  it("an empty bkit:generate script counts as undeclared", async () => {
    const cwd = stale("");
    const r = await run(cwd, EXECUTE);
    expect(r.json.generate).toBe("undeclared");
    expect(r.code).toBe(8);
    expect(fs.existsSync(path.join(cwd, "generate-ran.txt"))).toBe(false);
  });

  it("a step that is not a code step never runs bkit:generate", async () => {
    const cwd = stale(COPY, "#!/bin/sh\nexit 0\n");
    const r = await run(cwd, SYNC);
    expect(r.code).toBe(0);
    expect(r.json.generate).toBeNull();
    expect(fs.existsSync(path.join(cwd, "generate-ran.txt"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, "built.txt"), "utf-8")).toBe("v1\n");
  });

  const BOOM = "echo generate-boom >&2; exit 3";
  const failedLog = (cwd: string, verdict: string) =>
    write(
      cwd,
      "logs/execute-1-log.md",
      `Verdict: ${verdict}\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nBLOCKED — bkit:generate: generate-boom\n`,
    );
  const frictionRows = (cwd: string) => {
    const p = path.join(cwd, ".bkit/friction.jsonl");
    return fs.existsSync(p)
      ? fs
          .readFileSync(p, "utf-8")
          .trim()
          .split("\n")
          .filter((l) => l !== "")
          .map((l) => JSON.parse(l) as Record<string, unknown>)
      : [];
  };
  /** Finish refuses the failed generation, then lands once the fixture's generation is repaired. */
  async function refusesFailedGenerate(verdict: string) {
    const cwd = stale(BOOM, "#!/bin/sh\nexit 0\n");
    failedLog(cwd, verdict);
    const head = git(cwd, "rev-parse", "HEAD");
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    let r: Awaited<ReturnType<typeof run>>;
    try {
      r = await run(cwd, EXECUTE);
    } finally {
      vi.unstubAllEnvs();
    }
    expect(r.code).toBe(1);
    expect(r.err).toContain("generate-boom");
    expect(r.json.generate).toBe("failed");
    expect(r.json.verdict).toBe(verdict);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
    expect(fs.readFileSync(path.join(cwd, "source.txt"), "utf-8")).toBe("v2\n");
    expect(frictionRows(cwd)).toHaveLength(1);
    write(
      cwd,
      "package.json",
      `${JSON.stringify({ name: "x", scripts: { "bkit:generate": COPY } }, null, 2)}\n`,
    );
    const again = await run(cwd, EXECUTE);
    expect(again.code, again.err).toBe(0);
    expect(again.json.generate).toBe("ran");
    expect(again.json.verdict).toBe(verdict);
    expect(git(cwd, "rev-list", "--count", `${head}..HEAD`)).toBe("1");
    expect(git(cwd, "show", "HEAD:built.txt")).toBe("v2");
    expect(stepRows(cwd)).toHaveLength(1);
    return { cwd, r };
  }

  it("a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired", async () => {
    const { r } = await refusesFailedGenerate("FAIL");
    expect(r.json.verdict).toBe("FAIL");
  });

  it("a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired", async () => {
    const { r } = await refusesFailedGenerate("HANDOVER");
    expect(r.json.verdict).toBe("HANDOVER");
  });

  it("a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired", async () => {
    const { cwd } = await refusesFailedGenerate("PASS");
    expect(frictionRows(cwd)[0]).toEqual(
      expect.objectContaining({
        kind: "friction",
        by: { workflow: "build", step: "build-plan-tasks" },
      }),
    );
  });

  it("a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal", async () => {
    const cwd = stale("true", "#!/bin/sh\nexit 0\n");
    const head = git(cwd, "rev-parse", "HEAD");
    // A pnpm stand-in that kills itself, so the generate call's own child ends by a signal.
    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-steps-bin-")));
    dirs.push(bin);
    write(bin, "pnpm", "#!/bin/sh\nkill -KILL $$\n");
    fs.chmodSync(path.join(bin, "pnpm"), 0o755);
    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env["PATH"]}`);
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    let r: Awaited<ReturnType<typeof run>>;
    try {
      r = await run(cwd, EXECUTE);
    } finally {
      vi.unstubAllEnvs();
    }
    expect(r.code).toBe(1);
    expect(r.json.generate).toBe("failed");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
    expect(frictionRows(cwd)).toHaveLength(1);
    expect(r.err).toContain("SIGKILL");
    expect(r.err).not.toContain("undefined");
  });

  it("a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row", async () => {
    const cwd = stale(BOOM, "#!/bin/sh\nexit 0\n");
    const head = git(cwd, "rev-parse", "HEAD");
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    let r: Awaited<ReturnType<typeof run>>;
    try {
      r = await run(cwd, EXECUTE);
    } finally {
      vi.unstubAllEnvs();
    }
    expect(r.code).toBe(1);
    expect(r.code).not.toBe(16);
    expect(r.err).toContain("generate-boom");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
    expect(frictionRows(cwd)).toHaveLength(1);
  });

  it("a hook refusal about something else stays exit 8 after bkit:generate ran", async () => {
    const cwd = stale(COPY, OTHER_HOOK);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, EXECUTE);
    expect(r.json.generate).toBe("ran");
    expect(r.code).toBe(8);
    expect(r.err).toContain("unrelated refusal");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("--commit=none does not run bkit:generate", async () => {
    const cwd = stale(COPY);
    const r = await run(cwd, [...EXECUTE, "--commit=none"]);
    expect(r.code).toBe(0);
    expect(r.json.generate).toBeNull();
    expect(fs.existsSync(path.join(cwd, "generate-ran.txt"))).toBe(false);
  });

  const ADD_KEY =
    'node -e \'const fs=require("fs");const p=JSON.parse(fs.readFileSync("package.json","utf-8"));p.bkit={workflows:{...(p.bkit&&p.bkit.workflows),seeded:true}};fs.writeFileSync("package.json",JSON.stringify(p,null,2)+"\\n")\'';
  const SET_LIMIT =
    'node -e \'const fs=require("fs");const p=JSON.parse(fs.readFileSync("package.json","utf-8"));p.bkit.workflows.limit=2;fs.writeFileSync("package.json",JSON.stringify(p,null,2)+"\\n")\'';
  const OK_HOOK = "#!/bin/sh\nexit 0\n";
  const stepRows = (cwd: string) =>
    fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r.step === "build-plan-tasks");
  /** Name the scratch repo as the engine's package root, with the prompts the engine reads from it. */
  function asBkitRepo(cwd: string) {
    fs.cpSync(path.join(REPO_ROOT, ".bkit/core/prompts"), path.join(cwd, ".bkit/core/prompts"), {
      recursive: true,
    });
    pkgRootOverride.dir = cwd;
  }
  /** Commit a package.json carrying `bkit.workflows.limit` = 1 so the repo has an existing key. */
  function withLimit(cwd: string, generate: string) {
    write(
      cwd,
      "package.json",
      `${JSON.stringify({ name: "x", scripts: { "bkit:generate": generate }, bkit: { workflows: { limit: 1 } } }, null, 2)}\n`,
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "limit");
  }

  it("a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing", async () => {
    const cwd = stale(ADD_KEY, OK_HOOK);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(r.err).toContain("bkit:generate");
    expect(r.err).toContain("seeded");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
  });

  it("in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row", async () => {
    const cwd = stale(ADD_KEY, OK_HOOK);
    asBkitRepo(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(0);
    expect(git(cwd, "rev-parse", "HEAD")).not.toBe(head);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("package.json");
    expect(JSON.parse(git(cwd, "show", "HEAD:package.json")).bkit.workflows.seeded).toBe(true);
    expect(JSON.stringify(r.json)).toContain("seeded");
    const rows = stepRows(cwd);
    expect(rows).toHaveLength(1);
    expect(JSON.stringify(rows[0])).toContain("seeded");
  });

  it("in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit", async () => {
    const cwd = stale(COPY, OK_HOOK);
    withLimit(cwd, COPY);
    asBkitRepo(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      "package.json",
      `${JSON.stringify({ name: "x", scripts: { "bkit:generate": COPY }, bkit: { workflows: { limit: 9 } } }, null, 2)}\n`,
    );
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(r.err).toContain("limit");
    expect(r.err).toContain("own edit");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
  });

  it("in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate", async () => {
    const cwd = stale(SET_LIMIT, OK_HOOK);
    withLimit(cwd, SET_LIMIT);
    asBkitRepo(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(r.err).toContain("bkit:generate");
    expect(r.err).toContain("limit");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(SEED);
  });

  /** Rewrite the working package.json so `bkit.workflows` carries `workflows`, and return the exact text written. */
  function writeWorkflows(cwd: string, workflows: Record<string, unknown>) {
    const p = path.join(cwd, "package.json");
    const pkg = JSON.parse(fs.readFileSync(p, "utf-8")) as Record<string, unknown>;
    pkg["bkit"] = { workflows };
    fs.writeFileSync(p, `${JSON.stringify(pkg, null, 2)}\n`);
    return fs.readFileSync(p, "utf-8");
  }
  const pkgText = (cwd: string) => fs.readFileSync(path.join(cwd, "package.json"), "utf-8");

  it("in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit", async () => {
    const cwd = stale(ADD_KEY, OK_HOOK);
    asBkitRepo(cwd);
    const own = spawnSync("sh", ["-c", ADD_KEY], { cwd, encoding: "utf-8" });
    expect(own.status).toBe(0);
    expect(JSON.parse(pkgText(cwd)).bkit.workflows.seeded).toBe(true);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, EXECUTE);
    expect(r.err).not.toContain("own edit");
    expect(r.code).toBe(0);
    expect(git(cwd, "rev-parse", "HEAD")).not.toBe(head);
    expect(JSON.parse(git(cwd, "show", "HEAD:package.json")).bkit.workflows.seeded).toBe(true);
    const rows = stepRows(cwd);
    expect(rows).toHaveLength(1);
    expect(JSON.stringify(rows[0])).toContain("seeded");
  });

  it("in bkit's own repo a generated added key left by a finish the hook refused rides the re-run", async () => {
    const cwd = stale(
      ADD_KEY,
      "#!/bin/sh\nif [ ! -f .git/hook-once ]; then touch .git/hook-once; echo first refusal >&2; exit 1; fi\nexit 0\n",
    );
    asBkitRepo(cwd);
    const first = await run(cwd, EXECUTE);
    expect(first.code).toBe(8);
    const second = await run(cwd, EXECUTE);
    expect(second.err).not.toContain("own edit");
    expect(second.code).toBe(0);
    expect(JSON.parse(git(cwd, "show", "HEAD:package.json")).bkit.workflows.seeded).toBe(true);
    const rows = stepRows(cwd);
    expect(rows).toHaveLength(1);
    expect(JSON.stringify(rows[0])).toContain("seeded");
  });

  it("in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it", async () => {
    const cwd = stale(ADD_KEY, OK_HOOK);
    asBkitRepo(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    const written = writeWorkflows(cwd, { hand: true });
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(r.err).toContain("hand");
    expect(r.err).toContain("own edit");
    expect(pkgText(cwd)).toBe(written);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value", async () => {
    const cwd = stale(ADD_KEY, OK_HOOK);
    asBkitRepo(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    writeWorkflows(cwd, { seeded: false });
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(r.err).toContain("seeded");
    expect(r.err).toContain("own edit");
    expect(JSON.parse(pkgText(cwd)).bkit.workflows.seeded).toBe(false);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json", async () => {
    const cwd = stale("cp package.json generate-saw.json", OK_HOOK);
    const head = git(cwd, "rev-parse", "HEAD");
    const written = writeWorkflows(cwd, { hand: true });
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(fs.readFileSync(path.join(cwd, "generate-saw.json"), "utf-8")).toContain("hand");
    expect(pkgText(cwd)).toBe(written);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13", async () => {
    const cwd = stale(`${ADD_KEY}; exit 3`, OK_HOOK);
    asBkitRepo(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    const written = writeWorkflows(cwd, { hand: true });
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(r.err).toContain("own edit");
    expect(pkgText(cwd)).toBe(written);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13", async () => {
    const cwd = stale('echo "{broken" > package.json; exit 3', OK_HOOK);
    asBkitRepo(cwd);
    const written = writeWorkflows(cwd, { hand: true });
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(r.err).toContain("original package.json");
    expect(pkgText(cwd)).toBe(written);
  });

  it("in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error", async () => {
    const cwd = stale("rm package.json && mkdir package.json; exit 3", OK_HOOK);
    asBkitRepo(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    writeWorkflows(cwd, { hand: true });
    const r = await run(cwd, EXECUTE);
    expect(r.code).toBe(13);
    expect(r.err).toContain("not restored");
    expect(r.err).toContain("EISDIR");
    expect(r.err).not.toContain("is restored");
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
  });

  it("in bkit's own repo a read-only package.json at finish names the write error in the not-restored message", async () => {
    const cwd = stale("chmod 444 package.json; exit 3", OK_HOOK);
    asBkitRepo(cwd);
    writeWorkflows(cwd, { hand: true });
    const r = await run(cwd, EXECUTE);
    fs.chmodSync(path.join(cwd, "package.json"), 0o644);
    expect(r.code).toBe(13);
    expect(r.err).toContain("not restored");
    expect(r.err).toContain("EACCES");
    expect(r.err).toContain("structured write");
  });

  it("a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step", async () => {
    const cwd = stale(BOOM, OK_HOOK);
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    const seed = frictionRow({
      workflow: "build",
      step: "build-plan-tasks",
      noun: "steps",
      verb: "finish",
      code: 11,
      bookRoot: cwd,
    });
    seed["category"] = "agent-rework";
    seed["severity"] = "LOW";
    seed["summary"] = "a code step edited a planned test case";
    seed["description"] = "refused build-plan-tasks with exit 11: a test changed";
    expect(appendFrictionRow(cwd, seed).ok).toBe(true);
    const r = await run(cwd, EXECUTE);
    vi.unstubAllEnvs();
    expect(r.code).toBe(1);
    const rows = frictionRows(cwd);
    expect(rows.length).toBeGreaterThanOrEqual(2);
    expect(rows[rows.length - 1]?.["summary"]).toBe("bkit:generate failed at a code step's finish");
    expect(rows[0]?.["summary"]).toBe("a code step edited a planned test case");
  });

  it("refuses steps done for build-plan-tests in the build workflow", async () => {
    const cwd = repo();
    const head = git(cwd, "rev-parse", "HEAD");

    const autoRes = await run(cwd, [
      "steps",
      "done",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-plan-tests",
      "--group=1",
      "--message=chore(1-x): forged plan-tests",
    ]);
    expect(autoRes.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);

    const noneRes = await run(cwd, [
      "steps",
      "done",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-plan-tests",
      "--group=1",
      "--commit=none",
    ]);
    expect(noneRes.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);

    write(
      cwd,
      "logs/status.jsonl",
      `${JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-01T00:00:00Z",
        parentSha: head,
      })}\n`,
    );
    git(cwd, "add", "logs/status.jsonl");
    git(cwd, "commit", "-q", "-m", "start build");
    const managedHead = git(cwd, "rev-parse", "HEAD");
    const managedStatus = fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8");

    const verifyDone = await run(cwd, [
      "steps",
      "done",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
      "--message=chore(1-x): forged verify",
    ]);
    expect(verifyDone.code).toBe(2);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(managedHead);
    expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")).toBe(managedStatus);

    for (const codeStepName of [
      "build-plan-tasks",
      "build-plan-gaps-remediate",
      "build-plan-gaps-remediate-holistic",
    ]) {
      const codeDone = await run(cwd, [
        "steps",
        "done",
        "--file=logs/status.jsonl",
        "--workflow=build",
        `--step=${codeStepName}`,
        "--group=1",
        "--message=chore(1-x): forged code step",
      ]);
      expect(codeDone.code, codeStepName).toBe(2);
      expect(codeDone.err, codeStepName).toContain("bkit steps finish");
      expect(git(cwd, "rev-parse", "HEAD"), codeStepName).toBe(managedHead);
      expect(fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8"), codeStepName).toBe(
        managedStatus,
      );
    }
  });

  it("steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist", async () => {
    const testFile = "src/clamp.test.ts";
    const testName = "clamp";
    const planBody = [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: Clamp",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Clamp input",
      "  - **CREATE:** `src/clamp.ts`: clamp",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${testFile}\` \`${testName}\` fails on the stub`,
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:group 1 end -->",
      "",
    ].join("\n");
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    const initialTest = `it('${testName}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`;
    write(cwd, "plan.md", planBody);
    write(cwd, testFile, initialTest);
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "plan and test");
    const head = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      "logs/status.jsonl",
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T04:00:00Z",
          parentSha: head,
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T04:01:00Z",
          parentSha: head,
          group: 1,
          attempt: 1,
          agent: "bkit-build-plan-tests",
          artifacts: ["logs/build-plan-tests-1-1.md"],
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          at: "2026-11-01T04:02:00Z",
          parentSha: head,
          group: 1,
          attempt: 1,
          enforced: true,
          artifacts: ["logs/build-tests-red-1-1.md"],
          tests: [
            {
              task: 1,
              test: testFile,
              testName,
              state: "red",
              blob: git(cwd, "hash-object", testFile),
              block: blockHash(initialTest, testName),
            },
          ],
        }),
        "",
      ].join("\n"),
    );
    git(cwd, "add", "logs/status.jsonl");
    git(cwd, "commit", "-q", "-m", "record red");

    write(
      cwd,
      testFile,
      `it('${testName}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n  expect(clamp(0, 1, 10)).toBe(1);\n});\n`,
    );
    const artifact = "logs/build-plan-tests-1-2.md";
    write(
      cwd,
      artifact,
      [
        "Verdict: PASS",
        "",
        "<!-- verdict:end -->",
        "",
        "# Build Plan Tests",
        "",
        "## Test Log",
        "",
        `WROTE — TASK 1: \`${testFile}\` \`${testName}\``,
        "",
      ].join("\n"),
    );
    const finishWith = (plan: string) =>
      run(cwd, [
        "steps",
        "finish",
        "--file=logs/status.jsonl",
        "--workflow=build",
        "--step=build-plan-tests",
        "--group=1",
        "--attempt-of=build-plan-tests:next",
        `--plan=${plan}`,
        "--agent=bkit-build-plan-tests",
        `--artifact=${artifact}`,
        "--message=chore(1-x): plan-tests group 1",
      ]);

    const headBefore = git(cwd, "rev-parse", "HEAD");
    const missing = await finishWith("missing-plan.md");
    expect(missing.code).toBe(2);
    expect(git(cwd, "rev-parse", "HEAD")).toBe(headBefore);

    const rerun = await finishWith("plan.md");
    expect(rerun.code, rerun.err).toBe(0);
    expect(git(cwd, "rev-parse", "HEAD")).not.toBe(headBefore);
  });

  it("folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/1-x"), { recursive: true });
    const planRel = "docs/plans/202612/1-x-plan.md";
    const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
    const planBody = [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: Demo",
      "",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** First task",
      "<!-- bkit:task 1 end -->",
      "",
      "<!-- bkit:task 2 start -->",
      "- [ ] **TASK 2:** Second task",
      "<!-- bkit:task 2 end -->",
      "",
      "<!-- bkit:task 3 start -->",
      "- [ ] **TASK 3:** Gapped task",
      "<!-- bkit:task 3 end -->",
      "<!-- bkit:group 1 end -->",
      "",
    ].join("\n");
    write(cwd, planRel, planBody);
    const baseSha = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      statusRel,
      JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-14T10:00:00Z",
        parentSha: baseSha,
      }) + "\n",
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "start build");

    const greenRel = "docs/plans/202612/logs/1-x/build-tests-green-1-1.md";
    write(
      cwd,
      greenRel,
      [
        "Enforced: true",
        "Verdict: FAIL",
        "Gaps: 1",
        "Unproven: 0",
        "",
        "<!-- verdict:end -->",
        "",
        "## Gaps",
        "",
        "- Task 3 `red`: test still failing",
        "",
      ].join("\n"),
    );
    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-1-1.md";
    write(
      cwd,
      verifyRel,
      [
        "Verdict: CONCERNS",
        "Failures: 1",
        "Fixable: true",
        "Tasks: 2, 3",
        "Loosened: none",
        "",
        "<!-- verdict:end -->",
        "",
        "# Verify",
        "",
        "## Scope",
        "Group 1",
        "",
        "## Groups Verified",
        "None",
        "",
        "## Integration Gaps",
        "None",
        "",
        "## Previously Attempted",
        "None",
        "",
        "## Notes",
        "Task 2 done; Task 1 open; Task 3 gapped by tests green.",
        "",
        "## Identified Gaps Log",
        "TASK 1: missing implementation — Fixable: true",
        "",
      ].join("\n"),
    );

    const verified = await run(cwd, [
      "steps",
      "finish",
      `--file=${statusRel}`,
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
      "--attempt-of=build-plan-verify:next",
      "--agent=bkit-build-plan-verify",
      `--artifact=docs/plans/202612/logs/1-x/build-plan-verify-1-<attempt>.md`,
      `--plan=${planRel}`,
      `--green=docs/plans/202612/logs/1-x/build-tests-green-1-<attempt>.md`,
      "--message=chore(1-x): plan-verify group 1 attempt <attempt>",
    ]);
    expect(verified.code, verified.err).toBe(0);
    expect(verified.json.ticked).toEqual([2]);
    const planAfterVerify = fs.readFileSync(path.join(cwd, planRel), "utf-8");
    expect(planAfterVerify).toContain("- [ ] **TASK 1:**");
    expect(planAfterVerify).toContain("- [x] **TASK 2:**");
    expect(planAfterVerify).toContain("- [ ] **TASK 3:**");
    // Working tree is clean: the [x] tick landed inside the build-plan-verify commit.
    expect(git(cwd, "status", "--porcelain")).toBe("");

    // Step 9 runs an empty / log-only fix round (build-group-gate was skipped on CONCERNS).
    const fixLogRel = "docs/plans/202612/logs/1-x/build-plan-gaps-remediate-1-1-log.md";
    write(
      cwd,
      fixLogRel,
      [
        "Verdict: PASS",
        "Fixed: 1",
        "",
        "<!-- verdict:end -->",
        "",
        "# Plan Gaps",
        "",
        "## Remediation Log",
        "DONE — Gap 1: log-only round",
        "",
      ].join("\n"),
    );
    const fixFinish = await run(cwd, [
      "steps",
      "finish",
      `--file=${statusRel}`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=1",
      "--attempt-of=build-plan-verify:current",
      "--agent=bkit-build-plan-gaps-remediate",
      `--artifact=${fixLogRel}`,
      "--message=chore(1-x): plan-gaps-remediate group 1 attempt 1",
    ]);
    expect(fixFinish.code, fixFinish.err).toBe(0);

    // stepBase for build-plan-gaps-remediate resolves the build-plan-verify commit (which already
    // holds Task 2's [x] tick), so scan-diff --since-step on the plan file exits 1 (no progress).
    const noProgress = await run(cwd, [
      "branches",
      "scan-diff",
      "--since-step=build-plan-gaps-remediate",
      `--file=${statusRel}`,
      "--paths=^docs/plans/202612/1-x-plan\\.md$",
    ]);
    expect(noProgress.code, noProgress.err).toBe(1);

    // A fix round that genuinely edits the plan file (e.g. fixing a matrix row) exits 0.
    write(cwd, planRel, planAfterVerify + "\n<!-- matrix update -->\n");
    const fixLog2Rel = "docs/plans/202612/logs/1-x/build-plan-gaps-remediate-1-2-log.md";
    write(
      cwd,
      fixLog2Rel,
      [
        "Verdict: PASS",
        "Fixed: 1",
        "",
        "<!-- verdict:end -->",
        "",
        "# Plan Gaps",
        "",
        "## Remediation Log",
        "DONE — Gap 1: updated plan matrix",
        "",
      ].join("\n"),
    );
    const fixFinish2 = await run(cwd, [
      "steps",
      "finish",
      `--file=${statusRel}`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=1",
      "--attempt=2",
      "--agent=bkit-build-plan-gaps-remediate",
      `--artifact=${fixLog2Rel}`,
      "--message=chore(1-x): plan-gaps-remediate group 1 attempt 2",
    ]);
    expect(fixFinish2.code, fixFinish2.err).toBe(0);

    const planProgress = await run(cwd, [
      "branches",
      "scan-diff",
      "--since-step=build-plan-gaps-remediate",
      `--file=${statusRel}`,
      "--paths=^docs/plans/202612/1-x-plan\\.md$",
    ]);
    expect(planProgress.code, planProgress.err).toBe(0);
  });

  it("folds cross-group task ticking into build-plan-verify-holistic commit", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/1-x"), { recursive: true });
    const planRel = "docs/plans/202612/1-x-plan.md";
    const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
    write(
      cwd,
      planRel,
      [
        "# Plan",
        "",
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: First",
        "",
        "<!-- bkit:task 1 start -->",
        "- [x] **TASK 1:** Already ticked",
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
        "",
        "<!-- bkit:group 2 start -->",
        "### TASK GROUP 2: Second",
        "",
        "<!-- bkit:task 2 start -->",
        "- [ ] **TASK 2:** Satisfied in holistic",
        "<!-- bkit:task 2 end -->",
        "<!-- bkit:group 2 end -->",
        "",
      ].join("\n"),
    );
    const baseSha = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      statusRel,
      JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-14T10:00:00Z",
        parentSha: baseSha,
      }) + "\n",
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "start holistic");

    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-holistic-1-1.md";
    write(
      cwd,
      verifyRel,
      [
        "Verdict: PASS",
        "Failures: 0",
        "Fixable: false",
        "Tasks: 1, 2",
        "Loosened: none",
        "",
        "<!-- verdict:end -->",
        "",
        "# Verify",
        "",
        "## Scope",
        "Holistic",
        "",
        "## Groups Verified",
        "Group 1, Group 2",
        "",
        "## Integration Gaps",
        "None",
        "",
        "## Previously Attempted",
        "None",
        "",
        "## Notes",
        "All satisfied.",
        "",
        "## Identified Gaps Log",
        "None",
        "",
      ].join("\n"),
    );

    const finished = await run(cwd, [
      "steps",
      "finish",
      `--file=${statusRel}`,
      "--workflow=build",
      "--step=build-plan-verify-holistic",
      "--attempt-of=build-plan-verify-holistic:next",
      "--agent=bkit-build-plan-verify",
      `--artifact=docs/plans/202612/logs/1-x/build-plan-verify-holistic-1-<attempt>.md`,
      `--plan=${planRel}`,
      "--message=chore(1-x): plan-verify-holistic attempt <attempt>",
    ]);
    expect(finished.code, finished.err).toBe(0);
    expect(finished.json.ticked).toEqual([2]);
    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toContain("- [x] **TASK 2:**");
    expect(git(cwd, "status", "--porcelain")).toBe("");
  });
});

describe("bkit steps finish — plan tick rollback and Tasks validation", () => {
  function seedVerifyRepo() {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/1-x"), { recursive: true });
    const planRel = "docs/plans/202612/1-x-plan.md";
    const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
    const planBody = [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: First",
      "",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** First task",
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:group 1 end -->",
      "",
      "<!-- bkit:group 2 start -->",
      "### TASK GROUP 2: Second",
      "",
      "<!-- bkit:task 2 start -->",
      "- [ ] **TASK 2:** Second task",
      "<!-- bkit:task 2 end -->",
      "<!-- bkit:group 2 end -->",
      "",
    ].join("\n");
    write(cwd, planRel, planBody);
    const baseSha = git(cwd, "rev-parse", "HEAD");
    const statusBody =
      JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-14T10:00:00Z",
        parentSha: baseSha,
      }) + "\n";
    write(cwd, statusRel, statusBody);
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "start build");
    return { cwd, planRel, statusRel, planBody, statusBody };
  }

  function verifyArtifact(tasksHeader: string, scope = "Group 1") {
    return [
      "Verdict: PASS",
      "Failures: 0",
      "Fixable: false",
      `Tasks: ${tasksHeader}`,
      "Loosened: none",
      "",
      "<!-- verdict:end -->",
      "",
      "# Verify",
      "",
      "## Scope",
      scope,
      "",
      "## Groups Verified",
      scope,
      "",
      "## Integration Gaps",
      "None",
      "",
      "## Previously Attempted",
      "None",
      "",
      "## Notes",
      "All satisfied.",
      "",
      "## Identified Gaps Log",
      "None",
      "",
    ].join("\n");
  }

  it("rolls back ticked plan file when writeStepRow throws during build-plan-verify finish", async () => {
    const { cwd, planRel, statusRel, planBody } = seedVerifyRepo();
    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-1-1.md";
    write(cwd, verifyRel, verifyArtifact("1"));

    const res = await run(cwd, [
      "steps",
      "finish",
      `--file=${statusRel}`,
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
      "--attempt-of=build-plan-verify:next",
      "--agent=bkit-build-plan-verify",
      "--artifact=docs/plans/202612/logs/1-x/build-plan-verify-1-<attempt>.md",
      `--plan=${planRel}`,
    ]);

    expect(res.code).toBe(2);
    expect(res.err).toContain("--message");
    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
    expect(git(cwd, "diff", "--", planRel)).toBe("");
  });

  it("emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks", async () => {
    const { cwd, planRel, statusRel, planBody } = seedVerifyRepo();
    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-1-1.md";
    write(cwd, verifyRel, verifyArtifact("1"));
    write(cwd, ".git/hooks/pre-commit", "#!/bin/sh\necho blocked >&2\nexit 1\n");
    fs.chmodSync(path.join(cwd, ".git/hooks/pre-commit"), 0o755);

    const res = await run(cwd, [
      "steps",
      "finish",
      `--file=${statusRel}`,
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
      "--attempt-of=build-plan-verify:next",
      "--agent=bkit-build-plan-verify",
      "--artifact=docs/plans/202612/logs/1-x/build-plan-verify-1-<attempt>.md",
      `--plan=${planRel}`,
      "--message=chore(1-x): plan-verify group 1 attempt <attempt>",
    ]);

    expect(res.code).toBe(8);
    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
    expect(res.json.ticked).toEqual([]);
  });

  it("returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header", async () => {
    const { cwd, planRel, statusRel, planBody, statusBody } = seedVerifyRepo();
    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-1-1.md";
    const verifyArgs = [
      "steps",
      "finish",
      `--file=${statusRel}`,
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
      "--attempt-of=build-plan-verify:next",
      "--agent=bkit-build-plan-verify",
      "--artifact=docs/plans/202612/logs/1-x/build-plan-verify-1-<attempt>.md",
      `--plan=${planRel}`,
      "--message=chore(1-x): plan-verify group 1 attempt <attempt>",
    ];

    // Malformed Tasks header in group mode.
    write(cwd, verifyRel, verifyArtifact("TASK 1"));
    const malformed = await run(cwd, verifyArgs);
    expect(malformed.code, malformed.err).toBe(6);
    expect(malformed.json.reask).toEqual({
      agent: "bkit-build-plan-verify",
      artifact: verifyRel,
    });
    expect(malformed.json.problem).toContain("Tasks:");
    expect(malformed.json.problem).not.toContain("--tasks");
    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBody);

    // Out-of-group task number (task 2 belongs to group 2, not group 1).
    write(cwd, verifyRel, verifyArtifact("2"));
    const outOfGroup = await run(cwd, verifyArgs);
    expect(outOfGroup.code, outOfGroup.err).toBe(6);
    expect(outOfGroup.json.reask).toEqual({
      agent: "bkit-build-plan-verify",
      artifact: verifyRel,
    });
    expect(outOfGroup.json.problem).toContain("Tasks:");
    expect(outOfGroup.json.problem).not.toContain("--tasks");
    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBody);

    // Malformed Tasks header in holistic mode.
    const holisticRel = "docs/plans/202612/logs/1-x/build-plan-verify-holistic-1-1.md";
    const holisticArgs = [
      "steps",
      "finish",
      `--file=${statusRel}`,
      "--workflow=build",
      "--step=build-plan-verify-holistic",
      "--attempt-of=build-plan-verify-holistic:next",
      "--agent=bkit-build-plan-verify",
      "--artifact=docs/plans/202612/logs/1-x/build-plan-verify-holistic-1-<attempt>.md",
      `--plan=${planRel}`,
      "--message=chore(1-x): plan-verify-holistic attempt <attempt>",
    ];
    write(cwd, holisticRel, verifyArtifact("Group 1: 1", "Holistic"));
    const holisticMalformed = await run(cwd, holisticArgs);
    expect(holisticMalformed.code, holisticMalformed.err).toBe(6);
    expect(holisticMalformed.json.reask).toEqual({
      agent: "bkit-build-plan-verify",
      artifact: holisticRel,
    });
    expect(holisticMalformed.json.problem).toContain("Tasks:");
    expect(holisticMalformed.json.problem).not.toContain("--tasks");
    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toBe(planBody);
    expect(fs.readFileSync(path.join(cwd, statusRel), "utf-8")).toBe(statusBody);

    // Task absent from the plan in holistic mode.
    write(cwd, holisticRel, verifyArtifact("99", "Holistic"));
    const missingTask = await run(cwd, holisticArgs);
    expect(missingTask.code, missingTask.err).toBe(6);
    expect(missingTask.json.reask).toEqual({
      agent: "bkit-build-plan-verify",
      artifact: holisticRel,
    });
    expect(missingTask.json.problem).toContain("Tasks:");
    expect(missingTask.json.problem).not.toContain("--tasks");

    // CLI input errors (e.g. missing --plan file) still exit 2 without reask.
    write(cwd, verifyRel, verifyArtifact("1"));
    const badPlan = await run(cwd, [
      ...verifyArgs.filter((a) => !a.startsWith("--plan=")),
      "--plan=docs/plans/202612/missing-plan.md",
    ]);
    expect(badPlan.code).toBe(2);
    expect(badPlan.json).toBeUndefined();
  });
});

describe("steps without strategy flags or row fields", () => {
  it("steps gate requires no strategy on fix or diagnose rows and steps done/finish reject --strategy", async () => {
    for (const key of [
      "build/build-plan-gaps-remediate",
      "build/build-plan-gaps-remediate-holistic",
      "build/build-failure-diagnose",
      "build/build-failure-remediate",
      "debug/debug-failure-diagnose",
      "debug/debug-failure-remediate",
    ]) {
      expect(ROW_FIELDS[key], key).toEqual(["attempt"]);
    }

    const cwd = repo();
    const base = ["--file=logs/status.jsonl", "--workflow=build", "--step=build-failure-diagnose"];

    const doneWithFlag = await run(cwd, [
      "steps",
      "done",
      ...base,
      "--attempt=1",
      "--strategy=STANDARD",
      "--commit=none",
    ]);
    expect(doneWithFlag.code).toBe(2);
    expect(doneWithFlag.err).toContain("--strategy");

    const finishWithFlag = await run(cwd, [
      "steps",
      "finish",
      ...base,
      "--attempt-of=build-run-tests:next",
      "--strategy=STANDARD",
      "--agent=bkit-debug-failure-diagnose",
      "--artifact=logs/verify-1.md",
      "--message=chore(1-x): diagnose",
    ]);
    expect(finishWithFlag.code).toBe(2);
    expect(finishWithFlag.err).toContain("--strategy");

    // A diagnose row with only attempt (no strategy) passes steps gate.
    const doneClean = await run(cwd, ["steps", "done", ...base, "--attempt=1", "--commit=none"]);
    expect(doneClean.code, doneClean.err).toBe(0);
    const gated = await run(cwd, ["steps", "gate", ...base, "--attempt=1"]);
    expect(gated.code, gated.err).toBe(0);
  });
});

describe("bkit steps finish — compaction advice", () => {
  const LOG = "docs/plans/202610/logs/eng-9-x";
  const HOST_ID_VARS = [
    "CLAUDE_CODE_SESSION_ID",
    "CODEX_THREAD_ID",
    "OPENCODE_SESSION_ID",
    "CURSOR_CONVERSATION_ID",
    "ANTIGRAVITY_CONVERSATION_ID",
    "ANTIGRAVITY_APP_DATA_DIR",
    "AGY_CLI_AUTO_COMPACT_OVERRIDE",
    "BKIT_COMPACTION_ADVICE",
  ];

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  function launchedBy(ancestry: string[]): void {
    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ps-")));
    const tmpRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-hooks-")));
    dirs.push(bin, tmpRoot);
    const start = "Sat Dec 12 10:00:00 2026";
    const pids = [process.ppid, ...ancestry.slice(1).map((_, i) => 700_001 + i)];
    const lines = ancestry.map((name, i) => `${pids[i]} ${pids[i + 1] ?? 1} ${start} ${name}`);
    fs.writeFileSync(path.join(bin, "ps"), `#!/bin/sh\ncat <<'PS'\n${lines.join("\n")}\nPS\n`, {
      mode: 0o755,
    });
    spawnSync(path.join(bin, "ps"), { encoding: "utf-8" });
    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
    vi.stubEnv("TMPDIR", tmpRoot);
    for (const name of HOST_ID_VARS) vi.stubEnv(name, "");
  }

  function writeAgyTranscript(rootDir: string, id: string, input: number, cacheRead: number): void {
    const file = path.join(rootDir, "brain", id, ".system_generated", "logs", "transcript.jsonl");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      JSON.stringify({
        type: "PLANNER_RESPONSE",
        created_at: "2026-10-19T01:00:00Z",
        model: "gemini-3.5-pro",
        input_tokens: input,
        cache_read_tokens: cacheRead,
      }) + "\n",
      "utf8",
    );
  }

  function setupAgyEnv(
    convId: string,
    tokens: { input: number; cacheRead: number } | null,
  ): string {
    const appDataDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-agy-")));
    dirs.push(appDataDir);
    launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
    vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", convId);
    vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
    if (tokens !== null) writeAgyTranscript(appDataDir, convId, tokens.input, tokens.cacheRead);
    return appDataDir;
  }

  function compactionRepo(): string {
    const cwd = repo();
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        name: "fixture",
        bkit: { providers: { autoCompactWindow: 300000 }, tracker: { default: "linear" } },
      }),
    );
    fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
    write(
      cwd,
      `${LOG}/status.jsonl`,
      JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-10-19T00:00:00Z",
      }) + "\n",
    );
    write(
      cwd,
      `${LOG}/verify-1.md`,
      [
        "Verdict: PASS\nFailures: 0\nFixable: false\nTasks: none\nLoosened: none\n<!-- verdict:end -->\n",
        "## Scope\n\nGroup 1\n\n## Groups Verified\n\nNone\n\n## Integration Gaps\n\nNone\n",
        "## Previously Attempted\n\nNone\n\n## Notes\n\nEvery task landed.\n\n## Identified Gaps Log\n\nNone\n",
      ].join("\n"),
    );
    git(cwd, "add", "package.json", `${LOG}/status.jsonl`, `${LOG}/verify-1.md`);
    git(cwd, "commit", "-q", "-m", "seed");
    return cwd;
  }

  function stubLinear(succeed = true): string[] {
    const sent: string[] = [];
    vi.stubEnv("BKIT_LINEAR_API_KEY", "k");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (_u: string, init: RequestInit) => {
        const q = JSON.parse(String(init.body)) as { variables: { input: { body: string } } };
        sent.push(q.variables.input.body);
        if (!succeed) return new Response("error", { status: 500 });
        return new Response(
          JSON.stringify({
            data: { commentCreate: { success: true, comment: { url: "https://l/c/1" } } },
          }),
        );
      }),
    );
    return sent;
  }

  const finishArgs = (...extra: string[]) => [
    "steps",
    "finish",
    `--file=${LOG}/status.jsonl`,
    "--workflow=build",
    "--step=build-plan-verify",
    "--group=1",
    "--attempt=1",
    "--agent=bkit-build-plan-verify",
    `--artifact=${LOG}/verify-1.md`,
    "--message=chore(eng-9-x): plan-verify",
    ...extra,
  ];

  const readStatus = (cwd: string) =>
    fs
      .readFileSync(path.join(cwd, LOG, "status.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);

  it("steps finish appends compaction advice sentence to comment and progressLine and commits advice row", async () => {
    setupAgyEnv("conv-advise-1", { input: 12480, cacheRead: 300000 });
    const cwd = compactionRepo();
    const sent = stubLinear(true);

    const r = await run(cwd, finishArgs("--number=7", "--title=Plan Verify", "--post"));
    expect(r.code, r.err).toBe(0);
    const expectedSentence =
      "Step 7: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.";
    expect(r.json.comment).toContain(expectedSentence);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain(expectedSentence);
    expect(r.json.progressLine).toContain(` · ${expectedSentence}`);

    const adviceRows = readStatus(cwd).filter((row) => row.type === "compaction-advice");
    expect(adviceRows).toHaveLength(1);
    expect(adviceRows[0]).toMatchObject({
      type: "compaction-advice",
      result: "advised",
      stepLabel: "7",
      size: 312480,
      window: 300000,
      posted: true,
    });
    const committedStatus = git(cwd, "show", `HEAD:${LOG}/status.jsonl`);
    expect(committedStatus).toContain('"type":"compaction-advice"');

    // Omitted --number fallback must still produce a valid step label (never "Step undefined").
    const cwd2 = compactionRepo();
    const r2 = await run(cwd2, finishArgs());
    expect(r2.code, r2.err).toBe(0);
    expect(r2.json.progressLine).toContain(
      "context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.",
    );
    expect(r2.json.progressLine).not.toContain("Step undefined");
    const rows2 = readStatus(cwd2).filter((row) => row.type === "compaction-advice");
    expect(rows2).toHaveLength(1);
    expect(rows2[0]).toMatchObject({ result: "advised", posted: false });
    expect(typeof rows2[0].stepLabel).toBe("string");
    expect(String(rows2[0].stepLabel).length).toBeGreaterThan(0);
  });

  it("steps finish carries an unposted advice sentence to the next posted step comment and writes delivered", async () => {
    setupAgyEnv("conv-carry-1", { input: 12480, cacheRead: 300000 });
    const cwd = compactionRepo();

    // First step does not pass --post -> advised row records posted: false with stepLabel "7".
    const r1 = await run(cwd, finishArgs("--number=7", "--title=Plan Verify"));
    expect(r1.code, r1.err).toBe(0);
    const expectedSentence =
      "Step 7: context was 312,480 tokens, over the 300,000-token window. If you are present, run /compact in this chat; the workflow carries on.";
    expect(r1.json.progressLine).toContain(` · ${expectedSentence}`);
    expect(readStatus(cwd).filter((row) => row.type === "compaction-advice")).toMatchObject([
      { result: "advised", posted: false, stepLabel: "7" },
    ]);

    // Second step posts a comment -> carries Step 7's sentence without repeating progressLine, writes delivered.
    const sent = stubLinear(true);
    const r2 = await run(cwd, [
      "steps",
      "finish",
      `--file=${LOG}/status.jsonl`,
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
      "--attempt=2",
      "--agent=bkit-build-plan-verify",
      `--artifact=${LOG}/verify-1.md`,
      "--message=chore(eng-9-x): plan-verify-2",
      "--number=8",
      "--title=Plan Verify 2",
      "--post",
    ]);
    expect(r2.code, r2.err).toBe(0);
    expect(sent).toHaveLength(1);
    expect(sent[0]).toContain(expectedSentence);
    expect(r2.json.comment).toContain(expectedSentence);
    expect(r2.json.progressLine).not.toContain("/compact");
    const adviceRows = readStatus(cwd).filter((row) => row.type === "compaction-advice");
    expect(adviceRows.map((row) => row.result)).toEqual(["advised", "delivered"]);
  });

  it("steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off", async () => {
    setupAgyEnv("conv-guards-1", { input: 12480, cacheRead: 300000 });

    // Control: active over-window chat advises.
    const activeCwd = compactionRepo();
    const active = await run(activeCwd, finishArgs("--number=7", "--title=Plan Verify"));
    expect(active.code, active.err).toBe(0);
    expect(active.json.progressLine).toContain("/compact");
    expect(readStatus(activeCwd).filter((row) => row.type === "compaction-advice")).toHaveLength(1);

    // Kill switch off -> skips.
    vi.stubEnv("BKIT_COMPACTION_ADVICE", "off");
    const offCwd = compactionRepo();
    const off = await run(offCwd, finishArgs("--number=7", "--title=Plan Verify"));
    expect(off.code, off.err).toBe(0);
    expect(off.json.progressLine).not.toContain("/compact");
    expect(readStatus(offCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);

    // Paused rebase -> skips.
    vi.stubEnv("BKIT_COMPACTION_ADVICE", "");
    const rebaseCwd = compactionRepo();
    fs.mkdirSync(path.join(rebaseCwd, ".git", "rebase-merge"), { recursive: true });
    const paused = await run(
      rebaseCwd,
      finishArgs("--number=7", "--title=Plan Verify", "--commit=none"),
    );
    expect(paused.code, paused.err).toBe(0);
    expect(paused.json.progressLine).not.toContain("/compact");
    expect(readStatus(rebaseCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
  });

  it("steps finish records unreadable advice row and stderr line once per chat without failing the step", async () => {
    setupAgyEnv("conv-unreadable-1", null);
    const cwd = compactionRepo();

    const r1 = await run(cwd, finishArgs("--number=7", "--title=Plan Verify"));
    expect(r1.code, r1.err).toBe(0);
    expect(r1.err).toContain(
      "[bkit-steps] compaction advice: size unreadable for antigravity chat",
    );
    expect(r1.err).toContain("(missing)");
    expect(r1.json.progressLine).not.toContain("/compact");
    const firstRows = readStatus(cwd).filter((row) => row.type === "compaction-advice");
    expect(firstRows).toHaveLength(1);
    expect(firstRows[0]).toMatchObject({ result: "unreadable", reason: "missing" });

    // Second step in same chat & run -> no duplicate stderr or row.
    const r2 = await run(cwd, [
      "steps",
      "finish",
      `--file=${LOG}/status.jsonl`,
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
      "--attempt=2",
      "--agent=bkit-build-plan-verify",
      `--artifact=${LOG}/verify-1.md`,
      "--message=chore(eng-9-x): plan-verify-2",
      "--number=8",
      "--title=Plan Verify 2",
    ]);
    expect(r2.code, r2.err).toBe(0);
    expect(r2.err).not.toContain("size unreadable");
    expect(readStatus(cwd).filter((row) => row.type === "compaction-advice")).toHaveLength(1);
  });

  it("steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact", async () => {
    setupAgyEnv("conv-throw-1", { input: 12480, cacheRead: 300000 });
    const cwd = compactionRepo();
    const sent = stubLinear(true);
    agySizeThrow.message = "simulated reader crash";

    const r = await run(cwd, finishArgs("--number=7", "--title=Plan Verify", "--post"));
    expect(r.code, r.err).toBe(0);
    expect(r.err).toContain("[bkit-steps] compaction advice error (fail-open):");
    expect(r.err).toContain("simulated reader crash");
    expect(r.json.commit).toBeTruthy();
    expect(sent).toHaveLength(1);
    expect(sent[0]).not.toContain("/compact");
    expect(readStatus(cwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
    expect(readStatus(cwd).some((row) => row.type === "step-done")).toBe(true);
  });

  it("steps finish advises on an over-window fixture while steps done and steps gate stay silent", async () => {
    setupAgyEnv("conv-scope-1", { input: 12480, cacheRead: 300000 });

    // Control: steps finish advises on this fixture.
    const finishCwd = compactionRepo();
    const fin = await run(finishCwd, finishArgs("--number=7", "--title=Plan Verify"));
    expect(fin.code, fin.err).toBe(0);
    expect(fin.json.progressLine).toContain("/compact");
    expect(readStatus(finishCwd).filter((row) => row.type === "compaction-advice")).toHaveLength(1);

    // steps done stays silent and writes no compaction-advice row.
    const doneCwd = compactionRepo();
    const doneRes = await run(doneCwd, [
      "steps",
      "done",
      `--file=${LOG}/status.jsonl`,
      "--workflow=build",
      "--step=build-plan-current",
      "--verdict=PASS",
      "--failures=0",
      "--group=1",
      "--attempt=1",
      `--artifact=${LOG}/verify-1.md`,
      "--message=chore(eng-9-x): done",
    ]);
    expect(doneRes.code, doneRes.err).toBe(0);
    expect(doneRes.json.progressLine).not.toContain("/compact");
    expect(readStatus(doneCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);

    // steps gate stays silent and writes no compaction-advice row.
    const gateRes = await run(doneCwd, [
      "steps",
      "gate",
      `--file=${LOG}/status.jsonl`,
      "--workflow=build",
      "--step=build-plan-current",
      "--group=1",
      "--allowed=PASS",
      `--artifact=${LOG}/verify-1.md`,
    ]);
    expect(gateRes.code, gateRes.err).toBe(0);
    expect(JSON.stringify(gateRes.json)).not.toContain("/compact");
    expect(gateRes.err).not.toContain("/compact");
    expect(readStatus(doneCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
  });

  it("steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory", async () => {
    setupAgyEnv("conv-subdir-1", { input: 50_000, cacheRead: 150_000 });
    const repoRoot = compactionRepo();
    fs.writeFileSync(
      path.join(repoRoot, "package.json"),
      JSON.stringify({
        name: "fixture",
        bkit: { providers: { autoCompactWindow: 150_000 }, tracker: { default: "linear" } },
      }),
    );
    const subDir = path.join(repoRoot, "docs");
    git(repoRoot, "add", "package.json");
    git(repoRoot, "commit", "-q", "-m", "lower compaction window");

    const r = await run(subDir, [
      "steps",
      "finish",
      "--file=plans/202610/logs/eng-9-x/status.jsonl",
      "--workflow=build",
      "--step=build-plan-verify",
      "--group=1",
      "--attempt=1",
      "--agent=bkit-build-plan-verify",
      "--artifact=plans/202610/logs/eng-9-x/verify-1.md",
      "--message=chore(eng-9-x): plan-verify",
      "--number=7",
      "--title=Plan Verify",
    ]);

    expect(r.code, r.err).toBe(0);
    expect(r.json.progressLine).toContain(
      "Step 7: context was 200,000 tokens, over the 150,000-token window. If you are present, run /compact in this chat; the workflow carries on.",
    );
    const adviceRows = readStatus(repoRoot).filter((row) => row.type === "compaction-advice");
    expect(adviceRows).toHaveLength(1);
    expect(adviceRows[0]).toMatchObject({
      type: "compaction-advice",
      result: "advised",
      stepLabel: "7",
      size: 200_000,
      window: 150_000,
    });
  });

  it("steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing", async () => {
    setupAgyEnv("conv-missing-raised-pin", { input: 12480, cacheRead: 300000 });
    const cwd = compactionRepo();
    fs.mkdirSync(path.join(cwd, ".codex/agents"), { recursive: true });
    write(
      cwd,
      ".codex/agents/bkit-build-plan-gaps-remediate.toml",
      'model = "gpt-5.3-codex"\nmodel_reasoning_effort = "medium"\n',
    );
    write(
      cwd,
      `${LOG}/remediate-1-log.md`,
      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: the fixture gap — fixed (src/a.ts)\n",
    );
    git(
      cwd,
      "add",
      ".codex/agents/bkit-build-plan-gaps-remediate.toml",
      `${LOG}/remediate-1-log.md`,
    );
    git(cwd, "commit", "-q", "-m", "seed remediate");

    const sent = stubLinear(true);
    const r = await run(cwd, [
      "steps",
      "finish",
      `--file=${LOG}/status.jsonl`,
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=1",
      "--attempt=2",
      "--agent=bkit-build-plan-gaps-remediate",
      `--artifact=${LOG}/remediate-1-log.md`,
      "--tier=raised",
      "--trend=stuck",
      "--host=codex",
      "--number=9",
      "--title=Remediate Gaps",
      "--post",
      "--commit=none",
    ]);

    expect(r.code).toBe(1);
    expect(r.err).toContain("[bkit-steps]");
    expect(r.err).toContain("bkit-build-plan-gaps-remediate-raised");
    expect(sent).toEqual([]);
    expect(readStatus(cwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
    expect(readStatus(cwd).filter((row) => row.type === "step-done")).toEqual([]);
  });

  it("steps finish converts missing prompts.md raised section into CommandError EXIT.NO instead of uncaught throw", async () => {
    const fakePkg = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-pkg-")));
    dirs.push(fakePkg);
    fs.mkdirSync(path.join(fakePkg, ".bkit/core/.bkit"), { recursive: true });
    fs.mkdirSync(path.join(fakePkg, ".bkit/core/prompts"), { recursive: true });
    fs.copyFileSync(
      path.join(REPO_ROOT, ".bkit/core/prompts/bkit-build-plan-gaps-remediate.md"),
      path.join(fakePkg, ".bkit/core/prompts/bkit-build-plan-gaps-remediate.md"),
    );
    fs.writeFileSync(
      path.join(fakePkg, ".bkit/core/.bkit/prompts.md"),
      "# Prompts\n\nNo raised section.\n",
      "utf8",
    );
    pkgRootOverride.dir = fakePkg;

    const cwd = repo();
    fs.mkdirSync(path.join(cwd, ".codex/agents"), { recursive: true });
    write(
      cwd,
      ".codex/agents/bkit-build-plan-gaps-remediate.toml",
      'model = "gpt-5.3-codex"\nmodel_reasoning_effort = "medium"\n',
    );
    write(
      cwd,
      ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml",
      'model = "gpt-5.4"\nmodel_reasoning_effort = "medium"\n',
    );
    write(
      cwd,
      "logs/remediate-1-log.md",
      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: the fixture gap — fixed (src/a.ts)\n",
    );

    const r = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-plan-gaps-remediate",
      "--group=1",
      "--attempt=2",
      "--agent=bkit-build-plan-gaps-remediate",
      "--artifact=logs/remediate-1-log.md",
      "--tier=raised",
      "--trend=stuck",
      "--host=codex",
      "--commit=none",
    ]);

    expect(r.code).toBe(1);
    expect(r.err).toContain("[bkit-steps]");
    expect(r.err).toMatch(/raised subagent/i);
    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
  });
});

describe("steps finish build-challenge shared findings", () => {
  const challengeArgs = [
    "steps",
    "finish",
    "--file=logs/status.jsonl",
    "--workflow=build",
    "--step=build-challenge",
    "--attempt=1",
    "--field=round=1",
    "--agent=bkit-build-challenge-1",
    "--artifact=logs/challenge.md",
    "--commit=none",
  ];

  it("steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/challenge.md",
      [
        "Verdict: FAIL",
        "Failures: 1",
        "<!-- verdict:end -->",
        "## Findings Log",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Handle missing value.",
        "  **Severity:** CRITICAL · **Fixable:** true · **Location:** `a.ts:10` · **Confidence:** possible · **Evidence:** `a.ts:10`",
        "  - **DONE WHEN:** Missing values work.",
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `missing value` fails on null",
        "<!-- bkit:task 1 end -->",
      ].join("\n"),
    );

    const ok = await run(cwd, challengeArgs);
    expect(ok.code, ok.err).toBe(0);
    const snapshot = ok.json.row.challengeFindings as Array<Record<string, unknown>>;
    expect(snapshot).toHaveLength(1);
    expect(snapshot[0]).toEqual({
      id: "C1-1",
      key: "a.ts:10|CRITICAL|Handle missing value.",
      severity: "CRITICAL",
      location: "a.ts:10",
      title: "Handle missing value.",
      goal: "in",
      confidence: "possible",
      confidenceMarked: true,
    });
    expect("status" in snapshot[0]!).toBe(false);

    const cwdBad = repo();
    write(
      cwdBad,
      "logs/challenge.md",
      [
        "Verdict: FAIL",
        "Failures: 1",
        "<!-- verdict:end -->",
        "## Findings Log",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Handle missing value.",
        "  **Severity:** CRITICAL · **Fixable:** true · **Location:** `a.ts:10` · **Confidence:** maybe",
        "  - **DONE WHEN:** Missing values work.",
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `missing value` fails on null",
        "<!-- bkit:task 1 end -->",
      ].join("\n"),
    );

    const bad = await run(cwdBad, challengeArgs);
    expect(bad.code).toBe(6);
    expect(bad.json.reask).toMatchObject({
      agent: "bkit-build-challenge-1",
      artifact: "logs/challenge.md",
    });
    expect(bad.json.problem).toContain("Confidence");
  });

  it("steps finish warns and appends best-effort friction row when all findings omit confidence", async () => {
    const unmarkedReport = [
      "Verdict: FAIL",
      "Failures: 1",
      "<!-- verdict:end -->",
      "## Findings Log",
      "<!-- bkit:task 1 start -->",
      "- [ ] **TASK 1:** Handle missing value.",
      "  **Severity:** CRITICAL · **Fixable:** true · **Location:** `a.ts:10`",
      "  - **DONE WHEN:** Missing values work.",
      "  - **TEST FIRST:**",
      "    - `a.test.ts` `missing value` fails on null",
      "<!-- bkit:task 1 end -->",
    ].join("\n");

    const cwd = repo();
    write(cwd, "logs/challenge.md", unmarkedReport);
    vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
    try {
      const r = await run(cwd, challengeArgs);
      expect(r.code, r.err).toBe(0);
      expect(r.err).toMatch(/omit.*Confidence|unmarked/i);
      const frictionPath = path.join(cwd, ".bkit", "friction.jsonl");
      expect(fs.existsSync(frictionPath)).toBe(true);
      const rows = fs
        .readFileSync(frictionPath, "utf-8")
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as Record<string, unknown>);
      expect(rows.some((row) => /confidence/i.test(JSON.stringify(row)))).toBe(true);

      // Failing open when .bkit/friction.jsonl cannot be written (directory blocks file append).
      const cwdFailOpen = repo();
      fs.mkdirSync(path.join(cwdFailOpen, ".bkit", "friction.jsonl"), { recursive: true });
      write(cwdFailOpen, "logs/challenge.md", unmarkedReport);
      const rFailOpen = await run(cwdFailOpen, challengeArgs);
      expect(rFailOpen.code, rFailOpen.err).toBe(0);
      expect(rFailOpen.err).toMatch(/omit.*Confidence|unmarked/i);
      const snap = rFailOpen.json.row.challengeFindings as Array<Record<string, unknown>>;
      expect(snap).toHaveLength(1);
      expect(snap[0]?.confidenceMarked).toBe(false);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("steps finish excludes same-round attempts from priorIds on a reformat retry", async () => {
    const cwd = repo();
    const statusLines = [
      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-10-01T00:05:00Z",
        attempt: 1,
        round: 2,
        verdict: "CONCERNS",
        failures: 0,
        artifacts: ["logs/challenge.md"],
        challengeFindings: [
          {
            id: "C2-1",
            key: "a.ts:10|HIGH|Attempt 1 first finding",
            severity: "HIGH",
            location: "a.ts:10",
            title: "Attempt 1 first finding",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "C2-2",
            key: "b.ts:20|HIGH|Attempt 1 second finding",
            severity: "HIGH",
            location: "b.ts:20",
            title: "Attempt 1 second finding",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ];
    write(
      cwd,
      "logs/status.jsonl",
      statusLines.map((row) => JSON.stringify(row)).join("\n") + "\n",
    );
    write(
      cwd,
      "logs/challenge.md",
      [
        "Verdict: CONCERNS",
        "Failures: 0",
        "<!-- verdict:end -->",
        "## Findings Log",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** First retried finding.",
        "  **Severity:** HIGH · **Fixable:** true · **Location:** `a.ts:10` · **Confidence:** likely · **Prior:** C2-2",
        "  - **DONE WHEN:** First finding is fixed.",
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `first retried` fails on bug",
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:task 2 start -->",
        "- [ ] **TASK 2:** Second retried finding.",
        "  **Severity:** HIGH · **Fixable:** true · **Location:** `b.ts:20` · **Confidence:** likely",
        "  - **DONE WHEN:** Second finding is fixed.",
        "  - **TEST FIRST:**",
        "    - `b.test.ts` `second retried` fails on bug",
        "<!-- bkit:task 2 end -->",
      ].join("\n"),
    );

    const r = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-challenge",
      "--attempt=2",
      "--field=round=2",
      "--agent=bkit-build-challenge-1",
      "--artifact=logs/challenge.md",
      "--commit=none",
    ]);
    expect(r.code, r.err).toBe(0);
    const snapshot = r.json.row.challengeFindings as Array<{ id: string }>;
    expect(snapshot.map((f) => f.id)).toEqual(["C2-1", "C2-2"]);
  });

  it("steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/status.jsonl",
      JSON.stringify({ type: "workflow-started", workflow: "plan", at: "2026-12-16T00:00:00Z" }) +
        "\n",
    );
    write(
      cwd,
      "logs/plan-review-1.md",
      [
        "Verdict: CONCERNS",
        "Failures: 2",
        "Redesign: false",
        "",
        "<!-- verdict:end -->",
        "",
        "# Plan Review",
        "",
        "## CRITICAL",
        "",
        "- **Task 1:** Missing snapshot schema. **Confidence:** possible",
        "- **Task 2:** Missing unmarked confidence count.",
        "",
        "## OPTIONAL",
        "",
        "None.",
        "",
        "## OUT OF SCOPE",
        "",
        "None.",
        "",
        "## SUGGESTED SCOPE EXPANSION",
        "",
        "None.",
        "",
      ].join("\n"),
    );

    const r = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=plan",
      "--step=plan-review",
      "--attempt=next",
      "--agent=bkit-plan-review-1",
      "--artifact=logs/plan-review-1.md",
      "--commit=none",
    ]);
    expect(r.code, r.err).toBe(0);
    expect(r.json.unmarkedConfidence).toBe(1);
    expect(r.json.row.round).toBe(1);
    const snap = r.json.row.reviewFindings as Array<Record<string, unknown>>;
    expect(snap).toHaveLength(2);
    expect(snap.map((f) => f.id)).toEqual(["P1-1", "P1-2"]);
    expect(snap[0]).toMatchObject({
      severity: "CRITICAL",
      confidence: "possible",
      confidenceMarked: true,
    });
    expect(snap[1]).toMatchObject({
      severity: "CRITICAL",
      confidence: "likely",
      confidenceMarked: false,
    });
  });

  it("steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/status.jsonl",
      JSON.stringify({ type: "workflow-started", workflow: "plan", at: "2026-12-16T00:00:00Z" }) +
        "\n",
    );
    const planReport = (criticalItems: string[], failures: number) =>
      [
        "Verdict: CONCERNS",
        `Failures: ${failures}`,
        "Redesign: false",
        "",
        "<!-- verdict:end -->",
        "",
        "# Plan Review",
        "",
        "## CRITICAL",
        "",
        ...criticalItems,
        "",
        "## OPTIONAL",
        "",
        "None.",
        "",
        "## OUT OF SCOPE",
        "",
        "None.",
        "",
        "## SUGGESTED SCOPE EXPANSION",
        "",
        "None.",
        "",
      ].join("\n");

    write(
      cwd,
      "logs/plan-review-1.md",
      planReport(
        [
          "- **Task 1:** Missing snapshot schema. **Confidence:** possible",
          "- **Task 2:** Missing round fallback. **Confidence:** likely",
        ],
        2,
      ),
    );
    const r1 = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=plan",
      "--step=plan-review",
      "--attempt=next",
      "--agent=bkit-plan-review-1",
      "--artifact=logs/plan-review-1.md",
      "--commit=none",
    ]);
    expect(r1.code, r1.err).toBe(0);
    expect(r1.json.row.round).toBe(1);

    // Overwrite the round-1 report file with round-2 findings citing P1-1 and repeating Task 2 by key.
    write(
      cwd,
      "logs/plan-review-1.md",
      planReport(
        [
          "- **Task 1:** Missing snapshot schema. **Confidence:** likely · **Prior:** P1-1",
          "- **Task 2:** Missing round fallback. **Confidence:** likely",
        ],
        2,
      ),
    );
    const r2 = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=plan",
      "--step=plan-review",
      "--attempt=next",
      "--agent=bkit-plan-review-1",
      "--artifact=logs/plan-review-1.md",
      "--commit=none",
    ]);
    expect(r2.code, r2.err).toBe(0);
    expect(r2.json.row.round).toBe(2);
    const snap2 = r2.json.row.reviewFindings as Array<Record<string, unknown>>;
    expect(snap2).toHaveLength(2);
    expect(snap2[0]).toMatchObject({ id: "P1-1", match: "cited" });
    expect(snap2[1]).toMatchObject({ match: "key" });

    // Round-1 snapshot remains intact in status.jsonl after overwrite.
    const rows = fs
      .readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as Record<string, unknown>);
    const reviewRows = rows.filter((row) => row.type === "step-done");
    expect(reviewRows).toHaveLength(2);
    const snap1 = reviewRows[0]?.reviewFindings as Array<Record<string, unknown>>;
    expect(snap1.map((f) => f.id)).toEqual(["P1-1", "P1-2"]);
  });

  it("steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/status.jsonl",
      JSON.stringify({ type: "workflow-started", workflow: "design", at: "2026-12-16T00:00:00Z" }) +
        "\n",
    );
    write(
      cwd,
      "logs/design-review-1.md",
      [
        "Verdict: CONCERNS",
        "Spike: false",
        "",
        "<!-- verdict:end -->",
        "",
        "# Design Review",
        "",
        "## Prior Art Search",
        "",
        "Checked existing engine commands.",
        "",
        "## Stack Feasibility",
        "",
        "Feasible in TypeScript.",
        "",
        "## Library / API Evaluation",
        "",
        "No new libraries needed.",
        "",
        "## Integration Risk",
        "",
        "Low.",
        "",
        "## PoC Approach",
        "",
        "Not required.",
        "",
        "## Unknowns & Blockers",
        "",
        "None.",
        "",
        "## Verdict Reasoning",
        "",
        "One possible critical risk.",
        "",
        "## CRITICAL",
        "",
        "- **Auth boundary:** Missing tenant scope check. **Confidence:** possible",
        "",
        "## OPTIONAL",
        "",
        "- **Naming:** Clarify snapshot key.",
        "",
        "## OUT OF SCOPE",
        "",
        "None.",
        "",
      ].join("\n"),
    );

    const r = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=design",
      "--step=design-review",
      "--attempt=1",
      "--agent=bkit-design-review-1",
      "--artifact=logs/design-review-1.md",
      "--commit=none",
    ]);
    expect(r.code, r.err).toBe(0);
    expect(r.json.row.round).toBe(1);
    expect(r.json.unmarkedConfidence).toBe(1);
    const snap = r.json.row.reviewFindings as Array<Record<string, unknown>>;
    expect(snap).toHaveLength(2);
    expect(snap.map((f) => [f.id, f.severity])).toEqual([
      ["D1-1", "CRITICAL"],
      ["D1-2", "OPTIONAL"],
    ]);
  });

  it("steps finish refuses plan or design report with level-3 finding heading or invalid confidence via reask report repair", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/status.jsonl",
      JSON.stringify({ type: "workflow-started", workflow: "design", at: "2026-12-16T00:00:00Z" }) +
        "\n",
    );
    write(
      cwd,
      "logs/design-review-heading.md",
      [
        "Verdict: CONCERNS",
        "Spike: false",
        "",
        "<!-- verdict:end -->",
        "",
        "# Design Review",
        "",
        "## Prior Art Search",
        "Checked.",
        "## Stack Feasibility",
        "Feasible.",
        "## Library / API Evaluation",
        "Checked.",
        "## Integration Risk",
        "Low.",
        "## PoC Approach",
        "None.",
        "## Unknowns & Blockers",
        "None.",
        "## Verdict Reasoning",
        "One issue.",
        "## CRITICAL",
        "",
        "### Level-3 heading finding",
        "Should be a list item.",
        "",
        "## OPTIONAL",
        "None.",
        "## OUT OF SCOPE",
        "None.",
      ].join("\n"),
    );

    const headingRes = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=design",
      "--step=design-review",
      "--attempt=1",
      "--agent=bkit-design-review-1",
      "--artifact=logs/design-review-heading.md",
      "--commit=none",
    ]);
    expect(headingRes.code).toBe(EXIT_INVALID);
    expect(headingRes.json.reask).toEqual({
      agent: "bkit-design-review-1",
      artifact: "logs/design-review-heading.md",
    });
    expect(String(headingRes.json.problem)).toMatch(/list[- ]item/i);

    write(
      cwd,
      "logs/plan-review-bad-conf.md",
      [
        "Verdict: CONCERNS",
        "Failures: 1",
        "Redesign: false",
        "",
        "<!-- verdict:end -->",
        "",
        "# Plan Review",
        "",
        "## CRITICAL",
        "",
        "- **Task 1:** Missing snapshot write. **Confidence:** certain",
        "",
        "## OPTIONAL",
        "None.",
        "## OUT OF SCOPE",
        "None.",
        "## SUGGESTED SCOPE EXPANSION",
        "None.",
      ].join("\n"),
    );

    const confRes = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=plan",
      "--step=plan-review",
      "--attempt=1",
      "--agent=bkit-plan-review-1",
      "--artifact=logs/plan-review-bad-conf.md",
      "--commit=none",
    ]);
    expect(confRes.code).toBe(EXIT_INVALID);
    expect(confRes.json.reask).toEqual({
      agent: "bkit-plan-review-1",
      artifact: "logs/plan-review-bad-conf.md",
    });
    expect(String(confRes.json.problem)).toMatch(/proven\|likely\|possible/i);
  });

  it("steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl", async () => {
    const cwd = repo();
    const secretVal = "super-secret-env-token-987654321";
    const dbPass = "my-secret-db-pass-456";
    const homeDir = os.homedir();
    const homePath = path.join(homeDir, "local-private/spec.md");
    vi.stubEnv("BKIT_TEST_API_TOKEN", secretVal);
    try {
      write(
        cwd,
        "logs/status.jsonl",
        JSON.stringify({ type: "workflow-started", workflow: "plan", at: "2026-12-16T00:00:00Z" }) +
          "\n",
      );
      write(
        cwd,
        "logs/plan-review-1.md",
        [
          "Verdict: CONCERNS",
          "Failures: 1",
          "Redesign: false",
          "",
          "<!-- verdict:end -->",
          "",
          "# Plan Review",
          "",
          "## CRITICAL",
          "",
          `- **Task 1:** Token ${secretVal} leaked via https://admin:${dbPass}@db.example.com/prod referencing ${homePath}.`,
          `  - **Location:** \`${homePath}\``,
          "  - **Confidence:** likely",
          "",
          "## OPTIONAL",
          "None.",
          "## OUT OF SCOPE",
          "None.",
          "## SUGGESTED SCOPE EXPANSION",
          "None.",
        ].join("\n"),
      );

      const res = await run(cwd, [
        "steps",
        "finish",
        "--file=logs/status.jsonl",
        "--workflow=plan",
        "--step=plan-review",
        "--attempt=1",
        "--agent=bkit-plan-review-1",
        "--artifact=logs/plan-review-1.md",
        "--commit=none",
      ]);
      expect(res.code, res.err).toBe(0);
      const snap = res.json.row.reviewFindings as Array<{
        title: string;
        location: string;
        key: string;
      }>;
      expect(snap).toHaveLength(1);
      expect(snap[0]?.title).not.toContain(secretVal);
      expect(snap[0]?.title).not.toContain(dbPass);
      expect(snap[0]?.title).not.toContain(homeDir);
      expect(snap[0]?.location).not.toContain(homeDir);
      expect(snap[0]?.key).not.toContain(secretVal);
      expect(snap[0]?.key).not.toContain(dbPass);
      expect(snap[0]?.key).not.toContain(homeDir);

      const statusText = fs.readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8");
      expect(statusText).not.toContain(secretVal);
      expect(statusText).not.toContain(dbPass);
      expect(statusText).not.toContain(homeDir);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("steps finish plan-review keeps finding title and location words that only match a non-secret session env value", async () => {
    const cwd = repo();
    vi.stubEnv("XDG_SESSION_CLASS", "user");
    vi.stubEnv("DESKTOP_SESSION", "ubuntu");
    try {
      write(
        cwd,
        "logs/status.jsonl",
        JSON.stringify({ type: "workflow-started", workflow: "plan", at: "2026-12-16T00:00:00Z" }) +
          "\n",
      );
      write(
        cwd,
        "logs/plan-review-1.md",
        [
          "Verdict: CONCERNS",
          "Failures: 1",
          "Redesign: false",
          "",
          "<!-- verdict:end -->",
          "",
          "# Plan Review",
          "",
          "## CRITICAL",
          "",
          "- **Task 1:** The user input is never validated in the ubuntu guide.",
          "  - **Location:** `docs/user-guide.md:12`",
          "  - **Confidence:** likely",
          "",
          "## OPTIONAL",
          "None.",
          "## OUT OF SCOPE",
          "None.",
          "## SUGGESTED SCOPE EXPANSION",
          "None.",
        ].join("\n"),
      );

      const res = await run(cwd, [
        "steps",
        "finish",
        "--file=logs/status.jsonl",
        "--workflow=plan",
        "--step=plan-review",
        "--attempt=1",
        "--agent=bkit-plan-review-1",
        "--artifact=logs/plan-review-1.md",
        "--commit=none",
      ]);
      expect(res.code, res.err).toBe(0);
      const snap = res.json.row.reviewFindings as Array<{
        title: string;
        location: string;
        key: string;
      }>;
      expect(snap).toHaveLength(1);
      expect(snap[0]?.location).toBe("docs/user-guide.md:12");
      expect(snap[0]?.title).toContain("user input");
      expect(snap[0]?.title).toContain("ubuntu guide");
      expect(snap[0]?.title).not.toContain("<XDG_SESSION_CLASS>");
      expect(snap[0]?.title).not.toContain("<DESKTOP_SESSION>");
      expect(snap[0]?.key).not.toContain("XDG_SESSION_CLASS");
      expect(snap[0]?.key).not.toContain("DESKTOP_SESSION");
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it("allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING", async () => {
    const cwd = repo();
    write(
      cwd,
      "logs/status.jsonl",
      JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-16T00:00:00Z" }) +
        "\n",
    );
    write(
      cwd,
      "logs/build-unproven-evidence-1.md",
      [
        "# Build Unproven Test Evidence (Run 1)",
        "",
        "<!-- bkit:untrusted:start -->",
        "## Task 1 — `tests/a.test.ts` :: `case a`",
        "### testDiff",
        "````diff",
        "+const status = 'PENDING';",
        "+```",
        "+Verdict: PENDING",
        "+```",
        "````",
        "<!-- bkit:untrusted:end -->",
      ].join("\n") + "\n",
    );
    write(
      cwd,
      "logs/build-test-proof-1.md",
      ["Verdict: PASS", "", "<!-- verdict:end -->", "", "# Build Test Proof"].join("\n") + "\n",
    );

    const resWithUntrustedPending = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-test-proof",
      "--attempt=1",
      "--artifact=logs/build-test-proof-1.md",
      "--artifact=logs/build-unproven-evidence-1.md",
      "--commit=none",
    ]);
    expect(resWithUntrustedPending.code, resWithUntrustedPending.err).toBe(0);

    write(
      cwd,
      "logs/build-test-proof-1.md",
      ["Verdict: PENDING", "", "<!-- verdict:end -->", "", "# Build Test Proof"].join("\n") + "\n",
    );

    const resExhaustedPending = await run(cwd, [
      "steps",
      "finish",
      "--file=logs/status.jsonl",
      "--workflow=build",
      "--step=build-test-proof",
      "--attempt=2",
      "--artifact=logs/build-test-proof-1.md",
      "--artifact=logs/build-unproven-evidence-1.md",
      "--commit=none",
    ]);
    expect(resExhaustedPending.code, resExhaustedPending.err).toBe(0);
  });
});

describe("bkit steps finish reads a test step's result from its test-run row", () => {
  const LOG = "docs/plans/202610/logs/eng-4-x";
  const savedKey = process.env.BKIT_LINEAR_API_KEY;
  afterEach(() => {
    vi.unstubAllGlobals();
    if (savedKey === undefined) delete process.env.BKIT_LINEAR_API_KEY;
    else process.env.BKIT_LINEAR_API_KEY = savedKey;
  });

  const TEST_STEPS = [
    {
      workflow: "build",
      step: "build-group-gate",
      evidence: "build-group-gate-1",
      extra: ["--group=1"],
      other: "debug",
    },
    {
      workflow: "build",
      step: "build-holistic-gate",
      evidence: "build-holistic-gate",
      extra: [],
      other: "debug",
    },
    {
      workflow: "build",
      step: "build-run-tests",
      evidence: "build-run-tests",
      extra: [],
      other: "debug",
    },
    {
      workflow: "debug",
      step: "debug-run-tests",
      evidence: "debug-run-tests",
      extra: [],
      other: "build",
    },
  ];

  const started = (workflow: string) => ({
    type: "workflow-started",
    workflow,
    at: "2026-10-01T00:00:00Z",
  });

  /** One executed local gate run, as `tests run` records it. */
  const testRun = (workflow: string, step: string, over: Record<string, unknown> = {}) => ({
    type: "test-run",
    workflow,
    step,
    at: "2026-10-01T00:00:01Z",
    attempt: 1,
    run: 1,
    source: "local",
    verdict: "FAIL",
    exitCode: 1,
    failures: 1,
    scope: "pnpm bkit:gate:static-unit",
    log: "logs/local.log",
    ...over,
  });

  /** The `failures` values a row holds: none when the key is absent. */
  const failuresOn = (row: Record<string, unknown>) =>
    Object.entries(row)
      .filter(([key]) => key === "failures")
      .map(([, value]) => value);

  /** What `failuresOn` gives for a round's count, `null` meaning unknown. */
  const counted = (failures: number | null) => (failures === null ? [] : [failures]);

  /** A repo with a Linear tracker, a committed status log of `rows` and a stubbed tracker. */
  function testStepRepo(rows: object[]) {
    process.env.BKIT_LINEAR_API_KEY = "k";
    const cwd = repo();
    write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
    write(cwd, `${LOG}/status.jsonl`, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-q", "-m", "seed");
    const post = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            data: { commentCreate: { success: true, comment: { url: "https://l/c/1" } } },
          }),
        ),
    );
    vi.stubGlobal("fetch", post);
    return { cwd, post, head: git(cwd, "rev-parse", "HEAD") };
  }

  /** A `steps finish` call that would post and commit, with no result flag. */
  const finishArgs = (workflow: string, step: string, ...extra: string[]) => [
    "steps",
    "finish",
    `--file=${LOG}/status.jsonl`,
    `--workflow=${workflow}`,
    `--step=${step}`,
    "--number=8",
    "--title=Tests",
    "--post",
    "--message=chore(eng-4-x): tests",
    ...extra,
  ];

  const statusRows = (cwd: string) =>
    fs
      .readFileSync(path.join(cwd, LOG, "status.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as Record<string, unknown>);

  function assertNothingWritten(f: ReturnType<typeof testStepRepo>, label: string) {
    expect(
      statusRows(f.cwd).filter((row) => row.type === "step-done"),
      label,
    ).toEqual([]);
    expect(f.post, label).not.toHaveBeenCalled();
    expect(git(f.cwd, "rev-parse", "HEAD"), label).toBe(f.head);
  }

  it("steps finish derives verdict, scope, and failures from the matching test-run row across build-group-gate, build-holistic-gate, and build-run-tests", async () => {
    const cwd = repo();
    const groupScope = "pnpm bkit:gate:changed (2 changed files)";
    const emptyScope = "pnpm bkit:gate:changed (0 changed files)";
    const fullScope = "pnpm bkit:gate:static-unit-integration";
    const runArtifact = "logs/run-tests-1.md";
    write(cwd, runArtifact, "consumer checks ran\n");
    const groupArtifact = "logs/group-gate-1.md";
    write(cwd, groupArtifact, "consumer checks ran\n");
    const rows = [
      started("build"),
      testRun("build", "build-run-tests", { scope: "earlier run", failures: 9 }),
      { type: "workflow-done", workflow: "build", at: "2026-10-01T00:00:02Z" },
      started("build"),
      testRun("build", "build-group-gate-1", {
        verdict: "PASS",
        exitCode: 0,
        failures: 0,
        scope: "first gate run",
        artifact: groupArtifact,
      }),
      testRun("build", "build-group-gate-1", {
        run: 2,
        failures: 3,
        scope: groupScope,
        artifact: groupArtifact,
      }),
      testRun("build", "build-holistic-gate", {
        verdict: "PASS",
        exitCode: 0,
        failures: 0,
        scope: emptyScope,
      }),
      testRun("build", "build-run-tests", { failures: 2, scope: fullScope, artifact: runArtifact }),
      testRun("build", "build-run-tests", { attempt: 2, scope: "a later attempt", failures: 7 }),
    ];
    write(cwd, "logs/status.jsonl", rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
    const finish = (step: string, ...extra: string[]) =>
      run(cwd, [
        "steps",
        "finish",
        "--file=logs/status.jsonl",
        "--workflow=build",
        `--step=${step}`,
        "--attempt=1",
        "--commit=none",
        ...extra,
      ]);

    const group = await finish(
      "build-group-gate",
      "--group=1",
      `--derived-artifact=${groupArtifact}`,
      "--clamp-log=build-group-gate-1:<attempt>",
    );
    expect(group.code, group.err).toBe(0);
    expect(group.json).toMatchObject({ verdict: "FAIL", failures: 3 });
    expect(group.json.row).toMatchObject({
      step: "build-group-gate",
      group: 1,
      attempt: 1,
      verdict: "FAIL",
      failures: 3,
      scope: groupScope,
    });

    const holistic = await finish("build-holistic-gate");
    expect(holistic.code, holistic.err).toBe(0);
    expect(holistic.json.row).toMatchObject({
      step: "build-holistic-gate",
      verdict: "PASS",
      failures: 0,
      scope: emptyScope,
      artifacts: [],
    });

    const full = await finish(
      "build-run-tests",
      `--derived-artifact=${runArtifact}`,
      "--clamp-log=build-run-tests:<attempt>",
    );
    expect(full.code, full.err).toBe(0);
    expect(full.json.row).toMatchObject({
      step: "build-run-tests",
      verdict: "FAIL",
      failures: 2,
      scope: fullScope,
      artifacts: [runArtifact],
    });
  });

  it("steps finish derives verdict, scope, and failures from local and CI test-run rows on debug-run-tests including null failure counts", async () => {
    const localRounds = [
      { attempt: 1, verdict: "FAIL", exitCode: 1, failures: null, scope: "unit gate" },
      { attempt: 2, verdict: "FAIL", exitCode: 1, failures: 2, scope: "integration gate" },
      { attempt: 3, verdict: "PASS", exitCode: 0, failures: 0, scope: "e2e gate" },
    ];
    const cwd = repo();
    const captured = localRounds.map((round) => {
      const artifact = `logs/local-round-${round.attempt}.md`;
      write(cwd, artifact, "consumer checks ran\n");
      const record = clampFile(path.join(cwd, artifact), "debug-evidence", artifact, {
        rawDir: null,
        source: round.scope,
        original: "logs/local.log",
      });
      const clampLog = clampLogPath(cwd, "logs", "debug-run-tests", round.attempt);
      fs.mkdirSync(path.dirname(clampLog), { recursive: true });
      appendRecord(clampLog, record);
      return { ...round, artifact };
    });
    const rows = [
      started("debug"),
      ...captured.map((round) => testRun("debug", "debug-run-tests", round)),
    ];
    write(cwd, "logs/status.jsonl", rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
    for (const round of captured) {
      const result = await run(cwd, [
        "steps",
        "finish",
        "--file=logs/status.jsonl",
        "--workflow=debug",
        "--step=debug-run-tests",
        `--attempt=${round.attempt}`,
        `--derived-artifact=${round.artifact}`,
        "--field=source=local",
        `--clamp-log=debug-run-tests:${round.attempt}`,
        "--commit=none",
      ]);
      expect(result.code, result.err).toBe(0);
      expect(result.json.row).toMatchObject({ verdict: round.verdict, scope: round.scope });
      expect(failuresOn(result.json.row)).toEqual(counted(round.failures));
    }

    for (const failures of [null, 2]) {
      const ci = ciFinishFixture();
      ci.row.failures = failures;
      ci.save();
      const result = await run(
        ci.cwd,
        ci.args.filter((arg) => !/^--(verdict|scope|failures)=/.test(arg)),
      );
      expect(result.code, result.err).toBe(0);
      expect(result.json.row).toMatchObject({ source: "ci", verdict: "FAIL", scope: "ci:123" });
      expect(failuresOn(result.json.row)).toEqual(counted(failures));
    }
  });

  it("steps finish refuses build and debug test steps with exit 2 when no test-run row matches the active run, step, and attempt", async () => {
    for (const { workflow, step, evidence, extra, other } of TEST_STEPS) {
      const cases: Record<string, object[]> = {
        "no row": [started(workflow)],
        "a row of an earlier run": [
          started(workflow),
          testRun(workflow, evidence),
          { type: "workflow-done", workflow, at: "2026-10-01T00:00:02Z" },
          started(workflow),
        ],
        "a row of another attempt": [
          started(workflow),
          testRun(workflow, evidence, { attempt: 2 }),
        ],
        "a row of another step": [started(workflow), testRun(workflow, `${evidence}-fix`)],
        "a row of another workflow": [started(workflow), testRun(other, evidence)],
      };
      for (const [name, rows] of Object.entries(cases)) {
        const label = `${step}: ${name}`;
        const f = testStepRepo(rows);
        const result = await run(f.cwd, finishArgs(workflow, step, "--attempt=1", ...extra));
        expect(result.code, `${label}: ${result.err}`).toBe(2);
        expect(result.err, label).toContain("test-run");
        assertNothingWritten(f, label);
      }
    }

    const f = testStepRepo([
      started("build"),
      testRun("build", "build-group-gate-2", { scope: "group 2 first" }),
      testRun("build", "build-group-gate-1", {
        attempt: 2,
        verdict: "PASS",
        exitCode: 0,
        failures: 0,
        scope: "group 1",
      }),
      testRun("build", "build-group-gate-2", { attempt: 2, failures: 4, scope: "group 2" }),
    ]);
    const group2 = (clampLog: string) =>
      run(
        f.cwd,
        finishArgs(
          "build",
          "build-group-gate",
          "--group=2",
          "--attempt=2",
          `--clamp-log=${clampLog}`,
        ),
      );
    for (const clampLog of ["build-group-gate-1:2", "build-group-gate-2:1"]) {
      const refused = await group2(clampLog);
      expect(refused.code, `${clampLog}: ${refused.err}`).toBe(2);
      assertNothingWritten(f, clampLog);
    }
    const done = await group2("build-group-gate-2:<attempt>");
    expect(done.code, done.err).toBe(0);
    expect(done.json.row).toMatchObject({
      group: 2,
      attempt: 2,
      verdict: "FAIL",
      failures: 4,
      scope: "group 2",
    });
    expect(f.post).toHaveBeenCalledTimes(1);
  });

  it("steps finish refuses --verdict, --scope, and --failures on build and debug test steps with exit 2", async () => {
    const overrides = [
      ["--verdict=FAIL", "--verdict"],
      ["--verdict=", "--verdict"],
      ["--scope=unit", "--scope"],
      ["--scope=", "--scope"],
      ["--field=scope=unit", "scope"],
      ["--field=scope=", "scope"],
      ["--failures=1", "--failures"],
      ["--failures=", "--failures"],
    ] as const;
    for (const { workflow, step, evidence, extra } of TEST_STEPS) {
      // The row agrees with every override, so the flag itself is the only reason to refuse.
      const f = testStepRepo([started(workflow), testRun(workflow, evidence, { scope: "unit" })]);
      const finish = (...flags: string[]) =>
        run(f.cwd, finishArgs(workflow, step, "--attempt=1", ...extra, ...flags));
      for (const [override, named] of overrides) {
        const label = `${step} ${override}`;
        const result = await finish(override);
        expect(result.code, `${label}: ${result.err}`).toBe(2);
        expect(result.err, label).toContain(named);
        assertNothingWritten(f, label);
      }
      const noValue = await finish("--verdict");
      expect(noValue.code, step).toBe(2);
      expect(noValue.err, step).toContain("--verdict needs a value");
      const unsubstituted = await finish("--scope={TEST_SCOPE}");
      expect(unsubstituted.code, step).toBe(2);
      expect(unsubstituted.err, step).toContain("unsubstituted placeholder {TEST_SCOPE}");
      assertNothingWritten(f, step);
    }
  });

  it("steps finish refuses missing group and malformed or non-result test-run rows before completing test steps", async () => {
    const groupless = testStepRepo([
      started("build"),
      testRun("build", "build-group-gate"),
      testRun("build", "build-group-gate-1"),
    ]);
    const noGroup = await run(
      groupless.cwd,
      finishArgs("build", "build-group-gate", "--attempt=1"),
    );
    expect(noGroup.code, noGroup.err).toBe(2);
    expect(noGroup.err).toContain("--group");
    assertNothingWritten(groupless, "no --group");

    const malformed: Record<string, Record<string, unknown>> = {
      CONCERNS: { verdict: "CONCERNS" },
      "unknown verdict": { verdict: "MAYBE" },
      "null verdict": { verdict: null },
      "no scope": { scope: undefined },
      "empty scope": { scope: "" },
      "scope that is not a string": { scope: 5 },
    };
    for (const { workflow, step, evidence, extra } of TEST_STEPS) {
      for (const [name, over] of Object.entries(malformed)) {
        const f = testStepRepo([started(workflow), testRun(workflow, evidence, over)]);
        for (const allowed of [[], ["--allowed=PASS,CONCERNS,FAIL,MAYBE"]]) {
          const label = `${step}: ${name} ${allowed.join(" ")}`;
          const result = await run(
            f.cwd,
            finishArgs(workflow, step, "--attempt=1", ...extra, ...allowed),
          );
          expect(result.code, `${label}: ${result.err}`).toBe(2);
          expect(result.err, label).toContain("test-run");
          assertNothingWritten(f, label);
        }
      }
    }
  });

  it("workflowRowFields recognizes engine-derived scope on build and debug test steps without --scope flags", () => {
    const finish = (workflow: string, step: string) =>
      `   "{BKIT}" steps finish --workflow=${workflow} --step=${step} --file="{STATUS}" --attempt=next --number=1`;
    const workflows = [
      [
        finish("build", "build-group-gate"),
        finish("build", "build-holistic-gate"),
        finish("build", "build-run-tests"),
        finish("build", "build-plan-verify"),
      ].join("\n"),
      finish("debug", "debug-run-tests"),
    ];

    expect(workflowRowFields(workflows)).toEqual({
      "build/build-group-gate": ["attempt", "scope"],
      "build/build-holistic-gate": ["attempt", "scope"],
      "build/build-run-tests": ["attempt", "scope"],
      "build/build-plan-verify": ["attempt"],
      "debug/debug-run-tests": ["attempt", "scope"],
    });
  });
});
