// workflows-close.test.ts — `bkit workflows fail` and `close`, the ship flush included; the other
// verbs are in workflows.test.ts.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { DatabaseSync } from "node:sqlite";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { localLimit } from "../../../../../vitest.timeout-budget";
import { gatePackage, useGateRunner } from "../../../../../vitest.gate-fixture";

import { contractUnits, deriveContract } from "../../checks/status-holes";
import { foldFrom, validate } from "../../ledgers/telemetry";
import { substituteWorkflow } from "../../render/trackers";
import { chatFingerprint, restateOutcome } from "./run-facts";
import {
  dirs,
  FID,
  M,
  REL,
  git,
  repo,
  write,
  jsonl,
  rows,
  rebaseInProgress,
  statusOf,
  restoreEnvironment,
  outsideCopy,
  run,
  wf,
  launchedBy,
  ghStub,
  leftBranch,
  DEV_ONLY_HOOK,
  withGhOnPath,
  ghScript,
} from "../../../../../vitest.workflows-fixture";

useGateRunner();

// Real git repos and worktrees per test; a busy machine needs more than the default 5s.
vi.setConfig({ testTimeout: localLimit(30_000) });

/** A hook run as `removeWorktree` is entered, before it removes anything. */
const removing = vi.hoisted(() => ({ onEnter: null as null | (() => void) }));
vi.mock("./worktrees", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./worktrees")>();
  return {
    ...actual,
    removeWorktree: (...args: Parameters<typeof actual.removeWorktree>) => {
      removing.onEnter?.();
      return actual.removeWorktree(...args);
    },
  };
});
/** Makes the completeness checker throw when a test sets a flag; otherwise the real one. */
const holes = vi.hoisted(() => ({ throwCheck: false, throwRead: false, unserialisable: false }));
vi.mock("../../checks/status-holes", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../checks/status-holes")>();
  return {
    ...actual,
    check: (...args: Parameters<typeof actual.check>) => {
      if (holes.throwCheck) throw new Error("forced checker failure");
      // A verdict the row write cannot serialise: the write throws, the check does not.
      if (holes.unserialisable) return { ...actual.check(...args), extra: 1n };
      return actual.check(...args);
    },
    readCompleteness: (...args: Parameters<typeof actual.readCompleteness>) => {
      if (holes.throwRead) throw new Error("forced checker failure");
      return actual.readCompleteness(...args);
    },
  };
});
/** Makes posting a verb's comment throw when a test sets the flag; otherwise the real one. */
const commenting = vi.hoisted(() => ({ throwPost: false }));
vi.mock("./tracker", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./tracker")>();
  return {
    ...actual,
    postForVerb: (...args: Parameters<typeof actual.postForVerb>) => {
      if (commenting.throwPost) return Promise.reject(new Error("forced comment failure"));
      return actual.postForVerb(...args);
    },
  };
});
afterEach(() => {
  commenting.throwPost = false;
  removing.onEnter = null;
  holes.throwCheck = false;
  holes.throwRead = false;
  holes.unserialisable = false;
});

const WORKFLOWS_DIR = path.resolve(__dirname, "../../../workflows");

