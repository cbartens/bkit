// bkit prs open|probe|merge|update-branch|checks|verbose-ci|scan-body|cross-check|transport-row —
// the pull-request side of a phase close, and the close audit trail.
//
// `gh` is the only transport `open` and `probe` drive. When it is missing or not
// logged in (`gh` exits 4) they exit 80 instead, and `open` still prints the title
// and body, so the workflow makes the same call through the GitHub MCP tool. Every
// PR `open` creates carries the `bkit:issue` / `bkit:fid` marker: `/bkit-auto`
// reads it first and only guesses from the branch name when it is missing.
import * as fs from "node:fs";
import * as path from "node:path";
import { readBkitConfig } from "../../shared/settings.js";
import { actionHash, actionKey, alreadyDone, appendLine, recordAction, runNumber, statusTimestamp, } from "../../ledgers/status.js";
import { bodySkipToken, CommandError, DEV, EXIT, ghUnavailable, git, isSharedBranch, MAIN, parseJson, repoRoot, runGh, runGit, SKIP_CI_TOKEN, } from "../lib.js";
import { fidProblem } from "./fids.js";
import { shipMergeRoute } from "./counters.js";
import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
import { resolveOwnerRepo } from "./repo.js";
import { writeBodyFile } from "./tracker.js";
import { EXIT_NO_STATUS, FILE_FLAG, readRuns, readStatusRows, statusFile, str } from "./status.js";
// ---------------------------------------------------------------------------
// gh
// ---------------------------------------------------------------------------
const PR_FIELDS = "number,url,state,baseRefName,headRefName,headRefOid,title,mergeCommit,isCrossRepository";
/**
 * The `owner/repo` a PR URL points at, or undefined when it is not a recognizable
 * GitHub PR URL. Lets a caller compare the repo a PR resolved in against `--repo`.
 */
export function prRepoSlug(url) {
    return /^https?:\/\/[^/]+\/([^/]+\/[^/]+)\/pull\//.exec(url ?? "")?.[1];
}
function ghFailure(res, what) {
    const detail = res.stderr.split("\n").at(-1) || `exit ${String(res.status)}`;
    return ghUnavailable(res)
        ? { kind: "unavailable", message: `gh unavailable for ${what}: ${detail}` }
        : { kind: "failed", message: `${what} failed: ${detail}` };
}
/**
 * The PR for a head branch, or one PR by number. With `state: "all"` an OPEN PR
 * wins over a MERGED one and a CLOSED one is never picked — ship resumes from a
 * merged PR but must not adopt an abandoned one.
 */
export function probePr(cwd, opts) {
    const qualify = (pr) => opts.shipEntry === true && pr?.state === "MERGED"
        ? qualifyMergedEntry(cwd, pr, opts.head, opts.base)
        : { kind: "ok", pr };
    if (opts.facts !== undefined) {
        const facts = opts.facts;
        if (opts.shipEntry !== true ||
            opts.repo === undefined ||
            opts.head === undefined ||
            opts.base === undefined ||
            typeof facts !== "object" ||
            facts === null ||
            !("ownerRepo" in facts) ||
            facts.ownerRepo !== opts.repo ||
            !("headRefName" in facts) ||
            facts.headRefName !== opts.head ||
            !("baseRefName" in facts) ||
            facts.baseRefName !== opts.base ||
            !("pr" in facts))
            return {
                kind: "failed",
                message: "ship PR facts require matching ownerRepo, headRefName and baseRefName scope",
            };
        if (facts.pr === null)
            return qualify(undefined);
        if (!validPrFacts(facts.pr) ||
            prRepoSlug(facts.pr.url) !== opts.repo ||
            facts.pr.headRefName !== opts.head ||
            facts.pr.baseRefName !== opts.base)
            return {
                kind: "failed",
                message: "ship PR facts have an unreadable or mismatched PR identity, head or base scope",
            };
        return qualify(facts.pr);
    }
    if (opts.number !== undefined) {
        const args = ["pr", "view", opts.number, "--json", `${PR_FIELDS},mergeable`];
        if (opts.repo !== undefined)
            args.push("--repo", opts.repo);
        const res = runGh(cwd, args);
        if (!res.ok)
            return ghFailure(res, `gh pr view ${opts.number}`);
        const parsed = parseJson(res.stdout);
        if (!parsed.ok)
            return { kind: "failed", message: "gh pr view printed no JSON" };
        return qualify(parsed.value);
    }
    const args = ["pr", "list", "--head", opts.head, "--state", opts.state, "--json", PR_FIELDS];
    if (opts.base !== undefined)
        args.push("--base", opts.base);
    if (opts.repo !== undefined)
        args.push("--repo", opts.repo);
    const res = runGh(cwd, args);
    if (!res.ok)
        return ghFailure(res, `gh pr list --head ${opts.head}`);
    const parsed = parseJson(res.stdout);
    if (!parsed.ok || !Array.isArray(parsed.value)) {
        return { kind: "failed", message: "gh pr list printed no JSON array" };
    }
    const prs = parsed.value;
    const pr = opts.state === "open"
        ? prs.find((p) => p.isCrossRepository !== true)
        : (prs.find((p) => p.state === "OPEN") ?? prs.find((p) => p.state === "MERGED"));
    return qualify(pr);
}
export function validPrFacts(value) {
    if (typeof value !== "object" || value === null)
        return false;
    return ("number" in value &&
        typeof value.number === "number" &&
        Number.isSafeInteger(value.number) &&
        value.number > 0 &&
        "url" in value &&
        typeof value.url === "string" &&
        "state" in value &&
        typeof value.state === "string" &&
        ["OPEN", "MERGED", "CLOSED"].includes(value.state) &&
        "baseRefName" in value &&
        typeof value.baseRefName === "string" &&
        "headRefName" in value &&
        typeof value.headRefName === "string" &&
        "headRefOid" in value &&
        typeof value.headRefOid === "string" &&
        /^[0-9a-f]{40,64}$/i.test(value.headRefOid) &&
        "title" in value &&
        typeof value.title === "string" &&
        "mergeCommit" in value &&
        (value.mergeCommit === null ||
            (typeof value.mergeCommit === "object" &&
                "oid" in value.mergeCommit &&
                typeof value.mergeCommit.oid === "string")));
}
function qualifyMergedEntry(cwd, pr, head, base) {
    if (!head ||
        pr.headRefName !== head ||
        pr.baseRefName !== (base ?? DEV) ||
        !/^[0-9a-f]{40,64}$/i.test(pr.headRefOid))
        return {
            kind: "failed",
            message: "merged ship entry has unreadable or mismatched feature head/base evidence",
        };
    const local = git(cwd, ["rev-parse", "--verify", "--quiet", `refs/heads/${head}^{commit}`]);
    if (local === null)
        return { kind: "failed", message: `cannot read local feature evidence for ${head}` };
    const remote = runGit(cwd, ["ls-remote", "--heads", "origin", `refs/heads/${head}`]);
    if (!remote.ok)
        return {
            kind: "failed",
            message: `cannot read remote feature evidence for ${head}: ${remote.stderr}`,
        };
    let remoteHead = null;
    if (remote.stdout.trim() !== "") {
        const fetched = runGit(cwd, [
            "fetch",
            "origin",
            `+refs/heads/${head}:refs/remotes/origin/${head}`,
        ]);
        if (!fetched.ok)
            return {
                kind: "failed",
                message: `cannot fetch feature evidence for ${head}: ${fetched.stderr}`,
            };
        remoteHead = git(cwd, [
            "rev-parse",
            "--verify",
            "--quiet",
            `refs/remotes/origin/${head}^{commit}`,
        ]);
        if (remoteHead === null)
            return { kind: "failed", message: `cannot read fetched feature evidence for ${head}` };
    }
    return {
        kind: "ok",
        pr: local === pr.headRefOid && (remoteHead === null || remoteHead === pr.headRefOid)
            ? pr
            : undefined,
    };
}
export function prOutput(pr) {
    return {
        found: pr !== undefined,
        number: pr?.number ?? null,
        url: pr?.url ?? null,
        state: pr?.state ?? null,
        baseRefName: pr?.baseRefName ?? null,
        headRefName: pr?.headRefName ?? null,
        headRefOid: pr?.headRefOid ?? null,
        title: pr?.title ?? null,
        titleSkipToken: (pr?.title !== undefined && SKIP_CI_TOKEN.exec(pr.title)?.[0]) || null,
        mergeCommitOid: pr?.mergeCommit?.oid ?? null,
        mergeable: pr?.mergeable ?? null,
    };
}
const PR_OUTPUT_KEYS = {
    found: "whether a PR was found",
    number: "PR number, or null",
    url: "PR URL, or null",
    state: "OPEN | MERGED | CLOSED, or null",
    baseRefName: "base branch, or null",
    headRefName: "head branch, or null",
    headRefOid: "head commit, or null",
    title: "PR title, or null",
    titleSkipToken: "the CI-suppressing token in the title, or null (a merge of this title would skip CI on dev)",
    mergeCommitOid: "squash/merge commit once merged, or null",
    mergeable: "MERGEABLE | CONFLICTING | UNKNOWN (with --number only), or null",
};
function currentBranch(cwd) {
    const branch = git(cwd, ["branch", "--show-current"]) ?? "";
    if (branch === "")
        throw new CommandError(EXIT.USAGE, "detached HEAD — pass --head explicitly");
    return branch;
}
/** A git ref given on the command line; a leading `-` would be read as an option. */
function refFlag(value, flag) {
    const s = String(value ?? "");
    if (s === "" || s.startsWith("-")) {
        throw new CommandError(EXIT.USAGE, `--${flag} must be a non-empty ref not starting with "-"`);
    }
    return s;
}
// ---------------------------------------------------------------------------
// open
// ---------------------------------------------------------------------------
/**
 * The PR-body marker line for this tracker (`.bkit/trackers.md` `pr-body-marker`). With
 * no issue the marker is FID-only (`<!-- bkit:fid={FID} -->`, the `none` shape) and the
 * FID any slug; with an issue, the FID must embed that same issue id.
 */
