// commands/workflow/tests-changed.ts — `bkit tests changed`: check only what a step changed.
//
// An agent step runs its gate after every change. This verb computes the files the step
// changed and hands them to the consumer's `bkit:gate:changed`, which runs the tests that
// import them, the tests that name their paths and static checks on them. Undeclared →
// the --fallback whole gate runs, exactly as before the script existed.
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { BKIT_GATE_CHANGED_SCRIPT } from "../../install/manifest.js";
import { gitReadEnv } from "../../ledgers/telemetry.js";
import { HELPER_WHO_FLAG, helperGateWho } from "./tests-jump.js";
import { CommandError, EXIT, git, OUTPUT_LIMIT, resolveActiveRun, runGit, wholeNumber, } from "../lib.js";
import { readPackageJson } from "../../shared/package-json.js";
import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
import { appendTestSpan, resolveSpanTestMs, runGateUnderLock, testsLockStatus } from "./junit.js";
import { readRecord } from "./ledgers.js";
import { branchFid, stepBase, stepRun } from "./step-base.js";
import { activeRunStart } from "./counters.js";
import { readRuns } from "./status.js";
/** Default slop base from the active run, only while its start commit is an ancestor. */
export function runStartSlopEnv(top, run) {
    if (process.env.SLOP_BASE_REF || run === undefined)
        return {};
    if (!fs.existsSync(run.file))
        return {};
    const latest = readRuns(run.file).at(-1);
    if (latest?.status !== "IN_PROGRESS" || latest.workflow !== run.workflow)
        return {};
    const sha = activeRunStart(run.file, run.workflow)?.parentSha;
    if (typeof sha !== "string" || !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(sha))
        return {};
    if (!runGit(top, ["merge-base", "--is-ancestor", sha, "HEAD"]).ok)
        return {};
    return { SLOP_BASE_REF: sha, BKIT_SLOP_RUN_START_BASE: sha };
}
/**
 * bkit's own workflow bookkeeping records: plans, logs, audit reports, ledgers, roadmap,
 * `.bkit/*.jsonl` state files, and transient `.bkit-lock` files — never files the gate checks.
 */
const BOOKKEEPING_PATHS = [
    /^docs\/plans\//,
    /^docs\/audits\//,
    /^docs\/[^/]+\.jsonl$/,
    /^docs\/roadmap\.md$/,
    /^\.bkit\/[^/]+\.jsonl$/,
    /\.bkit-lock$/,
];
/** Whether repo-relative `file` is a bkit bookkeeping record rather than a project file. */
export const isBookkeepingPath = (file) => BOOKKEEPING_PATHS.some((re) => re.test(file));
/** Exit code: neither `bkit:gate:changed` nor the --fallback gate is declared. */
const EXIT_NO_GATE = 3;
/** Exit code: the gate could not run (exit 126 / 127, or the package runner is missing), or the tests lock refused the run or its hold limit was hit. */
const EXIT_COULD_NOT_RUN = 4;
/** The NUL-separated paths `git <args>` prints in `top`; none when it fails. */
const gitPaths = (top, args) => (git(top, args) ?? "").split("\0").filter(Boolean);
/**
 * Files changed since `base`, repo-relative and sorted: uncommitted (staged or not),
 * untracked and not ignored, plus every file a commit after `base` touched. Existing
 * files only: a deleted file is a change `deletedFiles` lists, and `importersOf` turns
 * into the files that still mention it.
 */
export function changedFiles(top, base) {
    const all = new Set([
        ...gitPaths(top, ["diff", "--name-only", "--no-renames", "-z", "HEAD"]),
        ...gitPaths(top, ["ls-files", "--others", "--exclude-standard", "-z"]),
        ...gitPaths(top, ["diff", "--name-only", "--no-renames", "-z", `${base}...HEAD`]),
    ]);
    return [...all].filter((f) => !isBookkeepingPath(f) && fs.existsSync(path.join(top, f))).sort();
}
/**
 * A commit holding the working tree as it is now: tracked files as edited, untracked files
 * that are not ignored, deleted files gone; its parent is HEAD (none before the first
 * commit). It is built in a copy of the index, so no ref, the index and the working tree
 * stay as they were; no ref points at it, and `git gc` prunes it once unreachable objects
 * expire. Null when git cannot build it.
 */
