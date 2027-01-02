import { execFileSync, spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { localLimit } from "../../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { PACKAGE_RUNNER } from "../../shared/package-manager";
import { blockHash } from "./test-identity";

const CLI = path.resolve(import.meta.dirname, "../../cli.ts");
const TSX = requireTsx();

const tempDirs: string[] = [];
afterEach(() => {
  for (const d of tempDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

function runCli(args: string[], cwd: string, env: NodeJS.ProcessEnv) {
  const res = spawnSync(TSX, [CLI, ...args], {
    cwd,
    env,
    encoding: "utf-8",
    timeout: localLimit(15_000),
  });
  const stdout = res.stdout ?? "";
  return {
    code: res.status ?? 1,
    stdout,
    stderr: res.stderr ?? "",
    json: stdout.trim().startsWith("{") ? (JSON.parse(stdout) as Record<string, unknown>) : null,
  };
}

function readJsonl(file: string): Array<Record<string, unknown>> {
  return fs
    .readFileSync(file, "utf-8")
    .trim()
    .split("\n")
    .filter((l) => l.trim().length > 0)
    .map((l) => JSON.parse(l) as Record<string, unknown>);
}

const isReceiptRow = (r: Record<string, unknown>) => r.type === "test-replay-receipt";
const isRedRow = (r: Record<string, unknown>) =>
  r.type === "step-done" && r.step === "build-tests-red";

function setupReplayRepo() {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-proof-int-")));
  tempDirs.push(root);
  const bin = path.join(root, ".fake-bin");
  fs.mkdirSync(bin, { recursive: true });
  const runner = [
    "#!/bin/sh",
    'if [ "$1" = "install" ]; then exit 0; fi',
    'if [ "$1" = "bkit:test:file" ]; then',
    "  impl=$(cat src/impl.txt)",
    '  if [ "$impl" = "fixed" ]; then',
    '    printf "<testsuite><testcase name=\\"catches bug\\"/><testcase name=\\"history only\\"/></testsuite>" > "$BKIT_TEST_REPORT"',
    "    exit 0",
    "  fi",
    '  printf "<testsuite><testcase name=\\"catches bug\\"><failure message=\\"bug reproduced on pre-fix\\">expected fixed got buggy</failure></testcase><testcase name=\\"history only\\"/></testsuite>" > "$BKIT_TEST_REPORT"',
    "  exit 1",
    "fi",
    "exit 0",
  ].join("\n");
  fs.writeFileSync(path.join(bin, PACKAGE_RUNNER), runner, { mode: 0o755 });

  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: root, encoding: "utf-8" }).trim();
  git("init", "-q");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.com");
  git("config", "commit.gpgsign", "false");

  const fid = "1369-replay";
  const month = "202612";
  const logDir = path.join(root, "docs", "plans", month, "logs", fid);
  fs.mkdirSync(path.join(root, "src"), { recursive: true });
  fs.mkdirSync(path.join(root, "tests"), { recursive: true });
  fs.mkdirSync(path.join(root, "logs"), { recursive: true });
  fs.mkdirSync(logDir, { recursive: true });
  fs.writeFileSync(
    path.join(root, "package.json"),
    JSON.stringify({
      name: "replay-fixture",
      scripts: { "bkit:test:file": "sh" },
      bkit: { testing: { maxLoadPerCore: 0 } },
    }),
  );
  fs.writeFileSync(path.join(root, "src/impl.txt"), "buggy");
  const preFixTest = [
    'it("catches bug", () => {',
    '  expect("buggy").toBe("buggy");',
    "});",
    'it("history only", () => {',
    '  expect("ok").toBe("ok");',
    "});",
  ].join("\n");
  fs.writeFileSync(path.join(root, "tests/feature.test.ts"), preFixTest);
  git("add", ".");
  git("commit", "-qm", "pre-fix base");
  const preFixSha = git("rev-parse", "HEAD");
  const oldBlob = git("hash-object", "-w", "tests/feature.test.ts");
  const oldHistoryBlock = blockHash(preFixTest, "history only");

  // Fix implementation and rewrite both tests after Step 7 so both start unproven.
  fs.writeFileSync(path.join(root, "src/impl.txt"), "fixed");
  fs.writeFileSync(
    path.join(root, "tests/feature.test.ts"),
    [
      'it("catches bug", () => {',
      '  expect("fixed").toBe("fixed");',
      "});",
      'it("history only", () => {',
      '  expect("ok-updated").toBe("ok-updated");',
      "});",
    ].join("\n"),
  );
  git("add", ".");
  git("commit", "-qm", "fix implementation and test");

  const planPath = path.join(root, "plan.md");
  fs.writeFileSync(
    planPath,
    [
      "# Plan",
      "",
      "## Derived Test Matrix",
      "",
      "| Test description | Type | Target file | Task |",
      "| --- | --- | --- | --- |",
      "| catches bug | Unit | `tests/feature.test.ts` | 1 |",
      "| history only | Unit | `tests/feature.test.ts` | 1 |",
      "",
      "<!-- bkit:group 1 start -->",
      "### TASK GROUP 1: G1",
      "<!-- bkit:task 1 start -->",
      "- [x] **TASK 1:** Fix the bug.",
      "  - **DONE WHEN:** fixed",
      "  - **TEST FIRST:**",
      "    - `tests/feature.test.ts` `catches bug` fails on buggy implementation",
      "    - `tests/feature.test.ts` `history only` fails on old behavior",
      "<!-- bkit:task 1 end -->",
      "<!-- bkit:group 1 end -->",
    ].join("\n"),
  );

  const statusPath = path.join(logDir, "status.jsonl");
  const redRow = {
    type: "step-done",
    workflow: "build",
    step: "build-tests-red",
    group: 1,
    at: "2026-12-01T00:02:00Z",
    tests: [
      {
        task: 1,
        test: "tests/feature.test.ts",
        testName: "catches bug",
        state: "vacuous",
        blob: oldBlob,
        block: null,
      },
      {
        task: 1,
        test: "tests/feature.test.ts",
        testName: "history only",
        state: "red",
        blob: oldBlob,
        block: oldHistoryBlock,
        failureMessage: "original red failure",
      },
    ],
  };
  fs.writeFileSync(
    statusPath,
    [
      {
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-01T00:00:00Z",
        run: 1,
        plan: "plan.md",
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-group-start",
        group: 1,
        parentSha: preFixSha,
        at: "2026-12-01T00:01:00Z",
      },
      redRow,
    ]
      .map((r) => JSON.stringify(r))
      .join("\n") + "\n",
  );

  const env: NodeJS.ProcessEnv = {
    ...process.env,
    PATH: `${bin}:${String(process.env.PATH)}`,
    BKIT_RUNTIME: "LOCAL",
  };
  return { root, planPath, statusPath, preFixSha, redRow, env, fid, month };
}

describe("bkit tests replay integration", () => {
  it(
    "executes batched pre-fix replay and live candidate check end-to-end against a real git worktree",
    () => {
      const { root, planPath, statusPath, preFixSha, env } = setupReplayRepo();
      const packetPath = path.join(root, "logs", "build-unproven-evidence-1.md");

      const res = runCli(
        [
          "tests",
          "replay",
          `--file=${statusPath}`,
          "--workflow=build",
          `--plan=${planPath}`,
          `--packet=${packetPath}`,
          "--json",
        ],
        root,
        env,
      );
      expect(res.code).toBe(0);
      expect(res.json?.needsReview).toBe(true);
      expect(fs.existsSync(packetPath)).toBe(true);

      const packet = fs.readFileSync(packetPath, "utf-8");
      expect(packet).toContain("===== BEGIN UNTRUSTED =====");
      expect(packet).toContain("===== END UNTRUSTED =====");
      expect(packet).toContain("bug reproduced on pre-fix");

      const receipts = readJsonl(statusPath).filter(isReceiptRow);
      const bugReceipt = receipts.find((r) => r.testName === "catches bug");
      expect(bugReceipt).toMatchObject({
        task: 1,
        originTask: 1,
        preFixSha,
        candidatePassed: true,
        replay: expect.objectContaining({ status: "red", redState: "red" }),
      });
    },
    localLimit(20_000),
  );

  it(
    "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven",
    () => {
      const { root, planPath, statusPath, redRow, env, fid, month } = setupReplayRepo();
      const packetPath = path.join(root, "logs", "build-unproven-evidence-1.md");
      const verdictPath = path.join(root, "logs", "build-test-proof-1.md");

      const prep = runCli(
        [
          "tests",
          "replay",
          `--file=${statusPath}`,
          "--workflow=build",
          `--plan=${planPath}`,
          `--packet=${packetPath}`,
          "--json",
        ],
        root,
        env,
      );
      expect(prep.code).toBe(0);

      const receipts = readJsonl(statusPath).filter(isReceiptRow);
      const bugReceipt = receipts.find((r) => r.testName === "catches bug")!;
      const histReceipt = receipts.find((r) => r.testName === "history only")!;

      fs.writeFileSync(
        verdictPath,
        [
          "Verdict: PASS",
          "",
          "<!-- verdict:end -->",
          "",
          "# Build Test Proof",
          "",
          "## Verdicts",
          "",
          "### Task 1 — `tests/feature.test.ts` :: `catches bug`",
          "",
          "- **Proof:** REPLAY_PROVEN",
          `- **evidenceHash:** \`${String(bugReceipt.evidenceHash)}\``,
          "- **failingAssertion:** `expect(impl).toBe(fixed)`",
          "- **rationale:** Pre-fix failure directly reproduced the bug.",
          "",
          "### Task 1 — `tests/feature.test.ts` :: `history only`",
          "",
          "- **Proof:** HISTORY_EQUIVALENT",
          `- **evidenceHash:** \`${String(histReceipt.evidenceHash)}\``,
          "- **failingAssertion:** `expect(ok).toBe(ok)`",
          "- **rationale:** Original red covers the same assertion.",
          "",
        ].join("\n"),
      );

      const applied = runCli(
        [
          "tests",
          "replay",
          "--apply",
          `--file=${statusPath}`,
          "--workflow=build",
          `--verdict=${verdictPath}`,
          "--json",
        ],
        root,
        env,
      );
      expect(applied.code).toBe(0);
      expect((applied.json?.applied as unknown[]).length).toBe(2);

      const green = runCli(
        [
          "tests",
          "green",
          `--file=${statusPath}`,
          "--workflow=build",
          "--group=1",
          `--plan=${planPath}`,
          "--log=logs/green.md",
          "--json",
        ],
        root,
        env,
      );
      const unprovenNames = (green.json?.unproven as Array<{ name: string }>).map((u) => u.name);
      expect(unprovenNames).not.toContain("catches bug");
      expect(unprovenNames).toContain("history only");

      // Original build-tests-red row was never rewritten.
      const persistedRed = readJsonl(statusPath).find(isRedRow);
      expect(persistedRed).toEqual(redRow);

      // Zero pending decisions for /bkit-ship.
      const pending = runCli(
        ["decisions", "pending", `--fid=${fid}`, `--month=${month}`, "--json"],
        root,
        env,
      );
      expect(pending.code).toBe(0);
      expect(pending.json?.items).toEqual([]);
      expect(pending.json?.count).toBe(0);
    },
    localLimit(25_000),
  );
});
