// bkit context clamp|clamp-log|ledger-scan|diff|brief|list-blocks|run-block|finalise|provision —
// size-bound context artifacts, write the run's diff and a build group's brief,
// fetch the consumer's evidence, and run its cloud provision recipes.
//
// clamp is a runaway backstop, NOT a routine cap: a normal run never fires it.
// Every removal is marked in place and footered. Profiles:
//
//   ledger          200 lines / 50 KB, keep the FIRST lines. No per-line cap: a
//                   ledger line is one JSON record and shortening it breaks it.
//   debug-evidence  fires above 3000 lines / 400 KB. Keeps head 500 + tail 1000
//                   plus every line matching the signal pattern with 2 lines of
//                   context. Lines over 2000 bytes are shortened in place. Hard
//                   ceiling 12000 lines / 1.5 MB.
//   ci / e2e /      the debug-evidence algorithm with their context's own section
//   runtime         headers added to the signal pattern, so a header naming a kept
//                   block's owner survives without a signal word (`===== job …
//                   =====`, `===== file: … =====`, `===== step: …`, `===== vercel
//                   …`). `context fetch` picks the profile of the block's
//                   `context=`; any other context clamps as debug-evidence.
//
// Bytes are counted as raw bytes (as `LC_ALL=C awk` counts them), never as
// characters, so a multi-byte line is measured by what it costs on disk.
//
// A cut file keeps its untouched original as `{name}.raw.{ext}` in the outbox
// (`keepRaw`), never under `logs/`; the record names it (`raw`) with the command
// that produced the file (`source`) and when it ran (`fetchedAt`).

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";

import {
  CONTEXT_FETCH_CONTEXTS,
  parseContextFetchStart,
} from "../../checks/before/context-fetch.js";
import {
  UNAVAILABLE_RELPATH,
  extractContextFetchProvisionRecipes,
  renderCloudContextFetchProvision,
} from "../../install/cloud-env.js";
import { clampLogPath, readRecords } from "../../ledgers/clamp-log.js";
import { lastRun, validateCiSelection, type CiSelection } from "../../ledgers/status.js";
import {
  CommandError,
  EXIT,
  git,
  outboxRel,
  outboxRoot,
  type CommandSpec,
  type FlagSpec,
  type RunContext,
} from "../lib.js";
import {
  SEARCH_KEEP,
  cutNotice,
  gitEnv,
  queryLedger,
  resolveRepoSlug,
  type LineDiagnostic,
} from "../../ledgers/telemetry.js";
import { parseJson, readTextFile } from "../../shared/json.js";
import { checkedTable, oneLine } from "../../shared/text.js";
import { defaultRange } from "./feature-base.js";
import { scrubSecrets } from "./scrub-secrets.js";

export { defaultRange, featureBase } from "./feature-base.js";
import { buildComment } from "./issues.js";
import { briefRow, rowsNamingPlan } from "./ledgers.js";
import {
  codeSpan,
  derivedTestMatrix,
  documentationUpdates,
  isBreakingChangesConfirmed,
  nextFence,
  parsePlanBlocks,
  rawSpans,
  reuseInventory,
  sensitiveFileChanges,
  type PlanGroup,
  type PlanTaskBlock,
} from "./plan-blocks.js";
import { COMMENT_FILE_OUTPUT, commentFileOf } from "./tracker.js";
import { runPlanFile } from "./open-decision.js";
import { EXIT_NO_STATUS, FILE_FLAG, positiveInt, readRuns, str } from "./status.js";
import { EXIT_COMMIT, writeStepRow } from "./steps.js";
import { activeRunStart } from "./counters.js";
import {
  RED_PROVEN,
  doneTasks,
  isGitObjectSha,
  planTakeovers,
  redEntries,
  redKey,
  testBlock,
  testSpan,
  type Takeover,
} from "./tests.js";

/** Exit code: the artifact to clamp is missing, unreadable, or could not be replaced. */
export const EXIT_ARTIFACT = 4;

export interface CandidateReviewInput {
  cwd: string;
  run: number;
  attempt: number;
  invocation: string;
  plan: string;
  planRevision: string;
  reviewedRevision: string;
  currentRevision: string;
  group: number;
  mode: "group" | "holistic";
  requestedScope: "candidate" | "full";
  status: string;
  sourceReport: string;
  artifact: string;
  destinationReport: string;
  diff: string;
}

export interface CandidateObligation {
  task: number;
  revision: string;
  source?: string;
  reason?: string;
  group?: number;
  scope?: string;
}

export interface CandidateCoverage {
  run: number;
  attempt: number;
  invocation: string;
  plan: string;
  planRevision: string;
  reviewedRevision: string;
  currentRevision: string;
  scope: "candidate" | "full";
  observational: boolean;
  partial?: boolean;
  fresh: CandidateObligation[];
  retained: CandidateObligation[];
  unresolved: Array<{ task: number; gap: string }>;
}

export interface CandidateFullReview extends CandidateReviewInput {
  reason: string;
  requiredScope: string;
}

export interface PendingCandidateFullReview {
  artifact: string;
  sourceReport: string;
  group: number | null;
  mode: "group" | "holistic";
  input: CandidateFullReview | null;
  run?: number;
  plan?: string | null;
}

function isUntrustedFenceHeader(lines: string[], index: number): boolean {
  return (
    lines[index] === FENCE_INSTRUCTION_LINES[0] &&
    FENCE_INSTRUCTION_LINES.every((expected, offset) => lines[index + offset] === expected) &&
    lines[index + FENCE_INSTRUCTION_LINES.length] === FENCE_OPEN
  );
}

function untrustedFenceStartLine(lines: string[]): number {
  const { inCodeFence, untrustedOpen } = classifyCandidateLines(lines);
  for (let i = 0; i < lines.length; i++) {
    if (!inCodeFence[i] && isUntrustedFenceHeader(lines, i)) {
      const openIndex = i + FENCE_INSTRUCTION_LINES.length;
      if (untrustedOpen[openIndex]) return i;
    }
    if (untrustedOpen[i]) return i;
  }
  return -1;
}

const CODE_FENCE_MARK_RE = /^\s*(`{3,}|~{3,})/;
const CODE_FENCE_CLOSE_RE = /^\s*(`{3,}|~{3,})\s*$/;

interface CandidateLineMasks {
  inCodeFence: boolean[];
  inUntrusted: boolean[];
  untrustedOpen: boolean[];
  ignored: boolean[];
}

/** Classify lines inside closed markdown code fences separately from closed untrusted-content fences. */
function classifyCandidateLines(lines: string[]): CandidateLineMasks {
  const lastUntrustedClose = lines.lastIndexOf(FENCE_CLOSE);
  const inCodeFence = lines.map(() => false);
  const inUntrusted = lines.map(() => false);
  const untrustedOpen = lines.map(() => false);
  const ignored = lines.map(() => false);
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index]!;
    if (line === FENCE_OPEN) {
      if (lastUntrustedClose > index) {
        untrustedOpen[index] = true;
        for (let k = index; k <= lastUntrustedClose; k++) {
          inUntrusted[k] = true;
          ignored[k] = true;
        }
        index = lastUntrustedClose;
      }
      continue;
    }
    const opened = nextFence(line, null);
    if (opened !== null) {
      let closeIndex = -1;
      for (let j = index + 1; j < lines.length; j++) {
        const candidate = lines[j]!;
        if (nextFence(candidate, opened) === null) {
          closeIndex = j;
          break;
        }
        const innerMark = CODE_FENCE_MARK_RE.exec(candidate)?.[1];
        if (
          innerMark !== undefined &&
          innerMark.startsWith(opened) &&
          !CODE_FENCE_CLOSE_RE.test(candidate)
        ) {
          break;
        }
      }
      if (closeIndex > index) {
        for (let k = index; k <= closeIndex; k++) {
          inCodeFence[k] = true;
          ignored[k] = true;
        }
        index = closeIndex;
      }
    }
  }
  return { inCodeFence, inUntrusted, untrustedOpen, ignored };
}

/** True for lines inside a closed markdown code fence or a closed untrusted-content fence block. */
function ignoredCandidateLines(lines: string[]): boolean[] {
  return classifyCandidateLines(lines).ignored;
}

function candidateHeadingSections(
  text: string,
  heading: string,
): Array<{ start: number; end: number; json: string | null }> {
  const lines = text.split(/\r?\n/);
  const { ignored, untrustedOpen } = classifyCandidateLines(lines);
  const headingRe = new RegExp(`^## ${heading}[ \\t]*$`);
  const sections: Array<{ start: number; end: number; json: string | null }> = [];
  for (let i = 0; i < lines.length; i++) {
    if (ignored[i] || !headingRe.test(lines[i]!)) continue;
    let end = lines.length;
    for (let j = i + 1; j < lines.length; j++) {
      if (
        (!ignored[j] && (/^## /.test(lines[j]!) || isUntrustedFenceHeader(lines, j))) ||
        untrustedOpen[j]
      ) {
        end = j;
        break;
      }
    }
    let k = i + 1;
    while (k < end && lines[k]!.trim() === "") k++;
    let json: string | null = null;
    if (k < end && /^\s*```json\s*$/.test(lines[k]!)) {
      let close = -1;
      for (let m = k + 1; m < end; m++) {
        if (/^\s*```\s*$/.test(lines[m]!)) {
          close = m;
          break;
        }
      }
      if (close > k) {
        json = lines.slice(k + 1, close).join("\n");
      }
    }
    sections.push({ start: i, end, json });
  }
  return sections;
}

function hasCandidateHeading(text: string, heading: string): boolean {
  return candidateHeadingSections(text, heading).length > 0;
}

function candidateSection(text: string, heading: string): unknown {
  const sections = candidateHeadingSections(text, heading);
  if (sections.length !== 1 || sections[0]!.json === null) return null;
  const parsed = parseJson(sections[0]!.json);
  return parsed.ok ? parsed.value : null;
}

function withoutCandidateSection(text: string, heading: string): string {
  const sections = candidateHeadingSections(text, heading);
  if (sections.length === 0) return text;
  const lines = text.split(/\r?\n/);
  const kept: string[] = [];
  let cursor = 0;
  for (const section of sections) {
    const chunk = lines.slice(cursor, section.start);
    while (chunk.length > 0 && chunk[chunk.length - 1]!.trim() === "") chunk.pop();
    if (kept.length > 0 && chunk.length > 0) kept.push("");
    kept.push(...chunk);
    cursor = section.end;
  }
  const tail = lines.slice(cursor);
  while (tail.length > 0 && tail[0]!.trim() === "") tail.shift();
  if (kept.length > 0 && tail.length > 0) kept.push("");
  kept.push(...tail);
  return kept.join("\n");
}

function writeCandidateText(file: string, text: string): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = fs.mkdtempSync(path.join(path.dirname(file), ".bkit-review-"));
  try {
    const problem = replaceFile(file, path.join(temporary, "report"), Buffer.from(text));
    if (problem !== undefined)
      throw new CommandError(EXIT_ARTIFACT, `pending full review write failed: ${problem}`);
    const descriptor = fs.openSync(file, "r");
    try {
      fs.fsyncSync(descriptor);
    } finally {
      fs.closeSync(descriptor);
    }
  } finally {
    fs.rmdirSync(temporary);
  }
}

function openCodeFenceAtEnd(lines: string[]): string | null {
  let codeFence: string | null = null;
  for (const line of lines) {
    codeFence = nextFence(line, codeFence);
  }
  return codeFence;
}

function writeCandidateSection(file: string, text: string, heading: string, value: object): void {
  const cleaned = withoutCandidateSection(text, heading);
  const block = [`## ${heading}`, "", "```json", JSON.stringify(value, null, 2), "```"].join("\n");
  const cleanedLines = cleaned.split(/\r?\n/);
  const fenceStart = untrustedFenceStartLine(cleanedLines);
  if (fenceStart >= 0) {
    const beforeLines = cleanedLines.slice(0, fenceStart);
    const openFence = openCodeFenceAtEnd(beforeLines);
    let before = beforeLines.join("\n").trimEnd();
    if (openFence !== null) before = `${before}\n${openFence}`;
    const after = cleanedLines.slice(fenceStart).join("\n").trimEnd();
    writeCandidateText(file, `${before ? `${before}\n\n` : ""}${block}\n\n${after}\n`);
    return;
  }
  const openFence = openCodeFenceAtEnd(cleanedLines);
  let prefix = cleaned.trimEnd();
  if (openFence !== null) prefix = `${prefix}\n${openFence}`;
  writeCandidateText(file, `${prefix}\n\n${block}\n`);
}

const FORBIDDEN_CANDIDATE_PATH_RE =
  /(?:^|\/)(?:\.env(?:\.|$)|\.envrc(?:\.|$)|bkit-cloud\.md$)|^(?:\.git|harvest)(?:\/|$)/i;

/**
 * Resolve `target` inside the canonical `cwd` root with no symlinked parent or leaf component
 * and no secret or consumer-data files (`.env`, `.env.*`, `.envrc`, `bkit-cloud.md`, `.git/**`,
 * `harvest/**`, matched case-insensitively). Returns null on any violation.
 */
export function resolveContainedCandidatePath(cwd: string, target: string): string | null {
  if (!target || target.includes("\0")) return null;
  let realRoot: string;
  try {
    realRoot = fs.realpathSync(cwd);
  } catch {
    return null;
  }
  let candidate: string;
  if (path.isAbsolute(target)) {
    const relFromReal = path.relative(realRoot, target);
    const relFromCwd = path.relative(path.resolve(cwd), target);
    if (
      relFromReal &&
      relFromReal !== ".." &&
      !relFromReal.startsWith(`..${path.sep}`) &&
      !path.isAbsolute(relFromReal)
    ) {
      candidate = path.resolve(realRoot, relFromReal);
    } else if (
      relFromCwd &&
      relFromCwd !== ".." &&
      !relFromCwd.startsWith(`..${path.sep}`) &&
      !path.isAbsolute(relFromCwd)
    ) {
      candidate = path.resolve(realRoot, relFromCwd);
    } else {
      return null;
    }
  } else {
    candidate = path.resolve(realRoot, target);
  }
  const rel = path.relative(realRoot, candidate);
  if (!rel || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) return null;
  const relPosix = rel.split(path.sep).join("/");
  if (FORBIDDEN_CANDIDATE_PATH_RE.test(relPosix)) return null;

  let cur = realRoot;
  let deepestExisting = realRoot;
  for (const part of rel.split(path.sep)) {
    cur = path.join(cur, part);
    try {
      const st = fs.lstatSync(cur);
      if (st.isSymbolicLink()) return null;
      deepestExisting = cur;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code === "ENOENT") break;
      return null;
    }
  }
  try {
    const realExisting = fs.realpathSync(deepestExisting);
    const realRel = path.relative(realRoot, realExisting);
    if (realRel === ".." || realRel.startsWith(`..${path.sep}`) || path.isAbsolute(realRel)) {
      return null;
    }
  } catch {
    return null;
  }
  return candidate;
}

function requireContainedCandidatePath(cwd: string, target: string, label: string): string {
  const resolved = resolveContainedCandidatePath(cwd, target);
  if (resolved === null) {
    throw new CommandError(
      EXIT.USAGE,
      `${label} path '${target}' must stay inside the checkout without symlinks or secret files`,
    );
  }
  return resolved;
}

/** Matches the prompt-permitted leading gap-count line in `## Identified Gaps Log` (same as `steps.ts`). */
const CANDIDATE_GAP_COUNT_LINE = /^(?:\d+ (?:[\w-]+ ){0,3}gaps?\b|gaps?(?: count)?:\s*\d)/i;