export function snapshotTree(top) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-snapshot-"));
    try {
        const index = path.join(dir, "index");
        const real = git(top, ["rev-parse", "--path-format=absolute", "--git-path", "index"]);
        // The real index's stat data lets `git add -A` skip unchanged files instead of hashing them.
        if (real !== null && fs.existsSync(real))
            fs.copyFileSync(real, index);
        const env = { GIT_INDEX_FILE: index };
        if (!runGit(top, ["add", "-A"], env).ok)
            return null;
        const tree = runGit(top, ["write-tree"], env);
        if (!tree.ok)
            return null;
        const head = git(top, ["rev-parse", "-q", "--verify", "HEAD^{commit}"]);
        const commit = runGit(top, [
            "-c",
            "user.name=bkit",
            "-c",
            "user.email=bkit@localhost",
            "commit-tree",
            "--no-gpg-sign",
            tree.stdout,
            ...(head === null ? [] : ["-p", head]),
            "-m",
            "bkit tested snapshot",
        ]);
        return commit.ok ? commit.stdout : null;
    }
    finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
}
/** Whether `sha` names a commit the object store still holds. */
export const commitExists = (top, sha) => git(top, ["cat-file", "-e", `${sha}^{commit}`]) !== null;
/**
 * The files that differ between snapshot `from` and the working tree now (`now`, else a
 * fresh `snapshotTree`), sorted: `files` the ones that exist now, `deleted` the ones that do
 * not. Null when `from` is gone from the object store or the tree cannot be snapshotted.
 */
export function changedBetween(top, from, now = snapshotTree(top)) {
    if (now === null || !commitExists(top, from))
        return null;
    const listed = runGit(top, ["diff", "--name-only", "--no-renames", "-z", from, now]);
    if (!listed.ok)
        return null;
    const all = listed.stdout
        .split("\0")
        .filter((f) => f !== "" && !isBookkeepingPath(f))
        .sort();
    const exists = (f) => fs.existsSync(path.join(top, f));
    return { files: all.filter(exists), deleted: all.filter((f) => !exists(f)) };
}
/**
 * Files removed since `base`, repo-relative and sorted: deleted in the working tree or
 * the index, or by a commit after `base`, and missing from the working tree now.
 */
