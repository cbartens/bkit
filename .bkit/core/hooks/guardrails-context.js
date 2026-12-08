// --- Guard context: shared across all five guardrails hooks (bkit renders it from one
// source). Tells a direct chat from a `/bkit-*` workflow or a bkit-manage run, and a feature
// worktree from the main checkout. Needs `fs` and `path` from the host. Every lookup fails
// open: an error leaves the call in a chat in a feature worktree.

// The union of the engine's FID patterns (github, linear, jira, none) is the `none` pattern.
const GUARD_FID_RE = /^[a-z0-9][a-z0-9-]*$/;
const GUARD_MONTH_RE = /^[0-9]{6}$/;
const GUARD_LOCK_IDLE_MS = 1800 * 1000;
const GUARD_GIT_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"];

/** The context a failed lookup yields. */
function guardDefault(root) {
  return { mode: "chat", location: "feature", fid: null, commonDir: null, root: root || null };
}

/** `{ commonDir, top }` of the repository at `cwd`, or null when git cannot say. */
function guardGit(cwd) {
  const env = { ...process.env };
  for (const key of GUARD_GIT_ENV) delete env[key];
  const run = require("node:child_process").spawnSync(
    "git",
    ["rev-parse", "--path-format=absolute", "--git-common-dir", "--show-toplevel"],
    { cwd, env, encoding: "utf-8", timeout: 2000, stdio: ["ignore", "pipe", "ignore"] },
  );
  if (run.error || run.status !== 0) return null;
  const [commonDir, top] = String(run.stdout).split("\n");
  return commonDir && top ? { commonDir, top } : null;
}

/** Whether any manage run left an `active` marker, readable or not. */
function guardManaged(commonDir) {
  const dir = path.join(commonDir, "bkit-outbox", "manage");
  let parents = [];
  try {
    parents = fs.readdirSync(dir);
  } catch {
    // no manage folder: no managed run
  }
  for (const parent of parents) {
    try {
      if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false })) return true;
    } catch {
      // a marker that cannot be inspected counts as a managed run
      return true;
    }
  }
  return false;
}

/** Whether the workflow named by a lock line is IN_PROGRESS and stepped within the idle limit. */
function guardRunLive(mainRoot, month, fid, workflow) {
  const rel = path.join("docs", "plans", month, "logs", fid, "status.jsonl");
  const worktreeCopy = path.join(mainRoot, ".worktrees", fid, rel);
  const file = fs.existsSync(worktreeCopy) ? worktreeCopy : path.join(mainRoot, rel);
  let raw = "";
  try {
    raw = fs.readFileSync(file, "utf-8");
  } catch {
    // no status log: no evidence the holder is alive; the empty text shows no run
  }
  let status = null;
  let lastAt = null;
  for (const line of raw.split("\n")) {
    if (line.trim() === "") continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      // a malformed log shows no run
    }
    if (row === undefined) return false;
    if (!row || row.workflow !== workflow) continue;
    if (row.type === "workflow-started") status = "IN_PROGRESS";
    else if (row.type === "workflow-done" || row.type === "workflow-failed") status = "ended";
    if (typeof row.at === "string") lastAt = row.at;
  }
  const idle = lastAt ? Date.now() - Date.parse(lastAt) : Infinity;
  return status === "IN_PROGRESS" && idle < GUARD_LOCK_IDLE_MS;
}

/**
 * Whether `fid` (or, when null, any feature without its own `.worktrees/{FID}` folder) holds a
 * live workflow lock in the main checkout.
 */
function guardLockLive(mainRoot, fid) {
  const plans = path.join(mainRoot, "docs", "plans");
  let months = [];
  try {
    months = fs.readdirSync(plans).filter((m) => GUARD_MONTH_RE.test(m));
  } catch {
    // no plans folder: no lock
  }
  for (const month of months) {
    const logs = path.join(plans, month, "logs");
    let fids = [];
    try {
      fids = fid ? [fid] : fs.readdirSync(logs);
    } catch {
      // no logs folder in this month
      continue;
    }
    for (const candidate of fids) {
      // a feature running in its own worktree does not make the main checkout workflow context
      if (!fid && fs.existsSync(path.join(mainRoot, ".worktrees", candidate))) continue;
      try {
        const line = fs.readFileSync(path.join(logs, candidate, ".lock"), "utf-8").trim();
        const workflow = line.split(/\s+/)[1];
        if (workflow && guardRunLive(mainRoot, month, candidate, workflow)) return true;
      } catch {
        // no lock for this feature
      }
    }
  }
  return false;
}

/** Whether the checkout `info` (from `guardGit`) is the main checkout. */
function guardIsMain(info) {
  return (
    path.basename(info.commonDir) === ".git" &&
    fs.realpathSync(info.top) === fs.realpathSync(path.dirname(info.commonDir))
  );
}

/**
 * `{ mode, location, fid, commonDir, root }` for a call's `{ cwd, root, dirs }`. `mode` is
 * `managed` (a manage `active` marker exists), `workflow` (the feature's workflow lock is
 * live; in the main checkout, any feature's) or `chat`. `location` is `main` or `feature`.
 */
