// vitest.setup.ts — runs in every test worker before its test files load.
//
// Seven jobs: strip inherited git environment variables (below), stop git's search for a repo
// at the temp folder, fail any test that changes the git identity or core.bare of the repo the
// suite runs from, point the bkit config and cache folders at an empty temp folder, set
// `BKIT_LOAD_CHECKED=1` so fixture CLI calls never wait on the machine's real load, set the
// fixed CI / local test limits as each test file starts (bottom, via
// vitest.timeout-budget.ts), and give every synchronous child call that sets no `timeout` the
// running test's remaining time, so a hung child fails the test instead of blocking the worker
// (vitest.child-deadline.ts).
//
// `globals` is not enabled in vitest.config.ts, so these are imported, not free.
import childProcess from "node:child_process";
import * as fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import * as os from "node:os";
import * as path from "node:path";
import { afterAll, afterEach, beforeEach, expect, type Task, vi } from "vitest";

import { withChildDeadline } from "./vitest.child-deadline.ts";
import { guardRepoConfig, repoConfigFile } from "./vitest.repo-config-guard.ts";
import { tierTimeouts } from "./vitest.timeout-budget.ts";
import { LIMIT_FACTOR_ENV, ciLimitFactor } from "./vitest.timeout-budget.ts";

// Strip inherited git environment variables so no test can accidentally operate
// on the real bkit repo.
//
// WHY: when the suite is invoked from inside a git hook (`.husky/pre-push` runs
// both vitest tiers through `bkit:gate:static-unit-integration`), git exports GIT_DIR / GIT_WORK_TREE / GIT_INDEX_FILE /
// GIT_COMMON_DIR / GIT_OBJECT_DIRECTORY / … into the environment for the hook and
// every child process. Integration tests that run `git` in an `os.tmpdir()`
// scratch repo via child_process inherit these, and they OVERRIDE the child's
// `cwd` — so `git init` / `git add` / `git commit` operate on the REAL repo, not
// the temp dir. On 2026-07-13 this hijacked the checked-out `feat/dev-wip-park`
// branch (moving it onto a test's fixture commits) and the in-flight `git push`
// then shipped that garbage to origin. See project memory
// "No concurrent bkit workflows on one clone" (2026-07-13 incident).
//
// Deleting GIT_* here makes temp-repo git commands discover their repository
// purely from `cwd`, and read-only tests that DO want the real repo already use
// an explicit `git -C <REPO_ROOT> …` (which ignores GIT_DIR), so they are
// unaffected. In a normal `pnpm test` run (not from a hook) no GIT_* vars are
// set, so this is a no-op.
for (const key of Object.keys(process.env)) {
  if (key.startsWith("GIT_")) {
    delete process.env[key];
  }
}

// Stop git's search for a repo at the temp folder. With TMPDIR inside a checkout, a test's
// temp folder that is not a repo of its own would otherwise resolve to that checkout, and an
// engine command under test would append its rows to the checkout's real ledgers.
process.env.GIT_CEILING_DIRECTORIES = os.tmpdir();

// The strip above covers inherited variables only. A test whose git command still reaches
// the real repo — a cwd or `-C` path outside its temp dir — writes its fixture identity or
// core.bare=true into the checkout's shared `.git/config`. The guard reads user.name /
// user.email / core.bare / core.worktree there before the file runs and after each test
// (and after the file's own hooks), fails the test that changed one, and puts the old
// values back (vitest.repo-config-guard.ts).
const testPath = expect.getState().testPath ?? "";
const testFile = path.relative(process.cwd(), testPath);
const repoConfig = guardRepoConfig(repoConfigFile(process.cwd()));
afterEach(() => {
  repoConfig.check(`${testFile} > ${expect.getState().currentTestName ?? "(unnamed test)"}`);
});
afterAll(() => {
  repoConfig.check(`${testFile} (beforeAll / afterAll hooks)`);
});

// No test asks the npm registry for the newest bkit (`shared/bkit-latest.ts`): a temp
// repo pinned to an old release would otherwise hit the network on every stamp.
// Tests of that lookup clear it with `vi.stubEnv("BKIT_NO_UPDATE_CHECK", "")`.
process.env.BKIT_NO_UPDATE_CHECK = "1";

// No test reads the developer's real chats: `workflows start` and `close` name the running chat
// from each host's chat-id variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`,
// `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`) and read it under
// `CLAUDE_CONFIG_DIR` or `ANTIGRAVITY_APP_DATA_DIR` (`commands/workflow/run-facts.ts`). `close` also
// lists the run's chats under `CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `HOME` and `XDG_DATA_HOME`
// (Antigravity, OpenCode and Cursor stores), so all four point at an empty scratch folder below.
// A test of that read sets its own variables.
delete process.env.CLAUDE_CODE_SESSION_ID;
delete process.env.CODEX_THREAD_ID;
delete process.env.OPENCODE_SESSION_ID;
delete process.env.CURSOR_CONVERSATION_ID;
delete process.env.ANTIGRAVITY_CONVERSATION_ID;
delete process.env.ANTIGRAVITY_APP_DATA_DIR;
delete process.env.AGY_CLI_AUTO_COMPACT_OVERRIDE;
delete process.env.BKIT_COMPACTION_ADVICE;

