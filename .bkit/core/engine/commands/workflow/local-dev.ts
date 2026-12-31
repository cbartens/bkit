// local-dev.ts — bring local `dev` level with `origin/dev` after a landing, when a
// fast-forward can do it safely, and say in one line what happened. It moves `dev`
// forward only: local commits, the index, the working tree, the active branch and
// other worktrees stay as they are.

import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import * as fs from "node:fs";
import * as path from "node:path";

import { DEV, git, runGit } from "../lib.js";
import { devRefRace, fetchDev, landBackoffMs, sleep } from "../land.js";
import { COULD_NOT_RUN_EXIT_CODES, installCommand } from "../../shared/package-manager.js";
import { TIMEOUTS } from "../../shared/timeouts.js";
import { holdStopSignals } from "./ledgers.js";
import { branchTree } from "./worktrees.js";

const UPSTREAM = `origin/${DEV}`;
const LOCAL_REF = `refs/heads/${DEV}`;
const UPSTREAM_REF = `refs/remotes/${UPSTREAM}`;

export type LocalDevState =
  | "equal"
  | "fast-forwarded"
  | "ahead"
  | "divergent"
  | "blocked"
  | "unavailable"
  | "pending"
  | "not-applicable";

export type LocalDevReason =
  | "occupied"
  | "edited-files"
  | "git-refused"
  | "fetch-failed"
  | "internal"
  | "close-pr-open"
  | "no-local-dev"
  | "no-dev-push-runtime";

export interface LocalDevSync {
  state: LocalDevState;
  reason: LocalDevReason | null;
  /** Commits local `dev` has that the fetched tip lacks; null when not counted. */
  ahead: number | null;
  /** Commits the fetched tip had that local `dev` lacked; null when not counted. */
  behind: number | null;
  /** Local `dev` before the sync. */
  from: string | null;
  /** Local `dev` after the sync. */
  to: string | null;
  /** The fetched `origin/dev` tip. */
  target: string | null;
  /** The frozen install: true, false (failed), null (not run). */
  installed: boolean | null;
  line: string;
}

export interface LocalDevOptions {
  runtimeDevPushes: boolean;
  /** An open close PR still holds the landing. */
  pendingPr?: number;
  /** The commit the caller landed on `origin/dev`. */
  landed?: string;
  /** How many of the run's own commits are on `origin/dev` as copies. */
  replayedOwn?: number;
  routine?: "failure-handover";
  /** The caller fetched `origin/dev` successfully after its landing. */
  fetched?: boolean;
}

/** Fetch `origin/dev`, retrying while another git process holds the ref. */
async function fetched(root: string, log: (message: string) => void): Promise<boolean> {
  for (let attempt = 1; ; attempt++) {
    const res = fetchDev(root);
    if (res.ok) return true;
    if (attempt >= TIMEOUTS.LOCAL_DEV_FETCH_ATTEMPTS || !devRefRace(res.stderr)) {
      log(`git fetch origin ${DEV} failed: ${res.stderr}`);
      return false;
    }
    await sleep(landBackoffMs(attempt));
  }
}

/**
 * Kill the running child `pid` and every process below it. All are paused first: a
 * paused process starts no child and stays the parent of those it has, so a list
 * that names nobody new is complete. Without a process list only `pid` is killed.
 * A stop signal takes effect after the kill, so that nothing stays paused.
 */
