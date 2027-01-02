import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import * as prettier from "prettier";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { useGateRunner } from "../../../../../vitest.gate-fixture";

import { LOCKFILE_REGENERATE } from "../../shared/package-manager";
import {
  INSTALL_RECORD,
  LEDGERS,
  REGISTERS,
  classifyConflict,
  disabledTestsIn,
  embedDocs,
  readAnchor,
  replayBuild,
  restoreBranchRows,
  stampAnchor,
} from "./branches";
import { appendRecordCommit, newRecord, writeRecord } from "./ledgers";
import { rebaseNoteFile } from "./worktrees";
import {
  REPO_ROOT,
  GITATTRIBUTES,
  tmp,
  git,
  sha,
  read,
  write,
  run,
  stubBin,
  withBin,
  GIT_TIMEOUT,
  REAL_GIT,
  makeRepo,
  diverge,
  inRebase,
  withOrigin,
  landOnDev,
  commit,
  REGISTER,
  REGISTER_SCRIPT,
  registerBody,
  REBUILD_FAILS,
  divergeRegister,
  EMBED_DOC,
  embedBody,
  divergeEmbed,
  record,
  BASE_HASHES,
  divergeRecord,
} from "../../../../../vitest.branches-fixture";

useGateRunner();

// `branches land` retries without waiting, three tries in all.
vi.mock("../../shared/timeouts", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../shared/timeouts")>();
  return {
    TIMEOUTS: {
      ...actual.TIMEOUTS,
      LAND_ATTEMPTS: 3,
      LAND_BACKOFF_START_S: 0,
    },
  };
});

describe("bkit branches parse", () => {
  it("parses explicit and existing branch tokens without consuming URLs", async () => {
    const cwd = makeRepo("parse");
    git(cwd, "branch", "fix/ci");
    git(cwd, "update-ref", "refs/remotes/origin/fix/ci", sha(cwd));
    const prompt = path.join(cwd, "prompt.md");
    write(
      cwd,
      "prompt.md",
      "bkit-debug branch=fix/ci https://github.com/example/repo/actions/runs/123",
    );
    const explicit = await run(cwd, ["parse", `--prompt-file=${prompt}`]);
    expect(explicit.code).toBe(0);
    expect(explicit.json).toMatchObject({ branch: "fix/ci" });
    write(
      cwd,
      "prompt.md",
      "bkit-debug fix/ci https://github.com/example/repo/pull/4 docs/testing.md",
    );
    const token = await run(cwd, ["parse", `--prompt-file=${prompt}`]);
    expect(token.code).toBe(0);
    expect(token.json).toMatchObject({ branch: "fix/ci" });
    write(
      cwd,
      "prompt.md",
      "bkit-debug https://github.com/example/repo/actions/runs/123 docs/testing.md",
    );
    const noBranch = await run(cwd, ["parse", `--prompt-file=${prompt}`]);
    expect(noBranch.code).toBe(0);
    expect(noBranch.json).toMatchObject({ branch: null });
    git(cwd, "update-ref", "refs/remotes/origin/fix/remote", sha(cwd));
    write(cwd, "prompt.md", "bkit-debug fix/remote");
    const remoteOnly = await run(cwd, ["parse", `--prompt-file=${prompt}`]);
    expect(remoteOnly.code).toBe(0);
    expect(remoteOnly.json).toMatchObject({ branch: "fix/remote" });
  });

  it("rejects missing explicit and ambiguous existing branch selections", async () => {
    const cwd = makeRepo("parse-refusals");
    git(cwd, "branch", "fix/one");
    git(cwd, "branch", "fix/two");
    const prompt = path.join(cwd, "prompt.md");
    write(cwd, "prompt.md", "bkit-debug branch=fix/missing");
    expect((await run(cwd, ["parse", `--prompt-file=${prompt}`])).code).toBe(3);
    write(cwd, "prompt.md", "bkit-debug fix/one fix/two");
    expect((await run(cwd, ["parse", `--prompt-file=${prompt}`])).code).toBe(8);
    write(cwd, "prompt.md", "bkit-debug branch=fix/one branch=fix/two");
    expect((await run(cwd, ["parse", `--prompt-file=${prompt}`])).code).toBe(8);
    expect(git(cwd, "branch", "--show-current").out).toBe("main");
  });
});

/** The paths a .gitattributes file marks merge=union (comment lines skipped). */
function mergeUnionPaths(gitattributes: string): string[] {
  return gitattributes
    .split("\n")
    .filter((l) => !l.trim().startsWith("#") && /\bmerge=union\b/.test(l))
    .map((l) => l.trim().split(/\s+/)[0]!);
}

// ---------------------------------------------------------------------------
// rebase — classification
// ---------------------------------------------------------------------------

describe("branches rebase: classification", () => {
  it("ledger list does not drift from .gitattributes merge=union", () => {
    const union = mergeUnionPaths(fs.readFileSync(GITATTRIBUTES, "utf-8"));
    for (const p of union) expect(LEDGERS, `${p} carries merge=union`).toContain(p);
    // The one extra: friction ships unlisted but is resolved at rebase time.
    expect(LEDGERS.filter((l) => !union.includes(l))).toEqual([".bkit/friction.jsonl"]);
  });

  it.each([
    "docs/knowledge.jsonl",
    "docs/decisions.jsonl",
    "docs/deferrals.jsonl",
    "docs/failures.jsonl",
    ".bkit/issues.jsonl",
    "docs/roadmap.md",
    ".bkit/stats.jsonl",
    ".bkit/friction.jsonl",
    "docs/plans/202608/logs/234-x/status.jsonl",
  ])("classifies %s as an auto-resolvable ledger", (p) => {
    expect(classifyConflict(p)).toBe("ledger");
  });

  it("classifies every lockfile with a regenerate command as the lockfile shape", () => {
    const names = Object.keys(LOCKFILE_REGENERATE);
    expect(names.length).toBeGreaterThan(1);
    for (const name of names) expect(classifyConflict(name), name).toBe("lockfile");
  });

  it.each([
    "src.txt",
    "package.json",
    ".bkit/config.json",
    "docs/testing.md",
    "docs/plans/202608/234-plan.md",
    // A consumer's own .jsonl is not append-only by assumption.
    "apps/web/data.jsonl",
    "docs/plans/202608/logs/234-x/other.jsonl",
    // A lockfile below the root: the regenerate runs at the root, so refuse.
    "packages/a/Cargo.lock",
  ])("refuses %s", (p) => {
    expect(classifyConflict(p)).toBe("refuse");
  });

  it("classifies only the feature's own plan files as the plan-log shape", () => {
    const fid = "994-x";
    const none = new Map<string, string>();
    const own = `docs/plans/202611/logs/${fid}`;
    expect(classifyConflict(`${own}/plan-v2-reviewed.md`, none, fid)).toBe("planlog");
    expect(classifyConflict(`${own}/deep/er/notes.md`, none, fid)).toBe("planlog");
    expect(classifyConflict(`docs/plans/202611/${fid}-plan.md`, none, fid)).toBe("planlog");
    // The ledger check still wins inside the feature's own folder.
    expect(classifyConflict(`${own}/status.jsonl`, none, fid)).toBe("ledger");
    // Another feature, a prefix-sharing id, a sibling doc: no plan-log shape.
    expect(classifyConflict("docs/plans/202611/logs/995-y/plan-v2-reviewed.md", none, fid)).toBe(
      "refuse",
    );
    expect(classifyConflict(`docs/plans/202611/logs/${fid}-more/plan.md`, none, fid)).toBe(
      "refuse",
    );
    expect(classifyConflict(`docs/plans/202611/${fid}-more-plan.md`, none, fid)).toBe("refuse");
    expect(classifyConflict(`docs/plans/202611/${fid}-design.md`, none, fid)).toBe("refuse");
    // Without a feature id, nothing is a plan log.
    expect(classifyConflict(`${own}/plan-v2-reviewed.md`)).toBe("refuse");
    expect(classifyConflict(`${own}/plan-v2-reviewed.md`, none)).toBe("refuse");
    expect(classifyConflict(`docs/plans/202611/${fid}-plan.md`)).toBe("refuse");
  });

  it("matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match", () => {
    expect(classifyConflict("docs/plans/a/b/c/status.jsonl")).toBe("ledger");
    expect(classifyConflict("docs/plans/status.jsonl")).toBe("refuse");
    expect(classifyConflict("docs/knowledgexjsonl")).toBe("refuse");
    expect(classifyConflict("xdocs/knowledge.jsonl")).toBe("refuse");
  });

  it.each([
    "pnpm-lock.yaml",
    "package-lock.json",
    "yarn.lock",
    "bun.lock",
    "Cargo.lock",
    "go.sum",
    "uv.lock",
  ])("classifies %s (every manager bkit recognises) as the lockfile shape", (p) => {
    expect(classifyConflict(p)).toBe("lockfile");
  });

  it("classifies every generated register as the register shape, and only at its exact path", () => {
    for (const p of Object.keys(REGISTERS)) expect(classifyConflict(p), p).toBe("register");
    expect(classifyConflict("docs/capabilities.md")).toBe("register");
    expect(classifyConflict("apps/web/docs/capabilities.md")).toBe("refuse");
  });

  it("classifies a doc as embedding a register only when the repo's script lists it", () => {
    const embeds = new Map([["README.md", "docs/capabilities.md"]]);
    expect(classifyConflict("README.md", embeds)).toBe("embed");
    expect(classifyConflict("README.md")).toBe("refuse");
    expect(classifyConflict("docs/README.md", embeds)).toBe("refuse");
  });

  it("classifies the install record, and only at its exact path", () => {
    expect(classifyConflict(INSTALL_RECORD)).toBe("record");
    expect(classifyConflict("apps/web/.bkit/version")).toBe("refuse");
  });

  it("reads the embedded docs from the script's assignment, and none when it is empty or absent", () => {
    const dir = makeRepo("embed-docs");
    expect(embedDocs(dir)).toEqual(new Map());
    write(dir, REGISTER_SCRIPT, `GRAPH_EMBED_DOCS=""\n`);
    expect(embedDocs(dir)).toEqual(new Map());
    write(dir, REGISTER_SCRIPT, `GRAPH_EMBED_DOCS="README.md docs/intro.md"\n`);
    expect(embedDocs(dir)).toEqual(
      new Map([
        ["README.md", REGISTER],
        ["docs/intro.md", REGISTER],
      ]),
    );
  });
});

// ---------------------------------------------------------------------------
// Generated-register fixtures

