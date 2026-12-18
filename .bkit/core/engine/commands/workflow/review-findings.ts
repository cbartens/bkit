import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";

import type { StatusRow } from "../../ledgers/status.js";
import { CommandError, git } from "../lib.js";
import {
  ANY_SPAN,
  nextFence,
  parsePlanBlocks,
  TASK_HEAD,
  type PlanTaskBlock,
} from "./plan-blocks.js";

/** Exit code: a report is not in task-block form or carries an invalid field value. */
export const EXIT_OLD_FORMAT = 22;

export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
export const SEVERITY_ORDER: readonly Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
export type SectionSeverity = "CRITICAL" | "OPTIONAL";
export type ReviewSeverity = Severity | "OPTIONAL";
export const REVIEW_SEVERITY_ORDER: readonly ReviewSeverity[] = [
  "CRITICAL",
  "HIGH",
  "MEDIUM",
  "LOW",
  "OPTIONAL",
];

/** A finding's `**Goal:**` mark: inside the plan's goal, outside it, or a security finding whose attacker the plan does not name. */
export type GoalMark = "in" | "out" | "unnamed-attacker";
const GOAL_MARKS: readonly string[] = ["in", "out", "unnamed-attacker"];

export type Confidence = "proven" | "likely" | "possible";
export const CONFIDENCE_ORDER: readonly Confidence[] = ["proven", "likely", "possible"];

export type FindingStatus = "open" | "needs-validation" | "confirmed" | "rejected" | "accepted";
export type CheckResult = "confirmed" | "rejected" | "unsettled";
export type CheckBasis = "ran" | "read";
export type StatusBasis = "check" | "red-test" | "owner";
export type FindingMatch = "cited" | "key" | "text" | "new";
export type ReviewVerdict = "PASS" | "CONCERNS" | "FAIL";

export interface Finding {
  id?: string;
  key?: string;
  severity: Severity;
  /** The reviewer's goal mark; absent when not given. */
  goal?: GoalMark;
  /** `mechanical` | `architectural`, as the reviewer wrote it; absent when not given. */
  cls?: string;
  fixable: boolean;
  /** Repo-relative path and first line number: `src/a.ts:10`. */
  location: string;
  title: string;
  doneWhen: string;
  /** The TEST FIRST entries as written, one per planned test. */
  tests: string[];
  confidence: Confidence;
  confidenceMarked: boolean;
  evidence?: string;
  prior?: string;
}

export interface SectionFinding {
  id?: string;
  key?: string;
  severity: SectionSeverity;
  location: string;
  title: string;
  confidence: Confidence;
  confidenceMarked: boolean;
  evidence?: string;
  prior?: string;
}

/** One `challengeFindings` or `reviewFindings` entry of a review `step-done` row. */
export interface SnapshotFinding {
  id: string;
  key: string;
  severity: ReviewSeverity;
  location: string;
  title: string;
  goal?: "in" | "out";
  confidence: Confidence;
  confidenceMarked: boolean;
  prior?: string;
  match?: FindingMatch;
}

export interface FindingCheckRow extends StatusRow {
  type: "finding-check";
  workflow: string;
  at: string;
  id: string;
  key: string;
  step: string;
  round: number;
  attempt: number;
  result: CheckResult;
  basis: CheckBasis;
  why: string;
  evidence: { run: string; files: string[] };
  sha: string;
}

export interface DerivedFinding extends SnapshotFinding {
  status: FindingStatus;
  statusBasis?: StatusBasis;
  unsettled: boolean;
  overBudget: boolean;
  checks: FindingCheckRow[];
}

/** One line of a report, numbered from 1 in the file. */
export interface ReportLine {
  line: number;
  text: string;
}

/** A finding block's meta fields on a meta line or heading line. */
const META = /\*\*(Severity|Class|Fixable|Location|Round|Goal|Confidence|Evidence|Prior):\*\*/g;
const INLINE_FIELD = /\*\*(Confidence|Evidence|Prior):\*\*/g;
const TITLE_INLINE_FIELD = /\*\*(Location|Confidence|Evidence|Prior):\*\*/g;
const OWN_LINE_FIELD = /^\s*(?:[-*+]\s+)?\*\*(Confidence|Evidence|Prior):\*\*\s*(.*)$/;
const OWN_LINE_SECTION_FIELD =
  /^\s*(?:[-*+]\s+)?\*\*(Location|Confidence|Evidence|Prior):\*\*\s*(.*)$/;

/** Collapse whitespace in a finding title so minor spacing differences still share a key. */
export const normalizedTitle = (title: string): string => title.trim().replace(/\s+/g, " ");

/** The key a finding and an earlier merged task share: location, severity and normalized title. */
export const findingKey = (location: string, severity: string, title: string): string =>
  `${location}|${severity}|${normalizedTitle(title)}`;

/** The location+title key shared by two findings that differ only in severity. */
export const severityPairKey = (location: string, title: string): string =>
  `${location}|${normalizedTitle(title)}`;

/** File path portion of a `path:line` location. */
export const fileOfLocation = (location: string): string => location.replace(/:\d+$/, "");

const URI_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]+:/;
const DRIVE_PREFIX = /^[a-zA-Z]:/;

/** Active worktree checkout root for `cwd`, falling back to `cwd` outside a git repo. */
export function checkoutRoot(cwd: string): string {
  return git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
}

function realPathOrNearest(target: string): string {
  const abs = path.resolve(target);
  const tail: string[] = [];
  let cur = abs;
  while (true) {
    try {
      return path.join(fs.realpathSync(cur), ...tail);
    } catch {
      const parent = path.dirname(cur);
      if (parent === cur) return abs;
      tail.unshift(path.basename(cur));
      cur = parent;
    }
  }
}