function killTree(pid: number, log: (message: string) => void): void {
  const letSignalsPass = holdStopSignals();
  const paused = new Set<number>();
  const signal = (p: number, name: "SIGSTOP" | "SIGKILL"): boolean => {
    try {
      return process.kill(p, name);
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== "ESRCH")
        log(`warning: local ${DEV} sync could not end process ${p} of the install: ${String(err)}`);
      return false;
    }
  };
  const pause = (p: number) => {
    if (signal(p, "SIGSTOP")) paused.add(p);
  };
  pause(pid);
  let complete = false;
  // The bound covers processes that start others faster than `ps` lists them.
  for (let round = 0; round < 50 && !complete; round++) {
    const ps = spawnSync("ps", ["-A", "-o", "pid=", "-o", "ppid="], {
      encoding: "utf-8",
      timeout: 5000,
    });
    if (ps.error !== undefined) break;
    // A stop signal to the caller's process group makes `ps` fail too; list again.
    if (ps.status !== 0) continue;
    // Only a parent paused before `ps` started cannot have reaped its child since,
    // which would free the child's number for another process.
    const parents = new Set(paused);
    for (const row of ps.stdout.split("\n")) {
      const [child, parent] = row.trim().split(/\s+/).map(Number) as [number, number];
      if (parents.has(parent) && !paused.has(child)) pause(child);
    }
    complete = paused.size === parents.size;
  }
  // Children first: a paused parent keeps the number of an ended child reserved.
  for (const p of [...paused].reverse()) signal(p, "SIGKILL");
  if (!complete)
    log(
      `warning: local ${DEV} sync could not list every process of the install; some may still run`,
    );
  letSignalsPass();
}

/**
 * Frozen install in the main checkout: false (logged) when it failed, could not
 * run or outlived its time limit; null when there is nothing to install. It stays
 * in the caller's process group, so a stop signal to that group reaches it. The
 * time limit ends the package runner and every process below it.
 */
export async function install(
  root: string,
  log: (message: string) => void,
): Promise<boolean | null> {
  if (!fs.existsSync(path.join(root, "package.json"))) return null;
  const argv = installCommand({ frozen: true });
  const limit = TIMEOUTS.LOCAL_DEV_INSTALL_TIMEOUT_S;
  let timer: NodeJS.Timeout | undefined;
  let timedOut = false;
  let ended: number | string | null;
  try {
    const child = spawn(argv[0]!, argv.slice(1), { cwd: root, stdio: "ignore" });
    timer = setTimeout(() => {
      timedOut = true;
      if (child.pid !== undefined) killTree(child.pid, log);
    }, limit * 1000);
    const [code, signal] = (await once(child, "exit")) as [number | null, string | null];
    ended = code ?? signal;
  } catch (err) {
    log(`${argv.join(" ")} could not run (${String(err)}) — dependencies not installed`);
    return false;
  } finally {
    clearTimeout(timer);
  }
  if (ended === 0) return true;
  const couldNotRun = typeof ended === "number" && COULD_NOT_RUN_EXIT_CODES.has(ended);
  log(
    timedOut
      ? `${argv.join(" ")} did not finish in ${limit} s and was stopped — dependency install failed`
      : couldNotRun
        ? `${argv.join(" ")} could not run — dependencies not installed`
        : `${argv.join(" ")} exited ${ended} — dependency install failed`,
  );
  return false;
}

const short = (sha: string | null) => sha?.slice(0, 7) ?? "";