// No test journals into a real run: `runCommand` appends `engine-call` rows to the active
// run's `status.jsonl` found from the cwd, and a test run from this repo's own worktree would
// write into the live run. A test of the journal sets `BKIT_ENGINE_JOURNAL` itself.
process.env.BKIT_ENGINE_JOURNAL = "off";

// `.husky/pre-push` sets `FORCE_COLOR`. With an inherited `NO_COLOR` as well, every Node child prints
// a warning about the pair to stderr, which fails each test that reads a child's exact stderr.
delete process.env.NO_COLOR;

// Fixture CLI calls never wait on the machine's real 1-minute load (`commands/workflow/junit.ts`),
// and never inherit an outer gate's `LOCAL_STACK_LOCK_WAIT_S` over a test's own `BKIT_LOCK_WAIT_S`.
// Tests of the load check delete `BKIT_LOAD_CHECKED` or pass an explicit environment without it.
process.env.BKIT_LOAD_CHECKED = "1";
delete process.env.LOCAL_STACK_LOCK_WAIT_S;

// Corepack resolves its cache under `XDG_CACHE_HOME` when `COREPACK_HOME` is unset, so pin
// `COREPACK_HOME` before redirecting `XDG_CACHE_HOME` to reuse the host's cached pnpm across
// workers, and disable silent network downloads and latest-version fallback inside test workers.
process.env.COREPACK_HOME ??= path.join(
  process.env.XDG_CACHE_HOME ??
    process.env.LOCALAPPDATA ??
    path.join(os.homedir(), process.platform === "win32" ? "AppData/Local" : ".cache"),
  "node/corepack",
);
process.env.COREPACK_ENABLE_NETWORK ??= "0";
process.env.COREPACK_DEFAULT_TO_LATEST ??= "0";

