import { spawn, spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { CommandError, runCommand } from "../lib";
import {
  EXIT_BAD_REPORT,
  EXIT_ROWS_MISSING,
  EXIT_ROW_REFUSED,
  appendLedgerRows,
  bookPathspecs,
  checkOnlyBookkeeping,
  commitBookkeeping,
  commitOwnSet,
  ledgersCommand,
  listRecords,
  newRecord,
  ownSet,
  readParkedCommits,
  readRecord,
  removeParkedCommits,
  retriggerCommit,
  unionLedgers,
  writeParkedCommits,
  writeRecord,
} from "./ledgers";
import { COMMANDS } from "../registry";
import { NO_MARKERS_REASON } from "./plan-blocks";
import { localLimit } from "../../../../../vitest.timeout-budget";

// Set by one test: a commit then waits this many seconds for a foreign `index.lock`.
const fault = vi.hoisted(() => ({ indexLockWaitS: undefined as number | undefined }));

vi.mock("../../shared/timeouts", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
  const real: Record<string, number> = actual.TIMEOUTS;
  return {
    ...actual,
    TIMEOUTS: {
      ...actual.TIMEOUTS,
      get OWN_COMMIT_INDEX_LOCK_WAIT_S() {
        return fault.indexLockWaitS ?? real.OWN_COMMIT_INDEX_LOCK_WAIT_S;
      },
    },
  };
});

const dirs: string[] = [];
afterEach(() => {
  fault.indexLockWaitS = undefined;
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

const git = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();

function tmp() {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ledgers-")));
  dirs.push(d);
  return d;
}

function repo(dir = path.join(tmp(), "repo")) {
  fs.mkdirSync(dir, { recursive: true });
  git(dir, "init", "-q", "-b", "main");
  git(dir, "config", "user.email", "t@t.t");
  git(dir, "config", "user.name", "t");
  return dir;
}

const put = (root: string, rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), body);
};
const add = (root: string, rel: string, body: string) =>
  fs.appendFileSync(path.join(root, rel), body);
const commitAll = (root: string, msg = "init") => {
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", msg);
};
const head = (root: string) => git(root, "rev-parse", "HEAD");
const stat = (root: string) => git(root, "show", "--stat", "--summary", "HEAD");
const staged = (root: string) => git(root, "diff", "--cached", "--name-only");

async function run(cwd: string, argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(["ledgers", ...argv, "--json"], [ledgersCommand], {
    classicVerbs: new Set(),
    cwd,
    io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
  });
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

/** A verified invocation of `workflow`'s `step` (run-bound, so an orchestrator step has no agent), for appends that need one. */
async function invoke(r: string, workflow: string, step: string, extra: string[] = []) {
  const rel = "docs/plans/202611/logs/860-x/status.jsonl";
  if (!fs.existsSync(path.join(r, rel)))
    put(
      r,
      rel,
      `${JSON.stringify({ type: "workflow-started", workflow, at: "2026-11-09T10:00:00Z" })}\n`,
    );
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(
    [
      "status",
      "invocation",
      `--workflow=${workflow}`,
      `--step=${step}`,
      `--file=${rel}`,
      ...extra,
      "--json",
    ],
    COMMANDS,
    {
      classicVerbs: new Set(["status"]),
      cwd: r,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    },
  );
  expect(code, err.join("")).toBe(0);
  return (JSON.parse(out.join("")) as { invocation: string }).invocation;
}

const commitArgs = (root: string, ...flags: string[]) => ["commit", `--root=${root}`, ...flags];

describe("bkit ledgers commit (tests/book-commit.bats)", () => {
  it("modified ledger under the FID logdir is staged and committed", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446-book/status.jsonl", '{"a":1}\n');
    commitAll(r);
    add(r, "docs/plans/202608/logs/446-book/status.jsonl", '{"a":2}\n');
    const before = head(r);
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=446-book",
        "--scope=core",
        "--mode=commit",
        "--message=test commit",
      ),
    );
    expect(res.code).toBe(0);
    expect(head(r)).not.toBe(before);
    expect(stat(r)).toContain("status.jsonl");
    expect(res.json).toMatchObject({ outcome: "committed", commit: head(r) });
  });

  it("tracked-but-deleted skill mirror is staged as a deletion (scope=full)", async () => {
    const r = repo();
    put(r, ".claude/skills/foo.md", "x\n");
    put(r, "docs/plans/202608/logs/446d/status.jsonl", "{}\n");
    commitAll(r);
    fs.rmSync(path.join(r, ".claude/skills/foo.md"));
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=446d",
        "--scope=full",
        "--mode=commit",
        "--message=deletion test",
      ),
    );
    expect(res.code).toBe(0);
    expect(stat(r)).toContain("delete mode");
    expect(stat(r)).toContain("foo.md");
  });

  it("brand-new untracked ledger is staged and committed", async () => {
    const r = repo();
    put(r, "README.md", "x\n");
    commitAll(r);
    put(r, ".bkit/newledger.jsonl", '{"x":1}\n');
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=nomatch",
        "--scope=full",
        "--mode=commit",
        "--message=new ledger test",
      ),
    );
    expect(res.code).toBe(0);
    expect(stat(r)).toContain("newledger.jsonl");
  });

  it("unmatched plan-logs glob does not abort the sweep of other ledgers", async () => {
    const r = repo();
    put(r, "README.md", "x\n");
    commitAll(r);
    put(r, ".bkit/onlyledger.jsonl", '{"only":1}\n');
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=nomatch",
        "--scope=full",
        "--mode=commit",
        "--message=sweep",
      ),
    );
    expect(res.code).toBe(0);
    expect(stat(r)).toContain("onlyledger.jsonl");
  });

  it("path containing a space is staged and committed", async () => {
    const r = repo();
    put(r, "README.md", "x\n");
    commitAll(r);
    put(r, "docs/plans/202608/logs/446-space/my status.jsonl", '{"a":1}\n');
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=446-space",
        "--scope=core",
        "--mode=commit",
        "--message=space test",
      ),
    );
    expect(res.code).toBe(0);
    expect(stat(r)).toContain("446-space/my status.jsonl");
  });

  it("nothing changed: exit 0, 'nothing to commit', no new commit", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446n/status.jsonl", '{"a":1}\n');
    commitAll(r);
    const before = head(r);
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=446n",
        "--scope=core",
        "--mode=commit",
        "--message=should not create",
      ),
    );
    expect(res.code).toBe(0);
    expect(res.err).toContain("nothing to commit");
    expect(res.json).toMatchObject({ outcome: "nothing-to-commit", commit: null });
    expect(head(r)).toBe(before);
  });

  it("staging failure: exit 4 and no commit is created, no false success", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446f/status.jsonl", "{}\n");
    commitAll(r);
    add(r, "docs/plans/202608/logs/446f/status.jsonl", '{"more":1}\n');
    const before = head(r);
    // A held index.lock makes `git add` refuse for every uid, root included.
    fs.writeFileSync(path.join(r, ".git/index.lock"), "");
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=446f",
        "--scope=core",
        "--mode=commit",
        "--message=should fail",
      ),
    );
    fs.rmSync(path.join(r, ".git/index.lock"));
    expect(res.code).toBe(4);
    expect(res.err).not.toContain("nothing to commit");
    expect(head(r)).toBe(before);
  });

  it("a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446l/status.jsonl", "{}\n");
    commitAll(r);
    add(r, "docs/plans/202608/logs/446l/status.jsonl", '{"more":1}\n');
    put(r, "docs/plans/202608/logs/446l/status.jsonl.bkit-lock", "");
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=446l",
        "--scope=core",
        "--mode=commit",
        "--message=lock test",
      ),
    );
    expect(res.code).toBe(0);
    const files = git(r, "show", "--name-only", "--format=", "HEAD");
    expect(files).toContain("status.jsonl");
    expect(files).not.toContain("status.jsonl.bkit-lock");
    expect(git(r, "ls-files", "--", "*.bkit-lock")).toBe("");
  });

  it("a --fid that climbs out of the log folder is refused and commits nothing", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446-book/status.jsonl", '{"a":1}\n');
    commitAll(r);
    put(r, "src/app.ts", "export {};\n");
    const before = head(r);
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=../../../..",
        "--scope=core",
        "--mode=commit",
        "--message=climb",
      ),
    );
    expect(res.code).toBe(2);
    expect(res.err).toContain("--fid");
    expect(head(r)).toBe(before);
    expect(git(r, "show", "--name-only", "--format=", "HEAD")).not.toContain("src/app.ts");
  });

  it("a --month that is not six digits is refused and commits nothing", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446-book/status.jsonl", '{"a":1}\n');
    commitAll(r);
    add(r, "docs/plans/202608/logs/446-book/status.jsonl", '{"a":2}\n');
    const before = head(r);
    const res = await run(
      r,
      commitArgs(r, "--month=*", "--fid=446-book", "--scope=core", "--mode=commit"),
    );
    expect(res.code).toBe(2);
    expect(res.err).toContain("--month");
    expect(head(r)).toBe(before);
  });

  it("a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446l/status.jsonl", "{}\n");
    put(r, "docs/plans/202608/logs/446l/status.jsonl.bkit-lock", "");
    commitAll(r);
    fs.rmSync(path.join(r, "docs/plans/202608/logs/446l/status.jsonl.bkit-lock"));
    add(r, "docs/plans/202608/logs/446l/status.jsonl", '{"more":1}\n');
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=446l",
        "--scope=core",
        "--mode=commit",
        "--message=lock deletion",
      ),
    );
    expect(res.code).toBe(0);
    const files = git(r, "show", "--name-status", "--format=", "HEAD");
    expect(files).toMatch(/^D\s+docs\/plans\/202608\/logs\/446l\/status\.jsonl\.bkit-lock$/m);
    expect(git(r, "ls-files", "--", "*.bkit-lock")).toBe("");
  });

  it("empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit", async () => {
    const r = repo();
    put(r, "README.md", "x\n");
    commitAll(r);
    put(r, "unrelated.txt", "staged\n");
    git(r, "add", "unrelated.txt");
    const before = head(r);
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=nope",
        "--scope=core",
        "--mode=commit",
        "--message=empty test",
      ),
    );
    expect(res.code).toBe(6);
    expect(head(r)).toBe(before);
    expect(staged(r)).toContain("unrelated.txt");
  });

  it("empty pathspec list under commit-allow-empty also exits 6, no commit created", async () => {
    const r = repo();
    put(r, "README.md", "x\n");
    commitAll(r);
    const before = head(r);
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=nope",
        "--scope=full",
        "--mode=commit-allow-empty",
        "--message=ce test",
      ),
    );
    expect(res.code).toBe(6);
    expect(head(r)).toBe(before);
  });

  it("--mode=stage stages the sweep but creates no commit", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446s/status.jsonl", "{}\n");
    commitAll(r);
    add(r, "docs/plans/202608/logs/446s/status.jsonl", '{"m":1}\n');
    const before = head(r);
    const res = await run(
      r,
      commitArgs(r, "--month=202608", "--fid=446s", "--scope=core", "--mode=stage"),
    );
    expect(res.code).toBe(0);
    expect(res.json.outcome).toBe("staged");
    expect(head(r)).toBe(before);
    expect(staged(r)).toContain("status.jsonl");
  });

  it("top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full", async () => {
    const r = repo();
    // bkit's own package.json shape: the engine hardcodes neither file.
    put(
      r,
      "package.json",
      JSON.stringify({
        bkit: { testing: { ciSkipPaths: ["CHANGELOG.md", "README.md"] } },
      }),
    );
    put(r, "docs/plans/202610/logs/452d/status.jsonl", "{}\n");
    put(r, "docs/architecture.md", "a\n");
    put(r, "CHANGELOG.md", "a\n");
    put(r, "README.md", "a\n");
    commitAll(r);
    add(r, "docs/architecture.md", "b\n");
    add(r, "CHANGELOG.md", "b\n");
    add(r, "README.md", "b\n");
    add(r, "docs/plans/202610/logs/452d/status.jsonl", '{"a":1}\n');
    git(r, "switch", "-q", "-c", "feat/452d");
    const base = ["--month=202610", "--fid=452d", "--mode=commit"];

    expect((await run(r, commitArgs(r, ...base, "--scope=core", "--message=core"))).code).toBe(0);
    expect(stat(r)).not.toContain("architecture.md");
    expect(stat(r)).not.toContain("CHANGELOG.md");
    add(r, "docs/plans/202610/logs/452d/status.jsonl", '{"a":2}\n');
    expect((await run(r, commitArgs(r, ...base, "--scope=full", "--message=full"))).code).toBe(0);
    expect(stat(r)).not.toContain("architecture.md");
    expect(stat(r)).not.toContain("CHANGELOG.md");
    expect((await run(r, commitArgs(r, ...base, "--scope=pr", "--message=pr"))).code).toBe(0);
    expect(stat(r)).toContain("docs/architecture.md");
    expect(stat(r)).toContain("CHANGELOG.md");
    expect(stat(r)).toContain("README.md");
  });

  it("scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list", async () => {
    const r = repo();
    put(
      r,
      "package.json",
      JSON.stringify({
        bkit: { testing: { ciSkipPaths: ["CHANGES.md", "notes/*.md"] } },
      }),
    );
    put(r, "docs/plans/202610/logs/452k/status.jsonl", "{}\n");
    put(r, "CHANGES.md", "a\n");
    put(r, "notes/today.md", "a\n");
    put(r, "notes/deep/old.md", "a\n");
    put(r, "src/a.ts", "a\n");
    commitAll(r);
    add(r, "CHANGES.md", "b\n");
    add(r, "notes/today.md", "b\n");
    add(r, "notes/deep/old.md", "b\n");
    add(r, "src/a.ts", "b\n");
    add(r, "docs/plans/202610/logs/452k/status.jsonl", '{"a":1}\n');
    git(r, "switch", "-q", "-c", "feat/452k");
    const res = await run(
      r,
      commitArgs(r, "--month=202610", "--fid=452k", "--scope=pr", "--mode=commit", "--message=pr"),
    );
    expect(res.code).toBe(0);
    expect(stat(r)).toContain("CHANGES.md");
    expect(stat(r)).toContain("notes/today.md");
    // `*` in a package.json glob matches one folder, as in minPushPaths.
    expect(stat(r)).not.toContain("notes/deep/old.md");
    expect(stat(r)).not.toContain("src/a.ts");
  });

  it("scope=pr does not reach nested docs (another FID's plan, docs/templates/**)", async () => {
    const r = repo();
    put(r, "docs/plans/202610/logs/452n/status.jsonl", "{}\n");
    put(r, "docs/plans/202609/other-plan.md", "a\n");
    put(r, "docs/templates/bkit-plan.md", "a\n");
    commitAll(r);
    add(r, "docs/plans/202609/other-plan.md", "b\n");
    add(r, "docs/templates/bkit-plan.md", "b\n");
    add(r, "docs/plans/202610/logs/452n/status.jsonl", '{"a":1}\n');
    git(r, "switch", "-q", "-c", "feat/452n");
    const res = await run(
      r,
      commitArgs(r, "--month=202610", "--fid=452n", "--scope=pr", "--mode=commit", "--message=pr"),
    );
    expect(res.code).toBe(0);
    expect(stat(r)).not.toContain("other-plan.md");
    expect(stat(r)).not.toContain("bkit-plan.md");
  });

  it.each([
    ["main", ["switch", "-q", "main"]],
    ["dev", ["switch", "-q", "-c", "dev"]],
    ["a detached HEAD", ["switch", "-q", "--detach"]],
  ])(
    "scope=pr refuses to commit on %s (exit 12) with nothing committed",
    async (_where, switchArgs) => {
      const r = repo();
      put(r, "docs/plans/202610/logs/452p/status.jsonl", "{}\n");
      commitAll(r);
      git(r, ...switchArgs);
      add(r, "docs/plans/202610/logs/452p/status.jsonl", '{"a":1}\n');
      const before = head(r);
      const res = await run(
        r,
        commitArgs(
          r,
          "--month=202610",
          "--fid=452p",
          "--scope=pr",
          "--mode=commit",
          "--message=pr",
        ),
      );
      expect(res.code).toBe(12);
      expect(res.err).toContain("refusing");
      expect(head(r)).toBe(before);
    },
  );

  it.each([
    [["--scope=wide", "--mode=commit", "--message=m"], "--scope must be"],
    [["--scope=core", "--mode=push", "--message=m"], "--mode must be"],
    [["--scope=core", "--mode=commit"], "--message is required"],
  ])("usage error %j exits 2", async (flags, problem) => {
    const r = repo();
    const res = await run(r, commitArgs(r, "--month=202610", "--fid=x", ...flags));
    expect(res.code).toBe(2);
    expect(res.err).toContain(problem);
  });

  it("root that is not a directory or not a repo exits 3", async () => {
    const t = tmp();
    const base = ["--month=202610", "--fid=x", "--scope=core", "--mode=stage"];
    expect((await run(t, commitArgs(path.join(t, "missing"), ...base))).code).toBe(3);
    expect((await run(t, commitArgs(t, ...base))).code).toBe(3);
  });

  it("--root defaults to the working directory", async () => {
    const r = repo();
    put(r, ".bkit/x.jsonl", "{}\n");
    const res = await run(r, [
      "commit",
      "--month=202610",
      "--fid=x",
      "--scope=core",
      "--mode=commit",
      "--message=m",
    ]);
    expect(res.code).toBe(0);
    expect(stat(r)).toContain(".bkit/x.jsonl");
  });

  it("--stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/1-a/status.jsonl", "{}\n");
    put(r, "src.ts", "a\n");
    commitAll(r);
    add(r, "src.ts", "b\n");
    put(r, ".bkit/new.jsonl", "{}\n");
    put(r, "scratch.txt", "x\n");
    const before = head(r);
    const base = ["--month=202608", "--fid=1-a", "--scope=full", "--mode=stage"];

    expect((await run(r, commitArgs(r, ...base))).code).toBe(0);
    expect(staged(r).split("\n")).toEqual([".bkit/new.jsonl"]);

    const res = await run(r, commitArgs(r, ...base, "--stage-tracked-updates"));
    expect(res.code).toBe(0);
    expect(res.json.outcome).toBe("staged");
    expect(staged(r).split("\n").sort()).toEqual([".bkit/new.jsonl", "src.ts"]);
    expect(head(r)).toBe(before);
  });

  it("--stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/1-a/status.jsonl", "{}\n");
    put(r, "src.ts", "a\n");
    commitAll(r);
    add(r, "src.ts", "b\n");
    add(r, "docs/plans/202608/logs/1-a/status.jsonl", "{}\n");
    put(r, "scratch.txt", "x\n");
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=1-a",
        "--scope=full",
        "--mode=commit",
        "--stage-tracked-updates",
        "--message=chore(1-a): conflict-resolve bkit [skip ci]",
      ),
    );
    expect(res.code).toBe(0);
    expect(res.json.outcome).toBe("committed");
    expect(git(r, "show", "--name-only", "--format=", "HEAD").split("\n").sort()).toEqual([
      "docs/plans/202608/logs/1-a/status.jsonl",
      "src.ts",
    ]);
    expect(git(r, "status", "--porcelain")).toBe("?? scratch.txt");
  });

  it("--stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed", async () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/1-a/status.jsonl", "{}\n");
    put(r, "src.ts", "a\n");
    commitAll(r);
    add(r, "src.ts", "b\n");
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202608",
        "--fid=1-a",
        "--scope=full",
        "--mode=commit",
        "--stage-tracked-updates",
        "--message=m",
      ),
    );
    expect(res.code).toBe(0);
    expect(res.json.outcome).toBe("committed");
    expect(git(r, "show", "--name-only", "--format=", "HEAD")).toBe("src.ts");
  });
});

describe("bkit ledgers commit --path", () => {
  function planRepo() {
    const r = repo();
    put(r, "docs/plans/202610/679-x-plan.md", "plan\n");
    put(r, "src.ts", "a\n");
    commitAll(r);
    return r;
  }
  const args = (r: string, ...flags: string[]) =>
    commitArgs(r, "--month=202610", "--fid=679-x", ...flags);

  it("commits the named path alone, leaving every other change in the tree", async () => {
    const r = planRepo();
    add(r, "docs/plans/202610/679-x-plan.md", "exception\n");
    add(r, "src.ts", "b\n");
    git(r, "add", "src.ts");
    const res = await run(
      r,
      args(r, "--mode=commit", "--path=docs/plans/202610/679-x-plan.md", "--message=docs: x"),
    );
    expect(res.code).toBe(0);
    expect(res.json.outcome).toBe("committed");
    expect(res.json.paths).toEqual(["docs/plans/202610/679-x-plan.md"]);
    expect(git(r, "show", "--name-only", "--format=", "HEAD")).toBe(
      "docs/plans/202610/679-x-plan.md",
    );
    expect(staged(r)).toBe("src.ts");
  });

  it("commits a deleted literal file and a filename beginning with two dots", async () => {
    const r = planRepo();
    fs.unlinkSync(path.join(r, "src.ts"));
    const removed = await run(r, args(r, "--mode=commit", "--path=src.ts", "--message=delete"));
    expect(removed.code).toBe(0);
    expect(git(r, "show", "--name-status", "--format=", "HEAD")).toBe("D\tsrc.ts");
    put(r, "..notes", "literal\n");
    const added = await run(r, args(r, "--mode=commit", "--path=..notes", "--message=add"));
    expect(added.code).toBe(0);
    expect(git(r, "show", "--name-only", "--format=", "HEAD")).toBe("..notes");
  });

  it("commits a new dangling symlink as one file", async () => {
    const r = planRepo();
    fs.symlinkSync("missing-target", path.join(r, "note-link"));
    const result = await run(r, args(r, "--mode=commit", "--path=note-link", "--message=link"));
    expect(result.code).toBe(0);
    expect(git(r, "show", "HEAD:note-link")).toBe("missing-target");
    expect(git(r, "show", "--name-only", "--format=", "HEAD")).toBe("note-link");
  });

  it("refuses removed directories and staged directory replacements without changing the index", async () => {
    const r = planRepo();
    const dir = "docs/plans/202610";
    fs.rmSync(path.join(r, dir), { recursive: true });
    const beforeHead = head(r);
    const index = path.join(r, ".git/index");
    const beforeIndex = fs.readFileSync(index);
    const removed = await run(r, args(r, "--mode=commit", `--path=${dir}`, "--message=directory"));
    expect(removed.code).toBe(4);
    expect(fs.readFileSync(index)).toEqual(beforeIndex);
    put(r, dir, "file replacement\n");
    git(r, "add", "--", dir);
    const stagedIndex = fs.readFileSync(index);
    const replaced = await run(r, args(r, "--mode=commit", `--path=${dir}`, "--message=directory"));
    expect(replaced.code).toBe(4);
    expect(fs.readFileSync(index)).toEqual(stagedIndex);
    expect(head(r)).toBe(beforeHead);
  });

  it("an unchanged path is nothing-to-commit under --mode=commit", async () => {
    const r = planRepo();
    const before = head(r);
    const res = await run(
      r,
      args(r, "--mode=commit", "--path=docs/plans/202610/679-x-plan.md", "--message=m"),
    );
    expect(res.code).toBe(0);
    expect(res.json.outcome).toBe("nothing-to-commit");
    expect(head(r)).toBe(before);
  });

  it("refuses --path with --mode=stage or --stage-tracked-updates", async () => {
    const r = planRepo();
    const p = "--path=docs/plans/202610/679-x-plan.md";
    expect((await run(r, args(r, "--mode=stage", p))).code).toBe(2);
    expect(
      (await run(r, args(r, "--mode=commit", p, "--stage-tracked-updates", "--message=m"))).code,
    ).toBe(2);
  });

  it("a path outside the checkout exits 6 with nothing committed", async () => {
    const r = planRepo();
    const before = head(r);
    const res = await run(r, args(r, "--mode=commit", "--path=../elsewhere.md", "--message=m"));
    expect(res.code).toBe(6);
    expect(head(r)).toBe(before);
  });

  it("refuses a --path git ignores, naming the guard instead of leaking git's message", async () => {
    const r = planRepo();
    put(r, ".gitignore", "secret.env\n");
    put(r, "secret.env", "S=1\n");
    git(r, "add", ".gitignore");
    git(r, "commit", "-q", "-m", "ignore");
    const before = head(r);
    const res = await run(r, args(r, "--mode=commit", "--path=secret.env", "--message=m"));
    expect(res.code).toBe(4);
    expect(res.err).toContain("gitignored");
    expect(head(r)).toBe(before);
  });
});

