// bkit worktrees setup|remove — the feature worktree's lifecycle.
//
// `setup` is Step 2 of every phase workflow: mint or resume `.worktrees/{fid}`,
// or adopt the current branch in place when the runtime cannot mint (no
// `--worktrees`). A command cannot change its caller's directory, so it reports
// `worktreePath` for the workflow to `cd` into. A resume rebase that stops on a
// conflict is left in progress for `bkit branches rebase`; this command only
// reports it. `remove` is the close / cleanup half: it removes only a worktree a
// workflow created, marked in the git common dir's outbox so the marker outlives
// the worktree it describes, and with `--branch` deletes the feature branch
// unless another worktree still holds it. A new branch, and a resume rebase,
// use local `dev` when it is a fast-forward of `origin/dev`: dev pushes wait for
// a human, so local dev is routinely ahead, and a worktree without those commits
// builds against superseded work.
// Debug preserves the adopted branch's history for CI evidence ancestry checks.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { actionHash, actionKey, lastRun, recordAction, withTargetLock, } from "../../ledgers/status.js";
import { APPEND_LEDGERS, gitCallEnv, gitEnv } from "../../ledgers/telemetry.js";
import { parseJson } from "../../shared/json.js";
import { readBkitConfig } from "../../shared/settings.js";
import { readPackageJson } from "../../shared/package-json.js";
import { COULD_NOT_RUN_EXIT_CODES, installCommand, scriptCommand, } from "../../shared/package-manager.js";
import { CommandError, DEV, EXIT, git, inLinkedWorktree, isIgnoredPath, isSharedBranch, MAIN, mainCheckoutRoot, repoRoot, runGit, sessionCheckout, } from "../lib.js";
import { ensureDiskSpace } from "./disk.js";
import { loadGateEnv } from "./gate-env.js";
import { RUN_COMMITS_ROW, listRecords, newRecord, readParkedCommits, readRecord, readRunCommits, removeParkedCommits, removeRecord, runCommitsIn, withSetupGuard, writeRecord, } from "./ledgers.js";
import { workflowLockFresh, workflowLockLive } from "./locks.js";
import { detect, parseWorktreeHolding, resolveFeatureWorktree } from "./runtime.js";
import { WORKFLOW_FLAG, readRuns } from "./status.js";
const WORKFLOWS = ["design", "plan", "build", "debug", "ship"];
const ORIGIN_DEV = `origin/${DEV}`;
const LOCAL_DEV = `refs/heads/${DEV}`;
export const EXIT_REBASE_CONFLICT = 3;
export const EXIT_FETCH = 4;
export const EXIT_INSTALL = 5;
export const EXIT_INSTALL_COULD_NOT_RUN = 6;
export const EXIT_REFUSED = 7;
export const EXIT_WORKTREE_ADD = 8;
export const EXIT_REBASE_NOT_STARTED = 9;
export const EXIT_NOT_A_WORKTREE = 10;
export const EXIT_REMOVE = 11;
export const EXIT_DISK_FULL = 12;
export const EXIT_SHARED_BUSY = 13;
const FID_FLAG = { name: "fid", type: "string", required: true, help: "feature id" };
function fidOf(value) {
    const fid = String(value);
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(fid) || fid.includes("..")) {
        throw new CommandError(EXIT.USAGE, `--fid "${fid}" is not a feature id`);
    }
    return fid;
}
export const worktreeDir = (root, fid) => path.join(root, ".worktrees", fid);
export { parseWorktreeHolding, resolveFeatureWorktree };
/** Eligibility evidence only: unsupported YAML uses scoped search, never activation. */
export function serenaWorktreeCheck(target, cwd) {
    const searchRoot = path.resolve(target);
    const refuse = (reason) => ({
        canSwitch: false,
        reason: `${reason}; keep the current project unchanged and use text search rooted at ${searchRoot}`,
        searchRoot,
    });
    const commonDir = git(cwd ?? searchRoot, [
        "rev-parse",
        "--path-format=absolute",
        "--git-common-dir",
    ]);
    if (!commonDir) {
        return refuse("target is not inside the current git repository for activate_project");
    }
    let realCommon;
    let realTarget;
    try {
        realCommon = fs.realpathSync(commonDir);
        realTarget = fs.realpathSync(searchRoot);
    }
    catch {
        return refuse("target directory does not exist for activate_project");
    }
    const mainRoot = path.dirname(realCommon);
    const worktreesRoot = path.join(mainRoot, ".worktrees");
    const isMainCheckout = realTarget === mainRoot;
    let isLinkedWorktree = false;
    if (!isMainCheckout) {
        const rel = path.relative(worktreesRoot, realTarget);
        if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
            const targetTop = git(realTarget, ["rev-parse", "--path-format=absolute", "--show-toplevel"]);
            const targetCommon = git(realTarget, [
                "rev-parse",
                "--path-format=absolute",
                "--git-common-dir",
            ]);
            try {
                isLinkedWorktree =
                    targetTop !== null &&
                        targetCommon !== null &&
                        fs.realpathSync(targetTop) === realTarget &&
                        fs.realpathSync(targetCommon) === realCommon;
            }
            catch {
                isLinkedWorktree = false;
            }
        }
    }
    if (!isMainCheckout && !isLinkedWorktree) {
        return refuse("target must resolve to the current repository main checkout or a linked worktree under .worktrees/");
    }
    const directory = path.join(realTarget, ".serena");
    try {
        const local = fs.readFileSync(path.join(directory, "project.local.yml"), "utf-8");
        if (local.split(/\r?\n/).some((line) => line.trim() && !line.trimStart().startsWith("#"))) {
            return refuse("project.local.yml overrides have not been verified for activate_project");
        }
    }
    catch (error) {
        if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) {
            return refuse("cannot read project.local.yml to verify activate_project");
        }
    }
    let source;
    try {
        source = fs.readFileSync(path.join(directory, "project.yml"), "utf-8");
    }
    catch {
        return refuse("cannot read project.yml to verify activate_project");
    }
    const lines = source.split(/\r?\n/).map((line) => line.replace(/\s+#.*$/, ""));
    const keys = new Set();
    for (const line of lines) {
        if (!line.trim() || line.trimStart().startsWith("#"))
            continue;
        if (/\t|<<:|^[ \t]*(?:---|\.\.\.)/.test(line)) {
            return refuse("unsupported project YAML for activate_project");
        }
        if (/^\S/.test(line)) {
            const match = /^([a-z_]+):(?:\s|$)/.exec(line);
            if (!match || keys.has(match[1]))
                return refuse("ambiguous project YAML for activate_project");
            keys.add(match[1]);
        }
    }
    const start = lines.findIndex((line) => /^excluded_tools:/.test(line));
    if (start < 0)
        return refuse("project.yml has no explicit excluded_tools for activate_project");
    const value = lines[start].slice("excluded_tools:".length).trim();
    let entries;
    if (value.startsWith("[") && value.endsWith("]")) {
        entries = value.slice(1, -1).trim() ? value.slice(1, -1).split(",") : [];
    }
    else if (value === "") {
        entries = [];
        for (const line of lines.slice(start + 1)) {
            if (!line.trim() || line.trimStart().startsWith("#"))
                continue;
            if (/^\S/.test(line))
                break;
            const item = /^ +-[ ]+(.+)$/.exec(line);
            if (!item)
                return refuse("unsupported excluded_tools for activate_project");
            entries.push(item[1]);
        }
    }
    else {
        return refuse("unsupported excluded_tools for activate_project");
    }
    for (const entry of entries) {
        const match = /^(?:([a-z_]+)|"([a-z_]+)"|'([a-z_]+)')$/.exec(entry.trim());
        if (!match)
            return refuse("unsupported excluded_tools for activate_project");
        if ((match[1] ?? match[2] ?? match[3]) === "activate_project") {
            return refuse("target excludes activate_project, preventing a return switch");
        }
    }
    const isEmptyYamlValue = (raw) => /^(?:|null|~|\[\]|\{\}|""|'')$/i.test(raw.trim());
    let inLsSettings = false;
    for (const [index, line] of lines.entries()) {
        if (!line.trim() || line.trimStart().startsWith("#"))
            continue;
        if (/^\S/.test(line)) {
            inLsSettings = /^ls_specific_settings:/.test(line);
            if (inLsSettings) {
                const inlineLs = line.slice("ls_specific_settings:".length).trim();
                if (/(?:^|[\s{,])['"]?(?:ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:/.test(inlineLs)) {
                    return refuse("ls_specific_settings command overrides are not allowed for activate_project");
                }
            }
        }
        else if (inLsSettings) {
            const cmdKey = /^\s*['"]?(ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:(.*)$/.exec(line);
            if (cmdKey) {
                const keyIndent = line.length - line.trimStart().length;
                const val = cmdKey[2].trim();
                if (!isEmptyYamlValue(val)) {
                    return refuse(`ls_specific_settings ${cmdKey[1]} is not allowed for activate_project`);
                }
                const next = lines
                    .slice(index + 1)
                    .find((entry) => entry.trim() && !entry.trimStart().startsWith("#"));
                if (next) {
                    const nextIndent = next.length - next.trimStart().length;
                    if (nextIndent > keyIndent ||
                        (nextIndent === keyIndent && /^-(?:\s|$)/.test(next.trimStart()))) {
                        return refuse(`ls_specific_settings ${cmdKey[1]} is not allowed for activate_project`);
                    }
                }
            }
            else if (/(?:^|[\s{,])['"]?(?:ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:/.test(line)) {
                return refuse("ls_specific_settings command overrides are not allowed for activate_project");
            }
        }
        if (/^activation_command:/.test(line)) {
            const val = line.slice("activation_command:".length).trim();
            if (!isEmptyYamlValue(val)) {
                return refuse("activation_command is not allowed for activate_project");
            }
            const next = lines
                .slice(index + 1)
                .find((entry) => entry.trim() && !entry.trimStart().startsWith("#"));
            if (next && /^\s/.test(next)) {
                return refuse("activation_command is not allowed for activate_project");
            }
        }
        if (/^initial_prompt:/.test(line)) {
            const val = line.slice("initial_prompt:".length).trim();
            if (!isEmptyYamlValue(val)) {
                return refuse("initial_prompt is not allowed for activate_project");
            }
            const next = lines
                .slice(index + 1)
                .find((entry) => entry.trim() && !entry.trimStart().startsWith("#"));
            if (next && /^\s/.test(next)) {
                return refuse("initial_prompt is not allowed for activate_project");
            }
        }
        if (/^default_modes:\s*$/.test(line)) {
            const next = lines
                .slice(index + 1)
                .find((entry) => entry.trim() && !entry.trimStart().startsWith("#"));
            if (next && /^\s/.test(next))
                return refuse("unsupported project mode overrides for activate_project");
        }
        if (/^fixed_tools:/.test(line) && !/^fixed_tools:\s*\[\]\s*$/.test(line)) {
            return refuse("fixed_tools may disable activate_project");
        }
        if (/^default_modes:/.test(line) && !/^default_modes:\s*(?:\[\]|null)?\s*$/.test(line)) {
            return refuse("unsupported project mode overrides for activate_project");
        }
        if (/^added_modes:/.test(line) &&
            !/^added_modes:\s*\[(?:\s*['"]?no-memories['"]?\s*)?\]\s*$/.test(line)) {
            return refuse("unsupported project tool overrides for activate_project");
        }
    }
    return { canSwitch: true, reason: "target does not exclude activate_project", searchRoot };
}
/** `.worktree-owned` is shared across worktrees; session invocation state stays separate. */
export function ownershipMarker(root, fid) {
    const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
    if (!common)
        throw new CommandError(EXIT.USAGE, `not inside a git repository: ${root}`);
    return path.join(common, "bkit-outbox", fid, ".worktree-owned");
}
const logDirOf = (top, month, fid) => path.join(top, "docs", "plans", month, "logs", fid);
const real = (p) => (fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p));
// ---------------------------------------------------------------------------
// Branches
// ---------------------------------------------------------------------------
const hasLocal = (cwd, branch) => runGit(cwd, ["show-ref", "--verify", "--quiet", `refs/heads/${branch}`]).ok;
/**
 * Whether `origin` has `branch`. `ls-remote --exit-code` exits 2 for "no such
 * ref", so a network or auth failure is told apart from absence: a failed probe
 * must not be read as "absent" and mint a second branch beside the real one.
 */
function remoteHas(cwd, branch) {
    const res = spawnSync("git", ["ls-remote", "--exit-code", "--heads", "origin", branch], {
        cwd,
        encoding: "utf-8",
        env: gitEnv(),
    });
    if (res.status === 0)
        return "yes";
    return res.status === 2 ? "no" : "error";
}
/**
 * Fetch `branch` into its remote-tracking ref. The explicit refspec matters: a
 * bare `git fetch origin dev` writes only FETCH_HEAD when the clone's fetch
 * refspec does not cover `dev`, leaving `origin/dev` stale, and a branch cut
 * from it silently builds against superseded work.
 */
function fetchBranch(cwd, branch) {
    const res = runGit(cwd, [
        "fetch",
        "origin",
        `+refs/heads/${branch}:refs/remotes/origin/${branch}`,
    ]);
    if (!res.ok) {
        const hint = isReadOnlyGitError(res.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
        throw new CommandError(EXIT_FETCH, `could not fetch origin ${branch}: ${res.stderr}${hint}`);
    }
}
/**
 * `fresh` with the start, commits and pushed list of a `run-commits` row laid over it:
 * the record a Stop removed. A commit that is not an ancestor of HEAD is dropped, and a
 * row start that is not a commit leaves the fresh one.
 */
function rebuildFromRow(root, fresh, row) {
    if (row === null)
        return fresh;
    const onBranch = (sha) => runGit(root, ["merge-base", "--is-ancestor", sha, "HEAD"]).ok;
    const isCommit = (sha) => runGit(root, ["rev-parse", "-q", "--verify", `${sha}^{commit}`]).ok;
    const commits = row.commits.filter(onBranch);
    return {
        ...fresh,
        startSha: row.startSha !== "" && isCommit(row.startSha) ? row.startSha : fresh.startSha,
        commits,
        pushed: row.pushed.filter((sha) => commits.includes(sha)),
    };
}
/** The status rows that open or close a run. */
const RUN_BOUNDARY = new Set([
    "workflow-started",
    "workflow-done",
    "workflow-failed",
]);
/**
 * The newest `run-commits` row of `workflow` in the copy of the status log on
 * `origin/dev`. A landed handover takes the row's line back out of the checkout, so the
 * landed copy is the one that holds it. That copy holds only the lines landings carried,
 * so the run counts as open when no row that opens or closes a run follows the row.
 * Null when the copy is missing or cannot be read, or the row is absent or followed by
 * such a row. A failed fetch reads the copy this clone last saw.
 */
function landedRunCommits(root, statusFile, workflow) {
    runGit(root, ["fetch", "-q", "origin", `+refs/heads/${DEV}:refs/remotes/origin/${DEV}`]);
    const rel = path.relative(root, statusFile).split(path.sep).join("/");
    const landed = runGit(root, ["show", `refs/remotes/origin/${DEV}:${rel}`]);
    if (!landed.ok)
        return null;
    const types = landed.stdout.split("\n").flatMap((line) => {
        const parsed = parseJson(line);
        const row = parsed.ok ? parsed.value : null;
        return row !== null && typeof row === "object" && row["workflow"] === workflow
            ? [String(row["type"])]
            : [];
    });
    const at = types.lastIndexOf(RUN_COMMITS_ROW);
    if (at < 0 || types.slice(at + 1).some((type) => RUN_BOUNDARY.has(type)))
        return null;
    return runCommitsIn(landed.stdout, workflow);
}
/** A closed run that has not released its lock still pushes and waits for CI. */
const holdsCheckout = (root, fid) => workflowLockLive(root, fid) || workflowLockFresh(root, fid);
const sharedBusy = (other) => new CommandError(EXIT_SHARED_BUSY, `${other} is running in this checkout (workflow lock held) — wait for it to finish, then re-run`);
/**
 * The shared-checkout record for an in-place run on `dev`. Another feature's
 * record with a live workflow lock means that run owns the checkout; one
 * without is left over and removed. The same feature with an open run in
 * `{logDir}/status.jsonl` is a resume and keeps its record. A run with no record
 * takes the start, commits and pushed list of the first of these that has one:
 * the parked copy in this clone's git dir, unless the checkout's log shows the
 * run closed (then it is stale and removed); the `run-commits` row in
 * `{logDir}/status.jsonl` of an open run; the row on `origin/dev` while that log
 * shows no closed run after it, which is the only one that fetches. The parked
 * copy is removed once the record is written.
 */
function openSharedRecord(root, checkout, fid, workflow, logDir) {
    const guarded = withSetupGuard(root, () => {
        for (const other of listRecords(checkout)) {
            if (other.fid === fid)
                continue;
            if (holdsCheckout(root, other.fid))
                throw sharedBusy(other.fid);
            removeRecord(checkout, other.fid);
        }
        const existing = readRecord(checkout, fid);
        const statusFile = path.join(logDir, "status.jsonl");
        const last = fs.existsSync(statusFile) ? lastRun(readRuns(statusFile), workflow) : undefined;
        const open = last?.status === "IN_PROGRESS";
        if (existing !== null && existing.branch === DEV && open) {
            removeParkedCommits(checkout, fid);
            return existing;
        }
        const fresh = newRecord(checkout, fid, DEV);
        // A closed run in the checkout's log ended the run every copy of the row belongs to.
        const closed = last !== undefined && !open;
        const parked = closed ? null : readParkedCommits(checkout, fid, workflow);
        const row = parked ??
            (open ? readRunCommits(statusFile, workflow) : null) ??
            (closed ? null : landedRunCommits(checkout, statusFile, workflow));
        const rebuilt = rebuildFromRow(checkout, fresh, row);
        writeRecord(checkout, rebuilt);
        removeParkedCommits(checkout, fid);
        return rebuilt;
    });
    if (guarded === null)
        throw sharedBusy("another run");
    return guarded.value;
}
/** Ship's branch: the one the prompt names, else `feat/{fid}` when it exists, else the session's. */
function shipBranch(root, fid, named, session) {
    if (named)
        return named;
    const feat = `feat/${fid}`;
    if (hasLocal(root, feat) || remoteHas(root, feat) === "yes")
        return feat;
    return isSharedBranch(session) || session === "" ? feat : session;
}
/**
 * The ref a feature branch starts from and rebases onto: local `dev` when it is
 * strictly ahead of `origin/dev` (a fast-forward of it), else `origin/dev`. With
 * `log`, says why when the two differ. Fetch first for a current answer.
 */
export function devBase(cwd, log) {
    const local = git(cwd, ["rev-parse", "-q", "--verify", `refs/heads/${DEV}`]);
    const remote = git(cwd, ["rev-parse", "-q", "--verify", `refs/remotes/${ORIGIN_DEV}`]);
    if (local === null || remote === null || local === remote)
        return ORIGIN_DEV;
    const count = (range) => git(cwd, ["rev-list", "--count", range]) ?? "?";
    if (runGit(cwd, ["merge-base", "--is-ancestor", remote, local]).ok) {
        log?.(`local ${DEV} is ${count(`${remote}..${local}`)} commit(s) ahead of ${ORIGIN_DEV} — basing on local ${DEV}; push ${DEV} before the feature PR`);
        return DEV;
    }
    if (!runGit(cwd, ["merge-base", "--is-ancestor", local, remote]).ok) {
        log?.(`local ${DEV} and ${ORIGIN_DEV} have diverged — basing on ${ORIGIN_DEV}; local ${DEV}'s ${count(`${remote}..${local}`)} commit(s) are not in this worktree`);
    }
    return ORIGIN_DEV;
}
/** Workflows whose close lands docs and ledgers only: their branch may carry no unpushed dev work. */
const DOCS_ONLY_WORKFLOWS = ["design", "plan"];
/**
 * The ref a feature branch starts from and rebases onto. A docs-only workflow
 * (design, plan) always starts from `origin/dev`: its close lands docs and
 * ledgers on `origin/dev` and may carry nothing else, so a branch holding
 * unpushed `dev` commits could never land (issue #639). Every other workflow
 * keeps `devBase`'s choice — local `dev` while it is a fast-forward of `origin/dev`.
 */
export function worktreeBase(cwd, workflow, log) {
    if (!DOCS_ONLY_WORKFLOWS.includes(workflow))
        return devBase(cwd, log);
    const local = git(cwd, ["rev-parse", "-q", "--verify", `refs/heads/${DEV}`]);
    const remote = git(cwd, ["rev-parse", "-q", "--verify", `refs/remotes/${ORIGIN_DEV}`]);
    if (local !== null &&
        remote !== null &&
        local !== remote &&
        runGit(cwd, ["merge-base", "--is-ancestor", remote, local]).ok) {
        const count = git(cwd, ["rev-list", "--count", `${remote}..${local}`]) ?? "?";
        log?.(`local ${DEV} is ${count} commit(s) ahead of ${ORIGIN_DEV} — basing this ${workflow} branch on ${ORIGIN_DEV}: its close lands docs and ledgers only`);
    }
    return ORIGIN_DEV;
}
/**
 * The commits `branch` carries that local `dev` holds and `origin/dev` does not:
 * work inherited from unpushed `dev`. A docs-only close lands on `origin/dev` and
 * may bring docs and ledgers only, so such a branch can never land. `branch` is a
 * qualified revision (`refs/heads/...`, `refs/remotes/...`, `HEAD`): `rev-list`
 * reads a bare name that matches a path as a path, and one starting with `-` as an option.
 */
function inheritedDevCommits(root, branch) {
    if (!hasLocal(root, DEV))
        return [];
    const read = (args) => {
        const result = runGit(root, args);
        if (!result.ok)
            throw new CommandError(EXIT_REFUSED, `cannot inspect unpublished ${DEV} work for ${branch}: ${result.stderr}`);
        return result.stdout.trim();
    };
    const unpushed = new Set(read(["rev-list", `${ORIGIN_DEV}..${DEV}`])
        .split("\n")
        .filter(Boolean));
    if (unpushed.size === 0)
        return [];
    return read(["rev-list", branch, "--not", ORIGIN_DEV])
        .split("\n")
        .filter((c) => unpushed.has(c));
}
/**
 * The hooks directory git is told to use (`core.hooksPath`) when it is missing for
 * `checkout`: the configured value, the directory it resolves to (a `~/` path expands
 * as git does, a relative path resolves against the checkout) and whether that
 * directory lies inside the checkout. Null when unset or present.
 */
function missingHooksDir(checkout) {
    const configured = git(checkout, ["config", "--get", "core.hooksPath"]);
    if (configured === null || configured === "")
        return null;
    const expanded = git(checkout, ["config", "--type=path", "--get", "core.hooksPath"]) ?? configured;
    const dir = path.isAbsolute(expanded) ? expanded : path.join(checkout, expanded);
    if (fs.existsSync(dir))
        return null;
    const rel = path.relative(checkout, dir);
    return { configured, dir, inside: !rel.startsWith("..") && !path.isAbsolute(rel) };
}
/** The stderr line for a missing hooks directory: a package install creates one inside the checkout, never one outside it. */
function missingHooksLine(wt, missing) {
    if (missing.inside) {
        const example = installCommand({ frozen: false }).join(" ");
        return `git hooks directory ${missing.configured} is missing in ${wt}, so commit and push hooks do not run here — run the package install (for example ${example}) in this worktree to create it`;
    }
    return `git hooks directory ${missing.dir} does not exist (core.hooksPath ${missing.configured}), so no git hook runs in ${wt} — create that directory or change core.hooksPath`;
}
/** Refuse a publication candidate that imports unpublished local dev ancestry. */
export function assertShipEligible(root, candidate) {
    if (git(root, ["rev-parse", "--verify", "--quiet", `${candidate}^{commit}`]) === null)
        throw new CommandError(EXIT_REFUSED, `cannot inspect ship candidate ${candidate}`);
    const inherited = inheritedDevCommits(root, candidate);
    if (inherited.length === 0)
        return;
    const commits = inherited
        .map((sha) => git(root, ["show", "-s", "--format=%h %s", sha]) ?? sha)
        .join("; ");
    throw new CommandError(EXIT_REFUSED, `${candidate} carries unpublished ${DEV} work: ${commits}. Inspect them with git log --oneline ${ORIGIN_DEV}..${DEV} and bring local ${DEV} level with ${ORIGIN_DEV} by hand (publish or drop them) before re-running ship; these commits must not be squashed into the feature.`);
}
/** Why a docs-only branch carrying unpushed `dev` cannot land, and what unblocks it. */
function inheritedDevRefusal(root, target, workflow, count) {
    const ahead = git(root, ["rev-list", "--count", `${ORIGIN_DEV}..${DEV}`]) ?? "?";
    const tip = git(root, ["rev-parse", "--short", DEV]) ?? DEV;
    return `${target} carries ${count} commit(s) of unpushed ${DEV} (tip ${tip}, ${ahead} commit(s) ahead of ${ORIGIN_DEV}), and a ${workflow} close lands docs and ledgers only — this branch cannot land. Inspect them with git log --oneline ${ORIGIN_DEV}..${DEV} and bring local ${DEV} level with ${ORIGIN_DEV} by hand (publish or drop them), then re-run.`;
}
const CODEX_WORKTREE_GUIDANCE = [
    'If you are running in Codex, `.git` is read-only under `sandbox_mode = "workspace-write"`.',
    "Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from `~/.codex/config.toml` and add:",
    'default_permissions = "bkit"',
    "[permissions.bkit]",
    'extends = ":workspace"',
    "network.enabled = true",
    '[permissions.bkit.filesystem.":workspace_roots"]',
    '".git" = "write"',
    '".git/hooks" = "read"',
    'Warning: setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository, configure `.codex/config.toml`. To opt in per session, put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit`, or keep `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and run `codex -c default_permissions=bkit` (never omit `default_permissions` in `~/.codex/config.toml` when defining `[permissions.bkit]`).',
    "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives. `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repos and does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`. Use `[permissions.bkit]` only on trusted repositories.",
].join("\n");
function isReadOnlyGitError(stderr) {
    return (/\.git\b/i.test(stderr) &&
        /(permission denied|operation not permitted|read-only file system|unable to create|could not create|cannot lock ref|unable to lock)/i.test(stderr));
}
/**
 * `git worktree add` for `branch`: the local branch, else a tracking branch off
 * `origin`, else (when `mayCreate`) a new branch off `worktreeBase` after a fresh
 * fetch. Returns false when there was nothing to add and `mayCreate` is off.
 */
function addWorktree(root, wt, branch, mayCreate, workflow, log) {
    let args;
    if (hasLocal(root, branch)) {
        args = [wt, branch];
    }
    else {
        const remote = remoteHas(root, branch);
        if (remote === "error") {
            throw new CommandError(EXIT_FETCH, `could not ask origin whether ${branch} exists`);
        }
        if (remote === "yes") {
            fetchBranch(root, branch);
            args = [wt, "--track", "-b", branch, `origin/${branch}`];
        }
        else if (mayCreate) {
            fetchBranch(root, DEV);
            args = [wt, "-b", branch, worktreeBase(root, workflow, log)];
        }
        else {
            return false;
        }
    }
    const res = runGit(root, ["worktree", "add", ...args]);
    if (!res.ok) {
        const hint = isReadOnlyGitError(res.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
        throw new CommandError(EXIT_WORKTREE_ADD, `git worktree add failed: ${res.stderr}${hint}`);
    }
    return true;
}
/**
 * An engine-action row for a rebase that rewrote the branch, keyed on the tip it
 * replaced, so the run's record shows the rewrite. Nothing when HEAD did not move.
 */
export function recordRebase(statusFile, before, after) {
    if (before === null || after === null || before === after)
        return;
    recordAction(statusFile, {
        action: "rebase",
        key: actionKey("rebase", before),
        hash: actionHash(`${before}..${after}`),
        ref: after,
    });
}
function rebaseInProgress(wt) {
    return ["rebase-merge", "rebase-apply"].some((p) => {
        const dir = git(wt, ["rev-parse", "--path-format=absolute", "--git-path", p]);
        return dir !== null && fs.existsSync(dir);
    });
}
/**
 * Where setup holds its "rebase stopped" note while it leaves a rebase in progress:
 * inside the worktree's git dir, never in the tree. `--continue` refuses while a
 * tracked file has unstaged changes, and the run's rebase log is tracked once a run
 * committed it. `branches rebase` writes the note ahead of its own log lines.
 */
export function rebaseNoteFile(wt) {
    return git(wt, ["rev-parse", "--path-format=absolute", "--git-path", "bkit-rebase-note.md"]);
}
/**
 * bkit's own worktree copy entry, excluded from every bkit commit beside
 * `bkit.workflows.worktrees.copy`: it holds the sign-in tokens, and a consumer whose
 * `.gitignore` lost bkit's `.bkit/.env` line would otherwise commit a link to them.
 */
export const BKIT_OWN_COPY = [".bkit/.env"];
/** A normalized copy entry inside the checkout: neither absolute nor climbing out with `..`. */
const insideCheckout = (rel) => !path.isAbsolute(rel) && rel !== ".." && !rel.startsWith(`..${path.sep}`);
/**
 * Every `bkit.workflows.worktrees.copy` entry setup may have copied into `tree`: the
 * tree's own `package.json` list and the main checkout's, which setup copies by and
 * which an uncommitted edit or the feature branch can make differ.
 */
function worktreeCopyLists(tree) {
    const main = mainCheckoutRoot(tree) ?? tree;
    return [...new Set([...readBkitConfig(tree).worktreeCopy, ...readBkitConfig(main).worktreeCopy])];
}
/**
 * `:(exclude)` pathspecs for the entries setup copies into `tree` (`copied`, default
 * every list that may name one) and `BKIT_OWN_COPY`. An entry outside the tree is left
 * out: git refuses it as a pathspec (exit 128) and setup never copies it. So is one git
 * already ignores: naming it in a `:(exclude)` pathspec trips git's ignored-paths guard
 * and fails the whole `add`, and `git add -A` skips an ignored file anyway.
 */
export function copyExcludes(tree, copied = worktreeCopyLists(tree)) {
    return [...copied, ...BKIT_OWN_COPY]
        .map((e) => path.normalize(e))
        .filter((e) => insideCheckout(e) && !isIgnoredPath(tree, e))
        .map((e) => `:(exclude)${e.replace(/\\/g, "/")}`);
}
/**
 * `git add -A` in `tree`, leaving out the entries setup copies in from the main
 * checkout (`.env` and the like) and `BKIT_OWN_COPY` (`copyExcludes`): no bkit commit
 * may carry them, gitignored or not.
 */
export function addAllButCopied(tree, copied) {
    return runGit(tree, ["add", "-A", "--", ".", ...copyExcludes(tree, copied)]);
}
/** Changes to the parent repository, excluding copied entries and edits inside submodules. */
const leftoverStatus = (wt) => (git(wt, [
    "status",
    "--porcelain",
    "--ignore-submodules=dirty",
    "--untracked-files=all",
    "--",
    ".",
    ...copyExcludes(wt),
]) ?? "").split("\n");
export const hasLeftovers = (wt, ignoreFolders = false) => leftoverStatus(wt).some((l) => l !== "" && !(ignoreFolders && l.startsWith("?? ") && l.endsWith("/")));
/**
 * The rows the dispatch seam appended after the last commit, by tracked path, when they
 * are the only changes in `wt`: `engine-call` rows at the end of `statusFile`, and
 * `friction` rows at the end of `.bkit/friction.jsonl` (a hook-launched command's
 * unexpected exit). Null when anything else changed.
 */
function journalRowsAppended(wt, statusFile) {
    const allowed = new Map([
        [path.relative(wt, statusFile), (row) => row["type"] === "engine-call"],
        [APPEND_LEDGERS.friction.file, (row) => row["kind"] === "friction"],
    ]);
    const changed = leftoverStatus(wt)
        // A nested git repository folder setup left in place is not a change here.
        .filter((l) => l !== "" && !(l.startsWith("?? ") && l.endsWith("/")));
    if (changed.length === 0)
        return null;
    const out = new Map();
    for (const line of changed) {
        const rel = [...allowed.keys()].find((r) => line.endsWith(` ${r}`));
        const appended = rel === undefined ? null : appendedRows(wt, rel, allowed.get(rel));
        if (rel === undefined || appended === null)
            return null;
        out.set(rel, appended);
    }
    return out;
}
/** `rel` as its committed text plus one or more appended rows `accepts` takes; null otherwise. */
function appendedRows(wt, rel, accepts) {
    const committed = git(wt, ["cat-file", "blob", `HEAD:${rel}`]);
    const file = path.join(wt, rel);
    if (committed === null || !fs.existsSync(file))
        return null;
    const text = fs.readFileSync(file, "utf-8");
    if (!text.startsWith(committed))
        return null;
    // `git` trims its output: the committed text's own last newline comes back with it.
    const rest = text.slice(committed.length);
    const lead = rest.startsWith("\n") ? "\n" : "";
    const rows = rest.slice(lead.length);
    const added = rows.split("\n").filter((l) => l.trim() !== "");
    const ok = added.length > 0 &&
        added.every((l) => {
            const parsed = parseJson(l);
            return (parsed.ok &&
                parsed.value !== null &&
                typeof parsed.value === "object" &&
                !Array.isArray(parsed.value) &&
                accepts(parsed.value));
        });
    return ok ? { committed: text.slice(0, committed.length) + lead, rows } : null;
}
/**
 * Appends the rows `journalRowsAppended` set aside back onto their files and returns "".
 * A rebase that stopped part-way cannot continue past unstaged rows, so then nothing is
 * appended and the rows come back as text for the rebase log.
 */
function putJournalRowsBack(wt, journal) {
    if (rebaseInProgress(wt)) {
        return [...journal]
            .map(([rel, a]) => `rows set aside from ${rel}; append them once the rebase finishes:\n${a.rows}`)
            .join("");
    }
    for (const [rel, a] of journal) {
        const file = path.join(wt, rel);
        withTargetLock(file, () => {
            const text = fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "";
            fs.appendFileSync(file, `${text !== "" && !text.endsWith("\n") ? "\n" : ""}${a.rows}`);
        });
    }
    return "";
}
/** The feature's outbox folder for a log copy that loses to the integration target's: `dropped-logs/{time}/`. */
export function droppedLogsDir(root, fid) {
    return path.join(path.dirname(ownershipMarker(root, fid)), "dropped-logs", new Date().toISOString().replace(/[:.]/g, "-"));
}
/** The feature's outbox folder for edits set aside on a resume: `set-aside/{time}/`. */
export function setAsideDir(root, fid) {
    return path.join(path.dirname(ownershipMarker(root, fid)), "set-aside", new Date().toISOString().replace(/[:.]/g, "-"));
}
/** `git --literal-pathspecs <args>` in `cwd`, raw stdout bytes; `input` goes to stdin, `env` adds vars. */
function gitRaw(cwd, args, input, env = {}, literalPathspecs = true) {
    const res = spawnSync("git", literalPathspecs ? ["--literal-pathspecs", ...args] : args, {
        cwd,
        env: gitCallEnv(args, { ...gitEnv(), ...env }),
        input,
        maxBuffer: 1 << 29,
    });
    return {
        ok: !res.error && res.status === 0,
        status: res.status,
        stdout: res.stdout ?? Buffer.alloc(0),
        stderr: `${res.error ? `${res.error.message} ` : ""}${(res.stderr ?? "").toString().trim()}`,
    };
}
/** Whether `rel` belongs to the run's record: its log folder, plan, design or a ledger file. */
function isRunRecord(rel, fid) {
    const id = fid.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return (new RegExp(`^docs/plans/[^/]+/(logs/${id}/|${id}-(plan|design)\\.md$)`).test(rel) ||
        Object.values(APPEND_LEDGERS).some((l) => l.file === rel));
}
/** Find a directory entry a file restore would overwrite without saving. */
function unsavedDescendant(wt, rel, paths) {
    const entries = fs.readdirSync(path.join(wt, rel), { withFileTypes: true });
    if (entries.length === 0)
        return rel;
    for (const entry of entries) {
        const child = `${rel}/${entry.name}`;
        if (entry.name === ".git")
            return child;
        if (entry.isDirectory()) {
            const missing = unsavedDescendant(wt, child, paths);
            if (missing)
                return missing;
        }
        else if (!paths.has(child))
            return child;
    }
    return undefined;
}
/** The first absent directory entry, even when the filesystem resolves a case alias. */
function missingSpelling(wt, rel, entries) {
    let dir = wt;
    for (const name of rel.split("/")) {
        let names = entries.get(dir);
        if (!names) {
            // A deleted tracked path may now sit below a regular file.
            if (dir !== wt && !fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory())
                return;
            names = new Set(fs.readdirSync(dir).map((entry) => entry.normalize("NFC")));
            entries.set(dir, names);
        }
        if (!names.has(name.normalize("NFC")))
            return path.join(dir, name);
        dir = path.join(dir, name);
    }
}
/** Check recovered bytes using the index's attributes in an empty worktree. */
function verifyRecoveredFiles(wt, files, dir, env) {
    if (files.length === 0)
        return;
    fs.mkdirSync(dir, { recursive: true });
    const checkout = gitRaw(dir, ["checkout-index", "-z", "--stdin"], files.map((rel) => `${rel}\0`).join(""), { ...env, GIT_WORK_TREE: dir });
    if (!checkout.ok)
        return `could not verify file contents: ${checkout.stderr}`;
    return compareRecoveredFiles(wt, files, dir);
}
function compareRecoveredFiles(wt, files, dir) {
    for (const rel of files) {
        if (!fs.readFileSync(path.join(dir, rel)).equals(fs.readFileSync(path.join(wt, rel))))
            return `Git would change the original bytes of ${rel} on recovery`;
    }
    return undefined;
}
/** Replay the patch with the same index, checkout configuration and commands as the header. */
function verifyDetachedRecovery(wt, base, preview, payload, files, submodules) {
    const root = mainCheckoutRoot(wt);
    if (!root)
        return "could not locate the main checkout for recovery";
    const created = gitRaw(root, ["worktree", "add", "--detach", "--no-checkout", preview, base]);
    if (!created.ok)
        return `could not create the recovery worktree: ${created.stderr}`;
    try {
        const read = gitRaw(preview, ["read-tree", "HEAD"]);
        if (!read.ok)
            return `could not load the recovery commit: ${read.stderr}`;
        const applied = gitRaw(preview, ["apply", "--cached", "--whitespace=nowarn", "-"], payload);
        if (!applied.ok)
            return `the patch does not apply on ${base}: ${applied.stderr}`;
        const checkout = gitRaw(preview, ["checkout-index", "--all"]);
        if (!checkout.ok)
            return `could not check out the recovery index: ${checkout.stderr}`;
        for (const [rel, commit] of submodules) {
            const current = git(path.join(wt, rel), ["rev-parse", "HEAD"]);
            if (current === commit) {
                submodules.delete(rel);
                continue;
            }
            if (!current || git(preview, ["rev-parse", "--verify", `:0:${rel}`]) !== current)
                return `the patch does not recover the checked-out commit of ${rel}`;
        }
        return compareRecoveredFiles(wt, files, preview);
    }
    finally {
        const removed = gitRaw(root, ["worktree", "remove", "--force", "--", preview]);
        if (!removed.ok)
            throw new Error(`could not remove the recovery worktree: ${removed.stderr}`);
    }
}
/**
 * Save `paths` (changed tracked files, deletions and untracked files) as one binary patch
 * `{dir}/leftovers.patch` (mode 0600), check it applies on `HEAD`, then put each path
 * back: tracked ones at `HEAD`, untracked ones removed by path. A failure before the
 * tree is touched returns the reason and leaves the tree as found.
 */
function setAside(wt, paths, dir) {
    const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-aside-"));
    const env = { GIT_INDEX_FILE: path.join(scratch, "index") };
    try {
        const base = git(wt, ["rev-parse", "HEAD"]);
        const gitDir = git(wt, ["rev-parse", "--absolute-git-dir"]);
        if (!base || !gitDir)
            return { error: "could not locate the git directory and recovery commit" };
        const replayEnv = { ...env, GIT_DIR: gitDir };
        const read = gitRaw(wt, ["read-tree", "HEAD"], undefined, env);
        if (!read.ok)
            return { error: `could not read HEAD: ${read.stderr}` };
        const listing = gitRaw(wt, ["ls-tree", "-r", "-z", "HEAD"]);
        if (!listing.ok)
            return { error: `could not list HEAD: ${listing.stderr}` };
        const held = new Map();
        for (const entry of listing.stdout.toString().split("\0").filter(Boolean)) {
            const tab = entry.indexOf("\t");
            held.set(entry.slice(tab + 1), entry.slice(0, tab));
        }
        const selected = new Set(paths);
        const replacements = new Set();
        const submodules = new Map();
        const regular = [];
        const names = new Map();
        const checkedDirectories = new Set();
        const aliases = [];
        const toAdd = [];
        for (const rel of paths) {
            const header = held.get(rel);
            const stat = fs.lstatSync(path.join(wt, rel), { throwIfNoEntry: false });
            const missing = stat || header ? missingSpelling(wt, rel, names) : undefined;
            if (missing &&
                missing !== path.join(wt, rel) &&
                !checkedDirectories.has(missing) &&
                fs.lstatSync(missing, { throwIfNoEntry: false })?.isDirectory()) {
                const actual = path
                    .relative(fs.realpathSync.native(wt), fs.realpathSync.native(missing))
                    .split(path.sep)
                    .join("/");
                const preserved = unsavedDescendant(wt, actual, selected);
                if (preserved)
                    return {
                        error: `restoring the directory spelling for ${rel} would move ${preserved} outside the patch`,
                    };
                checkedDirectories.add(missing);
            }
            if (stat && missing) {
                if (header)
                    aliases.push(rel);
                continue;
            }
            if (header || stat)
                toAdd.push(rel);
            if (stat?.isFile())
                regular.push(rel);
            if (!stat?.isDirectory())
                continue;
            if (!header)
                return { error: `cannot set aside the newly staged directory ${rel} as a file` };
            if (header.startsWith("160000 commit ")) {
                if (fs.existsSync(path.join(wt, rel, ".git")))
                    submodules.set(rel, header.slice("160000 commit ".length));
                continue;
            }
            const unsaved = unsavedDescendant(wt, rel, selected);
            if (unsaved)
                return { error: `restoring ${rel} would overwrite ${unsaved} outside the patch` };
            replacements.add(rel);
        }
        if (aliases.length > 0) {
            const removed = gitRaw(wt, ["update-index", "--force-remove", "-z", "--stdin"], aliases.map((rel) => `${rel}\0`).join(""), env);
            if (!removed.ok)
                return { error: `could not stage renamed paths: ${removed.stderr}` };
        }
        const list = Buffer.from(toAdd.map((p) => `${p}\0`).join(""));
        // An empty pathspec file under -A means "the whole tree": add only a non-empty list.
        const added = list.length === 0
            ? { ok: true, stderr: "" }
            : gitRaw(wt, ["add", "-A", "--pathspec-from-file=-", "--pathspec-file-nul"], list, env);
        if (!added.ok)
            return { error: `could not stage the edits: ${added.stderr}` };
        // Staged edits whose tree copy is back at HEAD (or gone) are not in the tree
        // snapshot above: take their index entries into the scratch index, so the patch
        // keeps them.
        const changedList = gitRaw(wt, [
            "diff-index",
            "--cached",
            "-z",
            "--name-only",
            "--no-renames",
            "--ignore-submodules=none",
            "HEAD",
        ], undefined, env);
        if (!changedList.ok)
            return { error: `could not list the edits: ${changedList.stderr}` };
        const wtChanged = new Set(changedList.stdout.toString().split("\0"));
        const indexOnly = paths.filter((p) => !wtChanged.has(p));
        if (indexOnly.length > 0) {
            const error = verifyRecoveredFiles(wt, regular.filter((p) => !wtChanged.has(p)), path.join(scratch, "before-staged"), replayEnv);
            if (error)
                return { error };
            const staged = gitRaw(wt, ["ls-files", "-z", "-s", "--", ...indexOnly]);
            if (!staged.ok)
                return { error: `could not read the index: ${staged.stderr}` };
            const have = new Map();
            for (const e of staged.stdout.toString().split("\0")) {
                const m = /^(\d+) ([0-9a-f]+) 0\t(.*)$/s.exec(e);
                if (m)
                    have.set(m[3], `${m[1]} ${m[2]}\t${m[3]}\0`);
            }
            const zero = "0".repeat(40);
            const info = indexOnly.map((p) => have.get(p) ?? `0 ${zero}\t${p}\0`).join("");
            const upd = gitRaw(wt, ["update-index", "-z", "--index-info"], info, env);
            if (!upd.ok)
                return { error: `could not read the staged edits: ${upd.stderr}` };
        }
        const diff = gitRaw(wt, [
            "diff-index",
            "--cached",
            "--binary",
            "-p",
            "--no-renames",
            "--no-ext-diff",
            "--no-textconv",
            "--no-color",
            "--submodule=short",
            "--ignore-submodules=none",
            "HEAD",
        ], undefined, env);
        if (!diff.ok)
            return { error: `could not build the patch: ${diff.stderr}` };
        if (diff.stdout.length === 0)
            return { error: "the selected changes produced an empty patch" };
        const instructions = [
            "# Recover from the main checkout with recovery set to a new directory and patch to this file's absolute path.",
            `# git worktree add --detach --no-checkout "$recovery" ${base}`,
            '# git -C "$recovery" read-tree HEAD',
            '# git -C "$recovery" apply --cached --whitespace=nowarn "$patch"',
            '# git -C "$recovery" checkout-index --all',
            "",
        ].join("\n");
        const payload = Buffer.concat([Buffer.from(instructions), diff.stdout]);
        const error = verifyDetachedRecovery(wt, base, path.join(scratch, "recovered"), payload, regular.filter((p) => wtChanged.has(p)), submodules);
        if (error)
            return { error };
        const patch = path.join(dir, "leftovers.patch");
        try {
            fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(patch, payload, { mode: 0o600 });
            if (!fs.readFileSync(patch).equals(payload))
                return { error: `${patch} reads back differently` };
        }
        catch (e) {
            return { error: `could not write ${patch}: ${e.message}` };
        }
        const removedRules = new Map();
        const remove = (rel, rememberRule = false) => {
            const drop = gitRaw(wt, ["rm", "--cached", "-q", "-f", "--ignore-unmatch", "--", rel]);
            if (!drop.ok)
                throw new Error(`${rel} could not be unstaged: ${drop.stderr}`);
            const file = path.join(wt, rel);
            const hadRule = rememberRule && fs.lstatSync(file, { throwIfNoEntry: false });
            const backup = path.join(scratch, `rule-${removedRules.size}`);
            if (hadRule)
                fs.cpSync(file, backup, { verbatimSymlinks: true });
            fs.rmSync(file, { force: true });
            if (hadRule)
                removedRules.set(file, backup);
            for (let d = path.dirname(path.join(wt, rel)); d !== wt && d.startsWith(wt); d = path.dirname(d)) {
                if (!fs.existsSync(d) || fs.readdirSync(d).length > 0)
                    break;
                fs.rmdirSync(d);
            }
        };
        try {
            for (const [rel, commit] of submodules) {
                const sub = path.join(wt, rel);
                const back = gitRaw(sub, [
                    "checkout",
                    "--detach",
                    "--no-overwrite-ignore",
                    "--no-recurse-submodules",
                    commit,
                ]);
                if (!back.ok)
                    throw new Error(`could not restore submodule ${rel}: ${back.stderr}`);
            }
            const ignoreFiles = [];
            for (const rel of paths.filter((p) => !held.has(p))) {
                if (path.basename(rel) === ".gitignore" &&
                    ![...replacements].some((p) => rel.startsWith(`${p}/`)))
                    ignoreFiles.push(rel);
                else
                    remove(rel);
            }
            for (const rel of replacements) {
                const folder = path.join(wt, rel);
                if (fs.existsSync(folder))
                    fs.rmdirSync(folder);
            }
            const tracked = paths.filter((p) => held.has(p));
            if (tracked.length > 0) {
                const back = gitRaw(wt, [
                    "restore",
                    "--source=HEAD",
                    "--staged",
                    "--worktree",
                    "--no-recurse-submodules",
                    "--pathspec-from-file=-",
                    "--pathspec-file-nul",
                ], Buffer.from(tracked.map((p) => `${p}\0`).join("")));
                if (!back.ok)
                    throw new Error(`could not restore tracked paths: ${back.stderr}`);
            }
            for (const rel of ignoreFiles)
                remove(rel, true);
        }
        catch (e) {
            // Reinstall removed ignore rules before a retry can enumerate newly visible files.
            const ruleErrors = [];
            for (const [file, backup] of removedRules) {
                try {
                    fs.mkdirSync(path.dirname(file), { recursive: true });
                    fs.cpSync(backup, file, { verbatimSymlinks: true, force: false, errorOnExist: true });
                }
                catch (restoreError) {
                    ruleErrors.push(`could not restore ${file}: ${restoreError.message}`);
                }
            }
            return {
                patch,
                error: [
                    `${patch} is written but the tree could not be cleaned: ${e.message}`,
                    ...ruleErrors,
                ].join("; "),
            };
        }
        return { patch };
    }
    catch (e) {
        return { error: `could not prepare the set-aside: ${e.message}` };
    }
    finally {
        fs.rmSync(scratch, { recursive: true, force: true });
    }
}
/** Write `content` to `{keepDir}/{rel}`, never deleted by bkit; returns the kept path. */
export function keepAside(keepDir, rel, content) {
    const kept = path.join(keepDir, rel);
    fs.mkdirSync(path.dirname(kept), { recursive: true });
    fs.writeFileSync(kept, content);
    return kept;
}
/** Ask Git which currently ignored files would become visible if each untracked rule file went away. */
function protectiveIgnoreFiles(wt, outside, untracked, landedLogs) {
    const keep = new Set();
    const others = new Set(untracked);
    const changedRules = outside.filter((rel) => path.posix.basename(rel) === ".gitignore");
    const newRules = changedRules.filter((rel) => others.has(rel) && fs.lstatSync(path.join(wt, rel)).isFile());
    if (newRules.length === 0)
        return keep;
    const head = gitRaw(wt, ["ls-tree", "-r", "-z", "--name-only", "HEAD", "--", ...changedRules]);
    if (!head.ok)
        throw new Error(`could not list committed ignore rules: ${head.stderr}`);
    const committed = new Set(head.stdout.toString().split("\0").filter(Boolean));
    const candidates = newRules.filter((rel) => !committed.has(rel));
    if (candidates.length === 0)
        return keep;
    const scopes = [...new Set(candidates.map((rel) => path.posix.dirname(rel)))];
    const ignored = gitRaw(wt, [
        "ls-files",
        "-z",
        "--others",
        "--ignored",
        "--exclude-standard",
        "--",
        ...scopes,
    ]);
    if (!ignored.ok)
        throw new Error(`could not list ignored paths: ${ignored.stderr}`);
    const files = ignored.stdout
        .toString()
        .split("\0")
        .filter((rel) => rel && !rel.endsWith("/"));
    if (files.length === 0)
        return keep;
    // Git resolves a relative core.excludesFile from the worktree root. Running
    // check-ignore in the shadow must still consult the same file.
    const config = gitRaw(wt, ["config", "--null", "--path", "--get", "core.excludesFile"]);
    if (!config.ok && config.status !== 1)
        throw new Error(`could not read core.excludesFile: ${config.stderr}`);
    const configured = config.stdout.toString().replace(/\0$/, "");
    const overrides = [];
    if (configured) {
        const root = fs.realpathSync.native(wt);
        // Keep Git's component order. Resolving ".." lexically can skip a symlink.
        const file = path.isAbsolute(configured) ? configured : `${root}${path.sep}${configured}`;
        const unsupported = `cannot verify a stable regular file for core.excludesFile: ${configured}`;
        if (configured.split(/[/\\]/).includes("..") ||
            !fs.statSync(file, { throwIfNoEntry: false })?.isFile())
            throw new Error(unsupported);
        for (let part = path.resolve(file); part !== root && part !== path.dirname(part); part = path.dirname(part)) {
            if (fs.lstatSync(part).isSymbolicLink())
                throw new Error(unsupported);
        }
        const source = fs.realpathSync.native(file);
        if (source.startsWith(root + path.sep)) {
            for (const rel of [...outside, ...landedLogs]) {
                const entry = path.join(root, rel);
                const stat = fs.lstatSync(entry, { throwIfNoEntry: false });
                if (!stat || stat.isSymbolicLink())
                    continue;
                const actual = fs.realpathSync.native(entry);
                if (source === actual || source.startsWith(actual + path.sep))
                    throw new Error("cleanup would change core.excludesFile while classifying ignore rules");
            }
        }
        overrides.push("-c", `core.excludesFile=${source}`);
    }
    const gitDir = git(wt, ["rev-parse", "--absolute-git-dir"]);
    if (!gitDir)
        throw new Error("could not locate the git directory for ignore rules");
    const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-ignore-"));
    const shadow = path.join(scratch, "rules");
    const env = {
        GIT_DIR: gitDir,
        GIT_WORK_TREE: shadow,
        GIT_INDEX_FILE: path.join(scratch, "index"),
    };
    try {
        fs.mkdirSync(shadow);
        const changed = new Set(changedRules);
        const eligible = new Set(candidates);
        // Changed tracked rules return to HEAD; staged new ones leave with the patch.
        if (committed.size > 0) {
            const read = gitRaw(shadow, ["read-tree", "HEAD"], undefined, env);
            if (!read.ok)
                throw new Error(`could not read HEAD's ignore rules: ${read.stderr}`);
            const rules = [...committed].filter((rel) => changed.has(rel));
            const checkout = gitRaw(shadow, ["checkout-index", "-z", "--stdin"], rules.map((rel) => `${rel}\0`).join(""), env);
            if (!checkout.ok)
                throw new Error(`could not restore HEAD's ignore rules: ${checkout.stderr}`);
        }
        // Git keeps its info/exclude and global excludes. Only per-directory rules need a copy.
        const dirs = new Set();
        for (const rel of files) {
            let dir = path.posix.dirname(rel);
            while (!dirs.has(dir)) {
                dirs.add(dir);
                const rule = path.posix.join(dir, ".gitignore");
                const source = path.join(wt, rule);
                if ((!changed.has(rule) || eligible.has(rule)) &&
                    fs.lstatSync(source, { throwIfNoEntry: false })?.isFile()) {
                    fs.mkdirSync(path.join(shadow, dir), { recursive: true });
                    fs.copyFileSync(source, path.join(shadow, rule));
                }
                if (dir === ".")
                    break;
                dir = path.posix.dirname(dir);
            }
        }
        const hidden = (scope) => {
            // check-ignore rejects literal pathspec magic. ./ makes each stdin entry a pathname.
            const checked = gitRaw(shadow, [
                ...overrides,
                "check-ignore",
                "--no-index",
                "--stdin",
                "-z",
                "--verbose",
                "--non-matching",
            ], scope.map((file) => `./${file}\0`).join(""), env, false);
            if (!checked.ok && checked.status !== 1)
                throw new Error(`could not check ignore rules: ${checked.stderr}`);
            const fields = checked.stdout.toString().split("\0");
            if (fields.length !== scope.length * 4 + 1)
                throw new Error("incomplete git check-ignore output");
            return scope.filter((_, i) => fields[i * 4] && !fields[i * 4 + 2]?.startsWith("!"));
        };
        const protectedPaths = hidden(files);
        for (const rel of candidates) {
            const rule = path.join(shadow, rel);
            if (!fs.existsSync(rule))
                continue;
            const prefix = rel.slice(0, -".gitignore".length);
            const scope = protectedPaths.filter((file) => file.startsWith(prefix));
            fs.unlinkSync(rule);
            if (scope.length > 0 && hidden(scope).length !== scope.length) {
                fs.copyFileSync(path.join(wt, rel), rule);
                keep.add(rel);
            }
        }
        // If cleanup hides a selected rule, a failed carry cannot rediscover it on retry.
        const concealed = keep.size > 0 && hidden([...keep])[0];
        if (concealed)
            throw new Error(`cleanup would hide the protective rule ${concealed} before the carry commit`);
        return keep;
    }
    finally {
        fs.rmSync(scratch, { recursive: true, force: true });
    }
}
/**
 * Commit what an earlier run left uncommitted in a resumed worktree, so the
 * resume rebase can start: a failed ship's flush lands its record on dev and
 * leaves the worktree as it was, for whatever runs next. An untracked file in a
 * log folder of this feature that `onto` already holds is dropped after set-aside: dev's
 * copy, landed by that flush, wins, and a second copy would stop the rebase. One
 * whose content differs from `onto`'s is moved to the feature's outbox folder
 * (`dropped-logs/{time}/`), never deleted. The entries setup copies in are never
 * committed and alone do not count as leftovers. No leftovers → null; a failed
 * commit is narrated and leaves the tree for the rebase to refuse.
 */
function carryLeftovers(wt, o, log) {
    if (!hasLeftovers(wt))
        return null;
    const logs = new RegExp(`^docs/plans/[^/]+/logs/${o.fid.replace(/\./g, "\\.")}/`);
    const dropped = [];
    const prior = fs.existsSync(o.statusFile) ? readRuns(o.statusFile).at(-1) : undefined;
    const what = prior === undefined
        ? "uncommitted work left in the worktree"
        : `the ${prior.status === "FAILED" ? "failed " : ""}${prior.workflow} record left uncommitted`;
    // The carry commit holds the run record and any rule needed to keep personal files ignored.
    const excludes = copyExcludes(wt);
    let listFailure = null;
    const rawList = (args) => {
        const r = runGit(wt, [...args, "--", ".", ...excludes]);
        if (!r.ok)
            listFailure ??= r.stderr || r.stdout || `git ${args[0]} failed`;
        return r.stdout.split("\0").filter((x) => x !== "");
    };
    const untracked = rawList(["ls-files", "-z", "--others", "--exclude-standard"]);
    const changed = [
        ...new Set([
            ...rawList([
                "diff",
                "-z",
                "--name-only",
                "--no-renames",
                "--ignore-submodules=dirty",
                "HEAD",
            ]),
            ...rawList([
                "diff",
                "--cached",
                "-z",
                "--name-only",
                "--no-renames",
                "--ignore-submodules=none",
                "HEAD",
            ]),
            ...untracked,
        ]),
    ];
    if (listFailure !== null) {
        log(`could not list the edits an earlier run left in ${wt}: ${listFailure}`);
        return {
            sha: null,
            dropped,
            aside: [],
            patch: null,
            error: `could not list the edits an earlier run left: ${listFailure}`,
        };
    }
    // A folder entry is a nested git repository: it is left in place and never blocks a rebase.
    const folders = changed.filter((f) => f.endsWith("/"));
    if (folders.length > 0)
        log(`left ${folders.join(", ")} in place: a nested git repository is never set aside`);
    changed.splice(0, changed.length, ...changed.filter((f) => !f.endsWith("/")));
    const landedLogs = new Set(untracked.filter((f) => !f.endsWith("/") && logs.test(f) && runGit(wt, ["cat-file", "-e", `${o.onto}:${f}`]).ok));
    const record = changed.filter((f) => isRunRecord(f, o.fid) && !landedLogs.has(f));
    const outside = changed.filter((f) => !isRunRecord(f, o.fid));
    let protective;
    try {
        protective = protectiveIgnoreFiles(wt, outside, untracked, landedLogs);
    }
    catch (e) {
        return {
            sha: null,
            dropped,
            aside: [],
            patch: null,
            error: `could not classify protective ignore files: ${e.message}`,
        };
    }
    record.push(...protective);
    const rest = outside.filter((f) => !protective.has(f));
    let patch = null;
    if (rest.length > 0) {
        const saved = setAside(wt, rest, setAsideDir(wt, o.fid));
        if ("error" in saved) {
            log(`could not set aside the edits outside the run's record (set-aside): ${saved.error}`);
            return {
                sha: null,
                dropped,
                aside: saved.patch ? rest : [],
                patch: saved.patch ?? null,
                error: `could not set aside the edits outside the run's record: ${saved.error}`,
            };
        }
        patch = saved.patch;
        log(`set aside ${rest.join(", ")} in ${patch}. The patch starts with its recovery commands.`);
    }
    const keepDir = droppedLogsDir(wt, o.fid);
    try {
        for (const f of landedLogs) {
            const file = path.join(wt, f);
            if (fs.lstatSync(file).isSymbolicLink()) {
                // Kept as the link itself, never followed: it may dangle or point at a folder.
                const kept = path.join(keepDir, f);
                fs.mkdirSync(path.dirname(kept), { recursive: true });
                fs.symlinkSync(fs.readlinkSync(file), kept);
                log(`moved ${f} to ${kept}: it is a symlink; ${o.onto}'s copy wins in the worktree`);
            }
            else if (git(wt, ["hash-object", "--", f]) !== git(wt, ["rev-parse", `${o.onto}:${f}`])) {
                const kept = keepAside(keepDir, f, fs.readFileSync(file));
                log(`moved ${f} to ${kept}: it differs from ${o.onto}'s copy, which wins in the worktree`);
            }
            fs.rmSync(file);
            dropped.push(f);
        }
    }
    catch (e) {
        return {
            sha: null,
            dropped,
            aside: rest,
            patch,
            error: `could not drop landed logs: ${e.message}`,
        };
    }
    if (dropped.length > 0)
        log(`dropped ${dropped.length} untracked log(s) ${o.onto} already holds: ${dropped.join(", ")}`);
    if (record.length === 0)
        return { sha: null, dropped, aside: rest, patch };
    const staged = runGit(wt, ["--literal-pathspecs", "add", "-A", "--", ...record]);
    if (!staged.ok) {
        log(`could not stage what an earlier run left in ${wt}: ${staged.stderr || staged.stdout}`);
        return { sha: null, dropped, aside: rest, patch };
    }
    const made = runGit(wt, [
        "--literal-pathspecs",
        "commit",
        "-m",
        `chore(${o.fid}): carry ${what} bkit`,
        "--",
        ...record,
    ]);
    if (!made.ok) {
        log(`could not commit what an earlier run left in ${wt}: ${made.stderr || made.stdout}`);
        return { sha: null, dropped, aside: rest, patch };
    }
    log(`committed ${what} before the resume rebase`);
    return { sha: git(wt, ["rev-parse", "HEAD"]), dropped, aside: rest, patch };
}
// ---------------------------------------------------------------------------
// Copy and install
// ---------------------------------------------------------------------------
/** Copy each `worktreeCopy` entry from the main checkout; a missing one is narrated, never fatal. */
export function copyListed(root, wt, entries, log) {
    const copied = [];
    const copyMissing = [];
    for (const entry of entries) {
        const rel = path.normalize(entry);
        // bkit's own env is managed by linkBkitEnv, including on resume.
        if (BKIT_OWN_COPY.some((owned) => path.normalize(owned) === rel))
            continue;
        if (!insideCheckout(rel)) {
            log(`worktree copy: ${entry} is outside the main checkout — skipped`);
            continue;
        }
        const src = path.join(root, rel);
        if (!fs.existsSync(src)) {
            log(`worktree copy: ${rel} is not in the main checkout — skipped`);
            copyMissing.push(rel);
            continue;
        }
        const dest = path.join(wt, rel);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.cpSync(src, dest, { recursive: true });
        copied.push(rel);
    }
    return { copied, copyMissing };
}
const sha256 = (content) => createHash("sha256").update(content).digest("hex");
/**
 * bkit's own token file, `.bkit/.env`, in a worktree. `copyListed` covers the app env
 * files a repo configures; this one is bkit's, and it is gitignored — so a fresh
 * checkout has none, `.envrc`'s `dotenv_if_exists .bkit/.env` loads nothing and says
 * nothing, and every sign-in here fails with nothing looking wrong.
 *
 * Link to the main checkout's copy: one source of truth, so rotating a token needs no
 * second edit and no copy goes stale. Fall back to a copy where the filesystem refuses
 * a symlink, recording its hash in the feature's outbox folder (`.bkit-env-copy`): a
 * copy bkit made is replaced on the next setup, so a rotated token reaches it too. Any
 * other regular file that differs from the main checkout's is left for a human to read,
 * like a differing `.envrc`; `none` means the main checkout holds no `.bkit/.env` to
 * bring in, which the tip and the advisory then report; `failed` means neither the link
 * nor the copy could be written, narrated.
 */
function linkBkitEnv(root, wt, fid, log) {
    const main = path.join(root, ".bkit", ".env");
    if (!fs.existsSync(main))
        return "none";
    const dest = path.join(wt, ".bkit", ".env");
    const record = path.join(path.dirname(ownershipMarker(root, fid)), ".bkit-env-copy");
    // lstat, so a dangling link is seen (and replaced) rather than followed and missed.
    const stat = fs.lstatSync(dest, { throwIfNoEntry: false });
    if (stat?.isSymbolicLink() && fs.existsSync(dest))
        return "unchanged";
    if (stat?.isFile()) {
        const here = fs.readFileSync(dest);
        const bkitMade = fs.existsSync(record) && fs.readFileSync(record, "utf-8") === sha256(here);
        if (!bkitMade && !here.equals(fs.readFileSync(main))) {
            log(`bkit-env: ${dest} differs from the main checkout's — left as it is; delete it to link the main checkout's copy`);
            return "differs";
        }
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.rmSync(dest, { recursive: true, force: true });
    try {
        fs.symlinkSync(main, dest);
        fs.rmSync(record, { force: true });
        return "linked";
    }
    catch (err) {
        try {
            fs.cpSync(main, dest);
        }
        catch (copyErr) {
            log(`bkit-env: could not link or copy the main checkout's .bkit/.env to ${dest} (${err.message}; ${copyErr.message}) — sign-ins in this worktree fail until it is there`);
            return "failed";
        }
        fs.mkdirSync(path.dirname(record), { recursive: true });
        fs.writeFileSync(record, sha256(fs.readFileSync(dest)));
        log(`bkit-env: symlink failed (${err.message}) — copied the main checkout's .bkit/.env`);
        return "copied";
    }
}
/**
 * `direnv allow` the worktree's `.envrc` when it matches the main checkout's
 * byte for byte, so the worktree inherits the trust given there and nothing
 * more; a differing file is left for a human to read. No `.envrc`, direnv
 * missing or failing → false, narrated (a differing or failed one says the push will
 * block, since the pre-push hook refuses an untrusted `.envrc`), never fatal.
 */
function allowDirenv(root, wt, log) {
    const envrc = path.join(wt, ".envrc");
    if (!fs.existsSync(envrc))
        return false;
    const main = path.join(root, ".envrc");
    if (!fs.existsSync(main) || !fs.readFileSync(main).equals(fs.readFileSync(envrc))) {
        log(`direnv: ${envrc} differs from the main checkout's — not allowed, so the pre-push hook will block the first push (the push will block until you read it and run direnv allow .)`);
        return false;
    }
    const res = spawnSync("direnv", ["allow", wt], { cwd: wt, encoding: "utf-8" });
    if (res.error || res.status === 127) {
        log("direnv: not installed — run direnv allow in the worktree once it is");
        return false;
    }
    if (res.status !== 0) {
        log(`direnv allow failed (exit ${res.status}): ${(res.stderr ?? "").trim()} — the push will block until you run direnv allow . in the worktree`);
        return false;
    }
    return true;
}
/**
 * Run `argv` in `cwd`, ending it after `ms` unless null; the exit status, with a spawn failure read as
 * "could not run" and timeout as 124. A failure logs the last output lines.
 */
function runLogged(cwd, argv, log, env, ms) {
    const [cmd, ...args] = argv;
    const spawnOpts = { cwd, encoding: "utf-8", maxBuffer: 1 << 26, env };
    let res;
    if (ms === null) {
        res = spawnSync(cmd, args, spawnOpts);
    }
    else {
        const watchdog = [
            'const { spawn } = require("node:child_process");',
            "const ms = Number(process.argv[1]);",
            "const [bin, ...binArgs] = JSON.parse(process.argv[2]);",
            'const detached = process.platform !== "win32";',
            'const child = spawn(bin, binArgs, { detached, stdio: ["ignore", 1, 2] });',
            "let timedOut = false;",
            "const killGroup = (sig) => { if (child.pid === undefined) return; try { if (detached) process.kill(-child.pid, sig); else child.kill(sig); } catch {} };",
            'const timer = setTimeout(() => { timedOut = true; killGroup("SIGTERM"); setTimeout(() => { killGroup("SIGKILL"); process.exit(124); }, 100).unref(); }, ms);',
            'child.on("error", () => { clearTimeout(timer); process.exit(127); });',
            'child.on("exit", (code) => { clearTimeout(timer); if (timedOut) { killGroup("SIGKILL"); process.exit(124); } process.exit(code ?? 1); });',
        ].join("\n");
        res = spawnSync(process.execPath, ["-e", watchdog, String(ms), JSON.stringify(argv)], spawnOpts);
    }
    const status = res.error ? 127 : (res.status ?? 1);
    const output = `${res.stdout ?? ""}${res.stderr ?? ""}`;
    if (status !== 0) {
        const tail = output.trim().split("\n").slice(-20);
        for (const line of tail)
            if (line)
                log(line);
    }
    return { status, output };
}
/** The `package.json` script a project declares to finish preparing a worktree. */
const SETUP_SCRIPT = "bkit:worktree:setup";
/**
 * Run the declared setup script in `wt` with the variables a gate there gets; 0 when the project
 * declares none, 127 when those variables cannot be loaded, so the script never starts.
 */
function runSetupScript(wt, log) {
    const read = readPackageJson(wt);
    const scripts = read.ok ? read.pkg["scripts"] : undefined;
    if (!scripts || typeof scripts !== "object")
        return 0;
    const script = scripts[SETUP_SCRIPT];
    if (typeof script !== "string" || script === "")
        return 0;
    const loaded = loadGateEnv(wt, process.env);
    if (!loaded.ok) {
        log(loaded.message);
        return 127;
    }
    return runLogged(wt, scriptCommand(SETUP_SCRIPT), log, loaded.env, null).status;
}
/** pnpm's error when it must remove `node_modules` and has no terminal to ask in. */
const PNPM_NO_TTY_PURGE = "ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY";
/**
 * Run the frozen install in `wt`; the exit status, with a spawn failure read as "could not run" and timeout as 124.
 * When pnpm stops for lack of a terminal, `wt`'s own `node_modules` is removed and the same command runs
 * once more with the same environment, within what is left of `timeoutMs`. Nothing but that folder is
 * removed, and only when it is a real folder; a link or a missing folder ends with the first status.
 */
export function install(wt, log, opts = {}) {
    const argv = installCommand({ frozen: true, preferOffline: opts.preferOffline });
    const limit = opts.timeoutMs !== undefined && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0
        ? opts.timeoutMs
        : null;
    const deadline = limit === null ? null : Date.now() + limit;
    const run = (env, ms) => runLogged(wt, argv, log, env, ms);
    const env = opts.env ?? process.env;
    const first = run(env, limit);
    if (first.status === 0 || !first.output.includes(PNPM_NO_TTY_PURGE))
        return first.status;
    const modules = path.join(wt, "node_modules");
    try {
        const stat = fs.lstatSync(modules, { throwIfNoEntry: false });
        if (!stat?.isDirectory()) {
            let why = "does not exist";
            if (stat)
                why = stat.isSymbolicLink() ? "is a link" : "is not a folder";
            log(`install not repeated: ${modules} ${why}`);
            return first.status;
        }
        log("rebuilding node_modules: pnpm has to remove and reinstall it and had no terminal to confirm that in, so bkit removes it and runs the install once more");
        fs.rmSync(modules, { recursive: true, force: true });
    }
    catch (err) {
        log(`install not repeated: could not remove ${modules} (${err.message})`);
        return first.status;
    }
    const left = deadline === null ? null : deadline - Date.now();
    if (left !== null && left <= 0)
        return 124;
    return run(env, left).status;
}
// ---------------------------------------------------------------------------
// Branch cleanup
// ---------------------------------------------------------------------------
/**
 * Preserve NUL-delimited paths and the status columns that runGit trims.
 * `literal` reads every pathspec as a file name, so a path starting with `:` is not pattern magic.
 */
function cleanupRead(root, args, literal = false) {
    const result = spawnSync("git", literal ? ["--literal-pathspecs", ...args] : args, {
        cwd: root,
        encoding: "utf-8",
        env: gitEnv(),
        maxBuffer: 1 << 26,
    });
    return {
        ok: !result.error && result.status === 0,
        stdout: result.stdout ?? "",
        stderr: result.error?.message ?? result.stderr ?? "",
    };
}
function treeEntry(root, rev, file) {
    const result = cleanupRead(root, ["ls-tree", "-z", rev, "--", file], true);
    if (!result.ok)
        throw new Error(`cannot inspect ${rev}:${file}: ${result.stderr}`);
    return result.stdout === "" ? null : result.stdout.slice(0, result.stdout.indexOf("\t"));
}
function committedLines(root, rev, file) {
    if (treeEntry(root, rev, file) === null)
        return [];
    const result = cleanupRead(root, ["show", `${rev}:${file}`]);
    if (!result.ok)
        throw new Error(`cannot read ${rev}:${file}: ${result.stderr}`);
    return result.stdout.split("\n").filter(Boolean);
}
/** True when some `target` commit since the merge base holds the branch's tree entry for the file. */
function devHeldEntry(root, base, file, entry, target) {
    const log = cleanupRead(root, ["rev-list", "--full-history", `${base}..${target}`, "--", file], true);
    if (!log.ok)
        throw new Error(`cannot inspect ${base}..${target} for ${file}: ${log.stderr}`);
    return log.stdout
        .split("\n")
        .filter(Boolean)
        .some((commit) => treeEntry(root, commit, file) === entry);
}
/**
 * Files the branch changed whose content `target` does not hold, including deletions
 * and tree-entry mode/type. Throws when the comparison cannot be made.
 */
function unlandedFiles(root, branch, target) {
    const base = git(root, ["merge-base", target, branch]);
    if (base === null)
        throw new Error(`${branch}: no common history with ${target}`);
    const changed = cleanupRead(root, ["diff", "--name-only", "-z", "--no-renames", base, branch]);
    if (!changed.ok)
        throw new Error(`cannot inspect ${branch}: ${changed.stderr}`);
    return changed.stdout
        .split("\0")
        .filter((file) => file !== "" && file !== "docs/roadmap.md")
        .filter((file) => {
        const feature = treeEntry(root, branch, file);
        const dev = treeEntry(root, target, file);
        if (feature === dev)
            return false;
        if (devHeldEntry(root, base, file, feature, target))
            return false;
        if (feature === null ||
            dev === null ||
            !file.endsWith(".jsonl") ||
            !/^100(?:644|755) blob /.test(feature) ||
            feature.split(" ").slice(0, 2).join(" ") !== dev.split(" ").slice(0, 2).join(" "))
            return true;
        const before = new Set(committedLines(root, base, file));
        const onDev = new Set(committedLines(root, target, file));
        return committedLines(root, branch, file).some((line) => !before.has(line) && !onDev.has(line));
    });
}
/** Branch changes absent from origin/dev, including deletions and tree-entry mode/type. */
export function notOnDev(root, branch) {
    try {
        return unlandedFiles(root, branch, ORIGIN_DEV);
    }
    catch (error) {
        return [error.message];
    }
}
/**
 * Branch changes absent from both origin/dev and local dev, so work squash-landed on
 * local dev and not yet pushed counts as landed. A file is landed when either branch
 * holds its content; any comparison that cannot be made keeps every file unlanded.
 */
function notLanded(root, branch) {
    try {
        const remote = unlandedFiles(root, branch, ORIGIN_DEV);
        if (remote.length === 0)
            return remote;
        if (git(root, ["rev-parse", "--verify", "--quiet", `${LOCAL_DEV}^{commit}`]) === null)
            return remote;
        const local = new Set(unlandedFiles(root, branch, LOCAL_DEV));
        return remote.filter((file) => local.has(file));
    }
    catch (error) {
        return [error.message];
    }
}
/** Uncommitted files whose index or working contents are not already safely on dev. */
function dirtyWork(root, wt, landed) {
    const status = cleanupRead(wt, [
        "status",
        "--porcelain=v1",
        "-z",
        "--untracked-files=all",
        "--",
        ".",
        ...copyExcludes(wt),
    ]);
    if (!status.ok)
        return [`cannot inspect dirty work: ${status.stderr}`];
    const entries = status.stdout.split("\0").filter(Boolean);
    const paths = [];
    const staged = new Set();
    for (let i = 0; i < entries.length; i++) {
        const row = entries[i];
        const changed = [row.slice(3)];
        if (/[RC]/.test(row.slice(0, 2)))
            changed.push(entries[++i]);
        paths.push(...changed);
        if (row[0] !== " " && row[0] !== "?") {
            for (const file of changed)
                staged.add(file);
        }
    }
    if (!landed)
        return paths;
    return paths.filter((file) => {
        try {
            if (staged.has(file) &&
                !cleanupRead(wt, ["diff", "--cached", "--quiet", ORIGIN_DEV, "--", file], true).ok)
                return true;
            const entry = treeEntry(root, ORIGIN_DEV, file);
            const full = path.join(wt, file);
            const stat = fs.lstatSync(full, { throwIfNoEntry: false });
            if (stat === undefined)
                return entry !== null;
            if (entry === null || (!stat.isFile() && !stat.isSymbolicLink()))
                return true;
            const mode = stat.isSymbolicLink()
                ? "120000"
                : (stat.mode & 0o111) !== 0
                    ? "100755"
                    : "100644";
            if (!entry.startsWith(`${mode} blob `))
                return true;
            const bytes = stat.isSymbolicLink()
                ? Buffer.from(fs.readlinkSync(full))
                : fs.readFileSync(full);
            const hash = spawnSync("git", ["hash-object", "--stdin"], {
                cwd: root,
                input: bytes,
                encoding: "utf-8",
                env: gitEnv(),
            });
            if (hash.status !== 0)
                return true;
            if (entry.endsWith(` ${hash.stdout.trim()}`))
                return false;
            if (!file.endsWith(".jsonl"))
                return true;
            const onDev = new Set(committedLines(root, ORIGIN_DEV, file));
            return bytes
                .toString("utf-8")
                .split("\n")
                .filter(Boolean)
                .some((line) => !onDev.has(line));
        }
        catch {
            return true;
        }
    });
}
/**
 * True when nothing is staged in `wt` and its only change is `engine-call` rows the
 * dispatch seam appended after the last commit to the run's own status file (the
 * `docs/plans/{YYYYMM}/logs/{fid}/status.jsonl` `dirty` lists, any month), such as the
 * row each `worktrees remove` call writes there. Appended `friction` rows are not set
 * aside: removal deletes the worktree, so they would be lost.
 */
function onlyJournalRows(wt, fid, dirty) {
    const statusRel = dirty.find((file) => {
        const [docs, plans, month, logs, owner, name, ...rest] = file.split("/");
        return (docs === "docs" &&
            plans === "plans" &&
            /^[0-9]{6}$/.test(month ?? "") &&
            logs === "logs" &&
            owner === fid &&
            name === "status.jsonl" &&
            rest.length === 0);
    });
    if (statusRel === undefined || !cleanupRead(wt, ["diff", "--cached", "--quiet"]).ok)
        return false;
    const statusFile = path.join(wt, statusRel);
    const journal = journalRowsAppended(wt, statusFile);
    return journal !== null && journal.size === 1 && journal.has(path.relative(wt, statusFile));
}
/** The checkout that has `branch` checked out, or null, also when git cannot list them. */
export function branchTree(root, branch) {
    for (const block of (git(root, ["worktree", "list", "--porcelain"]) ?? "").split("\n\n")) {
        const lines = block.split("\n");
        if (lines.includes(`branch refs/heads/${branch}`))
            return lines.find((l) => l.startsWith("worktree "))?.slice("worktree ".length) ?? null;
    }
    return null;
}
/** The worktree (main checkout included) with `branch` checked out, else null. */
export function worktreeHolding(root, branch) {
    const result = cleanupRead(root, ["worktree", "list", "--porcelain"]);
    if (!result.ok)
        throw new CommandError(EXIT_REMOVE, `cannot inspect worktrees holding ${branch}: ${result.stderr}`);
    const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
    return parseWorktreeHolding(result.stdout, branch, rootCommon ?? undefined, {
        includeMain: true,
    });
}
/**
 * Delete the proved local tip atomically, then the proved remote tip. A worktree
 * still holding the branch blocks both. The remote delete carries a lease on its
 * proved tip, so origin refuses it when someone pushed after the proof.
 */
function deleteBranch(root, branch, log, expected, remoteExpected) {
    const holder = worktreeHolding(root, branch);
    if (holder !== null) {
        log(`${branch} is checked out in ${holder} (not a workflow worktree) — local and remote branch left in place`);
        return { branchDeleted: false, remoteDeleted: false, branchBlockedBy: holder };
    }
    const del = runGit(root, ["update-ref", "-d", `refs/heads/${branch}`, expected]);
    if (!del.ok)
        log(`local ${branch} changed after its cleanup proof — preserved: ${del.stderr}`);
    let remoteDeleted = false;
    if (del.ok && remoteExpected !== null) {
        const ref = `refs/heads/${branch}`;
        const remote = runGit(root, [
            "push",
            `--force-with-lease=${ref}:${remoteExpected}`,
            "origin",
            `:${ref}`,
        ]);
        remoteDeleted = remote.ok;
        if (!remote.ok)
            log(`remote origin/${branch} not deleted — preserved: ${remote.stderr}`);
    }
    return {
        branchDeleted: del.ok,
        remoteDeleted,
        branchBlockedBy: del.ok ? null : "changed-after-proof",
    };
}
/**
 * Remove `.worktrees/{fid}` when a workflow created it (the ownership marker),
 * preserve unlanded or dirty work, then delete the proved local and remote branch
 * tips unless another worktree holds the branch. Throws EXIT_REMOVE
 * when `git worktree remove` fails.
 */
export function removeWorktree(cwd, fid, branch, log, options = {}) {
    if (branch !== undefined && isSharedBranch(branch)) {
        throw new CommandError(EXIT.USAGE, `refusing to delete branch ${branch}`);
    }
    const root = repoRoot(cwd);
    const wt = worktreeDir(root, fid);
    const marker = ownershipMarker(root, fid);
    let expected = null;
    let remoteExpected = null;
    const result = (removed, reason, removeBranch = false) => {
        const cleanup = branch === undefined || !removeBranch || expected === null
            ? null
            : deleteBranch(root, branch, log, expected, remoteExpected);
        return {
            removed,
            reason,
            worktreePath: wt,
            repoRoot: root,
            branchDeleted: cleanup?.branchDeleted ?? (branch === undefined ? null : false),
            remoteDeleted: cleanup?.remoteDeleted ?? (branch === undefined ? null : false),
            branchBlockedBy: cleanup?.branchBlockedBy ?? (branch === undefined ? null : worktreeHolding(root, branch)),
        };
    };
    if (fs.existsSync(wt) && !fs.existsSync(marker)) {
        log(`${wt} exists but has no ownership marker (${marker}) — not ours, left in place`);
        if (branch !== undefined)
            log(`${branch} is checked out in ${worktreeHolding(root, branch) ?? wt} — local and remote branch left in place`);
        return result(false, "not-owned");
    }
    if (branch !== undefined) {
        const holder = worktreeHolding(root, branch);
        if (holder !== null && real(holder) !== real(wt)) {
            log(`${branch} is checked out in ${holder} — local and remote branch left in place`);
            return result(false, fs.existsSync(wt) ? "held-elsewhere" : "absent");
        }
        try {
            fetchBranch(root, DEV);
            expected = git(root, ["rev-parse", "--verify", "--quiet", `refs/heads/${branch}^{commit}`]);
            if (expected === null) {
                log(`cannot read local ${branch}; cleanup evidence unavailable — preserved`);
                return result(false, "unavailable");
            }
            const missing = notLanded(root, expected);
            if (missing.length > 0) {
                log(`${branch} carries work neither ${ORIGIN_DEV} nor local ${DEV} holds — preserved: ${missing.join(", ")}`);
                return result(false, "not-landed");
            }
            const remote = remoteHas(root, branch);
            if (remote === "error") {
                log(`cannot read remote origin/${branch}; cleanup evidence unavailable — preserved`);
                return result(false, "unavailable");
            }
            if (remote === "yes") {
                fetchBranch(root, branch);
                const remoteMissing = notLanded(root, `refs/remotes/origin/${branch}`);
                if (remoteMissing.length > 0) {
                    log(`remote origin/${branch} holds unlanded work — local worktree and remote branch preserved: ${remoteMissing.join(", ")}`);
                    return result(false, "remote-not-landed");
                }
                remoteExpected = git(root, [
                    "rev-parse",
                    "--verify",
                    "--quiet",
                    `refs/remotes/origin/${branch}^{commit}`,
                ]);
            }
        }
        catch (error) {
            log(`cleanup evidence unavailable — preserved: ${error.message}`);
            return result(false, "unavailable");
        }
    }
    if (fs.existsSync(wt)) {
        const dirty = dirtyWork(root, wt, options.landed === true);
        if (dirty.length > 0 && !onlyJournalRows(wt, fid, dirty)) {
            log(`${wt} holds uncommitted work — preserved: ${dirty.join(", ")}`);
            return result(false, "uncommitted");
        }
    }
    if (!fs.existsSync(wt)) {
        runGit(root, ["worktree", "prune"]);
        return result(false, "absent", true);
    }
    const inside = !path.relative(real(wt), real(cwd)).startsWith("..");
    const res = runGit(root, ["worktree", "remove", "--force", wt]);
    if (!res.ok)
        throw new CommandError(EXIT_REMOVE, `git worktree remove failed: ${res.stderr}`);
    runGit(root, ["worktree", "prune"]);
    fs.rmSync(marker, { force: true });
    if (inside)
        log(`the working directory was inside ${wt} — cd to ${root}`);
    return result(true, null, true);
}
// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------
/**
 * The warning ship prints when the branch it ships names neither the FID nor the
 * issue (case-insensitive); null when it names one. A hand-made branch still ships.
 */
export function shipBranchWarning(branch, fid, issue) {
    const b = branch.toLowerCase();
    const id = (issue ?? "").replace(/^#/, "").toLowerCase();
    if (b.includes(fid.toLowerCase()) || (id !== "" && b.includes(id)))
        return null;
    return `[bkit-ship] WARNING branch ${branch} not named for ${fid} — shipping it as named`;
}
export const worktreesCommand = {
    noun: "worktrees",
    summary: "Set up and remove the per-feature worktrees under .worktrees/.",
    verbs: {
        "serena-check": {
            summary: "Check target project switching restrictions without activating Serena.",
            use: "workflow",
            flags: [
                { name: "target", type: "string", required: true, help: "absolute target checkout path" },
            ],
            output: {
                canSwitch: "whether the target permits a return switch; host isolation still required",
                reason: "eligibility or scoped-search fallback explanation",
                searchRoot: "absolute text search root",
            },
            run(ctx) {
                ctx.emit(serenaWorktreeCheck(String(ctx.flags.target), ctx.cwd));
                return EXIT.OK;
            },
        },
        setup: {
            summary: "Create, resume or adopt the feature's worktree (Step 2 — Worktree Setup).",
            use: "workflow",
            flags: [
                WORKFLOW_FLAG,
                FID_FLAG,
                { name: "month", type: "string", required: true, help: "month bucket, YYYYMM" },
                {
                    name: "worktrees",
                    type: "boolean",
                    help: "this runtime mints worktrees (runtimeWorktrees=true); absent = adopt the current branch in place",
                },
                {
                    name: "detect",
                    type: "boolean",
                    help: "detect runtimeWorktrees here (`bkit runtime detect`) instead of passing --worktrees",
                },
                {
                    name: "branch",
                    type: "string",
                    help: "ship or debug: an existing branch the session prompt names; debug refuses a conflicting checkout",
                },
                {
                    name: "issue",
                    type: "string",
                    help: "ship only: the issue id; a branch naming it (or the FID) prints no branchWarning",
                },
            ],
            output: {
                worktreePath: "directory the workflow must cd into",
                repoRoot: "the main checkout",
                branch: "branch checked out at worktreePath",
                mode: "created | resumed | adopted",
                branchWarning: "ship: the warning printed when the branch names neither the FID nor --issue, else null",
                owned: "the .worktree-owned marker is present (a workflow created this worktree)",
                rebaseConflict: "a resume rebase onto baseRef stopped on a conflict and is left in progress",
                sentinel: "the .rebase-failed sentinel written on a failed rebase, else null",
                logDir: "docs/plans/{month}/logs/{fid} under worktreePath (created)",
                baseRef: "dev when local dev is a fast-forward of origin/dev (unpushed commits), else origin/dev",
                baseSha: "git merge-base baseRef HEAD at worktreePath, or null",
                carriedSha: "resume: the commit holding the earlier run's remaining record and untracked .gitignore files needed to keep existing files ignored, or null",
                carriedDropped: "resume: untracked feature logs dropped after set-aside because baseRef already holds them. Differing copies and symbolic links are saved under dropped-logs/ in the feature's outbox",
                carriedAside: "resume: paths saved in asidePatch, including any whose cleanup stopped partway. Empty when there is no recovery patch to report",
                asidePatch: "resume: the verified patch at .git/bkit-outbox/{fid}/set-aside/{time}/leftovers.patch, also reported when cleanup stops with exit 9, or null. Its header gives the base commit and recovery commands",
                copied: "worktree copy entries copied from the main checkout",
                copyMissing: "worktree copy entries absent from the main checkout",
                bkitEnv: "bkit's own .bkit/.env: linked to the main checkout's copy, or copied where a symlink is refused (a copy bkit made is refreshed on the next setup); unchanged when already linked, differs when a differing file was left to read, none when the main checkout holds none, failed when neither the link nor the copy could be written, null in adopt mode",
                direnvAllowed: "direnv allow ran on the worktree's .envrc (present and identical to the main checkout's)",
                installed: "dependencies were installed",
                hooksMissing: "adopt mode: the hooks directory core.hooksPath names (for example .husky/_), as configured, when the directory it resolves to does not exist, so no git hook runs there; absent when set up or unset",
                startSha: "in place on dev (debug): HEAD when the run started, recorded in the shared-checkout record; absent otherwise",
                aheadAtStart: "in place on dev (debug): commits local dev held beyond origin/dev when the run started; absent otherwise",
            },
            exitCodes: {
                [EXIT_REBASE_CONFLICT]: "resume rebase stopped on a conflict, left in progress — run `bkit branches rebase`, then re-run setup; on its failure, Failure Path",
                [EXIT_FETCH]: "could not fetch from origin",
                [EXIT_INSTALL]: "dependency install, or the project's bkit:worktree:setup script, failed (a failing script does not stop debug, or a build resumed in its worktree)",
                [EXIT_INSTALL_COULD_NOT_RUN]: "the package manager or the setup script could not run (exit 126 / 127), or the script's .envrc variables could not be loaded",
                [EXIT_REFUSED]: "refused: main as the working branch, dev with uncommitted changes (design / plan / build), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (bring local dev level with origin/dev by hand, then re-run)",
                [EXIT_WORKTREE_ADD]: "git worktree add failed",
                [EXIT_REBASE_NOT_STARTED]: "resume rebase could not start, even after committing what an earlier run left (e.g. a commit hook refused that commit)",
                [EXIT_NOT_A_WORKTREE]: ".worktrees/{fid} exists but is not a registered git worktree",
                [EXIT_SHARED_BUSY]: "in place on dev: another feature's run holds this checkout (its shared-checkout record has a live workflow lock); nothing written",
                [EXIT_DISK_FULL]: "free disk under bkit.workflows.worktrees.minFreeGb even after your max cleanup steps (`bkit disk prune`); nothing created",
            },
            run: async (ctx) => {
                const f = ctx.flags;
                const workflow = String(f.workflow);
                if (!WORKFLOWS.includes(workflow)) {
                    throw new CommandError(EXIT.USAGE, `--workflow must be ${WORKFLOWS.join("|")}`);
                }
                const fid = fidOf(f.fid);
                const month = String(f.month);
                if (!/^[0-9]{6}$/.test(month))
                    throw new CommandError(EXIT.USAGE, "--month must be YYYYMM");
                const named = f.branch === undefined ? undefined : String(f.branch);
                if (named !== undefined && workflow !== "ship" && workflow !== "debug") {
                    throw new CommandError(EXIT.USAGE, "--branch is ship or debug only");
                }
                if (f.issue !== undefined && workflow !== "ship") {
                    throw new CommandError(EXIT.USAGE, "--issue is ship only");
                }
                if (named !== undefined && !runGit(ctx.cwd, ["check-ref-format", "--branch", named]).ok) {
                    throw new CommandError(EXIT.USAGE, `--branch "${named}" is not a valid branch name`);
                }
                const root = repoRoot(ctx.cwd);
                const config = readBkitConfig(root);
                const session = git(ctx.cwd, ["branch", "--show-current"]) ?? "";
                if (workflow === "debug" && session === "") {
                    throw new CommandError(EXIT_REFUSED, "detached HEAD — check out a branch before debugging");
                }
                const target = workflow === "ship"
                    ? shipBranch(root, fid, named, session)
                    : workflow === "debug" && named
                        ? named
                        : `feat/${fid}`;
                if (isSharedBranch(target) && !(workflow === "debug" && target === DEV)) {
                    throw new CommandError(EXIT_REFUSED, workflow === "ship"
                        ? `refusing to ship ${target}: /bkit-ship ships a feature branch into ${DEV} only; it never opens a PR from ${DEV} into ${MAIN} or merges into ${MAIN}, releases stay manual. Name the feature branch to ship.`
                        : `refusing to ship ${target} as a feature branch`);
                }
                if (workflow === "ship" && git(root, ["remote", "get-url", "origin"]) !== null) {
                    fetchBranch(root, DEV);
                    const remote = remoteHas(root, target);
                    if (remote === "error")
                        throw new CommandError(EXIT_FETCH, `cannot fetch origin ${target}: remote branch evidence unavailable`);
                    if (remote === "yes") {
                        fetchBranch(root, target);
                        assertShipEligible(root, `refs/remotes/origin/${target}`);
                    }
                    if (hasLocal(root, target))
                        assertShipEligible(root, `refs/heads/${target}`);
                }
                if (workflow === "debug" &&
                    named &&
                    !hasLocal(root, target) &&
                    !runGit(root, ["show-ref", "--verify", "--quiet", `refs/remotes/origin/${target}`]).ok) {
                    throw new CommandError(EXIT_REFUSED, `${target} does not exist — debug adopts an existing branch`);
                }
                // Every workflow mints only when the session is not already on the target
                // branch: that branch cannot be checked out in two places, so setup adopts
                // the session's own checkout (a host may have made it).
                if (f.worktrees === true && f.detect === true)
                    throw new CommandError(EXIT.USAGE, "give --worktrees or --detect, not both");
                const worktrees = f.detect === true
                    ? detect(ctx.cwd, root, ctx.log).runtimeWorktrees
                    : f.worktrees === true;
                const candidateDetached = worktrees &&
                    (workflow === "design" || workflow === "plan" || workflow === "build") &&
                    inLinkedWorktree(ctx.cwd) &&
                    session === "";
                const checkout = candidateDetached ? sessionCheckout(ctx.cwd) : "";
                const relToWorktrees = candidateDetached
                    ? path.relative(real(path.join(root, ".worktrees")), real(checkout))
                    : "";
                const outsideWorktrees = relToWorktrees === ".." ||
                    relToWorktrees.startsWith(`..${path.sep}`) ||
                    path.isAbsolute(relToWorktrees);
                const detachedLinked = candidateDetached && outsideWorktrees && !rebaseInProgress(checkout);
                let adoptDetached = false;
                if (detachedLinked) {
                    runGit(root, ["worktree", "prune"]);
                    if (worktreeHolding(root, target) === null) {
                        const dirty = runGit(checkout, ["status", "--porcelain"]);
                        if (!dirty.ok || dirty.stdout.trim() !== "") {
                            throw new CommandError(EXIT_REFUSED, "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first");
                        }
                        adoptDetached = true;
                    }
                }
                const mint = worktrees && session !== target && !adoptDetached;
                if (worktrees &&
                    session === target &&
                    (workflow === "plan" || workflow === "design" || workflow === "build") &&
                    !inLinkedWorktree(ctx.cwd)) {
                    throw new CommandError(EXIT_REFUSED, `refusing to run ${workflow} in place in the main checkout on ${target}: its abort and pause handover commits every uncommitted file there. Switch the main checkout off ${target}, or run from the feature's worktree.`);
                }
                let wtDir = worktreeDir(root, fid);
                let mode = "adopted";
                if (mint) {
                    const full = await ensureDiskSpace({
                        cwd: root,
                        minFreeGb: config.diskMinFreeGb,
                        log: ctx.log,
                    });
                    if (full !== null)
                        throw new CommandError(EXIT_DISK_FULL, full);
                    runGit(root, ["worktree", "prune"]);
                    wtDir = resolveFeatureWorktree(root, fid, target);
                    if (fs.existsSync(wtDir)) {
                        // A plain directory there would resolve to the main checkout's repo,
                        // and the rebase below would rewrite the main checkout's branch.
                        const gitDir = git(wtDir, ["rev-parse", "--path-format=absolute", "--git-dir"]);
                        const common = git(wtDir, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
                        const rootCommon = git(root, [
                            "rev-parse",
                            "--path-format=absolute",
                            "--git-common-dir",
                        ]);
                        if (fs.lstatSync(wtDir).isSymbolicLink() ||
                            real(git(wtDir, ["rev-parse", "--show-toplevel"]) ?? "") !== real(wtDir) ||
                            !gitDir ||
                            !common ||
                            !rootCommon ||
                            real(gitDir) === real(common) ||
                            real(common) !== real(rootCommon)) {
                            throw new CommandError(EXIT_NOT_A_WORKTREE, `${wtDir} is not a registered git worktree`);
                        }
                        if (workflow === "debug" &&
                            named &&
                            git(wtDir, ["branch", "--show-current"]) !== target) {
                            throw new CommandError(EXIT_REFUSED, `${wtDir} is on another branch; requested ${target} — leave its work intact and use the matching checkout`);
                        }
                        mode = "resumed";
                    }
                    else if (workflow !== "debug" || session !== target) {
                        // Debug adopts an existing feat/{fid}; it never mints a branch of its own.
                        if (addWorktree(root, wtDir, target, workflow !== "debug", workflow, ctx.log))
                            mode = "created";
                    }
                }
                // Adopted on the target branch: the session's own checkout, which is a linked
                // worktree when a host made one; otherwise the main checkout.
                const adoptRoot = mode === "adopted" && (session === target || adoptDetached)
                    ? sessionCheckout(ctx.cwd)
                    : root;
                const wt = mode === "adopted" ? adoptRoot : wtDir;
                const logDir = logDirOf(wt, month, fid);
                const marker = ownershipMarker(root, fid);
                if (mode === "adopted") {
                    if (adoptDetached) {
                        let swArgs;
                        let candidateRef;
                        if (hasLocal(root, target)) {
                            swArgs = ["switch", target];
                            candidateRef = `refs/heads/${target}`;
                        }
                        else if (git(root, ["remote", "get-url", "origin"]) !== null) {
                            const remote = remoteHas(root, target);
                            if (remote === "error") {
                                throw new CommandError(EXIT_FETCH, `could not ask origin whether ${target} exists`);
                            }
                            if (remote === "yes") {
                                fetchBranch(root, target);
                                swArgs = ["switch", "--track", "-c", target, `origin/${target}`];
                                candidateRef = `refs/remotes/origin/${target}`;
                            }
                            else {
                                swArgs = ["switch", "-c", target];
                                candidateRef = "HEAD";
                            }
                        }
                        else {
                            swArgs = ["switch", "-c", target];
                            candidateRef = "HEAD";
                        }
                        if (DOCS_ONLY_WORKFLOWS.includes(workflow) &&
                            git(adoptRoot, ["rev-parse", "-q", "--verify", `refs/remotes/${ORIGIN_DEV}`]) !== null) {
                            const inherited = inheritedDevCommits(adoptRoot, candidateRef);
                            if (inherited.length > 0) {
                                throw new CommandError(EXIT_REFUSED, inheritedDevRefusal(adoptRoot, target, workflow, inherited.length));
                            }
                        }
                        const sw = runGit(adoptRoot, swArgs);
                        if (!sw.ok) {
                            const hint = isReadOnlyGitError(sw.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
                            throw new CommandError(EXIT_REFUSED, `adopt mode: cannot switch detached-HEAD linked worktree to ${target} (${sw.stderr})${hint}`);
                        }
                    }
                    if (workflow === "debug" &&
                        named &&
                        git(adoptRoot, ["branch", "--show-current"]) !== target) {
                        throw new CommandError(EXIT_REFUSED, `adopt mode: checkout does not hold requested ${target}; use its existing checkout or enable worktrees`);
                    }
                    const checkedOut = git(adoptRoot, ["branch", "--show-current"]);
                    // Design, plan and build leave a clean dev for the feature branch.
                    const leavesDev = checkedOut === DEV && workflow !== "ship" && workflow !== "debug";
                    if (leavesDev) {
                        const holder = listRecords(adoptRoot).find((other) => other.fid !== fid && holdsCheckout(root, other.fid));
                        if (holder)
                            throw sharedBusy(holder.fid);
                        // `--no-renames` keeps each NUL-separated entry to one status and one file name.
                        const dirty = cleanupRead(adoptRoot, [
                            "status",
                            "--porcelain",
                            "-z",
                            "--no-renames",
                            "--untracked-files=all",
                        ]);
                        // bkit's own first step writes the comment body file and, on a failure, the friction ledger.
                        const blocking = dirty.stdout
                            .split("\0")
                            .filter((entry) => entry !== "" &&
                            entry !== `?? ${APPEND_LEDGERS.friction.file}` &&
                            !/^\?\? tmp\/bkit-comment-[^/]*\.md$/.test(entry));
                        if (!dirty.ok || blocking.length > 0) {
                            throw new CommandError(EXIT_REFUSED, dirty.ok
                                ? `adopt mode: ${DEV} has uncommitted changes — commit, stash, or discard them first:\n${blocking.join("\n")}`
                                : `adopt mode: cannot read the status of ${DEV}: ${dirty.stderr}`);
                        }
                    }
                    if (leavesDev || (workflow === "ship" && checkedOut !== target)) {
                        let from = `refs/remotes/origin/${target}`;
                        if (leavesDev && !hasLocal(root, target)) {
                            const remote = remoteHas(root, target);
                            if (remote === "error") {
                                throw new CommandError(EXIT_FETCH, `could not ask origin whether ${target} exists`);
                            }
                            if (remote === "yes")
                                fetchBranch(root, target);
                            else {
                                fetchBranch(root, DEV);
                                from = worktreeBase(adoptRoot, workflow, ctx.log);
                            }
                        }
                        const sw = runGit(adoptRoot, hasLocal(root, target)
                            ? ["switch", target]
                            : ["switch", "--no-track", "-c", target, from]);
                        if (!sw.ok) {
                            if (workflow === "ship" &&
                                !hasLocal(root, target) &&
                                remoteHas(root, target) !== "yes") {
                                throw new CommandError(EXIT_REFUSED, `${target} does not exist — name the feature branch to ship`);
                            }
                            throw new CommandError(EXIT_REFUSED, `adopt mode: cannot switch to ${target} — commit or stash local changes, then re-run (${sw.stderr})`);
                        }
                    }
                    const here = git(adoptRoot, ["branch", "--show-current"]) ?? "";
                    // Debug may work in place on dev (its shared-checkout path); nothing works in place on main.
                    if (here === "" || here === MAIN || (here === DEV && workflow !== "debug")) {
                        throw new CommandError(EXIT_REFUSED, here === ""
                            ? "adopt mode: detached HEAD — check out the feature branch"
                            : `adopt mode: current branch is ${here} — refusing to work in place on ${here}`);
                    }
                }
                // An in-place run on a shared branch records what was dirty before it, so its
                // commits and push take only its own work.
                const shared = mode === "adopted" && isSharedBranch(git(adoptRoot, ["branch", "--show-current"]) ?? "")
                    ? openSharedRecord(root, adoptRoot, fid, workflow, logDir)
                    : undefined;
                let rebaseConflict = false;
                let sentinel = null;
                let carried = null;
                const sentinelPath = path.join(logDir, ".rebase-failed");
                // A docs-only branch cannot land while it carries unpushed dev work: refuse
                // now, not after the whole phase. Checked before the resume rebase, which
                // replays such commits under new SHAs this commit-by-commit check no longer
                // knows; the close itself names them then.
                if (DOCS_ONLY_WORKFLOWS.includes(workflow)) {
                    const adoptedBranch = mode === "adopted" ? (git(adoptRoot, ["branch", "--show-current"]) ?? "") : target;
                    const checkable = mode !== "adopted" ||
                        (adoptedBranch !== "" &&
                            git(adoptRoot, ["rev-parse", "-q", "--verify", `refs/remotes/${ORIGIN_DEV}`]) !==
                                null);
                    // Qualified, so a branch named like a path (docs) or an option (--output=x) is read as the branch.
                    const inherited = checkable
                        ? inheritedDevCommits(adoptRoot, `refs/heads/${adoptedBranch}`)
                        : [];
                    if (inherited.length > 0) {
                        throw new CommandError(EXIT_REFUSED, inheritedDevRefusal(adoptRoot, adoptedBranch, workflow, inherited.length));
                    }
                }
                if (mode === "resumed" && workflow !== "ship") {
                    // Cleared before every attempt: a sentinel left by an earlier run would
                    // send this one to the Failure Path after a clean rebase.
                    fs.rmSync(sentinelPath, { force: true });
                    let failure;
                    if (rebaseInProgress(wt)) {
                        failure = {
                            conflict: true,
                            detail: "a rebase is already in progress",
                            onto: worktreeBase(wt, workflow),
                        };
                    }
                    else if (workflow === "debug") {
                        ctx.log("debug resume: preserving branch history for CI evidence; no rebase");
                    }
                    else {
                        fetchBranch(wt, DEV);
                        const onto = worktreeBase(wt, workflow, ctx.log);
                        const statusFile = path.join(logDir, "status.jsonl");
                        carried = carryLeftovers(wt, { fid, onto, statusFile }, ctx.log);
                        // Untracked leftovers alone won't block a rebase after a set-aside failure.
                        if (carried?.error !== undefined) {
                            failure = { conflict: false, detail: carried.error, onto };
                        }
                    }
                    if (!failure && !rebaseInProgress(wt) && workflow !== "debug") {
                        const onto = worktreeBase(wt, workflow, ctx.log);
                        const statusFile = path.join(logDir, "status.jsonl");
                        // Journal rows a hook appended after the carry commit go aside by hand and
                        // back after the rebase, never through `--autostash`: a dev that appended to
                        // the same file makes the autostash pop conflict, and git still exits 0.
                        const journal = hasLeftovers(wt, true) ? journalRowsAppended(wt, statusFile) : null;
                        for (const [rel, a] of journal ?? [])
                            fs.writeFileSync(path.join(wt, rel), a.committed);
                        // A tracked copy entry setup copied over (a committed placeholder `.env`) is
                        // never committed, so the rebase sets it aside and puts it back. Only when
                        // nothing else is left: a refused carry commit still stops the rebase.
                        const aside = hasLeftovers(wt, true) ? [] : ["--autostash"];
                        const before = git(wt, ["rev-parse", "HEAD"]);
                        const rb = runGit(wt, ["rebase", "--rebase-merges", ...aside, onto]);
                        const unput = journal === null ? "" : putJournalRowsBack(wt, journal);
                        // The rebase replays the carry commit on top: report the replayed one.
                        if (rb.ok && carried?.sha)
                            carried.sha = git(wt, ["rev-parse", "HEAD"]);
                        if (rb.ok)
                            recordRebase(path.join(logDir, "status.jsonl"), before, git(wt, ["rev-parse", "HEAD"]));
                        if (!rb.ok) {
                            failure = {
                                conflict: rebaseInProgress(wt),
                                detail: [rb.stdout, rb.stderr, unput].filter(Boolean).join("\n"),
                                onto,
                            };
                        }
                    }
                    if (failure) {
                        const note = `[bkit-worktrees] ${new Date().toISOString()} rebase onto ${failure.onto} stopped\n${failure.detail}\n`;
                        const held = rebaseInProgress(wt) ? rebaseNoteFile(wt) : null;
                        if (held !== null)
                            fs.appendFileSync(held, note);
                        else {
                            fs.mkdirSync(logDir, { recursive: true });
                            fs.appendFileSync(path.join(logDir, "rebase-resolve-log.md"), note);
                        }
                        fs.mkdirSync(path.dirname(sentinelPath), { recursive: true });
                        fs.writeFileSync(sentinelPath, "");
                        ctx.log(`rebase onto ${failure.onto} failed in ${wt}: ${failure.detail.split("\n")[0]}`);
                        rebaseConflict = failure.conflict;
                        sentinel = sentinelPath;
                    }
                }
                fs.mkdirSync(logDir, { recursive: true });
                if (mode === "created") {
                    fs.mkdirSync(path.dirname(marker), { recursive: true });
                    fs.writeFileSync(marker, "");
                }
                const done = sentinel === null && (mode !== "adopted" || real(wt) !== real(root));
                const { copied, copyMissing } = done
                    ? copyListed(root, wt, config.worktreeCopy, ctx.log)
                    : { copied: [], copyMissing: [] };
                const bkitEnv = done ? linkBkitEnv(root, wt, fid, ctx.log) : null;
                const direnvAllowed = done && allowDirenv(root, wt, ctx.log);
                const hasPackage = done && fs.existsSync(path.join(wt, "package.json"));
                const wantInstall = hasPackage && config.worktreeInstall;
                const installStatus = wantInstall ? install(wt, ctx.log) : 0;
                const scriptStatus = hasPackage && installStatus === 0 ? runSetupScript(wt, ctx.log) : 0;
                const baseRef = worktreeBase(wt, workflow);
                const branch = git(wt, ["branch", "--show-current"]) ?? "";
                const branchWarning = workflow === "ship"
                    ? shipBranchWarning(branch, fid, f.issue === undefined ? undefined : String(f.issue))
                    : null;
                if (branchWarning !== null)
                    ctx.log(branchWarning);
                const hooks = mode === "adopted" ? missingHooksDir(wt) : null;
                if (hooks !== null)
                    ctx.log(missingHooksLine(wt, hooks));
                ctx.emit({
                    worktreePath: wt,
                    repoRoot: root,
                    branch,
                    mode,
                    branchWarning,
                    owned: fs.existsSync(marker),
                    rebaseConflict,
                    sentinel,
                    logDir,
                    baseRef,
                    baseSha: git(wt, ["merge-base", baseRef, "HEAD"]),
                    carriedSha: carried?.sha ?? null,
                    carriedDropped: carried?.dropped ?? [],
                    carriedAside: carried?.aside ?? [],
                    asidePatch: carried?.patch ?? null,
                    copied,
                    copyMissing,
                    bkitEnv,
                    direnvAllowed,
                    installed: wantInstall && installStatus === 0,
                    ...(hooks === null ? {} : { hooksMissing: hooks.configured }),
                    ...(shared === undefined
                        ? {}
                        : { startSha: shared.startSha, aheadAtStart: shared.aheadAtStart }),
                });
                if (sentinel !== null)
                    return rebaseConflict ? EXIT_REBASE_CONFLICT : EXIT_REBASE_NOT_STARTED;
                if (COULD_NOT_RUN_EXIT_CODES.has(installStatus)) {
                    ctx.log(`the package manager could not run (exit ${installStatus}) — dependencies not installed`);
                    return EXIT_INSTALL_COULD_NOT_RUN;
                }
                if (installStatus !== 0) {
                    ctx.log(`dependency install failed (exit ${installStatus})`);
                    return EXIT_INSTALL;
                }
                if (COULD_NOT_RUN_EXIT_CODES.has(scriptStatus)) {
                    ctx.log(`${SETUP_SCRIPT} could not run (exit ${scriptStatus})`);
                    return EXIT_INSTALL_COULD_NOT_RUN;
                }
                if (scriptStatus !== 0) {
                    ctx.log(`${SETUP_SCRIPT} failed (exit ${scriptStatus})`);
                    // Debug, and a build resumed in its worktree, go on to fix what does not build.
                    const goesOn = workflow === "debug" || (workflow === "build" && mode === "resumed");
                    if (!goesOn)
                        return EXIT_INSTALL;
                }
                return EXIT.OK;
            },
        },
        remove: {
            summary: "Remove a workflow-owned worktree when its work is safely on dev; conditionally delete its local and remote branch at their proved landed tips.",
            use: "workflow",
            flags: [
                FID_FLAG,
                {
                    name: "branch",
                    type: "string",
                    help: "feature branch to delete locally and on origin only at its proved landed tips; preserve unlanded/uncertain work",
                },
            ],
            output: {
                removed: "the worktree was removed",
                reason: "why it was not removed: absent | not-owned | held-elsewhere | uncommitted | not-landed | remote-not-landed | unavailable; null when removed",
                worktreePath: "the worktree's path",
                repoRoot: "the main checkout — cd here if the shell was inside the removed worktree",
                branchDeleted: "--branch: the proved local tip was atomically deleted; false when preserved or unavailable, null without --branch",
                remoteDeleted: "--branch: the remote branch was deleted at its proved landed tip; false when absent, refused or changed, null without --branch",
                branchBlockedBy: "--branch: the worktree still holding the branch or changed-after-proof; null when none",
            },
            exitCodes: { [EXIT_REMOVE]: "git worktree remove failed" },
            run: (ctx) => {
                const branch = ctx.flags.branch === undefined ? undefined : String(ctx.flags.branch);
                ctx.emit({ ...removeWorktree(ctx.cwd, fidOf(ctx.flags.fid), branch, ctx.log) });
                return EXIT.OK;
            },
        },
    },
};
