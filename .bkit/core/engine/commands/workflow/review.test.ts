import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { EXIT, runCommand } from "../lib";
import {
  EXIT_BUDGET_SPENT,
  EXIT_CONFLICT,
  EXIT_DIFF_FAILED,
  EXIT_INVALID_CHECK,
  EXIT_KEY_MISMATCH,
  EXIT_NO_FINDING,
  EXIT_NO_STATUS,
  reviewCommand,
} from "./review";
import { findingKey } from "./review-findings";

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

function initTempRepo(maxPerGroup = 2): { dir: string; sha: string; statusFile: string } {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-unit-")));
  dirs.push(dir);
  const env: NodeJS.ProcessEnv = {
    ...process.env,
    GIT_AUTHOR_NAME: "test",
    GIT_AUTHOR_EMAIL: "test@example.com",
    GIT_COMMITTER_NAME: "test",
    GIT_COMMITTER_EMAIL: "test@example.com",
  };
  const git = (...args: string[]) => {
    const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
    if (res.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
    return res.stdout.trim();
  };
  git("init", "-q", "-b", "feat/1237-test");
  git("config", "commit.gpgsign", "false");
  fs.writeFileSync(
    path.join(dir, "package.json"),
    JSON.stringify({ bkit: { workflows: { plan: { tasks: { maxPerGroup } } } } }),
  );
  fs.mkdirSync(path.join(dir, "src"), { recursive: true });
  fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 1;\n");
  git("add", "package.json", "src/a.ts");
  git("commit", "-q", "-m", "init");
  const sha = git("rev-parse", "HEAD");
  const statusFile = path.join(dir, "docs/plans/202612/logs/1237-test/status.jsonl");
  fs.mkdirSync(path.dirname(statusFile), { recursive: true });
  return { dir, sha, statusFile };
}

function writeStatus(file: string, rows: object[]): void {
  fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
}

function readStatus(file: string): Array<Record<string, unknown>> {
  return fs
    .readFileSync(file, "utf-8")
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Record<string, unknown>);
}

async function runReview(argv: string[], cwd: string) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["review", ...argv, "--json"], [reviewCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  const text = out.join("").trim();
  const json = text ? (JSON.parse(text) as Record<string, unknown>) : undefined;
  return { code, json, err: err.join("") };
}

