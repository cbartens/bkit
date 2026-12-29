// commands/stats.ts — `bkit stats`: this repo's stats report.
//
// Reads THIS repo's `.bkit/stats.jsonl`, `.bkit/friction.jsonl` and `docs/deferrals.jsonl`,
// runs the computations in commands/analysis.ts over them, writes `.bkit/stats.md` and
// prints it. Never reads another repo, chat history or `harvest/`: the cross-repo report is
// `harvest/stats.md`, written by the harvest script in bkit's own checkout.
//
// `.bkit/stats.md` is committed. It holds no timestamp, so it changes only when the ledgers do.
// `chat` / `run` rows left in `.bkit/stats.jsonl` (written there before they moved to
// `harvest/`) are not counted.
//
// Advisory + inform-only: never gates a workflow, always exits 0.
// See DE-34 for the shared-entrypoint + crash-isolation contract.

import * as fs from "node:fs";
import * as path from "node:path";
import { markdownTable } from "../shared/text.js";
import {
  ROW_SOURCES,
  runAnalysis,
  type AnalysisReport,
  type RowSource,
  type RunFigures,
} from "./analysis.js";
import { CHALLENGE_SMALL } from "./workflow/challenge.js";

/**
 * The ledgers `bkit stats` reads, relative to the repo root.
 * Reads whole rows in memory rather than `--brief` because repository stats
 * aggregate numeric `lines`, `steps`, `time`, `rule`, `counter` and `reason`
 * blocks that `--brief` omits.
 */
export const STATS_SOURCES = [
  ".bkit/stats.jsonl",
  ".bkit/friction.jsonl",
  "docs/deferrals.jsonl",
] as const;

/** Where `bkit stats` writes its report, relative to the repo root. */
export const STATS_REPORT = ".bkit/stats.md";

/** The rules box the report opens with, under its title. */
const STATS_HEADER = [
  "> [!CAUTION]",
  `> **Purpose:** This repo's workflow statistics, computed from ${STATS_SOURCES.map((s) => `\`${s}\``).join(", ")}. Workflow closes append the rows; rows a direct chat wrote (\`utility\`) are reported apart.`,
  ">",
  "> **Rules:**",
  ">",
  "> - Generated — do not edit. `bkit stats` rewrites this file.",
].join("\n");

/** Kinds the harvest owns: never counted in a repo's own report. */
const HARVEST_KINDS = new Set(["chat", "run"]);

const pct = (rate: number): string => `${(rate * 100).toFixed(1)}%`;

/** A markdown table under a prettier-ignore marker, or nothing when there are no rows. */
function table(head: string[], rows: (string | number)[][]): string[] {
  const lines = markdownTable(head, rows);
  return lines.length === 0 ? [] : ["<!-- prettier-ignore -->", ...lines, ""];
}

/** Sorted `[key, count]` pairs of a count map, largest first, then by name. */
function ranked(counts: Record<string, number>): [string, number][] {
  return Object.entries(counts).sort(([a, x], [b, y]) => y - x || a.localeCompare(b));
}

/** Each source's section heading and the sentence under it. */
const SOURCE_SECTIONS: Record<RowSource, { heading: string; intro: string }> = {
  workflow: {
    heading: "Workflow runs",
    intro: "Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.",
  },
  utility: {
    heading: "Direct chats (`utility`)",
    intro:
      "Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.",
  },
};