describe("branches rebase: behaviour", { timeout: GIT_TIMEOUT }, () => {
  it("resolves a ledger conflict and completes the rebase, with no .gitattributes", async () => {
    const dir = makeRepo("ledger");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "resolved",
      resolved: [{ path: "docs/knowledge.jsonl", how: "union" }],
      refused: null,
    });
    const rows = read(dir, "docs/knowledge.jsonl").split("\n").filter(Boolean);
    expect(rows).toHaveLength(3);
    for (const row of rows) expect(() => JSON.parse(row)).not.toThrow();
    expect(git(dir, "status", "--porcelain").out).toBe("");
    expect(inRebase(dir)).toBe(false);
    expect(r.err).toContain("RESOLVED docs/knowledge.jsonl — union (append-only ledger)");
    expect(r.err).toContain("COMPLETE");
  });

  it("--file records the completed rebase as an engine-action row, from the old tip to the new", async () => {
    const dir = makeRepo("ledger-record");
    git(dir, "checkout", "-q", "-b", "feat");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' }, "feat");
    const before = sha(dir);
    git(dir, "checkout", "-q", "main");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' }, "main");
    git(dir, "checkout", "-q", "feat");
    git(dir, "rebase", "main");
    const status = path.join(tmp("status"), "status.jsonl");
    const r = await run(dir, ["rebase", `--file=${status}`]);
    expect(r.code).toBe(0);
    const rows = read(path.dirname(status), "status.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l) as Record<string, unknown>);
    expect(rows).toMatchObject([
      { type: "engine-action", action: "rebase", key: `rebase/${before}`, ref: sha(dir) },
    ]);
  });

  it("writes the note worktrees setup held during the pause ahead of its own lines, then drops it", async () => {
    const dir = makeRepo("held-note");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    const note = rebaseNoteFile(dir)!;
    fs.writeFileSync(note, "[bkit-worktrees] rebase onto main stopped\n");
    const r = await run(dir, ["rebase", "--log-file=logs/rebase-resolve-log.md"]);
    expect(r.code).toBe(3);
    const log = read(dir, "logs/rebase-resolve-log.md");
    expect(
      log.startsWith("[bkit-worktrees] rebase onto main stopped\n[bkit-rebase] REFUSE src.txt"),
    ).toBe(true);
    expect(fs.existsSync(note)).toBe(false);
  });

  it("a refused --continue carries git's own reason", async () => {
    const dir = makeRepo("continue-refused");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    // A tracked file edited during the pause: git will not continue past it.
    fs.appendFileSync(path.join(dir, "src.txt"), "edited mid-rebase\n");
    const r = await run(dir, ["rebase", "--log-file=logs/rebase-resolve-log.md"]);
    expect(r.code).toBe(3);
    expect(r.json?.reason).toMatch(/^git rebase --continue failed with no unmerged paths: .+/);
    expect(read(dir, "logs/rebase-resolve-log.md")).toContain(
      "REFUSE — git rebase --continue failed with no unmerged paths: ",
    );
  });

  it("--file records nothing for a refused rebase", async () => {
    const dir = makeRepo("code-record");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    const status = path.join(tmp("status"), "status.jsonl");
    expect((await run(dir, ["rebase", `--file=${status}`])).code).toBe(3);
    expect(fs.existsSync(status)).toBe(false);
  });

  it("refuses a code conflict and aborts the rebase on the spot", async () => {
    const dir = makeRepo("code");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ outcome: "refused", refused: "src.txt", aborted: true });
    expect(r.err).toContain("REFUSE src.txt");
    expect(r.err).toContain("ABORTED");
    expect(inRebase(dir)).toBe(false);
    expect(git(dir, "status", "--porcelain").out).toBe("");
    expect(git(dir, "branch", "--show-current").out).toBe("feat");
    expect(read(dir, "src.txt")).toBe("code v0\nfeat\n");
  });

  it("a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log", async () => {
    const dir = makeRepo("abort-fails");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    const bin = stubBin({
      git: `case "$*" in *"rebase --abort"*) echo "fatal: abort blocked" >&2; exit 1 ;; esac\nexec "${REAL_GIT}" "$@"`,
    });
    const r = await run(
      dir,
      ["rebase", "--sentinel=logs/.rebase-failed", "--log-file=logs/rebase-resolve-log.md"],
      { PATH: withBin(bin) },
    );
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ outcome: "refused", refused: "src.txt", aborted: false });
    expect(r.err).toContain("ABORT FAILED");
    expect(read(dir, "logs/rebase-resolve-log.md")).toContain(
      "[bkit-rebase] ABORT FAILED — git rebase --abort: fatal: abort blocked",
    );
    expect(read(dir, "logs/.rebase-failed")).toBe("");
    // Nothing aborted it, so the rebase is still in progress for a human.
    expect(inRebase(dir)).toBe(true);
  });

  it("refuses a mixed set without mutating the resolvable ledger in it", async () => {
    const dir = makeRepo("mixed");
    diverge(
      dir,
      { "src.txt": "feat\n", "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      { "src.txt": "main\n", "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ refused: "src.txt", resolved: [], aborted: true });
    expect(read(dir, "docs/knowledge.jsonl")).toBe('{"key":"A","ts":1}\n{"key":"B","ts":2}\n');
  });

  it("produces byte-identical output to merge=union", async () => {
    const divergeKnowledge = (dir: string) =>
      diverge(
        dir,
        { "docs/knowledge.jsonl": '{"key":"B","ts":5}\n{"key":"B2","ts":6}\n' },
        { "docs/knowledge.jsonl": '{"key":"C","ts":7}\n' },
      );
    // The native git merge driver: .gitattributes names merge=union and git resolves it.
    const attrDir = makeRepo("attr");
    write(attrDir, ".gitattributes", "docs/knowledge.jsonl merge=union\n");
    git(attrDir, "add", "-A");
    git(attrDir, "commit", "-q", "-m", "attr");
    divergeKnowledge(attrDir);
    // bkit's own resolver: no .gitattributes, `bkit branches rebase` resolves the ledger.
    const cmdDir = makeRepo("cmd");
    divergeKnowledge(cmdDir);
    expect((await run(cmdDir, ["rebase"])).code).toBe(0);
    expect(read(cmdDir, "docs/knowledge.jsonl")).toBe(read(attrDir, "docs/knowledge.jsonl"));
  });

  it("restores a trailing newline so the next append starts on its own line", async () => {
    const dir = makeRepo("noeol");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"B","ts":2}' },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    expect((await run(dir, ["rebase"])).code).toBe(0);
    const body = read(dir, "docs/knowledge.jsonl");
    expect(body.endsWith("\n")).toBe(true);
    for (const row of body.split("\n").filter(Boolean)) expect(() => JSON.parse(row)).not.toThrow();
  });

  it("skips a commit the resolution emptied instead of stalling the rebase", async () => {
    const dir = makeRepo("empty");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"SAME","ts":2}\n' },
      { "docs/knowledge.jsonl": '{"key":"SAME","ts":2}\n{"key":"D","ts":4}\n' },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 1 });
    expect(r.err).toContain("SKIPPED");
    expect(
      read(dir, "docs/knowledge.jsonl")
        .split("\n")
        .filter((l) => l.includes("SAME")),
    ).toHaveLength(1);
  });

  it("keeps going when the skip lands on a next commit that conflicts again", async () => {
    // Deviation from the shell, which refused here: `git rebase --skip` exits
    // non-zero when the commit after the skipped one conflicts, which is just
    // the next round, not a stuck rebase.
    const dir = makeRepo("skip-then-conflict");
    git(dir, "checkout", "-q", "-b", "feat");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"SAME","ts":2}\n' }, "feat 1");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"B","ts":5}\n' }, "feat 2");
    git(dir, "checkout", "-q", "main");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"SAME","ts":2}\n{"key":"D","ts":4}\n' }, "main");
    git(dir, "checkout", "-q", "feat");
    git(dir, "rebase", "main");
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 1 });
    expect(inRebase(dir)).toBe(false);
    const rows = read(dir, "docs/knowledge.jsonl").split("\n").filter(Boolean);
    expect(rows.map((l) => (JSON.parse(l) as { key: string }).key).sort()).toEqual([
      "A",
      "B",
      "D",
      "SAME",
    ]);
  });

  it("refuses a union that leaves a line which is not JSON", async () => {
    const dir = makeRepo("torn");
    diverge(
      dir,
      { "docs/knowledge.jsonl": "not json\n" },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ refused: "docs/knowledge.jsonl", reason: "resolution failed" });
    expect(inRebase(dir)).toBe(false);
  });

  it("unions docs/roadmap.md without de-duplicating its repeated lines", async () => {
    const dir = makeRepo("roadmap");
    write(dir, "docs/roadmap.md", "# Roadmap\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "roadmap");
    diverge(dir, { "docs/roadmap.md": "## A\n## A\n" }, { "docs/roadmap.md": "## B\n" });
    expect((await run(dir, ["rebase"])).code).toBe(0);
    const body = read(dir, "docs/roadmap.md");
    expect(body.split("\n").filter((l) => l === "## A")).toHaveLength(2);
    expect(body).toContain("## B");
  });

  it("resolves a lockfile from the rebase target's copy, then regenerates it", async () => {
    // Deviation from the shell, whose `--theirs` took the feature branch's copy:
    // during a rebase `--theirs` is the commit being replayed.
    const lockfile = "uv.lock";
    const tool = LOCKFILE_REGENERATE[lockfile]![0]!;
    const bin = stubBin({ [tool]: `echo "# regenerated" >> ${lockfile}` });
    const dir = makeRepo("lockfile");
    write(dir, lockfile, "lock v0\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "lock");
    diverge(dir, { [lockfile]: "feat pin\n" }, { [lockfile]: "dev pin\n" });
    const r = await run(dir, ["rebase"], { PATH: withBin(bin) });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ resolved: [{ path: lockfile, how: "lockfile" }] });
    expect(read(dir, lockfile)).toBe("lock v0\ndev pin\n# regenerated\n");
  });

  it("refuses a lockfile whose regenerate command fails", async () => {
    const lockfile = "uv.lock";
    const bin = stubBin({ [LOCKFILE_REGENERATE[lockfile]![0]!]: "exit 1" });
    const dir = makeRepo("lockfail");
    write(dir, lockfile, "lock v0\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "lock");
    diverge(dir, { [lockfile]: "feat\n" }, { [lockfile]: "dev\n" });
    const r = await run(dir, ["rebase"], { PATH: withBin(bin) });
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ refused: lockfile, reason: "resolution failed" });
  });

  it("settles a generated register on the rebase target's copy, then rebuilds and commits it", async () => {
    const dir = divergeRegister("register", registerBody("feat"), registerBody("main"));
    const featTip = sha(dir, "feat@{1}");
    const r = await run(dir, ["rebase", "--log-file=logs/rebase-resolve-log.md"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "resolved",
      resolved: [{ path: REGISTER, how: "register" }],
      rebuilt: true,
    });
    expect(read(dir, REGISTER)).toBe(`${registerBody("main")}rebuilt\n`);
    expect(git(dir, "log", "-1", "--format=%s").out).toBe(
      `chore(feat): rebuild ${REGISTER} after the rebase`,
    );
    expect(git(dir, "status", "--porcelain", "--", REGISTER).out).toBe("");
    expect(sha(dir)).not.toBe(featTip);
    expect(read(dir, "logs/rebase-resolve-log.md")).toContain(`[bkit-rebase] REBUILT ${REGISTER}`);
  });

  it("carries the branch's edit to the hand-written region onto the target's copy", async () => {
    const dir = divergeRegister(
      "register-overrides",
      registerBody("feat", '{"hide_nodes": ["x"]}'),
      registerBody("main"),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(read(dir, REGISTER)).toBe(`${registerBody("main", '{"hide_nodes": ["x"]}')}rebuilt\n`);
  });

  it("keeps the target's edit to the hand-written region when the branch left it alone", async () => {
    const dir = divergeRegister(
      "register-dev-overrides",
      registerBody("feat"),
      registerBody("main", '{"hide_nodes": ["y"]}'),
    );
    expect((await run(dir, ["rebase"])).code).toBe(0);
    expect(read(dir, REGISTER)).toBe(`${registerBody("main", '{"hide_nodes": ["y"]}')}rebuilt\n`);
  });

  it("refuses and aborts when both sides changed the hand-written region", async () => {
    const dir = divergeRegister(
      "register-both-overrides",
      registerBody("feat", '{"hide_nodes": ["x"]}'),
      registerBody("main", '{"hide_nodes": ["y"]}'),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({
      outcome: "refused",
      refused: REGISTER,
      reason: "both sides changed the hand-written region",
      aborted: true,
      rebuilt: null,
    });
    expect(inRebase(dir)).toBe(false);
  });

  it("keeps the target's copy unrebuilt when the repo has no rebuild script", async () => {
    const dir = divergeRegister(
      "register-noscript",
      registerBody("feat"),
      registerBody("main"),
      null,
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      resolved: [{ path: REGISTER, how: "register" }],
      rebuilt: null,
    });
    expect(read(dir, REGISTER)).toBe(registerBody("main"));
    expect(r.err).toContain(`NOT REBUILT ${REGISTER} — ${REGISTER_SCRIPT} is absent`);
  });

  it("completes the rebase when the rebuild fails, keeping the target's copy and logging why", async () => {
    const dir = divergeRegister(
      "register-rebuild-fails",
      registerBody("feat"),
      registerBody("main"),
      REBUILD_FAILS,
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", rebuilt: false });
    expect(inRebase(dir)).toBe(false);
    expect(read(dir, REGISTER)).toBe(registerBody("main"));
    expect(git(dir, "status", "--porcelain", "--", REGISTER).out).toBe("");
    expect(r.err).toContain("graphify: command not found");
    expect(r.err).toContain(`NOT REBUILT ${REGISTER} — it keeps dev's copy`);
  });

  it("settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds", async () => {
    const dir = divergeEmbed(
      "embed",
      embedBody("feat", "feat intro"),
      embedBody("main", "intro", "main outro"),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "resolved",
      resolved: [{ path: EMBED_DOC, how: "embed" }],
      rebuilt: true,
    });
    expect(read(dir, EMBED_DOC)).toBe(`${embedBody("main", "feat intro", "main outro")}rebuilt\n`);
    expect(git(dir, "log", "-1", "--format=%s").out).toBe(
      `chore(feat): rebuild ${REGISTER} after the rebase`,
    );
    expect(git(dir, "status", "--porcelain").out).toBe("");
  });

  it("refuses and aborts when the doc also conflicts outside the generated block", async () => {
    const dir = divergeEmbed(
      "embed-outside",
      embedBody("feat", "feat intro"),
      embedBody("main", "main intro"),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({
      outcome: "refused",
      refused: EMBED_DOC,
      reason: "it conflicts outside the generated block",
      aborted: true,
    });
    expect(inRebase(dir)).toBe(false);
  });

  it("merges the install record entry by entry, taking the target's value where both sides changed one", async () => {
    const dir = divergeRecord(
      "record",
      record({
        "docs/deployments.md": "d-feat",
        "docs/testing.md": "t-feat",
        "docs/setup.md": "s0",
        "docs/new.md": "n",
      }),
      record({ "docs/deployments.md": "d0", "docs/testing.md": "t-main" }, "6.0.1"),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      outcome: "resolved",
      resolved: [{ path: INSTALL_RECORD, how: "record" }],
      rebuilt: null,
    });
    // deployments: feat only. testing: both, so main's. setup: main removed it. new: feat added it.
    expect(read(dir, INSTALL_RECORD)).toBe(
      record(
        { "docs/deployments.md": "d-feat", "docs/testing.md": "t-main", "docs/new.md": "n" },
        "6.0.1",
      ),
    );
    expect(git(dir, "status", "--porcelain").out).toBe("");
    expect(inRebase(dir)).toBe(false);
  });

  it("refuses and aborts when a side deleted the install record", async () => {
    const dir = divergeRecord(
      "record-deleted",
      null,
      record({ ...BASE_HASHES, "docs/testing.md": "t-main" }),
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({
      outcome: "refused",
      refused: INSTALL_RECORD,
      reason: "one side deleted the install record",
      aborted: true,
    });
    expect(inRebase(dir)).toBe(false);
  });

  it("refuses a conflicted doc the repo's script does not list", async () => {
    const dir = divergeEmbed(
      "embed-unlisted",
      embedBody("feat"),
      embedBody("main"),
      `GRAPH_EMBED_DOCS=""\n`,
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ outcome: "refused", refused: EMBED_DOC, aborted: true });
    expect(r.json?.reason).toMatch(/^not an append-only ledger/);
  });

  it("--sentinel and --log-file record a refusal and survive the abort", async () => {
    const dir = makeRepo("sentinel-write");
    diverge(dir, { "src.txt": "feat\n" }, { "src.txt": "main\n" });
    write(dir, "logs/.rebase-failed", "stale");
    const r = await run(dir, [
      "rebase",
      "--sentinel=logs/.rebase-failed",
      "--log-file=logs/rebase-resolve-log.md",
    ]);
    expect(r.code).toBe(3);
    expect(r.json).toMatchObject({ outcome: "refused", sentinel: "logs/.rebase-failed" });
    expect(inRebase(dir)).toBe(false);
    expect(read(dir, "logs/.rebase-failed")).toBe("");
    expect(read(dir, "logs/rebase-resolve-log.md")).toMatch(/^\[bkit-rebase\] REFUSE src\.txt/);
    expect(read(dir, "logs/rebase-resolve-log.md")).toContain("[bkit-rebase] ABORTED");
  });

  it("removes a stale sentinel when the rebase succeeds", async () => {
    const dir = makeRepo("sentinel-clear");
    diverge(
      dir,
      { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' },
      { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' },
    );
    write(dir, "logs/.rebase-failed", "");
    const r = await run(dir, ["rebase", "--sentinel=logs/.rebase-failed"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ sentinel: null });
    expect(fs.existsSync(path.join(dir, "logs/.rebase-failed"))).toBe(false);
  });

  it("exits 4 when no rebase is in progress", async () => {
    const dir = makeRepo("none");
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(4);
    expect(r.json).toBeUndefined();
  });

  it("resolves two ledgers conflicting in the same commit in one pass", async () => {
    const dir = makeRepo("two-ledgers");
    write(dir, ".bkit/friction.jsonl", '{"key":"F","ts":1}\n');
    write(dir, "docs/plans/202610/logs/1-x/status.jsonl", '{"key":"S","ts":1}\n');
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "ledgers");
    diverge(
      dir,
      {
        ".bkit/friction.jsonl": '{"key":"F2","ts":2}\n',
        "docs/plans/202610/logs/1-x/status.jsonl": '{"key":"S2","ts":2}\n',
      },
      {
        ".bkit/friction.jsonl": '{"key":"F3","ts":3}\n',
        "docs/plans/202610/logs/1-x/status.jsonl": '{"key":"S3","ts":3}\n',
      },
    );
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 0 });
    expect((r.json?.resolved as Array<{ path: string }>).map((x) => x.path).sort()).toEqual([
      ".bkit/friction.jsonl",
      "docs/plans/202610/logs/1-x/status.jsonl",
    ]);
    expect(inRebase(dir)).toBe(false);
    for (const [f, keys] of [
      [".bkit/friction.jsonl", ["F", "F2", "F3"]],
      ["docs/plans/202610/logs/1-x/status.jsonl", ["S", "S2", "S3"]],
    ] as const) {
      const got = read(dir, f)
        .split("\n")
        .filter(Boolean)
        .map((l) => (JSON.parse(l) as { key: string }).key);
      expect(got.sort(), f).toEqual([...keys]);
    }
  });

  it("resolves a conflict in each of two replayed commits across rounds", async () => {
    const dir = makeRepo("two-commits");
    git(dir, "checkout", "-q", "-b", "feat");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"B","ts":2}\n' }, "feat 1");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"B3","ts":4}\n' }, "feat 2");
    git(dir, "checkout", "-q", "main");
    commit(dir, { "docs/knowledge.jsonl": '{"key":"C","ts":3}\n' }, "main");
    git(dir, "checkout", "-q", "feat");
    git(dir, "rebase", "main");
    const r = await run(dir, ["rebase"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 0 });
    expect(inRebase(dir)).toBe(false);
    expect(git(dir, "log", "--format=%s", "main..HEAD").out).toBe("feat 2\nfeat 1");
    const keys = read(dir, "docs/knowledge.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { key: string }).key);
    expect(keys.sort()).toEqual(["A", "B", "B3", "C"]);
  });
});

// ---------------------------------------------------------------------------
// rebase — a plan-closed branch with a leftover push
// ---------------------------------------------------------------------------