export function prMarker(tracker, fid, issue) {
    const id = (issue ?? "").replace(/^#/, "");
    const problem = fidProblem(fid, tracker, id);
    if (problem !== undefined) {
        throw new CommandError(EXIT.USAGE, `--fid "${fid}" / --issue "${issue ?? ""}": ${problem}`);
    }
    if (tracker === "none" || id === "")
        return `<!-- bkit:fid=${fid} -->`;
    return tracker === "github"
        ? `<!-- bkit:issue=#${id} bkit:fid=${fid} -->`
        : `<!-- bkit:issue=${id} bkit:fid=${fid} -->`;
}
/** Marker line, then a `bkit:start` / `bkit:end` block with the notes and the plan path. */
export function prBody(marker, notes, plan) {
    const block = [...notes, ...(plan === undefined ? [] : [plan])];
    return [marker, ...(block.length ? ["<!-- bkit:start -->", ...block, "<!-- bkit:end -->"] : [])]
        .join("\n")
        .concat("\n");
}
/** The CI marker `branches force-build` puts on the PR title; `prs merge` drops it from the squash subject. */
export const FORCE_BUILD = "[force build]";
const FORCE_BUILD_TAG = / ?(bkit )?\[force build\]/g;
export const EXIT_PR_EXISTS = 3;
export const EXIT_SKIP_CI_TITLE = 4;
export const EXIT_GH_FAILED = 5;
export const EXIT_WRONG_BASE = 6;
/** Exit code (open): `--base=main` — bkit never opens a PR into `main`. */
export const EXIT_BASE_MAIN = 7;
/** Open (or, with `existing: "reuse"`, reuse) the PR for `head`; `code` is the verb's exit code. */
export function openPrFor(cwd, o, log) {
    const tracker = readBkitConfig(repoRoot(cwd)).issueTracker;
    if (tracker === "none" && o.issue !== undefined)
        log("--issue ignored: no tracker wired");
    const marker = prMarker(tracker, o.fid, o.issue);
    const title = o.title;
    if (title.trim() === "")
        throw new CommandError(EXIT.USAGE, "the PR title must be non-empty");
    const token = SKIP_CI_TOKEN.exec(title);
    if (token) {
        log(`refusing: PR title carries the CI-suppressing token ${token[0]} — CI would never run`);
        return { code: EXIT_SKIP_CI_TITLE, out: null };
    }
    const base = refFlag(o.base ?? DEV, "base");
    // `refs/heads/main`, `origin/main` and `heads/main` name the same branch for gh.
    if (base.replace(/^(?:refs\/)?(?:heads\/|remotes\/)?(?:origin\/)?/, "") === MAIN) {
        log(`refusing to open a PR into ${MAIN}: bkit opens PRs into ${DEV} only, releases stay manual`);
        return { code: EXIT_BASE_MAIN, out: null };
    }
    const head = o.head === undefined ? currentBranch(cwd) : refFlag(o.head, "head");
    if (head === base || isSharedBranch(head)) {
        throw new CommandError(EXIT.USAGE, `refusing to open a PR from "${head}" into "${base}"`);
    }
    let plan = o.plan;
    if (plan !== undefined && !fs.existsSync(path.resolve(cwd, plan))) {
        log(`plan ${plan} not present — PR body names no plan`);
        plan = undefined;
    }
    const body = prBody(marker, o.notes ?? [], plan);
    const viaMcp = (why) => {
        log(`${why} — create the PR through the GitHub MCP tool with this title and body`);
        return {
            code: EXIT.USE_MCP,
            out: {
                created: false,
                useMcp: true,
                number: null,
                url: null,
                base,
                head,
                title,
                body,
                bodyFile: writeBodyFile(cwd, "pr-body", body),
            },
        };
    };
    const existing = probePr(cwd, { head, base, state: "open" });
    if (existing.kind === "unavailable")
        return viaMcp(existing.message);
    if (existing.kind === "failed") {
        log(existing.message);
        return { code: EXIT_GH_FAILED, out: null };
    }
    if (existing.pr) {
        const out = {
            created: false,
            useMcp: false,
            number: existing.pr.number,
            url: existing.pr.url,
            base,
            head,
            title: existing.pr.title,
            body,
        };
        if (o.existing === "reuse") {
            log(`reusing open PR #${existing.pr.number} on ${head}`);
            return { code: EXIT.OK, out };
        }
        log(`${head} already has open PR #${existing.pr.number} to ${base} — refusing to blind-create (resume via /bkit-debug or close the stale PR)`);
        return { code: EXIT_PR_EXISTS, out };
    }
    const createArgs = [
        "pr",
        "create",
        "--base",
        base,
        "--head",
        head,
        "--title",
        title,
        "--body",
        body,
    ];
    let created = runGh(cwd, createArgs);
    if (!created.ok && !ghUnavailable(created)) {
        log(`gh pr create failed (${created.stderr || `exit ${String(created.status)}`}) — retrying once`);
        created = runGh(cwd, createArgs);
    }
    if (ghUnavailable(created))
        return viaMcp("gh unavailable for gh pr create");
    if (!created.ok) {
        log(`gh pr create failed twice: ${created.stderr || `exit ${String(created.status)}`}`);
        return { code: EXIT_GH_FAILED, out: null };
    }
    // gh prints the new PR's URL; reading the PR back is what proves its base.
    const url = created.stdout.split("\n").at(-1) ?? "";
    const back = probePr(cwd, { number: url, state: "open" });
    if (back.kind !== "ok" || !back.pr) {
        log(`created ${url} but could not read it back: ${back.kind === "ok" ? "empty" : back.message}`);
        return { code: EXIT_GH_FAILED, out: null };
    }
    const out = {
        created: true,
        useMcp: false,
        number: back.pr.number,
        url: back.pr.url,
        base: back.pr.baseRefName,
        head,
        title: back.pr.title,
        body,
    };
    if (back.pr.baseRefName !== base) {
        log(`PR #${back.pr.number} targets ${back.pr.baseRefName}, not ${base}`);
        return { code: EXIT_WRONG_BASE, out };
    }
    return { code: EXIT.OK, out };
}
/**
 * The PR title a `--title-file` holds: its text with surrounding whitespace trimmed. Read
 * from a file so an agent-written title (backticks, `$(…)`) never passes through a shell.
 */
function readTitleFile(file) {
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
        throw new CommandError(EXIT.USAGE, `--title-file: no file at ${file}`);
    }
    const title = fs.readFileSync(file, "utf-8").trim();
    if (title === "")
        throw new CommandError(EXIT.USAGE, `--title-file: ${file} holds no title`);
    if (/[\r\n]/.test(title)) {
        throw new CommandError(EXIT.USAGE, `--title-file: the title in ${file} must be one line`);
    }
    return title;
}
function openPr(ctx) {
    const title = readTitleFile(path.resolve(ctx.cwd, String(ctx.flags.titleFile)));
    const fileFlag = str(ctx.flags.file);
    const workflow = str(ctx.flags.workflow);
    if (fileFlag !== undefined && workflow === undefined) {
        throw new CommandError(EXIT.USAGE, "--file needs --workflow");
    }
    // A recorded open of this head into this base makes the PR now open on it this run's own.
    let existing = str(ctx.flags.existing);
    let action;
    if (fileFlag !== undefined && workflow !== undefined) {
        const file = path.resolve(ctx.cwd, fileFlag);
        const head = str(ctx.flags.head) ?? currentBranch(ctx.cwd);
        const run = fs.existsSync(file) ? runNumber(readRuns(file), workflow) : 1;
        action = {
            file,
            key: actionKey(workflow, run, "pr-open"),
            hash: actionHash(`${head}\n${str(ctx.flags.base) ?? DEV}`),
        };
        if (alreadyDone(action.file, action.key, action.hash))
            existing = "reuse";
    }
    const r = openPrFor(ctx.cwd, {
        fid: String(ctx.flags.fid),
        title,
        issue: str(ctx.flags.issue),
        base: str(ctx.flags.base),
        head: str(ctx.flags.head),
        plan: str(ctx.flags.plan),
        notes: ctx.flags.note ?? [],
        existing,
    }, ctx.log);
    if (action && r.code === EXIT.OK && r.out?.created === true) {
        recordAction(action.file, {
            action: "pr-open",
            key: action.key,
            hash: action.hash,
            ref: r.out.url,
        });
    }
    if (r.out)
        ctx.emit(r.out);
    return r.code;
}
// ---------------------------------------------------------------------------
// merge
// ---------------------------------------------------------------------------
/** Exit code (merge --expect-merged): the PR did not reach MERGED. */
export const EXIT_NOT_MERGED = 7;
/** Exit code (merge): the PR's base is not `dev`, or could not be read — nothing merged. */
export const EXIT_BASE_NOT_DEV = 8;
/**
 * Squash-merge a PR with an explicit empty body (never the default concatenated
 * subjects), unless it is already MERGED, then read the state back. A PR whose base
 * (read by the same `pr view` that reads its state) is not `dev`, or is unreadable, is
 * never merged (EXIT_BASE_NOT_DEV). gh missing →
 * EXIT.USE_MCP (merge through `merge_pull_request` with `subject`).
 */