describe("bkit workflows fail", () => {
  it("workflows fail adds next:debug only when --next-step targets /bkit-debug", async () => {
    const cwd = repo();
    for (const workflow of ["design", "plan", "build", "debug", "ship"]) {
      for (const [target, expected] of [
        [[], ["next:ship", "bkit:failed"]],
        [["--next-step="], ["next:ship", "bkit:failed"]],
        [["--next-step=/bkit-build 12"], ["next:ship", "bkit:failed"]],
        [["--next-step=/bkit-debugger 12"], ["next:ship", "bkit:failed"]],
        [["--next-step=/bkit-debug-more 12"], ["next:ship", "bkit:failed"]],
        [["--next-step=/bkit-debug"], ["bkit:failed", "next:debug"]],
        [["--next-step=/bkit-debug 12"], ["bkit:failed", "next:debug"]],
      ] as const) {
        const result = await run(
          cwd,
          wf(
            "fail",
            workflow,
            `--label=bkit:${workflow}`,
            "--label=bkit:auto",
            "--label=customer",
            "--label=next:ship",
            ...target,
          ),
        );
        expect(result.code, `${workflow} ${target.join(" ")}`).toBe(0);
        expect(result.json.labels, `${workflow} ${target.join(" ")}`).toEqual([
          `bkit:${workflow}`,
          "bkit:auto",
          "customer",
          ...expected,
        ]);
      }
    }
    // A run that took its lock and fails for a non-debug reason still clears the queue label.
    const started = await run(cwd, wf("start", "build"));
    const locked = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--label=bkit:build",
        "--label=next:ship",
      ),
    );
    expect(locked.code, locked.err).toBe(0);
    expect(locked.json.labels).toEqual(["bkit:build", "bkit:failed"]);
  });

  it("workflows fail before the lock keeps the waiting next label", async () => {
    const result = await run(
      repo(),
      wf("fail", "build", "--label=bkit:plan", "--label=next:build"),
    );
    expect(result.code, result.err).toBe(0);
    expect(result.json.labels).toEqual(["bkit:plan", "next:build", "bkit:failed"]);
    expect(result.json.add).toEqual(["bkit:failed"]);
  });

  it("workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI", async () => {
    const result = await mergedQueueFailure(["customer", "bkit:ship", "bkit:auto", "next:ship"]);
    expect(result.code, result.err).toBe(0);
    expect(result.json.prState).toBe("MERGED");
    expect(result.json.labels).toEqual([
      "customer",
      "bkit:auto",
      "bkit:merged",
      "bkit:failed",
      "next:debug",
    ]);
  });

  it("merged ship failure preserves label order while replacing stale next labels", async () => {
    const result = await mergedQueueFailure([
      "first",
      "bkit:failed",
      "bkit:auto",
      "bkit:merged",
      "next:plan",
      "last",
    ]);
    expect(result.code, result.err).toBe(0);
    expect(result.json.labels).toEqual([
      "first",
      "bkit:auto",
      "bkit:merged",
      "last",
      "bkit:failed",
      "next:debug",
    ]);
    expect(result.json.add).toEqual(["next:debug"]);
  });
  it("writes workflow-failed, releases its lock, and reports no handover", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const r = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, `--token=${started.json.lock.token}`),
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      rebaseAborted: false,
      sentinels: [],
      handoverNeeded: false,
      lock: { existed: true, released: true, heldBy: null },
    });
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
    });
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  it("writes no row when status.jsonl does not exist", async () => {
    const cwd = repo();
    const r = await run(cwd, wf("fail", "design", `--month=${M}`, "--token=t"));
    expect(r.code).toBe(0);
    expect(r.json.row).toBeNull();
    expect(fs.existsSync(statusOf(cwd))).toBe(false);
  });

  it("leaves a lock it never got in place (the Step 1 refusal path)", async () => {
    const cwd = repo();
    write(cwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design 12-export-csv abc\n");
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=not-abc"));
    expect(r.code).toBe(0);
    expect(r.json.lock).toMatchObject({ existed: true, released: false });
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
  });

  it("aborts a rebase only when one is in progress", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", "other");
    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");
    git(cwd, "checkout", "-q", "dev");
    write(cwd, "a.txt", "ours\n");
    git(cwd, "commit", "-qam", "ours");
    git(cwd, "rebase", "other");
    const gitDir = git(cwd, "rev-parse", "--absolute-git-dir");
    expect(rebaseInProgress(gitDir)).toBe(true);
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.json.rebaseAborted).toBe(true);
    expect(fs.existsSync(path.join(gitDir, "rebase-merge"))).toBe(false);
    expect(
      (await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"))).json.rebaseAborted,
    ).toBe(false);
  });

  it("failState aborts an in-progress rebase in a registered linked worktree outside .worktrees", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
    write(cwd, "a.txt", "ours\n");
    git(cwd, "commit", "-qam", "ours");
    git(cwd, "checkout", "-q", "dev");
    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");
    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
    dirs.push(parent);
    const wt = path.join(parent, FID);
    git(cwd, "worktree", "add", "-q", wt, `feat/${FID}`);
    git(wt, "rebase", "dev");
    const wtGitDir = git(wt, "rev-parse", "--absolute-git-dir");
    expect(rebaseInProgress(wtGitDir)).toBe(true);
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.code).toBe(0);
    expect(r.json.rebaseAborted).toBe(true);
    expect(rebaseInProgress(wtGitDir)).toBe(false);
  });

  it("failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "design", at: "2026-10-01T00:00:00Z" }]),
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "seed status on dev");

    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
    dirs.push(parent);
    const wt = path.join(parent, FID);
    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "design", at: "2026-10-01T00:00:00Z" },
        { type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" },
      ]),
    );

    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.code, r.err).toBe(0);
    expect(r.json.row).toMatchObject({ type: "workflow-failed", workflow: "build" });

    const wtRows = rows(path.join(wt, REL, "status.jsonl"));
    expect(wtRows).toContainEqual(
      expect.objectContaining({ type: "workflow-failed", workflow: "build" }),
    );
    const mainRows = rows(path.join(cwd, REL, "status.jsonl"));
    expect(mainRows.some((row) => row.type === "workflow-failed")).toBe(false);
    expect(git(cwd, "status", "--porcelain")).toBe("");
  });

  it("failState does not abort a rebase in an unrelated repository at a stale worktree path", async () => {
    const cwd = repo();
    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-stale-")));
    dirs.push(parent);
    const stale = path.join(parent, FID);
    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, stale);
    fs.rmSync(stale, { recursive: true, force: true });

    fs.mkdirSync(stale, { recursive: true });
    git(stale, "init", "-q", "-b", "main");
    write(stale, "x.txt", "base\n");
    git(stale, "add", "x.txt");
    git(stale, "commit", "-qm", "base");
    git(stale, "checkout", "-q", "-b", "other");
    write(stale, "x.txt", "ours\n");
    git(stale, "commit", "-qam", "ours");
    git(stale, "checkout", "-q", "main");
    write(stale, "x.txt", "theirs\n");
    git(stale, "commit", "-qam", "theirs");
    git(stale, "checkout", "-q", "other");
    git(stale, "rebase", "main");

    const unrelatedGitDir = git(stale, "rev-parse", "--absolute-git-dir");
    expect(rebaseInProgress(unrelatedGitDir)).toBe(true);

    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.code, r.err).toBe(0);
    expect(r.json.rebaseAborted).toBe(false);
    expect(rebaseInProgress(unrelatedGitDir)).toBe(true);
  });

  it("failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees", async () => {
    const cwd = repo();
    write(cwd, "a.txt", "base\n");
    git(cwd, "add", "a.txt");
    git(cwd, "commit", "-qm", "base");

    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
    dirs.push(parent);
    const wt = path.join(parent, FID);
    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);

    // Commit 1 conflicts with dev; commit 2 adds status.jsonl after it.
    write(wt, "a.txt", "ours\n");
    git(wt, "commit", "-qam", "ours");
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" }]),
    );
    git(wt, "add", "-A");
    git(wt, "commit", "-qm", "start build status");

    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");

    git(wt, "rebase", "dev");
    const wtGitDir = git(wt, "rev-parse", "--absolute-git-dir");
    expect(rebaseInProgress(wtGitDir)).toBe(true);
    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(false);

    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.code, r.err).toBe(0);
    expect(r.json.rebaseAborted).toBe(true);
    expect(rebaseInProgress(wtGitDir)).toBe(false);
    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(true);
    expect(r.json.row).toMatchObject({ type: "workflow-failed", workflow: "build" });

    const wtRows = rows(path.join(wt, REL, "status.jsonl"));
    expect(wtRows).toContainEqual(
      expect.objectContaining({ type: "workflow-failed", workflow: "build" }),
    );
    expect(fs.existsSync(path.join(cwd, REL, "status.jsonl"))).toBe(false);
  });

  it("aborts a merge left in progress (ship Step 4's hand-resolution state)", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", "other");
    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");
    git(cwd, "checkout", "-q", "dev");
    write(cwd, "a.txt", "ours\n");
    git(cwd, "commit", "-qam", "ours");
    git(cwd, "merge", "other");
    const gitDir = git(cwd, "rev-parse", "--absolute-git-dir");
    expect(fs.existsSync(path.join(gitDir, "MERGE_HEAD"))).toBe(true);
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.json.rebaseAborted).toBe(true);
    expect(fs.existsSync(path.join(gitDir, "MERGE_HEAD"))).toBe(false);
    expect(fs.readFileSync(path.join(cwd, "a.txt"), "utf-8")).toBe("ours\n");
  });

  it("the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree", async () => {
    // `git rebase --abort` resets the tree, discarding an uncommitted append to a
    // tracked status.jsonl — so the abort must run before the row is written.
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, jsonl([{ type: "workflow-started", workflow: "build" }]));
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "status");
    git(cwd, "checkout", "-q", "-b", "other");
    write(cwd, "a.txt", "theirs\n");
    git(cwd, "commit", "-qam", "theirs");
    git(cwd, "checkout", "-q", "dev");
    write(cwd, "a.txt", "ours\n");
    git(cwd, "commit", "-qam", "ours");
    git(cwd, "rebase", "other");
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.json.rebaseAborted).toBe(true);
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
    });
  });

  it("clears .rebase-failed inside the worktree it was created in, and says a handover is due", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    write(wt, `${REL}/.rebase-failed`, "");
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
    expect(r.json.sentinels).toEqual([
      { name: ".rebase-failed", path: path.join(wt, REL, ".rebase-failed") },
    ]);
    expect(r.json.handoverNeeded).toBe(true);
    expect(fs.existsSync(path.join(wt, REL, ".rebase-failed"))).toBe(false);
  });

  it("reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict", async () => {
    const cwd = repo();
    const remote = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
    );
    dirs.push(remote);
    git(remote, "init", "-q", "--bare");
    git(cwd, "remote", "set-url", "origin", remote);
    git(cwd, "push", "-q", "origin", "dev");
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    write(wt, "a.txt", "feature\n");
    git(wt, "add", "a.txt");
    git(wt, "commit", "-qm", "feat: edit a.txt");
    write(cwd, "a.txt", "dev\n");
    git(cwd, "add", "a.txt");
    git(cwd, "commit", "-qm", "chore: dev edit a.txt");
    git(cwd, "push", "-q", "origin", "dev");
    const sentinel = `${REL}/.rebase-failed`;
    const sync = await run(wt, [
      "branches",
      "sync",
      "--merge",
      `--fid=${FID}`,
      `--sentinel=${sentinel}`,
    ]);
    expect(sync.code).toBe(24);
    expect(sync.json).toMatchObject({
      outcome: "pending",
      pending: ["a.txt"],
    });
    const r = await run(wt, wf("fail", "ship", `--month=${M}`, "--token=t"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      rebaseAborted: true,
      sentinels: [{ name: ".rebase-failed", path: path.join(wt, sentinel) }],
      handoverNeeded: true,
    });
    expect(sync.json.sentinel).toBe(sentinel);
    expect(fs.existsSync(path.join(wt, sentinel))).toBe(false);
    expect(git(wt, "rev-parse", "-q", "--verify", "MERGE_HEAD")).toBe("");
  });

  it("clears ship's .deferred-blocked in the worktree being shipped", async () => {
    const cwd = repo();
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    write(wt, `${REL}/.deferred-blocked`, "");
    const r = await run(wt, wf("fail", "ship", `--month=${M}`, "--token=t"));
    expect(r.json.sentinels).toEqual([
      { name: ".deferred-blocked", path: path.join(wt, REL, ".deferred-blocked") },
    ]);
    expect(r.json.handoverNeeded).toBe(true);
  });

  it("--max-exceeded says a handover is due without any sentinel", async () => {
    const r = await run(repo(), wf("fail", "build", `--month=${M}`, "--max-exceeded", "--token=t"));
    expect(r.json.handoverNeeded).toBe(true);
  });

  it("without --token changes nothing: the failure came before Step 1 locked", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    write(cwd, `${REL}/.rebase-failed`, "");
    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--max-exceeded"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ row: null, lock: null, sentinels: [], handoverNeeded: false });
    expect(
      rows(statusOf(cwd))
        .filter((x) => x.type !== "session")
        .at(-1),
    ).toMatchObject({
      type: "workflow-started",
    });
    expect(fs.existsSync(started.json.lock.path)).toBe(true);
    expect(fs.existsSync(path.join(cwd, REL, ".rebase-failed"))).toBe(true);
  });

  it("treats empty --fid / --token / --month (placeholders not held yet) as absent", async () => {
    const r = await run(repo(), [
      "workflows",
      "fail",
      "--workflow=build",
      "--fid=",
      "--token=",
      "--month=",
    ]);
    expect(r.code).toBe(0);
    expect(r.json.row).toBeNull();
    expect((await run(repo(), ["workflows", "fail", "--workflow=build", "--token=t"])).code).toBe(
      2,
    );
  });

  it("computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker", async () => {
    const r = await run(repo(), wf("fail", "build", "--label=bkit:build", "--label=bkit:auto"));
    expect(r.json.labels).toEqual(
      expect.arrayContaining(["bkit:build", "bkit:auto", "bkit:failed"]),
    );
    expect(r.json.add).toEqual(["bkit:failed"]);
    expect(r.json.prState).toBeNull();
    expect(r.json.trackerState).toBeNull();
    const again = await run(
      repo(),
      wf("fail", "build", "--label=bkit:build", "--label=bkit:failed"),
    );
    expect(again.json.add).toEqual([]);
  });

  it.each([
    [{ tracker: { default: "linear" } }, "In Review"],
    [{ tracker: { default: "linear", linear: { review: "Code Review" } } }, "Code Review"],
    [{ tracker: { default: "jira" } }, "In Review"],
    [{ tracker: { default: "jira", jira: { review: "QA" } } }, "QA"],
    [{ tracker: { default: "github" } }, null],
  ])("a failed issue under %j moves to review status %j", async (bkit, state) => {
    const cwd = repo();
    write(cwd, "package.json", JSON.stringify({ bkit }));
    const r = await run(cwd, wf("fail", "build", "--label=bkit:build"));
    expect(r.json.trackerState).toBe(state);
  });

  it("rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines", async () => {
    const cwd = repo();
    const secret = "ghp_fakeSecretValue1234567890";
    const before = process.env["BKIT_GH_TOKEN"];
    process.env["BKIT_GH_TOKEN"] = secret;
    try {
      const stderr = Array.from({ length: 30 }, (_, i) => `line ${i + 1} token=${secret}`);
      write(cwd, `${REL}/build-error.md`, `tests failed with ${secret}\n`);
      write(cwd, `${REL}/build-stderr.md`, `${stderr.join("\n")}\n`);
      const r = await run(
        cwd,
        wf(
          "fail",
          "build",
          "--step-number=14",
          "--step-title=Run Tests",
          `--error-file=${REL}/build-error.md`,
          `--stderr-file=${REL}/build-stderr.md`,
        ),
      );
      expect(r.code).toBe(0);
      const errorText = fs.readFileSync(path.join(cwd, `${REL}/build-error.md`), "utf8");
      const stderrText = fs.readFileSync(path.join(cwd, `${REL}/build-stderr.md`), "utf8");
      expect(errorText).not.toContain(secret);
      expect(errorText).toContain("<BKIT_GH_TOKEN>");
      expect(stderrText).not.toContain(secret);
      expect(stderrText).toContain("<BKIT_GH_TOKEN>");
      expect(stderrText.split("\n").filter((l) => l !== "")).toHaveLength(20);
      expect(stderrText).toContain("line 30 ");
      expect(stderrText).not.toContain("line 10 ");
    } finally {
      restoreEnvironment("BKIT_GH_TOKEN", before);
    }
  });

  it("redacts credentials beyond the tracker keys from the error and stderr files", async () => {
    const cwd = repo();
    const token = "svc_fakeTokenValue9876543210";
    const password = "fakePassw0rdValue";
    const before = process.env["BKIT_TEST_SERVICE_TOKEN"];
    process.env["BKIT_TEST_SERVICE_TOKEN"] = token;
    try {
      const body = `migration failed: ${token} at postgres://app:${password}@db/app\n`;
      write(cwd, `${REL}/build-error.md`, body);
      write(cwd, `${REL}/build-stderr.md`, body);
      const r = await run(
        cwd,
        wf(
          "fail",
          "build",
          "--step-number=14",
          "--step-title=Run Tests",
          `--error-file=${REL}/build-error.md`,
          `--stderr-file=${REL}/build-stderr.md`,
        ),
      );
      expect(r.code).toBe(0);
      for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
        const text = fs.readFileSync(path.join(cwd, f), "utf8");
        expect(text, f).not.toContain(token);
        expect(text, f).not.toContain(password);
        expect(text, f).toContain("<BKIT_TEST_SERVICE_TOKEN>");
        expect(text, f).toContain("<redacted>");
      }
    } finally {
      restoreEnvironment("BKIT_TEST_SERVICE_TOKEN", before);
    }
  });

  it("redacts token-shaped values that no environment variable holds from the error and stderr files", async () => {
    const cwd = repo();
    const bearer = ["fakeBearer", "Value", "0123456789abcdef"].join("");
    const pemBody = ["MIIFakeKeyBody", "LineOne0123456789", "LineTwoABCDEFGHIJ"].join("");
    const ghp = ["ghp", "_", "fakeGithubTokenValue", "1234567890"].join("");
    const body = [
      `curl failed: Authorization: Bearer ${bearer}`,
      "-----BEGIN RSA PRIVATE KEY-----",
      pemBody,
      "-----END RSA PRIVATE KEY-----",
      `read from .env: ${ghp}`,
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      expect(text, f).not.toContain(bearer);
      expect(text, f).not.toContain(pemBody);
      expect(text, f).not.toContain(ghp);
      expect(text, f).toContain("<redacted>");
    }
  });

  it("redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes", async () => {
    const cwd = repo();
    const fake = (prefix: string) => [prefix, "fakeTokenValue", "0123456789AB"].join("");
    const values = [
      ["refreshFake", "TokenValue", "0123"].join(""),
      ["idFake", "TokenValue", "4567"].join(""),
      fake("ghu_"),
      fake("ghr_"),
      fake("sk_live_"),
      fake("rk_live_"),
      ["ASIA", "FAKEKEYID0123456"].join(""),
      ["AIza", "FakeGoogleKey0123456789abcdefghij-_"].join(""),
      ["npm_", "FakeNpmToken0123456789abcdefghijklm"].join("") + "n",
    ];
    const body = [
      `oauth failed: refresh_token=${values[0]}&id_token=${values[1]}`,
      ...values.slice(2).map((v) => `read: ${v}`),
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      for (const v of values) expect(text, `${f} ${v.slice(0, 8)}`).not.toContain(v);
      expect(text, f).toContain("refresh_token=<redacted>");
      expect(text, f).toContain("id_token=<redacted>");
    }
  });

  it("redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys", async () => {
    const cwd = repo();
    const values = [
      ["ya29.fakeAccess", "Value0123"].join(""),
      ["1//0gFakeRefresh", "Value4567"].join(""),
      ["eyJfakeId", "Value89AB"].join(""),
    ];
    const body = `oauth: {"access_token":"${values[0]}", "refresh_token" : "${values[1]}","id_token":"${values[2]}"}\n`;
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      for (const v of values) expect(text, f).not.toContain(v);
      expect(text, f).toContain('"access_token":"<redacted>"');
      expect(text, f).toContain('"id_token":"<redacted>"');
    }
  });

  it("keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped", async () => {
    const cwd = repo();
    const body = [
      "TypeError: process.env.npm_package_version is undefined",
      "npm_config_registry=https://registry.npmjs.org/ npm_lifecycle_event=test",
      "region ASIA_PACIFIC_REGION and AKIA_STYLE_NAME",
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
      ),
    );
    expect(r.code).toBe(0);
    expect(fs.readFileSync(path.join(cwd, REL, "build-error.md"), "utf8")).toBe(body);
  });

  it("scrubs the log folder of a linked worktree that sits outside the main checkout", async () => {
    const cwd = repo();
    const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fail-wt-")));
    try {
      const wt = path.join(outside, "wt");
      git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);
      const secret = ["refreshFake", "Worktree", "0123"].join("");
      write(wt, `${REL}/build-error.md`, `oauth failed: refresh_token=${secret}\n`);
      const r = await run(
        wt,
        wf(
          "fail",
          "build",
          `--month=${M}`,
          "--step-number=14",
          "--step-title=Run Tests",
          `--error-file=${path.join(wt, REL, "build-error.md")}`,
        ),
      );
      expect(r.err).not.toContain("log folder");
      expect(r.code).toBe(0);
      const text = fs.readFileSync(path.join(wt, REL, "build-error.md"), "utf8");
      expect(text).not.toContain(secret);
      expect(text).toContain("refresh_token=<redacted>");
    } finally {
      git(cwd, "worktree", "remove", "--force", path.join(outside, "wt"));
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("redacts a private-key body whose BEGIN or END line is missing from the error and stderr files", async () => {
    const cwd = repo();
    const tail = ["MIIFakeTailBody", "LineOne0123456789+/"].join("");
    const tailTwo = ["FakeTailBody", "LineTwoABCDEFGHIJ=="].join("");
    const head = ["MIIFakeHeadBody", "LineOne0123456789"].join("");
    const body = [
      "stderr tail starts mid-key:",
      tail,
      tailTwo,
      "-----END RSA PRIVATE KEY-----",
      "then a key that never ends:",
      "-----BEGIN PRIVATE KEY-----",
      head,
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      expect(text, f).not.toContain(tail);
      expect(text, f).not.toContain(tailTwo);
      expect(text, f).not.toContain(head);
      expect(text, f).toContain("stderr tail starts mid-key:");
      expect(text, f).toContain("then a key that never ends:");
    }
  });

  it("skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure", async () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fail-outside-"));
    try {
      const abs = path.join(outside, "notes.md");
      const secret = ["fakeOutside", "Value", "1234"].join("");
      const original = `kept as is: token=${secret}\n${"x\n".repeat(30)}`;
      fs.writeFileSync(abs, original);
      for (const bad of ["package.json", abs]) {
        const cwd = repo();
        const pkg = `${JSON.stringify({ name: "x", note: secret }, null, 2)}\n${"\n".repeat(25)}`;
        write(cwd, "package.json", pkg);
        const valid = `tests failed: token=${["fakeInside", "Value", "5678"].join("")}\n`;
        write(cwd, `${REL}/build-error.md`, valid);
        const started = await run(cwd, wf("start", "build"));
        const r = await run(
          cwd,
          wf(
            "fail",
            "build",
            `--month=${M}`,
            `--token=${started.json.lock.token}`,
            "--step-number=14",
            "--step-title=Run Tests",
            `--error-file=${REL}/build-error.md`,
            `--stderr-file=${bad}`,
          ),
        );
        expect(r.code, bad).toBe(0);
        expect(r.json.refusedFiles, bad).toEqual([bad]);
        expect(rows(statusOf(cwd)).at(-1), bad).toMatchObject({ type: "workflow-failed" });
        expect(r.json.lock, bad).toMatchObject({ released: true });
        expect(fs.existsSync(path.join(cwd, REL, ".lock")), bad).toBe(false);
        expect(String(r.json.comment), bad).not.toContain(secret);
        expect(fs.readFileSync(path.join(cwd, "package.json"), "utf8"), bad).toBe(pkg);
        expect(fs.readFileSync(path.join(cwd, REL, "build-error.md"), "utf8"), bad).toContain(
          "token=<redacted>",
        );
      }
      expect(fs.readFileSync(abs, "utf8")).toBe(original);
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged", async () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fail-outside-"));
    try {
      const target = path.join(outside, "notes.md");
      const secret = ["fakeOutside", "Value", "1234"].join("");
      const original = `kept as is: token=${secret}\n${"x\n".repeat(30)}`;
      fs.writeFileSync(target, original);
      for (const [flag, name, other, otherName] of [
        ["--error-file", "build-error.md", "--stderr-file", "build-stderr.md"],
        ["--stderr-file", "build-stderr.md", "--error-file", "build-error.md"],
      ]) {
        const cwd = repo();
        write(cwd, `${REL}/${otherName}`, "tests failed\n");
        const link = path.join(cwd, REL, name);
        fs.symlinkSync(target, link);
        const started = await run(cwd, wf("start", "build"));
        const r = await run(
          cwd,
          wf(
            "fail",
            "build",
            `--month=${M}`,
            `--token=${started.json.lock.token}`,
            "--step-number=14",
            "--step-title=Run Tests",
            `${flag}=${REL}/${name}`,
            `${other}=${REL}/${otherName}`,
          ),
        );
        expect(r.code, flag).toBe(0);
        expect(r.json.refusedFiles, flag).toEqual([`${REL}/${name}`]);
        expect(rows(statusOf(cwd)).at(-1), flag).toMatchObject({ type: "workflow-failed" });
        expect(fs.existsSync(path.join(cwd, REL, ".lock")), flag).toBe(false);
        expect(String(r.json.comment), flag).not.toContain(secret);
        expect(fs.readFileSync(target, "utf8"), flag).toBe(original);
        expect(fs.lstatSync(link).isSymbolicLink(), flag).toBe(true);
        expect(fs.readFileSync(path.join(cwd, REL, otherName), "utf8"), flag).toBe(
          "tests failed\n",
        );
      }
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const secret = ["fakeNotes", "Value", "1357"].join("");
    const notes = `token=${secret}\n`;
    write(cwd, `${REL}/notes.md`, notes);
    fs.appendFileSync(
      statusOf(cwd),
      jsonl(Array.from({ length: 25 }, (_, n) => ({ type: "padding", n }))),
    );
    const before = fs.readFileSync(statusOf(cwd), "utf8");
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/notes.md`,
        `--stderr-file=${REL}/status.jsonl`,
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.refusedFiles).toEqual([`${REL}/notes.md`, `${REL}/status.jsonl`]);
    expect(fs.readFileSync(path.join(cwd, REL, "notes.md"), "utf8")).toBe(notes);
    expect(fs.readFileSync(statusOf(cwd), "utf8").startsWith(before)).toBe(true);
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({ type: "workflow-failed" });
    expect(String(r.json.comment)).not.toContain(secret);
  });

  it("skips an error file it cannot rewrite, quotes none of it, and still records the failure", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const secret = ["fakeReadOnly", "Value", "2468"].join("");
    write(cwd, `${REL}/build-error.md`, `tests failed: token=${secret}\n`);
    fs.chmodSync(path.join(cwd, REL, "build-error.md"), 0o444);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.refusedFiles).toEqual([`${REL}/build-error.md`]);
    expect(String(r.json.comment)).not.toContain(secret);
    // Scrubbing leaves "tests failed" in place, so its absence shows the file was never quoted.
    expect(String(r.json.comment)).not.toContain("tests failed");
    expect(String(r.json.comment)).toMatch(
      /^Error: \(error file skipped: cannot be opened for writing \(EACCES\)\)$/m,
    );
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({ type: "workflow-failed" });
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  /** Runs `workflows fail` for a started build with `flags`, and asserts the failure is recorded and the lock released. */
  async function failRecorded(cwd: string, ...flags: string[]) {
    const started = await run(cwd, wf("start", "build"));
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=14",
        "--step-title=Run Tests",
        ...flags,
      ),
    );
    expect(r.code).toBe(0);
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({ type: "workflow-failed" });
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
    return r;
  }

  it("keeps the --error text and says on the Error line that the error file was skipped, and why", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
    const r = await failRecorded(cwd, "--error=gate red", `--error-file=${REL}/build-error.md`);
    expect(String(r.json.comment)).toMatch(
      /^Error: gate red \(error file skipped: does not resolve to a file \(ENOENT\)\)$/m,
    );
  });

  it("skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged", async () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-fail-hardlink-"));
    try {
      const target = path.join(outside, "notes.md");
      const original = `kept as is, line 0\n${Array.from({ length: 40 }, (_, i) => `kept as is, line ${i + 1}\n`).join("")}`;
      fs.writeFileSync(target, original);
      const cwd = repo();
      fs.mkdirSync(path.join(cwd, REL), { recursive: true });
      fs.linkSync(target, path.join(cwd, REL, "build-stderr.md"));
      const r = await failRecorded(cwd, `--stderr-file=${REL}/build-stderr.md`);
      expect(r.json.refusedFiles).toEqual([`${REL}/build-stderr.md`]);
      expect(String(r.json.comment)).not.toContain("kept as is");
      expect(fs.readFileSync(target, "utf8")).toBe(original);
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("skips an error file in the log folder that is a directory", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, REL, "build-error.md"), { recursive: true });
    const r = await failRecorded(cwd, `--error-file=${REL}/build-error.md`);
    expect(r.json.refusedFiles).toEqual([`${REL}/build-error.md`]);
  });

  it("skips a stderr file in the log folder that is a FIFO, without waiting on it", async () => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
    const fifo = path.join(cwd, REL, "build-stderr.md");
    expect(spawnSync("mkfifo", [fifo]).status).toBe(0);
    const r = await failRecorded(cwd, `--stderr-file=${REL}/build-stderr.md`);
    expect(r.json.refusedFiles).toEqual([`${REL}/build-stderr.md`]);
  });

  it.each<[string, (cwd: string) => void]>([
    ["a missing error file", () => undefined],
    [
      "an error file that is a dangling symbolic link",
      (cwd) => fs.symlinkSync(path.join(cwd, "gone.md"), path.join(cwd, REL, "build-error.md")),
    ],
  ])("skips %s, still prints the comment and names it in refusedFiles", async (_name, place) => {
    const cwd = repo();
    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
    place(cwd);
    write(cwd, `${REL}/build-stderr.md`, "tests failed\n");
    const r = await failRecorded(
      cwd,
      `--error-file=${REL}/build-error.md`,
      `--stderr-file=${REL}/build-stderr.md`,
    );
    expect(r.json.refusedFiles).toEqual([`${REL}/build-error.md`]);
    expect(String(r.json.comment)).toContain("tests failed");
  });

  it("scrubs an AWS key ID followed by more letters, digits or an underscore", async () => {
    const cwd = repo();
    const keys = [
      "AKIAIOSFODNN7EXAMPLE_backup",
      "AKIAIOSFODNN7EXAMPLE2X9",
      "ASIAIOSFODNN7EXAMPLEZZ",
      "KEY_AKIAIOSFODNN7EXAMPLE",
      "backup_ASIAIOSFODNN7EXAMPLE",
    ];
    write(cwd, `${REL}/build-error.md`, `${keys.map((k) => `aws key ${k}`).join("\n")}\n`);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
      ),
    );
    expect(r.code).toBe(0);
    const text = fs.readFileSync(path.join(cwd, REL, "build-error.md"), "utf8");
    expect(text).not.toContain("IOSFODNN7EXAMPLE");
    expect(text.match(/<redacted>/g)).toHaveLength(5);
  });

  it("redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files", async () => {
    const cwd = repo();
    const values: Record<string, string> = {
      BKIT_TEST_SERVICE_ROLE_KEY: ["fakeServiceRole", "Value", "98765"].join(""),
      BKIT_TEST_SMTP_PASS: ["fakeSmtp", "Pass", "Value4321"].join(""),
      BKIT_TEST_ALERT_WEBHOOK_URL: `https://hooks.example.test/services/${["T0FAKE", "B0FAKE", "xyz123"].join("/")}`,
    };
    const before = Object.fromEntries(Object.keys(values).map((k) => [k, process.env[k]]));
    for (const [k, v] of Object.entries(values)) process.env[k] = v;
    try {
      const body = `${Object.values(values)
        .map((v) => `failed with ${v}`)
        .join("\n")}\n`;
      write(cwd, `${REL}/build-error.md`, body);
      write(cwd, `${REL}/build-stderr.md`, body);
      const r = await run(
        cwd,
        wf(
          "fail",
          "build",
          "--step-number=14",
          "--step-title=Run Tests",
          `--error-file=${REL}/build-error.md`,
          `--stderr-file=${REL}/build-stderr.md`,
        ),
      );
      expect(r.code).toBe(0);
      for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
        const text = fs.readFileSync(path.join(cwd, f), "utf8");
        for (const [k, v] of Object.entries(values)) {
          expect(text, `${f} ${k}`).not.toContain(v);
          expect(text, `${f} ${k}`).toContain(`<${k}>`);
        }
      }
    } finally {
      for (const [k, v] of Object.entries(before)) restoreEnvironment(k, v);
    }
  });

  it("redacts the password of a URL with an empty user name from the error and stderr files", async () => {
    const cwd = repo();
    const password = ["fakeRedis", "Passw0rd", "Value"].join("");
    const body = `connect failed: redis://:${password}@cache:6379/0\n`;
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      expect(text, f).not.toContain(password);
      expect(text, f).toContain("redis://:<redacted>@cache:6379/0");
    }
  });

  it("redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files", async () => {
    const cwd = repo();
    const dump = ["eyJfakeRuntime", "MintedJwt", "Value.abc123"].join("");
    const jsonDump = ["eyJfakeJson", "BearerJwt", "Value.def456"].join("");
    const body = [
      `AxiosError: Request failed { headers: { Authorization: 'Bearer ${dump}' } }`,
      `{"Authorization":"Bearer ${jsonDump}"}`,
      "",
    ].join("\n");
    write(cwd, `${REL}/build-error.md`, body);
    write(cwd, `${REL}/build-stderr.md`, body);
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--error-file=${REL}/build-error.md`,
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    for (const f of [`${REL}/build-error.md`, `${REL}/build-stderr.md`]) {
      const text = fs.readFileSync(path.join(cwd, f), "utf8");
      expect(text, f).not.toContain(dump);
      expect(text, f).not.toContain(jsonDump);
      expect(text, f).toContain("<redacted>");
    }
  });

  it("writes the stderr file with the checkout path made relative and the home directory as ~", async () => {
    const cwd = repo();
    const home = os.homedir();
    write(
      cwd,
      `${REL}/build-stderr.md`,
      [`Error at ${cwd}/src/a.ts:10`, `    at load (${home}/.cache/tool/index.js:3)`, ""].join(
        "\n",
      ),
    );
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        `--stderr-file=${REL}/build-stderr.md`,
      ),
    );
    expect(r.code).toBe(0);
    const text = fs.readFileSync(path.join(cwd, `${REL}/build-stderr.md`), "utf8");
    expect(text).not.toContain(cwd);
    expect(text).not.toContain(home);
    expect(text).toContain("src/a.ts:10");
    expect(text).toContain("~/.cache/tool/index.js:3");
  });

  it("prints the failure comment from --error-file, naming a lock it could not remove", async () => {
    const cwd = repo();
    write(cwd, `${REL}/build-error.md`, "tests failed: 3\n\n");
    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        "--step-number=14",
        "--step-title=Run Tests",
        "--sub-step=2",
        `--error-file=${REL}/build-error.md`,
      ),
    );
    expect(r.json.comment).toContain("### Workflow Failure");
    expect(r.json.comment).toContain("Step: 14 — Run Tests; Sub-step: 2");
    expect(r.json.comment).toContain("Error: tests failed: 3");
    expect((await run(cwd, wf("fail", "build"))).json.comment).toBeNull();
  });

  it("bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep", async () => {
    const cwd = repo();
    write(cwd, `${REL}/ship-error.md`, "CI is red\n\n");
    const r = await run(
      cwd,
      wf(
        "fail",
        "ship",
        "--step-number=10",
        "--step-title=Merge Gate + Merge PR",
        `--error-file=${REL}/ship-error.md`,
        "--next-step=/bkit-debug 911-ship-failed-merge",
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.nextStep).toBe("/bkit-debug 911-ship-failed-merge");
    expect(r.json.comment).toContain("Next step: `/bkit-debug 911-ship-failed-merge`");
    expect(r.json.comment).toContain("Error: CI is red");
  });

  it("bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const token = `--token=${started.json.lock.token}`;
    const before = fs.readFileSync(statusOf(cwd), "utf-8");
    const bads = [
      "/bkit-debug a\n/bkit-debug b",
      "rm -rf /",
      "bkit-debug x",
      // Each of these could end the comment's code span or start live markdown or HTML.
      "/bkit-debug x` [link](https://example.com) `",
      "/bkit-debug <img src=x>",
      "/bkit-debug ![x](y)",
      "/bkit-debug @someone",
      "/bkit-debug a /bkit-debug b",
      "/bkit-debug a b",
      "/bkit-debug a\u0085b",
      "/bkit-debug  x",
      "/bkit-debug x ",
    ];
    for (const bad of bads) {
      const r = await run(cwd, wf("fail", "build", `--month=${M}`, token, `--next-step=${bad}`));
      expect(r.code).toBe(6);
      expect(r.err).toContain("--next-step must be one /bkit-* command line");
    }
    expect(fs.readFileSync(statusOf(cwd), "utf-8")).toBe(before);
    expect(rows(statusOf(cwd)).some((x) => x.type === "workflow-failed")).toBe(false);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
  });

  it("bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const token = `--token=${started.json.lock.token}`;
    // A usage error raised after the state write: a step number that is not a number.
    const other = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, token, "--step-number=x", "--step-title=Some step"),
    );
    expect(other.code).toBe(2);
    expect(other.err).toContain('--step-number "x" is not a step number');
    const refused = await run(
      cwd,
      wf("fail", "build", `--month=${M}`, token, "--next-step=rm -rf /"),
    );
    expect(refused.err).toContain("--next-step must be one /bkit-* command line");
    expect(refused.code).not.toBe(0);
    expect(refused.code).not.toBe(other.code);
    expect(refused.code).not.toBe(2);
  });

  it("bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit", async () => {
    const cwd = repo();
    const started = await run(cwd, wf("start", "build"));
    const token = `--token=${started.json.lock.token}`;
    const before = fs.readFileSync(statusOf(cwd), "utf-8");
    for (const bad of ["/bkit-debug {FID}", "{NEXT_STEP}"]) {
      const r = await run(cwd, wf("fail", "build", `--month=${M}`, token, `--next-step=${bad}`));
      expect(r.err).toContain("--next-step carries the unsubstituted placeholder");
      expect(r.code).toBe(6);
    }
    expect(fs.readFileSync(statusOf(cwd), "utf-8")).toBe(before);
    expect(rows(statusOf(cwd)).some((x) => x.type === "workflow-failed")).toBe(false);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
  });

  it("bkit workflows fail treats an empty --next-step as absent", async () => {
    const cwd = repo();
    write(cwd, `${REL}/ship-error.md`, "CI is red\n\n");
    const r = await run(
      cwd,
      wf(
        "fail",
        "ship",
        "--step-number=10",
        "--step-title=Merge Gate + Merge PR",
        `--error-file=${REL}/ship-error.md`,
        "--next-step=",
      ),
    );
    expect(r.code).toBe(0);
    expect(r.json.nextStep).toBeNull();
    expect(r.json.comment).not.toContain("Next step:");
  });

  it("a debug run in SOAK mode always needs a handover", async () => {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "debug", at: "2026-07-01T00:00:00Z" },
        { type: "workflow-meta", workflow: "debug", at: "2026-07-01T00:00:01Z", debugMode: "SOAK" },
      ]),
    );
    const r = await run(cwd, wf("fail", "debug", `--month=${M}`, "--token=t"));
    expect(r.json.handoverNeeded).toBe(true);
  });

  it("workflows fail writes cause and step on workflow-failed and appends a failed outcome row", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
    const started = await run(cwd, wf("start", "build"));
    fs.appendFileSync(
      statusOf(cwd),
      `${JSON.stringify({
        type: "step-done",
        workflow: "build",
        step: "build-plan-tests",
        at: new Date().toISOString(),
      })}\n`,
    );
    const head = git(cwd, "rev-parse", "HEAD");

    const r = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=3",
        "--step-title=Verify",
        "--sub-step=build-verify",
        "--error=verify failed",
      ),
    );
    expect(r.code).toBe(0);
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
      parentSha: head,
      cause: "step-error",
      stepNumber: "3",
      stepTitle: "Verify",
      subStep: "build-verify",
      lastStep: "build-plan-tests",
    });

    const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
    expect(fs.existsSync(statsPath)).toBe(true);
    const statsRows = rows(statsPath);
    const outcome = statsRows.at(-1)!;
    expect(outcome).toMatchObject({
      kind: "outcome",
      ending: "failed",
      cause: "step-error",
      failedStep: "build-verify",
      run: { parentSha: head },
      summary: expect.stringMatching(/^\S[^\r\n]*$/),
    });
    expect(validate(outcome)).toEqual({ ok: true });

    const stray = await run(cwd, wf("handover", "build", `--month=${M}`, "--list-stray"));
    expect(stray.code).toBe(0);
    expect(stray.json.modified).not.toContain(".bkit/stats.jsonl");
    expect(stray.json.untracked).not.toContain(".bkit/stats.jsonl");

    // Pre-lock call (without --token) writes neither workflow-failed nor a failed outcome row.
    const preLock = repo();
    write(
      preLock,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" }]),
    );
    const skipped = await run(
      preLock,
      wf("fail", "build", `--month=${M}`, "--step-number=1", "--error=pre-lock error"),
    );
    expect(skipped.code).toBe(0);
    expect(skipped.json.row).toBeNull();
    expect(rows(statusOf(preLock)).some((e) => e.type === "workflow-failed")).toBe(false);
    expect(fs.existsSync(path.join(preLock, ".bkit", "stats.jsonl"))).toBe(false);
  });

  it("workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row", async () => {
    const cwd = repo();
    git(cwd, "checkout", "-q", "-b", `feat/${FID}`);
    const started = await run(cwd, wf("start", "build"));
    expect(started.code).toBe(0);
    const now = Date.now();
    const sAt = (offsetMs: number) => new Date(now + offsetMs).toISOString();
    fs.appendFileSync(
      statusOf(cwd),
      jsonl([
        {
          type: "test-span",
          workflow: "build",
          step: "build-plan-tests",
          at: sAt(65_000),
          startedAt: sAt(5_000),
          endedAt: sAt(65_000),
          lockWaitMs: 10_000,
          testMs: 50_000,
          outcome: "acquired",
          slots: 1,
        },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-tests",
          at: sAt(70_000),
        },
      ]),
    );

    const firstFail = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${started.json.lock.token}`,
        "--step-number=3",
        "--step-title=Verify",
        "--sub-step=build-verify",
        "--error=verify failed",
      ),
    );
    expect(firstFail.code).toBe(0);

    const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
    const firstStats = rows(statsPath);
    expect(firstStats).toHaveLength(1);
    const firstOutcome = firstStats[0]!;
    expect(firstOutcome.time).not.toBeNull();
    expect((firstOutcome.time as { start?: number }).start).toBeTypeOf("number");

    // Retry fails after acquiring a fresh workflow lock and before calling `workflows start`.
    const retryLock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=build",
      `--fid=${FID}`,
    ]);
    expect(retryLock.code).toBe(0);

    const secondFail = await run(
      cwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${retryLock.json.token}`,
        "--step-number=1",
        "--step-title=Setup",
        "--error=setup failed",
      ),
    );
    expect(secondFail.code).toBe(0);

    const secondStatusRow = rows(statusOf(cwd)).at(-1)!;
    expect(secondStatusRow).toMatchObject({
      type: "workflow-failed",
      workflow: "build",
      stepNumber: "1",
      stepTitle: "Setup",
    });
    expect(secondStatusRow.lastStep).toBeUndefined();

    const allStats = rows(statsPath);
    expect(allStats).toHaveLength(2);
    const secondOutcome = allStats[1]!;
    expect(secondOutcome).toMatchObject({
      kind: "outcome",
      ending: "failed",
      time: null,
      testsLock: {
        slots: null,
        heldMinutes: 0,
        waitMinutes: 0,
        giveUps: 0,
      },
    });
    expect(secondOutcome.steps).toBeUndefined();
    expect(validate(secondOutcome)).toEqual({ ok: true });

    const folded = [...foldFrom([statsPath]).state.values()];
    expect(folded).toHaveLength(2);
    expect(folded).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          ending: "failed",
          failedStep: "build-verify",
          time: expect.objectContaining({ start: expect.any(Number) }),
        }),
        expect.objectContaining({
          ending: "failed",
          time: null,
        }),
      ]),
    );
  });

  it("workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo", async () => {
    const outer = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-fail-parent-")));
    dirs.push(outer);
    const cwd = path.join(outer, "repo");
    fs.mkdirSync(cwd, { recursive: true });
    git(cwd, "init", "-q", "-b", "dev");
    git(cwd, "config", "user.email", "t@t");
    git(cwd, "config", "user.name", "t");
    git(cwd, "remote", "add", "origin", "https://github.com/cbartens/bkit.git");
    fs.mkdirSync(path.join(cwd, REL), { recursive: true });
    fs.mkdirSync(path.join(cwd, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".bkit/version"), JSON.stringify({ pinnedVersion: "4.6.3" }));
    fs.writeFileSync(path.join(cwd, "a.txt"), "base\n");
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(gatePackage));
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "base");

    const statusFile = path.join(cwd, REL, "status.jsonl");
    const initialStatus = jsonl([
      { type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" },
    ]);
    fs.writeFileSync(statusFile, initialStatus);
    const sentinel = path.join(cwd, REL, ".rebase-failed");
    fs.writeFileSync(sentinel, "keep\n");

    const r = await run(cwd, [
      "workflows",
      "fail",
      "--workflow=build",
      "--fid=../..",
      `--month=${M}`,
      `--file=${statusFile}`,
      "--token=tok-1",
      "--step-number=1",
      "--error=boom",
    ]);

    expect(r.code).toBe(2);
    expect(fs.existsSync(path.join(outer, ".bkit", "stats.jsonl"))).toBe(false);
    expect(fs.existsSync(path.join(cwd, ".bkit", "stats.jsonl"))).toBe(false);
    expect(fs.existsSync(sentinel)).toBe(true);
    expect(fs.readFileSync(statusFile, "utf-8")).toBe(initialStatus);

    // Pre-lock call without --token also rejects invalid --fid before scrubbing files.
    const preLock = await run(cwd, [
      "workflows",
      "fail",
      "--workflow=build",
      "--fid=../escape",
      `--month=${M}`,
      "--error=boom",
    ]);
    expect(preLock.code).toBe(2);
    expect(fs.existsSync(path.join(outer, ".bkit", "stats.jsonl"))).toBe(false);
  });

  it("workflows fail derives every closed-list cause and validates --cause", async () => {
    const runValid = async (setup: (cwd: string) => void, extraFlags: string[]) => {
      const cwd = repo();
      const started = await run(cwd, wf("start", "build"));
      setup(cwd);
      const r = await run(
        cwd,
        wf("fail", "build", `--month=${M}`, `--token=${started.json.lock.token}`, ...extraFlags),
      );
      const statsPath = path.join(cwd, ".bkit", "stats.jsonl");
      expect(r.code).toBe(0);
      expect(fs.existsSync(statsPath)).toBe(true);
      return { cwd, r, outcome: rows(statsPath).at(-1)! };
    };

    const maxAttempts = await runValid(() => {}, ["--max-exceeded"]);
    expect(maxAttempts.r.json.row).toMatchObject({ cause: "max-attempts" });
    expect(maxAttempts.outcome).toMatchObject({ ending: "failed", cause: "max-attempts" });

    const rebaseConflict = await runValid(
      (cwd) => write(cwd, `${REL}/.rebase-failed`, "conflict\n"),
      [],
    );
    expect(rebaseConflict.r.json.row).toMatchObject({ cause: "rebase-conflict" });
    expect(rebaseConflict.outcome).toMatchObject({ ending: "failed", cause: "rebase-conflict" });

    const deferredBlocked = await runValid(
      (cwd) => write(cwd, `${REL}/.deferred-blocked`, "blocked\n"),
      [],
    );
    expect(deferredBlocked.r.json.row).toMatchObject({ cause: "deferred-blocked" });
    expect(deferredBlocked.outcome).toMatchObject({ ending: "failed", cause: "deferred-blocked" });

    const ciFailed = await runValid(() => {}, [
      "--next-step=/bkit-debug 12-export-csv",
      "--step-title=CI",
      "--error=CI failed on PR",
    ]);
    expect(ciFailed.r.json.row).toMatchObject({ cause: "ci-failed" });
    expect(ciFailed.outcome).toMatchObject({ ending: "failed", cause: "ci-failed" });

    const lockCwd = repo();
    await run(lockCwd, wf("start", "build"));
    write(lockCwd, `${REL}/.lock`, "2026-07-01T00:00:00Z design 12-export-csv other\n");
    const lockFailed = await run(
      lockCwd,
      wf("fail", "build", `--month=${M}`, "--token=wrong-token", "--error=Lock failed"),
    );
    expect(lockFailed.code).toBe(0);
    expect(lockFailed.json.row).toMatchObject({ cause: "lock-failed" });
    expect(rows(path.join(lockCwd, ".bkit", "stats.jsonl")).at(-1)).toMatchObject({
      ending: "failed",
      cause: "lock-failed",
    });

    const summaryFailed = await runValid(() => {}, [
      "--step-title=Summary",
      "--sub-step=build-summary",
      "--error=Summary failed",
    ]);
    expect(summaryFailed.r.json.row).toMatchObject({ cause: "summary-failed" });
    expect(summaryFailed.outcome).toMatchObject({ ending: "failed", cause: "summary-failed" });

    const stepError = await runValid(() => {}, [
      "--step-number=2",
      "--step-title=Build",
      "--error=unexpected failure",
    ]);
    expect(stepError.r.json.row).toMatchObject({ cause: "step-error" });
    expect(stepError.outcome).toMatchObject({ ending: "failed", cause: "step-error" });

    // Explicit --cause overrides derived cause.
    const overridden = await runValid(() => {}, ["--max-exceeded", "--cause=step-error"]);
    expect(overridden.r.json.row).toMatchObject({ cause: "step-error" });
    expect(overridden.outcome).toMatchObject({ ending: "failed", cause: "step-error" });

    // Unknown --cause is rejected with exit 2 before any state mutation.
    const badCwd = repo();
    const badStarted = await run(badCwd, wf("start", "build"));
    const bad = await run(
      badCwd,
      wf(
        "fail",
        "build",
        `--month=${M}`,
        `--token=${badStarted.json.lock.token}`,
        "--cause=not-a-cause",
      ),
    );
    expect(bad.code).toBe(2);
    expect(rows(statusOf(badCwd)).some((e) => e.type === "workflow-failed")).toBe(false);
    expect(fs.existsSync(path.join(badCwd, ".bkit", "stats.jsonl"))).toBe(false);
  });
});