function guardContext(ctx) {
  const start = (ctx && (ctx.cwd || ctx.root)) || process.cwd();
  try {
    const info = guardGit(start);
    if (!info) return guardDefault(start);
    const mainRoot = path.dirname(info.commonDir);
    const isMain = guardIsMain(info);
    const slug = path.basename(info.top);
    const fid =
      !isMain && path.basename(path.dirname(info.top)) === ".worktrees" && GUARD_FID_RE.test(slug)
        ? slug
        : null;
    let mode = "chat";
    if (guardManaged(info.commonDir)) mode = "managed";
    else if (isMain ? guardLockLive(mainRoot, null) : fid && guardLockLive(mainRoot, fid)) {
      mode = "workflow";
    }
    return {
      mode,
      location: isMain ? "main" : "feature",
      fid,
      commonDir: info.commonDir,
      root: info.top,
    };
  } catch {
    // the lookup failed: a chat in a feature worktree, the least restrictive context
    return guardDefault(start);
  }
}

/** Runs `git args` in `cwd` without the `GIT_*` overrides; `{ ok, out, status, failed }` (`failed`: git did not run or timed out), never throws. */
function guardRunGit(cwd, args) {
  const env = { ...process.env };
  for (const key of GUARD_GIT_ENV) delete env[key];
  const run = require("node:child_process").spawnSync("git", args, {
    cwd,
    env,
    encoding: "utf-8",
    timeout: 2000,
    stdio: ["ignore", "pipe", "ignore"],
  });
  const ok = !run.error && run.status === 0;
  return { ok, out: ok ? String(run.stdout) : "", status: run.status, failed: Boolean(run.error) };
}

/**
 * Whether any of `names` is a tracked path (a file, or a folder holding tracked files) in the
 * repository at `cwd`. Outside a repository nothing is tracked; a git that fails or times out
 * counts as tracked.
 */
function guardNamesTrackedPath(cwd, names) {
  const run = guardRunGit(cwd, ["ls-files", "--", ...(names || [])]);
  if (run.failed) return true;
  if (run.status === 128) return false;
  return !run.ok || run.out.trim() !== "";
}

/**
 * Whether a destructive git command would throw away work: `git status` lists any change in
 * `paths` (the whole tree when empty). A failed or timed-out check, no repository, and
 * `flags` holding `-x` or `-X` (a clean that also removes ignored files) count as at risk.
 */
function guardWorkAtRisk(cwd, paths, flags) {
  if ((flags || []).some((f) => f === "-x" || f === "-X")) return true;
  const args = ["status", "--porcelain=v1", "--untracked-files=normal"];
  if (paths && paths.length > 0) args.push("--", ...paths);
  const run = guardRunGit(cwd, args);
  if (!run.ok) return true;
  return run.out.trim() !== "";
}

/**
 * Whether every one of `paths` is unmerged in the index (a conflict left by a merge or rebase),
 * a folder counting only when every tracked path under it is unmerged. No paths, a failed check
 * and no repository count as not unmerged.
 */
function guardPathsUnmerged(cwd, paths) {
  if (!paths || paths.length === 0) return false;
  const names = (args) => {
    const run = guardRunGit(cwd, args);
    if (!run.ok) return null;
    return run.out
      .split("\n")
      .filter((line) => line !== "")
      .map((line) => line.slice(line.indexOf("\t") + 1));
  };
  return paths.every((p) => {
    const unmerged = names(["ls-files", "-u", "--", p]);
    const tracked = names(["ls-files", "--stage", "--", p]);
    if (!unmerged || !tracked || unmerged.length === 0) return false;
    const set = new Set(unmerged);
    return tracked.every((t) => set.has(t));
  });
}

/** Whether any of the branches `names` holds commits neither merged into HEAD nor on a remote; a failed check counts as at risk. */
function guardBranchAtRisk(cwd, names) {
  return (names || []).some((name) => {
    if (guardRunGit(cwd, ["merge-base", "--is-ancestor", name, "HEAD"]).ok) return false;
    const remote = guardRunGit(cwd, ["branch", "-r", "--contains", name]);
    return !remote.ok || remote.out.trim() === "";
  });
}

/** The directory a `{ dirs }` target names, resolved in order against `cwd`; `cwd` for no target. */
function guardTargetDir(cwd, target) {
  return target ? path.resolve(cwd, ...target.dirs) : cwd;
}

/** `main` or `feature` for the checkout a `{ dirs }` target names, or null when git cannot say. */
function guardTargetLocation(cwd, target) {
  const info = guardGit(guardTargetDir(cwd, target));
  return info ? (guardIsMain(info) ? "main" : "feature") : null;
}

/** `ctx` with its guard context under `guard` and the work-at-risk checks, bound to the checkout, under `workAtRisk`, `branchAtRisk`, `pathsUnmerged` and `namesTracked`. */
function withGuardContext(ctx) {
  const guard = guardContext(ctx);
  const cwd = (ctx && (ctx.cwd || ctx.root)) || guard.root || process.cwd();
  return {
    ...ctx,
    guard,
    workAtRisk: (paths, flags, target) =>
      guardWorkAtRisk(guardTargetDir(cwd, target), paths, flags),
    branchAtRisk: (names, target) => guardBranchAtRisk(guardTargetDir(cwd, target), names),
    targetLocation: (target) => guardTargetLocation(cwd, target),
    pathsUnmerged: (paths, target) => guardPathsUnmerged(guardTargetDir(cwd, target), paths),
    namesTracked: (names, target) => guardNamesTrackedPath(guardTargetDir(cwd, target), names),
  };
}