export function mergePr(cwd, o, log) {
    if (o.shipRetry && !o.matchHead)
        throw new CommandError(EXIT.USAGE, "--ship-retry requires --match-head");
    if (o.shipRetry && o.deleteBranch)
        throw new CommandError(EXIT.USAGE, "--ship-retry leaves branch cleanup to guarded workflow close");
    const read = () => probePr(cwd, { number: o.number, state: "open", repo: o.repo });
    const result = (code, pr, already) => {
        const merged = pr?.state === "MERGED";
        return {
            code,
            out: {
                merged,
                alreadyMerged: already,
                state: pr?.state ?? null,
                mergeCommitOid: pr?.mergeCommit?.oid ?? null,
                subject: o.subject,
                verdict: merged ? "PASS" : "FAIL",
                failures: merged ? 0 : 1,
                ...(o.shipRetry
                    ? {
                        route: merged ? "merged" : "stop",
                        reason: merged ? "PR merged" : "merge refused",
                    }
                    : {}),
            },
        };
    };
    const stop = (code, reason, pr) => {
        log(reason);
        const r = result(code, pr, false);
        return o.shipRetry ? { ...r, out: { ...r.out, route: "stop", reason } } : r;
    };
    const classify = (pr) => {
        if (!o.shipRetry || pr?.state === "MERGED")
            return result(EXIT.OK, pr, false);
        if (pr?.baseRefName !== DEV)
            return stop(EXIT_BASE_NOT_DEV, "merge reread base is not dev", pr);
        if (pr.state !== "OPEN")
            return stop(EXIT_NOT_MERGED, "merge refused: PR is not open", pr);
        if (!/^[0-9a-f]{40,64}$/i.test(pr.headRefOid))
            return stop(EXIT_GH_FAILED, "merge head reread is unavailable", pr);
        const moved = pr.headRefOid !== o.matchHead;
        const conflict = pr.mergeable === "CONFLICTING";
        if (!moved && !conflict)
            return stop(EXIT_NOT_MERGED, "merge refused without a moved head or new dev conflict", pr);
        const reason = moved
            ? "PR head moved after validation; revalidate the new head"
            : "PR conflicts with dev; integrate the fresh base";
        log(reason);
        const r = result(moved ? 9 : 10, pr, false);
        return { ...r, out: { ...r.out, route: moved ? "revalidate" : "integrate", reason } };
    };
    let before;
    let afterFacts;
    if (o.facts !== undefined) {
        const facts = o.facts;
        if (!o.shipRetry ||
            !o.repo ||
            typeof facts !== "object" ||
            facts === null ||
            !("ownerRepo" in facts) ||
            facts.ownerRepo !== o.repo ||
            !("prNumber" in facts) ||
            facts.prNumber !== Number(o.number) ||
            !("matchHead" in facts) ||
            facts.matchHead !== o.matchHead ||
            !("headRefName" in facts) ||
            typeof facts.headRefName !== "string" ||
            !("baseRefName" in facts) ||
            facts.baseRefName !== DEV ||
            !("before" in facts) ||
            !validPrFacts(facts.before) ||
            !("after" in facts) ||
            !validPrFacts(facts.after) ||
            [facts.before, facts.after].some((pr) => pr.number !== Number(o.number) ||
                prRepoSlug(pr.url) !== o.repo ||
                pr.headRefName !== facts.headRefName ||
                pr.baseRefName !== DEV) ||
            facts.before.headRefOid !== o.matchHead ||
            facts.before.state !== "OPEN")
            return stop(EXIT_GH_FAILED, "merge facts scope or independent post-attempt reread is unavailable or mismatched");
        before = { kind: "ok", pr: facts.before };
        afterFacts = facts.after;
    }
    else
        before = read();
    if (before.kind === "unavailable") {
        log(`${before.message} — merge through merge_pull_request with this subject and an empty body`);
        return result(EXIT.USE_MCP, undefined, false);
    }
    if (before.kind === "failed") {
        log(before.message);
        return stop(EXIT_GH_FAILED, before.message);
    }
    if (before.pr?.state === "MERGED")
        return result(EXIT.OK, before.pr, true);
    if (before.pr?.baseRefName !== DEV) {
        log(`refusing to merge PR ${o.number}: its base is ${before.pr?.baseRefName ?? "unknown"}, not ${DEV} — bkit merges into ${DEV} only, releases stay manual`);
        return result(EXIT_BASE_NOT_DEV, before.pr, false);
    }
    if (o.shipRetry &&
        (before.pr.number !== Number(o.number) ||
            (o.repo !== undefined && prRepoSlug(before.pr.url) !== o.repo)))
        return stop(EXIT_GH_FAILED, "merge pre-attempt PR repository or number scope mismatch", before.pr);
    if (o.shipRetry && before.pr.headRefOid !== o.matchHead)
        return classify(before.pr);
    if (afterFacts !== undefined)
        return classify(afterFacts);
    const args = ["pr", "merge", o.number, "--squash", "--subject", o.subject, "--body", ""];
    if (o.repo !== undefined)
        args.push("--repo", o.repo);
    if (o.deleteBranch === true)
        args.push("--delete-branch");
    if (o.matchHead !== undefined)
        args.push("--match-head-commit", o.matchHead);
    const merged = runGh(cwd, args);
    if (ghUnavailable(merged)) {
        log("gh unavailable for gh pr merge — merge through merge_pull_request with this subject and an empty body");
        return result(EXIT.USE_MCP, before.pr, false);
    }
    if (!merged.ok)
        log(`gh pr merge ${o.number} failed: ${merged.stderr || `exit ${String(merged.status)}`}`);
    const after = read();
    if (after.kind !== "ok") {
        return stop(EXIT_GH_FAILED, `merge state reread unavailable: ${after.message}`);
    }
    if (o.shipRetry &&
        (after.pr?.number !== Number(o.number) ||
            after.pr.headRefName !== before.pr.headRefName ||
            (o.repo !== undefined && prRepoSlug(after.pr.url) !== o.repo)))
        return stop(EXIT_GH_FAILED, "merge post-attempt PR repository, number or branch scope mismatch", after.pr);
    // A retarget between the base check and the merge is caught here, loudly.
    if (after.pr?.state === "MERGED" && after.pr.baseRefName !== DEV) {
        log(`INTEGRITY FAILURE: PR ${o.number} merged into ${after.pr.baseRefName ?? "an unknown base"}, not ${DEV} — its base changed after the check; revert the merge`);
        const r = result(EXIT_BASE_NOT_DEV, after.pr, false);
        return { ...r, out: { ...r.out, verdict: "FAIL", failures: 1 } };
    }
    return classify(after.pr);
}
/**
 * What ship does after `merge --ship-retry`. A retried refusal counts this attempt, whose
 * `ship-merge-pr` row is not written yet.
 */