// No test reads or writes the developer's real bkit config, cache or global Antigravity MCP
// folders: a real `~/.config/bkit/disk-prune.mjs` holds delete steps, any test that mints a
// worktree runs `bkit disk prune`'s low-disk check (`commands/workflow/disk.ts`), and MCP tip
// probes inspect `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` before `~/.gemini/config/mcp_config.json`.
// Each test file gets an empty folder of its own, removed when the file ends; a test that needs
// one sets its own. A worker killed mid-file leaves its folder for the >24h sweep in
// `vitest.test-lock.ts`.
const USER_CONFIG_ENV = [
  "BKIT_CLAUDE_USER_CONFIG",
  "BKIT_CODEX_USER_CONFIG",
  "BKIT_OPENCODE_USER_CONFIG",
  "BKIT_CURSOR_USER_CONFIG",
  "BKIT_ANTIGRAVITY_USER_CONFIG",
] as const;
const priorXdg: Record<string, string | undefined> = {
  HOME: process.env.HOME,
  ...(process.platform === "win32" ? { USERPROFILE: process.env.USERPROFILE } : {}),
  XDG_CONFIG_HOME: process.env.XDG_CONFIG_HOME,
  XDG_CACHE_HOME: process.env.XDG_CACHE_HOME,
  XDG_DATA_HOME: process.env.XDG_DATA_HOME,
  CLAUDE_CONFIG_DIR: process.env.CLAUDE_CONFIG_DIR,
  CODEX_HOME: process.env.CODEX_HOME,
  BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG: process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG,
  ...Object.fromEntries(USER_CONFIG_ENV.map((key) => [key, process.env[key]])),
};
const xdg = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-xdg-"));
process.env.HOME = xdg;
if (process.platform === "win32") process.env.USERPROFILE = xdg;
process.env.XDG_CONFIG_HOME = path.join(xdg, "config");
process.env.XDG_CACHE_HOME = path.join(xdg, "cache");
process.env.XDG_DATA_HOME = path.join(xdg, "data");
process.env.CLAUDE_CONFIG_DIR = path.join(xdg, "claude");
process.env.CODEX_HOME = path.join(xdg, "codex");
process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG = path.join(xdg, "gemini-mcp_config.json");
for (const key of USER_CONFIG_ENV) process.env[key] = path.join(xdg, `${key}.missing`);
afterAll(() => {
  for (const [key, value] of Object.entries(priorXdg)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(xdg, { recursive: true, force: true });
});

// The GateGuard hooks keep per-session state in `os.tmpdir()/bkit-gateguard-<uid>` and scan
// that whole folder on every call to drop old session files. The hook suites leave tens of
// thousands of files there, which makes each hook call cost hundreds of milliseconds and a
// many-call test time out under load. A hook suite gets a private temp folder of its own, so
// it only ever scans the session files it wrote; the folder is removed with the file.
if (testPath.includes(`${path.sep}audits${path.sep}hooks${path.sep}`)) {
  const savedTmp = process.env.TMPDIR;
  process.env.TMPDIR = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-hooks-tmp-"));
  const privateTmp = process.env.TMPDIR;
  afterAll(() => {
    if (savedTmp === undefined) delete process.env.TMPDIR;
    else process.env.TMPDIR = savedTmp;
    fs.rmSync(privateTmp, { recursive: true, force: true });
  });
}

// Budget: pick the tier's limits once per test file from `vitest.timeout-budget.ts`.
//
// setupFiles run once per test FILE, so `testPath` here is that file: integration files get the
// integration base, every other file the unit base. The config's own `...unitTimeouts()` sets
// the unit default; this overrides it per file. The factor is fixed (1 under CI, else
// LOCAL_HANG_FACTOR), so no load is read.
vi.setConfig(tierTimeouts(testPath.endsWith(".integration.test.ts")));
const { hookTimeout } = tierTimeouts(testPath.endsWith(".integration.test.ts"));

// Child limit: a synchronous child call blocks the worker, so Vitest's test timeout cannot fire
// during it. Each call without its own `timeout` gets a limit from where it runs, read from the
// hook state Vitest records on the running test (`task.result.hooks`, set to "run" while a
// `beforeEach` / `afterEach` hook runs, and kept across an `await`):
//   - in an each-hook (the file's own `beforeEach` / `afterEach`): the test's remaining time, never
//     less than the file's hook timeout, because an `afterEach` runs after the body has used its time;
//   - in the test body: the test's timeout counted from when the body starts (the moment Vitest marks
//     the `beforeEach` hooks "pass"), so time spent in `beforeEach` hooks is not taken off the body and
//     time spent in the body before the call is (Vitest's own test timeout starts at the body);
//   - outside a test (file-level code): the hook timeout.
// Clock taken when the setup file loads, before a test can mock `Date`: the child limit counts real time.
const realNow = Date.now.bind(Date);
let currentTask: Task | undefined;
let testDeadline: number | undefined;
let bodyStart: number | undefined;
beforeEach((ctx) => {
  currentTask = ctx.task;
  const limit = ctx.task.timeout;
  testDeadline = realNow() + (limit > 0 ? limit : hookTimeout);
  bodyStart = undefined;
  // Vitest sets `hooks.beforeEach = "pass"` right before it runs the test body. Observe that write
  // with an accessor on the hook-state object, so the body's start is known without a child call.
  const result = ctx.task.result;
  if (result === undefined) return;
  let state = result.hooks?.beforeEach;
  const hooks = { ...result.hooks };
  Object.defineProperty(hooks, "beforeEach", {
    enumerable: true,
    configurable: true,
    get: () => state,
    set: (next: typeof state) => {
      state = next;
      if (next === "pass") bodyStart = realNow();
    },
  });
  result.hooks = hooks;
});
afterEach(() => {
  currentTask = undefined;
  testDeadline = undefined;
  bodyStart = undefined;
});

function inEachHook(): boolean {
  const hooks = currentTask?.result?.hooks;
  return hooks?.beforeEach === "run" || hooks?.afterEach === "run";
}
withChildDeadline(childProcess, () => {
  if (currentTask === undefined || testDeadline === undefined) return hookTimeout;
  if (inEachHook()) return Math.max(hookTimeout, testDeadline - realNow());
  const limit = currentTask.timeout > 0 ? currentTask.timeout : hookTimeout;
  bodyStart ??= realNow();
  return bodyStart + limit - realNow();
});
syncBuiltinESMExports();

// Every test runs as on a laptop: GitHub Actions sets `GITHUB_ACTIONS` and `CI`, and the
// engine reads those (and the cloud markers) as "headless, nobody to ask"
// (`commands/workflow/runtime.ts`, `checks/before/env.ts`). Left set, a test passes on the
// laptop and fails in CI. Cleared after the budget above has read `CI`. A test of another
// runtime sets its own with `vi.stubEnv`. The factor is recorded first, so a test file's own
// `localLimit(N)` still reads 1 under CI.
process.env[LIMIT_FACTOR_ENV] = String(ciLimitFactor());
for (const key of [
  "BKIT_RUNTIME",
  "CLAUDE_CODE_REMOTE",
  "CURSOR_REMOTE_AGENT",
  "GITHUB_ACTIONS",
  "CI",
  "BKIT_PRE_PUSH_LOGGED",
]) {
  delete process.env[key];
}
