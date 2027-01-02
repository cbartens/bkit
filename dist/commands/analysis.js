// commands/analysis.ts — the computations behind `bkit stats` (commands/stats.ts) and the
// cross-repo section of the harvest report (scripts/harvest/, bkit's checkout only).
//
// Provides:
//   1. Counts/rates/elapsed-time over telemetry rows.
//   2. Size↔outcome regression (error rate per `lines.total.added` bucket) over
//      `kind:"outcome"` rows.
//   3. Dispatch-size threshold computation, printed by `bkit stats` and the harvest report.
//   4. `counter.source` trust labelling: each outcome row is joined to its `counter` row
//      (model-self-report or shell-bus).
//   5. Per-rule compliance rate over `kind:"compliance"` rows.
//   6. Per-`bkit.version` release-attributed regression.
//
// Rows are read folded, so rows written without `schema` arrive in the current shape.
//
// Every figure built from `outcome`, `counter` or `compliance` rows is computed twice: once over
// the rows workflow closes wrote, once over the rows a direct chat wrote (`by.workflow`
// `utility`). No figure adds the two together.
//
// All computation is advisory + inform-only; never gates any workflow.
// See DE-34 for the shared-entrypoint + crash-isolation contract.
import { AGENT_CONTEXT_CAP, UNJUSTIFIED_REASON, compactionBoundsProblem, foldFrom, } from "../ledgers/telemetry.js";
import { mergeSpans } from "./workflow/time-split.js";
// ---------------------------------------------------------------------------
// Counts / rates summary
// ---------------------------------------------------------------------------
/** `by.workflow` of a row a direct chat wrote, outside any workflow run. */
export const UTILITY_WORKFLOW = "utility";
export const ROW_SOURCES = ["workflow", "utility"];
export function rowSource(row) {
    return row.by?.workflow === UTILITY_WORKFLOW ? "utility" : "workflow";
}
export function computeCounts(events) {
    const byKind = {};
    const byWorkflow = {};
    const byRepo = {};
    for (const ev of events) {
        (byKind[ev.kind] ??= { workflow: 0, utility: 0 })[rowSource(ev)]++;
        const workflow = ev.by?.workflow ?? "unknown";
        byWorkflow[workflow] = (byWorkflow[workflow] ?? 0) + 1;
        byRepo[ev.repo] = (byRepo[ev.repo] ?? 0) + 1;
    }
    return { total: events.length, byKind, byWorkflow, byRepo };
}
/** Over the rows that carry `time.totalMinutes`. */
export function computeElapsedStats(rows) {
    const durations = rows
        .map((r) => r.time?.totalMinutes)
        .filter((m) => typeof m === "number")
        .sort((a, b) => a - b);
    if (durations.length === 0) {
        return {
            count: 0,
            totalMinutes: 0,
            meanMinutes: 0,
            minMinutes: 0,
            maxMinutes: 0,
            p50Minutes: 0,
        };
    }
    const total = durations.reduce((s, v) => s + v, 0);
    return {
        count: durations.length,
        totalMinutes: total,
        meanMinutes: total / durations.length,
        minMinutes: durations[0] ?? 0,
        maxMinutes: durations[durations.length - 1] ?? 0,
        p50Minutes: durations[Math.floor(durations.length / 2)] ?? 0,
    };
}
/** Counts, rate, and ranked cause/workflow breakdowns for `ending: "failed"` outcome rows. */
export function computeFailureStats(rows) {
    const causeCounts = {};
    const workflowCounts = {};
    let failedRuns = 0;
    for (const r of rows) {
        if (r.ending !== "failed")
            continue;
        failedRuns++;
        const cause = r.cause ?? "unknown";
        causeCounts[cause] = (causeCounts[cause] ?? 0) + 1;
        const wf = r.by?.workflow ?? "unknown";
        workflowCounts[wf] = (workflowCounts[wf] ?? 0) + 1;
    }
    const totalRuns = rows.length;
    const byCause = Object.entries(causeCounts)
        .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
        .map(([cause, count]) => ({ cause, count }));
    const byWorkflow = Object.entries(workflowCounts)
        .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
        .map(([workflow, count]) => ({ workflow, count }));
    return {
        failedRuns,
        totalRuns,
        failureRate: totalRuns === 0 ? 0 : failedRuns / totalRuns,
        byCause,
        byWorkflow,
    };
}
/** Over the outcome rows whose `build.challenge.gate` is set. */
export function computeChallengeGate(rows) {
    const out = { runs: 0, small: 0, large: 0 };
    for (const r of rows) {
        const gate = r.build?.challenge?.gate;
        if (gate === undefined)
            continue;
        out.runs++;
        if (gate.skipped)
            out.small++;
        else
            out.large++;
    }
    return out;
}
/** Over the outcome rows whose `build.planReviewed` is a boolean. */
export function computePlanReviewStats(rows) {
    const out = { unreviewed: 0, total: 0 };
    for (const r of rows) {
        const reviewed = r.build?.planReviewed;
        if (typeof reviewed !== "boolean")
            continue;
        out.total++;
        if (!reviewed)
            out.unreviewed++;
    }
    return out;
}
/** Aggregate `outcome.build.testProof` counters across outcome rows carrying them. */
export function computeTestProofStats(rows) {
    const out = {
        runs: 0,
        unprovenInput: 0,
        replayAttempted: 0,
        replayRed: 0,
        replayRejectedFloor: 0,
        replaySkippedByReason: {},
        verdictReplayProven: 0,
        verdictHistoryEquivalent: 0,
        verdictOwnerRequired: 0,
        reviewerErrors: 0,
        hashDriftRefusals: 0,
        managerVerifiedClosures: 0,
        ownerWaivers: 0,
    };
    for (const r of rows) {
        const tp = r.build?.testProof;
        if (tp === undefined)
            continue;
        out.runs++;
        out.unprovenInput += tp.unprovenInput ?? 0;
        out.replayAttempted += tp.replayAttempted ?? 0;
        out.replayRed += tp.replayRed ?? 0;
        out.replayRejectedFloor += tp.replayRejectedFloor ?? 0;
        out.verdictReplayProven += tp.verdictReplayProven ?? 0;
        out.verdictHistoryEquivalent += tp.verdictHistoryEquivalent ?? 0;
        out.verdictOwnerRequired += tp.verdictOwnerRequired ?? 0;
        out.reviewerErrors += tp.reviewerErrors ?? 0;
        out.hashDriftRefusals += tp.hashDriftRefusals ?? 0;
        out.managerVerifiedClosures += tp.managerVerifiedClosures ?? 0;
        out.ownerWaivers += tp.ownerWaivers ?? 0;
        if (tp.replaySkippedByReason) {
            for (const [reason, count] of Object.entries(tp.replaySkippedByReason)) {
                out.replaySkippedByReason[reason] = (out.replaySkippedByReason[reason] ?? 0) + count;
            }
        }
    }
    return out;
}
/** Each agent type's context peak over the outcome rows' `context` blocks, against `cap`. */
export function computeAgentContext(rows, cap = AGENT_CONTEXT_CAP) {
    const by = {};
    let recorded = 0;
    for (const r of rows) {
        if (r.context === undefined)
            continue;
        const entries = Object.entries(r.context.byAgent);
        if (entries.length === 0)
            continue;
        recorded++;
        for (const [agent, a] of entries) {
            const e = (by[agent] ??= { agent, subagents: 0, runs: 0, peak: 0, overCap: 0 });
            e.subagents += a.runs;
            e.runs++;
            e.peak = Math.max(e.peak, a.peak);
            if (a.peak > cap)
                e.overCap++;
        }
    }
    return {
        cap,
        outcomes: rows.length,
        recorded,
        byAgent: Object.values(by).sort((a, b) => b.peak - a.peak || a.agent.localeCompare(b.agent)),
    };
}
const COMPACTION_RECENT_WINDOW = 20;
/**
 * Sums advised, unadvised, and unreadable compaction counts across outcome rows and flags
 * `midStepDecisionNeeded` when strictly more than 1 in 5 window-crossing chats went unadvised
 * across the newest 20 `recommend-once` runs (ordered by `ts`).
 */
