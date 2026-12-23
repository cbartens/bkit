// audits/hooks/guardrails-tiers.integration.test.ts — the guard context and the private retry
// log against a real temp git repository with one linked worktree under `.worktrees/{FID}`
// and an isolated TMPDIR for the hold-once store. The hook parts run the way a rendered hook
// runs them (concatenated, with `fs`, `os`, `path` and `crypto` declared and Node's `require`
// passed in).
import { execFileSync, spawn, spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import * as vm from "node:vm";
import { afterEach, beforeEach, expect, it } from "vitest";
import { resolveBkitBinary } from "../../commands/workflow/repo";
import { localLimit } from "../../../../../vitest.timeout-budget";

const nodeRequire = createRequire(import.meta.url);
const HOOKS = path.resolve(".bkit/core/hooks");
const PARTS = ["antigravity-hook.js", "guardrails-context.js", "guardrails-retry.js"];
const FID = "1143-demo";

const FIXTURE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../../../tests/fixtures/guard-tiers/refuse-once.json",
);
const REFUSE_ONCE = JSON.parse(fs.readFileSync(FIXTURE, "utf-8")) as {
  retry: { command: string; other: string };
};

const retryFixture = () => ({ ...REFUSE_ONCE.retry, rule: "plain-push" });

function scriptFor(files: string[], names: string[]): string {
  const source = files.map((f) => fs.readFileSync(path.join(HOOKS, f), "utf-8")).join("\n");
  return [
    "(function () {",
    'const fs = require("node:fs");',
    'const os = require("node:os");',
    'const path = require("node:path");',
    'const crypto = require("node:crypto");',
    source,
    `return { ${names.join(", ")} };`,
    "})()",
  ].join("\n");
}

function loadParts(): Record<string, any> {
  const context = vm.createContext({ require: nodeRequire, process, Buffer, queueMicrotask });
  return vm.runInContext(
    scriptFor(PARTS, ["guardContext", "withGuardContext", "holdOrRetry", "logRetry"]),
    context,
  ) as Record<string, any>;
}

const git = (cwd: string, args: string[]) =>
  execFileSync("git", args, { cwd, encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] }).trim();

/** `git merge main` in `cwd`, which must stop on a conflict (exit 1) instead of finishing. */
function mergeMainStopsOnConflict(cwd: string): void {
  const run = spawnSync("git", ["merge", "main"], { cwd, encoding: "utf-8" });
  expect(run.status).toBe(1);
}