describe(
  "branches rebase: plan-closed branch with a leftover push",
  { timeout: GIT_TIMEOUT },
  () => {
    const PC_FID = "994-x";
    const PC_LOG = `docs/plans/202611/logs/${PC_FID}/plan-v2-reviewed.md`;
    const PC_PLAN = `docs/plans/202611/${PC_FID}-plan.md`;
    const PC_RULE = "plan file of this feature";

    /** `branch` carries `featCommits` one by one; `main` holds the plan close's copy. Rebase stopped. */
    function planClosed(
      name: string,
      branch: string,
      featCommits: Record<string, string>[],
      main: Record<string, string>,
    ): string {
      const dir = makeRepo(name);
      git(dir, "checkout", "-q", "-b", branch);
      featCommits.forEach((files, i) => commit(dir, files, `feat ${i + 1}`));
      git(dir, "checkout", "-q", "main");
      commit(dir, main, "plan close");
      git(dir, "checkout", "-q", branch);
      git(dir, "rebase", "main");
      return dir;
    }

    it("takes the rebase target's copy of a plan log both sides added, and completes the rebase", async () => {
      const dir = planClosed("pc-add", `feat/${PC_FID}`, [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({
        outcome: "resolved",
        resolved: [{ path: PC_LOG, how: "dev" }],
        refused: null,
      });
      expect(read(dir, PC_LOG)).toBe("dev copy\n");
      expect(inRebase(dir)).toBe(false);
      expect(r.err).toContain(`RESOLVED ${PC_LOG} — took the rebase target's copy`);
    });

    it("takes the target's copy in each round when the branch changed the plan log in a later commit", async () => {
      const dir = planClosed(
        "pc-later",
        `feat/${PC_FID}`,
        [{ [PC_LOG]: "v1\n" }, { [PC_LOG]: "v2\n" }],
        { [PC_LOG]: "dev copy\n" },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", refused: null });
      expect(read(dir, PC_LOG)).toBe("dev copy\n");
      expect(inRebase(dir)).toBe(false);
      const kept = Array.from(
        r.err.matchAll(
          new RegExp(
            `RESOLVED ${PC_LOG.replace(/[.]/g, "\\.")} — .*the branch's differing copy is kept at (\\S+)`,
            "g",
          ),
        ),
        (m) => m[1]!,
      );
      expect(kept).toHaveLength(2);
      // `commit` appends, so the second commit's copy is both lines.
      expect(kept.map((k) => fs.readFileSync(path.resolve(dir, k), "utf-8"))).toEqual([
        "v1\n",
        "v1\nv2\n",
      ]);
    });

    it("completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit", async () => {
      const branch = `feat/${PC_FID}`;
      const dir = makeRepo("pc-same");
      git(dir, "checkout", "-q", "-b", branch);
      commit(dir, { [PC_LOG]: "v1\n" }, "feat 1");
      // Replace (not append) so the branch tip ends on the target's exact bytes.
      fs.writeFileSync(path.join(dir, PC_LOG), "dev copy\n");
      git(dir, "add", "-A");
      git(dir, "commit", "-q", "-m", "feat 2");
      git(dir, "checkout", "-q", "main");
      commit(dir, { [PC_LOG]: "dev copy\n" }, "plan close");
      expect(git(dir, "rev-parse", `${branch}:${PC_LOG}`).out).toBe(
        git(dir, "rev-parse", `main:${PC_LOG}`).out,
      );
      git(dir, "checkout", "-q", branch);
      git(dir, "rebase", "main");
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", refused: null });
      expect(read(dir, PC_LOG)).toBe("dev copy\n");
      expect(inRebase(dir)).toBe(false);
    });

    it("settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass", async () => {
      const status = `docs/plans/202611/logs/${PC_FID}/status.jsonl`;
      const dir = planClosed(
        "pc-mixed",
        `feat/${PC_FID}`,
        [{ [PC_PLAN]: "branch plan\n", [status]: '{"key":"B","ts":2}\n' }],
        { [PC_PLAN]: "dev plan\n", [status]: '{"key":"C","ts":3}\n' },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", refused: null });
      expect(r.json?.resolved).toEqual(
        expect.arrayContaining([
          { path: PC_PLAN, how: "dev" },
          { path: status, how: "union" },
        ]),
      );
      expect(read(dir, PC_PLAN)).toBe("dev plan\n");
      const keys = read(dir, status)
        .split("\n")
        .filter(Boolean)
        .map((l) => (JSON.parse(l) as { key: string }).key);
      expect(keys.sort()).toEqual(["B", "C"]);
      expect(inRebase(dir)).toBe(false);
    });

    it("refuses another feature's plan log and names the rule in the reason", async () => {
      const other = "docs/plans/202611/logs/995-y/plan-v2-reviewed.md";
      const dir = planClosed("pc-other", `feat/${PC_FID}`, [{ [other]: "branch copy\n" }], {
        [other]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ outcome: "refused", refused: other, aborted: true });
      expect(r.json?.reason).toContain(PC_RULE);
      expect(inRebase(dir)).toBe(false);
    });

    it("refuses a code conflict beside the plan logs, leaving the plan log unresolved", async () => {
      const dir = planClosed(
        "pc-code",
        `feat/${PC_FID}`,
        [{ [PC_LOG]: "branch copy\n", "src.txt": "feat\n" }],
        { [PC_LOG]: "dev copy\n", "src.txt": "main\n" },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ outcome: "refused", refused: "src.txt", aborted: true });
      expect(r.json?.resolved).toEqual([]);
      expect(r.json?.reason).toContain(PC_RULE);
      expect(r.err).not.toContain(`RESOLVED ${PC_LOG}`);
      expect(inRebase(dir)).toBe(false);
    });

    it("keeps a differing branch copy larger than 1 MiB aside and names it", async () => {
      const big = `${"x".repeat(1024 * 1024 + 4096)}\nbranch edit\n`;
      const dir = planClosed("pc-big", `feat/${PC_FID}`, [{ [PC_LOG]: big }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(read(dir, PC_LOG)).toBe("dev copy\n");
      const named = /the branch's differing copy is kept at (\S+)/.exec(r.err);
      expect(named).not.toBeNull();
      expect(fs.statSync(path.resolve(dir, named![1]!)).size).toBe(Buffer.byteLength(big));
    });

    it("names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one", async () => {
      const logFile = `docs/plans/202611/logs/${PC_FID}/rebase-resolve-log.md`;
      const dir = planClosed("pc-rel", `feat/${PC_FID}`, [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase", `--log-file=${logFile}`]);
      expect(r.code).toBe(0);
      const line = read(dir, logFile)
        .split("\n")
        .find((l) => l.includes(`RESOLVED ${PC_LOG}`));
      expect(line).toBeDefined();
      const named = /the branch's differing copy is kept at (\S+)/.exec(line!);
      expect(named).not.toBeNull();
      expect(path.isAbsolute(named![1]!)).toBe(false);
      expect(named![1]!).toMatch(
        new RegExp(
          `^\\.git/bkit-outbox/${PC_FID}/dropped-logs/.+/${PC_LOG.replace(/[.]/g, "\\.")}$`,
        ),
      );
      expect(fs.readFileSync(path.resolve(dir, named![1]!), "utf-8")).toBe("branch copy\n");
      expect(read(dir, logFile)).not.toContain(dir);
    });

    it("gives a branch not named feat/{fid} no plan-log rule", async () => {
      const dir = planClosed("pc-branch", "feat", [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ outcome: "refused", refused: PC_LOG, aborted: true });
      expect(r.json?.reason).toContain(PC_RULE);
      expect(inRebase(dir)).toBe(false);
    });

    it("does not silently drop a later branch edit to the plan file when dev changed an adjacent line", async () => {
      const gap = Array.from({ length: 8 }, (_, i) => `filler ${i}\n`).join("");
      const base = `- [ ] TASK 1\n  detail one\n${gap}- [ ] TASK 3\n  detail three\n`;
      const dir = makeRepo("pc-adjacent");
      commit(dir, { [PC_PLAN]: base }, "plan close base");
      git(dir, "checkout", "-q", "-b", `feat/${PC_FID}`);
      write(dir, PC_PLAN, `- [x] TASK 1\n  detail one\n${gap}- [x] TASK 3\n  detail three\n`);
      git(dir, "add", "-A");
      git(dir, "commit", "-q", "-m", "build ticks");
      git(dir, "checkout", "-q", "main");
      write(
        dir,
        PC_PLAN,
        `- [ ] TASK 1\n  detail one edited on dev\n${gap}- [ ] TASK 3\n  detail three\n`,
      );
      git(dir, "add", "-A");
      git(dir, "commit", "-q", "-m", "dev edit");
      git(dir, "checkout", "-q", `feat/${PC_FID}`);
      git(dir, "rebase", "main");
      const r = await run(dir, ["rebase"]);
      const tick = "[x] TASK 3";
      const keptPaths = Array.from(r.err.matchAll(/\S*dropped-logs\S*/g), (m) =>
        path.resolve(dir, m[0].replace(/^[`'"(]+|[`'",.)]+$/g, "")),
      )
        .filter((t) => fs.existsSync(t))
        .filter((t) => fs.statSync(t).isFile());
      const planKept = read(dir, PC_PLAN).includes(tick);
      const copyKept = keptPaths.some((t) => fs.readFileSync(t, "utf-8").includes(tick));
      // Refused (code 3), or the tick survives in the plan file or in a kept copy that r.err names.
      expect([r.code === 3, planKept, copyKept]).toContain(true);
    });

    it("refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside", async () => {
      const dir = planClosed("pc-blocked", `feat/${PC_FID}`, [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      // A regular file where the feature's outbox folder goes makes the save fail with ENOTDIR.
      write(dir, `.git/bkit-outbox/${PC_FID}`, "not a folder\n");
      write(dir, "logs/.rebase-failed", "stale");
      const r = await run(dir, [
        "rebase",
        "--sentinel=logs/.rebase-failed",
        "--log-file=logs/rebase-resolve-log.md",
      ]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({
        outcome: "refused",
        refused: PC_LOG,
        aborted: true,
        sentinel: "logs/.rebase-failed",
      });
      expect(r.json?.reason).toContain("the branch's differing copy could not be kept aside");
      expect(inRebase(dir)).toBe(false);
      expect(read(dir, "logs/.rebase-failed")).toBe("");
      const logged = read(dir, "logs/rebase-resolve-log.md");
      expect(logged).toContain(
        `[bkit-rebase] REFUSE ${PC_LOG} — the branch's differing copy could not be kept aside`,
      );
      expect(logged).toContain("[bkit-rebase] ABORTED");
    });

    it("removes only the glob-named plan log dev deleted and keeps the feature's other logs", async () => {
      const logs = `docs/plans/202611/logs/${PC_FID}`;
      const glob = `${logs}/n*.md`;
      const others = { [`${logs}/notes.md`]: "notes\n", [`${logs}/n1.md`]: "one\n" };
      const dir = makeRepo("pc-glob");
      commit(dir, { [glob]: "base\n", ...others }, "logs base");
      git(dir, "checkout", "-q", "-b", `feat/${PC_FID}`);
      commit(dir, { [glob]: "branch edit\n" }, "feat 1");
      git(dir, "checkout", "-q", "main");
      git(dir, "--literal-pathspecs", "rm", "-q", "--", glob);
      git(dir, "commit", "-q", "-m", "plan close");
      git(dir, "checkout", "-q", `feat/${PC_FID}`);
      git(dir, "rebase", "main");
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", resolved: [{ path: glob, how: "dev" }] });
      const tracked = git(dir, "ls-tree", "-r", "--name-only", "HEAD").out.split("\n");
      expect(tracked).not.toContain(glob);
      for (const [f, body] of Object.entries(others)) {
        expect(tracked).toContain(f);
        expect(fs.existsSync(path.join(dir, f))).toBe(true);
        expect(read(dir, f)).toBe(body);
      }
    });

    it("gives a branch whose feat/ suffix is not a feature id no plan-log rule", async () => {
      const other = "docs/plans/202611/logs/995-y/x-plan.md";
      const dir = planClosed("pc-slug", "feat/logs/995-y/x", [{ [other]: "branch copy\n" }], {
        [other]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(3);
      expect(r.json).toMatchObject({ outcome: "refused", refused: other, aborted: true });
      expect(r.json?.reason).toContain(PC_RULE);
      expect(read(dir, other)).not.toBe("dev copy\n");
      expect(inRebase(dir)).toBe(false);
    });

    it("names the plan log whose rebase-target copy emptied the commit on the SKIPPED line", async () => {
      const dir = planClosed("pc-skip", `feat/${PC_FID}`, [{ [PC_LOG]: "branch copy\n" }], {
        [PC_LOG]: "dev copy\n",
      });
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ outcome: "resolved", skippedCommits: 1 });
      expect(r.err).toContain(
        `SKIPPED a commit emptied by taking the rebase target's copy of ${PC_LOG}`,
      );
      expect(r.err).not.toContain("its changes were already on the target");
    });

    it("names a plan log the branch deleted and dev edited on the SKIPPED line", async () => {
      const dir = makeRepo("pc-deleted");
      commit(dir, { [PC_LOG]: "base\n" }, "log base");
      git(dir, "checkout", "-q", "-b", `feat/${PC_FID}`);
      git(dir, "rm", "-q", "--", PC_LOG);
      git(dir, "commit", "-q", "-m", "feat 1");
      git(dir, "checkout", "-q", "main");
      commit(dir, { [PC_LOG]: "dev edit\n" }, "plan close");
      git(dir, "checkout", "-q", `feat/${PC_FID}`);
      git(dir, "rebase", "main");
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({
        outcome: "resolved",
        skippedCommits: 1,
        resolved: [{ path: PC_LOG, how: "dev" }],
      });
      expect(read(dir, PC_LOG)).toBe("base\ndev edit\n");
      expect(r.err).toContain(
        `SKIPPED a commit emptied by taking the rebase target's copy of ${PC_LOG}`,
      );
      expect(r.err).not.toContain("its changes were already on the target");
    });

    it("takes dev's copy of only the glob-named plan log and still unions the ledger its name matches", async () => {
      const logs = `docs/plans/202611/logs/${PC_FID}`;
      const glob = `${logs}/s*.jsonl`;
      const status = `${logs}/status.jsonl`;
      const dir = planClosed(
        "pc-glob-keep",
        `feat/${PC_FID}`,
        [{ [glob]: "branch\n", [status]: '{"key":"B","ts":2}\n' }],
        { [glob]: "dev\n", [status]: '{"key":"C","ts":3}\n' },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      // `s*.jsonl` sorts first, so its checkout runs while status.jsonl is still conflicted.
      expect(r.json?.resolved).toEqual([
        { path: glob, how: "dev" },
        { path: status, how: "union" },
      ]);
      expect(read(dir, glob)).toBe("dev\n");
      const keys = read(dir, status)
        .split("\n")
        .filter(Boolean)
        .map((l) => (JSON.parse(l) as { key: string }).key);
      expect(keys.sort()).toEqual(["B", "C"]);
    });

    it("keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder", async () => {
      const dir = planClosed(
        "pc-one-dir",
        `feat/${PC_FID}`,
        [{ [PC_LOG]: "branch copy\n" }, { [PC_PLAN]: "branch plan\n" }],
        { [PC_LOG]: "dev copy\n", [PC_PLAN]: "dev plan\n" },
      );
      const r = await run(dir, ["rebase"]);
      expect(r.code).toBe(0);
      const folders = Array.from(
        r.err.matchAll(/the branch's differing copy is kept at \S*\/dropped-logs\/([^/]+)\//g),
        (m) => m[1],
      );
      expect(folders).toHaveLength(2);
      expect(new Set(folders).size).toBe(1);
    });
  },
);

// ---------------------------------------------------------------------------
// anchor-stamp / anchor-read
// ---------------------------------------------------------------------------

describe("branches anchor-stamp", () => {
  it("prepends a well-formed block to an unstamped file", async () => {
    const dir = tmp("anchor");
    write(dir, "design.md", "# Some Design\n\nBody.\n");
    const r = await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc123def"]);
    expect(r.code).toBe(0);
    expect(read(dir, "design.md")).toBe(
      "<!-- bkit:anchor\nbaseSha: abc123def\nbaseRef: origin/dev\n-->\n# Some Design\n\nBody.\n",
    );
    expect(r.json).toEqual({
      file: "design.md",
      baseSha: "abc123def",
      baseRef: "origin/dev",
      designPath: null,
      designBaseSha: null,
      bkitVersion: null,
      bkitLatest: null,
      bkitOutdated: null,
      bkitAdvisory: null,
      changed: true,
    });
  });

  it("records the bkit release, and warns visibly under the block when it is outdated", async () => {
    const dir = tmp("anchor");
    git(dir, "init", "-q");
    write(dir, ".bkit/version", JSON.stringify({ pinnedVersion: "5.0.0", canonicalHashes: {} }));
    const cache = path.join(dir, ".git", "bkit-latest-version.json");
    fs.writeFileSync(cache, JSON.stringify({ latest: "5.1.0", checkedAt: Date.now() }));
    write(dir, "report.md", "<!-- Note: report -->\n# Audit\n");
    const r = await run(
      dir,
      ["anchor-stamp", "--file=report.md", "--base-sha=abc", "--base-ref=dev"],
      { BKIT_NO_UPDATE_CHECK: "" },
    );
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ bkitVersion: "5.0.0", bkitLatest: "5.1.0", bkitOutdated: true });
    expect(r.err).toContain("running bkit 5.0.0; 5.1.0 is out");
    const stamped = read(dir, "report.md");
    expect(stamped).toMatch(
      /^<!-- bkit:anchor\nbaseSha: abc\nbaseRef: dev\nbkitVersion: 5\.0\.0\nbkitLatest: 5\.1\.0\n-->\n\n> \*\*Outdated bkit:\*\* generated with bkit 5\.0\.0 while 5\.1\.0 was out.*<!-- bkit:outdated -->\n\n<!-- Note: report -->\n# Audit\n$/,
    );
    const back = await run(dir, ["anchor-read", "--file=report.md", "--field=bkitVersion"], {
      BKIT_NO_UPDATE_CHECK: "",
    });
    expect(back.json).toMatchObject({ value: "5.0.0", bkitLatest: "5.1.0" });

    // After an upgrade the next stamp drops the warning instead of stacking a second.
    write(dir, ".bkit/version", JSON.stringify({ pinnedVersion: "5.1.0", canonicalHashes: {} }));
    const again = await run(
      dir,
      ["anchor-stamp", "--file=report.md", "--base-sha=abc", "--base-ref=dev"],
      { BKIT_NO_UPDATE_CHECK: "" },
    );
    expect(again.json).toMatchObject({ bkitOutdated: false, bkitAdvisory: null });
    expect(read(dir, "report.md")).toBe(
      "<!-- bkit:anchor\nbaseSha: abc\nbaseRef: dev\nbkitVersion: 5.1.0\nbkitLatest: 5.1.0\n-->\n\n<!-- Note: report -->\n# Audit\n",
    );
  });

  it("writes the outdated warning the way prettier formats it, and re-stamps it stably", async () => {
    const outdated = { version: "5.0.0", latest: "5.1.0", outdated: true, advisory: "x" };
    const current = { version: "5.1.0", latest: "5.1.0", outdated: false, advisory: null };
    const options = {
      ...(await prettier.resolveConfig(path.join(REPO_ROOT, "README.md"))),
      parser: "markdown",
    };
    for (const body of ["# Title\n\nBody.\n", "\n# Title\n\nBody.\n"]) {
      const once = stampAnchor(body, "abc", undefined, "dev", outdated);
      expect(await prettier.check(once, options)).toBe(true);
      expect(stampAnchor(once, "abc", undefined, "dev", outdated)).toBe(once);
      expect(
        await prettier.check(stampAnchor(once, "abc", undefined, "dev", current), options),
      ).toBe(true);
    }
  });

  it("stamps an empty bkitLatest and no warning when the newest release is unknown", async () => {
    const dir = tmp("anchor");
    write(dir, ".bkit/version", JSON.stringify({ pinnedVersion: "5.0.0", canonicalHashes: {} }));
    write(dir, "design.md", "# D\n");
    const r = await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc"], {
      BKIT_NO_UPDATE_CHECK: "1",
    });
    expect(r.json).toMatchObject({ bkitVersion: "5.0.0", bkitLatest: null, bkitOutdated: null });
    expect(read(dir, "design.md")).toBe(
      "<!-- bkit:anchor\nbaseSha: abc\nbaseRef: origin/dev\nbkitVersion: 5.0.0\nbkitLatest: \n-->\n# D\n",
    );
  });

  it("--base-ref stamps the given ref instead of origin/dev (audit reports)", async () => {
    const dir = tmp("anchor");
    write(dir, "report.md", "<!-- Note: report -->\n# Audit\n");
    const r = await run(dir, [
      "anchor-stamp",
      "--file=report.md",
      "--base-sha=abc123def",
      "--base-ref=feat/x",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ baseSha: "abc123def", baseRef: "feat/x" });
    expect(read(dir, "report.md")).toBe(
      "<!-- bkit:anchor\nbaseSha: abc123def\nbaseRef: feat/x\n-->\n<!-- Note: report -->\n# Audit\n",
    );
    const back = await run(dir, ["anchor-read", "--file=report.md", "--field=baseRef"]);
    expect(back.json).toMatchObject({ value: "feat/x" });
  });

  it("is idempotent: stamping twice with the same args is byte-identical", async () => {
    const dir = tmp("anchor");
    write(dir, "design.md", "# Some Design\n\nBody.\n");
    await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc123def"]);
    const once = read(dir, "design.md");
    const r = await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc123def"]);
    expect(r.code).toBe(0);
    expect(read(dir, "design.md")).toBe(once);
    expect(r.json?.changed).toBe(false);
  });

  it("re-stamping with a different base replaces the block instead of adding a second", async () => {
    const dir = tmp("anchor");
    write(dir, "design.md", "# Some Design\n");
    await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=abc123"]);
    await run(dir, ["anchor-stamp", "--file=design.md", "--base-sha=zzz999"]);
    const body = read(dir, "design.md");
    expect(body.split("\n").filter((l) => l === "<!-- bkit:anchor")).toHaveLength(1);
    expect(body).toContain("baseSha: zzz999\n");
    expect(body).not.toContain("baseSha: abc123\n");
  });

  it("plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither", async () => {
    const dir = tmp("anchor");
    write(dir, "docs/plans/202608/x-design.md", "# Design\n");
    write(dir, "plan.md", "# Plan\n");
    await run(dir, ["anchor-stamp", "--file=docs/plans/202608/x-design.md", "--base-sha=def456"]);
    const r = await run(dir, [
      "anchor-stamp",
      "--file=plan.md",
      "--base-sha=abc123",
      "--design=docs/plans/202608/x-design.md",
    ]);
    expect(r.json).toMatchObject({
      designPath: "docs/plans/202608/x-design.md",
      designBaseSha: "def456",
    });
    expect(read(dir, "plan.md")).toContain(
      "designPath: docs/plans/202608/x-design.md\ndesignBaseSha: def456\n-->\n",
    );
    const design = read(dir, "docs/plans/202608/x-design.md");
    expect(design).not.toContain("designPath:");
    expect(design).not.toContain("designBaseSha:");
  });

  it("--design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha", async () => {
    const dir = tmp("anchor");
    write(dir, "plan.md", "# Plan\n");
    await run(dir, ["anchor-stamp", "--file=plan.md", "--base-sha=abc", "--design=nope.md"]);
    expect(read(dir, "plan.md")).not.toContain("designPath:");
    write(dir, "old-design.md", "# Old design, no anchor\n");
    const r = await run(dir, [
      "anchor-stamp",
      "--file=plan.md",
      "--base-sha=abc",
      "--design=old-design.md",
    ]);
    expect(r.json).toMatchObject({ designPath: "old-design.md", designBaseSha: "" });
    expect(read(dir, "plan.md")).toContain("designBaseSha: \n");
  });

  it("fails closed on an empty --base-sha and writes nothing", async () => {
    const dir = tmp("anchor");
    write(dir, "plan.md", "# Plan\n");
    const r = await run(dir, ["anchor-stamp", "--file=plan.md", "--base-sha="]);
    expect(r.code).toBe(2);
    expect(read(dir, "plan.md")).toBe("# Plan\n");
  });

  it("fails closed on a missing file", async () => {
    const dir = tmp("anchor");
    const r = await run(dir, ["anchor-stamp", "--file=does-not-exist.md", "--base-sha=abc123"]);
    expect(r.code).toBe(13);
    expect(fs.existsSync(path.join(dir, "does-not-exist.md"))).toBe(false);
  });

  it("two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard)", async () => {
    const dir = tmp("anchor");
    write(dir, "a.md", "# Same content\n\nBody.\n");
    write(dir, "b.md", "# Same content\n\nBody.\n");
    await run(dir, ["anchor-stamp", "--file=a.md", "--base-sha=abc123"]);
    await run(dir, ["anchor-stamp", "--file=b.md", "--base-sha=abc123"]);
    expect(read(dir, "a.md")).toBe(read(dir, "b.md"));
  });

  it("strips an unterminated block to the end of the file, as sed's range does", () => {
    expect(stampAnchor("# T\n<!-- bkit:anchor\nbaseSha: x\nrest\n", "n")).toBe(
      "<!-- bkit:anchor\nbaseSha: n\nbaseRef: origin/dev\n-->\n# T\n",
    );
  });

  const STAMPED = "<!-- bkit:anchor\nbaseSha: n\nbaseRef: origin/dev\n-->\n";
  it.each([
    ["empty file", "", STAMPED],
    ["no trailing newline (kept as-is)", "# Title\nlast line", `${STAMPED}# Title\nlast line`],
    [
      "two blocks (both removed)",
      "<!-- bkit:anchor\nbaseSha: one\n-->\n# Doc\n<!-- bkit:anchor\nbaseSha: two\n-->\ntail\n",
      `${STAMPED}# Doc\ntail\n`,
    ],
    [
      "close on the line after open (body line kept)",
      "<!-- bkit:anchor\n-->\nbaseSha: outside\n",
      `${STAMPED}baseSha: outside\n`,
    ],
    [
      "inline lookalike marker is not a block",
      "# Plan\n\nbaseSha: x\n<!-- bkit:anchor -->\n",
      `${STAMPED}# Plan\n\nbaseSha: x\n<!-- bkit:anchor -->\n`,
    ],
    ["empty field block", "<!-- bkit:anchor\nbaseSha: \n-->\n", STAMPED],
  ])("stampAnchor: %s", (_, input, expected) => {
    expect(stampAnchor(input, "n")).toBe(expected);
  });
});

describe("branches anchor-read", { timeout: GIT_TIMEOUT }, () => {
  it("round-trips every field", async () => {
    const dir = tmp("anchor");
    write(dir, "d.md", "# D\n");
    await run(dir, ["anchor-stamp", "--file=d.md", "--base-sha=def456"]);
    write(dir, "plan.md", "# Plan\n");
    await run(dir, ["anchor-stamp", "--file=plan.md", "--base-sha=abc123", "--design=d.md"]);
    const r = await run(dir, ["anchor-read", "--file=plan.md", "--field=baseRef"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      baseSha: "abc123",
      baseRef: "origin/dev",
      designPath: "d.md",
      designBaseSha: "def456",
      bkitVersion: null,
      bkitLatest: null,
      value: "origin/dev",
      skip: null,
      landed: null,
      against: null,
    });
  });

  it("is silent on an unstamped file: a baseSha-shaped body line is not the anchor", async () => {
    const dir = tmp("anchor");
    write(dir, "plan.md", "# Plan\n\nbaseSha: not-really-an-anchor\n");
    const r = await run(dir, ["anchor-read", "--file=plan.md", "--field=baseSha"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ baseSha: null, value: null });
  });

  it("matches only inside the block, and the first occurrence wins", () => {
    expect(
      readAnchor("baseSha: body\n<!-- bkit:anchor\nbaseSha: one\nbaseSha: two\n-->\n"),
    ).toEqual({
      baseSha: "one",
    });
  });

  it("exits 13 on a missing file and 2 on an unknown field", async () => {
    const dir = tmp("anchor");
    expect((await run(dir, ["anchor-read", "--file=nope.md"])).code).toBe(13);
    write(dir, "p.md", "# P\n");
    expect((await run(dir, ["anchor-read", "--file=p.md", "--field=bogus"])).code).toBe(2);
  });

  describe("--against (build's Plan Current trigger)", () => {
    async function planRepo() {
      const { origin, clone } = withOrigin("against");
      const base = sha(clone);
      write(clone, "docs/plans/202610/1-x-plan.md", "# Plan\n");
      await run(clone, [
        "anchor-stamp",
        "--file=docs/plans/202610/1-x-plan.md",
        `--base-sha=${base}`,
      ]);
      return { origin, clone, base, plan: "docs/plans/202610/1-x-plan.md" };
    }

    it("skips (12) with no plan file", async () => {
      const { clone } = await planRepo();
      const r = await run(clone, ["anchor-read", "--file=missing-plan.md", "--against=origin/dev"]);
      expect(r.code).toBe(12);
      expect(r.json).toMatchObject({ skip: "no-file" });
    });

    it("skips (12) with no anchor", async () => {
      const { clone } = await planRepo();
      write(clone, "bare-plan.md", "# Plan\n");
      const r = await run(clone, ["anchor-read", "--file=bare-plan.md", "--against=origin/dev"]);
      expect(r.code).toBe(12);
      expect(r.json).toMatchObject({ skip: "no-anchor" });
    });

    it("skips (12) when the base is unreachable in this clone", async () => {
      const { clone } = await planRepo();
      write(clone, "p.md", "# P\n");
      await run(clone, ["anchor-stamp", "--file=p.md", `--base-sha=${"f".repeat(40)}`]);
      const r = await run(clone, ["anchor-read", "--file=p.md", "--against=origin/dev"]);
      expect(r.code).toBe(12);
      expect(r.json).toMatchObject({ skip: "unreachable" });
    });

    it("skips (12) when nothing landed since the base", async () => {
      const { clone, plan } = await planRepo();
      const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against=origin/dev"]);
      expect(r.code).toBe(12);
      expect(r.json).toMatchObject({ skip: "nothing-landed" });
    });

    it("runs (0) with the landed path count once dev moved", async () => {
      const { origin, clone, plan, base } = await planRepo();
      landOnDev(origin, { "src.txt": "moved\n", "new.txt": "n\n" });
      git(clone, "fetch", "-q", "origin", "dev");
      const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against=origin/dev"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ baseSha: base, skip: null, landed: 2 });
    });

    it("errors (2) when the --against ref does not exist, instead of skipping", async () => {
      const { clone, plan } = await planRepo();
      const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against=origin/nope"]);
      expect(r.code).toBe(2);
    });

    describe("--against-dev-base (the dev a feature branch is based on)", () => {
      it("sees a landing on local dev that is not pushed yet (#1220)", async () => {
        const { clone, plan, base } = await planRepo();
        // Commits the plan file too: two paths landed on local dev only.
        commit(clone, { "src.txt": "local only\n" }, "local landing");
        const pushedOnly = await run(clone, [
          "anchor-read",
          `--file=${plan}`,
          "--against=origin/dev",
        ]);
        expect(pushedOnly.json).toMatchObject({ skip: "nothing-landed" });
        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
        expect(r.code).toBe(0);
        expect(r.json).toMatchObject({ baseSha: base, skip: null, landed: 2, against: "dev" });
      });

      it("compares with origin/dev when local dev is behind it", async () => {
        const { origin, clone, plan } = await planRepo();
        landOnDev(origin, { "new.txt": "n\n" });
        git(clone, "fetch", "-q", "origin", "dev");
        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
        expect(r.code).toBe(0);
        expect(r.json).toMatchObject({ skip: null, landed: 1, against: "origin/dev" });
      });

      it("names the ref it skipped on when local dev and origin/dev match", async () => {
        const { clone, plan } = await planRepo();
        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
        expect(r.code).toBe(12);
        expect(r.json).toMatchObject({ skip: "nothing-landed", against: "origin/dev" });
      });

      it("errors (2) when --against is given as well", async () => {
        const { clone, plan } = await planRepo();
        const r = await run(clone, [
          "anchor-read",
          `--file=${plan}`,
          "--against=origin/dev",
          "--against-dev-base",
        ]);
        expect(r.code).toBe(2);
      });
    });
  });

  it.each([
    [
      "two blocks: the first block's value wins",
      "<!-- bkit:anchor\nbaseSha: one\n-->\n# Doc\n<!-- bkit:anchor\nbaseSha: two\n-->\ntail\n",
      { baseSha: "one" },
    ],
    [
      "an unterminated block runs to the end of the file",
      "# Doc\n<!-- bkit:anchor\nbaseSha: x\nbody after\n",
      { baseSha: "x" },
    ],
    [
      "a field after the close line is outside the block",
      "<!-- bkit:anchor\n-->\nbaseSha: outside\n",
      {},
    ],
    [
      "an empty field reads as the empty string",
      "<!-- bkit:anchor\nbaseSha: \n-->\n",
      { baseSha: "" },
    ],
    ["an empty file has no fields", "", {}],
  ])("readAnchor: %s", (_, input, expected) => {
    expect(readAnchor(input)).toEqual(expected);
  });
});

// ---------------------------------------------------------------------------
// push
// ---------------------------------------------------------------------------

describe("branches push", { timeout: GIT_TIMEOUT }, () => {
  const ghStub = () =>
    stubBin({
      gh: 'echo "$@" >> "$GH_STUB_LOG"\nprintf \'%s\' "$GH_STUB_OUT"\nexit "${GH_STUB_EXIT:-0}"',
    });

  function feature(name: string) {
    const { origin, clone } = withOrigin(name);
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "a.txt": "a\n" }, "feat(1-x): work");
    return { origin, clone };
  }
  const remoteSha = (origin: string, ref: string) => git(origin, "rev-parse", ref).out;

  it("pushes a feature branch with --force-with-lease and reports the ref pushed", async () => {
    const { origin, clone } = feature("push-feat");
    const r = await run(clone, ["push", "--mode=feature"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      pushed: true,
      ref: "feat/1-x",
      sha: sha(clone),
      lockHolder: null,
      forced: true,
      skipped: null,
      prNumber: null,
      replayed: false,
      mergedDev: false,
      localDev: null,
    });
    expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
    // A rebased (rewritten) branch still pushes: that is what the lease is for.
    git(clone, "commit", "-q", "--amend", "-m", "feat(1-x): reworded");
    expect((await run(clone, ["push", "--mode=feature"])).code).toBe(0);
    expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
  });

  it("refuses a dev push with no shared-checkout record (exit 20) and pushes nothing", async () => {
    const { origin, clone } = withOrigin("push-dev-norecord");
    const before = sha(origin, "dev");
    commit(clone, { "a.txt": "a\n" }, "docs: x");
    const r = await run(clone, ["push", "--mode=dev"]);
    expect(r.code).toBe(20);
    expect(r.json).toMatchObject({ pushed: false, ref: null });
    expect(sha(origin, "dev")).toBe(before);
    const named = await run(clone, ["push", "--mode=dev", "--fid=gone"]);
    expect(named.code).toBe(20);
    expect(sha(origin, "dev")).toBe(before);
  });

  it("a feature-mode push of an amended dev is refused rather than forced", async () => {
    const { origin, clone } = withOrigin("push-dev-amended");
    commit(clone, { "a.txt": "a\n" }, "docs: x");
    git(clone, "push", "-q", "origin", "dev");
    git(clone, "commit", "-q", "--amend", "-m", "docs: rewritten");
    const again = await run(clone, ["push", "--mode=feature"]);
    expect(again.code).toBe(8);
    expect(again.json).toMatchObject({ pushed: false, ref: null });
    expect(sha(origin, "dev")).not.toBe(sha(clone));
  });

  it("pushes when the pre-push hook prints more than Node's 1MB default", async () => {
    const { origin, clone } = feature("push-chatty-hook");
    const hook = path.join(clone, ".git", "hooks", "pre-push");
    fs.writeFileSync(hook, "#!/bin/sh\nhead -c 2097152 /dev/zero | tr '\\0' x\necho\nexit 0\n");
    fs.chmodSync(hook, 0o755);
    const r = await run(clone, ["push", "--mode=feature"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: "feat/1-x" });
    expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
  });

  it("pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs", async () => {
    const installLockHook = (repoDir: string) => {
      const hook = path.join(repoDir, ".git", "hooks", "pre-push");
      fs.writeFileSync(
        hook,
        [
          "#!/bin/sh",
          'if [ -n "$LOCAL_STACK_LOCK_STATUS_FILE" ]; then',
          "  printf 'lock=tests\\noutcome=acquired\\nholder=\\nwait_ms=120\\nheld_ms=480\\nslots=2\\n' > \"$LOCAL_STACK_LOCK_STATUS_FILE\"",
          "fi",
          "exit 0",
          "",
        ].join("\n"),
      );
      fs.chmodSync(hook, 0o755);
    };
    const readStatusRows = (file: string) =>
      fs
        .readFileSync(file, "utf-8")
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line) as Record<string, unknown>);

    // 1. Subdirectory invocation on a feature branch still records branches-push test-span.
    const { clone: featClone } = feature("push-subdir-span");
    installLockHook(featClone);
    const featStatus = path.join(
      featClone,
      "docs",
      "plans",
      "202612",
      "logs",
      "1-x",
      "status.jsonl",
    );
    fs.mkdirSync(path.dirname(featStatus), { recursive: true });
    fs.writeFileSync(
      featStatus,
      `${JSON.stringify({
        type: "workflow-started",
        workflow: "build",
        at: "2026-12-15T10:00:00.000Z",
      })}\n`,
    );
    const sub = path.join(featClone, "packages", "sub");
    fs.mkdirSync(sub, { recursive: true });

    const featRes = await run(sub, ["push", "--mode=feature"]);
    expect(featRes.code).toBe(0);
    expect(readStatusRows(featStatus).find((row) => row.type === "test-span")).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "branches-push",
      testMs: 480,
      lockWaitMs: 120,
      outcome: "acquired",
      slots: 2,
    });

    // 2. Shared dev fast-forward push passes rec.fid so multiple active status logs disambiguate.
    const { clone: devClone } = withOrigin("push-shared-dev-span", true);
    installLockHook(devClone);
    const targetFid = "650-own-push";
    writeRecord(devClone, newRecord(devClone, targetFid, "dev"));
    commit(devClone, { "own.txt": "own\n" }, "feat(650-own-push): own commit");
    appendRecordCommit(devClone, targetFid, sha(devClone));

    const ownStatus = path.join(
      devClone,
      "docs",
      "plans",
      "202612",
      "logs",
      targetFid,
      "status.jsonl",
    );
    const otherStatus = path.join(
      devClone,
      "docs",
      "plans",
      "202612",
      "logs",
      "999-other",
      "status.jsonl",
    );
    for (const file of [ownStatus, otherStatus]) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(
        file,
        `${JSON.stringify({
          type: "workflow-started",
          workflow: "build",
          at: "2026-12-15T10:00:00.000Z",
        })}\n`,
      );
    }

    const devRes = await run(devClone, ["push", "--mode=dev", `--fid=${targetFid}`]);
    expect(devRes.code).toBe(0);
    expect(readStatusRows(ownStatus).find((row) => row.type === "test-span")).toMatchObject({
      type: "test-span",
      workflow: "build",
      step: "branches-push",
      testMs: 480,
      lockWaitMs: 120,
      outcome: "acquired",
      slots: 2,
    });
    expect(readStatusRows(otherStatus).some((row) => row.type === "test-span")).toBe(false);
  });

  it("runs exactly one git push", async () => {
    const { clone } = feature("push-once");
    const log = path.join(tmp("log"), "calls");
    const bin = stubBin({
      git: `[ "$1" = push ] && echo push >> "${log}"\nexec "${REAL_GIT}" "$@"`,
    });
    expect(
      (await run(clone, ["push", "--mode=feature", "--set-upstream"], { PATH: withBin(bin) })).code,
    ).toBe(0);
    expect(fs.readFileSync(log, "utf-8")).toBe("push\n");
  });

  it("--set-upstream records the upstream", async () => {
    const { clone } = feature("push-u");
    await run(clone, ["push", "--mode=feature", "--set-upstream"]);
    expect(git(clone, "config", "branch.feat/1-x.remote").out).toBe("origin");
  });

  it("refuses with no branch checked out", async () => {
    const { clone } = feature("push-detached");
    git(clone, "checkout", "-q", "--detach");
    const r = await run(clone, ["push", "--mode=feature"]);
    expect(r.code).toBe(5);
  });

  it("--mode=dev refuses a feature checkout", async () => {
    const { clone } = feature("push-notdev");
    expect((await run(clone, ["push", "--mode=dev"])).code).toBe(9);
  });

  it("--require-ci refuses a HEAD carrying a skip-CI token, in any spelling", async () => {
    const { origin, clone } = feature("push-skipci");
    for (const token of ["[skip ci]", "[CI SKIP]", "[no ci]", "[skip actions]", "[actions skip]"]) {
      git(clone, "commit", "-q", "--allow-empty", "-m", `chore(1-x): close bkit ${token}`);
      const r = await run(clone, ["push", "--mode=feature", "--require-ci"]);
      expect(r.code, token).toBe(6);
      expect(r.json).toMatchObject({ pushed: false, skipped: "skip-ci" });
    }
    expect(git(origin, "rev-parse", "--verify", "--quiet", "feat/1-x").ok).toBe(false);
    git(clone, "commit", "-q", "--allow-empty", "-m", "chore(1-x): close-workflow");
    expect((await run(clone, ["push", "--mode=feature", "--require-ci"])).code).toBe(0);
  });

  /** A feature branch and dev that both appended a row to a ledger outside docs/. */
  function ledgerDiverged(name: string) {
    const { origin, clone } = withOrigin(name);
    landOnDev(origin, { ".bkit/issues.jsonl": '{"key":"A"}\n' });
    git(clone, "pull", "-q", "origin", "dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { ".bkit/issues.jsonl": '{"key":"B"}\n' }, "feat(1-x): work");
    landOnDev(origin, { ".bkit/issues.jsonl": '{"key":"C"}\n' }, "docs: dev row bkit [skip ci]");
    return { origin, clone };
  }

  it("--require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict", async () => {
    const { origin, clone } = ledgerDiverged("push-ledger-merge");
    const r = await run(clone, ["push", "--mode=feature", "--require-ci"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, mergedDev: true, sha: sha(clone) });
    expect(remoteSha(origin, "feat/1-x")).toBe(sha(clone));
    expect(git(clone, "merge-base", "--is-ancestor", "origin/dev", "HEAD").ok).toBe(true);
    const keys = read(clone, ".bkit/issues.jsonl")
      .split("\n")
      .filter(Boolean)
      .map((l) => (JSON.parse(l) as { key: string }).key);
    expect(keys.sort()).toEqual(["A", "B", "C"]);
  });

  it("--require-ci pushes as-is when dev has not moved", async () => {
    const { clone } = feature("push-dev-still");
    const before = sha(clone);
    const r = await run(clone, ["push", "--mode=feature", "--require-ci"]);
    expect(r.json).toMatchObject({ pushed: true, mergedDev: false, sha: before });
  });

  it("--mode=feature without --require-ci never merges dev (ship's force-push)", async () => {
    const { clone } = ledgerDiverged("push-no-ci");
    const before = sha(clone);
    const r = await run(clone, ["push", "--mode=feature"]);
    expect(r.json).toMatchObject({ pushed: true, mergedDev: false, sha: before });
  });

  it("--require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers", async () => {
    const { origin, clone } = ledgerDiverged("push-code-conflict");
    commit(clone, { "src.txt": "branch\n" }, "feat(1-x): code");
    landOnDev(origin, { "src.txt": "dev\n" });
    const before = sha(clone);
    const r = await run(clone, ["push", "--mode=feature", "--require-ci"]);
    expect(r.code).toBe(11);
    expect(r.json).toMatchObject({ pushed: false });
    expect(sha(clone)).toBe(before);
    expect(fs.existsSync(path.join(clone, ".git/MERGE_HEAD"))).toBe(false);
    expect(git(origin, "rev-parse", "--verify", "-q", "refs/heads/feat/1-x").ok).toBe(false);
  });

  it("--require-ci also reads the message body, as the HEAD-Subject Assertion did", async () => {
    const { clone } = feature("push-body");
    git(clone, "commit", "-q", "--allow-empty", "-m", "chore(1-x): close", "-m", "body [skip ci]");
    expect((await run(clone, ["push", "--mode=feature", "--require-ci"])).code).toBe(6);
  });

  it("--mode=abort never pushes into an open PR, and says what was not pushed", async () => {
    const { origin, clone } = feature("abort-open");
    const log = path.join(tmp("log"), "gh");
    const r = await run(clone, ["push", "--mode=abort"], {
      PATH: withBin(ghStub()),
      GH_STUB_LOG: log,
      GH_STUB_OUT: '[{"number":12,"state":"OPEN"}]',
    });
    expect(r.code).toBe(7);
    expect(r.json).toEqual({
      pushed: false,
      ref: null,
      sha: null,
      forced: false,
      skipped: "open-pr",
      lockHolder: null,
      prNumber: 12,
      replayed: false,
      mergedDev: false,
      localDev: null,
    });
    expect(fs.readFileSync(log, "utf-8")).toContain(
      "pr list --head feat/1-x --state open --json number,state",
    );
    expect(git(origin, "rev-parse", "--verify", "--quiet", "feat/1-x").ok).toBe(false);
  });

  it("--mode=abort pushes when the branch has no open PR", async () => {
    const { clone } = feature("abort-none");
    const r = await run(clone, ["push", "--mode=abort"], {
      PATH: withBin(ghStub()),
      GH_STUB_LOG: path.join(tmp("log"), "gh"),
      GH_STUB_OUT: "[]",
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: "feat/1-x", forced: true });
  });

  it("--mode=abort hands the probe to MCP (80) when gh fails", async () => {
    const { origin, clone } = feature("abort-ghfail");
    const r = await run(clone, ["push", "--mode=abort"], {
      PATH: withBin(ghStub()),
      GH_STUB_LOG: path.join(tmp("log"), "gh"),
      GH_STUB_OUT: "",
      GH_STUB_EXIT: "1",
    });
    expect(r.code).toBe(80);
    expect(r.err).toContain("--open-pr");
    expect(git(origin, "rev-parse", "--verify", "--quiet", "feat/1-x").ok).toBe(false);
  });

  it("--mode=abort hands the probe to MCP (80) when gh is not installed", async () => {
    const { clone } = feature("abort-nogh");
    const bin = tmp("only-git");
    fs.symlinkSync(REAL_GIT, path.join(bin, "git"));
    const r = await run(clone, ["push", "--mode=abort"], { PATH: bin });
    expect(r.code).toBe(80);
    expect(r.err).toContain("gh is not available");
  });

  it("--open-pr carries the MCP answer and skips gh", async () => {
    const { clone } = feature("abort-mcp");
    const log = path.join(tmp("log"), "gh");
    const env = { PATH: withBin(ghStub()), GH_STUB_LOG: log, GH_STUB_OUT: "garbage" };
    const open = await run(clone, ["push", "--mode=abort", "--open-pr=5"], env);
    expect(open.code).toBe(7);
    expect(open.json).toMatchObject({ prNumber: 5 });
    expect((await run(clone, ["push", "--mode=abort", "--open-pr=none"], env)).code).toBe(0);
    expect(fs.existsSync(log)).toBe(false);
    expect((await run(clone, ["push", "--mode=abort", "--open-pr=abc"], env)).code).toBe(2);
  });

  it("--mode=abort on dev pushes plainly without probing", async () => {
    const { clone } = withOrigin("abort-dev");
    commit(clone, { "a.txt": "a\n" }, "docs: x");
    const log = path.join(tmp("log"), "gh");
    const r = await run(clone, ["push", "--mode=abort"], {
      PATH: withBin(ghStub()),
      GH_STUB_LOG: log,
      GH_STUB_OUT: "[]",
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ ref: "dev", forced: false });
    expect(fs.existsSync(log)).toBe(false);
  });

  it("rejects an unknown mode", async () => {
    const { clone } = feature("push-mode");
    expect((await run(clone, ["push", "--mode=sideways"])).code).toBe(2);
  });

  it("the own-commit replay log names a manual step, not git pull --rebase", async () => {
    const fid = "650-own-push";
    const { origin, clone } = withOrigin("replay-advice", true);
    // A foreign commit ahead of the run makes the push replay the run's commit as a copy.
    commit(clone, { "foreign-before.txt": "f\n" }, "foreign: made before the run");
    writeRecord(clone, newRecord(clone, fid, "dev"));
    commit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
    appendRecordCommit(clone, fid, sha(clone));
    const r = await run(clone, ["push", "--mode=dev"]);
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, replayed: true, sha: sha(origin, "dev") });
    expect(r.err).not.toContain("git pull --rebase");
    expect(r.err).toContain("still holds the originals");
    expect(r.err).toContain("localDev");
  });

  /** A clone on dev with the run's record and its one recorded commit. */
  function inPlace(name: string, gates = false) {
    const fid = "650-own-push";
    const { origin, clone } = withOrigin(name, gates);
    writeRecord(clone, newRecord(clone, fid, "dev"));
    commit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
    appendRecordCommit(clone, fid, sha(clone));
    return { origin, clone };
  }

  it("--mode=dev replay emits localDev with the routine debug wording", async () => {
    const { origin, clone } = inPlace("localdev-replay", true);
    // origin/dev moved, so the push replays the run's commit as a copy.
    landOnDev(origin, { "other.txt": "o\n" });
    const local = sha(clone);
    const r = await run(clone, ["push", "--mode=dev"]);
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      replayed: true,
      localDev: { state: "divergent", ahead: 1, behind: 2 },
    });
    const { line } = r.json?.localDev as { line: string };
    expect(line).toContain("expected after a debug run on dev");
    expect(line).toContain(sha(origin, "dev").slice(0, 7));
    expect(sha(clone, "dev")).toBe(local);
  });

  it("--mode=dev plain push emits localDev equal", async () => {
    const { origin, clone } = inPlace("localdev-plain");
    const r = await run(clone, ["push", "--mode=dev"]);
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      pushed: true,
      replayed: false,
      localDev: { state: "equal", to: sha(origin, "dev") },
    });
  });

  it("--mode=dev with nothing to push still emits localDev", async () => {
    const { origin, clone } = inPlace("localdev-nothing");
    expect((await run(clone, ["push", "--mode=dev"])).code).toBe(0);
    landOnDev(origin, { "other.txt": "o\n" });
    const r = await run(clone, ["push", "--mode=dev"]);
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({
      pushed: false,
      skipped: "no-run-commits",
      localDev: { state: "fast-forwarded", to: sha(origin, "dev") },
    });
    expect(sha(clone, "dev")).toBe(sha(origin, "dev"));
  });

  it("a feature-branch push emits localDev null and fetches no dev", async () => {
    const { origin, clone } = feature("localdev-feature");
    landOnDev(origin, { "other.txt": "o\n" });
    const dev = sha(clone, "dev");
    const tracked = sha(clone, "origin/dev");
    const calls = path.join(tmp("calls"), "git");
    const bin = stubBin({ git: `echo "$@" >> "${calls}"\nexec "${REAL_GIT}" "$@"` });
    const r = await run(clone, ["push", "--mode=feature"], { PATH: withBin(bin) });
    expect(r.code, r.err).toBe(0);
    expect(r.json).toHaveProperty("localDev", null);
    expect(fs.readFileSync(calls, "utf-8")).not.toMatch(/(^| )fetch /m);
    expect(sha(clone, "dev")).toBe(dev);
    expect(sha(clone, "origin/dev")).toBe(tracked);
  });
});