export function computeCompactionAdvice(rows) {
    const counted = rows.filter((r) => r.context !== undefined &&
        (typeof r.context.windowCrossedAdvised === "number" ||
            typeof r.context.windowCrossedUnadvised === "number" ||
            typeof r.context.sizeUnreadable === "number"));
    let advised = 0;
    let unadvised = 0;
    let unreadable = 0;
    for (const r of counted) {
        advised += r.context?.windowCrossedAdvised ?? 0;
        unadvised += r.context?.windowCrossedUnadvised ?? 0;
        unreadable += r.context?.sizeUnreadable ?? 0;
    }
    const recent = [...counted].sort((a, b) => a.ts - b.ts).slice(-COMPACTION_RECENT_WINDOW);
    let recentAdvised = 0;
    let recentUnadvised = 0;
    for (const r of recent) {
        recentAdvised += r.context?.windowCrossedAdvised ?? 0;
        recentUnadvised += r.context?.windowCrossedUnadvised ?? 0;
    }
    return {
        runs: counted.length,
        advised,
        unadvised,
        unreadable,
        recentRuns: recent.length,
        recentAdvised,
        recentUnadvised,
        midStepDecisionNeeded: recentUnadvised * 5 > recentAdvised + recentUnadvised,
    };
}
const SIZE_BUCKETS = [
    { label: "XS (0–49)", min: 0, max: 49 },
    { label: "S (50–199)", min: 50, max: 199 },
    { label: "M (200–499)", min: 200, max: 499 },
    { label: "L (500–999)", min: 500, max: 999 },
    { label: "XL (1000+)", min: 1000, max: Infinity },
];
/**
 * Per-run NEW failures = this row's cumulative total minus the previous row's.
 *
 * `ledgers.failures.repo` is the repo's CUMULATIVE distinct-failure count at close.
 *
 * Previous = the newest outcome row for the SAME repo strictly before this one; the
 * first row for a repo has no predecessor, so its total IS its delta.
 *
 * Clamped at 0: totals can fall when a triage sweep folds duplicate keys away.
 */