describe("commitOwnSet", () => {
  it("refuses a gitignored path in the set instead of letting git fail opaquely", () => {
    const r = repo();
    put(r, ".gitignore", "secret.env\n");
    put(r, "secret.env", "S=1\n");
    git(r, "add", ".gitignore");
    git(r, "commit", "-q", "-m", "ignore");
    const res = commitOwnSet(r, { plain: ["secret.env"], ledgers: [] }, "m");
    expect(res).toEqual({ ok: false, error: expect.stringContaining("gitignored") });
  });

  const row = (id: string) => `${JSON.stringify({ id })}\n`;

  it("a foreign index.lock stays in place and nothing is committed", () => {
    const r = repo();
    put(r, "a.txt", "a\n");
    commitAll(r);
    const before = head(r);
    const lock = path.join(r, ".git/index.lock");
    fs.writeFileSync(lock, "theirs");
    fault.indexLockWaitS = 0.3;

    const res = commitOwnSet(r, { plain: [], ledgers: [] }, "m", { allowEmpty: true });

    expect(res).toEqual({ ok: false, error: expect.stringContaining("another git process holds") });
    expect(fs.readFileSync(lock, "utf-8")).toBe("theirs");
    expect(head(r)).toBe(before);
  });

  /** A checked-out dev, and a branch `incoming` one commit ahead of it that adds z.txt. */
  function devWithIncoming() {
    const r = repo();
    git(r, "switch", "-q", "-c", "dev");
    put(r, ".bkit/issues.jsonl", row("base"));
    commitAll(r);
    git(r, "switch", "-q", "-c", "incoming");
    put(r, "z.txt", "z\n");
    commitAll(r, "feat: landed elsewhere");
    git(r, "switch", "-q", "dev");
    return r;
  }

  /**
   * Run `act` with a `git` first on PATH that, just before the first `git commit`
   * (or `commit-tree`), fast-forwards the checkout to `incoming` as the sync does,
   * on the checkout's own index. Returns what `act` made and what that merge did.
   */
  function fastForwardBeforeCommit<T>(act: () => T) {
    const bin = tmp();
    const status = path.join(bin, "ff-status");
    const stderr = path.join(bin, "ff-stderr");
    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
    fs.writeFileSync(
      path.join(bin, "git"),
      [
        "#!/bin/sh",
        "subcommand() {",
        '  while [ $# -gt 0 ]; do case "$1" in -c|-C) shift 2 ;; -*) shift ;; *) break ;; esac; done',
        '  echo "$1"',
        "}",
        'case "$(subcommand "$@")" in',
        "  commit|commit-tree)",
        `    if [ ! -e "${status}" ]; then`,
        `      env -u GIT_INDEX_FILE "${real}" merge --ff-only -q incoming >/dev/null 2>"${stderr}"`,
        `      echo $? > "${status}"`,
        "    fi ;;",
        "esac",
        `exec "${real}" "$@"`,
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
    try {
      const made = act();
      expect(fs.existsSync(status), "the stand-in tried the fast-forward").toBe(true);
      const landed = fs.readFileSync(status, "utf-8").trim() === "0";
      // The only accepted refusal is a lock the run holds on the checkout.
      const refusal = landed ? "no lock refusal" : fs.readFileSync(stderr, "utf-8");
      expect(refusal).toMatch(/lock|index/i);
      return { made, landed };
    } finally {
      vi.unstubAllEnvs();
    }
  }

  /** The landed file, when the fast-forward moved dev and HEAD no longer holds it. */
  function lostFiles(r: string, landed: boolean): string[] {
    const inHead = git(r, "ls-tree", "-r", "--name-only", "HEAD").split("\n");
    return landed && !inHead.includes("z.txt") ? ["z.txt"] : [];
  }

  /**
   * What is wrong with what the run made: a commit must be HEAD and change only
   * `own` against its parent; a refusal must say why and leave HEAD where the
   * fast-forward (or nothing) put it.
   */
  function wrongWith(
    r: string,
    made: ReturnType<typeof commitOwnSet>,
    { landed, before, own }: { landed: boolean; before: string; own: string },
  ): string[] {
    if (!made.ok) {
      const at = landed ? git(r, "rev-parse", "incoming") : before;
      return [
        ...(made.error.trim() === "" ? ["refused with no message"] : []),
        ...(head(r) === at ? [] : ["refused, but HEAD moved"]),
      ];
    }
    const changed = git(r, "diff", "--name-only", "HEAD~1", "HEAD");
    return [
      ...(made.sha === head(r) ? [] : ["HEAD is not the run's commit"]),
      ...(changed === own ? [] : [`the commit changes: ${changed}`]),
    ];
  }

  /** The ledger HEAD should hold: the run's row only when the commit was made. */
  const rowsInHead = (made: ReturnType<typeof commitOwnSet>) =>
    `${row("base")}${made.ok ? row("run") : ""}`.trimEnd();

  it("a fast-forward of dev between the read and the commit keeps the landed file", () => {
    const r = devWithIncoming();
    add(r, ".bkit/issues.jsonl", row("foreign"));
    writeRecord(r, newRecord(r, "849-own", "dev"));
    add(r, ".bkit/issues.jsonl", row("run"));
    const set = ownSet(r, readRecord(r, "849-own")!);
    expect(set.ledgers.map((l) => l.path)).toEqual([".bkit/issues.jsonl"]);
    const before = head(r);

    const { made, landed } = fastForwardBeforeCommit(() => commitOwnSet(r, set, "chore: rows"));

    expect(lostFiles(r, landed)).toEqual([]);
    expect(wrongWith(r, made, { landed, before, own: ".bkit/issues.jsonl" })).toEqual([]);
    // A commit holds the run's row and not the one dirty before the run; a refusal adds neither.
    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
    expect(fs.readFileSync(path.join(r, ".bkit/issues.jsonl"), "utf-8")).toBe(
      `${row("base")}${row("foreign")}${row("run")}`,
    );
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("a fast-forward of dev during a re-trigger commit keeps the landed file", () => {
    const r = devWithIncoming();
    writeRecord(r, newRecord(r, "849-own", "dev"));
    const rec = readRecord(r, "849-own")!;
    const before = head(r);

    const { made, landed } = fastForwardBeforeCommit(() =>
      retriggerCommit(r, rec, "chore: retrigger"),
    );

    expect(lostFiles(r, landed)).toEqual([]);
    expect(wrongWith(r, made, { landed, before, own: "" })).toEqual([]);
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  /**
   * Run `act` with a `git` first on PATH that runs the shell command `theirs`
   * just before a `git commit` of the run: before the first one, or before every
   * one. `theirs` stands for a commit that holds no `index.lock` at that moment,
   * as a plain `git commit` does while its pre-commit hook runs. `$REAL` is git.
   */
  function headMovesBeforeCommit<T>(theirs: string, act: () => T, every = false) {
    const bin = tmp();
    const moved = path.join(bin, "moved");
    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
    fs.writeFileSync(
      path.join(bin, "git"),
      [
        "#!/bin/sh",
        `REAL="${real}"`,
        'if [ "$1" = commit ]; then',
        `  if ${every ? "true" : `[ ! -e "${moved}" ]`}; then`,
        `    ( unset GIT_INDEX_FILE; ${theirs} ) || exit 99`,
        `    echo x >> "${moved}"`,
        "  fi",
        "fi",
        'exec "$REAL" "$@"',
        "",
      ].join("\n"),
      { mode: 0o755 },
    );
    vi.stubEnv("PATH", `${bin}${path.delimiter}${process.env.PATH ?? ""}`);
    try {
      const made = act();
      const moves = fs.readFileSync(moved, "utf-8").trim().split("\n").length;
      return { made, moves };
    } finally {
      vi.unstubAllEnvs();
    }
  }

  /** Move dev to `incoming`, as the last step of somebody else's commit of z.txt does. */
  const THEIR_COMMIT = '"$REAL" update-ref refs/heads/dev incoming HEAD';
  /** An empty commit of somebody else's on top of HEAD. */
  const COMMIT_ON_TOP =
    '"$REAL" update-ref HEAD "$("$REAL" commit-tree "HEAD^{tree}" -p HEAD -m theirs)" HEAD';

  /**
   * devWithIncoming with a row dirty before the run and the run's row, so that
   * the ledger commit goes through the temporary index, and the run's own set.
   */
  function runRowOnDev() {
    const r = devWithIncoming();
    add(r, ".bkit/issues.jsonl", row("foreign"));
    writeRecord(r, newRecord(r, "849-own", "dev"));
    add(r, ".bkit/issues.jsonl", row("run"));
    const set = ownSet(r, readRecord(r, "849-own")!);
    expect(set.ledgers.map((l) => l.path)).toEqual([".bkit/issues.jsonl"]);
    return { r, set };
  }

  it("builds the rows commit again when somebody else's commit moves dev under the lock", () => {
    const { r, set } = runRowOnDev();
    put(r, "theirs-staged.txt", "s\n");
    git(r, "add", "theirs-staged.txt");
    const before = head(r);

    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () => commitOwnSet(r, set, "chore: rows"));

    expect(made.ok).toBe(true);
    expect(staged(r).split("\n")).toContain("theirs-staged.txt");
    expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
    expect(lostFiles(r, true)).toEqual([]);
    expect(wrongWith(r, made, { landed: true, before, own: ".bkit/issues.jsonl" })).toEqual([]);
    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("builds the re-trigger commit again when somebody else's commit moves dev under the lock", () => {
    const r = devWithIncoming();
    writeRecord(r, newRecord(r, "849-own", "dev"));
    const rec = readRecord(r, "849-own")!;
    const before = head(r);

    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () =>
      retriggerCommit(r, rec, "chore: retrigger"),
    );

    expect(made.ok).toBe(true);
    expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
    expect(lostFiles(r, true)).toEqual([]);
    expect(wrongWith(r, made, { landed: true, before, own: "" })).toEqual([]);
    expect(readRecord(r, "849-own")!.commits).toEqual([head(r)]);
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("refuses and takes its commit back when dev moves on every attempt", () => {
    const r = devWithIncoming();
    const before = head(r);

    const { made, moves } = headMovesBeforeCommit(
      COMMIT_ON_TOP,
      () => commitOwnSet(r, { plain: [], ledgers: [] }, "chore: retrigger", { allowEmpty: true }),
      true,
    );

    expect(made).toEqual({ ok: false, error: expect.stringContaining("nothing committed") });
    expect(moves).toBe(3);
    // Only their commits are on dev.
    expect(git(r, "log", "--format=%s", `${before}..HEAD`)).toBe("theirs\ntheirs\ntheirs");
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("keeps a commit made on top of a wrong one and says how to restore", () => {
    const { r, set } = runRowOnDev();
    const hook = path.join(r, ".git/hooks/post-commit");
    fs.writeFileSync(hook, `#!/bin/sh\nREAL=git\nunset GIT_INDEX_FILE\n${COMMIT_ON_TOP}\n`, {
      mode: 0o755,
    });

    const { made } = headMovesBeforeCommit(THEIR_COMMIT, () => commitOwnSet(r, set, "chore: rows"));

    const theirs = git(r, "rev-parse", "incoming");
    const ours = git(r, "rev-parse", "HEAD~1");
    expect(git(r, "log", "-1", "--format=%s")).toBe("theirs");
    expect(git(r, "rev-parse", "HEAD~2")).toBe(theirs);
    expect(made).toEqual({ ok: false, error: expect.stringContaining(ours) });
    expect(made).toEqual({ ok: false, error: expect.stringContaining(theirs) });
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  /**
   * Write `MERGE_HEAD` for `incoming`, as somebody else's `git merge --no-ff` does
   * when it cannot write the index.
   */
  const THEIR_MERGE =
    '"$REAL" rev-parse incoming > .git/MERGE_HEAD && printf no-ff > .git/MERGE_MODE';

  /** A refusal that names the merge to run again. */
  const mergeAgain = (r: string) => ({
    ok: false,
    error: expect.stringMatching(
      new RegExp(`run your merge of ${git(r, "rev-parse", "incoming")} again`),
    ),
  });

  it("takes back a rows commit that a merge started after the check made a merge commit", () => {
    const { r, set } = runRowOnDev();
    const before = head(r);

    const { made } = headMovesBeforeCommit(THEIR_MERGE, () => commitOwnSet(r, set, "chore: rows"));

    expect(head(r)).toBe(before);
    expect(made).toEqual(mergeAgain(r));
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("takes back a re-trigger commit that a merge started after the check made a merge commit", () => {
    const r = devWithIncoming();
    writeRecord(r, newRecord(r, "849-own", "dev"));
    const rec = readRecord(r, "849-own")!;
    const before = head(r);

    const { made } = headMovesBeforeCommit(THEIR_MERGE, () =>
      retriggerCommit(r, rec, "chore: retrigger"),
    );

    expect(head(r)).toBe(before);
    expect(made).toEqual(mergeAgain(r));
    expect(readRecord(r, "849-own")!.commits).toEqual([]);
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("takes back a commit for which git dropped HEAD from the parents of a merge", () => {
    const { r, set } = runRowOnDev();
    const before = head(r);
    // Without `no-ff`, git drops a parent that is an ancestor of the merged commit.
    const theirs = '"$REAL" rev-parse incoming > .git/MERGE_HEAD && : > .git/MERGE_MODE';

    const { made } = headMovesBeforeCommit(theirs, () => commitOwnSet(r, set, "chore: rows"));

    expect(head(r)).toBe(before);
    expect(made).toEqual(mergeAgain(r));
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("says how to restore when a merge commit cannot be taken back", () => {
    const { r, set } = runRowOnDev();
    const hook = path.join(r, ".git/hooks/post-commit");
    fs.writeFileSync(hook, `#!/bin/sh\nREAL=git\nunset GIT_INDEX_FILE\n${COMMIT_ON_TOP}\n`, {
      mode: 0o755,
    });

    const { made } = headMovesBeforeCommit(THEIR_MERGE, () => commitOwnSet(r, set, "chore: rows"));

    const theirs = git(r, "rev-parse", "incoming");
    expect(git(r, "log", "-1", "--format=%s")).toBe("theirs");
    expect(made).toEqual({
      ok: false,
      error: expect.stringContaining(`git checkout ${theirs} -- <path>`),
    });
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("refuses a rows commit while a cherry-pick is in progress", () => {
    const { r, set } = runRowOnDev();
    git(r, "update-ref", "CHERRY_PICK_HEAD", "incoming");
    const before = head(r);

    const made = commitOwnSet(r, set, "chore: rows");

    expect(made).toEqual({
      ok: false,
      error: expect.stringContaining("cherry-pick is in progress"),
    });
    expect(head(r)).toBe(before);
    expect(git(r, "rev-parse", "CHERRY_PICK_HEAD")).toBe(git(r, "rev-parse", "incoming"));
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  it("refuses a rows commit while a merge is in progress", () => {
    const { r, set } = runRowOnDev();
    git(r, "merge", "-q", "--no-ff", "--no-commit", "incoming");
    const before = head(r);

    const made = commitOwnSet(r, set, "chore: rows");

    expect(made).toEqual({ ok: false, error: expect.stringContaining("merge is in progress") });
    expect(head(r)).toBe(before);
    expect(git(r, "rev-parse", "MERGE_HEAD")).toBe(git(r, "rev-parse", "incoming"));
    expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);
  });

  /** Block this process, as `commitOwnSet` does, until `file` exists or 10 seconds pass. */
  function blockUntil(file: string) {
    const until = Date.now() + 10_000;
    while (!fs.existsSync(file) && Date.now() < until)
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 20);
  }

  it(
    "a slow fast-forward beside a rows commit lets both end well with a clean tree",
    async () => {
      const r = devWithIncoming();
      git(r, "switch", "-q", "incoming");
      put(r, ".gitattributes", "z.txt filter=slow\n");
      commitAll(r, "chore: slow checkout of z.txt");
      git(r, "switch", "-q", "dev");
      // No row is dirty before the run, so the tree can end clean; the set names the ledger
      // as rows, which commits it through the temporary index.
      add(r, ".bkit/issues.jsonl", row("run"));
      const set = {
        plain: [],
        ledgers: [{ path: ".bkit/issues.jsonl", text: `${row("base")}${row("run")}` }],
      };
      // The filter says when it runs, inside the merge's lock, and outlasts a 5 s wait.
      const running = path.join(tmp(), "smudge-running");
      git(r, "config", "filter.slow.smudge", `: > "${running}"; sleep 6; cat`);

      const merge = spawn("git", ["merge", "--ff-only", "-q", "incoming"], {
        cwd: r,
        stdio: "ignore",
      });
      const merged = new Promise<number | null>((resolve) => merge.on("close", resolve));
      blockUntil(running);
      expect(fs.existsSync(running), "the merge runs its filter").toBe(true);
      expect(fs.existsSync(path.join(r, ".git/index.lock")), "the merge holds index.lock").toBe(
        true,
      );

      const made = commitOwnSet(r, set, "chore: rows");

      expect(await merged).toBe(0);
      expect(made).toEqual({ ok: true, sha: head(r) });
      expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "incoming"));
      expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(made));
      expect(git(r, "status", "--porcelain")).toBe("");
    },
    localLimit(40_000),
  );

  it("a wrong commit is taken back to its own parent when dev moved without a reflog entry", () => {
    const { r, set } = runRowOnDev();
    const logged = head(r);
    // Both moves write the ref file alone: the first before the run reads HEAD, the second after.
    const unlogged = (sha: string) => `printf '%s\\n' ${sha} > .git/refs/heads/dev`;
    const read = git(r, "commit-tree", "HEAD^{tree}", "-p", logged, "-m", "moved before the run");
    put(r, ".git/refs/heads/dev", `${read}\n`);
    const theirs = git(r, "commit-tree", "incoming^{tree}", "-p", read, "-m", "theirs");
    // The reflog's answer for the run's commit is the last commit it knows, not the parent.
    const reflog = ".git/logs/refs/heads/dev";
    const rewritten = path.join(r, ".git/reflog-rewritten");
    fs.writeFileSync(
      path.join(r, ".git/hooks/post-commit"),
      [
        "#!/bin/sh",
        `[ -e "${rewritten}" ] && exit 0`,
        `{ sed '$d' ${reflog}; tail -n 1 ${reflog} | sed "s/^[0-9a-f]*/${logged}/"; } > ${reflog}.new`,
        `mv ${reflog}.new ${reflog}`,
        `: > "${rewritten}"`,
        "",
      ].join("\n"),
      { mode: 0o755 },
    );

    const { made } = headMovesBeforeCommit(unlogged(theirs), () =>
      commitOwnSet(r, set, "chore: rows"),
    );

    expect(fs.existsSync(rewritten), "the reflog was rewritten").toBe(true);
    expect(git(r, "rev-list", "dev").split("\n"), "dev holds their commit").toContain(theirs);
    expect(git(r, "rev-parse", "HEAD~1")).toBe(theirs);
    expect(made).toEqual({ ok: true, sha: head(r) });
    expect(git(r, "show", "HEAD:z.txt")).toBe("z");
  });
});

describe("bkit ledgers commit — a run in place on dev that shares its checkout", () => {
  const FID = "650-shared";
  const LOGS = `docs/plans/202610/logs/${FID}`;
  const row = (id: string) => `${JSON.stringify({ id })}\n`;
  const base = ["--month=202610", `--fid=${FID}`, "--scope=core"];

  /** A dev checkout with a foreign edit and a foreign ledger row in flight, and the run's record. */
  function shared() {
    const r = repo();
    git(r, "switch", "-q", "-c", "dev");
    put(r, "src/a.txt", "a\n");
    put(r, "src/own.txt", "own\n");
    put(r, ".bkit/issues.jsonl", row("base"));
    put(r, `${LOGS}/status.jsonl`, "{}\n");
    commitAll(r);
    add(r, "src/a.txt", "foreign\n");
    add(r, ".bkit/issues.jsonl", row("foreign"));
    writeRecord(r, newRecord(r, FID, "dev"));
    return r;
  }

  it("stageTrackedUpdates skips recorded paths", async () => {
    const r = shared();
    add(r, "src/own.txt", "run edit\n");
    const res = await run(r, commitArgs(r, ...base, "--mode=stage", "--stage-tracked-updates"));
    expect(res.code).toBe(0);
    const list = staged(r).split("\n");
    expect(list).toContain("src/own.txt");
    expect(list).not.toContain("src/a.txt");
  });

  it("--path records its commit on the run's record, like every other commit mode", async () => {
    const r = shared();
    add(r, `${LOGS}/exception.md`, "test-order exception\n");
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202610",
        `--fid=${FID}`,
        "--mode=commit",
        `--path=${LOGS}/exception.md`,
        "--message=docs: x",
      ),
    );
    expect(res.code).toBe(0);
    expect(readRecord(r, FID)?.commits).toEqual([head(r)]);
  });

  it("a recorded ledger commits only the rows the run appended", async () => {
    const r = shared();
    add(r, ".bkit/issues.jsonl", row("run"));
    const res = await run(r, commitArgs(r, ...base, "--mode=commit", "--message=book"));
    expect(res.code).toBe(0);
    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(`${row("base")}${row("run")}`.trimEnd());
    expect(fs.readFileSync(path.join(r, ".bkit/issues.jsonl"), "utf-8")).toBe(
      `${row("base")}${row("foreign")}${row("run")}`,
    );
  });

  it("a ledger the user staged before the run keeps their rows in the index after the run's commit", async () => {
    const r = shared();
    git(r, "add", ".bkit/issues.jsonl");
    add(r, ".bkit/issues.jsonl", row("run"));
    const res = await run(r, commitArgs(r, ...base, "--mode=commit", "--message=book"));
    expect(res.code).toBe(0);
    expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(`${row("base")}${row("run")}`.trimEnd());
    // The index is HEAD's rows plus the user's staged row, so their next plain commit adds only that row.
    expect(git(r, "show", ":.bkit/issues.jsonl")).toBe(
      `${row("base")}${row("run")}${row("foreign")}`.trimEnd(),
    );
    expect(git(r, "diff", "--cached", "-U0", "--", ".bkit/issues.jsonl")).toContain(
      `+${JSON.stringify({ id: "foreign" })}`,
    );
    expect(git(r, "diff", "--cached", "-U0", "--", ".bkit/issues.jsonl")).not.toContain("-{");
  });

  it("a recorded ledger under an eol attribute still commits only the run's rows", async () => {
    const r = repo();
    git(r, "switch", "-q", "-c", "dev");
    put(r, ".gitattributes", ".bkit/issues.jsonl text eol=crlf\n");
    put(r, "src/a.txt", "a\n");
    put(r, ".bkit/issues.jsonl", `${row("base").trimEnd()}\r\n`);
    put(r, `${LOGS}/status.jsonl`, "{}\n");
    commitAll(r);
    add(r, "src/a.txt", "foreign\n");
    add(r, ".bkit/issues.jsonl", `${row("foreign").trimEnd()}\r\n`);
    writeRecord(r, newRecord(r, FID, "dev"));
    add(r, ".bkit/issues.jsonl", `${row("run").trimEnd()}\r\n`);
    const res = await run(r, commitArgs(r, ...base, "--mode=commit", "--message=book"));
    expect(res.code).toBe(0);
    const inHead = git(r, "show", "HEAD:.bkit/issues.jsonl");
    expect(inHead).toContain('"run"');
    expect(inHead).not.toContain('"foreign"');
  });

  it("commitBookkeeping refuses when a recorded path changed", async () => {
    const r = shared();
    const before = head(r);
    add(r, "src/a.txt", "changed mid-run\n");
    add(r, `${LOGS}/status.jsonl`, "{}\n");
    const res = await run(
      r,
      commitArgs(r, ...base, "--mode=commit", "--message=book", "--stage-tracked-updates"),
    );
    expect(res.code).toBe(10);
    expect(res.err).toContain("src/a.txt");
    expect(head(r)).toBe(before);
  });

  it("a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit", async () => {
    const r = repo();
    git(r, "switch", "-q", "-c", "dev");
    put(r, `${LOGS}/status.jsonl`, "{}\n");
    put(r, `${LOGS}/status.jsonl.bkit-lock`, "");
    commitAll(r);
    fs.writeFileSync(path.join(r, `${LOGS}/status.jsonl.bkit-lock`), '{"pid":1}');
    writeRecord(r, newRecord(r, FID, "dev"));
    fs.rmSync(path.join(r, `${LOGS}/status.jsonl.bkit-lock`));
    add(r, `${LOGS}/status.jsonl`, '{"more":1}\n');
    const res = await run(r, commitArgs(r, ...base, "--mode=commit", "--message=x"));
    expect(res.code).toBe(0);
    const files = git(r, "show", "--name-only", "--format=", "HEAD");
    expect(files).toContain(`${LOGS}/status.jsonl`);
    expect(files).not.toContain("bkit-lock");
  });
});

describe("--squash-of (tests/book-commit.bats, #493)", () => {
  function squashBase() {
    const r = repo();
    put(r, "docs/plans/202610/logs/493s/status.jsonl", "{}\n");
    put(r, "docs/plans/202610/gone.md", "old\n");
    git(r, "checkout", "-q", "-b", "dev");
    commitAll(r);
    git(r, "checkout", "-q", "-b", "feat/493s");
    put(r, "docs/plans/202610/493s-plan.md", "plan\n");
    git(r, "rm", "-q", "docs/plans/202610/gone.md");
    commitAll(r, "feat");
    git(r, "checkout", "-q", "dev");
    return r;
  }

  it("commits the squashed paths (deletion included) and bookkeeping, not another staged file", async () => {
    const r = squashBase();
    put(r, "docs/plans/202610/OTHER-plan.md", "other\n");
    git(r, "add", "docs/plans/202610/OTHER-plan.md");
    git(r, "merge", "-q", "--squash", "feat/493s");
    add(r, "docs/plans/202610/logs/493s/status.jsonl", '{"close":1}\n');
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202610",
        "--fid=493s",
        "--scope=core",
        "--mode=commit-allow-empty",
        "--squash-of=feat/493s",
        "--message=close",
      ),
    );
    expect(res.code).toBe(0);
    const landed = git(r, "show", "--name-status", "--format=", "HEAD");
    expect(landed).toContain("A\tdocs/plans/202610/493s-plan.md");
    expect(landed).toContain("D\tdocs/plans/202610/gone.md");
    expect(landed).toContain("status.jsonl");
    expect(landed).not.toContain("OTHER-plan.md");
    expect(staged(r)).toBe("docs/plans/202610/OTHER-plan.md");
    expect(res.json.squashPaths.sort()).toEqual([
      "docs/plans/202610/493s-plan.md",
      "docs/plans/202610/gone.md",
    ]);
  });

  it("under --mode=commit counts the squashed paths as something to commit", async () => {
    const r = squashBase();
    git(r, "merge", "-q", "--squash", "feat/493s");
    const before = head(r);
    const res = await run(
      r,
      commitArgs(
        r,
        "--month=202610",
        "--fid=493s",
        "--scope=core",
        "--mode=commit",
        "--squash-of=feat/493s",
        "--message=close",
      ),
    );
    expect(res.code).toBe(0);
    expect(head(r)).not.toBe(before);
    expect(git(r, "show", "--name-only", "--format=", "HEAD")).toContain("493s-plan.md");
  });

  it("stage mode exits 2; an unknown ref exits 3 with no commit", async () => {
    const r = squashBase();
    const before = head(r);
    const base = ["--month=202610", "--fid=493s", "--scope=core"];
    expect(
      (await run(r, commitArgs(r, ...base, "--mode=stage", "--squash-of=feat/493s"))).code,
    ).toBe(2);
    expect(
      (
        await run(
          r,
          commitArgs(
            r,
            ...base,
            "--mode=commit-allow-empty",
            "--squash-of=feat/nope",
            "--message=close",
          ),
        )
      ).code,
    ).toBe(3);
    expect(head(r)).toBe(before);
  });
});

describe("--only-if-dirty-tracked (build / design / plan Step 2)", () => {
  const args = (r: string) =>
    commitArgs(
      r,
      "--month=202610",
      "--fid=9-x",
      "--scope=core",
      "--mode=commit",
      "--only-if-dirty-tracked",
      "--message=chore(9-x): pre-worktree",
    );

  it("does nothing when only untracked files are present", async () => {
    const r = repo();
    put(r, ".bkit/a.jsonl", "{}\n");
    commitAll(r);
    put(r, "new-untracked.txt", "x\n");
    put(r, ".bkit/b.jsonl", "{}\n");
    const before = head(r);
    const res = await run(r, args(r));
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ outcome: "clean", commit: null });
    expect(head(r)).toBe(before);
    expect(staged(r)).toBe("");
  });

  it("commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty", async () => {
    const r = repo();
    put(r, ".bkit/a.jsonl", "{}\n");
    put(r, "src.ts", "a\n");
    commitAll(r);
    add(r, ".bkit/a.jsonl", '{"b":1}\n');
    add(r, "src.ts", "b\n");
    const res = await run(r, args(r));
    expect(res.code).toBe(0);
    expect(res.json.outcome).toBe("committed");
    const landed = git(r, "show", "--name-only", "--format=", "HEAD");
    expect(landed).toBe(".bkit/a.jsonl");
    expect(res.err).toContain("src.ts");
  });

  // A dirty tracked non-bookkeeping file alone does not exit 6.
  it("a dirty tree with no bookkeeping at all is nothing to commit, not exit 6", async () => {
    const r = repo();
    put(r, "README.md", "a\n");
    commitAll(r);
    add(r, "README.md", "b\n");
    const before = head(r);
    const res = await run(r, args(r));
    expect(res.code).toBe(0);
    expect(res.json.outcome).toBe("nothing-to-commit");
    expect(head(r)).toBe(before);
  });
});

describe("bkit ledgers union (union-ledgers)", () => {
  it("merges rows append-only without duplicating existing ones", async () => {
    const t = tmp();
    const src = repo(path.join(t, "src"));
    const dst = path.join(t, "dst");
    put(src, "docs/plans/202608/logs/446u/status.jsonl", '{"row":1}\n{"row":2}\n');
    commitAll(src, "srcinit");
    put(dst, "docs/plans/202608/logs/446u/status.jsonl", '{"row":1}\n');
    const res = await run(t, ["union", `--src=${src}`, `--dst=${dst}`]);
    expect(res.code).toBe(0);
    expect(
      fs.readFileSync(path.join(dst, "docs/plans/202608/logs/446u/status.jsonl"), "utf-8"),
    ).toBe('{"row":1}\n{"row":2}\n');
    expect(res.json).toEqual({ unioned: 1, files: ["docs/plans/202608/logs/446u/status.jsonl"] });
  });

  it("an unmatched glob in src does not abort; exits 0 with nothing unioned", async () => {
    const t = tmp();
    const src = repo(path.join(t, "src2"));
    put(src, "README.md", "x\n");
    commitAll(src, "srcinit");
    fs.mkdirSync(path.join(t, "dst2"));
    const res = await run(t, ["union", `--src=${src}`, `--dst=${path.join(t, "dst2")}`]);
    expect(res.code).toBe(0);
    expect(res.json.unioned).toBe(0);
  });

  it("never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev)", async () => {
    const t = tmp();
    const src = repo(path.join(t, "src3"));
    const dst = path.join(t, "dst3");
    put(src, ".bkit/issues.jsonl", '{"kind":"feature","key":"452x","status":"SHIPPED"}\n');
    put(src, ".bkit/friction.jsonl", '{"row":1}\n');
    commitAll(src, "srcinit");
    put(dst, ".bkit/issues.jsonl", '{"kind":"feature","key":"452x","status":"BUILT"}\n');
    const res = await run(t, ["union", `--src=${src}`, `--dst=${dst}`]);
    expect(res.code).toBe(0);
    expect(fs.readFileSync(path.join(dst, ".bkit/issues.jsonl"), "utf-8").trim()).toBe(
      '{"kind":"feature","key":"452x","status":"BUILT"}',
    );
    expect(fs.readFileSync(path.join(dst, ".bkit/friction.jsonl"), "utf-8").trim()).toBe(
      '{"row":1}',
    );
  });

  it("carries untracked ledgers too", async () => {
    const t = tmp();
    const src = repo(path.join(t, "src4"));
    put(src, "README.md", "x\n");
    commitAll(src, "srcinit");
    put(src, "docs/deferrals.jsonl", '{"d":1}\n');
    const dst = path.join(t, "dst4");
    expect((await run(t, ["union", `--src=${src}`, `--dst=${dst}`])).code).toBe(0);
    expect(fs.readFileSync(path.join(dst, "docs/deferrals.jsonl"), "utf-8")).toBe('{"d":1}\n');
  });

  // The script appends straight after the last byte, gluing two rows into one
  // line that is not JSON when the destination lacks its final newline.
  it("keeps rows on separate lines when the destination has no final newline", async () => {
    const t = tmp();
    const src = repo(path.join(t, "src5"));
    put(src, ".bkit/friction.jsonl", '{"row":1}\n{"row":2}\n');
    commitAll(src, "srcinit");
    const dst = path.join(t, "dst5");
    put(dst, ".bkit/friction.jsonl", '{"row":1}');
    await run(t, ["union", `--src=${src}`, `--dst=${dst}`]);
    expect(fs.readFileSync(path.join(dst, ".bkit/friction.jsonl"), "utf-8")).toBe(
      '{"row":1}\n{"row":2}\n',
    );
  });

  it("src that is not a git repo exits 3", async () => {
    const t = tmp();
    expect((await run(t, ["union", `--src=${t}`, `--dst=${path.join(t, "d")}`])).code).toBe(3);
  });
});

describe("bkit ledgers only-bookkeeping", () => {
  function base() {
    const r = repo();
    put(r, "src/a.ts", "a\n");
    put(r, "docs/architecture.md", "a\n");
    fs.mkdirSync(path.join(r, "docs/plans/202610/logs/452b"), { recursive: true });
    return r;
  }
  const check = (r: string, from: string, to: string) =>
    run(r, [
      "only-bookkeeping",
      `--root=${r}`,
      "--month=202610",
      "--fid=452b",
      `--from=${from}`,
      `--to=${to}`,
    ]);

  it("docs, FID logs, ledgers and skill removals only: exit 0", async () => {
    const r = base();
    put(r, ".agents/skills/foo/SKILL.md", "x\n");
    commitAll(r);
    const from = head(r);
    add(r, "docs/architecture.md", "b\n");
    put(r, "docs/plans/202610/logs/452b/ship-summary.md", "s\n");
    put(r, "docs/deferrals.jsonl", '{"k":1}\n');
    fs.rmSync(path.join(r, ".agents/skills/foo"), { recursive: true });
    commitAll(r, "book");
    const res = await check(r, from, head(r));
    expect(res.code).toBe(0);
    expect(res.json).toEqual({ onlyBookkeeping: true, ancestor: true, outside: [] });
  });

  it("a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not", async () => {
    const r = base();
    put(r, "CHANGELOG.md", "a\n");
    commitAll(r);
    const from = head(r);
    add(r, "CHANGELOG.md", "b\n");
    commitAll(r, "book");
    const plain = await check(r, from, head(r));
    expect(plain.code).toBe(7);
    expect(plain.json.outside).toEqual(["CHANGELOG.md"]);
    put(
      r,
      "package.json",
      JSON.stringify({ bkit: { testing: { ciSkipPaths: ["CHANGELOG.md"] } } }),
    );
    const res = await check(r, from, head(r));
    expect(res.code).toBe(0);
    expect(res.json).toEqual({ onlyBookkeeping: true, ancestor: true, outside: [] });
  });

  it("a source file in the range: exit 7, path listed", async () => {
    const r = base();
    commitAll(r);
    const from = head(r);
    add(r, "docs/architecture.md", "b\n");
    add(r, "src/a.ts", "b\n");
    commitAll(r, "mixed");
    const res = await check(r, from, head(r));
    expect(res.code).toBe(7);
    expect(res.err).toContain("src/a.ts");
    expect(res.err).not.toContain("  docs/architecture.md");
    expect(res.json.outside).toEqual(["src/a.ts"]);
  });

  it("only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change", async () => {
    const r = base();
    commitAll(r);
    const from = head(r);
    add(r, "src/a.ts", "b\n");
    commitAll(r, "source");
    const res = await run(r, [
      "only-bookkeeping",
      `--root=${r}`,
      "--month=202610",
      "--fid=../../../..",
      `--from=${from}`,
      `--to=${head(r)}`,
    ]);
    expect(res.code).toBe(2);
    expect(res.err).toContain("--fid");
  });

  it("only-bookkeeping refuses --month=* from the command line", async () => {
    const r = base();
    commitAll(r);
    const from = head(r);
    add(r, "src/a.ts", "b\n");
    commitAll(r, "source");
    const res = await run(r, [
      "only-bookkeeping",
      `--root=${r}`,
      "--month=*",
      "--fid=650-x",
      `--from=${from}`,
      `--to=${head(r)}`,
    ]);
    expect(res.code).toBe(2);
    expect(res.err).toContain("--month");
  });

  it("another FID's plan file in the range: exit 7", async () => {
    const r = base();
    commitAll(r);
    const from = head(r);
    put(r, "docs/plans/202610/9-other-plan.md", "p\n");
    commitAll(r, "plan");
    expect((await check(r, from, head(r))).code).toBe(7);
  });

  it("from not an ancestor of to: exit 7", async () => {
    const r = base();
    commitAll(r);
    const first = head(r);
    add(r, "docs/architecture.md", "b\n");
    commitAll(r, "book");
    const res = await check(r, head(r), first);
    expect(res.code).toBe(7);
    expect(res.err).toContain("not an ancestor");
    expect(res.json.ancestor).toBe(false);
  });

  it("unknown commit exits 3; a missing flag exits 2", async () => {
    const r = base();
    commitAll(r);
    expect((await check(r, "deadbeef", head(r))).code).toBe(3);
    const missing = await run(r, [
      "only-bookkeeping",
      `--root=${r}`,
      "--month=202610",
      "--fid=452b",
      `--from=${head(r)}`,
    ]);
    expect(missing.code).toBe(2);
  });
});

describe("bookPathspecs", () => {
  it("grows core -> full -> pr", () => {
    const core = bookPathspecs("202610", "1-x", "core");
    const full = bookPathspecs("202610", "1-x", "full");
    const pr = bookPathspecs("202610", "1-x", "pr");
    expect(core[0]).toBe("docs/plans/202610/logs/1-x/*");
    expect(full.slice(0, core.length)).toEqual(core);
    expect(pr).toEqual([...full, ":(glob)docs/*.md"]);
  });

  it("appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only", () => {
    const extra = ["CHANGES.md", ":(glob)notes/*.md"];
    expect(bookPathspecs("202610", "1-x", "full", extra)).toEqual(
      bookPathspecs("202610", "1-x", "full"),
    );
    const pr = bookPathspecs("202610", "1-x", "pr", extra);
    expect(pr.slice(-2)).toEqual([":(glob)CHANGES.md", ":(glob)notes/*.md"]);
  });
});

// The frozen bookkeeping allow-list: every ship stage/commit resolves through
// bookPathspecs — never `-A`, never a bare `docs/`.
const BOOK_PATHS_ALLOW_LIST: readonly string[] = [
  // A .md, so the `docs/*.jsonl` glob does not reach it: named literally.
  "docs/roadmap.md",
  "docs/deferrals.jsonl",
  "docs/failures.jsonl",
  "docs/knowledge.jsonl",
  "docs/decisions.jsonl",
  ".bkit/friction.jsonl",
  // Close telemetry, appended before the close commit.
  ".bkit/stats.jsonl",
  ".agents/skills",
  "skills-lock.json",
  // Host skill mirrors `npx skills remove` deletes alongside .agents/skills/<name>.
  ".claude/skills",
  ".cursor/skills",
  ".opencode/skills",
  // Top-level project docs the ship docs sync edits — `--scope=pr` only. Files outside
  // docs/ (CHANGELOG.md, README.md) are the repo's `bkit.testing.ciSkipPaths`,
  // never the engine's.
  ":(glob)docs/*.md",
];

describe("bookPathspecs — frozen bookkeeping allow-list", () => {
  it("scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob", () => {
    const pr = bookPathspecs("202610", "1-x", "pr");
    // An entry is reached as itself or as its `/*` glob; list every one that is neither.
    const unreached = BOOK_PATHS_ALLOW_LIST.filter((p) => !pr.includes(p)).filter(
      (p) => !pr.includes(`${p}/*`),
    );
    expect(unreached).toEqual([]);
    expect(pr).toContain("docs/plans/202610/logs/1-x/*");
    expect(pr).toContain("docs/*.jsonl"); // .bkit/issues.jsonl's route is the .bkit/*.jsonl glob
  });
});

describe("bkit ledgers append", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  const failure = (o: Record<string, unknown> = {}) => ({
    kind: "failure",
    by: { workflow: "build", step: "build-challenge" },
    key: "parser-drops-last-line",
    summary: "parser drops the last line",
    severity: "HIGH",
    status: "OPEN",
    ...o,
  });

  const outcome = (o: Record<string, unknown> = {}) => ({
    kind: "outcome",
    by: { workflow: "build", step: "build-close-workflow" },
    summary: "Workflow build close ended done.",
    run: { parentSha: "a".repeat(40) },
    time: null,
    ending: "done",
    ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
    ...o,
  });

  async function append(r: string, ledger: string, rows: unknown) {
    const file = path.join(tmp(), "rows.json");
    fs.writeFileSync(file, JSON.stringify(rows));
    return run(r, ["append", `--root=${r}`, `--ledger=${ledger}`, `--rows=${file}`]);
  }

  const lines = (r: string, rel: string) =>
    fs
      .readFileSync(path.join(r, rel), "utf-8")
      .split("\n")
      .filter((l) => l !== "")
      .map((l) => JSON.parse(l) as Record<string, unknown>);

  it("append mints ts and fills the top section: schema, repo and bkit.version", async () => {
    const r = repo();
    put(r, ".bkit/version", JSON.stringify({ pinnedVersion: "5.5.1", canonicalHashes: {} }));
    const before = Date.now();
    const res = await append(r, "failures", [failure(), failure({ key: "second" })]);
    expect(res.code).toBe(0);
    expect(res.json).toEqual({
      ledger: "failures",
      file: "docs/failures.jsonl",
      appended: 2,
      keys: ["parser-drops-last-line", "second"],
    });
    const [a, b] = lines(r, "docs/failures.jsonl");
    expect(a.ts).toBeGreaterThanOrEqual(before);
    expect(b.ts).toBeGreaterThan(a.ts as number);
    expect(Object.keys(a).slice(0, 9)).toEqual([
      "schema",
      "ts",
      "firstTs",
      "updates",
      "kind",
      "key",
      "repo",
      "bkit",
      "by",
    ]);
    expect(a).toMatchObject({
      schema: 3,
      repo: "unknown/repo",
      bkit: { version: "5.5.1" },
      by: { workflow: "build", step: "build-challenge" },
      summary: "parser drops the last line",
    });
  });

  it("append keeps a row's own repo", async () => {
    const r = repo();
    const res = await append(r, "failures", [failure({ repo: "o/r" })]);
    expect(res.code).toBe(0);
    expect(lines(r, "docs/failures.jsonl")[0]).toMatchObject({
      repo: "o/r",
      bkit: { version: "unknown" },
    });
  });

  it("append refuses a supplied ts", async () => {
    const r = repo();
    const res = await append(r, "failures", [failure({ ts: 1787788800123 })]);
    expect(res.code).toBe(EXIT_ROW_REFUSED);
    expect(res.err).toContain("row 1: carries ts");
    expect(fs.existsSync(path.join(r, "docs/failures.jsonl"))).toBe(false);
  });

  it("append refuses a supplied schema or bkit", async () => {
    const r = repo();
    const schema = await append(r, "failures", [failure({ schema: 2 })]);
    expect(schema.code).toBe(EXIT_ROW_REFUSED);
    expect(schema.err).toContain("row 1: carries schema");
    const bkit = await append(r, "failures", [failure(), failure({ bkit: { version: "1.2.3" } })]);
    expect(bkit.code).toBe(EXIT_ROW_REFUSED);
    expect(bkit.err).toContain("row 2: carries bkit");
    expect(fs.existsSync(path.join(r, "docs/failures.jsonl"))).toBe(false);
  });

  it("append refuses a flat top-level field the top section moved into by", async () => {
    const r = repo();
    const res = await append(r, "failures", [failure({ workflow: "build" })]);
    expect(res.code).toBe(EXIT_ROW_REFUSED);
    expect(res.err).toContain("workflow is not a top-level field");
  });

  it("append writes nothing when one row is invalid", async () => {
    const r = repo();
    put(r, "docs/failures.jsonl", '{"kept":true}\n');
    const res = await append(r, "failures", [
      failure(),
      failure({ severity: "SEVERE" }),
      failure(),
    ]);
    expect(res.code).toBe(EXIT_ROW_REFUSED);
    expect(res.err).toContain("row 2:");
    expect(res.err).toContain("severity");
    expect(fs.readFileSync(path.join(r, "docs/failures.jsonl"), "utf-8")).toBe('{"kept":true}\n');
  });

  it("append refuses a row whose kind is not the ledger's", async () => {
    const r = repo();
    const res = await append(r, "knowledge", [failure()]);
    expect(res.code).toBe(EXIT_ROW_REFUSED);
    expect(res.err).toContain("kind must be knowledge in --ledger=knowledge (got failure)");
  });

  it("append --ledger=stats takes compliance, counter and outcome rows", async () => {
    const r = repo();
    const sha = "a".repeat(40);
    const by = { workflow: "build", step: "build-close-workflow" };
    const res = await append(r, "stats", [
      {
        kind: "compliance",
        by,
        summary: "Compliance rule no-mirror-edit recorded verdict pass for build.",
        run: { parentSha: sha },
        rule: { id: "no-mirror-edit", verdict: "pass" },
      },
      {
        kind: "counter",
        by,
        summary: "Workflow build close recorded counter BUILD_ATTEMPT=1.",
        run: { parentSha: sha },
        counter: { name: "BUILD_ATTEMPT", value: 1, source: "shell-bus" },
      },
      outcome(),
    ]);
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ ledger: "stats", file: ".bkit/stats.jsonl", appended: 3 });
    const rows = lines(r, ".bkit/stats.jsonl");
    expect(rows.map((x) => x.kind)).toEqual(["compliance", "counter", "outcome"]);
    expect(rows.map((x) => [x.schema, (x.run as { parentSha: string }).parentSha])).toEqual([
      [3, sha],
      [3, sha],
      [3, sha],
    ]);
  });

  it("append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts", async () => {
    const r = repo();
    const kind = await append(r, "stats", [failure()]);
    expect(kind.code).toBe(EXIT_ROW_REFUSED);
    expect(kind.err).toContain("kind must be compliance | counter | outcome in --ledger=stats");
    const writer = await append(r, "stats", [
      outcome({ by: { workflow: "audit", step: "audit-close" } }),
    ]);
    expect(writer.code).toBe(EXIT_ROW_REFUSED);
    expect(writer.err).toContain("the audit orchestrator does not write outcome rows");
    const none = { added: 0, deleted: 0, files: 0 };
    const totals = await append(r, "stats", [
      outcome({
        lines: {
          total: { added: 5, deleted: 0, changed: 5, files: 1 },
          code: { added: 4, deleted: 0, files: 1 },
          tests: none,
          docs: none,
          merges: 0,
        },
      }),
    ]);
    expect(totals.code).toBe(EXIT_ROW_REFUSED);
    expect(totals.err).toContain("lines.total.added");
    expect(fs.existsSync(path.join(r, ".bkit/stats.jsonl"))).toBe(false);
  });

  it("append bumps a round-second mint", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(1787788800000);
    const r = repo();
    const res = await append(r, "failures", [failure()]);
    expect(res.code).toBe(0);
    expect(lines(r, "docs/failures.jsonl")[0].ts).toBe(1787788800001);
  });

  it("append refuses an empty rows file", async () => {
    const r = repo();
    expect((await append(r, "failures", [])).code).toBe(2);
    const empty = path.join(tmp(), "empty.json");
    fs.writeFileSync(empty, "");
    const res = await run(r, ["append", `--root=${r}`, "--ledger=failures", `--rows=${empty}`]);
    expect(res.code).toBe(2);
  });

  it("append refuses an unknown or issues ledger", async () => {
    const r = repo();
    const res = await append(r, "issues", [failure()]);
    expect(res.code).toBe(2);
    expect(res.err).toContain("--ledger must be one of");
  });

  it("append refuses a writer not listed for the kind", async () => {
    const r = repo();
    const decision = {
      kind: "decision",
      by: { workflow: "debug", step: "debug-failure-remediate" },
      key: "k",
      summary: "s",
    };
    const as = (subagent: string) => ({
      ...decision,
      by: { ...decision.by, subagent, model: "m" },
    });
    const bySubagent = await append(r, "decisions", [as("bkit-build-plan-tests")]);
    expect(bySubagent.code).toBe(EXIT_ROW_REFUSED);
    expect(bySubagent.err).toContain("subagent bkit-build-plan-tests does not write decision rows");
    const byOrchestrator = await append(r, "decisions", [decision]);
    expect(byOrchestrator.code).toBe(EXIT_ROW_REFUSED);
    expect(byOrchestrator.err).toContain("the debug orchestrator does not write decision rows");
    expect(fs.existsSync(path.join(r, "docs/decisions.jsonl"))).toBe(false);
    const id = await invoke(r, "debug", "debug-failure-remediate", [
      "--agent=bkit-debug-failure-remediate",
      "--observed-model=m",
    ]);
    const file = path.join(tmp(), "ok.json");
    fs.writeFileSync(file, JSON.stringify([as("bkit-debug-failure-remediate")]));
    const ok = await run(r, [
      "append",
      `--root=${r}`,
      "--ledger=decisions",
      `--rows=${file}`,
      `--invocation=${id}`,
    ]);
    expect(ok.code, ok.err).toBe(0);
  });

  it("append starts a new line when the ledger lacks its final newline", async () => {
    const r = repo();
    put(r, "docs/failures.jsonl", '{"kept":true}');
    expect((await append(r, "failures", [failure()])).code).toBe(0);
    expect(lines(r, "docs/failures.jsonl")).toHaveLength(2);
  });

  it("append creates the ledger and its directory", async () => {
    const r = repo();
    const res = await append(r, "friction", [
      {
        kind: "friction",
        by: { workflow: "ship", step: "ship-close-gate" },
        key: "f",
        summary: "s",
        severity: "LOW",
      },
    ]);
    expect(res.code).toBe(0);
    expect(lines(r, ".bkit/friction.jsonl")).toHaveLength(1);
  });

  it("append stamps a keyed row's first write firstTs = ts, updates = 1", async () => {
    const r = repo();
    expect((await append(r, "failures", [failure()])).code).toBe(0);
    const [a] = lines(r, "docs/failures.jsonl");
    expect(a).toMatchObject({ firstTs: a?.ts, updates: 1 });
  });

  it("append carries firstTs forward and counts updates, across calls and within one batch", async () => {
    const r = repo();
    await append(r, "failures", [failure()]);
    await append(r, "failures", [failure({ status: "TRIAGED" }), failure({ status: "CLOSED" })]);
    const [a, b, c] = lines(r, "docs/failures.jsonl");
    expect(b).toMatchObject({ firstTs: a?.ts, updates: 2 });
    expect(c).toMatchObject({ firstTs: a?.ts, updates: 3, status: "CLOSED" });
  });

  it("append replaces a supplied firstTs / updates with the computed values", async () => {
    const r = repo();
    expect((await append(r, "failures", [failure({ firstTs: 1, updates: 40 })])).code).toBe(0);
    const [a] = lines(r, "docs/failures.jsonl");
    expect(a).toMatchObject({ firstTs: a?.ts, updates: 1 });
  });

  it("append continues the count from a compacted winner", async () => {
    const r = repo();
    put(
      r,
      "docs/failures.jsonl",
      `${JSON.stringify({ ...failure(), schema: 3, ts: 1_000, firstTs: 500, updates: 7, repo: "unknown/repo", bkit: { version: "x" } })}\n`,
    );
    await append(r, "failures", [failure({ status: "CLOSED" })]);
    expect(lines(r, "docs/failures.jsonl")[1]).toMatchObject({ firstTs: 500, updates: 8 });
  });

  it("append leaves rows outside the five keyed-ledger kinds without firstTs / updates", async () => {
    const r = repo();
    const friction = {
      kind: "friction",
      by: { workflow: "ship", step: "ship-close-gate" },
      key: "f",
      summary: "s",
      severity: "LOW",
    };
    expect((await append(r, "friction", [friction, friction])).code).toBe(0);
    for (const row of lines(r, ".bkit/friction.jsonl")) {
      expect(row).not.toHaveProperty("firstTs");
      expect(row).not.toHaveProperty("updates");
    }
  });

  it("append writes status OPEN on a friction row given none", async () => {
    const r = repo();
    const friction = {
      kind: "friction",
      by: { workflow: "ship", step: "ship-close-gate" },
      key: "f-open",
      summary: "s",
      severity: "LOW",
    };
    expect((await append(r, "friction", [friction])).code).toBe(0);
    expect(lines(r, ".bkit/friction.jsonl")[0]).toMatchObject({ status: "OPEN" });
  });

  it("append writes status OPEN on a deferral row given none", async () => {
    const r = repo();
    const deferral = {
      kind: "deferral",
      key: "701-deferred-guard",
      by: { workflow: "build", step: "build-close-workflow" },
      references: ["701", "src/a.ts"],
      type: "issue",
      category: "correctness",
      severity: "MEDIUM",
      reason: "scope-declared",
      summary: "guard a call",
      description: "the call is unguarded",
      remediation: "Add the check in src/a.ts beside the guard, then a test in src/a.test.ts.",
    };
    const res = await append(r, "deferrals", [deferral]);
    expect(res.code).toBe(0);
    expect(lines(r, "docs/deferrals.jsonl")[0]).toMatchObject({ status: "OPEN" });
  });

  it("append writes status OPEN on a failure row given none", async () => {
    const r = repo();
    const { status: _status, ...noStatus } = failure();
    expect((await append(r, "failures", [noStatus])).code).toBe(0);
    expect(lines(r, "docs/failures.jsonl")[0]).toMatchObject({ status: "OPEN" });
  });

  it("append keeps a given status next to a defaulted one", async () => {
    const r = repo();
    const { status: _status, ...noStatus } = failure({ key: "no-status" });
    const res = await append(r, "failures", [
      failure({ key: "given", status: "TRIAGED" }),
      noStatus,
    ]);
    expect(res.code).toBe(0);
    const [given, defaulted] = lines(r, "docs/failures.jsonl");
    expect(given).toMatchObject({ key: "given", status: "TRIAGED" });
    expect(defaulted).toMatchObject({ key: "no-status", status: "OPEN" });
  });

  it("append refuses missing or blank summary across all append ledgers and accepts long summaries", async () => {
    const sha = "a".repeat(40);
    const longSummary = `One-sentence summary without any character cap ${"x".repeat(280)}.`;
    const cases: Array<{ ledger: string; file: string; row: Record<string, unknown> }> = [
      {
        ledger: "decisions",
        file: "docs/decisions.jsonl",
        row: {
          kind: "decision",
          key: "1102-dec",
          by: { workflow: "build", step: "build-close-workflow" },
        },
      },
      {
        ledger: "deferrals",
        file: "docs/deferrals.jsonl",
        row: {
          kind: "deferral",
          key: "1102-def",
          by: { workflow: "build", step: "build-challenge" },
          type: "issue",
          category: "correctness",
          severity: "LOW",
          reason: "low-severity",
          description: "deferred detail",
        },
      },
      {
        ledger: "failures",
        file: "docs/failures.jsonl",
        row: {
          kind: "failure",
          key: "1102-fail",
          by: { workflow: "build", step: "build-challenge" },
          severity: "HIGH",
          description: "failure detail",
        },
      },
      {
        ledger: "knowledge",
        file: "docs/knowledge.jsonl",
        row: {
          kind: "knowledge",
          key: "1102-kn",
          by: { workflow: "build", step: "build-plan-tests" },
        },
      },
      {
        ledger: "friction",
        file: ".bkit/friction.jsonl",
        row: {
          kind: "friction",
          key: "1102-fric",
          by: { workflow: "build", step: "build-close-workflow" },
          category: "tool-failure",
          scope: "bkit-repo",
          severity: "LOW",
          description: "friction detail",
        },
      },
      {
        ledger: "stats",
        file: ".bkit/stats.jsonl",
        row: {
          kind: "compliance",
          by: { workflow: "build", step: "build-close-workflow" },
          run: { parentSha: sha },
          rule: { id: "no-mirror-edit", verdict: "pass" },
        },
      },
      {
        ledger: "stats",
        file: ".bkit/stats.jsonl",
        row: {
          kind: "counter",
          by: { workflow: "build", step: "build-close-workflow" },
          run: { parentSha: sha },
          counter: { name: "verifyAttempt", value: 1, source: "shell-bus" },
        },
      },
      {
        ledger: "stats",
        file: ".bkit/stats.jsonl",
        row: {
          kind: "outcome",
          by: { workflow: "build", step: "build-close-workflow" },
          run: { parentSha: sha },
          time: null,
          ending: "done",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        },
      },
    ];

    for (const c of cases) {
      const okRepo = repo();
      const okRows = [{ ...c.row, summary: longSummary }];
      const invocationFlags = [
        `--invocation=${await invoke(okRepo, "build", (c.row.by as { step: string }).step)}`,
      ];
      const okFile = path.join(tmp(), "ok.json");
      fs.writeFileSync(okFile, JSON.stringify(okRows));
      const accepted = await run(okRepo, [
        "append",
        `--root=${okRepo}`,
        `--ledger=${c.ledger}`,
        `--rows=${okFile}`,
        ...invocationFlags,
      ]);
      expect(accepted.code, accepted.err).toBe(0);
      expect(lines(okRepo, c.file)[0]).toMatchObject({ summary: longSummary });

      const missingRepo = repo();
      const missing = await append(missingRepo, c.ledger, [c.row]);
      expect(missing.code).toBe(EXIT_ROW_REFUSED);
      expect(missing.err).toContain("summary");
      expect(fs.existsSync(path.join(missingRepo, c.file))).toBe(false);

      const blankRepo = repo();
      const blank = await append(blankRepo, c.ledger, [{ ...c.row, summary: "   " }]);
      expect(blank.code).toBe(EXIT_ROW_REFUSED);
      expect(blank.err).toContain("summary");
      expect(fs.existsSync(path.join(blankRepo, c.file))).toBe(false);

      const multilineRepo = repo();
      const multiline = await append(multilineRepo, c.ledger, [
        { ...c.row, summary: "First sentence.\nSecond line." },
      ]);
      expect(multiline.code).toBe(EXIT_ROW_REFUSED);
      expect(multiline.err).toContain("summary");
      expect(fs.existsSync(path.join(multilineRepo, c.file))).toBe(false);
    }
  });
});

describe("bkit ledgers compact", () => {
  const row = (key: string, ts: number, o: Record<string, unknown> = {}) =>
    JSON.stringify({
      schema: 3,
      ts,
      kind: "knowledge",
      key,
      repo: "o/r",
      bkit: { version: "6.0.0" },
      by: { step: "manual" },
      summary: `${key} at ${ts}`,
      ...o,
    });
  const ledger = (...rows: string[]) => rows.map((l) => `${l}\n`).join("");
  const read = (r: string, rel: string) => fs.readFileSync(path.join(r, rel), "utf-8");

  it("compacts every keyed ledger by default and reports per-ledger counts", async () => {
    const r = tmp();
    put(r, "docs/knowledge.jsonl", ledger(row("k", 1001), row("k", 1002)));
    put(r, ".bkit/issues.jsonl", ledger(row("f", 1001, { kind: "feature", status: "DESIGNED" })));
    const res = await run(r, ["compact", `--root=${r}`]);
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ dryRun: false, dropped: 1 });
    expect(res.json.ledgers.map((l: { ledger: string }) => l.ledger)).toEqual([
      "knowledge",
      "decisions",
      "deferrals",
      "failures",
      "issues",
    ]);
    expect(read(r, "docs/knowledge.jsonl")).toBe(
      `${row("k", 1002).replace('"ts":1002,', '"ts":1002,"firstTs":1001,"updates":2,')}\n`,
    );
    expect(read(r, ".bkit/issues.jsonl")).toContain('"firstTs":1001,"updates":1,');
  });

  it("--ledger narrows the run to one ledger", async () => {
    const r = tmp();
    const decisions = ledger(
      row("d", 1001, { kind: "decision" }),
      row("d", 1002, { kind: "decision" }),
    );
    put(r, "docs/knowledge.jsonl", ledger(row("k", 1001), row("k", 1002)));
    put(r, "docs/decisions.jsonl", decisions);
    const res = await run(r, ["compact", `--root=${r}`, "--ledger=knowledge"]);
    expect(res.code).toBe(0);
    expect(res.json.ledgers).toHaveLength(1);
    expect(read(r, "docs/decisions.jsonl")).toBe(decisions);
  });

  it("--dry-run counts without writing", async () => {
    const r = tmp();
    const before = ledger(row("k", 1001), row("k", 1002));
    put(r, "docs/knowledge.jsonl", before);
    const res = await run(r, ["compact", `--root=${r}`, "--ledger=knowledge", "--dry-run"]);
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ dryRun: true, dropped: 1 });
    expect(res.json.ledgers[0]).toMatchObject({ written: false });
    expect(read(r, "docs/knowledge.jsonl")).toBe(before);
  });

  it("a second run changes nothing", async () => {
    const r = tmp();
    put(r, "docs/knowledge.jsonl", ledger(row("k", 1001), row("k", 1002)));
    await run(r, ["compact", `--root=${r}`, "--ledger=knowledge"]);
    const once = read(r, "docs/knowledge.jsonl");
    const res = await run(r, ["compact", `--root=${r}`, "--ledger=knowledge"]);
    expect(res.json).toMatchObject({ dropped: 0 });
    expect(res.json.ledgers[0]).toMatchObject({ stamped: 0, written: false });
    expect(read(r, "docs/knowledge.jsonl")).toBe(once);
  });

  it("refuses an unknown --ledger with a usage error", async () => {
    const r = tmp();
    const res = await run(r, ["compact", `--root=${r}`, "--ledger=friction"]);
    expect(res.code).toBe(2);
    expect(res.err).toContain(
      "--ledger must be one of knowledge, decisions, deferrals, failures, issues, all",
    );
  });
});

describe("bkit ledgers findings", () => {
  const TABLE_HEAD = [
    "| ID | Severity | Title | Location | Evidence | Expected | Key |",
    "| --- | --- | --- | --- | --- | --- | --- |",
  ];
  const auditReport = (...rows: string[]) =>
    [
      "# Security Audit",
      "",
      "## Findings",
      "",
      "| Severity | Use |",
      "| --- | --- |",
      "| `HIGH` | A sensitive flow left unthrottled |",
      "",
      ...TABLE_HEAD,
      ...rows,
      "",
      "## Report",
      "",
    ].join("\n");
  const row = (id: string, sev: string, title: string, loc: string, key: string) =>
    `| ${id} | ${sev} | ${title} | ${loc} | seen | fix | ${key} |`;

  const failure = (fields: Record<string, unknown>) =>
    JSON.stringify({
      schema: 3,
      ts: 1792720147039,
      kind: "failure",
      repo: "o/r",
      bkit: { version: "6.2.0" },
      by: { workflow: "debug", step: "debug-failure-diagnose" },
      status: "OPEN",
      ...fields,
    });

  it("prints the totals and the ledger rows from a report", async () => {
    const cwd = tmp();
    put(
      cwd,
      "docs/failures.jsonl",
      `${failure({ key: "audit-security-old-cipher", summary: "Old cipher", severity: "LOW" })}\n`,
    );
    put(
      cwd,
      "report.md",
      auditReport(
        row("security-1", "HIGH", "Token logged", "src/a.ts:10", "new"),
        row("security-2", "LOW", "Verbose error", "src/b.ts:2", "new"),
        row("security-3", "LOW", "Old cipher", "src/c.ts:7", "audit-security-old-cipher"),
      ),
    );
    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
    expect(res.code).toBe(0);
    expect(res.json.ids).toEqual(["security-1", "security-2", "security-3"]);
    expect(res.json.totals).toEqual({ CRITICAL: 0, HIGH: 1, MEDIUM: 0, LOW: 2 });
    expect(res.json.ledgerRows).toEqual([
      {
        kind: "failure",
        key: "audit-security-token-logged",
        summary: "Token logged",
        severity: "HIGH",
        description: "Token logged (src/a.ts:10); audit security finding security-1",
        status: "OPEN",
      },
      {
        kind: "failure",
        key: "audit-security-verbose-error",
        summary: "Verbose error",
        severity: "LOW",
        description: "Verbose error (src/b.ts:2); audit security finding security-2",
        status: "OPEN",
      },
      {
        kind: "failure",
        key: "audit-security-old-cipher",
        summary: "Old cipher",
        severity: "LOW",
        description: "Old cipher (src/c.ts:7); audit security finding security-3",
        status: "OPEN",
      },
    ]);
  });

  it("prints zero totals and no ledger rows for a report with no findings", async () => {
    const cwd = tmp();
    put(cwd, "report.md", auditReport("| None | None | None | None | None | None | None |"));
    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
    expect(res.code).toBe(0);
    expect(res.json.ids).toEqual([]);
    expect(res.json.totals).toEqual({ CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 });
    expect(res.json.ledgerRows).toEqual([]);
  });

  it("lands a finding on an open row another workflow wrote, keeping that row's fields", async () => {
    const cwd = tmp();
    put(
      cwd,
      "docs/failures.jsonl",
      `${failure({
        key: "1338-token-in-request-log",
        summary: "Token appears in the request log",
        severity: "MEDIUM",
        category: "runtime",
        description: "The auth header is logged whole (src/a.ts:10).",
        status: "TRIAGED",
        references: ["1338", "src/a.ts:10"],
        firstTs: 1792720147000,
        updates: 2,
      })}\n`,
    );
    put(
      cwd,
      "report.md",
      auditReport(
        row("security-1", "HIGH", "Token logged", "src/a.ts:10", "1338-token-in-request-log"),
      ),
    );
    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
    expect(res.code).toBe(0);
    expect(res.json.ledgerRows).toEqual([
      {
        kind: "failure",
        repo: "o/r",
        key: "1338-token-in-request-log",
        summary: "Token appears in the request log",
        severity: "HIGH",
        category: "runtime",
        description:
          "The auth header is logged whole (src/a.ts:10).; audit security finding security-1: Token logged (src/a.ts:10)",
        status: "TRIAGED",
        references: ["1338", "src/a.ts:10"],
      },
    ]);
  });

  it("keeps the other row's severity when the audit rates the finding lower", async () => {
    const cwd = tmp();
    put(
      cwd,
      "docs/failures.jsonl",
      `${failure({ key: "1338-token-in-request-log", summary: "Token in log", severity: "HIGH", description: "Logged whole." })}\n`,
    );
    put(
      cwd,
      "report.md",
      auditReport(
        row("security-1", "LOW", "Token logged", "src/a.ts:10", "1338-token-in-request-log"),
      ),
    );
    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
    expect(res.code).toBe(0);
    expect(res.json.ledgerRows[0]).toMatchObject({ severity: "HIGH" });
  });

  it("replaces its own earlier note on another workflow's row, never stacking a second one", async () => {
    const cwd = tmp();
    put(
      cwd,
      "docs/failures.jsonl",
      `${failure({
        key: "1338-token-in-request-log",
        summary: "Token in log",
        severity: "HIGH",
        description:
          "Logged whole.; audit security finding security-4: Token logged (src/a.ts:9); audit testing finding testing-2: No test covers the log (src/a.test.ts:1)",
      })}\n`,
    );
    put(
      cwd,
      "report.md",
      auditReport(
        row("security-1", "HIGH", "Token logged", "src/a.ts:10", "1338-token-in-request-log"),
      ),
    );
    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
    expect(res.code).toBe(0);
    expect(res.json.ledgerRows[0].description).toBe(
      "Logged whole.; audit testing finding testing-2: No test covers the log (src/a.test.ts:1); audit security finding security-1: Token logged (src/a.ts:10)",
    );
  });

  it("refuses a Key that names no row of the failures ledger, naming the finding's ID", async () => {
    const cwd = tmp();
    put(
      cwd,
      "report.md",
      auditReport(
        row("security-1", "HIGH", "Token logged", "src/a.ts:10", "new"),
        row("security-2", "LOW", "Verbose error", "src/b.ts:2", "some-other-key"),
      ),
    );
    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
    expect(res.code).toBe(EXIT_BAD_REPORT);
    expect(res.err).toContain("security-2");
    expect(res.err).toContain("names no open row");
  });

  it("refuses a Key that names a closed row", async () => {
    const cwd = tmp();
    put(
      cwd,
      "docs/failures.jsonl",
      `${failure({ key: "audit-security-old-cipher", summary: "Old cipher", severity: "LOW", status: "CLOSED" })}\n`,
    );
    put(
      cwd,
      "report.md",
      auditReport(
        row("security-1", "LOW", "Old cipher", "src/c.ts:7", "audit-security-old-cipher"),
      ),
    );
    const res = await run(cwd, ["findings", "--report=report.md", "--slug=security"]);
    expect(res.code).toBe(EXIT_BAD_REPORT);
    expect(res.err).toContain("security-1");
    expect(res.err).toContain("names no open row");
  });
});

describe("bkit ledgers check", () => {
  const row = (kind: string, key: string) =>
    JSON.stringify({ schema: 2, ts: 1792720147039, kind, key, repo: "o/r", summary: key });

  async function check(r: string, plan: string) {
    put(r, "plan.md", `# Plan\n\n## Architecture & Component Changes\n\n${plan}\n`);
    return run(r, ["check", `--root=${r}`, "--plan=plan.md"]);
  }

  it("passes when every key on the Ledger rows line has a decision or deferral row", async () => {
    const r = tmp();
    put(r, "docs/decisions.jsonl", `${row("decision", "1338-skip-line")}\n`);
    put(r, "docs/deferrals.jsonl", `${row("deferral", "1338-later")}\n`);
    const res = await check(r, "**Ledger rows:** `1338-skip-line`, `1338-later`");
    expect(res.code).toBe(0);
    expect(res.json).toEqual({
      plan: "plan.md",
      keys: ["1338-skip-line", "1338-later"],
      missing: [],
    });
  });

  it("names the keys no row carries and exits EXIT_ROWS_MISSING", async () => {
    const r = tmp();
    put(r, "docs/decisions.jsonl", `${row("decision", "1338-skip-line")}\n`);
    put(r, "docs/knowledge.jsonl", `${row("knowledge", "1338-not-a-decision")}\n`);
    const res = await check(r, "**Ledger rows:** `1338-skip-line`, `1338-not-a-decision`");
    expect(res.code).toBe(EXIT_ROWS_MISSING);
    expect(res.json).toMatchObject({ missing: ["1338-not-a-decision"] });
  });

  it("passes on None", async () => {
    const res = await check(tmp(), "**Ledger rows:** None");
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ keys: [], missing: [] });
    expect((await check(tmp(), '**Ledger rows:** "None".')).code).toBe(0);
  });

  it("refuses a plan with no Ledger rows line or an unfilled one", async () => {
    expect((await check(tmp(), "No line here.")).code).toBe(EXIT_ROWS_MISSING);
    expect((await check(tmp(), "**Ledger rows:** PENDING")).code).toBe(EXIT_ROWS_MISSING);
  });

  const unfilled = (res: Awaited<ReturnType<typeof check>>) =>
    `${res.err}${JSON.stringify(res.json ?? null)}`.includes("**Ledger rows:** is unfilled");

  it("reads bare keys, and a trailing full stop is not part of a key", async () => {
    const r = tmp();
    put(r, "docs/decisions.jsonl", `${row("decision", "1338-skip-line")}\n`);
    put(r, "docs/deferrals.jsonl", `${row("deferral", "1338-later")}\n`);
    const res = await check(r, "**Ledger rows:** 1338-skip-line, 1338-later.");
    expect(res.code).toBe(0);
    expect(res.json).toEqual({
      plan: "plan.md",
      keys: ["1338-skip-line", "1338-later"],
      missing: [],
    });
  });

  it("names a bare key no row carries and exits EXIT_ROWS_MISSING", async () => {
    const r = tmp();
    put(r, "docs/decisions.jsonl", `${row("decision", "1338-skip-line")}\n`);
    const res = await check(r, "**Ledger rows:** 1338-skip-line, 1338-nowhere");
    expect(res.code).toBe(EXIT_ROWS_MISSING);
    expect(res.json).toMatchObject({
      keys: ["1338-skip-line", "1338-nowhere"],
      missing: ["1338-nowhere"],
    });
  });

  it("reads every entry of a line that mixes backticked and bare keys", async () => {
    const r = tmp();
    put(r, "docs/decisions.jsonl", `${row("decision", "1338-skip-line")}\n`);
    const res = await check(r, "**Ledger rows:** `1338-skip-line`, 1338-nowhere");
    expect(res.code).toBe(EXIT_ROWS_MISSING);
    expect(res.json).toMatchObject({
      keys: ["1338-skip-line", "1338-nowhere"],
      missing: ["1338-nowhere"],
    });
  });

  it("keeps PENDING, an empty value and the template's bracketed text unfilled", async () => {
    const template =
      '**Ledger rows:** [The backticked `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for this plan, comma-separated. **If** none → write "None". Initially set to `PENDING`.]';
    for (const line of ["**Ledger rows:** PENDING", "**Ledger rows:**", template]) {
      const res = await check(tmp(), line);
      expect(res.code, line).toBe(EXIT_ROWS_MISSING);
      expect(unfilled(res), line).toBe(true);
    }
  });

  it("keeps a line unfilled when a prose entry sits next to a backticked key", async () => {
    const r = tmp();
    put(r, "docs/decisions.jsonl", `${row("decision", "real-a")}\n`);
    const res = await check(r, "**Ledger rows:** `real-a`, never-written (deferred to v7)");
    expect(res.code).toBe(EXIT_ROWS_MISSING);
    expect(unfilled(res)).toBe(true);
  });

  it("keeps a line unfilled when an entry holds a backtick but no backticked key", async () => {
    const r = tmp();
    put(r, "docs/decisions.jsonl", `${row("decision", "real-a")}\n${row("decision", "real-b")}\n`);
    for (const line of ["**Ledger rows:** never-written`, real-b", "**Ledger rows:** ``, real-a"]) {
      const res = await check(r, line);
      expect(res.code, line).toBe(EXIT_ROWS_MISSING);
      expect(unfilled(res), line).toBe(true);
    }
  });

  it("reads a backticked key with a note in round brackets in the same entry", async () => {
    const r = tmp();
    put(r, "docs/decisions.jsonl", `${row("decision", "real-a")}\n${row("decision", "old-a")}\n`);
    const res = await check(r, "**Ledger rows:** `real-a` (supersedes `old-a`)");
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ keys: ["real-a", "old-a"], missing: [] });
  });

  it("keeps a sentence of prose unfilled", async () => {
    for (const line of [
      "**Ledger rows:** The rows are written in the next step.",
      "**Ledger rows:** Written in the next step, probably.",
    ]) {
      const res = await check(tmp(), line);
      expect(res.code, line).toBe(EXIT_ROWS_MISSING);
      expect(unfilled(res), line).toBe(true);
    }
  });
});