/** The one sentence a workflow shows; it names no command that rewrites or publishes history. */
function lineFor(r: Omit<LocalDevSync, "line">, o: LocalDevOptions, holder?: string): string {
  const see = `git log --oneline ${UPSTREAM}..${DEV}`;
  const level = `bring local ${DEV} level by hand`;
  const rerun = "bkit branches sync-dev";
  switch (r.state) {
    case "equal":
      return `Local ${DEV}: level with ${UPSTREAM} (${short(r.to)}).`;
    case "fast-forwarded": {
      const synced = `Local ${DEV}: synced to ${UPSTREAM} (${short(r.to)})`;
      return r.installed === false
        ? `${synced}, but the dependency install failed — run the frozen install by hand: ${installCommand({ frozen: true }).join(" ")}.`
        : `${synced}.`;
    }
    case "ahead":
      return `Local ${DEV}: not moved — ${r.ahead} ahead of ${UPSTREAM}. See them with ${see}, then ${level}.`;
    case "divergent":
      return o.replayedOwn === r.ahead
        ? `Local ${DEV}: ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} — the ${r.ahead} are this run's own commits, already on GitHub as copies (expected after a debug run on ${DEV}). See them with ${see}, then ${level}.`
        : `Local ${DEV}: not moved — ${r.ahead} ahead / ${r.behind} behind ${UPSTREAM} (divergent). See the local-only commits with ${see}, then ${level}.`;
    case "blocked": {
      const notMoved = `Local ${DEV}: not moved — ${r.behind} behind;`;
      if (r.reason === "occupied")
        return `${notMoved} ${DEV} is checked out in ${holder}. Run ${rerun} once that checkout is on another branch.`;
      if (r.reason !== "edited-files")
        return `${notMoved} git refused the fast-forward. Run ${rerun} to see why.`;
      return o.routine === "failure-handover"
        ? `Local ${DEV}: not moved — the failure record's edits touch files the update changes (expected after a failure handover on ${DEV}). Run ${rerun} once they are moved aside.`
        : `${notMoved} an uncommitted or ignored file is in the way of the update. Move it aside, then run ${rerun}.`;
    }
    case "pending":
      return `Local ${DEV}: not checked — landing pending on close PR #${o.pendingPr}; run ${rerun} after it merges.`;
    case "unavailable":
      return r.reason === "fetch-failed"
        ? `Local ${DEV}: not checked — fetching ${UPSTREAM} failed; run ${rerun}.`
        : `Local ${DEV}: not checked — the sync hit an internal error (logged); run ${rerun}.`;
    case "not-applicable":
      return r.reason === "no-local-dev"
        ? `Local ${DEV}: not applicable — this clone has no local ${DEV} branch.`
        : `Local ${DEV}: not applicable — this runtime does not push ${DEV}.`;
  }
}

function report(
  o: LocalDevOptions,
  state: LocalDevState,
  rest: Partial<Omit<LocalDevSync, "state" | "line">> = {},
  holder?: string,
): LocalDevSync {
  const r = {
    state,
    reason: null,
    ahead: null,
    behind: null,
    from: null,
    to: null,
    target: null,
    installed: null,
    ...rest,
  };
  const prefix =
    o.landed === undefined ? "" : `Your work landed on ${UPSTREAM} (${short(o.landed)}). `;
  return { ...r, line: `${prefix}${lineFor(r, o, holder)}` };
}

/** True when `file` exists, or a file stands where one of its folders belongs. */
function onDisk(file: string): boolean {
  try {
    return fs.lstatSync(file, { throwIfNoEntry: false }) !== undefined;
  } catch (err) {
    if (err instanceof Error && "code" in err && err.code === "ENOTDIR") return true;
    throw err;
  }
}

/**
 * The files the move changes that have a staged change, or an unstaged deletion,
 * in the main checkout.
 */
function changesInTheWay(root: string, from: string, target: string) {
  const diff = (...args: string[]) =>
    (git(root, ["diff", "--name-only", "--no-renames", "-z", ...args]) ?? "")
      .split("\0")
      .filter((p) => p !== "");
  const changed = new Set(diff(from, target));
  const inTheWay = (...args: string[]) => diff(...args).filter((p) => changed.has(p));
  return { staged: inTheWay("--cached"), deleted: inTheWay("--diff-filter=D") };
}

/**
 * True when the main checkout has an uncommitted edit to a file the move changes,
 * or anything, ignored or not, at a path the move adds.
 */
function editsInTheWay(root: string, from: string, target: string): boolean {
  const diff = (...args: string[]) =>
    git(root, ["diff", "--name-only", "--no-renames", ...args]) ?? "";
  const changed = new Set(diff(from, target).split("\n"));
  return (
    diff("HEAD")
      .split("\n")
      .some((p) => p !== "" && changed.has(p)) ||
    diff("-z", "--diff-filter=A", from, target)
      .split("\0")
      .some((p) => p !== "" && onDisk(path.join(root, p)))
  );
}