function mergeRoute(o) {
    const fixed = (next) => ({ next, nextStep: null, limitNext: null });
    const { code, out } = o.result;
    if (out.state === "MERGED")
        return fixed("merged");
    if (code === EXIT.USE_MCP)
        return fixed(null);
    if (out.route !== "revalidate" && out.route !== "integrate")
        return fixed("failure");
    const within = out.route === "revalidate" ? "step-9" : "step-3";
    return {
        ...shipMergeRoute({
            cwd: o.cwd,
            file: o.file,
            within,
            limitNext: within,
            extraAttempts: 1,
            log: o.log,
        }),
        nextStep: null,
        ...(out.route === "revalidate"
            ? { reconcileRequired: true, revalidateReason: "gate-refusal" }
            : {}),
    };
}
/** Whether dev demands status checks (ruleset or branch protection): CI must then pass at the PR head. */
export function devRequiresChecks(gh, repo) {
    const rules = gh(["api", `repos/${repo}/rules/branches/dev`]);
    const read = rules.ok ? parseJson(rules.stdout) : { ok: false };
    const list = read.ok && Array.isArray(read.value) ? read.value : [];
    const hasCheckRule = list.some((r) => r !== null &&
        typeof r === "object" &&
        r.type === "required_status_checks");
    if (hasCheckRule)
        return true;
    return gh(["api", `repos/${repo}/branches/dev/protection/required_status_checks`]).ok;
}
/**
 * Request a server-side base-into-head refresh. GitHub authors the merge commit,
 * so bkit cannot set its message and there is no local head to read back. Ship
 * does not call it: its Step 4 merges origin/dev locally (`branches sync --merge`). gh missing →
 * EXIT.USE_MCP (route through `update_pull_request_branch`).
 *
 * `onlyIfRequired`: refresh only when dev requires status checks. Otherwise the
 * PR merges at the head CI already passed at, and the dev push run tests the
 * merged result — a refresh would only re-run CI on the same feature change.
 */
export function updateBranch(cwd, number, log, o = {}) {
    if (o.onlyIfRequired === true) {
        const repo = resolveOwnerRepo(cwd)?.ownerRepo;
        let ghMissing = false;
        const gh = (args) => {
            const res = runGh(cwd, args);
            if (ghUnavailable(res))
                ghMissing = true;
            return res;
        };
        const required = repo === undefined || devRequiresChecks(gh, repo);
        if (ghMissing) {
            log("gh unavailable to read dev's required checks — update the branch through update_pull_request_branch");
            return { code: EXIT.USE_MCP, out: null };
        }
        if (!required) {
            log(`dev requires no status checks — PR ${number} merges at the head CI passed at; the dev push run tests the merged result`);
            return { code: EXIT.OK, out: { number, updated: false } };
        }
        if (repo === undefined)
            log("cannot resolve the repo to read dev's required checks — updating");
    }
    const res = runGh(cwd, ["pr", "update-branch", number]);
    if (ghUnavailable(res)) {
        log("gh unavailable for gh pr update-branch — update the branch through update_pull_request_branch");
        return { code: EXIT.USE_MCP, out: null };
    }
    if (!res.ok) {
        const detail = res.stderr.split("\n").at(-1) || `exit ${String(res.status)}`;
        log(`gh pr update-branch ${number} failed: ${detail} (403 = actions:write scope, network, branch protection) — PR head NOT integrated`);
        return { code: EXIT_GH_FAILED, out: null };
    }
    return { code: EXIT.OK, out: { number, updated: true } };
}
// ---------------------------------------------------------------------------
// checks
// ---------------------------------------------------------------------------
/** Exit code (checks): the PR's check rollup could not be read. */
export const EXIT_CHECKS_UNREADABLE = 4;
/** Conclusions / states a finished check may carry and still count as passing. */
const PASS_STATES = new Set(["SUCCESS", "NEUTRAL", "SKIPPED"]);
/** Conclusions of a check that finished without running to a verdict: it neither passed nor went red. */
const NO_VERDICT_STATES = new Set(["CANCELLED", "ACTION_REQUIRED", "STALE"]);
/**
 * The PR's check rollup, classified (ship Step 2's post-open assert). `green` only
 * when at least one check exists and none is failed, cancelled or pending. A check run is
 * open until `status` = `COMPLETED`; a commit status is open while its `state` is
 * `PENDING` / `EXPECTED`. gh missing → EXIT.USE_MCP (read the check runs through
 * `pull_request_read` `get_check_runs`, or `actions_list` runs for the head SHA).
 */
