// vitest.workflows-fixture.ts — the temporary repos, stubs and runners that the `bkit workflows`
// tests share. Importing it also gives each test an empty HOME and removes its folders after it.
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, vi } from "vitest";
import { gatePackage } from "./vitest.gate-fixture";
import { CommandError, runCommand } from "./.bkit/core/engine/commands/lib";
import { branchesCommand } from "./.bkit/core/engine/commands/workflow/branches";
import { locksCommand, tryAcquireWorkflowLock } from "./.bkit/core/engine/commands/workflow/locks";
import { openRun, workflowsCommand } from "./.bkit/core/engine/commands/workflow/workflows";

export const dirs: string[] = [];
// The close reads every host's chats under HOME to fill `outcome.models`: each test gets an
// empty HOME, so no test reads (or matches its run to) the developer's real chats.
beforeEach(() => {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-empty-home-")));
  dirs.push(home);
  vi.stubEnv("HOME", home);
  // `repo()`'s origin is on github.com: under a runtime that never pushes dev, no
  // close reads it. A test of the local dev sync sets LOCAL and its own remote.
  vi.stubEnv("BKIT_RUNTIME", "CLOUD_CLAUDE");
});
afterEach(() => {
  vi.unstubAllEnvs();
  for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
});

export const FID = "12-export-csv";
export const M = "202607";
export const REL = `docs/plans/${M}/logs/${FID}`;

export const git = (cwd: string, ...args: string[]) =>
  spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
    cwd,
    encoding: "utf-8",
  }).stdout.trim();

export function repo() {
  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-")));
  dirs.push(cwd);
  git(cwd, "init", "-q", "-b", "dev");
  // The commands commit too, without the `-c` identity the helper passes.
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
  return cwd;
}

export const write = (cwd: string, rel: string, body: string) => {
  fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
  fs.writeFileSync(path.join(cwd, rel), body);
};
export const jsonl = (rows: object[]) => rows.map((r) => `${JSON.stringify(r)}\n`).join("");
export const rows = (file: string) =>
  fs
    .readFileSync(file, "utf-8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Record<string, unknown>);
/** True while git holds a rebase open (merge-backend or apply-backend state dir). */
export const rebaseInProgress = (gitDir: string) =>
  fs.existsSync(path.join(gitDir, "rebase-merge")) ||
  fs.existsSync(path.join(gitDir, "rebase-apply"));
export const statusOf = (cwd: string) => path.join(cwd, REL, "status.jsonl");
export const restoreEnvironment = (name: string, value: string | undefined) => {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
};
/** A `package.json` whose worktree copy list also names a file outside the checkout. */
export const outsideCopy = {
  ...gatePackage,
  bkit: { workflows: { worktrees: { copy: [".env", "../shared/.env"] } } },
};

export async function run(cwd: string, argv: string[]) {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCommand(
    [...argv, "--json"],
    [workflowsCommand, locksCommand, branchesCommand],
    {
      classicVerbs: new Set(),
      cwd,
      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
    },
  );
  return { code, json: out.length ? JSON.parse(out.join("")) : undefined, err: err.join("") };
}

export const wf = (verb: string, workflow: string, ...extra: string[]) => [
  "workflows",
  verb,
  `--workflow=${workflow}`,
  `--fid=${FID}`,
  ...extra,
];

/**
 * Take the feature's lock, unless a holder already has it, and open or resume the run of
 * `workflow` in the tree at `cwd` with `openRun`. `json.lock` is the lock this call took.
 */
export function openStart(
  cwd: string,
  workflow: string,
  o: { fid?: string; month?: string; sessionDir?: string } = {},
) {
  const err: string[] = [];
  const log = (m: string) => void err.push(`[bkit-workflows] ${m}\n`);
  const fid = o.fid ?? FID;
  const taken = tryAcquireWorkflowLock({ cwd, workflow, fid, month: o.month, log });
  const lock = "heldBy" in taken ? undefined : taken;
  try {
    const opened = openRun({ ...o, cwd, workflow, fid, log });
    const json = JSON.parse(JSON.stringify({ ...opened, lock }));
    return { code: 0, json, err: err.join("") };
  } catch (error: unknown) {
    if (!(error instanceof CommandError)) throw error;
    log(error.message);
    return { code: error.code, json: undefined, err: err.join("") };
  }
}

/** Every host's chat-id variable; a test sets the ones its host would. */
export const HOST_ID_VARS = [
  "CLAUDE_CODE_SESSION_ID",
  "CODEX_THREAD_ID",
  "OPENCODE_SESSION_ID",
  "CURSOR_CONVERSATION_ID",
  "ANTIGRAVITY_CONVERSATION_ID",
];

/**
 * Make this process look launched by `ancestry` (names, nearest first): a `ps` first on PATH
 * prints that parent chain from `process.ppid`, and TMPDIR points at an empty folder, so no
 * session-start hook record is found. Every host chat-id variable is cleared; set the ones
 * the host under test would set after calling this. Undone by `vi.unstubAllEnvs()`. The `ps`
 * runs once first, untimed: macOS can take over 250 ms to start a program it has not run
 * before, which would hit `readAncestry`'s limit.
 */
export function launchedBy(ancestry: string[]): void {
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

/**
 * A Linear GraphQL stub: `commentCreate` appends to the issue's comments and to the
 * returned `sent`; any other query answers the issue with those comments.
 */
export function linearCommentServer(): string[] {
  const sent: string[] = [];
  const comments: Array<{ body: string; createdAt: string }> = [];
  const create = (body: string) => {
    sent.push(body);
    comments.push({ body, createdAt: "2026-10-24T00:00:00Z" });
    return { data: { commentCreate: { success: true, comment: { url: "https://l/c" } } } };
  };
  const read = () => ({
    data: {
      issue: {
        identifier: "ENG-4",
        title: "t",
        url: "u",
        description: "",
        state: { name: "Todo" },
        labels: { nodes: [] },
        comments: { nodes: comments },
      },
    },
  });
  const answers: Record<string, (q: { variables: any }) => object> = {
    create: (q) => create(q.variables.input.body),
    read,
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_u: string, init: RequestInit) => {
      const q = JSON.parse(String(init.body)) as { query: string; variables: any };
      const kind = ["read", "create"][Number(q.query.includes("commentCreate"))]!;
      return new Response(JSON.stringify(answers[kind]!(q)));
    }),
  );
  return sent;
}

