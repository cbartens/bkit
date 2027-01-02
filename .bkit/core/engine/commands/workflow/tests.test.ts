import childProcessModule, { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fsModule, * as fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { stubDirenv } from "../../../../../vitest.gate-fixture";
import { parse as parseYaml } from "yaml";

import { tierTimeouts } from "../../../../../vitest.timeout-budget";

import { PLAN_FIELDS, parsePlanBlocks, type PlanField, type PlanTaskBlock } from "./plan-blocks";
import {
  BKIT_BUILD_GATES,
  BKIT_DEBUG_GATES,
  BKIT_LINT_FILE_SCRIPT,
  BKIT_TEST_FILE_SCRIPT,
} from "../../install/manifest";
import { testRunProblem } from "../../ledgers/status";
import { runCommand } from "../lib";
import { PACKAGE_RUNNER } from "../../shared/package-manager";
import { CONFIG_DEFAULTS, type TaskCaps } from "../../shared/settings";
import { getCoreRoot } from "../../shared/package-roots";
import { taskCapDefaultsNamed } from "../../checks/before/repo";
import { statusCommand } from "./status";
import {
  blockHash,
  checkPlanText,
  gateScope,
  planTakeovers,
  sameTestName,
  judgeGreen,
  judgeRed,
  lockBaselines,
  readTestFirst,
  redEntries,
  redKey,
  resolveGate,
  taskSizes,
  lineDiff,
  testBlock,
  testSpan,
  testsCommand,
  touchedTests,
} from "./tests";
import { parseJunit, reportFailures, type JunitCase } from "./junit";
import { gappedTasks } from "./tasks";
import * as testsJump from "./tests-jump";
import { runStartSlopEnv } from "./tests-changed";

const dirs: string[] = [];
const tmp = (prefix: string) => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
  dirs.push(d);
  return d;
};

const DEEP = "bkit:gate:static-unit-integration";
const SHALLOW = "bkit:gate:static-unit";
const scripts = (s: Record<string, string>) => JSON.stringify({ scripts: s });

/**
 * A checkout declaring `scripts`, and a fake package runner on PATH that echoes
 * the script it was asked for on stdout and stderr, writes FAKE_JUNIT to
 * $BKIT_TEST_REPORT when both are set, writes FAKE_REPORT_A / FAKE_REPORT_B into
 * $BKIT_TEST_REPORT_DIR (B one folder down), prints FAKE_LINES numbered lines and FAKE_OUTPUT,
 * then exits FAKE_EXIT. It appends its arguments to FAKE_ARGS_LOG when set. With FAKE_LOCK_GIVEUP it
 * writes a tests-lock give-up to $LOCAL_STACK_LOCK_STATUS_FILE and exits 75; with FAKE_LOCK_REFUSED it
 * writes a tests-lock refusal there and exits 73; with FAKE_LOCK_HELD it writes a hold-limit stop there and exits 124. Asked for bkit:lint:file, it exits FAKE_LINT_EXIT (default 0) after the echoes.
 */
let cwd: string;
let bin: string;
function checkout(pkg: string | null) {
  cwd = tmp("bkit-tests-");
  spawnSync("git", ["init", "-q", cwd]);
  if (pkg !== null) fs.writeFileSync(path.join(cwd, "package.json"), pkg);
}
beforeEach(() => {
  bin = tmp("bkit-tests-bin-");
  fs.writeFileSync(
    path.join(bin, PACKAGE_RUNNER),
    '#!/bin/sh\necho "out: $1 in $(pwd)"\necho "err: $1" >&2\necho "arg: $2"\n' +
      'if [ -n "$SLOP_BASE_REF" ]; then echo "slop-base=$SLOP_BASE_REF"; fi\n' +
      'printf "wait=%s who=%s\\n" "$LOCAL_STACK_LOCK_WAIT_S" "$LOCAL_STACK_LOCK_WHO"\n' +
      'if [ -n "$FAKE_ARGS_LOG" ]; then echo "$*" >> "$FAKE_ARGS_LOG"; fi\n' +
      'if [ -n "$FAKE_LOCK_GIVEUP" ]; then echo "[machine-lock] a reworded line the engine never reads"; printf "lock=tests\\noutcome=gave-up\\nholder=another agent — /tmp/holder (pid 123, since 12:00:00)\\n" > "$LOCAL_STACK_LOCK_STATUS_FILE"; exit 75; fi\n' +
      'if [ -n "$FAKE_LOCK_REFUSED" ]; then printf "lock=tests\\noutcome=refused\\nholder=\\n" > "$LOCAL_STACK_LOCK_STATUS_FILE"; exit 73; fi\n' +
      'if [ -n "$FAKE_LOCK_HELD" ]; then echo "[machine-lock] held past the hold limit"; printf "lock=tests\\noutcome=held-too-long\\nholder=this run\\n" > "$LOCAL_STACK_LOCK_STATUS_FILE"; exit 124; fi\n' +
      'if [ "$1" = "bkit:lint:file" ]; then exit "${FAKE_LINT_EXIT:-0}"; fi\n' +
      'if [ -n "$BKIT_TEST_REPORT" ] && [ -n "$FAKE_JUNIT" ]; then printf "%s" "$FAKE_JUNIT" > "$BKIT_TEST_REPORT"; fi\n' +
      'if [ -n "$FAKE_REPORT_A" ]; then printf "%s" "$FAKE_REPORT_A" > "$BKIT_TEST_REPORT_DIR/a.xml"; fi\n' +
      'if [ -n "$FAKE_REPORT_B" ]; then mkdir -p "$BKIT_TEST_REPORT_DIR/tier" && printf "%s" "$FAKE_REPORT_B" > "$BKIT_TEST_REPORT_DIR/tier/b.xml"; fi\n' +
      'if [ -n "$FAKE_LINES" ]; then seq 1 "$FAKE_LINES" | sed "s/$/ quiet runner line/"; fi\n' +
      'if [ -n "$FAKE_OUTPUT" ]; then printf "%s\\n" "$FAKE_OUTPUT"; fi\n' +
      'exit "${FAKE_EXIT:-0}"\n',
    { mode: 0o755 },
  );
  vi.stubEnv("FAKE_EXIT", "0");
  vi.stubEnv("SLOP_BASE_REF", undefined);
  vi.stubEnv("PATH", `${bin}:${process.env.PATH}`);
  checkout(scripts({ [SHALLOW]: "x", [DEEP]: "y" }));
});
afterEach(() => {
  vi.unstubAllEnvs();
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

async function run(argv: string[], at = cwd, verb = "run") {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["tests", verb, ...argv, "--json"], [testsCommand], {
    classicVerbs: new Set(),
    cwd: at,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

const BUILD = [...BKIT_BUILD_GATES.map((g) => `--gate=${g}`), "--log=logs/test.md"];
const readLog = () => fs.readFileSync(path.join(cwd, "logs/test.md"), "utf-8");

function slopRunFixture() {
  const git = (...args: string[]) => {
    const result = spawnSync(
      "git",
      ["-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args],
      { cwd, encoding: "utf8" },
    );
    expect(result.status, result.stderr).toBe(0);
    return result.stdout.trim();
  };
  fs.writeFileSync(path.join(cwd, ".gitignore"), "/status.jsonl\n/logs/\n");
  git("add", "-A");
  git("commit", "-qm", "run start");
  const b = git("rev-parse", "HEAD");
  fs.writeFileSync(path.join(cwd, "feature.txt"), "feature\n");
  git("add", "-A");
  git("commit", "-qm", "debug start");
  const c = git("rev-parse", "HEAD");
  const status = path.join(cwd, "status.jsonl");
  const invoke = (workflow: string) =>
    run([
      `--gate=${SHALLOW}`,
      "--log=logs/test.md",
      `--workflow=${workflow}`,
      `--step=${workflow}-gate`,
      `--file=${status}`,
    ]);
  return { b, c, status, invoke };
}

it("closed workflow runs do not supply a slop base to the full gate", async () => {
  const { b, status, invoke } = slopRunFixture();
  vi.stubEnv("SLOP_BASE_REF", undefined);
  vi.stubEnv("BKIT_SLOP_RUN_START_BASE", undefined);
  for (const type of ["workflow-done", "workflow-failed"]) {
    fs.writeFileSync(
      status,
      [
        { type: "workflow-started", workflow: "build", parentSha: b, at: "2026-12-01T00:00:00Z" },
        { type, workflow: "build", at: "2026-12-01T00:01:00Z" },
      ]
        .map((row) => JSON.stringify(row))
        .join("\n") + "\n",
    );
    const result = await invoke("build");
    expect(result.code).toBe(0);
    expect(readLog()).toContain(`out: ${SHALLOW}`);
    expect.soft(readLog(), type).not.toContain("slop-base=");
    expect.soft(result.err, type).not.toContain("slop base:");
  }
});

it("a newer debug run prevents a completed build from supplying its slop base", async () => {
  const { b, c, status, invoke } = slopRunFixture();
  vi.stubEnv("SLOP_BASE_REF", undefined);
  vi.stubEnv("BKIT_SLOP_RUN_START_BASE", undefined);
  fs.writeFileSync(
    status,
    [
      { type: "workflow-started", workflow: "build", parentSha: b, at: "2026-12-01T00:00:00Z" },
      { type: "workflow-done", workflow: "build", at: "2026-12-01T00:01:00Z" },
      { type: "workflow-started", workflow: "debug", parentSha: c, at: "2026-12-01T00:02:00Z" },
    ]
      .map((row) => JSON.stringify(row))
      .join("\n") + "\n",
  );
  const build = await invoke("build");
  expect(build.code).toBe(0);
  expect(readLog()).toContain(`out: ${SHALLOW}`);
  expect.soft(readLog()).not.toContain("slop-base=");
  expect.soft(build.err).not.toContain("slop base:");
  const debug = await invoke("debug");
  expect(debug.code).toBe(0);
  expect(
    readLog()
      .split("\n")
      .filter((line) => line.startsWith("slop-base=")),
  ).toEqual([`slop-base=${c}`]);
});

it("a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins", async () => {
  const git = (...args: string[]) => {
    const result = spawnSync(
      "git",
      ["-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args],
      { cwd, encoding: "utf8" },
    );
    expect(result.status, result.stderr).toBe(0);
    return result.stdout.trim();
  };
  const commit = (message: string) => {
    git("add", "-A");
    git("commit", "-qm", message);
    return git("rev-parse", "HEAD");
  };
  fs.writeFileSync(path.join(cwd, ".gitignore"), "/status.jsonl\n/logs/\n");
  const a = commit("remote base");
  git("update-ref", "refs/remotes/origin/dev", a);
  fs.writeFileSync(path.join(cwd, "inherited.txt"), "inherited\n");
  const b = commit("local dev start");
  git("branch", "dev", b);
  fs.writeFileSync(path.join(cwd, "feature.txt"), "feature\n");
  const c = commit("feature work");
  const status = path.join(cwd, "status.jsonl");
  const startRow = (parent: unknown, workflow = "build") => {
    fs.writeFileSync(
      status,
      `${JSON.stringify({ type: "workflow-started", workflow, parentSha: parent, at: "2026-12-01T00:00:00Z" })}\n`,
    );
  };
  const expectBase = async (
    expected: string[],
    workflow = "build",
    fileArgs = [`--file=${status}`],
  ) => {
    const result = await run([
      `--gate=${SHALLOW}`,
      "--log=logs/test.md",
      `--workflow=${workflow}`,
      `--step=${workflow}-gate`,
      ...fileArgs,
    ]);
    expect(result.code).toBe(0);
    const baseLines = readLog()
      .split("\n")
      .filter((line) => line.startsWith("slop-base="));
    expect(baseLines).toEqual(expected.map((base) => `slop-base=${base}`));
    return result;
  };

  startRow(b);
  const injected = await expectBase([b]);
  expect(injected.err.split(`slop base: ${b} — the run's start commit`)).toHaveLength(2);
  vi.stubEnv("SLOP_BASE_REF", a);
  const overridden = await expectBase([a]);
  expect(overridden.err).not.toContain("slop base:");
  vi.stubEnv("SLOP_BASE_REF", "");
  await expectBase([b]);
  vi.stubEnv("SLOP_BASE_REF", undefined);
  startRow(b, "debug");
  await expectBase([b], "debug");

  // Moving local dev does not move this run's recorded base, including after a merge.
  git("checkout", "-qb", "dev-later", b);
  fs.writeFileSync(path.join(cwd, "later.txt"), "later\n");
  const later = commit("advance local dev");
  git("update-ref", "refs/heads/dev", later);
  git("checkout", "--detach", c);
  startRow(b);
  await expectBase([b]);
  git("merge", "--no-edit", "dev");
  await expectBase([b]);

  git("checkout", "-qb", "unrelated", a);
  fs.writeFileSync(path.join(cwd, "other.txt"), "other branch\n");
  const unrelated = commit("not an ancestor");
  git("checkout", "--detach", c);
  for (const invalid of [unrelated, undefined, "", 7]) {
    startRow(invalid);
    const guarded = await expectBase([]);
    expect(guarded.err).not.toContain("slop base:");
  }
  startRow(b);
  await expectBase([], "build", []);
  fs.writeFileSync(status, "");
  await expectBase([]);
});

it("run-start slop defaults reject mutable refs even when they name an ancestor", () => {
  const committed = spawnSync(
    "git",
    [
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.invalid",
      "commit",
      "--allow-empty",
      "-qm",
      "base",
    ],
    { cwd },
  );
  expect(committed.status).toBe(0);
  const status = path.join(cwd, "status.jsonl");
  for (const parentSha of ["HEAD", "HEAD~0", "--help"]) {
    fs.writeFileSync(
      status,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", parentSha, at: "2026-12-01T00:00:00Z" })}\n`,
    );
    expect(runStartSlopEnv(cwd, { file: status, workflow: "build" })).toEqual({});
  }
});

it("a passing diagnostic leaves the original gate failed and its counts unchanged", async () => {
  fs.appendFileSync(path.join(cwd, ".gitignore"), "\n/status.jsonl\n/gate.log*\n");
  fs.writeFileSync(path.join(cwd, "tests.test.ts"), "fixture\n");
  fs.writeFileSync(
    path.join(cwd, "package.json"),
    scripts({ [SHALLOW]: "x", "bkit:test:file": "x" }),
  );
  spawnSync(
    "git",
    [
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.invalid",
      "-c",
      "commit.gpgsign=false",
      "add",
      "-A",
    ],
    { cwd },
  );
  const committed = spawnSync(
    "git",
    [
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.invalid",
      "-c",
      "commit.gpgsign=false",
      "commit",
      "-qm",
      "fixture",
    ],
    { cwd },
  );
  expect(committed.status).toBe(0);
  const base = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf8" }).stdout.trim();
  expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", base], { cwd }).status).toBe(0);
  const status = path.join(cwd, "status.jsonl");
  fs.writeFileSync(
    status,
    `${JSON.stringify({
      type: "runtime-resolved",
      workflow: "build",
      runtime: "LOCAL",
      runtimeWorktrees: true,
      baseSha: base,
    })}\n${JSON.stringify({
      type: "workflow-started",
      workflow: "build",
      at: "2026-11-09T00:00:01Z",
    })}\n`,
  );
  vi.stubEnv("FAKE_EXIT", "1");
  vi.stubEnv(
    "FAKE_REPORT_A",
    '<testsuite><testcase file="tests.test.ts" name="one"><failure/></testcase>' +
      '<testcase file="tests.test.ts" name="two"><failure/></testcase></testsuite>',
  );
  const gateRun = await run(
    [
      `--gate=${SHALLOW}`,
      "--workflow=build",
      "--step=build-group-gate-1",
      `--file=${status}`,
      `--log=${path.join(cwd, "gate.log")}`,
    ],
    cwd,
  );
  expect(gateRun.code).toBe(1);
  const original = gateRun.json.row;
  expect(original).toMatchObject({
    verdict: "FAIL",
    failures: 2,
    failedTests: ["tests.test.ts > one", "tests.test.ts > two"],
  });
  const bytes = fs.readFileSync(status);
  vi.stubEnv("FAKE_EXIT", "0");
  vi.stubEnv("FAKE_REPORT_A", "");
  vi.stubEnv(
    "FAKE_JUNIT",
    '<testsuite><testcase file="tests.test.ts" name="one"/>' +
      '<testcase file="tests.test.ts" name="two"/></testsuite>',
  );
  const result = await run(
    [`--log=${path.join(cwd, "gate.log")}`, `--file=${status}`, "--workflow=build", "--diagnose"],
    cwd,
    "base",
  );
  expect(result.code).toBe(0);
  expect(result.json.diagnostic.verdict).toBe("PASS");
  expect(fs.readFileSync(status, "utf8")).toContain(bytes.toString("utf8"));
  const testRows = fs
    .readFileSync(status, "utf8")
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line))
    .filter((row) => row.type === "test-run");
  expect(testRows).toEqual([original]);
});

describe("helper fallback accounting", () => {
  const identity = {
    who: "bkit tests changed helper-1",
    checkout: "/fixture/checkout",
    invocation: "helper-invocation-1",
    budgetMs: 1200,
    host: "fixture-host",
    clock: "fixture-boot",
  };
  const waiting = {
    state: "waiting",
    identity: { pid: 123, started: "process-start-1", ticket: "1.000001-123" },
  };

  async function account(
    previous: unknown,
    nowMs: number,
    observation: unknown,
    overrides: Partial<typeof identity> = {},
  ): Promise<unknown> {
    const module: Record<string, unknown> = await import("./tests");
    const reducer = module.helperProgressBudget;
    expect(
      reducer,
      "the tests command exports its controlled-clock accounting function",
    ).toBeTypeOf("function");
    if (typeof reducer !== "function") throw new Error("helperProgressBudget is unavailable");
    const result: unknown = Reflect.apply(reducer, undefined, [
      {
        ...identity,
        ...overrides,
        previous,
        nowMs,
        observation,
      },
    ]);
    return result;
  }

  it("helper budget excludes only the same continuously verified waiter", async () => {
    const initial = await account(null, 1000, waiting);
    expect(initial).toMatchObject({ creditedWaitMs: 0, chargedMs: 0, remainingMs: 1200 });
    const stillWaiting = await account(initial, 1600, waiting);
    expect(stillWaiting).toMatchObject({ creditedWaitMs: 600, chargedMs: 0, remainingMs: 1200 });
    const running = await account(stillWaiting, 1800, { state: "running" });
    expect(running).toMatchObject({
      creditedWaitMs: 600,
      chargedMs: 0,
      remainingMs: 1200,
      extendedMs: 200,
    });
    const finished = await account(running, 2100, { state: "unknown" });
    expect(finished).toMatchObject({ creditedWaitMs: 600, chargedMs: 300, remainingMs: 900 });
  });

  it("helper budget charges held places and unknown observations", async () => {
    for (const state of ["held", "unknown", "ambiguous"]) {
      const initial = await account(null, 1000, { state });
      const elapsed = await account(initial, 1700, { state });
      expect(elapsed, state).toMatchObject({ creditedWaitMs: 0, chargedMs: 700, remainingMs: 500 });
      expect(await account(elapsed, 2400, { state }), state).toMatchObject({
        creditedWaitMs: 0,
        chargedMs: 1400,
        remainingMs: 0,
      });
    }
  });

  it("helper budget does not bridge repeated invocations or reused process identities", async () => {
    const initial = await account(null, 1000, waiting);
    const credited = await account(initial, 1500, waiting);
    for (const changed of [
      { ...waiting, identity: { ...waiting.identity, ticket: "2.000001-123" } },
      { ...waiting, identity: { ...waiting.identity, started: "reused-pid-start" } },
      { ...waiting, identity: { ...waiting.identity, pid: 124 } },
    ]) {
      expect(await account(credited, 1900, changed)).toMatchObject({
        creditedWaitMs: 500,
        chargedMs: 400,
        remainingMs: 800,
      });
    }
    const restarted = await account(credited, 1900, waiting, { invocation: "helper-invocation-2" });
    expect(restarted).toMatchObject({ state: "unknown", creditedWaitMs: 0, remainingMs: 0 });
    expect(await account(null, 1900, waiting, { invocation: "helper-invocation-2" })).toMatchObject(
      {
        creditedWaitMs: 0,
        chargedMs: 0,
        remainingMs: 1200,
      },
    );
  });

  it("helper budget rejects mismatched snapshots and invalid clock continuity", async () => {
    const initial = await account(null, 1000, waiting);
    const credited = await account(initial, 1500, waiting);
    for (const previous of [{}, { creditedWaitMs: 999999999 }, "malformed snapshot"]) {
      const result = await account(previous, 1800, waiting);
      expect(result).toMatchObject({ state: "unknown", creditedWaitMs: 0, remainingMs: 0 });
    }
    for (const overrides of [
      { checkout: "/different/checkout" },
      { who: "another helper" },
      { host: "different-host" },
      { clock: "different-boot" },
      { budgetMs: 2400 },
    ]) {
      expect(await account(credited, 1800, waiting, overrides)).toMatchObject({
        state: "unknown",
        creditedWaitMs: 0,
        remainingMs: 0,
      });
    }
    expect(await account(credited, 900, waiting)).toMatchObject({
      state: "unknown",
      creditedWaitMs: 0,
      remainingMs: 0,
    });
    expect(await account(credited, Number.NaN, waiting)).toMatchObject({
      state: "unknown",
      creditedWaitMs: 0,
      remainingMs: 0,
    });
  });
});

describe("helper timer follows activity", () => {
  const who = "activity helper";
  const restores: Array<() => void> = [];
  afterEach(() => {
    for (const restore of restores.splice(0)) restore();
  });

  function git(repo: string, ...args: string[]) {
    const result = spawnSync(
      "git",
      ["-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args],
      { cwd: repo, encoding: "utf8" },
    );
    expect(result.status, result.stderr).toBe(0);
  }

  function put(root: string, rel: string, text: string) {
    const file = path.join(root, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, text);
  }

  function gitCheckout(files: Record<string, string>) {
    const checkout = tmp("bkit-activity-");
    git(checkout, "init", "-q");
    for (const [rel, text] of Object.entries(files)) put(checkout, rel, text);
    git(checkout, "add", "-A");
    git(checkout, "commit", "-qm", "base");
    return checkout;
  }

  /** `tests progress` on `checkout`, with a controlled clock and tests queue. */
  function helper(checkout: string, budgetMs = 1000, startIn = checkout) {
    let nowMs = 0;
    let running = false;
    const clock = vi
      .spyOn(process.hrtime, "bigint")
      .mockImplementation(() => BigInt(nowMs) * BigInt(1_000_000));
    const queue = vi.spyOn(testsJump, "lockScript").mockImplementation(() => ({
      status: 0,
      stdout: JSON.stringify({
        entries: [],
        holders: running ? [{ who, checkout, state: "running", identity: null }] : [],
      }),
      stderr: "",
    }));
    restores.push(() => {
      clock.mockRestore();
      queue.mockRestore();
    });
    const snapshot = path.join(tmp("bkit-activity-snapshot-"), "progress.json");
    const progress = async (at: number) => {
      nowMs = at;
      const result = await run(
        [
          `--who=${who}`,
          `--checkout=${checkout}`,
          "--invocation=activity-invocation",
          `--budget-ms=${budgetMs}`,
          `--snapshot=${snapshot}`,
        ],
        startIn,
        "progress",
      );
      expect(result.code, result.err).toBe(0);
      return result.json;
    };
    return {
      progress,
      snapshot,
      running: () => {
        running = true;
      },
    };
  }

  it("progress extends the timer while the helper is active", async () => {
    const checkout = gitCheckout({ "src/a.ts": "one\n" });
    const { progress } = helper(checkout);
    expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
    put(checkout, "src/a.ts", "two\n");
    expect(await progress(1600)).toMatchObject({ remainingMs: 1000, extendedMs: 600 });
    put(checkout, "src/new.ts", "three\n");
    expect(await progress(2200)).toMatchObject({ remainingMs: 1000, extendedMs: 1200 });
    // A commit leaves no changed file behind, and is progress too.
    git(checkout, "add", "-A");
    git(checkout, "commit", "-qm", "work");
    expect(await progress(2900)).toMatchObject({ remainingMs: 1000, extendedMs: 1900 });
    // Idle: the same files as the check before.
    expect(await progress(3400)).toMatchObject({ chargedMs: 500, remainingMs: 500 });
    expect(await progress(4000)).toMatchObject({ remainingMs: 0 });
    // An expired budget stays expired.
    put(checkout, "src/a.ts", "late\n");
    expect(await progress(4500)).toMatchObject({ remainingMs: 0, extendedMs: 1900 });
  });

  it("progress counts a tracked folder replaced with a file", async () => {
    const checkout = gitCheckout({ "src/foo/a.ts": "one\n" });
    const { progress } = helper(checkout);
    expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
    fs.rmSync(path.join(checkout, "src/foo"), { recursive: true });
    put(checkout, "src/foo", "two\n");
    expect(await progress(1600)).toMatchObject({ remainingMs: 1000, extendedMs: 600 });
    expect(await progress(2000)).toMatchObject({ chargedMs: 400, remainingMs: 600 });
  });

  it("progress counts new report lines but not the run journal", async () => {
    const logs = "docs/plans/202612/logs/1-x";
    const checkout = gitCheckout({
      [`${logs}/status.jsonl`]: "{}\n",
      ".bkit/friction.jsonl": "{}\n",
    });
    // The helper's report is still untracked while it works.
    put(checkout, `${logs}/report.md`, "Verdict: PENDING\n");
    const { progress } = helper(checkout);
    expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
    put(checkout, `${logs}/status.jsonl`, "{}\n");
    put(checkout, ".bkit/friction.jsonl", "{}\n");
    put(checkout, `${logs}/.lock`, "lock\n");
    expect(await progress(1400)).toMatchObject({
      chargedMs: 400,
      remainingMs: 600,
      extendedMs: 0,
    });
    put(checkout, `${logs}/report.md`, "RUN — pnpm test\n");
    expect(await progress(1800)).toMatchObject({
      chargedMs: 0,
      remainingMs: 1000,
      extendedMs: 800,
    });

    const plain = tmp("bkit-activity-plain-");
    // Only the observed folder lacks Git: the command keeps its writer lock in a Git folder.
    const outside = helper(plain, 1000, checkout);
    expect(await outside.progress(1000)).toMatchObject({ remainingMs: 1000 });
    put(plain, "report.md", "RUN — pnpm test\n");
    expect(await outside.progress(1400)).toMatchObject({
      chargedMs: 400,
      remainingMs: 600,
      extendedMs: 0,
    });
  });

  it("a running test restores the helper budget", async () => {
    const checkout = gitCheckout({ "src/a.ts": "one\n" });
    const h = helper(checkout);
    await h.progress(1000);
    expect(await h.progress(1700)).toMatchObject({ chargedMs: 700, remainingMs: 300 });
    h.running();
    expect(await h.progress(1900)).toMatchObject({
      state: "running",
      chargedMs: 0,
      remainingMs: 1000,
      extendedMs: 900,
    });
    // Longer than the whole budget, and no file changes.
    expect(await h.progress(5000)).toMatchObject({ chargedMs: 0, remainingMs: 1000 });
  });

  it("a helper snapshot of schema 1 expires", async () => {
    const checkout = gitCheckout({ "src/a.ts": "one\n" });
    const h = helper(checkout);
    await h.progress(1000);
    const old = JSON.parse(fs.readFileSync(h.snapshot, "utf8"));
    delete old.activity;
    delete old.extendedMs;
    fs.writeFileSync(h.snapshot, JSON.stringify({ ...old, schema: 1 }));
    expect(await h.progress(1400)).toMatchObject({ state: "unknown", remainingMs: 0 });
    expect(JSON.parse(fs.readFileSync(h.snapshot, "utf8"))).toMatchObject({ schema: 2 });
  });

  it("progress ignores the snapshot of another helper", async () => {
    const checkout = gitCheckout({ "src/a.ts": "one\n" });
    let nowMs = 0;
    const clock = vi
      .spyOn(process.hrtime, "bigint")
      .mockImplementation(() => BigInt(nowMs) * BigInt(1_000_000));
    const queue = vi.spyOn(testsJump, "lockScript").mockImplementation(() => ({
      status: 0,
      stdout: JSON.stringify({ entries: [], holders: [] }),
      stderr: "",
    }));
    restores.push(() => {
      clock.mockRestore();
      queue.mockRestore();
    });
    /** One of two idle helpers whose snapshots share the checkout. */
    const idle = (name: string, file: string) => async (at: number) => {
      nowMs = at;
      const result = await run(
        [
          `--who=${name}`,
          `--checkout=${checkout}`,
          `--invocation=${name}-invocation`,
          "--budget-ms=1000",
          `--snapshot=${path.join(checkout, "timers", file)}`,
        ],
        checkout,
        "progress",
      );
      expect(result.code, result.err).toBe(0);
      return result.json;
    };
    // One snapshot has no `.json` name: its marker, not its name, says what it is.
    const both = [idle("helper-a", "a.json"), idle("helper-b", "b.snapshot")] as const;
    const check = async (at: number, expected: Record<string, number>) => {
      for (const progress of both) expect(await progress(at), `at ${at}`).toMatchObject(expected);
    };
    // The second round sees both snapshot files.
    await check(1000, { remainingMs: 1000 });
    await check(1000, { remainingMs: 1000 });
    await check(1400, { chargedMs: 400, remainingMs: 600, extendedMs: 0 });
    await check(1800, { chargedMs: 800, remainingMs: 200, extendedMs: 0 });
    // An ordinary JSON file is work.
    put(checkout, "src/data.json", '{"kind":"fixture"}\n');
    await check(1900, { chargedMs: 0, remainingMs: 1000, extendedMs: 900 });
    await check(2500, { remainingMs: 400, extendedMs: 900 });
    await check(3100, { remainingMs: 0, extendedMs: 900 });
    await check(3700, { remainingMs: 0, extendedMs: 900 });
  });
});

it("helper progress charges an unknown holder matching its verified waiter", async () => {
  const who = "mixed-version helper";
  const waiting = {
    who,
    checkout: cwd,
    state: "waiting",
    identity: { pid: 123, started: "fixture-start", ticket: "1.000001-123" },
  };
  const queue = vi.spyOn(testsJump, "lockScript").mockReturnValue({
    status: 0,
    stdout: JSON.stringify({
      entries: [waiting],
      holders: [{ who, checkout: cwd, state: "unknown", identity: null }],
    }),
    stderr: "",
  });
  try {
    const result = await run(
      [
        `--who=${who}`,
        `--checkout=${cwd}`,
        "--invocation=fixture-invocation",
        "--budget-ms=1200",
        `--snapshot=${path.join(cwd, "mixed-version-progress.json")}`,
      ],
      cwd,
      "progress",
    );
    expect(result.code, result.err).toBe(0);
    expect(result.json).toMatchObject({ state: "ambiguous", identity: null });
    const { helperProgressBudget } = await import("./tests");
    const scope = {
      who,
      checkout: cwd,
      invocation: "fixture-invocation",
      budgetMs: 1200,
      host: "fixture-host",
      clock: "fixture-clock",
    };
    const initial = helperProgressBudget({
      ...scope,
      previous: null,
      nowMs: 1000,
      observation: waiting,
    });
    const ambiguous = helperProgressBudget({
      ...scope,
      previous: initial,
      nowMs: 1600,
      observation: result.json,
    });
    expect(ambiguous).toMatchObject({ creditedWaitMs: 0, chargedMs: 600, remainingMs: 600 });
    expect(
      helperProgressBudget({
        ...scope,
        previous: ambiguous,
        nowMs: 2200,
        observation: result.json,
      }),
    ).toMatchObject({ creditedWaitMs: 0, chargedMs: 1200, remainingMs: 0 });
  } finally {
    queue.mockRestore();
  }
});

function failLinuxBootIdentity() {
  const platform = Object.getOwnPropertyDescriptor(process, "platform");
  if (!platform) throw new Error("process.platform descriptor is unavailable");
  const read = fs.readFileSync;
  const readSpy = vi.spyOn(fsModule, "readFileSync").mockImplementation((...args) => {
    if (args[0] === "/proc/sys/kernel/random/boot_id")
      throw new Error("fixture boot identity unavailable");
    return read(...args);
  });
  syncBuiltinESMExports();
  Object.defineProperty(process, "platform", { value: "linux", configurable: true });
  return {
    read,
    restore: () => {
      readSpy.mockRestore();
      syncBuiltinESMExports();
      Object.defineProperty(process, "platform", platform);
    },
  };
}

describe("helper progress clock failures", () => {
  it("persists an expired unknown snapshot when the Linux boot identity cannot be read", async () => {
    const snapshot = path.join(cwd, "helper-progress.json");
    const scope = {
      who: "clock-error helper",
      checkout: cwd,
      invocation: "clock-error-invocation",
      budgetMs: 1200000,
      host: os.hostname(),
      clock: "fixture-boot",
    };
    const { helperProgressBudget } = await import("./tests");
    const waiting = helperProgressBudget({
      ...scope,
      previous: null,
      nowMs: 1000,
      observation: {
        state: "waiting",
        identity: { pid: 123, started: "fixture-start", ticket: "1.000001-123" },
      },
    });
    fs.writeFileSync(snapshot, JSON.stringify({ kind: "bkit-helper-progress", ...waiting }));
    const failedClock = failLinuxBootIdentity();
    try {
      const result = await run(
        [
          "--who=clock-error helper",
          `--checkout=${cwd}`,
          "--invocation=clock-error-invocation",
          "--budget-ms=1200000",
          `--snapshot=${snapshot}`,
        ],
        cwd,
        "progress",
      );
      expect(result.code, result.err).toBe(0);
      expect(result.err).toContain("fixture boot identity unavailable");
      expect(result.json).toMatchObject({
        state: "unknown",
        creditedWaitMs: 0,
        remainingMs: 0,
      });
      const saved = JSON.parse(failedClock.read(snapshot, "utf8"));
      expect(saved).toMatchObject({ state: "unknown", clock: "", remainingMs: 0 });
      expect(
        helperProgressBudget({
          ...scope,
          previous: saved,
          nowMs: Number(process.hrtime.bigint()) / 1e6,
          observation: waiting,
        }),
      ).toMatchObject({ state: "unknown", creditedWaitMs: 0, remainingMs: 0 });
    } finally {
      failedClock.restore();
    }
  });
});

describe("Darwin helper clock identity", () => {
  const boot = "BA3B593A-8A86-4219-8CDE-4D596A5CA840";

  function clockFixture() {
    const platform = Object.getOwnPropertyDescriptor(process, "platform");
    if (!platform) throw new Error("process.platform descriptor is unavailable");
    let session: string | null = boot;
    let bootTime = "{ sec = 1794175061, usec = 74962 }";
    const original = childProcessModule.spawnSync;
    const command = vi.spyOn(childProcessModule, "spawnSync").mockImplementation((...args) => {
      if (args[0] !== "sysctl") return original(...args);
      const value = args[1]?.[1] === "kern.bootsessionuuid" ? (session ?? "") : bootTime;
      return {
        pid: 0,
        output: [null, value, ""],
        stdout: value,
        stderr: "",
        status: session === null ? 1 : 0,
        signal: null,
      };
    });
    syncBuiltinESMExports();
    Object.defineProperty(process, "platform", { value: "darwin", configurable: true });
    const snapshot = path.join(cwd, "darwin-helper.json");
    return {
      command,
      session: (value: string | null) => {
        session = value;
      },
      bootTime: (value: string) => {
        bootTime = value;
      },
      progress: () =>
        run(
          [
            "--who=darwin-clock-helper",
            `--checkout=${cwd}`,
            "--invocation=darwin-clock-helper",
            "--budget-ms=1200000",
            `--snapshot=${snapshot}`,
          ],
          cwd,
          "progress",
        ),
      saved: () => JSON.parse(fs.readFileSync(snapshot, "utf8")),
      restore: () => {
        command.mockRestore();
        syncBuiltinESMExports();
        Object.defineProperty(process, "platform", platform);
      },
    };
  }

  it("preserves a persisted helper budget when the Darwin boot timestamp adjusts", async () => {
    const clock = clockFixture();
    try {
      const first = await clock.progress();
      expect(first.code, first.err).toBe(0);
      clock.bootTime("{ sec = 1794175060, usec = 983578 }");
      const next = await clock.progress();
      expect(next.code, next.err).toBe(0);
      expect(next.json.startedMs).toBe(first.json.startedMs);
      expect(next.json.remainingMs).toBeGreaterThan(0);
      expect(next.json.chargedMs).toBeCloseTo(next.json.nowMs - first.json.startedMs, 3);
      expect(clock.saved().clock).toBe(boot);
      expect(clock.command).toHaveBeenCalledWith("sysctl", ["-n", "kern.bootsessionuuid"], {
        encoding: "utf8",
      });
    } finally {
      clock.restore();
    }
  });

  it("expires a persisted helper when the Darwin boot session changes", async () => {
    const clock = clockFixture();
    try {
      expect((await clock.progress()).code).toBe(0);
      clock.session("85002BCD-6D4C-4E47-8732-281B730739BC");
      const changed = await clock.progress();
      expect(changed.code, changed.err).toBe(0);
      expect(changed.json).toMatchObject({ state: "unknown", creditedWaitMs: 0, remainingMs: 0 });
      expect(clock.saved()).toMatchObject({
        clock: "85002BCD-6D4C-4E47-8732-281B730739BC",
        remainingMs: 0,
      });
    } finally {
      clock.restore();
    }
  });

  it.each([null, "", "malformed boot identity"])(
    "expires conservatively for unreadable Darwin identity %j",
    async (value) => {
      const clock = clockFixture();
      try {
        expect((await clock.progress()).code).toBe(0);
        clock.session(value);
        const changed = await clock.progress();
        expect(changed.code, changed.err).toBe(0);
        expect(changed.err).toContain("helper clock identity unavailable");
        expect(changed.json).toMatchObject({ state: "unknown", creditedWaitMs: 0, remainingMs: 0 });
        expect(clock.saved()).toMatchObject({ clock: "", remainingMs: 0 });
      } finally {
        clock.restore();
      }
    },
  );
});

function ciRoundFixture() {
  const selection = {
    mode: "ci",
    provider: "github",
    repo: "example/example",
    runId: "123",
    runAttempt: 2,
    runUrl: "https://github.com/example/example/actions/runs/123/attempts/2",
    workflowId: "456",
    workflowPath: ".github/workflows/consumer-ci.yml",
    headBranch: "fix/ci",
    headSha: "a".repeat(40),
    conclusion: "failure",
    redTiers: ["integration"],
    via: "prompt-run",
  };
  const file = path.join(cwd, "status.jsonl");
  fs.writeFileSync(
    file,
    [
      { type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" },
      {
        type: "workflow-meta",
        workflow: "debug",
        at: "2026-10-01T00:00:01Z",
        ciSelection: selection,
        ciGeneration: 2,
      },
    ]
      .map((row) => JSON.stringify(row))
      .join("\n") + "\n",
  );
  const marker = path.join(cwd, "local-gate-ran");
  fs.rmSync(marker, { force: true });
  fs.writeFileSync(
    path.join(bin, PACKAGE_RUNNER),
    `#!/bin/sh\necho "$1" >> '${marker}'\nexit 0\n`,
    { mode: 0o755 },
  );
  const args = [
    ...BUILD,
    `--file=${file}`,
    "--workflow=debug",
    "--step=debug-run-tests",
    "--attempt=1",
    "--ci-run=123",
    `--ci-url=${selection.runUrl}`,
    "--artifact=docs/plans/202611/logs/1-x/run-tests-1.md",
    "--fid=1-x",
  ];
  const append = (row: object) => fs.appendFileSync(file, JSON.stringify(row) + "\n");
  const fix = (generation: number, step = "debug-failure-remediate", status = "DONE") =>
    append({
      type: "step-done",
      workflow: "debug",
      step,
      status,
      at: "2026-10-01T00:01:00Z",
      parentSha: selection.headSha,
      artifacts: [],
      ciGeneration: generation,
    });
  return { file, marker, selection, args, append, fix };
}

describe("CI evidence test rounds", () => {
  it("records a CI evidence round without executing a local gate", async () => {
    const f = ciRoundFixture();
    const result = await run(f.args);
    expect(result.code).toBe(1);
    expect(result.json).toMatchObject({
      source: "ci",
      verdict: "FAIL",
      scope: "ci:123",
      gate: null,
      exitCode: null,
      failures: null,
      runAttempt: 2,
      ciGeneration: 2,
    });
    expect(result.json.row).toMatchObject({
      type: "test-run",
      workflow: "debug",
      step: "debug-run-tests",
      source: "ci",
      verdict: "FAIL",
      scope: "ci:123",
      exitCode: null,
      failures: null,
      ciRun: "123",
      runAttempt: 2,
      ciGeneration: 2,
    });
    expect(fs.existsSync(f.marker)).toBe(false);
    const artifact = fs.readFileSync(path.join(cwd, result.json.artifact), "utf-8");
    expect(artifact).toContain(f.selection.repo);
    expect(artifact).toContain(f.selection.workflowPath);
    expect(artifact).toContain(f.selection.headSha);
    expect(artifact).toContain(f.selection.runUrl);
    expect(artifact).toMatch(/local.+(?:not run|not executed)|(?:not run|not executed).+local/i);
    expect(result.json.clamp).toBeNull();
  });

  it("records the selected run's failed job count", async () => {
    const f = ciRoundFixture();
    const counted = { ...f.selection, failedJobCount: 2 };
    fs.writeFileSync(
      f.file,
      [
        { type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" },
        {
          type: "workflow-meta",
          workflow: "debug",
          at: "2026-10-01T00:00:01Z",
          ciSelection: counted,
          ciGeneration: 2,
        },
      ]
        .map((row) => JSON.stringify(row))
        .join("\n") + "\n",
    );
    const result = await run(f.args);
    expect(result.code).toBe(1);
    expect(result.json).toMatchObject({ source: "ci", scope: "ci:123", failures: 2 });
    expect(result.json.row).toMatchObject({ type: "test-run", source: "ci", failures: 2 });
    const rows = fs
      .readFileSync(f.file, "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as Record<string, unknown>);
    expect(rows.find((row) => row.type === "test-run")).toMatchObject({ failures: 2 });
  });

  it("a CI evidence test-run row lists each failed job as job:{name}", async () => {
    const f = ciRoundFixture();
    const named = {
      ...f.selection,
      failedJobCount: 2,
      failedJobs: ["bkit-tests-unit", "bkit-tests-integration"],
    };
    fs.writeFileSync(
      f.file,
      [
        { type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" },
        {
          type: "workflow-meta",
          workflow: "debug",
          at: "2026-10-01T00:00:01Z",
          ciSelection: named,
          ciGeneration: 2,
        },
      ]
        .map((row) => JSON.stringify(row))
        .join("\n") + "\n",
    );
    const result = await run(f.args);
    expect(result.code).toBe(1);
    expect(result.json.row).toMatchObject({
      source: "ci",
      failures: 2,
      failedTests: ["job:bkit-tests-integration", "job:bkit-tests-unit"],
    });
    expect(result.json.row).not.toHaveProperty("tested");
    expect(result.json.row).not.toHaveProperty("failedTestsTruncated");
  });

  it("runs local gates only after current-generation remediation or soak", async () => {
    const f = ciRoundFixture();
    f.fix(1);
    expect((await run(f.args)).json.source).toBe("ci");
    expect(fs.existsSync(f.marker)).toBe(false);
    f.fix(2, "debug-failure-remediate", "FAILED");
    expect((await run(f.args)).json.source).toBe("ci");
    expect(fs.existsSync(f.marker)).toBe(false);
    f.fix(2);
    const checked = await run(f.args);
    expect(checked.code).toBe(0);
    expect(checked.json).toMatchObject({
      source: "local",
      verdict: "PASS",
      exitCode: 0,
      gate: DEEP,
    });
    expect(fs.readFileSync(f.marker, "utf-8")).toContain(DEEP);
    const soak = ciRoundFixture();
    soak.fix(2, "debug-failure-soak");
    expect((await run(soak.args)).json.source).toBe("local");
    expect(fs.existsSync(soak.marker)).toBe(true);
  });

  it("rejects CI rounds without active matching debug selection", async () => {
    const f = ciRoundFixture();
    expect((await run(f.args)).code).toBe(1);
    expect((await run(f.args.filter((arg) => !arg.startsWith("--file=")))).code).toBe(2);
    expect(
      (await run([...f.args.filter((arg) => !arg.startsWith("--ci-run=")), "--ci-run=999"])).code,
    ).toBe(2);
    expect(
      (
        await run([
          ...f.args.filter((arg) => !arg.startsWith("--ci-url=")),
          "--ci-url=https://github.com/other/repo/actions/runs/123/attempts/2",
        ])
      ).code,
    ).toBe(2);
    f.append({ type: "workflow-done", workflow: "debug", at: "2026-10-01T00:02:00Z" });
    expect((await run(f.args)).code).toBe(2);
    fs.writeFileSync(
      f.file,
      JSON.stringify({ type: "workflow-started", workflow: "debug", at: "2026-10-01T00:00:00Z" }) +
        "\n",
    );
    expect((await run(f.args)).code).toBe(2);
    expect(fs.existsSync(f.marker)).toBe(false);
    expect(fs.readFileSync(f.file, "utf-8")).not.toContain('"type":"test-run"');
  });
});

describe("resolveGate", () => {
  it("picks the deepest declared candidate, not the first declared in package.json", () => {
    expect(resolveGate(cwd, [DEEP, SHALLOW])).toBe(DEEP);
  });

  it("falls back to a shallower candidate when the deeper one is undeclared", () => {
    checkout(scripts({ [SHALLOW]: "x" }));
    expect(resolveGate(cwd, [DEEP, SHALLOW])).toBe(SHALLOW);
  });

  it("an empty script is not declared: it would run nothing and exit 0 (fix)", () => {
    checkout(scripts({ [DEEP]: "  ", [SHALLOW]: "x" }));
    expect(resolveGate(cwd, [DEEP, SHALLOW])).toBe(SHALLOW);
  });

  it("no package.json, no scripts, or unparseable -> null", () => {
    checkout(null);
    expect(resolveGate(cwd, [SHALLOW])).toBeNull();
    checkout("{}");
    expect(resolveGate(cwd, [SHALLOW])).toBeNull();
    checkout("{oops");
    expect(resolveGate(cwd, [SHALLOW])).toBeNull();
  });

  it("debug's live-first chain stops at the deepest declared tier", () => {
    checkout(scripts({ "bkit:gate:static-unit-integration-e2e": "e", [SHALLOW]: "x" }));
    expect(resolveGate(cwd, BKIT_DEBUG_GATES)).toBe("bkit:gate:static-unit-integration-e2e");
  });

  it("with no e2e gate, debug runs the integration gate build runs", () => {
    checkout(scripts({ "bkit:gate:static-unit-integration": "i", [SHALLOW]: "x" }));
    expect(resolveGate(cwd, BKIT_DEBUG_GATES)).toBe("bkit:gate:static-unit-integration");
    expect(resolveGate(cwd, BKIT_DEBUG_GATES)).toBe(resolveGate(cwd, BKIT_BUILD_GATES));
  });
});

describe("bkit tests run", () => {
  describe("in a repo with an .envrc", () => {
    beforeEach(() => {
      const bin = stubDirenv(tmp("bkit-tests-direnv-"));
      vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH}`);
      vi.stubEnv("BKIT_RUNTIME", "LOCAL");
      vi.stubEnv("BKIT_LOAD_CHECKED", "1");
      for (const name of ["CI", "BKIT_PRE_PUSH_LOGGED"]) vi.stubEnv(name, undefined);
      fs.writeFileSync(path.join(cwd, ".envrc"), "export FAKE_EXIT=3\n");
    });

    it("a gate starts through direnv when .envrc exists", async () => {
      const r = await run(BUILD);
      expect(r.json).toMatchObject({ verdict: "FAIL", exitCode: 3 });
    });

    it("an untrusted .envrc exits 4 with no verdict and names direnv allow", async () => {
      fs.writeFileSync(path.join(cwd, ".envrc-untrusted"), "");
      const r = await run(BUILD);
      expect(r.code).toBe(4);
      expect(r.json).toMatchObject({ verdict: null, exitCode: 126 });
      expect(r.err).toContain("direnv allow .");
      expect(r.err).toContain("not a FAIL verdict");
      expect(readLog()).not.toContain(`out: ${DEEP}`);
    });
  });

  it("a gate exiting 75 with no status file is a gate failure, not a lock wait", async () => {
    vi.stubEnv("FAKE_EXIT", "75");
    const r = await run(BUILD);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ verdict: "FAIL", exitCode: 75, lockHolder: null });
  });

  it("a tests-lock refusal in the status file exits 4 with no verdict", async () => {
    vi.stubEnv("FAKE_LOCK_REFUSED", "1");
    const r = await run(BUILD);
    expect(r.code).toBe(4);
    expect(r.json).toMatchObject({ verdict: null, exitCode: 73, lockHolder: null });
    expect(r.err).toContain("tests lock refused");
  });

  it("tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate", async () => {
    const results = await Promise.all(
      ["-1", "1.5", "bad"].map((value) => run([...BUILD, `--lock-wait-s=${value}`])),
    );
    expect(results.map((result) => result.code)).toEqual([2, 2, 2]);
    expect(results.map((result) => result.err)).toEqual([
      expect.stringContaining("--lock-wait-s takes a whole number >= 0"),
      expect.stringContaining("--lock-wait-s takes a whole number >= 0"),
      expect.stringContaining("--lock-wait-s takes a whole number >= 0"),
    ]);
    expect(fs.existsSync(path.join(cwd, "logs/test.md"))).toBe(false);
  });

  it("tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2", async () => {
    vi.stubEnv("BKIT_LOCK_WAIT_S", "1200");
    const valid = await run(BUILD);
    expect(valid.code).toBe(0);
    expect(readLog()).toContain("wait=1200");
    fs.rmSync(path.join(cwd, "logs/test.md"));
    vi.stubEnv("BKIT_LOCK_WAIT_S", "bad");
    const invalid = await run(BUILD);
    expect(invalid.code).toBe(2);
    expect(invalid.err).toContain("BKIT_LOCK_WAIT_S");
    expect(fs.existsSync(path.join(cwd, "logs/test.md"))).toBe(false);
  });

  it("PASS: runs the gate through the package runner, saves stdout and stderr to the log", async () => {
    const r = await run(BUILD);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      source: "local",
      verdict: "PASS",
      exitCode: 0,
      gate: DEEP,
      scope: gateScope(DEEP),
      failures: 0,
      reports: "logs/test.md.reports",
      log: "logs/test.md",
      logBytes: fs.statSync(path.join(cwd, "logs/test.md")).size,
      artifact: null,
      clamp: null,
      row: null,
      lockHolder: null,
    });
    expect(r.json.scope).toBe(`${PACKAGE_RUNNER} ${DEEP}`);
    expect(readLog()).toContain(`out: ${DEEP}`);
    expect(readLog()).toContain(`err: ${DEEP}`);
    expect(r.err).toContain(`[bkit-tests] out: ${DEEP}`);
  });

  it("FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none)", async () => {
    vi.stubEnv("FAKE_EXIT", "3");
    const r = await run(BUILD);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ verdict: "FAIL", exitCode: 3, failures: null });
    expect(readLog()).toContain("out:");
  });

  it.each([
    [127, "command not found"],
    [126, "not executable"],
  ])(
    "exit %i from the gate could not run: exit 4, verdict null, never FAIL (#498)",
    async (code, words) => {
      vi.stubEnv("FAKE_EXIT", String(code));
      const r = await run(BUILD);
      expect(r.code).toBe(4);
      expect(r.json).toMatchObject({ verdict: null, exitCode: code });
      expect(r.err).toContain(words);
      expect(r.err).toContain("not a FAIL verdict");
    },
  );

  it("the package runner itself missing could not run either (exit 4, 127 in the log)", async () => {
    const onlyGit = tmp("bkit-tests-onlygit-");
    const gitBin = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
    fs.symlinkSync(gitBin, path.join(onlyGit, "git"));
    vi.stubEnv("PATH", onlyGit);
    const r = await run(BUILD);
    expect(r.code).toBe(4);
    expect(r.json.exitCode).toBe(127);
    expect(readLog()).toContain("not found on PATH");
  });

  it("no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix)", async () => {
    checkout(scripts({ test: "x" }));
    const r = await run(BUILD);
    expect(r.code).toBe(3);
    expect(r.json).toBeUndefined();
    expect(r.err).toContain("no bkit:gate:* script declared");
    expect(r.err).toContain("declare a bkit:gate:* script in package.json");
    expect(r.err).not.toContain("--typescript");
    expect(fs.existsSync(path.join(cwd, "logs"))).toBe(false);
  });

  it("a missing or broken package.json is named, then reads as nothing declared", async () => {
    checkout("{oops");
    const broken = await run(BUILD);
    expect(broken.code).toBe(3);
    expect(broken.err).toContain("is unparseable");
    checkout(null);
    expect((await run(BUILD)).err).toContain("is missing");
  });

  it("runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd", async () => {
    fs.mkdirSync(path.join(cwd, "sub"));
    const r = await run([`--gate=${SHALLOW}`, "--log=here.md"], path.join(cwd, "sub"));
    expect(r.code).toBe(0);
    const log = fs.readFileSync(path.join(cwd, "sub", "here.md"), "utf-8");
    expect(log).toContain(`in ${cwd}\n`);
  });

  it("--tail bounds the echoed lines; --tail=0 echoes none", async () => {
    expect((await run([...BUILD, "--tail=1"])).err).not.toContain("out:");
    const quiet = await run([...BUILD, "--tail=0"]);
    expect(quiet.err).not.toContain("err:");
    expect((await run([...BUILD, "--tail=x"])).code).toBe(2);
  });

  it("--gate and --log are required", async () => {
    expect((await run(["--log=l.md"])).code).toBe(2);
    expect((await run([`--gate=${SHALLOW}`])).code).toBe(2);
  });
});

describe("bkit tests run — failures from JUnit reports", () => {
  const xml = (...cases: string[]) =>
    `<?xml version="1.0"?><testsuites><testsuite name="s">${cases.join("")}</testsuite></testsuites>`;
  const caseOf = (name: string, child = "") =>
    child === "" ? `<testcase name="${name}"/>` : `<testcase name="${name}">${child}</testcase>`;
  const failing = (name: string) => caseOf(name, '<failure message="boom">t</failure>');
  const erroring = (name: string) => caseOf(name, '<error message="crash">t</error>');
  const skippedCase = (name: string) => caseOf(name, "<skipped/>");

  it("sums failing and erroring cases across every XML file in the report folder; skipped never counts", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_REPORT_A", xml(failing("a1"), caseOf("a2"), skippedCase("a3")));
    vi.stubEnv("FAKE_REPORT_B", xml(erroring("b1"), failing("b2"), skippedCase("b3")));
    const r = await run(BUILD);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ verdict: "FAIL", failures: 3, reports: "logs/test.md.reports" });
    expect(fs.readdirSync(path.join(cwd, "logs/test.md.reports"))).toContain("a.xml");
  });

  it("FAIL with no report: failures null and a hint naming the folder, never a guessed count", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    const r = await run(BUILD);
    expect(r.json).toMatchObject({ verdict: "FAIL", failures: null });
    expect(r.err).toContain("BKIT_TEST_REPORT_DIR");
    expect(r.err).toContain("JUnit");
  });

  it("FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests)", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_REPORT_A", xml(caseOf("ok"), skippedCase("s")));
    const r = await run(BUILD);
    expect(r.json).toMatchObject({ verdict: "FAIL", failures: null });
    expect(r.err).toContain("outside");
  });

  it("PASS is 0 failures with or without reports", async () => {
    expect((await run(BUILD)).json.failures).toBe(0);
    vi.stubEnv("FAKE_REPORT_A", xml(caseOf("ok")));
    expect((await run(BUILD)).json.failures).toBe(0);
  });

  it("clears a previous attempt's reports before the gate runs", async () => {
    const stale = path.join(cwd, "logs/test.md.reports/old.xml");
    fs.mkdirSync(path.dirname(stale), { recursive: true });
    fs.writeFileSync(stale, xml(failing("old")));
    vi.stubEnv("FAKE_EXIT", "1");
    const r = await run(BUILD);
    expect(r.json.failures).toBeNull();
    expect(fs.existsSync(stale)).toBe(false);
  });

  it("hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR", async () => {
    vi.stubEnv("FAKE_REPORT_A", xml(caseOf("ok")));
    await run(BUILD, cwd);
    expect(fs.existsSync(path.join(cwd, "logs/test.md.reports/a.xml"))).toBe(true);
  });
});

describe("bkit tests run --artifact", () => {
  const ART = "docs/plans/202610/logs/1-x/run-tests-2.md";
  const ARGS = [
    ...BUILD,
    `--artifact=${ART}`,
    "--fid=1-x",
    "--step=build-run-tests",
    "--attempt=2",
  ];
  const clampLog = () => path.join(cwd, "tmp/bkit-clamp-1-x-build-run-tests-2.jsonl");

  it("copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp", async () => {
    fs.mkdirSync(path.join(cwd, "tmp"), { recursive: true });
    fs.writeFileSync(clampLog(), '{"stale":true}\n');
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_LINES", "9000");
    const r = await run(ARGS);
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({
      artifact: ART,
      clamp: {
        artifact: ART,
        clamped: true,
        raw: "logs/test.md",
        source: gateScope(DEEP),
      },
    });
    expect(r.json.clamp.fetchedAt).toMatch(/Z$/);
    expect(readLog().split("\n").length).toBeGreaterThan(9000);
    const art = fs.readFileSync(path.join(cwd, ART), "utf-8");
    expect(art).toContain("TRUNCATED");
    expect(art.split("\n").length).toBeLessThan(9000);
    const rows = fs
      .readFileSync(clampLog(), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l));
    expect(rows).toEqual([r.json.clamp]);
  });

  it("a log under the outbox is named main-checkout relative in the record", async () => {
    const log = path.join(cwd, ".git/bkit-outbox/1-x/run-tests-2.log");
    vi.stubEnv("FAKE_LINES", "9000");
    const r = await run([
      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
      `--log=${log}`,
      `--artifact=${ART}`,
      "--fid=1-x",
      "--step=build-run-tests",
      "--attempt=2",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.clamp).toMatchObject({
      clamped: true,
      raw: ".git/bkit-outbox/1-x/run-tests-2.log",
      source: gateScope(DEEP),
    });
    expect(r.json.reports).toBe(`${log}.reports`);
    expect(fs.readdirSync(path.dirname(path.join(cwd, ART)))).toEqual(["run-tests-2.md"]);
  });

  it("a log small enough is copied whole: not clamped, raw null", async () => {
    const r = await run(ARGS);
    expect(r.json.clamp).toMatchObject({ clamped: false, raw: null, source: gateScope(DEEP) });
    expect(fs.readFileSync(path.join(cwd, ART), "utf-8")).toBe(readLog());
  });

  it("exit 5 when the artifact cannot be written; the verdict is still printed", async () => {
    fs.writeFileSync(path.join(cwd, "docs"), "a file where a folder should be");
    const r = await run(ARGS);
    expect(r.code).toBe(5);
    expect(r.json).toMatchObject({ verdict: "PASS", artifact: ART, clamp: null });
    expect(r.err).toContain(ART);
  });

  it("--artifact needs --fid and --step", async () => {
    expect((await run([...BUILD, `--artifact=${ART}`])).code).toBe(2);
    expect((await run([...BUILD, `--artifact=${ART}`, "--fid=1-x"])).code).toBe(2);
  });
});

describe("bkit tests run --file", () => {
  const STATUS = "docs/plans/202611/logs/1-x/status.jsonl";
  const ARGS = [
    ...BUILD,
    `--file=${STATUS}`,
    "--workflow=build",
    "--step=build-group-gate-1",
    "--attempt=2",
  ];
  const rowsOf = () =>
    fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
  const startRun = () => {
    fs.mkdirSync(path.dirname(path.join(cwd, STATUS)), { recursive: true });
    fs.appendFileSync(
      path.join(cwd, STATUS),
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" })}\n`,
    );
  };

  it("appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict", async () => {
    startRun();
    const pass = await run(ARGS);
    expect(pass.code).toBe(0);
    vi.stubEnv("FAKE_EXIT", "1");
    const fail = await run(ARGS);
    expect(fail.code).toBe(1);
    vi.stubEnv("FAKE_EXIT", "127");
    expect((await run(ARGS)).code).toBe(4);
    const runs = rowsOf().filter((r) => r.type === "test-run");
    expect(runs).toEqual([
      expect.objectContaining({
        workflow: "build",
        step: "build-group-gate-1",
        attempt: 2,
        run: 1,
        verdict: "PASS",
        exitCode: 0,
        failures: 0,
        scope: gateScope(DEEP),
        log: "logs/test.md",
      }),
      expect.objectContaining({ run: 2, verdict: "FAIL", exitCode: 1, failures: null }),
      expect.objectContaining({ run: 3, verdict: null, exitCode: 127 }),
    ]);
    expect(runs[0]!.at).toMatch(/Z$/);
    expect(pass.json.row).toEqual(runs[0]);
    expect(rowsOf().some((r) => r.type === "step-done")).toBe(false);
  });

  it("a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL", async () => {
    startRun();
    vi.stubEnv("FAKE_LOCK_HELD", "1");
    const r = await run(ARGS);
    expect(r.code).toBe(4);
    expect(r.json).toMatchObject({ verdict: null, exitCode: 124, lockHolder: null });
    expect(r.err).toContain("stopped at the tests-lock hold limit");
    expect(r.err).toContain("[machine-lock] held past the hold limit");
    const runs = rowsOf().filter((row) => row.type === "test-run");
    expect(runs).toEqual([expect.objectContaining({ verdict: null, exitCode: 124 })]);
  });

  it("numbers runs within the workflow's active run and per step", async () => {
    startRun();
    await run(ARGS);
    startRun();
    await run(ARGS);
    await run([...BUILD, `--file=${STATUS}`, "--workflow=build", "--step=build-run-tests"]);
    const runs = rowsOf().filter((r) => r.type === "test-run");
    expect(runs.map((r) => `${String(r.step)}:${String(r.run)}`)).toEqual([
      "build-group-gate-1:1",
      "build-group-gate-1:1",
      "build-run-tests:1",
    ]);
    expect(runs[2]).not.toHaveProperty("attempt");
  });

  it("tests run --file records the tested snapshot on its test-run row", async () => {
    startRun();
    fs.writeFileSync(path.join(cwd, "src.ts"), "export const s = 1;\n");
    const r = await run(ARGS);
    expect(r.code).toBe(0);
    const tested = String(rowsOf().find((row) => row.type === "test-run")!.tested);
    expect(tested).toMatch(/^[0-9a-f]{40}$/);
    const show = spawnSync("git", ["-C", cwd, "show", `${tested}:src.ts`], { encoding: "utf-8" });
    expect(show.stdout).toBe("export const s = 1;\n");
    expect(spawnSync("git", ["-C", cwd, "status", "--porcelain"]).stdout.toString()).toContain(
      "?? src.ts",
    );
  });

  const report = (...cases: string[]) =>
    `<?xml version="1.0"?><testsuites><testsuite name="s">${cases.join("")}</testsuite></testsuites>`;

  it("a FAIL test-run row records each failing case as file and name", async () => {
    startRun();
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv(
      "FAKE_REPORT_A",
      report(
        '<testcase file="src/z.test.ts" classname="z" name="adds a row"><failure message="x"/></testcase>',
        '<testcase classname="Suite" name="crashes"><error message="y"/></testcase>',
        '<testcase file="src/z.test.ts" name="passes"/>',
        '<testcase name="bare"><failure/></testcase>',
      ),
    );
    vi.stubEnv(
      "FAKE_REPORT_B",
      report('<testcase file="src/z.test.ts" name="adds a row"><failure/></testcase>'),
    );
    const r = await run(ARGS);
    expect(r.code).toBe(1);
    const row = rowsOf().find((x) => x.type === "test-run")!;
    expect(row).toMatchObject({
      verdict: "FAIL",
      failures: 4,
      failedTests: ["Suite > crashes", "bare", "src/z.test.ts > adds a row"],
    });
    expect(row).not.toHaveProperty("failedTestsTruncated");
  });

  it("a PASS test-run row records no failed tests", async () => {
    startRun();
    vi.stubEnv("FAKE_REPORT_A", report('<testcase name="ok"/>'));
    expect((await run(ARGS)).code).toBe(0);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_REPORT_A", "");
    expect((await run(ARGS)).code).toBe(1);
    vi.stubEnv("FAKE_EXIT", "127");
    vi.stubEnv("FAKE_REPORT_A", report('<testcase name="x"><failure/></testcase>'));
    expect((await run(ARGS)).code).toBe(4);
    const runs = rowsOf().filter((x) => x.type === "test-run");
    expect(runs.map((x) => x.verdict)).toEqual(["PASS", "FAIL", null]);
    expect(runs.map((x) => "failedTests" in x)).toEqual([false, false, false]);
  });

  it("failedTests keeps at most 100 sorted names and sets failedTestsTruncated", async () => {
    startRun();
    vi.stubEnv("FAKE_EXIT", "1");
    const names = Array.from({ length: 105 }, (_, i) => `t${String(104 - i).padStart(3, "0")}`);
    vi.stubEnv(
      "FAKE_REPORT_A",
      report(...names.map((n) => `<testcase file="f.test.ts" name="${n}"><failure/></testcase>`)),
    );
    expect((await run(ARGS)).code).toBe(1);
    const row = rowsOf().find((x) => x.type === "test-run")!;
    expect(row.failures).toBe(105);
    expect(row.failedTests).toEqual(
      [...names]
        .sort()
        .slice(0, 100)
        .map((n) => `f.test.ts > ${n}`),
    );
    expect(row.failedTestsTruncated).toBe(true);
  });

  it("without --file no row is written and the output carries row null", async () => {
    const r = await run(BUILD);
    expect(r.code).toBe(0);
    expect(r.json.row).toBeNull();
  });

  it("--file needs --workflow and --step, and an existing status.jsonl, before the gate runs", async () => {
    startRun();
    expect((await run([...BUILD, `--file=${STATUS}`, "--step=s"])).code).toBe(2);
    expect((await run([...BUILD, `--file=${STATUS}`, "--workflow=build"])).code).toBe(2);
    const missing = await run([
      ...BUILD,
      "--file=docs/plans/202611/logs/2-y/status.jsonl",
      "--workflow=build",
      "--step=s",
    ]);
    expect(missing.code).toBe(2);
    expect(missing.err).toContain("does not exist");
    expect(fs.existsSync(path.join(cwd, "logs/test.md"))).toBe(false);
  });

  it("preserves the formal result when local evidence capture is unavailable", async () => {
    startRun();
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv(
      "FAKE_REPORT_A",
      report(
        '<testcase file="src/b.test.ts" classname="SuiteB" name="beta"><failure message="secret-assertion-body">raw-report-body</failure></testcase>',
        '<testcase file="src/a.test.ts" classname="SuiteA" name="alpha"><failure message="boom"/></testcase>',
      ),
    );

    // Block private outbox directory creation so local evidence capture is unavailable.
    fs.writeFileSync(path.join(cwd, ".git", "bkit-outbox"), "not-a-directory\n");
    const blocked = await run([...ARGS, "--tail=0"]);
    expect(blocked.code).toBe(1);
    expect(blocked.json).toMatchObject({
      source: "local",
      verdict: "FAIL",
      exitCode: 1,
      failures: 2,
    });
    expect(blocked.json.row).toMatchObject({
      type: "test-run",
      workflow: "build",
      step: "build-group-gate-1",
      attempt: 2,
      run: 1,
      verdict: "FAIL",
      exitCode: 1,
      failures: 2,
      failedTests: ["src/a.test.ts > alpha", "src/b.test.ts > beta"],
    });
    expect(blocked.json.row).not.toHaveProperty("localEvidence");
    expect(testRunProblem(blocked.json.row)).toBeNull();
    expect(blocked.err).toMatch(/\[bkit-tests\].*(?:evidence|capture)/i);
    expect(blocked.err).not.toContain("secret-assertion-body");
    expect(blocked.err).not.toContain("raw-report-body");
    expect(blocked.err).not.toContain("<testcase");

    // Missing report with unavailable capture preserves nullable failure count too.
    vi.stubEnv("FAKE_REPORT_A", "");
    const noReport = await run([...ARGS, "--tail=0"]);
    expect(noReport.code).toBe(1);
    expect(noReport.json.row).toMatchObject({
      verdict: "FAIL",
      exitCode: 1,
      failures: null,
      run: 2,
    });
    expect(noReport.json.row).not.toHaveProperty("failedTests");
    expect(noReport.json.row).not.toHaveProperty("localEvidence");
    expect(testRunProblem(noReport.json.row)).toBeNull();

    // Non-git directory has no outboxRoot; formal result still stands without localEvidence.
    const nonGit = tmp("bkit-tests-nogit-");
    fs.writeFileSync(path.join(nonGit, "package.json"), scripts({ [SHALLOW]: "x", [DEEP]: "y" }));
    fs.mkdirSync(path.dirname(path.join(nonGit, STATUS)), { recursive: true });
    fs.writeFileSync(
      path.join(nonGit, STATUS),
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" })}\n`,
    );
    vi.stubEnv(
      "FAKE_REPORT_A",
      report(
        '<testcase file="src/a.test.ts" classname="SuiteA" name="alpha"><failure/></testcase>',
      ),
    );
    const outsideGit = await run([...ARGS, "--tail=0"], nonGit);
    expect(outsideGit.code).toBe(1);
    expect(outsideGit.json.row).toMatchObject({
      verdict: "FAIL",
      exitCode: 1,
      failures: 1,
      failedTests: ["src/a.test.ts > alpha"],
    });
    expect(outsideGit.json.row).not.toHaveProperty("localEvidence");
    expect(testRunProblem(outsideGit.json.row)).toBeNull();
    expect(outsideGit.err).toMatch(/\[bkit-tests\].*(?:evidence|capture)/i);

    // Restoring outbox availability lets the next retry attach a valid localEvidence reference.
    fs.rmSync(path.join(cwd, ".git", "bkit-outbox"), { force: true });
    const recovered = await run([...ARGS, "--tail=0"]);
    expect(recovered.code).toBe(1);
    expect(recovered.json.row).toMatchObject({
      verdict: "FAIL",
      exitCode: 1,
      failures: 1,
      failedTests: ["src/a.test.ts > alpha"],
      run: 3,
      localEvidence: {
        version: 1,
        id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
        manifest: expect.any(String),
        sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
      },
    });
    expect(testRunProblem(recovered.json.row)).toBeNull();
  });
});

describe("bkit tests run --changed-since", () => {
  const STATUS = "logs/status.jsonl";
  const CHANGED = "bkit:gate:changed";
  const gitIn = (...args: string[]) => {
    const r = spawnSync(
      "git",
      [
        "-c",
        "user.name=T",
        "-c",
        "user.email=t@example.invalid",
        "-c",
        "commit.gpgsign=false",
        ...args,
      ],
      { cwd, encoding: "utf-8" },
    );
    expect(r.status, r.stderr).toBe(0);
    return r.stdout.trim();
  };
  let argsLog: string;
  let base: string;
  const repo = (declared: Record<string, string>) => {
    checkout(scripts(declared));
    fs.writeFileSync(path.join(cwd, ".gitignore"), "logs/\n");
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "base");
    base = gitIn("rev-parse", "HEAD");
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, STATUS), "");
    argsLog = path.join(bin, "args.log");
    vi.stubEnv("FAKE_ARGS_LOG", argsLog);
  };
  const changeTwoFiles = () => {
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.writeFileSync(path.join(cwd, "src/committed.ts"), "export const a = 1;\n");
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "change");
    fs.writeFileSync(path.join(cwd, "src/loose.ts"), "export const b = 2;\n");
  };
  const args = (since: string) => [
    `--gate=${SHALLOW}`,
    "--log=logs/test.md",
    `--file=${STATUS}`,
    "--workflow=build",
    "--step=build-group-gate-1",
    `--changed-since=${since}`,
  ];
  const rows = () =>
    fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .filter((r) => r.type === "test-run");
  const timeout = tierTimeouts(true).testTimeout;

  it(
    "changed-since runs the changed gate on changed files and writes a test-run row",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      changeTwoFiles();
      const r = await run(args(base));
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ verdict: "PASS", gate: CHANGED, failures: 0 });
      const handed = fs.readFileSync(argsLog, "utf-8");
      expect(handed).toContain(CHANGED);
      expect(handed).toContain("src/committed.ts");
      expect(handed).toContain("src/loose.ts");
      expect(r.json.scope).toContain(CHANGED);
      expect(r.json.scope).toContain("2");
      expect(r.json.scope).not.toContain("src/committed.ts");
      expect(rows()).toEqual([
        expect.objectContaining({
          workflow: "build",
          step: "build-group-gate-1",
          run: 1,
          verdict: "PASS",
          exitCode: 0,
          scope: r.json.scope,
        }),
      ]);
      expect(r.json.row).toEqual(rows()[0]);
    },
    timeout,
  );

  it(
    "rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning",
    async () => {
      checkout(scripts({ [SHALLOW]: "x", [CHANGED]: "z" }));
      fs.writeFileSync(path.join(cwd, ".gitignore"), "/logs/\n");
      fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
      fs.writeFileSync(path.join(cwd, "src/base.ts"), "export const base = 0;\n");
      gitIn("add", "-A");
      gitIn("commit", "-q", "-m", "base");
      const devBranch = gitIn("rev-parse", "--abbrev-ref", "HEAD");
      gitIn("checkout", "-q", "-b", "feat/rebase-gate");

      const statusRel = "docs/plans/202612/logs/1-rebase/status.jsonl";
      const statusAbs = path.join(cwd, statusRel);
      fs.mkdirSync(path.dirname(statusAbs), { recursive: true });
      const append = (row: object) => fs.appendFileSync(statusAbs, `${JSON.stringify(row)}\n`);
      append({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" });
      gitIn("add", "-A");
      gitIn("commit", "-q", "-m", "chore: start build");
      const g1Start = gitIn("rev-parse", "HEAD");

      append({
        type: "step-done",
        workflow: "build",
        step: "build-group-start",
        status: "DONE",
        at: "2026-12-01T00:01:00Z",
        group: 1,
        parentSha: g1Start,
      });
      fs.writeFileSync(path.join(cwd, "src/group1.ts"), "export const g1 = 1;\n");
      gitIn("add", "-A");
      gitIn("commit", "-q", "-m", "feat: group 1");
      const g2Start = gitIn("rev-parse", "HEAD");

      append({
        type: "step-done",
        workflow: "build",
        step: "build-group-start",
        status: "DONE",
        at: "2026-12-01T00:02:00Z",
        group: 2,
        parentSha: g2Start,
      });
      fs.writeFileSync(path.join(cwd, "src/group2.ts"), "export const g2 = 2;\n");
      gitIn("add", "-A");
      gitIn("commit", "-q", "-m", "feat: group 2");

      // Advance dev and rebase the feature branch, then prune the old pre-rebase commits.
      gitIn("checkout", "-q", devBranch);
      fs.writeFileSync(path.join(cwd, "src/dev-only.ts"), "export const devOnly = true;\n");
      gitIn("add", "-A");
      gitIn("commit", "-q", "-m", "feat: dev change");
      gitIn("checkout", "-q", "feat/rebase-gate");
      gitIn("rebase", "-q", devBranch);
      gitIn("reflog", "expire", "--expire=now", "--all");
      gitIn("gc", "--prune=now", "-q");

      const rebasedG2Base = gitIn("rev-parse", "HEAD~1");
      const out: string[] = [];
      const err: string[] = [];
      const routeCode = await runCommand(
        [
          "status",
          "route",
          `--file=${statusRel}`,
          "--workflow=build",
          "--step=build-group-start",
          "--group=2",
          "--json",
        ],
        [statusCommand],
        {
          classicVerbs: new Set(["status"]),
          cwd,
          io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
        },
      );
      expect(routeCode, err.join("")).toBe(0);
      const routed = JSON.parse(out.join("")) as { parentSha: string };
      expect(routed.parentSha).toBe(rebasedG2Base);

      argsLog = path.join(bin, "args.log");
      vi.stubEnv("FAKE_ARGS_LOG", argsLog);
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      const r = await run([
        `--gate=${SHALLOW}`,
        "--log=logs/test.md",
        `--file=${statusRel}`,
        "--workflow=build",
        "--step=build-group-gate-2",
        `--changed-since=${routed.parentSha}`,
      ]);
      expect(r.code, r.err).toBe(0);
      expect(r.json).toMatchObject({ verdict: "PASS", gate: CHANGED, failures: 0 });
      const handed = fs.readFileSync(argsLog, "utf-8");
      expect(handed).toContain("src/group2.ts");
      expect(handed).not.toContain("src/dev-only.ts");
      expect(handed).not.toContain("src/group1.ts");
    },
    timeout,
  );

  it(
    "changed-since runs the --gate whole when bkit:gate:changed is undeclared",
    async () => {
      repo({ [SHALLOW]: "x" });
      changeTwoFiles();
      const r = await run(args(base));
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ verdict: "PASS", gate: SHALLOW, scope: gateScope(SHALLOW) });
      const handed = fs.readFileSync(argsLog, "utf-8");
      expect(handed).toContain(SHALLOW);
      expect(handed).not.toContain(CHANGED);
      expect(handed).not.toContain("src/committed.ts");
      expect(rows()).toEqual([
        expect.objectContaining({ verdict: "PASS", scope: gateScope(SHALLOW) }),
      ]);
    },
    timeout,
  );

  it(
    "changed-since with no changed files writes a PASS row and runs nothing",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      const r = await run(args(base));
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ verdict: "PASS", exitCode: 0, failures: 0 });
      expect(fs.existsSync(argsLog)).toBe(false);
      expect(rows()).toEqual([
        expect.objectContaining({ verdict: "PASS", step: "build-group-gate-1", failures: 0 }),
      ]);
      expect(String(rows()[0]!.scope)).toContain("0");
    },
    timeout,
  );

  it(
    "the nothing-to-run row records the tested snapshot",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      const r = await run(args(base));
      expect(r.code).toBe(0);
      expect(fs.existsSync(argsLog)).toBe(false);
      const tested = String(rows()[0]!.tested);
      expect(tested).toMatch(/^[0-9a-f]{40}$/);
      expect(gitIn("rev-parse", `${tested}^{tree}`)).toBe(gitIn("rev-parse", "HEAD^{tree}"));
    },
    timeout,
  );

  it("an empty selection replaces a reused red log before recording its zero-file PASS", async () => {
    repo({ [SHALLOW]: "x", [CHANGED]: "z" });
    fs.writeFileSync(path.join(cwd, "logs/test.md"), "Previous gate failure\n");
    const result = await run(args(base));
    expect(result.code).toBe(0);
    const receipt = readLog();
    expect(receipt).toContain("Verdict: PASS");
    expect(receipt).toContain(result.json.scope);
    expect(receipt).not.toContain("Previous gate failure");
    expect(result.json).toMatchObject({
      logBytes: Buffer.byteLength(receipt),
      artifact: null,
      clamp: null,
      reports: null,
    });
    expect(rows()).toEqual([expect.objectContaining({ log: "logs/test.md", verdict: "PASS" })]);
    expect(fs.existsSync(argsLog)).toBe(false);
  });

  it("an empty selection whose raw log cannot be written records no PASS", async () => {
    repo({ [SHALLOW]: "x", [CHANGED]: "z" });
    fs.mkdirSync(path.join(cwd, "logs/test.md"));
    const result = await run(args(base));
    expect(result.code).toBe(5);
    expect(result.err).toContain("logs/test.md");
    expect(rows()).toEqual([]);
    expect(fs.existsSync(argsLog)).toBe(false);
  });

  const sincePass = (since: string, step = "build-group-gate-1") => [
    `--gate=${SHALLOW}`,
    "--log=logs/test.md",
    `--file=${STATUS}`,
    "--workflow=build",
    `--step=${step}`,
    `--changed-since=${since}`,
    "--since-pass-of=build-group-gate-1,build-group-gate-1-fix",
  ];
  /** The files the fake runner got on its last call, the script name left out. */
  const lastHanded = () =>
    fs.readFileSync(argsLog, "utf-8").trim().split("\n").at(-1)!.split(" ").slice(1);

  it(
    "--since-pass-of tests only the files that differ from the newest passing run's snapshot",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      changeTwoFiles();
      const first = await run(sincePass(base));
      expect(first.code).toBe(0);
      expect(lastHanded()).toEqual(["src/committed.ts", "src/loose.ts"]);
      const again = await run(sincePass(base));
      expect(again.code).toBe(0);
      expect(again.json.scope).toContain("(0 changed files)");
      expect(again.err).toContain("nothing to run");
      fs.writeFileSync(path.join(cwd, "src/loose.ts"), "export const b = 3;\n");
      const edited = await run(sincePass(base, "build-group-gate-1-fix"));
      expect(edited.code).toBe(0);
      expect(edited.json.scope).toContain("(1 changed file)");
      expect(lastHanded()).toEqual(["src/loose.ts"]);
      expect(edited.err).toContain(String(rows()[1]!.tested));
    },
    timeout,
  );

  it(
    "--changed-since and --since-pass-of ignore bkit bookkeeping records",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      const put = (rel: string, body = "x\n") => {
        fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
        fs.writeFileSync(path.join(cwd, rel), body);
      };
      put("docs/plans/202611/logs/1-x/build-brief-1-1.md", "brief\n");
      put("docs/decisions.jsonl", "{}\n");
      put(".bkit/friction.jsonl", "{}\n");
      const first = await run(sincePass(base));
      expect(first.code).toBe(0);
      expect(first.json.scope).toContain("(0 changed files)");
      expect(fs.existsSync(argsLog)).toBe(false);

      put("docs/plans/202611/logs/1-x/status.jsonl", "{}\n");
      put("docs/roadmap.md", "# Roadmap\n");
      const second = await run(sincePass(base));
      expect(second.code).toBe(0);
      expect(second.json.scope).toContain("(0 changed files)");
      expect(fs.existsSync(argsLog)).toBe(false);

      put("src/real.ts", "export const ok = true;\n");
      const third = await run(sincePass(base, "build-group-gate-1-fix"));
      expect(third.code).toBe(0);
      expect(third.json.scope).toContain("(1 changed file)");
      expect(lastHanded()).toEqual(["src/real.ts"]);
    },
    timeout,
  );

  it(
    "--since-pass-of skips failing runs and steps it does not name",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      expect((await run(sincePass(base))).code).toBe(0);
      const write = (rel: string) => {
        fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
        fs.writeFileSync(path.join(cwd, rel), `export const v = "${rel}";\n`);
      };
      write("src/a.ts");
      vi.stubEnv("FAKE_EXIT", "1");
      expect((await run(sincePass(base))).code).toBe(1);
      vi.stubEnv("FAKE_EXIT", "0");
      write("src/b.ts");
      expect((await run(sincePass(base, "build-group-gate-2"))).code).toBe(0);
      write("src/c.ts");
      const r = await run(sincePass(base));
      expect(r.code).toBe(0);
      expect(lastHanded()).toEqual(["src/a.ts", "src/b.ts", "src/c.ts"]);
      expect(r.err).toContain(String(rows()[0]!.tested));
    },
    timeout,
  );

  it(
    "--since-pass-of falls back to --changed-since with no passing run",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      changeTwoFiles();
      vi.stubEnv("FAKE_EXIT", "1");
      expect((await run(sincePass(base))).code).toBe(1);
      vi.stubEnv("FAKE_EXIT", "0");
      const r = await run(sincePass(base));
      expect(r.code).toBe(0);
      expect(lastHanded()).toEqual(["src/committed.ts", "src/loose.ts"]);
      expect(r.err).toContain("no passing run of build-group-gate-1, build-group-gate-1-fix");
      expect(r.err).toContain(`--changed-since ${base}`);
    },
    timeout,
  );

  it(
    "--since-pass-of falls back to --changed-since when the snapshot is gone",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      changeTwoFiles();
      const gone = "f".repeat(40);
      fs.appendFileSync(
        path.join(cwd, STATUS),
        `${JSON.stringify({ type: "test-run", workflow: "build", at: "2026-11-01T00:00:00Z", step: "build-group-gate-1", run: 1, verdict: "PASS", exitCode: 0, failures: 0, scope: "x", log: "logs/test.md", source: "local", tested: gone })}\n`,
      );
      const r = await run(sincePass(base));
      expect(r.code).toBe(0);
      expect(lastHanded()).toEqual(["src/committed.ts", "src/loose.ts"]);
      expect(r.err).toContain(gone);
      expect(r.err).toContain(`--changed-since ${base}`);
    },
    timeout,
  );

  it(
    "--since-pass-of needs --file, --workflow and --changed-since",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      const without = (flag: string) => sincePass(base).filter((arg) => !arg.startsWith(flag));
      const codes = await Promise.all(
        ["--file=", "--changed-since="].map(async (flag) => (await run(without(flag))).code),
      );
      expect(codes).toEqual([2, 2]);
      expect(fs.existsSync(argsLog)).toBe(false);
    },
    timeout,
  );

  it(
    "changed-since counts failures from the changed gate's JUnit reports",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      changeTwoFiles();
      vi.stubEnv("FAKE_EXIT", "1");
      vi.stubEnv(
        "FAKE_REPORT_A",
        `<?xml version="1.0"?><testsuites><testsuite name="s"><testcase name="a"><failure message="boom">t</failure></testcase><testcase name="b"><error message="crash">t</error></testcase><testcase name="c"/></testsuite></testsuites>`,
      );
      const r = await run(args(base));
      expect(r.code).toBe(1);
      expect(r.json).toMatchObject({ verdict: "FAIL", gate: CHANGED, failures: 2 });
      expect(rows()).toEqual([expect.objectContaining({ verdict: "FAIL", failures: 2 })]);
    },
    timeout,
  );

  it(
    "changed-since refuses a sha that names no commit",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      changeTwoFiles();
      const r = await run(args("nosuchrevision"));
      expect(r.code).toBe(2);
      expect(r.err).toContain("nosuchrevision");
      expect(r.err).toContain("--changed-since");
      expect(r.err).not.toContain("unknown flag");
      expect(fs.existsSync(argsLog)).toBe(false);
      expect(fs.existsSync(path.join(cwd, "logs/test.md"))).toBe(false);
      expect(rows()).toEqual([]);
    },
    timeout,
  );

  /** Commit `files` on top of the repo and return the new commit, the base later runs measure from. */
  const commitFiles = (files: Record<string, string>) => {
    for (const [rel, body] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
      fs.writeFileSync(path.join(cwd, rel), body);
    }
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "files");
    base = gitIn("rev-parse", "HEAD");
    return base;
  };

  it(
    "a change that only deletes a file runs the gate on the files that mention it",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      commitFiles({
        "src/widget.ts": "export const w = 1;\n",
        "src/user.ts": 'import { w } from "./widget";\n',
        "src/other.ts": "export const o = 2;\n",
      });
      fs.rmSync(path.join(cwd, "src/widget.ts"));
      const r = await run(args(base));
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ verdict: "PASS", gate: CHANGED });
      expect(fs.readFileSync(argsLog, "utf-8").trim().split(" ")).toEqual([CHANGED, "src/user.ts"]);
      expect(r.err).not.toContain("nothing to run");
      expect(r.json.scope).toContain("(1 changed file)");
    },
    timeout,
  );

  it(
    "a deleted file that no file mentions passes and the log says so",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      commitFiles({ "src/lonely.ts": "export const l = 1;\n" });
      fs.rmSync(path.join(cwd, "src/lonely.ts"));
      const r = await run(args(base));
      expect(r.code).toBe(0);
      expect(fs.existsSync(argsLog)).toBe(false);
      expect(r.err).toContain("src/lonely.ts");
      expect(r.err).toContain("no file mentions it");
      expect(rows()).toEqual([expect.objectContaining({ verdict: "PASS", exitCode: 0 })]);
    },
    timeout,
  );

  it(
    "a failed importer search runs the whole check",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      commitFiles({
        "src/widget.ts": "export const w = 1;\n",
        "src/user.ts": 'import { w } from "./widget";\n',
      });
      // The deleted file's own blob: the run's snapshot never writes it back.
      const blob = gitIn("rev-parse", `${base}:src/widget.ts`);
      fs.rmSync(path.join(cwd, ".git/objects", blob.slice(0, 2), blob.slice(2)));
      fs.rmSync(path.join(cwd, "src/widget.ts"));
      const r = await run(args(base));
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ verdict: "PASS", gate: SHALLOW, scope: gateScope(SHALLOW) });
      expect(fs.readFileSync(argsLog, "utf-8").trim()).toBe(SHALLOW);
      expect(r.err).toContain("src/widget.ts");
      expect(r.err).toContain(`running the whole ${SHALLOW}`);
    },
    timeout,
  );

  it(
    "--changed-since=feature-base starts at the feature's start commit",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      commitFiles({ "src/before.ts": "export const b = 0;\n" });
      gitIn("update-ref", "refs/remotes/origin/dev", base);
      changeTwoFiles();
      const r = await run(args("feature-base"));
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ verdict: "PASS", gate: CHANGED });
      expect(fs.readFileSync(argsLog, "utf-8").trim().split(" ")).toEqual([
        CHANGED,
        "src/committed.ts",
        "src/loose.ts",
      ]);
    },
    timeout,
  );

  it(
    "--changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      const r = await run(args("feature-base"));
      expect(r.code).toBe(2);
      expect(r.err).toContain("feature base");
      expect(r.err).toContain("origin/dev");
      expect(rows()).toEqual([]);
    },
    timeout,
  );

  it(
    "changed-since on a tests-lock wait exits 81 with no row and reports lockHolder",
    async () => {
      repo({ [SHALLOW]: "x", [CHANGED]: "z" });
      changeTwoFiles();
      vi.stubEnv("FAKE_LOCK_GIVEUP", "1");
      const r = await run([...args(base), "--lock-wait-s=0"]);
      expect(r.code).toBe(81);
      expect(r.json).toMatchObject({
        verdict: null,
        gate: CHANGED,
        row: null,
        lockHolder: expect.stringContaining("another agent"),
      });
      expect(rows()).toEqual([]);
    },
    timeout,
  );
});

describe("bkit tests run — targets under a linked folder", () => {
  it("tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals", async () => {
    fs.mkdirSync(path.join(cwd, "real-out"), { recursive: true });
    fs.symlinkSync(path.join(cwd, "real-out"), path.join(cwd, "linked"));
    fs.writeFileSync(
      path.join(cwd, "real-out/status.jsonl"),
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" })}\n`,
    );

    const logAndArtifact = await run([
      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
      "--log=linked/a.log",
      "--artifact=linked/art.md",
      "--fid=1-x",
      "--step=build-run-tests",
      "--attempt=1",
    ]);
    expect(logAndArtifact.err).not.toContain("refusing to traverse symlinked");
    expect(logAndArtifact.code).toBe(0);
    expect(fs.existsSync(path.join(cwd, "real-out/a.log"))).toBe(true);
    expect(fs.existsSync(path.join(cwd, "real-out/art.md"))).toBe(true);

    const statusRun = await run([
      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
      "--log=logs/test.md",
      "--file=linked/status.jsonl",
      "--workflow=build",
      "--step=build-group-gate-1",
      "--attempt=1",
    ]);
    expect(statusRun.err).not.toContain("refusing to traverse symlinked");
    expect(statusRun.code).toBe(0);
    const rows = fs
      .readFileSync(path.join(cwd, "real-out/status.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line) as Record<string, unknown>);
    expect(rows.filter((row) => row.type === "test-run")).toHaveLength(1);

    // Refusal 1: a link at the leaf of the log path.
    fs.writeFileSync(path.join(cwd, "victim.txt"), "KEEP\n");
    fs.symlinkSync(path.join(cwd, "victim.txt"), path.join(cwd, "leaf-link.log"));
    const leaf = await run([...BKIT_BUILD_GATES.map((g) => `--gate=${g}`), "--log=leaf-link.log"]);
    expect(leaf.code).not.toBe(0);
    expect(leaf.err).toMatch(/refusing to/);
    expect(fs.readFileSync(path.join(cwd, "victim.txt"), "utf-8")).toBe("KEEP\n");

    // Refusal 2: an ancestor that is a file.
    fs.writeFileSync(path.join(cwd, "a-file"), "not a folder\n");
    const ancestor = await run([
      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
      "--log=a-file/x.log",
    ]);
    expect(ancestor.code).not.toBe(0);
    expect(ancestor.err).toMatch(/refusing to/);

    // Refusal 3: the checkout root as the status file.
    const root = await run([
      ...BKIT_BUILD_GATES.map((g) => `--gate=${g}`),
      "--log=logs/root.md",
      `--file=${cwd}`,
      "--workflow=build",
      "--step=build-group-gate-1",
    ]);
    expect(root.code).not.toBe(0);
    expect(root.err).toMatch(/refusing to/);
  });
});

describe("bkit tests run — push-gate receipt", () => {
  const gitIn = (...args: string[]) => {
    const r = spawnSync(
      "git",
      [
        "-c",
        "user.name=T",
        "-c",
        "user.email=t@example.invalid",
        "-c",
        "commit.gpgsign=false",
        ...args,
      ],
      { cwd, encoding: "utf-8" },
    );
    expect(r.status, r.stderr).toBe(0);
    return r.stdout.trim();
  };
  const head = () => gitIn("rev-parse", "HEAD");
  const receipt = (sha: string) => path.join(cwd, ".git/bkit-outbox/push-gates", `${sha}.json`);
  const repo = () => {
    checkout(scripts({ [SHALLOW]: "x", [DEEP]: "y" }));
    fs.writeFileSync(path.join(cwd, ".gitignore"), "logs/\n");
    gitIn("add", "-A");
    gitIn("commit", "-q", "-m", "base");
  };
  const write = (file: string, content: string) => {
    fs.mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
    fs.writeFileSync(path.join(cwd, file), content);
  };
  const gateArgs = (gate: string) => [`--gate=${gate}`, "--log=logs/test.md"];
  const timeout = tierTimeouts(true).testTimeout;

  it(
    "a passing required push gate records a receipt",
    async () => {
      repo();
      const sha = head();
      const r = await run(gateArgs(DEEP));
      expect(r.code).toBe(0);
      expect(fs.existsSync(receipt(sha))).toBe(true);
      expect(JSON.parse(fs.readFileSync(receipt(sha), "utf-8"))).toMatchObject({
        sha,
        gate: DEEP,
        passed: true,
      });
      expect(fs.existsSync(`${receipt(sha)}.failed`)).toBe(false);
    },
    timeout,
  );

  it(
    "a passing required push gate with only bookkeeping uncommitted records a receipt",
    async () => {
      repo();
      const sha = head();
      write("docs/plans/202611/logs/x/status.jsonl", '{"type":"engine-call"}\n');
      const r = await run(gateArgs(DEEP));
      expect(r.code).toBe(0);
      expect(fs.existsSync(receipt(sha))).toBe(true);
    },
    timeout,
  );

  it(
    "a failing required push gate leaves the failed marker",
    async () => {
      repo();
      const sha = head();
      vi.stubEnv("FAKE_EXIT", "1");
      const r = await run(gateArgs(DEEP));
      expect(r.code).toBe(1);
      expect(fs.existsSync(`${receipt(sha)}.failed`)).toBe(true);
      expect(fs.existsSync(receipt(sha))).toBe(false);
    },
    timeout,
  );

  it(
    "uncommitted code blocks the receipt until it is committed",
    async () => {
      repo();
      write("src/code.ts", "export const a = 1;\n");
      const first = await run(gateArgs(DEEP));
      expect(first.code).toBe(0);
      expect(fs.existsSync(receipt(head()))).toBe(false);
      gitIn("add", "-A");
      gitIn("commit", "-q", "-m", "code");
      const sha = head();
      const second = await run(gateArgs(DEEP));
      expect(second.code).toBe(0);
      expect(fs.existsSync(receipt(sha))).toBe(true);
    },
    timeout,
  );

  it(
    "a staged rename of code into a bookkeeping path records no receipt",
    async () => {
      repo();
      write("src/a.test.ts", "export const a = 1;\n");
      gitIn("add", "-A");
      gitIn("commit", "-q", "-m", "code");
      const sha = head();
      fs.mkdirSync(path.join(cwd, "docs/plans"), { recursive: true });
      gitIn("mv", "src/a.test.ts", "docs/plans/x.ts");
      const r = await run(gateArgs(DEEP));
      expect(r.code).toBe(0);
      expect(fs.existsSync(receipt(sha))).toBe(false);
    },
    timeout,
  );

  it(
    "only the required push gate records a receipt",
    async () => {
      repo();
      const sha = head();
      const other = await run(gateArgs(SHALLOW));
      expect(other.code).toBe(0);
      expect(fs.existsSync(receipt(sha))).toBe(false);
      const required = await run(gateArgs(DEEP));
      expect(required.code).toBe(0);
      expect(fs.existsSync(receipt(sha))).toBe(true);
    },
    timeout,
  );

  it(
    "a gate that gave up on the tests lock exits 81 from the status file and records no receipt",
    async () => {
      repo();
      const sha = head();
      const temp = tmp("bkit-tests-temp-");
      vi.stubEnv("TMPDIR", temp);
      vi.stubEnv("FAKE_LOCK_GIVEUP", "1");
      const waited = await run([...gateArgs(DEEP), "--lock-wait-s=0"]);
      expect(waited.code).toBe(81);
      expect(fs.readdirSync(temp)).toEqual([]);
      expect(waited.json).toMatchObject({
        verdict: null,
        exitCode: 75,
        row: null,
        lockHolder: "another agent — /tmp/holder (pid 123, since 12:00:00)",
      });
      expect(waited.err).toContain("[machine-lock] a reworded line the engine never reads");
      expect(fs.existsSync(receipt(sha))).toBe(false);
      expect(fs.existsSync(`${receipt(sha)}.failed`)).toBe(false);
      vi.stubEnv("FAKE_LOCK_GIVEUP", "");
      const rerun = await run(gateArgs(DEEP));
      expect(rerun.code).toBe(0);
      expect(fs.existsSync(receipt(sha))).toBe(true);
    },
    timeout,
  );
});

// ---------------------------------------------------------------------------
// Test-first: red / green
// ---------------------------------------------------------------------------

const NAME = "keeps a value inside the range";
const junit = (...cases: string[]) =>
  `<?xml version="1.0"?><testsuites><testsuite name="s">${cases.join("")}</testsuite></testsuites>`;
const passed = (name: string) => `<testcase classname="f" name="${name}" time="0.1"/>`;
const failed = (name: string, message = "expected 0 to be 5") =>
  `<testcase classname="f" name="${name}"><failure message="${message}" type="AssertionError">trace</failure></testcase>`;
const skipped = (name: string) => `<testcase name="${name}"><skipped/></testcase>`;

describe("parseJunit", () => {
  it("reads names, outcomes and failure messages, decoding entities", () => {
    const cases = parseJunit(
      junit(
        passed("clamp &gt; passes"),
        failed("clamp &gt; " + NAME, "expected +0 to be 5 // Object.is &amp; co"),
        `<testcase name="boom"><error message="TypeError"/></testcase>`,
        skipped("later"),
      ),
    );
    expect(cases).toEqual<JunitCase[]>([
      {
        name: "clamp > passes",
        state: "passed",
        message: "",
        detail: "",
        classname: "f",
        file: null,
      },
      {
        name: `clamp > ${NAME}`,
        state: "failure",
        message: "expected +0 to be 5 // Object.is & co",
        detail: "trace",
        classname: "f",
        file: null,
      },
      {
        name: "boom",
        state: "error",
        message: "TypeError",
        detail: "",
        classname: null,
        file: null,
      },
      { name: "later", state: "skipped", message: "", detail: "", classname: null, file: null },
    ]);
  });

  it("keeps a failure's text as detail, CDATA as written and tags stripped", () => {
    const cases = parseJunit(
      junit(
        `<testcase name="t"><failure message="m"><![CDATA[expected 12 <total> to be 0]]></failure></testcase>`,
        `<testcase name="u"><failure>AssertionError: <b>expected 1</b>&#10;  at u.test.ts:4</failure></testcase>`,
      ),
    );
    expect(cases).toEqual<JunitCase[]>([
      {
        name: "t",
        state: "failure",
        message: "m",
        detail: "expected 12 <total> to be 0",
        classname: null,
        file: null,
      },
      {
        name: "u",
        state: "failure",
        message: "",
        detail: "AssertionError: expected 1\n  at u.test.ts:4",
        classname: null,
        file: null,
      },
    ]);
  });

  it("survives a raw > inside an attribute and a closing tag inside CDATA", () => {
    const cases = parseJunit(
      junit(
        `<testcase name="a > b"><failure><![CDATA[</testcase> in output]]></failure></testcase>`,
        passed("c"),
      ),
    );
    expect(cases.map((c) => [c.name, c.state])).toEqual([
      ["a > b", "failure"],
      ["c", "passed"],
    ]);
  });

  it("keeps each case's classname and file attribute", () => {
    const cases = parseJunit(
      junit(
        `<testcase classname="a.test.ts" file="src/a.test.ts" name="one"/>`,
        `<testcase name="two"><failure message="m"/></testcase>`,
      ),
    );
    expect(cases.map((c) => [c.name, c.classname, c.file])).toEqual([
      ["one", "a.test.ts", "src/a.test.ts"],
      ["two", null, null],
    ]);
  });

  it("no testcase elements -> empty", () => {
    expect(parseJunit("<testsuites/>")).toEqual([]);
    expect(parseJunit("not xml")).toEqual([]);
  });
});

describe("reportFailures", () => {
  it("returns the failing and erroring cases of every report, [] for clean reports, or null with none", () => {
    const dir = tmp("bkit-report-failures-");
    expect(reportFailures(dir)).toBeNull();
    fs.mkdirSync(path.join(dir, "sub"));
    fs.writeFileSync(path.join(dir, "a.xml"), junit(passed("ok"), failed("bad one")));
    fs.writeFileSync(
      path.join(dir, "sub", "b.xml"),
      junit(`<testcase name="boom"><error message="TypeError"/></testcase>`, skipped("later")),
    );
    const found = reportFailures(dir);
    expect(found?.map((c) => [c.name, c.state]).sort()).toEqual([
      ["bad one", "failure"],
      ["boom", "error"],
    ]);
    expect(found?.length).toBe(2);
    const clean = tmp("bkit-report-clean-");
    fs.writeFileSync(path.join(clean, "c.xml"), junit(passed("ok")));
    expect(reportFailures(clean)).toEqual([]);
  });
});

describe("judgeRed / judgeGreen — the named test, never the exit code alone", () => {
  const p = (xml: string) => parseJunit(junit(xml));
  const FILE = "src/clamp.test.ts";

  it("a red is the named test failing or erroring", () => {
    expect(judgeRed(p(failed(`clamp > ${NAME}`)), NAME, FILE).state).toBe("red");
    expect(
      judgeRed(p(`<testcase name="${NAME}"><error message="x"/></testcase>`), NAME, FILE).state,
    ).toBe("red");
  });

  it.each([
    ["no report (misspelled path)", null, "no-report", "no JUnit report"],
    [
      "load error named after the file",
      p(failed(FILE, "Cannot find module")),
      "red-not-loaded",
      "did not load",
    ],
    ["zero tests", [], "red-not-loaded", "did not load"],
    [
      "the named test passed (code written first)",
      p(passed(`clamp > ${NAME}`)),
      "vacuous",
      "passes at its red",
    ],
    ["the named test skipped (filter matched nothing)", p(skipped(NAME)), "missing", "skipped"],
    ["other tests only", p(failed("other")), "missing", '"other"'],
  ])("state: %s", (_label, cases, state, words) => {
    const judged = judgeRed(cases as JunitCase[] | null, NAME, FILE);
    expect(judged.state).toBe(state);
    expect(judged.detail).toContain(words);
  });

  it("a name only matches whole trailing segments", () => {
    expect(judgeRed(p(failed(`clamp > re${NAME}`)), NAME, FILE).state).toBe("missing");
  });

  describe("a failing case named after the file", () => {
    const names = [NAME, "second", "third"];
    const fileLevel = p(failed(FILE, "test failed"));

    it("is missing when the run printed a planned test name: the file ran", () => {
      const output = `ok ${NAME}\nFAIL second\nFAIL third\n`;
      for (const want of names) {
        const judged = judgeRed(fileLevel, want, FILE, { output, names });
        expect(judged.state).toBe("missing");
        expect(judged.detail).toContain(`"${want}"`);
        expect(judged.detail).toContain(`"${FILE}"`);
      }
    });

    it("stays red-not-loaded when the output names no planned test: a load error", () => {
      const output = "Error: Cannot find module './clamp' imported from src/clamp.test.ts\n";
      const judged = judgeRed(p(failed(FILE, "Cannot find module './clamp'")), NAME, FILE, {
        output,
        names,
      });
      expect(judged.state).toBe("red-not-loaded");
      expect(judged.detail).toContain("did not load");
    });

    it("an error element is judged the same way", () => {
      const errored = p(`<testcase name="${FILE}"><error message="boom"/></testcase>`);
      expect(judgeRed(errored, NAME, FILE, { output: "", names }).state).toBe("red-not-loaded");
      expect(judgeRed(errored, NAME, FILE, { output: `ok ${NAME}`, names }).state).toBe("missing");
    });

    it("a report with no cases stays red-not-loaded whatever the run printed", () => {
      expect(judgeRed([], NAME, FILE, { output: `ok ${NAME}`, names }).state).toBe(
        "red-not-loaded",
      );
    });
  });

  it("green needs every case of the named test to pass", () => {
    expect(judgeGreen(p(passed(`a > ${NAME}`)), NAME)).toBeNull();
    expect(judgeGreen(p(skipped(NAME)), NAME)).toContain("skipped");
    expect(judgeGreen(p(passed(`ios ${NAME}`) + failed(`android ${NAME}`)), NAME)).toContain(
      "failure",
    );
    expect(judgeGreen(p(passed("other")), NAME)).toContain("did not run");
    expect(judgeGreen(null, NAME)).toContain("no JUnit report");
  });
});

/** A task block: markers, its `**TASK N:**` line, then `fields`. */
const taskBlock = (n: number, fields: string[], tick = " ") =>
  [
    `<!-- bkit:task ${n} start -->`,
    `- [${tick}] **TASK ${n}:** Do ${n}.`,
    ...fields,
    `<!-- bkit:task ${n} end -->`,
  ].join("\n");
/** A group block holding `tasks`. */
const groupBlock = (n: number, ...tasks: string[]) =>
  [
    `<!-- bkit:group ${n} start -->`,
    `### GROUP ${n}: Group ${n}`,
    "",
    ...tasks.flatMap((t) => [t, ""]),
    `<!-- bkit:group ${n} end -->`,
  ].join("\n");
/** A TEST FIRST field naming `n` tests spread over `files` test files. */
const testFirstField = (n: number, files = 1, from = 0) => [
  "  - **TEST FIRST:**",
  ...Array.from(
    { length: n },
    (_, k) => `    - \`t${k % files}.test.ts\` \`case ${from + k}\` fails on the stub`,
  ),
];
/** A well-formed task: DONE WHEN, `extra` fields, and `tests` TEST FIRST tests. */
const okTask = (n: number, tests = 1, files = 1, extra: string[] = [], tick = " ") =>
  taskBlock(
    n,
    ["  - **DONE WHEN:** done", ...extra, ...testFirstField(tests, files, n * 100)],
    tick,
  );

describe("readTestFirst", () => {
  it("reads test, n/a, missing and malformed entries per task", () => {
    const plan = [
      "## Agent Execution Runbook",
      groupBlock(
        1,
        taskBlock(1, [
          "  - **DONE WHEN:** test passes",
          "  - **TEST FIRST:**",
          `    - \`src/./clamp.test.ts\` \`${NAME}\` fails: stub returns 0`,
        ]),
        taskBlock(2, ["  - **DONE WHEN:** written", "  - **TEST FIRST:** n/a — docs only."], "x"),
        taskBlock(3, ["  - **DONE WHEN:** done"]),
        taskBlock(4, ["  - **TEST FIRST:**", "    - `a.test.ts` only one span."]),
        taskBlock(5, ["  - **TEST FIRST:**"]),
      ),
    ].join("\n");
    expect(readTestFirst(plan)).toEqual([
      { task: 1, kind: "test", tests: [{ test: "src/clamp.test.ts", name: NAME }] },
      { task: 2, kind: "na", reason: "docs only." },
      { task: 3, kind: "missing" },
      { task: 4, kind: "malformed" },
      { task: 5, kind: "malformed" },
    ]);
  });

  it("reads several tests per task, one per sub-bullet; a name may hold a `;`", () => {
    const plan = groupBlock(
      1,
      taskBlock(1, [
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `clamps low` fails on `clamp(-1, 0, 9)`",
        "    - `a.test.ts` `clamps high` fails",
        "    - `b.int.test.ts` `stores; then reads` fails",
      ]),
    );
    expect(readTestFirst(plan)).toEqual([
      {
        task: 1,
        kind: "test",
        tests: [
          { test: "a.test.ts", name: "clamps low" },
          { test: "a.test.ts", name: "clamps high" },
          { test: "b.int.test.ts", name: "stores; then reads" },
        ],
      },
    ]);
  });

  it("reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines", () => {
    const plan = [
      "# Plan",
      groupBlock(
        1,
        taskBlock(1, [
          "  - **TEST FIRST:**",
          "    - `a.test.ts` `clamps low` fails on a low value passing through",
          "    - `a.test.ts` `clamps high` fails on a high value passing through",
          "  - **TEST EXCEPTION:** `a.test.ts` `clamps high` — code landed before its test;",
          "    approved by the owner 2026-10-22.",
        ]),
        taskBlock(2, ["  - **TEST EXCEPTION:** a generated file; no test can fail first."]),
      ),
    ].join("\n");
    expect(readTestFirst(plan)).toEqual([
      {
        task: 1,
        kind: "test",
        tests: [
          { test: "a.test.ts", name: "clamps low" },
          { test: "a.test.ts", name: "clamps high" },
        ],
        exception: { tests: [{ test: "a.test.ts", name: "clamps high" }], lines: [10, 11] },
      },
      { task: 2, kind: "na", reason: "a generated file; no test can fail first." },
    ]);
  });

  it("narrows to one group's tasks", () => {
    const plan = [groupBlock(1, okTask(1)), groupBlock(2, okTask(2), okTask(3))].join("\n");
    expect(readTestFirst(plan, 2).map((s) => s.task)).toEqual([2, 3]);
  });

  it("reads no task from old-format task lines", () => {
    const plan =
      "- [ ] **Task 1:** Old. **Done when:** x. **Test first:** `a.test.ts` `clamps low` fails.";
    expect(readTestFirst(plan)).toEqual([]);
  });
});

/** A task whose TEST FIRST names each `[file, name]` pair. */
const namingTask = (n: number, tests: Array<[string, string]>, tick = " ") =>
  taskBlock(
    n,
    [
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      ...tests.map(([f, name]) => `    - \`${f}\` \`${name}\` fails`),
    ],
    tick,
  );

describe("planTakeovers", () => {
  it("planTakeovers names a later task's test that an earlier task owns", () => {
    const plan = [
      groupBlock(1, namingTask(2, [["src/a.test.ts", "adds a row"]], "x")),
      groupBlock(2, namingTask(3, [["src/b.test.ts", "other"]])),
      groupBlock(
        3,
        namingTask(5, [["src/a.test.ts", "adds a row"]]),
        namingTask(6, [["src/c.test.ts", "adds a row"]]),
      ),
      groupBlock(4, namingTask(9, [["src/a.test.ts", "adds a row"]])),
    ].join("\n");
    /** The 1-based line of the task's first TEST FIRST entry: three lines under its heading. */
    const lineOf = (task: number) =>
      plan.split("\n").findIndex((l) => l.includes(`**TASK ${task}:**`)) + 4;
    expect(planTakeovers(plan)).toEqual([
      {
        task: 5,
        from: 2,
        test: "src/a.test.ts",
        name: "adds a row",
        line: lineOf(5),
        sameGroup: false,
      },
      {
        task: 9,
        from: 5,
        test: "src/a.test.ts",
        name: "adds a row",
        line: lineOf(9),
        sameGroup: false,
      },
    ]);
  });

  it("planTakeovers matches normalized paths and the last name segment and flags a same-group pair", () => {
    const plan = [
      groupBlock(1, namingTask(1, [["./src/a.test.ts", "rows > adds a row"]])),
      groupBlock(
        2,
        namingTask(2, [["src/a.test.ts", "adds a row"]]),
        namingTask(3, [["src/./a.test.ts", "adds a row"]]),
      ),
    ].join("\n");
    expect(
      planTakeovers(plan).map(({ task, from, test, name, sameGroup }) => ({
        task,
        from,
        test,
        name,
        sameGroup,
      })),
    ).toEqual([
      { task: 2, from: 1, test: "src/a.test.ts", name: "adds a row", sameGroup: false },
      { task: 3, from: 2, test: "src/a.test.ts", name: "adds a row", sameGroup: true },
    ]);
  });
});

describe("sameTestName", () => {
  it("sameTestName matches a bare name to a suite path's last segment, either way round", () => {
    expect(sameTestName("adds a row", "rows > adds a row")).toBe(true);
    expect(sameTestName("rows > adds a row", "adds a row")).toBe(true);
  });

  it("sameTestName keeps two suite paths with the same last segment apart, either way round", () => {
    expect(sameTestName("a > works", "b > works")).toBe(false);
    expect(sameTestName("b > works", "a > works")).toBe(false);
    expect(sameTestName("a > works", "a > works")).toBe(true);
  });
});

describe("lockBaselines and takeovers", () => {
  const redRow = (group: number, tests: Array<Record<string, unknown>>) => ({
    type: "step-done",
    workflow: "build",
    step: "build-tests-red",
    status: "DONE",
    group,
    attempt: 1,
    tests,
  });
  const entry = (task: number, name: string, block: string, extra = {}) => ({
    task,
    test: "src/a.test.ts",
    testName: name,
    state: "red",
    blob: `blob-${block}`,
    block,
    ...extra,
  });
  const blocks = (rows: Array<Record<string, unknown>>) =>
    [...lockBaselines(rows, null).values()].map((b) => `${b.task}:${b.testName}:${b.block}`);

  it("lockBaselines moves every same-name key onto a takeover's red entry", () => {
    const rows = [
      redRow(1, [entry(2, "rows > adds a row", "old"), entry(2, "counts rows", "count")]),
      redRow(2, [entry(5, "adds a row", "new", { state: "taken-over", from: 2 })]),
    ];
    expect(blocks(rows)).toEqual([
      "2:rows > adds a row:new",
      "2:counts rows:count",
      "5:adds a row:new",
    ]);
    expect(lockBaselines(rows, null).get(redKey(2, "src/a.test.ts", "rows > adds a row"))).toEqual(
      expect.objectContaining({ blob: "blob-new", text: "blob-new", origin: "blob-new" }),
    );
  });

  it("lockBaselines reads a changedTests value that is not a list as no recorded change", () => {
    const rows = [
      redRow(1, [entry(2, "adds a row", "v2")]),
      {
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        group: 1,
        attempt: 1,
        changedTests: "adds a row",
      },
    ];
    expect(blocks(rows)).toEqual(["2:adds a row:v2"]);
  });

  it("lockBaselines follows a takeover chain to the newest lines", () => {
    const rows = [
      redRow(1, [entry(2, "adds a row", "v2")]),
      redRow(2, [entry(5, "adds a row", "v5", { from: 2 })]),
      redRow(3, [entry(9, "adds a row", "v9", { state: "updated", from: 5 })]),
    ];
    expect(blocks(rows)).toEqual(["2:adds a row:v9", "5:adds a row:v9", "9:adds a row:v9"]);
  });

  it("lockBaselines leaves a test nobody took over on its own baseline", () => {
    const rows = [
      redRow(1, [entry(2, "adds a row", "v2")]),
      redRow(2, [entry(5, "adds a row", "v5", { test: "src/b.test.ts" })]),
    ];
    expect(blocks(rows)).toEqual(["2:adds a row:v2", "5:adds a row:v5"]);
  });

  it("lockBaselines moves an earlier task's key onto a later task's red entry that carries no from", () => {
    const rows = [
      redRow(1, [entry(2, "adds a row", "old")]),
      redRow(2, [entry(5, "adds a row", "new")]),
    ];
    expect(blocks(rows)).toEqual(["2:adds a row:new", "5:adds a row:new"]);
    expect(lockBaselines(rows, null).get(redKey(2, "src/a.test.ts", "adds a row"))).toEqual(
      expect.objectContaining({ blob: "blob-new", block: "new", origin: "blob-new" }),
    );
  });

  it("touchedTests reports nothing when the file holds the later task's lines and its red carries no from", () => {
    const top = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-touched-"));
    try {
      const NAME = "adds a row";
      const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
      const file = path.join(top, "status.jsonl");
      const rows = [
        redRow(1, [entry(2, NAME, blockHash(body(1), NAME)!)]),
        redRow(2, [entry(5, NAME, blockHash(body(2), NAME)!)]),
      ];
      fs.writeFileSync(file, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`);
      fs.mkdirSync(path.join(top, "src"));
      fs.writeFileSync(path.join(top, "src/a.test.ts"), body(2));
      expect(touchedTests(top, file, "build")).toEqual([]);
      fs.writeFileSync(path.join(top, "src/a.test.ts"), body(1));
      expect(touchedTests(top, file, "build").map((t) => t.name)).toEqual([NAME, NAME]);
    } finally {
      fs.rmSync(top, { recursive: true, force: true });
    }
  });
});

describe("taskSizes", () => {
  it("counts tests and distinct test files per task; n/a, missing and malformed count 0", () => {
    const plan = groupBlock(
      1,
      taskBlock(1, [
        "  - **TEST FIRST:**",
        "    - `a.test.ts` `one` fails",
        "    - `./a.test.ts` `two` fails",
        "    - `b.test.ts` `three` fails",
      ]),
      taskBlock(2, ["  - **TEST FIRST:** n/a — docs."]),
      taskBlock(3, []),
    );
    expect(taskSizes(readTestFirst(plan))).toEqual([
      { task: 1, tests: 3, files: 2 },
      { task: 2, tests: 0, files: 0 },
      { task: 3, tests: 0, files: 0 },
    ]);
  });
});

describe("checkPlanText", () => {
  it("sizes each group and task, and lists each problem with its line", () => {
    const text = [
      "# Plan",
      groupBlock(1, okTask(1, 11), okTask(2, 2, 2)),
      "## Notes",
      "**TEST FIRST:** `b.test.ts` `stray` fails",
    ].join("\n");
    const check = checkPlanText(text);
    expect(check.groups).toEqual([
      expect.objectContaining({ group: 1, title: "Group 1", tasks: 2, tests: 13 }),
    ]);
    expect(check.sizes).toEqual([
      { task: 1, group: 1, tests: 11, files: 1 },
      { task: 2, group: 1, tests: 2, files: 2 },
    ]);
    expect(check.overCap).toEqual([{ task: 1, group: 1, tests: 11, files: 1 }]);
    expect(check.problems.map((p) => [p.line, p.kind])).toEqual([
      [5, "cap"],
      [text.split("\n").length, "stray"],
    ]);
  });

  it("refuses a task that depends on itself", () => {
    const text = groupBlock(1, okTask(1, 1, 1, ["  - **DEPENDS ON:** 1"]));
    expect(checkPlanText(text).problems).toEqual([
      { line: 4, kind: "depends", message: "TASK 1 depends on itself" },
    ]);
  });

  it("an unclosed code fence is reported as such, not as missing task markers", () => {
    const text = ["# Plan", "```text", groupBlock(1, okTask(1))].join("\n");
    expect(checkPlanText(text).problems.map((p) => p.message)).toEqual([
      "the code fence at line 2 is never closed; nothing after it is read",
    ]);
  });

  it("reads a CRLF plan's Reuse Inventory", () => {
    const text = [
      "# Plan",
      "",
      "## Reuse Inventory",
      "",
      "| Capability | File | Search performed | Existing candidates | Decision (EXTEND/NEW) | Justification |",
      "| --- | --- | --- | --- | --- | --- |",
      "| x | `src/new.ts` | rg x | none | NEW | nothing to extend |",
      "",
      groupBlock(1, okTask(1, 1, 1, ["  - **CREATE:** `made` in `src/new.ts`: new"])),
    ]
      .join("\n")
      .replace(/\n/g, "\r\n");
    expect(checkPlanText(text).problems).toEqual([]);
  });

  it("flags adjacent unticked groups that fit in one group", () => {
    const twoTested = [
      groupBlock(1, okTask(1, 4), okTask(2, 5)),
      groupBlock(2, okTask(3, 3), okTask(4, 2)),
    ].join("\n");
    const group2Line = twoTested.split("\n").indexOf("<!-- bkit:group 2 start -->") + 1;
    const testedCheck = checkPlanText(twoTested);
    expect(testedCheck.problems).toEqual([
      expect.objectContaining({ line: group2Line, kind: "packing" }),
    ]);
    expect(testedCheck.problems[0]!.message).toMatch(/groups?\s+1\b/i);
    expect(testedCheck.problems[0]!.message).toMatch(/\b2\b/);
    expect(testedCheck.problems[0]!.message).toMatch(/merg/i);

    const trailingZeroTest = [
      groupBlock(1, okTask(1, 4), okTask(2, 5)),
      groupBlock(
        2,
        taskBlock(3, ["  - **DONE WHEN:** done", "  - **TEST FIRST:** n/a — docs only."]),
        taskBlock(4, ["  - **DONE WHEN:** done", "  - **TEST FIRST:** n/a — rebuild only."]),
      ),
    ].join("\n");
    const tailLine = trailingZeroTest.split("\n").indexOf("<!-- bkit:group 2 start -->") + 1;
    const tailCheck = checkPlanText(trailingZeroTest);
    expect(tailCheck.problems).toEqual([
      expect.objectContaining({ line: tailLine, kind: "packing" }),
    ]);
    expect(tailCheck.problems[0]!.message).toMatch(/groups?\s+1\b/i);
    expect(tailCheck.problems[0]!.message).toMatch(/\b2\b/);
    expect(tailCheck.problems[0]!.message).toMatch(/merg/i);
  });

  it("allows adjacent groups whose merged tasks or tests exceed caps", () => {
    const atCap = [
      groupBlock(1, okTask(1, 8), okTask(2, 7)),
      groupBlock(2, okTask(3, 5), okTask(4, 3), okTask(5, 2)),
    ].join("\n");
    const atCapLine = atCap.split("\n").indexOf("<!-- bkit:group 2 start -->") + 1;
    expect(checkPlanText(atCap).problems).toEqual([
      expect.objectContaining({ line: atCapLine, kind: "packing" }),
    ]);

    const overTasks = [
      groupBlock(1, okTask(1), okTask(2), okTask(3)),
      groupBlock(2, okTask(4), okTask(5), okTask(6)),
    ].join("\n");
    expect(checkPlanText(overTasks).problems).toEqual([]);

    const overTests = [
      groupBlock(1, okTask(1, 8), okTask(2, 8)),
      groupBlock(2, okTask(3, 5), okTask(4, 5)),
    ].join("\n");
    expect(checkPlanText(overTests).problems).toEqual([]);

    const customCaps: TaskCaps = {
      ...CONFIG_DEFAULTS.tasks,
      maxPerGroup: 3,
      maxTestsPerGroup: 10,
    };
    const customOverTasks = [
      groupBlock(1, okTask(1, 2), okTask(2, 2)),
      groupBlock(2, okTask(3, 2), okTask(4, 2)),
    ].join("\n");
    expect(checkPlanText(customOverTasks, customCaps).problems).toEqual([]);

    const customOverTests = [
      groupBlock(1, okTask(1, 6)),
      groupBlock(2, okTask(2, 3), okTask(3, 2)),
    ].join("\n");
    expect(checkPlanText(customOverTests, customCaps).problems).toEqual([]);
  });

  it("ignores packing when an adjacent group has completed tasks", () => {
    const unticked = [groupBlock(1, okTask(1), okTask(2)), groupBlock(2, okTask(3))].join("\n");
    const group2Line = unticked.split("\n").indexOf("<!-- bkit:group 2 start -->") + 1;
    expect(checkPlanText(unticked).problems).toEqual([
      expect.objectContaining({ line: group2Line, kind: "packing" }),
    ]);

    const firstAllDone = [
      groupBlock(1, okTask(1, 1, 1, [], "x"), okTask(2, 1, 1, [], "x")),
      groupBlock(2, okTask(3)),
    ].join("\n");
    expect(checkPlanText(firstAllDone).problems).toEqual([]);

    const firstPartialDone = [
      groupBlock(1, okTask(1, 1, 1, [], "x"), okTask(2)),
      groupBlock(2, okTask(3)),
    ].join("\n");
    expect(checkPlanText(firstPartialDone).problems).toEqual([]);

    const secondDone = [
      groupBlock(1, okTask(1), okTask(2)),
      groupBlock(2, okTask(3, 1, 1, [], "x")),
    ].join("\n");
    expect(checkPlanText(secondDone).problems).toEqual([]);

    const threeGroups = [
      groupBlock(1, okTask(1, 1, 1, [], "x")),
      groupBlock(2, okTask(2)),
      groupBlock(3, okTask(3)),
    ].join("\n");
    const group3Line = threeGroups.split("\n").indexOf("<!-- bkit:group 3 start -->") + 1;
    const threeCheck = checkPlanText(threeGroups);
    expect(threeCheck.problems).toEqual([
      expect.objectContaining({ line: group3Line, kind: "packing" }),
    ]);
    expect(threeCheck.problems[0]!.message).toMatch(/groups?\s+2\b/i);
    expect(threeCheck.problems[0]!.message).toMatch(/\b3\b/);
  });
});

/** The first ```text fence in `md`, its indent removed; "" when there is none. */
function fencedText(md: string): string {
  const fence = /^( *)```text\n([\s\S]*?)^\1```/m.exec(md);
  if (!fence) return "";
  const indent = fence[1]!;
  return fence[2]!
    .split("\n")
    .map((l) => (l.startsWith(indent) ? l.slice(indent.length) : l))
    .join("\n");
}

/**
 * Issue task blocks wrapped as a plan: a Reuse Inventory NEW row per CREATE file and a
 * Supersession Inventory row per DELETE file, then the blocks.
 */
function asPlan(blocks: string): string {
  const parsed = parsePlanBlocks(blocks).tasks;
  const files = parsed.flatMap((t) => t.create.map((c) => c.file));
  const removed = parsed.flatMap((t) => t.delete.map((d) => d.file));
  return [
    "# Plan",
    "",
    "## Reuse Inventory",
    "",
    "| Capability | File | Search performed | Existing candidates | Decision (EXTEND/NEW) | Justification |",
    "| --- | --- | --- | --- | --- | --- |",
    ...files.map((f) => `| x | \`${f}\` | rg x | none | NEW | nothing to extend |`),
    ...(removed.length === 0
      ? []
      : [
          "",
          "## Supersession Inventory",
          "",
          "| Existing artifact | Replaced by | Decision | Justification |",
          "| --- | --- | --- | --- |",
          ...removed.map((f) => `| \`${f}\` | - | DELETE | replaced |`),
        ]),
    "",
    blocks,
  ].join("\n");
}

/** The task fields any task block in `text` shows, in `PLAN_FIELDS` order. */
function fieldsShown(text: string): PlanField[] {
  const tasks = parsePlanBlocks(text).tasks;
  const shown: Record<PlanField, (t: PlanTaskBlock) => boolean> = {
    CREATE: (t) => t.create.length > 0,
    READ: (t) => t.read.length > 0,
    UPDATE: (t) => t.update.length > 0,
    DELETE: (t) => t.delete.length > 0,
    "DEPENDS ON": (t) => t.dependsOn.length > 0,
    "DONE WHEN": (t) => (t.doneWhen ?? "") !== "",
    "TEST FIRST": (t) => (t.testFirst?.tests.length ?? 0) > 0,
    "TEST EXCEPTION": (t) => (t.testException?.tests.length ?? 0) > 0,
  };
  return PLAN_FIELDS.filter((f) => tasks.some(shown[f]));
}

describe("shipped task examples", () => {
  const CORE = path.resolve(__dirname, "../../..");
  const trackersExample = () => {
    const doc = fs.readFileSync(path.join(CORE, ".bkit/trackers.md"), "utf-8");
    const section = doc.slice(
      doc.indexOf("**Change shape syntax**"),
      doc.indexOf("**Machine-read lines**"),
    );
    return fencedText(section);
  };
  const changeFormTasks = () => {
    const form = parseYaml(
      fs.readFileSync(
        path.resolve(CORE, "../templates/.github/ISSUE_TEMPLATE/bkit-task.yml"),
        "utf-8",
      ),
    ) as { body: Array<{ id?: string; attributes: Record<string, string> }> };
    return form.body.find((b) => b.id === "tasks")!.attributes;
  };

  it("the shipped plan template's example parses", () => {
    const text = fs.readFileSync(path.join(CORE, "docs/templates/bkit-plan.md"), "utf-8");
    const check = checkPlanText(text);
    expect(check.problems).toEqual([]);
    expect(check.groups.map((g) => g.tasks)).toEqual([3]);
    // TASK 3 takes over TASK 2's test: reported, never a problem.
    expect(planTakeovers(text).map((t) => [t.task, t.from, t.name])).toEqual([
      [3, 2, "rejects an unknown status"],
    ]);
  });

  it("the change-shape example in trackers.md parses", () => {
    const example = trackersExample();
    expect(example).not.toBe("");
    const check = checkPlanText(asPlan(example));
    expect(check.problems).toEqual([]);
    expect(check.sizes.length).toBeGreaterThan(0);
  });

  it("change issue form example passes plan-check", () => {
    const { placeholder, description } = changeFormTasks();
    const check = checkPlanText(asPlan(placeholder!));
    expect(check.problems).toEqual([]);
    expect(fieldsShown(placeholder!)).toEqual([...PLAN_FIELDS]);
    for (const field of PLAN_FIELDS) expect(description).toContain(`**${field}**`);
    const { maxPerGroup, maxTestsPerGroup } = CONFIG_DEFAULTS.tasks;
    expect(description).toContain(
      `\`bkit.workflows.plan.tasks.maxPerGroup\` tasks (default ${maxPerGroup})`,
    );
    expect(description).toContain(
      `\`bkit.workflows.plan.tasks.maxTestsPerGroup\` **TEST FIRST** tests (default ${maxTestsPerGroup})`,
    );
  });

  it("trackers.md change example shows every task field", () => {
    expect(fieldsShown(trackersExample())).toEqual(fieldsShown(changeFormTasks().placeholder!));
  });

  const ROOT = path.resolve(CORE, "../..");
  const CAP_KEYS = Object.keys(CONFIG_DEFAULTS.tasks).sort();
  const capsNamed = (file: string) => taskCapDefaultsNamed(fs.readFileSync(file, "utf-8"));
  const defaultsOf = (named: { key: string; value: number }[]) =>
    named.map(({ key }) => ({ key, value: CONFIG_DEFAULTS.tasks[key as keyof TaskCaps] }));

  it.each([
    [
      "the shipped task form",
      path.resolve(CORE, "../templates/.github/ISSUE_TEMPLATE/bkit-task.yml"),
    ],
    ["this repo's task form", path.join(ROOT, ".github/ISSUE_TEMPLATE/bkit-task.yml")],
  ])("%s shows every plan cap with its settings default", (_name, file) => {
    const named = capsNamed(file);
    expect([...new Set(named.map((n) => n.key))].sort()).toEqual(CAP_KEYS);
    expect(named).toEqual(defaultsOf(named));
  });

  it.each([
    ["trackers.md", path.join(CORE, ".bkit/trackers.md")],
    ["README.md", path.join(CORE, ".bkit/README.md")],
  ])("%s shows each plan cap it names with its settings default", (_name, file) => {
    const named = capsNamed(file);
    expect(named.length).toBeGreaterThan(0);
    expect(named.every((n) => CAP_KEYS.includes(n.key))).toBe(true);
    expect(named).toEqual(defaultsOf(named));
  });

  it("this repo's task form shows the caps this repo's package.json sets", () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf-8")) as {
      bkit: { workflows: { plan: { tasks: Record<string, number> } } };
    };
    const named = capsNamed(path.join(ROOT, ".github/ISSUE_TEMPLATE/bkit-task.yml"));
    expect(named).toEqual(
      named.map(({ key }) => ({ key, value: pkg.bkit.workflows.plan.tasks[key] })),
    );
  });
});

describe("bkit tests plan-check", () => {
  const write = (rel: string, ...blocks: string[]) => {
    fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
    fs.writeFileSync(path.join(cwd, rel), `# Plan\n\n${blocks.join("\n\n")}\n`);
  };
  const check = (...extra: string[]) =>
    run(["--plan=plan.md", "--log=logs/check.md", ...extra], cwd, "plan-check");
  const report = () => fs.readFileSync(path.join(cwd, "logs/check.md"), "utf-8");
  const lineOf = (rel: string, text: string) =>
    fs
      .readFileSync(path.join(cwd, rel), "utf-8")
      .split("\n")
      .findIndex((l) => l.includes(text)) + 1;
  /** A Reuse Inventory table with one NEW row per file. */
  const inventory = (...files: string[]) =>
    [
      "## Reuse Inventory",
      "",
      "| Capability | File | Search performed | Existing candidates | Decision (EXTEND/NEW) | Justification |",
      "| --- | --- | --- | --- | --- | --- |",
      ...files.map((f) => `| x | \`${f}\` | rg x | none | NEW | nothing to extend |`),
    ].join("\n");
  /** A Derived Test Matrix table: its `cols`, then one row per `row` cell list. */
  const matrix = (cols: string[], ...rows: string[][]) =>
    [
      "## Derived Test Matrix",
      "",
      `| ${cols.join(" | ")} |`,
      `| ${cols.map(() => "---").join(" | ")} |`,
      ...rows.map((r) => `| ${r.join(" | ")} |`),
    ].join("\n");
  /** The matrix header the reader maps rows to tasks by. */
  const MATRIX = ["Test description", "Type", "Target file", "Task"];
  const EXPECTED_MATRIX_HEADER = "Test description | Type | Target file | Task";
  /** A Supersession Inventory table with one DELETE row per file. */
  const supersession = (...files: string[]) =>
    [
      "## Supersession Inventory",
      "",
      "| Existing artifact | Replaced by | Decision | Justification |",
      "| --- | --- | --- | --- |",
      ...files.map((f) => `| \`${f}\` | \`src/new.ts\` | DELETE | replaced |`),
    ].join("\n");

  it("reports a planned test of an open task whose name its file already carries, and never refuses for it", async () => {
    const tf = (n: number, name: string, box = " ") =>
      taskBlock(
        n,
        [
          "  - **DONE WHEN:** passes",
          "  - **TEST FIRST:**",
          `    - \`src/a.test.ts\` \`${name}\` fails`,
        ],
        box,
      );
    write("plan.md", groupBlock(1, tf(1, "adds a row"), tf(2, "counts rows")));
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, "src/a.test.ts"),
      "it('adds a row', () => {\n  expect(1).toBe(1);\n});\n",
    );
    const r = await check("--existence=report");
    expect(r.json.existing).toEqual([
      {
        line: lineOf("plan.md", "**TEST FIRST:**"),
        task: 1,
        test: "src/a.test.ts",
        name: "adds a row",
      },
    ]);
    expect(r.json.problems.map((p: { message: string }) => p.message).join("\n")).not.toContain(
      "adds a row",
    );
    expect(report()).toContain('already holds a test named "adds a row"');
    write("plan.md", groupBlock(1, tf(1, "adds a row", "x"), tf(2, "counts rows")));
    expect((await check("--existence=report")).json.existing).toEqual([]);
  });

  it("plan-check reports takeovers without refusing and leaves them out of existing", async () => {
    write(
      "plan.md",
      groupBlock(1, namingTask(1, [["src/a.test.ts", "adds a row"]], "x")),
      groupBlock(2, namingTask(2, [["src/a.test.ts", "adds a row"]])),
      matrix(MATRIX, ["a", "Unit", "`src/a.test.ts`", "1"], ["b", "Unit", "`src/a.test.ts`", "2"]),
    );
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, "src/a.test.ts"),
      "it('adds a row', () => {\n  expect(1).toBe(1);\n});\n",
    );
    const r = await check("--existence=report");
    expect(r.code).toBe(0);
    expect(r.json.takeovers).toEqual([
      {
        task: 2,
        from: 1,
        test: "src/a.test.ts",
        name: "adds a row",
        line: lineOf("plan.md", "**TASK 2:**") + 3,
        sameGroup: false,
      },
    ]);
    expect(r.json.existing).toEqual([]);
    expect(report()).toContain("## Tests that change hands (reported only)");
    expect(report()).toContain('TASK 2 takes over "adds a row" in `src/a.test.ts` from TASK 1');
  });

  it("states the caps the template and workflows doc name", () => {
    const { maxPerGroup, maxTestsPerGroup, maxTestsPerTask, maxTestFilesPerTask } =
      CONFIG_DEFAULTS.tasks;
    expect([maxPerGroup, maxTestsPerGroup, maxTestsPerTask, maxTestFilesPerTask]).toEqual([
      5, 25, 10, 3,
    ]);
  });

  const coreText = (rel: string) => fs.readFileSync(path.join(getCoreRoot(), rel), "utf-8");
  const mdFiles = (dir: string) =>
    fs
      .readdirSync(path.join(getCoreRoot(), dir))
      .filter((f) => f.endsWith(".md"))
      .sort();
  const bulletOf = (lines: string[], label: string) =>
    lines.filter((l) => l.startsWith(`- **${label}:**`)).join("\n");
  /** Prompts carrying the `TEST FIRST` or `Runbook tasks` bullet, with each bullet's text. */
  const sizingPrompts = () =>
    mdFiles("prompts")
      .map((f) => {
        const lines = coreText(`prompts/${f}`).split("\n");
        return {
          name: f.slice(0, -3),
          testFirst: bulletOf(lines, "TEST FIRST"),
          runbook: bulletOf(lines, "Runbook tasks"),
        };
      })
      .filter((p) => `${p.testFirst}${p.runbook}` !== "");
  /** Each `**Subagent:** Invoke` of one of `names`, with the Context line under it. */
  const invocationsOf = (names: Set<string>) =>
    mdFiles("workflows").flatMap((f) => {
      const lines = coreText(`workflows/${f}`).split("\n");
      return lines.flatMap((l, i) =>
        [...l.matchAll(/\*\*Subagent:\*\* Invoke `@([\w-]+)`/g)]
          .filter((m) => names.has(m[1]!))
          .map((m) => ({ at: `${f}:${i + 1} @${m[1]}`, context: lines[i + 1]! })),
      );
    });

  it("every prompt that sizes a task or group takes the caps from its Context", () => {
    // A planner sizes tasks while writing them; learning the caps only at the
    // plan check costs a plan round. The caps are a setting, so no prompt pins a number.
    const sizing = sizingPrompts();
    expect(sizing.length).toBeGreaterThan(0);
    expect(
      sizing.filter((p) => /\(default \d+\)/.test(`${p.testFirst}${p.runbook}`)).map((p) => p.name),
    ).toEqual([]);
    expect(
      sizing
        .filter((p) => p.testFirst !== "")
        .filter((p) => !p.testFirst.includes("within the per-task plan caps your Context names"))
        .map((p) => p.name),
    ).toEqual([]);
    expect(
      sizing
        .filter((p) => p.runbook !== "")
        .filter((p) => !p.runbook.includes("within the per-group plan caps your Context names"))
        .map((p) => p.name),
    ).toEqual([]);
    const invocations = invocationsOf(new Set(sizing.map((p) => p.name)));
    expect(invocations.length).toBeGreaterThan(0);
    expect(
      invocations
        .filter(
          (v) =>
            !v.context.includes(
              "Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.",
            ),
        )
        .map((v) => v.at),
    ).toEqual([]);
  });

  /** A build input file: an older issue body, then the one whose conditions the owner accepted. */
  const writeInput = (criteria: string[], decisions: string[]) =>
    fs.writeFileSync(
      path.join(cwd, "input.md"),
      [
        "## Session Prompt",
        "",
        "Build it.",
        "",
        "## Issue description",
        "",
        "### Success Criteria",
        "",
        "- A criterion an earlier version of the issue dropped.",
        "",
        "## Issue description",
        "",
        "### Success Criteria",
        "",
        ...criteria,
        "",
        "### Open Questions & Assumptions",
        "",
        ...decisions,
        "- **Assumption:** A condition written only in a task line is not checked.",
        "",
      ].join("\n"),
    );
  /** A plan that passes the check, with `lines` outside its task blocks. */
  const converted = (...lines: string[]) =>
    write("plan.md", lines.join("\n"), groupBlock(1, okTask(1)));
  const KEPT = "- A takeover group that a `Fix now` task adds is reported pending.";
  const LOST = "- A converted plan that lost a line is refused.";
  const DECIDED =
    "- **Decided (owner, 2026-12-29):** An interrupted takeover keeps today's fallback.";

  it("plan-check refuses a converted plan that lost a success criterion", async () => {
    writeInput([KEPT, LOST], []);
    converted("## Success Criteria", "", KEPT);
    expect((await check()).code).toBe(0);
    const r = await check("--input=input.md");
    expect(r.code, r.err).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({
        kind: "accepted",
        message: expect.stringContaining("A converted plan that lost a line is refused."),
      }),
    ]);
    expect(report()).toContain("`accepted`");

    const missing = await check("--input=nope.md");
    expect(missing.code).toBe(2);
    expect(missing.err).toContain("nope.md does not exist");
  });

  it("plan-check refuses a converted plan that lost an owner decision", async () => {
    writeInput([KEPT], [DECIDED]);
    converted("## Success Criteria", "", KEPT);
    const r = await check("--input=input.md");
    expect(r.code, r.err).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({
        kind: "accepted",
        message: expect.stringContaining("An interrupted takeover keeps today's fallback."),
      }),
    ]);
  });

  it("plan-check accepts a condition with other markers or quoted under Dropped", async () => {
    writeInput([KEPT, LOST], [DECIDED]);
    converted(
      "## Success Criteria",
      "",
      "1. A takeover group   that a `Fix now` task adds is reported pending.",
      "",
      "Decided (owner, 2026-12-29): An interrupted takeover keeps today's fallback.",
      "",
      "### Dropped",
      "",
      "* **A converted plan that lost a line is refused.**",
      "  Replaced by https://github.com/o/r/issues/1#issuecomment-2",
    );
    const r = await check("--input=input.md");
    expect(r.code, r.err).toBe(0);
    expect(r.json.problems).toEqual([]);

    // An input holding no accepted condition changes nothing.
    fs.writeFileSync(path.join(cwd, "input.md"), "## Session Prompt\n\nBuild it.\n");
    const none = await check("--input=input.md");
    expect(none.code, none.err).toBe(0);
    expect(none.json.problems).toEqual([]);
  });

  /** The exit code and problems of the plan check against `input.md`. */
  const compared = async () => {
    const r = await check("--input=input.md");
    return { code: r.code, problems: r.json.problems };
  };
  const HELD = { code: 0, problems: [] };
  /** The plan is refused for exactly the condition holding `text`. */
  const lostOnly = (text: string) => ({
    code: 1,
    problems: [
      expect.objectContaining({ kind: "accepted", message: expect.stringContaining(text) }),
    ],
  });

  /** An input of a session prompt heading and then `lines`. */
  const writeLines = (...lines: string[]) =>
    fs.writeFileSync(path.join(cwd, "input.md"), ["## Session Prompt", "", ...lines].join("\n"));
  /** The plan check could not read the input and names its line `line`. */
  const unreadAt = (line: number) => ({
    code: 1,
    problems: [
      expect.objectContaining({
        message: expect.stringMatching(new RegExp(`could not read the input.*\\b${line}\\b`)),
      }),
    ],
  });

  it("plan-check accepts a condition wrapped over two plan lines", async () => {
    writeInput([KEPT], [DECIDED]);
    converted(
      "## Success Criteria",
      "",
      "- A takeover group that a `Fix now` task adds",
      "  is reported pending.",
      "- **Decided (owner, 2026-12-29):** An interrupted takeover",
      "  keeps today's fallback.",
    );
    expect(await compared()).toEqual(HELD);

    // The issue body wraps the criterion, the plan does not.
    writeInput(["- A takeover group that a `Fix now` task adds", "  is reported pending."], []);
    converted("## Success Criteria", "", KEPT);
    expect(await compared()).toEqual(HELD);
  });

  it("plan-check accepts a criteria table with other separator padding", async () => {
    writeInput(["| Case | Result |", "|---|---|", "|red gate|fix round|"], []);
    const table = (result: string) =>
      converted(
        "## Success Criteria",
        "",
        "| Case     | Result    |",
        "| -------- | --------- |",
        `| red gate | ${result} |`,
      );
    table("fix round");
    expect(await compared()).toEqual(HELD);

    table("no round ");
    expect(await compared()).toEqual(lostOnly("fix round"));
  });

  it("plan-check accepts a condition the plan formatter rewrote", async () => {
    writeInput(
      ["* The check *must* stay green for __every__ host, see <https://example.com/a>."],
      [],
    );
    const rewritten = (verb: string) =>
      converted(
        "## Success Criteria",
        "",
        `- The check _${verb}_ stay green for **every** host, see https://example.com/a.`,
      );
    rewritten("must");
    expect(await compared()).toEqual(HELD);

    rewritten("may");
    expect(await compared()).toEqual(lostOnly("stay green"));
  });

  it("plan-check accepts a condition with emphasis marks on part of a word", async () => {
    const PLAIN = "- The gate STOPs on a red and cannot be restarted.";
    const MARKED = "- The gate **STOP**s on a red and can*not* be re***start***ed.";

    writeInput([MARKED], []);
    converted("## Success Criteria", "", PLAIN);
    expect(await compared()).toEqual(HELD);

    // The plan adds the marks, the issue body has none.
    writeInput([PLAIN], []);
    converted("## Success Criteria", "", MARKED);
    expect(await compared()).toEqual(HELD);

    // A changed or missing condition is still refused.
    writeInput([MARKED], []);
    converted("## Success Criteria", "", "- The gate STOPs on a green and cannot be restarted.");
    expect(await compared()).toEqual(lostOnly("on a red"));
    converted("## Success Criteria", "", "- Another condition.");
    expect(await compared()).toEqual(lostOnly("on a red"));

    // Underscores inside a name are part of it, not emphasis marks.
    writeInput(["- The field snake_case_name is kept."], []);
    converted("## Success Criteria", "", "- The field snake_case_name is kept.");
    expect(await compared()).toEqual(HELD);
    converted("## Success Criteria", "", "- The field snakecasename is kept.");
    expect(await compared()).toEqual(lostOnly("snake_case_name"));
  });

  it("plan-check ignores a multi-line HTML comment in the criteria", async () => {
    const hint = [
      "<!-- How will we know it works?",
      "Delete this hint before filing.",
      "- **Decided (owner, date):** an example only.",
      "-->",
    ];
    writeInput([...hint, KEPT], []);
    converted("## Success Criteria", "", KEPT);
    expect(await compared()).toEqual(HELD);

    // A criterion after the comment closes still counts.
    writeInput([...hint, KEPT, LOST], []);
    expect(await compared()).toEqual(lostOnly("A converted plan that lost a line is refused."));
  });

  it("plan-check accepts rare Markdown forms that change nothing", async () => {
    /** The criteria lines of the input, then the plan's. */
    const forms: Array<[string[], string[]]> = [
      // A bold mark beside an underscore of a name.
      [["- The **snake**_case_name field is kept."], ["- The snake_case_name field is kept."]],
      // A wrap before a number, in the plan and in the input.
      [
        ["- The gate stops after 30. Then it ends."],
        ["- The gate stops after", "  30. Then it ends."],
      ],
      [
        ["- The gate stops after", "  30. Then it ends."],
        ["- The gate stops after 30. Then it ends."],
      ],
      // A wrap before a table bar.
      [["- Run `a | b` to test."], ["- Run `a", "  | b` to test."]],
      [["- Choose a | b here."], ["- Choose a", "  | b here."]],
    ];
    for (const [input, plan] of forms) {
      writeInput(input, []);
      converted("## Success Criteria", "", ...plan);
      expect(await compared(), JSON.stringify([input, plan])).toEqual(HELD);
    }
  });

  it("plan-check refuses a change inside rare Markdown forms", async () => {
    const table = (row: string) => ["| Case | Result |", "|---|---|", row];
    /** The criteria lines of the input, the changed plan's, and text of the lost condition. */
    const forms: Array<[string[], string[], string]> = [
      // A changed number at the start of a wrapped line.
      [
        ["- The gate stops after", "  30. Then it ends."],
        ["- The gate stops after", "  60. Then it ends."],
        "The gate stops after",
      ],
      // Text after an escaped comment marker is visible.
      [["- Keep \\<!-- a --> here."], ["- Keep \\<!-- b --> here."], "Keep"],
      // Underscores in two table cells are not one pair of marks.
      [table("| _a | b_ |"), table("| a | b |"), "_a"],
      // Marks inside a double-backtick code span are code.
      [["- Keep ``_a_ ` b`` here."], ["- Keep ``a ` b`` here."], "_a_"],
      // These asterisks pair with nothing, so Markdown shows them.
      [["- Pass **kwargs and a*b on."], ["- Pass *kwargs and ab on."], "kwargs"],
    ];
    for (const [input, plan, lost] of forms) {
      writeInput(input, []);
      converted("## Success Criteria", "", ...plan);
      expect(await compared(), JSON.stringify([input, plan])).toEqual(lostOnly(lost));
    }
  });

  it("plan-check says it could not read an input whose criteria heading the parser misses", async () => {
    const criteria = ["", "- A b c.", "- D e f.", ""];
    converted("## Success Criteria", ...criteria);
    const writeRaw = (...lines: string[]) =>
      fs.writeFileSync(path.join(cwd, "input.md"), ["## Session Prompt", "", ...lines].join("\n"));

    for (const [before, heading] of [
      // The heading is part of the HTML block that `</details>` starts.
      [["Build it.", "", "</details>"], "## Success Criteria"],
      // Markdown accepts no non-breaking space after the `##`.
      [["Build it.", ""], "##\u00a0Success Criteria"],
    ] as Array<[string[], string]>) {
      writeRaw(...before, heading, ...criteria);
      // The missed heading is the only such line of the input.
      const at = lineOf("input.md", heading);
      const r = await compared();
      expect(r.code, JSON.stringify([before, heading])).toBe(1);
      expect(r.problems).toEqual([
        expect.objectContaining({ message: expect.stringContaining("could not read the input") }),
      ]);
      expect(r.problems[0].message).toMatch(new RegExp(`\\b${at}\\b`));
    }

    // Control: a heading inside a closed code block or a comment is no heading.
    writeRaw(
      ...["```md", "## Success Criteria", "- X y z.", "```", ""],
      ...["<!--", "## Success Criteria", "- Q r s.", "-->", ""],
      "## Success Criteria",
      ...criteria,
    );
    expect(await compared()).toEqual(HELD);
  });

  it("plan-check refuses a change in a wide table row, a link title or a decision below a table", async () => {
    const table = (row: string) => ["| Case | Result |", "|---|---|", row];
    const link = (title: string) => [`- See [https://a.b/c](https://a.b/c "${title}").`];
    const decided = "**Decided (owner, x):** Keep it.";
    /**
     * The input's criteria and the lines below its open questions, the plan's unchanged and changed
     * lines, and text of the lost condition.
     */
    const forms: Array<[string[], string[], string[], string[], string]> = [
      // A `|` in a code span without a backslash makes a cell beyond the header.
      [
        table("| x | Run `a | b` then stop |"),
        [],
        table("| x | Run `a | b` then stop |"),
        table("| x | Run `a | b` then go on |"),
        "then stop",
      ],
      // The title of a link whose text equals its address.
      [link("one"), [], link("one"), link("two"), "https://a.b/c"],
      // Markdown reads a line directly below a table as one more row. This table is no criterion,
      // so only the decision counts.
      [[KEPT], [...table("| c | d |"), decided], [KEPT, "", decided], [KEPT], "Keep it."],
    ];
    for (const [criteria, below, same, changed, lost] of forms) {
      writeInput(criteria, below);
      converted("## Success Criteria", "", ...same);
      expect(await compared(), JSON.stringify([criteria, same])).toEqual(HELD);
      converted("## Success Criteria", "", ...changed);
      expect(await compared(), JSON.stringify([criteria, changed])).toEqual(lostOnly(lost));
    }
  });

  it("plan-check accepts a link text with emphasis and an escaped bracket", async () => {
    const see = (text: string) => `- See [${text} page](https://a.b/c).`;
    writeInput([see("the **a** \\[b\\]")], []);
    converted("## Success Criteria", "", see("the a \\[b\\]"));
    expect(await compared()).toEqual(HELD);

    // A changed link text is still refused.
    converted("## Success Criteria", "", see("the a \\[c\\]"));
    expect(await compared()).toEqual(lostOnly("See"));
  });

  it("plan-check says it could not read an input whose open code block is closed by a later one", async () => {
    converted("## Success Criteria", "", "- A b c.");
    // The indented closing marks leave the list item, so they open a block that hides the criteria.
    const open = ["1. Run the command:", "   ```bash", "npm test", "   ```", ""];
    const criteria = ["## Success Criteria", "", "- A b c.", "- D e f.", ""];

    for (const marks of ["```js", "```"]) {
      writeLines(...open, ...criteria, marks, "x();", "```");
      // The first missed line of the input is the hidden heading.
      const at = lineOf("input.md", "## Success Criteria");
      expect(await compared(), marks).toEqual(unreadAt(at));
    }
  });

  it("plan-check reports a missed heading between comment marks that are no comment", async () => {
    converted("## Success Criteria", "", "- A b c.");

    // Marks in a code span, or behind a backslash, open no comment.
    for (const opening of ["Write `<!--` here.", "Write \\<!-- here."]) {
      // The heading is part of the HTML block that `</details>` starts.
      writeLines(
        ...[opening, "", "</details>"],
        ...["## Success Criteria", "", "- A b c.", "- D e f.", ""],
        "End it with `-->`.",
      );
      const at = lineOf("input.md", "## Success Criteria");
      expect(await compared(), opening).toEqual(unreadAt(at));
    }
  });

  it("plan-check accepts a criteria heading quoted in an indented or a four-mark code block", async () => {
    converted("## Success Criteria", "", "- A b c.", "- D e f.");
    const criteria = ["", "## Success Criteria", "", "- A b c.", "- D e f.", ""];

    for (const quoted of [
      // The four marks close only at four marks, so the three-mark block inside is text.
      ["````md", "```md", "## Success Criteria", "- X y z.", "```", "````"],
      // An indented block has no closing marks to miss.
      ["    ## Success Criteria", "    - X y z."],
    ]) {
      writeLines("Build it.", "", ...quoted, ...criteria);
      expect(await compared(), JSON.stringify(quoted)).toEqual(HELD);
    }
  });

  it("plan-check accepts a bold Success criteria line that is no heading", async () => {
    converted("## Success Criteria", "", "- A b c.");

    // A line without a `#` is no missed heading.
    for (const line of ["- **Success criteria:**", "**Success Criteria**"]) {
      writeLines("Build it.", "", line);
      expect(await compared(), line).toEqual(HELD);
    }

    // Control: the heading that `</details>` hides holds a `#`, so it is still reported.
    writeLines("Build it.", "", "</details>", "## Success Criteria", "", "- A b c.");
    const at = lineOf("input.md", "## Success Criteria");
    expect(await compared()).toEqual(unreadAt(at));
  });

  /** An input as `bkit workflow input` writes it: each part under its own heading. */
  const writeParts = (...parts: Array<[heading: string, ...lines: string[]]>) =>
    fs.writeFileSync(
      path.join(cwd, "input.md"),
      parts.map(([heading, ...lines]) => `## ${heading}\n\n${lines.join("\n")}\n`).join("\n"),
    );
  const PROMPT = "Session Prompt — this run's, newer than everything below";
  const DESCRIPTION = "Issue description — oldest";
  const FIRST_COMMENT = "Issue comment — posted 2026-12-28T09:00:00Z";
  const LAST_COMMENT = "Issue comment — posted 2026-12-29T09:00:00Z";
  const PLAN_PART = "Plan — docs/plans/202612/1316-x-plan.md — last committed 2026-12-29T10:00:00Z";
  /** A code block that no line of its part closes. */
  const LEFT_OPEN = ["The log ends here:", "", "```text", "npm test"];

  it("plan-check still finds a lost criterion after an unclosed fence in an earlier part", async () => {
    // The open block hides the later criteria, so the check stops at their heading.
    for (const earlier of [DESCRIPTION, FIRST_COMMENT]) {
      writeParts(
        [PROMPT, "Build it."],
        [earlier, ...LEFT_OPEN],
        [LAST_COMMENT, "## Success Criteria", "", KEPT, LOST],
      );
      const at = lineOf("input.md", "## Success Criteria");
      converted("## Success Criteria", "", KEPT);
      expect(await compared(), earlier).toEqual(unreadAt(at));
      converted("## Success Criteria", "", KEPT, LOST);
      expect(await compared(), earlier).toEqual(unreadAt(at));
    }
  });

  it("plan-check reads the criteria after a session prompt that leaves a code fence open", async () => {
    writeParts(
      [PROMPT, ...LEFT_OPEN],
      [DESCRIPTION, "### Success Criteria", "", KEPT, LOST],
      [LAST_COMMENT, "```md", "## Success Criteria", "- X y z.", "```"],
    );
    // A later block's closing marks end the open one, so the check stops at the hidden heading.
    const at = lineOf("input.md", "### Success Criteria");
    converted("## Success Criteria", "", KEPT);
    expect(await compared()).toEqual(unreadAt(at));
    converted("## Success Criteria", "", KEPT, LOST);
    expect(await compared()).toEqual(unreadAt(at));
  });

  it("plan-check reads the existing plan's criteria after a comment that leaves a code fence open", async () => {
    writeParts(
      [PROMPT, "Build it."],
      [DESCRIPTION, "### Success Criteria", "", "- A criterion the plan replaced."],
      [FIRST_COMMENT, ...LEFT_OPEN],
      [PLAN_PART, "# X Implementation Plan", "", "## Success Criteria", "", KEPT, LOST],
    );
    // The open block hides the plan's heading, two lines below its title, so the check stops there.
    const at = lineOf("input.md", "# X Implementation Plan") + 2;
    converted("## Success Criteria", "", KEPT);
    expect(await compared()).toEqual(unreadAt(at));
    converted("## Success Criteria", "", KEPT, LOST);
    expect(await compared()).toEqual(unreadAt(at));
  });

  it("plan-check says it could not read an input whose code block holds a line that leaves its list item", async () => {
    writeParts(
      [PROMPT, "Build it."],
      [
        DESCRIPTION,
        ...["1. Run the command:", "   ```bash", "npm test", "   ```", ""],
        ...["## Success Criteria", "", KEPT, LOST],
      ],
    );
    converted("## Success Criteria", "", KEPT);
    // The hidden heading is the first missed line, counted from the start of the file.
    const at = lineOf("input.md", "## Success Criteria");
    expect(await compared()).toEqual(unreadAt(at));
  });

  it("plan-check says it could not read an input whose code block closes outside its list item", async () => {
    writeParts(
      [PROMPT, "Build it."],
      [
        DESCRIPTION,
        ...["- Run the command:", "  ```", "  npm test", "```", ""],
        ...["## Success Criteria", "", KEPT, LOST],
      ],
    );
    converted("## Success Criteria", "", KEPT);
    const at = lineOf("input.md", "## Success Criteria");
    expect(await compared()).toEqual(unreadAt(at));
  });

  it("plan-check ignores a comment that runs on after text or a list marker", async () => {
    converted("## Success Criteria", "", "- A b c. Then d.", "- e");

    for (const lines of [
      ["- A b c. <!-- hint one", "  hint two --> Then d.", "- e"],
      ["- A b c. <!-- hint one", "  hint two", "  hint three -->", "  Then d.", "- e"],
      ["- A b c. Then d.", "- <!-- hint one", "  hint two -->", "- e"],
    ]) {
      writeInput(lines, []);
      expect(await compared()).toEqual(HELD);
    }

    // A marker that no `-->` closes before the next item hides nothing.
    writeInput(["- A b c. Then d. <!--", "- A converted plan --> is refused.", "- e"], []);
    expect(await compared()).toEqual({
      code: 1,
      problems: [
        expect.objectContaining({ message: expect.stringContaining("<!--") }),
        expect.objectContaining({ message: expect.stringContaining("A converted plan") }),
      ],
    });
  });

  it("plan-check ignores a comment block in every container and hides no condition after it", async () => {
    /** The lines before a comment block, its opening prefix and the prefix of its later lines. */
    const forms: Array<[string[], string, string]> = [
      [["- A b c.", ""], "", ""],
      [["- A b c.", ""], " ", ""],
      [["- A b c."], "- ", "  "],
      [["- A b c."], "-\t", "\t"],
      [["- A b c."], "10. ", "    "],
      [["- A b c."], "  ", "  "],
      [["- A b c."], "  - ", "    "],
      [["- A b c.", ""], "> ", "> "],
      [["- A b c.", ""], "> - ", ">   "],
      [["- A b c."], "- > ", "  > "],
    ];
    for (const [before, open, next] of forms) {
      for (const inner of ["", "- x y", "```", "## Notes", "| x |", DECIDED]) {
        converted("## Success Criteria", "", "- A b c.", "- D e f.");
        const comment = [`${open}<!-- hint`, next + inner, `${next}hint -->`];
        writeInput([...before, ...comment, "- D e f."], []);
        expect(await compared(), JSON.stringify(comment)).toEqual(HELD);

        // The text after the closing marker still counts.
        const tail = [...comment.slice(0, 2), `${next}hint --> G h i.`];
        writeInput([...before, ...tail, "- D e f."], []);
        expect(await compared(), JSON.stringify(tail)).toEqual(lostOnly(": G h i."));
      }

      // A marker with no `-->` of its own hides neither the next item nor a later comment's text.
      converted("## Success Criteria", "", "- A b c.", `${open}<!-- hint`, "");
      writeInput([...before, `${open}<!-- hint`, "", "- D e f.", "", "<!-- note -->"], []);
      expect(await compared(), JSON.stringify(open)).toEqual(lostOnly(": D e f."));
    }

    // A list item ends its comment, whatever follows further down.
    converted("## Success Criteria", "", "- A b c.", "- <!-- hint");
    writeInput(["- A b c.", "- <!-- hint", "- D e f. --> G"], []);
    expect(await compared()).toEqual(lostOnly("D e f."));
  });

  it("plan-check ends a comment inside a paragraph with that paragraph", async () => {
    converted("## Success Criteria", "", "- A b c. Then d.");
    for (const lines of [
      ["- A b c. <!-- hint", "| x |", "  hint --> Then d."],
      ["- A b c. <!-- hint", `  ${DECIDED.slice(2)}`, "  --> Then d."],
      ["- [ ] A b c. <!-- hint", "hint --> Then <!-- x --> d."],
      ["> A b c. <!-- hint", "> hint --> Then d."],
    ]) {
      writeInput(lines, []);
      expect(await compared(), JSON.stringify(lines)).toEqual(HELD);
    }

    for (const rest of [
      ["", "  hint -->"],
      ["  - x y", "  hint -->"],
      ["  ```", "  hint -->", "  ```"],
      ["> hint -->"],
      ["  x y <!-- z -->"],
    ]) {
      converted("## Success Criteria", "", "- A b c. <!-- hint", ...rest);
      writeInput(["- A b c. <!-- hint", ...rest, "- D e f."], []);
      expect(await compared(), JSON.stringify(rest)).toEqual(lostOnly(": D e f."));
    }
  });

  it("plan-check ends a code fence with the quote or list item it opens in", async () => {
    converted("## Success Criteria", "", "- A b c.");
    for (const lines of [
      // Never closed: the fence ends with its container.
      ["> ```", "> error text", "", "More text."],
      ["> ~~~", "> error text", "More text."],
      ["- ```", "  error text", "", "More text."],
      ["- step", "", "  ```", "  error text", "- next"],
      ["1. > ```", "   > error text", "   More text."],
      ["> - ```", ">   error text", "> More text."],
      ["- - ```", "    error text", "  - next"],
      // Closed: the fence after a marker opens on that line.
      ["- ```js", "  x", "  ```"],
      ["10. ~~~", "    x", "", "    ~~~"],
      ["> - ```", ">   x", ">   ```"],
      // The closing marks of another container are text or a new fence.
      ["```", "> ```", "- ```", "```"],
      ["> ```", "```", "x", "```"],
      ["- ```", "```", "x", "```"],
      // Not a fence: indented code, or text of the open paragraph.
      ["Text.", "", "    ```", "", "More text."],
      ["The total is", "14. ```"],
      ["-", "", "  ```", "x", "```"],
      ["    code", "2. ```", "   x", "   ```"],
      ["- z", "````", "x", "````"],
      // A comment kept as text ends the fence that opens in it.
      ["<!-- hint", "```", "<!-- note -->"],
    ]) {
      for (const heading of ["## Success Criteria", "### Success Criteria"]) {
        fs.writeFileSync(
          path.join(cwd, "input.md"),
          [...lines, "", heading, "", "- A b c.", "- D e f.", ""].join("\n"),
        );
        expect(await compared(), JSON.stringify(lines)).toEqual(lostOnly(": D e f."));
      }
    }
  });

  it("plan-check reads on after a quoted heading in the criteria", async () => {
    for (const title of ["Notes", "Success Criteria"]) {
      const quote = ["- A b c.", "", `> ## ${title}`, ">", "> - x"];
      converted("## Success Criteria", "", ...quote);
      writeInput([...quote, "", "- D e f."], []);
      expect(await compared(), title).toEqual(lostOnly(": D e f."));
    }

    // Neither does an indented heading end the section, and the plan formatter may move it.
    converted("## Success Criteria", "", "- A b c.", "", "### Notes");
    writeInput(["- A b c.", "", " ### Notes", "", "- D e f."], []);
    expect(await compared()).toEqual(lostOnly(": D e f."));
  });

  it("plan-check refuses a condition with words added before or after it", async () => {
    const condition = "The refusal lifts for every host";
    writeInput([`- ${condition}`], []);
    const plan = (...lines: string[]) => converted("## Success Criteria", "", ...lines);

    plan(`- ${condition}`);
    expect(await compared()).toEqual(HELD);

    for (const changed of [
      [`- ${condition} except Codex and OpenCode, which stay refused`],
      [`- Not needed: ${condition}`],
      // The exception sits on the item's wrapped line.
      [`- ${condition}`, "  except Codex and OpenCode, which stay refused"],
    ]) {
      plan(...changed);
      expect(await compared()).toEqual(lostOnly(condition));
    }

    // Under `### Dropped`, the link to the replacing comment may follow it.
    plan("### Dropped", "", `- ${condition} https://github.com/o/r/issues/1#issuecomment-2`);
    expect(await compared()).toEqual(HELD);

    writeInput([], [DECIDED]);
    plan(`${DECIDED} Except on Codex.`);
    expect(await compared()).toEqual(lostOnly("An interrupted takeover keeps today's fallback."));
  });

  it("plan-check refuses a task without DONE WHEN", async () => {
    write("plan.md", groupBlock(1, okTask(1), taskBlock(2, testFirstField(1))));
    const r = await check();
    expect(r.code).toBe(1);
    const at = lineOf("plan.md", "<!-- bkit:task 2 start -->");
    expect(r.json.problems).toEqual([
      expect.objectContaining({ line: at, message: expect.stringContaining("TASK 2") }),
    ]);
    expect(report()).toContain(`\`plan.md:${at}\``);
    expect(report()).toContain("DONE WHEN");
  });

  it("plan-check refuses DEPENDS ON a later group", async () => {
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { workflows: { plan: { tasks: { maxPerGroup: 1 } } } } }),
    );
    write(
      "plan.md",
      groupBlock(1, okTask(1, 1, 1, ["  - **DEPENDS ON:** TASK 2"])),
      groupBlock(2, okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({
        kind: "depends",
        message: expect.stringMatching(/TASK 1 depends on TASK 2.*later group/),
      }),
    ]);
    write("plan.md", groupBlock(1, okTask(1, 1, 1, ["  - **DEPENDS ON:** TASK 9"])));
    expect((await check()).json.problems[0].message).toContain("TASK 9 does not exist");
  });

  it("plan-check refuses an UPDATE symbol missing from its file", async () => {
    fs.mkdirSync(path.join(cwd, "src"));
    fs.writeFileSync(path.join(cwd, "src/a.ts"), "export function realName() {}\n");
    write(
      "plan.md",
      groupBlock(
        1,
        okTask(1, 1, 1, [
          "  - **UPDATE:** `realName` in `src/a.ts`: keep",
          "  - **UPDATE:** `inventedName` in `src/a.ts`: change",
          "  - **READ:** `src/gone.ts`: context",
        ]),
      ),
    );
    let r = await check();
    expect(r.code).toBe(1);
    expect(r.json.existence.map((e: { message: string }) => e.message)).toEqual([
      expect.stringContaining("`inventedName` is not in `src/a.ts`"),
      expect.stringContaining("`src/gone.ts` does not exist"),
    ]);
    r = await check("--existence=report");
    expect(r.code).toBe(0);
    expect(r.json.existence).toHaveLength(2);
    expect(report()).toContain("`inventedName` is not in `src/a.ts`");
    expect((await check("--existence=maybe")).code).toBe(2);
  });

  it("plan-check matches a Markdown heading symbol", async () => {
    fs.mkdirSync(path.join(cwd, "docs"));
    fs.writeFileSync(path.join(cwd, "docs/t.md"), "# Trackers\n\n## Issue shapes\n\nText.\n");
    write(
      "plan.md",
      groupBlock(
        1,
        okTask(1, 1, 1, [
          "  - **UPDATE:** § Issue shapes in `docs/t.md`: show blocks",
          "  - **READ:** `tracker.labels.ready` in `docs/t.md`: not a heading",
        ]),
      ),
    );
    const r = await check();
    expect(r.json.existence).toEqual([
      expect.objectContaining({
        message: "TASK 1: `ready` (last segment of `tracker.labels.ready`) is not in `docs/t.md`",
      }),
    ]);
    fs.appendFileSync(path.join(cwd, "docs/t.md"), "Set `tracker.labels.ready`.\n");
    expect((await check()).code).toBe(0);
  });

  it("plan-check matches a heading exactly, in a CRLF file too", async () => {
    fs.mkdirSync(path.join(cwd, "docs"));
    fs.writeFileSync(path.join(cwd, "docs/w.md"), "# W\r\n\r\n## Step 10\r\n\r\n## Step 2 ##\r\n");
    write(
      "plan.md",
      groupBlock(
        1,
        okTask(1, 1, 1, [
          "  - **UPDATE:** § Step 1 in `docs/w.md`: not Step 10",
          "  - **UPDATE:** § Step 2 in `docs/w.md`: closing hashes",
          "  - **UPDATE:** § Step 10 in `docs/w.md`: there",
        ]),
      ),
    );
    expect((await check()).json.existence.map((e: { message: string }) => e.message)).toEqual([
      "TASK 1: no heading `Step 1` in `docs/w.md`",
    ]);
  });

  it("plan-check walks a dotted key through indented JSON, YAML and TOML", async () => {
    fs.writeFileSync(
      path.join(cwd, "conf.json"),
      JSON.stringify(
        { bkit: { workflows: { tasks: { maxPerGroup: 3 } } }, other: { maxTestsPerTask: 1 } },
        null,
        2,
      ),
    );
    fs.writeFileSync(
      path.join(cwd, "conf.yml"),
      "bkit:\n  workflows:\n    tasks:\n      maxPerGroup: 3\nlimit: 1\n",
    );
    fs.writeFileSync(path.join(cwd, "conf.toml"), "[bkit.workflows.tasks]\nmaxPerGroup = 3\n");
    write(
      "plan.md",
      groupBlock(
        1,
        okTask(1, 1, 1, [
          "  - **READ:** `bkit.workflows.tasks.maxPerGroup` in `conf.json`: there",
          "  - **READ:** `bkit.workflows.tasks.maxTestsPerTask` in `conf.json`: only elsewhere",
          "  - **READ:** `bkit.workflows.tasks.maxPerGroup` in `conf.yml`: nested",
          "  - **READ:** `bkit.limit` in `conf.yml`: segments out of place",
          "  - **READ:** `bkit.workflows.tasks.maxPerGroup` in `conf.toml`: table and key",
          "  - **READ:** `bkit.maxPerGroup` in `conf.toml`: no such table",
        ]),
      ),
    );
    expect((await check()).json.existence.map((e: { message: string }) => e.message)).toEqual([
      "TASK 1: `bkit.workflows.tasks.maxTestsPerTask` is not in `conf.json`",
      "TASK 1: `bkit.limit` is not in `conf.yml`",
      "TASK 1: `bkit.maxPerGroup` is not in `conf.toml`",
    ]);
  });

  it("plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON", async () => {
    fs.mkdirSync(path.join(cwd, "src"));
    fs.writeFileSync(
      path.join(cwd, "src/settings.ts"),
      "export const CONFIG_DEFAULTS = { tasks: { maxPerGroup: 3 } };\n",
    );
    fs.writeFileSync(
      path.join(cwd, "compact.json"),
      '{"bkit":{"workflows":{"tasks":{"maxPerGroup":3}}}}\n',
    );
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 3 } } } }, null, 2),
    );
    write(
      "plan.md",
      groupBlock(
        1,
        okTask(1, 1, 1, [
          "  - **UPDATE:** `CONFIG_DEFAULTS.tasks.maxPerGroup` in `src/settings.ts`: nested member",
          "  - **UPDATE:** `CONFIG_DEFAULTS.tasks.gone` in `src/settings.ts`: no such member",
          "  - **READ:** `bkit.workflows.tasks.maxPerGroup` in `compact.json`: one line",
          "  - **READ:** `bkit.nonsense.tasks` in `package.json`: segments out of place",
        ]),
      ),
    );
    expect((await check()).json.existence.map((e: { message: string }) => e.message)).toEqual([
      "TASK 1: `gone` (last segment of `CONFIG_DEFAULTS.tasks.gone`) is not in `src/settings.ts`",
      "TASK 1: `bkit.nonsense.tasks` is not in `package.json`",
    ]);
  });

  it("plan-check skips existence on ticked tasks", async () => {
    fs.mkdirSync(path.join(cwd, "src"));
    fs.writeFileSync(path.join(cwd, "src/a.ts"), "export function renamed() {}\n");
    write(
      "plan.md",
      groupBlock(1, okTask(1, 1, 1, ["  - **UPDATE:** `oldName` in `src/a.ts`: rename"], "x")),
    );
    const r = await check();
    expect(r.code).toBe(0);
    expect(r.json.existence).toEqual([]);
  });

  it("plan-check refuses CREATE without a Reuse Inventory NEW row", async () => {
    const create = ["  - **CREATE:** `countThreads` in `src/threads.ts`: count open threads"];
    write("plan.md", groupBlock(1, okTask(1, 1, 1, create)));
    let r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({
        kind: "inventory",
        message: expect.stringContaining("`src/threads.ts`"),
      }),
    ]);
    write("plan.md", inventory("src/threads.ts"), groupBlock(1, okTask(1, 1, 1, create)));
    r = await check();
    expect(r.code).toBe(0);
  });

  it("plan-check refuses an unmapped matrix row", async () => {
    write(
      "plan.md",
      matrix(
        MATRIX,
        ["case a", "Unit", "`t0.test.ts`", ""],
        ["case b", "Unit", "`t0.test.ts`", "1"],
      ),
      groupBlock(1, okTask(1)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "matrix", line: lineOf("plan.md", "| case a") }),
    ]);
    expect(report()).toContain("row maps to no task");
  });

  it("plan-check refuses a delete with no supersession row", async () => {
    fs.mkdirSync(path.join(cwd, "src"));
    fs.writeFileSync(path.join(cwd, "src/old.ts"), "export const oldThing = 1;\n");
    const del = ["  - **DELETE:** `oldThing` in `src/old.ts`: gone"];
    write("plan.md", groupBlock(1, okTask(1, 1, 1, del)));
    let r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "supersession", line: lineOf("plan.md", "**DELETE:**") }),
    ]);
    expect(r.json.problems[0].message).toContain("src/old.ts");
    write("plan.md", supersession("src/old.ts"), groupBlock(1, okTask(1, 1, 1, del)));
    r = await check();
    expect(r.code).toBe(0);
  });

  it("plan-check refuses a matrix row mapped to two tasks", async () => {
    write(
      "plan.md",
      matrix(
        MATRIX,
        ["case a", "Unit", "`t0.test.ts`", "1"],
        ["case b", "Unit", "`t0.test.ts`", "2"],
        ["case c", "Unit", "`t0.test.ts`", "1, 2"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "matrix", line: lineOf("plan.md", "| case c") }),
    ]);
    expect(r.json.problems[0].message).toContain("TASK 1");
    expect(r.json.problems[0].message).toContain("TASK 2");
  });

  it("plan-check refuses rows left in the old column order under the template header", async () => {
    write(
      "plan.md",
      matrix(
        MATRIX,
        ["case a", "Unit", "2", "`t1.test.ts`"],
        ["case b", "Unit", "1", "`t2.test.ts`"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    const lines = r.json.problems
      .filter((p: { kind: string }) => p.kind === "matrix")
      .map((p: { line: number }) => p.line);
    expect(lines).toContain(lineOf("plan.md", "| case a"));
    expect(lines).toContain(lineOf("plan.md", "| case b"));
  });

  it("plan-check refuses rows with an extra cell under the template header", async () => {
    write(
      "plan.md",
      matrix(
        MATRIX,
        ["1", "case a", "Unit", "`t1.test.ts`", "1"],
        ["2", "case b", "Unit", "`t2.test.ts`", "2"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    const lines = r.json.problems
      .filter((p: { kind: string }) => p.kind === "matrix")
      .map((p: { line: number }) => p.line);
    expect(lines).toContain(lineOf("plan.md", "| 1 | case a"));
    expect(lines).toContain(lineOf("plan.md", "| 2 | case b"));
  });

  it("plan-check refuses a task no matrix row maps to", async () => {
    write(
      "plan.md",
      matrix(MATRIX, ["case a", "Unit", "`t0.test.ts`", "1"]),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({
        kind: "matrix",
        line: lineOf("plan.md", "<!-- bkit:task 2 start -->"),
      }),
    ]);
    expect(r.json.problems[0].message).toContain("TASK 2");
  });

  it("plan-check accepts a matrix that maps every test-bearing task", async () => {
    write(
      "plan.md",
      matrix(
        MATRIX,
        ["case a", "Unit", "`t0.test.ts`", "1"],
        ["case b", "Unit", "`t1.test.ts`", "2"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(0);
    expect(r.json.problems).toEqual([]);
    // The same plan minus one row is refused: the acceptance is the mapping, not the section.
    write(
      "plan.md",
      matrix(MATRIX, ["case a", "Unit", "`t0.test.ts`", "1"]),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const missing = await check();
    expect(missing.code).toBe(1);
  });

  it("plan-check refuses a matrix header with no Task column, naming the column to add", async () => {
    write(
      "plan.md",
      matrix(
        ["Test description", "Type", "Target file"],
        ["case a", "Unit", "`t0.test.ts`"],
        ["case b", "Unit", "`t1.test.ts`"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "matrix", line: lineOf("plan.md", "| Test description") }),
    ]);
    expect(r.json.problems[0].message).toContain("Task");
    expect(r.json.problems[0].message).toContain("Test description | Type | Target file | Task");
    expect(report().match(/`matrix`/g)).toHaveLength(1);
  });

  it("plan-check refuses a matrix header with an extra leading # column", async () => {
    write(
      "plan.md",
      matrix(
        ["#", "Test description", "Type", "Target file", "Task"],
        ["1", "case a", "Unit", "`t0.test.ts`", "1"],
        ["2", "case b", "Unit", "`t1.test.ts`", "2"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems[0]).toEqual(
      expect.objectContaining({ kind: "matrix", line: lineOf("plan.md", "| #") }),
    );
    expect(r.json.problems[0].message).toContain(EXPECTED_MATRIX_HEADER);
    const lines = r.json.problems.map((p: { line: number }) => p.line);
    expect(lines).toContain(lineOf("plan.md", "| 1 | case a"));
    expect(lines).toContain(lineOf("plan.md", "| 2 | case b"));
  });

  it("plan-check refuses a matrix header with Task not last", async () => {
    write(
      "plan.md",
      matrix(
        ["Test description", "Type", "Task", "Target file"],
        ["case a", "Unit", "1", "`t0.test.ts`"],
        ["case b", "Unit", "2", "`t1.test.ts`"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "matrix", line: lineOf("plan.md", "| Test description") }),
    ]);
    expect(r.json.problems[0].message).toContain(EXPECTED_MATRIX_HEADER);
    expect(report().match(/`matrix`/g)).toHaveLength(1);
  });

  it("plan-check refuses synonym matrix column names", async () => {
    write(
      "plan.md",
      matrix(
        ["Behaviour", "Tier", "Target file", "Task"],
        ["case a", "Unit", "`t0.test.ts`", "1"],
        ["case b", "Unit", "`t1.test.ts`", "2"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "matrix", line: lineOf("plan.md", "| Behaviour") }),
    ]);
    expect(r.json.problems[0].message).toContain(EXPECTED_MATRIX_HEADER);
    expect(report().match(/`matrix`/g)).toHaveLength(1);
  });

  it("plan-check refuses a matrix header with no closing pipe", async () => {
    const lines = matrix(
      MATRIX,
      ["case a", "Unit", "`t0.test.ts`", "1"],
      ["case b", "Unit", "`t1.test.ts`", "2"],
    ).split("\n");
    const head = lines.findIndex((l) => l.startsWith("| Test description"));
    lines[head] = lines[head].replace(/ \|$/, "");
    write("plan.md", lines.join("\n"), groupBlock(1, okTask(1), okTask(2)));
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "matrix", line: lineOf("plan.md", "| Test description") }),
    ]);
    expect(r.json.problems[0].message).toContain(EXPECTED_MATRIX_HEADER);
  });

  it("plan-check accepts the template matrix header in any letter case", async () => {
    write(
      "plan.md",
      matrix(
        ["test DESCRIPTION", " TYPE", "target File ", "TASK"],
        ["case a", "Unit", "`t0.test.ts`", "1"],
        ["case b", "Unit", "`t1.test.ts`", "2"],
      ),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const r = await check();
    expect(r.code).toBe(0);
    expect(r.json.problems).toEqual([]);
  });

  it("plan-check refuses a Task cell naming an undefined task", async () => {
    write(
      "plan.md",
      matrix(
        MATRIX,
        ["case a", "Unit", "`t0.test.ts`", "1"],
        ["case b", "Unit", "`t1.test.ts`", "9"],
      ),
      groupBlock(1, okTask(1)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "matrix", line: lineOf("plan.md", "| case b") }),
    ]);
    expect(r.json.problems[0].message).toContain("TASK 9");
  });

  it("plan-check accepts a task whose only TEST FIRST is n/a", async () => {
    write(
      "plan.md",
      matrix(MATRIX, ["case a", "Unit", "`t0.test.ts`", "1"]),
      groupBlock(
        1,
        okTask(1),
        taskBlock(2, [
          "  - **DONE WHEN:** the docs are updated",
          "  - **TEST FIRST:** n/a — docs only",
        ]),
      ),
    );
    const r = await check();
    expect(r.code).toBe(0);
    expect(r.json.problems).toEqual([]);
    // A task naming a test and no row is refused: only `n/a` is exempt from a row.
    write(
      "plan.md",
      matrix(MATRIX, ["case a", "Unit", "`t0.test.ts`", "1"]),
      groupBlock(1, okTask(1), okTask(2)),
    );
    const missing = await check();
    expect(missing.code).toBe(1);
  });

  it("plan-check refuses a group with 6 tasks", async () => {
    write(
      "plan.md",
      groupBlock(1, okTask(1), okTask(2), okTask(3), okTask(4), okTask(5), okTask(6)),
    );
    const r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "cap", line: lineOf("plan.md", "bkit:group 1 start") }),
    ]);
    expect(report()).toContain("GROUP 1 has 6 tasks, over the cap of 5");
  });

  it("plan-check refuses a group with 26 planned tests", async () => {
    write("plan.md", groupBlock(1, okTask(1, 9, 3), okTask(2, 9, 3), okTask(3, 8, 3)));
    const r = await check();
    expect(r.code).toBe(1);
    expect(report()).toContain("GROUP 1 has 26 TEST FIRST tests, over the cap of 25");
  });

  it("plan-check accepts 5 tasks and 25 tests in one group", async () => {
    write(
      "plan.md",
      groupBlock(
        1,
        okTask(1, 5, 3),
        okTask(2, 5, 3),
        okTask(3, 5, 3),
        okTask(4, 5, 3),
        okTask(5, 5, 3),
      ),
    );
    const r = await check();
    expect(r.code).toBe(0);
    expect(r.json.problems).toEqual([]);
    expect(r.json.groups).toEqual([expect.objectContaining({ group: 1, tasks: 5, tests: 25 })]);
  });

  it("plan-check report lists groups, not a verdict", async () => {
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { workflows: { plan: { tasks: { maxPerGroup: 2 } } } } }),
    );
    write("plan.md", groupBlock(1, okTask(1), okTask(2)), groupBlock(2, okTask(3)));
    const r = await check();
    expect(r.code).toBe(0);
    expect(r.json).not.toHaveProperty("verdict");
    expect(report()).not.toMatch(/^Verdict:/m);
    expect(report()).toMatch(/^Problems: 0\nExistence: 0\n\n<!-- verdict:end -->/);
    expect(report()).toContain("| Group | Title | Tasks | TEST FIRST tests | KB |");
    expect(report()).toMatch(/\| 1 \| Group 1 \| 2 \| 2 \| \d+\.\d \|/);
    expect(report()).toMatch(/\| 2 \| Group 2 \| 1 \| 1 \| \d+\.\d \|/);
  });

  it("plan-check refuses a task over the per-task caps, naming the task and the cap", async () => {
    write("plan.md", groupBlock(1, okTask(1, 11, 1)), groupBlock(2, okTask(2, 4, 4)));
    const r = await check();
    expect(r.code).toBe(1);
    expect(report()).toContain("TASK 1 names 11 TEST FIRST tests, over the cap of 10");
    expect(report()).toContain("TASK 2 names 4 test files, over the cap of 3");
  });

  it("plan-check follows bkit.workflows.plan.tasks", async () => {
    const tasks = {
      maxPerGroup: 4,
      maxTestsPerGroup: 20,
      maxTestsPerTask: 12,
      maxTestFilesPerTask: 4,
    };
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({ bkit: { workflows: { plan: { tasks } } } }),
    );
    // Each raised value is accepted: 4 tasks and 20 tests in a group, 12 tests and 4 files in a task.
    write(
      "plan.md",
      groupBlock(1, okTask(1, 12, 4), okTask(2, 4, 1), okTask(3, 2, 1), okTask(4, 2, 1)),
    );
    let r = await check();
    expect(r.json.problems).toEqual([]);
    expect(r.code).toBe(0);
    expect(report()).toContain(
      "Caps: 4 tasks and 20 TEST FIRST tests per group; 12 tests across 4 test files per task.",
    );
    // One above each is refused.
    write(
      "plan.md",
      groupBlock(1, okTask(1), okTask(2), okTask(3), okTask(4), okTask(5)),
      groupBlock(2, okTask(6, 11, 1), okTask(7, 10, 1)),
      groupBlock(3, okTask(8, 13, 1)),
      groupBlock(4, okTask(9, 8, 5)),
    );
    r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems.map((p: { message: string }) => p.message)).toEqual([
      "GROUP 1 has 5 tasks, over the cap of 4",
      "GROUP 2 has 21 TEST FIRST tests, over the cap of 20",
      "TASK 8 names 13 TEST FIRST tests, over the cap of 12",
      "TASK 9 names 5 test files, over the cap of 4",
    ]);
  });

  it("plan-check refuses task-like text outside a block and a plan with no task markers", async () => {
    write("plan.md", groupBlock(1, okTask(1)), "## Notes", "**TEST FIRST:** `x.test.ts` `loose`.");
    let r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems).toEqual([
      expect.objectContaining({ kind: "stray", line: lineOf("plan.md", "`loose`") }),
    ]);
    write("plan.md", "- [ ] **Task 1:** Old. **Done when:** x. **Test first:** n/a — docs.");
    r = await check();
    expect(r.code).toBe(1);
    expect(r.json.problems.map((p: { message: string }) => p.message)).toContainEqual(
      expect.stringContaining("no task markers"),
    );
  });

  it("a missing plan file is a usage error", async () => {
    expect((await check()).code).toBe(2);
  });

  it("plan-check --no-packing skips packing problems while keeping cap and format checks", async () => {
    write("plan.md", groupBlock(1, okTask(1, 2), okTask(2, 2)), groupBlock(2, okTask(3, 1)));
    const unpacked = await check("--existence=report");
    expect(unpacked.code).toBe(1);
    expect(unpacked.json.problems).toEqual([expect.objectContaining({ kind: "packing" })]);

    const skipped = await check("--existence=report", "--no-packing");
    expect(skipped.code).toBe(0);
    expect(skipped.json.problems).toEqual([]);
    expect(report()).toContain("Problems: 0");

    write(
      "plan.md",
      matrix(MATRIX, ["orphan", "Unit", "`t0.test.ts`", "99"]),
      groupBlock(
        1,
        okTask(1, 1, 1, ["  - **DELETE:** `src/old.ts`: gone"]),
        okTask(2),
        okTask(3),
        okTask(4),
        okTask(5),
        taskBlock(6, testFirstField(1)),
      ),
      groupBlock(2, okTask(7)),
      groupBlock(3, okTask(8)),
      okTask(9),
    );
    const bad = await check("--existence=report", "--no-packing");
    expect(bad.code).toBe(1);
    const kinds = bad.json.problems.map((p: { kind: string }) => p.kind);
    expect(kinds).not.toContain("packing");
    expect(kinds).toEqual(
      expect.arrayContaining(["cap", "field", "format", "matrix", "supersession"]),
    );
  });

  describe("--ledger-rows", () => {
    const row = (kind: string, key: string) =>
      JSON.stringify({ schema: 2, ts: 1792720147039, kind, key, repo: "o/r", summary: key });
    const rows = (file: string, ...lines: string[]) => {
      fs.mkdirSync(path.join(cwd, "docs"), { recursive: true });
      fs.writeFileSync(path.join(cwd, file), `${lines.join("\n")}\n`);
    };

    it("refuses a plan that parses when a key on its Ledger rows line has no row, and names the key", async () => {
      rows("docs/decisions.jsonl", row("decision", "997-kept"));
      write("plan.md", "**Ledger rows:** `997-kept`, `997-lost`", groupBlock(1, okTask(1)));
      const r = await check("--ledger-rows");
      expect(r.code).toBe(1);
      expect(r.json.problems).toEqual([
        expect.objectContaining({
          kind: "ledger",
          line: lineOf("plan.md", "**Ledger rows:**"),
          message: expect.stringContaining("`997-lost`"),
        }),
      ]);
      expect(r.json.problems[0].message).not.toContain("`997-kept`");
      expect(report()).toContain("`ledger` — ");
      expect(report()).toContain("`997-lost`");
    });

    it("refuses a missing or unfilled Ledger rows line", async () => {
      write("plan.md", groupBlock(1, okTask(1)));
      let r = await check("--ledger-rows");
      expect(r.code).toBe(1);
      expect(r.json.problems).toEqual([
        expect.objectContaining({
          kind: "ledger",
          message: expect.stringContaining("no **Ledger rows:** line"),
        }),
      ]);
      write("plan.md", "**Ledger rows:** PENDING", groupBlock(1, okTask(1)));
      r = await check("--ledger-rows");
      expect(r.code).toBe(1);
      expect(r.json.problems).toEqual([
        expect.objectContaining({ kind: "ledger", message: expect.stringContaining("unfilled") }),
      ]);
    });

    it("passes when the plan parses and every key has a decision or deferral row", async () => {
      rows("docs/decisions.jsonl", row("decision", "997-kept"));
      rows("docs/deferrals.jsonl", row("deferral", "997-later"));
      write("plan.md", "**Ledger rows:** `997-kept`, `997-later`", groupBlock(1, okTask(1)));
      const r = await check("--ledger-rows");
      expect(r.code).toBe(0);
      expect(r.json.problems).toEqual([]);
      write("plan.md", "**Ledger rows:** None", groupBlock(1, okTask(1)));
      expect((await check("--ledger-rows")).code).toBe(0);
    });

    it("leaves the Ledger rows line unchecked without the flag", async () => {
      write("plan.md", "**Ledger rows:** `997-lost`", groupBlock(1, okTask(1)));
      const r = await check();
      expect(r.code).toBe(0);
      expect(r.json.problems).toEqual([]);
    });
  });
});

describe("testBlock — a planned test's own lines, by name and indentation", () => {
  const VITEST = [
    "describe('rows', () => {",
    "  it('adds a row', () => {",
    "    expect(addRow()).toBe(1);",
    "",
    "    expect(rows()).toHaveLength(1);",
    "  });",
    "",
    "  it('counts rows', () => {",
    "    expect(count()).toBe(0);",
    "  });",
    "});",
  ].join("\n");

  it("takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours", () => {
    expect(testBlock(VITEST, "adds a row")).toBe(VITEST.split("\n").slice(1, 6).join("\n"));
    expect(testBlock(VITEST, "counts rows")).toBe(VITEST.split("\n").slice(7, 10).join("\n"));
  });

  it("an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it", () => {
    const before = blockHash(VITEST, "adds a row");
    expect(blockHash(VITEST.replace("toBe(0)", "toBe(2)"), "adds a row")).toBe(before);
    expect(blockHash(VITEST.replace("toBe(1)", "toBe(2)"), "adds a row")).not.toBe(before);
  });

  it("testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added", () => {
    expect(testSpan(VITEST, "counts rows")).toEqual({ start: 8, end: 10 });
    expect(testSpan(VITEST, "no such test")).toBeNull();
    const d = lineDiff("a\nb\nc", "a\nc\nd");
    expect(d).toEqual({ text: " a\n-b\n c\n+d", removed: 1, added: 1 });
    expect(lineDiff("a\nb", "a\nb")).toEqual({ text: " a\n b", removed: 0, added: 0 });
  });

  it("finds a test planned by its suite path (`suite > test`) through its last segment", () => {
    expect(testBlock(VITEST, "rows > adds a row")).toBe(testBlock(VITEST, "adds a row"));
    expect(testBlock(VITEST, "outer > rows > counts rows")).toBe(testBlock(VITEST, "counts rows"));
    expect(testBlock(VITEST, "rows > no such test")).toBeNull();
  });

  it("starts at the call when the name sits on its own line under an open paren", () => {
    const text = [
      "it(",
      '  "adds a row",',
      "  () => {",
      "    expect(addRow()).toBe(1);",
      "  },",
      ");",
      "it('next', () => {});",
    ].join("\n");
    expect(testBlock(text, "adds a row")).toBe(text.split("\n").slice(0, 6).join("\n"));
  });

  it.each([
    [
      "pytest",
      "def test_adds_a_row():\n    assert add_row() == 1\n\ndef test_other():\n    assert True\n",
      "test_adds_a_row",
      "def test_adds_a_row():\n    assert add_row() == 1",
    ],
    [
      "go",
      "func TestAddsARow(t *testing.T) {\n\tif addRow() != 1 {\n\t\tt.Fatal()\n\t}\n}\n\nfunc TestOther(t *testing.T) {}\n",
      "TestAddsARow",
      "func TestAddsARow(t *testing.T) {\n\tif addRow() != 1 {\n\t\tt.Fatal()\n\t}\n}",
    ],
    [
      "rspec",
      "it 'adds a row' do\n  expect(add_row).to eq(1)\nend\nit 'other' do\nend\n",
      "adds a row",
      "it 'adds a row' do\n  expect(add_row).to eq(1)\nend",
    ],
  ])("is stack-agnostic: %s", (_stack, text, name, block) => {
    expect(testBlock(text, name)).toBe(block);
  });

  it("passes over a comment that quotes the name: the test, not the comment, is locked", () => {
    const text = [
      "// TODO: 'adds a row' should also cover retries",
      "describe('rows', () => {",
      "  it('adds a row', () => {",
      "    expect(addRow()).toBe(1);",
      "  });",
      "});",
    ].join("\n");
    expect(testBlock(text, "adds a row")).toBe(text.split("\n").slice(2, 5).join("\n"));
    expect(blockHash(text.replace("toBe(1)", "toBe(2)"), "adds a row")).not.toBe(
      blockHash(text, "adds a row"),
    );
  });

  it("passes over a suite titled like the test, so its neighbours stay free to change", () => {
    const text = [
      "describe('adds a row', () => {",
      "  it('adds a row', () => {",
      "    expect(addRow()).toBe(1);",
      "  });",
      "  it('counts rows', () => {",
      "    expect(count()).toBe(0);",
      "  });",
      "});",
    ].join("\n");
    expect(testBlock(text, "adds a row")).toBe(text.split("\n").slice(1, 4).join("\n"));
    expect(blockHash(text.replace("toBe(0)", "toBe(2)"), "adds a row")).toBe(
      blockHash(text, "adds a row"),
    );
  });

  it("falls back to a suite line when nothing else carries the name", () => {
    const text = ["describe('adds a row', () => {", "  it('works', () => {});", "});"].join("\n");
    expect(testBlock(text, "adds a row")).toBe(text);
  });

  it("is null when the name is not in the file, or there is no file", () => {
    expect(testBlock(VITEST, "removes a row")).toBeNull();
    expect(testBlock(null, "adds a row")).toBeNull();
    expect(blockHash(VITEST, "removes a row")).toBeNull();
  });

  describe("a test titled by an it.each template, named by the title the runner reports", () => {
    const EACH = [
      "describe('rows', () => {",
      '  it.each(["build"])(',
      '    "%s: commits a thing",',
      "    (lane) => {",
      "      expect(commit(lane)).toBe(1);",
      "    },",
      "  );",
      "",
      "  it('counts rows', () => {",
      "    expect(count()).toBe(0);",
      "  });",
      "});",
    ].join("\n");

    it("starts on the it.each line and ends on its closing line", () => {
      expect(testSpan(EACH, "build: commits a thing")).toEqual({ start: 2, end: 7 });
      expect(testBlock(EACH, "build: commits a thing")).toBe(
        EACH.split("\n").slice(1, 7).join("\n"),
      );
    });

    it("keeps the suite-path retry: `suite > expanded name` finds the same block", () => {
      expect(testSpan(EACH, "rows > build: commits a thing")).toEqual({ start: 2, end: 7 });
      expect(testBlock(EACH, "rows > build: commits a thing")).toBe(
        testBlock(EACH, "build: commits a thing"),
      );
    });

    it("tells two templates apart by their literal text", () => {
      const text = [
        'it.each(["build"])("%s: commits a thing", (lane) => {',
        "  expect(commit(lane)).toBe(1);",
        "});",
        'it.each(["build"])("%s: drops a thing", (lane) => {',
        "  expect(drop(lane)).toBe(1);",
        "});",
      ].join("\n");
      expect(testSpan(text, "build: commits a thing")).toEqual({ start: 1, end: 3 });
      expect(testSpan(text, "build: drops a thing")).toEqual({ start: 4, end: 6 });
    });

    it("finds one block for every row of the table", () => {
      const text = [
        'it.each(["build", "debug"])("%s: x", (lane) => {',
        "  expect(run(lane)).toBe(1);",
        "});",
        "it('other', () => {});",
      ].join("\n");
      expect(testSpan(text, "build: x")).toEqual({ start: 1, end: 3 });
      expect(testSpan(text, "debug: x")).toEqual({ start: 1, end: 3 });
    });

    it("reads an object-row `$name` placeholder", () => {
      const text = [
        'it.each([{ lane: "build" }])("$lane: commits a thing", ({ lane }) => {',
        "  expect(commit(lane)).toBe(1);",
        "});",
      ].join("\n");
      expect(testSpan(text, "build: commits a thing")).toEqual({ start: 1, end: 3 });
    });

    it("matches no name with a template that holds no literal text", () => {
      const text = ['it.each(["a"])("%s", (x) => {', "  expect(x).toBeTruthy();", "});"].join("\n");
      expect(testSpan(text, "b")).toBeNull();
      expect(testSpan(text, "anything at all")).toBeNull();
    });

    it("prefers a test that carries the name literally over a template that matches it", () => {
      const text = [
        'it.each(["build"])("%s: commits a thing", (lane) => {',
        "  expect(commit(lane)).toBe(1);",
        "});",
        'it("build: commits a thing", () => {',
        "  expect(commit('build')).toBe(1);",
        "});",
      ].join("\n");
      expect(testSpan(text, "build: commits a thing")).toEqual({ start: 4, end: 6 });
    });

    it("resolves a suite path to the test that carries its last segment literally, not to a template", () => {
      const text = [
        'it.each(["build"])("%s: x", (lane) => {',
        "  expect(run(lane)).toBe(1);",
        "});",
        'describe("rows", () => {',
        '  it("build: x", () => {',
        "    expect(run('build')).toBe(1);",
        "  });",
        "});",
      ].join("\n");
      expect(testSpan(text, "rows > build: x")).toEqual({ start: 5, end: 7 });
    });

    it("resolves a suite path to the each-test when no line carries its last segment", () => {
      const text = [
        'describe("rows", () => {',
        '  it.each(["build"])("%s: x", (lane) => {',
        "    expect(run(lane)).toBe(1);",
        "  });",
        "});",
      ].join("\n");
      expect(testSpan(text, "rows > build: x")).toEqual({ start: 2, end: 4 });
      expect(testSpan(text, "rows > build: x")).toEqual(testSpan(text, "build: x"));
    });

    it("finds a template whose literal text holds ` > ` by its full expanded name", () => {
      const text = [
        'it.each([["a", "b"]])("%s > %s ok", (x, y) => {',
        "  expect(x + y).toBeTruthy();",
        "});",
        "it('other', () => {});",
      ].join("\n");
      expect(testSpan(text, "a > b ok")).toEqual({ start: 1, end: 3 });
    });

    it("rejects a long near-miss against a ten-placeholder template in well under a second", () => {
      const title = `%s${"-%s".repeat(9)}!`;
      const text = [`it.each(["x"])("${title}", (x) => {`, "  expect(x).toBeTruthy();", "});"].join(
        "\n",
      );
      const name = `${"x-".repeat(2500)}?`;
      const began = performance.now();
      expect(testSpan(text, name)).toBeNull();
      expect(performance.now() - began).toBeLessThan(500);
      expect(testSpan(text, `${"x-".repeat(9)}x!`)).toEqual({ start: 1, end: 3 });
    });

    it("counts neighbouring placeholders as one hole", () => {
      const text = [
        'it.each([["build", ""]])("%s%s: x", (a, b) => {',
        "  expect(a + b).toBeTruthy();",
        "});",
      ].join("\n");
      expect(testSpan(text, "build: x")).toEqual({ start: 1, end: 3 });
    });

    it("matches a template's literal pieces only in order", () => {
      const text = [
        'it.each([["x", "y"]])("%s: a %s b", (x) => {',
        "  expect(x).toBeTruthy();",
        "});",
      ].join("\n");
      expect(testSpan(text, "x: b a")).toBeNull();
      expect(testSpan(text, "x: a y b")).toEqual({ start: 1, end: 3 });
    });

    it("is null when neither a line nor a template matches the name", () => {
      expect(testSpan(EACH, "build: drops a thing")).toBeNull();
      expect(testSpan(EACH, "build: commits a thing twice")).toBeNull();
    });

    it("touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block", () => {
      const top = tmp("bkit-touched-each-");
      const NAME = "build: commits a thing";
      const TEST = "src/a.test.ts";
      spawnSync("git", ["init", "-q", top]);
      fs.mkdirSync(path.join(top, "src"));
      fs.writeFileSync(path.join(top, TEST), EACH);
      const blob = spawnSync("git", ["hash-object", "-w", "--", TEST], {
        cwd: top,
        encoding: "utf-8",
      }).stdout.trim();
      const file = path.join(top, "status.jsonl");
      const row = {
        type: "step-done",
        workflow: "build",
        step: "build-tests-red",
        status: "DONE",
        group: 1,
        attempt: 1,
        tests: [{ task: 1, test: TEST, testName: NAME, state: "red", blob, block: null }],
      };
      fs.writeFileSync(file, `${JSON.stringify(row)}\n`);
      const touched = (text: string) => {
        fs.writeFileSync(path.join(top, TEST), text);
        return touchedTests(top, file, "build").map((t) => t.name);
      };
      expect(touched(EACH.replace("toBe(0)", "toBe(2)"))).toEqual([]);
      expect(touched(EACH.replace("toBe(1)", "toBe(2)"))).toEqual([NAME]);
      expect(touched(EACH.replace("commits a thing", "commits a thing again"))).toEqual([NAME]);
      expect(touched(EACH.replace('["build"]', '["build", "debug"]'))).toEqual([NAME]);
    });

    describe("only a curried each-title whose table opens in the block and holds each hole's text", () => {
      /** A repo whose status file holds a red for `name` with no block, and `extra` rows after it. */
      const lockRepo = (
        base: string,
        name: string,
        extra: (blob: string, top: string) => object[] = () => [],
      ) => {
        const top = tmp("bkit-touched-each-");
        const TEST = "src/a.test.ts";
        spawnSync("git", ["init", "-q", top]);
        fs.mkdirSync(path.join(top, "src"));
        fs.writeFileSync(path.join(top, TEST), base);
        const blob = spawnSync("git", ["hash-object", "-w", "--", TEST], {
          cwd: top,
          encoding: "utf-8",
        }).stdout.trim();
        const red = {
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          group: 1,
          attempt: 1,
          tests: [{ task: 1, test: TEST, testName: name, state: "red", blob, block: null }],
        };
        const file = path.join(top, "status.jsonl");
        const rows = [red, ...extra(blob, top)];
        fs.writeFileSync(file, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`);
        return (text: string) => {
          expect(text).not.toBe(base);
          fs.writeFileSync(path.join(top, TEST), text);
          return touchedTests(top, file, "build").map((t) => t.name);
        };
      };
      const OTHER = ['it("other", () => {', "  expect(1).toBe(1);", "});"];
      const otherEdit = (s: string) => s.replace("expect(1).toBe(1)", "expect(1).toBe(2)");

      const CLOSER_TITLE = [
        'describe("status row", () => {',
        "  it.each([",
        '    [["--type=step-done"], 2],',
        '    [["--type=Ship_Gate"], 2],',
        '  ])("refuses %j", async (flags, code) => {',
        "    expect(run(flags)).toBe(code);",
        "  });",
        ...OTHER.map((l) => `  ${l}`),
        "});",
      ].join("\n");
      const CLOSER_NAME = 'status row > refuses ["--type=step-done"]';

      it('starts a table closed by `])("title"` at the line that opens the table, and locks its rows', () => {
        expect(testSpan(CLOSER_TITLE, CLOSER_NAME)).toEqual({ start: 2, end: 7 });
        const touched = lockRepo(CLOSER_TITLE, CLOSER_NAME);
        expect(
          touched(CLOSER_TITLE.replace('[["--type=step-done"], 2]', '[["--type=step-done"], 0]')),
        ).toEqual([CLOSER_NAME]);
        expect(touched(CLOSER_TITLE.replace('    [["--type=Ship_Gate"], 2],\n', ""))).toEqual([
          CLOSER_NAME,
        ]);
        expect(touched(otherEdit(CLOSER_TITLE))).toEqual([]);
      });

      const CLOSER_LINE = [
        "it.each([",
        '  ["build", 1],',
        '  ["debug", 1],',
        "])(",
        '  "%s: commits a thing",',
        "  (lane, want) => {",
        "    expect(commit(lane)).toBe(want);",
        "  },",
        ");",
        ...OTHER,
      ].join("\n");

      it("starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows", () => {
        const name = "build: commits a thing";
        expect(testSpan(CLOSER_LINE, name)).toEqual({ start: 1, end: 9 });
        const touched = lockRepo(CLOSER_LINE, name);
        expect(touched(CLOSER_LINE.replace('["build", 1]', '["build", 0]'))).toEqual([name]);
        expect(touched(CLOSER_LINE.replace('  ["debug", 1],\n', ""))).toEqual([name]);
        expect(touched(otherEdit(CLOSER_LINE))).toEqual([]);
      });

      const BACKTICK = [
        "it.each`",
        "  a    | b",
        "  ${1} | ${2}",
        "  ${3} | ${4}",
        '`("adds $a and $b", ({ a, b }) => {',
        "  expect(a + b).toBeGreaterThan(0);",
        "});",
        ...OTHER,
      ].join("\n");

      it("starts a backtick table at its opening line, and locks its rows", () => {
        const name = "adds 1 and 2";
        expect(testSpan(BACKTICK, name)).toEqual({ start: 1, end: 7 });
        const touched = lockRepo(BACKTICK, name);
        expect(touched(BACKTICK.replace("${3} | ${4}", "${3} | ${5}"))).toEqual([name]);
        expect(touched(BACKTICK.replace("  ${3} | ${4}\n", ""))).toEqual([name]);
        expect(touched(otherEdit(BACKTICK))).toEqual([]);
      });

      it("is null when a shallower line comes before the line that opens the table", () => {
        const text = [
          "run([",
          '    ["a"],',
          '  ])("refuses %j", (f) => {',
          "    expect(f).toBeTruthy();",
          "  });",
        ].join("\n");
        expect(testSpan(text, 'refuses ["a"]')).toBeNull();
      });

      it.each([
        ["console.log", ['console.log("%s: commits a thing", lane);'], "build: commits a thing"],
        [
          "util.format",
          ['const msg = util.format("%s: commits a thing", "x");'],
          "build: commits a thing",
        ],
        ["a trailing comment", ['const a = 1; // "%s: commits a thing"'], "build: commits a thing"],
        [
          "a SQL `$1` string",
          ['const q = "select * from t where id = $1";'],
          "select * from t where id = 42",
        ],
        [
          'it("costs $5")',
          ['it("costs $5", () => {', "  expect(price()).toBe(5);", "});"],
          "costs $500",
        ],
      ])("finds no each-title in %s", (_what, probe, name) => {
        expect(testSpan([...probe, ...OTHER].join("\n"), name)).toBeNull();
      });

      it("matches a broad each-title only when its table holds the hole's text", () => {
        const broad = [
          'it.each(["a.txt"])("refuses %s", (p) => {',
          "  expect(classify(p)).toBe('refuse');",
          "});",
        ];
        expect(
          testSpan(broad.join("\n"), "refuses malformed final local and remote messages"),
        ).toBeNull();
        const text = [
          ...broad,
          'it.each(["build"])("refuses %s merges", (lane) => {',
          "  expect(merge(lane)).toBe(false);",
          "});",
        ].join("\n");
        expect(testSpan(text, "refuses build merges")).toEqual({ start: 4, end: 6 });
      });

      it("locks the whole file for a test named only through a `${}` string next to an unrelated each-test", () => {
        const text = [
          'it.each(["a.txt"])("refuses %s", (p) => {',
          "  expect(classify(p)).toBe('refuse');",
          "});",
          "",
          'for (const lane of ["build"]) {',
          "  it(`refuses ${lane} merges`, () => {",
          "    expect(merge(lane)).toBe(false);",
          "  });",
          "}",
        ].join("\n");
        const name = "refuses build merges";
        expect(testSpan(text, name)).toBeNull();
        const touched = lockRepo(text, name);
        expect(touched(text.replace("toBe(false)", "toBeDefined()"))).toEqual([name]);
      });

      it("is null for a table held in a variable", () => {
        const text = [
          'it.each(cases)("%s works", (c) => {',
          "  expect(c).toBeTruthy();",
          "});",
        ].join("\n");
        expect(testSpan(text, "build works")).toBeNull();
      });

      /** A one-test file: `it.each(table)(title)` with a body, then OTHER. */
      const eachText = (table: string, title: string) =>
        [
          `it.each(${table})("${title}", (...v) => {`,
          "  expect(v).toBeTruthy();",
          "});",
          ...OTHER,
        ].join("\n");

      it("is null for a table passed as a variable, a call or a spread, whatever the hole's text", () => {
        // `xs works`, not `s works`: `s works` is a whole word in `"%s works"`, found as on HEAD.
        expect(testSpan(eachText("cases", "x%s works"), "xs works")).toBeNull();
        expect(testSpan(eachText("cases", "%s works"), "cases works")).toBeNull();
        expect(testSpan(eachText("rows()", "%s works"), "rows works")).toBeNull();
        expect(testSpan(eachText("[...cases]", "%s works"), "cases works")).toBeNull();
      });

      it("finds a hole's text only as a whole value of the table, not inside a longer word", () => {
        expect(testSpan(eachText('["rebuild"]', "%s: x"), "build: x")).toBeNull();
        expect(testSpan(eachText('["build"]', "%s: x"), "build: x")).toEqual({ start: 1, end: 3 });
        expect(testSpan(eachText("[[1, 2]]", "adds %d and %d"), "adds 1 and 2")).toEqual({
          start: 1,
          end: 3,
        });
        expect(testSpan(eachText('["a failed ship"]', "%s: x"), "a failed ship: x")).toEqual({
          start: 1,
          end: 3,
        });
        const backtick = [
          "it.each`",
          "  a    | b",
          "  ${1} | ${2}",
          '`("adds $a and $b", ({ a, b }) => {',
          "  expect(a + b).toBeGreaterThan(0);",
          "});",
        ].join("\n");
        expect(testSpan(backtick, "adds 1 and 2")).toEqual({ start: 1, end: 6 });
      });

      it("takes `%#` and `%$` as digits, without the table check", () => {
        const text = (p: string) =>
          [
            `it.each(["a", "b"])("case ${p} runs", (x) => {`,
            "  expect(x).toBeTruthy();",
            "});",
          ].join("\n");
        expect(testSpan(text("%#"), "case 0 runs")).toEqual({ start: 1, end: 3 });
        expect(testSpan(text("%$"), "case 12 runs")).toEqual({ start: 1, end: 3 });
        expect(testSpan(text("%#"), "case x runs")).toBeNull();
        expect(testSpan(text("%$"), "case a runs")).toBeNull();
      });

      it("reads Jest's `%p` placeholder", () => {
        const text = [
          'it.each(["x"])("%p: done", (x) => {',
          "  expect(x).toBeTruthy();",
          "});",
        ].join("\n");
        expect(testSpan(text, '"x": done')).toEqual({ start: 1, end: 3 });
      });

      it("derives a change record's missing block from its after blob: no edit since it is no touch", () => {
        const name = "build: commits a thing";
        const touched = lockRepo(EACH, name, (blob, top) => {
          fs.writeFileSync(
            path.join(top, "build-decision-1-1.md"),
            [
              "Question: CHANGED_TESTS",
              "From: summary",
              "Pause step: 15",
              "Plan: plan.md",
              "",
              `**Q1 — Task 1 \`src/a.test.ts\` \`${name}\`:** Planned test \`src/a.test.ts\` \`${name}\` was modified by a code step (needs a new row). Accept the change?`,
              "A) Accept — keep the recorded test change",
              "B) Stop — stop the build and hand over",
              "Recommended: A) Accept — legacy changedTests approval",
              "Default if unanswered: the run waits for you",
              "",
            ].join("\n"),
          );
          spawnSync("git", ["add", "build-decision-1-1.md"], { cwd: top });
          spawnSync("git", ["-c", "commit.gpgsign=false", "commit", "-q", "-m", "decision"], {
            cwd: top,
            env: {
              ...process.env,
              GIT_AUTHOR_NAME: "t",
              GIT_AUTHOR_EMAIL: "t@t",
              GIT_COMMITTER_NAME: "t",
              GIT_COMMITTER_EMAIL: "t@t",
            },
          });
          return [
            {
              type: "step-done",
              workflow: "build",
              step: "build-plan-tasks",
              status: "DONE",
              group: 1,
              changedTests: [
                {
                  task: 1,
                  test: "src/a.test.ts",
                  testName: name,
                  block: null,
                  reason: "needs a new row",
                  blob,
                  after: blob,
                },
              ],
            },
            {
              type: "decision-counts",
              workflow: "build",
              at: "2026-11-01T05:10:00Z",
              file: "build-decision-1-1.md",
            },
            {
              type: "decision-answer",
              workflow: "build",
              at: "2026-11-01T05:10:01Z",
              file: "build-decision-1-1.md",
              q: 1,
              answer: "Accept — keep the recorded test change",
              by: "owner",
            },
          ];
        });
        expect(touched(otherEdit(`${EACH}\n${OTHER.join("\n")}`))).toEqual([]);
        expect(touched(`${EACH.replace("toBe(1)", "toBe(2)")}\n${OTHER.join("\n")}`)).toEqual([
          name,
        ]);
      });
    });
  });
});

describe("bkit tests red / green", () => {
  const STATUS = "logs/status.jsonl";
  const TEST = "src/clamp.test.ts";
  const OTHER = "src/range.test.ts";
  const RED_LOG = "logs/build-tests-red-1-1.md";
  const WRITER_LOG = "logs/build-plan-tests-1-log.md";
  /** The orchestrator's group red: every planned test of group 1, one run per test file. */
  const red = (extra: string[] = [], log = RED_LOG) =>
    run(
      [
        `--file=${STATUS}`,
        "--workflow=build",
        "--group=1",
        "--plan=plan.md",
        `--log=${log}`,
        ...extra,
      ],
      cwd,
      "red",
    );
  const green = (plan = "plan.md", extra: string[] = []) =>
    run(
      [
        `--file=${STATUS}`,
        "--workflow=build",
        "--group=1",
        `--plan=${plan}`,
        "--log=logs/green.md",
        ...extra,
      ],
      cwd,
      "green",
    );
  const rows = () =>
    fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
  const report = () => fs.readFileSync(path.join(cwd, "logs/green.md"), "utf-8");
  const redReport = () => fs.readFileSync(path.join(cwd, RED_LOG), "utf-8");
  const states = (r: { json: Record<string, unknown> }) =>
    (r.json.tests as Array<{ testName: string; state: string }>).map(
      (t) => `${t.testName}:${t.state}`,
    );
  const kinds = (r: { json: Record<string, unknown> }) =>
    (r.json.gaps as Array<{ kind: string }>).map((g) => g.kind);
  /** plan.md holding `tasks` in GROUP 1, then `after` outside every block. */
  const writePlan = (tasks: string[], after: string[] = []) =>
    fs.writeFileSync(
      path.join(cwd, "plan.md"),
      `# Plan\n\n${[groupBlock(1, ...tasks), ...after].join("\n")}\n`,
    );
  /** A task block naming `tests` (file, name) in TEST FIRST, then `extra` fields. */
  const testTask = (n: number, tests: Array<[string, string]>, extra: string[] = []) =>
    taskBlock(n, [
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      ...tests.map(([file, name]) => `    - \`${file}\` \`${name}\` fails on the stub`),
      ...extra,
    ]);
  const TASK_1 = testTask(1, [[TEST, NAME]]);
  const GIT_ENV = {
    ...process.env,
    GIT_AUTHOR_NAME: "t",
    GIT_AUTHOR_EMAIL: "t@t",
    GIT_COMMITTER_NAME: "t",
    GIT_COMMITTER_EMAIL: "t@t",
  };
  const baseCommit = () =>
    spawnSync("git", ["-C", cwd, "commit", "-q", "--allow-empty", "-m", "base"], { env: GIT_ENV });

  beforeEach(() => {
    checkout(scripts({ [BKIT_TEST_FILE_SCRIPT]: "runner" }));
    baseCommit();
    fs.mkdirSync(path.join(cwd, "src"));
    fs.writeFileSync(path.join(cwd, TEST), "expect(clamp(5, 1, 10)).toBe(5);\n");
    writePlan([TASK_1]);
  });

  it("runs each planned test file once and writes one build-tests-red row with a state and blob per planned test", async () => {
    writePlan([
      testTask(1, [
        [TEST, NAME],
        [TEST, "second"],
      ]),
      testTask(2, [[OTHER, "third"]]),
    ]);
    fs.writeFileSync(path.join(cwd, OTHER), "expect(clamp(0, 1, 10)).toBe(1);\n");
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(`clamp > ${NAME}`), failed("second"), failed("third")));
    const r = await red();
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ enforced: true, attempt: 1, gaps: [], log: RED_LOG });
    expect(r.json.tests).toEqual([
      {
        task: 1,
        test: TEST,
        testName: NAME,
        state: "red",
        blob: expect.stringMatching(/^[0-9a-f]{40}$/),
        block: null,
        failureMessage: "expected 0 to be 5",
        failureDetail: "trace",
      },
      {
        task: 1,
        test: TEST,
        testName: "second",
        state: "red",
        blob: expect.stringMatching(/^[0-9a-f]{40}$/),
        block: null,
        failureMessage: "expected 0 to be 5",
        failureDetail: "trace",
      },
      {
        task: 2,
        test: OTHER,
        testName: "third",
        state: "red",
        blob: expect.stringMatching(/^[0-9a-f]{40}$/),
        block: null,
        failureMessage: "expected 0 to be 5",
        failureDetail: "trace",
      },
    ]);
    const stepRows = rows().filter((entry) => entry.type === "step-done");
    const [row] = stepRows;
    expect(stepRows).toHaveLength(1);
    expect(row).toMatchObject({
      type: "step-done",
      workflow: "build",
      step: "build-tests-red",
      group: 1,
      attempt: 1,
      enforced: true,
      artifacts: [RED_LOG],
      tests: r.json.tests,
    });
    expect(redReport()).toContain("Red: 3");
    expect(redReport()).toContain("Gaps: 0");
    expect(redReport().match(new RegExp(`arg: ${TEST}`, "g"))).toHaveLength(1);
    expect(redReport().match(new RegExp(`arg: ${OTHER}`, "g"))).toHaveLength(1);
  });

  it("a planned test that passes is a vacuous gap, exit 1", async () => {
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    const r = await red();
    expect(r.code).toBe(1);
    expect(r.json.gaps).toEqual([
      {
        task: 1,
        test: TEST,
        name: NAME,
        kind: "vacuous",
        detail: expect.stringContaining("passes at its red"),
      },
    ]);
    expect(states(r)).toEqual([`${NAME}:vacuous`]);
    expect(r.err).toContain("vacuous");
    const stepRows = rows().filter((entry) => entry.type === "step-done");
    expect(stepRows[0]!.tests).toMatchObject([{ state: "vacuous" }]);
    expect(redReport()).toContain("Gaps: 1");
    expect(redReport()).toContain("`vacuous`");
  });

  it("a planned test absent from a loaded report is a missing gap", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed("other")));
    const r = await red();
    expect(r.code).toBe(1);
    expect(kinds(r)).toEqual(["missing"]);
    expect(r.json.gaps[0].detail).toContain('"other"');
    expect(states(r)).toEqual([`${NAME}:missing`]);
  });

  it("a file that fails to load is a red of kind red-not-loaded", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit());
    let r = await red();
    expect(r.code).toBe(0);
    expect(states(r)).toEqual([`${NAME}:red-not-loaded`]);
    // The file changed, so the red runs again.
    fs.writeFileSync(path.join(cwd, TEST), "expect(clamp(6, 1, 10)).toBe(6);\n");
    vi.stubEnv("FAKE_JUNIT", junit(failed(TEST, "Cannot find module './clamp'")));
    r = await red();
    expect(r.code).toBe(0);
    expect(states(r)).toEqual([`${NAME}:red-not-loaded`]);
    expect(redReport()).toContain("red-not-loaded");
  });

  it("a file that ran but whose report holds only a case named after the file is a missing gap per planned test", async () => {
    writePlan([
      testTask(1, [
        [TEST, NAME],
        [TEST, "second"],
        [TEST, "third"],
      ]),
    ]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_OUTPUT", `ok ${NAME}\nFAIL second\nFAIL third`);
    vi.stubEnv("FAKE_JUNIT", junit(failed(TEST, "test failed")));
    const r = await red();
    expect(r.code).toBe(1);
    expect(states(r)).toEqual([`${NAME}:missing`, "second:missing", "third:missing"]);
    expect(kinds(r)).toEqual(["missing", "missing", "missing"]);
    expect(r.json.gaps[0].detail).toContain(`"${TEST}"`);
  });

  it("a report with no cases is red-not-loaded even when the run printed a planned name", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_OUTPUT", `ok ${NAME}`);
    vi.stubEnv("FAKE_JUNIT", junit());
    const r = await red();
    expect(r.code).toBe(0);
    expect(states(r)).toEqual([`${NAME}:red-not-loaded`]);
  });

  it("a PASSES line in the writer's log turns a passing test into passed-accepted", async () => {
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, WRITER_LOG),
      `# Tests\n\nPASSES — TASK 1: \`${TEST}\` \`${NAME}\`: clamp already bounds its input\n`,
    );
    const r = await red([`--writer-log=${WRITER_LOG}`]);
    expect(r.code).toBe(0);
    expect(r.json.gaps).toEqual([]);
    expect(r.json.tests).toEqual([
      expect.objectContaining({
        state: "passed-accepted",
        reason: "clamp already bounds its input",
      }),
    ]);
    expect(redReport()).toContain("passed-accepted");
    // The line names another test: the pass stays a gap (the file changed, so the test runs again).
    fs.writeFileSync(path.join(cwd, TEST), "expect(clamp(6, 1, 10)).toBe(6);\n");
    fs.writeFileSync(
      path.join(cwd, WRITER_LOG),
      `PASSES — TASK 1: \`${TEST}\` \`other\`: already there\n`,
    );
    expect(kinds(await red([`--writer-log=${WRITER_LOG}`]))).toEqual(["vacuous"]);
  });

  it("no bkit:test:file script exits 3 and still records the blobs with enforced false", async () => {
    checkout(scripts({ test: "x" }));
    baseCommit();
    fs.mkdirSync(path.join(cwd, "src"));
    fs.writeFileSync(path.join(cwd, TEST), "expect(clamp(5, 1, 10)).toBe(5);\n");
    writePlan([TASK_1]);
    const r = await red();
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ enforced: false, gaps: [] });
    expect(r.json.tests).toEqual([
      expect.objectContaining({ state: "unknown", blob: expect.stringMatching(/^[0-9a-f]{40}$/) }),
    ]);
    expect(rows()[0]).toMatchObject({ step: "build-tests-red", enforced: false });
    expect(r.err).toContain("BKIT_TEST_REPORT");
    expect(redReport()).toContain("Enforced: false");
  });

  it("a planned test file failing bkit:lint:file is a lint gap, and the file is not run", async () => {
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      scripts({ [BKIT_TEST_FILE_SCRIPT]: "runner", [BKIT_LINT_FILE_SCRIPT]: "linter" }),
    );
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    vi.stubEnv("FAKE_LINT_EXIT", "1");
    const linted = await red();
    expect(linted.code).toBe(1);
    expect(kinds(linted)).toEqual(["lint"]);
    expect(states(linted)).toEqual([`${NAME}:lint`]);
    expect(redReport()).toContain(`out: ${BKIT_LINT_FILE_SCRIPT}`);
    expect(redReport()).not.toContain(`out: ${BKIT_TEST_FILE_SCRIPT}`);
    vi.stubEnv("FAKE_LINT_EXIT", "127");
    expect((await red()).code).toBe(4);
    vi.stubEnv("FAKE_LINT_EXIT", "0");
    const clean = await red();
    expect(clean.code).toBe(0);
    expect(redReport()).toContain(`out: ${BKIT_TEST_FILE_SCRIPT}`);
  });

  it("an undeclared bkit:lint:file is noted, and the red still runs", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    vi.stubEnv("FAKE_LINT_EXIT", "1");
    const r = await red();
    expect(r.code).toBe(0);
    expect(r.err).toContain(`${BKIT_LINT_FILE_SCRIPT} is not declared`);
  });

  it("a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4", async () => {
    fs.rmSync(path.join(cwd, TEST));
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    const r = await red();
    expect(r.code).toBe(1);
    expect(kinds(r)).toEqual(["missing"]);
    expect(r.json.gaps[0].detail).toContain("does not exist");
    expect(r.json.tests[0].blob).toBeNull();
    expect(redReport()).not.toContain(`arg: ${TEST}`);
    fs.writeFileSync(path.join(cwd, TEST), "expect(clamp(5, 1, 10)).toBe(5);\n");
    vi.stubEnv("FAKE_EXIT", "127");
    expect((await red()).code).toBe(4);
  });

  it("a ticked task is skipped, and a plan with no task markers is refused", async () => {
    writePlan([
      taskBlock(
        1,
        [
          "  - **DONE WHEN:** passes",
          "  - **TEST FIRST:**",
          `    - \`${TEST}\` \`${NAME}\` fails.`,
        ],
        "x",
      ),
      taskBlock(2, ["  - **DONE WHEN:** done", "  - **TEST FIRST:** n/a — docs."]),
    ]);
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    const r = await red();
    expect(r.code).toBe(0);
    expect(r.json.tests).toEqual([]);
    expect(redReport()).not.toContain(`arg: ${TEST}`);
    fs.writeFileSync(path.join(cwd, "plan.md"), "# Plan\n\n- [ ] **Task 1:** Old plan.\n");
    const old = await red();
    expect(old.code).toBe(1);
    expect(old.json).toMatchObject({ enforced: false });
    expect(old.json.reason).toContain("run /bkit-build again to convert it");
  });

  it("a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(`clamp > ${NAME}`), failed("third")));
    expect((await red()).code).toBe(0);
    // A task added to the group: only its tests run, the proven one stands.
    writePlan([TASK_1, testTask(2, [[OTHER, "third"]])]);
    fs.writeFileSync(path.join(cwd, OTHER), "expect(clamp(0, 1, 10)).toBe(1);\n");
    const second = await red([], "logs/build-tests-red-1-2.md");
    expect(second.code).toBe(0);
    expect(second.json).toMatchObject({ attempt: 2, skipped: 1, gaps: [] });
    expect(states(second)).toEqual(["third:red"]);
    expect(second.err).toContain("1 planned test(s) already red, not run again");
    expect(
      rows()
        .filter((r) => r.type === "step-done")
        .map((r) => (r.tests as unknown[]).length),
    ).toEqual([1, 1]);
    // Green sees both rows: neither test is no-red.
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME), passed("third")));
    const g = await green();
    expect(g.code).toBe(0);
    expect(g.json.gaps).toEqual([]);
    // The proven test's file changed: it runs again, the other stands.
    fs.writeFileSync(path.join(cwd, TEST), "expect(clamp(50, 1, 10)).toBe(10);\n");
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(`clamp > ${NAME}`), failed("third")));
    const third = await red([], "logs/build-tests-red-1-3.md");
    expect(third.code).toBe(0);
    expect(third.json).toMatchObject({ attempt: 3, skipped: 1 });
    expect(states(third)).toEqual([`${NAME}:red`]);
  });

  describe("per-test proof", () => {
    const body = (planned: string, other: string) =>
      [
        "describe('clamp', () => {",
        `  it('${NAME}', () => {`,
        `    expect(clamp(5, 1, 10)).toBe(${planned});`,
        "  });",
        "",
        "  it('second', () => {",
        `    expect(clamp(0, 1, 10)).toBe(${other});`,
        "  });",
        "});",
        "",
      ].join("\n");
    const commitAll = (message: string) => {
      spawnSync("git", ["-C", cwd, "add", "-A"], { env: GIT_ENV });
      spawnSync("git", ["-C", cwd, "commit", "-q", "-m", message], { env: GIT_ENV });
      return spawnSync("git", ["-C", cwd, "rev-parse", "HEAD"], {
        encoding: "utf-8",
      }).stdout.trim();
    };

    it("records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes", async () => {
      fs.writeFileSync(path.join(cwd, TEST), body("5", "1"));
      vi.stubEnv("FAKE_EXIT", "1");
      vi.stubEnv("FAKE_JUNIT", junit(failed(`clamp > ${NAME}`)));
      const first = await red();
      expect(first.code).toBe(0);
      expect(first.json.tests[0].block).toBe(
        blockHash(fs.readFileSync(path.join(cwd, TEST), "utf-8"), NAME),
      );
      // Another test of the file changed: the proven red stands, nothing runs.
      fs.writeFileSync(path.join(cwd, TEST), body("5", "2"));
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(`clamp > ${NAME}`)));
      const second = await red([], "logs/build-tests-red-1-2.md");
      expect(second.code).toBe(0);
      expect(second.json).toMatchObject({ skipped: 1, tests: [] });
      // Its own lines changed: it runs again.
      fs.writeFileSync(path.join(cwd, TEST), body("6", "2"));
      const third = await red([], "logs/build-tests-red-1-3.md");
      expect(states(third)).toEqual([`${NAME}:vacuous`]);
    });

    it("a later unproven result never replaces a proven red of the same lines", () => {
      const row = (state: string, block: string, attempt: number) =>
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          status: "DONE",
          group: 1,
          attempt,
          tests: [{ task: 1, test: TEST, testName: NAME, state, blob: "b", block }],
        });
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      const file = path.join(cwd, STATUS);
      fs.writeFileSync(file, `${row("red", "x", 1)}\n${row("vacuous", "x", 2)}\n`);
      expect([...redEntries(file, "build", 1).values()].map((t) => t.state)).toEqual(["red"]);
      fs.writeFileSync(file, `${row("red", "x", 1)}\n${row("vacuous", "y", 2)}\n`);
      expect([...redEntries(file, "build", 1).values()].map((t) => t.state)).toEqual(["vacuous"]);
    });

    it("an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier", async () => {
      fs.writeFileSync(path.join(cwd, TEST), body("5", "1"));
      const start = commitAll("existing tests");
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      fs.writeFileSync(
        path.join(cwd, STATUS),
        `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-group-start", status: "DONE", group: 1, parentSha: start })}\n`,
      );
      // Unchanged since the group started and passing: proves nothing.
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(`clamp > ${NAME}`)));
      const same = await red();
      expect(states(same)).toEqual([`${NAME}:vacuous`]);
      // Its expectation changed by the tests step: updated, judged by its diff.
      fs.writeFileSync(path.join(cwd, TEST), body("5).not.toBe(6", "1"));
      const r = await red([], "logs/build-tests-red-1-2.md");
      expect(r.code).toBe(0);
      expect(r.json.tests).toEqual([
        expect.objectContaining({ testName: NAME, state: "updated", base: start }),
      ]);
      expect(r.json.gaps).toEqual([]);
      expect(fs.readFileSync(path.join(cwd, "logs/build-tests-red-1-2.md"), "utf-8")).toContain(
        "Updated: 1",
      );
      const g = await green();
      expect(g.code).toBe(0);
      expect(g.json.unproven).toEqual([]);
      // The expectation's line changed: not additive, and the report carries the line diff.
      expect(g.json.updated).toEqual([
        {
          task: 1,
          test: TEST,
          name: NAME,
          base: start,
          additive: false,
          diff: [
            `   it('${NAME}', () => {`,
            "-    expect(clamp(5, 1, 10)).toBe(5);",
            "+    expect(clamp(5, 1, 10)).toBe(5).not.toBe(6);",
            "   });",
          ].join("\n"),
        },
      ]);
      const out = report();
      expect(out).toContain("## Updated tests");
      expect(out).toContain("not additive: a line of the test was removed or changed");
      expect(out).toContain(
        `  \`\`\`diff\n     it('${NAME}', () => {\n  -    expect(clamp(5, 1, 10)).toBe(5);`,
      );
    });

    it("an update that only adds lines to the test is additive, and the report says no expectation was dropped", async () => {
      fs.writeFileSync(path.join(cwd, TEST), body("5", "1"));
      const start = commitAll("existing tests");
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      fs.writeFileSync(
        path.join(cwd, STATUS),
        `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-group-start", status: "DONE", group: 1, parentSha: start })}\n`,
      );
      fs.writeFileSync(
        path.join(cwd, TEST),
        body("5", "1").replace(
          "    expect(clamp(5, 1, 10)).toBe(5);",
          "    expect(clamp(5, 1, 10)).toBe(5);\n    expect(clamp(11, 1, 10)).toBe(10);",
        ),
      );
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(`clamp > ${NAME}`)));
      const r = await red();
      expect(states(r)).toEqual([`${NAME}:updated`]);
      const g = await green();
      expect(g.code).toBe(0);
      expect(g.json.updated).toEqual([
        expect.objectContaining({
          task: 1,
          additive: true,
          diff: expect.stringContaining("+    expect(clamp(11, 1, 10)).toBe(10);"),
        }),
      ]);
      expect(g.json.updated[0].diff).not.toContain("\n-");
      expect(report()).toContain("additive: no line of the test was removed");
    });

    it("groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning", async () => {
      const gitIn = (...args: string[]) => {
        const res = spawnSync("git", ["-C", cwd, ...args], { env: GIT_ENV, encoding: "utf-8" });
        expect(res.status, res.stderr).toBe(0);
        return res.stdout.trim();
      };
      fs.writeFileSync(path.join(cwd, TEST), body("5", "1"));
      commitAll("existing tests");
      const devBranch = gitIn("rev-parse", "--abbrev-ref", "HEAD");
      gitIn("checkout", "-q", "-b", "feat/rebase-red");

      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      const statusAbs = path.join(cwd, STATUS);
      fs.writeFileSync(
        statusAbs,
        `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
      );
      const start = commitAll("start build");

      fs.appendFileSync(
        statusAbs,
        `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-group-start", status: "DONE", at: "2026-12-01T00:01:00Z", group: 1, parentSha: start })}\n` +
          `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-tests", status: "DONE", at: "2026-12-01T00:01:10Z", group: 1, attempt: 1, parentSha: start })}\n`,
      );
      fs.writeFileSync(path.join(cwd, TEST), body("5).not.toBe(6", "1"));
      commitAll("plan tests");

      // Advance dev, rebase the feature branch onto dev, and prune the old pre-rebase commits.
      gitIn("checkout", "-q", devBranch);
      fs.writeFileSync(path.join(cwd, "src/dev.ts"), "export const dev = 1;\n");
      commitAll("dev advances");
      gitIn("checkout", "-q", "feat/rebase-red");
      gitIn("rebase", "-q", devBranch);
      gitIn("reflog", "expire", "--expire=now", "--all");
      gitIn("gc", "--prune=now", "-q");

      const rebasedStart = gitIn("rev-parse", "HEAD~1");
      expect(rebasedStart).not.toBe(start);

      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(`clamp > ${NAME}`)));
      const r = await red();
      expect(r.code).toBe(0);
      expect(r.json.tests).toEqual([
        expect.objectContaining({ testName: NAME, state: "updated", base: rebasedStart }),
      ]);
      expect(r.json.gaps).toEqual([]);
    });
  });

  describe("takeover", () => {
    const body = (n: number) =>
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(${n});\n});\n`;
    const sha = () =>
      spawnSync("git", ["-C", cwd, "rev-parse", "HEAD"], { encoding: "utf-8" }).stdout.trim();
    const commitAll = (message: string) => {
      spawnSync("git", ["-C", cwd, "add", "-A"], { env: GIT_ENV });
      spawnSync("git", ["-C", cwd, "commit", "-q", "-m", message], { env: GIT_ENV });
      return sha();
    };
    const statusRow = (row: Record<string, unknown>) => {
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
    };
    const runStarted = (parentSha: string) =>
      statusRow({
        type: "workflow-started",
        workflow: "build",
        at: "2026-11-01T00:00:00Z",
        parentSha,
      });
    const groupStarted = (group: number, parentSha: string) =>
      statusRow({
        type: "step-done",
        workflow: "build",
        step: "build-group-start",
        status: "DONE",
        group,
        parentSha,
      });
    /** GROUP 1 TASK 1 and GROUP 2 TASK 2 both name `TEST` `NAME`: TASK 2 takes it over. */
    const writeTakeoverPlan = () =>
      fs.writeFileSync(
        path.join(cwd, "plan.md"),
        `# Plan\n\n${[groupBlock(1, TASK_1), groupBlock(2, testTask(2, [[TEST, NAME]]))].join("\n")}\n`,
      );
    const planTestsDone = (group: number) =>
      statusRow({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tests",
        status: "DONE",
        group,
        attempt: 1,
      });
    const red2 = (extra: string[] = [], log = "logs/build-tests-red-2-1.md") => {
      planTestsDone(2);
      return run(
        [
          `--file=${STATUS}`,
          "--workflow=build",
          "--group=2",
          "--plan=plan.md",
          `--log=${log}`,
          ...extra,
        ],
        cwd,
        "red",
      );
    };
    /** Group 1's proven red of TASK 1, on `body(5)`. */
    const groupOneRed = async () => {
      planTestsDone(1);
      fs.writeFileSync(path.join(cwd, TEST), body(5));
      vi.stubEnv("FAKE_EXIT", "1");
      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
      expect((await red()).code).toBe(0);
    };

    beforeEach(() => {
      fs.rmSync(path.join(cwd, TEST));
      writeTakeoverPlan();
    });

    it("tests red records a failing takeover as red with from", async () => {
      runStarted(sha());
      await groupOneRed();
      fs.writeFileSync(path.join(cwd, TEST), body(6));
      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
      const r = await red2();
      expect(r.code).toBe(0);
      expect(r.json.tests).toEqual([
        expect.objectContaining({ task: 2, testName: NAME, state: "red", from: 1 }),
      ]);
    });

    it("tests red records a passing build-written takeover as taken-over over a PASSES line", async () => {
      runStarted(sha());
      await groupOneRed();
      fs.writeFileSync(path.join(cwd, TEST), body(6));
      fs.writeFileSync(
        path.join(cwd, "logs/build-plan-tests-2-log.md"),
        `PASSES — TASK 2: \`${TEST}\` \`${NAME}\`: already passes\n`,
      );
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
      const r = await red2(["--writer-log=logs/build-plan-tests-2-log.md"]);
      expect(r.code).toBe(0);
      expect(r.json.gaps).toEqual([]);
      expect(r.json.tests).toEqual([
        expect.objectContaining({ task: 2, state: "taken-over", from: 1 }),
      ]);
      expect(r.json.tests[0].reason).toBeUndefined();
    });

    it("tests red records a passing pre-run takeover as updated against the run start", async () => {
      fs.writeFileSync(path.join(cwd, TEST), body(5));
      const start = commitAll("tests before the run");
      runStarted(start);
      await groupOneRed();
      fs.writeFileSync(path.join(cwd, "group-one.txt"), "code\n");
      groupStarted(2, commitAll("group 1"));
      fs.writeFileSync(path.join(cwd, TEST), body(6));
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
      const r = await red2();
      expect(r.code).toBe(0);
      expect(r.json.tests).toEqual([
        expect.objectContaining({ task: 2, state: "updated", from: 1, base: start }),
      ]);
    });

    /** TASK 1 (group 1), TASK 2 (group 2, never run) and TASK 3 (group 3) all name `TEST` `NAME`. */
    const writeUnbuiltPlan = () =>
      fs.writeFileSync(
        path.join(cwd, "plan.md"),
        `# Plan\n\n${[
          groupBlock(1, TASK_1),
          groupBlock(2, testTask(2, [[TEST, NAME]])),
          groupBlock(3, testTask(3, [[TEST, NAME]])),
        ].join("\n")}\n`,
      );
    const groupThree = (verb: "red" | "green", log: string) => {
      if (verb === "red") planTestsDone(3);
      return run(
        [`--file=${STATUS}`, "--workflow=build", "--group=3", "--plan=plan.md", `--log=${log}`],
        cwd,
        verb,
      );
    };

    it("tests red records from as the owner when an unbuilt task between the two names the test", async () => {
      writeUnbuiltPlan();
      runStarted(sha());
      await groupOneRed();
      fs.writeFileSync(path.join(cwd, TEST), body(6));
      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
      const r = await groupThree("red", "logs/build-tests-red-3-1.md");
      expect(r.code).toBe(0);
      expect(r.json.tests).toEqual([
        expect.objectContaining({ task: 3, testName: NAME, state: "red", from: 1 }),
      ]);
    });

    it("tests green lists a takeover whose nearest earlier task has no red as taken over from the owner", async () => {
      writeUnbuiltPlan();
      runStarted(sha());
      await groupOneRed();
      fs.writeFileSync(path.join(cwd, TEST), body(6));
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
      expect((await groupThree("red", "logs/build-tests-red-3-1.md")).code).toBe(0);
      const r = await groupThree("green", "logs/green.md");
      expect(r.code).toBe(0);
      expect(r.json.takenOver).toEqual([
        expect.objectContaining({ task: 3, from: 1, test: TEST, name: NAME }),
      ]);
    });

    it("tests red records no from when no earlier task naming the test has a baseline", async () => {
      writeUnbuiltPlan();
      runStarted(sha());
      fs.writeFileSync(path.join(cwd, TEST), body(6));
      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
      const r = await groupThree("red", "logs/build-tests-red-3-1.md");
      expect(r.code).toBe(0);
      expect(r.json.tests).toEqual([
        expect.objectContaining({ task: 3, testName: NAME, state: "red" }),
      ]);
      expect(r.json.tests[0]).not.toHaveProperty("from");
    });

    it("a resumed tests red skips a taken-over entry", async () => {
      runStarted(sha());
      await groupOneRed();
      fs.writeFileSync(path.join(cwd, TEST), body(6));
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
      expect((await red2()).json.tests).toEqual([expect.objectContaining({ state: "taken-over" })]);
      const again = await red2([], "logs/build-tests-red-2-2.md");
      expect(again.code).toBe(0);
      expect(again.json).toMatchObject({ skipped: 1, tests: [] });
    });

    it("tests green lists takenOver and never counts it as a gap or unproven", async () => {
      runStarted(sha());
      await groupOneRed();
      fs.writeFileSync(path.join(cwd, TEST), body(6));
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
      expect((await red2()).json.tests).toEqual([expect.objectContaining({ state: "taken-over" })]);
      const r = await run(
        [
          `--file=${STATUS}`,
          "--workflow=build",
          "--group=2",
          "--plan=plan.md",
          "--log=logs/green.md",
        ],
        cwd,
        "green",
      );
      expect(r.code).toBe(0);
      expect(r.json.gaps).toEqual([]);
      expect(r.json.unproven).toEqual([]);
      expect(r.json.takenOver).toEqual([
        expect.objectContaining({
          task: 2,
          from: 1,
          test: TEST,
          name: NAME,
          state: "taken-over",
          additive: false,
        }),
      ]);
      expect(r.json.takenOver[0].diff).toContain("toBe(6)");
      expect(report()).toContain("## Taken over");
      expect(report()).toContain(`Task 2 \`${TEST}\` "${NAME}" — taken over from Task 1`);
    });
  });

  it("green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap", async () => {
    writePlan([TASK_1, testTask(2, [[OTHER, "third"]])]);
    fs.writeFileSync(path.join(cwd, OTHER), "expect(clamp(0, 1, 10)).toBe(1);\n");
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME), passed("third")));
    let r = await green();
    expect(r.code).toBe(0);
    expect(r.json.gaps).toEqual([]);
    expect(r.json.verdict).toBe("PASS");
    expect(
      (r.json.unproven as Array<{ task: number; name: string }>).map((u) => `${u.task}:${u.name}`),
    ).toEqual([`1:${NAME}`, "2:third"]);
    expect(r.json.unproven[0].detail).toContain("no tests step recorded a red");
    expect(report()).toContain("| no row |");
    expect(report()).toContain("Unproven: 2");
    expect(report()).toContain("## Unproven");
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME), failed("third")));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME), failed("third")));
    r = await green();
    expect(r.code).toBe(1);
    expect(r.json.gaps).toEqual([
      expect.objectContaining({ task: 2, kind: "not-green", fixable: true }),
    ]);
    expect(report()).toContain("| red |");
    expect(report()).toContain("## Runner output");
    expect(r.json.verdict).toBe("CONCERNS");
  });

  it("green: a passed-accepted test is already landed, not a gap", async () => {
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, WRITER_LOG),
      `PASSES — TASK 1: \`${TEST}\` \`${NAME}\`: clamp already bounds its input\n`,
    );
    expect((await red([`--writer-log=${WRITER_LOG}`])).code).toBe(0);
    const r = await green();
    expect(r.code).toBe(0);
    expect(r.json.gaps).toEqual([]);
    expect(r.json.alreadyLanded).toEqual([
      { task: 1, test: TEST, name: NAME, reason: "clamp already bounds its input" },
    ]);
    expect(report()).toContain("## Already landed");
    expect(report()).toContain("| passed-accepted |");
  });

  it("green: a red state the tests step left as a gap is unproven, naming the state", async () => {
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    expect((await red()).code).toBe(1);
    const r = await green();
    expect(kinds(r)).toEqual([]);
    expect(r.json.unproven).toEqual([expect.objectContaining({ task: 1, test: TEST, name: NAME })]);
    expect(r.json.unproven[0].detail).toContain("vacuous");
  });

  it("green: not enforced (exit 0, report says why) when the test-file script is undeclared", async () => {
    checkout(scripts({ test: "x" }));
    writePlan([TASK_1]);
    const r = await green();
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ enforced: false });
    expect(r.json.reason).toContain("not declared");
    expect(report()).toContain("Enforced: false");
  });

  it("green refuses a plan with no task markers", async () => {
    fs.writeFileSync(
      path.join(cwd, "plan.md"),
      `# Plan\n\n- [ ] **Task 1:** Old plan. **Done when:** done. **Test first:** \`${TEST}\` \`${NAME}\` fails.\n`,
    );
    let r = await green();
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ enforced: false });
    expect(r.json.reason).toBe(
      "this plan has no task markers; run /bkit-build again to convert it",
    );
    expect(report()).toContain("run /bkit-build again to convert it");
    r = await green("missing.md");
    expect(r.code).toBe(1);
    expect(r.json.reason).toContain("run /bkit-build again to convert");
  });

  it("green: task-like text outside every block is a plan-level gap, and the rest is still audited", async () => {
    writePlan([TASK_1], ["", "**TEST FIRST:** `src/other.test.ts` `lost` fails."]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    let r = await green();
    expect(r.code).toBe(1);
    expect(r.json).toMatchObject({ enforced: true });
    expect(r.json.gaps).toEqual([
      expect.objectContaining({ task: null, kind: "test-first-unread" }),
    ]);
    const lines = fs.readFileSync(path.join(cwd, "plan.md"), "utf-8").split("\n");
    expect(r.json.gaps[0].detail).toContain(
      `\`plan.md:${lines.findIndex((l) => l.includes("lost")) + 1}\``,
    );
    expect(report()).toContain("- Plan `test-first-unread`");
    writePlan([taskBlock(1, ["  - **DONE WHEN:** done"])], ["**TEST FIRST:** `a` `b` fails."]);
    r = await green();
    expect(r.json.enforced).toBe(true);
    expect(kinds(r)).toEqual(["no-test-first", "test-first-unread"]);
  });

  it("green: --group audits only that group's tasks", async () => {
    fs.writeFileSync(
      path.join(cwd, "plan.md"),
      `# Plan\n\n${groupBlock(1, TASK_1)}\n\n${groupBlock(2, testTask(2, [[TEST, "second"]]))}\n`,
    );
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME), passed("second")));
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, STATUS), "");
    const at = async (group: string) =>
      (
        await run(
          [
            `--file=${STATUS}`,
            "--workflow=build",
            `--group=${group}`,
            "--plan=plan.md",
            "--log=logs/green.md",
          ],
          cwd,
          "green",
        )
      ).json.unproven.map((u: { task: number }) => u.task);
    expect(await at("1")).toEqual([1]);
    expect(await at("2")).toEqual([2]);
  });

  it("green: --group naming a group with no tasks is refused", async () => {
    writePlan([TASK_1], [groupBlock(2)]);
    const at = (group: string) =>
      run(
        [
          `--file=${STATUS}`,
          "--workflow=build",
          `--group=${group}`,
          "--plan=plan.md",
          "--log=logs/green.md",
        ],
        cwd,
        "green",
      );
    let r = await at("2");
    expect(r.code).toBe(2);
    expect(r.err).toContain("GROUP 2 has no tasks");
    r = await at("7");
    expect(r.code).toBe(2);
    expect(r.err).toContain("the plan has no GROUP 7");
  });

  it("green: a code fence never closed is the reason, not missing task markers", async () => {
    fs.writeFileSync(path.join(cwd, "plan.md"), `# Plan\n\n\`\`\`text\n${groupBlock(1, TASK_1)}\n`);
    const r = await green();
    expect(r.code).toBe(1);
    expect(r.json.reason).toBe(
      "the code fence at line 3 is never closed; nothing after it is read",
    );
  });

  it("green: a DELETE still referenced in the tree is a delete-still-referenced gap", async () => {
    fs.writeFileSync(path.join(cwd, "src/gate.ts"), "export const kept = 1;\n");
    fs.writeFileSync(
      path.join(cwd, "src/use.ts"),
      'import { kept } from "./gate.js";\nimport "./legacyShim.js";\noldGate(kept);\nmovedFn();\n',
    );
    fs.writeFileSync(path.join(cwd, "src/still.ts"), "export {};\n");
    fs.mkdirSync(path.join(cwd, "docs"));
    fs.writeFileSync(path.join(cwd, "docs/d.md"), "# D\n\n## Old section\n");
    writePlan([
      testTask(
        1,
        [[TEST, NAME]],
        [
          "  - **DELETE:**",
          "    - `oldGate` in `src/gate.ts`: replaced",
          "    - `goneName` in `src/gate.ts`: unused",
          "    - `src/legacyShim.ts`: gone",
          "    - `src/still.ts`: gone",
          "    - § Old section in `docs/d.md`: gone",
          "    - `movedFn` in `src/gate.ts`: moves to b.ts",
          "  - **CREATE:** `movedFn` in `src/b.ts`: moved here",
        ],
      ),
    ]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    const r = await green();
    expect(r.code).toBe(1);
    expect(r.json.gaps).toEqual([
      {
        task: 1,
        kind: "delete-still-referenced",
        detail: "DELETE `oldGate` in `src/gate.ts` is still referenced: `src/use.ts:3`",
        fixable: null,
        logLine: "TASK 1: delete-still-referenced — Fixable: null",
      },
      {
        task: 1,
        kind: "delete-still-referenced",
        detail: "DELETE `src/legacyShim.ts` is still referenced as `legacyShim`: `src/use.ts:2`",
        fixable: null,
        logLine: "TASK 1: delete-still-referenced — Fixable: null",
      },
      {
        task: 1,
        kind: "delete-still-referenced",
        detail: "DELETE `src/still.ts`: the file still exists",
        fixable: null,
        logLine: "TASK 1: delete-still-referenced — Fixable: null",
      },
      {
        task: 1,
        kind: "delete-still-referenced",
        detail: "DELETE § Old section in `docs/d.md` is still referenced: `docs/d.md:3`",
        fixable: null,
        logLine: "TASK 1: delete-still-referenced — Fixable: null",
      },
    ]);
    expect(r.json.verdict).toBe(null);
    expect(report()).toContain("- Task 1 `delete-still-referenced` — DELETE `oldGate`");
  });

  it("green: a file moved to a CREATE of the same name is referenced only by imports of the old path", async () => {
    fs.mkdirSync(path.join(cwd, "src/new"));
    fs.writeFileSync(path.join(cwd, "src/new/moved.ts"), "// moved here\nexport const m = 1;\n");
    fs.writeFileSync(path.join(cwd, "src/new/sib.ts"), 'import { m } from "./moved.js";\n');
    fs.writeFileSync(path.join(cwd, "src/consumer.ts"), 'import { m } from "./new/moved.js";\n');
    writePlan([
      testTask(
        1,
        [[TEST, NAME]],
        [
          "  - **DELETE:** `src/moved.ts`: moves to src/new",
          "  - **CREATE:** `src/new/moved.ts`: moved here",
        ],
      ),
    ]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    let r = await green();
    expect(r.json.gaps).toEqual([]);
    fs.writeFileSync(path.join(cwd, "src/stale.ts"), 'import { m } from "./moved.js";\n');
    r = await green();
    expect(r.json.gaps).toEqual([
      {
        task: 1,
        kind: "delete-still-referenced",
        detail: "DELETE `src/moved.ts` is still referenced as `moved`: `src/stale.ts:1`",
        fixable: null,
        logLine: "TASK 1: delete-still-referenced — Fixable: null",
      },
    ]);
  });

  it("green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is", async () => {
    fs.mkdirSync(path.join(cwd, "docs"), { recursive: true });
    const ledger = path.join(cwd, "docs/decisions.jsonl");
    const row = (ts: number, references: string[]) =>
      JSON.stringify({
        schema: 3,
        ts,
        kind: "decision",
        key: "drop-the-shim",
        repo: "o/r",
        references,
        summary: "Drop the shim",
      });
    fs.writeFileSync(
      ledger,
      `${row(1793000000001, ["src/legacyShim.ts"])}\n${row(1793000000002, [])}\n`,
    );
    writePlan([testTask(1, [[TEST, NAME]], ["  - **DELETE:** `src/legacyShim.ts`: gone"])]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    let r = await green();
    expect(r.json.gaps).toEqual([]);
    fs.appendFileSync(ledger, `${row(1793000000003, ["src/legacyShim.ts"])}\n`);
    r = await green();
    expect(r.json.gaps).toEqual([
      {
        task: 1,
        kind: "delete-still-referenced",
        detail:
          "DELETE `src/legacyShim.ts` is still referenced as `legacyShim`: `docs/decisions.jsonl:3`",
        fixable: null,
        logLine: "TASK 1: delete-still-referenced — Fixable: null",
      },
    ]);
  });

  it("green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports", async () => {
    fs.mkdirSync(path.join(cwd, "packages/web/src"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, "packages/web/src/app.ts"),
      "export const config = loadConfig();\n",
    );
    fs.writeFileSync(
      path.join(cwd, "packages/web/src/other.ts"),
      'import { config } from "./config";\n',
    );
    fs.mkdirSync(path.join(cwd, "docs/plans/202611/logs/other-fid"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, "docs/plans/202611/logs/other-fid/log.md"),
      "deleted packages/ai/src/prompts/error-analysis/config.ts\n",
    );
    writePlan([
      testTask(
        1,
        [[TEST, NAME]],
        ["  - **DELETE:** `packages/ai/src/prompts/error-analysis/config.ts`: gone"],
      ),
    ]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    let r = await green();
    expect(r.code).toBe(0);
    expect(r.json.gaps).toEqual([]);
    expect(r.json.verdict).toBe("PASS");

    fs.mkdirSync(path.join(cwd, "packages/ai/src/prompts/error-analysis"), { recursive: true });
    fs.writeFileSync(
      path.join(cwd, "packages/ai/src/prompts/error-analysis/runner.ts"),
      'import { cfg } from "./config.js";\n',
    );
    fs.writeFileSync(
      path.join(cwd, "packages/ai/src/prompts/index.ts"),
      'import { cfg } from "./error-analysis/config";\n',
    );
    r = await green();
    expect(r.code).toBe(1);
    expect(r.json.gaps).toEqual([
      {
        task: 1,
        kind: "delete-still-referenced",
        detail:
          "DELETE `packages/ai/src/prompts/error-analysis/config.ts` is still referenced as `config`: `packages/ai/src/prompts/error-analysis/runner.ts:1`, `packages/ai/src/prompts/index.ts:1`",
        fixable: null,
        logLine: "TASK 1: delete-still-referenced — Fixable: null",
      },
    ]);
  });

  it("green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap", async () => {
    writePlan([
      testTask(
        1,
        [[TEST, NAME]],
        ["  - **DELETE:** `packages/ai/src/prompts/error-analysis/config.ts`: gone"],
      ),
    ]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);

    const realGit = spawnSync("which", ["git"], { encoding: "utf-8" }).stdout.trim();
    const fakeBin = tmp("bkit-fake-git-grep-");
    fs.writeFileSync(
      path.join(fakeBin, "git"),
      `#!/bin/sh\nif [ "$1" = "grep" ]; then kill -TERM $$; fi\nexec "${realGit}" "$@"\n`,
      { mode: 0o755 },
    );
    vi.stubEnv("PATH", `${fakeBin}:${process.env.PATH}`);
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    const r = await green();
    expect(r.code).toBe(4);
    expect(r.json).toBeUndefined();
    expect(r.err).toContain("tool failure");
    expect(r.err).toContain("SIGTERM");
    expect(r.err).not.toContain("delete-still-referenced");
  });

  it("green with no gaps prints verdict PASS and an empty gaps", async () => {
    writePlan([
      TASK_1,
      taskBlock(2, ["  - **DONE WHEN:** done", "  - **TEST FIRST:** n/a — docs."]),
    ]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(`clamp > ${NAME}`)));
    const r = await green();
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ enforced: true, gaps: [], verdict: "PASS" });
    expect(Object.keys(r.json)).not.toContain("testOrderOnly");
    expect(Object.keys(r.json)).not.toContain("lateRedUnchecked");
    expect(report()).toContain("Gaps: 0");
    expect(report()).toContain("Verdict: PASS");
    expect(report()).toContain("| 1 |");
  });

  it("green prints a verdict and a fixable per gap: every gap fixable is CONCERNS", async () => {
    writePlan([TASK_1, testTask(2, [[TEST, "second"]]), testTask(3, [[OTHER, "third"]])]);
    fs.writeFileSync(path.join(cwd, OTHER), "expect(clamp(0, 1, 10)).toBe(1);\n");
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME), failed("second"), failed("third")));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME), passed("second"), passed("third")));
    const r = await green();
    expect(r.code).toBe(1);
    expect(r.json.verdict).toBe("CONCERNS");
    expect(
      (r.json.gaps as Array<{ kind: string; fixable: boolean | null }>).map(
        (g) => `${g.kind}:${g.fixable}`,
      ),
    ).toEqual(["not-green:true"]);
    expect(report()).toContain("Verdict: CONCERNS");
    expect(report()).toContain(`TASK 1: \`${TEST}\` \`${NAME}\` — not-green — Fixable: true`);
  });

  it("green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section", async () => {
    writePlan([TASK_1, testTask(2, [[TEST, "second"]])]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME), failed("second")));
    expect((await red()).code).toBe(0);
    vi.stubEnv(
      "FAKE_JUNIT",
      junit(failed(NAME, "expected:&#10;## Heading&#10;got nothing"), failed("second")),
    );
    const r = await green();
    expect(r.json.gaps).toHaveLength(2);
    const text = report();
    expect(text.split("\n")).not.toContain("## Heading");
    expect(text).toContain("expected: ## Heading got nothing — Fixable: true");
    expect(gappedTasks(text)).toEqual([1, 2]);
  });

  it("green: lists each gap kind, with the runner output", async () => {
    writePlan([
      TASK_1,
      testTask(2, [[TEST, "second"]]),
      taskBlock(3, ["  - **DONE WHEN:** x"]),
      taskBlock(4, ["  - **DONE WHEN:** x", "  - **TEST FIRST:**", "    - `only-one`."]),
    ]);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME), failed("second")));
    expect((await red()).code).toBe(0);
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME), failed("second")));
    const r = await green();
    expect(r.code).toBe(1);
    expect(
      (r.json.gaps as Array<{ task: number; kind: string }>).map((g) => `${g.task}:${g.kind}`),
    ).toEqual(["2:not-green", "3:no-test-first", "4:test-first-malformed"]);
    expect(report()).toContain("## Runner output");
    expect(report()).not.toContain("Test order only");
  });

  describe("test exceptions", () => {
    const head = () =>
      spawnSync("git", ["-C", cwd, "rev-parse", "HEAD"], { encoding: "utf-8" }).stdout.trim();
    const commit = (message: string, paths: string[] = ["-A"]) => {
      spawnSync("git", ["-C", cwd, "add", ...paths], { env: GIT_ENV });
      spawnSync("git", ["-C", cwd, "commit", "-q", "-m", message], { env: GIT_ENV });
      return head();
    };
    const statusRow = (row: Record<string, unknown>) => {
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      fs.appendFileSync(
        path.join(cwd, STATUS),
        `${JSON.stringify({ type: "step-done", workflow: "build", status: "DONE", at: "2026-10-22T05:00:00Z", parentSha: head(), ...row })}\n`,
      );
    };
    const EXCEPTION = `  - **TEST EXCEPTION:** \`${TEST}\` \`${NAME}\` — code landed before its test; approved by the owner.`;

    it("green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green", async () => {
      const unproven = (r: { json: Record<string, unknown> }) =>
        (r.json.unproven as Array<{ name: string }>).map((u) => u.name);
      writePlan([testTask(1, [[TEST, NAME]], [EXCEPTION])]);
      statusRow({ step: "build-worktree-setup", artifacts: [] });
      vi.stubEnv("FAKE_EXIT", "0");
      vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
      let r = await green();
      expect(kinds(r)).toEqual([]);
      expect(unproven(r)).toEqual([NAME]);
      expect(report()).toContain("not honoured");
      expect(report()).toContain("not committed");

      statusRow({ step: "build-plan-verify", artifacts: [] });
      const stepCommit = commit("chore(1-x): plan-verify group 1 attempt 1");
      r = await green();
      expect(unproven(r)).toEqual([NAME]);
      expect(report()).toContain(stepCommit.slice(0, 7));
      expect(report()).toContain("workflow step commit");

      writePlan([
        testTask(1, [[TEST, NAME]], [EXCEPTION.replace("the owner.", "the owner 2026-10-22.")]),
      ]);
      commit("docs(1-x): accept test order for TASK 1", ["plan.md"]);
      r = await green();
      expect(r.code).toBe(0);
      expect(r.json.gaps).toEqual([]);
      expect(unproven(r)).toEqual([]);
      expect(report()).not.toContain("not honoured");
      expect(report()).toMatch(/Task 1 — honoured; cleared the red for/);

      vi.stubEnv("FAKE_EXIT", "1");
      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
      r = await green();
      expect(kinds(r)).toEqual(["not-green"]);
    });

    const UNWRITTEN = "never written";
    const UNWRITTEN_EXCEPTION = `  - **TEST EXCEPTION:** \`${OTHER}\` \`${UNWRITTEN}\` — the planned test stays unwritten; approved by the owner.`;
    const unprovenNames = (r: { json: Record<string, unknown> }) =>
      (r.json.unproven as Array<{ name: string }>).map((u) => u.name);

    it("green accepts an honoured exception for a never-written test file", async () => {
      writePlan([testTask(1, [[OTHER, UNWRITTEN]], [UNWRITTEN_EXCEPTION])]);
      commit("docs(1-x): accept the unwritten test for TASK 1", ["plan.md"]);
      const r = await green();
      expect(kinds(r)).toEqual([]);
      expect(r.code).toBe(0);
      expect(r.json.verdict).toBe("PASS");
      expect(unprovenNames(r)).toEqual([]);
      expect(report()).toContain(
        `| 1 | \`${OTHER}\` "${UNWRITTEN}" | no row | accepted unwritten |`,
      );
      expect(report()).toContain(
        `- Task 1 — honoured; cleared the red for \`${OTHER}\` "${UNWRITTEN}", the unwritten test \`${OTHER}\` "${UNWRITTEN}"`,
      );
    });

    it("green keeps a missing test file with no exception as not-green", async () => {
      writePlan([testTask(1, [[OTHER, UNWRITTEN]])]);
      commit("docs(1-x): plan", ["plan.md"]);
      const r = await green();
      expect(kinds(r)).toEqual(["not-green"]);
      expect(r.json.gaps[0].detail).toBe(`\`${OTHER}\` does not exist`);
      expect(unprovenNames(r)).toEqual([UNWRITTEN]);
      expect(report()).not.toContain("accepted unwritten");
    });

    it("green keeps a missing test file excepted from a step commit as not-green", async () => {
      writePlan([testTask(1, [[OTHER, UNWRITTEN]], [UNWRITTEN_EXCEPTION])]);
      statusRow({ step: "build-plan-verify", artifacts: [] });
      const stepCommit = commit("chore(1-x): plan-verify group 1 attempt 1");
      const r = await green();
      expect(kinds(r)).toEqual(["not-green"]);
      expect(r.json.gaps[0].detail).toBe(`\`${OTHER}\` does not exist`);
      expect(unprovenNames(r)).toEqual([UNWRITTEN]);
      expect(report()).toContain(stepCommit.slice(0, 7));
      expect(report()).toContain("workflow step commit");
      expect(report()).not.toContain("accepted unwritten");
    });

    it("green keeps an excepted existing test that fails as not-green", async () => {
      writePlan([testTask(1, [[TEST, NAME]], [EXCEPTION])]);
      commit("docs(1-x): accept test order for TASK 1", ["plan.md"]);
      vi.stubEnv("FAKE_EXIT", "1");
      vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
      const r = await green();
      expect(kinds(r)).toEqual(["not-green"]);
      expect(unprovenNames(r)).toEqual([]);
      expect(report()).toContain(`- Task 1 — honoured; cleared the red for \`${TEST}\` "${NAME}"`);
      expect(report()).not.toContain("accepted unwritten");
      expect(report()).not.toContain("the unwritten test");
    });

    const EXCEPTION_ONLY = taskBlock(1, [
      "  - **DONE WHEN:** the generated file exists",
      "  - **TEST EXCEPTION:** a generated file; no test can fail first.",
    ]);

    it("green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL", async () => {
      writePlan([EXCEPTION_ONLY]);
      statusRow({ step: "build-plan-convert", artifacts: ["plan.md"] });
      const stepCommit = commit("chore(1-x): plan-convert attempt 1");
      const r = await green();
      expect(r.code).toBe(1);
      expect(kinds(r)).toEqual(["exception-refused"]);
      expect(r.json.verdict).toBe("FAIL");
      expect(r.json.gaps[0].fixable).toBe(false);
      expect(report()).toContain("- Task 1 — not honoured:");
      expect(report()).toContain(stepCommit.slice(0, 7));
      expect(report()).toContain("workflow step commit");

      writePlan([
        taskBlock(1, ["  - **DONE WHEN:** written", "  - **TEST FIRST:** n/a — docs only."]),
      ]);
      statusRow({ step: "build-plan-convert", artifacts: ["plan.md"] });
      commit("chore(1-x): plan-convert attempt 2");
      const plain = await green();
      expect(plain.code).toBe(0);
      expect(plain.json.gaps).toEqual([]);
      expect(report()).not.toContain("## Test exceptions");
    });

    it("green clears an exception-only task from a human commit", async () => {
      writePlan([EXCEPTION_ONLY]);
      statusRow({ step: "build-worktree-setup", artifacts: [] });
      let r = await green();
      expect(kinds(r)).toEqual(["exception-refused"]);
      expect(report()).toContain("not committed");

      commit("docs(1-x): test exception accepted by owner", ["plan.md"]);
      r = await green();
      expect(r.code).toBe(0);
      expect(r.json.gaps).toEqual([]);
      expect(report()).toMatch(/- Task 1 — honoured; cleared /);
    });
  });

  it("refuses tests red after a group code step until a new build-plan-tests row reopens the group", async () => {
    const appendStatus = (row: Record<string, unknown>) => {
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
    };
    fs.writeFileSync(
      path.join(cwd, TEST),
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
    );
    appendStatus({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" });
    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      group: 1,
      attempt: 1,
    });
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);

    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-plan-tasks",
      status: "DONE",
      group: 1,
      attempt: 1,
    });
    fs.writeFileSync(
      path.join(cwd, TEST),
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(99);\n});\n`,
    );
    const rewrittenBlob = spawnSync("git", ["-C", cwd, "hash-object", TEST], {
      encoding: "utf-8",
    }).stdout.trim();
    fs.writeFileSync(
      path.join(cwd, WRITER_LOG),
      `# Tests\n\nPASSES — TASK 1: \`${TEST}\` \`${NAME}\`: clamp already returns 99\n`,
    );
    vi.stubEnv("FAKE_EXIT", "0");
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));

    const beforeTasks = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const afterTasks = await red([`--writer-log=${WRITER_LOG}`], "logs/build-tests-red-1-2.md");
    expect(afterTasks.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(beforeTasks);
    expect(spawnSync("git", ["-C", cwd, "cat-file", "-e", rewrittenBlob]).status).not.toBe(0);

    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-plan-gaps-remediate",
      status: "DONE",
      group: 1,
      attempt: 1,
    });
    const beforeRemediate = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const afterRemediate = await red([`--writer-log=${WRITER_LOG}`], "logs/build-tests-red-1-2.md");
    expect(afterRemediate.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(beforeRemediate);

    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      group: 1,
      attempt: 2,
    });
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red([], "logs/build-tests-red-1-2.md")).code).toBe(0);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(true);
  });

  it("refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row", async () => {
    const appendStatus = (row: Record<string, unknown>) => {
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
    };
    const redGroup2 = (log = "logs/build-tests-red-2-1.md") =>
      run(
        [`--file=${STATUS}`, "--workflow=build", "--group=2", "--plan=plan.md", `--log=${log}`],
        cwd,
        "red",
      );
    fs.writeFileSync(
      path.join(cwd, "plan.md"),
      `# Plan\n\n${[groupBlock(1, TASK_1), groupBlock(2, testTask(2, [[OTHER, "in range"]]))].join(
        "\n",
      )}\n`,
    );
    fs.writeFileSync(
      path.join(cwd, TEST),
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
    );
    fs.writeFileSync(
      path.join(cwd, OTHER),
      "it('in range', () => {\n  expect(inRange(5)).toBe(true);\n});\n",
    );
    appendStatus({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" });
    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      group: 1,
      attempt: 1,
    });
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);

    const consumedSnapshot = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const repeatGroup1 = await red([], "logs/build-tests-red-1-2.md");
    expect(repeatGroup1.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(consumedSnapshot);

    vi.stubEnv("FAKE_JUNIT", junit(failed("in range")));
    const unreadyGroup2 = await redGroup2();
    expect(unreadyGroup2.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-1.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(consumedSnapshot);

    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      group: 2,
      attempt: 1,
    });
    expect((await redGroup2()).code).toBe(0);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-1.md"))).toBe(true);
  });

  it("refuses tests red after holistic or failure remediation without an open build-plan-tests row", async () => {
    const appendStatus = (row: Record<string, unknown>) => {
      fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
      fs.appendFileSync(path.join(cwd, STATUS), `${JSON.stringify(row)}\n`);
    };
    fs.writeFileSync(
      path.join(cwd, TEST),
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
    );
    appendStatus({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" });
    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      group: 1,
      attempt: 1,
    });
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    expect((await red()).code).toBe(0);

    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-plan-gaps-remediate-holistic",
      status: "DONE",
      attempt: 1,
    });
    const holisticSnapshot = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const afterHolistic = await red([], "logs/build-tests-red-1-2.md");
    expect(afterHolistic.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(holisticSnapshot);

    appendStatus({
      type: "step-done",
      workflow: "build",
      step: "build-failure-remediate",
      status: "DONE",
      attempt: 1,
    });
    const failureSnapshot = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
    const afterFailure = await red([], "logs/build-tests-red-1-3.md");
    expect(afterFailure.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-3.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(failureSnapshot);

    for (const step of ["build-plan-gaps-remediate-holistic", "build-failure-remediate"]) {
      const singleRow = `${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step,
        status: "DONE",
        attempt: 1,
      })}\n`;
      fs.writeFileSync(path.join(cwd, STATUS), singleRow);
      const onlyRemediation = await red([], `logs/only-${step}.md`);
      expect(onlyRemediation.code).toBe(2);
      expect(fs.existsSync(path.join(cwd, `logs/only-${step}.md`))).toBe(false);
      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(singleRow);
    }
  });

  it("refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row", async () => {
    fs.writeFileSync(
      path.join(cwd, TEST),
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
    );
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });

    for (const terminalType of ["workflow-failed", "workflow-done"] as const) {
      const closedRun = `${[
        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T00:01:00Z",
          parentSha: "sha1",
          group: 1,
          attempt: 1,
        }),
        JSON.stringify({ type: terminalType, workflow: "build", at: "2026-11-01T00:02:00Z" }),
      ].join("\n")}\n`;
      fs.writeFileSync(path.join(cwd, STATUS), closedRun);
      const logPath = `logs/after-${terminalType}.md`;
      const res = await red([], logPath);
      expect(res.code).toBe(2);
      expect(fs.existsSync(path.join(cwd, logPath))).toBe(false);
      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(closedRun);
    }
  });

  it("refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window", async () => {
    fs.writeFileSync(
      path.join(cwd, TEST),
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
    );
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });

    const closingCases: Array<{ label: string; row: Record<string, unknown> }> = [
      {
        label: "workflow-failed",
        row: { type: "workflow-failed", workflow: "build", at: "2026-11-01T00:02:00Z" },
      },
      {
        label: "workflow-done",
        row: { type: "workflow-done", workflow: "build", at: "2026-11-01T00:02:00Z" },
      },
      {
        label: "build-plan-verify",
        row: {
          type: "step-done",
          workflow: "build",
          step: "build-plan-verify",
          status: "DONE",
          at: "2026-11-01T00:02:00Z",
          parentSha: "sha2",
          group: 1,
          attempt: 1,
        },
      },
      {
        label: "group-2-plan-tests",
        row: {
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T00:02:00Z",
          parentSha: "sha2",
          group: 2,
          attempt: 1,
        },
      },
    ];

    for (const { label, row } of closingCases) {
      const snapshot = `${[
        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-11-01T00:01:00Z",
          parentSha: "sha1",
          group: 1,
          attempt: 1,
        }),
        JSON.stringify(row),
      ].join("\n")}\n`;
      fs.writeFileSync(path.join(cwd, STATUS), snapshot);
      const logPath = `logs/window-closed-${label}.md`;
      const res = await red([], logPath);
      expect(res.code).toBe(2);
      expect(fs.existsSync(path.join(cwd, logPath))).toBe(false);
      expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(snapshot);
    }
  });

  it("refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order", async () => {
    fs.writeFileSync(
      path.join(cwd, TEST),
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
    );
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });

    const startedAtT0 = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-11-01T00:00:00Z",
    };
    const planTestsAtT1 = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      at: "2026-11-01T00:01:00Z",
      parentSha: "sha1",
      group: 1,
      attempt: 1,
    };
    const redAtT2 = {
      type: "step-done",
      workflow: "build",
      step: "build-tests-red",
      status: "DONE",
      at: "2026-11-01T00:02:00Z",
      parentSha: "sha1",
      group: 1,
      attempt: 1,
    };
    const tasksAtT3 = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-tasks",
      status: "DONE",
      at: "2026-11-01T00:03:00Z",
      parentSha: "sha2",
      group: 1,
      attempt: 1,
    };
    const olderPlanTests = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      at: "2026-11-01T00:00:30Z",
      parentSha: "sha0",
      group: 1,
      attempt: 1,
    };
    const sameSecondRed = {
      type: "step-done",
      workflow: "build",
      step: "build-tests-red",
      status: "DONE",
      at: "2026-11-01T00:01:00Z",
      parentSha: "sha1",
      group: 1,
      attempt: 1,
    };

    const combinedSnapshot = `${[
      startedAtT0,
      planTestsAtT1,
      redAtT2,
      tasksAtT3,
      planTestsAtT1,
      olderPlanTests,
    ]
      .map((r) => JSON.stringify(r))
      .join("\n")}\n`;
    fs.writeFileSync(path.join(cwd, STATUS), combinedSnapshot);
    const combinedRes = await red([], "logs/build-tests-red-1-2.md");
    expect(combinedRes.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-1-2.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(combinedSnapshot);

    const dupOnlySnapshot = `${[startedAtT0, planTestsAtT1, sameSecondRed, planTestsAtT1]
      .map((r) => JSON.stringify(r))
      .join("\n")}\n`;
    fs.writeFileSync(path.join(cwd, STATUS), dupOnlySnapshot);
    const dupRes = await red([], "logs/build-tests-red-dup.md");
    expect(dupRes.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-dup.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(dupOnlySnapshot);

    const olderOnlySnapshot = `${[startedAtT0, planTestsAtT1, redAtT2, tasksAtT3, olderPlanTests]
      .map((r) => JSON.stringify(r))
      .join("\n")}\n`;
    fs.writeFileSync(path.join(cwd, STATUS), olderOnlySnapshot);
    const olderRes = await red([], "logs/build-tests-red-older.md");
    expect(olderRes.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-older.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(olderOnlySnapshot);
  });

  it("does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second", async () => {
    fs.writeFileSync(
      path.join(cwd, TEST),
      `it('${NAME}', () => {\n  expect(clamp(5, 1, 10)).toBe(5);\n});\n`,
    );
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });

    const startedAtT0 = {
      type: "workflow-started",
      workflow: "build",
      at: "2026-11-01T00:00:00Z",
    };
    const uncommittedGroup1 = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      at: "2026-11-01T00:01:00Z",
      parentSha: "sha1",
      group: 1,
      attempt: 1,
      uncommitted: true,
    };
    const committedGroup1 = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      at: "2026-11-01T00:01:00Z",
      parentSha: "sha1",
      group: 1,
      attempt: 1,
    };

    fs.writeFileSync(
      path.join(cwd, STATUS),
      `${[startedAtT0, uncommittedGroup1, committedGroup1].map((r) => JSON.stringify(r)).join("\n")}\n`,
    );
    const openRes = await red([], "logs/build-tests-red-same-second-open.md");
    expect(openRes.code).toBe(0);

    const committedGroup2 = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "DONE",
      at: "2026-11-01T00:01:00Z",
      parentSha: "sha1",
      group: 2,
      attempt: 1,
    };
    const group2Snapshot = `${[startedAtT0, committedGroup1, committedGroup2]
      .map((r) => JSON.stringify(r))
      .join("\n")}\n`;
    fs.writeFileSync(path.join(cwd, STATUS), group2Snapshot);
    const closedByGroup2 = await red([], "logs/build-tests-red-same-second-group2.md");
    expect(closedByGroup2.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-same-second-group2.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(group2Snapshot);

    const failedGroup1 = {
      type: "step-done",
      workflow: "build",
      step: "build-plan-tests",
      status: "FAILED",
      at: "2026-11-01T00:01:00Z",
      parentSha: "sha1",
      group: 1,
      attempt: 2,
    };
    const failedSnapshot = `${[startedAtT0, committedGroup1, failedGroup1]
      .map((r) => JSON.stringify(r))
      .join("\n")}\n`;
    fs.writeFileSync(path.join(cwd, STATUS), failedSnapshot);
    const closedByFailed = await red([], "logs/build-tests-red-same-second-failed.md");
    expect(closedByFailed.code).toBe(2);
    expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-same-second-failed.md"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(failedSnapshot);
  });

  it("tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal", async () => {
    const lockBin = tmp("bkit-tests-lock-bin-");
    fs.writeFileSync(
      path.join(lockBin, PACKAGE_RUNNER),
      "#!/bin/sh\n" +
        'if [ -n "$FAKE_LOCK_STATUS" ] && [ -n "$LOCAL_STACK_LOCK_STATUS_FILE" ]; then printf "%s" "$FAKE_LOCK_STATUS" > "$LOCAL_STACK_LOCK_STATUS_FILE"; fi\n' +
        'if [ -n "$FAKE_DELAY_S" ]; then sleep "$FAKE_DELAY_S"; fi\n' +
        'if [ -n "$BKIT_TEST_REPORT" ] && [ -n "$FAKE_JUNIT" ]; then printf "%s" "$FAKE_JUNIT" > "$BKIT_TEST_REPORT"; fi\n' +
        'exit "${FAKE_EXIT:-0}"\n',
      { mode: 0o755 },
    );
    vi.stubEnv("PATH", `${lockBin}:${process.env.PATH}`);

    const testSpans = () => rows().filter((r) => r.type === "test-span");

    // 1. tests red hits a tests-lock give-up (exit 75, wait_ms=3200, slots=2, no held_ms).
    vi.stubEnv(
      "FAKE_LOCK_STATUS",
      "lock=tests\noutcome=gave-up\nholder=another agent — /tmp/holder (pid 123, since 12:00:00)\nwait_ms=3200\nslots=2\n",
    );
    vi.stubEnv("FAKE_DELAY_S", "0.02");
    vi.stubEnv("FAKE_JUNIT", undefined);
    vi.stubEnv("FAKE_EXIT", "75");
    await red([], "logs/build-tests-red-lock-giveup.md");

    // 2. tests red hits a legacy 3-line tests-lock refusal (exit 73, no wait_ms/held_ms/slots).
    vi.stubEnv("FAKE_LOCK_STATUS", "lock=tests\noutcome=refused\nholder=\n");
    vi.stubEnv("FAKE_DELAY_S", "0.02");
    vi.stubEnv("FAKE_JUNIT", undefined);
    vi.stubEnv("FAKE_EXIT", "73");
    await red([], "logs/build-tests-red-lock-refused.md");

    // 3. tests red waits for the tests lock, then acquires it and proves the red test.
    vi.stubEnv(
      "FAKE_LOCK_STATUS",
      "lock=tests\noutcome=acquired\nholder=\nwait_ms=1400\nheld_ms=250\nslots=2\n",
    );
    vi.stubEnv("FAKE_DELAY_S", undefined);
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    vi.stubEnv("FAKE_EXIT", "1");
    expect((await red([], "logs/build-tests-red-lock-acquired.md")).code).toBe(0);

    // 4. tests green hits a tests-lock give-up (exit 75, wait_ms=2700, slots=2, no held_ms).
    vi.stubEnv(
      "FAKE_LOCK_STATUS",
      "lock=tests\noutcome=gave-up\nholder=another agent — /tmp/holder (pid 123, since 12:00:00)\nwait_ms=2700\nslots=2\n",
    );
    vi.stubEnv("FAKE_DELAY_S", "0.02");
    vi.stubEnv("FAKE_JUNIT", undefined);
    vi.stubEnv("FAKE_EXIT", "75");
    await green();

    // 5. tests green hits a legacy 3-line tests-lock refusal (exit 73, no wait_ms/held_ms/slots).
    vi.stubEnv("FAKE_LOCK_STATUS", "lock=tests\noutcome=refused\nholder=\n");
    vi.stubEnv("FAKE_DELAY_S", "0.02");
    vi.stubEnv("FAKE_JUNIT", undefined);
    vi.stubEnv("FAKE_EXIT", "73");
    await green();

    // 6. tests green waits for the tests lock, then acquires it and passes.
    vi.stubEnv(
      "FAKE_LOCK_STATUS",
      "lock=tests\noutcome=acquired\nholder=\nwait_ms=900\nheld_ms=180\nslots=2\n",
    );
    vi.stubEnv("FAKE_DELAY_S", undefined);
    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
    vi.stubEnv("FAKE_EXIT", "0");
    expect((await green()).code).toBe(0);

    const spans = testSpans().map((s) => ({
      step: s.step,
      outcome: s.outcome,
      lockWaitMs: s.lockWaitMs,
      testMs: s.testMs,
      slots: s.slots,
    }));
    expect(spans).toEqual([
      { step: "tests-red", outcome: "gave-up", lockWaitMs: 3200, testMs: 0, slots: 2 },
      { step: "tests-red", outcome: "refused", lockWaitMs: 0, testMs: 0, slots: null },
      { step: "tests-red", outcome: "acquired", lockWaitMs: 1400, testMs: 250, slots: 2 },
      { step: "tests-green", outcome: "gave-up", lockWaitMs: 2700, testMs: 0, slots: 2 },
      { step: "tests-green", outcome: "refused", lockWaitMs: 0, testMs: 0, slots: null },
      { step: "tests-green", outcome: "acquired", lockWaitMs: 900, testMs: 180, slots: 2 },
    ]);
  });

  it("bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row", async () => {
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        scripts: { [BKIT_TEST_FILE_SCRIPT]: "runner", [BKIT_LINT_FILE_SCRIPT]: "linter" },
        bkit: { testing: { maxLoadPerCore: 0.000001 } },
      }),
    );
    const argsLog = path.join(tmp("bkit-red-load-args-"), "args.log");
    vi.stubEnv("FAKE_ARGS_LOG", argsLog);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
    vi.stubEnv("CI", undefined);
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    vi.stubEnv("BKIT_LOCK_WAIT_S", "0");

    const r = await red();
    expect(r.code).toBe(81);
    expect(fs.existsSync(argsLog)).toBe(false);
    expect(fs.existsSync(path.join(cwd, STATUS))).toBe(false);
    expect(r.err).toContain("waiting for room");
  });

  it("bkit tests red / green green exits 81 on a load give-up and writes no audit row", async () => {
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
    const first = await red();
    expect(first.code).toBe(0);
    const beforeRows = rows();

    fs.writeFileSync(
      path.join(cwd, "package.json"),
      JSON.stringify({
        scripts: { [BKIT_TEST_FILE_SCRIPT]: "runner" },
        bkit: { testing: { maxLoadPerCore: 0.000001 } },
      }),
    );
    const argsLog = path.join(tmp("bkit-green-load-args-"), "args.log");
    vi.stubEnv("FAKE_ARGS_LOG", argsLog);
    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
    vi.stubEnv("CI", undefined);
    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
    vi.stubEnv("BKIT_LOCK_WAIT_S", "0");

    const r = await green();
    expect(r.code).toBe(81);
    expect(fs.existsSync(argsLog)).toBe(false);
    expect(fs.existsSync(path.join(cwd, "logs/green.md"))).toBe(false);
    expect(rows()).toEqual(beforeRows);
    expect(r.err).toContain("waiting for room");
  });
});

describe("bkit tests run — status lock and compatibility publication", () => {
  const STATUS = "docs/plans/202611/logs/1-x/status.jsonl";
  const ARGS = [
    ...BUILD,
    `--file=${STATUS}`,
    "--workflow=build",
    "--step=build-group-gate-1",
    "--attempt=2",
  ];
  const reportXml = (...cases: string[]) => `<testsuite>${cases.join("")}</testsuite>`;
  const startStatusRun = () => {
    const statusFull = path.join(cwd, STATUS);
    fs.mkdirSync(path.dirname(statusFull), { recursive: true });
    fs.writeFileSync(
      statusFull,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z" })}\n`,
    );
    return statusFull;
  };
  function releaseLockBeforeFirstRead(lockPath: string) {
    const realReadFileSync = fs.readFileSync;
    let released = false;
    const readSpy = vi.spyOn(fsModule, "readFileSync").mockImplementation((...args) => {
      if (!released && String(args[0]) === lockPath) {
        released = true;
        fs.rmSync(lockPath, { force: true });
      }
      return realReadFileSync(...args);
    });
    syncBuiltinESMExports();
    return {
      wasReleased: () => released,
      readText: (file: string) => realReadFileSync(file, "utf8"),
      restore: () => {
        readSpy.mockRestore();
        syncBuiltinESMExports();
      },
    };
  }
  async function runUnderHeldLockTimeout(lockPath: string) {
    const realOpenSync = fs.openSync;
    const realDateNow = Date.now;
    let lockChecks = 0;
    let virtualOffsetMs = 0;
    const nowSpy = vi.spyOn(Date, "now").mockImplementation(() => realDateNow() + virtualOffsetMs);
    const openSpy = vi.spyOn(fsModule, "openSync").mockImplementation((...args) => {
      if (String(args[0]) === lockPath && args[1] === "wx") {
        lockChecks += 1;
        if (lockChecks >= 2) virtualOffsetMs += 15_000;
      }
      return realOpenSync(...args);
    });
    syncBuiltinESMExports();
    try {
      const res = await run([...ARGS, "--tail=0"]);
      return {
        lockChecks,
        failedClosed: res.code !== 0 && res.json?.row == null,
      };
    } catch (err) {
      return {
        lockChecks,
        failedClosed: err instanceof Error && /lock/i.test(err.message),
      };
    } finally {
      openSpy.mockRestore();
      nowSpy.mockRestore();
      syncBuiltinESMExports();
    }
  }

  it("retries status append lock when a competing holder releases between stat and read", async () => {
    const statusFull = startStatusRun();
    const lockPath = `${statusFull}.bkit-lock`;
    fs.writeFileSync(lockPath, `${process.pid}\n`);
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv(
      "FAKE_REPORT_A",
      reportXml(
        '<testcase file="src/a.test.ts" classname="SuiteA" name="alpha"><failure message="boom"/></testcase>',
      ),
    );

    const hook = releaseLockBeforeFirstRead(lockPath);
    try {
      const res = await run([...ARGS, "--tail=0"]);
      expect(hook.wasReleased()).toBe(true);
      expect(res.code, res.err).toBe(1);
      expect(res.json.row).toMatchObject({
        type: "test-run",
        workflow: "build",
        step: "build-group-gate-1",
        attempt: 2,
        run: 1,
        verdict: "FAIL",
        exitCode: 1,
        failures: 1,
        failedTests: ["src/a.test.ts > alpha"],
        localEvidence: {
          version: 1,
          id: expect.stringMatching(/^[A-Za-z0-9._-]+$/),
          manifest: expect.any(String),
          sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
        },
      });
      expect(testRunProblem(res.json.row)).toBeNull();
      expect(fs.existsSync(lockPath)).toBe(false);
      const persistedRows = hook
        .readText(statusFull)
        .trim()
        .split("\n")
        .map((line) => JSON.parse(line) as Record<string, unknown>);
      expect(persistedRows.filter((r) => r.type === "test-run")).toEqual([res.json.row]);
    } finally {
      hook.restore();
    }
  });

  it("refuses to append a test-run row unlocked when the status lock stays held past timeout", async () => {
    const statusFull = startStatusRun();
    const initialStatus = fs.readFileSync(statusFull, "utf8");
    const lockPath = `${statusFull}.bkit-lock`;
    const holderBody = `${process.pid} live-holder-token\n`;
    fs.writeFileSync(lockPath, holderBody);

    const outcome = await runUnderHeldLockTimeout(lockPath);
    expect(outcome.lockChecks).toBeGreaterThanOrEqual(2);
    expect(fs.readFileSync(statusFull, "utf8")).toBe(initialStatus);
    expect(outcome.failedClosed).toBe(true);
    expect(fs.readFileSync(lockPath, "utf8")).toBe(holderBody);
  });

  function overwriteLogBeforeEmit(logFull: string, competingBody: string) {
    const realCopyFileSync = fs.copyFileSync;
    const realRenameSync = fs.renameSync;
    const realWriteFileSync = fs.writeFileSync;
    const realReadFileSync = fs.readFileSync;
    let overwritten = false;
    const maybeOverwrite = (dest: unknown) => {
      if (!overwritten && path.resolve(String(dest)) === logFull) {
        overwritten = true;
        realWriteFileSync(logFull, competingBody);
      }
    };
    const copySpy = vi.spyOn(fsModule, "copyFileSync").mockImplementation((...args) => {
      realCopyFileSync(...args);
      maybeOverwrite(args[1]);
    });
    const renameSpy = vi.spyOn(fsModule, "renameSync").mockImplementation((...args) => {
      realRenameSync(...args);
      maybeOverwrite(args[1]);
    });
    const writeSpy = vi.spyOn(fsModule, "writeFileSync").mockImplementation((...args) => {
      realWriteFileSync(...args);
      maybeOverwrite(args[0]);
    });
    syncBuiltinESMExports();
    return {
      wasOverwritten: () => overwritten,
      sealedLogBytes: (row: Record<string, unknown>) => {
        const ref = row.localEvidence as { manifest: string };
        const manifestPath = path.join(cwd, ".git", "bkit-outbox", ...ref.manifest.split("/"));
        const manifest = JSON.parse(realReadFileSync(manifestPath, "utf8")) as {
          rawLog: { bytes: number };
        };
        return manifest.rawLog.bytes;
      },
      restore: () => {
        copySpy.mockRestore();
        renameSpy.mockRestore();
        writeSpy.mockRestore();
        syncBuiltinESMExports();
      },
    };
  }

  function interleaveClearDuringReportPublication(compatReports: string) {
    fs.mkdirSync(compatReports, { recursive: true });
    fs.writeFileSync(path.join(compatReports, "stale-prev.xml"), "<testsuite/>");
    const realMkdirSync = fs.mkdirSync;
    const realRmSync = fs.rmSync;
    const realWriteFileSync = fs.writeFileSync;
    let interleaved = false;
    const mkdirSpy = vi.spyOn(fsModule, "mkdirSync").mockImplementation((...args) => {
      const result = realMkdirSync(...args);
      const target = path.resolve(String(args[0]));
      if (!interleaved && target.startsWith(compatReports + path.sep)) {
        interleaved = true;
        realRmSync(compatReports, { recursive: true, force: true });
        realMkdirSync(compatReports, { recursive: true });
        realWriteFileSync(path.join(compatReports, "competing.xml"), "<testsuite/>");
      }
      return result;
    });
    syncBuiltinESMExports();
    return {
      listReportFiles: () =>
        (fs.readdirSync(compatReports, { recursive: true }) as string[])
          .map((rel) => rel.split(path.sep).join("/"))
          .filter((rel) => fs.statSync(path.join(compatReports, rel)).isFile())
          .sort(),
      restore: () => {
        mkdirSpy.mockRestore();
        syncBuiltinESMExports();
      },
    };
  }

  it("reports its own execution logBytes even when a concurrent run replaces the shared compatibility log", async () => {
    startStatusRun();
    const logFull = path.join(cwd, "logs/test.md");
    const competingBody = `${"competing-writer-replaced-shared-compatibility-log\n".repeat(40)}`;
    const hook = overwriteLogBeforeEmit(logFull, competingBody);
    try {
      const res = await run([...ARGS, "--tail=0"]);
      expect(res.code, res.err).toBe(0);
      expect(hook.wasOverwritten()).toBe(true);
      expect(fs.statSync(logFull).size).toBe(Buffer.byteLength(competingBody));
      const expectedBytes = hook.sealedLogBytes(res.json.row as Record<string, unknown>);
      expect(expectedBytes).toBeGreaterThan(0);
      expect(expectedBytes).not.toBe(Buffer.byteLength(competingBody));
      expect(res.json.logBytes).toBe(expectedBytes);
    } finally {
      hook.restore();
    }
  });

  it("publishes compatibility reports atomically without mixing or crashing on a concurrent clear", async () => {
    startStatusRun();
    const compatReports = path.join(cwd, "logs/test.md.reports");
    const reportA = reportXml(
      '<testcase file="src/a.test.ts" classname="SuiteA" name="alpha"><failure message="a"/></testcase>',
    );
    const reportB = reportXml(
      '<testcase file="src/b.test.ts" classname="SuiteB" name="beta"><failure message="b"/></testcase>',
    );
    vi.stubEnv("FAKE_EXIT", "1");
    vi.stubEnv("FAKE_REPORT_A", reportA);
    vi.stubEnv("FAKE_REPORT_B", reportB);

    const hook = interleaveClearDuringReportPublication(compatReports);
    try {
      const res = await run([...ARGS, "--tail=0"]);
      expect(res.code, res.err).toBe(1);
      expect(res.json.failures).toBe(2);
      expect(hook.listReportFiles()).toEqual(["a.xml", "tier/b.xml"]);
      expect(fs.readFileSync(path.join(compatReports, "a.xml"), "utf8")).toBe(reportA);
      expect(fs.readFileSync(path.join(compatReports, "tier/b.xml"), "utf8")).toBe(reportB);
    } finally {
      hook.restore();
    }
  });

  async function probeStatusLock(lockPath: string, secretTarget: string) {
    const realOpenSync = fs.openSync;
    const realReadFileSync = fs.readFileSync;
    const realDateNow = Date.now;
    let sawLockAttempt = false;
    let slept = 0;
    let targetReads = 0;
    let virtualOffsetMs = 0;
    const nowSpy = vi.spyOn(Date, "now").mockImplementation(() => realDateNow() + virtualOffsetMs);
    const openSpy = vi.spyOn(fsModule, "openSync").mockImplementation((...args) => {
      if (path.resolve(String(args[0])) === lockPath && args[1] === "wx") {
        sawLockAttempt = true;
      }
      return realOpenSync(...args);
    });
    const readSpy = vi.spyOn(fsModule, "readFileSync").mockImplementation((...args) => {
      const target = path.resolve(String(args[0]));
      if (target === lockPath || target === secretTarget) {
        targetReads += 1;
      }
      return realReadFileSync(...args);
    });
    const waitSpy = vi.spyOn(Atomics, "wait").mockImplementation(() => {
      if (sawLockAttempt) {
        slept += 1;
        virtualOffsetMs += 6_000;
      }
      return "timed-out";
    });
    syncBuiltinESMExports();
    try {
      const res = await run([...ARGS, "--tail=0"]);
      return {
        failedClosed: res.code !== 0 && res.json?.row == null,
        surfaceText: `${res.err}\n${JSON.stringify(res.json ?? null)}`,
        errorCode: undefined,
        slept,
        targetReads,
      };
    } catch (err) {
      const errorCode =
        err && typeof err === "object" && "code" in err && typeof err.code === "string"
          ? err.code
          : undefined;
      const surfaceText = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
      return {
        failedClosed: true,
        surfaceText,
        errorCode,
        slept,
        targetReads,
      };
    } finally {
      waitSpy.mockRestore();
      readSpy.mockRestore();
      openSpy.mockRestore();
      nowSpy.mockRestore();
      syncBuiltinESMExports();
    }
  }

  function swapStatusLockForDirAfterAppend(statusFull: string, lockPath: string) {
    const realAppendFileSync = fs.appendFileSync;
    const appendSpy = vi.spyOn(fsModule, "appendFileSync").mockImplementation((...args) => {
      realAppendFileSync(...args);
      if (path.resolve(String(args[0])) === statusFull) {
        fs.rmSync(lockPath, { force: true });
        fs.mkdirSync(lockPath);
      }
    });
    syncBuiltinESMExports();
    return {
      restore: () => {
        appendSpy.mockRestore();
        syncBuiltinESMExports();
        fs.rmSync(lockPath, { recursive: true, force: true });
      },
    };
  }

  it("refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR", async () => {
    const statusFull = startStatusRun();
    const initialStatus = fs.readFileSync(statusFull, "utf8");
    const lockPath = `${statusFull}.bkit-lock`;
    const externalDir = tmp("bkit-tests-lock-ext-");
    const secretTarget = path.join(externalDir, "secret-target.txt");
    const secretSentinel = "LOCK_TARGET_SECRET_SENTINEL_1052";
    fs.writeFileSync(secretTarget, `${secretSentinel}\n`);

    fs.symlinkSync(secretTarget, lockPath);
    const symlinkOutcome = await probeStatusLock(lockPath, secretTarget);
    const symlinkStillPresent = fs.lstatSync(lockPath).isSymbolicLink();
    const statusAfterSymlink = fs.readFileSync(statusFull, "utf8");

    fs.rmSync(lockPath, { force: true });
    fs.symlinkSync(path.join(externalDir, "dangling-target.txt"), lockPath);
    const danglingOutcome = await probeStatusLock(lockPath, secretTarget);
    const danglingStillPresent = fs.lstatSync(lockPath).isSymbolicLink();
    const statusAfterDangling = fs.readFileSync(statusFull, "utf8");

    fs.rmSync(lockPath, { force: true });
    fs.mkdirSync(lockPath);
    const dirOutcome = await probeStatusLock(lockPath, secretTarget);
    const dirStillPresent = fs.lstatSync(lockPath).isDirectory();
    const statusAfterDir = fs.readFileSync(statusFull, "utf8");
    fs.rmSync(lockPath, { recursive: true, force: true });

    expect(symlinkOutcome.failedClosed).toBe(true);
    expect(symlinkOutcome.surfaceText).not.toContain(secretSentinel);
    expect(symlinkOutcome.slept).toBe(0);
    expect(symlinkOutcome.targetReads).toBe(0);
    expect(symlinkStillPresent).toBe(true);
    expect(fs.readFileSync(secretTarget, "utf8")).toBe(`${secretSentinel}\n`);
    expect(statusAfterSymlink).toBe(initialStatus);

    expect(danglingOutcome.failedClosed).toBe(true);
    expect(danglingOutcome.errorCode).not.toBe("ENOENT");
    expect(danglingOutcome.slept).toBe(0);
    expect(danglingOutcome.targetReads).toBe(0);
    expect(danglingStillPresent).toBe(true);
    expect(statusAfterDangling).toBe(initialStatus);

    expect(dirOutcome.failedClosed).toBe(true);
    expect(dirOutcome.errorCode).not.toBe("EISDIR");
    expect(dirOutcome.surfaceText).not.toMatch(/\bEISDIR\b/);
    expect(dirOutcome.slept).toBe(0);
    expect(dirOutcome.targetReads).toBe(0);
    expect(dirStillPresent).toBe(true);
    expect(statusAfterDir).toBe(initialStatus);

    const swapHook = swapStatusLockForDirAfterAppend(statusFull, lockPath);
    try {
      const midHoldDirRes = await run([...ARGS, "--tail=0"]);
      expect(midHoldDirRes.code, midHoldDirRes.err).toBe(0);
      expect(fs.lstatSync(lockPath).isDirectory()).toBe(true);
    } finally {
      swapHook.restore();
    }
  });
});

describe("lockBaselines across build restarts", () => {
  const GIT_ENV = {
    ...process.env,
    GIT_AUTHOR_NAME: "t",
    GIT_AUTHOR_EMAIL: "t@t",
    GIT_COMMITTER_NAME: "t",
    GIT_COMMITTER_EMAIL: "t@t",
  };
  const git = (...args: string[]) => {
    const res = spawnSync("git", args, { cwd, env: GIT_ENV, encoding: "utf-8" });
    expect(res.status, res.stderr).toBe(0);
    return res.stdout.trim();
  };

  it("a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task", () => {
    git("config", "commit.gpgsign", "false");
    const TEST = "src/a.test.ts";
    const NAME = "adds a row";
    const STATUS = "logs/status.jsonl";
    const PLAN_REL = "plan.md";
    const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
    const planBody = [
      "# Plan",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: Rows",
      "<!-- bkit:task 1 start -->",
      "- [x] **TASK 1:** Add rows",
      "  - **DONE WHEN:** passes",
      "  - **TEST FIRST:**",
      `    - \`${TEST}\` \`${NAME}\` fails on the stub`,
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:group 1 end -->",
      "",
    ].join("\n");

    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, PLAN_REL), planBody);
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    git("add", "-A");
    git("commit", "-q", "-m", "initial");

    const statusAbs = path.join(cwd, STATUS);
    const redBlob = git("hash-object", "-w", TEST);
    fs.writeFileSync(
      statusAbs,
      [
        JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-11-01T04:00:00Z",
          parentSha: git("rev-parse", "HEAD"),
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
              test: TEST,
              testName: NAME,
              state: "red",
              blob: redBlob,
              block: blockHash(body(1), NAME),
            },
          ],
        }),
      ].join("\n") + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "chore(1-x): tests-red group 1");

    fs.writeFileSync(path.join(cwd, TEST), body(2));
    fs.appendFileSync(
      statusAbs,
      JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tasks",
        status: "DONE",
        at: "2026-11-01T05:05:00Z",
        parentSha: git("rev-parse", "HEAD"),
        group: 1,
        attempt: 1,
        artifacts: ["logs/build-plan-tasks-1-log.md"],
        changedTests: [
          {
            task: 1,
            test: TEST,
            testName: NAME,
            reason: "setup update",
            blob: redBlob,
            after: git("hash-object", "-w", TEST),
            block: blockHash(body(2), NAME),
          },
        ],
      }) + "\n",
    );
    git("add", "-A");
    git("commit", "-q", "-m", "chore(1-x): plan-tasks group 1");

    fs.writeFileSync(
      path.join(cwd, "logs/build-decision-1-1.md"),
      [
        "Question: CHANGED_TESTS",
        "From: summary",
        "Pause step: 15",
        "Plan: plan.md",
        "",
        `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup update). Accept the change?`,
        "A) Accept — keep the recorded test change",
        "B) Stop — stop the build and hand over",
        "Recommended: A) Accept — legacy changedTests approval",
        "Default if unanswered: the run waits for you",
        "",
      ].join("\n"),
    );
    fs.appendFileSync(
      statusAbs,
      [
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
          answer: "Accept — the owner's choice (owner, 2026-11-01)",
          by: "owner",
        }),
        JSON.stringify({
          type: "step-done",
          workflow: "build",
          step: "build-decision",
          status: "DONE",
          at: "2026-11-01T05:10:02Z",
          parentSha: git("rev-parse", "HEAD"),
          attempt: 1,
          route: "summary",
          artifacts: ["logs/build-decision-1-1.md"],
        }),
      ].join("\n") + "\n",
    );
    git("add", "logs/build-decision-1-1.md", STATUS);
    git("commit", "-q", "-m", "chore(1-x): changed-tests decision");

    const touched = touchedTests(cwd, STATUS, "build", planBody);
    expect(touched.map((t) => t.name)).toEqual([NAME]);
    // The answered decision approves nothing: the baseline stays the recorded red, so the test
    // is still reported touched and a takeover task follows.
    expect(touched[0]).toMatchObject({
      task: 1,
      test: TEST,
      fromChange: false,
      reasons: [],
      block: blockHash(body(2), NAME),
    });
  });
});

describe("touchedTests across build runs", () => {
  const GIT_ENV = {
    ...process.env,
    GIT_AUTHOR_NAME: "t",
    GIT_AUTHOR_EMAIL: "t@t",
    GIT_COMMITTER_NAME: "t",
    GIT_COMMITTER_EMAIL: "t@t",
  };
  const git = (...args: string[]) => {
    const res = spawnSync("git", args, { cwd, env: GIT_ENV, encoding: "utf-8" });
    expect(res.status, res.stderr).toBe(0);
    return res.stdout.trim();
  };
  const TEST = "src/a.test.ts";
  const NAME = "adds a row";
  const STATUS = "logs/status.jsonl";
  const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
  const started = (at: string, parentSha = git("rev-parse", "HEAD")) =>
    JSON.stringify({
      type: "workflow-started",
      workflow: "build",
      at,
      parentSha,
      decisionLayout: "rows",
    });
  const red = (at: string, n: number, name = NAME) =>
    JSON.stringify({
      type: "step-done",
      workflow: "build",
      step: "build-tests-red",
      status: "DONE",
      at,
      parentSha: git("rev-parse", "HEAD"),
      group: 1,
      attempt: 1,
      enforced: true,
      artifacts: ["logs/build-tests-red-1-1.md"],
      tests: [
        {
          task: 1,
          test: TEST,
          testName: name,
          state: "red",
          blob: git("hash-object", "-w", TEST),
          block: blockHash(body(n), name),
        },
      ],
    });
  const append = (...lines: string[]) =>
    fs.appendFileSync(path.join(cwd, STATUS), `${lines.join("\n")}\n`);
  const commit = (message: string) => {
    git("add", "-A");
    git("commit", "-q", "-m", message);
  };
  /** Run 1 records the red of body(1); `dev` then lands body(2) before run 2 starts. */
  const reopened = () => {
    git("config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    commit("initial");
    append(started("2026-11-01T04:00:00Z"));
    append(red("2026-11-01T05:00:00Z", 1));
    commit("chore(1-x): tests-red group 1");
    fs.writeFileSync(path.join(cwd, TEST), body(2));
    commit("feat: landed on dev");
    append(started("2026-11-02T04:00:00Z"));
    commit("chore(1-x): run 2 start");
  };
  /** Run 1 records the red of body(1); run 2 starts at a commit this clone does not hold. */
  const reopenedAtMissingCommit = () => {
    git("config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    commit("initial");
    append(started("2026-11-01T04:00:00Z"));
    append(red("2026-11-01T05:00:00Z", 1));
    commit("chore(1-x): tests-red group 1");
    append(started("2026-11-02T04:00:00Z", "1".repeat(40)));
    commit("chore(1-x): run 2 start");
  };

  it("an earlier run's planned test that dev changed before this run started is not touched", () => {
    reopened();
    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
  });

  it("an earlier run's planned test this run then edits is touched, against its run-start lines", () => {
    reopened();
    const runStartBlob = git("rev-parse", `HEAD:${TEST}`);
    fs.writeFileSync(path.join(cwd, TEST), body(3));
    const touched = touchedTests(cwd, STATUS, "build");
    expect(touched.map((t) => t.name)).toEqual([NAME]);
    expect(touched[0]).toMatchObject({ task: 1, test: TEST, text: runStartBlob, runStart: true });
  });

  it("an earlier run's planned test this run puts back to its recorded red lines is touched", () => {
    reopened();
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
  });

  it("within one run, a change after the red is touched even when it is committed", () => {
    git("config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    commit("initial");
    append(started("2026-11-01T04:00:00Z"));
    append(red("2026-11-01T05:00:00Z", 1));
    commit("chore(1-x): tests-red group 1");
    fs.writeFileSync(path.join(cwd, TEST), body(2));
    commit("feat(1-x): code step");
    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
  });

  it("within one run, a red that updated a test the run start held stays the baseline", () => {
    git("config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    commit("initial");
    append(started("2026-11-01T04:00:00Z"));
    fs.writeFileSync(path.join(cwd, TEST), body(2));
    append(red("2026-11-01T05:00:00Z", 2));
    commit("chore(1-x): tests-red group 1");
    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    expect(touchedTests(cwd, STATUS, "build").map((t) => t.name)).toEqual([NAME]);
  });

  it("an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed", () => {
    git("config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    commit("initial");
    append(started("2026-11-01T04:00:00Z"));
    append(red("2026-11-01T05:00:00Z", 1));
    commit("chore(1-x): tests-red group 1");
    const redBlob = git("rev-parse", `HEAD:${TEST}`);
    fs.writeFileSync(path.join(cwd, TEST), body(2));
    append(
      JSON.stringify({ type: "workflow-failed", workflow: "build", at: "2026-11-01T06:00:00Z" }),
    );
    commit("docs(1-x): build aborted");
    append(started("2026-11-02T04:00:00Z"));
    commit("chore(1-x): run 2 start");
    const touched = touchedTests(cwd, STATUS, "build");
    expect(touched.map((t) => t.name)).toEqual([NAME]);
    expect(touched[0]).toMatchObject({ text: redBlob, runStart: false });
  });

  it("an unreadable run-start commit keeps the red as the baseline of an unchanged test", () => {
    reopenedAtMissingCommit();
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
  });

  it("an unreadable run-start commit keeps the red as the baseline of a test this run deletes", () => {
    reopenedAtMissingCommit();
    const redBlob = git("rev-parse", `HEAD~1:${TEST}`);
    fs.writeFileSync(path.join(cwd, TEST), "it('other', () => {});\n");
    const touched = touchedTests(cwd, STATUS, "build");
    expect(touched.map((t) => t.name)).toEqual([NAME]);
    expect(touched[0]).toMatchObject({ text: redBlob, runStart: false });
  });

  it("a whole-file lock from an earlier run follows the file dev changed before this run started", () => {
    const UNNAMED = "a name no line carries";
    git("config", "commit.gpgsign", "false");
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    fs.writeFileSync(path.join(cwd, TEST), body(1));
    commit("initial");
    append(started("2026-11-01T04:00:00Z"));
    append(red("2026-11-01T05:00:00Z", 1, UNNAMED));
    commit("chore(1-x): tests-red group 1");
    fs.writeFileSync(path.join(cwd, TEST), body(2));
    commit("feat: landed on dev");
    append(started("2026-11-02T04:00:00Z"));
    commit("chore(1-x): run 2 start");
    expect(touchedTests(cwd, STATUS, "build")).toEqual([]);
    const runStartBlob = git("rev-parse", `HEAD:${TEST}`);
    fs.writeFileSync(path.join(cwd, TEST), body(3));
    const touched = touchedTests(cwd, STATUS, "build");
    expect(touched.map((t) => t.name)).toEqual([UNNAMED]);
    expect(touched[0]).toMatchObject({ wholeFile: true, text: runStartBlob, runStart: true });
  });
});

describe("Step 7 red-failure capture and red-replayed folding", () => {
  const STATUS = "logs/status.jsonl";
  const git = (...args: string[]) => {
    const res = spawnSync(
      "git",
      ["-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args],
      { cwd, encoding: "utf-8" },
    );
    expect(res.status, res.stderr).toBe(0);
    return res.stdout.trim();
  };
  const sha256 = (text: string) => createHash("sha256").update(text, "utf-8").digest("hex");
  const isRedRow = (row: Record<string, unknown>) =>
    row.type === "step-done" && row.step === "build-tests-red";

  it("captures scrubbed bounded failureMessage and failureDetail on tests red", async () => {
    spawnSync("git", ["-C", cwd, "commit", "-q", "--allow-empty", "-m", "base"], {
      env: {
        ...process.env,
        GIT_AUTHOR_NAME: "t",
        GIT_AUTHOR_EMAIL: "t@t",
        GIT_COMMITTER_NAME: "t",
        GIT_COMMITTER_EMAIL: "t@t",
      },
    });
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      scripts({ [BKIT_TEST_FILE_SCRIPT]: "x", [SHALLOW]: "y" }),
    );
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    const TEST = "src/token.test.ts";
    fs.writeFileSync(
      path.join(cwd, TEST),
      'it("rejects bad token", () => {\n  expect(false).toBe(true);\n});\n',
    );
    fs.writeFileSync(
      path.join(cwd, "plan.md"),
      [
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: G",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** T.",
        "  - **DONE WHEN:** done",
        "  - **TEST FIRST:**",
        `    - \`${TEST}\` \`rejects bad token\` fails on invalid token`,
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
      ].join("\n"),
    );
    fs.writeFileSync(
      path.join(cwd, STATUS),
      [
        { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          at: "2026-12-01T00:00:10Z",
          group: 1,
        },
      ]
        .map((row) => JSON.stringify(row))
        .join("\n") + "\n",
    );

    const longMsg = `sk-secret1234567890 ${"m".repeat(700)}`;
    const longDetail = `Authorization: Bearer supersecret99999 ${"d".repeat(2500)}`;
    vi.stubEnv(
      "FAKE_JUNIT",
      `<testsuite><testcase name="rejects bad token"><failure message="${longMsg}">${longDetail}</failure></testcase></testsuite>`,
    );
    vi.stubEnv("FAKE_EXIT", "1");

    const r = await run(
      [`--file=${STATUS}`, "--workflow=build", "--group=1", "--plan=plan.md", "--log=logs/red.md"],
      cwd,
      "red",
    );
    expect(r.code).toBe(0);

    const rows = fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    const redRow = rows.find(isRedRow);
    const entry = (redRow?.tests as Array<Record<string, unknown>> | undefined)?.[0];
    expect(typeof entry?.failureMessage).toBe("string");
    expect(typeof entry?.failureDetail).toBe("string");
    expect((entry?.failureMessage as string).length).toBeLessThanOrEqual(500);
    expect((entry?.failureDetail as string).length).toBeLessThanOrEqual(2000);
    expect(entry?.failureMessage as string).not.toContain("sk-secret1234567890");
    expect(entry?.failureMessage as string).toContain("<redacted>");
    expect(entry?.failureDetail as string).not.toContain("supersecret99999");
    expect(entry?.failureDetail as string).toContain("<redacted>");
  });

  it("folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red", async () => {
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      scripts({ [BKIT_TEST_FILE_SCRIPT]: "x", [SHALLOW]: "y" }),
    );
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    const TEST = "src/fold.test.ts";
    const oldBody = [
      'it("named proof", () => {',
      "  expect(1).toBe(1);",
      "});",
      'it("history only", () => {',
      "  expect(1).toBe(1);",
      "});",
      "// unnamed parameterized placeholder",
    ].join("\n");
    fs.writeFileSync(path.join(cwd, TEST), oldBody);
    const oldBlob = git("hash-object", "-w", TEST);

    const newBody = [
      'it("named proof", () => {',
      "  expect(2).toBe(2);",
      "});",
      'it("history only", () => {',
      "  expect(2).toBe(2);",
      "});",
      "// updated unnamed parameterized placeholder",
    ].join("\n");
    fs.writeFileSync(path.join(cwd, TEST), newBody);
    const newBlob = git("hash-object", "-w", TEST);
    const newSha256 = sha256(newBody);
    const namedBlock = blockHash(newBody, "named proof");
    const histBlock = blockHash(newBody, "history only");

    const redRow = {
      type: "step-done",
      workflow: "build",
      step: "build-tests-red",
      group: 1,
      at: "2026-12-01T00:01:00Z",
      tests: [
        {
          task: 1,
          test: TEST,
          testName: "named proof",
          state: "vacuous",
          blob: oldBlob,
          block: blockHash(oldBody, "named proof"),
        },
        {
          task: 1,
          test: TEST,
          testName: "unnamed proof",
          state: "vacuous",
          blob: oldBlob,
          block: null,
        },
        {
          task: 1,
          test: TEST,
          testName: "history only",
          state: "vacuous",
          blob: oldBlob,
          block: blockHash(oldBody, "history only"),
        },
      ],
    };
    const proofNamed = {
      type: "test-proof",
      workflow: "build",
      run: 1,
      at: "2026-12-01T00:05:00Z",
      proofId: "proof-named",
      evidenceHash: "e".repeat(64),
      task: 1,
      test: TEST,
      testName: "named proof",
      candidateBlob: newBlob,
      candidateFileSha256: newSha256,
      candidateBlock: namedBlock,
      outcome: "red-replayed",
      originalRed: { state: "vacuous", blob: oldBlob, block: blockHash(oldBody, "named proof") },
      testDiff: "+  expect(2).toBe(2);",
      preFixSha: "a".repeat(40),
      replayFailure: { message: "expected 2" },
      candidatePassed: true,
      reviewer: {
        artifact: "logs/build-test-proof-1.md",
        verdict: "REPLAY_PROVEN",
        assertion: "expect(2).toBe(2)",
        rationale: "fails on pre-fix",
      },
    };
    const proofUnnamed = {
      ...proofNamed,
      proofId: "proof-unnamed",
      evidenceHash: "f".repeat(64),
      testName: "unnamed proof",
      candidateBlock: null,
      originalRed: { state: "vacuous", blob: oldBlob, block: null },
    };
    const proofHistory = {
      ...proofNamed,
      proofId: "proof-history",
      evidenceHash: "c".repeat(64),
      testName: "history only",
      candidateBlock: histBlock,
      outcome: "history-equivalent",
      preFixSha: null,
      replayFailure: null,
      reviewer: {
        artifact: "logs/build-test-proof-1.md",
        verdict: "HISTORY_EQUIVALENT",
        assertion: "expect(2).toBe(2)",
        rationale: "equivalent to original",
      },
    };

    const statusRows = [
      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
      redRow,
      proofNamed,
      proofUnnamed,
      proofHistory,
    ];
    fs.writeFileSync(
      path.join(cwd, STATUS),
      `${statusRows.map((r) => JSON.stringify(r)).join("\n")}\n`,
    );
    fs.writeFileSync(
      path.join(cwd, "plan.md"),
      [
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: G",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** T.",
        "  - **DONE WHEN:** done",
        "  - **TEST FIRST:**",
        `    - \`${TEST}\` \`named proof\` fails on old`,
        `    - \`${TEST}\` \`unnamed proof\` fails on old`,
        `    - \`${TEST}\` \`history only\` fails on old`,
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
      ].join("\n"),
    );

    const baselines = lockBaselines(statusRows, null);
    expect(baselines.get(redKey(1, TEST, "named proof"))?.state).toBe("red-replayed");
    const unnamedBase = baselines.get(redKey(1, TEST, "unnamed proof"));
    expect(unnamedBase?.state).toBe("red-replayed");
    expect(unnamedBase?.blob).toBe(newBlob);

    vi.stubEnv(
      "FAKE_JUNIT",
      '<testsuite><testcase name="named proof"/><testcase name="unnamed proof"/><testcase name="history only"/></testsuite>',
    );
    const g = await run(
      [
        `--file=${STATUS}`,
        "--workflow=build",
        "--group=1",
        "--plan=plan.md",
        "--log=logs/green.md",
      ],
      cwd,
      "green",
    );
    const unprovenNames = (g.json.unproven as Array<{ name: string }>).map((u) => u.name);
    expect(unprovenNames).toEqual(["history only"]);

    // Original build-tests-red row remains untouched.
    const persistedRed = fs
      .readFileSync(path.join(cwd, STATUS), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>)
      .find(isRedRow);
    expect(persistedRed).toEqual(redRow);
  });

  it("invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs", async () => {
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      scripts({ [BKIT_TEST_FILE_SCRIPT]: "x", [SHALLOW]: "y" }),
    );
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    const TEST = "src/siblings.test.ts";
    const initialBody = [
      'it("first check", () => {',
      "  expect(1).toBe(1);",
      "});",
      "",
      'it("second check", () => {',
      "  expect(2).toBe(2);",
      "});",
    ].join("\n");
    fs.writeFileSync(path.join(cwd, TEST), initialBody);
    const blob = git("hash-object", "-w", TEST);
    const fileSha = sha256(initialBody);
    const firstBlock = blockHash(initialBody, "first check");
    const secondBlock = blockHash(initialBody, "second check");

    const statusRows = [
      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
      {
        type: "step-done",
        workflow: "build",
        step: "build-tests-red",
        group: 1,
        at: "2026-12-01T00:01:00Z",
        tests: [
          {
            task: 1,
            test: TEST,
            testName: "first check",
            state: "vacuous",
            blob,
            block: firstBlock,
          },
          {
            task: 1,
            test: TEST,
            testName: "second check",
            state: "vacuous",
            blob,
            block: secondBlock,
          },
        ],
      },
      {
        type: "test-proof",
        workflow: "build",
        run: 1,
        at: "2026-12-01T00:05:00Z",
        proofId: "proof-first",
        evidenceHash: "1".repeat(64),
        task: 1,
        test: TEST,
        testName: "first check",
        candidateBlob: blob,
        candidateFileSha256: fileSha,
        candidateBlock: firstBlock,
        outcome: "red-replayed",
        originalRed: { state: "vacuous", blob, block: firstBlock },
        testDiff: "",
        preFixSha: "a".repeat(40),
        replayFailure: { message: "failed on pre-fix" },
        candidatePassed: true,
        reviewer: {
          artifact: "logs/build-test-proof-1.md",
          verdict: "REPLAY_PROVEN",
          assertion: "expect(1).toBe(1)",
          rationale: "proven",
        },
      },
      {
        type: "test-proof",
        workflow: "build",
        run: 1,
        at: "2026-12-01T00:05:00Z",
        proofId: "proof-second",
        evidenceHash: "2".repeat(64),
        task: 1,
        test: TEST,
        testName: "second check",
        candidateBlob: blob,
        candidateFileSha256: fileSha,
        candidateBlock: secondBlock,
        outcome: "red-replayed",
        originalRed: { state: "vacuous", blob, block: secondBlock },
        testDiff: "",
        preFixSha: "a".repeat(40),
        replayFailure: { message: "failed on pre-fix" },
        candidatePassed: true,
        reviewer: {
          artifact: "logs/build-test-proof-1.md",
          verdict: "REPLAY_PROVEN",
          assertion: "expect(2).toBe(2)",
          rationale: "proven",
        },
      },
    ];
    fs.writeFileSync(
      path.join(cwd, STATUS),
      `${statusRows.map((r) => JSON.stringify(r)).join("\n")}\n`,
    );
    fs.writeFileSync(
      path.join(cwd, "plan.md"),
      [
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: G",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** T.",
        "  - **DONE WHEN:** done",
        "  - **TEST FIRST:**",
        `    - \`${TEST}\` \`first check\` fails on old`,
        `    - \`${TEST}\` \`second check\` fails on old`,
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
      ].join("\n"),
    );

    // Edit ONLY first check; second check stays untouched.
    const editedBody = initialBody.replace("expect(1).toBe(1);", "expect(10).toBe(10);");
    fs.writeFileSync(path.join(cwd, TEST), editedBody);

    vi.stubEnv(
      "FAKE_JUNIT",
      '<testsuite><testcase name="first check"/><testcase name="second check"/></testsuite>',
    );
    const g = await run(
      [
        `--file=${STATUS}`,
        "--workflow=build",
        "--group=1",
        "--plan=plan.md",
        "--log=logs/green.md",
      ],
      cwd,
      "green",
    );
    const unprovenNames = (g.json.unproven as Array<{ name: string }>).map((u) => u.name);
    expect(unprovenNames).toEqual(["first check"]);
  });

  it("keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed", async () => {
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      scripts({ [BKIT_TEST_FILE_SCRIPT]: "x", [SHALLOW]: "y" }),
    );
    fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    const TEST = "src/block-null-sibling.test.ts";
    const oldBody = [
      'it("sibling proved", () => {',
      "  expect(1).toBe(1);",
      "});",
      "",
      'const label = "unproved dynamic";',
      "it(label, () => {",
      "  expect(2).toBe(2);",
      "});",
    ].join("\n");
    const newBody = oldBody
      .replace("expect(1).toBe(1);", "expect(10).toBe(10);")
      .replace("expect(2).toBe(2);", "expect(20).toBe(20);");
    fs.writeFileSync(path.join(cwd, TEST), oldBody);
    const oldBlob = git("hash-object", "-w", TEST);
    fs.writeFileSync(path.join(cwd, TEST), newBody);
    const newBlob = git("hash-object", "-w", TEST);
    const newSha256 = sha256(newBody);

    const statusRows = [
      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
      {
        type: "step-done",
        workflow: "build",
        step: "build-tests-red",
        group: 1,
        at: "2026-12-01T00:01:00Z",
        tests: [
          {
            task: 1,
            test: TEST,
            testName: "sibling proved",
            state: "vacuous",
            blob: oldBlob,
            block: blockHash(oldBody, "sibling proved"),
          },
          {
            task: 2,
            test: TEST,
            testName: "unproved dynamic",
            state: "red",
            blob: oldBlob,
            block: null,
          },
        ],
      },
      {
        type: "test-proof",
        workflow: "build",
        run: 1,
        at: "2026-12-01T00:05:00Z",
        proofId: "proof-sibling",
        evidenceHash: "d".repeat(64),
        task: 1,
        test: TEST,
        testName: "sibling proved",
        candidateBlob: newBlob,
        candidateFileSha256: newSha256,
        candidateBlock: blockHash(newBody, "sibling proved"),
        outcome: "red-replayed",
        originalRed: {
          state: "vacuous",
          blob: oldBlob,
          block: blockHash(oldBody, "sibling proved"),
        },
        testDiff: "+  expect(10).toBe(10);",
        preFixSha: "a".repeat(40),
        replayFailure: { message: "expected 10" },
        candidatePassed: true,
        reviewer: {
          artifact: "logs/build-test-proof-1.md",
          verdict: "REPLAY_PROVEN",
          assertion: "expect(10).toBe(10)",
          rationale: "fails on pre-fix",
        },
      },
    ];
    fs.writeFileSync(
      path.join(cwd, STATUS),
      `${statusRows.map((r) => JSON.stringify(r)).join("\n")}\n`,
    );
    fs.writeFileSync(
      path.join(cwd, "plan.md"),
      [
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: G",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** T1.",
        "  - **DONE WHEN:** done",
        "  - **TEST FIRST:**",
        `    - \`${TEST}\` \`sibling proved\` fails on old`,
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:task 2 start -->",
        "- [ ] **TASK 2:** T2.",
        "  - **DONE WHEN:** done",
        "  - **TEST FIRST:**",
        `    - \`${TEST}\` \`unproved dynamic\` fails on old`,
        "<!-- bkit:task 2 end -->",
        "<!-- bkit:group 1 end -->",
      ].join("\n"),
    );

    const baselines = lockBaselines(statusRows, null);
    expect(baselines.get(redKey(1, TEST, "sibling proved"))?.state).toBe("red-replayed");
    expect(baselines.get(redKey(1, TEST, "sibling proved"))?.blob).toBe(newBlob);
    expect(baselines.get(redKey(2, TEST, "unproved dynamic"))?.blob).toBe(oldBlob);

    vi.stubEnv(
      "FAKE_JUNIT",
      '<testsuite><testcase name="sibling proved"/><testcase name="unproved dynamic"/></testsuite>',
    );
    const g = await run(
      [
        `--file=${STATUS}`,
        "--workflow=build",
        "--group=1",
        "--plan=plan.md",
        "--log=logs/green.md",
      ],
      cwd,
      "green",
    );
    const unprovenNames = (g.json.unproven as Array<{ name: string }>).map((u) => u.name);
    expect(unprovenNames).toEqual(["unproved dynamic"]);
  });

  it("refuses uncontained symlink paths on block-null live-hash checks in touchedTests and standing", async () => {
    fs.writeFileSync(
      path.join(cwd, "package.json"),
      scripts({ [BKIT_TEST_FILE_SCRIPT]: "x", [SHALLOW]: "y" }),
    );
    git("add", "package.json");
    git("commit", "-qm", "init");
    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
    const outsideDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-out-hash-")));
    const outsideFile = path.join(outsideDir, "outside.test.ts");
    fs.writeFileSync(outsideFile, "OUTSIDE_CONTENT\n");
    try {
      const outsideBlob = git("hash-object", "-w", "--", outsideFile);
      fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
      const symPath = "tests/escape-link.test.ts";
      fs.symlinkSync(outsideFile, path.join(cwd, symPath));

      const plan = [
        "<!-- bkit:group 1 start -->",
        "### TASK GROUP 1: G",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** T1.",
        "  - **DONE WHEN:** done",
        "  - **TEST FIRST:**",
        `    - \`${symPath}\` \`dynamic case\` fails on old`,
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
      ].join("\n");
      fs.writeFileSync(path.join(cwd, "plan.md"), plan);
      const statusRows = [
        { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
        {
          type: "step-done",
          workflow: "build",
          step: "build-tests-red",
          group: 1,
          at: "2026-12-01T00:01:00Z",
          tests: [
            {
              task: 1,
              test: symPath,
              testName: "dynamic case",
              state: "red",
              blob: outsideBlob,
              block: null,
            },
          ],
        },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          status: "DONE",
          group: 1,
          at: "2026-12-01T00:02:00Z",
        },
      ];
      fs.writeFileSync(
        path.join(cwd, STATUS),
        `${statusRows.map((r) => JSON.stringify(r)).join("\n")}\n`,
      );

      // touchedTests must NOT treat the symlink escaping the repo as matching outsideBlob.
      const drifted = touchedTests(cwd, STATUS, "build", plan);
      expect(drifted).toHaveLength(1);
      expect(drifted[0]?.test).toBe(symPath);

      // standing in `bkit tests red` must NOT skip the escaping symlink as still standing.
      const redRes = await run(
        [
          `--file=${STATUS}`,
          "--workflow=build",
          "--group=1",
          "--plan=plan.md",
          "--log=logs/red.md",
        ],
        cwd,
        "red",
      );
      expect(redRes.json, redRes.err).toBeDefined();
      expect(redRes.json.skipped).toBe(0);
    } finally {
      fs.rmSync(outsideDir, { recursive: true, force: true });
    }
  });
});