export function checksFor(cwd, number, log) {
    const res = runGh(cwd, ["pr", "view", number, "--json", "statusCheckRollup"]);
    if (ghUnavailable(res)) {
        log("gh unavailable for gh pr view --json statusCheckRollup — read the check runs through pull_request_read (get_check_runs), or actions_list runs for the head SHA");
        return { code: EXIT.USE_MCP, out: null };
    }
    if (!res.ok) {
        log(`gh pr view ${number} failed: ${res.stderr.split("\n").at(-1) || `exit ${String(res.status)}`}`);
        return { code: EXIT_CHECKS_UNREADABLE, out: null };
    }
    const parsed = parseJson(res.stdout);
    if (!parsed.ok) {
        log("gh pr view printed no JSON");
        return { code: EXIT_CHECKS_UNREADABLE, out: null };
    }
    const rawRollup = parsed.value.statusCheckRollup;
    const checks = (Array.isArray(rawRollup) ? rawRollup : []);
    let passing = 0;
    let failed = 0;
    let cancelled = 0;
    let pending = 0;
    const failing = [];
    for (const c of checks) {
        const name = String(c.name ?? c.context ?? "").trim();
        const status = String(c.status ?? "").toUpperCase();
        const state = String(c.state ?? "").toUpperCase();
        const conclusion = String(c.conclusion ?? "").toUpperCase();
        // A check run carries `status`; a commit status carries `state`.
        const open = status !== "" ? status !== "COMPLETED" : state === "PENDING" || state === "EXPECTED";
        if (open) {
            pending++;
        }
        else if (PASS_STATES.has(conclusion || state)) {
            passing++;
        }
        else if (NO_VERDICT_STATES.has(conclusion || state)) {
            cancelled++;
        }
        else {
            failed++;
            if (name)
                failing.push(name);
        }
    }
    const green = checks.length > 0 && failed === 0 && cancelled === 0 && pending === 0;
    const out = {
        number,
        total: checks.length,
        passing,
        failed,
        cancelled,
        pending,
        green,
        failing,
    };
    if (!green)
        log(`PR ${number} is not green: ${String(failed)} failed, ${String(cancelled)} cancelled, ${String(pending)} pending, ${String(checks.length)} total`);
    return { code: green ? EXIT.OK : EXIT.NO, out };
}
/** The latest row of `type` in the log, or undefined. */
const lastRow = (rows, type) => rows.filter((r) => r.type === type).at(-1);
/** A capability value as the shell compared it: by its string form. */
function capability(v) {
    const s = String(v);
    return s === "true" ? true : s === "false" ? false : null;
}
export const EXIT_UNREADABLE_COMMIT = 3;
/** Exit code (transport-row --scan): the landed commit's message could not be read. */
export const EXIT_SCAN_UNREADABLE = 8;
/**
 * Scan a landed commit's BODY for a CI-suppressing token. The subject is skipped on
 * purpose: a docs-only close carries `bkit [skip ci]` there by convention. The
 * defect is a squash body that concatenates branch commit subjects and so inherits
 * a token nobody meant to put on the shared branch.
 */
function scanBody(ctx) {
    const sha = refFlag(ctx.flags.sha, "sha");
    const remote = str(ctx.flags.remoteRef);
    if (remote !== undefined) {
        const fetched = runGit(ctx.cwd, ["fetch", "origin", refFlag(remote, "remote-ref")]);
        if (!fetched.ok)
            ctx.log(`git fetch origin ${remote} failed — scanning what is local`);
    }
    const token = bodySkipToken(ctx.cwd, sha);
    if (token === undefined) {
        ctx.log(`could not read the commit message for ${sha}`);
        return EXIT_UNREADABLE_COMMIT;
    }
    if (token)
        ctx.log(`landed commit ${sha} body inherited a CI-suppression token ${token}`);
    ctx.emit({ sha, scanResult: token ? "skip-token-found" : "clean", token });
    return token ? EXIT.NO : EXIT.OK;
}
const TRANSPORTS = ["git", "gh", "mcp"];
/**
 * A close that went through a mapped MCP tool while Step 1 recorded `gh` as
 * unavailable must have written a `transport-fallback` row. Only `mcp` is checked:
 * a `git` close needs no `gh`, so a laptop that never ran `gh auth login` closes fine.
 */