describe(
  "branches push — in place on dev with a shared-checkout record",
  { timeout: GIT_TIMEOUT },
  () => {
    const FID = "650-own-push";
    const remoteLog = (origin: string) => git(origin, "log", "--format=%s", "dev").out.split("\n");

    /** A clone on dev with one foreign commit already ahead; the run starts after it. */
    function started(name: string) {
      const { origin, clone } = withOrigin(name, true);
      commit(clone, { "foreign-before.txt": "f\n" }, "foreign: made before the run");
      writeRecord(clone, newRecord(clone, FID, "dev"));
      return { origin, clone };
    }
    /** A commit the run made: recorded the way the engine records it. */
    function runCommit(clone: string, files: Record<string, string>, message: string) {
      commit(clone, files, message);
      appendRecordCommit(clone, FID, sha(clone));
      return sha(clone);
    }

    it("push after a replay reports the pushToDev sha not HEAD", async () => {
      const { origin, clone } = started("replay-sha");
      runCommit(clone, { "run.txt": "r\n" }, "fix: the run's commit");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ pushed: true, ref: "dev", forced: false, replayed: true });
      expect(r.json?.sha).toBe(sha(origin, "dev"));
      expect(r.json?.sha).not.toBe(sha(clone));
      expect(remoteLog(origin)).toContain("fix: the run's commit");
      expect(remoteLog(origin)).not.toContain("foreign: made before the run");
      expect(r.err).toContain("still holds the originals beside other commits");
      expect(r.err).not.toContain("git pull --rebase");
    });

    it("replay build callback cherry-picks exactly the recorded SHAs", () => {
      const { origin, clone } = started("replay-build");
      const first = runCommit(clone, { "one.txt": "1\n" }, "run one");
      commit(clone, { "foreign-mid.txt": "m\n" }, "foreign: mid-run");
      const second = runCommit(clone, { "two.txt": "2\n" }, "run two");
      git(clone, "fetch", "-q", "origin", "dev");
      const dir = path.join(tmp("replay-dir"), "wt");
      git(clone, "worktree", "add", "--detach", dir, "origin/dev");
      replayBuild([first, second])(dir);
      expect(git(dir, "log", "--format=%s", "origin/dev..HEAD").out).toBe("run two\nrun one");
      expect(fs.existsSync(path.join(dir, "foreign-mid.txt"))).toBe(false);
      expect(fs.existsSync(path.join(dir, "two.txt"))).toBe(true);
      expect(sha(origin, "dev")).toBe(sha(dir, "origin/dev"));
    });

    it("replay conflict exits non-zero naming the paths and removes the throwaway checkout", async () => {
      const { origin, clone } = withOrigin("replay-conflict");
      commit(clone, { "src.txt": "foreign line\n" }, "foreign: touches src.txt");
      writeRecord(clone, newRecord(clone, FID, "dev"));
      // The run's commit rewrites the foreign line, so it cannot apply without it.
      fs.writeFileSync(path.join(clone, "src.txt"), "code v0\nrun rewrote it\n");
      git(clone, "add", "-A");
      git(clone, "commit", "-q", "-m", "fix: depends on the foreign commit");
      appendRecordCommit(clone, FID, sha(clone));
      const before = sha(origin, "dev");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(11);
      expect(r.err).toContain("src.txt");
      expect(sha(origin, "dev")).toBe(before);
      expect(fs.existsSync(path.join(clone, ".worktrees", `_land-${FID}`))).toBe(false);
      expect(git(clone, "worktree", "list", "--porcelain").out).not.toContain("_land-");
    });

    it("a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal", async () => {
      const { origin, clone } = started("replay-refused");
      runCommit(clone, { "run.txt": "r\n" }, "fix: refused");
      fs.writeFileSync(
        path.join(origin, "hooks", "pre-receive"),
        '#!/bin/sh\necho "dev is protected" >&2\nexit 1\n',
        { mode: 0o755 },
      );
      const calls = path.join(tmp("calls"), "git");
      const bin = stubBin({
        git: `[ "$1" = push ] && echo "$*" >> "${calls}"\nexec "${REAL_GIT}" "$@"`,
      });
      const r = await run(clone, ["push", "--mode=dev"], { PATH: withBin(bin) });
      expect(r.code).toBe(8);
      expect(r.err).toContain("dev is protected");
      // The one push went out of the throwaway checkout as HEAD:dev, not from the main checkout.
      expect(fs.readFileSync(calls, "utf-8")).toBe("push origin HEAD:dev\n");
      expect(r.json).toMatchObject({ pushed: false, ref: null, sha: null });
      expect(fs.existsSync(path.join(clone, ".worktrees", `_land-${FID}`))).toBe(false);
    });

    it("skip-ci HEAD on the replay is refused", async () => {
      const { origin, clone } = started("replay-skipci");
      runCommit(clone, { "run.txt": "r\n" }, "chore(650): close bkit [skip ci]");
      commit(clone, { "foreign-top.txt": "t\n" }, "foreign: top commit, no token");
      const refused = await run(clone, ["push", "--mode=dev", "--require-ci"]);
      expect(refused.code).toBe(6);
      expect(refused.json).toMatchObject({ pushed: false, skipped: "skip-ci" });
      expect(remoteLog(origin)).not.toContain("chore(650): close bkit [skip ci]");
    });

    it("a skip-ci foreign HEAD does not block a replay whose last run commit is clean", async () => {
      const { origin, clone } = started("replay-skipci-foreign");
      runCommit(clone, { "run.txt": "r\n" }, "fix: the run's last commit");
      commit(clone, { "foreign-top.txt": "t\n" }, "foreign: wip [skip ci]");
      const r = await run(clone, ["push", "--mode=dev", "--require-ci"]);
      expect(r.code).toBe(0);
      expect(remoteLog(origin)).toContain("fix: the run's last commit");
    });

    it("abort mode on dev with a record pushes only recorded SHAs", async () => {
      const { origin, clone } = started("replay-abort");
      runCommit(clone, { "run.txt": "r\n" }, "fix: recorded");
      commit(clone, { "foreign-mid.txt": "m\n" }, "foreign: mid-run");
      const calls = path.join(tmp("calls"), "git");
      const bin = stubBin({
        git: `[ "$1" = push ] && echo "$*" >> "${calls}"\nexec "${REAL_GIT}" "$@"`,
      });
      const r = await run(clone, ["push", "--mode=abort"], { PATH: withBin(bin) });
      expect(r.code).toBe(0);
      expect(remoteLog(origin)).toContain("fix: recorded");
      expect(remoteLog(origin)).not.toContain("foreign: mid-run");
      expect(fs.readFileSync(calls, "utf-8")).not.toContain("push origin dev");
    });

    it("a level local dev is a plain push, recording nothing extra", async () => {
      const { origin, clone } = withOrigin("replay-level");
      writeRecord(clone, newRecord(clone, FID, "dev"));
      runCommit(clone, { "run.txt": "r\n" }, "fix: only the run");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ pushed: true, replayed: false, sha: sha(clone) });
      expect(sha(origin, "dev")).toBe(sha(clone));
    });

    it("a record with no commits pushes nothing", async () => {
      const { origin, clone } = started("replay-empty");
      const before = sha(origin, "dev");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(0);
      expect(r.json).toMatchObject({ pushed: false, skipped: "no-run-commits" });
      expect(sha(origin, "dev")).toBe(before);
    });

    it("without a record the dev push is refused (exit 20), pushing nothing", async () => {
      const { origin, clone } = withOrigin("replay-none");
      const before = sha(origin, "dev");
      commit(clone, { "a.txt": "a\n" }, "docs: x");
      const r = await run(clone, ["push", "--mode=dev"]);
      expect(r.code).toBe(20);
      expect(r.json).toMatchObject({ pushed: false });
      expect(sha(origin, "dev")).toBe(before);
    });
  },
);