describe("bkit ledgers triage", () => {
  const PLAN = [
    "# Plan",
    "",
    "## Out of Scope",
    "",
    "| Excluded item | Why `Exempt` | Where it belongs |",
    "| --- | --- | --- |",
    "| Something else entirely | declared before work | `docs/elsewhere.md` |",
    "",
    "## Reuse Inventory",
    "",
    "| Capability | File | Decision |",
    "| --- | --- | --- |",
    "| The other guard | `src/b.ts` | EXTEND |",
    "",
    "<!-- bkit:group 1 start -->",
    "### GROUP 1: The group",
    "",
    "<!-- bkit:task 1 start -->",
    "- [ ] **TASK 1:** Guard the call.",
    "  - **UPDATE:** `guard` in `src/a.ts`: add the check",
    "  - **DONE WHEN:** the guard runs",
    "  - **TEST FIRST:** n/a — text only",
    "<!-- bkit:task 1 end -->",
    "<!-- bkit:group 1 end -->",
  ].join("\n");
  const PLAN_FILE = "docs/plans/202610/701-engine-work-build-plan.md";

  const deferral = (over: Record<string, unknown> = {}) => ({
    schema: 3,
    ts: 1793000000001,
    kind: "deferral",
    key: "701-deferred-guard",
    repo: "o/r",
    bkit: { version: "6.0.0" },
    by: { workflow: "plan", step: "plan-generate" },
    references: ["701", "src/a.ts"],
    type: "issue",
    category: "correctness",
    severity: "MEDIUM",
    reason: "scope-declared",
    summary: "guard a call",
    description: "the call is unguarded",
    remediation: "Add the check in src/a.ts beside the guard, then a test in src/a.test.ts.",
    status: "OPEN",
    ...over,
  });

  /** A repo holding the plan, the tree paths the readers name, and the deferral rows. */
  function triageRepo(rows: Array<Record<string, unknown>>) {
    const r = repo();
    put(r, PLAN_FILE, PLAN);
    put(r, "src/a.ts", "export const guard = 1;\n");
    put(r, "src/b.ts", "export const other = 1;\n");
    put(r, "docs/deferrals.jsonl", rows.map((x) => `${JSON.stringify(x)}\n`).join(""));
    commitAll(r);
    return r;
  }

  const triage = (cwd: string) =>
    run(cwd, ["triage", "--fid=701-engine-work-build", `--plan=${PLAN_FILE}`]);

  const lines = (root: string) =>
    fs
      .readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8")
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l) as Record<string, unknown>);

  const held = (row: { tests: Array<{ test: string; held: boolean }> }) =>
    row.tests.filter((t) => t.held).map((t) => t.test);

  it("triage keeps a low-severity deferral exempt", async () => {
    const r = triageRepo([
      deferral({ key: "701-low-finding", reason: "low-severity", severity: "LOW" }),
    ]);
    const res = await triage(r);
    expect(res.code).toBe(0);
    expect(res.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
      ["701-low-finding", "Exempt"],
    ]);
    expect(lines(r)).toHaveLength(1);
  });

  it("triage keeps an out-of-goal deferral exempt", async () => {
    // Both rows hold all four tests (an existing in-scope path, a reason that is not
    // hard-blocked or needs-decision, no Out of Scope declaration), so only the writer
    // step separates the Exempt row from the judged one.
    const r = triageRepo([
      deferral({
        key: "701-challenge-out-of-goal-challenge",
        reason: "out-of-goal",
        by: { workflow: "build", step: "build-challenge" },
      }),
      deferral({
        key: "701-hand-written-out-of-goal",
        reason: "out-of-goal",
        by: { workflow: "plan", step: "plan-generate" },
      }),
    ]);
    const res = await triage(r);
    expect(res.code).toBe(0);
    expect(res.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
      ["701-challenge-out-of-goal-challenge", "Exempt"],
      ["701-hand-written-out-of-goal", "Lazy"],
    ]);
    expect(res.json.rows[0].tests).toEqual([]);
    expect(held(res.json.rows[1])).toEqual([
      "bounded-remediation",
      "in-scope-surface",
      "no-external-blocker",
      "own-declaration",
    ]);
    expect(res.json.written).toBe(1);
    const wrote = lines(r);
    expect(wrote).toHaveLength(3);
    const adjudicated = wrote[2] as Record<string, unknown>;
    expect(adjudicated["key"]).toBe("701-hand-written-out-of-goal");
    expect(adjudicated["reason"]).toBe("unjustified");
  });

  it("triage keeps an out-of-goal row exempt after a same-key update by another step", async () => {
    const r = triageRepo([
      deferral({
        key: "701-challenge-out-of-goal-challenge",
        reason: "out-of-goal",
        by: { workflow: "build", step: "build-challenge" },
      }),
      deferral({
        key: "701-challenge-out-of-goal-challenge",
        reason: "out-of-goal",
        ts: 1793000000002,
        by: { workflow: "utility", step: "bkit-utility-update-deferrals" },
        remediation: "Add the check in src/a.ts beside the guard, then a test in src/b.ts.",
      }),
    ]);
    const res = await triage(r);
    expect(res.code).toBe(0);
    expect(res.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
      ["701-challenge-out-of-goal-challenge", "Exempt"],
    ]);
    expect(res.json.rows[0].tests).toEqual([]);
    expect(res.json.written).toBe(0);
    expect(lines(r)).toHaveLength(2);
  });

  it("triage keeps an own-cycle deferral exempt", async () => {
    const r = triageRepo([
      deferral({ key: "701-new-architecture", reason: "own-cycle", status: "OPEN" }),
    ]);
    const res = await triage(r);
    expect(res.code).toBe(0);
    expect(res.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
      ["701-new-architecture", "Exempt"],
    ]);
    expect(held(res.json.rows[0])).toEqual([
      "in-scope-surface",
      "no-external-blocker",
      "own-declaration",
    ]);
    expect(res.json.written).toBe(0);
    expect(lines(r)).toHaveLength(1);
  });

  it("triage does not count a pulled in Out of Scope row as a declaration", async () => {
    const r = triageRepo([deferral({ references: ["701", "Pulled-in guard work"] })]);
    put(
      r,
      PLAN_FILE,
      PLAN.replace(
        "| Something else entirely | declared before work | `docs/elsewhere.md` |",
        "| Pulled-in guard work | pulled in: Success Criteria row 1 | the runbook |",
      ),
    );
    commitAll(r, "pulled in row");
    const res = await triage(r);
    expect(res.json.rows[0]).toMatchObject({ bucket: "Lazy" });
    expect(held(res.json.rows[0])).toContain("own-declaration");
  });

  it("triage marks an unjustified deferral lazy", async () => {
    const r = triageRepo([deferral()]);
    const res = await triage(r);
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ total: 1, written: 1 });
    expect(res.json.rows).toHaveLength(1);
    expect(res.json.rows[0]).toMatchObject({ key: "701-deferred-guard", bucket: "Lazy" });
    expect(held(res.json.rows[0])).toEqual([
      "bounded-remediation",
      "in-scope-surface",
      "no-external-blocker",
      "own-declaration",
    ]);
  });

  it("triage writes an unjustified row with a minted ts", async () => {
    const r = triageRepo([deferral()]);
    const res = await triage(r);
    expect(res.json.written).toBe(1);
    const wrote = lines(r);
    expect(wrote).toHaveLength(2);
    const [before, after] = wrote as [Record<string, unknown>, Record<string, unknown>];
    expect(after["key"]).toBe(before["key"]);
    expect(after["reason"]).toBe("unjustified");
    expect(after["status"]).toBe("TRIAGED");
    expect(after["severity"]).toBe("MEDIUM");
    expect(after["type"]).toBe("issue");
    expect(after["schema"]).toBe(3);
    expect(after["ts"] as number).toBeGreaterThan(before["ts"] as number);
    expect((after["ts"] as number) % 1000).not.toBe(0);
    expect(String(after["description"])).toContain("bounded-remediation");
    expect((after["by"] as Record<string, unknown>)["workflow"]).toBe("ship");
  });

  it("triage writes no row for a closed deferral", async () => {
    const r = triageRepo([deferral({ status: "CLOSED" })]);
    const res = await triage(r);
    expect(res.code).toBe(0);
    expect(res.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
      ["701-deferred-guard", "Exempt"],
    ]);
    expect(res.json.rows[0].tests).toEqual([]);
    expect(res.json.written).toBe(0);
    expect(lines(r)).toHaveLength(1);
  });

  it("triage reports an adjudicated unjustified row outside exempt", async () => {
    const r = triageRepo([deferral({ reason: "unjustified", status: "TRIAGED" })]);
    const once = lines(r);
    const first = await triage(r);
    const second = await triage(r);
    expect([first.code, second.code]).toEqual([0, 0]);
    expect(first.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
      ["701-deferred-guard", "Lazy"],
    ]);
    expect(second.json.rows).toEqual(first.json.rows);
    expect(second.json.written).toBe(0);
    expect(lines(r)).toEqual(once);
  });

  it("triage ignores another feature's deferral rows", async () => {
    const r = triageRepo([
      deferral(),
      deferral({ key: "702-other-guard", references: ["#702", "src/a.ts"] }),
    ]);
    const res = await triage(r);
    expect(res.json.rows.map((x: { key: string }) => x.key)).toEqual(["701-deferred-guard"]);
    expect(lines(r).map((x) => x["key"])).toEqual([
      "701-deferred-guard",
      "702-other-guard",
      "701-deferred-guard",
    ]);
  });

  it("triage writes nothing when the FID has no deferral row", async () => {
    const r = triageRepo([deferral({ key: "702-other-guard", references: ["#702", "src/a.ts"] })]);
    const res = await triage(r);
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ rows: [], total: 0, written: 0 });
    expect(lines(r)).toHaveLength(1);
  });

  it("triage refuses a plan with no task blocks", async () => {
    const r = triageRepo([deferral()]);
    put(
      r,
      PLAN_FILE,
      [
        "# Plan",
        "",
        "## Out of Scope",
        "",
        "| Excluded item | Why `Exempt` | Where it belongs |",
        "| --- | --- | --- |",
        "| Something else entirely | declared before work | `docs/elsewhere.md` |",
        "",
      ].join("\n"),
    );
    commitAll(r, "no markers");
    const before = lines(r);
    const res = await triage(r);
    expect(res.code).toBe(1);
    expect(res.err).toContain(NO_MARKERS_REASON);
    expect(lines(r)).toEqual(before);
  });

  it("triage refuses a plan whose task blocks do not parse", async () => {
    const r = triageRepo([deferral()]);
    put(
      r,
      PLAN_FILE,
      [
        "# Plan",
        "",
        "<!-- bkit:group 1 start -->",
        "### GROUP 1: The group",
        "",
        "<!-- bkit:task 2 start -->",
        "- [ ] **TASK 2:** Guard the second call.",
        "  - **UPDATE:** `guard` in `src/a.ts`: add the check",
        "  - **DONE WHEN:** the guard runs",
        "  - **TEST FIRST:** n/a — text only",
        "<!-- bkit:task 2 end -->",
        "",
        "<!-- bkit:task 1 start -->",
        "- [ ] **TASK 1:** Guard the call.",
        "  - **UPDATE:** `guard` in `src/a.ts`: add the check",
        "  - **DONE WHEN:** the guard runs",
        "  - **TEST FIRST:** n/a — text only",
        "<!-- bkit:task 1 end -->",
        "<!-- bkit:group 1 end -->",
      ].join("\n"),
    );
    commitAll(r, "unordered tasks");
    const before = lines(r);
    const res = await triage(r);
    expect(res.code).toBe(2);
    expect(res.err).toContain(`${PLAN_FILE}:13:`);
    expect(res.err).toContain("TASK 1 comes after TASK 2");
    expect(lines(r)).toEqual(before);
  });

  it("triage marks a scope-declared row whose only declaration is itself lazy", async () => {
    const r = triageRepo([
      deferral({ key: "701-own-declaration", references: ["701-own-declaration", "src/a.ts"] }),
      deferral({ key: "701-declared", references: ["701", "#701 § Out of Scope", "src/a.ts"] }),
    ]);
    const res = await triage(r);
    expect(res.json.rows.map((x: { key: string; bucket: string }) => [x.key, x.bucket])).toEqual([
      ["701-own-declaration", "Lazy"],
      ["701-declared", "Exempt"],
    ]);
    expect(held(res.json.rows[0])).toEqual([
      "bounded-remediation",
      "in-scope-surface",
      "no-external-blocker",
      "own-declaration",
    ]);
    expect(lines(r).map((x) => x["key"])).toEqual([
      "701-own-declaration",
      "701-declared",
      "701-own-declaration",
    ]);
  });

  it("triage backfills summary when adjudicating an older summaryless deferral row", async () => {
    const legacy = deferral({ key: "701-legacy-guard" }) as Record<string, unknown>;
    delete legacy["summary"];
    const blank = deferral({ key: "701-blank-guard", summary: "   " });
    const kept = deferral({ key: "701-kept-guard", summary: "Existing deferral summary." });

    const r = triageRepo([legacy, blank, kept]);
    const res = await triage(r);
    expect(res.code).toBe(0);
    expect(res.json).toMatchObject({ total: 3, written: 3 });

    const wrote = lines(r).slice(3);
    expect(wrote).toHaveLength(3);

    expect(wrote[0]).toMatchObject({
      key: "701-legacy-guard",
      reason: "unjustified",
      status: "TRIAGED",
      summary: expect.stringMatching(/^\S[^\r\n]*$/),
    });
    expect(String(wrote[0]!["summary"])).toContain("701-engine-work-build");
    expect(String(wrote[0]!["summary"])).toContain("701-legacy-guard");

    expect(wrote[1]).toMatchObject({
      key: "701-blank-guard",
      reason: "unjustified",
      status: "TRIAGED",
      summary: expect.stringMatching(/^\S[^\r\n]*$/),
    });
    expect(String(wrote[1]!["summary"])).toContain("701-engine-work-build");
    expect(String(wrote[1]!["summary"])).toContain("701-blank-guard");

    expect(wrote[2]).toMatchObject({
      key: "701-kept-guard",
      reason: "unjustified",
      status: "TRIAGED",
      summary: "Existing deferral summary.",
    });
  });
});