export function crossCheckFile(file, transport, log) {
    return crossCheckRows(readStatusRows(file), file, transport, log);
}
/** crossCheckFile over rows already read; `label` names where they came from. */
export function crossCheckRows(rows, label, transport, log) {
    if (!TRANSPORTS.includes(transport)) {
        throw new CommandError(EXIT.USAGE, `--transport must be ${TRANSPORTS.join(", ")}`);
    }
    const runtimeGithubCli = capability(lastRow(rows, "runtime-resolved")?.runtimeGithubCli);
    const fallbackRows = rows.filter((r) => r.type === "transport-fallback").length;
    const violated = runtimeGithubCli === false && transport === "mcp" && fallbackRows === 0;
    if (violated) {
        log(`runtime-resolved logged runtimeGithubCli=false and this close used transport mcp, but no transport-fallback row exists in ${label}`);
    }
    return { ok: !violated, runtimeGithubCli, transport, fallbackRows };
}
function crossCheck(ctx) {
    const r = crossCheckFile(statusFile(ctx), String(ctx.flags.transport), ctx.log);
    ctx.emit({ ...r });
    return r.ok ? EXIT.OK : EXIT.NO;
}
/** Append a `close-transport` row: which close shape landed which commit, and its body scan. */
export function closeTransportRow(file, o) {
    if (!SHAPES.includes(o.shape))
        throw new CommandError(EXIT.USAGE, `--shape must be ${SHAPES.join(", ")}`);
    if (!SCAN_RESULTS.includes(o.scanResult))
        throw new CommandError(EXIT.USAGE, `--scan-result must be ${SCAN_RESULTS.join(", ")}`);
    if (o.sha === "")
        throw new CommandError(EXIT.USAGE, "--kind=close needs a non-empty --sha");
    if (!fs.existsSync(file))
        throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
    const row = {
        type: "close-transport",
        shape: o.shape,
        sha: o.sha,
        scanResult: o.scanResult,
        at: statusTimestamp(),
    };
    fs.appendFileSync(file, appendLine(row));
    return row;
}
const SHAPES = ["local", "pr", "push"];
const SCAN_RESULTS = ["clean", "skip-token-found"];
function nonEmpty(ctx, flag, key, allowed) {
    const v = str(ctx.flags[key]);
    if (v === undefined || v === "") {
        throw new CommandError(EXIT.USAGE, `--kind=${String(ctx.flags.kind)} needs a non-empty --${flag}`);
    }
    if (allowed && !allowed.includes(v)) {
        throw new CommandError(EXIT.USAGE, `--${flag} must be ${allowed.join(", ")}`);
    }
    return v;
}
function transportRow(ctx) {
    const kind = String(ctx.flags.kind);
    const file = statusFile(ctx);
    if (kind === "close" && (ctx.flags.scan === true || ctx.flags.crossCheck !== undefined)) {
        return auditedClose(ctx, file);
    }
    let row;
    if (kind === "fallback") {
        row = {
            type: "transport-fallback",
            from: nonEmpty(ctx, "from", "from"),
            to: nonEmpty(ctx, "to", "to"),
            reason: nonEmpty(ctx, "reason", "reason"),
            assertedBy: nonEmpty(ctx, "asserted-by", "assertedBy"),
            at: statusTimestamp(),
        };
    }
    else if (kind === "close") {
        row = {
            type: "close-transport",
            shape: nonEmpty(ctx, "shape", "shape", SHAPES),
            sha: nonEmpty(ctx, "sha", "sha"),
            scanResult: nonEmpty(ctx, "scan-result", "scanResult", SCAN_RESULTS),
            at: statusTimestamp(),
        };
    }
    else {
        throw new CommandError(EXIT.USAGE, "--kind must be fallback or close");
    }
    if (!fs.existsSync(file))
        throw new CommandError(EXIT_NO_STATUS, `${file} does not exist`);
    fs.appendFileSync(file, appendLine(row));
    ctx.emit({ row });
    return EXIT.OK;
}
/**
 * The whole close audit in one call: scan the landed commit's body (`--scan`),
 * cross-check the transport (`--cross-check`), write the close-transport row, and
 * refuse (exit 1) a landed body carrying a skip token — after recording it.
 */