export function newFailuresThisRun(row, allRows) {
    const previous = allRows
        .filter((r) => r.repo === row.repo && r.ts < row.ts)
        .sort((a, b) => b.ts - a.ts)[0];
    const failures = (r) => r.ledgers?.failures?.repo ?? 0;
    if (!previous)
        return failures(row);
    return Math.max(0, failures(row) - failures(previous));
}
const isErrorRun = (row, allRows) => newFailuresThisRun(row, allRows) > 0;
/** Identity of one workflow run: the key the close writes on both its counter and outcome rows. */
function runKey(row) {
    const sha = row.run?.parentSha;
    return sha ? JSON.stringify([row.repo, row.by?.workflow, sha]) : undefined;
}
export function computeRegression(rows, counterRows) {
    const shellBusRuns = new Set();
    for (const c of counterRows) {
        const key = runKey(c);
        if (c.counter?.source === "shell-bus" && key !== undefined)
            shellBusRuns.add(key);
    }
    const buckets = SIZE_BUCKETS.map((b) => ({
        label: b.label,
        minLines: b.min,
        maxLines: b.max,
        count: 0,
        errorCount: 0,
        errorRate: 0,
    }));
    let shellBusCount = 0;
    let modelSelfReportCount = 0;
    for (const row of rows) {
        // Trust tier labelling
        const key = runKey(row);
        if (key !== undefined && shellBusRuns.has(key)) {
            shellBusCount++;
        }
        else {
            modelSelfReportCount++;
        }
        // Bucket by lines added
        const lines = row.lines?.total?.added ?? 0;
        for (const bucket of buckets) {
            if (lines >= bucket.minLines && lines <= bucket.maxLines) {
                bucket.count++;
                if (isErrorRun(row, rows)) {
                    bucket.errorCount++;
                }
                break;
            }
        }
    }
    // Compute error rates
    for (const b of buckets) {
        b.errorRate = b.count > 0 ? b.errorCount / b.count : 0;
    }
    // Dispatch-size threshold: first bucket where errorRate > 0.5, else max bucket midpoint
    let threshold = 1000; // default: XL
    for (const b of buckets) {
        if (b.count > 0 && b.errorRate > 0.5) {
            threshold = b.minLines;
            break;
        }
    }
    return {
        buckets,
        dispatchSizeThreshold: threshold,
        shellBusCount,
        modelSelfReportCount,
        totalRows: rows.length,
    };
}
export function computeComplianceRates(rows) {
    const byRule = {};
    for (const row of rows) {
        const id = row.rule?.id ?? "unknown";
        if (!byRule[id]) {
            byRule[id] = { passCount: 0, failCount: 0, naCount: 0, totalCount: 0 };
        }
        const r = byRule[id];
        r.totalCount++;
        if (row.rule?.verdict === "pass")
            r.passCount++;
        else if (row.rule?.verdict === "fail")
            r.failCount++;
        else
            r.naCount++;
    }
    return Object.entries(byRule).map(([rule, counts]) => ({
        rule,
        ...counts,
        passRate: counts.totalCount > 0 ? counts.passCount / counts.totalCount : 0,
    }));
}
export function computeVersionCompliance(rows) {
    const byVersion = {};
    for (const row of rows) {
        const version = row.bkit?.version ?? "unknown";
        if (!byVersion[version])
            byVersion[version] = { pass: 0, total: 0 };
        const v = byVersion[version];
        v.total++;
        if (row.rule?.verdict === "pass")
            v.pass++;
    }
    return Object.entries(byVersion)
        .map(([version, { pass, total }]) => ({
        version,
        passRate: total > 0 ? pass / total : 0,
        totalRuns: total,
    }))
        .sort((a, b) => a.version.localeCompare(b.version, undefined, { numeric: true }));
}
/**
 * Unjustified-rate per `(subagent, model)`.
 *
 * Counts FOLDED entities, so an adjudication and its later close are one deferral,
 * not three. `unjustified` is carried verbatim through later rows, so the rate keeps
 * counting it.
 */