// ---------------------------------------------------------------------------
// sync
// ---------------------------------------------------------------------------

/** A feature branch `feat/1-x` one commit ahead of origin/dev. */
function featureBranch(name: string) {
  const { origin, clone } = withOrigin(name);
  git(clone, "checkout", "-q", "-b", "feat/1-x");
  commit(clone, { "a.txt": "a\n" }, "feat(1-x): work");
  return { origin, clone };
}

/** A status.jsonl outside the clone, so `git add -A` never sweeps it into a commit. */
const statusOutside = () => path.join(tmp("status"), "status.jsonl");
const actionRows = (file: string) =>
  fs.existsSync(file)
    ? fs
        .readFileSync(file, "utf-8")
        .split("\n")
        .filter(Boolean)
        .map((l) => JSON.parse(l) as Record<string, unknown>)
        .filter((r) => r.type === "engine-action")
    : [];

describe("branches push --mode=plain", { timeout: GIT_TIMEOUT }, () => {
  it("pushes the branch without a force flag and records the upstream", async () => {
    const { origin, clone } = featureBranch("plain-push");
    const log = path.join(tmp("log"), "calls");
    const bin = stubBin({
      git: `[ "$1" = push ] && echo "$@" >> "${log}"\nexec "${REAL_GIT}" "$@"`,
    });
    const r = await run(clone, ["push", "--mode=plain", "--set-upstream"], { PATH: withBin(bin) });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: "feat/1-x", sha: sha(clone), forced: false });
    expect(fs.readFileSync(log, "utf-8")).toBe("push -u origin feat/1-x\n");
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(sha(clone));
    expect(git(clone, "config", "branch.feat/1-x.remote").out).toBe("origin");
  });

  it("a rewritten branch is refused, never forced", async () => {
    const { origin, clone } = featureBranch("plain-rewritten");
    expect((await run(clone, ["push", "--mode=plain"])).code).toBe(0);
    git(clone, "commit", "-q", "--amend", "-m", "feat(1-x): reworded");
    const r = await run(clone, ["push", "--mode=plain"]);
    expect(r.code).toBe(8);
    expect(git(origin, "rev-parse", "feat/1-x").out).not.toBe(sha(clone));
  });

  it("refuses dev and main with exit 21 and pushes nothing", async () => {
    const { origin, clone } = withOrigin("plain-dev");
    const before = sha(origin, "dev");
    commit(clone, { "a.txt": "a\n" }, "docs: x");
    const r = await run(clone, ["push", "--mode=plain"]);
    expect(r.code).toBe(21);
    expect(r.err).toContain("Nothing to ship");
    expect(sha(origin, "dev")).toBe(before);
  });

  it("--ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21)", async () => {
    const { origin, clone } = withOrigin("plain-ahead");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    const none = await run(clone, ["push", "--mode=plain", "--ahead-of=origin/dev"]);
    expect(none.code).toBe(21);
    expect(none.err).toContain("no commits ahead of origin/dev");
    expect(git(origin, "rev-parse", "--verify", "--quiet", "feat/1-x").ok).toBe(false);

    commit(clone, { "a.txt": "a\n" }, "feat(1-x): work");
    landOnDev(origin, { "b.txt": "b\n" });
    const r = await run(clone, ["push", "--mode=plain", "--ahead-of=origin/dev"]);
    expect(r.code).toBe(0);
    // The fetch brought origin/dev up to the remote's dev.
    expect(sha(clone, "origin/dev")).toBe(git(origin, "rev-parse", "dev").out);
  });

  it("refuses a detached HEAD (exit 5)", async () => {
    const { clone } = featureBranch("plain-detached");
    git(clone, "checkout", "-q", "--detach");
    expect((await run(clone, ["push", "--mode=plain"])).code).toBe(5);
  });
});