/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes) and enforce active worktree containment when `cwd` is given. */
export function normalizeEvidenceFile(raw: string, cwd?: string): string {
  let p = raw
    .trim()
    .replace(/^`+|`+$/g, "")
    .trim();
  if (p === "" || URI_SCHEME.test(p) || DRIVE_PREFIX.test(p)) return "";
  p = p.replace(/:\d+(?:-\d+|:\d+)?$/, "").replace(/\\/g, "/");
  if (p === "" || p === "." || p === "./") return "";
  if (cwd) {
    const rootBase = checkoutRoot(cwd);
    const realRoot = realPathOrNearest(rootBase);
    const realCwd = realPathOrNearest(cwd);
    const candidate = path.isAbsolute(p) ? p : path.resolve(realCwd, p);
    const realTarget = realPathOrNearest(candidate);
    const relRoot = path.relative(realRoot, realTarget).split(path.sep).join("/");
    if (
      relRoot === "" ||
      relRoot === "." ||
      relRoot === ".." ||
      relRoot.startsWith("../") ||
      path.isAbsolute(relRoot)
    ) {
      return "";
    }
    p = relRoot;
  }
  const norm = path.posix.normalize(p).replace(/^\.\//, "");
  return norm === "." || norm === "" ? "" : norm;
}

/** A Markdown code span: a backtick run closed by the next run of the same length, so a backslash never escapes a backtick. */
const MARKDOWN_CODE_SPAN = /(?<!`)(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g;

/** Replace Markdown inline code spans with equal-length spaces so field regexes ignore matches inside them while keeping offsets intact. */
function maskInlineCode(line: string): string {
  return line.replace(MARKDOWN_CODE_SPAN, (match) => " ".repeat(match.length));
}

/** Extract `**Field:** value` pairs from a single line using the given field regex, ignoring matches inside inline code spans. */
function extractInlineFields(line: string, pattern: RegExp): Map<string, string> {
  const out = new Map<string, string>();
  const masked = maskInlineCode(line);
  const hits = [...masked.matchAll(pattern)];
  hits.forEach((h, i) => {
    const value = line.slice(h.index! + h[0].length, hits[i + 1]?.index);
    out.set(h[1]!, value.trim().replace(/[\s·]+$/, ""));
  });
  return out;
}

/** Strip inline `**Location:**` / `**Confidence:**` / `**Evidence:**` / `**Prior:**` suffix from a finding title. */
export function stripTitleFields(rawTitle: string): { title: string; fields: Map<string, string> } {
  const masked = maskInlineCode(rawTitle);
  const hits = [...masked.matchAll(TITLE_INLINE_FIELD)];
  if (hits.length === 0) return { title: rawTitle.trim(), fields: new Map() };
  const firstIdx = hits[0]!.index!;
  const title = rawTitle
    .slice(0, firstIdx)
    .trim()
    .replace(/[\s·]+$/, "");
  const fields = extractInlineFields(rawTitle.slice(firstIdx), TITLE_INLINE_FIELD);
  return { title, fields };
}

/** The Severity / Class / Fixable / Location / Round / Goal / Confidence / Evidence / Prior values of a task block. */
export function metaFields(text: string): Map<string, string> {
  const values = new Map<string, string>();
  const lines = text.split("\n");
  const titleIdx = lines.findIndex((line) => TASK_HEAD.test(line));
  let sawMeta = false;
  for (const line of lines.slice(titleIdx + 1)) {
    const own = OWN_LINE_FIELD.exec(line);
    if (own) {
      const allMeta = extractInlineFields(line, META);
      const hasCoreMeta =
        allMeta.has("Severity") || allMeta.has("Fixable") || allMeta.has("Location");
      if (hasCoreMeta && !sawMeta) {
        sawMeta = true;
        for (const [k, v] of allMeta) values.set(k, v);
      } else {
        const extra = extractInlineFields(line, INLINE_FIELD);
        if (extra.size > 1) {
          for (const [k, v] of extra) values.set(k, v);
        } else {
          values.set(own[1]!, own[2]!.trim().replace(/[\s·]+$/, ""));
        }
      }
      continue;
    }
    if (sawMeta) continue;
    const allMeta = extractInlineFields(line, META);
    if (allMeta.size === 0) continue;
    sawMeta = true;
    for (const [k, v] of allMeta) values.set(k, v);
  }
  return values;
}

/** A task block's TEST FIRST entries, each the sub-bullet's text as written. */
function testEntries(block: PlanTaskBlock): string[] {
  const lines = block.text.split("\n");
  const at = (line: number) =>
    lines[line - block.line]!.trim()
      .replace(/^- /, "")
      .replace(/^\*\*TEST FIRST:\*\*\s*/, "");
  const tf = block.testFirst;
  if (tf === undefined) return [];
  return [...tf.tests.map((t) => t.line), ...tf.malformed].sort((a, b) => a - b).map(at);
}

/** `path:line` from a location value, the path repo-relative and normalised; null when none. */
export function normalizeLocation(raw: string, cwd: string): string | null {
  const m = /`?([^`\s]+?):(\d+)/.exec(raw);
  if (!m) return null;
  let p = m[1]!.replace(/\\/g, "/");
  if (path.isAbsolute(p)) p = path.relative(cwd, p).split(path.sep).join("/");
  p = path.posix.normalize(p).replace(/^\.\//, "");
  return `${p}:${Number(m[2])}`;
}

/** The header line `{name}: value` above `<!-- verdict:end -->`, or undefined. */
const headerValue = (text: string, name: string) =>
  new RegExp(`^${name}:\\s*(\\S+)`, "m").exec(text.split("<!-- verdict:end -->")[0]!)?.[1];

/** For each line, whether it sits inside a code fence (the fence lines themselves count as inside). */
export function fencedLines(lines: string[]): boolean[] {
  let open: string | null = null;
  return lines.map((line) => {
    const next = nextFence(line, open);
    const fenced = open !== null || next !== null;
    open = next;
    return fenced;
  });
}

/** The section of a report under `heading` (`## Name`) and its first line's number (1-based); "" when none. A fenced `## ` line neither starts nor ends a section. */
export function reportSection(text: string, heading: string): { body: string; line: number } {
  const lines = text.split("\n");
  const fenced = fencedLines(lines);
  const start = lines.findIndex(
    (l, i) => !fenced[i] && (l === heading || l.startsWith(`${heading} `)),
  );
  if (start < 0) return { body: "", line: 0 };
  const end = lines.findIndex((l, i) => i > start && !fenced[i] && /^## /.test(l));
  return { body: lines.slice(start + 1, end < 0 ? undefined : end).join("\n"), line: start + 2 };
}

const REVIEW_SPAN_OR_COMMENT = new RegExp(`${ANY_SPAN.source}|<!--.*?(?:-->|$)`, "g");

/**
 * Read section evidence outside comments, leaving quoted inline examples intact. Fenced
 * lines read as blank, or as written when `keepFenced`; the line count never changes.
 */
export function reviewSectionText(
  report: string,
  keepFenced = false,
): { text: string; openComment: boolean } {
  let fence: string | null = null;
  let openComment = false;
  const lines = report.split(/\r?\n/).map((line) => {
    if (openComment) {
      const end = line.indexOf("-->");
      if (end < 0) return "";
      openComment = false;
      line = line.slice(end + 3);
    } else {
      const previous = fence;
      fence = nextFence(line, fence);
      if (previous !== null || fence !== null) return keepFenced ? line : "";
    }
    return line.replace(REVIEW_SPAN_OR_COMMENT, (token) => {
      if (!token.startsWith("<!--")) return token;
      openComment = token.indexOf("-->", 4) < 0;
      return "";
    });
  });
  return { text: lines.join("\n"), openComment };
}

/** The non-blank lines of a report section, read outside comments and code fences. */
export function sectionLines(report: string, heading: string): ReportLine[] {
  const section = reportSection(reviewSectionText(report).text, heading);
  return section.body
    .split("\n")
    .map((text, i) => ({ line: section.line + i, text }))
    .filter((l) => l.text.trim() !== "");
}

/** A list item: a `-`, `*` or `+` marker, or a number with `.` or `)`. */
export const LIST_ITEM = /^(?:[-*+]|\d+[.)])\s/;
/** `None` alone, or as the only text of a list item. */
export const NONE_LINE = /^(?:(?:[-*+]|\d+[.)])\s+)?None\.?\s*$/;

/** The top-level items under `heading`, or the first top-level line that is neither an item nor `None`. */
export function countedItems(report: string, heading: string): { items: number; odd?: ReportLine } {
  const lines = sectionLines(report, heading).filter(
    (l) => !/^\s/.test(l.text) && !NONE_LINE.test(l.text),
  );
  return { items: lines.length, odd: lines.find((l) => !LIST_ITEM.test(l.text)) };
}

/** Deterministic report ordering (e.g. `build-challenge-1.md` before `build-challenge-2.md`). */
export function orderReportPaths(paths: readonly string[]): string[] {
  return [...paths].sort(
    (a, b) =>
      path.basename(a).localeCompare(path.basename(b), "en", { numeric: true }) ||
      a.localeCompare(b, "en", { numeric: true }),
  );
}

const isConfidence = (v: string): v is Confidence =>
  (CONFIDENCE_ORDER as readonly string[]).includes(v);

const confidenceStrength = (c: Confidence): number => (c === "proven" ? 3 : c === "likely" ? 2 : 1);

/** The group wrapper a Findings Log gets when the reviewer wrote task blocks only. */
const WRAP = ["<!-- bkit:group 1 start -->", "### TASK GROUP 1: Findings"];

/**
 * One report's findings: each task block under `## Findings Log` (read through
 * `parsePlanBlocks`; a log with no group marker is read as one group) with its
 * `Severity`, `Fixable`, `Location`, optional `Goal`, `Confidence`, `Evidence`,
 * `Prior` fields, and `DONE WHEN`.
 */
export function parseFindings(
  text: string,
  source: string,
  cwd: string,
  warn?: (msg: string) => void,
): Finding[] {
  const log = reportSection(text, "## Findings Log");
  const wrapped = !/<!--\s*bkit:group\s/.test(log.body);
  const body = wrapped ? [...WRAP, log.body, "<!-- bkit:group 1 end -->"].join("\n") : log.body;
  const blocks = parsePlanBlocks(body);
  const fileLine = (line: number) => log.line + line - 1 - (wrapped ? WRAP.length : 0);
  const notBlocks = (why: string) =>
    new CommandError(
      EXIT_OLD_FORMAT,
      `${source}: ${why} — the report is not in task-block form; re-run the challenge`,
    );
  const error = blocks.errors[0];
  if (error !== undefined) throw notBlocks(`line ${fileLine(error.line)}: ${error.message}`);
  const verdict = headerValue(text, "Verdict");
  const failures = Number(headerValue(text, "Failures") ?? 0);
  if (blocks.tasks.length === 0 && (verdict !== "PASS" || failures > 0))
    throw notBlocks(`verdict ${verdict ?? "missing"} but no task block under ## Findings Log`);

  const parsed = blocks.tasks.map((block) => {
    const values = metaFields(block.text);
    const { title: strippedTitle, fields: firstLineFields } = stripTitleFields(block.title);
    const refuse = (why: string) =>
      new CommandError(EXIT_OLD_FORMAT, `${source}: finding TASK ${block.task} ${why}`);
    const severity = values.get("Severity")?.split(/\s/)[0];
    if (!SEVERITY_ORDER.includes(severity as Severity))
      throw refuse("has no **Severity:** CRITICAL|HIGH|MEDIUM|LOW");
    const fixable = values.get("Fixable")?.split(/\s/)[0];
    if (fixable !== "true" && fixable !== "false") throw refuse("has no **Fixable:** true|false");
    const location = normalizeLocation(values.get("Location") ?? "", cwd);
    if (location === null) throw refuse("has no **Location:** path:line");
    const doneWhen = block.doneWhen ?? "";
    if (doneWhen === "") throw refuse("has no **DONE WHEN:**");
    const cls = values.get("Class")?.split(/\s/)[0];
    const goal = values.get("Goal")?.split(/\s/)[0];
    if (goal !== undefined && !GOAL_MARKS.includes(goal))
      throw refuse("has a **Goal:** other than in|out|unnamed-attacker");

    // Own-line / meta-line field wins over first-line field.
    const rawConfidence = values.get("Confidence") ?? firstLineFields.get("Confidence");
    const rawEvidence = values.get("Evidence") ?? firstLineFields.get("Evidence");
    const rawPrior = values.get("Prior") ?? firstLineFields.get("Prior");

    const stripTicks = (v: string): string =>
      v
        .trim()
        .replace(/^`+|`+$/g, "")
        .trim();
    const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
    const priorToken = rawPrior ? (stripTicks(rawPrior).split(/\s/)[0] ?? "") : "";
    const prior = priorToken ? stripTicks(priorToken) : undefined;

    let confidence: Confidence = "likely";
    let confidenceMarked = false;
    const cleanedConfidence = rawConfidence !== undefined ? stripTicks(rawConfidence) : "";
    if (cleanedConfidence !== "") {
      const norm = cleanedConfidence.toLowerCase();
      if (!isConfidence(norm))
        throw refuse(
          `has **Confidence:** "${rawConfidence!.trim()}" outside proven|likely|possible`,
        );
      confidenceMarked = true;
      confidence = norm === "proven" && evidence === undefined ? "likely" : norm;
    }

    return {
      severity: severity as Severity,
      ...(goal ? { goal: goal as GoalMark } : {}),
      ...(cls ? { cls } : {}),
      fixable: fixable === "true",
      location,
      title: strippedTitle || `Challenge finding at ${location}`,
      doneWhen,
      tests: testEntries(block),
      confidence,
      confidenceMarked,
      ...(evidence !== undefined ? { evidence } : {}),
      ...(prior !== undefined ? { prior } : {}),
    };
  });

  if (parsed.length > 0 && parsed.every((f) => !f.confidenceMarked)) {
    warn?.(
      `[bkit-review] warning: ${source}: all ${parsed.length} finding(s) omit **Confidence:**; treating as likely`,
    );
  }
  return parsed;
}

const stripTicks = (v: string): string =>
  v
    .trim()
    .replace(/^`+|`+$/g, "")
    .trim();

const stripOuterTicks = (v: string): string => {
  const t = v.trim();
  const m = /^(`+)([\s\S]*?)\1$/.exec(t);
  if (!m) return t;
  const ticks = m[1]!;
  const inner = m[2]!;
  return inner.includes(ticks) ? t : inner.trim();
};

const stripPriorPunct = (v: string): string => v.replace(/[.,;)]+$/g, "");

function normalizeSinglePath(
  rawPath: string,
  cwd: string,
  sortedRoots: string[],
  sortedHomes: string[],
): string {
  const posixRaw = rawPath.replace(/\\/g, "/");
  if (path.isAbsolute(posixRaw)) {
    const normAbs = path.posix.normalize(posixRaw);
    const realAbs = realPathOrNearest(normAbs).replace(/\\/g, "/");
    for (const r of sortedRoots) {
      if (normAbs === r || realAbs === r) return ".";
      if (normAbs.startsWith(`${r}/`)) return normAbs.slice(r.length + 1);
      if (realAbs.startsWith(`${r}/`)) return realAbs.slice(r.length + 1);
    }
    for (const h of sortedHomes) {
      if (normAbs === h || realAbs === h) return "~";
      if (normAbs.startsWith(`${h}/`)) return `~/${normAbs.slice(h.length + 1)}`;
      if (realAbs.startsWith(`${h}/`)) return `~/${realAbs.slice(h.length + 1)}`;
    }
    return normAbs;
  }
  const relCandidate = path.resolve(cwd, posixRaw);
  const realTarget = realPathOrNearest(relCandidate).replace(/\\/g, "/");
  for (const r of sortedRoots) {
    if (realTarget === r) return ".";
    if (realTarget.startsWith(`${r}/`)) return realTarget.slice(r.length + 1);
  }
  const normRel = path.posix.normalize(posixRaw).replace(/^\.\//, "");
  return normRel.replace(/^(?:\.\.\/)+/, "").replace(/^\.\.$/, "");
}

function normalizeSectionLocation(raw: string, cwd: string): string {
  const unwrapped = stripOuterTicks(raw);
  if (unwrapped === "") return "";

  const roots = new Set<string>();
  for (const base of [checkoutRoot(cwd), cwd]) {
    if (!base) continue;
    roots.add(base.replace(/\\/g, "/"));
    roots.add(realPathOrNearest(base).replace(/\\/g, "/"));
  }
  const sortedRoots = [...roots].filter((r) => r.length > 1).sort((a, b) => b.length - a.length);

  const homes = new Set<string>();
  const home = os.homedir();
  if (home && home.length > 1) {
    homes.add(home.replace(/\\/g, "/"));
    homes.add(realPathOrNearest(home).replace(/\\/g, "/"));
  }
  const sortedHomes = [...homes].filter((h) => h.length > 1).sort((a, b) => b.length - a.length);

  const lineMatch = /`?([^`\s]+?):(\d+)`?/.exec(unwrapped);
  if (lineMatch && !URI_SCHEME.test(lineMatch[1]!)) {
    const filePart = normalizeSinglePath(lineMatch[1]!, cwd, sortedRoots, sortedHomes);
    return `${filePart}:${Number(lineMatch[2])}`;
  }

  if (!/\s/.test(unwrapped) && !URI_SCHEME.test(unwrapped)) {
    const cleaned = unwrapped.replace(/^`+|`+$/g, "");
    if (
      path.isAbsolute(cleaned) ||
      cleaned.startsWith("./") ||
      cleaned.startsWith("../") ||
      cleaned.includes("/../") ||
      cleaned === ".." ||
      cleaned.includes("\\")
    ) {
      return normalizeSinglePath(cleaned, cwd, sortedRoots, sortedHomes);
    }
  }

  let out = unwrapped;
  for (const r of sortedRoots) {
    out = out.split(`${r}/`).join("").split(r).join(".");
  }
  for (const h of sortedHomes) {
    out = out.split(`${h}/`).join("~/").split(h).join("~");
  }
  return out.replace(/(?:\.\.[/\\])+/g, "");
}

/** Extract title from a section list item: bold lead plus next sentence, or first sentence without a bold lead. */
function extractSectionTitle(raw: string): string {
  const trimmed = raw.trim();
  const bold = /^\*\*((?:[^*]|\*(?!\*))+)\*\*[.!?]*\s*(.*)$/.exec(trimmed);
  if (bold) {
    const lead = bold[1]!.trim();
    const rest = bold[2]!.trim();
    if (!rest) return normalizedTitle(lead);
    const sentence = /^(.*?[.!?])(?:\s+|$)/.exec(rest);
    const nextSentence = sentence ? sentence[1]!.trim() : rest;
    return normalizedTitle(`${lead} ${nextSentence}`);
  }
  const sentence = /^(.*?[.!?])(?:\s+|$)/.exec(trimmed);
  return normalizedTitle(sentence ? sentence[1]! : trimmed);
}

/**
 * Parse plan and design review findings from `## CRITICAL` and `## OPTIONAL` list items.
 * Ignores `## OUT OF SCOPE`, allows `None` / empty sections as zero findings, refuses `###`
 * headings or non-list top-level lines and out-of-set `**Confidence:**` values.
 */
export function parseSectionFindings(
  text: string,
  source: string,
  cwd: string,
  warn?: (msg: string) => void,
): SectionFinding[] {
  const parsed: SectionFinding[] = [];
  for (const severity of ["CRITICAL", "OPTIONAL"] as const) {
    const lines = sectionLines(text, `## ${severity}`);
    const items: Array<{ line: number; firstLine: string; subLines: string[] }> = [];
    for (const l of lines) {
      if (!/^\s/.test(l.text)) {
        if (NONE_LINE.test(l.text)) continue;
        if (!LIST_ITEM.test(l.text)) {
          throw new CommandError(
            EXIT_OLD_FORMAT,
            `${source}: line ${l.line}: expected a top-level list item under ## ${severity} (use list-item shape, not "${l.text.trim()}")`,
          );
        }
        items.push({ line: l.line, firstLine: l.text, subLines: [] });
      } else {
        const current = items.at(-1);
        if (current) {
          current.subLines.push(l.text);
        } else if (!NONE_LINE.test(l.text.trim())) {
          throw new CommandError(
            EXIT_OLD_FORMAT,
            `${source}: line ${l.line}: expected a top-level list item under ## ${severity} (use list-item shape)`,
          );
        }
      }
    }

    for (const item of items) {
      const firstText = item.firstLine.replace(LIST_ITEM, "").trim();
      const { title: strippedFirst, fields: firstLineFields } = stripTitleFields(firstText);
      const subFields = new Map<string, string>();
      for (const sub of item.subLines) {
        if (OWN_LINE_SECTION_FIELD.test(sub)) {
          const inline = extractInlineFields(sub, TITLE_INLINE_FIELD);
          for (const [k, v] of inline) subFields.set(k, v);
        }
      }

      const rawLocation = subFields.get("Location") ?? firstLineFields.get("Location");
      const rawConfidence = subFields.get("Confidence") ?? firstLineFields.get("Confidence");
      const rawEvidence = subFields.get("Evidence") ?? firstLineFields.get("Evidence");
      const rawPrior = subFields.get("Prior") ?? firstLineFields.get("Prior");

      const locTrimmed = rawLocation?.trim() ?? "";
      const location = locTrimmed !== "" ? normalizeSectionLocation(locTrimmed, cwd) : "";
      const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
      const priorFirst = rawPrior?.trim().split(/\s/)[0] ?? "";
      const priorCleaned = stripPriorPunct(stripTicks(stripPriorPunct(priorFirst)));
      const prior = priorCleaned || undefined;

      let confidence: Confidence = "likely";
      let confidenceMarked = false;
      const cleanedConfidence = rawConfidence !== undefined ? stripTicks(rawConfidence) : "";
      if (cleanedConfidence !== "") {
        const norm = cleanedConfidence.toLowerCase();
        if (!isConfidence(norm)) {
          throw new CommandError(
            EXIT_OLD_FORMAT,
            `${source}: line ${item.line}: has **Confidence:** "${rawConfidence!.trim()}" outside proven|likely|possible (use list-item shape)`,
          );
        }
        confidenceMarked = true;
        confidence = norm === "proven" && evidence === undefined ? "likely" : norm;
      }

      const title = extractSectionTitle(strippedFirst);
      parsed.push({
        severity,
        location,
        title: title || `${severity} finding at line ${item.line}`,
        confidence,
        confidenceMarked,
        ...(evidence !== undefined ? { evidence } : {}),
        ...(prior !== undefined ? { prior } : {}),
      });
    }
  }

  if (parsed.length > 0 && parsed.every((f) => !f.confidenceMarked)) {
    warn?.(
      `[bkit-review] warning: ${source}: all ${parsed.length} finding(s) omit **Confidence:**; treating as likely`,
    );
  }
  return parsed;
}

export interface MergeSectionFindingsResult {
  findings: SectionFinding[];
  unmarkedConfidence: number;
  matchedBySeverity: Array<[SectionFinding, SectionFinding]>;
}

/** Merge section findings across reports, deduping by key and keeping stronger confidence. */
export function mergeSectionFindings(reports: SectionFinding[][]): MergeSectionFindingsResult {
  const byFinding = new Map<string, SectionFinding>();
  for (const f of reports.flat()) {
    const key = findingKey(f.location, f.severity, f.title);
    const prior = byFinding.get(key);
    if (prior === undefined) {
      byFinding.set(key, f);
      continue;
    }
    const fStronger =
      f.confidenceMarked !== prior.confidenceMarked
        ? f.confidenceMarked
        : confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
    const confidence = fStronger ? f.confidence : prior.confidence;
    const confidenceMarked = prior.confidenceMarked || f.confidenceMarked;
    const evidence = fStronger ? (f.evidence ?? prior.evidence) : (prior.evidence ?? f.evidence);
    const priorId = prior.prior ?? f.prior;
    const { evidence: _e, prior: _p, ...rest } = prior;
    byFinding.set(key, {
      ...rest,
      confidence,
      confidenceMarked,
      ...(evidence !== undefined ? { evidence } : {}),
      ...(priorId !== undefined ? { prior: priorId } : {}),
    });
  }
  const findings = [...byFinding.values()];
  const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;

  const byLocTitle = new Map<string, SectionFinding[]>();
  for (const f of findings) {
    const k = severityPairKey(f.location, f.title);
    byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
  }
  const matchedBySeverity: Array<[SectionFinding, SectionFinding]> = [];
  for (const group of byLocTitle.values()) {
    if (group.length < 2) continue;
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        if (group[i]!.severity !== group[j]!.severity) {
          matchedBySeverity.push([group[i]!, group[j]!]);
        }
      }
    }
  }
  return { findings, unmarkedConfidence, matchedBySeverity };
}

/**
 * Whether a finding is built (`in`) or deferred (`out`). `CRITICAL` and `HIGH` always
 * count as in goal; an unnamed-attacker finding below `HIGH` and an `out` finding are out;
 * an unmarked finding is in.
 */
export function findingGoal(f: { severity: ReviewSeverity; goal?: GoalMark }): "in" | "out" {
  if (f.severity === "OPTIONAL") return "out";
  if (f.severity === "CRITICAL" || f.severity === "HIGH") return "in";
  return f.goal === "out" || f.goal === "unnamed-attacker" ? "out" : "in";
}

/** How strongly a mark keeps a repeated finding in goal. */
const goalStrength = (goal: GoalMark | undefined): number =>
  goal === undefined || goal === "in" ? 2 : goal === "unnamed-attacker" ? 1 : 0;

export interface MergeFindingsResult {
  findings: Finding[];
  dropped: number;
  unmarkedConfidence: number;
  matchedBySeverity: Array<[Finding, Finding]>;
}

/**
 * The reports' findings as one list, deduped by location, severity and normalized title.
 * A repeat keeps the stronger confidence and goal mark, and is not fixable when either says so.
 * Findings at an accepted location (or key) are dropped and counted.
 */
export function mergeFindings(
  reports: Finding[][],
  accepted: ReadonlySet<string>,
): MergeFindingsResult {
  const byFinding = new Map<string, Finding>();
  for (const f of reports.flat()) {
    const key = findingKey(f.location, f.severity, f.title);
    const prior = byFinding.get(key);
    if (prior === undefined) {
      byFinding.set(key, f);
      continue;
    }
    const keptGoal = goalStrength(f.goal) > goalStrength(prior.goal) ? f : prior;
    const fStronger =
      f.confidenceMarked !== prior.confidenceMarked
        ? f.confidenceMarked
        : confidenceStrength(f.confidence) > confidenceStrength(prior.confidence);
    const confidence = fStronger ? f.confidence : prior.confidence;
    const confidenceMarked = prior.confidenceMarked || f.confidenceMarked;
    const evidence = fStronger ? (f.evidence ?? prior.evidence) : (prior.evidence ?? f.evidence);
    const priorId = prior.prior ?? f.prior;
    const { goal: _drop, evidence: _e, prior: _p, ...rest } = prior;
    byFinding.set(key, {
      ...rest,
      ...(keptGoal.goal ? { goal: keptGoal.goal } : {}),
      fixable: prior.fixable && f.fixable,
      confidence,
      confidenceMarked,
      ...(evidence !== undefined ? { evidence } : {}),
      ...(priorId !== undefined ? { prior: priorId } : {}),
    });
  }
  const all = [...byFinding.values()];
  const findings = all.filter(
    (f) => !accepted.has(f.location) && !accepted.has(findingKey(f.location, f.severity, f.title)),
  );
  const unmarkedConfidence = findings.filter((f) => !f.confidenceMarked).length;

  const byLocTitle = new Map<string, Finding[]>();
  for (const f of findings) {
    const k = severityPairKey(f.location, f.title);
    byLocTitle.set(k, [...(byLocTitle.get(k) ?? []), f]);
  }
  const matchedBySeverity: Array<[Finding, Finding]> = [];
  for (const group of byLocTitle.values()) {
    if (group.length < 2) continue;
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        if (group[i]!.severity !== group[j]!.severity) {
          matchedBySeverity.push([group[i]!, group[j]!]);
        }
      }
    }
  }
  return { findings, dropped: all.length - findings.length, unmarkedConfidence, matchedBySeverity };
}

/** Assign stable `{prefix}{round}-{n}` ids in deterministic merge order, preserving cited `Prior` ids. */
export function assignFindingIds<
  T extends { location?: string; severity: ReviewSeverity; title: string; prior?: string },
>(
  findings: readonly T[],
  opts: { prefix: string; round: number; priorIds?: ReadonlySet<string> },
): { findings: Array<T & { id: string; key: string }>; unknownPrior: number } {
  let unknownPrior = 0;
  const used = new Set<string>();
  const out = findings.map((f, i) => {
    const key = findingKey(f.location ?? "", f.severity, f.title);
    let nextSlot = i + 1;
    let id = `${opts.prefix}${opts.round}-${nextSlot}`;
    if (f.prior !== undefined) {
      if (opts.priorIds?.has(f.prior) && !used.has(f.prior)) {
        id = f.prior;
      } else {
        unknownPrior++;
      }
    }
    while (used.has(id)) {
      nextSlot++;
      id = `${opts.prefix}${opts.round}-${nextSlot}`;
    }
    used.add(id);
    return { ...f, id, key };
  });
  return { findings: out, unknownPrior };
}

/**
 * The entries of a `challengeFindings` snapshot, or `undefined` when it is not an array of
 * `{severity, location, title}` entries. Legacy entries without `id` or `confidence` default
 * to `confidence: "likely"`, `confidenceMarked: false`, and position-derived ids.
 */
export function snapshotFindings(
  value: unknown,
  opts?: { prefix?: string; round?: number },
): SnapshotFinding[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const prefix = opts?.prefix ?? "C";
  const round = opts?.round ?? 1;
  const out: SnapshotFinding[] = [];
  for (let i = 0; i < value.length; i++) {
    const f = value[i];
    if (f === null || typeof f !== "object") return undefined;
    const e = f as Record<string, unknown>;
    if (
      !REVIEW_SEVERITY_ORDER.includes(e.severity as ReviewSeverity) ||
      (e.location !== undefined && typeof e.location !== "string") ||
      typeof e.title !== "string" ||
      (e.goal !== undefined && e.goal !== "in" && e.goal !== "out")
    )
      return undefined;
    const severity = e.severity as ReviewSeverity;
    const location = typeof e.location === "string" ? e.location : "";
    const id = typeof e.id === "string" && e.id.trim() !== "" ? e.id : `${prefix}${round}-${i + 1}`;
    const key =
      typeof e.key === "string" && e.key.trim() !== ""
        ? e.key
        : findingKey(location, severity, e.title);
    const hasConfidence = typeof e.confidence === "string" && isConfidence(e.confidence);
    const confidence: Confidence = hasConfidence ? (e.confidence as Confidence) : "likely";
    const confidenceMarked =
      typeof e.confidenceMarked === "boolean" ? e.confidenceMarked : hasConfidence;
    const prior = typeof e.prior === "string" && e.prior.trim() !== "" ? e.prior : undefined;
    const match =
      e.match === "cited" || e.match === "key" || e.match === "text" || e.match === "new"
        ? e.match
        : undefined;
    const isLegacyChallenge =
      prefix === "C" &&
      severity !== "OPTIONAL" &&
      !(typeof e.id === "string" && /^[PD]\d+-/.test(e.id));
    const goal =
      e.goal !== undefined ? e.goal : isLegacyChallenge ? findingGoal({ severity }) : undefined;
    out.push({
      id,
      key,
      severity,
      location,
      title: e.title,
      ...(goal !== undefined ? { goal } : {}),
      confidence,
      confidenceMarked,
      ...(prior !== undefined ? { prior } : {}),
      ...(match !== undefined ? { match } : {}),
    });
  }
  return out;
}

/** Slice active-run status rows locally from the workflow's last `workflow-started` row. */
export function activeRunRows(rows: readonly StatusRow[], workflow: string): StatusRow[] {
  let start = -1;
  for (let i = rows.length - 1; i >= 0; i--) {
    if (rows[i]?.type === "workflow-started" && rows[i]?.workflow === workflow) {
      start = i;
      break;
    }
  }
  return start >= 0 ? rows.slice(start) : [...rows];
}

/** Deduplication key for union-merged identical `finding-check` rows. */
export function findingCheckDedupKey(c: FindingCheckRow): string {
  const files = Array.isArray(c.evidence?.files)
    ? c.evidence.files.map((f) => normalizeEvidenceFile(f)).sort()
    : [];
  return JSON.stringify([
    c.id,
    c.key,
    c.step,
    c.round,
    c.attempt,
    c.result,
    c.basis,
    c.why,
    c.evidence?.run ?? "",
    files,
    c.sha,
  ]);
}

/** Extract and deduplicate `finding-check` rows from active-run status rows. */
export function activeCheckRows(
  rows: readonly StatusRow[],
  workflow: string,
  step: string,
): FindingCheckRow[] {
  const active = activeRunRows(rows, workflow);
  const seen = new Set<string>();
  const out: FindingCheckRow[] = [];
  for (const r of active) {
    if (r.type !== "finding-check" || r.step !== step) continue;
    const c = r as FindingCheckRow;
    const dk = findingCheckDedupKey(c);
    if (seen.has(dk)) continue;
    seen.add(dk);
    out.push(c);
  }
  return out;
}

export interface StaleEvidenceResult {
  staleIds: Set<string>;
  staleFiles: string[];
  diffFailed: boolean;
}

const HEX_SHA_RE = /^[0-9a-f]{4,64}$/i;

/** True when `value` is a non-empty hexadecimal git commit SHA (4..64 hex characters). */
export function isHexSha(value: unknown): value is string {
  return typeof value === "string" && HEX_SHA_RE.test(value);
}

/**
 * Check whether any `finding-check` row's normalised `evidence.files` were touched in the
 * working tree since its recorded `sha`. Fails safe by marking every checked finding stale
 * and returning all normalised evidence files if any `sha` is missing/non-hex or `git diff`
 * errors.
 */
export function checkStaleEvidence(
  checks: readonly FindingCheckRow[],
  cwd: string,
  warn?: (msg: string) => void,
): StaleEvidenceResult {
  const staleIds = new Set<string>();
  const staleFilesSet = new Set<string>();
  let diffFailed = false;
  if (checks.length === 0) return { staleIds, staleFiles: [], diffFailed };

  const root = checkoutRoot(cwd);

  const allEvidenceFiles = (): string[] => {
    const out = new Set<string>();
    for (const c of checks) {
      const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
      for (const raw of evFiles) {
        const norm = normalizeEvidenceFile(raw, root);
        if (norm) out.add(norm);
      }
    }
    return [...out].sort();
  };

  for (const c of checks) {
    if (!isHexSha(c.sha)) {
      diffFailed = true;
      const label = typeof c.sha === "string" && c.sha !== "" ? c.sha : "missing";
      warn?.(
        `[bkit-review] stale-evidence git diff failed for ${label}: treating all checked findings as stale`,
      );
      for (const row of checks) staleIds.add(row.id);
      return { staleIds, staleFiles: allEvidenceFiles(), diffFailed };
    }
  }

  const shas = [...new Set(checks.map((c) => c.sha))];
  const changedBySha = new Map<string, Set<string>>();

  for (const sha of shas) {
    const res = spawnSync(
      "git",
      ["-c", "core.quotepath=false", "diff", "--name-only", "--end-of-options", sha, "--"],
      {
        cwd: root,
        encoding: "utf-8",
      },
    );
    if (res.status !== 0 || res.error) {
      diffFailed = true;
      warn?.(
        `[bkit-review] stale-evidence git diff failed for ${sha}: treating all checked findings as stale`,
      );
      for (const c of checks) staleIds.add(c.id);
      return { staleIds, staleFiles: allEvidenceFiles(), diffFailed };
    }
    const files = new Set(
      (res.stdout ?? "")
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((f) => normalizeEvidenceFile(f, root))
        .filter(Boolean),
    );
    changedBySha.set(sha, files);
  }

  for (const c of checks) {
    const changed = changedBySha.get(c.sha);
    if (!changed) continue;
    const evFiles = Array.isArray(c.evidence?.files) ? c.evidence.files : [];
    for (const raw of evFiles) {
      const norm = normalizeEvidenceFile(raw, root);
      if (norm && changed.has(norm)) {
        staleIds.add(c.id);
        staleFilesSet.add(norm);
      }
    }
  }
  return { staleIds, staleFiles: [...staleFilesSet].sort(), diffFailed };
}

/**
 * Evaluate staleness only on the latest current-round `rejected` checks and unsuperseded
 * prior-round `rejected` checks matching the active round's snapshot, so superseded stale
 * rejections never discard a fresh re-check and fixed prior-round checks never poison later rounds.
 */
export function evaluateStaleRejectedChecks(opts: {
  checks: readonly FindingCheckRow[];
  round: number;
  snapshot?: readonly SnapshotFinding[];
  cwd: string;
  warn?: (msg: string) => void;
}): StaleEvidenceResult {
  const { checks, round, snapshot, cwd, warn } = opts;
  const latestCurrentById = new Map<string, FindingCheckRow>();
  const latestPriorByKey = new Map<string, FindingCheckRow>();
  for (const c of checks) {
    if (c.round === round) latestCurrentById.set(c.id, c);
    else if (c.round < round) latestPriorByKey.set(c.key, c);
  }
  const latestCurrentChecks = [...latestCurrentById.values()];
  const currentRejectedChecks = latestCurrentChecks.filter((c) => c.result === "rejected");
  const currentStale = checkStaleEvidence(currentRejectedChecks, cwd, warn);
  const freshCurrentIds = new Set<string>();
  const freshCurrentKeys = new Set<string>();
  for (const c of latestCurrentChecks) {
    if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
      freshCurrentIds.add(c.id);
      freshCurrentKeys.add(c.key);
    }
  }
  const snapshotIds = new Set(snapshot?.map((f) => f.id) ?? []);
  const snapshotKeys = new Set(snapshot?.map((f) => f.key) ?? []);
  const unsupersededPriorRejectedChecks = [...latestPriorByKey.values()].filter(
    (c) =>
      c.result === "rejected" &&
      !freshCurrentIds.has(c.id) &&
      !freshCurrentKeys.has(c.key) &&
      (snapshot === undefined || snapshotIds.has(c.id) || snapshotKeys.has(c.key)),
  );
  const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, cwd, warn);
  return {
    staleIds: new Set<string>([...currentStale.staleIds, ...priorStale.staleIds]),
    staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
    diffFailed: currentStale.diffFailed || priorStale.diffFailed,
  };
}

