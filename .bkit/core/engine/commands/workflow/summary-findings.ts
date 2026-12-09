import {
  parseFindings,
  mergeFindings,
  normalizeLocation,
  findingKey,
  matchesChallengeDeferral,
  findingGoal,
  snapshotFindings,
  type Finding,
} from "./challenge.js";
import type { PlanTaskBlock } from "./plan-blocks.js";
import type { SummaryInput } from "./summary.js";
import { decisionItems } from "./open-decision.js";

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

export interface ChallengeResolution {
  resolved: string[];
  failures: string[];
  concerns: string[];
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
      latest.verdict !== "PASS" ||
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
    };
  }
  let findings: Array<Pick<Finding, "severity" | "location" | "title"> & { goal: "in" | "out" }>;
  if (row.challengeFindings !== undefined) {
    const snapshot = snapshotFindings(row.challengeFindings);
    if (snapshot === undefined) return undefined;
    findings = snapshot;
  } else {
    const reports = paths.map((p) => input.read(p));
    if (reports.some((t) => t === null)) return undefined;
    try {
      findings = mergeFindings(
        reports.map((t, i) => parseFindings(t!, paths[i]!, input.root ?? process.cwd())),
        new Set(),
      ).findings.map((f) => ({ ...f, goal: findingGoal(f) }));
    } catch (error) {
      return {
        resolved: [],
        failures: row.verdict === "FAIL" ? [`build-challenge FAIL: ${String(error)}`] : [],
        concerns: row.verdict === "CONCERNS" ? [`build-challenge CONCERNS: ${String(error)}`] : [],
      };
    }
  }
  if (findings.length === 0) return undefined;
  const result: ChallengeResolution = { resolved: [], failures: [], concerns: [] };
  for (const f of findings) {
    const matches = tasks.filter((t) => {
      const location = /\*\*Location:\*\*\s*([^\n·]+)/.exec(t.text)?.[1];
      const severity = /\*\*Severity:\*\*\s*(\w+)/.exec(t.text)?.[1];
      const normalizedLocation = normalizeLocation(location ?? "", input.root ?? process.cwd());
      const rounds = /\*\*Round:\*\*\s*([\d, ]+)/.exec(t.text)?.[1]?.split(",").map(Number) ?? [];
      return (
        normalizedLocation !== null &&
        severity !== undefined &&
        findingKey(normalizedLocation, severity, t.title) ===
          findingKey(f.location, f.severity, f.title) &&
        rounds.includes(round)
      );
    });
    const label = `build-challenge round ${round}: ${f.severity} ${f.location}`;
    const accepted = input.decisionFiles.some((p) =>
      decisionItems(input.read, p).some(
        (item) =>
          /^Accept\b/.test(item.decision ?? "") &&
          [...item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)].some(
            (m) => normalizeLocation(m[0], input.root ?? process.cwd()) === f.location,
          ),
      ),
    );
    const outOfGoal = f.severity !== "LOW" && f.goal === "out";
    const rowFor = (status: string) =>
      (f.severity === "LOW" || outOfGoal) &&
      input.deferrals.some(
        (d) =>
          d.status === status &&
          typeof d.key === "string" &&
          matchesChallengeDeferral(d.key, input.fid, f) &&
          typeof d.source === "string" &&
          normalizeLocation(d.source, input.root ?? process.cwd()) === f.location,
      );
    if (accepted) result.concerns.push(`${label}, accepted limitation`);
    else if (rowFor("CLOSED")) result.resolved.push(`${label}, resolved by closed deferral`);
    else if (outOfGoal && rowFor("OPEN")) result.concerns.push(`${label}, out of goal — deferred`);
    else if (matches.length === 1 && taskVerified(input, matches[0]!, index))
      result.resolved.push(
        `${label}, resolved by build-plan-verify (group ${matches[0]!.group}, task ${matches[0]!.task})`,
      );
    else (f.severity === "CRITICAL" ? result.failures : result.concerns).push(label);
  }
  return result;
}
