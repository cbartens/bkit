import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { tierTimeouts } from "../../../../../vitest.timeout-budget";
import { requireTsx } from "../../../../../vitest.tsx-bin";
import { findingKey } from "./review-findings";

const BUDGET = tierTimeouts(true);
const CLI = path.resolve(".bkit/core/engine/cli.ts");
const LOG_DIR = "docs/plans/202612/logs/1237-review-int";
const STATUS = `${LOG_DIR}/status.jsonl`;

let cwd: string;
let env: NodeJS.ProcessEnv;

function git(...args: string[]): string {
  const res = spawnSync("git", args, { cwd, env, encoding: "utf-8" });
  if (res.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
  return res.stdout.trim();
}

function write(rel: string, body: string): void {
  const abs = path.join(cwd, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, body);
}

function writeStatusRows(rows: object[]): void {
  write(STATUS, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
}

function readStatusRows(): Array<Record<string, unknown>> {
  return fs
    .readFileSync(path.join(cwd, STATUS), "utf-8")
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Record<string, unknown>);
}

function bkit(...args: string[]) {
  const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
    cwd,
    env,
    encoding: "utf-8",
    timeout: BUDGET.testTimeout,
  });
  const text = res.stdout.trim();
  const json = text ? (JSON.parse(text) as Record<string, unknown>) : undefined;
  return { status: res.status, stdout: res.stdout, stderr: res.stderr, json };
}

beforeEach(() => {
  cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
  env = {
    ...process.env,
    BKIT_ENGINE_JOURNAL: "off",
    GIT_AUTHOR_NAME: "test",
    GIT_AUTHOR_EMAIL: "test@example.com",
    GIT_COMMITTER_NAME: "test",
    GIT_COMMITTER_EMAIL: "test@example.com",
  };
  git("init", "-q", "-b", "dev");
  git("config", "commit.gpgsign", "false");
  write(
    "package.json",
    JSON.stringify({ bkit: { workflows: { plan: { tasks: { maxPerGroup: 2 } } } } }),
  );
  write("src/a.ts", "export const a = 1;\n");
  write("src/b.ts", "export const b = 2;\n");
  git("add", ".");
  git("commit", "-q", "-m", "base on dev");
  git("update-ref", "refs/remotes/origin/dev", "dev");
  git("checkout", "-q", "-b", "feat/1237-review-int");
});

afterEach(() => {
  fs.rmSync(cwd, { recursive: true, force: true });
});