/** Build a map of `findingKey -> PlanTaskBlock` for challenge tasks in the plan. */
export function mapPlanTasksByFindingKey(
  planTasks: readonly PlanTaskBlock[],
  cwd = process.cwd(),
): Map<string, PlanTaskBlock> {
  const out = new Map<string, PlanTaskBlock>();
  for (const t of planTasks) {
    const values = metaFields(t.text);
    const loc = normalizeLocation(values.get("Location") ?? "", cwd);
    const sev = values.get("Severity")?.split(/\s/)[0];
    if (loc === null || sev === undefined) continue;
    const { title } = stripTitleFields(t.title);
    out.set(findingKey(loc, sev, title), t);
  }
  return out;
}

export interface DeriveStatusesOptions {
  findings: readonly SnapshotFinding[];
  rows: readonly StatusRow[];
  workflow: string;
  step: string;
  round: number;
  planTasks?: readonly PlanTaskBlock[];
  maxChecksPerRound?: number;
  acceptedKeys?: ReadonlySet<string>;
  acceptedLocations?: ReadonlySet<string>;
  staleIds?: ReadonlySet<string>;
  cwd?: string;
  warn?: (msg: string) => void;
}

export interface DeriveStatusesResult {
  findings: DerivedFinding[];
  checksUsed: number;
  overBudget: number;
}