/** One source's figures under `### ` headings. */
function runFigureSections(f: RunFigures, source: RowSource): string[] {
  const { elapsed, regression, challengeGate, complianceRates, versionCompliance } = f;
  const out: string[] = [];

  out.push("### Run durations", "");
  if (elapsed.count === 0) {
    out.push("No outcome row records a duration.", "");
  } else {
    out.push(
      ...table(
        ["Runs", "Mean (min)", "Median (min)", "Min (min)", "Max (min)"],
        [
          [
            elapsed.count,
            elapsed.meanMinutes.toFixed(1),
            elapsed.p50Minutes.toFixed(1),
            elapsed.minMinutes,
            elapsed.maxMinutes,
          ],
        ],
      ),
    );
  }

  if (f.failures.failedRuns > 0) {
    out.push("### Failed runs", "");
    out.push(
      `${f.failures.failedRuns} of ${f.failures.totalRuns} runs failed (${pct(f.failures.failureRate)}).`,
      "",
    );
    out.push(
      ...table(
        ["Cause", "Failed runs"],
        f.failures.byCause.map((c) => [c.cause, c.count]),
      ),
    );
  }

  const split = f.buildTimeSplit;
  if (split.runs > 0) {
    const fmtMin = (v: number | null) => (v === null ? "—" : v.toFixed(1));
    out.push("### Build time split", "");
    out.push(
      ...table(
        ["Kind", "Median (min)", "p90 (min)"],
        [
          ["Agent work", fmtMin(split.agentWork.p50), fmtMin(split.agentWork.p90)],
          ["Tests", fmtMin(split.tests.p50), fmtMin(split.tests.p90)],
          ["Lock wait", fmtMin(split.lockWait.p50), fmtMin(split.lockWait.p90)],
          ["Owner wait", fmtMin(split.ownerWait.p50), fmtMin(split.ownerWait.p90)],
          ["Idle", fmtMin(split.idle.p50), fmtMin(split.idle.p90)],
        ],
      ),
    );
    const byHost = Object.entries(split.idleByHost)
      .map(([host, c]) => `${host} ${c.idleMeasuredRuns} of ${c.runs}`)
      .join(", ");
    out.push(
      `Idle measured on ${split.idleMeasuredRuns} of ${split.runs} split build runs${byHost === "" ? "" : ` (${byHost})`}.`,
      "",
    );
  }

  const lock = f.testsLockBusy;
  if (lock.runs > 0) {
    out.push("### Tests lock & concurrency", "");
    out.push(
      ...table(
        [
          "Split builds",
          "Slots",
          "Active window (min)",
          "Held (min)",
          "Busy share",
          "Queue (min)",
          "Give-ups",
          "Peak concurrent",
        ],
        [
          [
            lock.runs,
            lock.slots ?? "—",
            lock.activeWindowMinutes.toFixed(1),
            lock.heldMinutes.toFixed(1),
            lock.busyShare === null ? "—" : pct(lock.busyShare),
            lock.queueMinutes.toFixed(1),
            lock.giveUps,
            lock.peakConcurrentBuilds,
          ],
        ],
      ),
    );
    out.push(lock.adviceLine, "");
  }

  out.push("### Change size vs failures", "");
  out.push(
    `A run counts as an error when it added failures. Dispatch-size threshold: ${regression.dispatchSizeThreshold} lines added.`,
    "",
  );
  out.push(
    ...table(
      ["Lines added", "Runs", "Errors", "Error rate"],
      regression.buckets
        .filter((b) => b.count > 0)
        .map((b) => [b.label, b.count, b.errorCount, pct(b.errorRate)]),
    ),
  );
  out.push(
    `Attempt counters: ${regression.shellBusCount} counted by the shell (trusted), ${regression.modelSelfReportCount} reported by the model (untrusted).`,
    "",
  );

  if (challengeGate.runs > 0) {
    out.push("### Build challenge size", "");
    out.push(
      `Small changes (under ${CHALLENGE_SMALL.lines} lines and ${CHALLENGE_SMALL.files} files) run the security reviewer alone.`,
      "",
    );
    out.push(
      ...table(
        ["Runs", "Small (challenge-1 skipped)", "Large"],
        [[challengeGate.runs, challengeGate.small, challengeGate.large]],
      ),
    );
  }

  if (f.planReview.total > 0) {
    out.push("### Plan review", "");
    out.push(
      `Builds built without your review: ${f.planReview.unreviewed} of ${f.planReview.total}.`,
      "",
    );
  }

  if (f.testProof.runs > 0) {
    const tp = f.testProof;
    const skips = Object.entries(tp.replaySkippedByReason)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`)
      .join(", ");
    out.push("### Test proof", "");
    out.push(
      ...table(
        [
          "Runs",
          "Unproven",
          "Attempted",
          "Red",
          "Rejected floor",
          "Replay proven",
          "History equivalent",
          "Owner required",
          "Reviewer errors",
          "Hash drift refusals",
          "Manager verified",
          "Owner waivers",
          "Skipped by reason",
        ],
        [
          [
            tp.runs,
            tp.unprovenInput,
            tp.replayAttempted,
            tp.replayRed,
            tp.replayRejectedFloor,
            tp.verdictReplayProven,
            tp.verdictHistoryEquivalent,
            tp.verdictOwnerRequired,
            tp.reviewerErrors,
            tp.hashDriftRefusals,
            tp.managerVerifiedClosures,
            tp.ownerWaivers,
            skips || "—",
          ],
        ],
      ),
    );
  }

  const context = f.agentContext;
  out.push("### Agent context peaks", "");
  if (context.recorded === 0) {
    out.push(
      source === "workflow"
        ? "No context data. A close records it from the Claude Code session that ran the workflow."
        : "No outcome row records context.",
      "",
    );
  } else {
    out.push(
      `Cap: ${context.cap} tokens per agent. ${context.recorded} of ${context.outcomes} runs recorded context.`,
      "",
    );
    out.push(
      ...table(
        ["Agent type", "Subagents", "Runs", "Peak (tokens)", "Runs over cap"],
        context.byAgent.map((a) => [a.agent, a.subagents, a.runs, a.peak, a.overCap]),
      ),
    );
  }

  if (f.hosts.length > 0) {
    out.push("### Hosts and models per run", "");
    out.push(
      "The host of each run and its main chat's model and effort. Source: `read` from the run's own chat, `matched` from a chat in the run's repo that starts the run's workflow for its issue during the run, `configured` from the installed agent file.",
      "",
    );
    out.push(
      ...table(
        ["Workflow", "Run", "Host", "Model", "Effort", "Source"],
        f.hosts.map((h) => [
          h.workflow,
          `\`${h.run.slice(0, 12)}\``,
          h.host,
          h.model ?? "—",
          h.effort ?? "—",
          h.source,
        ]),
      ),
    );
  }

  if (f.unsticks.episodes > 0) {
    out.push("### Manager unsticks", "");
    out.push(
      `${f.unsticks.episodes} ${f.unsticks.episodes === 1 ? "episode" : "episodes"} across ${f.unsticks.runs} ${f.unsticks.runs === 1 ? "run" : "runs"} (${f.unsticks.rows} commit ${f.unsticks.rows === 1 ? "row" : "rows"}).`,
      "",
    );
    out.push(
      ...table(
        ["Effort before", "Effort after", "Model before", "Model after", "Episodes"],
        f.unsticks.transitions.map((t) => [
          t.effortBefore,
          t.effortAfter,
          t.modelBefore,
          t.modelAfter,
          t.episodes,
        ]),
      ),
    );
  }

  const { compactionRereads, compactionAdvice } = f;
  if (compactionAdvice.runs > 0) {
    out.push("### Compaction recommendations", "");
    out.push(
      ...table(
        ["Runs", "Advised", "Unadvised", "Unreadable"],
        [
          [
            compactionAdvice.runs,
            compactionAdvice.advised,
            compactionAdvice.unadvised,
            compactionAdvice.unreadable,
          ],
        ],
      ),
    );
    if (compactionAdvice.midStepDecisionNeeded) {
      const crossing = compactionAdvice.recentAdvised + compactionAdvice.recentUnadvised;
      out.push(
        `Mid-step hook decision flag: ${compactionAdvice.recentUnadvised} of ${crossing} window-crossing chats went unadvised across the last ${compactionAdvice.recentRuns} recommend-once runs (more than 1 in 5). Revisit the deferred mid-step hook decision.`,
        "",
      );
    }
  }
  out.push("### Post-compaction rules re-reads", "");
  if (compactionRereads.rate === null) {
    out.push("No compactions recorded (0/0, n/a).", "");
  } else {
    out.push(
      ...table(
        ["Compactions", "Rules re-reads", "Re-read rate"],
        [[compactionRereads.compactions, compactionRereads.rereads, pct(compactionRereads.rate)]],
      ),
    );
  }

  if (complianceRates.length > 0) {
    out.push("### Compliance by rule", "");
    out.push(
      ...table(
        ["Rule", "Pass", "Fail", "n/a", "Pass rate"],
        complianceRates.map((r) => [r.rule, r.passCount, r.failCount, r.naCount, pct(r.passRate)]),
      ),
    );
  }

  if (versionCompliance.length > 0) {
    out.push("### Compliance by bkit version", "");
    out.push(
      ...table(
        ["Version", "Runs", "Pass rate"],
        versionCompliance.map((v) => [v.version, v.totalRuns, pct(v.passRate)]),
      ),
    );
  }
  return out;
}