describe("bkit ledgers append --invocation", () => {
  const STATUS = "docs/plans/202611/logs/860-x/status.jsonl";
  const knowledge = (o: Record<string, unknown> = {}) => ({
    kind: "knowledge",
    key: "gotcha",
    summary: "a gotcha worth keeping",
    ...o,
  });

  async function issue(r: string, extra: string[] = []) {
    const out: string[] = [];
    const code = await runCommand(
      [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-plan-tests",
        `--file=${STATUS}`,
        "--host=claude",
        "--configured-model=sonnet",
        ...extra,
        "--json",
      ],
      COMMANDS,
      {
        classicVerbs: new Set(["status"]),
        cwd: r,
        io: { stdout: (t) => out.push(t), stderr: () => {} },
      },
    );
    expect(code).toBe(0);
    return (JSON.parse(out.join("")) as { invocation: string }).invocation;
  }

  function buildRepo() {
    const r = repo();
    put(
      r,
      STATUS,
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T10:00:00Z" })}\n`,
    );
    return r;
  }

  async function appendWith(r: string, ledger: string, rows: unknown, flags: string[]) {
    const file = path.join(tmp(), "rows.json");
    fs.writeFileSync(file, JSON.stringify(rows));
    return run(r, ["append", `--root=${r}`, `--ledger=${ledger}`, `--rows=${file}`, ...flags]);
  }

  it("rejects conflicting attribution and retains legacy writer restrictions", async () => {
    const r = buildRepo();
    const id = await issue(r, ["--agent=bkit-build-plan-tests", "--observed-model=opus-observed"]);
    const ledgerFile = path.join(r, "docs/knowledge.jsonl");

    // Control: a row with no `by` is completed from the invocation and written.
    const filled = await appendWith(r, "knowledge", [knowledge()], [`--invocation=${id}`]);
    expect(filled.code).toBe(0);
    const written = fs.readFileSync(ledgerFile, "utf-8");

    // An asserted actor, step or run that disagrees with the invocation is refused, not overwritten.
    for (const by of [
      { workflow: "debug", step: "build-plan-tests" },
      { workflow: "build", step: "build-plan-tests", subagent: "bkit-build-plan-gaps-remediate" },
      {
        workflow: "build",
        step: "build-plan-tests",
        subagent: "bkit-build-plan-tests",
        model: "other",
      },
      { workflow: "build", step: "build-close-workflow", subagent: "bkit-build-plan-tests" },
    ]) {
      const res = await appendWith(
        r,
        "knowledge",
        [knowledge({ key: "second", by })],
        [`--invocation=${id}`],
      );
      expect(res.code).toBe(EXIT_ROW_REFUSED);
      expect(res.err).toMatch(/conflict/i);
      expect(fs.readFileSync(ledgerFile, "utf-8")).toBe(written);
    }

    // Legacy callers keep their restrictions: no invocation, an unlisted orchestrator is refused.
    const decision = (o: Record<string, unknown> = {}) => ({ ...knowledge(o), kind: "decision" });
    const legacy = await appendWith(
      r,
      "decisions",
      [decision({ key: "third", by: { workflow: "debug", step: "debug-close-workflow" } })],
      [],
    );
    expect(legacy.code).toBe(EXIT_ROW_REFUSED);
    expect(legacy.err).toContain("does not write decision rows");

    // An invocation whose agent may not write the kind cannot launder the row.
    const unauthorized = await appendWith(
      r,
      "decisions",
      [decision({ key: "fourth" })],
      [`--invocation=${id}`],
    );
    expect(unauthorized.code).toBe(EXIT_ROW_REFUSED);
    expect(unauthorized.err).toContain("does not write decision rows");
    expect(fs.existsSync(path.join(r, "docs/decisions.jsonl"))).toBe(false);
    expect(fs.readFileSync(ledgerFile, "utf-8")).toBe(written);
  });

  it("scopes a runless invocation to its declared step, agent and issuing checkout", async () => {
    const r = repo();
    const out: string[] = [];
    const code = await runCommand(
      [
        "status",
        "invocation",
        "--standalone=audit",
        "--name=bkit-audit-example",
        "--agent=bkit-build-plan-tests",
        "--observed-model=m",
        "--json",
      ],
      COMMANDS,
      {
        classicVerbs: new Set(["status"]),
        cwd: r,
        io: { stdout: (t) => out.push(t), stderr: () => {} },
      },
    );
    expect(code).toBe(0);
    const id = (JSON.parse(out.join("")) as { invocation: string }).invocation;
    const ledgerFile = path.join(r, "docs/knowledge.jsonl");

    // The declared step fills by.step; a different step is refused.
    const ok = await appendWith(r, "knowledge", [knowledge()], [`--invocation=${id}`]);
    expect(ok.code).toBe(0);
    const row = JSON.parse(fs.readFileSync(ledgerFile, "utf-8").trim().split("\n")[0]!);
    expect(row.by).toMatchObject({
      workflow: "audit",
      step: "audit:bkit-audit-example",
      subagent: "bkit-build-plan-tests",
    });
    const written = fs.readFileSync(ledgerFile, "utf-8");
    const wrongStep = await appendWith(
      r,
      "knowledge",
      [knowledge({ key: "x", by: { step: "audit:other" } })],
      [`--invocation=${id}`],
    );
    expect(wrongStep.code).toBe(EXIT_ROW_REFUSED);
    expect(wrongStep.err).toMatch(/conflict/i);

    // A root outside the issuing checkout is refused, with no ledger effect there.
    const elsewhere = repo();
    const file = path.join(tmp(), "rows.json");
    fs.writeFileSync(file, JSON.stringify([knowledge({ key: "y" })]));
    const outside = await run(r, [
      "append",
      `--root=${elsewhere}`,
      "--ledger=knowledge",
      `--rows=${file}`,
      `--invocation=${id}`,
    ]);
    expect(outside.code).toBe(2);
    expect(outside.err).toMatch(/outside the checkout/);
    expect(fs.existsSync(path.join(elsewhere, "docs/knowledge.jsonl"))).toBe(false);
    expect(fs.readFileSync(ledgerFile, "utf-8")).toBe(written);
  });

  it("gives a runless invocation a correction scope and a bounded two-retry budget", async () => {
    const r = repo();
    const out: string[] = [];
    const code = await runCommand(
      [
        "status",
        "invocation",
        "--standalone=audit",
        "--name=bkit-audit-example",
        "--agent=bkit-build-plan-tests",
        "--observed-model=m",
        "--json",
      ],
      COMMANDS,
      {
        classicVerbs: new Set(["status"]),
        cwd: r,
        io: { stdout: (t) => out.push(t), stderr: () => {} },
      },
    );
    expect(code).toBe(0);
    const id = (JSON.parse(out.join("")) as { invocation: string }).invocation;
    const ledgerFile = path.join(r, "docs/knowledge.jsonl");
    const bad = [knowledge({ key: "x", ts: "2026-11-09T10:00:00Z" })];
    const scope = "ledgers-append:knowledge:append:audit:run0:audit:bkit-audit-example";
    const invoke = [`--invocation=${id}`];

    // A no-write rejection names the scope the corrected retries share.
    const first = await appendWith(r, "knowledge", bad, [...invoke, "--operation=op-1"]);
    expect(first.code).toBe(EXIT_ROW_REFUSED);
    expect(first.json.error).toMatchObject({ scope, correctable: true });
    expect(fs.existsSync(ledgerFile)).toBe(false);

    // A correction naming a never-rejected operation is refused.
    const unknown = await appendWith(r, "knowledge", bad, [
      ...invoke,
      "--operation=op-9",
      "--correction-of=op-0",
    ]);
    expect(unknown.code).toBe(2);
    expect(unknown.err).toContain("names no rejected knowledge append");

    // Two corrected retries spend the budget; the second is final and the third is refused.
    const second = await appendWith(r, "knowledge", bad, [
      ...invoke,
      "--operation=op-2",
      "--correction-of=op-1",
    ]);
    expect(second.code).toBe(EXIT_ROW_REFUSED);
    const third = await appendWith(r, "knowledge", bad, [
      ...invoke,
      "--operation=op-3",
      "--correction-of=op-2",
    ]);
    expect(third.code).toBe(EXIT_ROW_REFUSED);
    expect(third.err).not.toContain('"correctable":true');
    const fourth = await appendWith(
      r,
      "knowledge",
      [knowledge({ key: "fixed" })],
      [...invoke, "--operation=op-4", "--correction-of=op-3"],
    );
    expect(fourth.err).toContain("budget");
    expect(fs.existsSync(ledgerFile)).toBe(false);
  });

  it("lands a standalone corrected candidate and reports the spend", async () => {
    const r = repo();
    const out: string[] = [];
    await runCommand(
      [
        "status",
        "invocation",
        "--standalone=audit",
        "--name=bkit-audit-example",
        "--agent=bkit-build-plan-tests",
        "--observed-model=m",
        "--json",
      ],
      COMMANDS,
      {
        classicVerbs: new Set(["status"]),
        cwd: r,
        io: { stdout: (t) => out.push(t), stderr: () => {} },
      },
    );
    const id = (JSON.parse(out.join("")) as { invocation: string }).invocation;
    const invoke = [`--invocation=${id}`];
    const rejected = await appendWith(
      r,
      "knowledge",
      [knowledge({ key: "x", ts: "2026-11-09T10:00:00Z" })],
      [...invoke, "--operation=op-1"],
    );
    expect(rejected.code).toBe(EXIT_ROW_REFUSED);
    const fixed = await appendWith(
      r,
      "knowledge",
      [knowledge({ key: "x" })],
      [...invoke, "--operation=op-2", "--correction-of=op-1"],
    );
    expect(fixed.code).toBe(0);
    expect(fixed.json.correction).toMatchObject({
      operation: "op-2",
      of: "op-1",
      used: 1,
      limit: 2,
      verified: true,
    });
    expect(fs.readFileSync(path.join(r, "docs/knowledge.jsonl"), "utf-8")).toContain('"x"');
  });

  it("the correction-events file has mode 0600", async () => {
    const r = repo();
    const out: string[] = [];
    await runCommand(
      [
        "status",
        "invocation",
        "--standalone=audit",
        "--name=bkit-audit-example",
        "--agent=bkit-build-plan-tests",
        "--observed-model=m",
        "--json",
      ],
      COMMANDS,
      {
        classicVerbs: new Set(["status"]),
        cwd: r,
        io: { stdout: (t) => out.push(t), stderr: () => {} },
      },
    );
    const id = (JSON.parse(out.join("")) as { invocation: string }).invocation;
    const invoke = [`--invocation=${id}`];
    const rejected = await appendWith(
      r,
      "knowledge",
      [knowledge({ key: "x", ts: "2026-11-09T10:00:00Z" })],
      [...invoke, "--operation=op-1"],
    );
    expect(rejected.code).toBe(EXIT_ROW_REFUSED);
    const fixed = await appendWith(
      r,
      "knowledge",
      [knowledge({ key: "x" })],
      [...invoke, "--operation=op-2", "--correction-of=op-1"],
    );
    expect(fixed.code).toBe(0);
    const events = path.join(r, ".git/bkit-outbox/invocation-context", `${id}.corrections.jsonl`);
    expect(fs.existsSync(events)).toBe(true);
    expect(fs.statSync(events).mode & 0o777).toBe(0o600);
  });

  it("a correction-events file left at 0644 is 0600 after a corrected append", async () => {
    const r = repo();
    const out: string[] = [];
    await runCommand(
      [
        "status",
        "invocation",
        "--standalone=audit",
        "--name=bkit-audit-example",
        "--agent=bkit-build-plan-tests",
        "--observed-model=m",
        "--json",
      ],
      COMMANDS,
      {
        classicVerbs: new Set(["status"]),
        cwd: r,
        io: { stdout: (t) => out.push(t), stderr: () => {} },
      },
    );
    const id = (JSON.parse(out.join("")) as { invocation: string }).invocation;
    const events = path.join(r, ".git/bkit-outbox/invocation-context", `${id}.corrections.jsonl`);
    fs.writeFileSync(events, "", { mode: 0o644 });
    fs.chmodSync(events, 0o644);
    expect(fs.statSync(events).mode & 0o777).toBe(0o644);
    const invoke = [`--invocation=${id}`];
    const rejected = await appendWith(
      r,
      "knowledge",
      [knowledge({ key: "x", ts: "2026-11-09T10:00:00Z" })],
      [...invoke, "--operation=op-1"],
    );
    expect(rejected.code).toBe(EXIT_ROW_REFUSED);
    const fixed = await appendWith(
      r,
      "knowledge",
      [knowledge({ key: "x" })],
      [...invoke, "--operation=op-2", "--correction-of=op-1"],
    );
    expect(fixed.code).toBe(0);
    expect(fixed.json.correction).toMatchObject({ used: 1 });
    expect(fs.statSync(events).mode & 0o777).toBe(0o600);
  });

  it("issues the same operation for rows whose keys are reordered", async () => {
    const r = buildRepo();
    const id = await issue(r, ["--agent=bkit-build-plan-tests"]);
    const ledgerFile = path.join(r, "docs/knowledge.jsonl");
    const flags = [`--invocation=${id}`, "--issue-operation"];
    const lines = () =>
      fs
        .readFileSync(ledgerFile, "utf-8")
        .split("\n")
        .filter((l) => l !== "");

    const first = await appendWith(r, "knowledge", [knowledge()], flags);
    expect(first.code).toBe(0);
    expect(first.json.receipt.replayed).toBe(false);
    expect(lines()).toHaveLength(1);

    // Same row, keys in another order: the retry of a lost response, not a new request.
    const reordered = [{ summary: "a gotcha worth keeping", key: "gotcha", kind: "knowledge" }];
    const second = await appendWith(r, "knowledge", reordered, flags);
    expect(second.code).toBe(0);
    expect(second.json.receipt.operation).toBe(first.json.receipt.operation);
    expect(second.json.receipt.replayed).toBe(true);
    expect(second.json.appended).toBe(0);
    expect(lines()).toHaveLength(1);
  });
});