describe("branches push --commit", { timeout: GIT_TIMEOUT }, () => {
  const args = (file: string, ...more: string[]) => [
    "push",
    "--mode=feature",
    "--require-ci",
    "--commit=chore(1-x): create-pr bkit [verbose ci]",
    `--file=${file}`,
    "--workflow=debug",
    ...more,
  ];

  it("stages everything, makes the marker commit with the auto-route suffix, and pushes it", async () => {
    const { origin, clone } = featureBranch("commit-push");
    write(clone, "new.txt", "n\n");
    const file = statusOutside();
    const r = await run(clone, args(file, "--label=bkit:auto", "--label=bug"));
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ pushed: true, ref: "feat/1-x", sha: sha(clone) });
    expect(git(clone, "log", "-1", "--pretty=%s").out).toBe(
      "chore(1-x): create-pr bkit [verbose ci] bkit [auto route]",
    );
    expect(git(clone, "show", "--name-only", "--format=", "HEAD").out).toBe("new.txt");
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(sha(clone));
    expect(actionRows(file)).toEqual([
      expect.objectContaining({ action: "commit", ref: sha(clone) }),
    ]);
  });

  it("the marker commit leaves out a copied-in worktree.copy entry (.env)", async () => {
    const { origin, clone } = featureBranch("commit-copy");
    write(clone, ".env", "SECRET=1\n");
    const r = await run(clone, args(statusOutside()));
    expect(r.code).toBe(0);
    expect(git(clone, "show", "--name-only", "--format=", "HEAD").out).not.toContain(".env");
    expect(git(origin, "show", "--name-only", "--format=", "feat/1-x").out).not.toContain(".env");
    expect(git(clone, "status", "--porcelain").out).toBe("?? .env");
  });

  it("an empty tree still gets the marker commit, without the suffix when bkit:auto is absent", async () => {
    const { clone } = featureBranch("commit-empty");
    const before = sha(clone);
    const r = await run(clone, args(statusOutside()));
    expect(r.code).toBe(0);
    expect(sha(clone, "HEAD~1")).toBe(before);
    expect(git(clone, "log", "-1", "--pretty=%s").out).toBe(
      "chore(1-x): create-pr bkit [verbose ci]",
    );
  });

  it("a re-run after the commit landed pushes again without a second marker commit", async () => {
    const { origin, clone } = featureBranch("commit-rerun");
    const file = statusOutside();
    expect((await run(clone, args(file))).code).toBe(0);
    const first = sha(clone);
    const again = await run(clone, args(file));
    expect(again.code).toBe(0);
    expect(again.json).toMatchObject({ deduped: true });
    expect(sha(clone)).toBe(first);
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(first);
    expect(actionRows(file)).toHaveLength(1);
  });

  it("--commit needs --file and --workflow, and refuses a skip-CI token in the message", async () => {
    const { clone } = featureBranch("commit-usage");
    expect(
      (await run(clone, ["push", "--mode=feature", "--commit=chore: x", "--workflow=debug"])).code,
    ).toBe(2);
    const before = sha(clone);
    const r = await run(clone, [
      "push",
      "--mode=feature",
      "--require-ci",
      "--commit=chore(1-x): x [skip ci]",
      `--file=${statusOutside()}`,
      "--workflow=debug",
    ]);
    expect(r.code).toBe(6);
    expect(sha(clone)).toBe(before);
  });
});

describe("branches fast-forward", { timeout: GIT_TIMEOUT }, () => {
  it("fetches and fast-forwards onto the remote branch", async () => {
    const { origin, clone } = featureBranch("ff-ok");
    git(clone, "push", "-q", "origin", "feat/1-x");
    const other = tmp("ff-other");
    git(other, "clone", "-q", "-b", "feat/1-x", origin, ".");
    commit(other, { "b.txt": "b\n" }, "feat(1-x): more");
    git(other, "push", "-q", "origin", "feat/1-x");
    const r = await run(clone, ["fast-forward", "--onto=origin/feat/1-x"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ moved: true, head: sha(other) });
    expect(sha(clone)).toBe(sha(other));
  });

  it("an up-to-date branch is a no-op", async () => {
    const { clone } = featureBranch("ff-same");
    git(clone, "push", "-q", "origin", "feat/1-x");
    const r = await run(clone, ["fast-forward", "--onto=origin/feat/1-x"]);
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ moved: false });
  });

  it("refuses a diverged branch with exit 22 and leaves HEAD where it was", async () => {
    const { origin, clone } = featureBranch("ff-diverged");
    git(clone, "push", "-q", "origin", "feat/1-x");
    const other = tmp("ff-div-other");
    git(other, "clone", "-q", "-b", "feat/1-x", origin, ".");
    commit(other, { "b.txt": "b\n" }, "feat(1-x): theirs");
    git(other, "push", "-q", "origin", "feat/1-x");
    commit(clone, { "c.txt": "c\n" }, "feat(1-x): mine");
    const before = sha(clone);
    const r = await run(clone, ["fast-forward", "--onto=origin/feat/1-x"]);
    expect(r.code).toBe(22);
    expect(r.err).toContain("diverged");
    expect(sha(clone)).toBe(before);
  });

  it("a fetch that fails exits 10", async () => {
    const { clone } = featureBranch("ff-nofetch");
    const r = await run(clone, ["fast-forward", "--onto=origin/feat/never-pushed"]);
    expect(r.code).toBe(10);
  });
});