export function computeDeferralDiscipline(rows) {
    const byWriter = {};
    for (const row of rows) {
        const writer = row.by?.subagent ?? (row.by?.workflow ? `${row.by.workflow} (orchestrator)` : "unattributed");
        const model = row.by?.model ?? "unknown";
        const id = `${writer}\u0000${model}`;
        if (!byWriter[id])
            byWriter[id] = { writer, model, total: 0, unjustifiedCount: 0, byReason: {} };
        const w = byWriter[id];
        w.total++;
        const reason = row.reason ?? "unspecified";
        w.byReason[reason] = (w.byReason[reason] ?? 0) + 1;
        if (reason === UNJUSTIFIED_REASON)
            w.unjustifiedCount++;
    }
    return Object.values(byWriter)
        .map((w) => ({
        writer: w.writer,
        model: w.model,
        total: w.total,
        unjustifiedCount: w.unjustifiedCount,
        unjustifiedRate: w.total > 0 ? w.unjustifiedCount / w.total : 0,
        byReason: w.byReason,
    }))
        .sort((a, b) => b.unjustifiedCount - a.unjustifiedCount ||
        b.unjustifiedRate - a.unjustifiedRate ||
        b.total - a.total ||
        a.writer.localeCompare(b.writer));
}
function isObjectRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}
function measuredCompactionPair(scope) {
    if (!scope)
        return null;
    const { compactions: c, compactionRulesRereads: r } = scope;
    if (typeof c === "number" &&
        Number.isInteger(c) &&
        c >= 0 &&
        typeof r === "number" &&
        Number.isInteger(r) &&
        r >= 0 &&
        r <= c) {
        return [c, r];
    }
    return null;
}
function outcomeCompactionPair(r) {
    if (!isObjectRecord(r) || compactionBoundsProblem("outcome", r) !== undefined) {
        return null;
    }
    if (r.context !== undefined &&
        (!isObjectRecord(r.context) ||
            compactionBoundsProblem("outcome.context", r.context) !== undefined)) {
        return null;
    }
    const scope = r.compactions !== undefined || r.compactionRulesRereads !== undefined ? r : r.context;
    return measuredCompactionPair(scope);
}
function chatAgentUsageBlocks(agents) {
    if (agents === undefined)
        return [];
    if (!isObjectRecord(agents))
        return null;
    const byAgent = agents["byAgent"];
    if (byAgent === undefined)
        return [];
    if (!isObjectRecord(byAgent))
        return null;
    const blocks = [];
    for (const [name, entry] of Object.entries(byAgent)) {
        if (!isObjectRecord(entry))
            return null;
        const usage = entry["usage"];
        if (usage === undefined)
            continue;
        if (!isObjectRecord(usage) ||
            compactionBoundsProblem(`agents.byAgent.${name}.usage`, usage) !== undefined) {
            return null;
        }
        blocks.push(usage);
    }
    return blocks;
}
function chatByRunEntryValid(label, entry) {
    if (!isObjectRecord(entry) || compactionBoundsProblem(label, entry) !== undefined) {
        return false;
    }
    for (const sub of ["main", "agents"]) {
        const block = entry[sub];
        if (block !== undefined &&
            (!isObjectRecord(block) || compactionBoundsProblem(`${label}.${sub}`, block) !== undefined)) {
            return false;
        }
    }
    return true;
}
function chatByRunValid(byRun) {
    if (byRun === undefined || byRun === null)
        return true;
    if (Array.isArray(byRun)) {
        return byRun.every((item, i) => chatByRunEntryValid(`usage.byRun[${i}]`, item));
    }
    if (!isObjectRecord(byRun))
        return false;
    return Object.entries(byRun).every(([key, entry]) => chatByRunEntryValid(`usage.byRun.${key}`, entry));
}
function componentSumMatches(totalVal, parts, key) {
    if (!parts.some((p) => p[key] !== undefined))
        return true;
    let sum = 0;
    for (const p of parts) {
        const v = p[key];
        if (v === undefined)
            continue;
        if (typeof v !== "number" || !Number.isInteger(v) || v < 0)
            return false;
        sum += v;
    }
    return sum === totalVal;
}
function chatCompactionPair(c) {
    if (!isObjectRecord(c.usage))
        return null;
    const total = c.usage["total"];
    if (!isObjectRecord(total) || compactionBoundsProblem("usage.total", total) !== undefined) {
        return null;
    }
    const main = c.usage["main"];
    if (main !== undefined &&
        (!isObjectRecord(main) || compactionBoundsProblem("usage.main", main) !== undefined)) {
        return null;
    }
    if (!chatByRunValid(c.usage["byRun"]))
        return null;
    const agentBlocks = chatAgentUsageBlocks(c.agents);
    if (agentBlocks === null)
        return null;
    const pair = measuredCompactionPair({
        compactions: total["compactions"],
        compactionRulesRereads: total["compactionRulesRereads"],
    });
    if (!pair)
        return null;
    const parts = [...(main ? [main] : []), ...agentBlocks];
    if (!componentSumMatches(pair[0], parts, "compactions"))
        return null;
    if (!componentSumMatches(pair[1], parts, "compactionRulesRereads"))
        return null;
    return pair;
}
/** Sum post-compaction `.agents/rules.md` re-reads across outcome and optional chat rows. */
export function computeCompactionRereads(outcomeRows, chatRows = []) {
    let compactions = 0;
    let rereads = 0;
    for (const r of outcomeRows) {
        const pair = outcomeCompactionPair(r);
        if (pair) {
            compactions += pair[0];
            rereads += pair[1];
        }
    }
    for (const c of chatRows) {
        const pair = chatCompactionPair(c);
        if (pair) {
            compactions += pair[0];
            rereads += pair[1];
        }
    }
    return {
        compactions,
        rereads,
        rate: compactions > 0 ? rereads / compactions : null,
    };
}
/** One row per outcome row whose `models` holds a `main` entry, from its first one. */
export function computeRunHosts(rows) {
    const out = [];
    for (const r of rows) {
        const main = (r.models ?? []).find((m) => m.role === "main");
        if (main === undefined)
            continue;
        out.push({
            workflow: r.by?.workflow ?? "",
            run: r.run?.parentSha ?? "",
            host: main.host,
            model: main.model,
            effort: main.effort,
            source: main.source,
        });
    }
    return out;
}
/** Aggregate manager unstick episodes, commit rows, and before/after transitions. */
export function computeUnstickStats(outcomeRows) {
    let runs = 0;
    let episodes = 0;
    let rows = 0;
    const byKey = new Map();
    for (const r of outcomeRows) {
        const raw = r.unsticks;
        if (raw === null || typeof raw !== "object" || Array.isArray(raw))
            continue;
        const u = raw;
        if (typeof u.episodes !== "number" ||
            !Number.isInteger(u.episodes) ||
            u.episodes <= 0 ||
            typeof u.rows !== "number" ||
            !Number.isInteger(u.rows) ||
            u.rows < 0 ||
            !Array.isArray(u.list)) {
            continue;
        }
        runs += 1;
        episodes += u.episodes;
        rows += u.rows;
        for (const item of u.list) {
            if (item === null || typeof item !== "object" || Array.isArray(item))
                continue;
            const ep = item;
            if (typeof ep.effortBefore !== "string" ||
                typeof ep.effortAfter !== "string" ||
                typeof ep.modelBefore !== "string" ||
                typeof ep.modelAfter !== "string") {
                continue;
            }
            const key = `${ep.effortBefore}\0${ep.effortAfter}\0${ep.modelBefore}\0${ep.modelAfter}`;
            const cur = byKey.get(key);
            if (cur) {
                cur.episodes += 1;
            }
            else {
                byKey.set(key, {
                    effortBefore: ep.effortBefore,
                    effortAfter: ep.effortAfter,
                    modelBefore: ep.modelBefore,
                    modelAfter: ep.modelAfter,
                    episodes: 1,
                });
            }
        }
    }
    const transitions = [...byKey.values()].sort((a, b) => b.episodes - a.episodes ||
        a.effortBefore.localeCompare(b.effortBefore) ||
        a.effortAfter.localeCompare(b.effortAfter) ||
        a.modelBefore.localeCompare(b.modelBefore) ||
        a.modelAfter.localeCompare(b.modelAfter));
    return { runs, episodes, rows, transitions };
}
function percentiles(values) {
    if (values.length === 0)
        return { p50: null, p90: null };
    const sorted = [...values].sort((a, b) => a - b);
    const p50 = sorted[Math.floor(sorted.length / 2)];
    const p90 = sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.9) - 1)];
    return { p50, p90 };
}
/** Per-kind p50/p90 across non-failed `build` outcome rows that carry `time.split`. */
export function computeBuildTimeSplit(rows) {
    const splitRows = rows.filter((r) => r.by?.workflow === "build" && r.ending !== "failed" && r.time?.split !== undefined);
    const agentWork = [];
    const tests = [];
    const lockWait = [];
    const ownerWait = [];
    const idle = [];
    const idleByHost = Object.create(null);
    for (const r of splitRows) {
        const s = r.time.split;
        const host = (r.models ?? []).find((m) => m.role === "main")?.host ?? "unknown";
        const byHost = (idleByHost[host] ??= { runs: 0, idleMeasuredRuns: 0 });
        byHost.runs++;
        if (typeof s.idle === "number")
            byHost.idleMeasuredRuns++;
        agentWork.push(s.agentWork);
        tests.push(s.tests);
        lockWait.push(s.lockWait);
        ownerWait.push(s.ownerWait);
        if (typeof s.idle === "number")
            idle.push(s.idle);
    }
    return {
        runs: splitRows.length,
        idleMeasuredRuns: idle.length,
        idleByHost: { ...idleByHost },
        agentWork: percentiles(agentWork),
        tests: percentiles(tests),
        lockWait: percentiles(lockWait),
        ownerWait: percentiles(ownerWait),
        idle: percentiles(idle),
    };
}
/** Machine-level `tests` lock busy share, queue time, peak concurrency and advice across all split build runs. */
export function computeTestsLockBusy(rows) {
    const splitBuilds = rows
        .filter((r) => r.by?.workflow === "build" && r.time?.split !== undefined && r.testsLock !== undefined)
        .sort((a, b) => a.ts - b.ts);
    if (splitBuilds.length === 0) {
        return {
            runs: 0,
            slots: null,
            activeWindowMinutes: 0,
            heldMinutes: 0,
            busyShare: null,
            queueMinutes: 0,
            giveUps: 0,
            peakConcurrentBuilds: 0,
            queueingStartsAtBuilds: null,
            adviceLine: "No split build runs with tests-lock timings recorded yet.",
        };
    }
    let slots = null;
    let heldMinutes = 0;
    let queueMinutes = 0;
    let giveUps = 0;
    let workAndTests = 0;
    const allSpans = [];
    const sweepEvents = [];
    for (const r of splitBuilds) {
        const lock = r.testsLock;
        const time = r.time;
        const split = time.split;
        if (typeof lock.slots === "number" && Number.isInteger(lock.slots) && lock.slots >= 1) {
            slots = lock.slots;
        }
        heldMinutes += lock.heldMinutes;
        queueMinutes += lock.waitMinutes;
        giveUps += lock.giveUps;
        workAndTests += split.agentWork + split.tests;
        const runSpans = Array.isArray(time.activeSpans)
            ? time.activeSpans
            : time.end > time.start
                ? [[time.start, time.end]]
                : [];
        for (const [a, b] of mergeSpans(runSpans)) {
            allSpans.push([a, b]);
            sweepEvents.push({ t: a, delta: 1 }, { t: b, delta: -1 });
        }
    }
    const mergedWindow = mergeSpans(allSpans);
    const activeWindowMs = mergedWindow.reduce((sum, [a, b]) => sum + (b - a), 0);
    const activeWindowMinutes = Math.round((activeWindowMs / 60_000) * 10) / 10;
    sweepEvents.sort((a, b) => a.t - b.t || a.delta - b.delta);
    let cur = 0;
    let peakConcurrentBuilds = 0;
    for (const ev of sweepEvents) {
        cur += ev.delta;
        if (cur > peakConcurrentBuilds)
            peakConcurrentBuilds = cur;
    }
    heldMinutes = Math.round(heldMinutes * 10) / 10;
    queueMinutes = Math.round(queueMinutes * 10) / 10;
    const busyShare = activeWindowMinutes > 0 && slots !== null && slots > 0
        ? heldMinutes / (activeWindowMinutes * slots)
        : null;
    const testShare = workAndTests > 0 ? heldMinutes / workAndTests : 0;
    const queueingStartsAtBuilds = slots !== null && slots > 0 && testShare > 0
        ? Math.max(1, Math.floor(slots / testShare))
        : null;
    let adviceLine;
    if (slots === null || slots <= 0) {
        adviceLine = "Tests-lock slot count is unrecorded; concurrency threshold unavailable.";
    }
    else if (testShare <= 0 || queueingStartsAtBuilds === null) {
        adviceLine = "No tests-lock hold time recorded; concurrency threshold unavailable.";
    }
    else {
        const slotWord = slots === 1 ? "slot" : "slots";
        const buildWord = queueingStartsAtBuilds === 1 ? "build" : "builds";
        adviceLine = `With ${slots} tests-lock ${slotWord} and tests taking ${(testShare * 100).toFixed(0)}% of build work+test time, queueing starts at about ${queueingStartsAtBuilds} concurrent ${buildWord}.`;
    }
    return {
        runs: splitBuilds.length,
        slots,
        activeWindowMinutes,
        heldMinutes,
        busyShare,
        queueMinutes,
        giveUps,
        peakConcurrentBuilds,
        queueingStartsAtBuilds,
        adviceLine,
    };
}
export function computeRunFigures(outcomeRows, counterRows, complianceRows, chatRows = []) {
    const completedRows = outcomeRows.filter((r) => r.ending !== "failed");
    return {
        outcomes: outcomeRows.length,
        compliance: complianceRows.length,
        elapsed: computeElapsedStats(completedRows),
        regression: computeRegression(completedRows, counterRows),
        failures: computeFailureStats(outcomeRows),
        complianceRates: computeComplianceRates(complianceRows),
        versionCompliance: computeVersionCompliance(complianceRows),
        challengeGate: computeChallengeGate(outcomeRows),
        planReview: computePlanReviewStats(outcomeRows),
        testProof: computeTestProofStats(outcomeRows),
        agentContext: computeAgentContext(outcomeRows),
        compactionAdvice: computeCompactionAdvice(outcomeRows),
        compactionRereads: computeCompactionRereads(outcomeRows, chatRows),
        hosts: computeRunHosts(outcomeRows),
        unsticks: computeUnstickStats(outcomeRows),
        buildTimeSplit: computeBuildTimeSplit(completedRows),
        testsLockBusy: computeTestsLockBusy(outcomeRows),
    };
}
function runFigureLines(label, f) {
    const p = `[bkit-analysis] [${label}]`;
    const lines = [`${p} Run outcomes: ${f.outcomes} | Compliance rows: ${f.compliance}`];
    const { elapsed, regression, failures, challengeGate, complianceRates, versionCompliance } = f;
    if (elapsed.count > 0) {
        lines.push(`${p} Duration (min): mean=${elapsed.meanMinutes.toFixed(1)} | p50=${elapsed.p50Minutes.toFixed(1)} | min=${elapsed.minMinutes} | max=${elapsed.maxMinutes}`);
    }
    if (failures.failedRuns > 0) {
        const causes = failures.byCause.map((c) => `${c.cause}=${c.count}`).join(", ");
        const causePart = causes ? ` (${causes})` : "";
        lines.push(`${p} Failed runs: ${failures.failedRuns}/${failures.totalRuns} (${(failures.failureRate * 100).toFixed(1)}%)${causePart}`);
    }
    lines.push(`${p} #183 Size↔outcome regression (dispatch-size threshold: ${regression.dispatchSizeThreshold} lines added):`);
    for (const b of regression.buckets) {
        if (b.count > 0) {
            lines.push(`  ${b.label}: ${b.count} runs, ${b.errorCount} errors (${(b.errorRate * 100).toFixed(1)}%)`);
        }
    }
    lines.push(`${p} counter.source trust: shell-bus=${regression.shellBusCount} (trusted) | model-self-report=${regression.modelSelfReportCount} (untrusted)`);
    if (challengeGate.runs > 0) {
        lines.push(`${p} Build challenge size: ${challengeGate.small} small (challenge-1 skipped) | ${challengeGate.large} large, of ${challengeGate.runs} runs`);
    }
    if (complianceRates.length > 0) {
        lines.push(`${p} Per-rule compliance rates:`);
        for (const r of complianceRates) {
            lines.push(`  ${r.rule}: ${(r.passRate * 100).toFixed(1)}% pass (${r.passCount}/${r.totalCount})`);
        }
    }
    if (versionCompliance.length > 0) {
        lines.push(`${p} Per-bkit.version compliance:`);
        for (const v of versionCompliance) {
            lines.push(`  v${v.version}: ${(v.passRate * 100).toFixed(1)}% pass (${v.totalRuns} runs)`);
        }
    }
    if (f.testProof.runs > 0) {
        const tp = f.testProof;
        const skips = Object.entries(tp.replaySkippedByReason)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([k, v]) => `${k}=${v}`)
            .join(", ");
        lines.push(`${p} Test proof: runs=${tp.runs} | unproven=${tp.unprovenInput} | attempted=${tp.replayAttempted} | red=${tp.replayRed} | rejectedFloor=${tp.replayRejectedFloor} | replayProven=${tp.verdictReplayProven} | historyEquivalent=${tp.verdictHistoryEquivalent} | ownerRequired=${tp.verdictOwnerRequired} | reviewerErrors=${tp.reviewerErrors} | hashDriftRefusals=${tp.hashDriftRefusals} | managerVerifiedClosures=${tp.managerVerifiedClosures} | ownerWaivers=${tp.ownerWaivers}${skips ? ` | skipped(${skips})` : ""}`);
    }
    if (f.unsticks.episodes > 0) {
        lines.push(`${p} Manager unsticks: ${f.unsticks.episodes} episodes across ${f.unsticks.runs} runs (${f.unsticks.rows} commit rows)`);
    }
    const { compactions, rereads, rate } = f.compactionRereads;
    lines.push(`[bkit-analysis] (${label}) Post-compaction rules re-reads: ${rereads}/${compactions} (${rate !== null ? `${(rate * 100).toFixed(1)}%` : "n/a"})`);
    const { compactionAdvice } = f;
    if (compactionAdvice.runs > 0) {
        lines.push(`${p} Compaction recommendations: runs=${compactionAdvice.runs} | advised=${compactionAdvice.advised} | unadvised=${compactionAdvice.unadvised} | unreadable=${compactionAdvice.unreadable}${compactionAdvice.midStepDecisionNeeded ? " | mid-step hook decision needed" : ""}`);
    }
    return lines;
}
/**
 * Analyse the folded rows of `paths`, leaving out rows of `skipKinds`.
 * Folds whole rows in memory rather than querying `--brief` because the report
 * aggregates numeric `time`, `lines`, `steps`, `counter`, `rule`, `build` and
 * `reason` payloads that `--brief` omits.
 */