describe("bkit review CLI integration", () => {
  it("review open prints open findings with status basis and writes artifact", () => {
    const sha = git("rev-parse", "HEAD");
    const key1 = findingKey("src/a.ts:1", "HIGH", "Null dereference");
    const key2 = findingKey("src/b.ts:1", "MEDIUM", "Missing log line");
    writeStatusRows([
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
            title: "Null dereference",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: key2,
            severity: "MEDIUM",
            location: "src/b.ts:1",
            title: "Missing log line",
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
        result: "confirmed",
        basis: "ran",
        why: "reproduced with unit test",
        evidence: { run: "pnpm bkit:test:file src/a.test.ts", files: ["src/a.ts"] },
        sha,
      },
    ]);

    const artifactRel = `${LOG_DIR}/build-review-open.md`;
    const res = bkit(
      "review",
      "open",
      "--step=build-challenge",
      `--file=${STATUS}`,
      `--artifact=${artifactRel}`,
    );
    expect(res.status, res.stderr).toBe(0);
    const findings = res.json?.findings as Array<Record<string, unknown>>;
    expect(findings).toHaveLength(2);
    expect(findings[0]).toMatchObject({ id: "C1-1", status: "confirmed", statusBasis: "check" });

    const artifact = fs.readFileSync(path.join(cwd, artifactRel), "utf-8");
    expect(artifact).toContain("C1-1");
    expect(artifact).toContain("confirmed");
    expect(artifact).toContain("C1-2");
  });

  it("review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base", () => {
    write("src/a.ts", "export const a = 2;\n");
    git("add", "src/a.ts");
    git("commit", "-q", "-m", "round 1 change");
    const r1Sha = git("rev-parse", "HEAD");

    // Touch src/b.ts after round 1 (in working tree/commit) -> makes check referencing src/b.ts stale.
    write("src/b.ts", "export const b = 99;\n");
    git("add", "src/b.ts");
    git("commit", "-q", "-m", "round 1 fix");

    const key1 = findingKey("src/b.ts:1", "HIGH", "Stale rejected finding");
    writeStatusRows([
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: r1Sha,
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/b.ts:1",
            title: "Stale rejected finding",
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
        basis: "read",
        why: "was safe at round 1",
        evidence: { run: "read src/b.ts", files: ["src/b.ts"] },
        sha: r1Sha,
      },
    ]);

    const artifactRel = `${LOG_DIR}/build-review-open-r2.md`;
    const res = bkit(
      "review",
      "open",
      "--step=build-challenge",
      `--file=${STATUS}`,
      "--round=2",
      `--artifact=${artifactRel}`,
    );
    expect(res.status, res.stderr).toBe(0);
    expect(res.json?.widened).toEqual(["src/b.ts"]);
    const artifact = fs.readFileSync(path.join(cwd, artifactRel), "utf-8");
    expect(artifact).toContain("src/b.ts");

    // Unresolved base sha -> falls back to whole-run diff with [bkit-review] warning and exits 0.
    writeStatusRows([
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: "f".repeat(40),
        verdict: "CONCERNS",
        challengeFindings: [
          {
            id: "C1-1",
            key: key1,
            severity: "HIGH",
            location: "src/b.ts:1",
            title: "Stale rejected finding",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);
    const fallback = bkit(
      "review",
      "open",
      "--step=build-challenge",
      `--file=${STATUS}`,
      "--round=2",
      `--artifact=${LOG_DIR}/build-review-open-fallback.md`,
    );
    expect(fallback.status, fallback.stderr).toBe(0);
    expect(fallback.stderr).toContain("[bkit-review]");
  });

  /** Commit `files` on `dev`, move `origin/dev` there, and merge it into the feature branch. */
  function devCommitThenMerge(files: Record<string, string>, resolve?: Record<string, string>) {
    git("checkout", "-q", "dev");
    for (const [rel, body] of Object.entries(files)) write(rel, body);
    git("add", ".");
    git("commit", "-q", "-m", "dev work");
    git("update-ref", "refs/remotes/origin/dev", "dev");
    git("checkout", "-q", "feat/1237-review-int");
    const merged = spawnSync("git", ["merge", "-q", "--no-edit", "origin/dev"], {
      cwd,
      env,
      encoding: "utf-8",
    });
    if (resolve === undefined) {
      if (merged.status !== 0) throw new Error(`merge failed: ${merged.stderr}`);
      return;
    }
    for (const [rel, body] of Object.entries(resolve)) write(rel, body);
    git("add", ".");
    git("commit", "-q", "--no-edit");
  }

  function roundTwoArtifact(r1Sha: string, extraRows: object[] = []): string {
    writeStatusRows([
      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
      {
        type: "step-done",
        workflow: "build",
        step: "build-challenge",
        status: "DONE",
        at: "2026-12-14T10:05:00Z",
        round: 1,
        attempt: 1,
        parentSha: r1Sha,
        verdict: "CONCERNS",
        challengeFindings: [],
      },
      ...extraRows,
    ]);
    const artifactRel = `${LOG_DIR}/build-review-open-r2.md`;
    const res = bkit(
      "review",
      "open",
      "--step=build-challenge",
      `--file=${STATUS}`,
      "--round=2",
      `--artifact=${artifactRel}`,
    );
    expect(res.status, res.stderr).toBe(0);
    return fs.readFileSync(path.join(cwd, artifactRel), "utf-8");
  }

  it("round-2 scope leaves out a file only a dev merge changed", () => {
    write("src/a.ts", "export const a = 2;\n");
    git("add", "src/a.ts");
    git("commit", "-q", "-m", "round 1 change");
    const r1Sha = git("rev-parse", "HEAD");
    devCommitThenMerge({ "src/devonly.ts": "export const devOnly = 1;\n" });
    write("src/b.ts", "export const b = 3;\n");
    git("add", "src/b.ts");
    git("commit", "-q", "-m", "round 2 fix");

    const key = findingKey("src/devonly.ts:1", "HIGH", "Dev-only finding");
    const artifact = roundTwoArtifact(r1Sha, [
      {
        type: "finding-check",
        workflow: "build",
        at: "2026-12-14T10:06:00Z",
        id: "C1-1",
        key,
        step: "build-challenge",
        round: 1,
        attempt: 1,
        result: "rejected",
        basis: "read",
        why: "not the feature's file",
        evidence: { run: "read src/devonly.ts", files: ["src/devonly.ts"] },
        sha: r1Sha,
      },
    ]);
    expect(artifact).toContain("+export const b = 3;");
    expect(artifact).toContain("- `src/devonly.ts`");
    expect(artifact).not.toContain("diff --git a/src/devonly.ts");
    expect(artifact).not.toContain("+export const devOnly = 1;");
  });

  it("round-2 scope keeps a feature change to a file dev also changed", () => {
    write("src/a.ts", "export const a = 2;\n");
    git("add", "src/a.ts");
    git("commit", "-q", "-m", "round 1 change");
    const r1Sha = git("rev-parse", "HEAD");
    devCommitThenMerge({ "src/b.ts": "export const b = 2;\nexport const devB = 3;\n" });
    write("src/b.ts", "export const b = 42;\nexport const devB = 3;\n");
    git("add", "src/b.ts");
    git("commit", "-q", "-m", "round 2 fix");

    const artifact = roundTwoArtifact(r1Sha);
    expect(artifact).toContain("diff --git a/src/b.ts");
    expect(artifact).toContain("+export const b = 42;");
    expect(artifact).not.toContain("+export const devB = 3;");
  });

  it("round-2 scope keeps a file a merge commit resolved", () => {
    write("src/a.ts", "export const a = 10;\n");
    git("add", "src/a.ts");
    git("commit", "-q", "-m", "round 1 change");
    const r1Sha = git("rev-parse", "HEAD");
    devCommitThenMerge(
      { "src/a.ts": "export const a = 20;\n" },
      { "src/a.ts": "export const a = 30;\n" },
    );

    const artifact = roundTwoArtifact(r1Sha);
    expect(artifact).toContain("diff --git a/src/a.ts");
    expect(artifact).toContain("+export const a = 30;");
  });

  it("review check records finding-check row with scrubbed capped why and normalised evidence files", () => {
    const sha = git("rev-parse", "HEAD");
    const key1 = findingKey("src/a.ts:1", "HIGH", "Leak check");
    writeStatusRows([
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
            title: "Leak check",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const res = bkit(
      "review",
      "check",
      `--file=${STATUS}`,
      "--step=build-challenge",
      "--round=1",
      "--attempt=1",
      "--id=C1-1",
      `--key=${key1}`,
      "--result=rejected",
      "--basis=read",
      `--why=key AKIAIOSFODNN7EXAMPLE ${"z".repeat(600)}`,
      `--run=https://user:secretpass@example.com/api ${"r".repeat(600)}`,
      "--evidence-file=./src/a.ts:1",
    );
    expect(res.status, res.stderr).toBe(0);

    const rows = readStatusRows();
    const row = rows.at(-1) as Record<string, unknown>;
    expect(row.type).toBe("finding-check");
    expect(row.id).toBe("C1-1");
    expect(row.key).toBe(key1);
    expect(String(row.why)).not.toContain("AKIAIOSFODNN7EXAMPLE");
    expect(String(row.why).length).toBeLessThanOrEqual(500);
    const evidence = row.evidence as { run: string; files: string[] };
    expect(evidence.run).not.toContain("secretpass");
    expect(evidence.run.length).toBeLessThanOrEqual(500);
    expect(evidence.files).toEqual(["src/a.ts"]);
  });

  it("review check replays identical retry with replayed true and refuses different result for checked finding", () => {
    const sha = git("rev-parse", "HEAD");
    const key1 = findingKey("src/a.ts:1", "HIGH", "Retry test");
    writeStatusRows([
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
            title: "Retry test",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    const args = [
      "review",
      "check",
      `--file=${STATUS}`,
      "--step=build-challenge",
      "--round=1",
      "--attempt=1",
      "--id=C1-1",
      `--key=${key1}`,
      "--result=confirmed",
      "--basis=ran",
      "--why=reproduced",
      "--run=pnpm bkit:test:file src/a.test.ts",
      "--evidence-file=src/a.ts",
    ];
    const first = bkit(...args);
    expect(first.status, first.stderr).toBe(0);
    expect(first.json?.replayed).toBe(false);
    const countAfterFirst = readStatusRows().length;

    const second = bkit(...args);
    expect(second.status, second.stderr).toBe(0);
    expect(second.json?.replayed).toBe(true);
    expect(readStatusRows()).toHaveLength(countAfterFirst);

    const conflict = bkit(
      "review",
      "check",
      `--file=${STATUS}`,
      "--step=build-challenge",
      "--round=1",
      "--attempt=1",
      "--id=C1-1",
      `--key=${key1}`,
      "--result=rejected",
      "--basis=read",
      "--why=actually fine",
      "--evidence-file=src/a.ts",
    );
    expect(conflict.status).not.toBe(0);
    expect(conflict.stderr).toContain("[bkit-review]");
    expect(readStatusRows()).toHaveLength(countAfterFirst);
  });

  it("review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget", () => {
    const sha = git("rev-parse", "HEAD");
    const key1 = findingKey("src/a.ts:1", "HIGH", "Finding 1");
    const key2 = findingKey("src/a.ts:2", "HIGH", "Finding 2");
    const key3 = findingKey("src/a.ts:3", "HIGH", "Finding 3");
    writeStatusRows([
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
            title: "Finding 1",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-2",
            key: key2,
            severity: "HIGH",
            location: "src/a.ts:2",
            title: "Finding 2",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
          {
            id: "C1-3",
            key: key3,
            severity: "HIGH",
            location: "src/a.ts:3",
            title: "Finding 3",
            goal: "in",
            confidence: "possible",
            confidenceMarked: true,
          },
        ],
      },
    ]);

    // Unknown id
    expect(
      bkit(
        "review",
        "check",
        `--file=${STATUS}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-99",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=x",
        "--evidence-file=src/a.ts",
      ).status,
    ).not.toBe(0);

    // Key mismatch
    expect(
      bkit(
        "review",
        "check",
        `--file=${STATUS}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key2}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=x",
        "--evidence-file=src/a.ts",
      ).status,
    ).not.toBe(0);

    // Out-of-set result
    expect(
      bkit(
        "review",
        "check",
        `--file=${STATUS}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=dismissed",
        "--basis=read",
        "--why=x",
        "--evidence-file=src/a.ts",
      ).status,
    ).not.toBe(0);

    // Rejection without evidence
    expect(
      bkit(
        "review",
        "check",
        `--file=${STATUS}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=rejected",
        "--basis=read",
        "--why=not a bug",
      ).status,
    ).not.toBe(0);

    // Fill budget (maxPerGroup = 2)
    expect(
      bkit(
        "review",
        "check",
        `--file=${STATUS}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-1",
        `--key=${key1}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=first",
        "--evidence-file=src/a.ts",
      ).status,
    ).toBe(0);
    expect(
      bkit(
        "review",
        "check",
        `--file=${STATUS}`,
        "--step=build-challenge",
        "--round=1",
        "--attempt=1",
        "--id=C1-2",
        `--key=${key2}`,
        "--result=confirmed",
        "--basis=ran",
        "--why=second",
        "--evidence-file=src/a.ts",
      ).status,
    ).toBe(0);

    // Third check exceeds budget -> refused
    const third = bkit(
      "review",
      "check",
      `--file=${STATUS}`,
      "--step=build-challenge",
      "--round=1",
      "--attempt=1",
      "--id=C1-3",
      `--key=${key3}`,
      "--result=confirmed",
      "--basis=ran",
      "--why=third",
      "--evidence-file=src/a.ts",
    );
    expect(third.status).not.toBe(0);
    expect(third.stderr).toContain("[bkit-review]");
  });

  it("plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact", () => {
    writeStatusRows([{ type: "workflow-started", workflow: "plan", at: "2026-12-16T10:00:00Z" }]);
    const reportRel = `${LOG_DIR}/plan-review-1.md`;
    const planReport = (items: string[], failures: number) =>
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
        ...items,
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
      reportRel,
      planReport(
        [
          "- **Task 1:** Missing snapshot write. **Confidence:** possible",
          "- **Task 2:** Missing round fallback. **Confidence:** likely",
        ],
        2,
      ),
    );
    const finishR1 = bkit(
      "steps",
      "finish",
      `--file=${STATUS}`,
      "--workflow=plan",
      "--step=plan-review",
      "--attempt=next",
      "--agent=bkit-plan-review-1",
      `--artifact=${reportRel}`,
      "--commit=none",
    );
    expect(finishR1.status, finishR1.stderr).toBe(0);
    const r1Snap = (finishR1.json?.row as Record<string, unknown>)?.reviewFindings as Array<{
      id: string;
      key: string;
    }>;
    expect(r1Snap).toHaveLength(2);

    const checkR1 = bkit(
      "review",
      "check",
      `--file=${STATUS}`,
      "--workflow=plan",
      "--step=plan-review",
      "--round=1",
      "--attempt=1",
      `--id=${r1Snap[0]!.id}`,
      `--key=${r1Snap[0]!.key}`,
      "--result=rejected",
      "--basis=read",
      "--why=snapshot write already planned in Task 2",
      "--evidence-file=src/a.ts",
    );
    expect(checkR1.status, checkR1.stderr).toBe(0);

    // Overwrite round-1 report file with round-2 report citing P1-1.
    write(
      reportRel,
      planReport(
        [
          "- **Task 1:** Missing snapshot write. **Confidence:** possible · **Prior:** P1-1",
          "- **Task 2:** Missing round fallback. **Confidence:** likely",
        ],
        2,
      ),
    );
    const finishR2 = bkit(
      "steps",
      "finish",
      `--file=${STATUS}`,
      "--workflow=plan",
      "--step=plan-review",
      "--attempt=next",
      "--agent=bkit-plan-review-1",
      `--artifact=${reportRel}`,
      "--commit=none",
    );
    expect(finishR2.status, finishR2.stderr).toBe(0);

    const openArtifact = `${LOG_DIR}/plan-review-open.md`;
    const openR2 = bkit(
      "review",
      "open",
      `--file=${STATUS}`,
      "--workflow=plan",
      "--step=plan-review",
      "--round=2",
      `--artifact=${openArtifact}`,
    );
    expect(openR2.status, openR2.stderr).toBe(0);

    const rows = readStatusRows().filter((r) => r.type === "step-done");
    expect(rows).toHaveLength(2);
    expect((rows[0]?.reviewFindings as Array<{ id: string }>).map((f) => f.id)).toEqual([
      "P1-1",
      "P1-2",
    ]);

    const openText = fs.readFileSync(path.join(cwd, openArtifact), "utf-8");
    expect(openText).toContain("## Rejected Findings");
    expect(openText).toContain("P1-1");
    expect(openText).toContain("snapshot write already planned in Task 2");
    expect(openText).toContain("Missing round fallback");
  });

  it("design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact", () => {
    writeStatusRows([{ type: "workflow-started", workflow: "design", at: "2026-12-16T11:00:00Z" }]);
    const reportRel = `${LOG_DIR}/design-review-1.md`;
    const spikeRel = `${LOG_DIR}/design-spike.md`;
    write(spikeRel, "# Design Spike\n\nConfirmed API supports optional location.\n");
    write(
      reportRel,
      [
        "Verdict: CONCERNS",
        "Spike: true",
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
        "Spike run.",
        "## Unknowns & Blockers",
        "None.",
        "## Verdict Reasoning",
        "One possible critical item.",
        "## CRITICAL",
        "",
        "- **Optional location:** Snapshot reader may reject empty location. **Confidence:** possible",
        "",
        "## OPTIONAL",
        "None.",
        "## OUT OF SCOPE",
        "None.",
      ].join("\n"),
    );

    const finishRes = bkit(
      "steps",
      "finish",
      `--file=${STATUS}`,
      "--workflow=design",
      "--step=design-review",
      "--attempt=1",
      "--agent=bkit-design-review-1",
      `--artifact=${reportRel}`,
      "--commit=none",
    );
    expect(finishRes.status, finishRes.stderr).toBe(0);
    const snap = (finishRes.json?.row as Record<string, unknown>)?.reviewFindings as Array<{
      id: string;
      key: string;
    }>;
    expect(snap).toHaveLength(1);

    const checkRes = bkit(
      "review",
      "check",
      `--file=${STATUS}`,
      "--workflow=design",
      "--step=design-review",
      "--round=1",
      "--attempt=1",
      `--id=${snap[0]!.id}`,
      `--key=${snap[0]!.key}`,
      "--result=rejected",
      "--basis=ran",
      "--why=spike proved snapshot reader accepts omitted location",
      `--evidence-file=${spikeRel}`,
    );
    expect(checkRes.status, checkRes.stderr).toBe(0);

    const openArtifact = `${LOG_DIR}/design-review-open.md`;
    const openRes = bkit(
      "review",
      "open",
      `--file=${STATUS}`,
      "--workflow=design",
      "--step=design-review",
      `--artifact=${openArtifact}`,
    );
    expect(openRes.status, openRes.stderr).toBe(0);

    const openText = fs.readFileSync(path.join(cwd, openArtifact), "utf-8");
    expect(openText).toContain("## Rejected Findings");
    expect(openText).toContain("D1-1");
    expect(openText).toContain("spike proved snapshot reader accepts omitted location");
    expect(openText).not.toContain("``");
  });
});
