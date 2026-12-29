import { matchesChallengeDeferral, resolveAcceptedFindings } from "./challenge.js";
import { readBkitConfig } from "../../shared/settings.js";
import {
  activeCheckRows,
  activeRunRows,
  assignFindingIds,
  checkoutRoot,
  deriveFindingStatuses,
  evaluateStaleRejectedChecks,
  findingGoal,
  findingKey,
  isHexSha,
  mergeFindings,
  normalizeLocation,
  parseFindings,
  reviewVerdict,
  snapshotFindings,
  type CheckBasis,
  type ReviewVerdict,
  type SnapshotFinding,
} from "./review-findings.js";
import type { StatusRow } from "../../ledgers/status.js";
import type { PlanTaskBlock } from "./plan-blocks.js";
import type { SummaryInput } from "./summary.js";

type Row = Record<string, unknown>;
type Task = PlanTaskBlock & { path: string };

const artifacts = (row: Row): string[] =>
  Array.isArray(row.artifacts)
    ? row.artifacts.filter((p): p is string => typeof p === "string")
    : [];

/** The latest assessment must cover this task, after its finding and last execution. */
export function taskVerified(input: SummaryInput, task: Task, after: number): boolean {
  const assessments = input.rows
    .map((row, index) => ({ row, index }))
    .filter(
      ({ row }) =>
        row.type === "step-done" && row.step === "build-plan-verify" && row.group === task.group,
    );
  const latest = assessments.at(-1);
  if (
    !task.done ||
    latest === undefined ||
    latest.index <= after ||
    latest.row.verdict !== "PASS" ||
    (latest.row.failures !== undefined && latest.row.failures !== 0)
  )
    return false;
  if (
    input.rows
      .slice(latest.index + 1)
      .some(
        (r) =>
          r.type === "step-done" &&
          r.group === task.group &&
          (r.step === "build-plan-tasks" || r.step === "build-plan-gaps-remediate"),
      )
  )
    return false;
  return artifacts(latest.row).some((p) => {
    const header = (input.read(p) ?? "").split("<!-- verdict:end -->")[0]!;
    const numbers =
      /^Tasks:[ \t]*(.*)$/m
        .exec(header)?.[1]
        ?.split(",")
        .map((n) => Number(n.trim())) ?? [];
    return /^Verdict:[ \t]*PASS[ \t]*$/m.test(header) && numbers.includes(task.task);
  });
}

export interface RejectedSummaryItem {
  id: string;
  key: string;
  severity: string;
  location: string;
  title: string;
  basis: CheckBasis;
  why: string;
}

export interface UnsettledSummaryItem {
  id: string;
  key: string;
  severity: string;
  location: string;
  title: string;
  why?: string;
}

export interface ChallengeResolution {
  resolved: string[];
  failures: string[];
  concerns: string[];
  rejected: RejectedSummaryItem[];
  unsettledHigh: UnsettledSummaryItem[];
  unmarkedConfidence: number;
  unmarkedFindings: Array<{ id: string; key: string }>;
  effectiveVerdict: ReviewVerdict;
  flooredVerdict: ReviewVerdict;
}

/** Latest active-run `build-challenge` round so later-round checks settle earlier-round findings. */
function latestChallengeRound(rows: readonly Row[], fallbackRound: number): number {
  let maxRound = fallbackRound;
  for (const r of activeRunRows(rows as StatusRow[], "build")) {
    if (r.type === "step-done" && r.step === "build-challenge") {
      const rRound = typeof r.round === "number" ? r.round : 1;
      if (rRound > maxRound) maxRound = rRound;
    }
  }
  return maxRound;
}