export function runAnalysis(paths, skipKinds = new Set()) {
    const { state, rowCount, malformedLineCount } = foldFrom(paths);
    const events = [...state.values()].filter((ev) => !skipKinds.has(ev.kind));
    const grouped = () => ({
        outcome: [],
        counter: [],
        compliance: [],
        chat: [],
    });
    const bySource = {
        workflow: grouped(),
        utility: grouped(),
    };
    const deferralRows = [];
    for (const ev of events) {
        const g = bySource[rowSource(ev)];
        if (ev.kind === "outcome") {
            g.outcome.push(ev);
        }
        else if (ev.kind === "counter") {
            g.counter.push(ev);
        }
        else if (ev.kind === "compliance") {
            g.compliance.push(ev);
        }
        else if (ev.kind === "chat") {
            g.chat.push(ev);
        }
        else if (ev.kind === "deferral") {
            deferralRows.push(ev);
        }
    }
    const counts = computeCounts(events);
    const runs = {
        workflow: computeRunFigures(bySource.workflow.outcome, bySource.workflow.counter, bySource.workflow.compliance, bySource.workflow.chat),
        utility: computeRunFigures(bySource.utility.outcome, bySource.utility.counter, bySource.utility.compliance, bySource.utility.chat),
    };
    const deferralDiscipline = computeDeferralDiscipline(deferralRows);
    const reportLines = [
        `[bkit-analysis] Telemetry rows: ${rowCount} | malformed: ${malformedLineCount}`,
        `[bkit-analysis] Kinds: ${JSON.stringify(counts.byKind)}`,
        `[bkit-analysis] Workflows: ${JSON.stringify(counts.byWorkflow)}`,
        ...runFigureLines("workflow", runs.workflow),
        ...runFigureLines(UTILITY_WORKFLOW, runs.utility),
    ];
    // Deferral discipline — who defers work they should have finished.
    if (deferralDiscipline.length > 0) {
        const totals = deferralDiscipline.reduce((acc, d) => ({ total: acc.total + d.total, unjust: acc.unjust + d.unjustifiedCount }), { total: 0, unjust: 0 });
        reportLines.push(`[bkit-analysis] Deferral discipline: ${totals.unjust}/${totals.total} adjudicated unjustified (${((totals.unjust / totals.total) * 100).toFixed(1)}%), by writer:`);
        for (const d of deferralDiscipline) {
            const reasons = Object.entries(d.byReason)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([reason, n]) => `${reason}=${n}`)
                .join(" ");
            reportLines.push(`  ${d.writer} [${d.model}]: ${d.unjustifiedCount}/${d.total} unjustified (${(d.unjustifiedRate * 100).toFixed(1)}%) | ${reasons}`);
        }
    }
    return { counts, runs, deferralDiscipline, reportLines };
}