/**
 * Derive each finding's live status (`open | needs-validation | confirmed | rejected | accepted`),
 * check binding (with active-run slicing, union-merge deduplication, severity-pair settlement,
 * and renumbering support), red-test confirmation via `PlanTaskBlock`, and per-round check budget.
 */
export function deriveFindingStatuses(opts: DeriveStatusesOptions): DeriveStatusesResult {
  const active = activeRunRows(opts.rows, opts.workflow);
  const checks = activeCheckRows(opts.rows, opts.workflow, opts.step).filter(
    (c) => c.round <= opts.round,
  );

  const byId = new Map<string, SnapshotFinding>();
  const byKey = new Map<string, SnapshotFinding>();
  for (const f of opts.findings) {
    byId.set(f.id, f);
    byKey.set(f.key, f);
  }

  // Bind check rows to findings.
  const boundChecks = new Map<string, FindingCheckRow[]>();
  const validRoundCheckKeys = new Set<string>();

  for (const c of checks) {
    const byIdMatch = byId.get(c.id);
    let target: SnapshotFinding | undefined;
    if (byIdMatch !== undefined && byIdMatch.key === c.key) {
      target = byIdMatch;
    } else {
      const byKeyMatch = byKey.get(c.key);
      if (byKeyMatch !== undefined) {
        target = byKeyMatch;
      } else if (byIdMatch !== undefined) {
        opts.warn?.(
          `[bkit-review] ignored finding-check for ${c.id}: key mismatch (row=${c.key}, finding=${byIdMatch.key})`,
        );
        continue;
      } else {
        opts.warn?.(`[bkit-review] ignored finding-check for ${c.id}: unknown id and key`);
        continue;
      }
    }
    if (c.round === opts.round) {
      validRoundCheckKeys.add(findingCheckDedupKey(c));
    }
    if (opts.staleIds?.has(c.id)) continue;
    boundChecks.set(target.id, [...(boundChecks.get(target.id) ?? []), c]);
  }

  // Propagate bound checks across severity pairs (same location + title, different severity).
  const pairChecks = new Map<string, FindingCheckRow[]>();
  for (const f of opts.findings) {
    const list = boundChecks.get(f.id);
    if (list && list.length > 0) {
      const pk = severityPairKey(f.location, f.title);
      pairChecks.set(pk, [...(pairChecks.get(pk) ?? []), ...list]);
    }
  }

  // Collect red-test confirmed finding keys via PlanTaskBlock join.
  const redConfirmedKeys = new Set<string>();
  if (opts.planTasks && opts.planTasks.length > 0) {
    const redTaskNumbers = new Set<number>();
    for (const r of active) {
      if (r.type !== "step-done" || r.step !== "build-tests-red") continue;
      const tests = Array.isArray(r.tests) ? (r.tests as Array<Record<string, unknown>>) : [];
      for (const t of tests) {
        if (typeof t.task === "number" && (t.state === "red" || t.state === "red-not-loaded")) {
          redTaskNumbers.add(t.task);
        }
      }
    }
    const byPlanKey = mapPlanTasksByFindingKey(opts.planTasks, opts.cwd);
    for (const [k, block] of byPlanKey) {
      if (redTaskNumbers.has(block.task)) redConfirmedKeys.add(k);
    }
  }

  const derived: DerivedFinding[] = opts.findings.map((f) => {
    const accepted =
      opts.acceptedKeys?.has(f.key) === true || opts.acceptedLocations?.has(f.location) === true;
    const direct = boundChecks.get(f.id);
    const effectiveChecks =
      direct && direct.length > 0
        ? direct
        : (pairChecks.get(severityPairKey(f.location, f.title)) ?? []);
    const latestCheck = effectiveChecks.at(-1);

    if (accepted) {
      return {
        ...f,
        status: "accepted",
        statusBasis: "owner",
        unsettled: false,
        overBudget: false,
        checks: effectiveChecks,
      };
    }

    if (latestCheck !== undefined) {
      if (latestCheck.result === "confirmed") {
        return {
          ...f,
          status: "confirmed",
          statusBasis: "check",
          unsettled: false,
          overBudget: false,
          checks: effectiveChecks,
        };
      }
      if (latestCheck.result === "rejected") {
        return {
          ...f,
          status: "rejected",
          statusBasis: "check",
          unsettled: false,
          overBudget: false,
          checks: effectiveChecks,
        };
      }
      // latestCheck.result === "unsettled"
      if (redConfirmedKeys.has(f.key)) {
        return {
          ...f,
          status: "confirmed",
          statusBasis: "red-test",
          unsettled: false,
          overBudget: false,
          checks: effectiveChecks,
        };
      }
      return {
        ...f,
        status: "open",
        statusBasis: "check",
        unsettled: true,
        overBudget: false,
        checks: effectiveChecks,
      };
    }

    const needsVal =
      f.confidence === "possible" && (f.severity === "CRITICAL" || f.severity === "HIGH");
    if (needsVal) {
      if (redConfirmedKeys.has(f.key)) {
        return {
          ...f,
          status: "confirmed",
          statusBasis: "red-test",
          unsettled: false,
          overBudget: false,
          checks: [],
        };
      }
      return {
        ...f,
        status: "needs-validation",
        unsettled: true,
        overBudget: false,
        checks: [],
      };
    }

    return {
      ...f,
      status: "open",
      unsettled: false,
      overBudget: false,
      checks: [],
    };
  });

  const checksUsed = validRoundCheckKeys.size;
  let overBudget = 0;
  if (opts.maxChecksPerRound !== undefined) {
    const remaining = Math.max(0, opts.maxChecksPerRound - checksUsed);
    const pendingIndices = derived
      .map((f, idx) => ({ f, idx }))
      .filter(({ f }) => f.status === "needs-validation")
      .sort(
        (a, b) =>
          REVIEW_SEVERITY_ORDER.indexOf(a.f.severity) -
            REVIEW_SEVERITY_ORDER.indexOf(b.f.severity) || a.idx - b.idx,
      );
    for (const { idx } of pendingIndices.slice(remaining)) {
      derived[idx]!.overBudget = true;
      derived[idx]!.unsettled = true;
      overBudget++;
    }
  }

  return { findings: derived, checksUsed, overBudget };
}