async function mergedQueueFailure(labels: string[]) {
  const cwd = repo();
  const bin = path.join(cwd, "queue-bin");
  fs.mkdirSync(bin);
  fs.writeFileSync(
    path.join(bin, "gh"),
    '#!/bin/sh\necho \'{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}\'\n',
    { mode: 0o755 },
  );
  const previous = process.env.PATH;
  process.env.PATH = `${bin}:${previous}`;
  try {
    return await run(
      cwd,
      wf(
        "fail",
        "ship",
        "--pr=9",
        "--next-step=/bkit-debug 12",
        ...labels.map((label) => `--label=${label}`),
      ),
    );
  } finally {
    restoreEnvironment("PATH", previous);
  }
}

// ---------------------------------------------------------------------------

describe("bkit workflows close", () => {
  /** A run that started at a fixed past time from `base`, then committed some work. */
  function closable(workflow = "build") {
    const cwd = repo();
    const base = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow, at: "2020-01-01T00:00:00Z", parentSha: base }]),
    );
    write(
      cwd,
      ".bkit/friction.jsonl",
      jsonl([
        { ts: 1577836801000, kind: "friction", workflow, key: "fr1" },
        { ts: 1577836799000, kind: "friction", workflow, key: "before-start" },
        { ts: 1577836802000, kind: "friction", workflow: "other", key: "other-workflow" },
      ]),
    );
    write(cwd, "a.txt", "base\nline1\n");
    write(cwd, "b.txt", "new\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "work");
    return cwd;
  }

  /** The close's rows as `ledgers append` wrote them to `.bkit/stats.jsonl`. */
  const statsOf = (cwd: string) => rows(path.join(cwd, ".bkit/stats.jsonl"));
  const writtenOutcome = (cwd: string) => statsOf(cwd).find((x) => x.kind === "outcome");
  const NO_LINES = { added: 0, deleted: 0, files: 0 };

  // A close reads the running Claude Code or Antigravity session's transcripts: tests may run inside one.
  beforeEach(() => {
    vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
    vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("context peaks", () => {
    const SID = "0f0e0d0c-1111-2222-3333-444455556666";
    /** A Claude config dir whose session SID ran one `bkit-build-plan-tasks` subagent. */
    function claudeDir() {
      const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-claude-")));
      dirs.push(dir);
      const sub = path.join(dir, "projects", "-repo", SID, "subagents");
      fs.mkdirSync(sub, { recursive: true });
      const line = {
        type: "assistant",
        timestamp: "2026-01-01T00:00:00.000Z",
        message: {
          id: "m1",
          model: "m",
          usage: { input_tokens: 1, cache_creation_input_tokens: 2, cache_read_input_tokens: 3 },
        },
      };
      fs.writeFileSync(path.join(sub, "agent-a.jsonl"), `${JSON.stringify(line)}\n`);
      fs.writeFileSync(
        path.join(sub, "agent-a.meta.json"),
        JSON.stringify({ agentType: "bkit-build-plan-tasks" }),
      );
      return dir;
    }

    it("records each agent type's peak from the closing Claude Code session", async () => {
      vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
      launchedBy(["/bin/zsh", "/Applications/Claude.app/Contents/MacOS/claude"]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", SID);
      const cwd = closable();
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      const outcome = writtenOutcome(cwd);
      expect(outcome?.context).toEqual({
        host: "claude-code",
        byAgent: { "bkit-build-plan-tasks": { peak: 6, runs: 1 } },
      });
      expect(validate(outcome)).toEqual({ ok: true });
    });

    it("counts subagents of an earlier chat the run's session rows name", async () => {
      vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
      const cwd = closable();
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([
          {
            type: "session",
            workflow: "build",
            at: "2020-01-01T00:00:01Z",
            platform: "claude-code",
            session: chatFingerprint("claude-code", SID),
          },
        ]),
      );
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      expect(writtenOutcome(cwd)?.context).toEqual({
        host: "claude-code",
        byAgent: { "bkit-build-plan-tasks": { peak: 6, runs: 1 } },
      });
    });

    it("workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows", async () => {
      const start = Date.parse("2020-01-01T00:00:00Z");
      const min = 60_000;
      const at = (m: number) => new Date(start + m * min).toISOString();

      // 1. workflows close writes time.split, time.activeSpans, steps.*.split, and testsLock.
      const cwd = closable("build");
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([
          {
            type: "test-span",
            workflow: "build",
            step: "build-plan-tasks",
            at: at(5),
            startedAt: at(2),
            endedAt: at(5),
            lockWaitMs: 1 * min,
            testMs: 2 * min,
            outcome: "ran",
            slots: 2,
          },
          { type: "step-done", workflow: "build", step: "build-plan-tasks", at: at(6) },
          { type: "owner-pause", workflow: "build", at: at(7), reason: "decision" },
          { type: "owner-answer", workflow: "build", at: at(11) },
          { type: "step-done", workflow: "build", step: "build-decision", at: at(12) },
        ]),
      );
      const closed = await run(cwd, wf("close", "build"));
      expect(closed.code, closed.err).toBe(0);
      const closeOutcome = writtenOutcome(cwd);
      expect(closeOutcome).toBeDefined();
      expect(closeOutcome?.time).toMatchObject({
        split: {
          agentWork: expect.any(Number),
          tests: 2,
          lockWait: 1,
          ownerWait: 4,
          idle: null,
        },
        activeSpans: expect.any(Array),
      });
      expect(closeOutcome?.steps).toMatchObject({
        total: {
          split: {
            agentWork: expect.any(Number),
            tests: 2,
            lockWait: 1,
            ownerWait: 4,
            idle: null,
          },
        },
        byStep: {
          "build-decision": {
            split: expect.objectContaining({ ownerWait: 4 }),
          },
        },
      });
      expect(closeOutcome?.testsLock).toEqual({
        slots: 2,
        heldMinutes: 2,
        waitMinutes: 1,
        giveUps: 0,
      });
      expect(validate(closeOutcome)).toEqual({ ok: true });

      // 2. workflows fail also writes time.split, time.activeSpans, steps.*.split, and testsLock.
      const failCwd = repo();
      git(failCwd, "checkout", "-q", "-b", `feat/${FID}`);
      const started = await run(failCwd, wf("start", "build"));
      const now = Date.now();
      const sAt = (offsetMs: number) => new Date(now + offsetMs).toISOString();
      fs.appendFileSync(
        statusOf(failCwd),
        jsonl([
          {
            type: "test-span",
            workflow: "build",
            step: "build-plan-tasks",
            at: sAt(3000),
            startedAt: sAt(1000),
            endedAt: sAt(3000),
            lockWaitMs: 2000,
            testMs: 0,
            outcome: "gave-up",
            slots: 2,
          },
          { type: "step-done", workflow: "build", step: "build-plan-tasks", at: sAt(4000) },
        ]),
      );
      const failed = await run(
        failCwd,
        wf(
          "fail",
          "build",
          `--month=${M}`,
          `--token=${started.json.lock.token}`,
          "--step-number=2",
          "--step-title=Tasks",
          "--cause=lock-failed",
          "--error=lock wait gave up",
        ),
      );
      expect(failed.code, failed.err).toBe(0);
      const failOutcome = statsOf(failCwd).at(-1);
      expect(failOutcome).toMatchObject({
        kind: "outcome",
        ending: "failed",
        cause: "lock-failed",
        time: {
          split: {
            agentWork: expect.any(Number),
            tests: expect.any(Number),
            lockWait: expect.any(Number),
            ownerWait: expect.any(Number),
            idle: null,
          },
          activeSpans: expect.any(Array),
        },
        steps: {
          total: {
            split: expect.objectContaining({ idle: null }),
          },
        },
        testsLock: {
          slots: 2,
          giveUps: 1,
        },
      });
      expect(validate(failOutcome)).toEqual({ ok: true });
    });

    it("a Codex close started from a Claude Code shell reads no context from the inherited Claude chat", async () => {
      vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
      launchedBy([
        "/bin/zsh",
        "/opt/homebrew/bin/codex",
        "/bin/zsh",
        "/Applications/Claude.app/Contents/MacOS/claude",
      ]);
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", SID);
      vi.stubEnv("CODEX_THREAD_ID", "019a0b0c-1111-7222-8333-444455556666");
      const cwd = closable();
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      expect(writtenOutcome(cwd)).not.toHaveProperty("context");
    });

    it("closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise", async () => {
      const CXT = "019a0b0c-1111-7222-8333-777788889999";
      const codexHome = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-")));
      dirs.push(codexHome);
      const rolloutLine = (iso: string, type: string, payload: unknown) =>
        JSON.stringify({ timestamp: iso, type, payload }) + "\n";
      const tokenCount = {
        type: "token_count",
        info: {
          total_token_usage: { total_tokens: 100 },
          last_token_usage: {
            input_tokens: 10,
            cached_input_tokens: 0,
            output_tokens: 5,
            total_tokens: 15,
          },
        },
      };
      // The run opens at 2020-01-01T00:00:00Z: the chat is active for 2 minutes, then silent for
      // 28 minutes, then active again.
      const file = path.join(
        codexHome,
        "sessions",
        "2020",
        "01",
        "01",
        `rollout-2020-01-01T00-00-00-${CXT}.jsonl`,
      );
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(
        file,
        rolloutLine("2020-01-01T00:00:01Z", "session_meta", { id: CXT, cwd: "/tmp/repo" }) +
          rolloutLine("2020-01-01T00:01:00Z", "event_msg", tokenCount) +
          rolloutLine("2020-01-01T00:02:00Z", "event_msg", tokenCount) +
          rolloutLine("2020-01-01T00:30:00Z", "event_msg", tokenCount) +
          rolloutLine("2020-01-01T00:31:00Z", "event_msg", tokenCount),
      );
      vi.stubEnv("CODEX_HOME", codexHome);
      launchedBy(["/bin/zsh", "/opt/homebrew/bin/codex"]);
      vi.stubEnv("CODEX_THREAD_ID", CXT);
      const measuredCwd = closable();
      const measured = await run(measuredCwd, wf("close", "build"));
      expect(measured.code, measured.err).toBe(0);
      const measuredOutcome = writtenOutcome(measuredCwd);
      expect(measuredOutcome?.time).toMatchObject({
        split: { idle: expect.any(Number) },
      });
      expect((measuredOutcome?.time as { split: { idle: number } }).split.idle).toBeGreaterThan(0);
      expect(validate(measuredOutcome)).toEqual({ ok: true });

      // Fail-open: the reader finds no chat records for the run, so idle is null (never 0).
      vi.stubEnv(
        "CODEX_HOME",
        fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cx0-"))),
      );
      const emptyCwd = closable();
      const empty = await run(emptyCwd, wf("close", "build"));
      expect(empty.code, empty.err).toBe(0);
      expect(writtenOutcome(emptyCwd)?.time).toMatchObject({ split: { idle: null } });
    });

    it("records no context block, and still closes, outside a Claude Code session", async () => {
      vi.stubEnv("CLAUDE_CONFIG_DIR", claudeDir());
      vi.stubEnv("CLAUDE_CODE_SESSION_ID", "");
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", "");
      const cwd = closable();
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      expect(writtenOutcome(cwd)).not.toHaveProperty("context");
    });

    it("records orchestrator context peak from the closing Antigravity 2.0 session", async () => {
      const appDataDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
      );
      dirs.push(appDataDir);
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
      const cwd = repo();
      const started = await run(cwd, wf("start", "build"));
      expect(started.code).toBe(0);
      const logDir = path.join(appDataDir, "brain", SID, ".system_generated", "logs");
      fs.mkdirSync(logDir, { recursive: true });
      fs.writeFileSync(
        path.join(logDir, "transcript.jsonl"),
        jsonl([
          {
            type: "PLANNER_RESPONSE",
            created_at: started.json.row.at,
            input_tokens: 100,
            cache_read_tokens: 25,
            output_tokens: 10,
          },
          {
            type: "PLANNER_RESPONSE",
            created_at: started.json.row.at,
            input_tokens: 200,
            cache_read_tokens: 50,
            output_tokens: 15,
          },
        ]),
      );
      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      const outcome = writtenOutcome(cwd);
      expect(outcome?.context).toEqual({
        host: "antigravity",
        byAgent: { orchestrator: { peak: 250, runs: 1 } },
        windowCrossedAdvised: 0,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 0,
      });
      expect(validate(outcome)).toEqual({ ok: true });
      expect(rows(statusOf(cwd)).filter((x) => x.type === "session")).toEqual([
        expect.objectContaining({
          workflow: "build",
          platform: "antigravity",
          session: chatFingerprint("antigravity", SID),
        }),
      ]);
    });

    it("close writes its outcome row when an Antigravity conversation database cannot be queried", async () => {
      const appDataDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
      );
      dirs.push(appDataDir);
      // An older or newer Antigravity build: a `steps` table without the columns the reader selects.
      const dbFile = path.join(appDataDir, "conversations", `${SID}.db`);
      fs.mkdirSync(path.dirname(dbFile), { recursive: true });
      const db = new DatabaseSync(dbFile);
      db.exec("create table steps(idx integer, data blob)");
      db.exec("insert into steps values (1, x'00')");
      db.close();
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
      const cwd = closable();
      const r = await run(cwd, wf("close", "build"));
      expect(r.code, r.err).toBe(0);
      const stats = statsOf(cwd);
      expect(stats.filter((x) => x.kind === "counter")).toHaveLength(1);
      const outcome = writtenOutcome(cwd);
      expect(outcome).toBeDefined();
      expect(validate(outcome)).toEqual({ ok: true });
      expect(outcome?.context).toEqual({
        host: "antigravity",
        byAgent: {},
        windowCrossedAdvised: 0,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 1,
      });
      // One close, one `workflow-done` row.
      expect(rows(statusOf(cwd)).filter((x) => x.type === "workflow-done")).toHaveLength(1);
    });

    it("closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr", async () => {
      const appDataDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
      );
      dirs.push(appDataDir);
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
      const cwd = repo();
      const started = await run(cwd, wf("start", "build"));
      expect(started.code).toBe(0);
      const logDir = path.join(appDataDir, "brain", SID, ".system_generated", "logs");
      fs.mkdirSync(logDir, { recursive: true });
      fs.writeFileSync(
        path.join(logDir, "transcript.jsonl"),
        jsonl([
          {
            type: "PLANNER_RESPONSE",
            created_at: started.json.row.at,
            input_tokens: 300_000,
            cache_read_tokens: 50_000,
            output_tokens: 100,
          },
        ]),
      );
      const fp = chatFingerprint("antigravity", SID);
      fs.appendFileSync(
        statusOf(cwd),
        `${JSON.stringify({
          type: "compaction-advice",
          workflow: "build",
          at: started.json.row.at,
          step: "build-plan-tasks",
          platform: "antigravity",
          session: fp,
          result: "advised",
          size: 350_000,
          window: 300_000,
          posted: false,
        })}\n`,
      );

      const r = await run(cwd, wf("close", "build"));
      expect(r.code, r.err).toBe(0);
      const outcome = writtenOutcome(cwd);
      expect(outcome?.context).toEqual({
        host: "antigravity",
        byAgent: { orchestrator: { peak: 350_000, runs: 1 } },
        windowCrossedAdvised: 1,
        windowCrossedUnadvised: 0,
        sizeUnreadable: 0,
      });
      expect(validate(outcome)).toEqual({ ok: true });
      const undeliveredLines = r.err
        .split("\n")
        .filter((l) => /\[bkit-workflows\].*undelivered/i.test(l));
      expect(undeliveredLines).toHaveLength(1);
      expect(undeliveredLines[0]).toContain(fp);
    });

    it("closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row", async () => {
      const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
      const appDataDir = fs.realpathSync(
        fs.mkdtempSync(path.join(os.tmpdir(), "bkit-antigravity-")),
      );
      dirs.push(appDataDir);
      launchedBy(["/bin/zsh", "/Applications/Antigravity.app/Contents/MacOS/Antigravity"]);
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", appDataDir);
      vi.stubEnv("ANTIGRAVITY_CONVERSATION_ID", SID);
      const cwd = repo();
      const started = await run(cwd, wf("start", "build"));
      expect(started.code).toBe(0);
      for (const [id, input] of [
        [SID, 350_000],
        [OTHER, 320_000],
      ] as const) {
        const logDir = path.join(appDataDir, "brain", id, ".system_generated", "logs");
        fs.mkdirSync(logDir, { recursive: true });
        fs.writeFileSync(
          path.join(logDir, "transcript.jsonl"),
          jsonl([
            {
              type: "PLANNER_RESPONSE",
              created_at: started.json.row.at,
              input_tokens: input,
              cache_read_tokens: 0,
              output_tokens: 50,
            },
          ]),
        );
      }
      const fpDelivered = chatFingerprint("antigravity", SID);
      const fpUnclosed = chatFingerprint("antigravity", OTHER);
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([
          {
            type: "session",
            workflow: "build",
            at: started.json.row.at,
            platform: "antigravity",
            session: fpUnclosed,
          },
          {
            type: "compaction-advice",
            workflow: "build",
            at: started.json.row.at,
            step: "build-plan-tests",
            platform: "antigravity",
            session: fpDelivered,
            result: "advised",
            size: 350_000,
            window: 300_000,
            posted: false,
          },
          {
            type: "compaction-advice",
            workflow: "build",
            at: started.json.row.at,
            step: "build-plan-tasks",
            platform: "antigravity",
            session: fpDelivered,
            result: "delivered",
          },
          {
            type: "compaction-advice",
            workflow: "build",
            at: started.json.row.at,
            step: "build-plan-tasks",
            platform: "antigravity",
            session: fpUnclosed,
            result: "advised",
            size: 320_000,
            window: 300_000,
            posted: false,
          },
        ]),
      );

      const r = await run(cwd, wf("close", "build"));
      expect(r.code, r.err).toBe(0);
      const undeliveredLines = r.err
        .split("\n")
        .filter((l) => /\[bkit-workflows\].*undelivered/i.test(l));
      expect(undeliveredLines).toHaveLength(1);
      expect(undeliveredLines[0]).toContain(fpUnclosed);
      expect(undeliveredLines[0]).not.toContain(fpDelivered);
    });
  });

  describe("outcome.models", () => {
    const CL = "0c0c0c0c-1111-2222-3333-444455556666";
    const AG = "0a9a9a9a-1111-2222-3333-444455556666";
    /** A home folder `shared/chats.ts` reads instead of the real one; the close runs in no host. */
    function isolatedHome(): string {
      const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-home-")));
      dirs.push(home);
      launchedBy(["/bin/sh", "/bin/zsh", "/usr/sbin/sshd"]);
      vi.stubEnv("HOME", home);
      vi.stubEnv("CLAUDE_CONFIG_DIR", "");
      vi.stubEnv("ANTIGRAVITY_APP_DATA_DIR", "");
      return home;
    }
    const sessionRow = (workflow: string, at: string, platform: string, id: string) => ({
      type: "session",
      workflow,
      at,
      platform,
      session: chatFingerprint(platform, id),
    });
    const outcomeOf = (cwd: string, workflow: string) =>
      statsOf(cwd).find(
        (x) =>
          x.kind === "outcome" &&
          (x.by as { workflow?: string } | undefined)?.workflow === workflow,
      );
    /** The hosts an outcome row's `models` entries name. */
    const hostsOf = (outcome: Record<string, unknown> | undefined) =>
      ((outcome?.models ?? []) as Array<{ host: string }>).map((m) => m.host);

    it("two runs in one status file each record their own host in outcome.models", async () => {
      const home = isolatedHome();
      const claudeProject = path.join(home, ".claude", "projects", "-repo");
      fs.mkdirSync(claudeProject, { recursive: true });
      fs.writeFileSync(
        path.join(claudeProject, `${CL}.jsonl`),
        jsonl([
          {
            type: "assistant",
            timestamp: "2021-01-01T00:00:00.000Z",
            effort: "high",
            message: { id: "m1", model: "claude-opus-5-5", usage: { input_tokens: 1 } },
          },
        ]),
      );
      const agyLogs = path.join(home, ".gemini", "antigravity", "brain", AG, ".system_generated");
      fs.mkdirSync(path.join(agyLogs, "logs"), { recursive: true });
      fs.writeFileSync(
        path.join(agyLogs, "logs", "transcript.jsonl"),
        jsonl([
          {
            type: "PLANNER_RESPONSE",
            created_at: "2021-01-01T00:00:00.000Z",
            model: "gemini-3.5-pro-high",
            input_tokens: 10,
            cache_read_tokens: 1,
            output_tokens: 1,
          },
        ]),
      );
      // A build run in Claude Code and a design run in Antigravity, open at the same time.
      const cwd = closable("build");
      const base = git(cwd, "rev-list", "--max-parents=0", "HEAD");
      fs.appendFileSync(
        statusOf(cwd),
        jsonl([
          sessionRow("build", "2020-01-01T00:00:01Z", "claude-code", CL),
          {
            type: "workflow-started",
            workflow: "design",
            at: "2020-01-01T00:00:02Z",
            parentSha: base,
          },
          sessionRow("design", "2020-01-01T00:00:03Z", "antigravity", AG),
        ]),
      );

      expect((await run(cwd, wf("close", "build"))).code).toBe(0);
      const build = outcomeOf(cwd, "build");
      expect(validate(build)).toEqual({ ok: true });
      expect(build?.models).toEqual(
        expect.arrayContaining([
          {
            role: "main",
            host: "claude-code",
            model: "claude-opus-5-5",
            effort: "high",
            agent: null,
            source: "read",
          },
        ]),
      );
      expect(hostsOf(build)).not.toContain("antigravity");

      expect((await run(cwd, wf("close", "design"))).code).toBe(0);
      const design = outcomeOf(cwd, "design");
      expect(validate(design)).toEqual({ ok: true });
      expect(design?.models).toEqual(
        expect.arrayContaining([
          {
            role: "main",
            host: "antigravity",
            model: "gemini-3.5-pro",
            effort: "high",
            agent: null,
            source: "read",
          },
        ]),
      );
      expect(hostsOf(design)).not.toContain("claude-code");
    });

    it("an unreadable chat file never fails the close and the outcome row is still written", async () => {
      const home = isolatedHome();
      // A Claude Code chat file nobody can read.
      const claudeProject = path.join(home, ".claude", "projects", "-repo");
      fs.mkdirSync(claudeProject, { recursive: true });
      const claudeFile = path.join(claudeProject, `${CL}.jsonl`);
      fs.writeFileSync(claudeFile, "{not json\n");
      fs.chmodSync(claudeFile, 0o000);
      // An Antigravity conversation database another process holds an exclusive lock on.
      const dbFile = path.join(home, ".gemini", "antigravity", "conversations", `${AG}.db`);
      fs.mkdirSync(path.dirname(dbFile), { recursive: true });
      const lock = new DatabaseSync(dbFile);
      lock.exec(
        "create table steps (idx integer primary key, step_type integer, status integer, metadata blob, step_payload blob); create table gen_metadata (idx integer primary key, data blob, size integer)",
      );
      lock.exec(
        "PRAGMA locking_mode=EXCLUSIVE; BEGIN EXCLUSIVE; insert into gen_metadata values (0, x'00', 0)",
      );
      try {
        const cwd = closable("build");
        fs.appendFileSync(
          statusOf(cwd),
          jsonl([
            sessionRow("build", "2020-01-01T00:00:01Z", "claude-code", CL),
            sessionRow("build", "2020-01-01T00:00:02Z", "antigravity", AG),
          ]),
        );
        const r = await run(cwd, wf("close", "build"));
        expect(r.code, r.err).toBe(0);
        const outcome = outcomeOf(cwd, "build");
        expect(outcome).toBeDefined();
        expect(validate(outcome)).toEqual({ ok: true });
        // The hosts are known from the run's session rows; nothing read leaves the rest empty.
        expect(outcome?.models).toEqual(
          expect.arrayContaining([
            {
              role: "main",
              host: "claude-code",
              model: null,
              effort: null,
              agent: null,
              source: "read",
            },
            {
              role: "main",
              host: "antigravity",
              model: null,
              effort: null,
              agent: null,
              source: "read",
            },
          ]),
        );
      } finally {
        lock.exec("ROLLBACK");
        lock.close();
        fs.chmodSync(claudeFile, 0o600);
      }
    });
  });

  it("writes workflow-done and schema-valid counter + outcome rows", async () => {
    const cwd = closable();
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    // The run's join key on its status row: what `runs dispatch` restates the outcome by.
    expect(rows(statusOf(cwd)).at(-1)).toMatchObject({
      type: "workflow-done",
      workflow: "build",
      parentSha: head,
    });
    const all = statsOf(cwd);
    // The grader's compliance rows come first: the report below must carry this run's grade.
    expect(all.map((x) => x.kind)).toEqual(["compliance", "compliance", "counter", "outcome"]);
    for (const row of all) expect(validate(row)).toEqual({ ok: true });
    const [counter, outcome] = all.slice(2);
    expect(counter).toMatchObject({
      schema: 3,
      kind: "counter",
      repo: "cbartens/bkit",
      bkit: { version: "4.6.3" },
      by: { workflow: "build", step: "build-close-workflow" },
      run: { parentSha: head },
      counter: { name: "BUILD_ATTEMPT", value: 1, source: "shell-bus" },
    });
    expect(outcome).toMatchObject({
      schema: 3,
      kind: "outcome",
      by: { workflow: "build", step: "build-close-workflow" },
      run: { parentSha: head },
      ending: "done",
      // a.txt +1, b.txt +1; the status / friction logs committed with the work are left out
      lines: {
        total: { added: 2, deleted: 0, changed: 2, files: 2 },
        code: { added: 2, deleted: 0, files: 2 },
        tests: NO_LINES,
        docs: NO_LINES,
        merges: 0,
      },
      ledgers: {
        deferrals: { repo: 0, added: 0 },
        failures: { repo: 0, added: 0 },
        friction: { added: 1 },
      },
      build: { verify: [], gapsRemediate: [], holistic: null, challenge: null, redTests: 0 },
    });
    expect((outcome!.time as { totalMinutes: number }).totalMinutes).toBeGreaterThan(0);
    expect(outcome!.run).not.toHaveProperty("pr");
    expect(outcome).not.toHaveProperty("plan");
    expect(outcome).not.toHaveProperty("taskCount");
    // The printed rows are the drafts the ledger copies were written from.
    expect(r.json.outcomeRow).toMatchObject({ kind: "outcome", run: { parentSha: head } });
    expect(r.json).toMatchObject({
      telemetryWritten: true,
      compliance: 0,
      roadmapFoldNeeded: true,
      featureStatus: "BUILT",
      commit: null,
      comment: null,
    });
    expect(r.json.report.length).toBeGreaterThan(0);
  });

  it("records ending held and publish false on the workflow-done row", async () => {
    const cwd = closable();
    const r = await run(cwd, wf("close", "build", "--ending=held", "--publish=false"));
    expect(r.code).toBe(0);
    const done = rows(statusOf(cwd)).filter((x) => x.type === "workflow-done");
    expect(done).toHaveLength(1);
    expect(done[0]).toMatchObject({ ending: "held", publish: false });
    const outcome = writtenOutcome(cwd);
    expect(outcome).toMatchObject({ ending: "held", publish: false });
    expect(validate(outcome!)).toEqual({ ok: true });
  });

  it("defaults the close row to ending done", async () => {
    const cwd = closable();
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const done = rows(statusOf(cwd)).filter((x) => x.type === "workflow-done");
    expect(done[0]).toMatchObject({ ending: "done" });
    expect(done[0]).not.toHaveProperty("publish");
    expect(writtenOutcome(cwd)).toMatchObject({ ending: "done" });
    expect(writtenOutcome(cwd)).not.toHaveProperty("publish");
  });

  it("refuses an unknown ending", async () => {
    const cwd = closable();
    expect((await run(cwd, wf("close", "build", "--ending=paused"))).code).toBe(2);
    expect((await run(cwd, wf("close", "build", "--publish=maybe"))).code).toBe(2);
    expect(rows(statusOf(cwd)).some((x) => x.type === "workflow-done")).toBe(false);
  });

  it("stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step", async () => {
    const cwd = closable();
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const all = statsOf(cwd);
    const head = git(cwd, "rev-parse", "HEAD");
    expect(all.map((x) => (x.run as { parentSha: string }).parentSha)).toEqual([
      head,
      head,
      head,
      head,
    ]);
    for (const row of all) {
      expect(row.by).toEqual({ workflow: "build", step: "build-close-workflow" });
    }
  });

  it("writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts", async () => {
    const cwd = closable();
    fs.appendFileSync(
      statusOf(cwd),
      jsonl([
        {
          type: "workflow-meta",
          workflow: "build",
          at: "2020-01-01T00:00:01Z",
          planSource: "brief",
        },
        {
          type: "step-done",
          workflow: "build",
          step: "build-plan-convert",
          at: "2020-01-01T00:00:02Z",
          parentSha: "0".repeat(40),
          attempt: 1,
          artifacts: [`docs/plans/${M}/${FID}-plan.md`],
        },
      ]),
    );
    write(
      cwd,
      `docs/plans/${M}/${FID}-plan.md`,
      "<!-- bkit:group 1 start -->\n### GROUP 1: Work\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** One.\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n",
    );
    write(
      cwd,
      "docs/deferrals.jsonl",
      jsonl([
        { kind: "deferral", key: "d1", workflow: "plan", ts: 1 },
        { kind: "deferral", key: "d1", workflow: "plan", ts: 2 },
        { kind: "deferral", key: "d2", workflow: "build", ts: 1577836805000 },
      ]) + "not json\n",
    );
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(validate(outcome)).toEqual({ ok: true });
    expect(outcome!.plan).toEqual({
      source: "converted",
      total: { tasks: 1, kb: 0 },
      groups: [{ tasks: [{ tests: null, testFiles: null }] }],
    });
    expect((outcome!.ledgers as Record<string, unknown>).deferrals).toEqual({ repo: 2, added: 1 });
  });

  it("counts plan tasks from the task headings, never the sub-step checkboxes", async () => {
    const cwd = closable();
    const taskBlock = (n: number) =>
      [
        `<!-- bkit:task ${n} start -->`,
        `- [ ] **TASK ${n}:** Do ${n}.`,
        "  - **DONE WHEN:** done.",
        "  - **TEST FIRST:**",
        `    - \`a.test.ts\` \`t${n}\``,
        ...[1, 2, 3].map((i) => `  - [ ] Step ${n}.${i}`),
        `<!-- bkit:task ${n} end -->`,
      ].join("\n");
    const group = (g: number, ...ns: number[]) =>
      `<!-- bkit:group ${g} start -->\n### GROUP ${g}: Work\n${ns.map(taskBlock).join("\n")}\n<!-- bkit:group ${g} end -->`;
    write(cwd, `docs/plans/${M}/${FID}-plan.md`, `# Plan\n\n${group(1, 1, 2)}\n${group(2, 3)}\n`);
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(validate(outcome)).toEqual({ ok: true });
    // Twelve `- [` lines, three tasks.
    expect(outcome!.plan).toMatchObject({
      source: "file",
      total: { tasks: 3 },
      groups: [
        {
          tasks: [
            { tests: 1, testFiles: 1 },
            { tests: 1, testFiles: 1 },
          ],
        },
        { tasks: [{ tests: 1, testFiles: 1 }] },
      ],
    });
  });

  it("always writes the telemetry, whatever the runtime", async () => {
    const cwd = closable("design");
    const r = await run(cwd, wf("close", "design"));
    expect(r.code).toBe(0);
    expect(statsOf(cwd).map((x) => x.kind)).toEqual([
      "compliance",
      "compliance",
      "counter",
      "outcome",
    ]);
    expect(r.json.featureStatus).toBe("DESIGNED");
  });

  it("with no workflow-started row: time null, per-run counts omitted, attempt 1", async () => {
    const cwd = repo();
    write(cwd, `${REL}/status.jsonl`, "");
    const r = await run(cwd, wf("close", "debug"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(validate(outcome)).toEqual({ ok: true });
    expect(outcome!.time).toBeNull();
    expect(outcome!.ledgers).toEqual({
      deferrals: { repo: 0 },
      failures: { repo: 0 },
      friction: {},
    });
    expect(r.json.counterRow.counter.value).toBe(1);
  });

  it("counts attempts from distinct workflow-started rows (a union merge may duplicate one)", async () => {
    const cwd = closable();
    const first = rows(statusOf(cwd))[0];
    fs.appendFileSync(
      statusOf(cwd),
      jsonl([first!, { type: "workflow-started", workflow: "build", at: "2020-01-02T00:00:00Z" }]),
    );
    expect((await run(cwd, wf("close", "build"))).json.counterRow.counter.value).toBe(2);
  });

  it("an unwritable stats path is logged and never fails the close", async () => {
    const cwd = closable();
    fs.rmSync(path.join(cwd, ".bkit"), { recursive: true });
    fs.writeFileSync(path.join(cwd, ".bkit"), "");
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    expect(r.json.telemetryWritten).toBe(false);
    expect(r.err).toContain("[bkit-telemetry] stats rows not written");
    expect(r.json.outcomeRow).toBeNull();
    expect(r.json.counterRow).toBeNull();
  });

  it("appends the completeness row before the workflow-done row", async () => {
    const cwd = closable("build");
    const r = await run(cwd, wf("close", "build", "--record-step"));
    expect(r.code).toBe(0);
    const all = rows(statusOf(cwd));
    const at = all.findIndex((x) => x.type === "completeness");
    expect(at).toBeGreaterThan(-1);
    expect(all[at]).toMatchObject({ workflow: "build", journalSuspect: true });
    expect(["CLEAN", "HOLEY"]).toContain(all[at]!.verdict);
    expect(all[at - 1]).toMatchObject({ type: "step-done", step: "build-close-workflow" });
    expect(all[at + 1]).toMatchObject({ type: "workflow-done", workflow: "build" });
  });

  it("close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run", async () => {
    const cwd = closable("ship");
    const workflow = "ship";
    const AT = "2020-01-02T00:00:00Z";
    const rendered = substituteWorkflow(
      fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-ship.md"), "utf-8"),
      "none",
    ).output;
    const replay = contractUnits(deriveContract(rendered, workflow)).flatMap((u) => {
      const take = (position: "pre" | "post") =>
        u.calls
          .filter((c) => c.position === position)
          .filter((c) => !c.branch)
          .filter((c) => `${c.noun} ${c.verb}` !== "workflows start")
          .map((c) => ({
            type: "engine-call",
            workflow,
            at: AT,
            noun: c.noun,
            verb: c.verb,
            flags: [],
          }));
      return [
        ...take("pre"),
        ...u.keys.map((k) => ({ type: "step-done", workflow, step: k, status: "DONE", at: AT })),
        ...take("post"),
      ];
    });
    fs.appendFileSync(statusOf(cwd), jsonl(replay));
    expect((await run(cwd, wf("close", workflow))).code).toBe(0);
    const stored = rows(statusOf(cwd)).find((x) => x.type === "completeness");
    expect(stored).toMatchObject({ workflow, holey: false, verdict: "CLEAN" });
  });

  it("prints one telemetry line on stderr when the journal looks dead at close", async () => {
    const cwd = closable("build");
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const lines = r.err.split("\n").filter((l) => l.includes("journal looks dead"));
    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain("[bkit-telemetry] journal looks dead at close");
    // stdout is still the one output object, with no journal field.
    expect(JSON.stringify(r.json)).not.toContain("journal looks dead");
    expect(r.json).not.toHaveProperty("journalSuspect");
  });

  it("writes one completeness row per close", async () => {
    const cwd = closable("build");
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const all = rows(statusOf(cwd));
    expect(all.filter((x) => x.type === "completeness")).toHaveLength(2);
    expect(all.filter((x) => x.type === "workflow-done")).toHaveLength(2);
    expect(all.map((x) => x.type).slice(-4)).toEqual([
      "completeness",
      "workflow-done",
      "completeness",
      "workflow-done",
    ]);
  });

  it("leaves out the previous run's rows that share a second with this run's start", async () => {
    const cwd = closable("build");
    const T = "2020-01-01T00:00:00Z";
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([
        { type: "workflow-started", workflow: "build", at: "2019-12-31T00:00:00Z" },
        { type: "step-done", workflow: "build", step: "build-stray-step", status: "DONE", at: T },
        { type: "workflow-done", workflow: "build", at: T },
        { type: "workflow-started", workflow: "build", at: T },
      ]),
    );
    expect((await run(cwd, wf("close", "build"))).code).toBe(0);
    const stored = rows(statusOf(cwd)).find((x) => x.type === "completeness");
    expect(stored?.unexpected).toEqual([]);
  });

  it("still closes when the completeness check throws", async () => {
    const cwd = closable("build");
    holes.throwCheck = true;
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const all = rows(statusOf(cwd));
    expect(all.at(-1)).toMatchObject({ type: "workflow-done", workflow: "build" });
    expect(all.some((x) => x.type === "completeness")).toBe(false);
    const lines = r.err.split("\n").filter((l) => l.includes("completeness row not written"));
    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain("forced checker failure");
  });

  it("still closes when the completeness row write throws", async () => {
    const cwd = closable("build");
    holes.unserialisable = true;
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const all = rows(statusOf(cwd));
    expect(all.at(-1)).toMatchObject({ type: "workflow-done", workflow: "build" });
    expect(all.some((x) => x.type === "completeness")).toBe(false);
    const lines = r.err.split("\n").filter((l) => l.includes("completeness row not written"));
    expect(lines).toHaveLength(1);
  });

  it("refuses without status.jsonl and writes nothing", async () => {
    const cwd = repo();
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(3);
    expect(fs.existsSync(path.join(cwd, ".bkit/stats.jsonl"))).toBe(false);
  });

  it("ship: run.pr, size of the squash commit, and coverage", async () => {
    const cwd = closable("ship");
    write(cwd, "c.txt", "1\n2\n3\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "squash");
    const squash = git(cwd, "rev-parse", "HEAD");
    write(
      cwd,
      "coverage/unit/coverage-summary.json",
      JSON.stringify({
        total: {
          lines: { pct: 91.5 },
          branches: { pct: 80 },
          functions: { pct: 70 },
          statements: { pct: 90 },
        },
      }),
    );
    write(
      cwd,
      "coverage/e2e/coverage-summary.json",
      JSON.stringify({ total: { lines: { pct: "n/a" } } }),
    );
    const r = await run(cwd, wf("close", "ship", "--pr-number=42", `--squash-sha=${squash}`));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(outcome).toMatchObject({
      run: { pr: 42 },
      lines: { total: { added: 3, files: 1 } },
      ship: { coverage: { unit: { lines: 91.5, branches: 80, functions: 70, statements: 90 } } },
    });
    expect(validate(outcome)).toEqual({ ok: true });
    expect((await run(cwd, wf("close", "ship", "--squash-sha=HEAD"))).code).toBe(2);
  });

  it("lists the feature's docs and this workflow's logs on the ref as links", async () => {
    const cwd = closable("design");
    write(cwd, `docs/plans/${M}/${FID}-design.md`, "d\n");
    write(cwd, `docs/plans/${M}/99-other-design.md`, "d\n");
    write(cwd, `docs/plans/${M}/archive/20260101T000000Z-${FID}-design.md`, "d\n");
    write(cwd, `${REL}/design-summary.md`, "s\n");
    write(cwd, `${REL}/plan-summary.md`, "s\n");
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "docs");
    const r = await run(cwd, wf("close", "design"));
    expect(r.json.artifacts.map((a: { path: string }) => a.path)).toEqual([
      `docs/plans/${M}/${FID}-design.md`,
      `${REL}/design-summary.md`,
    ]);
    expect(r.json.artifactLinks).toBe(
      [
        `- [${FID}-design.md](https://github.com/cbartens/bkit/blob/dev/docs/plans/${M}/${FID}-design.md)`,
        `- [design-summary.md](https://github.com/cbartens/bkit/blob/dev/${REL}/design-summary.md)`,
      ].join("\n"),
    );
    const other = await run(cwd, wf("close", "design", "--ref=feat/x", "--owner-repo=o/r"));
    expect(other.json.artifacts).toEqual([]);
  });

  it("per-run counts are distinct keys; failures come from docs/failures.jsonl", async () => {
    const cwd = closable();
    fs.appendFileSync(
      path.join(cwd, ".bkit/friction.jsonl"),
      jsonl([{ ts: 1577836801500, kind: "friction", workflow: "build", key: "fr1" }]),
    );
    write(
      cwd,
      "docs/failures.jsonl",
      jsonl([
        { ts: 1, kind: "failure", workflow: "plan", key: "x0" },
        { ts: 1577836803000, kind: "failure", workflow: "build", key: "x1" },
        { ts: 1577836804000, kind: "failure", workflow: "build", key: "x1" },
      ]),
    );
    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(outcome!.ledgers).toMatchObject({
      friction: { added: 1 },
      failures: { repo: 2, added: 1 },
    });
    expect(validate(outcome)).toEqual({ ok: true });
  });

  it("absent ledgers still give a schema-valid row with zero per-run counts", async () => {
    const cwd = closable("design");
    fs.rmSync(path.join(cwd, ".bkit/friction.jsonl"));
    const r = await run(cwd, wf("close", "design"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(outcome!.ledgers).toEqual({
      deferrals: { repo: 0, added: 0 },
      failures: { repo: 0, added: 0 },
      friction: { added: 0 },
    });
    expect(validate(outcome)).toEqual({ ok: true });
  });

  it("workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome", async () => {
    const cwd = closable("build");
    const statusPath = path.join(cwd, `${REL}/status.jsonl`);
    const managerRows = [
      {
        type: "directed-fix",
        by: "manager",
        words: 90,
        episode: "ep-1",
        step: "build-group-gate",
        attempt: 2,
        why: "fix parser edge case",
        commit: "aaa1111",
        files: ["src/a.ts"],
        fix: "handled empty input",
        resume: "build-group-gate",
        effortBefore: "medium",
        effortAfter: "high",
        modelBefore: "claude-opus-4-7",
        modelAfter: "claude-opus-4-7",
        redTest: "src/a.test.ts",
      },
      {
        type: "directed-fix",
        by: "manager",
        words: 60,
        episode: "ep-1",
        step: "build-group-gate",
        attempt: 2,
        why: "fix parser edge case",
        commit: "bbb2222",
        files: ["src/b.ts"],
        fix: "refined guard",
        resume: "build-group-gate",
        effortBefore: "high",
        effortAfter: "xhigh",
        modelBefore: "claude-opus-4-7",
        modelAfter: "claude-opus-4-7",
        redTest: "src/a.test.ts",
      },
      {
        type: "directed-fix",
        by: "manager",
        words: 70,
        episode: `ep-🚀-${"x".repeat(140)}`,
        step: "build-plan-verify",
        attempt: 3,
        why: "sanitize long non-ascii",
        commit: "ccc3333",
        files: ["src/c.ts"],
        fix: "adjusted check",
        resume: "build-plan-verify",
        effortBefore: "med—ium",
        effortAfter: "hi—gh",
        modelBefore: "gpt-5.4",
        modelAfter: `m-${"z".repeat(140)}`,
        redTest: "src/c.test.ts",
      },
      {
        type: "directed-fix",
        by: "owner",
        via: "direct",
        words: 30,
        episode: "owner-ep-1",
        step: "build-plan-tasks",
        attempt: 1,
        why: "owner tweak",
        commit: "ddd4444",
        files: ["src/owner.ts"],
        fix: "owner fix",
        resume: "build-plan-verify",
      },
    ];
    fs.appendFileSync(statusPath, jsonl(managerRows));

    const r = await run(cwd, wf("close", "build"));
    expect(r.code).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(outcome).toBeDefined();
    expect(validate(outcome)).toEqual({ ok: true });
    const unsticks = outcome?.unsticks as
      | {
          episodes: number;
          rows: number;
          list: Array<{
            episode: string;
            commits: number;
            effortBefore: string;
            effortAfter: string;
            modelBefore: string;
            modelAfter: string;
          }>;
        }
      | undefined;
    expect(unsticks).toBeDefined();
    expect(unsticks!.episodes).toBe(2);
    expect(unsticks!.rows).toBe(3);
    expect(unsticks!.list).toHaveLength(2);
    expect(unsticks!.list[0]).toEqual({
      episode: "ep-1",
      commits: 2,
      effortBefore: "medium",
      effortAfter: "xhigh",
      modelBefore: "claude-opus-4-7",
      modelAfter: "claude-opus-4-7",
    });
    const sanitized = unsticks!.list[1]!;
    expect(sanitized.commits).toBe(1);
    for (const field of [
      sanitized.episode,
      sanitized.effortBefore,
      sanitized.effortAfter,
      sanitized.modelBefore,
      sanitized.modelAfter,
    ]) {
      expect(field).toMatch(/^[\x20-\x7e]{1,128}$/);
    }

    const restatedOk = restateOutcome(
      cwd,
      statusPath,
      "build",
      { outcome: "dispatched", attempts: 1 },
      () => {},
    );
    expect(restatedOk).toBe(true);
    const outcomes = statsOf(cwd).filter((x) => x.kind === "outcome");
    expect(outcomes.length).toBeGreaterThanOrEqual(2);
    const restated = outcomes.at(-1);
    expect(validate(restated)).toEqual({ ok: true });
    expect(restated?.unsticks).toEqual(unsticks);

    // Run with no manager unsticks omits outcome.unsticks entirely.
    const cwdEmpty = closable("build");
    fs.appendFileSync(path.join(cwdEmpty, `${REL}/status.jsonl`), jsonl([managerRows[3]!]));
    const rEmpty = await run(cwdEmpty, wf("close", "build"));
    expect(rEmpty.code).toBe(0);
    const emptyOutcome = writtenOutcome(cwdEmpty);
    expect(validate(emptyOutcome)).toEqual({ ok: true });
    expect(emptyOutcome?.unsticks).toBeUndefined();
  });

  it("workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows", async () => {
    const cwd = closable("build");
    const statusPath = path.join(cwd, `${REL}/status.jsonl`);

    const earlierOffsetRow = {
      type: "directed-fix",
      workflow: "build",
      at: "2020-01-01T01:00:00+02:00",
      by: "manager",
      words: 40,
      episode: "ep-before",
      step: "build-group-gate",
      attempt: 1,
      why: "prior run offset row",
      commit: "0000000",
      files: ["src/old.ts"],
      fix: "old fix",
      resume: "build-group-gate",
      effortBefore: "medium",
      effortAfter: "high",
      modelBefore: "claude-opus-4-7",
      modelAfter: "claude-opus-4-7",
      redTest: "src/old.test.ts",
    };
    const sameSecondSubsecRow = {
      type: "directed-fix",
      at: "2020-01-01T00:00:00.500Z",
      by: "manager",
      words: 50,
      episode: "ep-subsec",
      step: "build-group-gate",
      attempt: 1,
      why: "same-second fractional timestamp without workflow field",
      commit: "sub1111",
      files: ["src/sub.ts"],
      fix: "subsecond fix",
      resume: "build-group-gate",
      effortBefore: "medium",
      effortAfter: "high",
      modelBefore: "claude-opus-4-7",
      modelAfter: "claude-opus-4-7",
      redTest: "src/sub.test.ts",
    };
    const laterCommitRow = {
      type: "directed-fix",
      workflow: "build",
      at: "2020-01-01T00:02:00Z",
      by: "manager",
      words: 60,
      episode: "ep-order",
      step: "build-group-gate",
      attempt: 2,
      why: "multi-commit merge=union episode",
      commit: "bbb2222",
      files: ["src/b.ts"],
      fix: "second commit",
      resume: "build-group-gate",
      effortBefore: "high",
      effortAfter: "xhigh",
      modelBefore: "claude-opus-4-7",
      modelAfter: "claude-opus-4-7",
      redTest: "src/a.test.ts",
    };
    const earlierCommitRow = {
      type: "directed-fix",
      workflow: "build",
      at: "2020-01-01T00:01:00Z",
      by: "manager",
      words: 70,
      episode: "ep-order",
      step: "build-group-gate",
      attempt: 2,
      why: "multi-commit merge=union episode",
      commit: "aaa1111",
      files: ["src/a.ts"],
      fix: "first commit",
      resume: "build-group-gate",
      effortBefore: "medium",
      effortAfter: "high",
      modelBefore: "claude-sonnet-4-6",
      modelAfter: "claude-opus-4-7",
      redTest: "src/a.test.ts",
    };

    // Out-of-order commits + exact duplicate merge=union line.
    fs.appendFileSync(
      statusPath,
      jsonl([
        earlierOffsetRow,
        sameSecondSubsecRow,
        laterCommitRow,
        earlierCommitRow,
        earlierCommitRow,
      ]),
    );

    const sumRes = await run(cwd, [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${statusPath}`,
    ]);
    expect(sumRes.code, sumRes.err).toBe(0);
    const md = fs.readFileSync(path.join(cwd, sumRes.json.file as string), "utf-8");
    expect(md).toContain("## Manager Unsticks");
    const section = md.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
    expect(section).toContain("Episodes: 2 (3 commit rows).");
    expect(section).toContain("`ep-subsec`");
    expect(section).toContain("`ep-order`");
    expect(section).not.toContain("`ep-before`");
    expect(section).toContain("medium → xhigh");
    expect(section).toContain("claude-sonnet-4-6 → claude-opus-4-7");

    const closeRes = await run(cwd, wf("close", "build"));
    expect(closeRes.code, closeRes.err).toBe(0);
    const outcome = writtenOutcome(cwd);
    expect(validate(outcome)).toEqual({ ok: true });
    expect(outcome?.unsticks).toEqual({
      episodes: 2,
      rows: 3,
      list: [
        {
          episode: "ep-subsec",
          commits: 1,
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
        },
        {
          episode: "ep-order",
          commits: 2,
          effortBefore: "medium",
          effortAfter: "xhigh",
          modelBefore: "claude-sonnet-4-6",
          modelAfter: "claude-opus-4-7",
        },
      ],
    });
  });

  it("workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds", async () => {
    // 1. Positive timezone offset in Run 1 (11:00+02:00 = 09:00Z) must not beat Run 2 (10:00Z).
    const cwdOffset = closable("build");
    const baseOffset = git(cwdOffset, "rev-parse", "HEAD~1");
    const statusOffset = path.join(cwdOffset, `${REL}/status.jsonl`);
    write(
      cwdOffset,
      `${REL}/status.jsonl`,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-08T11:00:00+02:00",
          parentSha: baseOffset,
        },
        {
          type: "directed-fix",
          workflow: "build",
          at: "2026-12-08T09:30:00Z",
          by: "manager",
          words: 40,
          episode: "ep-run1-offset",
          step: "build-group-gate",
          attempt: 1,
          why: "run 1 unstick",
          commit: "1111111",
          files: ["src/run1.ts"],
          fix: "run 1 fix",
          resume: "build-group-gate",
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          redTest: "src/run1.test.ts",
        },
        { type: "workflow-failed", workflow: "build", at: "2026-12-08T09:45:00Z" },
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-08T10:00:00Z",
          parentSha: baseOffset,
        },
        {
          type: "directed-fix",
          workflow: "build",
          at: "2026-12-08T10:05:00Z",
          by: "manager",
          words: 45,
          episode: "ep-run2-utc",
          step: "build-group-gate",
          attempt: 1,
          why: "run 2 unstick",
          commit: "2222222",
          files: ["src/run2.ts"],
          fix: "run 2 fix",
          resume: "build-group-gate",
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          redTest: "src/run2.test.ts",
        },
      ]),
    );

    const sumOffset = await run(cwdOffset, [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${statusOffset}`,
    ]);
    expect(sumOffset.code, sumOffset.err).toBe(0);
    const mdOffset = fs.readFileSync(path.join(cwdOffset, sumOffset.json.file as string), "utf-8");
    expect(mdOffset).toContain("## Manager Unsticks");
    const sectionOffset = mdOffset.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
    expect(sectionOffset).toContain("Episodes: 1 (1 commit row).");
    expect(sectionOffset).toContain("`ep-run2-utc`");
    expect(sectionOffset).not.toContain("`ep-run1-offset`");

    const closeOffset = await run(cwdOffset, wf("close", "build"));
    expect(closeOffset.code, closeOffset.err).toBe(0);
    const outcomeOffset = writtenOutcome(cwdOffset);
    expect(validate(outcomeOffset)).toEqual({ ok: true });
    expect(outcomeOffset?.unsticks).toEqual({
      episodes: 1,
      rows: 1,
      list: [
        {
          episode: "ep-run2-utc",
          commits: 1,
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
        },
      ],
    });

    // 2. Whole-second Run 1 (10:00:00Z) must not beat later fractional-second Run 2 (10:00:00.500Z).
    const cwdFrac = closable("build");
    const baseFrac = git(cwdFrac, "rev-parse", "HEAD~1");
    const statusFrac = path.join(cwdFrac, `${REL}/status.jsonl`);
    write(
      cwdFrac,
      `${REL}/status.jsonl`,
      jsonl([
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-08T10:00:00Z",
          parentSha: baseFrac,
        },
        {
          type: "directed-fix",
          workflow: "build",
          at: "2026-12-08T10:00:00.100Z",
          by: "manager",
          words: 40,
          episode: "ep-run1-whole",
          step: "build-group-gate",
          attempt: 1,
          why: "run 1 unstick",
          commit: "3333333",
          files: ["src/whole.ts"],
          fix: "whole fix",
          resume: "build-group-gate",
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          redTest: "src/whole.test.ts",
        },
        { type: "workflow-failed", workflow: "build", at: "2026-12-08T10:00:00.200Z" },
        {
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-08T10:00:00.500Z",
          parentSha: baseFrac,
        },
        {
          type: "directed-fix",
          workflow: "build",
          at: "2026-12-08T10:00:01Z",
          by: "manager",
          words: 45,
          episode: "ep-run2-frac",
          step: "build-group-gate",
          attempt: 1,
          why: "run 2 unstick",
          commit: "4444444",
          files: ["src/frac.ts"],
          fix: "frac fix",
          resume: "build-group-gate",
          effortBefore: "medium",
          effortAfter: "high",
          modelBefore: "claude-opus-4-7",
          modelAfter: "claude-opus-4-7",
          redTest: "src/frac.test.ts",
        },
      ]),
    );

    const sumFrac = await run(cwdFrac, [
      "workflows",
      "summary",
      "--workflow=build",
      `--file=${statusFrac}`,
    ]);
    expect(sumFrac.code, sumFrac.err).toBe(0);
    const mdFrac = fs.readFileSync(path.join(cwdFrac, sumFrac.json.file as string), "utf-8");
    const sectionFrac = mdFrac.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
    expect(sectionFrac).toContain("Episodes: 1 (1 commit row).");
    expect(sectionFrac).toContain("`ep-run2-frac`");
    expect(sectionFrac).not.toContain("`ep-run1-whole`");

    const closeFrac = await run(cwdFrac, wf("close", "build"));
    expect(closeFrac.code, closeFrac.err).toBe(0);
    const outcomeFrac = writtenOutcome(cwdFrac);
    expect(validate(outcomeFrac)).toEqual({ ok: true });
    const unsticksFrac = outcomeFrac?.unsticks as { list: Array<{ episode: string }> } | undefined;
    expect(unsticksFrac?.list.map((e) => e.episode)).toEqual(["ep-run2-frac"]);
  });
});