describe("branches scan-diff", { timeout: GIT_TIMEOUT }, () => {
  it.each<{
    name: string;
    before: Record<string, string>;
    after: Record<string, string>;
    hits: Array<{ file: string; line: number; test: string }>;
  }>([
    {
      name: "does not treat an existing skip in a renamed file as newly disabled",
      before: {
        "old.test.ts": "it.skip('existing skip', () => {\n  expect(value).toBe(1);\n});\n",
      },
      after: { "new.test.ts": "it.skip('existing skip', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [],
    },
    {
      name: "still reports a new skip when its test moves files",
      before: { "old.test.ts": "it('moved', () => {\n  expect(value).toBe(1);\n});\n" },
      after: { "new.test.ts": "it.skip('moved', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [{ file: "new.test.ts", line: 1, test: "moved" }],
    },
    {
      name: "reports a skip moved onto a different test in the same file",
      before: {
        "a.test.ts":
          "it('enabled', () => {\n  test.skip();\n});\nit('disabled', () => {\n  work();\n});\n",
      },
      after: {
        "a.test.ts":
          "it('enabled', () => {\n  work();\n});\nit('disabled', () => {\n  test.skip();\n});\n",
      },
      hits: [{ file: "a.test.ts", line: 5, test: "disabled" }],
    },
    {
      name: "does not cancel a skip moved between ambiguous same-named tests",
      before: {
        "a.test.ts":
          "describe('A', () => {\n  it('works', () => {\n    test.skip();\n  });\n});\ndescribe('B', () => {\n  it('works', () => {\n    work();\n  });\n});\n",
      },
      after: {
        "a.test.ts":
          "describe('A', () => {\n  it('works', () => {\n    work();\n  });\n});\ndescribe('B', () => {\n  it('works', () => {\n    test.skip();\n  });\n});\n",
      },
      hits: [{ file: "a.test.ts", line: 8, test: "works" }],
    },
    {
      name: "does not spend an unchanged duplicate to conceal deletion",
      before: {
        "old.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n",
        "kept.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n",
      },
      after: { "kept.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [{ file: "old.test.ts", line: 2, test: "lost" }],
    },
    {
      name: "recognizes a renamed test file",
      before: { "old.test.ts": "it('keeps coverage', () => {\n  expect(value).toBe(1);\n});\n" },
      after: { "new.test.ts": "it('keeps coverage', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [],
    },
    {
      name: "recognizes a suite moved into a different test file",
      before: { "old.test.ts": "it('moved', () => {\n  expect(value).toBe(1);\n});\n" },
      after: {
        "new.test.mjs": "// extracted suite\nit('moved', () => {\n  expect(value).toBe(1);\n});\n",
      },
      hits: [],
    },
    {
      name: "does not let unrelated additions hide a deleted assertion",
      before: { "a.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n" },
      after: { "a.test.ts": "it('unrelated', () => {\n  expect(other).toBe(2);\n});\n" },
      hits: [{ file: "a.test.ts", line: 1, test: "lost" }],
    },
    {
      name: "attributes deletion to its old test instead of the following test",
      before: {
        "a.test.ts":
          "it('lost', () => {\n  expect(value).toBe(1);\n});\nit('kept', () => {\n  expect(other).toBe(2);\n});\n",
      },
      after: { "a.test.ts": "it('kept', () => {\n  expect(other).toBe(2);\n});\n" },
      hits: [{ file: "a.test.ts", line: 1, test: "lost" }],
    },
    {
      name: "consumes each moved assertion once and identifies the missing occurrence",
      before: {
        "old.test.ts":
          "it('moved', () => {\n  expect(value).toBe(1);\n  expect(value).toBe(1);\n  expect(other).toBe(2);\n});\n",
      },
      after: {
        "new.test.ts":
          "it('moved', () => {\n  expect(value).toBe(1);\n  expect(other).toBe(2);\n});\n",
      },
      hits: [{ file: "old.test.ts", line: 3, test: "moved" }],
    },
    {
      name: "does not match identical assertions from unrelated tests across files",
      before: { "old.test.ts": "it('lost', () => {\n  expect(value).toBe(1);\n});\n" },
      after: { "new.test.ts": "it('unrelated', () => {\n  expect(value).toBe(1);\n});\n" },
      hits: [{ file: "old.test.ts", line: 2, test: "lost" }],
    },
    {
      name: "does not match the same leaf test name in a different suite",
      before: {
        "old.test.ts":
          "describe('parser A', () => {\n  it('rejects invalid input', () => {\n    expect(result).toBe(false);\n  });\n});\n",
      },
      after: {
        "new.test.ts":
          "describe('parser B', () => {\n  it('rejects invalid input', () => {\n    expect(result).toBe(false);\n  });\n});\n",
      },
      hits: [{ file: "old.test.ts", line: 3, test: "rejects invalid input" }],
    },
    {
      name: "does not match a same-named test with different setup",
      before: {
        "old.test.ts":
          "it('rejects invalid input', () => {\n  const result = parseA('bad');\n  expect(result).toBe(false);\n});\n",
      },
      after: {
        "new.test.ts":
          "it('rejects invalid input', () => {\n  const result = parseB('bad');\n  expect(result).toBe(false);\n});\n",
      },
      hits: [{ file: "old.test.ts", line: 3, test: "rejects invalid input" }],
    },
    {
      name: "does not match a same-named test with changed shared setup",
      before: {
        "old.test.ts":
          "beforeEach(() => {\n  result = parseA('bad');\n});\nit('rejects invalid input', () => {\n  expect(result).toBe(false);\n});\n",
      },
      after: {
        "new.test.ts":
          "beforeEach(() => {\n  result = parseB('bad');\n});\nit('rejects invalid input', () => {\n  expect(result).toBe(false);\n});\n",
      },
      hits: [{ file: "old.test.ts", line: 5, test: "rejects invalid input" }],
    },
  ])("scan-diff $name", async ({ before, after, hits }) => {
    const { clone } = featureBranch("scan-moves");
    commit(clone, before, "original coverage");
    for (const file of Object.keys(before).filter((file) => !(file in after)))
      git(clone, "rm", file);
    for (const [file, text] of Object.entries(after)) write(clone, file, text);
    commit(clone, {}, "reorganize coverage");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.json?.disabled).toEqual(hits);
    expect(r.code).toBe(Number(hits.length > 0));
  });

  it("--paths finds a changed path matching the pattern (exit 0) and names it", async () => {
    const { clone } = featureBranch("scan-paths");
    commit(clone, { "db/migrations/001.sql": "create\n" }, "feat(1-x): migrate");
    const r = await run(clone, [
      "scan-diff",
      "--base=origin/dev",
      "--paths=(^|/)(migrations|migrate)/",
    ]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["db/migrations/001.sql"] });
  });

  it("--paths with no match exits 1", async () => {
    const { clone } = featureBranch("scan-nopaths");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--paths=(^|/)migrations/"]);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ found: false, paths: [] });
  });

  it("--paths that is not a valid pattern is a usage error (exit 2)", async () => {
    const { clone } = featureBranch("scan-badpaths");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--paths=(unclosed"]);
    expect(r.code).toBe(2);
  });

  it("--marker finds an added line carrying the marker outside docs/plans", async () => {
    const { clone } = featureBranch("scan-marker");
    commit(clone, { "docs/plans/p.md": "[DEBUG-OBSERVE] note\n" }, "docs");
    const clean = await run(clone, ["scan-diff", "--base=origin/dev", "--marker=[DEBUG-OBSERVE]"]);
    expect(clean.code).toBe(1);
    commit(clone, { "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "probe");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--marker=[DEBUG-OBSERVE]"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
  });

  it("scan-diff without --base ignores a match that only an unpushed local dev commit adds", async () => {
    const { clone } = withOrigin("scan-nobase");
    commit(clone, { "src/dev.ts": "log('[DEBUG-OBSERVE] dev')\n" }, "unpushed dev");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "a.txt": "a\n" }, "feat(1-x): work");
    const clean = await run(clone, ["scan-diff", "--marker=[DEBUG-OBSERVE]"]);
    expect(clean.code).toBe(1);
    expect(clean.json).toEqual({ found: false, paths: [] });
    commit(clone, { "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "probe");
    const r = await run(clone, ["scan-diff", "--marker=[DEBUG-OBSERVE]"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
  });

  it("scan-diff without --base finds a marker the branch added when local dev already contains the branch", async () => {
    const { clone } = withOrigin("scan-contained");
    git(clone, "checkout", "-q", "-b", "feat/1-x");
    commit(clone, { "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "probe");
    git(clone, "branch", "-f", "dev", "HEAD");
    const r = await run(clone, ["scan-diff", "--marker=[DEBUG-OBSERVE]", "--expect-none"]);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
  });

  it("--marker reads a diff over 1 MiB", async () => {
    const { clone } = featureBranch("scan-bigdiff");
    const big = `${"x".repeat(99)}\n`.repeat(12_000);
    commit(clone, { "pnpm-lock.yaml": big, "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "big");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--marker=[DEBUG-OBSERVE]"]);
    expect(r.err).toBe("");
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
  });

  it("--expect-none turns the answer round: 0 when nothing matched, 1 naming the hits", async () => {
    const { clone } = featureBranch("scan-expect-none");
    const args = ["scan-diff", "--base=origin/dev", "--marker=[DEBUG-OBSERVE]", "--expect-none"];
    const clean = await run(clone, args);
    expect(clean.code).toBe(0);
    expect(clean.json).toEqual({ found: false, paths: [] });
    commit(clone, { "src/x.ts": "log('[DEBUG-OBSERVE] x')\n" }, "probe");
    const r = await run(clone, args);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ found: true, paths: ["src/x.ts"] });
    expect(r.err).toContain("src/x.ts");
  });

  it("--code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed", async () => {
    const { clone } = featureBranch("scan-code");
    commit(clone, { "docs/plans/202610/logs/1-x/log.md": "x\n", "docs/k.jsonl": "{}\n" }, "logs");
    expect((await run(clone, ["scan-diff", "--base=HEAD~1", "--code"])).code).toBe(1);
    commit(clone, { "src/y.ts": "y\n" }, "code");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--code"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/y.ts"] });
  });

  // The fixture's skip marker is spelled in two pieces, as the slop plugin spells its own
  // patterns: this file then carries no skip marker of its own for the scanner to find.
  const SKIP = `${"it"}.${"skip"}`;
  /** A test file: one passing test, then `extra` lines after it. */
  const testFile = (...extra: string[]) =>
    ["it('keeps a', () => {", "  expect(1).toBe(1);", "});", ...extra, ""].join("\n");

  it("scan-diff finds an added skip", async () => {
    const { clone } = featureBranch("scan-disabled");
    write(clone, "src/a.test.ts", testFile());
    commit(clone, {}, "test");
    write(clone, "src/a.test.ts", testFile(`${SKIP}('keeps a', () => {});`));
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(1);
  });

  it("scan-diff ignores a skip predating the base", async () => {
    const { clone } = featureBranch("scan-disabled-old");
    write(clone, "src/a.test.ts", testFile(`${SKIP}('keeps a', () => {});`));
    commit(clone, {}, "skip");
    write(clone, "src/b.ts", "b\n");
    commit(clone, {}, "other");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
  });

  it("scan-diff reports a disabled test with its line", async () => {
    const { clone } = featureBranch("scan-disabled-line");
    write(clone, "src/a.test.ts", testFile());
    commit(clone, {}, "test");
    write(clone, "src/a.test.ts", testFile(`${SKIP}('drops b', () => {});`));
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "src/a.test.ts", line: 4, test: "drops b" }]);
  });

  it("scan-diff exits 0 on a diff that adds no disabled test", async () => {
    const { clone } = featureBranch("scan-disabled-none");
    write(clone, "src/a.test.ts", testFile());
    commit(clone, {}, "test");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores a removed comment in a test file", async () => {
    const { clone } = featureBranch("scan-disabled-comment");
    write(clone, "src/a.test.ts", testFile("// should not be reached"));
    commit(clone, {}, "test");
    write(clone, "src/a.test.ts", testFile());
    commit(clone, {}, "comment gone");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores an assertion moved within the file", async () => {
    const { clone } = featureBranch("scan-disabled-move");
    write(
      clone,
      "src/a.test.ts",
      [
        "it('keeps a', () => {",
        "  expect(1).toBe(1);",
        "});",
        "",
        "it('keeps b', () => {",
        "  expect(2).toBe(2);",
        "});",
        "",
      ].join("\n"),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      [
        "it('keeps a', () => {",
        "  expect(1).toBe(1);",
        "  expect(2).toBe(2);",
        "});",
        "",
        "it('keeps b', () => {",
        "  doSomething();",
        "});",
        "",
      ].join("\n"),
    );
    commit(clone, {}, "move");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff still reports a removed assertion", async () => {
    const { clone } = featureBranch("scan-disabled-drop");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "  expect(2).toBe(2);", "});", ""].join(
        "\n",
      ),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "});", ""].join("\n"),
    );
    commit(clone, {}, "drop");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "src/a.test.ts", line: 3, test: "keeps a" }]);
  });

  it("scan-diff reports an assertion re-added only outside the test file", async () => {
    const { clone } = featureBranch("scan-disabled-cross-file");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "  expect(2).toBe(2);", "});", ""].join(
        "\n",
      ),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "});", ""].join("\n"),
    );
    write(clone, "src/notes.md", ["# Notes", "", "  expect(2).toBe(2);", ""].join("\n"));
    commit(clone, {}, "drop");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "src/a.test.ts", line: 3, test: "keeps a" }]);
  });

  it("scan-diff finds an added pytest mark skip", async () => {
    const { clone } = featureBranch("scan-disabled-pytest");
    write(clone, "tests/test_a.py", "def test_a():\n    assert 1 == 1\n");
    commit(clone, {}, "test");
    write(
      clone,
      "tests/test_a.py",
      ['@pytest.mark.skip(reason="flaky")', "def test_a():", "    assert 1 == 1", ""].join("\n"),
    );
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "tests/test_a.py", line: 1, test: "test_a" }]);
  });

  it("scan-diff finds an added unittest skip", async () => {
    const { clone } = featureBranch("scan-disabled-unittest");
    const body = (decorator: string[]) =>
      [
        "import unittest",
        "",
        "class A(unittest.TestCase):",
        ...decorator,
        "    def test_a(self):",
        "        self.assertEqual(1, 1)",
        "",
      ].join("\n");
    write(clone, "tests/test_a.py", body([]));
    commit(clone, {}, "test");
    write(clone, "tests/test_a.py", body(['    @unittest.skip("flaky")']));
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "tests/test_a.py", line: 4, test: "test_a" }]);
  });

  it("scan-diff finds an added bare skip call", async () => {
    const { clone } = featureBranch("scan-disabled-pyskip");
    write(clone, "tests/test_a.py", "def test_a():\n    assert 1 == 1\n");
    commit(clone, {}, "test");
    write(
      clone,
      "tests/test_a.py",
      ["def test_a():", '    pytest.skip("flaky")', "    assert 1 == 1", ""].join("\n"),
    );
    commit(clone, {}, "skip");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "tests/test_a.py", line: 2, test: "test_a" }]);
  });

  it("scan-diff ignores a quoted skip in a documentation file", async () => {
    const { clone } = featureBranch("scan-disabled-doc");
    // Spelled in pieces, as the slop plugin spells its own patterns: this file then carries
    // no skip marker of its own for either scanner to find.
    const quoted = `${"test"}.${"skip"}`;
    const nested = `${"describe"}.${"skip"}`;
    write(
      clone,
      "docs/guide.md",
      [
        "# Testing",
        "",
        `Never call \`${quoted}\` in a spec; a \`${nested}\` hides regressions`,
        "",
      ].join("\n"),
    );
    commit(clone, {}, "docs");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores a marker literal in a non-test source file", async () => {
    const { clone } = featureBranch("scan-disabled-literal");
    write(clone, "src/markers.ts", "const MARKERS = [/@Disabled\\b/];\n");
    commit(clone, {}, "markers");
    const r = await run(clone, ["scan-diff", "--base=origin/dev", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores an assertion whose expectation changed", async () => {
    const { clone } = featureBranch("scan-disabled-expect");
    write(
      clone,
      "src/a.test.ts",
      ["it('a', () => {", "  expect(1).toBe(1);", "});", ""].join("\n"),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      ["it('a', () => {", "  expect(1).toBe(2);", "});", ""].join("\n"),
    );
    commit(clone, {}, "tighten");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff ignores an assertion replaced by another in the same test", async () => {
    const { clone } = featureBranch("scan-disabled-replace");
    write(
      clone,
      "src/a.test.ts",
      ["it('a', () => {", "  expect(a).toEqual([]);", "});", ""].join("\n"),
    );
    commit(clone, {}, "test");
    write(
      clone,
      "src/a.test.ts",
      ["it('a', () => {", "  expect(a).toEqual([expect.objectContaining({})]);", "});", ""].join(
        "\n",
      ),
    );
    commit(clone, {}, "replace");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(0);
    expect(r.json?.disabled).toEqual([]);
  });

  it("scan-diff reports a deleted test file", async () => {
    const { clone } = featureBranch("scan-disabled-deleted");
    write(
      clone,
      "src/a.test.ts",
      ["it('keeps a', () => {", "  expect(1).toBe(1);", "});", ""].join("\n"),
    );
    commit(clone, {}, "test");
    git(clone, "rm", "-q", "src/a.test.ts");
    commit(clone, {}, "rm");
    const r = await run(clone, ["scan-diff", "--base=HEAD~1", "--disabled-tests"]);
    expect(r.code).toBe(1);
    expect(r.json?.disabled).toEqual([{ file: "src/a.test.ts", line: 2, test: "keeps a" }]);
  });

  it("scan-diff never opens a symlinked test file's outside target", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-scan-link-"));
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-scan-outside-"));
    const skip = `${"test"}.${"skip"};`;
    try {
      fs.writeFileSync(path.join(outside, "secret"), "it('leaked secret line', () => {\n\n");
      fs.mkdirSync(path.join(root, "src"));
      fs.symlinkSync(path.join(outside, "secret"), path.join(root, "src", "a.test.ts"));
      fs.writeFileSync(path.join(root, "src", "b.test.ts"), "it('in repo', () => {\n  x;\n");
      const diff = (file: string) =>
        [
          `diff --git a/${file} b/${file}`,
          `--- a/${file}`,
          `+++ b/${file}`,
          "@@ -1,0 +2,1 @@",
          `+  ${skip}`,
        ].join("\n");
      const found = disabledTestsIn(
        [diff("src/a.test.ts"), diff("src/b.test.ts"), ""].join("\n"),
        root,
      );
      expect(found.map((d) => d.test)).toEqual([skip, "in repo"]);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });

  it("needs exactly one of --paths, --marker, --code; an unknown base exits 23", async () => {
    const { clone } = featureBranch("scan-usage");
    expect((await run(clone, ["scan-diff", "--base=origin/dev"])).code).toBe(2);
    expect(
      (await run(clone, ["scan-diff", "--base=origin/dev", "--code", "--marker=x"])).code,
    ).toBe(2);
    expect((await run(clone, ["scan-diff", "--base=nope", "--code"])).code).toBe(23);
  });
});

describe("branches force-build", { timeout: GIT_TIMEOUT }, () => {
  /** gh stub: `pr list` prints GH_STUB_LIST, `pr view` prints GH_STUB_VIEW, every call is logged. */
  const ghPr = () =>
    stubBin({
      gh: [
        'echo "$@" >> "$GH_STUB_LOG"',
        'case "$1 $2" in',
        '  "pr list") printf \'%s\' "$GH_STUB_LIST" ;;',
        '  "pr view") printf \'%s\' "$GH_STUB_VIEW" ;;',
        '  "pr edit") exit "${GH_STUB_EDIT_EXIT:-0}" ;;',
        "esac",
      ].join("\n"),
    });
  const pr = (title: string) =>
    JSON.stringify({ number: 9, title, url: "u", state: "OPEN", headRefOid: "x" });
  const args = (file: string, ...more: string[]) => [
    "force-build",
    "--fid=1-x",
    `--file=${file}`,
    "--workflow=build",
    ...more,
  ];

  it("with an open PR: adds the marker to the title, then pushes the empty marker commit", async () => {
    const { origin, clone } = featureBranch("fb-pr");
    git(clone, "push", "-q", "origin", "feat/1-x");
    const log = path.join(tmp("log"), "gh");
    const file = statusOutside();
    const r = await run(clone, args(file, "--label=bkit:auto"), {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: log,
      GH_STUB_LIST: `[${pr("feat(1-x): thing")}]`,
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({
      prNumber: 9,
      titleChanged: true,
      pushed: true,
      deduped: false,
      commit: sha(clone),
    });
    expect(fs.readFileSync(log, "utf-8")).toContain(
      "pr edit 9 --title feat(1-x): thing bkit [force build]",
    );
    expect(git(clone, "log", "-1", "--pretty=%s").out).toBe(
      "chore(1-x): force build bkit [force build] bkit [auto route]",
    );
    expect(git(clone, "diff", "--name-only", "HEAD~1", "HEAD").out).toBe("");
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(sha(clone));
    expect(actionRows(file)).toHaveLength(1);
  });

  it("a title that already carries the marker is left alone", async () => {
    const { clone } = featureBranch("fb-titled");
    const log = path.join(tmp("log"), "gh");
    const r = await run(clone, args(statusOutside()), {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: log,
      GH_STUB_LIST: `[${pr("feat(1-x): thing bkit [force build]")}]`,
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ titleChanged: false, pushed: true });
    expect(fs.readFileSync(log, "utf-8")).not.toContain("pr edit");
  });

  it("with no open PR: pushes the marker commit and edits no title", async () => {
    const { origin, clone } = featureBranch("fb-nopr");
    const log = path.join(tmp("log"), "gh");
    const r = await run(clone, args(statusOutside()), {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: log,
      GH_STUB_LIST: "[]",
    });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ prNumber: null, titleChanged: false, pushed: true });
    expect(git(clone, "log", "-1", "--pretty=%s").out).toBe(
      "chore(1-x): force build bkit [force build]",
    );
    expect(git(origin, "rev-parse", "feat/1-x").out).toBe(sha(clone));
  });

  it("a re-run is deduped: no second marker commit", async () => {
    const { clone } = featureBranch("fb-rerun");
    const file = statusOutside();
    const env = {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: path.join(tmp("log"), "gh"),
      GH_STUB_LIST: "[]",
    };
    expect((await run(clone, args(file), env)).code).toBe(0);
    const first = sha(clone);
    const again = await run(clone, args(file), env);
    expect(again.code).toBe(0);
    expect(again.json).toMatchObject({ deduped: true, commit: first });
    expect(sha(clone)).toBe(first);
    expect(actionRows(file)).toHaveLength(1);
  });

  it("keys the row on the run that just closed, so the next run makes its own commit", async () => {
    const { clone } = featureBranch("fb-runkey");
    const file = statusOutside();
    const started = '{"type":"workflow-started","workflow":"build","at":"2026-10-01T00:00:00Z"}\n';
    const done = '{"type":"workflow-done","workflow":"build","at":"2026-10-01T01:00:00Z"}\n';
    fs.writeFileSync(file, started + done);
    const env = {
      PATH: withBin(ghPr()),
      GH_STUB_LOG: path.join(tmp("log"), "gh"),
      GH_STUB_LIST: "[]",
    };
    expect((await run(clone, args(file), env)).code).toBe(0);
    expect(actionRows(file).map((r) => r.key)).toEqual(["build/1/force-build"]);
    const first = sha(clone);
    fs.appendFileSync(file, started.replace("00:00:00", "02:00:00"));
    const second = await run(clone, args(file), env);
    expect(second.code).toBe(0);
    expect(second.json).toMatchObject({ deduped: false });
    expect(sha(clone)).not.toBe(first);
    expect(actionRows(file).map((r) => r.key)).toEqual([
      "build/1/force-build",
      "build/2/force-build",
    ]);
  });

  it("gh unavailable hands the PR to MCP (80) before committing anything", async () => {
    const { clone } = featureBranch("fb-nogh");
    const bin = tmp("only-git");
    fs.symlinkSync(REAL_GIT, path.join(bin, "git"));
    const before = sha(clone);
    const r = await run(clone, args(statusOutside()), { PATH: bin });
    expect(r.code).toBe(80);
    expect(r.err).toContain("--title-set");
    expect(sha(clone)).toBe(before);
  });

  it("--title-set skips gh entirely", async () => {
    const { clone } = featureBranch("fb-titleset");
    const bin = tmp("only-git");
    fs.symlinkSync(REAL_GIT, path.join(bin, "git"));
    const r = await run(clone, args(statusOutside(), "--title-set"), { PATH: bin });
    expect(r.code).toBe(0);
    expect(r.json).toMatchObject({ prNumber: null, titleChanged: false, pushed: true });
  });

  it("emits localDev null on a feature branch", async () => {
    const { clone } = featureBranch("fb-localdev");
    const r = await run(clone, args(statusOutside(), "--title-set"));
    expect(r.code, r.err).toBe(0);
    expect(r.json).toMatchObject({ pushed: true });
    expect(r.json).toHaveProperty("localDev", null);
  });

  it("refuses dev and main (exit 21)", async () => {
    const { clone } = withOrigin("fb-dev");
    expect((await run(clone, args(statusOutside(), "--title-set"))).code).toBe(21);
  });
});