export interface MatchRoundResult {
  findings: Array<SnapshotFinding & { match: FindingMatch }>;
  cameBack: number;
  matchedByText: number;
  newCount: number;
}

/** Derive round-2+ match kind (`cited | key | text | new`) against prior-round findings. */
export function matchRoundFindings(
  current: readonly SnapshotFinding[],
  prior: readonly SnapshotFinding[],
): MatchRoundResult {
  const priorIds = new Set(prior.map((p) => p.id));
  const priorKeys = new Set(prior.map((p) => p.key));
  const priorTextKeys = new Set(
    prior.map((p) => `${fileOfLocation(p.location)}|${normalizedTitle(p.title)}`),
  );

  let cameBack = 0;
  let matchedByText = 0;
  let newCount = 0;
  const findings = current.map((f) => {
    let match: FindingMatch;
    if (f.prior !== undefined && priorIds.has(f.prior)) {
      match = "cited";
      cameBack++;
    } else if (priorKeys.has(f.key)) {
      match = "key";
      cameBack++;
    } else if (priorTextKeys.has(`${fileOfLocation(f.location)}|${normalizedTitle(f.title)}`)) {
      match = "text";
      matchedByText++;
    } else {
      match = "new";
      newCount++;
    }
    return { ...f, match };
  });

  return { findings, cameBack, matchedByText, newCount };
}

