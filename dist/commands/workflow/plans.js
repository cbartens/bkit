// bkit plans parse|comment — design Step 11: read the organised design's
// `## Suggested Workstreams` and `## Suggested Plans` and build the advisory comment
// for the feature's own issue.
//
// A workstream is a logical unit of the design; a plan is the filed unit (one issue,
// one plan doc, one branch / PR) covering one or more workstreams. Advisory only.
// Workflows never create tracker issues, comment on another issue, or set blockers,
// so nothing here matches plans to issues or builds blocked-by bodies. The tracker
// write itself stays an MCP call in the workflow; this prepares its body.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { CommandError, EXIT, git, parseWorktreeHolding, repoRoot, runGit, sessionCheckout, } from "../lib.js";
import { fidShipped } from "../../checks/before/repo.js";
import { withCleanup } from "../ci/ci.js";
import { extractSensitiveChanges, isBreakingChangesConfirmed, normalizeSensitiveLines, } from "./plan-blocks.js";
import { FID_PATTERNS } from "./fids.js";
import { gitRaw, nulList } from "./ledgers.js";
import { EXIT_SPLIT_BUCKET, resolveMonth, workflowLockFresh, workflowLockLive } from "./locks.js";
import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, readContainedText, } from "./open-decision.js";
import { parseStatusLines } from "../../ledgers/status.js";
import { readTextFile } from "../../shared/json.js";
import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, issueClosed, stampMarker, trackerTarget, } from "./tracker.js";
/** Exit code: no workstream parsed — the workflow's Failure Path. */
export const EXIT_NONE = 3;
const HEADING = /^(#{1,6})\s+(.*?)\s*$/;
const INLINE = /^\W*(Requires|Covers)\W*:\**\s*(.*)$/i;
/**
 * Every `### {PREFIX}-{N}: {NAME}` block under the LAST `## {title}` heading (the
 * organise step appends it after a verbatim copy of the design), with the first
 * value line of each `####` subsection. An inline `Requires: [...]` or `Covers: [...]`
 * line directly under the block heading is read too.
 */
function sectionBlocks(md, title, prefix) {
    const lines = md.split("\n");
    let start = -1;
    lines.forEach((l, i) => {
        if (new RegExp(`^##\\s+${title}\\s*$`).test(l))
            start = i;
    });
    if (start === -1)
        return [];
    const blockHeading = new RegExp(`^###\\s+${prefix}-(\\d+):\\s*(.*?)\\s*$`);
    const out = [];
    let current;
    /** The `####` subsection the line sits in; undefined directly under the block heading. */
    let sub;
    for (const line of lines.slice(start + 1)) {
        const h = HEADING.exec(line);
        if (h && h[1].length <= 2)
            break;
        const b = blockHeading.exec(line);
        if (b) {
            current = { n: Number(b[1]), name: b[2], fields: {} };
            sub = undefined;
            out.push(current);
            continue;
        }
        if (!current)
            continue;
        if (h) {
            sub = h[2].toLowerCase();
            continue;
        }
        const inline = sub === undefined ? INLINE.exec(line) : null;
        const key = sub ?? inline?.[1].toLowerCase();
        const value = (sub === undefined ? inline?.[2] : line)?.trim();
        if (key !== undefined && value && current.fields[key] === undefined)
            current.fields[key] = value;
    }
    return out;
}
const ids = (text, prefix) => text.match(new RegExp(`${prefix}-\\d+`, "g")) ?? [];
/** Every `### WS-{N}: {NAME}` block under the last `## Suggested Workstreams`, with its `Requires`. */
export function parseWorkstreams(md) {
    return sectionBlocks(md, "Suggested Workstreams", "WS").map((b) => {
        const requiresText = b.fields.requires ?? "";
        return {
            id: `WS-${b.n}`,
            n: b.n,
            name: b.name,
            requires: ids(requiresText, "WS"),
            requiresText,
        };
    });
}
/**
 * Every `### P-{N}: {NAME}` block under the last `## Suggested Plans`, with its
 * `Covers` and `Requires`. A design with no plan block yields one plan per
 * workstream: `P-{N}` covers `WS-{N}`, its `Requires` mapped to plan ids.
 */
export function parsePlans(md) {
    const plans = sectionBlocks(md, "Suggested Plans", "P").map((b) => {
        const requiresText = b.fields.requires ?? "";
        return {
            id: `P-${b.n}`,
            n: b.n,
            name: b.name,
            covers: ids(b.fields.covers ?? "", "WS"),
            requires: ids(requiresText, "P"),
            requiresText,
        };
    });
    if (plans.length > 0)
        return plans;
    return parseWorkstreams(md).map((w) => ({
        id: `P-${w.n}`,
        n: w.n,
        name: w.name,
        covers: [w.id],
        requires: w.requires.map((r) => r.replace("WS-", "P-")),
        requiresText: w.requiresText.replace(/WS-(\d+)/g, "P-$1"),
    }));
}
/** `[]` or `[P-1, P-2]`. */
export const requiresList = (p) => `[${p.requires.join(", ")}]`;
/** `WS-1 (Data model), WS-2 (API)`: a plan's covered workstreams with their names. */
export function coversList(p, ws) {
    return p.covers
        .map((id) => {
        const name = ws.find((w) => w.id === id)?.name;
        return name === undefined ? id : `${id} (${name})`;
    })
        .join(", ");
}
/**
 * The Step 11 comment: one line per plan with its covered workstreams, the filing
 * line (one issue per plan; a single plan is planned on this issue), then the design
 * doc link.
 */
export function commentBody(plans, ws, opts) {
    const doc = `docs/plans/${opts.month}/${opts.fid}-design.md`;
    const url = `https://github.com/${opts.ownerRepo}/blob/dev/${doc}`;
    const filing = plans.length === 1
        ? "One plan covers every workstream: plan it on this issue, no new issue."
        : `Filing one issue per plan: put \`**Parent design:** [${opts.fid}-design.md](${url})\` and \`**Workstreams:** {its Covers ids}\` in its body, and list the plan issues it requires in a blocked-by block (.bkit/trackers.md § Issue shapes).`;
    const lines = [
        GENERATED_MARKER,
        "### Step 11 — Suggested Plans",
        "Advisory only. NEVER auto-trigger.",
        ...plans.map((p) => `- ${p.id}: ${p.name}. Covers: ${coversList(p, ws)}. Requires: ${requiresList(p)}`),
        filing,
        `[${doc}](${url})`,
    ];
    return stampMarker(lines.join("\n"));
}
const CHECK_FIRST_TAG = /\[check this first\]/i;
const CHECK_FIRST_TAG_GLOBAL = /\[check this first\]/gi;
const SUMMARY_MISSING = "not in this plan";
/**
 * Splits markdown into visible lines, skipping fenced code blocks and HTML comments,
 * and separating inline code spans so marker scans ignore backticked text.
 */
function parseMarkdownLines(markdown) {
    const out = [];
    let fenceChar = null;
    let fenceLen = 0;
    let inComment = false;
    for (const raw of markdown.split(/\r?\n/)) {
        if (fenceChar !== null) {
            const close = /^[ \t]{0,3}(`{3,}|~{3,})[ \t]*$/.exec(raw);
            if (close !== null && close[1][0] === fenceChar && close[1].length >= fenceLen) {
                fenceChar = null;
                fenceLen = 0;
            }
            continue;
        }
        if (!inComment) {
            const openBacktick = /^[ \t]{0,3}(`{3,})[^`]*$/.exec(raw);
            if (openBacktick !== null) {
                fenceChar = "`";
                fenceLen = openBacktick[1].length;
                continue;
            }
            const openTilde = /^[ \t]{0,3}(~{3,})/.exec(raw);
            if (openTilde !== null) {
                fenceChar = "~";
                fenceLen = openTilde[1].length;
                continue;
            }
        }
        let text = "";
        let plain = "";
        let withoutCheckFirst = "";
        let i = 0;
        while (i < raw.length) {
            if (inComment) {
                const end = raw.indexOf("-->", i);
                if (end === -1) {
                    i = raw.length;
                }
                else {
                    inComment = false;
                    i = end + 3;
                }
                continue;
            }
            if (raw.startsWith("<!--", i)) {
                inComment = true;
                i += 4;
                continue;
            }
            if (raw[i] === "`") {
                let len = 1;
                while (i + len < raw.length && raw[i + len] === "`")
                    len += 1;
                let close = -1;
                let j = i + len;
                while (j < raw.length) {
                    if (raw[j] === "`") {
                        let run = 1;
                        while (j + run < raw.length && raw[j + run] === "`")
                            run += 1;
                        if (run === len) {
                            close = j;
                            break;
                        }
                        j += run;
                    }
                    else {
                        j += 1;
                    }
                }
                if (close !== -1) {
                    const span = raw.slice(i, close + len);
                    text += span;
                    withoutCheckFirst += span;
                    i = close + len;
                    continue;
                }
                const ticks = raw.slice(i, i + len);
                text += ticks;
                plain += ticks;
                withoutCheckFirst += ticks;
                i += len;
                continue;
            }
            let next = raw.length;
            const nextComment = raw.indexOf("<!--", i);
            if (nextComment !== -1 && nextComment < next)
                next = nextComment;
            const nextTick = raw.indexOf("`", i);
            if (nextTick !== -1 && nextTick < next)
                next = nextTick;
            const chunk = raw.slice(i, next);
            text += chunk;
            plain += chunk;
            withoutCheckFirst += chunk.replace(CHECK_FIRST_TAG_GLOBAL, "");
            i = next;
        }
        out.push({ text, plain, withoutCheckFirst });
    }
    return out;
}
/** Collects concise substantive lines under the first heading matching `matcher`. */
function extractSectionSnippet(lines, matcher, maxLines) {
    let start = -1;
    let level = 0;
    for (let i = 0; i < lines.length; i++) {
        const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i].text);
        if (m === null)
            continue;
        const title = m[2]
            .replace(/^[^A-Za-z0-9]+/, "")
            .trim()
            .toLowerCase();
        if (matcher.test(title)) {
            start = i;
            level = m[1].length;
            break;
        }
    }
    if (start === -1)
        return null;
    const collected = [];
    for (const line of lines.slice(start + 1)) {
        const h = /^(#{1,6})\s+/.exec(line.text);
        if (h !== null && h[1].length <= level)
            break;
        if (h !== null && /human confirmation/i.test(line.text))
            break;
        if (h !== null)
            continue;
        const trimmed = line.text.trim();
        if (trimmed === "" ||
            trimmed === "---" ||
            trimmed.startsWith("<!--") ||
            /^\|[\s:|-]+\|$/.test(trimmed) ||
            /^- \[[ xX]\] /.test(trimmed) ||
            trimmed.startsWith(">")) {
            continue;
        }
        const clean = line.withoutCheckFirst
            .trim()
            .replace(/^[-*]\s+/, "")
            .trim();
        if (clean === "")
            continue;
        collected.push(clean);
        if (collected.length >= maxLines)
            break;
    }
    return collected.length > 0 ? collected.join(" ") : null;
}
const SAFE_SHELL_PATH = /^[A-Za-z0-9._/@:+-]+$/;
function hasControlChar(value) {
    for (let i = 0; i < value.length; i += 1) {
        const code = value.charCodeAt(i);
        if (code <= 0x1f || code === 0x7f)
            return true;
    }
    return false;
}
function formatReviewCommand(target) {
    if (hasControlChar(target)) {
        throw new CommandError(EXIT.USAGE, "decision file path must not contain control characters or newlines");
    }
    const quoted = SAFE_SHELL_PATH.test(target)
        ? `"${target}"`
        : `'${target.replace(/'/g, "'\\''")}'`;
    return `bkit decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
}
function markdownCodeSpan(code) {
    let maxRun = 0;
    for (const m of code.matchAll(/`+/g)) {
        if (m[0].length > maxRun)
            maxRun = m[0].length;
    }
    const fence = "`".repeat(maxRun + 1);
    const pad = code.startsWith("`") || code.endsWith("`") ? " " : "";
    return `${fence}${pad}${code}${pad}${fence}`;
}
/**
 * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
 * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
 * and appending the one-line owner review command when unreviewed.
 */