// ---------------------------------------------------------------------------

describe("bkit workflows close — commit, outbox, comment", () => {
  function started(workflow = "build") {
    const cwd = repo();
    write(
      cwd,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow, at: "2020-01-01T00:00:00Z" }]),
    );
    git(cwd, "add", "-A");
    git(cwd, "commit", "-qm", "start");
    return cwd;
  }

  it("--message commits everything, and bkit:auto appends the auto-route marker", async () => {
    const cwd = started();
    const parent = git(cwd, "rev-parse", "HEAD");
    const r = await run(
      cwd,
      wf("close", "build", "--message=chore(12-export-csv): close-workflow", "--label=bkit:auto"),
    );
    expect(r.code).toBe(0);
    expect(r.json.parentSha).toBe(parent);
    expect(r.json.commit).toBe(git(cwd, "rev-parse", "HEAD"));
    expect(git(cwd, "log", "-1", "--format=%s")).toBe(
      "chore(12-export-csv): close-workflow bkit [auto route]",
    );
    expect(git(cwd, "status", "--porcelain")).toBe("");
  });

  it("--message never commits the bkit.workflows.worktrees.copy entries (.env)", async () => {
    const cwd = started();
    write(cwd, ".env", "SECRET=1\n");
    write(cwd, "a.txt", "changed\n");
    expect((await run(cwd, wf("close", "build", "--message=m"))).code).toBe(0);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).not.toContain(".env");
    expect(git(cwd, "status", "--porcelain")).toBe("?? .env");
  });

  it("--message commits when bkit.workflows.worktrees.copy names a path outside the checkout", async () => {
    const cwd = started();
    write(cwd, "package.json", JSON.stringify(outsideCopy));
    git(cwd, "add", "package.json");
    git(cwd, "commit", "-qm", "outside copy entry");
    write(cwd, ".env", "SECRET=1\n");
    write(cwd, "a.txt", "changed\n");
    const r = await run(cwd, wf("close", "build", "--message=m"));
    expect(r.code).toBe(0);
    expect(git(cwd, "log", "-1", "--format=%s")).toBe("m");
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).toContain("a.txt");
    expect(git(cwd, "status", "--porcelain")).toBe("?? .env");
  });

  it("an exact bkit:auto match only — a near-miss label leaves the subject alone", async () => {
    const cwd = started();
    await run(cwd, wf("close", "build", "--message=m", "--label=bkit:auto-paused"));
    expect(git(cwd, "log", "-1", "--format=%s")).toBe("m");
  });

  it("--verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL", async () => {
    const cwd = started("build");
    fs.appendFileSync(
      statusOf(cwd),
      jsonl([
        { type: "workflow-meta", workflow: "build", at: "2020-01-01T00:00:01Z", pushMode: "LOCAL" },
      ]),
    );
    await run(cwd, wf("close", "build", "--message=m", "--verbose-ci-local"));
    expect(git(cwd, "log", "-1", "--format=%s")).toBe("m bkit [verbose ci]");
  });

  it("--record-step writes the close step's row before workflow-done", async () => {
    const cwd = started("design");
    await run(cwd, wf("close", "design", "--record-step"));
    const kinds = rows(statusOf(cwd)).map((x) => [x.type, x.step].join(":"));
    expect(kinds.slice(-3)).toEqual([
      "step-done:design-close-workflow",
      "completeness:",
      "workflow-done:",
    ]);
  });

  it("--outbox writes the artifact links and telemetry, and --number prints the close comment", async () => {
    const cwd = started();
    const outbox = path.join(cwd, "tmp", "outbox");
    const r = await run(
      cwd,
      wf("close", "build", `--outbox=${outbox}`, "--number=18", "--title=Close Workflow"),
    );
    expect(r.code).toBe(0);
    expect(fs.existsSync(path.join(outbox, "close-artifacts.md"))).toBe(true);
    expect(fs.readFileSync(path.join(outbox, "close-telemetry.md"), "utf-8")).toBe(
      `${r.json.report.join("\n")}\n`,
    );
    expect(r.json.comment).toContain("Step 18 — Close Workflow");
    expect(r.json.comment).toContain("#### Telemetry");
    expect(fs.readFileSync(r.json.commentFile, "utf-8")).toBe(r.json.comment);
    expect(git(cwd, "show", "--name-only", "--format=", "HEAD")).not.toContain("tmp/bkit-comment-");
  });

  it("--number without --outbox is a usage error", async () => {
    expect((await run(started(), wf("close", "build", "--number=18", "--title=t"))).code).toBe(2);
  });

  it("--flush is ship only", async () => {
    expect((await run(started(), wf("close", "build", "--flush", "--outbox=tmp/o"))).code).toBe(2);
  });
});