describe("bkit ledgers query", () => {
  const dec = (key: string, ts: number, status: string) =>
    JSON.stringify({
      schema: 3,
      ts,
      kind: "decision",
      key,
      repo: "o/r",
      bkit: { version: "6.0.0" },
      by: { workflow: "build", step: "manual" },
      summary: `${key} at ${ts}`,
      status,
    });
  const FILE = "docs/decisions.jsonl";

  const fixture = () => {
    const r = repo();
    put(
      r,
      FILE,
      [
        dec("k1", 1001, "ACTIVE"),
        dec("k2", 1002, "ACTIVE"),
        "{not json",
        dec("k2", 1003, "SUPERSEDED"),
        dec("k3", 1004, "ACTIVE"),
        dec("k4", 1005, "ACTIVE"),
        dec("k5", 1006, "ACTIVE"),
      ].join("\n") + "\n",
    );
    return r;
  };
  const q = (r: string, ...flags: string[]) =>
    run(r, ["query", `--root=${r}`, "--ledger=decisions", ...flags]);

  it("pages canonical winners with diagnostics and rejects stale cursors", async () => {
    const r = fixture();
    const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");

    const whole = await q(r, "--status=ACTIVE");
    expect(whole.code).toBe(0);
    const expected = whole.json.rows.map((x: { key: string }) => x.key);
    // The superseded k2 winner is filtered out, and its older ACTIVE row is not resurrected.
    expect([...expected].sort()).toEqual(["k1", "k3", "k4", "k5"]);

    const page1 = await q(r, "--status=ACTIVE", "--limit=2");
    expect(page1.code).toBe(0);
    const page2 = await q(r, "--status=ACTIVE", "--limit=2", `--cursor=${page1.json.nextCursor}`);
    expect(page2.code).toBe(0);
    for (const page of [page1, page2]) {
      expect(page.json.rows).toHaveLength(2);
      // The malformed line is reported with its line number on every page, never as a clean scan.
      expect(page.json.diagnostics).toEqual([expect.objectContaining({ line: 3 })]);
      expect(page.json.coverage).toMatchObject({ clean: false, malformedLines: 1 });
    }
    expect(page2.json.nextCursor).toBeNull();
    const seen = [...page1.json.rows, ...page2.json.rows].map((x: { key: string }) => x.key);
    expect(seen).toEqual(expected);

    // A cursor from before the ledger changed is refused.
    const first = await q(r, "--status=ACTIVE", "--limit=2");
    fs.appendFileSync(path.join(r, FILE), `${dec("k6", 1007, "ACTIVE")}\n`);
    const stale = await q(r, "--status=ACTIVE", "--limit=2", `--cursor=${first.json.nextCursor}`);
    expect(stale.code).toBe(2);
    expect(stale.err).toMatch(/cursor|stale|snapshot/i);
    expect(stale.json).toBeUndefined();

    // Reading never writes.
    fs.writeFileSync(path.join(r, FILE), bytes);
    await q(r, "--key=k1");
    expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
  });

  it("query --brief lists each winner as key, status and summary only; --key still prints the whole row", async () => {
    const r = fixture();
    const whole = await q(r, "--status=ACTIVE");
    const brief = await q(r, "--status=ACTIVE", "--brief");
    expect(brief.code).toBe(0);
    expect(brief.json.total).toBe(whole.json.total);
    expect(brief.json.rows).toEqual(
      whole.json.rows.map((x: { key: string; status: string; summary: string }) => ({
        key: x.key,
        status: x.status,
        summary: x.summary,
      })),
    );
    // The paging, the diagnostics and the coverage are those of the whole-row scan.
    expect(brief.json.diagnostics).toEqual(whole.json.diagnostics);
    expect(brief.json.coverage).toEqual(whole.json.coverage);
    expect(brief.json.snapshot).toBe(whole.json.snapshot);

    const one = await q(r, "--key=k1");
    expect(one.json.rows).toHaveLength(1);
    expect(Object.keys(one.json.rows[0]).length).toBeGreaterThan(3);
  });

  it("query --brief leaves out a field the stored row does not carry", async () => {
    const r = repo();
    put(
      r,
      "docs/deferrals.jsonl",
      `${JSON.stringify({ schema: 3, ts: 1001, kind: "deferral", key: "701-old", repo: "o/r", summary: "old" })}\n`,
    );
    const res = await run(r, [
      "query",
      `--root=${r}`,
      "--ledger=deferrals",
      "--status=OPEN",
      "--brief",
    ]);
    expect(res.code).toBe(0);
    expect(res.json.rows).toEqual([{ key: "701-old", summary: "old" }]);
  });

  it("query --brief lists a row that has no summary by the start of its description, never blank", async () => {
    const r = repo();
    const row = (key: string, ts: number, fields: Record<string, unknown>) =>
      JSON.stringify({
        schema: 3,
        ts,
        kind: "deferral",
        key,
        repo: "o/r",
        status: "OPEN",
        ...fields,
      });
    const long = `${"The retry path drops the lock. ".repeat(8)}end`;
    put(
      r,
      "docs/deferrals.jsonl",
      `${[
        row("702-short", 1001, { description: "  The sweep skips renamed files.  " }),
        row("703-long", 1002, { description: long }),
        row("704-blank-summary", 1003, { summary: "  ", description: "Blank summary." }),
        row("705-both", 1004, { summary: "kept", description: "not shown" }),
        row("706-neither", 1005, {}),
      ].join("\n")}\n`,
    );
    const res = await run(r, [
      "query",
      `--root=${r}`,
      "--ledger=deferrals",
      "--status=OPEN",
      "--brief",
    ]);
    expect(res.code).toBe(0);
    expect(long.length).toBeGreaterThan(200);
    expect(res.json.rows).toEqual([
      { key: "702-short", status: "OPEN", summary: "The sweep skips renamed files." },
      { key: "703-long", status: "OPEN", summary: `${long.slice(0, 200)}…` },
      { key: "704-blank-summary", status: "OPEN", summary: "Blank summary." },
      { key: "705-both", status: "OPEN", summary: "kept" },
      { key: "706-neither", status: "OPEN" },
    ]);
  });

  it("query --status=OPEN returns a deferral winner that has no status, printed as stored", async () => {
    const r = repo();
    const stored = JSON.stringify({
      schema: 3,
      ts: 1001,
      kind: "deferral",
      key: "701-old-deferral",
      repo: "o/r",
      bkit: { version: "6.0.0" },
      by: { workflow: "build", step: "build-close-workflow" },
      summary: "an old deferral written before status existed",
      severity: "MEDIUM",
    });
    put(r, "docs/deferrals.jsonl", `${stored}\n`);
    const res = await run(r, ["query", `--root=${r}`, "--ledger=deferrals", "--status=OPEN"]);
    expect(res.code).toBe(0);
    expect(res.json.rows.map((x: { key: string }) => x.key)).toEqual(["701-old-deferral"]);
    expect(res.json.rows[0]).not.toHaveProperty("status");
  });

  it("a negative --cursor offset is refused", async () => {
    const r = fixture();
    const page1 = await q(r, "--status=ACTIVE", "--limit=2");
    expect(page1.code).toBe(0);
    const good = JSON.parse(
      Buffer.from(page1.json.nextCursor as string, "base64url").toString("utf-8"),
    ) as { s: string; f: string; o: number };
    const negative = Buffer.from(JSON.stringify({ ...good, o: -1 })).toString("base64url");

    const refused = await q(r, "--status=ACTIVE", "--limit=2", `--cursor=${negative}`);
    expect(refused.code).toBe(2);
    expect(refused.err).toMatch(/cursor/i);
    expect(refused.json).toBeUndefined();

    // An offset beyond the end is still an empty page, not an error.
    const beyond = Buffer.from(JSON.stringify({ ...good, o: 99 })).toString("base64url");
    const empty = await q(r, "--status=ACTIVE", "--limit=2", `--cursor=${beyond}`);
    expect(empty.code).toBe(0);
    expect(empty.json.rows).toEqual([]);
  });

  it("marks a page with a next cursor as not clean", async () => {
    const r = repo();
    put(r, FILE, `${dec("k1", 1001, "ACTIVE")}\n${dec("k2", 1002, "ACTIVE")}\n`);

    // A page that stops before the last winner is an unfinished scan, whatever the ledger holds.
    const partial = await q(r, "--limit=1");
    expect(partial.code).toBe(0);
    expect(partial.json.rows).toHaveLength(1);
    expect(partial.json.nextCursor).not.toBeNull();
    expect(partial.json.coverage.clean).toBe(false);
    expect(partial.json.coverage.status).not.toBe("clean");

    // The last page of the same clean ledger finishes the scan.
    const last = await q(r, "--limit=1", `--cursor=${partial.json.nextCursor}`);
    expect(last.json.nextCursor).toBeNull();
    expect(last.json.coverage).toMatchObject({ clean: true });

    // One page that holds every winner is clean.
    const whole = await q(r, "--limit=5");
    expect(whole.json.nextCursor).toBeNull();
    expect(whole.json.coverage).toMatchObject({ clean: true, status: "clean" });
  });

  it("query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key", async () => {
    const r = repo();
    put(
      r,
      ".bkit/issues.jsonl",
      [
        JSON.stringify({
          schema: 3,
          ts: 1001,
          kind: "feature",
          key: "900-legacy",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "ship", step: "ship-close-workflow" },
          category: "correctness",
          description: "Legacy feature description without summary.",
          status: "SHIPPED",
        }),
        JSON.stringify({
          schema: 3,
          ts: 1002,
          kind: "feature",
          key: "1102-ledgers",
          repo: "o/r",
          bkit: { version: "6.2.0" },
          by: { workflow: "build", step: "build-close-workflow" },
          category: "correctness",
          summary: "Require one-sentence summaries across all 11 ledger kinds.",
          description: "Build closed for 1102-ledgers",
          status: "BUILT",
        }),
      ].join("\n") + "\n",
    );

    const issuesBrief = await run(r, ["query", `--root=${r}`, "--ledger=issues", "--brief"]);
    expect(issuesBrief.code).toBe(0);
    expect(issuesBrief.json.file).toBe(".bkit/issues.jsonl");
    expect(issuesBrief.json.rows).toEqual([
      {
        key: "900-legacy",
        status: "SHIPPED",
        summary: "Legacy feature description without summary.",
      },
      {
        key: "1102-ledgers",
        status: "BUILT",
        summary: "Require one-sentence summaries across all 11 ledger kinds.",
      },
    ]);

    const issuesOne = await run(r, [
      "query",
      `--root=${r}`,
      "--ledger=issues",
      "--key=1102-ledgers",
    ]);
    expect(issuesOne.code).toBe(0);
    expect(issuesOne.json.rows).toHaveLength(1);
    expect(issuesOne.json.rows[0]).toMatchObject({
      kind: "feature",
      key: "1102-ledgers",
      category: "correctness",
    });

    put(
      r,
      ".bkit/stats.jsonl",
      [
        JSON.stringify({
          schema: 3,
          ts: 2001,
          kind: "compliance",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "build", step: "build-close-workflow" },
          run: { parentSha: "sha1" },
          rule: { id: "no-mirror-edit", verdict: "pass" },
        }),
        JSON.stringify({
          schema: 3,
          ts: 2002,
          kind: "counter",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "build", step: "build-close-workflow" },
          run: { parentSha: "sha1" },
          counter: { name: "verifyAttempt", value: 2, source: "shell-bus" },
        }),
        JSON.stringify({
          schema: 3,
          ts: 2003,
          kind: "outcome",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "build", step: "build-close-workflow" },
          run: { parentSha: "sha1" },
          time: null,
          ending: "done",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
        JSON.stringify({
          schema: 3,
          ts: 2004,
          kind: "chat",
          key: "claude-code:s1",
          repo: "fp:000000000000",
          bkit: { version: "6.0.0" },
          by: { workflow: "chat-stats", step: "scan" },
          session: { platform: "claude-code", id: "s1" },
          time: { start: 0, end: 60_000, totalMinutes: 1 },
          issue: { id: null, all: [], mentioned: [] },
          run: { parentShas: [] },
          scan: { files: 1, bytes: 100, settled: true },
        }),
        JSON.stringify({
          schema: 3,
          ts: 2005,
          kind: "run",
          key: "fp:000000000000:build:1000",
          repo: "fp:000000000000",
          bkit: { version: "6.0.0" },
          by: { workflow: "build", step: "scan" },
          run: {
            fid: "fp:000000000000",
            issue: null,
            n: 1,
            parentSha: "sha1",
            parentShas: ["sha1"],
          },
          time: { start: 0, end: 60_000, totalMinutes: 1 },
          ending: "done",
          scan: { rows: 5, afterEnd: 0, settled: true },
        }),
      ].join("\n") + "\n",
    );

    const statsBrief = await run(r, ["query", `--root=${r}`, "--ledger=stats", "--brief"]);
    expect(statsBrief.code).toBe(0);
    expect(statsBrief.json.rows).toHaveLength(5);
    expect(statsBrief.json.rows.map((x: { key: string }) => x.key)).toEqual([
      "compliance o/r build sha1 no-mirror-edit",
      "counter o/r build sha1 verifyAttempt",
      "outcome o/r build sha1",
      "claude-code:s1",
      "fp:000000000000:build:1000",
    ]);
    for (const brief of statsBrief.json.rows as Array<Record<string, unknown>>) {
      expect(brief).toMatchObject({
        key: expect.stringMatching(/^\S[^\r\n]*$/),
        summary: expect.stringMatching(/^\S[^\r\n]*$/),
      });
    }

    const compKey = "compliance o/r build sha1 no-mirror-edit";
    const openedComp = await run(r, ["query", `--root=${r}`, "--ledger=stats", `--key=${compKey}`]);
    expect(openedComp.code).toBe(0);
    expect(openedComp.json.rows).toHaveLength(1);
    expect(openedComp.json.rows[0]).toMatchObject({
      kind: "compliance",
      rule: { id: "no-mirror-edit", verdict: "pass" },
    });

    const outcomeKey = "outcome o/r build sha1";
    const openedOutcome = await run(r, [
      "query",
      `--root=${r}`,
      "--ledger=stats",
      `--key=${outcomeKey}`,
    ]);
    expect(openedOutcome.code).toBe(0);
    expect(openedOutcome.json.rows).toHaveLength(1);
    expect(openedOutcome.json.rows[0]).toMatchObject({
      kind: "outcome",
      ending: "done",
    });
  });
});