const VERDICT_RANK: Record<ReviewVerdict, number> = { PASS: 0, CONCERNS: 1, FAIL: 2 };

function floorVerdict(current: ReviewVerdict, min: ReviewVerdict): ReviewVerdict {
  return VERDICT_RANK[min] > VERDICT_RANK[current] ? min : current;
}

export interface ReviewVerdictOptions {
  headerVerdict: string;
  derived: readonly DerivedFinding[];
  missingReport?: boolean;
  budgetSpent?: boolean;
  criticalFloor?: "FAIL" | "CONCERNS";
}

/**
 * Derive the floored review verdict: a missing report, an unchecked `needs-validation`
 * finding, an unsettled `HIGH`/`CRITICAL` finding, or a spent budget with open findings
 * never yields `PASS` (`CRITICAL` floors to `criticalFloor`, default `FAIL`).
 */
export function reviewVerdict(opts: ReviewVerdictOptions): ReviewVerdict {
  const critFloor: ReviewVerdict = opts.criticalFloor ?? "FAIL";
  let verdict: ReviewVerdict =
    opts.headerVerdict === "FAIL"
      ? "FAIL"
      : opts.headerVerdict === "CONCERNS"
        ? "CONCERNS"
        : "PASS";

  if (opts.missingReport) verdict = floorVerdict(verdict, "CONCERNS");

  for (const f of opts.derived) {
    if (f.status === "rejected" || f.status === "accepted") continue;
    if (f.status === "needs-validation") {
      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
    } else if (f.unsettled && (f.severity === "CRITICAL" || f.severity === "HIGH")) {
      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
    } else if (opts.budgetSpent) {
      verdict = floorVerdict(verdict, f.severity === "CRITICAL" ? critFloor : "CONCERNS");
    }
  }

  return verdict;
}