describe("bkit review unit", () => {
  it("review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks", async () => {
    const { dir, sha, statusFile } = initTempRepo(1);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Possible null dereference");
    const key2 = findingKey("src/a.ts:2", "HIGH", "Second possible bug");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Possible null dereference",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: key2,
            severity: "HIGH",
            location: "src/a.ts:2",
            title: "Second possible bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    // Refuses rejection without evidence.
    const noEvidence = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=rejected",
        "--basis=read",
        "--why=cannot happen",
      ],
      dir,
    );
    expect(noEvidence.code).not.toBe(0);
    expect(noEvidence.err).toContain("[bkit-review]");

    // Refuses unknown id.
    const unknownId = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-99",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=reproduced",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(unknownId.code).not.toBe(0);

    // Valid check: scrubs secrets, caps at 500 chars, normalises evidence.files.
    const longWhy = `secret AKIAIOSFODNN7EXAMPLE ${"x".repeat(600)}`;
    const longRun = `TOKEN=ghp_${"a".repeat(36)} ${"y".repeat(600)}`;
    const checkArgs = [
      "check",
      `--file=${statusFile}`,
      "--step=build-challenge",
      "--round=1",
      "--attempt=1",
      "--id=C1-1",
      `--key=${key1}`,
      "--result=confirmed",
      "--basis=ran",
      `--why=${longWhy}`,
      `--run=${longRun}`,
      "--evidence-file=./src/a.ts:1",
    ];
    const first = await runReview(checkArgs, dir);
    expect(first.code).toBe(0);
    expect(first.json?.replayed).toBe(false);

    const rowsAfterFirst = readStatus(statusFile);
    const written = rowsAfterFirst.at(-1) as Record<string, unknown>;
    expect(written.type).toBe("finding-check");
    expect(String(written.why)).not.toContain("AKIAIOSFODNN7EXAMPLE");
    expect(String(written.why).length).toBeLessThanOrEqual(500);
    const evidence = written.evidence as { run: string; files: string[] };
    expect(evidence.run).not.toContain(`ghp_${"a".repeat(36)}`);
    expect(evidence.run.length).toBeLessThanOrEqual(500);
    expect(evidence.files).toEqual(["src/a.ts"]);

    // Identical retry replays without appending a duplicate row.
    const replay = await runReview(checkArgs, dir);
    expect(replay.code).toBe(0);
    expect(replay.json?.replayed).toBe(true);
    expect(readStatus(statusFile)).toHaveLength(rowsAfterFirst.length);

    // Conflicting result for already-checked finding is refused.
    const conflict = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=rejected",
        "--basis=read",
        "--why=changed mind",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(conflict.code).not.toBe(0);

    // Budget is 1 (maxPerGroup=1): checking C1-2 is refused as over-budget.
    const overBudget = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-2",
        `--key=${key2}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=second check",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(overBudget.code).not.toBe(0);
    expect(overBudget.err).toContain("[bkit-review]");
  });

  it("review open emits open findings with status basis and unsettledHigh entries with plan task numbers and check history", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Unsettled high bug");
    const key2 = findingKey("src/a.ts:5", "MEDIUM", "Open medium bug");
    const planFile = path.join(dir, "docs/plans/202612/1237-test-plan.md");
    fs.mkdirSync(path.dirname(planFile), { recursive: true });
    fs.writeFileSync(
      planFile,
      [
        "# Test Plan",
        "",
        "<!-- bkit:group 2 start -->",
        "### TASK GROUP 2: Challenge Fixes (Round 1)",
        "<!-- bkit:task 14 start -->",
        "- [ ] **TASK 14:** Unsettled high bug",
        "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:1` · **Round:** 1",
        "  - **DONE WHEN:** fixed",
        "  - **TEST FIRST:**",
        "    - `src/a.test.ts` `handles bug` fails before fix",
        "<!-- bkit:task 14 end -->",
        "<!-- bkit:group 2 end -->",
        "",
      ].join("\n"),
    );

    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Unsettled high bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: key2,
            severity: "MEDIUM",
            location: "src/a.ts:5",
            title: "Open medium bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key: key1,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "unsettled",
        basis: "ran",
        why: "could not reproduce in isolation",
        evidence: { run: "pnpm bkit:test:file src/a.test.ts", files: ["src/a.ts"] },
        sha,
      },
    ]);

    const res = await runReview(
      ["open", "--step=build-challenge", `--file=${statusFile}`, `--plan=${planFile}`],
      dir,
    );
    expect(res.code).toBe(0);

    const openFindings = res.json?.findings as Array<Record<string, unknown>>;
    expect(openFindings).toHaveLength(2);
    expect(openFindings[0]).toMatchObject({
      id: "C1-1",
      statusBasis: "check",
    });

    const unsettledHigh = res.json?.unsettledHigh as Array<Record<string, unknown>>;
    expect(unsettledHigh).toHaveLength(1);
    expect(unsettledHigh[0]).toMatchObject({
      id: "C1-1",
      task: 14,
      location: "src/a.ts:1",
      title: "Unsettled high bug",
    });
    const checks = unsettledHigh[0].checks as Array<Record<string, unknown>>;
    expect(checks).toHaveLength(1);
    expect(checks[0]).toMatchObject({
      result: "unsettled",
      basis: "ran",
      why: "could not reproduce in isolation",
    });
  });

  it("review open integrates round-2 clamp log, enforces maxChecksPerRound, validates positive ints, and avoids double [bkit-review] prefix", async () => {
    const { dir, sha, statusFile } = initTempRepo(1);
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");
    spawnSync("git", ["add", "src/a.ts"], { cwd: dir, env, encoding: "utf-8" });
    spawnSync("git", ["commit", "-q", "-m", "round 2 change"], {
      cwd: dir,
      env,
      encoding: "utf-8",
    });

    const key1 = findingKey("src/a.ts:1", "HIGH", "First possible bug");
    const key2 = findingKey("src/a.ts:2", "HIGH", "Second possible bug");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "First possible bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: key2,
            severity: "HIGH",
            location: "src/a.ts:2",
            title: "Second possible bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key: findingKey("src/a.ts:1", "HIGH", "Mismatched title"),
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "confirmed",
        basis: "ran",
        why: "mismatch",
        evidence: { run: "test", files: [] },
        sha,
      },
    ]);

    const clampLog = path.join(dir, "tmp/bkit-clamp-1237-test-build-challenge-2.jsonl");
    fs.mkdirSync(path.dirname(clampLog), { recursive: true });
    fs.writeFileSync(clampLog, '{"stale":true}\n');

    const artifactRel = "docs/plans/202612/logs/1237-test/build-review-open-r2.md";
    const openRes = await runReview(
      [
        "open",
        "--step=build-challenge",
        `--file=${statusFile}`,
        "--round=2",
        "--attempt=2",
        "--reset-log",
        `--artifact=${artifactRel}`,
      ],
      dir,
    );
    expect(openRes.code).toBe(0);
    // Warn callback must not double-prefix [bkit-review].
    expect(openRes.err).toContain("[bkit-review]");
    expect(openRes.err).not.toContain("[bkit-review] [bkit-review]");

    // maxChecksPerRound=1 -> second needs-validation finding is marked overBudget.
    const findings = openRes.json?.findings as Array<Record<string, unknown>>;
    expect(findings[0]?.overBudget).toBe(false);
    expect(findings[1]?.overBudget).toBe(true);

    // Derived clamp log was reset and holds the record with the artifact path (not "review-scope").
    const clampLines = fs
      .readFileSync(clampLog, "utf-8")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(clampLines).toHaveLength(1);
    expect(clampLines[0]?.artifact).toBe(artifactRel);

    // review check refuses non-positive-integer --round and --attempt with exit 2 and single prefix.
    const badRound = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=0",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=ok",
      ],
      dir,
    );
    expect(badRound.code).toBe(2);
    expect(badRound.err).toContain("[bkit-review]");
    expect(badRound.err).not.toContain("[bkit-review] [bkit-review]");

    const badAttempt = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=abc",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=ok",
      ],
      dir,
    );
    expect(badAttempt.code).toBe(2);
    expect(badAttempt.err).not.toContain("[bkit-review] [bkit-review]");
  });

  it("review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check", async () => {
    const { dir, sha: sha1, statusFile } = initTempRepo(1);
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");
    spawnSync("git", ["add", "src/a.ts"], { cwd: dir, env, encoding: "utf-8" });
    spawnSync("git", ["commit", "-q", "-m", "round 2 edit"], { cwd: dir, env, encoding: "utf-8" });
    const sha2 = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: dir,
      encoding: "utf-8",
    }).stdout.trim();

    const keyAccepted = findingKey("src/a.ts:1", "HIGH", "Accepted high bug");
    const keyRechecked = findingKey("src/a.ts:2", "HIGH", "Rechecked high bug");

    const decisionFile = path.join(path.dirname(statusFile), "build-decision-1-1.md");
    fs.writeFileSync(
      decisionFile,
      [
        "Question: CHALLENGE",
        "From: challenge",
        "Run: 2026-12-14T10:00:00Z",
        "",
        "**Q1 — Task 9 C1-1 [src/a.ts:1]:** Accepted high bug.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );

    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha1,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: keyAccepted,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Accepted high bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: keyRechecked,
            severity: "HIGH",
            location: "src/a.ts:2",
            title: "Rechecked high bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-2",
        key: keyRechecked,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "confirmed",
        basis: "ran",
        why: "confirmed in round 1",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha: sha1,
      },
      {
        type: "decision-counts",
        workflow: "build",
        at: "2026-12-14T10:07:00Z",
        file: path.relative(dir, decisionFile),
        questions: 1,
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-14T10:08:00Z",
        file: path.relative(dir, decisionFile),
        q: 1,
        answer: "A",
        by: "owner",
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:15:00Z",
        round: 2,
        attempt: 2,
        parentSha: sha2,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C2-1",
            key: keyAccepted,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Accepted high bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C2-2",
            key: keyRechecked,
            severity: "HIGH",
            location: "src/a.ts:2",
            title: "Rechecked high bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:16:00Z",
        id: "C2-2",
        key: keyRechecked,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "confirmed",
        basis: "ran",
        why: "re-confirmed in round 2",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha: sha2,
      },
    ]);

    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
    expect(res.code, res.err).toBe(0);
    const openFindings = res.json?.findings as Array<Record<string, unknown>>;
    expect(openFindings.map((f) => f.id)).toEqual(["C2-2"]);
    expect(openFindings[0]).toMatchObject({ status: "confirmed", unsettled: false });
    expect(res.json?.unsettledHigh).toEqual([]);
    expect(res.json?.widened).toEqual([]);
  });

  it("review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Unsettled round-1 high bug");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Unsettled round-1 high bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key: key1,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "unsettled",
        basis: "ran",
        why: "could not reproduce in round 1",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha,
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:15:00Z",
        round: 2,
        attempt: 2,
        parentSha: sha,
        verdict: "PASS",
        challengeFindings: [],
      },
    ]);

    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
    expect(res.code, res.err).toBe(0);
    expect(res.json?.round).toBe(2);

    const openFindings = res.json?.findings as Array<Record<string, unknown>>;
    expect(openFindings).toHaveLength(1);
    expect(openFindings[0]).toMatchObject({
      id: "C1-1",
      key: key1,
      unsettled: true,
    });

    const unsettledHigh = res.json?.unsettledHigh as Array<Record<string, unknown>>;
    expect(unsettledHigh).toHaveLength(1);
    expect(unsettledHigh[0]).toMatchObject({
      id: "C1-1",
      key: key1,
      severity: "HIGH",
      location: "src/a.ts:1",
      title: "Unsettled round-1 high bug",
    });
    const checks = unsettledHigh[0]?.checks as Array<Record<string, unknown>>;
    expect(checks).toHaveLength(1);
    expect(checks[0]).toMatchObject({
      result: "unsettled",
      basis: "ran",
      why: "could not reproduce in round 1",
    });
  });

  it("review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const keyConfirmed = findingKey("src/a.ts:1", "HIGH", "Confirmed high bug");
    const keyUnsettled = findingKey("src/a.ts:2", "HIGH", "Unsettled high bug");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: keyConfirmed,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Confirmed high bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: keyUnsettled,
            severity: "HIGH",
            location: "src/a.ts:2",
            title: "Unsettled high bug",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key: keyConfirmed,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "confirmed",
        basis: "ran",
        why: "reproduced before fix",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha,
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:07:00Z",
        id: "C1-2",
        key: keyUnsettled,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "unsettled",
        basis: "ran",
        why: "could not reproduce before fix",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha,
      },
    ]);

    const env: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 42;\n");
    spawnSync("git", ["add", "src/a.ts"], { cwd: dir, env, encoding: "utf-8" });
    spawnSync("git", ["commit", "-q", "-m", "fix confirmed bug"], {
      cwd: dir,
      env,
      encoding: "utf-8",
    });

    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
    expect(res.code, res.err).toBe(0);

    const openFindings = res.json?.findings as Array<Record<string, unknown>>;
    const confirmedFinding = openFindings.find((f) => f.id === "C1-1");
    expect(confirmedFinding).toMatchObject({
      id: "C1-1",
      status: "confirmed",
      unsettled: false,
    });

    const unsettledHigh = res.json?.unsettledHigh as Array<Record<string, unknown>>;
    expect(unsettledHigh.map((f) => f.id)).toEqual(["C1-2"]);
    const unsettledChecks = unsettledHigh[0]?.checks as Array<Record<string, unknown>>;
    expect(unsettledChecks).toHaveLength(1);
    expect(unsettledChecks[0]).toMatchObject({
      result: "unsettled",
      basis: "ran",
      why: "could not reproduce before fix",
    });
  });

  it("review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Round-1 high bug");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: "000000000000000000000000000000000000dead",
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Round-1 high bug",
            goal: "in",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const artifactRel = "docs/plans/202612/logs/1237-test/build-review-open-r2-missing-base.md";
    const res = await runReview(
      [
        "open",
        "--step=build-challenge",
        `--file=${statusFile}`,
        "--round=2",
        `--artifact=${artifactRel}`,
      ],
      dir,
    );

    expect(res.code).not.toBe(0);
    expect(res.err).toContain("[bkit-review]");
    expect(fs.existsSync(path.join(dir, artifactRel))).toBe(false);
  });

  it("review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    const git = (...args: string[]) => {
      const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
      expect(res.status, `git ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
      return res.stdout.trim();
    };

    fs.writeFileSync(path.join(dir, "src/widened.ts"), "export const widened = 1;\n");
    git("add", "src/widened.ts");
    git("commit", "-q", "-m", "add widened file");
    const baseSha = git("rev-parse", "HEAD");
    git("update-ref", "refs/remotes/origin/dev", baseSha);

    fs.writeFileSync(
      path.join(dir, "src/widened.ts"),
      "export const widened = 2; // committed widened change\n",
    );
    const bigLines = Array.from({ length: 10500 }, (_, i) => `export const line_${i} = ${i};`).join(
      "\n",
    );
    fs.writeFileSync(path.join(dir, "src/big.ts"), `${bigLines}\n`);
    git("add", "src/widened.ts", "src/big.ts");
    git("commit", "-q", "-m", "large change and widened file edit");

    const key1 = findingKey("src/widened.ts:1", "HIGH", "Widened file regression");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: "000000000000000000000000000000000000dead",
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/widened.ts:1",
            title: "Widened file regression",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key: key1,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "did not reproduce before edit",
        evidence: { run: "pnpm test", files: ["src/widened.ts"] },
        sha: baseSha,
      },
    ]);

    const artifactRel = "docs/plans/202612/logs/1237-test/build-review-open-r2-partial.md";
    const res = await runReview(
      [
        "open",
        "--step=build-challenge",
        `--file=${statusFile}`,
        "--round=2",
        `--artifact=${artifactRel}`,
      ],
      dir,
    );

    expect(res.code, res.err).toBe(0);
    expect(res.json?.fallbackWholeDiff).toBe(true);
    expect(res.json?.widened).toEqual(["src/widened.ts"]);

    const artifactText = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
    const [firstLine] = artifactText.split("\n");
    expect(firstLine).toMatch(/^# partial diff coverage:/);
    expect(artifactText).toContain("### `src/widened.ts`");
    expect(artifactText).toContain("+export const widened = 2; // committed widened change");
  });

  it("review check refuses empty dot and out-of-repo evidence-file paths", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Possible null dereference");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Possible null dereference",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const baseArgs = [
      "check",
      `--file=${statusFile}`,
      "--step=build-challenge",
      "--round=1",
      "--attempt=1",
      "--id=C1-1",
      `--key=${key1}`,
      "--basis=read",
      "--why=checked evidence path",
    ];
    const outsideAbs = path.join(path.dirname(dir), "outside-secret.ts");

    const invalidCases: Array<{ label: string; args: string[] }> = [
      { label: "empty rejected", args: ["--result=rejected", "--evidence-file="] },
      {
        label: "dot confirmed",
        args: ["--result=confirmed", "--evidence-file=."],
      },
      {
        label: "parent traversal",
        args: ["--result=rejected", "--evidence-file=../outside.ts"],
      },
      {
        label: "out-of-repo absolute",
        args: ["--result=rejected", `--evidence-file=${outsideAbs}`],
      },
      {
        label: "uri scheme",
        args: ["--result=rejected", "--evidence-file=file:///etc/passwd"],
      },
    ];

    for (const c of invalidCases) {
      const res = await runReview([...baseArgs, ...c.args], dir);
      expect(res.code, `${c.label}: ${res.err}`).toBe(EXIT_INVALID_CHECK);
    }

    const rowsAfterInvalid = readStatus(statusFile);
    expect(rowsAfterInvalid.filter((r) => r.type === "finding-check")).toHaveLength(0);

    const valid = await runReview(
      [...baseArgs, "--result=rejected", "--evidence-file=src/a.ts"],
      dir,
    );
    expect(valid.code, valid.err).toBe(0);
    const checkRows = readStatus(statusFile).filter((r) => r.type === "finding-check");
    expect(checkRows).toHaveLength(1);
    expect(checkRows[0]?.evidence).toEqual({ run: "", files: ["src/a.ts"] });
  });

  it("review check refuses a round that has no step-done snapshot instead of falling back to an earlier round", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Round-1 finding");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Round-1 finding",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const res = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=2",
        "--attempt=2",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=attempted check against non-existent round 2 snapshot",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );

    expect(res.code, res.err).toBe(EXIT_NO_FINDING);
    const checkRows = readStatus(statusFile).filter((r) => r.type === "finding-check");
    expect(checkRows).toHaveLength(0);
  });

  it("review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const validLine = JSON.stringify({
      type: "workflow-started",
      workflow: "build",
      at: "2026-12-14T10:00:00Z",
    });

    fs.writeFileSync(statusFile, `${validLine}\n{malformed json\n`);
    const malformed = await runReview(
      ["open", "--step=build-challenge", `--file=${statusFile}`],
      dir,
    );
    expect(malformed.code, malformed.err).toBe(EXIT_NO_STATUS);
    expect(malformed.err).toContain("[bkit-review]");
    expect(malformed.err).toMatch(/line\s*2\b/i);

    fs.writeFileSync(statusFile, `${validLine}\nnull\n`);
    const nullRow = await runReview(
      ["open", "--step=build-challenge", `--file=${statusFile}`],
      dir,
    );
    expect(nullRow.code, nullRow.err).toBe(EXIT_NO_STATUS);
    expect(nullRow.err).toContain("[bkit-review]");
    expect(nullRow.err).toMatch(/line\s*2\b/i);
  });

  it("review check refuses a round that has no step-done snapshot instead of falling back to round 1", async () => {
    const { dir, sha, statusFile } = initTempRepo(1);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Round-1 confirmed finding");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Round-1 confirmed finding",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key: key1,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "confirmed",
        basis: "ran",
        why: "reproduced in round 1",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha,
      },
    ]);

    const r2Override = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=2",
        "--attempt=2",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=rejected",
        "--basis=ran",
        "--why=attempted override on round 2 without snapshot",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(r2Override.code, r2Override.err).toBe(EXIT_NO_FINDING);

    const r1Conflict = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=rejected",
        "--basis=ran",
        "--why=conflicting round 1 override",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(r1Conflict.code, r1Conflict.err).toBe(EXIT_CONFLICT);

    const checkRows = readStatus(statusFile).filter((r) => r.type === "finding-check");
    expect(checkRows).toHaveLength(1);
    expect(checkRows[0]?.round).toBe(1);
    expect(checkRows[0]?.result).toBe("confirmed");
  });

  it("review open rejects traversal fid and step and invalid or regex-meta workflow values", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Build finding");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Build finding",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "decision-answer",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        file: "build-decision-1-1.md",
        question: "Q1",
        choice: "A",
        by: "owner",
      },
    ]);
    fs.writeFileSync(
      path.join(path.dirname(statusFile), "build-decision-1-1.md"),
      [
        "Question: CHALLENGE",
        "From: challenge",
        "Run: 2026-12-14T10:00:00Z",
        "",
        "**Q1 — Task 9 C1-1 [src/a.ts:1]:** Build finding.",
        "A) Accept — the item is recorded as accepted",
        "B) Fix now — a fix task is added to the plan",
        "Recommended: A) Accept — acceptable (step 5)",
        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
        "",
      ].join("\n"),
    );

    const victimOutsideTmp = path.join(dir, "victim-build-challenge.jsonl");
    fs.writeFileSync(victimOutsideTmp, "sentinel-content\n");
    const badFid = await runReview(
      [
        "open",
        "--step=build-challenge",
        `--file=${statusFile}`,
        "--fid=x/../../victim",
        "--reset-log",
      ],
      dir,
    );
    expect(badFid.code, badFid.err).toBe(EXIT.USAGE);
    expect(fs.readFileSync(victimOutsideTmp, "utf-8")).toBe("sentinel-content\n");

    const backslashFid = await runReview(
      ["open", "--step=build-challenge", `--file=${statusFile}`, "--fid=a\\..\\b"],
      dir,
    );
    expect(backslashFid.code, backslashFid.err).toBe(EXIT.USAGE);

    const victimStepFile = path.join(dir, "step-victim.jsonl");
    fs.writeFileSync(victimStepFile, "step-sentinel\n");
    const badStep = await runReview(
      [
        "open",
        "--step=build/../../step-victim",
        `--file=${statusFile}`,
        "--fid=1237-test",
        "--reset-log",
      ],
      dir,
    );
    expect(badStep.code, badStep.err).toBe(EXIT.USAGE);
    expect(fs.readFileSync(victimStepFile, "utf-8")).toBe("step-sentinel\n");

    const regexMetaWf = await runReview(
      ["open", "--step=build-challenge", `--file=${statusFile}`, "--workflow=.*"],
      dir,
    );
    expect(regexMetaWf.code, regexMetaWf.err).toBe(EXIT.USAGE);

    const invalidRegexWf = await runReview(
      ["open", "--step=build-challenge", `--file=${statusFile}`, "--workflow=[invalid"],
      dir,
    );
    expect(invalidRegexWf.code, invalidRegexWf.err).toBe(EXIT.USAGE);

    const badStatusFile = path.join(path.dirname(statusFile), "status-bad-wf.jsonl");
    writeStatus(badStatusFile, [
      { type: "workflow-started", workflow: "[invalid", at: "2026-12-14T10:00:00Z" },
    ]);
    const badStatusWf = await runReview(
      ["open", "--step=custom-review", `--file=${badStatusFile}`],
      dir,
    );
    expect(badStatusWf.code, badStatusWf.err).not.toBe(0);
  });

  it("review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Rejected round-1 high finding");
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 99;\n");
    spawnSync("git", ["add", "src/a.ts"], { cwd: dir, env, encoding: "utf-8" });
    spawnSync("git", ["commit", "-q", "-m", "round-1 fix edits src/a.ts"], {
      cwd: dir,
      env,
      encoding: "utf-8",
    });
    const r2Sha = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: dir,
      env,
      encoding: "utf-8",
    }).stdout.trim();

    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Rejected round-1 high finding",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key: key1,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "disproved by unit test in round 1",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha,
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:15:00Z",
        round: 2,
        attempt: 2,
        parentSha: r2Sha,
        verdict: "PASS",
        challengeFindings: [],
      },
    ]);

    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
    expect(res.code, res.err).toBe(0);
    expect(res.json?.round).toBe(2);
    expect(res.json?.findings).toEqual([]);
    expect(res.json?.unsettledHigh).toEqual([]);
    expect(res.json?.widened).toEqual([]);
  });

  it("review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const key1 = findingKey("src/a.ts:1", "HIGH", "Dropped finding from attempt 1");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Dropped finding from attempt 1",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:06:00Z",
        round: 1,
        attempt: 2,
        parentSha: sha,
        verdict: "PASS",
        challengeFindings: [],
      },
    ]);

    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
    expect(res.code, res.err).toBe(0);
    expect(res.json?.round).toBe(1);
    expect(res.json?.findings).toEqual([]);
    expect(res.json?.unsettledHigh).toEqual([]);
  });

  it("review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const gitEnv: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    const git = (...args: string[]) => {
      const r = spawnSync("git", args, { cwd: dir, env: gitEnv, encoding: "utf-8" });
      expect(r.status, `git ${args.join(" ")} failed: ${r.stderr}`).toBe(0);
      return r.stdout.trim();
    };

    fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 1;\n");
    git("add", "src/b.ts");
    git("commit", "-q", "-m", "add b");
    const oldSha = git("rev-parse", "HEAD");

    const key1 = findingKey("src/a.ts:1", "HIGH", "Stale rejected finding turned confirmed");
    const key2 = findingKey("src/b.ts:1", "HIGH", "Stale rejected finding re-rejected");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:10:00Z",
        round: 2,
        attempt: 2,
        parentSha: oldSha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C2-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Stale rejected finding turned confirmed",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C2-2",
            key: key2,
            severity: "HIGH",
            location: "src/b.ts:1",
            title: "Stale rejected finding re-rejected",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:11:00Z",
        id: "C2-1",
        key: key1,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "disproved at oldSha",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha: oldSha,
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:11:30Z",
        id: "C2-2",
        key: key2,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "disproved at oldSha",
        evidence: { run: "pnpm test", files: ["src/b.ts"] },
        sha: oldSha,
      },
    ]);

    // Modify both evidence files and commit so both round-2 rejected checks become stale.
    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");
    fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 2;\n");
    git("add", "src/a.ts", "src/b.ts");
    git("commit", "-q", "-m", "edit evidence files");
    const newSha = git("rev-parse", "HEAD");
    expect(newSha).not.toBe(oldSha);

    // Re-checking stale C2-1 as confirmed must supersede instead of throwing EXIT_CONFLICT.
    const confirmed = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=2",
        "--attempt=2",
        "--id=C2-1",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=reproduced after edit",
        "--run=pnpm test",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(confirmed.code, confirmed.err).toBe(0);
    expect(confirmed.json?.replayed).toBe(false);
    expect((confirmed.json?.row as Record<string, unknown>)?.result).toBe("confirmed");
    expect((confirmed.json?.row as Record<string, unknown>)?.sha).toBe(newSha);

    // Re-checking stale C2-2 with identical rejected args must write a fresh row at newSha instead of replaying oldSha.
    const reRejected = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=2",
        "--attempt=2",
        "--id=C2-2",
        `--key=${key2}`,
        "--result=rejected",
        "--basis=ran",
        "--why=disproved at oldSha",
        "--run=pnpm test",
        "--evidence-file=src/b.ts",
      ],
      dir,
    );
    expect(reRejected.code, reRejected.err).toBe(0);
    expect(reRejected.json?.replayed).toBe(false);
    expect((reRejected.json?.row as Record<string, unknown>)?.result).toBe("rejected");
    expect((reRejected.json?.row as Record<string, unknown>)?.sha).toBe(newSha);

    // Non-stale checks must still enforce EXIT_CONFLICT and replay.
    const conflict = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=2",
        "--attempt=2",
        "--id=C2-1",
        `--key=${key1}`,
        "--result=rejected",
        "--basis=ran",
        "--why=cannot override fresh confirmed check",
        "--run=pnpm test",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(conflict.code, conflict.err).toBe(EXIT_CONFLICT);

    const replay = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=2",
        "--attempt=2",
        "--id=C2-2",
        `--key=${key2}`,
        "--result=rejected",
        "--basis=ran",
        "--why=disproved at oldSha",
        "--run=pnpm test",
        "--evidence-file=src/b.ts",
      ],
      dir,
    );
    expect(replay.code, replay.err).toBe(0);
    expect(replay.json?.replayed).toBe(true);
    expect((replay.json?.row as Record<string, unknown>)?.sha).toBe(newSha);
  });

  it("review check enforces active worktree containment and rejects drive-letter evidence-file paths", async () => {
    const { dir } = initTempRepo(5);
    const gitEnv: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    const wtDir = path.join(dir, ".worktrees", "wt-check");
    const wtRes = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/wt-check", wtDir], {
      cwd: dir,
      env: gitEnv,
      encoding: "utf-8",
    });
    expect(wtRes.status, wtRes.stderr).toBe(0);
    const wtReal = fs.realpathSync(wtDir);
    const wtShaRes = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: wtReal,
      env: gitEnv,
      encoding: "utf-8",
    });
    expect(wtShaRes.status, wtShaRes.stderr).toBe(0);
    const wtSha = wtShaRes.stdout.trim();

    const wtStatus = path.join(wtReal, "docs/plans/202612/logs/1237-test/status.jsonl");
    fs.mkdirSync(path.dirname(wtStatus), { recursive: true });
    const key1 = findingKey("src/a.ts:1", "HIGH", "Worktree containment finding");
    writeStatus(wtStatus, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: wtSha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Worktree containment finding",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const baseArgs = [
      "check",
      `--file=${wtStatus}`,
      "--step=build-challenge",
      "--round=1",
      "--attempt=1",
      "--id=C1-1",
      `--key=${key1}`,
      "--result=rejected",
      "--basis=read",
      "--why=checked evidence file",
    ];

    const escapePath = path.join(dir, "src/a.ts");
    for (const bad of [
      { label: "worktree escape via absolute main-checkout path", arg: escapePath },
      { label: "Windows backslash drive path", arg: "C:\\Users\\secret\\a.ts" },
      { label: "Windows forward-slash drive path", arg: "C:/Users/secret/a.ts" },
      { label: "Windows relative drive path", arg: "d:src/a.ts" },
    ]) {
      const res = await runReview([...baseArgs, `--evidence-file=${bad.arg}`], wtReal);
      expect(res.code, `${bad.label}: ${res.err}`).toBe(EXIT_INVALID_CHECK);
    }

    expect(readStatus(wtStatus).filter((r) => r.type === "finding-check")).toHaveLength(0);

    const valid = await runReview([...baseArgs, "--evidence-file=src/a.ts"], wtReal);
    expect(valid.code, valid.err).toBe(0);
    const checkRows = readStatus(wtStatus).filter((r) => r.type === "finding-check");
    expect(checkRows).toHaveLength(1);
    expect(checkRows[0]?.evidence).toEqual({ run: "", files: ["src/a.ts"] });
  });

  it("review open settles a stale same-round rejected check when superseded by a fresh HEAD check", async () => {
    const { dir, sha: oldSha } = initTempRepo(5);
    const gitEnv: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 1;\n");
    spawnSync("git", ["add", "src/b.ts"], { cwd: dir, env: gitEnv, encoding: "utf-8" });
    spawnSync("git", ["commit", "-m", "add b"], { cwd: dir, env: gitEnv, encoding: "utf-8" });
    const checkSha = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: dir,
      env: gitEnv,
      encoding: "utf-8",
    }).stdout.trim();

    // Edit both evidence files after the initial round-2 rejected checks.
    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");
    fs.writeFileSync(path.join(dir, "src/b.ts"), "export const b = 2;\n");
    spawnSync("git", ["add", "src/a.ts", "src/b.ts"], { cwd: dir, env: gitEnv, encoding: "utf-8" });
    spawnSync("git", ["commit", "-m", "edit a and b"], {
      cwd: dir,
      env: gitEnv,
      encoding: "utf-8",
    });
    const headSha = spawnSync("git", ["rev-parse", "HEAD"], {
      cwd: dir,
      env: gitEnv,
      encoding: "utf-8",
    }).stdout.trim();

    const statusFile = path.join(dir, "docs/plans/202612/logs/1237-test/status.jsonl");
    fs.mkdirSync(path.dirname(statusFile), { recursive: true });
    const key1 = findingKey("src/a.ts:1", "HIGH", "Confirmed after stale rejection");
    const key2 = findingKey("src/b.ts:1", "HIGH", "Re-rejected at HEAD");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 2,
        attempt: 2,
        parentSha: oldSha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C2-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Confirmed after stale rejection",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C2-2",
            key: key2,
            severity: "HIGH",
            location: "src/b.ts:1",
            title: "Re-rejected at HEAD",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      // Earlier stale round-2 rejected rows at checkSha.
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C2-1",
        key: key1,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "stale rejection 1",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha: checkSha,
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:01Z",
        id: "C2-2",
        key: key2,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "stale rejection 2",
        evidence: { run: "pnpm test", files: ["src/b.ts"] },
        sha: checkSha,
      },
      // Fresh superseding round-2 rows at headSha.
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:07:00Z",
        id: "C2-1",
        key: key1,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "confirmed",
        basis: "ran",
        why: "reproduced at HEAD",
        evidence: { run: "pnpm test", files: ["src/a.ts"] },
        sha: headSha,
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:07:01Z",
        id: "C2-2",
        key: key2,
        step: "build-challenge",
        round: 2,
        attempt: 2,
        result: "rejected",
        basis: "ran",
        why: "disproved at HEAD",
        evidence: { run: "pnpm test", files: ["src/b.ts"] },
        sha: headSha,
      },
    ]);

    const opened = await runReview(
      ["open", `--file=${statusFile}`, "--step=build-challenge", "--round=2"],
      dir,
    );
    expect(opened.code, opened.err).toBe(0);
    expect(opened.json?.widened).toEqual([]);
    expect(opened.json?.unsettledHigh).toEqual([]);
    const openFindings = opened.json?.findings as Array<Record<string, unknown>>;
    expect(openFindings).toHaveLength(1);
    expect(openFindings[0]).toMatchObject({ id: "C2-1", status: "confirmed" });
  });

  it("review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: "test",
      GIT_AUTHOR_EMAIL: "test@example.com",
      GIT_COMMITTER_NAME: "test",
      GIT_COMMITTER_EMAIL: "test@example.com",
    };
    const git = (...args: string[]) => {
      const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
      expect(res.status, `git ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
      return res.stdout.trim();
    };

    fs.writeFileSync(path.join(dir, "src/widened.ts"), "export const widened = 1;\n");
    fs.writeFileSync(path.join(dir, "src/other.ts"), "export const other = 1;\n");
    git("add", "src/widened.ts", "src/other.ts");
    git("commit", "-q", "-m", "add widened and other");
    const baseSha = git("rev-parse", "HEAD");
    git("update-ref", "refs/remotes/origin/dev", baseSha);

    // Commit an unrelated change so `${baseSha}..HEAD` is non-empty, while keeping
    // the edit to `src/widened.ts` uncommitted in the working tree.
    fs.writeFileSync(path.join(dir, "src/other.ts"), "export const other = 2;\n");
    git("add", "src/other.ts");
    git("commit", "-q", "-m", "commit unrelated fix");

    fs.writeFileSync(
      path.join(dir, "src/widened.ts"),
      "export const widened = 2; // uncommitted working-tree edit\n",
    );

    const key1 = findingKey("src/widened.ts:1", "HIGH", "Widened working-tree regression");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: baseSha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/widened.ts:1",
            title: "Widened working-tree regression",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key: key1,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "ran",
        why: "did not reproduce before working-tree edit",
        evidence: { run: "pnpm test", files: ["src/widened.ts"] },
        sha: baseSha,
      },
    ]);

    const artifactRel = "docs/plans/202612/logs/1237-test/build-review-open-r2-working-tree.md";
    const res = await runReview(
      [
        "open",
        "--step=build-challenge",
        `--file=${statusFile}`,
        "--round=2",
        `--artifact=${artifactRel}`,
      ],
      dir,
    );

    expect(res.code, res.err).toBe(0);
    expect(res.json?.fallbackWholeDiff).toBe(false);
    expect(res.json?.widened).toEqual(["src/widened.ts"]);

    const artifactText = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
    expect(artifactText).toContain("### `src/widened.ts`");
    expect(artifactText).toContain("+export const widened = 2; // uncommitted working-tree edit");
  });

  it("review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const logPath = path.join(dir, "docs/plans/202612/logs/1237-test/clamp-log.jsonl");
    fs.mkdirSync(path.dirname(logPath), { recursive: true });

    // Case 1: malformed status.jsonl must exit EXIT_NO_STATUS without truncating the clamp log.
    const originalMalformedLog = '{"artifact":"prior-1","clamped":false}\n';
    fs.writeFileSync(logPath, originalMalformedLog, "utf-8");
    fs.writeFileSync(statusFile, "{not valid json\n", "utf-8");

    const malformedRes = await runReview(
      ["open", "--step=build-challenge", `--file=${statusFile}`, `--log=${logPath}`, "--reset-log"],
      dir,
    );
    expect(malformedRes.code).toBe(EXIT_NO_STATUS);
    expect(fs.readFileSync(logPath, "utf-8")).toBe(originalMalformedLog);

    // Case 2: round-2 diff resolution failure must exit EXIT_DIFF_FAILED without truncating the clamp log.
    const originalDiffFailLog = '{"artifact":"prior-2","clamped":false}\n';
    fs.writeFileSync(logPath, originalDiffFailLog, "utf-8");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: "000000000000000000000000000000000000dead",
        verdict: "CONCERNS",
        challengeFindings: [],
      },
    ]);

    const diffFailRes = await runReview(
      [
        "open",
        "--step=build-challenge",
        `--file=${statusFile}`,
        "--round=2",
        "--artifact=docs/plans/202612/logs/1237-test/build-review-open-r2-fail.md",
        `--log=${logPath}`,
        "--reset-log",
      ],
      dir,
    );
    expect(diffFailRes.code).toBe(EXIT_DIFF_FAILED);
    expect(fs.readFileSync(logPath, "utf-8")).toBe(originalDiffFailLog);
  });

  it("review check flattens multiline why and run with oneLine and validates step and workflow identifiers", async () => {
    const { dir, statusFile } = initTempRepo();
    const key1 = "src/a.ts:1|HIGH|Multiline check finding";
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/a.ts:1",
            title: "Multiline check finding",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const badStep = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=../bad",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=ok",
      ],
      dir,
    );
    expect(badStep.code).toBe(2);

    const ok = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=line1\n# Injected Heading\r\nline2",
        "--run=pnpm test\n--flag",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(ok.code, ok.err).toBe(0);
    const checkRow = readStatus(statusFile).find((r) => r.type === "finding-check");
    expect(checkRow?.why).toBe("line1 # Injected Heading line2");
    expect((checkRow?.evidence as { run: string }).run).toBe("pnpm test --flag");
  });

  it("review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const keyOpen = findingKey("", "CRITICAL", "Missing round-2 guard");
    const keyUnsettled = findingKey("src/a.ts:1", "CRITICAL", "Possible race in lock");
    const keyRejected = findingKey("src/a.ts:1", "CRITICAL", "Suspected missing import");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        status: "DONE",
        at: "2026-12-16T10:05:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "P1-1",
            key: keyRejected,
            severity: "CRITICAL",
            location: "src/a.ts:1",
            title: "Suspected missing import",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        status: "DONE",
        at: "2026-12-16T10:15:00Z",
        attempt: 2,
        round: 2,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "P2-1",
            key: keyOpen,
            severity: "CRITICAL",
            location: "",
            title: "Missing round-2 guard",
            confidence: "likely",
            confidenceMarked: true,
          },
          {
            id: "P2-2",
            key: keyUnsettled,
            severity: "CRITICAL",
            location: "src/a.ts:1",
            title: "Possible race in lock",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "P1-1",
            key: keyRejected,
            severity: "CRITICAL",
            location: "src/a.ts:1",
            title: "Suspected missing import",
            confidence: "possible",
            confidenceMarked: true,
            prior: "P1-1",
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "plan",
        at: "2026-12-16T10:16:00Z",
        id: "P2-2",
        key: keyUnsettled,
        step: "plan-review",
        round: 2,
        attempt: 1,
        result: "unsettled",
        basis: "read",
        why: "requires runtime stress test",
        evidence: { run: "", files: ["src/a.ts"] },
        sha,
      },
      {
        type: "finding-check",
        workflow: "plan",
        at: "2026-12-16T10:17:00Z",
        id: "P1-1",
        key: keyRejected,
        step: "plan-review",
        round: 2,
        attempt: 1,
        result: "rejected",
        basis: "read",
        why: "import already exists at line 1",
        evidence: { run: "", files: ["src/a.ts"] },
        sha,
      },
    ]);

    const artifactRel = "docs/plans/202612/logs/1237-test/plan-review-open.md";
    const res = await runReview(
      [
        "open",
        `--file=${statusFile}`,
        "--workflow=plan",
        "--step=plan-review",
        "--round=2",
        `--artifact=${artifactRel}`,
      ],
      dir,
    );
    expect(res.code, res.err).toBe(0);
    const artifact = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
    expect(artifact).not.toContain("## Changes Since Round 1");
    expect(artifact).toContain("## Open Findings");
    expect(artifact).toContain("P2-1");
    expect(artifact).toContain("P2-2");
    expect(artifact).toMatch(/unsettled/i);
    expect(artifact).toContain("## Rejected Findings");
    expect(artifact).toContain("P1-1");
    expect(artifact).toContain("import already exists at line 1");
  });

  it("review open for plan-review round 2 uses latestStepSnapshot and does not resurrect fixed round-1 findings", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const keyFixed = findingKey("", "CRITICAL", "Fixed round-1 finding");
    const keyStillOpen = findingKey("", "CRITICAL", "Remaining round-2 finding");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        status: "DONE",
        at: "2026-12-16T10:05:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "P1-1",
            key: keyFixed,
            severity: "CRITICAL",
            location: "",
            title: "Fixed round-1 finding",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        status: "DONE",
        at: "2026-12-16T10:15:00Z",
        attempt: 2,
        round: 2,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "P2-1",
            key: keyStillOpen,
            severity: "CRITICAL",
            location: "",
            title: "Remaining round-2 finding",
            confidence: "likely",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const artifactRel = "docs/plans/202612/logs/1237-test/plan-review-r2-open.md";
    const res = await runReview(
      [
        "open",
        `--file=${statusFile}`,
        "--workflow=plan",
        "--step=plan-review",
        "--round=2",
        `--artifact=${artifactRel}`,
      ],
      dir,
    );
    expect(res.code, res.err).toBe(0);
    const findings = res.json?.findings as Array<{ id: string }>;
    expect(findings.map((f) => f.id)).toEqual(["P2-1"]);
    const needsVal = res.json?.needsValidation as Array<{ id: string }>;
    expect(needsVal).toEqual([]);
    const artifact = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
    expect(artifact).toContain("P2-1");
    expect(artifact).not.toContain("P1-1");
    expect(artifact).not.toContain("Fixed round-1 finding");
  });

  it("review open for design-review handles findings with omitted location and exposes needsValidation items", async () => {
    const { dir, sha, statusFile } = initTempRepo(5);
    const keyNeed = findingKey("", "CRITICAL", "Unverified design assumption");
    const keyRejected = findingKey("", "CRITICAL", "Disproved design concern");
    const keyOpt = findingKey("", "OPTIONAL", "Optional design polish");
    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "design", at: "2026-12-16T10:00:00Z" },
      {
        type: "step-done",
        workflow: "design",
        step: "design-review",
        status: "DONE",
        at: "2026-12-16T10:05:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "D1-1",
            key: keyNeed,
            severity: "CRITICAL",
            location: "",
            title: "Unverified design assumption",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "D1-2",
            key: keyRejected,
            severity: "CRITICAL",
            location: "",
            title: "Disproved design concern",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "D1-3",
            key: keyOpt,
            severity: "OPTIONAL",
            location: "",
            title: "Optional design polish",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "design",
        at: "2026-12-16T10:06:00Z",
        id: "D1-2",
        key: keyRejected,
        step: "design-review",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "read",
        why: "covered by existing API contract",
        evidence: { run: "", files: ["src/a.ts"] },
        sha,
      },
    ]);

    const artifactRel = "docs/plans/202612/logs/1237-test/design-review-open.md";
    const res = await runReview(
      [
        "open",
        `--file=${statusFile}`,
        "--workflow=design",
        "--step=design-review",
        `--artifact=${artifactRel}`,
      ],
      dir,
    );
    expect(res.code, res.err).toBe(0);
    const needsVal = res.json?.needsValidation as Array<{ id: string }>;
    expect(needsVal.map((f) => f.id)).toEqual(["D1-1"]);
    const rejected = res.json?.rejected as Array<{ id: string; why?: string }>;
    expect(rejected.map((f) => f.id)).toEqual(["D1-2"]);

    const artifact = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
    expect(artifact).not.toContain("``");
    expect(artifact).toContain("D1-1");
    expect(artifact).toContain("## Rejected Findings");
    expect(artifact).toContain("D1-2");
    expect(artifact).toContain("covered by existing API contract");
  });

  it("review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const planKey = findingKey("", "CRITICAL", "Plan attempt-2 finding");
    const designKey = findingKey("", "CRITICAL", "Design finding without location");

    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        status: "DONE",
        at: "2026-12-16T10:05:00Z",
        attempt: 1,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "P1-1",
            key: findingKey("", "CRITICAL", "Earlier attempt-1 finding"),
            severity: "CRITICAL",
            location: "",
            title: "Earlier attempt-1 finding",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        status: "DONE",
        at: "2026-12-16T10:10:00Z",
        attempt: 2,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "P2-1",
            key: planKey,
            severity: "CRITICAL",
            location: "",
            title: "Plan attempt-2 finding",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const planCheck = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--workflow=plan",
        "--step=plan-review",
        "--round=2",
        "--attempt=1",
        "--id=P2-1",
        `--key=${planKey}`,
        "--result=confirmed",
        "--basis=read",
        "--why=confirmed against codebase",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(planCheck.code, planCheck.err).toBe(0);
    const planChecks = readStatus(statusFile).filter((r) => r.type === "finding-check");
    expect(planChecks.map((r) => r.id)).toContain("P2-1");

    const designStatus = path.join(dir, "docs/plans/202612/logs/1237-test/design-status.jsonl");
    writeStatus(designStatus, [
      { type: "workflow-started", workflow: "design", at: "2026-12-16T11:00:00Z" },
      {
        type: "step-done",
        workflow: "design",
        step: "design-review",
        status: "DONE",
        at: "2026-12-16T11:05:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "D1-1",
            key: designKey,
            severity: "CRITICAL",
            location: "",
            title: "Design finding without location",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const designCheck = await runReview(
      [
        "check",
        `--file=${designStatus}`,
        "--workflow=design",
        "--step=design-review",
        "--round=1",
        "--attempt=1",
        "--id=D1-1",
        `--key=${designKey}`,
        "--result=rejected",
        "--basis=read",
        "--why=disproved by source check",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(designCheck.code, designCheck.err).toBe(0);
    const designChecks = readStatus(designStatus).filter((r) => r.type === "finding-check");
    expect(designChecks.map((r) => r.id)).toContain("D1-1");
  });

  it("review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup", async () => {
    const { dir, sha, statusFile } = initTempRepo(1);
    const key1 = findingKey("src/a.ts:1", "CRITICAL", "Stale rejected critical finding");

    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        status: "DONE",
        at: "2026-12-16T10:05:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "P1-1",
            key: key1,
            severity: "CRITICAL",
            location: "src/a.ts:1",
            title: "Stale rejected critical finding",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
      {
        type: "finding-check",
        workflow: "plan",
        at: "2026-12-16T10:06:00Z",
        id: "P1-1",
        key: key1,
        step: "plan-review",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "read",
        why: "initial check before edit",
        evidence: { run: "", files: ["src/a.ts"] },
        sha,
      },
    ]);

    // Edit src/a.ts so the round-1 rejected check becomes stale.
    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 2;\n");

    const openRes = await runReview(
      ["open", `--file=${statusFile}`, "--workflow=plan", "--step=plan-review", "--round=1"],
      dir,
    );
    expect(openRes.code, openRes.err).toBe(0);
    expect(openRes.json?.needsValidation).toEqual([]);
    const findings = openRes.json?.findings as Array<{
      id: string;
      overBudget?: boolean;
      unsettled?: boolean;
    }>;
    expect(findings).toHaveLength(1);
    expect(findings[0]).toMatchObject({ id: "P1-1", overBudget: true, unsettled: true });
    const unsettledHigh = openRes.json?.unsettledHigh as Array<{ id: string }>;
    expect(unsettledHigh.map((f) => f.id)).toEqual(["P1-1"]);

    // review check agrees that the round-1 budget is spent (exit 25).
    const checkRes = await runReview(
      [
        "check",
        `--file=${statusFile}`,
        "--workflow=plan",
        "--step=plan-review",
        "--round=1",
        "--attempt=1",
        "--id=P1-1",
        `--key=${key1}`,
        "--result=rejected",
        "--basis=read",
        "--why=re-check after edit",
        "--evidence-file=src/a.ts",
      ],
      dir,
    );
    expect(checkRes.code, checkRes.err).toBe(EXIT_BUDGET_SPENT);
  });

  it("review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages", async () => {
    const { dir, statusFile } = initTempRepo(5);
    const envSecret = "super-secret-env-val-987654";
    const urlPass = "pwsecret123";
    const storedKey = findingKey("src/a.ts:1", "CRITICAL", `Stored finding leaking ${envSecret}`);

    writeStatus(statusFile, [
      { type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" },
      {
        type: "step-done",
        workflow: "plan",
        step: "plan-review",
        status: "DONE",
        at: "2026-12-16T10:05:00Z",
        attempt: 1,
        round: 1,
        verdict: "CONCERNS",
        reviewFindings: [
          {
            id: "P1-1",
            key: storedKey,
            severity: "CRITICAL",
            location: "src/a.ts:1",
            title: `Stored finding leaking ${envSecret}`,
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    vi.stubEnv("BKIT_TEST_REVIEW_TOKEN", envSecret);
    try {
      const res = await runReview(
        [
          "check",
          `--file=${statusFile}`,
          "--workflow=plan",
          "--step=plan-review",
          "--round=1",
          "--attempt=1",
          "--id=P1-1",
          `--key=src/a.ts:1|CRITICAL|wrong-${envSecret}-https://user:${urlPass}@example.com`,
          "--result=confirmed",
          "--basis=read",
          "--why=mismatch check",
          "--evidence-file=src/a.ts",
        ],
        dir,
      );
      expect(res.code, res.err).toBe(EXIT_KEY_MISMATCH);
      expect(res.err).not.toContain(envSecret);
      expect(res.err).not.toContain(urlPass);
      expect(res.err).toContain("<BKIT_TEST_REVIEW_TOKEN>");
      expect(res.err).toContain("<redacted>");
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