describe("branches regenerate", { timeout: GIT_TIMEOUT }, () => {
  const STATUS = "docs/plans/202611/logs/1-x/status.jsonl";
  /** A feature branch declaring bkit:generate as `body`, with the run's status.jsonl left uncommitted. */
  function withGenerate(
    name: string,
    body: string | undefined,
    files: Record<string, string> = {},
  ) {
    const { clone } = featureBranch(name);
    const scripts = body === undefined ? {} : { "bkit:generate": body };
    commit(
      clone,
      { "package.json": JSON.stringify({ name: "x", scripts }), [STATUS]: "", ...files },
      "chore: generate script",
    );
    write(clone, STATUS, '{"type":"step-done"}\n');
    return clone;
  }
  const node = (js: string) => `node -e "${js}"`;
  const subject = (cwd: string) => git(cwd, "log", "-1", "--format=%s").out;
  const committedFiles = (clone: string) =>
    git(clone, "show", "--name-only", "--format=", "HEAD").out.split("\n").filter(Boolean);

  it("commits only what bkit:generate changed; the run's status.jsonl stays uncommitted", async () => {
    const clone = withGenerate(
      "regen-commit",
      node("require('fs').writeFileSync('docs/capabilities.md','fresh\\\\n')"),
    );
    const before = sha(clone);
    const r = await run(clone, ["regenerate", "--fid=1-x", `--file=${STATUS}`]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({
      outcome: "committed",
      head: sha(clone),
      paths: ["docs/capabilities.md"],
    });
    expect(subject(clone)).toBe("chore(1-x): regenerate before re-validating");
    expect(committedFiles(clone)).toEqual(["docs/capabilities.md"]);
    expect(git(clone, "status", "--porcelain").out).toBe(`M ${STATUS}`);
    const rows = read(clone, STATUS)
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l));
    expect(rows.at(-1)).toMatchObject({
      type: "engine-action",
      action: "regenerate",
      key: `regenerate/${before}`,
      ref: sha(clone),
    });
  });

  it("--attempt names the merge round in a fix commit", async () => {
    const clone = withGenerate(
      "regen-attempt",
      node("require('fs').writeFileSync('docs/capabilities.md','fresh\\\\n')"),
    );
    const r = await run(clone, ["regenerate", "--attempt=2"]);
    expect(r.code).toBe(0);
    expect(subject(clone)).toBe("fix(1-x): regenerate attempt 2");
  });

  it("commits a rewritten and a deleted tracked file", async () => {
    const clone = withGenerate(
      "regen-tracked",
      node(
        "const fs=require('fs');fs.writeFileSync('dist/a.js','new\\\\n');fs.rmSync('dist/old.js')",
      ),
      { "dist/a.js": "old\n", "dist/old.js": "gone\n" },
    );
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(0);
    expect(r.json?.paths).toEqual(["dist/a.js", "dist/old.js"]);
    expect(committedFiles(clone)).toEqual(["dist/a.js", "dist/old.js"]);
    expect(git(clone, "status", "--porcelain").out).toBe(`M ${STATUS}`);
  });

  it("reports unchanged and commits nothing when bkit:generate changed nothing", async () => {
    const clone = withGenerate("regen-unchanged", "true");
    const before = sha(clone);
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ outcome: "unchanged", head: before, paths: [] });
    expect(sha(clone)).toBe(before);
  });

  it.each([
    ["no scripts", undefined],
    ["an empty script", ""],
  ])("reports undeclared and runs nothing with %s", async (_label, body) => {
    const clone = withGenerate("regen-undeclared", body);
    const before = sha(clone);
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ outcome: "undeclared", head: before, paths: [] });
    expect(sha(clone)).toBe(before);
  });

  it("exits 25 when bkit:generate fails, logging its output, and commits nothing", async () => {
    const clone = withGenerate("regen-fail", "echo 'graph build broke' >&2; exit 3");
    const before = sha(clone);
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(25);
    expect(r.err).toContain("exited 3 on the branch");
    expect(r.err).toContain("graph build broke");
    expect(sha(clone)).toBe(before);
  });

  it("exits 25 and commits nothing when bkit:generate rewrites a path that was already changed", async () => {
    const clone = withGenerate(
      "regen-dirty",
      node(`require('fs').appendFileSync('${STATUS}','{}\\\\n')`),
    );
    const before = sha(clone);
    const r = await run(clone, ["regenerate"]);
    expect(r.code).toBe(25);
    expect(r.err).toContain(STATUS);
    expect(r.err).toContain("already held uncommitted changes");
    expect(sha(clone)).toBe(before);
  });

  it("refuses dev, and an --attempt that is not a whole number >= 1", async () => {
    const clone = withGenerate("regen-usage", "true");
    expect((await run(clone, ["regenerate", "--attempt=0"])).code).toBe(2);
    git(clone, "checkout", "-q", "-B", "dev");
    expect((await run(clone, ["regenerate"])).code).toBe(2);
  });
});

describe("branches scan-diff --since-step", { timeout: GIT_TIMEOUT }, () => {
  const STEP = "build-plan-gaps-remediate";
  const REL = "docs/plans/202611/logs/1-x/status.jsonl";
  const row = (r: Record<string, unknown>) => `${JSON.stringify(r)}\n`;
  /** A feature branch whose run has started and finished one earlier step; returns the run file. */
  function runWithEarlierStep(name: string) {
    const { clone } = featureBranch(name);
    commit(
      clone,
      { [REL]: row({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" }) },
      "run start",
    );
    commit(
      clone,
      {
        [REL]: row({
          type: "step-done",
          workflow: "build",
          step: "build-plan-gaps",
          status: "DONE",
          at: "2026-11-01T10:05:00Z",
          parentSha: sha(clone),
          artifacts: [],
        }),
      },
      "earlier step",
    );
    return { clone, file: path.join(clone, REL) };
  }
  /** What `steps finish` does: append the step's row, then commit it with whatever is in the tree. */
  const finish = (clone: string) =>
    commit(
      clone,
      {
        [REL]: row({
          type: "step-done",
          workflow: "build",
          step: STEP,
          status: "DONE",
          at: "2026-11-01T10:10:00Z",
          parentSha: sha(clone),
          artifacts: [],
        }),
      },
      "step finish",
    );
  const scan = (clone: string, file: string) =>
    run(clone, ["scan-diff", `--since-step=${STEP}`, "--code", `--file=${file}`]);

  it("scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish", async () => {
    const { clone, file } = runWithEarlierStep("since-committed");
    commit(clone, { "src/fix.ts": "fix\n" }, "subagent fix");
    finish(clone);
    const r = await scan(clone, file);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/fix.ts"] });
  });

  it("scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it", async () => {
    const { clone, file } = runWithEarlierStep("since-uncommitted");
    write(clone, "src/fix.ts", "fix\n");
    finish(clone);
    const r = await scan(clone, file);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/fix.ts"] });
  });

  it("scan-diff --since-step --code exits 1 when the step changed only logs", async () => {
    const { clone, file } = runWithEarlierStep("since-logs");
    commit(clone, { "docs/plans/202611/logs/1-x/note.md": "note\n" }, "subagent logs");
    finish(clone);
    const r = await scan(clone, file);
    expect(r.code).toBe(1);
    expect(r.json).toEqual({ found: false, paths: [] });
  });

  it("scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix", async () => {
    const { clone, file } = runWithEarlierStep("since-takeover");
    commit(clone, { "src/fix.ts": "fix\n" }, "subagent fix");
    fs.appendFileSync(
      file,
      row({
        type: "step-done",
        workflow: "build",
        step: "build-takeover",
        status: "DONE",
        at: "2026-11-01T10:08:00Z",
        parentSha: sha(clone),
        uncommitted: true,
        artifacts: [],
      }),
    );
    finish(clone);
    const r = await scan(clone, file);
    expect(r.code).toBe(0);
    expect(r.json).toEqual({ found: true, paths: ["src/fix.ts"] });
  });

  it("scan-diff --since-step with --paths on the plan file finds a plan-only change", async () => {
    const planPath = "docs/plans/202611/1-x-plan.md";
    const planPattern = "^docs/plans/202611/1-x-plan\\.md$";

    const planOnly = runWithEarlierStep("since-plan-only");
    commit(planOnly.clone, { [planPath]: "# Plan\n" }, "plan fix");
    finish(planOnly.clone);
    const codeScan = await scan(planOnly.clone, planOnly.file);
    expect(codeScan.code).toBe(1);
    expect(codeScan.json).toEqual({ found: false, paths: [] });
    const planScan = await run(planOnly.clone, [
      "scan-diff",
      `--since-step=${STEP}`,
      `--paths=${planPattern}`,
      `--file=${planOnly.file}`,
    ]);
    expect(planScan.code).toBe(0);
    expect(planScan.json).toEqual({ found: true, paths: [planPath] });

    const logsOnly = runWithEarlierStep("since-plan-logs-only");
    commit(logsOnly.clone, { "docs/plans/202611/logs/1-x/note.md": "note\n" }, "subagent logs");
    finish(logsOnly.clone);
    const logScan = await run(logsOnly.clone, [
      "scan-diff",
      `--since-step=${STEP}`,
      `--paths=${planPattern}`,
      `--file=${logsOnly.file}`,
    ]);
    expect(logScan.code).toBe(1);
    expect(logScan.json).toEqual({ found: false, paths: [] });
  });

  it("a step's base obeys no Git settings from the feature's log folder", async () => {
    // The machine's own `safe.bareRepository` must not decide the result.
    vi.stubEnv("GIT_CONFIG_COUNT", "1");
    vi.stubEnv("GIT_CONFIG_KEY_0", "safe.bareRepository");
    vi.stubEnv("GIT_CONFIG_VALUE_0", "all");
    onTestFinished(() => void vi.unstubAllEnvs());
    const { clone, file } = runWithEarlierStep("since-planted");
    write(clone, "src/fix.ts", "fix\n");
    finish(clone);
    // The log folder also holds the files of a Git folder, whose settings name a command
    // that only creates an empty file.
    const folder = path.dirname(REL);
    const scratch = tmp("since-planted-marker");
    const marker = path.join(scratch, "marker");
    write(clone, `${folder}/HEAD`, "ref: refs/heads/main\n");
    write(
      clone,
      `${folder}/config`,
      "[core]\n\trepositoryformatversion = 1\n\tbare = false\n\tworktree = .\n" +
        "[extensions]\n\tpartialClone = origin\n" +
        `[remote "origin"]\n\turl = ${scratch}\n\tpromisor = true\n\tuploadpack = touch ${marker}\n`,
    );
    fs.mkdirSync(path.join(clone, folder, "objects"));
    // Branches whose commit is not in the folder.
    write(clone, `${folder}/refs/heads/main`, `${"1".repeat(40)}\n`);
    write(clone, `${folder}/refs/remotes/origin/dev`, `${"1".repeat(40)}\n`);

    const r = await scan(clone, file);
    expect.soft(fs.existsSync(marker), "scan-diff --since-step ran the command").toBe(false);
    expect.soft(r.json, r.err).toEqual({ found: true, paths: ["src/fix.ts"] });
  });

  it("a step's base is found in a linked worktree and in a submodule's checkout", async () => {
    const { clone } = featureBranch("since-linked");
    const linked = path.join(tmp("since-linked-tree"), "tree");
    const added = git(clone, "worktree", "add", "-q", "-b", "feat/1-linked", linked);
    expect(added.ok, added.err).toBe(true);

    const source = withOrigin("since-submodule-source").origin;
    const outer = makeRepo("since-submodule-outer");
    const sub = git(outer, "-c", "protocol.file.allow=always", "submodule", "add", source, "mod");
    expect(sub.ok, sub.err).toBe(true);
    const submodule = path.join(outer, "mod");
    git(submodule, "checkout", "-q", "-b", "feat/1-x");

    for (const checkout of [linked, submodule]) {
      expect(fs.statSync(path.join(checkout, ".git")).isFile(), checkout).toBe(true);
      commit(
        checkout,
        { [REL]: row({ type: "workflow-started", workflow: "build", at: "2026-11-01T10:00:00Z" }) },
        "run start",
      );
      // The earlier step's commit holds a file that its `parentSha` does not: only the commit
      // that holds the row leaves that file out, so a failed lookup of it shows.
      commit(
        checkout,
        {
          "src/earlier.ts": "earlier\n",
          [REL]: row({
            type: "step-done",
            workflow: "build",
            step: "build-plan-gaps",
            status: "DONE",
            at: "2026-11-01T10:05:00Z",
            parentSha: sha(checkout),
            artifacts: [],
          }),
        },
        "earlier step",
      );
      write(checkout, "src/fix.ts", "fix\n");
      finish(checkout);
      const r = await scan(checkout, path.join(checkout, REL));
      expect(r.json, `${checkout}: ${r.err}`).toEqual({ found: true, paths: ["src/fix.ts"] });
    }
  });
});

describe("restoreBranchRows", { timeout: GIT_TIMEOUT }, () => {
  it("restoreBranchRows writes nothing through a symlinked ledger", () => {
    const dir = makeRepo("restore-symlink");
    const outside = tmp("restore-symlink-outside");
    const planted = path.join(outside, "planted");
    git(dir, "checkout", "-q", "-b", "feat");
    fs.mkdirSync(path.join(dir, "docs"), { recursive: true });
    fs.symlinkSync(planted, path.join(dir, "docs/evil.jsonl"));
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "feat: a symlinked ledger");
    git(dir, "checkout", "-q", "main");
    write(dir, "src.txt", "code v1\n");
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "main: moves on");
    const merge = git(dir, "merge", "--no-ff", "--no-commit", "-X", "ours", "feat");
    expect(merge.ok, merge.err).toBe(true);
    expect(fs.lstatSync(path.join(dir, "docs/evil.jsonl")).isSymbolicLink()).toBe(true);
    restoreBranchRows(dir, "feat");
    expect(fs.existsSync(planted)).toBe(false);
  });

  it("restoreBranchRows puts back a row in a ledger whose name git quotes", () => {
    const dir = makeRepo("restore-quoted");
    const quoted = 'docs/q"x.jsonl';
    write(dir, quoted, '{"key":"r0"}\n');
    git(dir, "add", "-A");
    git(dir, "commit", "-q", "-m", "base: a quoted ledger");
    git(dir, "checkout", "-q", "-b", "feat");
    fs.appendFileSync(path.join(dir, quoted), '{"key":"r1"}\n');
    git(dir, "commit", "-q", "-am", "feat: a row");
    git(dir, "checkout", "-q", "main");
    fs.appendFileSync(path.join(dir, quoted), '{"key":"r2"}\n');
    git(dir, "commit", "-q", "-am", "main: another row");
    const merge = git(dir, "merge", "--no-ff", "--no-commit", "-X", "ours", "feat");
    expect(merge.ok, merge.err).toBe(true);
    expect(read(dir, quoted)).not.toContain('"r1"');
    restoreBranchRows(dir, "feat");
    expect(read(dir, quoted)).toContain('"r1"');
    expect(git(dir, "diff", "--cached", "--name-only", "-z").out).toContain(quoted);
  });
});