/** Fetch, count and move local `dev` from `from`. */
async function bringLevel(
  root: string,
  from: string,
  o: LocalDevOptions,
  log: (message: string) => void,
): Promise<LocalDevSync> {
  const unfetched = () => report(o, "unavailable", { reason: "fetch-failed", from, to: from });
  if (o.fetched !== true && !(await fetched(root, log))) return unfetched();
  const target = git(root, ["rev-parse", "-q", "--verify", UPSTREAM_REF]);
  if (target === null) return unfetched();
  const counts = git(root, ["rev-list", "--left-right", "--count", `${from}...${target}`]);
  if (counts === null) {
    log(`warning: local ${DEV} sync could not count ${from}...${target}`);
    return report(o, "unavailable", { reason: "internal", from, to: from, target });
  }
  const [ahead, behind] = counts.split(/\s+/).map(Number) as [number, number];
  const seen = { ahead, behind, from, to: from, target };
  if (ahead > 0) return report(o, behind > 0 ? "divergent" : "ahead", seen);
  if (behind === 0) return report(o, "equal", seen);

  const onDev = git(root, ["symbolic-ref", "-q", "--short", "HEAD"]) === DEV;
  // git fast-forwards over a staged change that equals the target, and so commits it
  // away, and over an unstaged deletion, and so puts the file back.
  const kept = onDev ? changesInTheWay(root, from, target) : { staged: [], deleted: [] };
  for (const [what, files] of [
    ["a staged change to", kept.staged],
    ["an unstaged deletion of", kept.deleted],
  ] as const) {
    if (files.length > 0)
      log(
        `warning: local ${DEV} sync: ${what} a file the update changes is kept: ${files.join(", ")}`,
      );
  }
  if (kept.staged.length > 0 || kept.deleted.length > 0)
    return report(o, "blocked", { ...seen, reason: "edited-files" });
  const moved = onDev
    ? // The flags make git refuse instead of stashing an edit or replacing an ignored file.
      runGit(root, ["merge", "--ff-only", "--no-autostash", "--no-overwrite-ignore", "-q", target])
    : runGit(root, ["fetch", "-q", ".", `${target}:${LOCAL_REF}`]);
  const to = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]) ?? from;
  if (moved.ok) {
    const installed = onDev ? await install(root, log) : null;
    return report(o, "fast-forwarded", { ...seen, to, installed });
  }

  // A parallel sync may have moved `dev` to or past the target in the meantime.
  const isAncestor = (a: string, b: string) =>
    runGit(root, ["merge-base", "--is-ancestor", a, b]).ok;
  if (isAncestor(target, to) && isAncestor(to, UPSTREAM_REF))
    return report(o, "equal", { ...seen, ahead: 0, behind: 0, to });
  const holder = onDev ? null : branchTree(root, DEV);
  if (holder !== null) return report(o, "blocked", { ...seen, to, reason: "occupied" }, holder);
  log(`warning: local ${DEV} sync: git refused the fast-forward: ${moved.stderr}`);
  const reason = onDev && editsInTheWay(root, from, target) ? "edited-files" : "git-refused";
  return report(o, "blocked", { ...seen, to, reason });
}

/**
 * Fast-forward local `dev` to the fetched `origin/dev` when it is only behind:
 * `merge --ff-only` when the main checkout `root` is on `dev`, followed by a
 * frozen install, else the ref alone. Nothing is checked out or pushed. Every
 * outcome is a result, so it never changes a caller's exit code.
 */
export async function syncLocalDev(
  root: string,
  o: LocalDevOptions,
  log: (message: string) => void,
): Promise<LocalDevSync> {
  if (o.pendingPr !== undefined) return report(o, "pending", { reason: "close-pr-open" });
  if (!o.runtimeDevPushes) return report(o, "not-applicable", { reason: "no-dev-push-runtime" });
  const from = git(root, ["rev-parse", "-q", "--verify", LOCAL_REF]);
  if (from === null) return report(o, "not-applicable", { reason: "no-local-dev" });
  try {
    return await bringLevel(root, from, o, log);
  } catch (err) {
    const detail = err instanceof Error ? (err.stack ?? err.message) : String(err);
    log(`warning: local ${DEV} sync hit an internal error: ${detail}`);
    return report(o, "unavailable", { reason: "internal", from });
  }
}