export function extractPlanSummary(planText, opts = {}) {
    const parsed = parseMarkdownLines(planText);
    const sensitiveChanges = extractSensitiveChanges(planText);
    const sensitiveConfirmed = isBreakingChangesConfirmed(planText.split(/\r?\n/));
    const checkFirst = [];
    for (const line of parsed) {
        if (!CHECK_FIRST_TAG.test(line.plain))
            continue;
        const clean = line.withoutCheckFirst
            .trim()
            .replace(/^(?:[-*]|\d+\.)\s+/, "")
            .trim();
        if (clean !== "")
            checkFirst.push(clean);
        if (checkFirst.length >= 2)
            break;
    }
    const narrative = extractSectionSnippet(parsed, /^narrative\b/, 2) ?? SUMMARY_MISSING;
    const criteria = extractSectionSnippet(parsed, /^success criteria\b/, 3) ?? SUMMARY_MISSING;
    const breaking = extractSectionSnippet(parsed, /^breaking changes\b/, 2) ?? SUMMARY_MISSING;
    const assumptions = extractSectionSnippet(parsed, /^open questions\b/, 2) ?? SUMMARY_MISSING;
    const lines = [
        "### Plan Summary",
        `- **What it does:** ${narrative}`,
        `- **Done means:** ${criteria}`,
        `- **Breaking changes & renames:** ${breaking}`,
        `- **Assumptions & open questions:** ${assumptions}`,
        "**Check this first:**",
        ...(checkFirst.length > 0
            ? checkFirst.map((point) => `- ${point}`)
            : ["- None marked (no risky assumptions tagged `[check this first]` in this plan)."]),
    ];
    if (!opts.reviewed && opts.decisionFile) {
        lines.push(`**Record your review:** ${markdownCodeSpan(formatReviewCommand(opts.decisionFile))}`);
    }
    return { comment: lines.join("\n"), checkFirst, sensitiveChanges, sensitiveConfirmed };
}
function decisionSortKey(filename) {
    const m = /-decision-(\d+)-(\d+)\.md$/.exec(filename);
    return m ? [Number(m[1]), Number(m[2])] : [0, 0];
}
function safeRealpath(dir) {
    try {
        return fs.realpathSync(dir);
    }
    catch {
        return path.resolve(dir);
    }
}
/** Real path of `p` via its nearest existing ancestor, plus that ancestor directory. */
function canonicalPathWithAncestor(p) {
    const abs = path.resolve(p);
    const tail = [];
    let head = abs;
    while (!fs.existsSync(head)) {
        const parent = path.dirname(head);
        if (parent === head)
            return { real: abs, ancestor: abs };
        tail.unshift(path.basename(head));
        head = parent;
    }
    const realHead = safeRealpath(head);
    let ancestor = realHead;
    try {
        if (!fs.statSync(realHead).isDirectory())
            ancestor = path.dirname(realHead);
    }
    catch {
        ancestor = path.dirname(realHead);
    }
    return { real: path.join(realHead, ...tail), ancestor };
}
function activeRoots(root) {
    const primary = safeRealpath(root);
    const seen = new Set([primary]);
    const out = [primary];
    const res = runGit(primary, ["worktree", "list", "--porcelain"]);
    if (res.ok) {
        for (const line of res.stdout.split(/\r?\n/)) {
            if (!line.startsWith("worktree "))
                continue;
            const wt = line.slice("worktree ".length).trim();
            if (wt === "" || !fs.existsSync(wt))
                continue;
            const resolved = safeRealpath(wt);
            if (!seen.has(resolved)) {
                seen.add(resolved);
                out.push(resolved);
            }
        }
    }
    return out;
}
/**
 * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
 * returning built plans that have a `From: plan` / `Question: PLAN_REVIEW` decision file without
 * a recorded owner `decision-answer` row. Deduplicates by `(month, fid)`, ignores hand-ticked
 * checkboxes and legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
 */