/** A run's status rows: started at `start` (ms), then failed. */
export const startedThenFailed = (workflow: string, start: number) =>
  jsonl([
    { type: "workflow-started", workflow, at: new Date(start).toISOString() },
    { type: "workflow-failed", workflow, at: new Date(start + 500).toISOString() },
  ]);

/**
 * A gh on PATH running `arms(bin)` (a `case "$1 $2"` arm list, `bin` being its folder); records its
 * calls in `{bin}/calls`.
 */
export function ghScript(arms: (bin: string) => string[]) {
  const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-gh-")));
  dirs.push(bin);
  fs.writeFileSync(
    path.join(bin, "gh"),
    ["#!/bin/sh", `echo "$*" >> "${bin}/calls"`, 'case "$1 $2" in', ...arms(bin), "esac", ""].join(
      "\n",
    ),
    { mode: 0o755 },
  );
  const calls = () =>
    fs.existsSync(path.join(bin, "calls"))
      ? fs.readFileSync(path.join(bin, "calls"), "utf-8").trim().split("\n")
      : [];
  return { bin, calls };
}

/** What a `ghStub` does beyond its default: an open PR throughout, `pr create` and `pr merge` succeeding. */
export type GhOptions = {
  /** `pr list` answers `[]` until `pr create` has run. */
  openAfterCreate?: boolean;
  /** `pr create` exits 1. */
  createFails?: boolean;
  /** `pr merge` exits 1, so the PR stays open. */
  mergeFails?: boolean;
};

/** A gh on PATH that records its calls and answers one open PR on `head`, merging on request. */
export function ghStub(head: string, base: "dev" | "none" = "dev", options: GhOptions = {}) {
  const baseField = base === "dev" ? ',"baseRefName":"dev"' : "";
  const open = `[{"number":9,"url":"https://github.com/o/r/pull/9","state":"OPEN"${baseField},"headRefName":"${head}"}]`;
  return ghScript((bin) => [
    options.createFails
      ? '  "pr create") exit 1 ;;'
      : `  "pr create") : > "${bin}/created"; exit 0 ;;`,
    options.openAfterCreate
      ? `  "pr list") if [ -f "${bin}/created" ]; then echo '${open}'; else echo '[]'; fi ;;`
      : `  "pr list") echo '${open}' ;;`,
    `  "pr view") if [ -f "${bin}/merged" ]; then echo '{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}'; else echo '{"number":9,"state":"OPEN"${baseField}}'; fi ;;`,
    options.mergeFails
      ? '  "pr merge") echo "merge blocked" >&2; exit 1 ;;'
      : `  "pr merge") : > "${bin}/merged"; exit 0 ;;`,
  ]);
}

/**
 * A branch an earlier attempt left on the bare `remote`: one commit on `branch` from the remote's
 * `dev` carrying `files`, pushed from a scratch clone. Returns the tip.
 */
export function leftBranch(
  remote: string,
  branch: string,
  files: Record<string, string>,
  links: Record<string, string> = {},
) {
  const clone = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-left-")));
  dirs.push(clone);
  git(clone, "clone", "-q", remote, ".");
  git(clone, "config", "user.email", "t@t");
  git(clone, "config", "user.name", "t");
  git(clone, "checkout", "-q", "-b", branch, "origin/dev");
  for (const [rel, body] of Object.entries(files)) write(clone, rel, body);
  for (const [rel, target] of Object.entries(links)) {
    fs.mkdirSync(path.dirname(path.join(clone, rel)), { recursive: true });
    fs.symlinkSync(target, path.join(clone, rel));
  }
  git(clone, "add", "-A");
  git(clone, "commit", "-qm", "chore: an earlier attempt's record [skip ci]");
  git(clone, "push", "-q", "origin", `HEAD:refs/heads/${branch}`);
  return git(clone, "rev-parse", "HEAD");
}

/** A pre-receive hook that refuses only pushes to dev. */
export const DEV_ONLY_HOOK =
  '#!/bin/sh\nwhile read o n ref; do [ "$ref" = refs/heads/dev ] && { echo "dev is protected" >&2; exit 1; }; done\nexit 0\n';

export async function withGhOnPath<T>(bin: string, fn: () => Promise<T>): Promise<T> {
  const saved = process.env.PATH;
  process.env.PATH = `${bin}${path.delimiter}${saved ?? ""}`;
  try {
    return await fn();
  } finally {
    process.env.PATH = saved;
  }
}