// ---------------------------------------------------------------------------

describe("bkit workflows close --flush (ship)", () => {
  /** Remote with dev; the main checkout on dev; the feature in `.worktrees/{FID}` with a started run. */
  function shipping(owned: boolean) {
    const cwd = repo();
    const remote = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-remote-")),
    );
    dirs.push(remote);
    git(remote, "init", "-q", "--bare");
    git(cwd, "remote", "set-url", "origin", remote);
    git(cwd, "push", "-q", "origin", "dev");
    const wt = path.join(cwd, ".worktrees", FID);
    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
    write(
      wt,
      `${REL}/status.jsonl`,
      jsonl([{ type: "workflow-started", workflow: "ship", at: "2020-01-01T00:00:00Z" }]),
    );
    const marker = path.join(cwd, ".git", "bkit-outbox", FID, ".worktree-owned");
    if (owned) write(cwd, path.relative(cwd, marker), "");
    const outbox = path.join(cwd, ".git", "bkit-outbox", FID);
    fs.mkdirSync(outbox, { recursive: true });
    const close = [
      ...wf("close", "ship", `--month=${M}`, `--file=${statusOf(wt)}`),
      "--pr-number=42",
      `--squash-sha=${git(wt, "rev-parse", "HEAD")}`,
      `--outbox=${outbox}`,
      "--flush",
      `--branch=feat/${FID}`,
    ];
    return { cwd, remote, wt, close };
  }

  it("fast-forwards local dev after ship DONE and ends finalReturn with the line", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    const summary = path.join(cwd, ".git", "bkit-outbox", FID, "ship-summary.md");
    fs.writeFileSync(summary, "# Ship Summary\n\nShipped.\n");
    const r = await run(wt, [
      ...close,
      "--final-return",
      `--summary-file=${summary}`,
      "--line=After the summary.",
    ]);
    expect(r.code, r.err).toBe(0);
    const tip = git(remote, "rev-parse", "dev");
    expect(git(cwd, "rev-parse", "dev")).toBe(tip);
    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", to: tip, installed: true });
    const text = String(r.json.finalReturn);
    const line = `Local dev: synced to origin/dev (${tip.slice(0, 7)})`;
    expect(text).toContain(line);
    expect(text.indexOf(line)).toBeGreaterThan(text.indexOf("After the summary."));
    expect(text.indexOf(line)).toBeLessThan(text.indexOf("## Suggested Replies"));
  });

  it("a blocked local dev sync still exits 0", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    // `dev` checked out in another worktree: the sync cannot move it.
    git(cwd, "checkout", "-q", "-b", "elsewhere");
    git(cwd, "worktree", "add", "-q", path.join(cwd, ".worktrees", "holds-dev"), "dev");
    const before = git(cwd, "rev-parse", "dev");
    const r = await run(wt, close);
    expect(r.code, r.err).toBe(0);
    expect(r.json.landed).toMatchObject({ ref: "dev", via: "head-push" });
    expect(r.json.localDev).toMatchObject({ state: "blocked", reason: "occupied" });
    expect(git(cwd, "rev-parse", "dev")).toBe(before);
    expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain('"workflow-done"');
  });

  it("a failed frozen install after the fast-forward exits 0 and names the re-run", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-pnpm-")));
    dirs.push(bin);
    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
    // Only the main checkout's install fails; every other call runs as usual.
    fs.writeFileSync(
      path.join(bin, "pnpm"),
      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then exit 1; fi\nexec "${gateRunner}" "$@"\n`,
      { mode: 0o755 },
    );
    const r = await withGhOnPath(bin, () => run(wt, close));
    expect(r.code, r.err).toBe(0);
    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", installed: false });
    expect(r.json.localDev.line).toContain("the dependency install failed");
    expect(r.json.localDev.line).toContain("--frozen-lockfile");
    expect(git(cwd, "rev-parse", "dev")).toBe(git(remote, "rev-parse", "dev"));
  });

  it("the ship close posts its comment before the local dev install runs", async () => {
    const { cwd, wt, close } = shipping(true);
    const summary = path.join(cwd, ".git", "bkit-outbox", FID, "ship-summary.md");
    fs.writeFileSync(summary, "# Ship Summary\n\nShipped.\n");
    const tracked = { ...gatePackage, bkit: { tracker: { default: "github" } } };
    write(cwd, "package.json", JSON.stringify(tracked));
    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
    // One log for both tools: each comment write by gh, and the main checkout's install.
    const gh = ghScript((bin) => [
      `  "api "*) case "$*" in *"/comments --method POST"*) cat >/dev/null; echo comment >> "${bin}/order"; echo '{"id":1,"html_url":"https://github.com/o/r/issues/12"}' ;; *) echo '[]' ;; esac ;;`,
    ]);
    const order = path.join(gh.bin, "order");
    fs.writeFileSync(
      path.join(gh.bin, "pnpm"),
      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then echo install >> "${order}"; exit 0; fi\nexec "${gateRunner}" "$@"\n`,
      { mode: 0o755 },
    );

    const r = await withGhOnPath(gh.bin, () =>
      run(wt, [
        ...close,
        "--number=11",
        "--title=Close Workflow",
        "--post",
        "--final-return",
        `--summary-file=${summary}`,
      ]),
    );

    expect(r.code, r.err).toBe(0);
    expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", installed: true });
    expect(fs.readFileSync(order, "utf-8").trim().split("\n")).toEqual(["comment", "install"]);
    expect(String(r.json.finalReturn)).toContain("Local dev: synced to origin/dev");
  });

  /**
   * A `pnpm` in `bin` that appends to `bin/order`, at the main checkout's install, whether the
   * worktree and the lock exist then; every other call runs as usual.
   */
  function installProbe(cwd: string, wt: string, bin: string) {
    const order = path.join(bin, "order");
    const gateRunner = path.resolve(__dirname, "../../../../../tests/fixtures/gates/pnpm.cjs");
    fs.writeFileSync(
      path.join(bin, "pnpm"),
      `#!/bin/sh\nif [ "$1" = install ] && [ "$(pwd -P)" = "${cwd}" ]; then ${presence("install", cwd, wt, order)}; exit 0; fi\nexec "${gateRunner}" "$@"\n`,
      { mode: 0o755 },
    );
    return () => fs.readFileSync(order, "utf-8").trim().split("\n");
  }

  /**
   * Shell that appends `{label} worktree={yes|no} lock={yes|no}` to `file`. The worktree counts by
   * its `.git` file: a file written below a removed worktree brings the folder back.
   */
  function presence(label: string, cwd: string, wt: string, file: string) {
    const lockFile = path.join(cwd, REL, ".lock");
    return `w=no; [ -f "${wt}/.git" ] && w=yes; l=no; [ -f "${lockFile}" ] && l=yes; echo "${label} worktree=$w lock=$l" >> "${file}"`;
  }

  async function shipLock(cwd: string): Promise<string> {
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    expect(lock.code, lock.err).toBe(0);
    return String(lock.json.token);
  }

  it("the ship close removes the worktree and releases the lock after the local dev install", async () => {
    const { cwd, wt, close } = shipping(true);
    const token = await shipLock(cwd);
    const { bin } = ghScript(() => []);
    const order = installProbe(cwd, wt, bin);

    const r = await withGhOnPath(bin, () => run(wt, [...close, `--token=${token}`]));

    expect(r.code, r.err).toBe(0);
    expect(order()).toEqual(["install worktree=yes lock=yes"]);
    expect(r.json.worktree).toMatchObject({ removed: true, branchDeleted: true });
    expect(fs.existsSync(wt)).toBe(false);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  it("a ship close whose comment step fails still removes the worktree and the lock after the sync", async () => {
    const { cwd, wt, close } = shipping(true);
    const token = await shipLock(cwd);
    const { bin } = ghScript(() => []);
    const order = installProbe(cwd, wt, bin);
    commenting.throwPost = true;
    // As in an installed repo, the comment's body file under `tmp/` leaves the worktree clean.
    fs.appendFileSync(path.join(cwd, ".git", "info", "exclude"), "tmp/\n");

    // The comment step's own error may end the command or become its exit code.
    const failure = await withGhOnPath(bin, () =>
      run(wt, [...close, `--token=${token}`, "--number=11", "--title=Close Workflow", "--post"]),
    ).then(
      (r) => r.err,
      (err: unknown) => String(err),
    );

    expect(failure).toContain("forced comment failure");
    expect(order()).toEqual(["install worktree=yes lock=yes"]);
    expect(fs.existsSync(wt)).toBe(false);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  it("the ship close's comment file outlives the worktree", async () => {
    const { wt, close } = shipping(true);
    const r = await run(wt, [...close, "--number=11", "--title=Close Workflow"]);
    expect(r.code, r.err).toBe(0);
    expect(fs.existsSync(wt)).toBe(false);
    expect(fs.readFileSync(String(r.json.commentFile), "utf-8")).toBe(r.json.comment);
  });

  it("starts the detached min disk clean-up after the close", async () => {
    const { cwd, wt, close } = shipping(true);
    write(cwd, "scripts/cleanup/bkit-disk-prune.mjs", "export default [];\n");
    const cache = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-cache-")));
    dirs.push(cache);
    vi.stubEnv("CI", "");
    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
    vi.stubEnv("XDG_CACHE_HOME", cache);
    vi.stubEnv("XDG_CONFIG_HOME", path.join(cache, "config"));
    const r = await run(wt, close);
    expect(r.code, r.err).toBe(0);
    expect(r.err).toContain("disk prune");
    const stamps = fs
      .readdirSync(path.join(cache, "bkit"))
      .filter((n) => /^disk-prune-min-.*\.stamp$/.test(n));
    expect(stamps.length).toBeGreaterThanOrEqual(1);
  });

  it("preserves newer feature work when closing an already merged PR", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    write(wt, "new-fix.ts", "export const fix = true;\n");
    git(wt, "add", "new-fix.ts");
    git(wt, "commit", "-qm", "fix: work after merged PR");
    const newer = git(wt, "rev-parse", "HEAD");
    const result = await run(wt, close);
    expect(result.code, result.err).toBe(0);
    expect(result.json.worktree).toMatchObject({ removed: false, branchDeleted: false });
    expect(fs.existsSync(wt)).toBe(true);
    expect(git(cwd, "rev-parse", `feat/${FID}`)).toBe(newer);
    expect(fs.readFileSync(path.join(wt, "new-fix.ts"), "utf-8")).toBe(
      "export const fix = true;\n",
    );
    expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain('"workflow-done"');
    expect(git(remote, "ls-tree", "dev", "new-fix.ts")).toBe("");
  });

  it("preserves unlanded file deletions and ledger additions on close", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    git(wt, "rm", "-q", "a.txt");
    git(wt, "commit", "-qm", "fix: feature deletes a file");
    const result = await run(wt, close);
    expect(result.code, result.err).toBe(0);
    expect(fs.existsSync(wt)).toBe(true);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
    expect(fs.existsSync(path.join(wt, "a.txt"))).toBe(false);
    expect(git(remote, "show", "dev:a.txt")).toBe("base");
    expect(result.json.worktree).toMatchObject({ removed: false, branchDeleted: false });

    const rowsOnly = shipping(true);
    const ledger = '{"key":"feature-row","ts":123}\n';
    write(rowsOnly.wt, "events.jsonl", ledger);
    git(rowsOnly.wt, "add", "events.jsonl");
    git(rowsOnly.wt, "commit", "-qm", "feat: feature ledger row");
    const ledgerResult = await run(rowsOnly.wt, rowsOnly.close);
    expect(ledgerResult.code, ledgerResult.err).toBe(0);
    expect(ledgerResult.json.worktree).toMatchObject({ removed: false, branchDeleted: false });
    expect(fs.readFileSync(path.join(rowsOnly.wt, "events.jsonl"), "utf-8")).toBe(ledger);
    expect(git(rowsOnly.remote, "show", "dev:events.jsonl")).not.toContain("feature-row");
  });

  it("preserves dirty work and uncertain branch evidence during close", async () => {
    const dirty = shipping(true);
    write(dirty.wt, "a.txt", "uncommitted edit\n");
    write(dirty.wt, "untracked.txt", "only copy\n");
    const lock = await run(dirty.cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    expect(lock.code).toBe(0);
    const dirtyResult = await run(dirty.wt, [...dirty.close, `--token=${lock.json.token}`]);
    expect(dirtyResult.code, dirtyResult.err).toBe(0);
    expect(dirtyResult.json.worktree).toMatchObject({ removed: false, branchDeleted: false });
    expect(fs.readFileSync(path.join(dirty.wt, "a.txt"), "utf-8")).toBe("uncommitted edit\n");
    expect(fs.readFileSync(path.join(dirty.wt, "untracked.txt"), "utf-8")).toBe("only copy\n");
    expect(fs.existsSync(path.join(dirty.cwd, REL, ".lock"))).toBe(false);
    expect(git(dirty.remote, "show", `dev:${REL}/status.jsonl`)).toContain('"workflow-done"');

    const uncertain = shipping(true);
    const original = git(uncertain.wt, "rev-parse", "HEAD");
    removing.onEnter = () => {
      git(
        uncertain.cwd,
        "remote",
        "set-url",
        "origin",
        path.join(uncertain.cwd, "unreadable-origin.git"),
      );
    };
    const uncertainResult = await run(uncertain.wt, uncertain.close);
    expect(uncertainResult.code, uncertainResult.err).toBe(0);
    expect(uncertainResult.json.worktree).toMatchObject({ removed: false, branchDeleted: false });
    expect(fs.existsSync(uncertain.wt)).toBe(true);
    expect(git(uncertain.cwd, "rev-parse", `feat/${FID}`)).toBe(original);
    expect(uncertainResult.err).toMatch(/fetch|uncertain|unavailable|cannot.*read/i);
  });

  it("preserves a local feature ref changed after its cleanup proof", async () => {
    const { cwd, wt, close } = shipping(true);
    const candidate = path.join(cwd, "race-candidate");
    git(cwd, "worktree", "add", "-q", candidate, "-b", "race-candidate", `feat/${FID}`);
    write(candidate, "raced-fix.ts", "export const raced = true;\n");
    git(candidate, "add", "raced-fix.ts");
    git(candidate, "commit", "-qm", "fix: concurrent local feature work");
    const raced = git(candidate, "rev-parse", "HEAD");
    git(cwd, "worktree", "remove", candidate);
    const realGit = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
    const bin = path.join(cwd, "race-bin");
    fs.mkdirSync(bin);
    fs.symlinkSync(
      path.resolve(__dirname, "../../../../../tests/fixtures/gh/bin/gh"),
      path.join(bin, "git"),
    );
    const racedMarker = path.join(bin, "raced");
    const body = path.join(bin, "git-body.sh");
    fs.writeFileSync(
      body,
      [
        `case "$*" in`,
        `  *"update-ref -d refs/heads/feat/${FID}"*|*"branch -D feat/${FID}"*)`,
        `    if [ ! -f '${racedMarker}' ]; then '${realGit}' -C '${cwd}' update-ref 'refs/heads/feat/${FID}' '${raced}'; : > '${racedMarker}'; fi ;;`,
        `esac`,
        `exec '${realGit}' "$@"`,
      ].join("\n"),
    );
    const savedPath = process.env.PATH;
    const savedBody = process.env.BKIT_FAKE_TOOL_SCRIPT;
    try {
      process.env.PATH = [bin, savedPath].join(path.delimiter);
      process.env.BKIT_FAKE_TOOL_SCRIPT = body;
      const result = await run(wt, close);
      expect(result.code, result.err).toBe(0);
      expect(fs.existsSync(racedMarker)).toBe(true);
      expect(git(cwd, "rev-parse", `refs/heads/feat/${FID}`)).toBe(raced);
      expect(result.json.worktree.branchDeleted).toBe(false);
      expect(git(cwd, "show", `feat/${FID}:raced-fix.ts`)).toBe("export const raced = true;");
    } finally {
      restoreEnvironment("PATH", savedPath);
      restoreEnvironment("BKIT_FAKE_TOOL_SCRIPT", savedBody);
    }
  });

  it("lands ONE DONE commit on dev carrying the book, then removes the worktree and branch", async () => {
    const { cwd, remote, wt, close } = shipping(true);
    const head = git(cwd, "rev-parse", "HEAD");
    const r = await run(wt, close);
    expect(r.code).toBe(0);
    expect(git(remote, "log", "-1", "--format=%s", "dev")).toBe(
      "docs(12-export-csv): ship DONE bkit [skip ci]",
    );
    const landed = git(remote, "show", `dev:${REL}/status.jsonl`);
    expect(landed).toContain('"workflow-done"');
    expect(landed).toContain('"ship-close-workflow"');
    // The main checkout is on dev: it follows origin/dev by that one commit.
    expect(git(cwd, "rev-parse", "HEAD")).toBe(git(remote, "rev-parse", "dev"));
    expect(git(cwd, "rev-parse", "HEAD^")).toBe(head);
    expect(r.json.landed).toEqual({ ref: "dev", via: "head-push" });
    expect(r.json.worktree).toMatchObject({ removed: true, branchDeleted: true });
    expect(fs.existsSync(wt)).toBe(false);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
    expect(fs.existsSync(path.join(cwd, ".worktrees", `_land-${FID}`))).toBe(false);
  });

  it("a close that did not land keeps the lock, the worktree and the branch for the Failure Path", async () => {
    const { cwd, wt, close } = shipping(true);
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    git(cwd, "remote", "set-url", "--push", "origin", path.join(cwd, "no-such-remote"));
    const r = await run(wt, [...close, `--token=${lock.json.token}`]);
    expect(r.code).toBe(10);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(true);
    expect(fs.existsSync(wt)).toBe(true);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).not.toBe("");
  });

  it("a close that landed releases the lock", async () => {
    const { cwd, wt, close } = shipping(true);
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    const r = await run(wt, [...close, `--token=${lock.json.token}`]);
    expect(r.code).toBe(0);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  it("removes the worktree before it releases the lock", async () => {
    const { cwd, wt, close } = shipping(true);
    const lock = await run(cwd, [
      "locks",
      "acquire",
      "--kind=workflow",
      "--workflow=ship",
      `--fid=${FID}`,
    ]);
    const seen: { lock: boolean; worktree: boolean }[] = [];
    removing.onEnter = () =>
      seen.push({ lock: fs.existsSync(path.join(cwd, REL, ".lock")), worktree: fs.existsSync(wt) });
    const r = await run(wt, [...close, `--token=${lock.json.token}`]);
    expect(r.code).toBe(0);
    expect(seen).toEqual([{ lock: true, worktree: true }]);
    expect(fs.existsSync(wt)).toBe(false);
    expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
  });

  describe("close PR (dev refused the push)", () => {
    /** A bare remote that refuses every push to dev, and a gh on PATH that records its calls. */
    function refusedDev(base: "dev" | "none") {
      const s = shipping(true);
      fs.writeFileSync(
        path.join(s.remote, "hooks", "pre-receive"),
        '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n',
        { mode: 0o755 },
      );
      return { ...s, ...ghStub(`ship-close/${FID}`, base) };
    }
    const withGh = withGhOnPath;

    it("closePr with base dev still merges", async () => {
      const { wt, close, bin, calls } = refusedDev("dev");
      const r = await withGh(bin, () => run(wt, close));
      expect(r.code).toBe(0);
      expect(r.json.landed).toEqual({ ref: `ship-close/${FID}`, via: "close-pr" });
      expect(calls().some((c) => c.startsWith("pr merge"))).toBe(true);
      expect(calls().find((c) => c.startsWith("pr create"))).toContain(
        `--title docs(${FID}): ship DONE`,
      );
    });

    it("a second refused close for one FID reuses the open ship-close PR", async () => {
      const { remote, wt, close, bin, calls } = refusedDev("dev");
      leftBranch(remote, `ship-close/${FID}`, {
        [`${REL}/ship-earlier.md`]: "# Earlier close\n",
      });
      const r = await withGh(bin, () => run(wt, close));
      expect(r.code, r.err).toBe(0);
      expect(r.json.landed).toMatchObject({ ref: `ship-close/${FID}` });
      expect(calls().filter((c) => c.startsWith("pr create"))).toEqual([]);
      const tip = git(remote, "rev-parse", `ship-close/${FID}`);
      expect(calls().find((c) => c.startsWith("pr merge"))).toContain(`--match-head-commit ${tip}`);
      expect(git(remote, "show", `ship-close/${FID}:${REL}/ship-earlier.md`)).toBe(
        "# Earlier close",
      );
    });

    it("a second refused close waits for the reused PR head to reach the pushed tip before merging", async () => {
      const s = shipping(true);
      fs.writeFileSync(path.join(s.remote, "hooks", "pre-receive"), DEV_ONLY_HOOK, {
        mode: 0o755,
      });
      const branch = `ship-close/${FID}`;
      const leftover = leftBranch(s.remote, branch, {
        [`${REL}/ship-earlier.md`]: "# Earlier close\n",
      });
      // The first two reads (the reuse probe, then the merge's own re-read) still see the
      // leftover tip, as GitHub does until it has moved the PR's head; later reads see the push.
      const open = `{"number":9,"url":"https://github.com/o/r/pull/9","state":"OPEN","baseRefName":"dev","headRefName":"${branch}","headRefOid":"'"$oid"'","isCrossRepository":false}`;
      const read = [
        `n=$(cat "$0.reads" 2>/dev/null || echo 0); n=$((n+1)); echo $n > "$0.reads"`,
        `if [ $n -le 2 ]; then oid=${leftover}; else oid=$(git --git-dir="${s.remote}" rev-parse refs/heads/${branch}); : > "$0.seen"; fi`,
      ].join("; ");
      const gh = ghScript(() => [
        `  "pr list") ${read}; echo '[${open}]' ;;`,
        `  "pr view") if [ -f "$0.merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else ${read}; echo '${open}'; fi ;;`,
        `  "pr merge") pushed=$(git --git-dir="${s.remote}" rev-parse refs/heads/${branch}); case "$*" in *"--match-head-commit $pushed"*) if [ -f "$0.seen" ]; then : > "$0.merged"; exit 0; fi ;; esac; echo "Head branch was modified" >&2; exit 1 ;;`,
      ]);
      const r = await withGhOnPath(gh.bin, () => run(s.wt, s.close));
      expect(r.code, r.err).toBe(0);
      expect(r.json.landed).toEqual({ ref: branch, via: "close-pr" });
      const pushed = git(s.remote, "rev-parse", branch);
      expect(pushed).not.toBe(leftover);
      expect(gh.calls().filter((c) => c.includes(`--match-head-commit ${pushed}`))).toHaveLength(1);
    });

    it("an unmerged close PR reports localDev pending and fetches nothing", async () => {
      const { cwd, wt, close, bin } = refusedDev("none");
      const realGit = spawnSync("sh", ["-c", "command -v git"], {
        encoding: "utf-8",
      }).stdout.trim();
      const calls = path.join(bin, "git-calls");
      fs.writeFileSync(
        path.join(bin, "git"),
        `#!/bin/sh\necho "$*" >> "${calls}"\nexec "${realGit}" "$@"\n`,
        { mode: 0o755 },
      );
      const before = git(cwd, "rev-parse", "dev");
      const r = await withGh(bin, () => run(wt, close));
      expect(r.code, r.err).toBe(0);
      expect(r.json.localDev).toMatchObject({ state: "pending", reason: "close-pr-open" });
      expect(r.json.localDev.line).toContain("landing pending on close PR #9");
      const made = fs.readFileSync(calls, "utf-8").split("\n");
      const published = made.findIndex((c) => c.includes(`HEAD:refs/heads/ship-close/${FID}`));
      expect(published).toBeGreaterThanOrEqual(0);
      expect(made.slice(published + 1).filter((c) => /\bfetch\b.*\bdev\b/.test(c))).toEqual([]);
      expect(git(cwd, "rev-parse", "dev")).toBe(before);
    });

    it("a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch", async () => {
      const { cwd, wt, close, bin } = refusedDev("none");
      const token = await shipLock(cwd);
      const tracked = { ...gatePackage, bkit: { tracker: { default: "github" } } };
      write(cwd, "package.json", JSON.stringify(tracked));
      // In front of the PR stub: the comment calls are answered here, all others by the stub.
      const order = path.join(bin, "order");
      fs.renameSync(path.join(bin, "gh"), path.join(bin, "gh-pr"));
      fs.writeFileSync(
        path.join(bin, "gh"),
        `#!/bin/sh\nif [ "$1" = api ]; then case "$*" in *"/comments --method POST"*) cat >/dev/null; ${presence("comment", cwd, wt, order)}; echo '{"id":1,"html_url":"https://github.com/o/r/issues/12"}' ;; *) echo '[]' ;; esac; exit 0; fi\nexec "${bin}/gh-pr" "$@"\n`,
        { mode: 0o755 },
      );

      const r = await withGh(bin, () =>
        run(wt, [...close, `--token=${token}`, "--number=11", "--title=Close Workflow", "--post"]),
      );

      expect(r.code, r.err).toBe(0);
      expect(r.json.landed).toEqual({ ref: `ship-close/${FID}`, via: "close-pr-open" });
      expect(fs.readFileSync(order, "utf-8").trim().split("\n")).toEqual([
        "comment worktree=yes lock=yes",
      ]);
      expect(fs.existsSync(wt)).toBe(true);
      expect(git(cwd, "branch", "--list", `feat/${FID}`)).not.toBe("");
      expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
    });

    it("closePr refuses when the PR base is unknown", async () => {
      const { wt, close, bin, calls } = refusedDev("none");
      const r = await withGh(bin, () => run(wt, close));
      expect(r.code).toBe(0);
      expect(r.json.landed).toEqual({ ref: `ship-close/${FID}`, via: "close-pr-open" });
      expect(r.err).toContain("not merged");
      expect(calls().filter((c) => c.startsWith("pr merge"))).toEqual([]);
    });
  });

  it("leaves a worktree no workflow created, and its branch, in place", async () => {
    const { cwd, wt, close } = shipping(false);
    const r = await run(wt, close);
    expect(r.code).toBe(0);
    expect(r.json.worktree).toMatchObject({ removed: false, reason: "not-owned" });
    expect(fs.realpathSync(String(r.json.worktree.branchBlockedBy))).toBe(fs.realpathSync(wt));
    expect(fs.existsSync(wt)).toBe(true);
    expect(git(cwd, "branch", "--list", `feat/${FID}`)).not.toBe("");
  });
});