describe("bkit ledgers query --terms", () => {
  const row = (kind: string, key: string, ts: number, summary: string) =>
    JSON.stringify({
      schema: 3,
      ts,
      kind,
      key,
      repo: "o/r",
      bkit: { version: "6.0.0" },
      by: { workflow: "build", step: "manual" },
      summary,
    });

  /** 3 rows holding three words (oldest), 45 holding two, and 1 holding none. */
  const decisions = () => {
    const r = repo();
    put(
      r,
      "docs/decisions.jsonl",
      `${[
        ...[1, 2, 3].map((n) => row("decision", `strong-${n}`, 1000 + n, "zebra walrus otter")),
        ...Array.from({ length: 45 }, (_, i) =>
          row("decision", `weak-${i + 1}`, 2001 + i, "zebra walrus"),
        ),
        row("decision", "unmatched", 3000, "unrelated"),
      ].join("\n")}\n`,
    );
    return r;
  };
  const q = (r: string, ...flags: string[]) =>
    run(r, ["query", `--root=${r}`, "--ledger=decisions", ...flags]);
  const keys = (rows: Array<{ key: string }>) => rows.map((x) => x.key);

  it("query --terms returns the strongest 40 rows with a notice naming the total", async () => {
    const r = decisions();
    const res = await q(r, "--terms=zebra walrus otter");
    expect(res.code, res.err).toBe(0);
    expect(res.json.rows).toHaveLength(40);
    expect(keys(res.json.rows).slice(0, 4)).toEqual([
      "strong-3",
      "strong-2",
      "strong-1",
      "weak-45",
    ]);
    expect(res.json.total).toBe(48);
    expect(res.json.notice).toContain("kept 40 of 48 matching lines");
    expect(res.json.notice).toContain("Dropped content was NOT read.");

    const one = await q(r, "--terms=zebra walrus", "--key=weak-1", "--status=ACTIVE", "--brief");
    expect(one.code, one.err).toBe(0);
    expect(one.json.rows).toEqual([{ key: "weak-1", summary: "zebra walrus" }]);
    expect(one.json).not.toHaveProperty("notice");
  });

  it("query --terms searches the knowledge, decisions, deferrals and failures ledgers", async () => {
    const r = repo();
    const ledgers = [
      ["knowledge", "knowledge"],
      ["decisions", "decision"],
      ["deferrals", "deferral"],
      ["failures", "failure"],
    ] as const;
    for (const [ledger, kind] of ledgers) {
      put(
        r,
        `docs/${ledger}.jsonl`,
        `${[
          row(kind, `${ledger}-hit`, 1001, "zebra walrus"),
          row(kind, `${ledger}-miss`, 1002, "unrelated"),
        ].join("\n")}\n`,
      );
    }
    for (const [ledger] of ledgers) {
      const res = await run(r, [
        "query",
        `--root=${r}`,
        `--ledger=${ledger}`,
        "--terms=zebra walrus",
      ]);
      expect(res.code, res.err).toBe(0);
      expect(keys(res.json.rows)).toEqual([`${ledger}-hit`]);
    }
  });

  it("query --terms pages on and refuses a cursor cut with other words", async () => {
    const r = decisions();
    const first = await q(r, "--terms=zebra walrus");
    expect(first.code, first.err).toBe(0);
    expect(first.json.rows).toHaveLength(40);
    expect(first.json.nextCursor).not.toBeNull();

    const next = await q(r, "--terms=zebra walrus", `--cursor=${first.json.nextCursor}`);
    expect(next.code, next.err).toBe(0);
    expect(next.json.rows).toHaveLength(8);
    expect(next.json.nextCursor).toBeNull();
    expect(next.json).not.toHaveProperty("notice");
    expect(new Set([...keys(first.json.rows), ...keys(next.json.rows)]).size).toBe(48);

    const other = await q(r, "--terms=zebra otter", `--cursor=${first.json.nextCursor}`);
    expect(other.code).toBe(2);
    expect(other.err).toMatch(/stale cursor/);
    expect(other.json).toBeUndefined();
  });

  it("query --terms counts the rows of earlier pages in the notice of a later page", async () => {
    const r = decisions();
    const page = (...flags: string[]) => q(r, "--terms=zebra walrus", "--limit=20", ...flags);
    const first = await page();
    expect(first.code, first.err).toBe(0);
    expect(first.json.notice).toContain("kept 20 of 48 matching lines");

    const second = await page(`--cursor=${first.json.nextCursor}`);
    expect(second.code, second.err).toBe(0);
    expect(second.json.rows).toHaveLength(20);
    expect(second.json.notice).toContain("kept 40 of 48 matching lines");

    const last = await page(`--cursor=${second.json.nextCursor}`);
    expect(last.code, last.err).toBe(0);
    expect(last.json.rows).toHaveLength(8);
    expect(last.json.nextCursor).toBeNull();
    expect(last.json).not.toHaveProperty("notice");
  });

  it("query --terms without a word says it needs one", async () => {
    const r = decisions();
    const res = await q(r, "--terms=   ");
    expect(res.code).toBe(2);
    expect(res.err).toContain("--terms");
    expect(res.err).toMatch(/\bword\b/i);
    expect(res.err).not.toContain("unknown flag");
    expect(res.json).toBeUndefined();
  });
});