function auditedClose(ctx, file) {
    const sha = refFlag(ctx.flags.sha, "sha");
    const shape = nonEmpty(ctx, "shape", "shape", SHAPES);
    let scanResult = str(ctx.flags.scanResult);
    if (ctx.flags.scan === true) {
        const remote = str(ctx.flags.remoteRef);
        if (remote !== undefined &&
            !runGit(ctx.cwd, ["fetch", "origin", refFlag(remote, "remote-ref")]).ok)
            ctx.log(`git fetch origin ${remote} failed — scanning what is local`);
        const token = bodySkipToken(ctx.cwd, sha);
        if (token === undefined) {
            ctx.log(`post-close body scan could not read ${sha}`);
            return EXIT_SCAN_UNREADABLE;
        }
        scanResult = token ? "skip-token-found" : "clean";
    }
    if (scanResult === undefined)
        throw new CommandError(EXIT.USAGE, "give --scan or --scan-result");
    const transport = str(ctx.flags.crossCheck);
    if (transport !== undefined) {
        const check = crossCheckFile(file, transport, ctx.log);
        if (!check.ok) {
            ctx.log("close transport cross-check failed");
            return EXIT.NO;
        }
    }
    const row = closeTransportRow(file, { shape, sha, scanResult });
    ctx.emit({ row });
    if (scanResult !== "clean") {
        ctx.log(`landed commit ${sha} inherited a CI-suppression token in its body`);
        return EXIT.NO;
    }
    return EXIT.OK;
}
// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------
const HEAD_FLAG = {
    name: "head",
    type: "string",
    help: "head branch (default: the current branch)",
};
const BASE_FLAG = { name: "base", type: "string", help: "base branch (default dev)" };
export const prsCommand = {
    noun: "prs",
    summary: "Open and probe pull requests, and audit the close transport.",
    verbs: {
        open: {
            summary: "Open a PR whose body carries the bkit:issue / bkit:fid marker, titled with the one line its --title-file holds, so the title never passes through a shell command (exit 2: the file is missing, empty or more than one line; exit 80: use MCP).",
            use: "workflow",
            flags: [
                { name: "fid", type: "string", required: true, help: "feature id" },
                {
                    name: "title-file",
                    type: "string",
                    required: true,
                    help: "plain-text file holding the one-line PR title (no skip-CI token); surrounding whitespace is trimmed",
                },
                {
                    name: "issue",
                    type: "string",
                    help: "issue id for the marker (github: 123 or #123; linear / jira: ABC-123)",
                },
                BASE_FLAG,
                HEAD_FLAG,
                { name: "plan", type: "string", help: "plan path named in the body, when the file exists" },
                {
                    name: "note",
                    type: "string",
                    repeatable: true,
                    help: "line placed above the plan path in the bkit block",
                },
                {
                    name: "existing",
                    type: "string",
                    help: "an open PR already on --head: fail (default, exit 3) | reuse",
                },
                {
                    name: "file",
                    type: "string",
                    help: "status.jsonl: record the open as an engine-action row; a re-run this run reuses that PR (needs --workflow)",
                },
                { name: "workflow", type: "string", help: "--file: the workflow, for the run number" },
            ],
            output: {
                created: "true when this run created the PR",
                useMcp: "true when gh is unavailable: create it through MCP with title/base/head and the body read from bodyFile",
                number: "PR number, or null",
                url: "PR URL, or null",
                base: "base branch (read back from the PR when created)",
                head: "head branch",
                title: "PR title",
                body: "PR body, marker first",
                bodyFile: "useMcp only: absolute path of a file holding `body` byte-for-byte (the MCP fallback reads it); absent otherwise",
            },
            exitCodes: {
                [EXIT_PR_EXISTS]: "--head already has an open PR (with --existing=fail)",
                [EXIT_SKIP_CI_TITLE]: "the title carries a CI-suppressing token",
                [EXIT_GH_FAILED]: "gh errored (probe, create after one retry, or read-back)",
                [EXIT_WRONG_BASE]: "the created PR's base is not --base",
                [EXIT_BASE_MAIN]: `--base is ${MAIN}: bkit opens PRs into ${DEV} only (no gh call made)`,
            },
            run: (ctx) => {
                const existing = str(ctx.flags.existing);
                if (existing !== undefined && !["fail", "reuse"].includes(existing)) {
                    throw new CommandError(EXIT.USAGE, "--existing must be fail or reuse");
                }
                return openPr(ctx);
            },
        },
        probe: {
            summary: "The open (or open-then-merged) PR for a branch, or one PR by number.",
            use: "by-hand",
            flags: [
                HEAD_FLAG,
                { name: "base", type: "string", help: "only PRs into this base (default: any base)" },
                { name: "state", type: "string", help: "open (default) | all: OPEN wins, then MERGED" },
                { name: "number", type: "string", help: "read this PR instead of listing by --head" },
                {
                    name: "ship-entry",
                    type: "boolean",
                    help: "qualify a merged PR against fresh local and remote feature tips before resuming ship",
                },
                {
                    name: "owner-repo",
                    type: "string",
                    help: "owner/repo scope for ship entry and MCP facts",
                },
                {
                    name: "facts-file",
                    type: "string",
                    help: "ship entry: scoped MCP JSON {ownerRepo, headRefName, baseRefName, pr}, used without gh",
                },
            ],
            output: PR_OUTPUT_KEYS,
            exitCodes: { 4: "gh errored — the probe could not answer" },
            run: (ctx) => {
                const state = str(ctx.flags.state) ?? "open";
                if (state !== "open" && state !== "all") {
                    throw new CommandError(EXIT.USAGE, "--state must be open or all");
                }
                const number = str(ctx.flags.number);
                if (number !== undefined && !/^[1-9][0-9]*$/.test(number)) {
                    throw new CommandError(EXIT.USAGE, "--number must be a PR number");
                }
                const factsFile = str(ctx.flags.factsFile);
                const facts = factsFile === undefined
                    ? undefined
                    : parseJson(fs.readFileSync(path.resolve(ctx.cwd, factsFile), "utf-8"));
                if (facts !== undefined && !facts.ok)
                    throw new CommandError(EXIT.USAGE, "ship PR facts file is not valid JSON");
                const res = probePr(ctx.cwd, {
                    number,
                    state,
                    head: number !== undefined
                        ? undefined
                        : ctx.flags.head === undefined
                            ? currentBranch(ctx.cwd)
                            : refFlag(ctx.flags.head, "head"),
                    base: ctx.flags.base === undefined ? undefined : refFlag(ctx.flags.base, "base"),
                    repo: str(ctx.flags.ownerRepo),
                    shipEntry: ctx.flags.shipEntry === true,
                    facts: facts?.ok === true ? facts.value : undefined,
                });
                if (res.kind !== "ok") {
                    ctx.log(res.message);
                    return res.kind === "unavailable" ? EXIT.USE_MCP : 4;
                }
                ctx.emit(prOutput(res.pr));
                return res.pr ? EXIT.OK : EXIT.NO;
            },
        },
        merge: {
            summary: "Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back; with --ship-retry --file it prints next, nextStep and limitNext.",
            use: "workflow",
            flags: [
                {
                    name: "ship-retry",
                    type: "boolean",
                    help: "ship only: classify independently re-read merge refusals as revalidate (9), integrate (10), or stop (7)",
                },
                {
                    name: "facts-file",
                    type: "string",
                    help: "with --ship-retry: scoped pre-attempt and independent post-attempt MCP PR facts; classify without another mutation",
                },
                {
                    name: "owner-repo",
                    type: "string",
                    help: "owner/repo for the merge and scoped MCP facts",
                },
                { name: "number", type: "string", required: true, help: "the PR number" },
                {
                    name: "subject",
                    type: "string",
                    help: "squash subject (default: the PR title + ` (#N)`)",
                },
                {
                    name: "match-head",
                    type: "string",
                    help: "--match-head-commit SHA: GitHub refuses the merge when the head moved",
                },
                { name: "delete-branch", type: "boolean", help: "delete the head branch after the merge" },
                {
                    name: "label",
                    type: "string",
                    repeatable: true,
                    help: "a label the issue carries now: bkit:auto appends ` bkit [auto route]` to the subject",
                },
                {
                    name: "expect-merged",
                    type: "boolean",
                    help: "exit 7 when the PR did not reach MERGED (default: report it, exit 0)",
                },
                {
                    name: "file",
                    type: "string",
                    help: "with --ship-retry: status.jsonl, to print the next ship route against ship.merge",
                },
            ],
            output: {
                merged: "the PR is MERGED",
                alreadyMerged: "it was MERGED before this call (no merge ran)",
                state: "OPEN | MERGED | CLOSED, or null when unread",
                mergeCommitOid: "the squash commit, or null",
                subject: "the squash subject used",
                verdict: "PASS when merged, else FAIL",
                failures: "0 when merged, else 1",
                route: "--ship-retry: merged | revalidate | integrate | stop",
                reason: "--ship-retry: the reread decision or refusal",
                next: "--ship-retry --file: merged | step-9 | step-3 | ask | failure; null on exit 80; absent when the merge count cannot be read",
                nextStep: "--ship-retry --file: null",
                limitNext: "next = ask: the route a further allowance takes (step-9 | step-3)",
                reconcileRequired: "--ship-retry --file, route revalidate: true",
                revalidateReason: "--ship-retry --file, route revalidate: gate-refusal",
                mergeRounds: "revalidate / integrate: arrivals counted against ship.merge, this one included",
                mergeMax: "revalidate / integrate: the ship.merge limit, allowances included",
                mergeAsk: "revalidate / integrate: the ship.merge ask setting, false when headless",
            },
            exitCodes: {
                [EXIT_GH_FAILED]: "gh could not read the PR",
                [EXIT_NOT_MERGED]: "--expect-merged and the PR did not reach MERGED",
                [EXIT_BASE_NOT_DEV]: `the PR's base is not ${DEV}, or could not be read — nothing merged`,
                9: "--ship-retry: PR head moved; revalidate",
                10: "--ship-retry: new dev conflict; integrate",
            },
            run: (ctx) => {
                const number = String(ctx.flags.number);
                if (!/^[1-9][0-9]*$/.test(number))
                    throw new CommandError(EXIT.USAGE, "--number must be a PR number");
                const factsPath = str(ctx.flags.factsFile);
                const parsed = factsPath === undefined
                    ? undefined
                    : parseJson(fs.readFileSync(path.resolve(ctx.cwd, factsPath), "utf-8"));
                if (parsed !== undefined && !parsed.ok)
                    throw new CommandError(EXIT.USAGE, "merge facts JSON is unreadable");
                const facts = parsed?.ok ? parsed.value : undefined;
                const file = ctx.flags.shipRetry === true ? str(ctx.flags.file) : undefined;
                let subject = str(ctx.flags.subject);
                if (subject === undefined) {
                    const candidate = typeof facts === "object" && facts !== null && "before" in facts
                        ? facts.before
                        : undefined;
                    const pr = facts !== undefined
                        ? validPrFacts(candidate)
                            ? { kind: "ok", pr: candidate }
                            : { kind: "failed", message: "merge facts pre-attempt PR is unreadable" }
                        : probePr(ctx.cwd, { number, state: "open", repo: str(ctx.flags.ownerRepo) });
                    if (pr.kind === "unavailable") {
                        ctx.log(`${pr.message} — merge through merge_pull_request`);
                        if (file !== undefined)
                            ctx.emit({ next: null });
                        return EXIT.USE_MCP;
                    }
                    if (pr.kind === "failed" || !pr.pr) {
                        ctx.log(pr.kind === "failed" ? pr.message : `PR #${number} not found`);
                        return EXIT_GH_FAILED;
                    }
                    subject = `${pr.pr.title.replace(FORCE_BUILD_TAG, "")} (#${number})`;
                }
                if ((ctx.flags.label ?? []).includes(AUTO_LABEL))
                    subject += AUTO_ROUTE_SUFFIX;
                const r = mergePr(ctx.cwd, {
                    number,
                    subject,
                    matchHead: str(ctx.flags.matchHead),
                    deleteBranch: ctx.flags.deleteBranch === true,
                    shipRetry: ctx.flags.shipRetry === true,
                    repo: str(ctx.flags.ownerRepo),
                    facts,
                }, ctx.log);
                ctx.emit({
                    ...r.out,
                    ...(file === undefined
                        ? {}
                        : mergeRoute({ cwd: ctx.cwd, file, result: r, log: ctx.log })),
                });
                if (r.code !== EXIT.OK)
                    return r.code;
                return ctx.flags.expectMerged === true && !r.out.merged ? EXIT_NOT_MERGED : EXIT.OK;
            },
        },
        "update-branch": {
            summary: "Refresh a PR's head from its base server-side (exit 80: use update_pull_request_branch).",
            use: "workflow",
            flags: [
                { name: "number", type: "string", required: true, help: "the PR number" },
                {
                    name: "only-if-required",
                    type: "boolean",
                    help: "skip the update (updated: false) when dev requires no status checks",
                },
            ],
            output: {
                number: "the PR number",
                updated: "the update request succeeded (true even when already up to date); false when --only-if-required skipped it",
            },
            exitCodes: {
                [EXIT_GH_FAILED]: "gh could not update the branch (403 = actions:write scope)",
            },
            run: (ctx) => {
                const number = String(ctx.flags.number);
                if (!/^[1-9][0-9]*$/.test(number))
                    throw new CommandError(EXIT.USAGE, "--number must be a PR number");
                const r = updateBranch(ctx.cwd, number, ctx.log, {
                    onlyIfRequired: ctx.flags.onlyIfRequired === true,
                });
                if (r.out)
                    ctx.emit(r.out);
                return r.code;
            },
        },
        checks: {
            summary: "A PR's check rollup, classified: green when present and none failed, cancelled or pending (exit 80: use MCP).",
            use: "by-hand",
            flags: [{ name: "number", type: "string", required: true, help: "the PR number" }],
            output: {
                number: "the PR number",
                total: "checks in the rollup",
                passing: "checks that finished successfully (SUCCESS | NEUTRAL | SKIPPED)",
                failed: "checks that finished unsuccessfully",
                pending: "checks not yet finished",
                green: "total > 0 and no check failed or pending",
                failing: "names of the failed checks",
            },
            exitCodes: {
                [EXIT_CHECKS_UNREADABLE]: "gh could not read the PR's check rollup",
            },
            run: (ctx) => {
                const number = String(ctx.flags.number);
                if (!/^[1-9][0-9]*$/.test(number))
                    throw new CommandError(EXIT.USAGE, "--number must be a PR number");
                const r = checksFor(ctx.cwd, number, ctx.log);
                if (r.out)
                    ctx.emit({ ...r.out });
                return r.code;
            },
        },
        "verbose-ci": {
            summary: "Add ` bkit [verbose ci]` to a PR title, or strip it (with an optional `bkit ` prefix); a no-op when already so.",
            use: "workflow",
            flags: [
                { name: "number", type: "string", required: true, help: "the PR number" },
                { name: "state", type: "string", required: true, help: "on | off" },
            ],
            output: {
                title: "the PR title now",
                changed: "the title was edited",
            },
            exitCodes: { [EXIT_GH_FAILED]: "gh could not read or edit the PR" },
            run: (ctx) => {
                const number = String(ctx.flags.number);
                if (!/^[1-9][0-9]*$/.test(number))
                    throw new CommandError(EXIT.USAGE, "--number must be a PR number");
                const state = String(ctx.flags.state);
                if (!["on", "off"].includes(state))
                    throw new CommandError(EXIT.USAGE, "--state must be on or off");
                const pr = probePr(ctx.cwd, { number, state: "open" });
                if (pr.kind === "unavailable") {
                    ctx.log(`${pr.message} — edit the title through update_pull_request`);
                    return EXIT.USE_MCP;
                }
                if (pr.kind === "failed" || !pr.pr) {
                    ctx.log(pr.kind === "failed" ? pr.message : `PR #${number} not found`);
                    return EXIT_GH_FAILED;
                }
                const title = pr.pr.title;
                const has = title.includes("[verbose ci]");
                const next = state === "on"
                    ? has
                        ? title
                        : `${title} bkit [verbose ci]`
                    : title.replace(/ ?(bkit )?\[verbose ci\]/, "");
                if (next === title) {
                    ctx.emit({ title, changed: false });
                    return EXIT.OK;
                }
                const edit = runGh(ctx.cwd, ["pr", "edit", number, "--title", next]);
                if (ghUnavailable(edit)) {
                    ctx.log("gh unavailable for gh pr edit — edit the title through update_pull_request");
                    return EXIT.USE_MCP;
                }
                if (!edit.ok) {
                    ctx.log(`gh pr edit ${number} failed: ${edit.stderr}`);
                    return EXIT_GH_FAILED;
                }
                ctx.emit({ title: next, changed: true });
                return EXIT.OK;
            },
        },
        "scan-body": {
            summary: "Check a landed commit's body (not its subject) for a CI-suppressing token.",
            use: "by-hand",
            flags: [
                { name: "sha", type: "string", required: true, help: "the landed commit" },
                {
                    name: "remote-ref",
                    type: "string",
                    help: "fetch origin <ref> first (the close merged server-side), e.g. dev",
                },
            ],
            output: {
                sha: "the commit scanned",
                scanResult: "clean | skip-token-found",
                token: "the token found, or null",
            },
            exitCodes: { [EXIT_UNREADABLE_COMMIT]: "the commit message could not be read" },
            run: scanBody,
        },
        "cross-check": {
            summary: "An mcp close with gh recorded unavailable must have a transport-fallback row.",
            use: "workflow",
            flags: [
                FILE_FLAG,
                {
                    name: "transport",
                    type: "string",
                    required: true,
                    help: "how the close landed: git | gh | mcp",
                },
            ],
            output: {
                ok: "false when the fallback row is missing",
                runtimeGithubCli: "runtimeGithubCli of the latest runtime-resolved row, or null",
                transport: "the transport checked",
                fallbackRows: "transport-fallback rows in the log",
            },
            exitCodes: { [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON" },
            run: crossCheck,
        },
        "transport-row": {
            summary: "Append a transport-fallback or close-transport audit row to status.jsonl.",
            use: "workflow",
            flags: [
                FILE_FLAG,
                { name: "kind", type: "string", required: true, help: "fallback | close" },
                { name: "from", type: "string", help: "fallback: the gh command that was unavailable" },
                { name: "to", type: "string", help: "fallback: the MCP tool used instead" },
                { name: "reason", type: "string", help: "fallback: why, e.g. runtimeGithubCli=false" },
                {
                    name: "asserted-by",
                    type: "string",
                    help: "fallback: how the fallback's effect was re-read",
                },
                { name: "shape", type: "string", help: "close: local | pr | push" },
                { name: "sha", type: "string", help: "close: the landed commit" },
                { name: "scan-result", type: "string", help: "close: clean | skip-token-found" },
                {
                    name: "scan",
                    type: "boolean",
                    help: "close: scan --sha's body for a skip token instead of --scan-result; a token found is recorded, then exit 1",
                },
                { name: "remote-ref", type: "string", help: "close --scan: fetch origin <ref> first" },
                {
                    name: "cross-check",
                    type: "string",
                    help: "close: first cross-check this transport (git | gh | mcp) against the runtime row; failing it exits 1 unrecorded",
                },
            ],
            output: { row: "the appended row" },
            exitCodes: {
                [EXIT_NO_STATUS]: "status.jsonl does not exist",
                [EXIT_SCAN_UNREADABLE]: "--scan: the commit message could not be read",
            },
            run: transportRow,
        },
    },
};