export function pendingPlanReviews(root, extraRoots = []) {
    const roots = activeRoots(root);
    const seenRoots = new Set(roots);
    for (const extra of extraRoots) {
        const resolved = safeRealpath(extra);
        if (!seenRoots.has(resolved)) {
            seenRoots.add(resolved);
            roots.push(resolved);
        }
    }
    const primary = roots[0];
    const reviewedKeys = new Set();
    const pendingByKey = new Map();
    for (const tree of roots) {
        const plansDir = path.join(tree, "docs", "plans");
        if (!fs.existsSync(plansDir))
            continue;
        let months;
        try {
            months = fs
                .readdirSync(plansDir)
                .filter((d) => /^\d{6}$/.test(d))
                .sort();
        }
        catch {
            continue;
        }
        const read = (rel) => {
            const abs = path.isAbsolute(rel) ? rel : path.join(tree, rel);
            const res = readTextFile(abs);
            return res.ok ? res.text : null;
        };
        for (const month of months) {
            const logsDir = path.join(plansDir, month, "logs");
            if (!fs.existsSync(logsDir))
                continue;
            let fids;
            try {
                fids = fs
                    .readdirSync(logsDir)
                    .filter((d) => FID_PATTERNS.none.test(d))
                    .sort();
            }
            catch {
                continue;
            }
            for (const fid of fids) {
                const logDir = path.join(logsDir, fid);
                const statusAbs = path.join(logDir, "status.jsonl");
                if (!fs.existsSync(statusAbs))
                    continue;
                let files;
                try {
                    files = fs.readdirSync(logDir);
                }
                catch {
                    continue;
                }
                const planDecisions = files
                    .filter((f) => /^[a-z]+-decision-\d+-\d+\.md$/.test(f))
                    .filter((f) => {
                    const text = read(path.relative(tree, path.join(logDir, f)));
                    return text !== null && isPlanReviewHeader(decisionHeader(text));
                })
                    .sort((a, b) => {
                    const [ar, ad] = decisionSortKey(a);
                    const [br, bd] = decisionSortKey(b);
                    return ar !== br ? ar - br : ad - bd;
                });
                if (planDecisions.length === 0)
                    continue;
                const statusText = read(path.relative(tree, statusAbs));
                if (statusText === null)
                    continue;
                const planDecisionNames = new Set(planDecisions);
                const countedNames = new Set();
                for (const line of statusText.split(/\r?\n/)) {
                    const trimmed = line.trim();
                    if (trimmed === "")
                        continue;
                    const parsed = parseStatusLines(trimmed, "status.jsonl");
                    if ("line" in parsed)
                        continue;
                    for (const row of parsed.rows) {
                        if (row.type === "decision-counts" &&
                            typeof row.file === "string" &&
                            planDecisionNames.has(path.basename(row.file))) {
                            countedNames.add(path.basename(row.file));
                        }
                    }
                }
                const countedDecisions = planDecisions.filter((f) => countedNames.has(f));
                if (countedDecisions.length === 0)
                    continue;
                const key = `${month}/${fid}`;
                const statusRel = path.relative(tree, statusAbs);
                const decisionRels = countedDecisions.map((f) => path.relative(tree, path.join(logDir, f)));
                if (hasOwnerPlanReview(read, statusRel, decisionRels)) {
                    reviewedKeys.add(key);
                    pendingByKey.delete(key);
                    continue;
                }
                if (reviewedKeys.has(key))
                    continue;
                const latestRel = decisionRels.at(-1);
                const existing = pendingByKey.get(key);
                if (existing !== undefined) {
                    const [er, ed] = decisionSortKey(path.basename(existing.decisionFile));
                    const [nr, nd] = decisionSortKey(path.basename(latestRel));
                    if (nr < er || (nr === er && nd <= ed))
                        continue;
                }
                const isWorktree = tree !== primary;
                const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
                if (hasControlChar(commandTarget))
                    continue;
                pendingByKey.set(key, {
                    month,
                    fid,
                    statusFile: statusRel,
                    decisionFile: latestRel,
                    worktree: isWorktree ? tree : null,
                    command: formatReviewCommand(commandTarget),
                });
            }
        }
    }
    return [...pendingByKey.values()].sort((a, b) => a.month !== b.month ? a.month.localeCompare(b.month) : a.fid.localeCompare(b.fid));
}
const ARTIFACT_FLAG = {
    name: "artifact",
    type: "string",
    required: true,
    help: "the organised design, docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md",
};
function read(ctx) {
    const file = path.resolve(ctx.cwd, String(ctx.flags.artifact));
    if (!fs.existsSync(file))
        throw new CommandError(EXIT.USAGE, `--artifact ${file} does not exist`);
    const md = fs.readFileSync(file, "utf-8");
    const workstreams = parseWorkstreams(md);
    if (workstreams.length === 0) {
        throw new CommandError(EXIT_NONE, `no "### WS-{N}: {NAME}" block under "## Suggested Workstreams" in ${file}`);
    }
    return { workstreams, plans: parsePlans(md) };
}
/** Log files a prune keeps, by name, at any depth. Plans and designs sit outside the log folders. */
const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
/**
 * A temporary folder for `restore`. Make it before the first deletion, so that a run which
 * cannot have one deletes nothing.
 */