export function deletedFiles(top, base) {
    const all = new Set([
        ...gitPaths(top, ["diff", "--name-only", "--no-renames", "--diff-filter=D", "-z", "HEAD"]),
        ...gitPaths(top, [
            "diff",
            "--name-only",
            "--no-renames",
            "--diff-filter=D",
            "-z",
            `${base}...HEAD`,
        ]),
    ]);
    return [...all].filter((f) => !isBookkeepingPath(f) && !fs.existsSync(path.join(top, f))).sort();
}
const stripExt = (p) => {
    const ext = path.posix.extname(p);
    return ext === "" ? p : p.slice(0, -ext.length);
};
/** Normalized path pieces used to match import specifiers and path references to `file`. */
export function parseFileRefTarget(file) {
    const norm = path.posix.normalize(file);
    const dir = path.posix.dirname(norm);
    const baseName = path.posix.basename(norm);
    const ext = path.posix.extname(norm);
    const stem = ext === "" ? baseName : baseName.slice(0, -ext.length);
    return {
        file: norm,
        dir,
        parentDir: dir === "." ? null : path.posix.basename(dir),
        baseName,
        ext,
        stem,
        bare: dir === "." ? stem : `${dir}/${stem}`,
    };
}
/** Scoped fixed-string `git grep` queries matching import specifiers and path references to `target`. */
export function fileRefQueries(target) {
    if (target.stem === "")
        return [];
    if (target.parentDir === null) {
        const terms = [`./${target.stem}`, `../${target.stem}`];
        if (target.ext !== "")
            terms.push(target.baseName);
        return [{ scope: ".", terms }];
    }
    const repoTerms = [`${target.parentDir}/${target.stem}`];
    if (target.parentDir === "src") {
        repoTerms.push(`@/${target.stem}`, `~/${target.stem}`, `#/${target.stem}`);
    }
    return [
        { scope: ".", terms: repoTerms },
        { scope: target.dir, terms: [`./${target.stem}`, `../${target.stem}`] },
    ];
}
function tokenReferencesFile(rawTok, hitFile, target) {
    const tok = rawTok
        .replace(/^\[+|\]+$/g, "")
        .replace(/(?<=.)#.*$/, "")
        .replace(/\.+$/, "");
    if (tok === "")
        return false;
    const stripped = stripExt(tok);
    if (tok.startsWith("./") || tok.startsWith("../")) {
        return path.posix.join(path.posix.dirname(hitFile), stripped) === target.bare;
    }
    if (target.parentDir === null) {
        return target.ext !== "" && !tok.includes("/") && tok === target.baseName;
    }
    const norm = stripped.startsWith("/") && !stripped.startsWith("//") ? stripped.slice(1) : stripped;
    if (!norm.includes("/"))
        return false;
    if (target.bare === norm || target.bare.endsWith(`/${norm}`))
        return true;
    const suffix = `${target.parentDir}/${target.stem}`;
    if (/^[@~#]/.test(norm)) {
        if (norm.endsWith(`/${suffix}`))
            return true;
        if (target.parentDir === "src" && /^[@~#]\/[^/]+$/.test(norm) && norm.slice(2) === target.stem)
            return true;
    }
    const slash = norm.indexOf("/");
    if (slash > 0) {
        const elided = `${norm.slice(0, slash)}/src/${norm.slice(slash + 1)}`;
        if (target.bare === elided || target.bare.endsWith(`/${elided}`))
            return true;
    }
    return false;
}
/** Whether `lineText` in `hitFile` contains an import specifier or path token referencing `target`. */
export function lineReferencesFile(hitFile, lineText, target) {
    for (const tok of lineText.split(/[^A-Za-z0-9_./@~#[\]-]+/)) {
        if (tok !== "" && tokenReferencesFile(tok, hitFile, target))
            return true;
    }
    return false;
}
/** Run `git grep` with `OUTPUT_LIMIT` (64 MiB), surfacing signal, spawn and non-0/1 exit errors. */
export function runGitGrep(cwd, args) {
    const res = spawnSync("git", args, {
        cwd,
        encoding: "utf-8",
        env: gitReadEnv(),
        maxBuffer: OUTPUT_LIMIT,
    });
    const stderr = (res.stderr ?? "").trim();
    const err = res.error;
    if (err !== undefined || res.signal !== null || (res.status !== 0 && res.status !== 1)) {
        const errCode = err !== undefined && "code" in err && typeof err.code === "string" ? err.code : undefined;
        const why = errCode === "ENOBUFS"
            ? `output passed the ${OUTPUT_LIMIT / (1 << 20)} MiB limit (ENOBUFS)`
            : err?.message;
        const detail = [why, stderr].filter(Boolean).join(": ");
        const code = res.status ?? res.signal ?? errCode ?? "error";
        return {
            failed: true,
            noMatch: false,
            stdout: "",
            stderr,
            failure: `git grep exited ${code}${detail ? `: ${detail}` : ""}`,
        };
    }
    return {
        failed: false,
        noMatch: res.status === 1,
        stdout: res.stdout ?? "",
        stderr,
        failure: "",
    };
}
/**
 * For each deleted file, the files of the `base` tree that import or reference its path
 * (never bare stem occurrences) and still exist, sorted; a file nothing references maps to
 * `[]`. Null when a search fails (`base` names no tree, or the tree cannot be read):
 * the caller cannot tell which tests the deletion touches.
 */
export function importersOf(top, base, deleted) {
    const found = new Map();
    const prefix = `${base}:`;
    for (const file of deleted) {
        const target = parseFileRefTarget(file);
        const hits = new Set();
        for (const q of fileRefQueries(target)) {
            const res = runGitGrep(top, [
                "grep",
                "-n",
                "-z",
                "-I",
                "-F",
                ...q.terms.flatMap((t) => ["-e", t]),
                base,
                "--",
                q.scope,
                ":(exclude)docs/plans",
            ]);
            // Exit 1 with nothing on stderr is "no match". Any error, signal, non-0/1 exit, or
            // stderr fails the search: git grep exits 0 when it found a match even though it
            // could not read another blob.
            if (res.failed || res.stderr !== "")
                return null;
            if (res.noMatch)
                continue;
            for (const line of res.stdout.split(/\r?\n/)) {
                if (line === "")
                    continue;
                const [rawFile, , ...rest] = line.split("\0");
                if (rawFile === undefined)
                    continue;
                const hit = rawFile.startsWith(prefix) ? rawFile.slice(prefix.length) : rawFile;
                if (hits.has(hit) ||
                    deleted.includes(hit) ||
                    isBookkeepingPath(hit) ||
                    !fs.existsSync(path.join(top, hit)))
                    continue;
                if (lineReferencesFile(hit, rest.join("\0"), target))
                    hits.add(hit);
            }
        }
        found.set(file, [...hits].sort());
    }
    return found;
}
/** Whether `dir/package.json` declares `name` as a non-empty script. */
export function declares(dir, name) {
    const read = readPackageJson(dir);
    const scripts = read.ok ? read.pkg.scripts : undefined;
    if (typeof scripts !== "object" || scripts === null)
        return false;
    const body = scripts[name];
    return typeof body === "string" && body.trim() !== "";
}
export const testsChangedVerb = {
    summary: `Check only the files changed since --base: run \`${BKIT_GATE_CHANGED_SCRIPT}\` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone).`,
    use: "by-hand",
    flags: [
        HELPER_WHO_FLAG,
        {
            name: "lock-wait-s",
            type: "string",
            help: "whole-number lock wait >= 0, passed as LOCAL_STACK_LOCK_WAIT_S (default BKIT_LOCK_WAIT_S, else 60)",
        },
        {
            name: "base",
            type: "string",
            help: "commit the step began after; files committed after it count as changed (default: the commit holding the active run's last step-done row, else HEAD; a run in place on a shared branch always uses HEAD)",
        },
        {
            name: "fallback",
            type: "string",
            help: `gate script run, with no file arguments and whatever changed, when package.json does not declare \`${BKIT_GATE_CHANGED_SCRIPT}\``,
        },
    ],
    output: {
        files: "the changed files, repo-relative and sorted (deleted files left out)",
        gate: `the script that ran (\`${BKIT_GATE_CHANGED_SCRIPT}\` or the --fallback gate), or null when nothing ran`,
        scope: "the command that ran, without the file arguments, or null",
        exitCode: "the gate's exit code, or null when nothing ran",
        verdict: "PASS / FAIL, or null when nothing ran or the gate could not run",
        lockHolder: "tests-lock holder or machine-load reading when the wait gave up, else null",
    },
    exitCodes: {
        [EXIT_NO_GATE]: `neither \`${BKIT_GATE_CHANGED_SCRIPT}\` nor the --fallback gate is declared in package.json`,
        [EXIT_COULD_NOT_RUN]: "the gate could not run (exit 126 / 127), or the tests lock refused the run or its hold limit was hit: not a test failure",
    },
    run: (ctx) => {
        const waitSource = ctx.flags.lockWaitS ?? process.env.BKIT_LOCK_WAIT_S;
        const waitS = wholeNumber(waitSource, ctx.flags.lockWaitS === undefined && process.env.BKIT_LOCK_WAIT_S !== undefined
            ? "lock-wait-s (BKIT_LOCK_WAIT_S)"
            : "lock-wait-s", 60);
        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        let base;
        if (typeof ctx.flags.base === "string")
            base = ctx.flags.base;
        else {
            // A run in place on a shared branch has other agents' commits after its last step-done commit.
            const run = stepRun({ cwd: top });
            const inPlace = run !== undefined && readRecord(top, path.basename(path.dirname(run.file))) !== null;
            const fromRun = inPlace ? null : stepBase({ cwd: top });
            if (fromRun === null)
                ctx.log("no active run with a step-done row — measuring from HEAD");
            base = fromRun ?? "HEAD";
        }
        if (git(top, ["rev-parse", "-q", "--verify", `${base}^{commit}`]) === null)
            throw new CommandError(EXIT.USAGE, `--base ${base} names no commit`);
        const fallback = typeof ctx.flags.fallback === "string" ? ctx.flags.fallback : undefined;
        const files = changedFiles(top, base);
        ctx.log(files.length === 0
            ? "no changed files"
            : `${files.length} changed file(s): ${files.join(" ")}`);
        let gate;
        let argv;
        if (declares(top, BKIT_GATE_CHANGED_SCRIPT)) {
            if (files.length === 0) {
                ctx.emit({
                    files,
                    gate: null,
                    scope: null,
                    exitCode: null,
                    verdict: null,
                    lockHolder: null,
                });
                return EXIT.OK;
            }
            gate = BKIT_GATE_CHANGED_SCRIPT;
            argv = [...scriptCommand(gate), ...files];
        }
        else if (fallback !== undefined && declares(top, fallback)) {
            ctx.log(`${BKIT_GATE_CHANGED_SCRIPT} is not declared — running the whole ${fallback} gate`);
            gate = fallback;
            argv = scriptCommand(gate);
        }
        else {
            ctx.log(`neither ${BKIT_GATE_CHANGED_SCRIPT} nor ${fallback ?? "a --fallback gate"} is declared in package.json (.bkit/workflows.md § Local gate scripts)`);
            return EXIT_NO_GATE;
        }
        const scope = scriptCommand(gate).join(" ");
        ctx.log(`running ${scope}`);
        const who = helperGateWho(ctx.flags.who, `bkit tests changed ${gate}`);
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tests-changed-"));
        const log = path.join(dir, "out.log");
        let run;
        try {
            const fid = branchFid(top);
            const slopRun = fid === undefined ? stepRun({ cwd: top }) : resolveActiveRun({ cwd: top, fid });
            const slopEnv = runStartSlopEnv(top, slopRun);
            if (slopEnv.SLOP_BASE_REF)
                ctx.log(`slop base: ${slopEnv.SLOP_BASE_REF} — the run's start commit`);
            run = runGateUnderLock(argv, top, log, {
                ...slopEnv,
                LOCAL_STACK_LOCK_WAIT_S: String(waitS),
                LOCAL_STACK_LOCK_WHO: who,
            }, { note: ctx.log });
            for (const line of fs.readFileSync(log, "utf-8").split(/\r?\n/))
                if (line !== "")
                    ctx.log(line);
        }
        finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
        const { exitCode, status: lockStatus, lock: lockExit } = run;
        const couldNotRun = lockExit === "could-not-run" || COULD_NOT_RUN_EXIT_CODES.has(exitCode);
        const lockWait = lockExit === "lock-wait";
        const spanLockWaitMs = run.lockWaitMs;
        const spanTestMs = resolveSpanTestMs(lockStatus, run.durationMs, spanLockWaitMs, lockWait);
        if (lockStatus?.outcome !== "load-high") {
            appendTestSpan(top, {
                fid: branchFid(top),
                step: "tests-changed",
                startedAt: run.startedAt,
                endedAt: run.endedAt,
                testMs: spanTestMs,
                lockWaitMs: spanLockWaitMs,
                outcome: testsLockStatus(lockStatus)?.outcome ?? (lockWait ? "gave-up" : "acquired"),
                slots: run.slots,
            });
        }
        const verdict = couldNotRun || lockWait ? null : exitCode === 0 ? "PASS" : "FAIL";
        const lockHolder = lockWait ? (lockStatus?.holder ?? null) : null;
        ctx.emit({ files, gate, scope, exitCode, verdict, lockHolder });
        if (lockWait)
            return EXIT.AGENT_WAIT;
        if (couldNotRun)
            return EXIT_COULD_NOT_RUN;
        return exitCode === 0 ? EXIT.OK : EXIT.NO;
    },
};