/** Derive the floored `reviewVerdict` for a single `build-challenge` `step-done` row. */
export function challengeRowVerdict(input: SummaryInput, row: Row, tasks: Task[]): ReviewVerdict {
  const header = typeof row.verdict === "string" ? row.verdict : "PASS";
  const round = typeof row.round === "number" ? row.round : 1;
  const checkRound = latestChallengeRound(input.rows, round);
  const snap = snapshotFindings(row.challengeFindings, { prefix: "C", round });
  if (snap === undefined) {
    return reviewVerdict({
      headerVerdict: header,
      derived: [],
      ...(row.challengeFindings === null ? { missingReport: true } : {}),
    });
  }
  const accepted = resolveAcceptedFindings({
    decisionFiles: input.decisionFiles,
    read: input.read,
    cwd: input.root ?? process.cwd(),
    rows: input.rows as StatusRow[],
    workflow: "build",
    fallbackFindings: snap,
  });
  const derived = deriveFindingStatuses({
    findings: snap,
    rows: input.rows as StatusRow[],
    workflow: "build",
    step: "build-challenge",
    round: checkRound,
    planTasks: tasks,
    acceptedKeys: accepted.keys,
    acceptedLocations: accepted.locations,
    cwd: input.root ?? process.cwd(),
  });
  return reviewVerdict({ headerVerdict: header, derived: derived.findings });
}

export interface ReviewRowAssessment {
  effectiveVerdict: ReviewVerdict;
  missingReport: boolean;
  uncheckedNeedsValidation: number;
  unsettledCritical: number;
}

/** Derive the floored `reviewVerdict` and finding counts for a `plan-review` or `design-review` row. */
export function reviewRowAssessment(
  input: SummaryInput,
  row: Row,
  workflow: string,
  step: string,
): ReviewRowAssessment {
  const header = typeof row.verdict === "string" ? row.verdict : "PASS";
  const round =
    typeof row.round === "number" ? row.round : typeof row.attempt === "number" ? row.attempt : 1;
  const prefix = step.startsWith("plan-") ? "P" : step.startsWith("design-") ? "D" : "C";
  const snap = snapshotFindings(row.reviewFindings, { prefix, round });
  if (snap === undefined) {
    const missingReport = row.reviewFindings === null;
    return {
      effectiveVerdict: reviewVerdict({
        headerVerdict: header,
        derived: [],
        ...(missingReport ? { missingReport: true } : {}),
        criticalFloor: "CONCERNS",
      }),
      missingReport,
      uncheckedNeedsValidation: 0,
      unsettledCritical: 0,
    };
  }
  const cwd = input.root ?? process.cwd();
  const maxChecksPerRound = readBkitConfig(checkoutRoot(cwd)).tasks.maxPerGroup;
  const checks = activeCheckRows(input.rows as StatusRow[], workflow, step).filter(
    (c) => c.round <= round,
  );
  let staleIds: ReadonlySet<string>;
  if (input.root !== undefined) {
    staleIds = evaluateStaleRejectedChecks({
      checks,
      round,
      snapshot: snap,
      cwd: input.root,
    }).staleIds;
  } else {
    const latestCurrentById = new Map<string, (typeof checks)[number]>();
    const latestPriorByKey = new Map<string, (typeof checks)[number]>();
    for (const c of checks) {
      if (c.round === round) latestCurrentById.set(c.id, c);
      else if (c.round < round) latestPriorByKey.set(c.key, c);
    }
    const invalidStale = new Set<string>();
    const freshCurrentIds = new Set<string>();
    const freshCurrentKeys = new Set<string>();
    for (const c of latestCurrentById.values()) {
      if (c.result === "rejected" && !isHexSha(c.sha)) {
        invalidStale.add(c.id);
      } else {
        freshCurrentIds.add(c.id);
        freshCurrentKeys.add(c.key);
      }
    }
    const snapshotIds = new Set(snap.map((f) => f.id));
    const snapshotKeys = new Set(snap.map((f) => f.key));
    for (const c of latestPriorByKey.values()) {
      if (
        c.result === "rejected" &&
        !freshCurrentIds.has(c.id) &&
        !freshCurrentKeys.has(c.key) &&
        (snapshotIds.has(c.id) || snapshotKeys.has(c.key)) &&
        !isHexSha(c.sha)
      ) {
        invalidStale.add(c.id);
      }
    }
    staleIds = invalidStale;
  }
  const derived = deriveFindingStatuses({
    findings: snap,
    rows: input.rows as StatusRow[],
    workflow,
    step,
    round,
    maxChecksPerRound,
    staleIds,
    cwd,
  });
  const uncheckedNeedsValidation = derived.findings.filter(
    (f) => f.status === "needs-validation" && !f.overBudget,
  ).length;
  const unsettledCritical = derived.findings.filter(
    (f) =>
      f.severity === "CRITICAL" &&
      f.status !== "rejected" &&
      f.status !== "accepted" &&
      (f.overBudget || (f.unsettled && f.status !== "needs-validation")),
  ).length;
  return {
    effectiveVerdict: reviewVerdict({
      headerVerdict: header,
      derived: derived.findings,
      criticalFloor: "CONCERNS",
    }),
    missingReport: false,
    uncheckedNeedsValidation,
    unsettledCritical,
  };
}