describe("bkit ledgers append --operation", () => {
  const failure = (o: Record<string, unknown> = {}) => ({
    kind: "failure",
    by: { workflow: "build", step: "build-challenge" },
    key: "parser-drops-last-line",
    summary: "parser drops the last line",
    severity: "HIGH",
    status: "OPEN",
    ...o,
  });

  async function appendOp(r: string, rows: unknown, operation: string) {
    const file = path.join(tmp(), "rows.json");
    fs.writeFileSync(file, JSON.stringify(rows));
    return run(r, [
      "append",
      `--root=${r}`,
      "--ledger=failures",
      `--rows=${file}`,
      `--operation=${operation}`,
    ]);
  }

  it("returns durable append receipt and permits a deliberate same-key update", async () => {
    const r = repo();
    const ledgerFile = path.join(r, "docs/failures.jsonl");
    const lines = () =>
      fs
        .readFileSync(ledgerFile, "utf-8")
        .split("\n")
        .filter((l) => l !== "")
        .map((l) => JSON.parse(l) as Record<string, unknown>);

    const first = await appendOp(r, [failure()], "op-1");
    expect(first.code).toBe(0);
    expect(first.json.receipt).toMatchObject({
      operation: "op-1",
      ledger: "failures",
      file: "docs/failures.jsonl",
      offset: 0,
      replayed: false,
      rows: [{ key: "parser-drops-last-line", ts: expect.any(Number) }],
    });
    const bytes = fs.readFileSync(ledgerFile, "utf-8");
    expect(first.json.receipt.bytes).toBe(Buffer.byteLength(bytes));
    expect(first.json.receipt.rows[0].ts).toBe(lines()[0]!["ts"]);

    // Replay: the original receipt comes back, nothing is minted or written.
    const replay = await appendOp(r, [failure()], "op-1");
    expect(replay.code).toBe(0);
    expect(replay.json.receipt).toEqual({ ...first.json.receipt, replayed: true });
    expect(replay.json.appended).toBe(0);
    expect(fs.readFileSync(ledgerFile, "utf-8")).toBe(bytes);

    // The same operation id with a different request is a collision: refused, nothing written.
    const conflict = await appendOp(r, [failure({ summary: "something else" })], "op-1");
    expect(conflict.code).toBe(EXIT_ROW_REFUSED);
    expect(conflict.err).toContain("op-1");
    expect(fs.readFileSync(ledgerFile, "utf-8")).toBe(bytes);

    // A new operation on the same key is a deliberate update: it appends and carries lineage.
    const update = await appendOp(r, [failure({ summary: "parser drops two lines" })], "op-2");
    expect(update.code).toBe(0);
    expect(update.json.receipt).toMatchObject({
      operation: "op-2",
      offset: Buffer.byteLength(bytes),
      replayed: false,
    });
    const [a, b] = lines();
    expect(lines()).toHaveLength(2);
    expect(b).toMatchObject({ firstTs: a!["ts"], updates: 2, summary: "parser drops two lines" });
    expect(b!["ts"]).toBeGreaterThan(a!["ts"] as number);
    expect(update.json.receipt.rows[0].ts).toBe(b!["ts"]);
  });

  it("a replayed operation whose rows are gone is not reported as recorded", async () => {
    const r = repo();
    const ledgerFile = path.join(r, "docs/failures.jsonl");
    const first = await appendOp(r, [failure()], "op-gone");
    expect(first.code).toBe(0);

    // The ledger loses the rows the receipt names.
    fs.writeFileSync(ledgerFile, "");

    const replay = await appendOp(r, [failure()], "op-gone");
    expect(replay.code).not.toBe(0);
    expect(replay.err).toContain("op-gone");
    expect(replay.json).toBeUndefined();
    expect(fs.readFileSync(ledgerFile, "utf-8")).toBe("");
  });

  it("a replayed operation whose rows a rebase moved is still reported as recorded", async () => {
    const r = repo();
    const ledgerFile = path.join(r, "docs/failures.jsonl");
    const first = await appendOp(r, [failure()], "op-1");
    expect(first.code).toBe(0);
    const bytes = fs.readFileSync(ledgerFile, "utf-8");

    // A merge=union rebase leaves upstream lines first, then ours.
    const foreign = `${JSON.stringify({ schema: 3, key: "upstream-row", ts: 1 })}\n`;
    fs.writeFileSync(ledgerFile, foreign + bytes);

    const replay = await appendOp(r, [failure()], "op-1");
    expect(replay.code).toBe(0);
    expect(replay.json.receipt).toMatchObject({ operation: "op-1", replayed: true });
    expect(replay.json.appended).toBe(0);
    expect(fs.readFileSync(ledgerFile, "utf-8")).toBe(foreign + bytes);
  });

  it("a replayed operation whose rows are gone says it was recorded and must not be retried under a new id", async () => {
    const r = repo();
    const ledgerFile = path.join(r, "docs/failures.jsonl");
    const first = await appendOp(r, [failure()], "op-gone");
    expect(first.code).toBe(0);
    fs.writeFileSync(ledgerFile, "");

    const replay = await appendOp(r, [failure()], "op-gone");
    expect(replay.code).not.toBe(0);
    expect(replay.err).toContain("op-gone");
    expect(replay.err).toContain("recorded earlier");
    expect(replay.err).toContain("new operation id");
    expect(replay.err).not.toContain("nothing recorded");
    expect(fs.readFileSync(ledgerFile, "utf-8")).toBe("");
  });

  it("keeps ledger operation intents and receipts out of committed book paths", () => {
    const r = repo();
    appendLedgerRows(r, "failures", [failure()], undefined, { operation: "op-1" });

    // Nothing lands in the committed, union-carried store.
    expect(fs.existsSync(path.join(r, ".bkit/ledger-operations.jsonl"))).toBe(false);
    // The intent and receipt live under the git common dir's private outbox.
    const outbox = path.join(r, ".git", "bkit-outbox");
    expect(fs.existsSync(outbox)).toBe(true);
    const files = (fs.readdirSync(outbox, { recursive: true }) as string[])
      .map((f) => path.join(outbox, f))
      .filter((f) => fs.statSync(f).isFile());
    const holding = files.filter((f) => fs.readFileSync(f, "utf-8").includes("op-1"));
    expect(holding.length).toBeGreaterThan(0);
    for (const f of holding) expect(fs.statSync(f).mode & 0o077).toBe(0);
    // No allow-list entry stages the operations store.
    const staged = bookPathspecs("202610", "1-x", "pr").join("\n");
    expect(staged).not.toContain("ledger-operations");

    // A receipt-less intent row arriving in tracked content no longer blocks union.
    const dst = repo();
    put(dst, "docs/failures.jsonl", '{"a":1}\n');
    put(
      dst,
      ".bkit/ledger-operations.jsonl",
      `${JSON.stringify({
        type: "ledger-intent",
        operation: "op-x",
        hash: "h",
        file: "docs/failures.jsonl",
        offset: 0,
        bytes: 8,
        block: '{"a":1}\n',
        at: "2026-11-01T00:00:00Z",
      })}\n`,
    );
    commitAll(dst);
    const src = repo();
    put(src, "docs/failures.jsonl", '{"a":1}\n{"a":2}\n');
    commitAll(src);
    expect(() => unionLedgers(src, dst)).not.toThrow();
    expect(fs.readFileSync(path.join(dst, "docs/failures.jsonl"), "utf-8")).toContain('{"a":2}');
  });

  it("refuses --issue-operation without an invocation or beside --operation, writing nothing", async () => {
    const r = repo();
    const file = path.join(tmp(), "rows.json");
    fs.writeFileSync(file, JSON.stringify([failure()]));
    const base = ["append", `--root=${r}`, "--ledger=failures", `--rows=${file}`];
    const alone = await run(r, [...base, "--issue-operation"]);
    expect(alone.code).toBe(2);
    expect(alone.err).toContain("--invocation");
    const both = await run(r, [...base, "--issue-operation", "--operation=op-1"]);
    expect(both.code).toBe(2);
    expect(fs.existsSync(path.join(r, "docs/failures.jsonl"))).toBe(false);
  });
});

describe("parked run commits", () => {
  const FID = "971-parked";
  const parkedFile = (cwd: string, fid = FID) =>
    path.resolve(
      cwd,
      git(cwd, "rev-parse", "--git-path", `bkit/shared-checkout-parked/${fid}.json`),
    );
  const recordOf = (cwd: string) => ({
    ...newRecord(cwd, FID, "dev"),
    commits: ["a1", "b2"],
    pushed: ["a1"],
  });

  it("round-trips the record's start, commits and pushed list for its workflow", () => {
    const cwd = repo();
    commitAll(cwd);
    const rec = recordOf(cwd);
    writeParkedCommits(cwd, "debug", rec);
    expect(readParkedCommits(cwd, FID, "debug")).toEqual({
      startSha: rec.startSha,
      commits: ["a1", "b2"],
      pushed: ["a1"],
    });
    expect(JSON.parse(fs.readFileSync(parkedFile(cwd), "utf-8"))).toMatchObject({
      workflow: "debug",
      startSha: rec.startSha,
    });
  });

  it("reads null for a missing file, another workflow, an unreadable file and a bad fid", () => {
    const cwd = repo();
    commitAll(cwd);
    expect(readParkedCommits(cwd, FID, "debug")).toBeNull();
    writeParkedCommits(cwd, "debug", recordOf(cwd));
    expect(readParkedCommits(cwd, FID, "build")).toBeNull();
    expect(readParkedCommits(cwd, "../x", "debug")).toBeNull();
    fs.writeFileSync(parkedFile(cwd), "not json");
    expect(readParkedCommits(cwd, FID, "debug")).toBeNull();
  });

  it("is invisible to the record listing and removes by fid", () => {
    const cwd = repo();
    commitAll(cwd);
    writeParkedCommits(cwd, "debug", recordOf(cwd));
    expect(listRecords(cwd)).toEqual([]);
    expect(readRecord(cwd, FID)).toBeNull();
    removeParkedCommits(cwd, FID);
    expect(fs.existsSync(parkedFile(cwd))).toBe(false);
    expect(() => removeParkedCommits(cwd, FID)).not.toThrow();
  });
});

describe("the bookkeeping sinks check month and fid for every caller", () => {
  function refusal(fn: () => unknown): CommandError {
    try {
      fn();
    } catch (e) {
      if (e instanceof CommandError) return e;
      throw e;
    }
    throw new Error("expected a CommandError, got a return value");
  }

  it("checkOnlyBookkeeping refuses a climbing fid from any caller", () => {
    const r = repo();
    put(r, "README.md", "x\n");
    commitAll(r, "base");
    const from = head(r);
    put(r, "src/a.ts", "a\n");
    commitAll(r, "change");
    const to = head(r);
    const err = refusal(() =>
      checkOnlyBookkeeping(r, { month: "202610", fid: "../../../..", from, to }),
    );
    expect(err.code).toBe(2);
    expect(err.message).toContain("../../../..");
  });

  it("commitBookkeeping refuses a climbing fid from any caller", () => {
    const r = repo();
    put(r, "docs/plans/202608/logs/446-book/status.jsonl", "{}\n");
    commitAll(r);
    put(r, "src/app.ts", "app\n");
    const before = head(r);
    const err = refusal(() =>
      commitBookkeeping(
        {
          root: r,
          month: "202608",
          fid: "../../../..",
          scope: "core",
          mode: "commit",
          message: "climb",
        },
        () => {},
      ),
    );
    expect(err.code).toBe(2);
    expect(err.message).toContain("../../../..");
    expect(head(r)).toBe(before);
    expect(staged(r)).toBe("");
  });
});