/**
 * The report as markdown sections under `## ` headings. `title` is the `# ` heading;
 * `header` the block under it: which rows were read, and the rules for reading the file.
 */
export function renderStatsMarkdown(
  report: AnalysisReport,
  title = "bkit stats",
  header = "",
): string {
  const { counts, runs, deferralDiscipline } = report;
  const out: string[] = [`# ${title}`, "", header, ""];

  out.push("## Rows", "");
  if (counts.total === 0) {
    out.push("No rows yet. Workflows append them at close.", "");
    return out.join("\n");
  }
  out.push(
    ...table(
      ["Kind", "Workflow rows", "Direct-chat rows"],
      Object.entries(counts.byKind)
        .sort(
          ([a, x], [b, y]) =>
            y.workflow - x.workflow || y.utility - x.utility || a.localeCompare(b),
        )
        .map(([kind, n]) => [kind, n.workflow, n.utility]),
    ),
  );
  out.push(...table(["Workflow", "Rows"], ranked(counts.byWorkflow)));
  if (Object.keys(counts.byRepo).length > 1) {
    out.push(...table(["Repo", "Rows"], ranked(counts.byRepo)));
  }

  for (const source of ROW_SOURCES) {
    const f = runs[source];
    const { heading, intro } = SOURCE_SECTIONS[source];
    out.push(`## ${heading}`, "", intro, "");
    if (source === "utility" && f.outcomes === 0 && f.compliance === 0) {
      out.push("No outcome or compliance rows from direct chats.", "");
      continue;
    }
    out.push(...runFigureSections(f, source));
  }

  if (deferralDiscipline.length > 0) {
    out.push("## Deferral discipline", "");
    out.push("Deferrals adjudicated unjustified, by the writer that deferred.", "");
    out.push(
      ...table(
        ["Writer", "Model", "Deferrals", "Unjustified", "Rate", "Reasons"],
        deferralDiscipline.map((d) => [
          d.writer,
          d.model,
          d.total,
          d.unjustifiedCount,
          pct(d.unjustifiedRate),
          Object.entries(d.byReason)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([reason, n]) => `${reason}=${n}`)
            .join(" "),
        ]),
      ),
    );
  }

  return out.join("\n").replace(/\n+$/, "\n");
}

/** Build this repo's report from the ledgers under `root`. */
export function buildRepoStats(root: string): string {
  const files = STATS_SOURCES.map((rel) => path.join(root, rel)).filter((p) => fs.existsSync(p));
  return renderStatsMarkdown(runAnalysis(files, HARVEST_KINDS), "bkit stats", STATS_HEADER);
}

// stats — this repo's stats report. Advisory + inform-only: exits 0.
// See DE-34 for the shared-entrypoint + crash-isolation contract.
export function runStatsCommand(): void {
  try {
    const root = process.cwd();
    const markdown = buildRepoStats(root);
    fs.writeFileSync(path.join(root, STATS_REPORT), markdown, "utf-8");
    console.log(markdown);
    console.error(`[bkit-stats] wrote ${STATS_REPORT}`);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[bkit-stats] stats error (fail-open): ${msg}`);
  }
}