function candidateIdentifiedGaps(text: string): string[] | null {
  const sections = candidateHeadingSections(text, "Identified Gaps Log");
  if (sections.length !== 1) return null;
  const lines = text.split(/\r?\n/);
  const ignored = ignoredCandidateLines(lines);
  const section = sections[0]!;
  const body: string[] = [];
  let seenFirst = false;
  for (let i = section.start + 1; i < section.end; i++) {
    if (ignored[i]) continue;
    const trimmed = lines[i]!.trim();
    if (!trimmed) continue;
    if (!seenFirst) {
      seenFirst = true;
      if (CANDIDATE_GAP_COUNT_LINE.test(trimmed.replace(/[*`]/g, "").trim())) continue;
    }
    body.push(trimmed);
  }
  if (body.length === 0) return [];
  if (body.length === 1 && /^(?:-\s*)?none\.?$/i.test(body[0]!)) return [];
  return body;
}

function candidateHeaderFailures(text: string): number | null {
  const header = text.split("<!-- verdict:end -->")[0] ?? "";
  const match = /^Failures:\s*(\d+)\s*$/m.exec(header);
  return match ? Number(match[1]) : null;
}

function gapMatchesLine(line: string, gap: string): boolean {
  const trimmed = gap.trim();
  return line === trimmed || line.replace(/^[-*]\s+/, "") === trimmed;
}

/** Cross-check `unresolved` entries against `## Identified Gaps Log` and header/status `Failures`. */
export function candidateUnresolvedGapProblems(
  text: string,
  unresolved: Array<{ task: number; gap: string }>,
  statusFailures?: number,
): string[] {
  const problems: string[] = [];
  const logged = candidateIdentifiedGaps(text);
  if (logged === null) {
    problems.push("missing or duplicate Identified Gaps Log section");
  } else {
    const remaining = [...logged];
    for (const entry of unresolved) {
      const trimmed = entry.gap.trim();
      if (!trimmed) {
        problems.push(`unresolved coverage gap missing or empty for task ${entry.task}`);
        continue;
      }
      const idx = remaining.findIndex((line) => gapMatchesLine(line, trimmed));
      if (idx === -1) {
        problems.push(
          `unresolved coverage gap absent from Identified Gaps Log for task ${entry.task}`,
        );
      } else {
        remaining.splice(idx, 1);
      }
    }
    if (remaining.length > 0) {
      problems.push("Identified Gaps Log contains gaps omitted from unresolved coverage");
    }
  }
  const headerFailures = candidateHeaderFailures(text);
  if (headerFailures === null || headerFailures !== unresolved.length) {
    problems.push("unresolved coverage gaps contradict report Failures count");
  }
  if (statusFailures !== undefined && statusFailures !== unresolved.length) {
    problems.push("unresolved coverage gaps contradict recorded status Failures count");
  }
  return problems;
}

type SerializedCandidateFullReview = Omit<CandidateFullReview, "cwd">;

function candidateFullIdentity(value: unknown): value is SerializedCandidateFullReview {
  if (!candidateRecord(value)) return false;
  for (const field of [
    "invocation",
    "plan",
    "planRevision",
    "reviewedRevision",
    "currentRevision",
    "status",
    "sourceReport",
    "artifact",
    "destinationReport",
    "diff",
    "reason",
  ]) {
    if (typeof value[field] !== "string" || !value[field]) return false;
  }
  return (
    isGitObjectSha(value.planRevision as string) &&
    isGitObjectSha(value.reviewedRevision as string) &&
    isGitObjectSha(value.currentRevision as string) &&
    typeof value.run === "number" &&
    Number.isSafeInteger(value.run) &&
    value.run > 0 &&
    typeof value.attempt === "number" &&
    Number.isSafeInteger(value.attempt) &&
    value.attempt > 0 &&
    typeof value.group === "number" &&
    Number.isSafeInteger(value.group) &&
    value.group > 0 &&
    (value.mode === "group" || value.mode === "holistic") &&
    (value.requestedScope === "candidate" || value.requestedScope === "full") &&
    value.requiredScope === "full"
  );
}

/** The source report preserves the full obligation before the context copy is written. */
export function persistCandidateFullReview(
  input: CandidateFullReview,
  log?: (message: string) => void,
): void {
  if (typeof input.cwd !== "string" || !input.cwd || !candidateFullIdentity(input))
    throw new CommandError(EXIT.USAGE, "pending full review identity is incomplete");
  requireContainedCandidatePath(input.cwd, input.status, "pending full review status");
  const sourceFile = requireContainedCandidatePath(
    input.cwd,
    input.sourceReport,
    "pending full review source report",
  );
  const artifact = requireContainedCandidatePath(
    input.cwd,
    input.artifact,
    "pending full review artifact",
  );
  requireContainedCandidatePath(
    input.cwd,
    input.destinationReport,
    "pending full review destination report",
  );
  requireContainedCandidatePath(input.cwd, input.diff, "pending full review diff");
  requireContainedCandidatePath(input.cwd, input.plan, "pending full review plan");
  for (const pending of pendingCandidateFullReviews(input.cwd, input.status)) {
    if (
      pending.input === null ||
      pending.input.run !== input.run ||
      pending.input.attempt !== input.attempt ||
      pending.input.invocation !== input.invocation ||
      pending.input.plan !== input.plan ||
      pending.input.planRevision !== input.planRevision ||
      pending.input.reviewedRevision !== input.reviewedRevision ||
      pending.input.currentRevision !== input.currentRevision ||
      pending.input.sourceReport !== input.sourceReport ||
      pending.input.destinationReport !== input.destinationReport ||
      pending.input.artifact !== input.artifact ||
      pending.input.group !== input.group ||
      pending.input.mode !== input.mode ||
      pending.input.requiredScope !== input.requiredScope
    )
      throw new CommandError(
        EXIT.USAGE,
        "pending full review cannot reset its identity or attempt allowance",
      );
  }
  const rows = candidateStatus(input);
  if (
    rows === null ||
    !rows.some(
      (row) =>
        row.type === "step-done" &&
        row.status === "DONE" &&
        (row.step === "build-plan-verify" || row.step === "build-plan-verify-holistic") &&
        Array.isArray(row.artifacts) &&
        row.artifacts.includes(input.sourceReport),
    )
  )
    throw new CommandError(EXIT.USAGE, "pending full review lacks active-run source evidence");
  const source = readTextFile(sourceFile);
  if (!source.ok)
    throw new CommandError(EXIT.USAGE, "pending full review source report is missing");
  const { cwd: _cwd, ...persistedInput } = input;
  const obligation = {
    ...persistedInput,
    range: `${input.reviewedRevision}...${input.currentRevision}`,
    selectedSources: [input.status, input.sourceReport],
  };
  writeCandidateSection(sourceFile, source.text, "Full Review Handover", obligation);
  const context = readTextFile(artifact);
  writeCandidateSection(
    artifact,
    context.ok ? context.text : "# Selected context\n",
    "Pending Full Review",
    obligation,
  );
  log?.(
    `pending full review: run ${input.run} attempt ${input.attempt} ${sanitizeCandidateDiagnostic(input.invocation, input.cwd)}: ${sanitizeCandidateDiagnostic(input.reason, input.cwd)}`,
  );
}

const MAX_CANDIDATE_DIAGNOSTIC_FIELD = 200;

/** Scrub secrets and local paths, collapse control chars, and cap length for stderr logs. */
export function sanitizeCandidateDiagnostic(value: string, cwd: string): string {
  return oneLine(scrubSecrets(value, cwd), MAX_CANDIDATE_DIAGNOSTIC_FIELD);
}

/** Only reports already named by the active run may supply a pending-review handover. */
export function pendingCandidateFullReviews(
  cwd: string,
  status: string,
): PendingCandidateFullReview[] {
  const file = resolveContainedCandidatePath(cwd, status);
  if (file === null || !fs.existsSync(file)) return [];
  const runs = readRuns(file);
  const active = lastRun(runs, "build");
  if (active === undefined) return [];
  const activeRun = runs.filter((run) => run.workflow === "build").length;
  const activePlanPath = runPlanFile(file);
  const activePlan =
    activePlanPath !== null ? resolveContainedCandidatePath(cwd, activePlanPath) : null;
  const pending: PendingCandidateFullReview[] = [];
  const seen = new Set<string>();
  const verificationReports = active.steps
    .filter(
      (step) =>
        step.status === "DONE" &&
        (step.step === "build-plan-verify" || step.step === "build-plan-verify-holistic"),
    )
    .flatMap((step) =>
      (Array.isArray(step.artifacts) ? step.artifacts : [])
        .filter((item): item is string => typeof item === "string" && item.length > 0)
        .map((sourceReport) => ({
          sourceReport,
          stepMode:
            step.step === "build-plan-verify-holistic" ? ("holistic" as const) : ("group" as const),
          stepGroup:
            step.step === "build-plan-verify" &&
            typeof step.group === "number" &&
            Number.isSafeInteger(step.group) &&
            step.group > 0
              ? step.group
              : null,
        })),
    );
  for (const { sourceReport, stepMode, stepGroup } of verificationReports) {
    if (seen.has(sourceReport)) continue;
    seen.add(sourceReport);
    const sourceFile = resolveContainedCandidatePath(cwd, sourceReport);
    if (sourceFile === null) continue;
    const source = readTextFile(sourceFile);
    if (!source.ok || !hasCandidateHeading(source.text, "Full Review Handover")) continue;
    const handover = candidateSection(source.text, "Full Review Handover");
    const link = candidateRecord(handover) ? handover : {};
    const artifact = typeof link.artifact === "string" ? link.artifact : sourceReport;
    const artifactFile = resolveContainedCandidatePath(cwd, artifact);
    const context = artifactFile !== null ? readTextFile(artifactFile) : { ok: false as const };
    const contextIdentity = context.ok
      ? candidateSection(context.text, "Pending Full Review")
      : null;
    const value = candidateFullIdentity(handover) ? handover : contextIdentity;
    const identityFields: Array<keyof SerializedCandidateFullReview> = [
      "run",
      "attempt",
      "invocation",
      "plan",
      "planRevision",
      "reviewedRevision",
      "currentRevision",
      "sourceReport",
      "destinationReport",
      "artifact",
      "mode",
      "group",
      "requiredScope",
    ];
    const conflicting =
      candidateFullIdentity(handover) &&
      candidateFullIdentity(contextIdentity) &&
      identityFields.some((field) => handover[field] !== contextIdentity[field]);
    const valueStatusFile = candidateFullIdentity(value)
      ? resolveContainedCandidatePath(cwd, value.status)
      : null;
    const valueSourceFile = candidateFullIdentity(value)
      ? resolveContainedCandidatePath(cwd, value.sourceReport)
      : null;
    const input =
      artifactFile !== null &&
      !conflicting &&
      candidateFullIdentity(value) &&
      value.artifact === artifact &&
      valueStatusFile === file &&
      valueSourceFile === sourceFile &&
      value.run === activeRun &&
      value.run === link.run
        ? { ...value, cwd }
        : null;
    const fallbackMode = link.mode === "holistic" || link.mode === "group" ? link.mode : stepMode;
    const mode = input?.mode ?? fallbackMode;
    const fallbackGroup =
      mode === "holistic"
        ? null
        : link.group !== undefined
          ? typeof link.group === "number" && Number.isSafeInteger(link.group) && link.group > 0
            ? link.group
            : null
          : stepGroup;
    pending.push({
      artifact,
      sourceReport,
      input,
      group: input?.group ?? fallbackGroup,
      mode,
      run: activeRun,
      plan: activePlan,
    });
  }
  return pending;
}

export function candidateFullCompletionProblem(
  cwd: string,
  pending: PendingCandidateFullReview,
  report: string,
  step: string,
  group: number | undefined,
  attempt: number | undefined,
): string | null {
  const reportFile = resolveContainedCandidatePath(cwd, report);
  const artifactFile = resolveContainedCandidatePath(cwd, pending.artifact);
  const sourceFile = resolveContainedCandidatePath(cwd, pending.sourceReport);
  if (reportFile === null || artifactFile === null || sourceFile === null) {
    return "pending full review path escapes the checkout or uses a symlink";
  }
  const input = pending.input;
  const head = git(cwd, ["rev-parse", "HEAD"]);
  if (input === null) {
    const expectedStep =
      pending.mode === "holistic" ? "build-plan-verify-holistic" : "build-plan-verify";
    const targetGroup = pending.group ?? group;
    if (
      step !== expectedStep ||
      (pending.mode === "group" &&
        ((pending.group !== null && group !== pending.group) || targetGroup === undefined))
    )
      return "pending full review provenance is uncertain; restart full review within the existing allowance";
    const read = readTextFile(reportFile);
    const coverage = read.ok ? readCandidateCoverage(read.text) : null;
    const expectedPlanFile =
      typeof pending.plan === "string" ? resolveContainedCandidatePath(cwd, pending.plan) : null;
    const coveragePlanFile =
      coverage !== null ? resolveContainedCandidatePath(cwd, coverage.plan) : null;
    if (
      !isGitObjectSha(head) ||
      !read.ok ||
      coverage === null ||
      coverage.scope !== "full" ||
      coverage.observational ||
      coverage.partial ||
      coverage.retained.length > 0 ||
      pending.run === undefined ||
      coverage.run !== pending.run ||
      expectedPlanFile === null ||
      coveragePlanFile === null ||
      coveragePlanFile !== expectedPlanFile ||
      coverage.currentRevision !== head ||
      (attempt !== undefined && coverage.attempt !== attempt)
    )
      return "pending full review provenance is uncertain; restart full review within the existing allowance";
    const gapProblems = candidateUnresolvedGapProblems(read.text, coverage.unresolved);
    if (gapProblems.length > 0) return gapProblems[0]!;
    const realRoot = fs.realpathSync(cwd);
    const planRel = path.relative(realRoot, expectedPlanFile).split(path.sep).join("/");
    const plan = git(cwd, ["show", `${head}:${planRel}`]);
    const parsed = parsePlanBlocks(plan ?? "");
    const tasks = parsed.tasks.filter(
      (task) => pending.mode === "holistic" || task.group === targetGroup,
    );
    if (
      plan === null ||
      parsed.errors.length ||
      !tasks.length ||
      coverage.fresh.length !== tasks.length ||
      new Set(coverage.fresh.map((item) => item.task)).size !== tasks.length ||
      tasks.some(
        (task) =>
          !coverage.fresh.some(
            (item) =>
              item.task === task.task &&
              item.revision === head &&
              item.source !== undefined &&
              resolveContainedCandidatePath(cwd, item.source) === reportFile,
          ),
      )
    )
      return "pending full review is missing complete fresh coverage";
    return null;
  }
  const destinationFile = resolveContainedCandidatePath(cwd, input.destinationReport);
  if (
    step !== (input.mode === "group" ? "build-plan-verify" : "build-plan-verify-holistic") ||
    (input.mode === "group" && group !== input.group) ||
    attempt !== input.attempt ||
    destinationFile === null ||
    reportFile !== destinationFile
  )
    return "pending full review requires its matching step, attempt and destination report";
  const read = readTextFile(reportFile);
  const coverage = read.ok ? readCandidateCoverage(read.text) : null;
  const revisionMatchesHead =
    isGitObjectSha(head) &&
    isGitObjectSha(input.currentRevision) &&
    (head === input.currentRevision ||
      git(cwd, ["merge-base", input.currentRevision, head]) === input.currentRevision);
  if (
    !revisionMatchesHead ||
    !read.ok ||
    coverage === null ||
    coverage.scope !== "full" ||
    coverage.observational ||
    coverage.partial ||
    coverage.retained.length ||
    coverage.run !== input.run ||
    coverage.attempt !== input.attempt ||
    coverage.invocation !== input.invocation ||
    coverage.plan !== input.plan ||
    coverage.planRevision !== input.planRevision ||
    coverage.reviewedRevision !== input.reviewedRevision ||
    coverage.currentRevision !== head
  )
    return "pending full review coverage identity or revision does not match";
  const gapProblems = candidateUnresolvedGapProblems(read.text, coverage.unresolved);
  if (gapProblems.length > 0) return gapProblems[0]!;
  const plan = git(cwd, ["show", `${head}:${input.plan}`]);
  const parsed = parsePlanBlocks(plan ?? "");
  const tasks = parsed.tasks.filter(
    (task) => input.mode === "holistic" || task.group === input.group,
  );
  if (
    plan === null ||
    parsed.errors.length ||
    !tasks.length ||
    coverage.fresh.length !== tasks.length ||
    new Set(coverage.fresh.map((item) => item.task)).size !== tasks.length ||
    tasks.some(
      (task) =>
        !coverage.fresh.some(
          (item) =>
            item.task === task.task &&
            item.revision === head &&
            item.source === input.destinationReport,
        ),
    )
  )
    return "pending full review is missing complete fresh coverage";
  return null;
}

/** Clear the obligation only after its matching full report has completed the normal step checks. */
export function clearCandidateFullReview(cwd: string, pending: PendingCandidateFullReview): void {
  const sections: Array<[string, string, string]> = [
    [
      pending.artifact,
      requireContainedCandidatePath(cwd, pending.artifact, "pending full review artifact"),
      "Pending Full Review",
    ],
    [
      pending.sourceReport,
      requireContainedCandidatePath(cwd, pending.sourceReport, "pending full review source report"),
      "Full Review Handover",
    ],
  ];
  for (const [file, absolute, heading] of sections) {
    const read = readTextFile(absolute);
    if (!read.ok && file === pending.artifact && !fs.existsSync(absolute)) continue;
    if (!read.ok)
      throw new CommandError(
        EXIT.USAGE,
        `completed full review cannot clear missing artifact ${file}`,
      );
    writeCandidateText(absolute, `${withoutCandidateSection(read.text, heading).trimEnd()}\n`);
  }
}

function candidateRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function candidateObligation(value: unknown): value is CandidateObligation {
  return (
    candidateRecord(value) &&
    Number.isSafeInteger(value.task) &&
    typeof value.task === "number" &&
    value.task > 0 &&
    typeof value.revision === "string" &&
    isGitObjectSha(value.revision) &&
    (value.source === undefined || typeof value.source === "string") &&
    (value.reason === undefined || typeof value.reason === "string") &&
    (value.group === undefined || typeof value.group === "number") &&
    (value.scope === undefined || typeof value.scope === "string")
  );
}

/** Read revision-bound evidence from the existing report body, never its verdict alone. */
export function readCandidateCoverage(text: string): CandidateCoverage | null {
  const raw = candidateSection(text, "Review Coverage");
  if (!candidateRecord(raw)) return null;
  const value = raw;
  if (
    typeof value.run !== "number" ||
    !Number.isSafeInteger(value.run) ||
    value.run < 1 ||
    typeof value.attempt !== "number" ||
    !Number.isSafeInteger(value.attempt) ||
    value.attempt < 1 ||
    typeof value.invocation !== "string" ||
    !value.invocation ||
    typeof value.plan !== "string" ||
    !value.plan.trim() ||
    typeof value.planRevision !== "string" ||
    !isGitObjectSha(value.planRevision) ||
    typeof value.reviewedRevision !== "string" ||
    !isGitObjectSha(value.reviewedRevision) ||
    typeof value.currentRevision !== "string" ||
    !isGitObjectSha(value.currentRevision) ||
    (value.scope !== "full" && value.scope !== "candidate") ||
    typeof value.observational !== "boolean" ||
    (value.partial !== undefined && typeof value.partial !== "boolean") ||
    !Array.isArray(value.fresh) ||
    !value.fresh.every(candidateObligation) ||
    !Array.isArray(value.retained) ||
    !value.retained.every(candidateObligation) ||
    !Array.isArray(value.unresolved)
  )
    return null;
  const unresolved: Array<{ task: number; gap: string }> = [];
  for (const gap of value.unresolved) {
    if (
      !candidateRecord(gap) ||
      typeof gap.task !== "number" ||
      !Number.isSafeInteger(gap.task) ||
      gap.task < 1 ||
      typeof gap.gap !== "string"
    )
      return null;
    unresolved.push({ task: gap.task, gap: gap.gap });
  }
  return {
    run: value.run,
    attempt: value.attempt,
    invocation: value.invocation,
    plan: value.plan,
    planRevision: value.planRevision,
    reviewedRevision: value.reviewedRevision,
    currentRevision: value.currentRevision,
    scope: value.scope,
    observational: value.observational,
    partial: value.partial,
    fresh: value.fresh,
    retained: value.retained,
    unresolved,
  };
}

function candidateStatus(input: CandidateReviewInput): Record<string, unknown>[] | null {
  const file = resolveContainedCandidatePath(input.cwd, input.status);
  if (file === null) return null;
  const read = readTextFile(file);
  if (!read.ok) return null;
  const rows: Record<string, unknown>[] = [];
  for (const line of read.text.split(/\r?\n/).filter(Boolean)) {
    const parsed = parseJson(line);
    if (!parsed.ok || !candidateRecord(parsed.value)) return null;
    if (parsed.value.workflow === "build") rows.push(parsed.value);
  }
  const starts = rows.filter((row) => row.type === "workflow-started");
  if (starts.length !== input.run) return null;
  const start = starts.at(-1);
  return start === undefined ? null : rows.slice(rows.indexOf(start));
}

function candidateTaskIdentity(task: PlanTaskBlock): string {
  return task.text.replace(/- \[[ xX]\] \*\*TASK /g, "- [ ] **TASK ");
}

function candidateSourceVerifiedTasks(text: string): Set<number> {
  const header = text.split("<!-- verdict:end -->")[0] ?? "";
  const match = /^Tasks:\s*(.+)$/m.exec(header);
  if (!match) return new Set();
  const tasks = new Set<number>();
  for (const token of match[1]!.split(/[\s,]+/).filter(Boolean)) {
    if (token.toLowerCase() === "none") continue;
    if (!/^[1-9][0-9]*$/.test(token)) return new Set();
    tasks.add(Number(token));
  }
  return tasks;
}

function candidateMatrixRows(text: string, task: number): string[] {
  return (derivedTestMatrix(text)?.rows ?? [])
    .filter((row) => row.tasks.includes(task))
    .map((row) => row.line);
}

function candidatePlanRemainder(text: string, originalTasks: PlanTaskBlock[]): string {
  const lines = text.split(/\r?\n/);
  const snapshot = parsePlanBlocks(text);
  const added = snapshot.tasks.filter(
    (task) => !originalTasks.some((old) => old.task === task.task),
  );
  const addedNumbers = new Set(added.map((task) => task.task));
  const addedRows = new Set(
    (derivedTestMatrix(text)?.rows ?? [])
      .filter((row) => row.tasks.length > 0 && row.tasks.every((task) => addedNumbers.has(task)))
      .map((row) => row.number),
  );
  const omitted = new Set<number>();
  for (const task of snapshot.tasks)
    for (let line = task.line; line <= task.end; line++) omitted.add(line);
  for (const group of snapshot.groups) {
    if (
      !group.tasks.length ||
      group.tasks.some((task) => originalTasks.some((old) => old.task === task.task))
    )
      continue;
    omitted.add(group.line);
    omitted.add(group.end);
    for (let line = group.line; line <= group.end; line++) {
      if (/^### TASK GROUP \d+:/.test(lines[line - 1] ?? "")) omitted.add(line);
    }
  }
  return lines
    .filter((_, index) => !omitted.has(index + 1) && !addedRows.has(index + 1))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Candidate coverage never supplies production completion, even with a clean verdict. */
export function candidateCompletionProblem(text: string): string | null {
  if (!hasCandidateHeading(text, "Review Coverage")) return null;
  const coverage = readCandidateCoverage(text);
  if (coverage === null)
    return "invalid candidate review coverage cannot complete production verification";
  if (coverage.scope !== "full" || coverage.observational || coverage.retained.length > 0)
    return "observational candidate coverage cannot tick tasks or complete production verification";
  if (
    coverage.partial === true ||
    coverage.fresh.length === 0 ||
    new Set(coverage.fresh.map((item) => item.task)).size !== coverage.fresh.length
  )
    return "partial, empty or duplicate review coverage cannot tick tasks or complete production verification";
  if (coverage.fresh.some((item) => item.revision !== coverage.currentRevision))
    return "stale fresh review coverage cannot tick tasks or complete production verification";
  return null;
}

function candidateDecisionQuestionBlock(text: string, q: number): string | null {
  const lines = text.split(/\r?\n/);
  const startRe = new RegExp(`^\\*\\*Q${q}\\b`);
  let codeFence: string | null = null;
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (codeFence === null && startRe.test(line)) {
      start = i;
      break;
    }
    codeFence = nextFence(line, codeFence);
  }
  if (start === -1) return null;
  let end = lines.length;
  codeFence = null;
  for (let j = start + 1; j < lines.length; j++) {
    const line = lines[j]!;
    if (codeFence === null && (/^\*\*Q\d+\b/.test(line) || /^#{1,6}\s/.test(line))) {
      end = j;
      break;
    }
    codeFence = nextFence(line, codeFence);
  }
  return lines.slice(start, end).join("\n");
}

function isChallengeDecisionFile(text: string): boolean {
  const headerLines: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (line.trim() === "" || /^\*\*Q\d+\b/.test(line)) break;
    headerLines.push(line.trim());
  }
  return headerLines.includes("Question: CHALLENGE") && headerLines.includes("From: challenge");
}

function candidateAdditionBacked(
  input: CandidateReviewInput,
  task: PlanTaskBlock,
  rows: Record<string, unknown>[],
): boolean {
  const firstCountsIndex = new Map<string, number>();
  for (let i = 0; i < rows.length; i++) {
    const entry = rows[i]!;
    if (entry.type !== "decision-counts" || typeof entry.file !== "string") continue;
    const resolved = resolveContainedCandidatePath(input.cwd, entry.file);
    if (resolved !== null && !firstCountsIndex.has(resolved)) {
      firstCountsIndex.set(resolved, i);
    }
  }
  const foldedAnswers = new Map<string, { row: Record<string, unknown>; decisionFile: string }>();
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]!;
    if (
      row.type !== "decision-answer" ||
      typeof row.file !== "string" ||
      typeof row.q !== "number" ||
      !Number.isSafeInteger(row.q) ||
      row.q < 1
    )
      continue;
    const resolved = resolveContainedCandidatePath(input.cwd, row.file);
    if (resolved === null) continue;
    const countsIndex = firstCountsIndex.get(resolved);
    if (countsIndex === undefined || i < countsIndex) continue;
    foldedAnswers.set(`${resolved}\0${row.q}`, { row, decisionFile: resolved });
  }
  for (const { row, decisionFile } of foldedAnswers.values()) {
    const validAssumed = row.assumed === undefined || row.assumed === false;
    if (
      !validAssumed ||
      row.rejected === true ||
      row.by !== "owner" ||
      typeof row.q !== "number" ||
      typeof row.answer !== "string" ||
      !/^Fix now\b/.test(row.answer)
    )
      continue;
    if (row.fixTask !== undefined && row.fixTask !== task.task) continue;
    const decision = readTextFile(decisionFile);
    if (!decision.ok || !isChallengeDecisionFile(decision.text)) continue;
    const block = candidateDecisionQuestionBlock(decision.text, row.q);
    if (block === null) continue;
    if (row.fixTask === undefined && !new RegExp(`^Fix task: ${task.task}$`, "m").test(block))
      continue;
    const headerLine = block.split("\n")[0] ?? "";
    const finding = headerLine.match(/\bC\d+-\d+\b/)?.[0] ?? block.match(/\bC\d+-\d+\b/)?.[0];
    if (finding === undefined || !task.text.includes(finding)) continue;
    if (
      rows.some(
        (entry) =>
          entry.type === "step-done" &&
          entry.step === "build-challenge" &&
          entry.status === "DONE" &&
          Array.isArray(entry.challengeFindings) &&
          entry.challengeFindings.some(
            (item: unknown) => candidateRecord(item) && item.id === finding,
          ),
      )
    ) {
      return true;
    }
  }
  return false;
}

/** Fixture-only selection. No production command dispatches a candidate review. */
export function selectCandidateReview(
  input: CandidateReviewInput,
  log?: (message: string) => void,
  options?: { writeArtifact?: boolean },
) {
  const reasons: string[] = [];
  const statusFile = resolveContainedCandidatePath(input.cwd, input.status);
  const sourceFile = resolveContainedCandidatePath(input.cwd, input.sourceReport);
  const artifactFile = resolveContainedCandidatePath(input.cwd, input.artifact);
  const destFile = resolveContainedCandidatePath(input.cwd, input.destinationReport);
  const diffFile = resolveContainedCandidatePath(input.cwd, input.diff);
  const planFile = resolveContainedCandidatePath(input.cwd, input.plan);
  if (
    statusFile === null ||
    sourceFile === null ||
    artifactFile === null ||
    destFile === null ||
    diffFile === null ||
    planFile === null
  ) {
    reasons.push("uncontained or forbidden candidate path");
  }
  const caseInsensitive = process.platform === "darwin" || process.platform === "win32";
  const artifactAliasesInput =
    artifactFile !== null &&
    [sourceFile, statusFile, planFile, diffFile, destFile].some(
      (file) =>
        file !== null &&
        (artifactFile === file ||
          (caseInsensitive && artifactFile.toLowerCase() === file.toLowerCase())),
    );
  if (artifactAliasesInput) {
    reasons.push("candidate artifact path aliases an input or report file");
  }
  const validRevisions =
    isGitObjectSha(input.planRevision) &&
    isGitObjectSha(input.reviewedRevision) &&
    isGitObjectSha(input.currentRevision);
  if (!validRevisions) reasons.push("invalid non-SHA revision");
  const pendingFull =
    statusFile !== null ? pendingCandidateFullReviews(input.cwd, input.status) : [];
  if (pendingFull.length)
    reasons.push("pending mandatory full review must complete before selection");
  const sources = new Set([input.status, input.sourceReport]);
  const rows = candidateStatus(input);
  const source = sourceFile !== null ? readTextFile(sourceFile) : { ok: false as const };
  const baseline = source.ok ? readCandidateCoverage(source.text) : null;
  const original = validRevisions
    ? git(input.cwd, ["show", `${input.planRevision}:${input.plan}`])
    : null;
  const current = validRevisions
    ? git(input.cwd, ["show", `${input.currentRevision}:${input.plan}`])
    : null;
  const parsed = parsePlanBlocks(current ?? "");
  const originalTasks = parsePlanBlocks(original ?? "").tasks;
  const changed = validRevisions
    ? git(input.cwd, [
        "diff",
        "--name-only",
        "--no-renames",
        `${input.reviewedRevision}...${input.currentRevision}`,
      ])
    : null;
  const completeDiff = validRevisions
    ? git(input.cwd, ["diff", "--binary", `${input.reviewedRevision}...${input.currentRevision}`])
    : null;
  const expansionPaths = validRevisions
    ? (git(input.cwd, ["ls-tree", "-r", "--name-only", input.currentRevision]) ?? "")
        .split("\n")
        .filter(Boolean)
    : [];
  if (input.requestedScope === "full") reasons.push("production full scope requested");
  if (input.mode === "holistic")
    reasons.push("mechanical-gate-first routing proof prerequisite missing");
  if (rows === null) reasons.push("missing active-run evidence");
  if (baseline === null) reasons.push("first review or missing source report coverage");
  if (
    original === null ||
    current === null ||
    parsed.errors.length ||
    !originalTasks.length ||
    new Set(originalTasks.map((task) => task.task)).size !== originalTasks.length
  )
    reasons.push("missing or invalid plan revision evidence");
  if (
    validRevisions &&
    git(input.cwd, ["merge-base", input.planRevision, input.reviewedRevision]) !==
      input.planRevision
  )
    reasons.push("plan revision is not an ancestor of reviewed history");
  if (
    validRevisions &&
    git(input.cwd, ["merge-base", input.reviewedRevision, input.currentRevision]) !==
      input.reviewedRevision
  )
    reasons.push("reviewed revision is not an ancestor of current history");
  const commits = validRevisions
    ? git(input.cwd, [
        "rev-list",
        "--reverse",
        `${input.reviewedRevision}..${input.currentRevision}`,
      ])
    : null;
  const planCommits = validRevisions
    ? git(input.cwd, ["rev-list", "--reverse", `${input.planRevision}..${input.currentRevision}`])
    : null;
  const merges = validRevisions
    ? git(input.cwd, [
        "rev-list",
        "--min-parents=2",
        `${input.planRevision}..${input.currentRevision}`,
      ])
    : null;
  if (commits === null || planCommits === null || merges === null || merges.trim())
    reasons.push("merged or unavailable comparison history");
  if (baseline !== null) {
    const union = [...baseline.fresh, ...baseline.retained];
    const expected = originalTasks.filter(
      (task) => input.mode === "holistic" || task.group === input.group,
    );
    if (
      baseline.run !== input.run ||
      baseline.attempt >= input.attempt ||
      baseline.plan !== input.plan ||
      baseline.planRevision !== input.planRevision ||
      baseline.reviewedRevision !== input.reviewedRevision ||
      baseline.currentRevision !== input.reviewedRevision ||
      baseline.partial ||
      baseline.scope !== "full" ||
      baseline.observational ||
      baseline.retained.length ||
      baseline.invocation === input.invocation ||
      union.length !== expected.length ||
      new Set(union.map((item) => item.task)).size !== union.length ||
      expected.some(
        (task) =>
          !union.some(
            (item) =>
              item.task === task.task &&
              item.revision === input.reviewedRevision &&
              item.source === input.sourceReport,
          ),
      ) ||
      baseline.unresolved.some((gap) => !expected.some((task) => task.task === gap.task)) ||
      expected.some(
        (task) =>
          !task.doneWhen ||
          !task.testFirst ||
          !candidateMatrixRows(original ?? "", task.task).length,
      )
    ) {
      reasons.push("incomplete, stale or wrong-revision baseline coverage");
    }
    const matchingSourceRow = rows?.find(
      (row) =>
        row.type === "step-done" &&
        row.status === "DONE" &&
        row.step === "build-plan-verify" &&
        row.group === input.group &&
        row.parentSha === input.reviewedRevision &&
        row.attempt === baseline.attempt &&
        Array.isArray(row.artifacts) &&
        row.artifacts.includes(input.sourceReport),
    );
    if (matchingSourceRow === undefined) {
      reasons.push("source report lacks matching active-run completion evidence");
    }
    const statusFailures =
      matchingSourceRow !== undefined && typeof matchingSourceRow.failures === "number"
        ? matchingSourceRow.failures
        : undefined;
    if (source.ok) {
      reasons.push(
        ...candidateUnresolvedGapProblems(source.text, baseline.unresolved, statusFailures),
      );
    }
  }
  const hasVerifiedSourceRow =
    rows?.some(
      (row) =>
        row.type === "step-done" &&
        row.step === "build-plan-verify" &&
        row.status === "DONE" &&
        row.parentSha === input.reviewedRevision &&
        Array.isArray(row.artifacts) &&
        row.artifacts.includes(input.sourceReport),
    ) ?? false;
  const verifiedTasks =
    hasVerifiedSourceRow && source.ok
      ? candidateSourceVerifiedTasks(source.text)
      : new Set<number>();
  const planSnapshots = validRevisions
    ? [
        ...new Set([
          input.planRevision,
          ...(planCommits ?? "").split("\n").filter(Boolean),
          input.reviewedRevision,
          input.currentRevision,
        ]),
      ]
    : [];
  const prevDone = new Map<number, boolean>(originalTasks.map((task) => [task.task, task.done]));
  for (const revision of planSnapshots) {
    const text = git(input.cwd, ["show", `${revision}:${input.plan}`]);
    const snapshot = parsePlanBlocks(text ?? "");
    if (
      text === null ||
      snapshot.errors.length ||
      new Set(snapshot.tasks.map((task) => task.task)).size !== snapshot.tasks.length
    ) {
      reasons.push("invalid intermediate plan revision");
      continue;
    }
    for (const task of originalTasks) {
      const next = snapshot.tasks.find((item) => item.task === task.task);
      const wasDone = prevDone.get(task.task) ?? task.done;
      if (
        next === undefined ||
        next.group !== task.group ||
        candidateTaskIdentity(next) !== candidateTaskIdentity(task) ||
        JSON.stringify(candidateMatrixRows(text, task.task)) !==
          JSON.stringify(candidateMatrixRows(original ?? "", task.task))
      ) {
        reasons.push(`intermediate earlier obligation changed for task ${task.task}`);
      }
      if (next !== undefined && !next.done && wasDone) {
        reasons.push(`task ${task.task} unticked without backing`);
      }
      if (next?.done && !wasDone && !verifiedTasks.has(task.task)) {
        reasons.push(`task ${task.task} tick lacks matching active-run evidence`);
      }
      if (next !== undefined) {
        prevDone.set(task.task, next.done);
      }
    }
    if (
      candidatePlanRemainder(text, originalTasks) !==
      candidatePlanRemainder(original ?? "", originalTasks)
    )
      reasons.push("intermediate non-task plan obligations or grouping changed");
    for (const added of snapshot.tasks.filter(
      (task) => !originalTasks.some((old) => old.task === task.task),
    )) {
      if (
        !candidateAdditionBacked(input, added, rows ?? []) ||
        !candidateMatrixRows(text, added.task).length ||
        !added.testFirst?.tests.length
      ) {
        reasons.push(
          `task ${added.task} addition lacks challenge decision or planned-check evidence`,
        );
      }
    }
  }
  const diff = diffFile !== null ? readTextFile(diffFile) : { ok: false as const };
  if (!diff.ok || diff.text.includes(PARTIAL_MARK))
    reasons.push("missing or partial comparison diff");
  const expectedDiff = validRevisions
    ? git(input.cwd, [
        "diff",
        `${input.reviewedRevision}...${input.currentRevision}`,
        ...excludeSpec(),
      ])
    : null;
  if (diff.ok && expectedDiff !== null) {
    if (expectedDiff.trim()) {
      if (diff.text.trim() !== expectedDiff.trim())
        reasons.push("comparison artifact does not cover the complete current range");
    } else {
      const suffix = `outside ${DIFF_EXCLUDES.join(", ")}.`;
      const exactEmpty = `No changes in ${input.reviewedRevision}...${input.currentRevision} ${suffix}`;
      const headEmpty = `No changes in ${input.reviewedRevision}...HEAD ${suffix}`;
      const actual = diff.text.trim();
      const matchesHeadEmpty =
        actual === headEmpty &&
        validRevisions &&
        git(input.cwd, ["rev-parse", "HEAD"]) === input.currentRevision;
      if (actual !== exactEmpty && !matchesHeadEmpty)
        reasons.push("comparison artifact does not cover the complete current range");
    }
  }
  if (changed === null || completeDiff === null || expectedDiff === null)
    reasons.push("complete comparison paths or diff unavailable");
  const fresh: CandidateObligation[] = [];
  const retained: CandidateObligation[] = [];
  const changedPaths = new Set((changed ?? "").split("\n"));
  const explainedPaths = new Set([input.plan, input.status, input.sourceReport]);
  for (const row of rows ?? []) {
    if (
      (row.type === "decision-counts" || row.type === "decision-answer") &&
      typeof row.file === "string"
    )
      explainedPaths.add(row.file);
  }
  for (const task of parsed.tasks) {
    for (const ref of [...task.create, ...task.update, ...task.delete, ...task.read])
      explainedPaths.add(ref.file);
    for (const test of task.testFirst?.tests ?? []) explainedPaths.add(test.test);
  }
  if ([...changedPaths].some((file) => file && !explainedPaths.has(file)))
    reasons.push("unexplained changed paths require full impact review");
  const unresolved = baseline?.unresolved ?? [];
  for (const task of parsed.tasks) {
    if (
      !originalTasks.some((old) => old.task === task.task) ||
      unresolved.some((gap) => gap.task === task.task)
    )
      continue;
    if (
      [...task.create, ...task.update, ...task.delete, ...task.read].some((ref) =>
        changedPaths.has(ref.file),
      ) ||
      task.testFirst?.tests.some((test) => changedPaths.has(test.test))
    )
      reasons.push(
        `task ${task.task} implementation applicability is uncertain; unchanged obligation evidence requires full review`,
      );
  }
  for (const task of parsed.tasks) {
    if (
      input.mode === "group" &&
      task.group !== input.group &&
      originalTasks.some((old) => old.task === task.task)
    )
      continue;
    const added = !originalTasks.some((old) => old.task === task.task);
    const affected =
      [...task.create, ...task.update, ...task.delete, ...task.read].some((ref) =>
        changedPaths.has(ref.file),
      ) ||
      task.testFirst?.tests.some((test) => changedPaths.has(test.test)) ||
      unresolved.some((gap) => gap.task === task.task);
    if (reasons.length || added || affected) {
      fresh.push({
        task: task.task,
        group: task.group,
        revision: input.currentRevision,
        source: input.destinationReport,
        scope: added || reasons.length ? "full" : "candidate",
      });
    } else {
      retained.push({
        task: task.task,
        revision: input.reviewedRevision,
        source: input.sourceReport,
        reason: "unchanged obligation across complete range",
      });
    }
  }
  for (const row of rows ?? []) {
    if (
      (row.type === "decision-counts" || row.type === "decision-answer") &&
      typeof row.file === "string"
    )
      sources.add(row.file);
  }
  const result = {
    scope: reasons.length ? "full" : "candidate",
    run: input.run,
    attempt: input.attempt,
    invocation: input.invocation,
    plan: input.plan,
    planRevision: input.planRevision,
    range: `${input.reviewedRevision}...${input.currentRevision}`,
    reviewedRevision: input.reviewedRevision,
    currentRevision: input.currentRevision,
    reasons: [...new Set(reasons)],
    fresh,
    retained,
    unresolved,
    sources: [...sources],
    expansionPaths,
  };
  const evidence = [...sources].map((file) => {
    const resolved = resolveContainedCandidatePath(input.cwd, file);
    const read = resolved !== null ? readTextFile(resolved) : { ok: false as const };
    return `### ${file}\n\n${read.ok ? read.text : "Evidence unavailable."}`;
  });
  const headerMetadata = {
    ...input,
    cwd: undefined,
    ...result,
    unresolved: undefined,
    expansionPaths: undefined,
  };
  const payload =
    [
      `## Unresolved gaps\n\n${JSON.stringify(unresolved, null, 2)}`,
      `## Expansion paths\n\n${JSON.stringify(expansionPaths, null, 2)}`,
      ...evidence,
      `## Complete comparison\n\n${completeDiff ?? "Diff unavailable."}`,
    ].join("\n\n") + "\n";
  if (
    (options?.writeArtifact ?? true) &&
    !pendingFull.length &&
    artifactFile !== null &&
    !artifactAliasesInput
  ) {
    fs.mkdirSync(path.dirname(artifactFile), { recursive: true });
    fs.writeFileSync(
      artifactFile,
      Buffer.concat([
        Buffer.from(`# Selected context\n\n${JSON.stringify(headerMetadata, null, 2)}\n\n`),
        fenced(Buffer.from(payload)),
      ]),
    );
  }
  if (reasons.length)
    log?.(
      `full review required: ${sanitizeCandidateDiagnostic(result.reasons.join("; "), input.cwd)}`,
    );
  return result;
}

// ---------------------------------------------------------------------------
// Untrusted-content fence
// ---------------------------------------------------------------------------

import { FENCE_CLOSE, FENCE_INSTRUCTION_LINES, FENCE_OPEN, fenced } from "./scrub-secrets.js";

export { FENCE_CLOSE, FENCE_INSTRUCTION_LINES, FENCE_OPEN, fenced };

// ---------------------------------------------------------------------------
// Clamp
// ---------------------------------------------------------------------------

export interface ClampRecord {
  artifact: string;
  clamped: boolean;
  origLines: number;
  keptLines: number;
  origBytes: number;
  keptBytes: number;
  lineCapped: number;
  ceilingHit: boolean;
  /** The untouched original in the outbox, main-checkout relative; null when nothing was cut. */
  raw: string | null;
  /** The exact command and inputs that produced the file; null when the caller did not say. */
  source: string | null;
  /** When the source ran (UTC); a re-run returns the source's data now, not then. */
  fetchedAt: string | null;
  /** `context fetch` only: `table` when the output was rendered as a table, else `raw`. */
  render?: Render;
}

/** How `context fetch` writes a block's output. */
export type Render = "table" | "raw";
const RENDERS: readonly Render[] = ["table", "raw"];

/** Where a cut file's original goes and what produced it. */
export interface Provenance {
  /** Folder for `{name}.raw.{ext}`; null when there is none (outside a git repo). */
  rawDir: string | null;
  source?: string;
  fetchedAt?: string;
  /** An untouched copy already in the outbox (the runner's own log): no second copy. */
  original?: string;
}

/**
 * Copy the original of a file about to be trimmed or rendered to
 * `{rawDir}/{name}.raw.{ext}`, byte for byte; `content` stands in for a file that
 * was never written whole. Returns the copy's path.
 */
export function keepRaw(file: string, rawDir: string, content?: Buffer): string {
  const ext = path.extname(file);
  const raw = path.join(rawDir, `${path.basename(file, ext)}.raw${ext}`);
  fs.mkdirSync(rawDir, { recursive: true });
  if (content === undefined) fs.copyFileSync(file, raw);
  else fs.writeFileSync(raw, content);
  return raw;
}

/** `keepRaw`, with a failed copy handed back as its error so the caller picks the exit code. */
function keepRawOrError(file: string, rawDir: string): string | Error {
  try {
    return keepRaw(file, rawDir);
  } catch (err) {
    return err instanceof Error ? err : new Error(String(err));
  }
}

/** The outbox folder a feature's originals go to (the outbox root without a fid); null outside a repo. */
export function rawDirFor(cwd: string, fid: string | undefined): string | null {
  const root = outboxRoot(cwd);
  return root === null ? null : path.join(root, fid ?? "");
}

const utcNow = () => new Date().toISOString().replace(/\.\d{3}Z$/, "Z");

const LEDGER = { maxLines: 200, maxBytes: 51200 };
const EVIDENCE = {
  softLines: 3000,
  softBytes: 409600,
  head: 500,
  tail: 1000,
  context: 2,
  lineCap: 2000,
  /** One omission marker's own byte cost; a smaller gap is kept instead of marked. */
  minGap: 78,
  hardLines: 12000,
  hardBytes: 1572864,
};
export const CLAMP_PROFILES = ["ledger", "debug-evidence", "ci", "e2e", "runtime"] as const;

/**
 * Lowercase substrings matched against a lowercased line. Broad: `error` also covers
 * `##[error]`, `fail` covers `FAILED`; the ceiling bounds over-matching. Every profile keeps
 * `===== TRUNCATED: … =====`, the line `.agents/context.md` asks every block to print when
 * it stops short of its window, so a partial read never looks complete.
 */
const SIGNALS = [
  "===== truncated: ",
  "error",
  "fail",
  "exception",
  "timeout",
  "timed out",
  "panic",
  "traceback",
  "assert",
  "✕",
  "✗",
  "✘",
  "●",
  "×",
].map((s) => Buffer.from(s));

/**
 * Section-header markers a context's shipped blocks print, lowercased like them. A profile
 * named for the context adds them, so a header that names a kept block's owner survives
 * without a signal word. Sourced from `.bkit/templates/context/`: `github` (`ci`);
 * `playwright` + `maestro` + `expo-workflows` (`e2e`); every runtime block that prints a
 * banner — `vercel`, `cloudrun`, `supabase`, `inngest`, `resend`, `stripe`, `expo`
 * (`runtime`). `sentry` prints no banner. A context with no entry clamps as
 * `debug-evidence`.
 */
const CONTEXT_MARKERS: Record<string, readonly string[]> = {
  ci: ["===== job ", "===== run "],
  e2e: [
    "===== file: ",
    "===== step: ",
    "===== maestro job ",
    "===== playwright report ",
    // `expo-workflows` (`context=e2e`).
    "===== eas workflow runs",
    "===== failing steps",
    "===== screen-hierarchy dumps",
    "===== app js console per flow",
    "===== distinct app messages",
    "===== junit ",
  ],
  runtime: [
    "===== vercel ",
    "===== cloud run ",
    "===== supabase ",
    "===== inngest ",
    "===== resend ",
    "===== stripe ",
    "===== webhook deliveries failed",
    "===== eas builds",
  ],
};

/** Each context profile's signal set: {@link SIGNALS} plus that context's markers. */
const PROFILE_SIGNALS: Record<string, readonly Buffer[]> = Object.fromEntries(
  Object.entries(CONTEXT_MARKERS).map(([profile, markers]) => [
    profile,
    [...SIGNALS, ...markers.map((m) => Buffer.from(m))],
  ]),
);

/** The signals a profile matches; a profile with no markers of its own is the base set. */
const signalsFor = (profile: string): readonly Buffer[] => PROFILE_SIGNALS[profile] ?? SIGNALS;

/** The clamp profile a block's context selects; any context without its own profile is `debug-evidence`. */
const contextProfile = (context: string): string =>
  CONTEXT_MARKERS[context] === undefined ? "debug-evidence" : context;

/** awk records: a final line with no newline is one, a trailing newline does not start another. */
function records(buf: Buffer): Buffer[] {
  const out: Buffer[] = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0a) {
      out.push(buf.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < buf.length) out.push(buf.subarray(start));
  return out;
}

function hasSignal(line: Buffer, signals: readonly Buffer[]): boolean {
  const lower = Buffer.from(line);
  for (let i = 0; i < lower.length; i++) if (lower[i]! >= 65 && lower[i]! <= 90) lower[i]! += 32;
  return signals.some((s) => lower.includes(s));
}

/** awk's human size: B, rounded KB, or MB to one decimal (ties to even, as printf). */
export function humanBytes(b: number): string {
  if (b < 1024) return `${b} B`;
  if (b < 1048576) return `${Math.floor(b / 1024 + 0.5)} KB`;
  const tenths = (b * 10) / 1048576;
  const floor = Math.floor(tenths);
  const frac = tenths - floor;
  const rounded = frac > 0.5 || (frac === 0.5 && floor % 2 === 1) ? floor + 1 : floor;
  return `${(rounded / 10).toFixed(1)} MB`;
}

const lineOf = (s: string) => Buffer.from(`${s}\n`);

interface Selection {
  origLines: number;
  keptLines: number;
  origBytes: number;
  keptBytes: number;
  lineCapped: number;
  ceilingHit: boolean;
  body: Buffer[];
}

function selectLedger(buf: Buffer): Selection | null {
  const rows = records(buf);
  const n = rows.length;
  if (n <= LEDGER.maxLines && buf.length <= LEDGER.maxBytes) return null;
  const prefix = [0];
  for (const r of rows) prefix.push(prefix.at(-1)! + r.length + 1);
  let keep = Math.min(LEDGER.maxLines, n);
  while (prefix[keep]! > LEDGER.maxBytes && keep > 1) {
    let next = Math.floor((keep * LEDGER.maxBytes) / prefix[keep]!);
    if (next >= keep) next = keep - 1;
    if (next < 1) next = 1;
    keep = next;
  }
  return {
    origLines: n,
    keptLines: keep,
    origBytes: buf.length,
    keptBytes: prefix[keep]!,
    lineCapped: 0,
    ceilingHit: false,
    body: rows.slice(0, keep).flatMap((r) => [r, Buffer.from("\n")]),
  };
}

function selectEvidence(buf: Buffer, signals: readonly Buffer[]): Selection {
  const p = EVIDENCE;
  const raw = records(buf);
  const n = raw.length;
  const rawBytes = raw.reduce((s, r) => s + r.length + 1, 0);
  const whole = {
    origLines: n,
    keptLines: n,
    origBytes: rawBytes,
    keptBytes: rawBytes,
    lineCapped: 0,
    ceilingHit: false,
    body: [],
  };
  if (n <= p.softLines && rawBytes <= p.softBytes) return whole;

  let capped = 0;
  const lines = raw.map((l) => {
    if (l.length <= p.lineCap) return l;
    capped++;
    return Buffer.concat([
      l.subarray(0, p.lineCap),
      Buffer.from(` … [bkit] line shortened, ${l.length - p.lineCap} bytes dropped`),
    ]);
  });
  const by = lines.map((l) => l.length + 1);
  const kept = new Array<boolean>(n).fill(false);
  let kl = 0;
  let kb = 0;
  const keep = (i: number) => {
    if (kept[i]) return;
    kept[i] = true;
    kl++;
    kb += by[i]!;
  };
  for (let i = 0; i < Math.min(p.head, n); i++) keep(i);
  for (let i = Math.max(0, n - p.tail); i < n; i++) keep(i);

  // Match the ORIGINAL line: a line whose only signal sits past the cap would
  // otherwise lose its immunity.
  let ceiling = false;
  for (let i = 0; i < n; i++) {
    if (!hasSignal(raw[i]!, signals)) continue;
    const a = Math.max(0, i - p.context);
    const b = Math.min(n - 1, i + p.context);
    let cl = 0;
    let cb = 0;
    for (let j = a; j <= b; j++) {
      if (!kept[j]) {
        cl++;
        cb += by[j]!;
      }
    }
    if (cl === 0) continue;
    if (kl + cl > p.hardLines || kb + cb > p.hardBytes) {
      ceiling = true;
      continue;
    }
    for (let j = a; j <= b; j++) keep(j);
  }

  // A gap no larger than its own marker is kept instead of marked: smaller and
  // less fragmented than the notice would be.
  let seen = false;
  for (let i = 0; i < n; i++) {
    if (kept[i]) {
      seen = true;
      continue;
    }
    let j = i;
    while (j < n && !kept[j]) j++;
    if (seen && j < n) {
      let cb = 0;
      for (let m = i; m < j; m++) cb += by[m]!;
      if (cb <= p.minGap && kb + cb <= p.hardBytes && kl + (j - i) <= p.hardLines) {
        for (let m = i; m < j; m++) keep(m);
      }
    }
    i = j - 1;
  }

  const body: Buffer[] = [];
  let prev = -1;
  for (let i = 0; i < n; i++) {
    if (!kept[i]) continue;
    if (prev !== -1 && i > prev + 1) {
      const g = i - prev - 1;
      body.push(
        lineOf(
          `> [bkit] TRUNCATED HERE — ${g} ${g === 1 ? "line" : "lines"} omitted. Dropped content was NOT read.`,
        ),
      );
    }
    body.push(lines[i]!, Buffer.from("\n"));
    prev = i;
  }
  if (kl === n && capped === 0) return { ...whole, keptBytes: kb };
  return {
    origLines: n,
    keptLines: kl,
    origBytes: rawBytes,
    keptBytes: kb,
    lineCapped: capped,
    ceilingHit: ceiling,
    body,
  };
}

/**
 * Clamp `file` to `profile` in place; `artifact` is the name the record carries
 * (the caller's path, not the resolved one). Under the thresholds the file is
 * left byte-identical; otherwise the kept content plus footer replace it via a
 * sibling temp file, never truncating in place.
 */
export function clampFile(
  file: string,
  profile: string,
  artifact = file,
  keep?: Provenance,
): ClampRecord {
  if (!(CLAMP_PROFILES as readonly string[]).includes(profile)) {
    throw new CommandError(
      EXIT.USAGE,
      `unknown profile '${profile}' (known: ${CLAMP_PROFILES.join(", ")})`,
    );
  }
  const read = readable(file);
  if (!read.ok) {
    throw new CommandError(EXIT_ARTIFACT, `cannot read artifact '${artifact}': ${read.problem}`);
  }
  const buf = read.buf;
  const sel = profile === "ledger" ? selectLedger(buf) : selectEvidence(buf, signalsFor(profile));
  const source = keep?.source ?? null;
  const fetchedAt = keep?.fetchedAt ?? (source === null ? null : utcNow());
  const untouched = (s: Selection | null): ClampRecord => ({
    artifact,
    clamped: false,
    origLines: s?.origLines ?? records(buf).length,
    keptLines: s?.keptLines ?? records(buf).length,
    origBytes: s?.origBytes ?? buf.length,
    keptBytes: s?.keptBytes ?? buf.length,
    lineCapped: 0,
    ceilingHit: false,
    raw: null,
    source,
    fetchedAt,
  });
  if (sel === null || sel.body.length === 0) return untouched(sel);

  let raw: string | null = keep?.original ?? null;
  if (raw === null && keep?.rawDir) {
    const kept = keepRawOrError(file, keep.rawDir);
    // The trim would lose the only copy: refuse it, the file stays whole.
    if (kept instanceof Error)
      throw new CommandError(
        EXIT_ARTIFACT,
        `cannot keep the original of '${artifact}': ${kept.message}`,
      );
    raw = kept;
  }

  const footer: string[] = [];
  if (sel.lineCapped > 1) {
    footer.push(`> [bkit] ${sel.lineCapped} over-long lines were shortened; each says so inline.`);
  } else if (sel.lineCapped === 1) {
    footer.push("> [bkit] 1 over-long line was shortened; it says so inline.");
  }
  if (sel.ceilingHit) {
    footer.push(
      "> [bkit] Hard ceiling reached — lines matching the signal pattern were dropped too.",
    );
  }
  footer.push(
    `> [bkit] TRUNCATED — kept ${sel.keptLines} of ${sel.origLines} lines (${humanBytes(sel.keptBytes)} of ${humanBytes(sel.origBytes)}); the rest is NOT in this file, re-run the source to see it.`,
    "> Dropped content was NOT read. Its absence is not evidence.",
  );
  const tmp = `${file}.bkit-clamp-out.${process.pid}`;
  const problem = replaceFile(file, tmp, Buffer.concat([...sel.body, ...footer.map(lineOf)]));
  if (problem) throw new CommandError(EXIT_ARTIFACT, `cannot replace '${artifact}': ${problem}`);
  return {
    artifact,
    clamped: true,
    origLines: sel.origLines,
    keptLines: sel.keptLines,
    origBytes: sel.origBytes,
    keptBytes: sel.keptBytes,
    lineCapped: sel.lineCapped,
    ceilingHit: sel.ceilingHit,
    raw: raw === null ? null : outboxRel(path.dirname(file), raw),
    source,
    fetchedAt,
  };
}

function readable(file: string): { ok: true; buf: Buffer } | { ok: false; problem: string } {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile())
    return { ok: false, problem: "no such file" };
  try {
    return { ok: true, buf: fs.readFileSync(file) };
  } catch (err) {
    // Unreadable (permissions): the caller exits with the artifact code and this reason.
    return { ok: false, problem: (err as Error).message };
  }
}

/** Replace `file` with `content` through `tmp` and a rename; returns the failure message, else undefined. */
export function replaceFile(file: string, tmp: string, content: Buffer): string | undefined {
  try {
    fs.writeFileSync(tmp, content);
    fs.renameSync(tmp, file);
    return undefined;
  } catch (err) {
    // The original stays as it was; the caller exits with the artifact code.
    fs.rmSync(tmp, { force: true });
    return (err as Error).message;
  }
}

// ---------------------------------------------------------------------------
// Clamp summary — the saving, per context, for the context-fetch status row
// ---------------------------------------------------------------------------

/** One context's clamp totals: what its blocks wrote, and how much of it survived. */
export interface ClampSummary {
  /** Artifacts written for this context. */
  artifacts: number;
  /** Lines fetched / kept. */
  origLines: number;
  keptLines: number;
  /** Bytes fetched / kept. */
  origBytes: number;
  keptBytes: number;
  /** Artifacts written as a markdown table / as printed (`render`; a record without one counts as neither). */
  table: number;
  raw: number;
}

/** The context-fetch context a clamp record belongs to, from its `context-<context>-…` artifact basename. */
function contextOfArtifact(artifact: string): string | undefined {
  const context = /^context-([a-z0-9]+)-/.exec(path.basename(artifact))?.[1];
  return context !== undefined && CONTEXT_FETCH_CONTEXTS.includes(context) ? context : undefined;
}

const numberOr0 = (v: unknown): number => (typeof v === "number" ? v : 0);

/** The context-fetch clamp records totalled per context; a record naming no context is skipped. */
export function summariseRecords(records: readonly unknown[]): Record<string, ClampSummary> {
  const summary: Record<string, ClampSummary> = {};
  for (const value of records) {
    const r = value as Partial<ClampRecord> | null;
    if (r === null || typeof r.artifact !== "string") continue;
    const context = contextOfArtifact(r.artifact);
    if (context === undefined) continue;
    const s = (summary[context] ??= {
      artifacts: 0,
      origLines: 0,
      keptLines: 0,
      origBytes: 0,
      keptBytes: 0,
      table: 0,
      raw: 0,
    });
    s.artifacts++;
    s.origLines += numberOr0(r.origLines);
    s.keptLines += numberOr0(r.keptLines);
    s.origBytes += numberOr0(r.origBytes);
    s.keptBytes += numberOr0(r.keptBytes);
    if (r.render === "table") s.table++;
    else if (r.render === "raw") s.raw++;
  }
  return summary;
}

// ---------------------------------------------------------------------------
// Clamp log — records cross the gap between the block that writes an artifact
// and the block that records the step's status row.
// ---------------------------------------------------------------------------

export function appendRecord(log: string, record: ClampRecord): void {
  fs.mkdirSync(path.dirname(log), { recursive: true });
  fs.appendFileSync(log, `${JSON.stringify(record)}\n`);
}

const LOG_FLAGS: FlagSpec[] = [
  {
    name: "log",
    type: "string",
    help: "clamp record log path (or derive it from --fid and --step)",
  },
  { name: "fid", type: "string", help: "feature id, for the derived clamp log path" },
  { name: "step", type: "string", help: "step name, for the derived clamp log path" },
  { name: "attempt", type: "string", help: "attempt, appended to the derived clamp log path" },
];

/** `--log`, or the path derived from `--fid` + `--step` (+ `--attempt`); undefined when neither. */
function logPath(ctx: RunContext): string | undefined {
  const explicit = str(ctx.flags.log);
  if (explicit !== undefined) return path.resolve(ctx.cwd, explicit);
  const fid = str(ctx.flags.fid);
  const step = str(ctx.flags.step);
  if (fid === undefined && step === undefined) return undefined;
  if (!fid || !step) throw new CommandError(EXIT.USAGE, "give --fid and --step together, or --log");
  return clampLogPath(ctx.cwd, fid, step, positiveInt(ctx.flags.attempt, "attempt"));
}

const RECORD_OUTPUT: Record<string, string> = {
  artifact: "the artifact path as given",
  clamped: "true when the file was cut",
  origLines: "lines before",
  keptLines: "content lines kept (footer and gap markers not counted)",
  origBytes: "bytes before",
  keptBytes: "content bytes kept",
  lineCapped: "over-long lines shortened in place",
  ceilingHit: "true when the hard ceiling dropped matching lines too",
  raw: "the untouched original in the outbox ({name}.raw.{ext}), or null when nothing was cut",
  source: "the command that produced the file (--source), or null",
  fetchedAt: "when the source ran (UTC; the clamp time with --source), or null",
  render: "context fetch only: table when the output was rendered as a table, else raw",
};

/** Say so when a cut had nowhere to keep its original. */
function warnNoRaw(ctx: RunContext, record: ClampRecord, keep: Provenance) {
  if (record.clamped && record.raw === null && keep.rawDir === null)
    ctx.log(`${record.artifact}: not inside a git repo — original not kept`);
}

// ---------------------------------------------------------------------------
// Ledger scan — plan Step 4's related ledger files and ship's pending items
// ---------------------------------------------------------------------------

export interface LedgerScan {
  /** Every matching current row, one JSON line each, strongest first; at most {@link SEARCH_KEEP}. */
  rows: string[];
  total: number;
  diagnostics: LineDiagnostic[];
}

/**
 * The current rows of the ledger text `source` that match `terms` ({@link queryLedger}),
 * written whole rather than `--brief` so downstream readers inspect full row fields.
 */
export function ledgerScan(source: string, terms: string, status?: string): LedgerScan {
  const found = queryLedger(source, { terms, status });
  return {
    rows: found.rows.slice(0, SEARCH_KEEP).map((row) => JSON.stringify(row)),
    total: found.rows.length,
    diagnostics: found.diagnostics,
  };
}

/** The files the plan's readable tasks create, update or delete. */
function changedFiles(plan: string): string[] {
  return parsePlanBlocks(plan).tasks.flatMap((t) =>
    [...t.create, ...t.update, ...t.delete].map((ref) => ref.file),
  );
}

/** The one-line entries of `rows`, cut to the ledger profile's lines and bytes, with a notice. */
function namedList(rows: Array<Record<string, unknown>>, source: string) {
  const entries: string[] = [];
  let bytes = 0;
  for (const row of rows) {
    const entry = `- ${JSON.stringify(briefRow(row))}\n`;
    bytes += Buffer.byteLength(entry);
    if (entries.length >= LEDGER.maxLines || bytes > LEDGER.maxBytes) break;
    entries.push(entry);
  }
  let content =
    "## Rows that name the plan's issue or files\n\n" +
    `To read one whole, search \`${source}\` for its key and take the row with the highest \`ts\`.\n\n` +
    entries.join("");
  if (entries.length < rows.length) {
    content +=
      `> [bkit] TRUNCATED — listed ${entries.length} of ${rows.length} rows that name the plan's issue or files, issue rows first.\n` +
      "> Dropped content was NOT read. Its absence is not evidence.\n";
  }
  return { listed: entries.length, content };
}

// ---------------------------------------------------------------------------
// context-fetch blocks in .agents/context.md
// ---------------------------------------------------------------------------

const END_LINE = "<!-- context-fetch:end -->";

export interface FetchBlock {
  /** 1-based ordinal among the blocks after `<!-- bkit:end -->`. */
  idx: number;
  context: string;
  name: string;
  /** context is one of CONTEXT_FETCH_CONTEXTS; an unknown one is never run. */
  known: boolean;
  /** Artifact name stem: `{prefix}-{suffix}{attempt}.md`. */
  prefix: string | null;
  suffix: string;
  /** Fenced body (every fenced range in the block, fences removed); "" = nothing to run. */
  body: string;
}

/** Only blocks after `<!-- bkit:end -->` run; the managed examples above it never do. */
export function consumerSection(md: string): string[] {
  const lines = md.split("\n");
  const at = lines.findIndex((l) => l.startsWith("<!-- bkit:end -->"));
  return at === -1 ? [] : lines.slice(at);
}

export function fetchBlocks(section: string[]): FetchBlock[] {
  const blocks: Array<Omit<FetchBlock, "suffix"> & { lines: string[] }> = [];
  let current: (typeof blocks)[number] | undefined;
  for (const line of section) {
    const start = parseContextFetchStart(line);
    if (start) {
      const { context, name } = start;
      const known = CONTEXT_FETCH_CONTEXTS.includes(context);
      current = {
        idx: blocks.length + 1,
        context,
        name,
        known,
        prefix: known ? `context-${context}` : null,
        body: "",
        lines: [],
      };
      blocks.push(current);
      continue;
    }
    if (line === END_LINE) {
      current = undefined;
      continue;
    }
    current?.lines.push(line);
  }
  const pairCount = new Map<string, number>();
  for (const b of blocks)
    pairCount.set(`${b.context}\t${b.name}`, (pairCount.get(`${b.context}\t${b.name}`) ?? 0) + 1);
  return blocks.map(({ lines, ...b }) => {
    const named = b.name ? `${b.name}-` : "";
    const duplicate = (pairCount.get(`${b.context}\t${b.name}`) ?? 0) > 1;
    return { ...b, body: fencedBody(lines), suffix: duplicate ? `${named}${b.idx}-` : named };
  });
}

/** Lines inside ``` fences, every fenced range, fence lines dropped; trailing newlines stripped. */
function fencedBody(lines: string[]): string {
  const out: string[] = [];
  let inside = false;
  for (const line of lines) {
    if (line.startsWith("```")) {
      inside = !inside;
      continue;
    }
    if (inside) out.push(line);
  }
  return out.join("\n").replace(/\n+$/, "");
}

const readContextMd = (ctx: RunContext): string | undefined => {
  const file = path.resolve(ctx.cwd, ".agents/context.md");
  return fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : undefined;
};
const MONTH_FLAG: FlagSpec = {
  name: "month",
  type: "string",
  required: true,
  help: "YYYYMM bucket",
};
const FID_FLAG: FlagSpec = { name: "fid", type: "string", required: true, help: "feature id" };
const ATTEMPT_FLAGS: FlagSpec[] = [
  { name: "attempt", type: "string", help: "debug attempt (or read it from --file)" },
  {
    name: "file",
    type: "string",
    help: "status.jsonl to read the active debug run's debugAttempt from",
  },
];

/** `--attempt`, else the active debug run's `debugAttempt` from `--file`; 0 is refused. */
function debugAttempt(ctx: RunContext): number {
  const given = positiveInt(ctx.flags.attempt, "attempt");
  if (given !== undefined) return given;
  const file = str(ctx.flags.file);
  if (file === undefined) throw new CommandError(EXIT.USAGE, "give --attempt or --file");
  const attempt = Number(
    lastRun(readRuns(path.resolve(ctx.cwd, file)), "debug")?.debugAttempt ?? 0,
  );
  if (!Number.isInteger(attempt) || attempt <= 0) {
    throw new CommandError(EXIT.USAGE, `no debugAttempt on the active debug run in ${file}`);
  }
  return attempt;
}

const logDir = (month: string, fid: string) => path.join("docs", "plans", month, "logs", fid);

/** Drop NULs and trailing newlines as `$(...)` does, then end with one newline as `printf '%s\n'` does. */
function asCaptured(out: Buffer): Buffer {
  const bytes = Buffer.from(out.filter((b) => b !== 0));
  let end = bytes.length;
  while (end > 0 && bytes[end - 1] === 0x0a) end--;
  return Buffer.concat([bytes.subarray(0, end), Buffer.from("\n")]);
}

// ---------------------------------------------------------------------------
// Diff artifact — the one definition of "the run's diff"
//
// Build briefs, the challenge size gate and per-group verify read the same range
// the same way: `{base}...HEAD` with `docs/plans/**` excluded, written to one
// file. Past the guard the file holds a per-file budget instead of the whole diff
// (`--stat`, then the largest files first, each cut), and its first line says so.
// ---------------------------------------------------------------------------

/** Exit code: --base does not name a commit. */
export const EXIT_BASE = 5;

export const DIFF_EXCLUDES = ["docs/plans/**"];
export const PARTIAL_MARK = "partial diff coverage";

export interface DiffGuard {
  /** A diff longer than this is written as a per-file budget. */
  fullLines: number;
  /** Files shown in budget mode, largest change first. */
  topFiles: number;
  /** Lines kept per shown file. */
  perFileLines: number;
  /** Lines kept in all; the file stops there. */
  totalLines: number;
}
export const DIFF_GUARD: DiffGuard = {
  fullLines: 10000,
  topFiles: 20,
  perFileLines: 500,
  totalLines: 50000,
};

export interface DiffStat {
  filesChanged: number;
  linesAdded: number;
  linesDeleted: number;
  linesChanged: number;
}

export interface DiffArtifact {
  range: string;
  stat: DiffStat;
  diffLines: number;
  partial: boolean;
  /** Files whose diff is not in the artifact whole: not shown, or cut. */
  omitted: string[];
  record: ClampRecord;
}

/** git's stdout as bytes; empty when git fails (a range it rejects diffs as nothing). */
function gitBytes(cwd: string, args: string[]): Buffer {
  const res = spawnSync("git", args, { cwd, env: gitEnv(), maxBuffer: 1 << 29 });
  return res.status === 0 ? (res.stdout ?? Buffer.alloc(0)) : Buffer.alloc(0);
}

/** The pathspec: the whole tree, or only `paths` (repository-root relative, taken literally), less the excludes. */
const excludeSpec = (paths?: readonly string[]): string[] => [
  "--",
  ...(paths === undefined ? ["."] : paths.map((p) => `:(top,literal)${p}`)),
  ...DIFF_EXCLUDES.map((e) => `:(exclude)${e}`),
];

/**
 * Per-file `--numstat` rows over the range and excludes; a binary file counts with no lines.
 * `paths` limits the rows to those files; an empty list yields no rows.
 */
export function diffNumstat(
  cwd: string,
  range: string,
  paths?: readonly string[],
): { files: { path: string; lines: number }[]; stat: DiffStat } {
  const files: { path: string; lines: number }[] = [];
  let linesAdded = 0;
  let linesDeleted = 0;
  const rows = (
    paths?.length === 0
      ? ""
      : gitBytes(cwd, ["diff", "--numstat", "--no-renames", range, ...excludeSpec(paths)]).toString(
          "utf-8",
        )
  ).split("\n");
  for (const row of rows) {
    if (row === "") continue;
    const [a, d, ...rest] = row.split("\t");
    const added = Number(a) || 0;
    const deleted = Number(d) || 0;
    linesAdded += added;
    linesDeleted += deleted;
    files.push({ path: rest.join("\t"), lines: added + deleted });
  }
  return {
    files,
    stat: {
      filesChanged: files.length,
      linesAdded,
      linesDeleted,
      linesChanged: linesAdded + linesDeleted,
    },
  };
}

const joinLines = (lines: Buffer[]): Buffer =>
  lines.length === 0 ? Buffer.alloc(0) : Buffer.concat([...lines.flatMap((l) => [l, lineOf("")])]);

/** {@link writeDiffArtifact}; the artifact, or the error text when the write fails. */
export function tryWriteDiffArtifact(
  ...args: Parameters<typeof writeDiffArtifact>
): { ok: true; result: DiffArtifact } | { ok: false; error: string } {
  try {
    return { ok: true, result: writeDiffArtifact(...args) };
  } catch (err) {
    // Reported as the artifact exit code, with the reason.
    return { ok: false, error: (err as Error).message };
  }
}

/**
 * Write the range's diff to `out`: whole under the guard, else a per-file budget; the record says which.
 * `paths` limits the diff to those files (repository-root relative); an empty list is an empty diff.
 */
export function writeDiffArtifact(
  cwd: string,
  out: string,
  artifact: string,
  range: string,
  guard: DiffGuard = DIFF_GUARD,
  keep: Provenance = { rawDir: null },
  paths?: readonly string[],
): DiffArtifact {
  const fetchedAt = utcNow();
  const { files, stat } = diffNumstat(cwd, range, paths);
  const full =
    paths?.length === 0 ? Buffer.alloc(0) : gitBytes(cwd, ["diff", range, ...excludeSpec(paths)]);
  const diffLines = records(full).length;
  const scope = paths === undefined ? "" : ` to the ${paths.length} listed files`;
  let content: Buffer;
  let partial = false;
  let ceilingHit = false;
  const omitted: string[] = [];
  if (diffLines === 0) {
    content = lineOf(`No changes in ${range}${scope} outside ${DIFF_EXCLUDES.join(", ")}.`);
  } else if (diffLines <= guard.fullLines) {
    content = full;
  } else {
    partial = true;
    const ranked = [...files].sort((a, b) => b.lines - a.lines || a.path.localeCompare(b.path));
    const shown = ranked.slice(0, guard.topFiles);
    const stat0 = gitBytes(cwd, ["diff", "--stat", range, ...excludeSpec(paths)]);
    // Header, omitted-files line, a blank, --stat and a blank count toward the total.
    const room0 = guard.totalLines - (4 + records(stat0).length);
    const body: Buffer[] = [];
    let used = 0;
    const add = (b: Buffer) => {
      body.push(b);
      used += records(b).length;
    };
    let stopped = false;
    for (const f of ranked) {
      if (stopped || !shown.includes(f)) {
        omitted.push(f.path);
        continue;
      }
      const room = Math.min(guard.perFileLines, room0 - used);
      if (room <= 0) {
        ceilingHit = true;
        stopped = true;
        omitted.push(f.path);
        add(lineOf(`# total line budget reached; ${f.path} and smaller files not shown`));
        continue;
      }
      const lines = records(gitBytes(cwd, ["diff", range, "--", f.path]));
      const kept = lines.slice(0, room);
      if (kept.length < lines.length && room < guard.perFileLines) ceilingHit = true;
      add(lineOf(`### ${f.path}`));
      add(joinLines(kept));
      if (kept.length < lines.length) {
        omitted.push(f.path);
        add(lineOf(`# ${lines.length - kept.length} more lines of ${f.path} not shown`));
      }
      add(lineOf(""));
    }
    omitted.sort((a, b) => a.localeCompare(b));
    content = Buffer.concat([
      lineOf(
        `# ${PARTIAL_MARK}: ${range} has ${diffLines} diff lines across ${stat.filesChanged} files; showing the ${shown.length} largest files, ${guard.perFileLines} lines each, at most ${guard.totalLines} lines in all. Say "${PARTIAL_MARK}" in any verdict read from this file.`,
      ),
      lineOf(`# not shown whole: ${omitted.join(", ")}`),
      lineOf(""),
      stat0,
      lineOf(""),
      ...body,
    ]);
  }
  const raw = partial && keep.rawDir !== null ? keepRaw(out, keep.rawDir, full) : null;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, content);
  const record: ClampRecord = {
    artifact,
    clamped: partial,
    origLines: diffLines,
    keptLines: partial ? records(content).length : diffLines,
    origBytes: full.length,
    keptBytes: content.length,
    lineCapped: 0,
    ceilingHit,
    raw: raw === null ? null : outboxRel(cwd, raw),
    source: `git diff ${range} -- ${paths === undefined ? "." : `<${paths.length} listed files>`} ${DIFF_EXCLUDES.map((e) => `':(exclude)${e}'`).join(" ")}`,
    fetchedAt,
  };
  return { range, stat, diffLines, partial, omitted, record };
}

// ---------------------------------------------------------------------------
// Brief — what one group's build agents read
//
// The engine writes it so the orchestrator never reads the plan: the plan's
// why and what, where the group sits, the group's open task blocks verbatim,
// one-line summaries of the earlier tasks they depend on, the Reuse Inventory
// rows and Architecture entries for the open tasks' files, and the deviations
// note when there is one.
// ---------------------------------------------------------------------------

/** A brief whose work section is over this many bytes warns: the group may not fit one fresh context. */
export const BRIEF_WORK_WARN_BYTES = 8 * 1024;

/** The plan sections a brief carries as its why and what, by heading text. */
export const BRIEF_SECTIONS = ["Context", "Narrative", "Success Criteria", "Out of Scope"];

/** The plan-execute logs whose `DONE — TASK N` lines mark a task done. */
// `build-plan-execute-*` is the log's name from before the step rename: a run in flight
// across the rename keeps its DONE lines (`docs/migrations.md`).
const TASKS_LOG = /^build-plan-(?:tasks|execute)-.+-log\.md$/;

/** A heading's text without leading emoji and marks. */
const headingText = (text: string) => text.replace(/^[^A-Za-z0-9]+/, "").trim();

/**
 * The body of the first heading named `name`, up to the next heading of the
 * same or a higher level. Lines inside code fences are never headings.
 */
function planSection(lines: string[], name: string): string | undefined {
  let start = -1;
  let level = 0;
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (/^\s*(`{3,}|~{3,})/.test(line)) fence = !fence;
    const m = fence ? null : /^(#{1,6})\s+(.*)$/.exec(line);
    if (m === null) continue;
    if (start >= 0 && m[1]!.length <= level) return lines.slice(start, i).join("\n").trim();
    if (start < 0 && headingText(m[2]!) === name) {
      start = i + 1;
      level = m[1]!.length;
    }
  }
  return start < 0 ? undefined : lines.slice(start).join("\n").trim();
}

/** Every task number a plan-execute log in `dir` records `DONE`. */
function loggedDone(dir: string): Set<number> {
  const done = new Set<number>();
  if (!fs.existsSync(dir)) return done;
  for (const f of fs.readdirSync(dir).filter((f) => TASKS_LOG.test(f)))
    for (const n of doneTasks(fs.readFileSync(path.join(dir, f), "utf-8"))) done.add(n);
  return done;
}

/** The plan sections whose entries a brief copies for the group's files. */
const INVENTORY_SECTION = "Reuse Inventory";
const ARCHITECTURE_SECTION = "Architecture & Component Changes";
const DOCUMENTATION_SECTION = "Documentation Updates";

export { isBreakingChangesConfirmed, sensitiveFileChanges } from "./plan-blocks.js";

/** Backticked repo-relative paths in `text`, normalised. */
const backticked = (text: string) => rawSpans(text).map((s) => path.posix.normalize(s));

/**
 * The Reuse Inventory table's header and separator lines (`reuseInventory`), and its rows
 * whose `File` cell names a file in `files`. No table or no `File` column → no rows.
 */
function inventoryRows(lines: string[], files: Set<string>): { head: string[]; rows: string[] } {
  const table = reuseInventory(lines.join("\n"));
  if (table === null) return { head: [], rows: [] };
  const rows = table.rows.filter((r) => r.files.some((f) => files.has(f))).map((r) => r.line);
  return { head: table.head, rows };
}

/**
 * The Architecture & Component Changes entries whose heading names a file in `files`:
 * the heading through the line before the next heading of the same or a higher level.
 * Lines inside code fences are never headings.
 */
function architectureEntries(lines: string[], files: Set<string>): string[] {
  const body = (planSection(lines, ARCHITECTURE_SECTION) ?? "").split("\n");
  const heads: Array<{ i: number; level: number; text: string }> = [];
  let fence = false;
  body.forEach((line, i) => {
    if (/^\s*(`{3,}|~{3,})/.test(line)) fence = !fence;
    const m = fence ? null : /^(#{1,6})\s+(.*)$/.exec(line);
    if (m !== null) heads.push({ i, level: m[1]!.length, text: m[2]! });
  });
  return heads.flatMap((h, k) => {
    if (!backticked(h.text).some((f) => files.has(f))) return [];
    const end = heads.slice(k + 1).find((n) => n.level <= h.level)?.i ?? body.length;
    return [body.slice(h.i, end).join("\n").trim()];
  });
}

/** The next free `{prefix}-{group}-{n}.md` in `dir`: the code briefs and the tests briefs count apart. */
function nextBriefPath(dir: string, group: number, prefix = "build-brief"): string {
  const re = new RegExp(`^${prefix}-${group}-([0-9]+)\\.md$`);
  const taken = fs.existsSync(dir)
    ? fs.readdirSync(dir).map((f) => Number(re.exec(f)?.[1] ?? 0))
    : [];
  return path.join(dir, `${prefix}-${group}-${Math.max(0, ...taken) + 1}.md`);
}

/** The TEST FIRST tests of `tasks`, in plan order. */
export const plannedTests = (tasks: PlanTaskBlock[]) =>
  tasks.flatMap((t) => (t.testFirst?.tests ?? []).map((x) => ({ task: t.task, ...x })));

/** A `## Skills by Group` mapping line: `- Group 2: ...`, `- Group 2 (Engine): ...` or `- TASK GROUP 2: ...`. */
export const SKILL_GROUP_LINE = /^- (?:TASK )?GROUP (\d+)\b[^:]*:\s*(.*)$/i;

/** Skills the workflow itself drives: planning, isolation, delegation and skill discovery (`.agents/skills.md` § Activation Rules). */
const WORKFLOW_SKILLS = new Set([
  "brainstorming",
  "writing-plans",
  "executing-plans",
  "using-git-worktrees",
  "finishing-a-development-branch",
  "dispatching-parallel-agents",
  "subagent-driven-development",
  "using-superpowers",
  "find-skills",
]);

/** Whether `rel` is a `.agents/skills/<name>/SKILL.md` path a code-writing agent may be given. */
export function isGivableSkillPath(rel: string): boolean {
  const m = /^\.agents\/skills\/(?!bkit-)(?!\.{1,2}\/)([A-Za-z0-9._-]+)\/SKILL\.md$/.exec(rel);
  return m !== null && !WORKFLOW_SKILLS.has(m[1]!);
}

/** Existing non-workflow skill files explicitly mapped to each task group; `warnings` collects mapping entries that yield nothing. */
export function parseGroupSkills(
  installLogText: string,
  top: string,
  warnings: string[] = [],
): Map<number, string[]> {
  const groups = new Map<number, string[]>();
  const section = installLogText.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
  for (const line of section.split("\n")) {
    const group = SKILL_GROUP_LINE.exec(line);
    if (!group) {
      const named = /^- .*\bgroup\s*(\d+)/i.exec(line);
      if (named) warnings.push(`group ${named[1]}: line is not in the "- Group N: ..." shape`);
      continue;
    }
    const skills = groups.get(Number(group[1])) ?? [];
    const before = skills.length;
    const remainder = group[2]!.trim();
    for (const rel of remainder.split(/[\s,`]+/)) {
      if (!isGivableSkillPath(rel)) continue;
      const file = path.join(top, rel);
      if (fs.existsSync(file) && fs.statSync(file).isFile() && !skills.includes(rel))
        skills.push(rel);
    }
    if (skills.length === before && !/^none\.?$/i.test(remainder))
      warnings.push(`group ${group[1]}: no valid SKILL.md path in "${remainder}"`);
    groups.set(Number(group[1]), skills);
  }
  return groups;
}

/** The linked `.md` files of `skill`'s SKILL.md whose real path stays inside that skill's folder. */
export function linkedSkillFiles(skill: string, top: string): string[] {
  const folder = path.dirname(skill);
  const file = path.join(top, skill);
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return [];
  const root = fs.realpathSync(path.join(top, folder));
  const text = fs.readFileSync(file, "utf-8");
  const found: string[] = [];
  for (const m of text.matchAll(/\]\(([^)\s#]+\.md)(?:#[^)\s]*)?\)/g)) {
    const target = m[1]!;
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("/")) continue;
    let real: string;
    try {
      real = fs.realpathSync(path.join(top, folder, target));
    } catch {
      continue;
    }
    if (!real.startsWith(root + path.sep) || !fs.statSync(real).isFile()) continue;
    const rel = path.posix.join(folder, path.relative(root, real).split(path.sep).join("/"));
    if (rel !== skill && !found.includes(rel)) found.push(rel);
  }
  return found;
}

export interface BriefInput {
  skills?: string[];
  /** Linked `.md` files each skill path allows, by skill path. */
  skillLinks?: Record<string, string[]>;
  skillsRecorded?: boolean;
  plan: string;
  /** The plan's path as given, named where left-out entries can be read. */
  planFile: string;
  group: PlanGroup;
  groups: PlanGroup[];
  isDone: (t: PlanTaskBlock) => boolean;
  /** The tests step's brief: the Derived Test Matrix rows for the group's tests replace the Reuse Inventory rows and Architecture entries. */
  testsOnly?: boolean;
  /** Tests-only: tasks not done yet that the tests step skips because they have no planned tests left to write. */
  skipped?: ReadonlySet<number>;
  /** Tests-only: the planned tests a test in their file already carries, with the line that test starts on. */
  existing?: ExistingTest[];
  /** Tests-only: the planned tests the group takes over from an earlier task, built in this run. */
  takenOver?: Takeover[];
  note?: string;
}

/** A planned test whose file already holds a test of that name, at `line` (1-based). */
export interface ExistingTest {
  task: number;
  test: string;
  name: string;
  line: number;
}

/**
 * The planned tests of `open` that already exist in the tree under `top`: the tests step
 * updates each one in place (adding expectations, never removing or loosening one) rather
 * than writing a second test of that name.
 */
export function existingPlannedTests(top: string, open: PlanTaskBlock[]): ExistingTest[] {
  const out: ExistingTest[] = [];
  for (const t of plannedTests(open)) {
    const abs = path.join(top, t.test);
    if (!fs.existsSync(abs)) continue;
    const span = testSpan(fs.readFileSync(abs, "utf-8"), t.name);
    if (span !== null) out.push({ task: t.task, test: t.test, name: t.name, line: span.start });
  }
  return out;
}

/**
 * The group's takeovers split by the run start: a taken-over test whose block the run-start
 * commit `runStart` already held stays in `existing` (add-only); every other one leaves
 * `existing` and is `takenOver`, which the tests step may rewrite. With no run start, no
 * takeover counts as pre-run.
 */
export function splitTakeovers(
  top: string,
  existing: ExistingTest[],
  takeovers: Takeover[],
  runStart: string | undefined,
): { existing: ExistingTest[]; takenOver: Takeover[] } {
  const atStart = (k: Takeover) => {
    if (runStart === undefined) return false;
    return testBlock(git(top, ["show", `${runStart}:${k.test}`]), k.name) !== null;
  };
  const takenOver = takeovers.filter((k) => !atStart(k));
  const moved = new Set(takenOver.map((k) => redKey(k.task, k.test, k.name)));
  return {
    existing: existing.filter((e) => !moved.has(redKey(e.task, e.test, e.name))),
    takenOver,
  };
}

/** The brief's text and its work section's size in bytes. */
export function briefText(o: BriefInput): { text: string; workBytes: number } {
  const lines = o.plan.split("\n");
  const title = lines.find((l) => /^#\s/.test(l))?.replace(/^#\s+/, "") ?? "Plan";
  const out = [
    `# Brief: group ${o.group.group} — ${o.group.title}${o.testsOnly ? " (tests)" : ""}`,
    "",
    `Plan: ${title}`,
    "",
  ];

  out.push("## Why and what", "");
  for (const name of BRIEF_SECTIONS) {
    const body = planSection(lines, name);
    if (body !== undefined && body !== "") out.push(`### ${name}`, "", body, "");
  }
  const sensitive = isBreakingChangesConfirmed(lines) ? sensitiveFileChanges(lines) : undefined;
  if (sensitive !== undefined) out.push("### Sensitive-file changes", "", sensitive, "");

  const isSkipped = (t: PlanTaskBlock) => !o.isDone(t) && (o.skipped?.has(t.task) ?? false);
  const taskState = (t: PlanTaskBlock) =>
    o.isDone(t) ? "done" : isSkipped(t) ? "no tests to write (code step still open)" : "open";

  out.push("## Where it fits", "");
  const nextGroup = o.groups.find(
    (g) => g.group > o.group.group && g.tasks.some((t) => !o.isDone(t)),
  );
  for (const g of o.groups) {
    const state = g.tasks.every(o.isDone)
      ? "done"
      : g === o.group
        ? "this group"
        : g === nextGroup
          ? "next"
          : g.group > o.group.group
            ? "later"
            : "open";
    out.push(`- Group ${g.group}: ${g.title} — ${state}`);
    for (const t of g.tasks) out.push(`  - TASK ${t.task}: ${t.title} — ${taskState(t)}`);
  }
  out.push("");

  if (o.skillsRecorded)
    out.push(
      "### Skills to read",
      "",
      ...(o.skills?.length
        ? o.skills.flatMap((s) => [
            `- \`${s}\``,
            ...(o.skillLinks?.[s] ?? []).map((l) => `  - \`${l}\``),
          ])
        : ["None."]),
      "",
    );

  const open = o.group.tasks.filter((t) => !o.isDone(t) && !isSkipped(t));
  const work = ["## The work", ""];
  for (const t of open) work.push(t.text.trim(), "");
  const deps = [...new Set(open.flatMap((t) => t.dependsOn))]
    .filter((n) => !open.some((t) => t.task === n))
    .sort((a, b) => a - b)
    .map((n) => o.groups.flatMap((g) => g.tasks).find((t) => t.task === n))
    .filter((t): t is PlanTaskBlock => t !== undefined);
  if (deps.length > 0) {
    work.push("### Earlier tasks this group depends on", "");
    for (const t of deps) {
      const files = [...new Set([...t.create, ...t.update, ...t.delete].map((r) => r.file))];
      const where = files.length > 0 ? ` — ${files.map((f) => `\`${f}\``).join(", ")}` : "";
      work.push(`- TASK ${t.task} (group ${t.group}, ${taskState(t)}): ${t.title}${where}`);
    }
    work.push("");
  }
  if (o.testsOnly) {
    work.push(...matrixRows(o.plan, open));
    const existing = (o.existing ?? []).filter((e) => open.some((t) => t.task === e.task));
    if (existing.length > 0) {
      work.push("### Planned tests that already exist", "");
      for (const e of existing)
        work.push(
          `- TASK ${e.task} ${codeSpan(e.test)} ${codeSpan(e.name)} — exists at \`${e.test}:${e.line}\`; update that test in place: add expectations, never remove or loosen one`,
        );
      work.push("");
    }
    const takenOver = (o.takenOver ?? []).filter((k) => open.some((t) => t.task === k.task));
    if (takenOver.length > 0) {
      work.push("### Planned tests taken over from earlier tasks", "");
      for (const k of takenOver)
        work.push(
          `- TASK ${k.task} ${codeSpan(k.test)} ${codeSpan(k.name)} — taken over from TASK ${k.from}; rewrite that test case so it fails until this task's code exists`,
        );
      work.push("");
    }
  } else {
    work.push(...planEntries(o.plan, lines, open, work, o.planFile));
  }
  out.push(...work);

  if (o.note !== undefined) out.push("## Deviations", "", o.note.trim(), "");
  return {
    text: out.join("\n"),
    workBytes: Buffer.byteLength(work.join("\n")),
  };
}

/** The Derived Test Matrix rows naming a TEST FIRST file of `open`, under the table's header. */
function matrixRows(plan: string, open: PlanTaskBlock[]): string[] {
  const matrix = derivedTestMatrix(plan);
  if (matrix === null) return [];
  const files = new Set(plannedTests(open).map((t) => path.posix.normalize(t.test)));
  const rows = matrix.rows.filter((r) =>
    r.cells.some((c) => rawSpans(c).some((s) => files.has(path.posix.normalize(s)))),
  );
  return rows.length === 0
    ? []
    : ["### Derived Test Matrix rows", "", ...matrix.head, ...rows.map((r) => r.line), ""];
}

/**
 * The Documentation Updates rows that name an open task (`Task 3`, `Tasks 3, 5`, `Tasks 1–6`),
 * or, for rows naming no task, whose cells name a file an open task lists, under the table's
 * header. No table or no match → none.
 */
function documentationRows(
  plan: string,
  open: PlanTaskBlock[],
): { head: string[]; rows: string[] } {
  const table = documentationUpdates(plan);
  if (table === null) return { head: [], rows: [] };
  const numbers = new Set(open.map((t) => t.task));
  const files = new Set(
    open.flatMap((t) =>
      [...t.create, ...t.read, ...t.update, ...t.delete].map((r) => path.posix.normalize(r.file)),
    ),
  );
  const names = (line: string) =>
    [...line.matchAll(/\bTasks?\s+(\d+(?:\s*(?:,\s*(?:and|&)|,|and|&|[–-])\s*\d+)*)/gi)].flatMap(
      (m) =>
        [...m[1]!.matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap((n) => {
          const from = Number(n[1]);
          const to = n[2] === undefined ? from : Number(n[2]);
          return Array.from(
            { length: Math.max(0, Math.min(to - from, 99)) + 1 },
            (_, i) => from + i,
          );
        }),
    );
  const rows = table.rows
    .filter((r) => {
      const named = names(r.line);
      if (named.length > 0) return named.some((n) => numbers.has(n));
      return r.cells.some((c) => rawSpans(c).some((f) => files.has(path.posix.normalize(f))));
    })
    .map((r) => r.line);
  return { head: table.head, rows };
}

/**
 * The Reuse Inventory rows, Architecture entries, and Documentation Updates rows for the
 * open tasks, each in plan order while the work section stays within BRIEF_WORK_WARN_BYTES;
 * the rest are counted in a closing line naming where to read them.
 */
function planEntries(
  plan: string,
  lines: string[],
  open: PlanTaskBlock[],
  work: string[],
  planFile: string,
): string[] {
  const files = new Set(
    open.flatMap((t) =>
      [...t.create, ...t.update, ...t.delete].map((r) => path.posix.normalize(r.file)),
    ),
  );
  const docs = documentationRows(plan, open);
  const inventory = inventoryRows(lines, files);
  const arch = architectureEntries(lines, files);
  const keptDocs: string[] = [];
  const keptRows: string[] = [];
  const keptArch: string[] = [];
  const render = (rowsLeft: number, archLeft: number, docsLeft: number) => {
    const part: string[] = [];
    if (keptDocs.length > 0)
      part.push("### Documentation Updates", "", ...docs.head, ...keptDocs, "");
    if (keptRows.length > 0)
      part.push("### Reuse Inventory rows", "", ...inventory.head, ...keptRows, "");
    if (keptArch.length > 0)
      part.push("### Architecture entries", "", ...keptArch.flatMap((e) => [e, ""]));
    if (docsLeft > 0)
      part.push(
        `Reuse Inventory rows left out: ${rowsLeft}; Architecture entries left out: ${archLeft}; Documentation Updates rows left out: ${docsLeft} — read them in ${planFile} § ${INVENTORY_SECTION}, § ${ARCHITECTURE_SECTION} and § ${DOCUMENTATION_SECTION}.`,
        "",
      );
    else if (rowsLeft + archLeft > 0)
      part.push(
        `Reuse Inventory rows left out: ${rowsLeft}; Architecture entries left out: ${archLeft} — read them in ${planFile} § ${INVENTORY_SECTION} and § ${ARCHITECTURE_SECTION}.`,
        "",
      );
    return part;
  };
  const fits = (rowsLeft: number, archLeft: number, docsLeft: number) =>
    Buffer.byteLength([...work, ...render(rowsLeft, archLeft, docsLeft)].join("\n")) <=
    BRIEF_WORK_WARN_BYTES;
  // The counts passed to `fits` are those not yet kept, an upper bound on the final ones.
  let rowsLeft = inventory.rows.length;
  let archLeft = arch.length;
  let docsLeft = docs.rows.length;
  for (const row of inventory.rows) {
    keptRows.push(row);
    if (fits(rowsLeft - 1, archLeft, docsLeft)) rowsLeft--;
    else keptRows.pop();
  }
  for (const entry of arch) {
    keptArch.push(entry);
    if (fits(rowsLeft, archLeft - 1, docsLeft)) archLeft--;
    else keptArch.pop();
  }
  for (const row of docs.rows) {
    keptDocs.push(row);
    if (fits(rowsLeft, archLeft, docsLeft - 1)) docsLeft--;
    else keptDocs.pop();
  }
  return render(rowsLeft, archLeft, docsLeft);
}

// ---------------------------------------------------------------------------
// Command
// ---------------------------------------------------------------------------

const RUN_BLOCK_FLAGS: FlagSpec[] = [
  { name: "idx", type: "string", required: true, help: "block ordinal from list-blocks" },
  {
    name: "script",
    type: "string",
    required: true,
    help: "file holding the block body as customised for this failure (run with bash)",
  },
  FID_FLAG,
  MONTH_FLAG,
  ...ATTEMPT_FLAGS,
  {
    name: "ci-selection-file",
    type: "string",
    help: "validated CI selection JSON; pin child evidence reads and require a matching complete CI receipt",
  },
];

const RUN_BLOCK_OUTPUT: Record<string, string> = {
  outcome:
    "checked (validated data written) | unchecked (selected CI evidence invalid) | self-skipped (skip line written) | silent (nothing) | not-run",
  artifact: "the artifact path, or null when nothing was written",
  skip: "the block's [context-fetch:<name>] stderr line, or null",
  clamp: "the payload's clamp record, or null",
  reason: "why the block was not run, or null",
};

export const contextCommand: CommandSpec = {
  noun: "context",
  summary:
    "Clamp context artifacts; scan ledgers; write the run's diff and a build group's brief; list, run and record consumer context-fetch blocks.",
  verbs: {
    clamp: {
      summary: "Clamp an artifact to a size profile in place (a backstop, not a routine cap).",
      use: "workflow",
      flags: [
        { name: "artifact", type: "string", required: true, help: "file to clamp" },
        { name: "profile", type: "string", required: true, help: CLAMP_PROFILES.join(" | ") },
        {
          name: "source",
          type: "string",
          help: "the exact command and inputs that produced the artifact (recorded with the time)",
        },
        ...LOG_FLAGS,
      ],
      output: RECORD_OUTPUT,
      exitCodes: {
        [EXIT_ARTIFACT]:
          "artifact missing, unreadable, or could not be replaced; or its original could not be kept",
      },
      run: (ctx) => {
        const artifact = String(ctx.flags.artifact);
        const keep: Provenance = {
          rawDir: rawDirFor(ctx.cwd, str(ctx.flags.fid)),
          source: str(ctx.flags.source),
        };
        const record = clampFile(
          path.resolve(ctx.cwd, artifact),
          String(ctx.flags.profile),
          artifact,
          keep,
        );
        warnNoRaw(ctx, record, keep);
        const log = logPath(ctx);
        if (log !== undefined) appendRecord(log, record);
        if (record.clamped)
          ctx.log(`${artifact}: kept ${record.keptLines} of ${record.origLines} lines`);
        ctx.emit({ ...record });
        return EXIT.OK;
      },
    },
    "clamp-log": {
      summary: "Read a step's clamp records (the status row's clamped array), or reset the log.",
      use: "workflow",
      flags: [
        ...LOG_FLAGS,
        { name: "reset", type: "boolean", help: "empty the log first (the step's first writer)" },
      ],
      output: { log: "the log path", records: "every clamp record in it ([] when none)" },
      run: (ctx) => {
        const log = logPath(ctx);
        if (log === undefined)
          throw new CommandError(EXIT.USAGE, "give --log, or --fid and --step");
        if (ctx.flags.reset === true) {
          fs.mkdirSync(path.dirname(log), { recursive: true });
          fs.writeFileSync(log, "");
        }
        ctx.emit({
          log,
          records: readRecords(log, (l) => ctx.log(`skipping a malformed record: ${l}`)),
        });
        return EXIT.OK;
      },
    },
    "ledger-scan": {
      summary:
        "Write the whole current rows matching query terms (not --brief, so downstream readers inspect full fields), strongest first, then clamp (ledger profile).",
      use: "workflow",
      flags: [
        { name: "terms", type: "string", required: true, help: "space-separated query terms" },
        {
          name: "source",
          type: "string",
          required: true,
          help: "ledger to scan, e.g. docs/deferrals.jsonl",
        },
        { name: "artifact", type: "string", required: true, help: "file to write" },
        {
          name: "status",
          type: "string",
          help: "only keys whose current row has this status (e.g. ACTIVE)",
        },
        {
          name: "plan",
          type: "string",
          help: "also list the open rows that name the issue of --fid or a file this plan's tasks change (needs --fid)",
        },
        ...LOG_FLAGS,
        {
          name: "reset-log",
          type: "boolean",
          help: "empty the clamp log first (the step's first writer)",
        },
      ],
      output: {
        total: "matching rows",
        kept: `rows written whole (at most ${SEARCH_KEEP})`,
        named: "rows listed because they name the plan's issue or files",
        clamp: "the clamp record",
      },
      textOmit: ["clamp"],
      exitCodes: { [EXIT_ARTIFACT]: "artifact could not be written or replaced" },
      run: (ctx) => {
        const fid = str(ctx.flags.fid);
        const planFlag = str(ctx.flags.plan);
        let plan: { fid: string; files: string[] } | undefined;
        if (planFlag !== undefined) {
          if (!fid) throw new CommandError(EXIT.USAGE, "--plan needs --fid");
          const read = readable(path.resolve(ctx.cwd, planFlag));
          if (!read.ok)
            throw new CommandError(EXIT.USAGE, `cannot read --plan ${planFlag}: ${read.problem}`);
          plan = { fid, files: changedFiles(read.buf.toString("utf-8")) };
        }
        const log = logPath(ctx);
        if (ctx.flags.resetLog === true) {
          if (log === undefined)
            throw new CommandError(EXIT.USAGE, "--reset-log needs --log, or --fid and --step");
          fs.mkdirSync(path.dirname(log), { recursive: true });
          fs.writeFileSync(log, "");
        }
        const sourceFlag = String(ctx.flags.source);
        const sourceFile = path.resolve(ctx.cwd, sourceFlag);
        const source = fs.existsSync(sourceFile) ? fs.readFileSync(sourceFile, "utf-8") : "";
        const terms = String(ctx.flags.terms);
        const status = str(ctx.flags.status);
        const scan = ledgerScan(source, terms, status);
        for (const d of scan.diagnostics) ctx.log(`${sourceFlag}: line ${d.line}: ${d.reason}`);
        const naming =
          plan === undefined
            ? []
            : rowsNamingPlan(
                queryLedger(source).rows.map((row): Record<string, unknown> => ({ ...row })),
                { ...plan, cwd: ctx.cwd },
              );
        const artifact = String(ctx.flags.artifact);
        const out = path.resolve(ctx.cwd, artifact);
        fs.mkdirSync(path.dirname(out), { recursive: true });
        const none = scan.total === 0 && naming.length === 0;
        fs.writeFileSync(out, none ? "None.\n" : scan.rows.map((row) => `${row}\n`).join(""));
        const keep: Provenance = {
          rawDir: rawDirFor(ctx.cwd, fid),
          source:
            `bkit context ledger-scan --source=${sourceFlag} --terms="${terms}"` +
            (status === undefined ? "" : ` --status=${status}`) +
            (plan === undefined ? "" : ` --plan=${planFlag} --fid=${plan.fid}`),
        };
        const clamp = clampFile(out, "ledger", artifact, keep);
        const kept = clamp.clamped ? clamp.keptLines : scan.rows.length;
        if (kept < scan.total) fs.appendFileSync(out, cutNotice(kept, scan.total));
        // A row the cut dropped from the whole rows can still be listed.
        const whole = new Set(scan.rows.slice(0, kept));
        const unwritten = naming.filter((row) => !whole.has(JSON.stringify(row)));
        const list = unwritten.length === 0 ? null : namedList(unwritten, sourceFlag);
        if (list !== null) fs.appendFileSync(out, list.content);
        const named = list?.listed ?? 0;
        warnNoRaw(ctx, clamp, keep);
        if (log !== undefined) appendRecord(log, clamp);
        ctx.log(`${artifact}: ${scan.total} matching row(s), ${kept} kept, ${named} named`);
        ctx.emit({ total: scan.total, kept, named, clamp });
        return EXIT.OK;
      },
    },
    diff: {
      summary:
        "Write the run's diff ({base}...HEAD, docs/plans/** excluded) as one artifact — whole, or a per-file budget past the guard — and print its numbers.",
      use: "workflow",
      flags: [
        { name: "artifact", type: "string", required: true, help: "file to write" },
        {
          name: "base",
          type: "string",
          help: "merge base or a group's start commit (default: the feature base, where the branch's own work starts)",
        },
        ...LOG_FLAGS,
        {
          name: "reset-log",
          type: "boolean",
          help: "empty the clamp log first (the step's first writer)",
        },
      ],
      output: {
        artifact: "the artifact path as given",
        base: "the base used",
        range: "the range diffed ({base}...HEAD)",
        filesChanged: "files in the diff (--numstat, same excludes)",
        linesAdded: "lines added",
        linesDeleted: "lines deleted",
        linesChanged: "linesAdded + linesDeleted",
        diffLines: "lines in the whole diff",
        partial: `true when the diff exceeded ${DIFF_GUARD.fullLines} lines and the per-file budget (${DIFF_GUARD.topFiles} files, ${DIFF_GUARD.perFileLines} lines each, ${DIFF_GUARD.totalLines} in all) was written instead`,
        omitted:
          "files whose diff is not in the artifact whole (not shown, or cut); [] unless partial — the artifact's second line lists them too",
        clamp:
          "the clamp record (clamped = partial; raw = the whole diff in the outbox when partial)",
      },
      textOmit: ["clamp"],
      exitCodes: {
        [EXIT_BASE]: "--base does not name a commit",
        [EXIT_ARTIFACT]: "the artifact could not be written",
      },
      run: (ctx) => {
        const explicitBase = str(ctx.flags.base);
        const fallback = explicitBase === undefined ? defaultRange(ctx.cwd, ctx.log) : null;
        const base = explicitBase ?? fallback!.base;
        if (git(ctx.cwd, ["rev-parse", "-q", "--verify", `${base}^{commit}`]) === null) {
          throw new CommandError(
            EXIT_BASE,
            `--base ${base} does not name a commit (fetch origin, or pass the group's start sha)`,
          );
        }
        const artifact = String(ctx.flags.artifact);
        const log = logPath(ctx);
        if (ctx.flags.resetLog === true) {
          if (log === undefined)
            throw new CommandError(EXIT.USAGE, "--reset-log needs --log, or --fid and --step");
          fs.mkdirSync(path.dirname(log), { recursive: true });
          fs.writeFileSync(log, "");
        }
        const written = tryWriteDiffArtifact(
          ctx.cwd,
          path.resolve(ctx.cwd, artifact),
          artifact,
          fallback?.range ?? `${base}...HEAD`,
          DIFF_GUARD,
          { rawDir: rawDirFor(ctx.cwd, str(ctx.flags.fid)) },
        );
        if (!written.ok) throw new CommandError(EXIT_ARTIFACT, `${artifact}: ${written.error}`);
        const result = written.result;
        if (log !== undefined) appendRecord(log, result.record);
        if (result.partial) {
          ctx.log(
            `${artifact}: ${result.diffLines} diff lines, over the ${DIFF_GUARD.fullLines}-line guard — per-file budget written (${PARTIAL_MARK})`,
          );
        }
        ctx.emit({
          artifact,
          base,
          range: result.range,
          ...result.stat,
          diffLines: result.diffLines,
          partial: result.partial,
          omitted: result.omitted,
          clamp: result.record,
        });
        return EXIT.OK;
      },
    },
    brief: {
      summary:
        "Write one group's brief (why and what, where it fits, its open task blocks, the earlier tasks they depend on, the Reuse Inventory rows and Architecture entries for their files, deviations) as build-brief-{group}-{n}.md, and print only its path and sizes; --tests-only writes the tests step's brief as build-brief-tests-{group}-{n}.md, with the Derived Test Matrix rows for the group's tests in place of the inventory and architecture entries, and the tests the group takes over from earlier tasks under their own section.",
      use: "workflow",
      flags: [
        { name: "plan", type: "string", required: true, help: "the plan file" },
        { name: "group", type: "string", help: "the group to brief" },
        {
          name: "next",
          type: "boolean",
          help: "brief the first group with an open task (none open → nothing written, group null)",
        },
        {
          name: "dir",
          type: "string",
          required: true,
          help: "the run's logs folder: the brief is written there, and its build-plan-tasks-*-log.md DONE lines mark tasks done",
        },
        {
          name: "tests-only",
          type: "boolean",
          help: "the tests step's brief: build-brief-tests-{group}-{n}.md (a group with no planned test writes nothing, tests 0)",
        },
        {
          ...FILE_FLAG,
          required: false,
          help: "with --tests-only: the run's status.jsonl; a planned test a build-tests-red row of the group already proved red is left out, and a task with no test left is not briefed",
        },
        {
          name: "note-file",
          type: "string",
          help: "text for the Deviations section (left out when not given)",
        },
      ],
      output: {
        artifact: "the brief's path (null when --next finds no open group)",
        skills: "existing SKILL.md paths mapped to this group by build-install-skills.md",
        bytes: "the brief's size in bytes",
        group: "the group briefed (null when --next finds no open group)",
        tasks: "the open task numbers the brief carries",
        tests: "the TEST FIRST tests of those tasks (0 when --next finds no open group)",
        workBytes: "the work section's size in bytes (0 when --next finds no open group)",
        workCap: `the work section's cap in bytes (${BRIEF_WORK_WARN_BYTES}): Reuse Inventory rows and Architecture entries past it are left out and counted; task blocks over it warn on stderr`,
      },
      exitCodes: {
        [EXIT_ARTIFACT]: "the plan or note file is missing, or the plan's blocks do not parse",
      },
      run: (ctx) => {
        const groupFlag = positiveInt(ctx.flags.group, "group");
        if ((groupFlag === undefined) === (ctx.flags.next !== true))
          throw new CommandError(EXIT.USAGE, "give exactly one of --group=N and --next");
        const planFile = path.resolve(ctx.cwd, String(ctx.flags.plan));
        if (!fs.existsSync(planFile))
          throw new CommandError(EXIT_ARTIFACT, `${String(ctx.flags.plan)} does not exist`);
        const plan = fs.readFileSync(planFile, "utf-8");
        const blocks = parsePlanBlocks(plan);
        if (blocks.errors.length > 0) {
          const e = blocks.errors[0]!;
          throw new CommandError(
            EXIT_ARTIFACT,
            `${String(ctx.flags.plan)}:${e.line}: ${e.message} — run \`bkit tests plan-check\``,
          );
        }
        const dir = path.resolve(ctx.cwd, String(ctx.flags.dir));
        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
        const installFile = path.join(dir, "build-install-skills.md");
        const skillsRecorded = fs.existsSync(installFile);
        const mappingWarnings: string[] = [];
        const groupSkills = parseGroupSkills(
          skillsRecorded ? fs.readFileSync(installFile, "utf-8") : "",
          top,
          mappingWarnings,
        );
        for (const w of mappingWarnings) ctx.log(`WARNING ${installFile}: ${w}`);
        if (skillsRecorded && groupSkills.size === 0)
          ctx.log(
            `WARNING ${installFile}: no parseable "- Group N: ..." line under ## Skills by Group — briefs give no skills to read`,
          );
        const done = loggedDone(dir);
        const isDone = (t: PlanTaskBlock) => t.done || done.has(t.task);
        const group =
          groupFlag === undefined
            ? blocks.groups.find((g) => g.tasks.some((t) => !isDone(t)))
            : blocks.groups.find((g) => g.group === groupFlag);
        if (group === undefined && groupFlag !== undefined)
          throw new CommandError(EXIT.USAGE, `the plan has no group ${groupFlag}`);
        if (group === undefined) {
          ctx.emit({
            artifact: null,
            bytes: 0,
            group: null,
            skills: [],
            tasks: [],
            tests: 0,
            workBytes: 0,
            workCap: BRIEF_WORK_WARN_BYTES,
          });
          return EXIT.OK;
        }
        const testsOnly = ctx.flags.testsOnly === true;
        const statusArg = str(ctx.flags.file);
        const proven =
          testsOnly && statusArg !== undefined
            ? redEntries(path.resolve(ctx.cwd, statusArg), "build", group.group)
            : new Map<string, never>();
        const left = (t: PlanTaskBlock) =>
          plannedTests([t]).filter((x) => {
            const red = proven.get(redKey(x.task, x.test, x.name));
            return red === undefined || !RED_PROVEN.has(red.state);
          });
        const open = group.tasks.filter((t) => !isDone(t) && (!testsOnly || left(t).length > 0));
        const skipped = testsOnly
          ? new Set(
              group.tasks.filter((t) => !isDone(t) && left(t).length === 0).map((t) => t.task),
            )
          : undefined;
        const tests = testsOnly ? open.flatMap(left).length : plannedTests(open).length;
        if (testsOnly && tests === 0) {
          ctx.emit({
            artifact: null,
            bytes: 0,
            group: group.group,
            skills: groupSkills.get(group.group) ?? [],
            tasks: open.map((t) => t.task),
            tests,
            workBytes: 0,
            workCap: BRIEF_WORK_WARN_BYTES,
          });
          return EXIT.OK;
        }
        const noteFlag = str(ctx.flags.noteFile);
        const noteFile = noteFlag === undefined ? undefined : path.resolve(ctx.cwd, noteFlag);
        if (noteFile !== undefined && !fs.existsSync(noteFile))
          throw new CommandError(EXIT_ARTIFACT, `${noteFlag} does not exist`);
        const runStart =
          statusArg === undefined
            ? undefined
            : activeRunStart(path.resolve(ctx.cwd, statusArg), "build")?.parentSha;
        const split = testsOnly
          ? splitTakeovers(
              top,
              existingPlannedTests(top, open),
              planTakeovers(plan).filter((k) => open.some((t) => t.task === k.task)),
              typeof runStart === "string" ? runStart : undefined,
            )
          : undefined;
        const { text, workBytes } = briefText({
          plan,
          planFile: String(ctx.flags.plan),
          group,
          groups: blocks.groups,
          isDone,
          testsOnly,
          skills: groupSkills.get(group.group) ?? [],
          skillLinks: Object.fromEntries(
            (groupSkills.get(group.group) ?? []).map((k) => [k, linkedSkillFiles(k, top)]),
          ),
          skillsRecorded,
          skipped,
          existing: split?.existing,
          takenOver: split?.takenOver,
          note: noteFile === undefined ? undefined : fs.readFileSync(noteFile, "utf-8"),
        });
        const out = nextBriefPath(dir, group.group, testsOnly ? "build-brief-tests" : undefined);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(out, text);
        if (workBytes > BRIEF_WORK_WARN_BYTES) {
          ctx.log(
            `${out}: the work section is ${humanBytes(workBytes)}, over ${humanBytes(BRIEF_WORK_WARN_BYTES)} — the group may not fit one fresh context`,
          );
        }
        const artifact = path.isAbsolute(String(ctx.flags.dir)) ? out : path.relative(ctx.cwd, out);
        ctx.emit({
          artifact,
          bytes: Buffer.byteLength(text),
          group: group.group,
          skills: groupSkills.get(group.group) ?? [],
          tasks: open.map((t) => t.task),
          tests,
          workBytes,
          workCap: BRIEF_WORK_WARN_BYTES,
        });
        return EXIT.OK;
      },
    },
    "list-blocks": {
      summary: "Enumerate the consumer's context-fetch blocks and narrate coverage per context.",
      use: "by-hand",
      flags: [],
      output: {
        blocks: "[{idx, context, name, known, prefix, suffix, body}] in file order",
        coverage: "blocks per context (runtime, ci, diff, e2e, web)",
        contextsConfigured: "contexts with at least one block, in narration order",
        provision: "bash body of each context-fetch:provision block below bkit:end, in file order",
      },
      run: (ctx) => {
        const blocks = fetchBlocks(consumerSection(readContextMd(ctx) ?? ""));
        const coverage = Object.fromEntries(
          CONTEXT_FETCH_CONTEXTS.map((c) => [c, blocks.filter((b) => b.context === c).length]),
        );
        if (blocks.length === 0) {
          ctx.log(
            "context-fetch: NO BLOCKS CONFIGURED (.agents/context.md has none enabled) — CI, e2e and runtime evidence are ALL unfetched this attempt; their absence is UNCHECKED, not confirmed clean",
          );
        }
        for (const c of CONTEXT_FETCH_CONTEXTS) {
          ctx.log(
            coverage[c]
              ? `context-fetch context=${c} CONFIGURED (${coverage[c]} block(s))`
              : `context-fetch context=${c} NOT CONFIGURED — that evidence is UNCHECKED this attempt, NOT confirmed clean`,
          );
        }
        for (const b of blocks.filter((x) => !x.known)) {
          ctx.log(
            `context-fetch: UNKNOWN context='${b.context}' (block '${b.name || "unnamed"}') — NOT RUN; fix the context= attribute in .agents/context.md`,
          );
        }
        ctx.emit({
          blocks,
          coverage,
          contextsConfigured: CONTEXT_FETCH_CONTEXTS.filter((c) => coverage[c]! > 0),
          provision: extractContextFetchProvisionRecipes(ctx.cwd),
        });
        return EXIT.OK;
      },
    },
    provision: {
      summary:
        "Run each context-fetch:provision recipe below bkit:end on its own and list the failed ones in .bkit/.unavailable.",
      use: "by-hand",
      flags: [],
      output: {
        recipes: "recipes run",
        unavailable: "[{name, reason}] for each failed recipe, in file order",
        file: "the failure list's path from the repo root; null when none failed",
      },
      run: (ctx) => runProvision(ctx),
    },
    "run-block": {
      summary:
        "Run one customised block; write its output fenced (clamped first), its skip line, or nothing.",
      use: "workflow",
      flags: RUN_BLOCK_FLAGS,
      output: RUN_BLOCK_OUTPUT,
      textOmit: ["clamp"],
      exitCodes: {
        [EXIT_ARTIFACT]: "the payload could not be clamped or written",
        [EXIT_NO_STATUS]: "--file: status.jsonl missing, unreadable, or not valid NDJSON",
      },
      run: (ctx) => runBlock(ctx),
    },
    fetch: {
      summary:
        "run-block, with a JSON array of flat objects written as a markdown table; the raw output stays in the outbox.",
      use: "workflow",
      flags: [
        ...RUN_BLOCK_FLAGS,
        {
          name: "render",
          type: "string",
          help: "table (default): a JSON array of flat objects becomes a markdown table when it reads back unchanged, else the output is written as printed; raw: as printed",
        },
      ],
      output: {
        ...RUN_BLOCK_OUTPUT,
        render: "table | raw: how the output was written; null when nothing was written",
      },
      textOmit: ["clamp"],
      exitCodes: {
        [EXIT_ARTIFACT]: "the payload could not be clamped or written",
        [EXIT_NO_STATUS]: "--file: status.jsonl missing, unreadable, or not valid NDJSON",
      },
      run: (ctx) => {
        const render = str(ctx.flags.render) ?? "table";
        if (!(RENDERS as readonly string[]).includes(render))
          throw new CommandError(EXIT.USAGE, `--render must be ${RENDERS.join("|")}`);
        return runBlock(ctx, render as Render);
      },
    },
    finalise: {
      summary:
        "The context-fetch status row's fields: verdict, artifacts, contexts configured, clamped; --record writes and commits the row and prints the step comment.",
      use: "workflow",
      flags: [
        FID_FLAG,
        MONTH_FLAG,
        ...ATTEMPT_FLAGS,
        {
          name: "record",
          type: "boolean",
          help: "write the context-fetch step-done row to --file and commit it (needs --message)",
        },
        { name: "message", type: "string", help: "--record: the commit message" },
        { name: "number", type: "string", help: "step number: print the step's tracker comment" },
        { name: "title", type: "string", help: "step title for the comment heading" },
        { name: "link-ref", type: "string", help: "link the artifacts at this ref in the comment" },
        {
          name: "owner-repo",
          type: "string",
          help: "owner/repo for the links (default: the origin remote)",
        },
      ],
      output: {
        verdict: "PASS when any non-empty context-*-{attempt}.md exists, else FAIL",
        artifacts: "those artifacts, relative to the working directory",
        contextsConfigured: "contexts with at least one block",
        clamped: "this attempt's clamp records",
        clampSummary:
          "those records totalled per context: artifacts written, lines and bytes fetched -> kept, and how many were written as a table vs raw",
        row: "--record: the step-done row written, else null",
        commit: "--record: the new commit's sha, else null",
        progressLine:
          "--record: the exact chat progress line after a successful numbered completion",
        comment:
          "the step comment (with --number): verdict, contexts, artifact links, a NOT CONFIGURED line per context with no block; else null",
        commentFile: COMMENT_FILE_OUTPUT,
      },
      exitCodes: {
        [EXIT_NO_STATUS]: "--file: status.jsonl missing, unreadable, or not valid NDJSON",
        [EXIT_COMMIT]:
          "--record: nothing written, nothing committed: the commit failed and the row was rolled back",
      },
      run: (ctx) => {
        const attempt = debugAttempt(ctx);
        const fid = String(ctx.flags.fid);
        const dir = logDir(String(ctx.flags.month), fid);
        const abs = path.resolve(ctx.cwd, dir);
        const name = new RegExp(`^context-.*-${attempt}\\.md$`);
        const artifacts = (fs.existsSync(abs) ? fs.readdirSync(abs) : [])
          .filter((f) => name.test(f))
          .sort()
          .map((f) => path.join(dir, f))
          .filter((f) => {
            const st = fs.statSync(path.resolve(ctx.cwd, f));
            return st.isFile() && st.size > 0;
          });
        const blocks = fetchBlocks(consumerSection(readContextMd(ctx) ?? ""));
        const contextsConfigured = CONTEXT_FETCH_CONTEXTS.filter((c) =>
          blocks.some((b) => b.context === c),
        );
        const clamped = readRecords(clampLogPath(ctx.cwd, fid, "context-fetch", attempt), (l) =>
          ctx.log(`skipping a malformed clamp record: ${l}`),
        );
        const clampSummary = summariseRecords(clamped);
        const verdict = artifacts.length > 0 ? "PASS" : "FAIL";
        let written: ReturnType<typeof writeStepRow> = {
          row: {},
          commit: null,
          code: EXIT.OK,
        };
        const record = ctx.flags.record === true;
        if (record) {
          const file = str(ctx.flags.file);
          if (file === undefined) throw new CommandError(EXIT.USAGE, "--record needs --file");
          const active = lastRun(readRuns(path.resolve(ctx.cwd, file)), "debug");
          written = writeStepRow(
            ctx.cwd,
            {
              file: path.resolve(ctx.cwd, file),
              workflow: "debug",
              step: "context-fetch",
              verdict,
              attempt,
              artifacts,
              extras: {
                contextsConfigured,
                clamped,
                clampSummary,
                ...(active &&
                validateCiSelection(active.ciSelection) &&
                active.ciSelection.mode === "ci"
                  ? { ciGeneration: active.ciGeneration }
                  : {}),
              },
              commit: "auto",
              message: str(ctx.flags.message),
            },
            ctx.log,
          );
        }
        let comment: string | null = null;
        const number = str(ctx.flags.number);
        if (number !== undefined) {
          const linkRef = str(ctx.flags.linkRef);
          comment = buildComment(ctx.cwd, {
            stepNumber: number,
            stepTitle: str(ctx.flags.title) ?? "Fetch Context",
            fields: [
              ["Verdict", verdict],
              ["Contexts", JSON.stringify(contextsConfigured)],
            ],
            ownerRepo:
              linkRef === undefined
                ? undefined
                : (str(ctx.flags.ownerRepo) ?? resolveRepoSlug(ctx.cwd)),
            artifacts: linkRef === undefined ? [] : artifacts,
            ref: linkRef,
            lines: CONTEXT_FETCH_CONTEXTS.filter((c) => !contextsConfigured.includes(c)).map(
              (c) => `context=${c} NOT CONFIGURED — that evidence was not checked this attempt`,
            ),
          });
        }
        ctx.emit({
          verdict,
          artifacts,
          contextsConfigured,
          clamped,
          clampSummary,
          row: record ? written.row : null,
          commit: written.commit,
          ...(written.progressLine === undefined ? {} : { progressLine: written.progressLine }),
          comment,
          commentFile: commentFileOf(ctx.cwd, comment, ctx),
        });
        return written.code;
      },
    },
  },
};

/** A block's output as a checked markdown table, or why it stays as printed. */
function tableOf(stdout: Buffer): { text: string } | { reason: string } {
  const parsed = parseJson(stdout.toString("utf-8"));
  if (!parsed.ok) return { reason: "not JSON" };
  const table = checkedTable(parsed.value);
  return table.ok ? { text: table.text } : { reason: table.reason };
}

/** Selected CI evidence is usable only with one complete receipt and actual logs. */
function ciEvidenceProblem(
  stdout: Buffer,
  selection: Extract<CiSelection, { mode: "ci" }>,
): string | null {
  const lines = stdout.toString("utf-8").split("\n");
  const receipts = lines.filter((line) => line.startsWith("bkit-ci-evidence: "));
  if (receipts.length !== 1) return "selected CI evidence needs exactly one identity receipt";
  const parsed = parseJson(receipts[0]!.slice("bkit-ci-evidence: ".length));
  if (
    !parsed.ok ||
    parsed.value === null ||
    typeof parsed.value !== "object" ||
    Array.isArray(parsed.value)
  )
    return "selected CI evidence receipt is malformed";
  const receipt = parsed.value as Record<string, unknown>;
  for (const field of [
    "provider",
    "repo",
    "runId",
    "runAttempt",
    "headSha",
    "workflowId",
  ] as const) {
    if (receipt[field] !== selection[field]) return `selected CI evidence ${field} does not match`;
  }
  if (receipt.complete !== true) return "selected CI evidence is incomplete";
  const logs = lines
    .filter((line) => !line.startsWith("bkit-ci-evidence: "))
    .join("\n")
    .trim();
  if (logs === "") return "selected CI evidence contains no logs";
  if (/\[context-fetch:[^\n]*skipped|===== TRUNCATED:/i.test(logs))
    return "selected CI evidence is skipped or partial";
  return null;
}

/**
 * Run consumer block `--idx` and write what it printed, fenced and clamped. With `render`
 * (`context fetch`), a JSON array of flat objects is written as a table instead; the
 * output as printed goes to the outbox first, and the record says which was written.
 */
function runBlock(ctx: RunContext, render?: Render): number {
  const shape = (out: Record<string, unknown>, written: Render | null) =>
    render === undefined ? out : { ...out, render: written };
  const idx = positiveInt(ctx.flags.idx, "idx")!;
  const attempt = debugAttempt(ctx);
  const fid = String(ctx.flags.fid);
  const script = path.resolve(ctx.cwd, String(ctx.flags.script));
  if (!fs.existsSync(script))
    throw new CommandError(EXIT.USAGE, `--script ${script} does not exist`);
  const block = fetchBlocks(consumerSection(readContextMd(ctx) ?? "")).find((b) => b.idx === idx);
  const notRun = (reason: string) => {
    ctx.log(`context-fetch: ${reason} — NOT RUN`);
    ctx.emit(shape({ outcome: "not-run", artifact: null, skip: null, clamp: null, reason }, null));
    return EXIT.OK;
  };
  if (!block) return notRun(`no block ${idx} after <!-- bkit:end -->`);
  const label = block.name || "unnamed";
  if (!block.known) {
    return notRun(
      `UNKNOWN context='${block.context}' (block '${label}'); fix the context= attribute in .agents/context.md`,
    );
  }
  if (block.body === "")
    return notRun(`block ${idx} (context=${block.context} name=${label}) has no fenced body`);

  const repoRoot = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
  const fetchedAt = utcNow();
  const selectionFile = str(ctx.flags.ciSelectionFile);
  let selection: CiSelection | undefined;
  if (selectionFile !== undefined) {
    const file = path.resolve(ctx.cwd, selectionFile);
    if (!fs.existsSync(file))
      throw new CommandError(EXIT.USAGE, `--ci-selection-file ${selectionFile} does not exist`);
    const parsed = parseJson(fs.readFileSync(file, "utf-8"));
    if (!parsed.ok || !validateCiSelection(parsed.value))
      throw new CommandError(
        EXIT.USAGE,
        "--ci-selection-file must contain a validated CI or local selection",
      );
    selection = parsed.value;
  }
  const childEnv: NodeJS.ProcessEnv = { ...process.env };
  for (const key of ["BKIT_CI_RUN_ID", "BKIT_CI_RUN_ATTEMPT", "BKIT_CI_REPO", "BKIT_CI_HEAD_SHA"])
    delete childEnv[key];
  if (selection?.mode === "ci")
    Object.assign(childEnv, {
      BKIT_CI_RUN_ID: selection.runId,
      BKIT_CI_RUN_ATTEMPT: String(selection.runAttempt),
      BKIT_CI_REPO: selection.repo,
      BKIT_CI_HEAD_SHA: selection.headSha,
    });
  // The inline block ran inside the step's shell, so these were in scope for it.
  const res = spawnSync("bash", [script], {
    cwd: ctx.cwd,
    env: {
      ...childEnv,
      REPO_ROOT: repoRoot,
      CONTEXT: block.context,
      NAME: block.name,
      IDX: String(idx),
      DEBUG_ATTEMPT: String(attempt),
    },
    maxBuffer: 1 << 29,
  });
  const stdout = res.stdout ?? Buffer.alloc(0);
  const skip = (res.stderr ?? Buffer.alloc(0))
    .toString("utf-8")
    .split("\n")
    .find((l) => l.startsWith("[context-fetch:"));
  const artifact = path.join(
    logDir(String(ctx.flags.month), fid),
    `${block.prefix}-${block.suffix}${attempt}.md`,
  );
  const out = path.resolve(ctx.cwd, artifact);
  const shown = `context-fetch context=${block.context} name=${block.name || "default"}`;
  const evidenceProblem =
    selection?.mode === "ci" && block.context === "ci"
      ? res.status !== 0 || skip !== undefined
        ? "selected CI evidence command failed or self-skipped"
        : ciEvidenceProblem(stdout, selection)
      : null;

  if (stdout.some((b) => b !== 0x0a && b !== 0)) {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const keep: Provenance = {
      rawDir: rawDirFor(ctx.cwd, fid),
      source: fs.readFileSync(script, "utf-8"),
      fetchedAt,
    };
    const printed = asCaptured(stdout);
    let payload = printed;
    let written: Render | null = null;
    if (render !== undefined) {
      const table = render === "table" ? tableOf(stdout) : null;
      if (table !== null && "text" in table) {
        // The table replaces the printed output: keep that output whole first.
        if (keep.rawDir !== null) keep.original = keepRaw(out, keep.rawDir, stdout);
        payload = Buffer.from(`${table.text}\n`);
        written = "table";
      } else {
        if (table !== null) ctx.log(`render: raw (${table.reason})`);
        written = "raw";
      }
    }
    fs.writeFileSync(out, payload);
    let clamp = clampFile(out, contextProfile(block.context), artifact, keep);
    warnNoRaw(ctx, clamp, keep);
    if (written !== null) {
      const raw = clamp.raw ?? (keep.original ? outboxRel(path.dirname(out), keep.original) : null);
      clamp = { ...clamp, raw, render: written };
    }
    // Fetched is what the block printed; the table is only what the artifact keeps.
    if (written === "table") {
      clamp = { ...clamp, origLines: records(printed).length, origBytes: printed.length };
    }
    appendRecord(clampLogPath(ctx.cwd, fid, "context-fetch", attempt), clamp);
    fs.writeFileSync(out, fenced(fs.readFileSync(out)));
    ctx.log(
      evidenceProblem === null
        ? `${shown} CHECKED — data returned`
        : `${shown} UNCHECKED — ${evidenceProblem}`,
    );
    ctx.emit(
      shape(
        {
          outcome: evidenceProblem === null ? "checked" : "unchecked",
          artifact,
          skip: skip ?? null,
          clamp,
          reason: evidenceProblem,
        },
        written,
      ),
    );
    return EXIT.OK;
  }
  if (skip !== undefined) {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, `${skip}\n`);
    ctx.log(
      `${shown} SELF-SKIPPED (${skip}) — NOT CHECKED; this is NOT evidence that this source was clean (Trusted egress may also silently block the host — see .agents/context.md § Allowed domains)`,
    );
    ctx.emit(shape({ outcome: "self-skipped", artifact, skip, clamp: null, reason: null }, null));
    return EXIT.OK;
  }
  ctx.log(
    `${shown} produced neither data nor a skip breadcrumb — NOT CHECKED (unexpected silent exit; treat as unavailable, never as clean)`,
  );
  ctx.emit(
    shape({ outcome: "silent", artifact: null, skip: null, clamp: null, reason: null }, null),
  );
  return EXIT.OK;
}

/**
 * Run the consumer's provision recipes through the same region the cloud setup scripts
 * inline, with `REPO_ROOT` set so the region rewrites the failure list there. Recipe
 * output goes to stderr; stdout carries only this command's report. Never fails on a
 * recipe: a failure is reported, not raised.
 */
function runProvision(ctx: RunContext): number {
  const repoRoot = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
  const file = path.join(repoRoot, UNAVAILABLE_RELPATH);
  const region = renderCloudContextFetchProvision(ctx.cwd);
  const recipes = region === "" ? 0 : (region.match(/^bkit_provision '/gm) ?? []).length;
  if (region === "") {
    fs.rmSync(file, { force: true });
  } else {
    const res = spawnSync("bash", ["-c", `set -uo pipefail\n${region}`], {
      cwd: ctx.cwd,
      env: { ...process.env, REPO_ROOT: repoRoot },
      stdio: ["ignore", 2, 2],
    });
    if (res.error) throw new CommandError(EXIT.USAGE, `bash did not run: ${res.error.message}`);
  }
  const unavailable = fs.existsSync(file)
    ? fs
        .readFileSync(file, "utf-8")
        .split("\n")
        .filter((l) => l !== "")
        .map((l) => {
          const at = l.indexOf(": ");
          return at === -1
            ? { name: l, reason: "" }
            : { name: l.slice(0, at), reason: l.slice(at + 2) };
        })
    : [];
  ctx.emit({
    recipes,
    unavailable,
    file: unavailable.length === 0 ? null : UNAVAILABLE_RELPATH,
  });
  return EXIT.OK;
}