describe("bkit ledgers query --brief stats fallback and composite key edge cases", () => {
  it("query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields", async () => {
    const r = repo();
    put(
      r,
      ".bkit/stats.jsonl",
      [
        JSON.stringify({
          ts: 3001,
          kind: "run",
          key: "fp:000000000000:build:3001",
          repo: "fp:000000000000",
          workflow: "build",
          fid: "fp:000000000000",
          ending: "done",
        }),
        JSON.stringify({
          schema: 3,
          ts: 3002,
          kind: "counter",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "", step: "build-close-workflow" },
          run: { parentSha: "sha-cnt" },
          counter: { name: "   ", value: null },
        }),
        JSON.stringify({
          schema: 3,
          ts: 3003,
          kind: "chat",
          key: "codex:s-blank",
          repo: "fp:000000000000",
          bkit: { version: "6.0.0" },
          by: { workflow: "chat-stats", step: "scan" },
          session: { platform: "", id: "s-blank" },
          scan: { settled: false },
        }),
        JSON.stringify({
          schema: 3,
          ts: 3004,
          kind: "compliance",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "   ", step: "build-close-workflow" },
          run: { parentSha: "sha-comp-blank" },
          rule: { id: "", verdict: "  " },
        }),
        JSON.stringify({
          schema: 3,
          ts: 3005,
          kind: "outcome",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "ship\n  retry", step: "ship-close-workflow" },
          run: { parentSha: "sha2\r\n  next" },
          time: null,
          ending: "   ",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
        }),
        JSON.stringify({
          schema: 3,
          ts: 3006,
          kind: "compliance",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "build\n  close", step: "build-close-workflow" },
          run: { parentSha: "sha-comp-nl" },
          rule: { id: "no-mirror\n  edit", verdict: "fail\r\n  late" },
        }),
        JSON.stringify({
          schema: 3,
          ts: 3007,
          kind: "run",
          key: "fp:000000000000:build:3007",
          repo: "fp:000000000000",
          bkit: { version: "6.0.0" },
          by: { workflow: "debug\n  1", step: "scan" },
          run: { fid: "fp:111\r\n  222", issue: null, n: 2, parentSha: null, parentShas: [] },
          ending: "close\n  failed",
        }),
        JSON.stringify({
          schema: 3,
          ts: 3008,
          kind: "chat",
          key: "claude-code:s\n  1",
          repo: "fp:000000000000",
          bkit: { version: "6.0.0" },
          by: { workflow: "chat-stats", step: "scan" },
          session: { platform: "claude\r\n  code", id: "s1" },
          scan: { settled: true },
        }),
      ].join("\n") + "\n",
    );

    const res = await run(r, ["query", `--root=${r}`, "--ledger=stats", "--brief"]);
    expect(res.code).toBe(0);
    const summaries: string[] = res.json.rows.map((row: { summary: string }) => row.summary);
    expect(summaries).toEqual([
      "Workflow build run for fp:000000000000 ended done.",
      "Workflow workflow close recorded counter counter=?.",
      "Agent chat codex:s-blank (open).",
      "Compliance rule rule recorded verdict unknown for workflow.",
      "Workflow ship retry close ended done at sha2 next.",
      "Compliance rule no-mirror edit recorded verdict fail late for build close.",
      "Workflow debug 1 run #2 for fp:111 222 ended close failed.",
      "Claude code chat claude-code:s 1 (settled).",
    ]);
    for (const s of summaries) {
      expect(s).toMatch(/^\S[^\r\n]*$/);
      expect(s).not.toContain("#null");
      expect(s).not.toContain("=null");
    }
  });

  it("query brief and key filter resolve null or empty key on composite stats rows to composite identity", async () => {
    const r = repo();
    put(
      r,
      ".bkit/stats.jsonl",
      [
        JSON.stringify({
          schema: 3,
          ts: 4001,
          kind: "compliance",
          key: null,
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "build", step: "build-close-workflow" },
          run: { parentSha: "sha-null" },
          rule: { id: "no-mirror-edit", verdict: "pass" },
          summary: "Compliance rule no-mirror-edit recorded verdict pass for build.",
        }),
        JSON.stringify({
          schema: 3,
          ts: 4002,
          kind: "counter",
          key: "",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "build", step: "build-close-workflow" },
          run: { parentSha: "sha-empty" },
          counter: { name: "verifyAttempt", value: 1, source: "shell-bus" },
          summary: "Workflow build close recorded counter verifyAttempt=1.",
        }),
        JSON.stringify({
          schema: 3,
          ts: 4003,
          kind: "outcome",
          key: "   ",
          repo: "o/r",
          bkit: { version: "6.0.0" },
          by: { workflow: "ship", step: "ship-close-workflow" },
          run: { parentSha: "sha-ws" },
          time: null,
          ending: "done",
          ledgers: { deferrals: { repo: 0 }, failures: { repo: 0 }, friction: {} },
          summary: "Workflow ship close ended done at sha-ws.",
        }),
      ].join("\n") + "\n",
    );

    const expectedKeys = [
      "compliance o/r build sha-null no-mirror-edit",
      "counter o/r build sha-empty verifyAttempt",
      "outcome o/r ship sha-ws",
    ];
    const brief = await run(r, ["query", `--root=${r}`, "--ledger=stats", "--brief"]);
    expect(brief.code).toBe(0);
    expect(brief.json.rows.map((row: { key: unknown }) => row.key)).toEqual(expectedKeys);

    for (const compositeKey of expectedKeys) {
      const opened = await run(r, [
        "query",
        `--root=${r}`,
        "--ledger=stats",
        `--key=${compositeKey}`,
      ]);
      expect(opened.code).toBe(0);
      expect(opened.json.rows).toHaveLength(1);
    }
  });
});

describe("bkit ledgers query --brief — linear-time stats fallback sanitization", () => {
  it("query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS", async () => {
    const r = repo();
    const paddedRuleId = `no-mirror\n  edit${" ".repeat(60_000)}`;
    put(
      r,
      ".bkit/stats.jsonl",
      JSON.stringify({
        schema: 3,
        ts: 5001,
        kind: "compliance",
        repo: "o/r",
        bkit: { version: "6.0.0" },
        by: { workflow: "build", step: "build-close-workflow" },
        run: { parentSha: "sha-redos" },
        rule: { id: paddedRuleId, verdict: "fail" },
      }) + "\n",
    );

    const start = performance.now();
    const res = await run(r, ["query", `--root=${r}`, "--ledger=stats", "--brief"]);
    const elapsedMs = performance.now() - start;

    expect(res.code).toBe(0);
    expect(elapsedMs).toBeLessThan(500);
    expect(res.json.rows).toHaveLength(1);
    expect(res.json.rows[0].summary).toBe(
      "Compliance rule no-mirror edit recorded verdict fail for build.",
    );
  });
});

describe("bkit ledgers append --ledger=decisions provenance", () => {
  const FILE = "docs/decisions.jsonl";
  const dec = (o: Record<string, unknown> = {}) => ({
    kind: "decision",
    by: { workflow: "build", step: "build-close-workflow" },
    key: "pick-csv",
    summary: "chose CSV for the export",
    ...o,
  });
  const rowsOf = (r: string) =>
    fs
      .readFileSync(path.join(r, FILE), "utf-8")
      .split("\n")
      .filter((l) => l !== "")
      .map((l) => JSON.parse(l) as Record<string, unknown>);
  async function appendDecisions(r: string, rows: unknown, flags: string[] = []) {
    const file = path.join(tmp(), "rows.json");
    fs.writeFileSync(file, JSON.stringify(rows));
    return run(r, ["append", `--root=${r}`, "--ledger=decisions", `--rows=${file}`, ...flags]);
  }

  /** An append under a verified orchestrator invocation, which attributes the row to the owner. */
  async function appendOwned(r: string, rows: unknown, flags: string[] = []) {
    const id = await invoke(r, "build", "build-close-workflow");
    return appendDecisions(r, rows, [`--invocation=${id}`, ...flags]);
  }

  it("append records step and goal in decided", async () => {
    const r = repo();
    // With no verified invocation the append is refused and nothing is written.
    const unbound = await appendDecisions(r, [dec({ key: "unbound" })], ["--step=4"]);
    expect(unbound.code, "an append with no verified invocation is refused").not.toBe(0);
    expect(fs.existsSync(path.join(r, FILE))).toBe(false);

    const res = await appendOwned(r, [dec()], ["--step=4", "--goal=Fewer tokens"]);
    expect(res.code, res.err).toBe(0);
    expect(rowsOf(r)[0]).toMatchObject({
      key: "pick-csv",
      decided: { by: "owner", step: 4, goal: "Fewer tokens" },
    });
    const plain = await appendOwned(r, [dec({ key: "pick-json" })], ["--step=3"]);
    expect(plain.code, plain.err).toBe(0);
    const stepOnly = rowsOf(r).find((x) => x.key === "pick-json")!;
    expect(stepOnly.decided).toEqual({ by: "owner", step: 3 });

    // query prints the fields the row carries.
    const q = await run(r, ["query", `--root=${r}`, "--ledger=decisions", "--key=pick-csv"]);
    expect(q.code, q.err).toBe(0);
    expect(q.json.rows[0]).toMatchObject({
      key: "pick-csv",
      decided: { by: "owner", step: 4, goal: "Fewer tokens" },
    });

    // An out-of-range step is refused and nothing is written.
    const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");
    for (const step of ["0", "8", "x"]) {
      const bad = await appendOwned(r, [dec({ key: `bad-${step}` })], [`--step=${step}`]);
      expect(bad.code, step).not.toBe(0);
      expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
    }
  });

  it("real ledger append refuses supplied attribution without changing bytes", async () => {
    const r = repo();
    const first = await appendOwned(r, [dec()], ["--step=4", "--goal=Fewer tokens"]);
    expect(first.code, first.err).toBe(0);
    const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");

    for (const decided of [{ by: "agent" }, { by: "owner", step: 3 }, { by: "manager", step: 3 }]) {
      const refused = await appendOwned(r, [dec({ key: "forged", decided })]);
      expect(refused.code, JSON.stringify(decided)).toBe(EXIT_ROW_REFUSED);
      expect(refused.err, JSON.stringify(decided)).toContain("decided");
      expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
    }

    // The same forged attribution with no verified invocation is refused too.
    const unbound = await appendDecisions(r, [dec({ key: "forged", decided: { by: "owner" } })]);
    expect(unbound.code).not.toBe(0);
    expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);

    // The canonical row still carries its provenance after the refusals.
    const q = await run(r, ["query", `--root=${r}`, "--ledger=decisions", "--key=pick-csv"]);
    expect(q.json.rows[0]).toMatchObject({
      decided: { by: "owner", step: 4, goal: "Fewer tokens" },
    });
  });

  /** Every row now in the decisions ledger; none when nothing was written. */
  const rowsIfAny = (r: string) => (fs.existsSync(path.join(r, FILE)) ? rowsOf(r) : []);

  it("a decision appended without --invocation is not attributed to the owner", async () => {
    const r = repo();
    const res = await appendDecisions(
      r,
      [dec({ key: "agent-pick", by: { workflow: "plan", step: "plan-generate" } })],
      ["--step=3"],
    );
    // Either the append is refused or the row carries no owner attribution.
    const written = rowsIfAny(r).filter((x) => x.key === "agent-pick");
    expect(
      written.map((row) => (row.decided as { by?: string } | undefined)?.by),
      res.err,
    ).not.toContain("owner");
  });

  it("a decision row appended without --invocation is never stamped decided.by owner", async () => {
    const r = repo();
    const res = await appendDecisions(
      r,
      [dec({ key: "plan-update-pick", by: { workflow: "plan", step: "plan-update" } })],
      ["--step=3"],
    );
    expect(res.code, "an append with no verified invocation is refused").not.toBe(0);
    expect(rowsIfAny(r).filter((x) => x.key === "plan-update-pick")).toEqual([]);
    expect(JSON.stringify(rowsIfAny(r))).not.toMatch(/"decided":\{"by":"owner"/);
  });

  it("an agent revision of an owner decision key is refused before any write", async () => {
    const r = repo();
    const first = await appendOwned(r, [dec({ key: "owner-pick" })], ["--step=3"]);
    expect(first.code, first.err).toBe(0);
    expect(rowsOf(r)[0]).toMatchObject({ key: "owner-pick", decided: { by: "owner" } });
    const bytes = fs.readFileSync(path.join(r, FILE), "utf-8");

    const agentId = await invoke(r, "build", "build-plan-tests", [
      "--agent=bkit-plan-generate",
      "--observed-model=m",
      "--host=claude",
      "--configured-model=sonnet",
    ]);
    const revised = await appendDecisions(
      r,
      [{ kind: "decision", key: "owner-pick", summary: "an agent changed it" }],
      [`--invocation=${agentId}`, "--step=3"],
    );
    expect(revised.code, "an agent revision over an owner row is refused").toBe(EXIT_ROW_REFUSED);
    expect(revised.err).toContain("owner-pick");
    expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);
    const q = await run(r, ["query", `--root=${r}`, "--ledger=decisions", "--key=owner-pick"]);
    expect(q.json.rows[0]).toMatchObject({ decided: { by: "owner" } });
  });

  it("a decisions-corrector revision through its own standalone invocation is never stamped owner", async () => {
    const r = repo();
    const out: string[] = [];
    const err: string[] = [];
    await runCommand(
      [
        "status",
        "invocation",
        "--standalone=utility",
        "--name=bkit-utility-update-decisions",
        "--json",
      ],
      COMMANDS,
      {
        classicVerbs: new Set(["status"]),
        cwd: r,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      },
    );
    // A refused invocation issues no id, so the append below finds none and writes nothing.
    const issued = { invocation: "none", ...JSON.parse(["{}", ...out].at(-1)!) } as {
      invocation: string;
    };
    const id = issued.invocation;
    const res = await appendDecisions(
      r,
      [{ kind: "decision", key: "corrected-pick", summary: "a corrected decision" }],
      [`--invocation=${id}`, "--step=3"],
    );
    const written = rowsIfAny(r).filter((x) => x.key === "corrected-pick");
    expect(
      written.map((row) => (row.decided as { by?: string } | undefined)?.by),
      res.err,
    ).not.toContain("owner");
  });

  describe("Integration: append to the run summary", () => {
    // Two runs of one workflow and feature, each with its own status log.
    const STATUS_A = "docs/plans/202611/logs/860-x/status.jsonl";
    const STATUS_B = "docs/plans/202612/logs/860-x/status.jsonl";
    const SECTION = "## Decisions Taken Without You";
    const started = (at: string) =>
      `${JSON.stringify({ type: "workflow-started", workflow: "build", at })}\n`;

    async function cli(r: string, argv: string[]) {
      const out: string[] = [];
      const err: string[] = [];
      const code = await runCommand([...argv, "--json"], COMMANDS, {
        classicVerbs: new Set(["status"]),
        cwd: r,
        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
      });
      return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
    }
    /** A subagent invocation bound to the run in `status`. */
    async function issue(r: string, status: string) {
      const res = await cli(r, [
        "status",
        "invocation",
        "--workflow=build",
        "--step=build-plan-tests",
        `--file=${status}`,
        "--agent=bkit-plan-generate",
        "--observed-model=m",
        "--host=claude",
        "--configured-model=sonnet",
      ]);
      expect(res.code, res.err).toBe(0);
      return res.json.invocation as string;
    }
    async function decide(r: string, id: string, key: string, extra: string[] = []) {
      const file = path.join(tmp(), "rows.json");
      fs.writeFileSync(
        file,
        JSON.stringify([{ kind: "decision", key, summary: `${key} was chosen` }]),
      );
      return run(r, [
        "append",
        `--root=${r}`,
        "--ledger=decisions",
        `--rows=${file}`,
        `--invocation=${id}`,
        "--step=4",
        "--goal=Fewer tokens",
        ...extra,
      ]);
    }
    async function section(r: string, status: string) {
      const res = await cli(r, ["workflows", "summary", "--workflow=build", `--file=${status}`]);
      expect(res.code, res.err).toBe(0);
      const md = fs.readFileSync(path.join(r, path.dirname(status), "build-summary.md"), "utf-8");
      return md.split(`${SECTION}\n`)[1]?.split("\n## ")[0]?.trim() ?? "";
    }
    const count = (text: string, needle: string) => text.split(needle).length - 1;

    it("an in-run decision append without --operation finishes a failed journal link on retry without a second revision", async () => {
      const r = repo();
      put(r, STATUS_B, started("2026-12-01T10:00:00Z"));
      const id = await issue(r, STATUS_B);
      const statusFile = path.join(r, STATUS_B);
      fs.chmodSync(statusFile, 0o444);
      const failed = await decide(r, id, "journal-pick");
      fs.chmodSync(statusFile, 0o644);
      expect(failed.code, "the journal write fails after the ledger append").not.toBe(0);
      const retry = await decide(r, id, "journal-pick");
      expect(retry.code, retry.err).toBe(0);
      expect(rowsOf(r).filter((x) => x.key === "journal-pick")).toHaveLength(1);
      expect(count(await section(r, STATUS_B), "journal-pick")).toBe(1);
    });

    it("a status-file error raised while linking a decision keeps its own exit code and message", async () => {
      const r = repo();
      put(r, STATUS_B, started("2026-12-01T10:00:00Z"));
      const id = await issue(r, STATUS_B);
      fs.appendFileSync(path.join(r, STATUS_B), "not json\n");
      const failed = await decide(r, id, "malformed-pick");
      expect(failed.code, failed.err).toBe(3);
      expect(failed.err).toMatch(/860-x\/status\.jsonl line \d+ is not JSON/);
      expect(failed.err).not.toContain("linking them to the run's");
    });

    it("real appended decision revisions reach only their run summary after resume", async () => {
      const r = repo();
      put(r, STATUS_A, started("2026-11-09T10:00:00Z"));
      put(r, STATUS_B, started("2026-12-01T10:00:00Z"));
      // An agent row with no verified invocation and no subagent or model is refused, not stamped to the owner.
      const unboundFile = path.join(tmp(), "unbound.json");
      fs.writeFileSync(
        unboundFile,
        JSON.stringify([
          {
            kind: "decision",
            key: "unbound-pick",
            summary: "an unbound agent choice",
            by: { workflow: "plan", step: "plan-update" },
          },
        ]),
      );
      const unbound = await run(r, [
        "append",
        `--root=${r}`,
        "--ledger=decisions",
        `--rows=${unboundFile}`,
      ]);
      expect(unbound.code, "an append with no verified invocation is refused").not.toBe(0);
      expect(rowsIfAny(r).filter((x) => x.key === "unbound-pick")).toEqual([]);
      // A row from before runs were linked: an agent revision with no receipt, already on disk.
      put(
        r,
        FILE,
        `${JSON.stringify({
          kind: "decision",
          key: "legacy-pick",
          summary: "an older agent choice",
          by: {
            workflow: "plan",
            step: "plan-generate",
            subagent: "bkit-plan-generate",
            model: "m",
          },
          decided: { by: "agent" },
        })}\n`,
      );

      const idA = await issue(r, STATUS_A);
      const idB = await issue(r, STATUS_B);
      expect((await decide(r, idA, "run-a-pick")).code).toBe(0);
      const own = await decide(r, idB, "run-b-pick");
      expect(own.code, own.err).toBe(0);
      expect((await decide(r, idB, "shared-key")).code).toBe(0);
      // Run A revises run B's key later: the canonical winner is now run A's revision.
      expect((await decide(r, idA, "shared-key")).code).toBe(0);

      // The append wrote its durable receipt into the run's own journal before reporting success.
      const journalB = fs.readFileSync(path.join(r, STATUS_B), "utf-8");
      expect(journalB).toContain("decision-ledger-append");
      expect(journalB).toContain("run-b-pick");
      expect(journalB).not.toContain("run-a-pick");

      const before = await section(r, STATUS_B);
      expect(count(before, "run-b-pick"), before).toBe(1);
      expect(before).toContain("Fewer tokens");
      expect(before).toMatch(/step 4\b/);
      expect(before).not.toContain("run-a-pick");
      expect(before).not.toContain("legacy-pick");
      expect(before).not.toContain("shared-key");
      const sectionA = await section(r, STATUS_A);
      expect(count(sectionA, "run-a-pick")).toBe(1);
      expect(count(sectionA, "shared-key")).toBe(1);
      expect(sectionA).not.toContain("run-b-pick");

      // Resume: a new invocation of the same run adds a row; earlier rows stay, each once.
      const resumed = await issue(r, STATUS_B);
      expect((await decide(r, resumed, "after-resume-pick")).code).toBe(0);
      const after = await section(r, STATUS_B);
      expect(count(after, "run-b-pick")).toBe(1);
      expect(count(after, "after-resume-pick")).toBe(1);
      expect(after).not.toContain("run-a-pick");

      // Private invocation and operation receipts gone: the persisted links still read.
      fs.rmSync(path.join(r, ".git", "bkit-outbox"), { recursive: true, force: true });
      const bare = await section(r, STATUS_B);
      expect(count(bare, "run-b-pick")).toBe(1);
      expect(count(bare, "after-resume-pick")).toBe(1);
      expect(bare).not.toContain("run-a-pick");

      // A journal write that fails after the ledger append replays without a second revision.
      const failing = await issue(r, STATUS_B);
      const statusFile = path.join(r, STATUS_B);
      const ledgerBefore = rowsOf(r).length;
      fs.chmodSync(statusFile, 0o444);
      const failed = await decide(r, failing, "journal-pick", ["--operation=op-journal"]);
      fs.chmodSync(statusFile, 0o644);
      expect(failed.code).not.toBe(0);
      expect(rowsOf(r).length).toBeLessThanOrEqual(ledgerBefore + 1);
      const replay = await decide(r, failing, "journal-pick", ["--operation=op-journal"]);
      expect(replay.code, replay.err).toBe(0);
      expect(rowsOf(r).filter((x) => x.key === "journal-pick")).toHaveLength(1);
      const finished = await section(r, STATUS_B);
      expect(count(finished, "journal-pick")).toBe(1);
    });
  });
});