/** Unreadable or incomplete evidence leaves the recorded assessment unresolved. */
export function challengeResolution(
  input: SummaryInput,
  row: Row,
  index: number,
  tasks: Task[],
): ChallengeResolution | undefined {
  const paths = artifacts(row);
  const round = row.round;
  if (paths.length === 0 || typeof round !== "number") return undefined;
  const later = input.rows
    .slice(index + 1)
    .filter((r) => r.type === "step-done" && r.step === "build-challenge");
  if (
    row.challengeFindings === undefined &&
    later.some((r) => artifacts(r).some((p) => paths.includes(p)))
  ) {
    const latest = later.at(-1)!;
    const roundTasks = tasks.filter((t) =>
      (/\*\*Round:\*\*\s*([\d, ]+)/.exec(t.text)?.[1]?.split(",").map(Number) ?? []).includes(
        round,
      ),
    );
    if (
      challengeRowVerdict(input, latest, tasks) !== "PASS" ||
      !paths.every((p) => artifacts(latest).includes(p)) ||
      roundTasks.length === 0 ||
      !roundTasks.every((t) => taskVerified(input, t, index))
    )
      return undefined;
    return {
      resolved: [
        `build-challenge round ${round}, resolved by build-plan-verify and the later passing challenge covering the same reports`,
      ],
      failures: [],
      concerns: [],
      rejected: [],
      unsettledHigh: [],
      unmarkedConfidence: 0,
      unmarkedFindings: [],
      effectiveVerdict: "PASS",
      flooredVerdict: "PASS",
    };
  }
  let findings: SnapshotFinding[];
  if (row.challengeFindings !== undefined) {
    const snapshot = snapshotFindings(row.challengeFindings, { prefix: "C", round });
    if (snapshot === undefined) return undefined;
    findings = snapshot;
  } else {
    const reports = paths.map((p) => input.read(p));
    if (reports.some((t) => t === null)) return undefined;
    try {
      const merged = mergeFindings(
        reports.map((t, i) => parseFindings(t!, paths[i]!, input.root ?? process.cwd())),
        new Set(),
      );
      findings = assignFindingIds(merged.findings, { prefix: "C", round }).findings.map((f) => ({
        id: f.id,
        key: f.key,
        severity: f.severity,
        location: f.location,
        title: f.title,
        goal: findingGoal(f),
        confidence: f.confidence,
        confidenceMarked: f.confidenceMarked,
        ...(f.prior !== undefined ? { prior: f.prior } : {}),
      }));
    } catch (error) {
      const header = typeof row.verdict === "string" ? row.verdict : "FAIL";
      return {
        resolved: [],
        failures: row.verdict === "FAIL" ? [`build-challenge FAIL: ${String(error)}`] : [],
        concerns: row.verdict === "CONCERNS" ? [`build-challenge CONCERNS: ${String(error)}`] : [],
        rejected: [],
        unsettledHigh: [],
        unmarkedConfidence: 0,
        unmarkedFindings: [],
        effectiveVerdict: header === "FAIL" ? "FAIL" : header === "CONCERNS" ? "CONCERNS" : "PASS",
        flooredVerdict: "PASS",
      };
    }
  }
  if (findings.length === 0) return undefined;

  const accepted = resolveAcceptedFindings({
    decisionFiles: input.decisionFiles,
    read: input.read,
    cwd: input.root ?? process.cwd(),
    rows: input.rows as StatusRow[],
    workflow: "build",
    fallbackFindings: findings,
  });
  const checkRound = latestChallengeRound(input.rows, round);
  const derivedResult = deriveFindingStatuses({
    findings,
    rows: input.rows as StatusRow[],
    workflow: "build",
    step: "build-challenge",
    round: checkRound,
    planTasks: tasks,
    acceptedKeys: accepted.keys,
    acceptedLocations: accepted.locations,
    cwd: input.root ?? process.cwd(),
  });
  const effectiveVerdict = reviewVerdict({
    headerVerdict: typeof row.verdict === "string" ? row.verdict : "PASS",
    derived: derivedResult.findings,
  });
  const flooredVerdict = reviewVerdict({
    headerVerdict: "PASS",
    derived: derivedResult.findings,
  });
  const unmarkedFindings = findings
    .filter((f) => !f.confidenceMarked)
    .map((f) => ({ id: f.id, key: f.key }));
  const unmarkedConfidence = unmarkedFindings.length;

  const result: ChallengeResolution = {
    resolved: [],
    failures: [],
    concerns: [],
    rejected: [],
    unsettledHigh: [],
    unmarkedConfidence,
    unmarkedFindings,
    effectiveVerdict,
    flooredVerdict,
  };
  for (const d of derivedResult.findings) {
    if (d.status === "rejected") {
      const rejCheck = d.checks.filter((c) => c.result === "rejected").at(-1);
      result.rejected.push({
        id: d.id,
        key: d.key,
        severity: d.severity,
        location: d.location,
        title: d.title,
        basis: rejCheck?.basis ?? "ran",
        why: rejCheck?.why ?? "",
      });
      continue;
    }
    if (d.unsettled && (d.severity === "HIGH" || d.severity === "CRITICAL")) {
      const lastCheck = d.checks.at(-1);
      result.unsettledHigh.push({
        id: d.id,
        key: d.key,
        severity: d.severity,
        location: d.location,
        title: d.title,
        ...(lastCheck?.why ? { why: lastCheck.why } : {}),
      });
    }
    const confirmedLaterRound = d.checks
      .filter((c) => c.result === "confirmed" && c.round > round)
      .at(-1)?.round;
    const exactMatches: typeof tasks = [];
    const laterMatches: typeof tasks = [];
    for (const t of tasks) {
      const location = /\*\*Location:\*\*\s*([^\n·]+)/.exec(t.text)?.[1];
      const severity = /\*\*Severity:\*\*\s*(\w+)/.exec(t.text)?.[1];
      const normalizedLocation = normalizeLocation(location ?? "", input.root ?? process.cwd());
      const rounds = /\*\*Round:\*\*\s*([\d, ]+)/.exec(t.text)?.[1]?.split(",").map(Number) ?? [];
      if (
        normalizedLocation === null ||
        severity === undefined ||
        findingKey(normalizedLocation, severity, t.title) !==
          findingKey(d.location, d.severity, d.title)
      ) {
        continue;
      }
      if (rounds.includes(round)) exactMatches.push(t);
      else if (confirmedLaterRound !== undefined && rounds.includes(confirmedLaterRound))
        laterMatches.push(t);
    }
    const matches = exactMatches.length > 0 ? exactMatches : laterMatches;
    const label = `build-challenge round ${round}: ${d.severity} ${d.location}`;
    const isAccepted = accepted.keys.has(d.key) || accepted.locations.has(d.location);
    const outOfGoal = d.severity !== "LOW" && d.goal === "out";
    const rowFor = (status: string) =>
      (d.severity === "LOW" || outOfGoal) &&
      input.deferrals.some(
        (def) =>
          def.status === status &&
          typeof def.key === "string" &&
          matchesChallengeDeferral(def.key, input.fid, d) &&
          typeof def.source === "string" &&
          normalizeLocation(def.source, input.root ?? process.cwd()) === d.location,
      );
    if (isAccepted) result.concerns.push(`${label}, accepted limitation`);
    else if (rowFor("CLOSED")) result.resolved.push(`${label}, resolved by closed deferral`);
    else if (outOfGoal && rowFor("OPEN")) result.concerns.push(`${label}, out of goal — deferred`);
    else if (matches.length === 1 && taskVerified(input, matches[0]!, index))
      result.resolved.push(
        `${label}, resolved by build-plan-verify (group ${matches[0]!.group}, task ${matches[0]!.task})`,
      );
    else (d.severity === "CRITICAL" ? result.failures : result.concerns).push(label);
  }
  return result;
}