let base = "";
let repo = "";
let worktree = "";
let common = "";
const saved: Record<string, string | undefined> = {};
const ENV_KEYS = ["TMPDIR", "PATH", "GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];

function newRepo(dir: string) {
  fs.mkdirSync(dir, { recursive: true });
  git(dir, ["init", "-q", "-b", "main"]);
  git(dir, ["config", "user.email", "t@example.com"]);
  git(dir, ["config", "user.name", "T"]);
  fs.writeFileSync(path.join(dir, ".gitignore"), ".worktrees/\ndocs/plans/**/.lock\n");
  fs.writeFileSync(path.join(dir, "a.txt"), "a\n");
  git(dir, ["add", "."]);
  git(dir, ["commit", "-q", "-m", "init"]);
}

function addWorktree(name: string, branch: string): string {
  git(repo, ["worktree", "add", "-q", path.join(".worktrees", name), "-b", branch]);
  return path.join(repo, ".worktrees", name);
}

/** A workflow lock and a recent IN_PROGRESS run for `fid`, in the main checkout. */
function writeLiveLock(fid: string) {
  const dir = path.join(repo, "docs", "plans", "202612", "logs", fid);
  fs.mkdirSync(dir, { recursive: true });
  const at = new Date().toISOString().replace(/\.\d+Z$/, "Z");
  fs.writeFileSync(path.join(dir, ".lock"), `${at} build ${fid} tok123\n`);
  const rows = [
    { type: "workflow-started", workflow: "build", at, parentSha: "0".repeat(40) },
    { type: "step-done", workflow: "build", step: "build-start", status: "DONE", at },
  ];
  fs.writeFileSync(
    path.join(dir, "status.jsonl"),
    `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`,
  );
}

function writeActiveMarker(parent = "1100-parent"): string {
  const dir = path.join(common, "bkit-outbox", "manage", parent);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const file = path.join(dir, "active");
  fs.writeFileSync(
    file,
    JSON.stringify({
      session: "mgr-1",
      runToken: "tok",
      heartbeatAt: new Date().toISOString(),
      rulesVersion: 1,
      parent,
    }),
    { mode: 0o600 },
  );
  return dir;
}

const ctxFor = (cwd: string) => ({ cwd, root: cwd, dirs: [cwd] });

beforeEach(() => {
  for (const k of ENV_KEYS) saved[k] = process.env[k];
  base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-guard-tiers-int-")));
  fs.mkdirSync(path.join(base, "tmpdir"));
  process.env.TMPDIR = path.join(base, "tmpdir");
  repo = path.join(base, "repo");
  newRepo(repo);
  worktree = addWorktree(FID, `feat/${FID}`);
  common = fs.realpathSync(path.join(repo, ".git"));
});

afterEach(() => {
  for (const k of ENV_KEYS) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
  for (const entry of ["guard", "manage"]) {
    const dir = path.join(common, "bkit-outbox", entry);
    if (fs.existsSync(dir)) {
      for (const f of fs.readdirSync(dir, { recursive: true }) as string[]) {
        fs.chmodSync(path.join(dir, f), 0o700);
      }
      fs.chmodSync(dir, 0o700);
    }
  }
  fs.rmSync(base, { recursive: true, force: true });
});

it("context › a linked worktree whose FID holds a workflow lock is workflow context", () => {
  writeLiveLock(FID);
  const { guardContext } = loadParts();
  const guard = guardContext(ctxFor(worktree));
  expect(guard.mode).toBe("workflow");
  expect(guard.location).toBe("feature");
  expect(guard.fid).toBe(FID);
  expect(fs.realpathSync(guard.commonDir)).toBe(common);
});

it("context › a live lock whose FID has no worktree makes the main checkout workflow context", () => {
  writeLiveLock("1200-ghost");
  const { guardContext } = loadParts();
  const guard = guardContext(ctxFor(repo));
  expect(guard.mode).toBe("workflow");
  expect(guard.location).toBe("main");
});

it("context › a live lock whose FID has a worktree leaves the main checkout a chat", () => {
  writeLiveLock(FID);
  const { guardContext } = loadParts();
  const guard = guardContext(ctxFor(repo));
  expect(guard.mode).toBe("chat");
  expect(guard.location).toBe("main");
});

it("context › any manage active marker makes every checkout a managed run", () => {
  writeActiveMarker();
  const { guardContext } = loadParts();
  expect(guardContext(ctxFor(repo)).mode).toBe("managed");
  expect(guardContext(ctxFor(worktree)).mode).toBe("managed");
});

it("context › an unreadable manage active marker counts as a managed run", () => {
  const dir = writeActiveMarker();
  fs.chmodSync(path.join(dir, "active"), 0o000);
  const { guardContext } = loadParts();
  expect(guardContext(ctxFor(repo)).mode).toBe("managed");
});

it("context › a path segment that is not a canonical FID slug yields no FID", () => {
  const odd = addWorktree("Bad_Slug", "feat/bad-slug");
  const { guardContext } = loadParts();
  const guard = guardContext(ctxFor(odd));
  expect(guard.fid).toBeNull();
  expect(guard.mode).toBe("chat");
});

it("context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs", () => {
  const other = path.join(base, "other");
  newRepo(other);
  process.env.GIT_DIR = path.join(other, ".git");
  process.env.GIT_WORK_TREE = other;
  process.env.GIT_INDEX_FILE = path.join(other, ".git", "index");
  const { guardContext } = loadParts();
  const guard = guardContext(ctxFor(worktree));
  expect(fs.realpathSync(guard.commonDir)).toBe(common);
  expect(guard.fid).toBe(FID);
});

it("context › a failed context lookup falls back to chat in a feature worktree", () => {
  const plain = path.join(base, "plain");
  fs.mkdirSync(plain);
  const { guardContext } = loadParts();
  expect(guardContext(ctxFor(plain))).toMatchObject({ mode: "chat", location: "feature" });
  expect(guardContext(ctxFor(path.join(base, "missing")))).toMatchObject({
    mode: "chat",
    location: "feature",
  });
});

/** One refused call and its identical retry through `holdOrRetry`. */
function refuseAndRetry(parts: Record<string, any>, cwd: string, session = "sess-1") {
  const { command, rule } = retryFixture();
  const guard = parts.guardContext(ctxFor(cwd));
  const entry = { host: "claude", session, agent: null, cwd, fid: guard.fid, rule, command };
  const call = () =>
    parts.holdOrRetry("guardrails", session, `Bash:${command}`, "held once", entry, guard);
  return { guard, first: call(), second: call() };
}

/** The hold-once store folder name inside TMPDIR, per user as `antigravity-hook.js` names it. */
function holdStoreName(): string {
  const user = typeof process.getuid === "function" ? `-${process.getuid()}` : "";
  return `bkit-antigravity-retry${user}`;
}

const retriesFile = () => path.join(common, "bkit-outbox", "guard", "retries.jsonl");

const readLines = (file: string) =>
  fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .filter((l) => l !== "");

it("retry log › a retry from a linked worktree appends one 0600 line under the git common dir", () => {
  const parts = loadParts();
  const { first, second } = refuseAndRetry(parts, worktree);
  expect(first.allow).toBe(false);
  expect(second.allow).toBe(true);
  const lines = readLines(retriesFile());
  expect(lines).toHaveLength(1);
  const row = JSON.parse(lines[0]);
  expect(row).toMatchObject({
    host: "claude",
    session: "sess-1",
    fid: FID,
    rule: retryFixture().rule,
    cwd: worktree,
  });
  expect(row.command).toContain("git push");
  expect(fs.statSync(retriesFile()).mode & 0o777).toBe(0o600);
  expect(fs.statSync(path.dirname(retriesFile())).mode & 0o777).toBe(0o700);
});

it("retry log › an active manage run gets the line in its inbox.jsonl", () => {
  const dir = writeActiveMarker();
  const parts = loadParts();
  refuseAndRetry(parts, worktree);
  const inbox = readLines(path.join(dir, "inbox.jsonl"));
  expect(inbox).toHaveLength(1);
  const row = JSON.parse(inbox[0]);
  expect(Object.keys(row).sort()).toEqual(["at", "fid", "line", "worker"]);
  expect(row.fid).toBe(FID);
  expect(typeof row.line).toBe("string");
  expect(row.line.length).toBeGreaterThan(0);
});

it("retry log › a failed write leaves the retry running", () => {
  const parts = loadParts();
  const guardDir = path.join(common, "bkit-outbox", "guard");
  fs.mkdirSync(guardDir, { recursive: true, mode: 0o700 });
  fs.chmodSync(guardDir, 0o500);
  const { first, second } = refuseAndRetry(parts, worktree);
  expect(first.allow).toBe(false);
  expect(second.allow).toBe(true);
  expect(second.reason).toContain("retry not logged");
  expect(fs.existsSync(retriesFile())).toBe(false);
});

it("retry log › an unusable hold-once store lets the call run and records store-error", () => {
  fs.writeFileSync(path.join(base, "tmpdir", holdStoreName()), "not a folder");
  const parts = loadParts();
  const { first } = refuseAndRetry(parts, worktree);
  expect(first.allow).toBe(true);
  expect(String(first.reason)).not.toContain("retry not logged");
  const row = JSON.parse(readLines(retriesFile())[0]);
  expect(row.hold).toBe("store-error");
});

it("retry log › two processes appending at once never interleave lines", async () => {
  const parts = loadParts();
  const guard = parts.guardContext(ctxFor(worktree));
  const script = path.join(base, "append.cjs");
  const body = `
const vm = require("node:vm");
const input = JSON.parse(process.argv[2]);
const context = vm.createContext({ require, process, Buffer, queueMicrotask });
const parts = vm.runInContext(input.script, context);
for (let i = 0; i < 40; i++) {
  parts.logRetry(
    { host: "claude", session: input.tag, agent: null, cwd: input.cwd, fid: input.guard.fid,
      rule: "plain-push", command: input.tag + " git push origin feat/" + "x".repeat(200) + i,
      hold: "retried" },
    input.guard,
  );
}
`;
  fs.writeFileSync(script, body);
  const payload = (tag: string) =>
    JSON.stringify({
      script: scriptFor(PARTS, ["logRetry"]),
      tag,
      cwd: worktree,
      guard,
    });
  const run = (tag: string) =>
    new Promise<number | null>((resolve) => {
      const child = spawn(process.execPath, [script, payload(tag)], {
        stdio: "ignore",
        env: { ...process.env, TMPDIR: path.join(base, "tmpdir") },
      });
      child.on("close", (code) => resolve(code));
    });
  const codes = await Promise.all([run("proc-a"), run("proc-b")]);
  expect(codes).toEqual([0, 0]);
  const lines = readLines(retriesFile());
  expect(lines).toHaveLength(80);
  for (const line of lines) {
    const row = JSON.parse(line);
    expect(typeof row).toBe("object");
    expect(["proc-a", "proc-b"]).toContain(row.session);
  }
});

it("retry log › a refusal and its retry change no tracked file", () => {
  const parts = loadParts();
  refuseAndRetry(parts, worktree);
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  expect(git(repo, ["status", "--porcelain"])).toBe("");
  expect(fs.existsSync(retriesFile())).toBe(true);
});

// --- Lost work, feature-worktree cleanups and the managed-run rule. The classifier gets the
// ctx a driver builds: `withGuardContext` carries the guard context and the work-at-risk answer.

const TIER_PARTS = [
  "shell-lex.js",
  "guardrails-cmd.js",
  "guardrails-deny.js",
  "guardrails-tiers.js",
  "guardrails-context.js",
];

type Verdict = { tier?: string; table?: string; id?: string; fix?: string } | null;

/** What a command that no tier touches reports: no verdict, or an `allow` row. */
const RUNS: (string | undefined)[] = [undefined, "allow"];

/** The tier of one command, `undefined` when no verdict came back. */
function tierAt(cwd: string, command: string): string | undefined {
  return verdictAt(cwd, command)?.tier;
}

/** The verdict of one command run from `cwd`, through the real context lookup. */
function verdictAt(cwd: string, command: string): Verdict {
  const script = scriptFor(TIER_PARTS, ["classifyShell", "withGuardContext"]);
  const context = vm.createContext({ require: nodeRequire, process, Buffer, queueMicrotask });
  const parts = vm.runInContext(script, context) as Record<string, any>;
  const ctx = parts.withGuardContext({ cwd, root: cwd, dirs: [cwd] });
  return parts.classifyShell(command, "claude", ctx) as Verdict;
}

/** The work-at-risk answer a driver's `ctx` gives for `cwd`: `withGuardContext` must attach it. */
function riskAt(cwd: string): unknown {
  const script = scriptFor(TIER_PARTS, ["classifyShell", "withGuardContext"]);
  const context = vm.createContext({ require: nodeRequire, process, Buffer, queueMicrotask });
  const parts = vm.runInContext(script, context) as Record<string, any>;
  const ctx = parts.withGuardContext({ cwd, root: cwd, dirs: [cwd] });
  return typeof ctx.workAtRisk === "function" ? ctx.workAtRisk([], []) : "no workAtRisk on ctx";
}

const modify = (dir: string) => fs.writeFileSync(path.join(dir, "a.txt"), "changed\n");
const untrack = (dir: string) => fs.writeFileSync(path.join(dir, "new.txt"), "new\n");

const LOST_WORK = JSON.parse(
  fs.readFileSync(
    path.resolve(
      path.dirname(fileURLToPath(import.meta.url)),
      "../../../../../tests/fixtures/guard-tiers/lost-work.json",
    ),
    "utf-8",
  ),
) as { lostWork: string[]; cleanup: string[]; mainCheckout: string[] };

/** Probes for the target-tree, unchecked-form and forced-branch-delete tests. `{worktree}` and `{main}` take the temp checkouts' paths. */
const OTHER_TREE = ["git worktree remove --force {worktree}", "git -C {worktree} reset --hard"];
const MAIN_TARGET = ["git -C {main} reset --hard"];
const UNCHECKED_FORMS = [
  "git checkout a.txt",
  "git checkout src/",
  "git switch -f other",
  "git checkout -f other",
  "git checkout --force other",
  "git switch --discard-changes other",
];
const BRANCH_DELETE_FORMS = [
  "git branch -d -f unmerged",
  "git branch -df unmerged",
  "git branch --delete --force unmerged",
];
const HEAD_PUSHES = ["git push origin HEAD", "git push origin", "git push origin @"];

/** The fixture probe that starts with `command`, whole or followed by a space. */
function probe(list: string[], command: string): string {
  const hit = list.find((p) => p === command || p.startsWith(`${command} `));
  if (hit === undefined) throw new Error(`no fixture probe for ${command}`);
  return hit;
}

const RESET_HARD = probe(LOST_WORK.lostWork, "git reset --hard");
const CLEAN_FORCED = probe(LOST_WORK.lostWork, "git clean -fd");
const RESTORE_ONE = probe(LOST_WORK.lostWork, "git restore a.txt");
const CHECKOUT_ONE = probe(LOST_WORK.lostWork, "git checkout -- a.txt");
const BRANCH_DELETE_PROBE = probe(LOST_WORK.lostWork, "git branch -D");
const BRANCH_DELETE = (name: string) => BRANCH_DELETE_PROBE.replace(/\S+$/, name);
const RESET_PLAIN = probe(LOST_WORK.cleanup, "git reset");
const STASH_PUSH = probe(LOST_WORK.cleanup, "git stash push");

it("lost work › reset --hard over uncommitted work is a hard deny", () => {
  expect(riskAt(worktree)).toBe(false);
  modify(worktree);
  expect(riskAt(worktree)).toBe(true);
  expect(verdictAt(worktree, RESET_HARD)).toMatchObject({ tier: "deny", table: "hard" });
  git(worktree, ["checkout", "--", "a.txt"]);
  untrack(worktree);
  expect(riskAt(worktree)).toBe(true);
  expect(verdictAt(worktree, RESET_HARD)).toMatchObject({ tier: "deny", table: "hard" });
  modify(repo);
  expect(riskAt(repo)).toBe(true);
  expect(verdictAt(repo, RESET_HARD)).toMatchObject({ tier: "deny", table: "hard" });
});

it("lost work › reset --hard on a clean feature worktree is allowed", () => {
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  expect(RUNS).toContain(tierAt(worktree, RESET_HARD));
});

it("lost work › reset --hard on a clean main checkout is refused once", () => {
  expect(git(repo, ["status", "--porcelain"])).toBe("");
  expect(verdictAt(repo, RESET_HARD)).toMatchObject({ tier: "refuse-once" });
});

it(
  "lost work › a failed or timed-out git status check counts as at risk",
  () => {
    // a working git on a clean tree is not at risk, so a later "at risk" comes from the broken git
    expect(riskAt(worktree)).toBe(false);
    const bin = path.join(base, "bin");
    fs.mkdirSync(bin);
    const original = String(process.env.PATH);
    // afterEach puts PATH back
    process.env.PATH = `${bin}${path.delimiter}${original}`;
    for (const body of ["exit 1", "exec /bin/sleep 10"]) {
      fs.writeFileSync(path.join(bin, "git"), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
      expect({ body, risk: riskAt(worktree) }).toEqual({ body, risk: true });
      expect({ body, verdict: verdictAt(worktree, RESET_HARD) }).toMatchObject({
        body,
        verdict: { tier: "deny", table: "hard" },
      });
    }
  },
  localLimit(30_000),
);

it("lost work › branch -D is hard unless merged or pushed, then refused once", () => {
  git(repo, ["switch", "-q", "-c", "unmerged"]);
  fs.writeFileSync(path.join(repo, "u.txt"), "u\n");
  git(repo, ["add", "u.txt"]);
  git(repo, ["commit", "-q", "-m", "unmerged work"]);
  git(repo, ["switch", "-q", "main"]);
  git(repo, ["branch", "merged-one"]);
  expect(verdictAt(repo, BRANCH_DELETE("unmerged"))).toMatchObject({ tier: "deny", table: "hard" });
  expect(verdictAt(repo, BRANCH_DELETE("merged-one"))).toMatchObject({ tier: "refuse-once" });
});

it("lost work › single-file restore of a modified path is a hard deny", () => {
  modify(worktree);
  expect(verdictAt(worktree, RESTORE_ONE)).toMatchObject({ tier: "deny", table: "hard" });
  expect(verdictAt(worktree, CHECKOUT_ONE)).toMatchObject({
    tier: "deny",
    table: "hard",
  });
});

it(
  "lost work › a single-file restore or checkout counts as at risk when git status fails or times out",
  () => {
    modify(worktree);
    const bin = path.join(base, "bin");
    fs.mkdirSync(bin);
    // afterEach puts PATH back
    process.env.PATH = `${bin}${path.delimiter}${String(process.env.PATH)}`;
    for (const body of ["exit 1", "exec /bin/sleep 10"]) {
      fs.writeFileSync(path.join(bin, "git"), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
      for (const command of [RESTORE_ONE, CHECKOUT_ONE]) {
        expect({ body, command, verdict: verdictAt(worktree, command) }).toMatchObject({
          body,
          command,
          verdict: { tier: "deny", table: "hard" },
        });
      }
    }
  },
  localLimit(30_000),
);

it("lost work › a forced git clean -x or -X counts as at risk on a clean tree", () => {
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  for (const command of [
    probe(LOST_WORK.lostWork, "git clean -fdx"),
    probe(LOST_WORK.lostWork, "git clean -fX"),
  ]) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
  // without -x the same clean tree lets a forced clean run
  expect(RUNS).toContain(tierAt(worktree, CLEAN_FORCED));
});

it("feature worktree › plain git reset with nothing to lose runs", () => {
  expect(RUNS).toContain(tierAt(worktree, RESET_PLAIN));
  untrack(worktree);
  expect(verdictAt(worktree, RESET_PLAIN)).toMatchObject({ tier: "refuse-once" });
});

it("feature worktree › git restore with nothing to lose runs", () => {
  expect(RUNS).toContain(tierAt(worktree, RESTORE_ONE));
});

it("feature worktree › git clean with nothing to lose runs", () => {
  expect(RUNS).toContain(tierAt(worktree, CLEAN_FORCED));
});

it("feature worktree › git stash push with nothing to lose runs", () => {
  expect(RUNS).toContain(tierAt(worktree, STASH_PUSH));
  untrack(worktree);
  expect(verdictAt(worktree, STASH_PUSH)).toMatchObject({ tier: "refuse-once" });
});

it("main checkout › a branch switch, stash push and plain reset, restore and clean are refused once", () => {
  git(repo, ["branch", "side"]);
  for (const command of [
    probe(LOST_WORK.mainCheckout, "git switch"),
    probe(LOST_WORK.mainCheckout, "git checkout"),
    STASH_PUSH,
    RESET_PLAIN,
    RESTORE_ONE,
    CLEAN_FORCED,
  ]) {
    expect({ command, tier: verdictAt(repo, command)?.tier }).toEqual({
      command,
      tier: "refuse-once",
    });
  }
});

it("decisions apply --by=owner asks in a managed run on Claude", () => {
  // the main checkout's pinned bkit: the path the standard form names, from the worktree too
  const pinned = path.join(repo, "node_modules", ".bin", "bkit");
  fs.mkdirSync(path.dirname(pinned), { recursive: true });
  fs.writeFileSync(pinned, "#!/bin/sh\nexit 0\n");
  fs.chmodSync(pinned, 0o755);
  const bkit = resolveBkitBinary(repo);
  expect(bkit).toBe(pinned);
  const command = `"${bkit}" decisions apply --by=owner`;
  const retry = `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`;
  expect(verdictAt(worktree, command)?.tier).not.toBe("deny");
  writeActiveMarker();
  const { guardContext } = loadParts();
  expect(guardContext(ctxFor(worktree)).mode).toBe("managed");
  const managed = verdictAt(worktree, command);
  expect(managed).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
  // an ask carries no hard-deny table and no "NEVER apply a decision as the owner" fix
  expect(managed).not.toHaveProperty("table");
  expect(managed).not.toHaveProperty("fix");
  expect(verdictAt(worktree, retry)).toMatchObject({ tier: "ask", id: "decisions-apply-owner" });
  // the bare form and the shell-variable form are refused, with the standard form as the retry
  for (const other of [
    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
    '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
  ]) {
    const refused = verdictAt(worktree, other);
    expect({ other, tier: refused?.tier, table: refused?.table }).toEqual({
      other,
      tier: "deny",
      table: "hard",
    });
    expect(refused?.fix, other).toContain(retry);
  }
});

/** A fixture probe with `{worktree}` and `{main}` replaced by the temp checkouts' paths. */
const fill = (command: string) =>
  command.split("{worktree}").join(worktree).split("{main}").join(repo);

it("lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout", () => {
  const remove = fill(probe(OTHER_TREE, "git worktree remove --force"));
  expect(git(repo, ["status", "--porcelain"])).toBe("");
  modify(worktree);
  untrack(worktree);
  expect(git(repo, ["status", "--porcelain"])).toBe("");
  expect({ remove, verdict: verdictAt(repo, remove) }).toMatchObject({
    remove,
    verdict: { tier: "deny", table: "hard" },
  });
  // the relative spelling names the same tree
  const relative = remove.split(worktree).join(path.join(".worktrees", FID));
  expect({ relative, verdict: verdictAt(repo, relative) }).toMatchObject({
    relative,
    verdict: { tier: "deny", table: "hard" },
  });
});

it("lost work › git -C into a dirty worktree keeps reset --hard a hard deny", () => {
  const second = addWorktree("second", "feat/second");
  const intoWorktree = fill(probe(OTHER_TREE, "git -C"));
  const intoMain = fill(probe(MAIN_TARGET, "git -C"));
  // a clean target never reads as a feature-worktree cleanup: the -C target is the main checkout
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  expect(verdictAt(worktree, intoMain)).toMatchObject({ tier: "refuse-once" });
  expect(verdictAt(second, intoMain)).toMatchObject({ tier: "refuse-once" });
  modify(worktree);
  for (const cwd of [repo, second]) {
    expect(git(cwd, ["status", "--porcelain"])).toBe("");
    expect({ cwd, verdict: verdictAt(cwd, intoWorktree) }).toMatchObject({
      cwd,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

/** Probes that reach another checkout through a `cd`, a `pushd` or the `GIT_DIR` / `GIT_WORK_TREE` environment. */
const MOVED_INTO_MAIN = [
  "cd {main} && git reset --hard",
  "cd {main}; git reset --hard",
  "pushd {main} && git restore .",
  "(cd {main} && git reset --hard)",
  "GIT_DIR={main}/.git git reset --hard",
  "GIT_WORK_TREE={main} git reset --hard",
];

it("lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny", () => {
  modify(repo);
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  for (const command of MOVED_INTO_MAIN.map(fill)) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("lost work › a cd into a target the guard cannot resolve counts as at risk", () => {
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  expect(RUNS).toContain(tierAt(worktree, RESET_HARD));
  for (const command of ['cd "$X" && git reset --hard', "cd - && git reset --hard"]) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("lost work › a cd into a clean worktree checks that worktree, not the call's own", () => {
  const second = addWorktree("second", "feat/second");
  modify(worktree);
  expect(verdictAt(worktree, RESET_HARD)).toMatchObject({ tier: "deny", table: "hard" });
  expect(git(second, ["status", "--porcelain"])).toBe("");
  expect(RUNS).toContain(tierAt(worktree, `cd ${second} && git reset --hard`));
  // a subshell's cd ends with the subshell
  const scoped = `(cd ${second}) && git reset --hard`;
  expect({ scoped, verdict: verdictAt(worktree, scoped) }).toMatchObject({
    scoped,
    verdict: { tier: "deny", table: "hard" },
  });
});

/** `cd` and `pushd` forms that may leave the shell where it was, each moving into `{worktree}`. */
const MAYBE_MOVED = [
  "true || cd {worktree}; git reset --hard",
  "false && cd {worktree}; git reset --hard",
  "[ -d /nonexistent ] && cd {worktree}; git reset --hard",
  "if false; then cd {worktree}; fi; git reset --hard",
  "while false; do cd {worktree}; done; git reset --hard",
  "cd {worktree} | cat; git reset --hard",
  "cd {worktree} & git reset --hard",
  "f() { cd {worktree}; }; git reset --hard",
  "pushd -n {worktree}; git reset --hard",
  "cd {worktree} extra; git reset --hard",
];

it("lost work › a cd that may not take effect checks the folder before it as well as its target", () => {
  modify(repo);
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  for (const command of MAYBE_MOVED.map(fill)) {
    expect({ command, verdict: verdictAt(repo, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
  // a cd that runs moves the reset into the clean worktree
  expect(RUNS).toContain(tierAt(repo, fill("cd {worktree} && git reset --hard")));
  // both places clean: nothing is at risk, so the forms stay allowed
  const second = addWorktree("second", "feat/second");
  for (const command of MAYBE_MOVED) {
    const filled = command.split("{worktree}").join(second);
    expect({ filled, tier: tierAt(worktree, filled) }).toMatchObject({ filled });
    expect(RUNS).toContain(tierAt(worktree, filled));
  }
  // a cd into a folder that does not exist leaves the shell in the clean worktree
  expect(RUNS).toContain(tierAt(worktree, "cd .worktrees 2>/dev/null; git reset --hard"));
});

it("lost work › a cd into a folder that does not exist also checks the checkout that would hold it", () => {
  modify(repo);
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  for (const [at, command] of [
    [repo, `cd ${worktree} 2>/dev/null; cd ${repo}/nonexistent 2>/dev/null; git reset --hard`],
    [worktree, `ln -s ${repo} linked && cd linked && git reset --hard`],
  ]) {
    expect({ command, verdict: verdictAt(at, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("lost work › a command chained by && after a cd runs only in the cd's folder", () => {
  modify(repo);
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  for (const command of [
    "git status && cd {worktree} && git reset --hard",
    "git status && cd {worktree} && git clean -fd",
    "true && cd {worktree} && git checkout -- a.txt",
    "if cd {worktree}; then git reset --hard; fi",
  ].map(fill)) {
    expect(RUNS, command).toContain(tierAt(repo, command));
  }
  // a command that can run after the cd failed or was skipped still checks the folder before it
  for (const command of [
    "git status && cd {worktree}; git reset --hard",
    "git status && cd {worktree} || git reset --hard",
    "true || cd {worktree} && git reset --hard",
  ].map(fill)) {
    expect({ command, verdict: verdictAt(repo, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("lost work › cd - and popd go back to a folder the command moved from", () => {
  modify(repo);
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  for (const command of [
    "cd /tmp; ls; cd -; git checkout -- a.txt",
    "cd /tmp && ls && cd - && git restore a.txt",
    "pushd {main} && git status && popd && git checkout -- .",
    "pushd {main} && git status; popd; git reset --hard",
    "true && cd /tmp && cd - && git reset --hard",
  ].map(fill)) {
    expect(RUNS, command).toContain(tierAt(worktree, command));
  }
  // with no earlier move in the command, or one that may not have run, the folder is unknown
  for (const command of [
    "cd - && git reset --hard",
    "popd; git reset --hard",
    "cd {main}; cd /tmp; cd -; git reset --hard",
    "pushd {main}; pushd /tmp; popd; git reset --hard",
    "true && cd /tmp; cd -; git reset --hard",
  ].map(fill)) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("lost work › a git command in a folder the command makes is judged by the checkout that holds it", () => {
  modify(repo);
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  for (const command of [
    'cd "$(mktemp -d)" && git init -q && git reset --hard',
    'T=$(mktemp -d); cd "$T"; git init -q; git checkout -- f',
    `mkdir -p ${base}/fresh && cd ${base}/fresh && git init -q && git reset --hard`,
  ]) {
    expect(RUNS, command).toContain(tierAt(worktree, command));
  }
  // a new folder inside the dirty main checkout is judged by the main checkout
  const inside = `mkdir -p ${repo}/made && cd ${repo}/made && git reset --hard`;
  expect(verdictAt(worktree, inside)).toMatchObject({ tier: "deny", table: "hard" });
});

it("lost work › a cd to ~ or ~/x resolves with the home folder", () => {
  modify(repo);
  const home = process.env.HOME;
  try {
    process.env.HOME = path.dirname(worktree);
    const clean = `cd ~/${path.basename(worktree)} && git reset --hard`;
    expect(RUNS, clean).toContain(tierAt(repo, clean));
    process.env.HOME = repo;
    expect(verdictAt(worktree, "cd ~ && git reset --hard")).toMatchObject({
      tier: "deny",
      table: "hard",
    });
  } finally {
    process.env.HOME = home;
  }
});

const WRITE_PARTS = [...TIER_PARTS, "guardrails-shell.js"];

/** The verdict of one command for a hook context `hookCtx`, with the shell edit analysis loaded. */
function writeVerdict(hookCtx: Record<string, unknown>, command: string): Record<string, any> {
  const script = scriptFor(WRITE_PARTS, ["classifyShell", "withGuardContext"]);
  const context = vm.createContext({ require: nodeRequire, process, Buffer, queueMicrotask });
  const parts = vm.runInContext(script, context) as Record<string, any>;
  return parts.classifyShell(command, "claude", parts.withGuardContext(hookCtx)) ?? {};
}

const claudeCtx = (cwd: string) => ({ cwd, dirs: [cwd] });

it("edit tiers › a cd that may not take effect keeps a ledger or live-file write a hard deny", () => {
  protectedFiles(repo);
  for (const command of [
    "true || cd /tmp; echo x >> docs/decisions.jsonl",
    "cd /tmp | true; rm -rf .claude/hooks",
    "cd /tmp & rm docs/decisions.jsonl",
  ]) {
    expect({ command, verdict: writeVerdict(claudeCtx(repo), command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("edit tiers › a ledger or live-file write through a symlinked folder is a hard deny", () => {
  const link = `${base}-link`;
  fs.symlinkSync(base, link);
  try {
    const logical = path.join(link, "repo");
    fs.mkdirSync(path.join(repo, "docs"));
    const forms: [Record<string, unknown>, string][] = [
      [claudeCtx(logical), "echo x >> docs/decisions.jsonl"],
      [claudeCtx(logical), "echo x > .claude/settings.json"],
      [claudeCtx(logical), "sed -i '' s/a/b/ docs/decisions.jsonl"],
      [claudeCtx(logical), `echo x >> ${logical}/docs/decisions.jsonl`],
      [claudeCtx(logical), `echo x >> ${repo}/docs/decisions.jsonl`],
      [claudeCtx(repo), `echo x >> ${logical}/docs/decisions.jsonl`],
      [claudeCtx(path.join(logical, "docs")), "echo x >> decisions.jsonl"],
      [ctxFor(logical), "echo x >> docs/decisions.jsonl"],
    ];
    for (const [hookCtx, command] of forms) {
      expect({ command, cwd: hookCtx.cwd, verdict: writeVerdict(hookCtx, command) }).toMatchObject({
        command,
        verdict: { tier: "deny", table: "hard" },
      });
    }
  } finally {
    fs.unlinkSync(link);
  }
});

it("edit tiers › a project in a subfolder of a bigger repository keeps its own ledgers and live files", () => {
  const app = path.join(repo, "packages", "app");
  fs.mkdirSync(path.join(app, "docs"), { recursive: true });
  for (const hookCtx of [claudeCtx(app), ctxFor(app)]) {
    for (const command of ["echo x >> docs/decisions.jsonl", "echo x > .claude/settings.json"]) {
      expect({ command, root: hookCtx, verdict: writeVerdict(hookCtx, command) }).toMatchObject({
        command,
        verdict: { tier: "deny", table: "hard" },
      });
    }
  }
});

it("lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it", () => {
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  const top = [
    'cd "$(git rev-parse --show-toplevel)" && git restore a.txt',
    "cd $(git rev-parse --show-toplevel) && git checkout -- a.txt",
    "cd `git rev-parse --show-toplevel` && git reset --hard",
  ];
  for (const command of top) expect(RUNS).toContain(tierAt(worktree, command));
  modify(worktree);
  for (const command of top) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard", fix: expect.stringContaining("Commit or push") },
    });
  }
  for (const command of ['cd "$X" && git reset --hard', 'git -C "$X" reset --hard']) {
    const verdict = verdictAt(worktree, command) as Record<string, any>;
    expect({ command, verdict }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard", fix: expect.stringContaining("a call of its own") },
    });
    expect(verdict.fix, command).toContain("literal path to a folder that exists");
    expect(verdict.fix, command).not.toContain("Commit or push");
  }
});

/** A plain folder with a ledger and a live hook file in it. */
function protectedFiles(dir: string): void {
  fs.mkdirSync(path.join(dir, "docs"), { recursive: true });
  fs.writeFileSync(path.join(dir, "docs", "decisions.jsonl"), "{}\n");
  fs.mkdirSync(path.join(dir, ".claude", "hooks"), { recursive: true });
  fs.writeFileSync(path.join(dir, ".claude", "hooks", "h.cjs"), "h\n");
}

it("edit tiers › deleting a folder is a hard deny only when it holds a ledger or live file", () => {
  const plain = path.join(base, "plain");
  fs.mkdirSync(path.join(plain, "docs"), { recursive: true });
  fs.writeFileSync(path.join(plain, "docs", "notes.md"), "n\n");
  fs.mkdirSync(path.join(plain, ".claude", "skills"), { recursive: true });
  const deletions = ["rm -rf docs", "rm -rf .claude", "rm -rf .claude/hooks", "rm -rf ."];
  for (const command of [...deletions, "rm -rf .bkit"]) {
    expect(writeVerdict(claudeCtx(plain), command).tier, command).not.toBe("deny");
  }
  protectedFiles(plain);
  protectedFiles(repo);
  for (const [dir, command] of deletions.flatMap((c) => [plain, repo].map((d) => [d, c]))) {
    expect({ dir, command, verdict: writeVerdict(claudeCtx(dir!), command!) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
  expect(writeVerdict(claudeCtx(plain), "rm -rf .").what).toBe(
    "a shell deletion of the project's top folder, which holds the ledger files",
  );
});

it("edit tiers › a write chained by && after a cd is judged in the cd's folder", () => {
  protectedFiles(repo);
  const empty = path.join(base, "empty");
  fs.mkdirSync(empty);
  for (const command of [
    `mkdir -p ${base}/made && cd ${base}/made && mkdir -p docs && echo '{}' > docs/decisions.jsonl`,
    `git status && cd ${empty} && rm -rf .claude`,
    "mkdir -p out && cd out && rm -rf .",
  ]) {
    expect(writeVerdict(claudeCtx(repo), command).tier, command).not.toBe("deny");
  }
  // after a list separator the cd may not have run, so the folder before it counts too
  expect(writeVerdict(claudeCtx(repo), `git status && cd ${empty}; rm -rf .claude`)).toMatchObject({
    tier: "deny",
    table: "hard",
  });
});

it("edit tiers › from a worktree or a nested project the protected files stay protected", () => {
  protectedFiles(repo);
  for (const command of [
    "echo x >> ../../docs/decisions.jsonl",
    `echo x >> ${repo}/docs/decisions.jsonl`,
    `rm -rf ${repo}/docs`,
    `rm -rf ${repo}/.claude/hooks`,
  ]) {
    expect({ command, verdict: writeVerdict(claudeCtx(worktree), command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
  const app = path.join(repo, "packages", "app");
  protectedFiles(app);
  for (const command of ["rm -rf .claude", "rm -rf docs"]) {
    expect({ command, verdict: writeVerdict(claudeCtx(app), command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("edit tiers › a cwd that is a symlink to a subfolder keeps the checkout's top folder", () => {
  protectedFiles(repo);
  fs.mkdirSync(path.join(repo, "src"));
  fs.mkdirSync(path.join(base, "x"));
  const link = path.join(base, "x", "link");
  fs.symlinkSync(path.join(repo, "src"), link);
  expect(writeVerdict(claudeCtx(link), "echo x > notes.md").edits?.root).toBe(repo);
  for (const command of [`echo x > ${repo}/docs/decisions.jsonl`, `rm -rf ${repo}/docs`]) {
    expect({ command, verdict: writeVerdict(claudeCtx(link), command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("production › a push of HEAD or a remote-only push from the default branch is production", () => {
  expect(git(repo, ["branch", "--show-current"])).toBe("main");
  for (const command of HEAD_PUSHES) {
    expect({ command, tier: verdictAt(repo, command)?.tier }).toEqual({ command, tier: "ask" });
  }
  // inside a workflow the same push is a hard deny, not a refusal that the retry gets past
  writeLiveLock(FID);
  for (const command of HEAD_PUSHES) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier", () => {
  git(repo, ["branch", "other"]);
  fs.mkdirSync(path.join(worktree, "src"));
  fs.writeFileSync(path.join(worktree, "src", "x.txt"), "x\n");
  git(worktree, ["add", "src/x.txt"]);
  git(worktree, ["commit", "-q", "-m", "add src"]);
  git(repo, ["switch", "-q", "-c", "unmerged"]);
  fs.writeFileSync(path.join(repo, "u.txt"), "u\n");
  git(repo, ["add", "u.txt"]);
  git(repo, ["commit", "-q", "-m", "unmerged work"]);
  git(repo, ["switch", "-q", "main"]);
  git(repo, ["branch", "merged-one"]);

  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  modify(worktree);
  for (const command of UNCHECKED_FORMS) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
  // a plain branch switch in the main checkout keeps its refuse-once row
  expect(verdictAt(repo, probe(LOST_WORK.mainCheckout, "git switch"))).toMatchObject({
    tier: "refuse-once",
  });

  for (const command of BRANCH_DELETE_FORMS) {
    expect({ command, verdict: verdictAt(repo, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
    // the same forced spelling on a merged branch has nothing to lose
    const merged = command.replace("unmerged", "merged-one");
    expect({ merged, tier: verdictAt(repo, merged)?.tier }).toEqual({
      merged,
      tier: "refuse-once",
    });
  }
});

/** A stopped merge in the feature worktree: `a.txt` is unmerged, `b.txt` is a plain modified file. */
function stopMergeOnA(): void {
  fs.writeFileSync(path.join(repo, "b.txt"), "b\n");
  git(repo, ["add", "b.txt"]);
  git(repo, ["commit", "-q", "-m", "add b"]);
  git(worktree, ["merge", "-q", "main"]);
  fs.writeFileSync(path.join(worktree, "a.txt"), "feature\n");
  git(worktree, ["commit", "-q", "-am", "feature edit"]);
  fs.writeFileSync(path.join(repo, "a.txt"), "main\n");
  git(repo, ["commit", "-q", "-am", "main edit"]);
  mergeMainStopsOnConflict(worktree);
  expect(git(worktree, ["ls-files", "-u", "--", "a.txt"])).not.toBe("");
}

it("lost work › checkout or restore --theirs/--ours of a conflicted path is not denied", () => {
  stopMergeOnA();
  const conflicted = [
    "git checkout --theirs -- a.txt",
    "git checkout --ours -- a.txt",
    "git checkout --theirs a.txt",
    "git restore --ours a.txt",
    "git restore --theirs a.txt",
  ];
  for (const command of conflicted) {
    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
      command,
      tier: "deny",
    });
  }
  // the same flags on a path that is not unmerged keep the work-at-risk check
  modify(worktree);
  fs.writeFileSync(path.join(worktree, "b.txt"), "changed b\n");
  for (const command of ["git checkout --theirs -- b.txt", "git restore --ours b.txt"]) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them", () => {
  const rows = JSON.parse(
    fs.readFileSync(
      path.resolve(
        path.dirname(fileURLToPath(import.meta.url)),
        "../../../../../tests/fixtures/guard-tiers/lost-work.json",
      ),
      "utf-8",
    ),
  ) as { conflicted: string[]; notConflicted: string[] };
  // a.txt and src/a.txt are unmerged; b.txt and src/b.txt are plain tracked files
  fs.mkdirSync(path.join(repo, "src"));
  for (const f of ["b.txt", "src/a.txt", "src/b.txt"]) {
    fs.writeFileSync(path.join(repo, f), "base\n");
  }
  git(repo, ["add", "b.txt", "src"]);
  git(repo, ["commit", "-q", "-m", "add files"]);
  git(worktree, ["merge", "-q", "main"]);
  for (const f of ["a.txt", "src/a.txt"]) fs.writeFileSync(path.join(worktree, f), "feature\n");
  git(worktree, ["commit", "-q", "-am", "feature edit"]);
  for (const f of ["a.txt", "src/a.txt"]) fs.writeFileSync(path.join(repo, f), "main\n");
  git(repo, ["commit", "-q", "-am", "main edit"]);
  mergeMainStopsOnConflict(worktree);
  expect(git(worktree, ["ls-files", "-u", "--", "src/a.txt"])).not.toBe("");
  fs.writeFileSync(path.join(worktree, "src", "b.txt"), "unsaved edit\n");
  fs.writeFileSync(path.join(worktree, "b.txt"), "changed b\n");
  for (const command of rows.conflicted) {
    expect({ command, tier: verdictAt(worktree, command)?.tier }).not.toEqual({
      command,
      tier: "deny",
    });
  }
  for (const command of rows.notConflicted) {
    expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
      command,
      verdict: { tier: "deny", table: "hard" },
    });
  }
});

it("context › decisions apply --by owner in the space form is refused with the standard form as the retry, in and out of a managed run", () => {
  const commands = [
    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
    'bkit decisions apply --file=d.md --by "$WHO" --answer=Q1=A',
  ];
  const retry = `"${resolveBkitBinary(repo)}" decisions apply --by=owner --file=d.md --answer=Q1=A`;
  const expectRefused = () => {
    for (const command of commands) {
      const verdict = verdictAt(worktree, command);
      expect({ command, tier: verdict?.tier, table: verdict?.table }).toEqual({
        command,
        tier: "deny",
        table: "hard",
      });
      expect(verdict?.fix, command).toContain(retry);
    }
  };
  expectRefused();
  writeActiveMarker();
  expectRefused();
  // a worker value is not the owner
  expect(
    verdictAt(worktree, "bkit decisions apply --file=d.md --by worker --answer=Q1=A")?.tier,
  ).not.toBe("deny");
});

it("context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context", () => {
  for (const fid of ["eng-12-login", "login-form"]) {
    const dir = addWorktree(fid, `feat/${fid}`);
    writeLiveLock(fid);
    expect({ fid, verdict: verdictAt(dir, "gh pr merge 1") }).toMatchObject({
      fid,
      verdict: { tier: "deny", table: "hard" },
    });
    const { guardContext } = loadParts();
    const guard = guardContext(ctxFor(dir));
    expect({ fid, mode: guard.mode, guardFid: guard.fid }).toEqual({
      fid,
      mode: "workflow",
      guardFid: fid,
    });
  }
});

it("lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in", () => {
  modify(repo);
  expect(git(worktree, ["status", "--porcelain"])).toBe("");
  for (const command of [
    "export GIT_DIR={main}/.git; git reset --hard",
    "export GIT_WORK_TREE={main}; git reset --hard",
    "GIT_DIR={main}/.git; export GIT_DIR; git reset --hard",
    "GIT_DIR={main}/.git; git reset --hard",
    "GIT_WORK_TREE={main}; git reset --hard",
  ].map(fill)) {
    expect({ command, tier: tierAt(worktree, command) }).toMatchObject({
      command,
      tier: expect.not.stringMatching(/^deny$/),
    });
    expect(RUNS).toContain(tierAt(worktree, command));
  }
  // the kept forms: a GIT_DIR on the git command's own prefix and a cd still follow
  expect(verdictAt(worktree, fill("GIT_DIR={main}/.git git reset --hard"))).toMatchObject({
    tier: "deny",
    table: "hard",
  });
  expect(verdictAt(worktree, fill("cd {main} && git reset --hard"))).toMatchObject({
    tier: "deny",
    table: "hard",
  });
});