const makeScratch = () => fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-"));
/** Removes `scratch`. A folder that stays is logged, so it hides no error. */
function dropScratch(scratch, log) {
    try {
        fs.rmSync(scratch, { recursive: true, force: true });
    }
    catch (err) {
        log(`kept the temporary folder ${scratch}: ${errorText(err)}`);
    }
}
const errorText = (err) => (err instanceof Error ? err.message : String(err));
/** One error with all that `parts` say, so that none hides the files another names. */
const allOf = (...parts) => new CommandError(EXIT.NO, parts
    .filter((p) => p !== undefined && p !== "")
    .map(errorText)
    .join("\n"));
/** What is at `file`: nothing, a plain file reached through real folders, or something else. */
function standsAt(checkout, file) {
    let at = checkout;
    const parts = file.split("/");
    for (const [i, part] of parts.entries()) {
        at = path.join(at, part);
        let stat;
        try {
            stat = fs.lstatSync(at, { throwIfNoEntry: false });
        }
        catch {
            return "other"; // A path that cannot be inspected is not written to.
        }
        if (stat === undefined)
            return "nothing";
        if (i === parts.length - 1)
            return stat.isFile() ? "file" : "other";
        if (!stat.isDirectory())
            return "other";
    }
    return "other";
}
/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
const isFree = (checkout, file) => standsAt(checkout, file) === "nothing";
/** The log folders, `docs/plans/{YYYYMM}/logs/{FID}`, that hold `files`. */
const logFoldersOf = (files) => [
    ...new Set(files.map((f) => f.split("/").slice(0, 5).join("/"))),
];
const shellQuote = (value) => `'${value.replaceAll("'", `'\\''`)}'`;
/**
 * One shell line that brings back the deleted tracked files of `folders`, staged or not.
 * It writes only files that are missing, so it never overwrites one.
 */
function recoveryCommand(checkout, folders) {
    const run = `git -C ${shellQuote(checkout)}`;
    const on = folders.map(shellQuote).join(" ");
    // `git reset` given no path resets the whole index, so the list always holds one that
    // matches nothing.
    const none = shellQuote(`${folders[0]}/.no-such-file`);
    return [
        `${run} diff --cached -z --name-only --no-renames --diff-filter=D -- ${on} | { cat; printf '%s\\0' ${none}; } | ${run} --literal-pathspecs reset -q HEAD --pathspec-from-file=- --pathspec-file-nul`,
        `${run} ls-files -z --deleted -- ${on} | ${run} checkout-index -z --stdin`,
    ].join("; ");
}
const RESTORE_ATTEMPTS = 5;
const RESTORE_WAIT_MS = 200;
const HASH_BATCH = 500;
/** The `files` whose path does not hold, as a plain file, what commit `base` has there. */
function notAsIn(checkout, base, files) {
    if (files.length === 0)
        return [];
    const listing = ["--literal-pathspecs", "ls-tree", "-r", "-z", base, "--"];
    const held = new Map(nulList(gitRaw(checkout, [...listing, ...logFoldersOf(files)]).stdout).map((entry) => {
        const [meta, file] = entry.split("\t");
        return [file, meta.split(" ")[2]];
    }));
    const plain = files.filter((f) => standsAt(checkout, f) === "file");
    const same = new Set();
    for (let at = 0; at < plain.length; at += HASH_BATCH) {
        const batch = plain.slice(at, at + HASH_BATCH);
        const res = gitRaw(checkout, ["hash-object", "--", ...batch]);
        const hashes = res.status === 0 ? res.stdout.split("\n") : [];
        for (const [i, file] of batch.entries())
            if (hashes[i] === held.get(file))
                same.add(file);
    }
    return files.filter((f) => !same.has(f));
}
/**
 * Writes the `listed` files back, each as its own commit has it, through an index of its own
 * in `scratch`, so a held index lock does not stop it. It never writes over what now stands
 * at a path. Returns a sentence on what happened; throws with the recovery command when files
 * stay missing.
 */
function restore(scratch, checkout, listed) {
    const files = [...listed.values()].flat();
    if (files.length === 0)
        return "";
    let missing = files.filter((f) => isFree(checkout, f));
    for (let attempt = 0; attempt < RESTORE_ATTEMPTS && missing.length > 0; attempt++) {
        if (attempt > 0)
            Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, RESTORE_WAIT_MS);
        for (const [i, [base, from]] of [...listed].entries()) {
            const wanted = from.filter((f) => isFree(checkout, f));
            const env = { GIT_INDEX_FILE: path.join(scratch, `index-${attempt}-${i}`) };
            if (wanted.length > 0 && gitRaw(checkout, ["read-tree", base], env).status === 0) {
                const list = wanted.map((f) => `${f}\0`).join("");
                gitRaw(checkout, ["checkout-index", "-z", "--stdin"], env, list);
            }
        }
        missing = missing.filter((f) => isFree(checkout, f));
    }
    // Read after the last attempt, so a path that another run filled meanwhile is named too.
    const taken = [...listed].flatMap(([base, from]) => notAsIn(checkout, base, from.filter((f) => !missing.includes(f))));
    const left = taken.length === 0
        ? ""
        : `\nLeft alone, because something else is there now:\n${taken.join("\n")}`;
    if (missing.length > 0) {
        const command = recoveryCommand(checkout, logFoldersOf(missing));
        throw new CommandError(EXIT.NO, `could not restore ${missing.length} deleted files. Bring them back with:\n${command}${left}`);
    }
    return `The ${taken.length === 0 ? "" : "other "}deleted files are restored.${left}`;
}
/** Removes `dir` when it is empty. Returns whether it did, or why it could not. */
function removeIfEmpty(dir) {
    try {
        if (!fs.existsSync(dir) || fs.readdirSync(dir).length > 0)
            return false;
        fs.rmdirSync(dir);
        return true;
    }
    catch (err) {
        return err instanceof Error ? err.message : String(err);
    }
}
/**
 * Removes the folders that deleting `file` left empty, up to and including `top`. Git
 * tracks no folders, so one that cannot be removed is logged and changes no commit.
 */
function removeEmptied(checkout, file, top, log) {
    for (let dir = path.posix.dirname(file); dir.startsWith(top); dir = path.posix.dirname(dir)) {
        const done = removeIfEmpty(path.join(checkout, dir));
        if (typeof done === "string")
            log(`kept the folder ${dir}: ${done}`);
        if (done !== true)
            return;
    }
}
/**
 * Deletes the run files of one feature's log folder in `checkout`: each regular file
 * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
 * through no symbolic link, so Git can bring every one back. A failed deletion puts
 * the others back. It commits nothing and checks no lock or worktree: the caller owns both.
 */
export function pruneFeature(checkout, fid, month, opts = {}) {
    const folder = `docs/plans/${month}/logs/${fid}`;
    const list = (args) => {
        const res = gitRaw(checkout, ["--literal-pathspecs", ...args, "--", folder]);
        if (res.status !== 0)
            throw new CommandError(EXIT.NO, `git ${args[0]} failed: ${res.stderr}`);
        return nulList(res.stdout);
    };
    const changed = new Set(list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) => e.slice(3)));
    // `H` only: an assume-unchanged or skip-worktree file can hide an edit from `status`.
    const plain = new Set(list(["ls-files", "-v", "-z"])
        .filter((e) => e.startsWith("H "))
        .map((e) => e.slice(2)));
    const root = fs.realpathSync(checkout);
    const base = git(checkout, ["rev-parse", "HEAD"]);
    if (base === null)
        throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
    const found = { base, files: [], bytes: 0 };
    for (const entry of list(["ls-tree", "-r", "-l", "-z", base])) {
        const tab = entry.indexOf("\t");
        const [mode, , , size] = entry.slice(0, tab).split(/ +/);
        const file = entry.slice(tab + 1);
        if (!mode.startsWith("100") || KEPT_LOG_FILE.test(path.posix.basename(file)))
            continue;
        if (changed.has(file) || !plain.has(file))
            continue;
        const abs = path.join(root, file);
        if (fs.realpathSync(path.dirname(abs)) !== path.dirname(abs))
            continue;
        if (!fs.lstatSync(abs).isFile())
            continue;
        found.files.push(file);
        found.bytes += Number(size);
    }
    if (opts.dryRun === true)
        return found;
    const log = opts.log ?? (() => { });
    const scratch = makeScratch();
    const removed = [];
    try {
        for (const file of found.files) {
            fs.unlinkSync(path.join(root, file));
            removed.push(file);
        }
    }
    catch (err) {
        let outcome;
        try {
            outcome = restore(scratch, checkout, new Map([[base, removed]]));
        }
        catch (failed) {
            outcome = failed;
        }
        throw allOf(err, outcome);
    }
    finally {
        dropScratch(scratch, log);
    }
    for (const file of removed)
        removeEmptied(root, file, folder, log);
    return found;
}
/**
 * Commits the deletion of the `listed` files and nothing else. A path where a file stands
 * again is left out. A commit that did not land puts the files back.
 */
function commitDeletions(scratch, checkout, listed, subject, log) {
    const files = [...listed.values()].flat();
    const gone = files.filter((f) => isFree(checkout, f));
    const taken = files.filter((f) => !gone.includes(f));
    if (taken.length > 0)
        log(`left out of the commit, because something else is there now: ${taken.join(", ")}`);
    if (gone.length === 0)
        return null;
    const commit = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
    const res = gitRaw(checkout, [...commit, "--pathspec-from-file=-", "--pathspec-file-nul"], {}, gone.map((p) => `${p}\0`).join(""));
    if (res.status === 0)
        return git(checkout, ["rev-parse", "HEAD"]);
    // The range from the earliest listing holds every commit since any of them.
    const [since] = listed.keys();
    const landed = landedCommit(checkout, since, gone);
    if (landed !== null)
        return landed;
    const outcome = restore(scratch, checkout, listed);
    throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${outcome}`);
}
/** The commit since `since` that deleted `files`, when `HEAD` holds none of them; else null. */
function landedCommit(checkout, since, files) {
    const folders = logFoldersOf(files);
    const held = gitRaw(checkout, ["ls-tree", "-r", "-z", "--name-only", "HEAD", "--", ...folders]);
    if (held.status !== 0)
        return null;
    const inHead = new Set(nulList(held.stdout));
    if (files.some((f) => inHead.has(f)))
        return null;
    const log = ["log", "-1", "--format=%H", "--no-renames", "--diff-filter=D", `${since}..HEAD`];
    return git(checkout, [...log, "--", ...folders]) || null;
}
/** Tracked files of the log folders that are deleted and not committed, staged or not. */
function uncommittedDeletions(checkout, month, fid) {
    const res = gitRaw(checkout, [
        "status",
        "--porcelain",
        "-z",
        "--no-renames",
        "--untracked-files=no",
        "--",
        "docs/plans",
    ]);
    if (res.status !== 0)
        throw new CommandError(EXIT.NO, `git status failed: ${res.stderr}`);
    return nulList(res.stdout)
        .filter((e) => e[0] !== "A" && (e[0] === "D" || e[1] === "D"))
        .map((e) => e.slice(3))
        .filter((file) => {
        const at = /^docs\/plans\/(\d{6})\/logs\/([^/]+)\//.exec(file);
        return at !== null && (month ?? at[1]) === at[1] && (fid ?? at[2]) === at[2];
    });
}
/** Throws while another Git process holds the index, because no commit could follow. */
function requireFreeIndex(checkout) {
    const at = git(checkout, ["rev-parse", "--git-path", "index.lock"]);
    if (at !== null && !fs.existsSync(path.resolve(checkout, at)))
        return;
    throw new CommandError(EXIT.NO, `Git's index lock ${at ?? "could not be located"} is held, so nothing was deleted. Run again when it is gone.`);
}
/** Why `fid` is in use, or null: a held workflow lock, or a checkout on its branch. */
function inUse(root, fid) {
    if (workflowLockLive(root, fid) || workflowLockFresh(root, fid))
        return "a workflow lock is held";
    const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
    const list = runGit(root, ["worktree", "list", "--porcelain"]);
    if (common === null || !list.ok)
        return "its worktrees could not be listed";
    const holder = parseWorktreeHolding(list.stdout, `feat/${fid}`, common, { includeMain: true });
    return holder === null ? null : `open worktree at ${holder}`;
}
/** Every feature log folder of `checkout`, in one month bucket when `month` is given. */
function logFolders(checkout, month) {
    const dirs = (dir) => fs.existsSync(dir)
        ? fs
            .readdirSync(dir, { withFileTypes: true })
            .filter((e) => e.isDirectory())
            .map((e) => e.name)
            .sort()
        : [];
    const plans = path.join(checkout, "docs", "plans");
    return dirs(plans)
        .filter((m) => /^\d{6}$/.test(m) && (month === undefined || m === month))
        .flatMap((m) => dirs(path.join(plans, m, "logs"))
        .filter((fid) => FID_PATTERNS.none.test(fid))
        .map((fid) => ({ fid, month: m })));
}
/** Why the feature does not count as finished, or null. Throws when its issue cannot be read. */
async function unfinished(checkout, { fid, month }) {
    const target = trackerTarget(checkout, { fid });
    if (target.tracker === "none" || target.issue === null) {
        const monthDir = path.join(checkout, "docs", "plans", month);
        return fidShipped(monthDir, fid) ? null : "no issue and no finished ship run";
    }
    return (await issueClosed(target)) ? null : "its issue is not closed";
}
export const plansCommand = {
    noun: "plans",
    summary: "Parse the organised design's suggested plans and workstreams and build the advisory comment.",
    verbs: {
        parse: {
            summary: "List each P-{N} with its name, Covers and Requires; one plan per workstream when the design has no Suggested Plans.",
            use: "by-hand",
            flags: [ARTIFACT_FLAG],
            output: {
                plans: "[{id, n, name, covers, requires, requiresText}] in file order",
                workstreams: "[{id, n, name, requires, requiresText}] in file order",
            },
            exitCodes: { [EXIT_NONE]: "no workstream parsed (Failure Path)" },
            run: (ctx) => {
                const { workstreams, plans } = read(ctx);
                ctx.emit({ plans, workstreams });
                return EXIT.OK;
            },
        },
        comment: {
            summary: "The Step 11 comment body for the feature's own issue (posted via MCP by the workflow).",
            use: "workflow",
            flags: [
                ARTIFACT_FLAG,
                { name: "fid", type: "string", required: true, help: "feature id" },
                { name: "month", type: "string", required: true, help: "YYYYMM bucket of the design doc" },
                {
                    name: "owner-repo",
                    type: "string",
                    required: true,
                    help: "owner/repo for the design doc link",
                },
            ],
            output: {
                comment: "the comment body",
                commentFile: COMMENT_FILE_OUTPUT,
                plans: "the parsed plans",
            },
            exitCodes: { [EXIT_NONE]: "no workstream parsed (Failure Path)" },
            run: (ctx) => {
                const { workstreams, plans } = read(ctx);
                const body = commentBody(plans, workstreams, {
                    ownerRepo: String(ctx.flags.ownerRepo),
                    month: String(ctx.flags.month),
                    fid: String(ctx.flags.fid),
                });
                ctx.emit({ comment: body, commentFile: commentFileOf(ctx.cwd, body, ctx), plans });
                return EXIT.OK;
            },
        },
        summary: {
            summary: "Build a concise plan summary comment body (unstamped) highlighting up to two `[check this first]` points.",
            use: "workflow",
            flags: [
                { name: "plan", type: "string", required: true, help: "path to the plan markdown file" },
                {
                    name: "status",
                    type: "string",
                    required: true,
                    help: "path to the run's status.jsonl",
                },
                {
                    name: "decision-file",
                    type: "string",
                    help: "optional path to the PLAN_REVIEW decision file",
                },
            ],
            output: {
                comment: "the unstamped plan summary comment body",
                commentFile: COMMENT_FILE_OUTPUT,
                reviewed: "whether an owner decision-answer row already exists for the plan",
                checkFirst: "up to two [check this first] points found in the plan",
                sensitiveChanges: "non-None Sensitive-file changes from Breaking Changes & Naming Review, or empty string when none or absent",
                sensitiveConfirmed: "whether the Breaking Changes confirmed checkbox is ticked",
            },
            run: (ctx) => {
                const planAbs = path.resolve(ctx.cwd, String(ctx.flags.plan));
                if (!fs.existsSync(planAbs))
                    throw new CommandError(EXIT.USAGE, `--plan ${planAbs} does not exist`);
                const planText = fs.readFileSync(planAbs, "utf-8");
                const statusFlag = String(ctx.flags.status);
                const statusAbs = path.resolve(ctx.cwd, statusFlag);
                const checkoutRoot = checkoutOf(statusAbs, ctx.cwd);
                const statusRel = path.relative(checkoutRoot, statusAbs);
                const decisionFlag = ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
                const logDir = path.dirname(statusAbs);
                const decisionSet = new Set();
                let decisionForSummary = decisionFlag;
                if (decisionFlag !== undefined) {
                    const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
                    decisionSet.add(path.relative(checkoutRoot, decisionAbs));
                    const { real: targetReal, ancestor } = canonicalPathWithAncestor(decisionAbs);
                    const cwdTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
                    const cwdRoot = safeRealpath(cwdTopRes.ok && cwdTopRes.stdout.trim() !== "" ? cwdTopRes.stdout.trim() : ctx.cwd);
                    const targetTopRes = runGit(ancestor, ["rev-parse", "--show-toplevel"]);
                    const targetRoot = targetTopRes.ok && targetTopRes.stdout.trim() !== ""
                        ? safeRealpath(targetTopRes.stdout.trim())
                        : undefined;
                    const allowedRoots = cwdTopRes.ok && cwdTopRes.stdout.trim() !== "" ? activeRoots(cwdRoot) : [cwdRoot];
                    const repoRoot = targetRoot !== undefined && allowedRoots.includes(targetRoot) ? targetRoot : cwdRoot;
                    const rel = path.relative(repoRoot, targetReal).replace(/\\/g, "/");
                    if (rel === "" || rel.startsWith("..") || path.isAbsolute(rel)) {
                        throw new CommandError(EXIT.USAGE, "--decision-file must resolve inside the repository root");
                    }
                    decisionForSummary = rel;
                }
                if (fs.existsSync(logDir)) {
                    for (const f of fs.readdirSync(logDir)) {
                        if (/^[a-z]+-decision-\d+-\d+\.md$/.test(f)) {
                            decisionSet.add(path.relative(checkoutRoot, path.join(logDir, f)));
                        }
                    }
                }
                const read = (rel) => readContainedText(checkoutRoot, rel);
                const decisionFiles = [...decisionSet];
                const planSensitive = extractSensitiveChanges(planText);
                const planSensitiveConfirmed = isBreakingChangesConfirmed(planText.split(/\r?\n/));
                let reviewed = hasOwnerPlanReview(read, statusRel, decisionFiles);
                if (reviewed && planSensitive !== "" && !planSensitiveConfirmed) {
                    const requiredLines = normalizeSensitiveLines(planSensitive);
                    reviewed = decisionFiles.some((rel) => {
                        const approved = approvedPlanReviewSensitiveChanges(read, rel, statusRel);
                        if (approved === null)
                            return false;
                        const approvedSet = new Set(normalizeSensitiveLines(approved));
                        return requiredLines.every((line) => approvedSet.has(line));
                    });
                }
                const { comment, checkFirst, sensitiveChanges, sensitiveConfirmed } = extractPlanSummary(planText, {
                    decisionFile: decisionForSummary,
                    reviewed,
                });
                ctx.emit({
                    comment,
                    commentFile: commentFileOf(ctx.cwd, comment, ctx),
                    reviewed,
                    checkFirst,
                    sensitiveChanges,
                    sensitiveConfirmed,
                });
                return EXIT.OK;
            },
        },
        unreviewed: {
            summary: "List built plans waiting for the owner's review across checkout and worktrees.",
            use: "by-hand",
            flags: [],
            output: {
                count: "number of built plans waiting for owner review",
                plans: "[{month, fid, statusFile, decisionFile, worktree, command}] sorted by month and fid",
            },
            run: (ctx) => {
                const plans = pendingPlanReviews(ctx.cwd);
                ctx.emit({ count: plans.length, plans });
                return EXIT.OK;
            },
        },
        prune: {
            summary: "Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped.",
            use: "by-hand",
            flags: [
                {
                    name: "all",
                    type: "boolean",
                    help: "prune every feature whose issue is closed, or, with no issue, that has shipped",
                },
                {
                    name: "fid",
                    type: "string",
                    help: "the feature to prune, without asking the tracker; with --all it counts as finished",
                },
                { name: "month", type: "string", help: "YYYYMM bucket of the log folders" },
                { name: "dry-run", type: "boolean", help: "list files and sizes and change nothing" },
            ],
            output: {
                dryRun: "whether nothing was changed",
                features: "[{fid, month, files, bytes}] pruned, or to prune with --dry-run",
                skipped: "[{fid, month, reason}] left untouched",
                commit: "sha of the commit holding the deletions, or null",
                leftover: "{files, restore} naming tracked log files that are deleted and uncommitted, with the command that brings them back, or null",
            },
            exitCodes: {
                [EXIT_SPLIT_BUCKET]: "the feature has logs in more than one month bucket: pass --month",
            },
            run: async (ctx) => {
                const all = ctx.flags.all === true;
                const fid = ctx.flags.fid === undefined ? undefined : String(ctx.flags.fid);
                const given = ctx.flags.month === undefined ? undefined : String(ctx.flags.month);
                if (!all && fid === undefined)
                    throw new CommandError(EXIT.USAGE, "pass --all or --fid");
                if (fid !== undefined && !FID_PATTERNS.none.test(fid))
                    throw new CommandError(EXIT.USAGE, `--fid must be a slug: ${FID_PATTERNS.none.source}`);
                if (given !== undefined && !/^\d{6}$/.test(given))
                    throw new CommandError(EXIT.USAGE, "--month must be YYYYMM");
                const checkout = sessionCheckout(ctx.cwd);
                const root = repoRoot(ctx.cwd);
                const folders = all
                    ? logFolders(checkout, given)
                    : [{ fid: fid, month: resolveMonth(checkout, fid, given) }];
                const dryRun = ctx.flags.dryRun === true;
                const features = [];
                const skipped = [];
                const deleted = new Map();
                const ready = [];
                let unread = false;
                let commit = null;
                // Every issue is read before the first file is deleted.
                for (const folder of folders) {
                    const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
                    if (all && found.files.length === 0)
                        continue;
                    let reason = inUse(root, folder.fid);
                    if (reason === null && folder.fid !== fid) {
                        try {
                            reason = await unfinished(checkout, folder);
                        }
                        catch (err) {
                            unread = true;
                            reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
                        }
                    }
                    if (reason === null)
                        ready.push({ ...folder, files: found.files.length });
                    else
                        skipped.push({ ...folder, reason });
                }
                const names = uncommittedDeletions(checkout, given, all ? undefined : fid);
                const leftover = names.length === 0
                    ? null
                    : { files: names, restore: recoveryCommand(checkout, logFoldersOf(names)) };
                // Logged as well as reported, so that a run that fails below still names them.
                if (leftover !== null)
                    ctx.log(`deleted earlier and not committed:\n${names.join("\n")}\nBring them back with:\n${leftover.restore}`);
                if (!dryRun && ready.some((f) => f.files > 0))
                    requireFreeIndex(checkout);
                const remove = () => {
                    for (const { fid: id, month } of ready) {
                        const reason = inUse(root, id);
                        if (reason !== null) {
                            skipped.push({ fid: id, month, reason });
                            continue;
                        }
                        const found = pruneFeature(checkout, id, month, { dryRun, log: ctx.log });
                        const { base, files, bytes } = found;
                        if (all && files.length === 0)
                            continue;
                        if (files.length > 0)
                            deleted.set(base, [...(deleted.get(base) ?? []), ...files]);
                        features.push({ fid: id, month, files: files.length, bytes });
                    }
                };
                const report = () => ctx.emit({ dryRun, features, skipped, commit, leftover });
                if (dryRun) {
                    remove();
                    report();
                }
                else {
                    // SIGINT and SIGTERM wait for this. What is already deleted is committed or
                    // restored, even when a later feature fails.
                    const scratch = makeScratch();
                    let failure;
                    await withCleanup(() => {
                        try {
                            remove();
                        }
                        catch (err) {
                            failure = err;
                        }
                    }, () => {
                        try {
                            if (deleted.size > 0) {
                                const pruned = features.filter((f) => f.files > 0);
                                const what = pruned.length === 1 ? pruned[0].fid : `${pruned.length} features`;
                                const subject = `docs(plans): prune run files of ${what}`;
                                commit = commitDeletions(scratch, checkout, deleted, subject, ctx.log);
                            }
                        }
                        catch (err) {
                            throw allOf(failure, err);
                        }
                        finally {
                            dropScratch(scratch, ctx.log);
                        }
                        report();
                        if (failure !== undefined)
                            throw failure;
                    });
                }
                return unread ? EXIT.USE_MCP : EXIT.OK;
            },
        },
    },
};
