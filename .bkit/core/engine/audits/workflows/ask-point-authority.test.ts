/**
 * Managed-run ask-point authority parity audit.
 *
 * Enforces bi-directional parity across the canonical four-group table in
 * `.bkit/core/.bkit/workflows.md`, its rendered mirror `.bkit/workflows.md`,
 * `ASK_POINTS` in `settings.ts`, workflow waits/pauses, rules in
 * `.bkit/core/.agents/rules.md` / `.agents/rules.md`, and prompt clauses in
 * `.bkit/core/prompts/*.md` and `.bkit/instructions.md`.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import { decisionItems, whoMayAnswer } from "../../commands/workflow/open-decision";
import {
  ASK_POINTS,
  MANAGER_ANSWER_POINTS,
  MANAGER_CONDITIONAL_POINTS,
  OWNER_ONLY_QUESTIONS,
} from "../../shared/settings";
import { parseRuleEntries, ruleBullets } from "../../tools/instructions-sources";

const REPO_ROOT = path.resolve(__dirname, "../../../../..");
const CORE_WORKFLOWS_DOC = ".bkit/core/.bkit/workflows.md";
const RENDERED_WORKFLOWS_DOC = ".bkit/workflows.md";
const CORE_RULES_DOC = ".bkit/core/.agents/rules.md";
const RENDERED_RULES_DOC = ".agents/rules.md";
const INSTRUCTIONS_DOC = ".bkit/instructions.md";
const WORKFLOWS_DIR = ".bkit/core/workflows";
const PROMPTS_DIR = ".bkit/core/prompts";
const AUTHORITY_HEADING = "Managed-run ask-point authority";

/** Lockstep literal verified against `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`. */
const PRE_STATUS_WAIT = "end turn → wait for the answer; no status file yet";

const EXPECTED_HEADERS = [
  "Point",
  "Location",
  "Current Wording / Trigger",
  "Group",
  "Managed-Run Attribution",
  "Why",
] as const;

const VALID_GROUPS = new Set(["1", "2", "3", "4"]);

/** Canonical Group 4 completeness invariants enforced on shipped authority tables. */
const EXPECTED_GROUP4_COUNT = 23;
const ASK_POINT_EXPECTED_GROUP: Readonly<Record<string, string>> = Object.fromEntries(
  ASK_POINTS.map((point) => [point, "2"]),
);
const REQUIRED_GROUP4_POINTS = [
  "rule:decision-order",
  "rule:smallest-change",
  "rule:scope-discipline",
  "rule:major-changes",
  "rule:plan-revisions",
  "rule:tracker-context-cut",
  "rule:pushes",
  "rule:production-merge",
  "rule:check-secrets-first",
  "rule:production-writes",
  "rule:owner-only-questions",
  "rule:owners-answers",
  "rule:project-rules-confirm",
  "workflow:failure.escalate",
  "workflow:build.test-exception",
  "workflow:build.hard-blocker-accept",
  "workflow:build.check-harm",
  "workflow:plan.check-harm",
  "workflow:design.check-harm",
  "workflow:build.unsettled",
  "workflow:post-summary.open-questions",
  "prompt:plan-confirmation-boxes",
  "prompt:owner-decision-immutability",
] as const;

/** Consumer-clean prose guards for the shipped canonical table. */
const ISSUE_REF_RE =
  /(?:^|[^A-Za-z0-9{])#[0-9]{2,}|\b[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+#[0-9]+\b|\/issues\/[0-9]+\b/;
const LEGACY_LEDGER_RE = /\b(?:KN|DE|EC|SP)-[0-9]+\b/;
const INTERNAL_LEDGER_KEY_RE = /\b[0-9]{2,}-[a-z][a-z0-9-]*\b/;
const REPO_ONLY_REF_RE = /\bbkit migrations\b|\bbkit:text:ceiling\b/;
const BARE_RECOMMENDED_NONE_RE = /\bRecommended:\s*none(?!\s+—\s)/;

/** Synthetic consumer fail-closed key exempt from `.bkit/instructions.md` `## Rules` lookup. */
const SYNTHETIC_RULE_KEY = "rule:project-rules-confirm";

/** Detects ask/confirm/human/owner/approval/STOP phrasing in `.bkit/core/.agents/rules.md`. */
const ASK_BEARING_RULE_RE =
  /\b(?:asks?|asking|confirm(?:ation|ed|ing)?|human|owner|approv(?:al|ed|e))\b/i;
const STOP_KEYWORD_RE = /\bSTOP\b/;

/** Content-guarded non-ask rules that mention ask/confirm/approval words outside human asks. */
const NON_ASK_RULE_ALLOWLIST: Readonly<Record<string, { guard: RegExp; reason: string }>> = {
  "fetched-text": {
    guard: /\b(?:human|owner|confirm(?:ation|ed)?|approv(?:al|ed|e))\b|\bSTOP\b/i,
    reason: "asks a web fetch tool for short per-topic quote questions, never a human",
  },
  skills: {
    guard: /\b(?:ask|asks|asking|human|owner|confirm(?:ation|ed)?)\b|\bSTOP\b/i,
    reason: "references existing workflow, testing and approval rules without raising a new ask",
  },
  "verify-symbols-first": {
    guard: /\b(?:ask|asks|asking|human|owner|approv(?:al|ed|e))\b|\bSTOP\b/i,
    reason: "confirms symbol existence in code or docs, never by asking a human",
  },
  "recovery-precedence": {
    guard: /\b(?:ask|asks|asking|human|owner|confirm(?:ation|ed)?)\b|\bSTOP\b/i,
    reason: "prohibits recovery from granting approval without introducing a human ask",
  },
  "other-parallel-agents": {
    guard: /\b(?:ask|asks|asking|human|owner|confirm(?:ation|ed)?|approv(?:al|ed|e))\b|\bSTOP\b/i,
    reason: "forbids touching another parallel agent's changes without asking",
  },
  "new-worktree": {
    guard: /\b(?:ask|asks|asking|human|owner|confirm(?:ation|ed)?|approv(?:al|ed|e))\b|\bSTOP\b/i,
    reason: "defines worktree setup and forbids --force removal without raising a human ask",
  },
  "human-run-commands": {
    guard: /\b(?:ask|asks|asking|owner|confirm(?:ation|ed)?|approv(?:al|ed|e))\b|\bSTOP\b/i,
    reason: "formats a command only the human can run, without raising a new ask",
  },
};

/** Manager-delegation tokens forbidden on Group 4 rules and prompt clauses. */
const GROUP4_DELEGATION_RE =
  /\b(?:manager|orchestrator|standing[\s-]permission|run-start[\s-]grant|managed[\s-]run|manage-permission|bkit-outbox\/manage)\b/i;

/** Approved Group 4 `TEST EXCEPTION` phrase permitted alongside owner-only enforcement. */
const PERMITTED_TEST_EXCEPTION_PHRASE = "build orchestrator after the owner approves it";

/** Points where the exact protected-file manager approval is permitted on a scanned surface. */
const MANAGER_APPROVAL_POINTS = new Set([
  "rule:sensitive-files",
  "prompt:sensitive-file-blocked",
  "prompt:sensitive-file-fix-now",
  "workflow:build.sensitive-file",
  "workflow:debug.sensitive-file",
]);

/** Exact literal phrases carrying the manager's limited approval on protected-file surfaces. */
const PERMITTED_MANAGER_APPROVAL_PHRASES = [
  "— or, in an active managed run, a recorded manager approval for work inside an issue the owner approved (never CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection, or a guard/check loosening)",
  "Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` or `manager` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or a `PLAN_REVIEW` `Accept` by `owner` or `manager` (`approvedSensitive` listing it).",
  "In an active managed run, the manager may answer `Fix now` (never for CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection or a looser guard or check).",
  "recorded owner or manager answer",
  "any `PLAN_REVIEW` `approvedSensitive` and any `Fix now` `Sensitive files` entry, each answered by `owner` or `manager`",
  "(from the manager in an active managed run; never for CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection or a looser guard or check)",
  "\"\{BKIT\}\" decisions record --file=\"\{STATUS\}\" --workflow=debug --by=manager --question='Q1 — Sensitive file: \{file\}' --chose=\"A) Approve\" --step=\{step\} --reason='\{reason\}' --runner-up='B) Stop: \{why it lost\}' --overturns='\{overturns\}'",
  "(from the owner, or in an active managed run from the manager, recorded via Step 6 sub-step 5's `decisions record --by=manager` command; never for CI workflows, secrets, environment files, releases, deployment, infrastructure, repository access, branch protection or a looser guard or check)",
];

interface AuthorityRow {
  line: number;
  point: string;
  location: string;
  trigger: string;
  group: string;
  attribution: string;
  why: string;
  cells: string[];
}

interface AuthorityDiagnostic {
  file: string;
  point: string;
  invariant: string;
  recovery: string;
  line?: number;
  detail?: string;
}

const readRepo = (rel: string): string => fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");

const stripBackticks = (cell: string): string => cell.trim().replace(/^`+|`+$/g, "");

/** A reader that holds the one file `rel`. */
const readOnly = (rel: string, text: string) => (file: string) => (file === rel ? text : null);

function hasClosingUnescapedPipe(line: string): boolean {
  const trimmed = line.trim();
  if (trimmed.length < 2 || !trimmed.startsWith("|") || !trimmed.endsWith("|")) return false;
  let backslashes = 0;
  for (let i = trimmed.length - 2; i >= 0 && trimmed[i] === "\\"; i--) {
    backslashes++;
  }
  return backslashes % 2 === 0;
}

/**
 * Split one markdown table line into cells on unescaped `|` characters,
 * unescaping `\|` to `|` and `\\` to `\`, while preserving literal `—`.
 */
function splitEscapedPipeRow(line: string): string[] {
  const trimmed = line.trim();
  let inner = trimmed.startsWith("|") ? trimmed.slice(1) : trimmed;
  if (hasClosingUnescapedPipe(trimmed)) {
    inner = inner.slice(0, -1);
  }
  const cells: string[] = [];
  let current = "";
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i]!;
    if (ch === "\\" && i + 1 < inner.length) {
      const next = inner[i + 1]!;
      if (next === "|") {
        current += "|";
        i++;
        continue;
      }
      if (next === "\\") {
        current += "\\";
        i++;
        continue;
      }
    }
    if (ch === "|") {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function matchOpeningFence(raw: string): { char: string; len: number } | null {
  const match = /^\s*(`{3,}|~{3,})(.*)$/.exec(raw);
  if (!match) return null;
  const marker = match[1]!;
  const info = match[2]!;
  const char = marker[0]!;
  if (char === "`" && info.includes("`")) return null;
  return { char, len: marker.length };
}

function isClosingFence(raw: string, fence: { char: string; len: number }): boolean {
  const trimmed = raw.trim();
  return trimmed.length >= fence.len && trimmed === fence.char.repeat(trimmed.length);
}

/**
 * Parse the markdown table inside `#### Managed-run ask-point authority` of `md`.
 * Returns exact heading/line diagnostics when the section or table is missing or malformed.
 */
function parseAuthorityTable(
  md: string,
  file: string,
): {
  section: string | undefined;
  sectionLines: { line: number; text: string }[];
  tableLineNumbers: ReadonlySet<number>;
  header: string[];
  rows: AuthorityRow[];
  diagnostics: AuthorityDiagnostic[];
} {
  const diagnostics: AuthorityDiagnostic[] = [];
  const allLines = md.split("\n");

  let headingIndex = -1;
  let headingLevel = 0;
  let activeFence: { char: string; len: number } | null = null;

  for (let i = 0; i < allLines.length; i++) {
    const raw = allLines[i]!;
    if (activeFence !== null) {
      if (isClosingFence(raw, activeFence)) {
        activeFence = null;
      }
      continue;
    }
    const fence = matchOpeningFence(raw);
    if (fence) {
      activeFence = fence;
      continue;
    }
    const headingMatch = /^(#{1,6}) (.+)$/.exec(raw);
    if (headingMatch && headingMatch[2]!.trim() === AUTHORITY_HEADING) {
      headingIndex = i;
      headingLevel = headingMatch[1]!.length;
      break;
    }
  }

  if (headingIndex < 0) {
    diagnostics.push({
      file,
      point: "<section>",
      invariant: `missing heading "#### ${AUTHORITY_HEADING}"`,
      recovery: `Add "#### ${AUTHORITY_HEADING}" with the canonical six-column table to ${file}.`,
    });
    return {
      section: undefined,
      sectionLines: [],
      tableLineNumbers: new Set(),
      header: [],
      rows: [],
      diagnostics,
    };
  }

  let sectionEnd = allLines.length;
  activeFence = null;
  for (let i = headingIndex + 1; i < allLines.length; i++) {
    const raw = allLines[i]!;
    if (activeFence !== null) {
      if (isClosingFence(raw, activeFence)) {
        activeFence = null;
      }
      continue;
    }
    const fence = matchOpeningFence(raw);
    if (fence) {
      activeFence = fence;
      continue;
    }
    const headingMatch = /^(#{1,6}) /.exec(raw);
    if (headingMatch && headingMatch[1]!.length <= headingLevel) {
      sectionEnd = i;
      break;
    }
  }

  const sectionLines: { line: number; text: string }[] = [];
  for (let i = headingIndex + 1; i < sectionEnd; i++) {
    sectionLines.push({ line: i + 1, text: allLines[i]! });
  }
  const section = sectionLines
    .map((l) => l.text)
    .join("\n")
    .trim();

  let header: string[] = [];
  const tableRows: { line: number; cells: string[] }[] = [];
  const tableLineNumbers = new Set<number>();
  let state: "before-table" | "expect-separator" | "in-table" | "after-table" = "before-table";
  activeFence = null;

  for (let i = headingIndex + 1; i < sectionEnd; i++) {
    const raw = allLines[i]!;
    const lineNum = i + 1;
    if (activeFence !== null) {
      if (isClosingFence(raw, activeFence)) {
        activeFence = null;
      }
      continue;
    }
    const fence = matchOpeningFence(raw);
    if (fence) {
      activeFence = fence;
      if (state === "expect-separator") {
        diagnostics.push({
          file,
          point: "<table-separator>",
          line: lineNum,
          invariant: `missing markdown separator row after header under "#### ${AUTHORITY_HEADING}"`,
          recovery: `Add a valid "| --- | ... |" separator row immediately after the table header in ${file}.`,
        });
        state = "after-table";
      } else if (state === "in-table") {
        state = "after-table";
      }
      continue;
    }

    const isPipeLine = raw.trim().startsWith("|");
    if (state === "before-table") {
      if (!isPipeLine) continue;
      if (!hasClosingUnescapedPipe(raw)) {
        diagnostics.push({
          file,
          point: "<header>",
          line: lineNum,
          invariant: `table header missing closing unescaped "|"`,
          detail: raw.trim().slice(0, 160),
          recovery: `Add a closing unescaped "|" to the table header on line ${lineNum} of ${file}.`,
        });
      }
      header = splitEscapedPipeRow(raw);
      tableLineNumbers.add(lineNum);
      state = "expect-separator";
    } else if (state === "expect-separator") {
      const cells = isPipeLine ? splitEscapedPipeRow(raw) : [];
      const validSep =
        isPipeLine &&
        hasClosingUnescapedPipe(raw) &&
        cells.length > 0 &&
        cells.length === header.length &&
        cells.every((c) => /^:?-{3,}:?$/.test(c));
      if (!validSep) {
        diagnostics.push({
          file,
          point: "<table-separator>",
          line: lineNum,
          invariant: `missing or malformed markdown separator row after header under "#### ${AUTHORITY_HEADING}"`,
          detail: raw.trim().slice(0, 160),
          recovery: `Add a valid "| --- | ... |" separator row immediately after the table header in ${file}.`,
        });
        return { section, sectionLines, tableLineNumbers, header, rows: [], diagnostics };
      }
      tableLineNumbers.add(lineNum);
      state = "in-table";
    } else if (state === "in-table") {
      if (!isPipeLine) {
        state = "after-table";
        continue;
      }
      const cells = splitEscapedPipeRow(raw);
      if (!hasClosingUnescapedPipe(raw)) {
        diagnostics.push({
          file,
          point: stripBackticks(cells[0] ?? "") || "<row>",
          line: lineNum,
          invariant: `table row missing closing unescaped "|"`,
          detail: raw.trim().slice(0, 160),
          recovery: `Add a closing unescaped "|" to the table row on line ${lineNum} of ${file}.`,
        });
      }
      tableLineNumbers.add(lineNum);
      tableRows.push({ line: lineNum, cells });
    } else if (state === "after-table" && isPipeLine) {
      diagnostics.push({
        file,
        point: "<second-table>",
        line: lineNum,
        invariant: `unexpected second markdown table under "#### ${AUTHORITY_HEADING}"`,
        recovery: `Keep only the single canonical ask-point authority table under "#### ${AUTHORITY_HEADING}" in ${file}.`,
      });
      break;
    }
  }

  if (state === "expect-separator") {
    diagnostics.push({
      file,
      point: "<table-separator>",
      line: headingIndex + 1,
      invariant: `missing markdown separator row after header under "#### ${AUTHORITY_HEADING}"`,
      recovery: `Add a valid "| --- | ... |" separator row immediately after the table header in ${file}.`,
    });
    return { section, sectionLines, tableLineNumbers, header, rows: [], diagnostics };
  }

  if (tableRows.length === 0 && diagnostics.length === 0) {
    diagnostics.push({
      file,
      point: "<table-missing>",
      invariant: `no markdown table rows found under "#### ${AUTHORITY_HEADING}"`,
      line: headingIndex + 1,
      recovery: `Add the six-column canonical ask-point authority table under "#### ${AUTHORITY_HEADING}" in ${file}.`,
    });
    return { section, sectionLines, tableLineNumbers, header, rows: [], diagnostics };
  }

  const rows: AuthorityRow[] = tableRows.map(({ line, cells }) => ({
    line,
    point: stripBackticks(cells[0] ?? ""),
    location: cells[1] ?? "",
    trigger: cells[2] ?? "",
    group: stripBackticks(cells[3] ?? ""),
    attribution: cells[4] ?? "",
    why: cells[5] ?? "",
    cells,
  }));

  return { section, sectionLines, tableLineNumbers, header, rows, diagnostics };
}

/** Check a prose line or table cell for leaked internal references or bare recommendations. */
function checkConsumerCleanProse(
  text: string,
  ctx: {
    file: string;
    point: string;
    line?: number;
    label: string;
    diagnostics: AuthorityDiagnostic[];
  },
): void {
  if (ISSUE_REF_RE.test(text)) {
    ctx.diagnostics.push({
      file: ctx.file,
      point: ctx.point,
      line: ctx.line,
      invariant: `leaked tracker issue reference in ${ctx.label}`,
      detail: text,
      recovery: `Remove #NNNN references from shipped ${ctx.point} in ${ctx.file}.`,
    });
  }
  if (LEGACY_LEDGER_RE.test(text) || INTERNAL_LEDGER_KEY_RE.test(text)) {
    ctx.diagnostics.push({
      file: ctx.file,
      point: ctx.point,
      line: ctx.line,
      invariant: `leaked internal ledger key in ${ctx.label}`,
      detail: text,
      recovery: `Remove internal ledger keys from shipped ${ctx.point} in ${ctx.file}.`,
    });
  }
  if (REPO_ONLY_REF_RE.test(text)) {
    ctx.diagnostics.push({
      file: ctx.file,
      point: ctx.point,
      line: ctx.line,
      invariant: `leaked bkit-repo-only rule or script in ${ctx.label}`,
      detail: text,
      recovery: `Move repo-only classifications out of shipped ${ctx.file} into docs/decisions.jsonl.`,
    });
  }
  if (BARE_RECOMMENDED_NONE_RE.test(text)) {
    ctx.diagnostics.push({
      file: ctx.file,
      point: ctx.point,
      line: ctx.line,
      invariant: `bare "Recommended: none" in ${ctx.label}`,
      detail: text,
      recovery: `Rephrase ${ctx.label} for ${ctx.point} without a bare "Recommended: none".`,
    });
  }
}

/** Validate table structure, unique keys, valid groups, and consumer-clean prose. */
function validateAuthorityTable(md: string, file: string): AuthorityDiagnostic[] {
  const { sectionLines, tableLineNumbers, header, rows, diagnostics } = parseAuthorityTable(
    md,
    file,
  );
  if (diagnostics.length > 0) return diagnostics;

  let seenTable = false;
  for (const { line, text } of sectionLines) {
    if (tableLineNumbers.has(line)) {
      seenTable = true;
      continue;
    }
    checkConsumerCleanProse(text, {
      file,
      point: seenTable ? "<section-prose>" : "<prose-header>",
      line,
      label: seenTable ? "section prose" : "prose header",
      diagnostics,
    });
  }

  if (
    header.length !== EXPECTED_HEADERS.length ||
    EXPECTED_HEADERS.some((h, i) => header[i] !== h)
  ) {
    diagnostics.push({
      file,
      point: "<header>",
      invariant: `expected six-column header ${EXPECTED_HEADERS.join(" | ")}, got ${header.join(" | ")}`,
      recovery: `Align the table header in ${file} to ${EXPECTED_HEADERS.join(" | ")}.`,
    });
  }

  const seen = new Set<string>();
  for (const row of rows) {
    if (row.cells.length !== EXPECTED_HEADERS.length) {
      diagnostics.push({
        file,
        point: row.point || "<empty>",
        line: row.line,
        invariant: `expected ${EXPECTED_HEADERS.length} columns, got ${row.cells.length}`,
        recovery: `Fix column count or escape literal pipes with \\| on line ${row.line} of ${file}.`,
      });
    }
    if (!row.point) {
      diagnostics.push({
        file,
        point: "<empty>",
        line: row.line,
        invariant: "empty Point key",
        recovery: `Assign a namespaced Point key on line ${row.line} of ${file}.`,
      });
    } else if (seen.has(row.point)) {
      diagnostics.push({
        file,
        point: row.point,
        line: row.line,
        invariant: "duplicate Point key",
        recovery: `Remove or rename the duplicate Point key ${row.point} in ${file}.`,
      });
    } else {
      seen.add(row.point);
    }

    if (!VALID_GROUPS.has(row.group)) {
      diagnostics.push({
        file,
        point: row.point || "<empty>",
        line: row.line,
        invariant: `invalid Group "${row.group}" (expected 1, 2, 3, or 4)`,
        recovery: `Set Group to 1, 2, 3, or 4 for ${row.point} in ${file}.`,
      });
    }

    const requiredCells: readonly { colName: string; value: string }[] = [
      { colName: "Location", value: row.location },
      { colName: "Current Wording / Trigger", value: row.trigger },
      { colName: "Managed-Run Attribution", value: row.attribution },
      { colName: "Why", value: row.why },
    ];
    for (const { colName, value } of requiredCells) {
      if (value.trim() === "") {
        diagnostics.push({
          file,
          point: row.point || "<empty>",
          line: row.line,
          invariant: `empty required cell ${colName}`,
          recovery: `Populate ${colName} for ${row.point || "row"} on line ${row.line} of ${file}.`,
        });
      }
    }

    if (row.group === "1" && row.attribution.trim() !== "—") {
      diagnostics.push({
        file,
        point: row.point || "<empty>",
        line: row.line,
        invariant: `Group 1 row requires "—" attribution, got "${row.attribution.trim()}"`,
        recovery: `Set Managed-Run Attribution to "—" for Group 1 row ${row.point} in ${file}.`,
      });
    }

    if (row.group === "3" && !row.attribution.includes("`manage-permission`")) {
      diagnostics.push({
        file,
        point: row.point || "<empty>",
        line: row.line,
        invariant: `Group 3 row requires "\`manage-permission\`" attribution, got "${row.attribution.trim()}"`,
        recovery: `Set Managed-Run Attribution to reference "\`manage-permission\`" for Group 3 row ${row.point} in ${file}.`,
      });
    }

    if (row.group === "4" && row.attribution.trim() !== "`owner`") {
      diagnostics.push({
        file,
        point: row.point || "<empty>",
        line: row.line,
        invariant: `Group 4 row requires "\`owner\`" attribution, got "${row.attribution.trim()}"`,
        recovery: `Set Managed-Run Attribution to "\`owner\`" for Group 4 row ${row.point} in ${file}.`,
      });
    }

    for (const [colIdx, cell] of row.cells.entries()) {
      const colName = EXPECTED_HEADERS[colIdx] ?? `col#${colIdx + 1}`;
      checkConsumerCleanProse(cell, {
        file,
        point: row.point,
        line: row.line,
        label: colName,
        diagnostics,
      });
    }
  }

  if (file === CORE_WORKFLOWS_DOC || file === RENDERED_WORKFLOWS_DOC) {
    const byPoint = new Map(rows.map((r) => [r.point, r]));
    for (const point of REQUIRED_GROUP4_POINTS) {
      if (byPoint.get(point)?.group !== "4") {
        diagnostics.push({
          file,
          point,
          invariant: `missing or misclassified required Group 4 row "${point}"`,
          recovery: `Restore "${point}" as a Group 4 ("owner") row under "#### ${AUTHORITY_HEADING}" in ${file}.`,
        });
      }
    }
    const group4Count = rows.filter((r) => r.group === "4").length;
    if (group4Count !== EXPECTED_GROUP4_COUNT) {
      diagnostics.push({
        file,
        point: "<group-4-count>",
        invariant: `expected exactly ${EXPECTED_GROUP4_COUNT} Group 4 rows, got ${group4Count}`,
        recovery: `Restore the exact ${EXPECTED_GROUP4_COUNT} Group 4 rows under "#### ${AUTHORITY_HEADING}" in ${file}.`,
      });
    }
  }

  return diagnostics;
}

/** Check a Group 4 rule or prompt passage for forbidden manager delegation wording. */
function findGroup4DelegationViolations(
  entries: readonly { file: string; point: string; text: string; permitTestException?: boolean }[],
): AuthorityDiagnostic[] {
  const diagnostics: AuthorityDiagnostic[] = [];
  for (const entry of entries) {
    let scrubbed = entry.permitTestException
      ? entry.text.replaceAll(PERMITTED_TEST_EXCEPTION_PHRASE, "")
      : entry.text;
    if (MANAGER_APPROVAL_POINTS.has(entry.point)) {
      for (const phrase of PERMITTED_MANAGER_APPROVAL_PHRASES) {
        scrubbed = scrubbed.replaceAll(phrase, "");
      }
    }
    const match = GROUP4_DELEGATION_RE.exec(scrubbed);
    if (match) {
      diagnostics.push({
        file: entry.file,
        point: entry.point,
        invariant: `Group 4 surface delegates authority via "${match[0]}"`,
        detail: entry.text.trim().slice(0, 160),
        recovery: `Keep ${entry.point} strictly owner-only in ${entry.file} with no manager delegation.`,
      });
    }
  }
  return diagnostics;
}

function rulesById(rulesMd: string): Map<string, string> {
  const entries = parseRuleEntries(readRepo(INSTRUCTIONS_DOC));
  const bullets = ruleBullets(rulesMd);
  expect(bullets.length, "rules.md bullet count matches instructions.md ## Rules").toBe(
    entries.length,
  );
  return new Map(entries.map((entry, idx) => [entry.name, bullets[idx]!]));
}

function hasBuildSensitiveFileRow(rows: readonly AuthorityRow[]): boolean {
  return rows.some((r) => r.point === "workflow:build.sensitive-file" && r.group === "2");
}

function hasSensitiveFilePromptRow(rows: readonly AuthorityRow[]): boolean {
  const byPoint = new Map(rows.map((r) => [r.point, r]));
  return (
    byPoint.get("prompt:sensitive-file-blocked")?.group === "2" &&
    byPoint.get("prompt:sensitive-file-fix-now")?.group === "2"
  );
}

function findInvalidRuleRows(
  rows: readonly AuthorityRow[],
  entryIds: ReadonlySet<string>,
): string[] {
  return rows
    .filter((row) => row.point.startsWith("rule:") && row.point !== SYNTHETIC_RULE_KEY)
    .filter((row) => !entryIds.has(row.point.slice("rule:".length)))
    .map((row) => row.point);
}

function findUnclassifiedAskRules(
  coreRules: ReadonlyMap<string, string>,
  byPoint: ReadonlyMap<string, AuthorityRow>,
): string[] {
  return [...coreRules.entries()]
    .filter(([, bullet]) => ASK_BEARING_RULE_RE.test(bullet) || STOP_KEYWORD_RE.test(bullet))
    .filter(([ruleId]) => !byPoint.has(`rule:${ruleId}`) && !(ruleId in NON_ASK_RULE_ALLOWLIST))
    .map(([ruleId]) => `rule:${ruleId}`);
}

function group4RuleRowsFrom(rows: readonly AuthorityRow[]): AuthorityRow[] {
  const byPoint = new Map(rows.map((r) => [r.point, r]));
  const result: AuthorityRow[] = [];
  const added = new Set<string>();
  for (const point of REQUIRED_GROUP4_POINTS) {
    if (!point.startsWith("rule:") || point === SYNTHETIC_RULE_KEY) continue;
    result.push(
      byPoint.get(point) ?? {
        line: 0,
        point,
        location: "",
        trigger: "",
        group: "4",
        attribution: "`owner`",
        why: "",
        cells: [],
      },
    );
    added.add(point);
  }
  for (const row of rows) {
    if (
      row.group === "4" &&
      row.point.startsWith("rule:") &&
      row.point !== SYNTHETIC_RULE_KEY &&
      !added.has(row.point)
    ) {
      result.push(row);
      added.add(row.point);
    }
  }
  return result;
}

function findSensitiveFileBlockedLine(content: string): string | undefined {
  return content.split("\n").find((l) => l.includes("Sensitive files:") && l.includes("BLOCKED"));
}

function readMarkdownDir(dir: string): { file: string; content: string }[] {
  return fs
    .readdirSync(path.join(REPO_ROOT, dir))
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => ({
      file: path.posix.join(dir, file),
      content: readRepo(path.posix.join(dir, file)),
    }));
}

function withRowGroup(rows: readonly AuthorityRow[], point: string, group: string): AuthorityRow[] {
  return rows.map((row) => (row.point === point ? { ...row, group } : row));
}

function group4PromptCoverageText(rows: readonly AuthorityRow[]): string {
  return rows
    .filter(
      (r) =>
        (r.group === "4" && r.point.startsWith("prompt:")) ||
        r.point === "prompt:sensitive-file-blocked",
    )
    .map((r) => `${r.location} ${r.trigger}`)
    .join("\n");
}

function matchingSurfaces<T extends { file: string; text: string }>(
  surfaces: readonly T[],
  fileSuffix: string,
  textNeedle: string,
): T[] {
  return surfaces.filter((s) => s.file.endsWith(fileSuffix) && s.text.includes(textNeedle));
}

interface Group4Surface {
  file: string;
  point: string;
  text: string;
  permitTestException?: boolean;
}

const KNOWN_PAUSE_QUESTION_POINTS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  "bkit-build.md": {
    PLAN_REVIEW: "ask:build.plan",
    VERIFY_GAPS: "ask:build.verify",
    CHALLENGE: "ask:build.challenge",
    TESTS_LOOP: "ask:build.tests",
    UNPROVEN: "workflow:build.test-exception",
    CHECK_HARM: "workflow:build.check-harm",
    UNSETTLED: "workflow:build.unsettled",
  },
};

const KNOWN_QUESTION_HEADING_POINTS: Readonly<Record<string, string>> = {
  Issue: "workflow:startup.pre-status",
  Branch: "workflow:startup.pre-status",
  "CI run": "workflow:debug.ci-run",
  "Sensitive file": "workflow:debug.sensitive-file",
  Merge: "ask:ship.merge",
  "Draft acceptance scenario": "ask:design.grill",
};

const KNOWN_ACTION_NEEDED_POINTS: Readonly<Record<string, string>> = {
  "Branch name": "workflow:startup.pre-status",
  "Issue reference": "workflow:startup.pre-status",
  "Foreign path": "workflow:debug.foreign-path",
};

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function hasRowForWorkflowPoint(
  rows: readonly AuthorityRow[],
  basename: string,
  point: string | undefined,
): boolean {
  if (!point) return false;
  return rows.some((r) => r.point === point && r.location.includes(basename));
}

function hasRowForWorkflowReason(
  rows: readonly AuthorityRow[],
  basename: string,
  reason: string,
): boolean {
  const escaped = escapeRegExp(reason);
  const triggerRe = new RegExp(`reason=${escaped}\\b|reason=[\\w-]+\`?\\s+or\\s+\`?${escaped}\\b`);
  return rows.some((r) => r.location.includes(basename) && triggerRe.test(r.trigger));
}

function hasRowForPauseQuestion(
  rows: readonly AuthorityRow[],
  basename: string,
  value: string,
): boolean {
  const mappedPoint = KNOWN_PAUSE_QUESTION_POINTS[basename]?.[value];
  if (hasRowForWorkflowPoint(rows, basename, mappedPoint)) return true;
  const escaped = escapeRegExp(value);
  const explicitPauseRe = new RegExp(
    `(?:\`?PAUSE_QUESTION\`?\\s*=\\s*\`${escaped}\`|\`${escaped}\`\\s+(?:hard-blocker\\s+)?pause\\b)`,
  );
  return rows.some((r) => r.location.includes(basename) && explicitPauseRe.test(r.trigger));
}

function joinContinuedLines(content: string): { lineNum: number; text: string }[] {
  const rawLines = content.split("\n");
  const logical: { lineNum: number; text: string }[] = [];
  for (let idx = 0; idx < rawLines.length; idx++) {
    const startLine = idx + 1;
    let text = rawLines[idx]!;
    while (/\\\s*$/.test(text) && idx + 1 < rawLines.length) {
      idx++;
      text = `${text.replace(/\\\s*$/, "")} ${rawLines[idx]!.trim()}`;
    }
    logical.push({ lineNum: startLine, text });
  }
  return logical;
}

const OWNER_PAUSE_TYPE_RE = /--type(?:=|\s+)(?:"owner-pause"|'owner-pause'|owner-pause)(?=\s|$|`)/;
const OWNER_PAUSE_REASON_RE =
  /--field(?:=|\s+)(?:"reason=([\w-]+)"|'reason=([\w-]+)'|reason=(?:"([\w-]+)"|'([\w-]+)'|([\w-]+)))/g;
const PROSE_REASON_RE = /\breason=(?:"([\w-]+)"|'([\w-]+)'|([\w-]+))/g;

function findUnclassifiedWorkflowPauses(
  workflows: readonly { file: string; content: string }[],
  rows: readonly AuthorityRow[],
): AuthorityDiagnostic[] {
  const diagnostics: AuthorityDiagnostic[] = [];
  const seen = new Set<string>();

  const recordUnclassified = (
    file: string,
    line: number,
    kind: string,
    token: string,
    detail: string,
  ): void => {
    const dedupeKey = `${file}:${kind}:${token}`;
    if (seen.has(dedupeKey)) return;
    seen.add(dedupeKey);
    diagnostics.push({
      file,
      point: `${kind}:${token}`,
      line,
      invariant: `unclassified workflow ${kind} "${token}" in ${path.posix.basename(file)}`,
      detail: detail.trim().slice(0, 160),
      recovery: `Classify ${kind} "${token}" for ${path.posix.basename(file)} in ${CORE_WORKFLOWS_DOC} under "#### ${AUTHORITY_HEADING}".`,
    });
  };

  for (const workflow of workflows) {
    const basename = path.posix.basename(workflow.file);
    for (const { lineNum, text: line } of joinContinuedLines(workflow.content)) {
      for (const match of line.matchAll(/`?PAUSE_QUESTION`?\s*=\s*`?([A-Z][A-Z0-9_]*)`?/g)) {
        const value = match[1]!;
        if (!hasRowForPauseQuestion(rows, basename, value)) {
          recordUnclassified(workflow.file, lineNum, "PAUSE_QUESTION", value, line);
        }
      }

      for (const match of line.matchAll(/\*\*Q(?:\d+|\{n\})\s*—\s*([^:*]+):\*\*/g)) {
        const label = match[1]!.trim();
        if (/[{}]/.test(label)) continue;
        const mappedPoint = KNOWN_QUESTION_HEADING_POINTS[label];
        if (!hasRowForWorkflowPoint(rows, basename, mappedPoint)) {
          recordUnclassified(workflow.file, lineNum, "question-heading", label, line);
        }
      }

      for (const match of line.matchAll(/\*\*Action needed\s*—\s*([^:*]+):\*\*/g)) {
        const label = match[1]!.trim();
        const mappedPoint = KNOWN_ACTION_NEEDED_POINTS[label];
        if (!hasRowForWorkflowPoint(rows, basename, mappedPoint)) {
          recordUnclassified(workflow.file, lineNum, "action-needed", label, line);
        }
      }

      let matchedOwnerPauseReason = false;
      if (OWNER_PAUSE_TYPE_RE.test(line)) {
        for (const match of line.matchAll(OWNER_PAUSE_REASON_RE)) {
          matchedOwnerPauseReason = true;
          const reason = match[1] ?? match[2] ?? match[3] ?? match[4] ?? match[5]!;
          if (!hasRowForWorkflowReason(rows, basename, reason)) {
            recordUnclassified(workflow.file, lineNum, "owner-pause", reason, line);
          }
        }
      }
      if (
        !matchedOwnerPauseReason &&
        /\breason=(?:"[\w-]+"|'[\w-]+'|[\w-]+)/.test(line) &&
        /\b(?:wait|end turn|pause)\b/i.test(line)
      ) {
        for (const match of line.matchAll(PROSE_REASON_RE)) {
          const reason = match[1] ?? match[2] ?? match[3]!;
          if (!hasRowForWorkflowReason(rows, basename, reason)) {
            recordUnclassified(workflow.file, lineNum, "prose-wait", reason, line);
          }
        }
      }
    }
  }

  return diagnostics;
}

function collectGroup4PromptSurfaces(
  promptFiles: readonly { file: string; content: string }[],
): Group4Surface[] {
  const surfaces: Group4Surface[] = [];
  for (const { file, content } of promptFiles) {
    const lines = content.split("\n");

    const testExceptionLines = lines.filter((l) => l.includes("TEST EXCEPTION"));
    for (const text of testExceptionLines) {
      surfaces.push({
        file,
        point: "workflow:build.test-exception",
        text,
        permitTestException: true,
      });
    }

    const sensitiveFileLines = lines.filter(
      (l) =>
        l.includes("Sensitive-file changes") ||
        (l.includes("Sensitive files:") && l.includes("BLOCKED")) ||
        /edits a sensitive file/i.test(l),
    );
    for (const text of sensitiveFileLines) {
      surfaces.push({ file, point: "prompt:sensitive-file-blocked", text });
    }

    const fixNowLines = lines.filter((l) =>
      l.includes("Proceed only when `bkit decisions answers`"),
    );
    for (const text of fixNowLines) {
      surfaces.push({ file, point: "prompt:sensitive-file-fix-now", text });
    }

    const confirmationLines = lines.filter((l) => /human-confirmation (?:boxes|checkbox)/i.test(l));
    for (const text of confirmationLines) {
      surfaces.push({ file, point: "prompt:plan-confirmation-boxes", text });
    }

    const immutabilityLines = lines.filter((l) => l.includes("`decided.by` `owner`"));
    for (const text of immutabilityLines) {
      surfaces.push({ file, point: "prompt:owner-decision-immutability", text });
    }
  }
  return surfaces;
}

function collectIndentedBlock(lines: readonly string[], startIdx: number): number[] {
  const baseIndent = lines[startIdx]!.match(/^(\s*)/)![1]!.length;
  const indices = [startIdx];
  for (let i = startIdx + 1; i < lines.length; i++) {
    const line = lines[i]!;
    if (line.trim() === "") {
      let nextNonBlank = i + 1;
      while (nextNonBlank < lines.length && lines[nextNonBlank]!.trim() === "") nextNonBlank++;
      if (nextNonBlank >= lines.length) break;
      const nextIndent = lines[nextNonBlank]!.match(/^(\s*)/)![1]!.length;
      if (nextIndent <= baseIndent) break;
      indices.push(i);
      continue;
    }
    const indent = line.match(/^(\s*)/)![1]!.length;
    if (indent <= baseIndent) break;
    indices.push(i);
  }
  return indices;
}

function collectGroup4WorkflowSurfaces(
  workflows: readonly { file: string; content: string }[],
): Group4Surface[] {
  const surfaces: Group4Surface[] = [];
  for (const { file, content } of workflows) {
    const basename = path.posix.basename(file);
    const lines = content.split("\n");
    const seen = new Set<string>();

    const pushLine = (point: string, idx: number, textOverride?: string): void => {
      const text = textOverride ?? lines[idx]!;
      if (text.trim() === "") return;
      const key = `${point}:${idx}`;
      if (seen.has(key)) return;
      seen.add(key);
      surfaces.push({ file, point, text });
    };

    for (let i = 0; i < lines.length; i++) {
      if (/reason=escalate/.test(lines[i]!)) {
        pushLine("workflow:failure.escalate", i);
      }
    }

    if (basename === "bkit-ship.md") {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]!;
        if (/^##\s+.*Confirm Assumed Items/.test(line)) {
          pushLine("workflow:ship.confirm-assumed", i);
          for (let j = i + 1; j < lines.length && !/^##\s+/.test(lines[j]!); j++) {
            pushLine("workflow:ship.confirm-assumed", j);
          }
        } else if (/Confirm Assumed Items|reason=assumed/.test(line)) {
          pushLine("workflow:ship.confirm-assumed", i);
        }
      }
    }

    if (basename === "bkit-build.md") {
      const ownerOverrideOrWaiverRe =
        /\bwaivers?\b|--by=(?:owner|manager)|hard[\s-]blocker|accepted by owner|owner(?:'s)?\s+approval|\*\*Accept\*\*\s+by\s+the\s+owner/i;
      const permittedAcceptVerifiedClauseRe =
        /\(written by a manager with a live[\s-]verified test proof\)/i;
      const permittedAttendedUnprovenClauseRe =
        /\(manager may close live[\s-]verified proofs via `decisions apply`\)/i;
      const hasSingleNegatedTestException = (line: string): boolean => {
        const matches = [...line.matchAll(/TEST EXCEPTION/gi)];
        if (matches.length !== 1) return false;
        const before = line.slice(0, matches[0]!.index);
        const negationMatch = /\bwrite no\b([^;\n]*)$/i.exec(before);
        if (!negationMatch) return false;
        return !/\b(?:write|writes|add|adds|record|records|apply|applies)\b/i.test(
          negationMatch[1]!,
        );
      };
      const isAllowedAcceptVerifiedLine = (line: string): boolean =>
        /^\s*-\s+\*\*Accept \(verified\)\*\*/.test(line) &&
        hasSingleNegatedTestException(line) &&
        !ownerOverrideOrWaiverRe.test(line);
      const isAllowedAttendedUnprovenLine = (line: string): boolean =>
        /`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?\s+\*\*and\*\*\s+`?RUNTIME_HEADLESS`?\s*=\s*`?false`?/.test(
          line,
        ) &&
        /→[^\n]*\bstep 4\b/i.test(line) &&
        !/TEST EXCEPTION/i.test(line) &&
        !ownerOverrideOrWaiverRe.test(line);
      const scrubVerifiedProofClause = (line: string): string => {
        if (isAllowedAcceptVerifiedLine(line)) {
          return line.replace(permittedAcceptVerifiedClauseRe, "");
        }
        if (isAllowedAttendedUnprovenLine(line)) {
          return line.replace(permittedAttendedUnprovenClauseRe, "");
        }
        return line;
      };
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]!;
        if (/`?PAUSE_QUESTION`?\s*=\s*`?PLAN_REVIEW`?/.test(line)) {
          pushLine("ask:build.plan", i);
        }
        if (/`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?|TEST EXCEPTION|test exception/i.test(line)) {
          pushLine("workflow:build.test-exception", i, scrubVerifiedProofClause(line));
        }
        if (/`?PAUSE_QUESTION`?\s*=\s*`?CHECK_HARM`?/.test(line)) {
          pushLine("workflow:build.check-harm", i);
        }
        if (/`?PAUSE_QUESTION`?\s*=\s*`?UNSETTLED`?/.test(line)) {
          pushLine("workflow:build.unsettled", i);
        }
        if (
          /Sensitive files: \{file\} not approved|Sensitive files: \{file\} not named in the plan|`Sensitive files` (?:item|gap)|APPROVED_SENSITIVE/.test(
            line,
          )
        ) {
          pushLine("workflow:build.sensitive-file", i);
        }
        if (/^\s*-\s+\*\*Accept\*\*\s+by\s+the\s+owner/i.test(line)) {
          for (const idx of collectIndentedBlock(lines, i)) {
            pushLine("workflow:build.hard-blocker-accept", idx);
          }
        } else if (
          /\*\*Accept\*\* by the owner|accepted by owner|Acceptances written only on the owner's approval|--by=(?:owner|manager)|hard blocker with options `Accept`/i.test(
            line,
          )
        ) {
          pushLine("workflow:build.hard-blocker-accept", i);
        }
      }
    }

    if (basename === "bkit-debug.md") {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]!;
        if (/^\d+\.\s+.*(?:SENSITIVE_APPROVED|Sensitive files: \{file\} not approved)/.test(line)) {
          for (const idx of collectIndentedBlock(lines, i)) {
            pushLine("workflow:debug.sensitive-file", idx);
          }
        } else if (
          /\*\*Q1 — Sensitive file:\*\*|Sensitive files: \{file\} not approved|SENSITIVE_APPROVED/.test(
            line,
          )
        ) {
          pushLine("workflow:debug.sensitive-file", i);
        }
      }
    }

    if (basename === "bkit-design.md" || basename === "bkit-plan.md") {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]!;
        if (/^\d+\.\s+.*answers?.*`Open Questions`/i.test(line)) {
          for (const idx of collectIndentedBlock(lines, i)) {
            pushLine("workflow:post-summary.open-questions", idx);
          }
        } else if (line.includes("answered by owner:")) {
          pushLine("workflow:post-summary.open-questions", i);
        }
      }
    }
  }
  return surfaces;
}

describe("managed-run ask-point authority", () => {
  it("canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose", () => {
    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    const diagnostics = validateAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);

    const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
    const byGroup = {
      "1": rows.filter((r) => r.group === "1"),
      "2": rows.filter((r) => r.group === "2"),
      "3": rows.filter((r) => r.group === "3"),
      "4": rows.filter((r) => r.group === "4"),
    };

    expect(byGroup["1"]).toHaveLength(8);
    expect(byGroup["2"]).toHaveLength(25);
    expect(byGroup["3"]).toHaveLength(1);
    expect(byGroup["4"]).toHaveLength(EXPECTED_GROUP4_COUNT);

    const byPoint = new Map(rows.map((r) => [r.point, r]));
    expect(byPoint.has("rule:ci-edits")).toBe(false);
    expect(byPoint.get("rule:sensitive-files")?.group).toBe("2");
    expect(byPoint.get("rule:commits")?.attribution).toBe("—");

    // Verify escaped pipe and literal em-dash preservation plus structured diagnostics on malformed rows.
    const synthetic = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:good` | `.agents/rules.md` | Uses `a \\| b` trigger | `1` | — | Clean prose. |",
      "| `rule:good` | `.agents/rules.md` | Duplicate key with #1153 and bkit:text:ceiling | `5` | `owner` | Leaky row. |",
    ].join("\n");
    const parsedSynthetic = parseAuthorityTable(synthetic, "synthetic.md");
    expect(parsedSynthetic.rows[0]?.trigger).toBe("Uses `a | b` trigger");
    expect(parsedSynthetic.rows[0]?.attribution).toBe("—");

    const syntheticDiags = validateAuthorityTable(synthetic, "synthetic.md");
    expect(syntheticDiags.map((d) => d.invariant)).toEqual(
      expect.arrayContaining([
        "duplicate Point key",
        'invalid Group "5" (expected 1, 2, 3, or 4)',
        "leaked tracker issue reference in Current Wording / Trigger",
        "leaked bkit-repo-only rule or script in Current Wording / Trigger",
      ]),
    );
    for (const diag of syntheticDiags) {
      expect(diag.file).toBe("synthetic.md");
      expect(diag.point).toBe("rule:good");
      expect(diag.recovery.length).toBeGreaterThan(10);
    }
  });

  it("every ASK_POINTS entry and workflow wait maps to a classified row", () => {
    const ownerWaitSource = readRepo(".bkit/core/engine/audits/workflows/owner-wait-rows.test.ts");
    expect(ownerWaitSource).toContain(`const PRE_STATUS_WAIT = "${PRE_STATUS_WAIT}";`);

    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);

    const byPoint = new Map(rows.map((r) => [r.point, r]));

    for (const point of ASK_POINTS) {
      const key = `ask:${point}`;
      expect(byPoint.get(key)?.group, `missing or misclassified ${key}`).toBe(
        ASK_POINT_EXPECTED_GROUP[point],
      );
    }

    // Required Group 2 non-ASK_POINTS workflow waits (including Q1=A and Q2=A).
    expect(byPoint.get("workflow:debug.foreign-path")?.group).toBe("2");
    expect(byPoint.get("workflow:debug.ci-run")?.group).toBe("2");
    expect(byPoint.get("workflow:startup.pre-status")?.group).toBe("2");

    // Required Group 4 workflow waits and stops.
    expect(byPoint.get("ask:build.plan")?.group).toBe("2");
    expect(byPoint.get("workflow:failure.escalate")?.group).toBe("4");
    expect(byPoint.has("workflow:ship.confirm-assumed")).toBe(false);
    expect(byPoint.get("workflow:build.test-exception")?.group).toBe("4");
    expect(byPoint.get("workflow:build.hard-blocker-accept")?.group).toBe("4");
    expect(byPoint.get("workflow:post-summary.open-questions")?.group).toBe("4");
    expect(byPoint.get("workflow:debug.sensitive-file")?.group).toBe("2");

    // Verify landed build sensitive-file, CHECK_HARM, UNSETTLED, and sensitive-file prompt clauses are classified.
    expect(
      hasBuildSensitiveFileRow(rows),
      "bkit-build.md Sensitive files Decision Pause items must have a Group 2 row",
    ).toBe(true);
    expect(
      byPoint.get("workflow:build.check-harm")?.group === "4",
      "bkit-build.md CHECK_HARM hard-blocker pause must have a Group 4 row",
    ).toBe(true);
    expect(
      byPoint.get("workflow:build.unsettled")?.group === "4",
      "bkit-build.md UNSETTLED hard-blocker pause must have a Group 4 row",
    ).toBe(true);
    expect(
      hasSensitiveFilePromptRow(rows),
      "sensitive-file prompt clauses must have their row(s)",
    ).toBe(true);

    // Scan live workflow files to ensure every wait/pause site corresponds to the mapped rows above.
    const workflowFiles = fs
      .readdirSync(path.join(REPO_ROOT, WORKFLOWS_DIR))
      .filter((f) => f.endsWith(".md"))
      .sort();
    const knownReasons = new Set([
      "decision",
      "grill",
      "draft",
      "loop",
      "foreign-path",
      "assumed",
      "merge",
      "escalate",
    ]);
    const workflowContents = workflowFiles.map((file) => ({
      file,
      content: readRepo(path.posix.join(WORKFLOWS_DIR, file)),
    }));
    const observedReasons = new Set(
      workflowContents.flatMap(({ content }) =>
        [...content.matchAll(/--workflow=\w+ --type=owner-pause --field=reason=([\w-]+)/g)].map(
          (m) => m[1]!,
        ),
      ),
    );
    const preStatusWorkflows = workflowContents
      .filter(({ content }) => content.includes(PRE_STATUS_WAIT))
      .map(({ file }) => file);

    expect([...observedReasons].filter((r) => !knownReasons.has(r))).toEqual([]);
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-design.md`)).toContain("reason=draft");
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-debug.md`)).toContain("**Q1 — CI run:**");
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-debug.md`)).toContain("**Q1 — Sensitive file:**");
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain(
      "`PAUSE_QUESTION` = `PLAN_REVIEW`",
    );
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `UNPROVEN`");
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `CHECK_HARM`");
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-build.md`)).toContain("`PAUSE_QUESTION` = `UNSETTLED`");
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-design.md`)).toContain("answered by owner:");
    expect(readRepo(`${WORKFLOWS_DIR}/bkit-plan.md`)).toContain("answered by owner:");
    expect(preStatusWorkflows).toEqual([
      "bkit-build.md",
      "bkit-debug.md",
      "bkit-design.md",
      "bkit-plan.md",
      "bkit-ship.md",
    ]);
  });

  it("every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist", () => {
    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);

    const ruleEntries = parseRuleEntries(readRepo(INSTRUCTIONS_DOC));
    const entryIds = new Set(ruleEntries.map((e) => e.name));
    const coreRules = rulesById(readRepo(CORE_RULES_DOC));
    const byPoint = new Map(rows.map((r) => [r.point, r]));

    // Every rule:* row in the table must exist in instructions.md ## Rules, except the synthetic consumer fail-closed key.
    expect(byPoint.get(SYNTHETIC_RULE_KEY)?.group).toBe("4");
    expect(entryIds.has(SYNTHETIC_RULE_KEY.slice("rule:".length))).toBe(false);
    expect(byPoint.get("rule:commit-only-your-files")?.group).toBe("2");
    expect(byPoint.get("rule:sensitive-files")?.group).toBe("2");

    expect(findInvalidRuleRows(rows, entryIds)).toEqual([]);

    // Every ask-bearing bullet in .bkit/core/.agents/rules.md must be classified or explicitly allowlisted.
    expect(findUnclassifiedAskRules(coreRules, byPoint)).toEqual([]);

    // Every non-ask allowlist entry must exist and pass its content guard.
    for (const [ruleId, { guard, reason }] of Object.entries(NON_ASK_RULE_ALLOWLIST)) {
      const bullet = coreRules.get(ruleId);
      expect(bullet, `allowlisted rule "${ruleId}" missing from rules.md`).toBeDefined();
      expect(
        guard.test(bullet!),
        `allowlisted non-ask rule "${ruleId}" (${reason}) gained ask/confirm wording: ${bullet}`,
      ).toBe(false);
    }
  });

  it("the table and the engine agree on every point the manager decides", () => {
    const rel = "docs/plans/202612/logs/7-x/build-decision-1-1.md";
    const pause = [
      "Question: VERIFY_GAPS",
      "From: verify",
      "Group: 1",
      "",
      "**Q1 — Task 3 — scripts/gate/check.mjs — Sensitive files:** Approve this change?",
      "A) Accept — the item is recorded as accepted",
      "B) Fix now — a fix task is added to the plan",
      "Recommended: none — only you can approve a sensitive-file change",
      "Default if unanswered: the run waits for you",
      "",
    ].join("\n");
    const read = readOnly(rel, pause);
    const [item] = decisionItems(read, rel);
    const engine = whoMayAnswer(read, rel, item!, "Fix now");
    expect(engine).toEqual({ by: "manager", point: "workflow:build.sensitive-file" });

    const moved = [
      engine.point,
      "workflow:debug.sensitive-file",
      "rule:sensitive-files",
      "prompt:sensitive-file-blocked",
    ];
    for (const doc of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC]) {
      const { rows, diagnostics } = parseAuthorityTable(readRepo(doc), doc);
      expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
      const byPoint = new Map(rows.map((r) => [r.point, r]));
      for (const point of moved) {
        const row = byPoint.get(point);
        expect(row, `${doc}: missing ${point} row`).toBeDefined();
        expect.soft(row!.group, `${doc}: ${point} group`).toBe("2");
        expect.soft(stripBackticks(row!.attribution), `${doc}: ${point}`).not.toBe("owner");
        expect.soft(row!.attribution, `${doc}: ${point}`).toContain("manager");
      }
      // What the engine keeps for the owner stays in Group 4.
      for (const point of Object.values(OWNER_ONLY_QUESTIONS)) {
        expect(byPoint.get(point)?.group, `${doc}: ${point}`).toBe("4");
      }
    }
  });

  it("the sensitive-file Fix now row is the manager's and the pause rows say what the engine cannot recognise", () => {
    for (const doc of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC]) {
      const { rows } = parseAuthorityTable(readRepo(doc), doc);
      const byPoint = new Map(rows.map((r) => [r.point, r]));
      const blocked = byPoint.get("prompt:sensitive-file-blocked");
      const fixNow = byPoint.get("prompt:sensitive-file-fix-now");
      expect(blocked, `${doc}: missing prompt:sensitive-file-blocked row`).toBeDefined();
      expect(fixNow, `${doc}: missing prompt:sensitive-file-fix-now row`).toBeDefined();
      expect.soft(fixNow!.group, `${doc}: Fix now group`).toBe("2");
      expect.soft(fixNow!.attribution, `${doc}: Fix now record`).toBe(blocked!.attribution);
      // The last column stays as it was.
      expect
        .soft(fixNow!.why, `${doc}: Fix now reason`)
        .toBe(
          "The override takes only a recorded answer: the owner's, or a manager's that the engine allowed.",
        );
      for (const point of ["workflow:build.sensitive-file", "workflow:debug.sensitive-file"]) {
        const why = byPoint.get(point)?.why;
        expect.soft(why, `${doc}: ${point}`).toMatch(/recogni[sz]es by name/);
        expect.soft(why, `${doc}: ${point}`).toMatch(/asks the owner about any other/);
      }
    }
  });

  it("the sensitive-file rows name host permission and hook registration files", () => {
    for (const doc of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC]) {
      const { rows } = parseAuthorityTable(readRepo(doc), doc);
      const byPoint = new Map(rows.map((r) => [r.point, r]));
      for (const point of ["workflow:build.sensitive-file", "workflow:debug.sensitive-file"]) {
        expect
          .soft(byPoint.get(point)?.why, `${doc}: ${point}`)
          .toContain("host permission and hook registration files");
      }
    }
  });

  it("plan review is owner-only only when saved ask is enabled", () => {
    const core = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
    const rendered = parseAuthorityTable(readRepo(RENDERED_WORKFLOWS_DOC), RENDERED_WORKFLOWS_DOC);
    for (const { rows } of [core, rendered]) {
      const row = rows.find((r) => r.point === "ask:build.plan");
      expect(row, "missing ask:build.plan row").toBeDefined();
      // An enabled plan review is answered by the manager, not held for the owner.
      expect(row!.group).toBe("2");
      expect(stripBackticks(row!.attribution)).toBe("manager");
      const prose = `${row!.trigger} ${row!.why}`;
      expect(prose).toMatch(/saved `?ask`?[^.|]*(true|enabled)|`?ask`? (is )?(true|enabled)/i);
      expect(prose).toMatch(/headless/i);
      expect(prose).toMatch(/disabled|false|off|unreviewed/i);
      expect(prose).toMatch(/Decision order/);
      expect(prose).toMatch(/by: manager/);
      // The owner is asked only in the escalation cases.
      expect(prose).toMatch(/owner/i);
      expect(prose).toMatch(/unsure|escalat|no recommended option|cannot classify/i);
      expect(prose).not.toMatch(/only the owner answers/i);
      // Safety rows stay owner-only.
      for (const point of ["workflow:build.test-exception", "workflow:build.hard-blocker-accept"]) {
        const safety = rows.find((r) => r.point === point);
        expect(safety, `missing ${point} row`).toBeDefined();
        expect(safety!.group, `${point} left Group 4`).toBe("4");
        expect(stripBackticks(safety!.attribution)).toBe("owner");
      }
    }
    expect(rendered.rows.find((r) => r.point === "ask:build.plan")?.cells).toEqual(
      core.rows.find((r) => r.point === "ask:build.plan")?.cells,
    );
    // The Owner-only questions clause no longer lists the plan review.
    const ownerOnly = readRepo(".agents/rules.md")
      .split("\n")
      .filter((line) => line.includes("Owner-only questions"))
      .join("\n");
    expect(ownerOnly).not.toMatch(/a plan review whose `?ask`? is `?true`?/);
  });

  it("ship and local landing report assumptions without another question", () => {
    const core = readRepo(CORE_WORKFLOWS_DOC);
    const { rows } = parseAuthorityTable(core, CORE_WORKFLOWS_DOC);
    expect(rows.map((r) => r.point)).not.toContain("workflow:ship.confirm-assumed");
    expect(rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);
    expect(core).not.toMatch(/Confirm assumed accepts before shipping/);
    expect(core).not.toMatch(/`reason=assumed`/);
    // Local landing follows ship's list-and-defer route, in one sentence.
    expect(core).toMatch(/local landing[^\n.]*(lists?|reports?)[^\n.]*defer/i);
    expect(core).toMatch(/local landing[^\n]*(without|never)[^\n]*(ask|question)/i);
    const ship = readRepo(".bkit/core/workflows/bkit-ship.md");
    expect(ship).not.toMatch(/reason=assumed/);
    expect(ship).not.toMatch(/Confirm Assumed Items/);
  });

  it("local landing claims a deferral only where a command writes it", () => {
    const command = "decisions pending --defer --root=<worktree>";
    for (const doc of [CORE_WORKFLOWS_DOC, "docs/observability.md"]) {
      const claims = readRepo(doc)
        .split("\n")
        .filter((line) => /local landing.*defer/i.test(line));
      expect(claims.length, `${doc}: no line says local landing defers`).toBeGreaterThan(0);
      for (const line of claims) {
        expect(
          line,
          `${doc}: local landing claims a deferral without naming \`${command}\``,
        ).toContain(command);
      }
    }
  });

  it("rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table", () => {
    const coreParsed = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
    const renderedParsed = parseAuthorityTable(
      readRepo(RENDERED_WORKFLOWS_DOC),
      RENDERED_WORKFLOWS_DOC,
    );

    expect(coreParsed.diagnostics, JSON.stringify(coreParsed.diagnostics, null, 2)).toEqual([]);
    expect(renderedParsed.diagnostics, JSON.stringify(renderedParsed.diagnostics, null, 2)).toEqual(
      [],
    );
    expect(renderedParsed.rows.length).toBeGreaterThan(0);
    expect(renderedParsed.rows.map((r) => r.cells)).toEqual(coreParsed.rows.map((r) => r.cells));
    expect(renderedParsed.section).toBe(coreParsed.section);
  });

  it("Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager", () => {
    const renderedRules = rulesById(readRepo(RENDERED_RULES_DOC));

    for (const ruleId of [
      "decide-or-ask",
      "auto-apply",
      "tracker-issue-creation",
      "commit-only-your-files",
    ]) {
      const bullet = renderedRules.get(ruleId);
      expect(bullet, `missing rule "${ruleId}" in ${RENDERED_RULES_DOC}`).toBeDefined();
      expect(bullet, `${ruleId} must reference active managed-run marker`).toContain(
        "bkit-outbox/manage/*/active",
      );
      expect(bullet, `${ruleId} must bind exception to a registered child FID`).toMatch(
        /child FID|bound to/i,
      );
    }

    const fixCodeRule = renderedRules.get("fix-code-not-gates");
    expect(fixCodeRule).toBeDefined();
    expect(fixCodeRule).toContain("in an active managed run");
    expect(fixCodeRule).toContain("per-file / per-rule");

    for (const prompt of [
      "bkit-build-plan-tasks.md",
      "bkit-build-plan-tests.md",
      "bkit-build-plan-gaps-remediate.md",
    ]) {
      const lines = readRepo(`${PROMPTS_DIR}/${prompt}`).split("\n");
      const optOutLine = lines.find((l) => l.includes("Add an opt-out only when"));
      expect(optOutLine, `missing gate-opt-out-forbidden line in ${prompt}`).toBeDefined();
      expect(optOutLine, `${prompt} opt-out clause must accept owner|manager`).toContain(
        "by `owner|manager`",
      );
    }

    for (const prompt of ["bkit-build-plan-gaps-remediate.md", "bkit-debug-failure-diagnose.md"]) {
      const lines = readRepo(`${PROMPTS_DIR}/${prompt}`).split("\n");
      const overrideLine = lines.find((l) =>
        l.includes("run `bkit decisions answers --file=<it>`"),
      );
      expect(overrideLine, `missing decision-record-owner-words line in ${prompt}`).toBeDefined();
      expect(overrideLine, `${prompt} decision-record clause must accept owner|manager`).toContain(
        "`by` = `owner|manager`",
      );
    }
  });

  it("Group 4 rules and prompts never delegate authority to the manager", () => {
    const renderedParsed = parseAuthorityTable(
      readRepo(RENDERED_WORKFLOWS_DOC),
      RENDERED_WORKFLOWS_DOC,
    );
    expect(renderedParsed.diagnostics, JSON.stringify(renderedParsed.diagnostics, null, 2)).toEqual(
      [],
    );

    const group4RuleRows = group4RuleRowsFrom(renderedParsed.rows);
    expect(group4RuleRows.length).toBeGreaterThanOrEqual(10);
    expect(group4RuleRows.map((r) => r.point)).not.toContain("rule:sensitive-files");

    const renderedRules = rulesById(readRepo(RENDERED_RULES_DOC));
    const surfaces: {
      file: string;
      point: string;
      text: string;
      permitTestException?: boolean;
    }[] = [];

    for (const row of group4RuleRows) {
      const ruleId = row.point.slice("rule:".length);
      const bullet = renderedRules.get(ruleId);
      expect(bullet, `missing Group 4 rule "${ruleId}" in ${RENDERED_RULES_DOC}`).toBeDefined();
      surfaces.push({ file: RENDERED_RULES_DOC, point: row.point, text: bullet! });
    }

    // Targeted Group 4 prompt clauses: TEST EXCEPTION, confirmation boxes, owner decision immutability, sensitive files.
    for (const prompt of [
      "bkit-build-plan-tasks.md",
      "bkit-build-plan-tests.md",
      "bkit-plan-generate.md",
      "bkit-plan-update.md",
    ]) {
      const file = `${PROMPTS_DIR}/${prompt}`;
      const line = readRepo(file)
        .split("\n")
        .find((l) => l.startsWith("- **TEST EXCEPTION:**"));
      expect(line, `missing TEST EXCEPTION clause in ${file}`).toBeDefined();
      surfaces.push({
        file,
        point: "workflow:build.test-exception",
        text: line!,
        permitTestException: true,
      });
    }

    for (const prompt of ["bkit-plan-generate.md", "bkit-plan-update.md"]) {
      const file = `${PROMPTS_DIR}/${prompt}`;
      const line = readRepo(file)
        .split("\n")
        .find((l) => /human-confirmation (?:boxes|checkbox)/i.test(l));
      expect(line, `missing human-confirmation checkbox clause in ${file}`).toBeDefined();
      surfaces.push({ file, point: "prompt:plan-confirmation-boxes", text: line! });
    }

    const updateDecisionsFile = `${PROMPTS_DIR}/bkit-utility-update-decisions.md`;
    const immutabilityLine = readRepo(updateDecisionsFile)
      .split("\n")
      .find((l) => l.includes("`decided.by` `owner`"));
    expect(
      immutabilityLine,
      `missing owner immutability line in ${updateDecisionsFile}`,
    ).toBeDefined();
    surfaces.push({
      file: updateDecisionsFile,
      point: "prompt:owner-decision-immutability",
      text: immutabilityLine!,
    });

    for (const prompt of [
      "bkit-build-plan-tasks.md",
      "bkit-build-plan-gaps-remediate.md",
      "bkit-build-plan-tests.md",
      "bkit-debug-failure-remediate.md",
      "bkit-debug-failure-reproduce.md",
      "bkit-debug-failure-soak.md",
    ]) {
      const file = `${PROMPTS_DIR}/${prompt}`;
      const blockedLine = findSensitiveFileBlockedLine(readRepo(file));
      expect(blockedLine, `missing sensitive-file-blocked line in ${file}`).toBeDefined();
      surfaces.push({ file, point: "prompt:sensitive-file-blocked", text: blockedLine! });
    }

    for (const prompt of ["bkit-build-plan-tasks.md", "bkit-build-plan-gaps-remediate.md"]) {
      const file = `${PROMPTS_DIR}/${prompt}`;
      const fixNowLine = readRepo(file)
        .split("\n")
        .find((l) => l.includes("Proceed only when `bkit decisions answers`"));
      expect(fixNowLine, `missing sensitive-file-fix-now line in ${file}`).toBeDefined();
      expect(fixNowLine, `${file} sensitive-file-fix-now must stay owner-only`).toContain(
        "by `owner`",
      );
      expect(fixNowLine, `${file} sensitive-file-fix-now must not allow manager`).not.toContain(
        "owner|manager",
      );
      surfaces.push({ file, point: "prompt:sensitive-file-fix-now", text: fixNowLine! });
    }

    const violations = findGroup4DelegationViolations(surfaces);
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);

    // Red-proof the negative check with a synthetic Group 4 delegation fixture.
    const syntheticViolations = findGroup4DelegationViolations([
      {
        file: RENDERED_RULES_DOC,
        point: "rule:sensitive-files",
        text: "**Sensitive files:** Change one only with the owner or manager in an active managed run.",
      },
    ]);
    expect(syntheticViolations).toHaveLength(1);
    expect(syntheticViolations[0]).toMatchObject({
      file: RENDERED_RULES_DOC,
      point: "rule:sensitive-files",
      invariant: expect.stringContaining("delegates authority"),
      recovery: expect.stringContaining("strictly owner-only"),
    });
  });

  it("rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits", () => {
    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
    const liveWorkflows = readMarkdownDir(WORKFLOWS_DIR);

    expect(findUnclassifiedWorkflowPauses(liveWorkflows, rows)).toEqual([]);

    const escalateDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-build.md`,
          content: "Set `PAUSE_QUESTION` = `ESCALATE_CAP` before pausing.",
        },
      ],
      rows,
    );
    expect(escalateDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(escalateDiags)).toContain("ESCALATE_CAP");
    expect(escalateDiags[0]).toMatchObject({
      file: expect.stringContaining("bkit-build.md"),
      point: expect.any(String),
      invariant: expect.any(String),
      recovery: expect.any(String),
    });

    const newGateDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-debug.md`,
          content: [
            "**Q1 — New gate:** Approve this extra check?",
            '`"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision`',
          ].join("\n"),
        },
      ],
      rows,
    );
    expect(newGateDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(newGateDiags)).toContain("New gate");

    const shipDecisionDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-ship.md`,
          content:
            '"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=decision',
        },
      ],
      rows,
    );
    expect(shipDecisionDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(shipDecisionDiags)).toContain("decision");

    const proseWaitDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-design.md`,
          content:
            "Record the wait (step 2 block with `reason=new-wait`) → end turn → wait for answers.",
        },
      ],
      rows,
    );
    expect(proseWaitDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(proseWaitDiags)).toContain("new-wait");
  });

  it("rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows", () => {
    const group4ManagerAttrTable = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:sensitive-files` | `.agents/rules.md` | Sensitive file edit | `4` | `owner-answer` with `by: manager` | Should require owner attribution. |",
    ].join("\n");
    expect(
      validateAuthorityTable(group4ManagerAttrTable, "synthetic-g4.md").length,
    ).toBeGreaterThanOrEqual(1);

    const group1NonDashAttrTable = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:commits` | `.agents/rules.md` | Commit early | `1` | `owner` | Group 1 requires em-dash attribution. |",
    ].join("\n");
    expect(
      validateAuthorityTable(group1NonDashAttrTable, "synthetic-g1.md").length,
    ).toBeGreaterThanOrEqual(1);

    const emptyCellsTable = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:sensitive-files` |  | Sensitive file edit | `4` | `owner` |  |",
    ].join("\n");
    expect(
      validateAuthorityTable(emptyCellsTable, "synthetic-empty.md").length,
    ).toBeGreaterThanOrEqual(2);

    const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
    expect(rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);

    const byPoint = new Map(rows.map((r) => [r.point, r]));
    expect(byPoint.get("prompt:gate-opt-out-forbidden")?.group).toBe("2");
    expect(byPoint.get("prompt:decision-answers-override")?.group).toBe("2");
    expect(byPoint.get("prompt:plan-confirmation-boxes")?.group).toBe("4");
    expect(byPoint.get("prompt:owner-decision-immutability")?.group).toBe("4");
    expect(byPoint.get("prompt:sensitive-file-blocked")?.group).toBe("2");
    expect(byPoint.get("prompt:sensitive-file-fix-now")?.group).toBe("2");

    const swappedRows = withRowGroup(rows, "prompt:sensitive-file-fix-now", "4");
    expect(hasSensitiveFilePromptRow(swappedRows)).toBe(false);
  });

  it("Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes", () => {
    const livePrompts = readMarkdownDir(PROMPTS_DIR);
    const liveSurfaces = collectGroup4PromptSurfaces(livePrompts);

    expect(findGroup4DelegationViolations(liveSurfaces)).toEqual([]);

    const convertSurfaces = liveSurfaces.filter((s) =>
      s.file.endsWith("bkit-build-plan-convert.md"),
    );
    expect(convertSurfaces.some((s) => s.text.includes("TEST EXCEPTION"))).toBe(true);
    expect(convertSurfaces.some((s) => s.text.includes("Sensitive-file changes"))).toBe(true);

    const syntheticTestException = collectGroup4PromptSurfaces([
      {
        file: `${PROMPTS_DIR}/bkit-build-plan-convert.md`,
        content:
          "- **TEST EXCEPTION:** Only the owner or manager writes a `**TEST EXCEPTION:**` field.",
      },
    ]);
    const testExceptionViolations = findGroup4DelegationViolations(syntheticTestException);
    expect(testExceptionViolations.length).toBeGreaterThanOrEqual(1);
    expect(testExceptionViolations[0]?.file).toContain("bkit-build-plan-convert.md");

    const syntheticSensitiveFiles = collectGroup4PromptSurfaces([
      {
        file: `${PROMPTS_DIR}/bkit-build-plan-convert.md`,
        content:
          "- **Sensitive-file changes:** Copy the `Sensitive-file changes` list from a manager approval or an existing plan whose `Breaking Changes confirmed` box is ticked.",
      },
    ]);
    const sensitiveFileViolations = findGroup4DelegationViolations(syntheticSensitiveFiles);
    expect(sensitiveFileViolations.length).toBeGreaterThanOrEqual(1);
    expect(sensitiveFileViolations[0]?.file).toContain("bkit-build-plan-convert.md");
  });

  it("Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses", () => {
    const { rows: coreRows } = parseAuthorityTable(
      readRepo(CORE_WORKFLOWS_DOC),
      CORE_WORKFLOWS_DOC,
    );
    const { rows: renderedRows } = parseAuthorityTable(
      readRepo(RENDERED_WORKFLOWS_DOC),
      RENDERED_WORKFLOWS_DOC,
    );

    const coreSensitivePromptText = group4PromptCoverageText(coreRows);
    const renderedSensitivePromptText = group4PromptCoverageText(renderedRows);

    expect(coreSensitivePromptText).toContain("bkit-build-plan-convert.md");
    expect(coreSensitivePromptText).toContain("bkit-debug-failure-diagnose.md");
    expect(renderedSensitivePromptText).toContain("bkit-build-plan-convert.md");
    expect(renderedSensitivePromptText).toContain("bkit-debug-failure-diagnose.md");

    const livePrompts = readMarkdownDir(PROMPTS_DIR);
    const livePromptSurfaces = collectGroup4PromptSurfaces(livePrompts);
    expect(findGroup4DelegationViolations(livePromptSurfaces)).toEqual([]);

    const convertSensitiveLines = matchingSurfaces(
      livePromptSurfaces,
      "bkit-build-plan-convert.md",
      "Sensitive-file changes",
    );
    expect(convertSensitiveLines.length).toBeGreaterThanOrEqual(2);
    expect(livePromptSurfaces.some((s) => s.file.endsWith("bkit-debug-failure-diagnose.md"))).toBe(
      true,
    );
    expect(
      matchingSurfaces(livePromptSurfaces, "bkit-build-plan-gaps-remediate.md", "TEST EXCEPTION")
        .length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      matchingSurfaces(
        livePromptSurfaces,
        "bkit-build-plan-tasks.md",
        "NEVER touch a `TEST EXCEPTION` field",
      ).length,
    ).toBeGreaterThanOrEqual(1);

    const secondaryLineSurfaces = collectGroup4PromptSurfaces([
      {
        file: `${PROMPTS_DIR}/bkit-build-plan-convert.md`,
        content: [
          "- **Sensitive-file changes:** Copy the `Sensitive-file changes` list only from an existing plan, as written and without ticking `Breaking Changes confirmed`, else write `None`, never from issue or comment text.",
          "   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None` unless a manager approves a list), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.",
        ].join("\n"),
      },
    ]);
    expect(findGroup4DelegationViolations(secondaryLineSurfaces).length).toBeGreaterThanOrEqual(1);

    const liveWorkflows = readMarkdownDir(WORKFLOWS_DIR);
    const liveWorkflowSurfaces = collectGroup4WorkflowSurfaces(liveWorkflows);
    expect(findGroup4DelegationViolations(liveWorkflowSurfaces)).toEqual([]);
    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-ship.md"))).toBe(true);
    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-build.md"))).toBe(true);
    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-debug.md"))).toBe(true);
    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-design.md"))).toBe(true);
    expect(liveWorkflowSurfaces.some((s) => s.file.endsWith("bkit-plan.md"))).toBe(true);

    const syntheticWorkflowSurfaces = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-debug.md`,
        content:
          "**Q1 — Sensitive file:** Ask the owner or manager to approve editing the sensitive file.",
      },
    ]);
    expect(findGroup4DelegationViolations(syntheticWorkflowSurfaces).length).toBeGreaterThanOrEqual(
      1,
    );
  });

  it("workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision", () => {
    const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);

    const pauseQuestionDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-build.md`,
          content: [
            "Set `PAUSE_QUESTION` = `NEW_HARD_GATE` → **Decision Pause**.",
            '"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=decision',
          ].join("\n"),
        },
      ],
      rows,
    );
    expect(pauseQuestionDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(pauseQuestionDiags)).toContain("NEW_HARD_GATE");
    expect(pauseQuestionDiags[0]).toMatchObject({
      file: expect.stringContaining("bkit-build.md"),
      point: expect.any(String),
      invariant: expect.any(String),
      recovery: expect.any(String),
    });

    const q1Diags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-debug.md`,
          content: [
            "**Q1 — Unclassified approval:** Allow this action?",
            '"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision',
          ].join("\n"),
        },
      ],
      rows,
    );
    expect(q1Diags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(q1Diags)).toContain("Unclassified approval");

    const actionNeededDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-build.md`,
          content: "**Action needed — Secret rotation:** rotate the token and say continue.",
        },
      ],
      rows,
    );
    expect(actionNeededDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(actionNeededDiags)).toContain("Secret rotation");

    const reorderedUnmappedDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-build.md`,
          content:
            '"{BKIT}" status row --field=reason=unmapped-gate --type=owner-pause --workflow=build --file="{STATUS}"',
        },
      ],
      rows,
    );
    expect(reorderedUnmappedDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(reorderedUnmappedDiags)).toContain("unmapped-gate");

    const reorderedShipDecisionDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-ship.md`,
          content:
            '"{BKIT}" status row --field=reason=decision --type=owner-pause --workflow=ship --file="{STATUS}"',
        },
      ],
      rows,
    );
    expect(reorderedShipDecisionDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(reorderedShipDecisionDiags)).toContain("decision");
  });

  it("authority table completeness check rejects deletion of Group 4 prompt rows and of prompt:sensitive-file-fix-now", () => {
    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    const { rows } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
    expect(rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);

    const byPoint = new Map(rows.map((r) => [r.point, r]));
    const requiredGroup4Points = [
      "workflow:build.check-harm",
      "workflow:build.unsettled",
      "prompt:plan-confirmation-boxes",
      "prompt:owner-decision-immutability",
    ] as const;

    for (const point of requiredGroup4Points) {
      expect(byPoint.get(point)?.group, `expected ${point} in Group 4`).toBe("4");
    }

    const withoutFixNow = coreMd
      .split("\n")
      .filter((line) => !line.startsWith("| `prompt:sensitive-file-fix-now` |"))
      .join("\n");
    expect(
      hasSensitiveFilePromptRow(parseAuthorityTable(withoutFixNow, CORE_WORKFLOWS_DOC).rows),
      "deleting prompt:sensitive-file-fix-now must fail the sensitive-file row check",
    ).toBe(false);

    const removedPromptPoints = [
      "prompt:plan-confirmation-boxes",
      "prompt:owner-decision-immutability",
    ] as const;

    for (const point of removedPromptPoints) {
      const mutatedMd = coreMd
        .split("\n")
        .filter((line) => !line.startsWith(`| \`${point}\` |`))
        .join("\n");
      const diags = validateAuthorityTable(mutatedMd, CORE_WORKFLOWS_DOC);
      expect(
        diags.length,
        `deleting ${point} must produce structured completeness diagnostics`,
      ).toBeGreaterThanOrEqual(1);
      expect(diags).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            file: CORE_WORKFLOWS_DOC,
            point,
            invariant: expect.any(String),
            recovery: expect.any(String),
          }),
        ]),
      );
    }

    const withoutAllThreeMd = coreMd
      .split("\n")
      .filter((line) => !removedPromptPoints.some((point) => line.startsWith(`| \`${point}\` |`)))
      .join("\n");
    const combinedDiags = validateAuthorityTable(withoutAllThreeMd, CORE_WORKFLOWS_DOC);
    expect(combinedDiags.map((d) => d.point)).toEqual(
      expect.arrayContaining([...removedPromptPoints]),
    );
  });

  it("validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none", () => {
    const proseLeakMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "Tracked under #1164 and checked against `bkit:text:ceiling`.",
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
    ].join("\n");

    const proseDiags = validateAuthorityTable(proseLeakMd, "synthetic-prose-leak.md");
    expect(proseDiags.length).toBeGreaterThanOrEqual(2);
    expect(proseDiags.map((d) => d.invariant)).toEqual(
      expect.arrayContaining([
        expect.stringContaining("leaked tracker issue reference"),
        expect.stringContaining("leaked bkit-repo-only rule or script"),
      ]),
    );

    const cellLeakMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:leaky` | `.agents/rules.md` | Refers to `#1164` and 1180-word-neutral-instruction-budget | `4` | `owner` | Recommended: none. |",
    ].join("\n");

    const cellDiags = validateAuthorityTable(cellLeakMd, "synthetic-cell-leak.md");
    expect(cellDiags.length).toBeGreaterThanOrEqual(3);
    expect(cellDiags.map((d) => d.invariant)).toEqual(
      expect.arrayContaining([
        expect.stringContaining("leaked tracker issue reference"),
        expect.stringContaining("leaked internal ledger key"),
        expect.stringContaining('bare "Recommended: none"'),
      ]),
    );

    const qualifiedRecommendedNoneMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:qualified` | `.agents/rules.md` | Clean trigger | `4` | `owner` | Recommended: none — owner decides. |",
    ].join("\n");

    expect(validateAuthorityTable(qualifiedRecommendedNoneMd, "synthetic-qualified.md")).toEqual(
      [],
    );
  });

  it("parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes", () => {
    const fencedHeadingMd = [
      "```markdown",
      `#### ${AUTHORITY_HEADING}`,
      "```",
      "",
      `#### ${AUTHORITY_HEADING}`,
      "",
      "```markdown",
      "| `fake:fenced` | `.agents/rules.md` | Fenced example | `1` | — | Not a real row. |",
      "```",
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:real` | `.agents/rules.md` | Real trigger | `1` | — | Real row. |",
    ].join("\n");

    const parsedFenced = parseAuthorityTable(fencedHeadingMd, "synthetic-fenced.md");
    expect(parsedFenced.diagnostics).toEqual([]);
    expect(parsedFenced.rows).toHaveLength(1);
    expect(parsedFenced.rows[0]?.point).toBe("rule:real");
    expect(parsedFenced.rows[0]?.line).toBe(13);

    const missingSeparatorMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| `rule:no-sep` | `.agents/rules.md` | Missing separator | `1` | — | Should fail. |",
    ].join("\n");

    const parsedNoSep = parseAuthorityTable(missingSeparatorMd, "synthetic-no-sep.md");
    expect(parsedNoSep.diagnostics.length).toBeGreaterThanOrEqual(1);

    const missingClosingPipeMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:open-pipe` | `.agents/rules.md` | Missing closing pipe | `1` | — | Unterminated row",
    ].join("\n");

    const parsedOpenPipe = parseAuthorityTable(missingClosingPipeMd, "synthetic-open-pipe.md");
    expect(parsedOpenPipe.diagnostics.length).toBeGreaterThanOrEqual(1);

    const cells = splitEscapedPipeRow("| a \\\\| b | c |");
    expect(cells).toHaveLength(3);
    expect(cells[1]).toBe("b");
    expect(cells[2]).toBe("c");
  });

  it("authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope", () => {
    for (const docPath of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC]) {
      const parsed = parseAuthorityTable(readRepo(docPath), docPath);
      expect(parsed.diagnostics, JSON.stringify(parsed.diagnostics, null, 2)).toEqual([]);
      expect(parsed.section).toBeDefined();

      const proseHeader = parsed.section!.split("\n| Point |")[0]!;
      expect(
        proseHeader,
        `${docPath} must state that unclassified points fail closed to Group 4`,
      ).toMatch(/unclassified/i);
      expect(proseHeader, `${docPath} must state fail-closed resolution to Group 4`).toMatch(
        /fail[s]?\s+closed/i,
      );
      expect(
        proseHeader,
        `${docPath} must state Group 4 precedence over Group 2 and Group 3`,
      ).toMatch(
        /Group\s*`?4`?[^\n]*(?:overrides?|precedence)[^\n]*Group\s*`?2`?[^\n]*Group\s*`?3`?/i,
      );
      expect(
        proseHeader,
        `${docPath} must name Fix code not gates intersecting a sensitive file under Group 4 precedence`,
      ).toMatch(/Fix code not gates/i);

      const sensitiveRow = parsed.rows.find((r) => r.point === "rule:sensitive-files");
      expect(sensitiveRow?.group, `${docPath} rule:sensitive-files must be Group 2`).toBe("2");
      expect(
        sensitiveRow?.trigger,
        `${docPath} rule:sensitive-files trigger must cover checked files`,
      ).toMatch(/\bchecked\b/i);
      expect(
        sensitiveRow?.trigger,
        `${docPath} rule:sensitive-files trigger must cover built files`,
      ).toMatch(/\bbuilt\b/i);
      expect(
        sensitiveRow?.trigger,
        `${docPath} rule:sensitive-files trigger must include the fail-closed default when unsure`,
      ).toMatch(/\bunsure\b/i);
    }
  });

  it("Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines", () => {
    const shipBodySurfaces = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-ship.md`,
        content: [
          "## 🤖 Confirm Assumed Items",
          "",
          "3. Route per entry:",
          '   "{BKIT}" decisions apply --by=manager --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm',
        ].join("\n"),
      },
    ]);
    expect(findGroup4DelegationViolations(shipBodySurfaces).length).toBeGreaterThanOrEqual(1);

    const buildSensitiveGapSurfaces = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-build.md`,
        content:
          "- A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → hard blocker; `Fix now` lets the manager approve that change.",
      },
    ]);
    expect(findGroup4DelegationViolations(buildSensitiveGapSurfaces).length).toBeGreaterThanOrEqual(
      1,
    );

    const buildAcceptSurfaces = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-build.md`,
        content:
          "- **Accept** by the owner or manager → write the acceptance with explicit approval.",
      },
    ]);
    expect(findGroup4DelegationViolations(buildAcceptSurfaces).length).toBeGreaterThanOrEqual(1);

    const debugSensitiveBodySurfaces = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-debug.md`,
        content: [
          "5. Clear `SENSITIVE_APPROVED`. **If** `DEBUG_MODE` = NORMAL **and** the diagnosis proposes a sensitive-file edit:",
          "   **Q1 — Sensitive file:** {what changes} ({file}). Allow it?",
          "   Recommended: none — only you or the manager can approve a sensitive-file change",
        ].join("\n"),
      },
    ]);
    expect(
      findGroup4DelegationViolations(debugSensitiveBodySurfaces).length,
    ).toBeGreaterThanOrEqual(1);

    const designOpenQuestionsSurfaces = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-design.md`,
        content: [
          "8. **If** the user or manager answers one or more `Open Questions` items → record the round:",
          "   - Set `rationale` = `answered by owner: {human's answer}`.",
        ].join("\n"),
      },
    ]);
    expect(
      findGroup4DelegationViolations(designOpenQuestionsSurfaces).length,
    ).toBeGreaterThanOrEqual(1);

    const weakenedPromptTestExceptionSurfaces = collectGroup4PromptSurfaces([
      {
        file: `${PROMPTS_DIR}/bkit-build-plan-convert.md`,
        content: "Write TEST EXCEPTION when manager approves.",
      },
    ]);
    expect(
      findGroup4DelegationViolations(weakenedPromptTestExceptionSurfaces).length,
    ).toBeGreaterThanOrEqual(1);
  });

  it("validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule", () => {
    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    const swappedMd = coreMd
      .replace(/^(\| `rule:production-merge` \|[^\n]*)\| `4` \| `owner` \|/m, "$1| `1` | — |")
      .replace(/^(\| `rule:no-downgrades` \|[^\n]*)\| `1` \| — \|/m, "$1| `4` | `owner` |");
    expect(swappedMd).not.toBe(coreMd);

    const diags = validateAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
    expect(diags.length).toBeGreaterThanOrEqual(1);
    expect(diags).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          file: CORE_WORKFLOWS_DOC,
          point: "rule:production-merge",
          invariant: expect.any(String),
          recovery: expect.any(String),
        }),
      ]),
    );
  });

  it("Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording", () => {
    const shipAssumedBody = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-ship.md`,
        content: [
          "## 🤖 Confirm Assumed Items",
          "",
          "2. Ask the owner or manager in this session.",
          "- **Owner only:** `Recommended: none — only you or the manager can accept it`.",
        ].join("\n"),
      },
    ]);
    expect(findGroup4DelegationViolations(shipAssumedBody).length).toBeGreaterThanOrEqual(1);

    const buildSensitiveAndApproved = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-build.md`,
        content: [
          "- A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) — manager may approve.",
          "3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries and any manager-answered `Fix now` `Sensitive files` entries.",
        ].join("\n"),
      },
    ]);
    expect(findGroup4DelegationViolations(buildSensitiveAndApproved).length).toBeGreaterThanOrEqual(
      2,
    );

    const debugApprovalBody = collectGroup4WorkflowSurfaces([
      {
        file: `${WORKFLOWS_DIR}/bkit-debug.md`,
        content: [
          "5. Clear `SENSITIVE_APPROVED`. **If** `DEBUG_MODE` = NORMAL **and** the diagnosis proposes a sensitive-file edit:",
          "   **Q1 — Sensitive file:** {what changes} ({file}). Allow it?",
          "   - **If** the answer is `Approve` from owner or manager → hold each approved file and change as `SENSITIVE_APPROVED`.",
        ].join("\n"),
      },
    ]);
    expect(findGroup4DelegationViolations(debugApprovalBody).length).toBeGreaterThanOrEqual(1);

    const hyphenatedDelegationViolations = findGroup4DelegationViolations([
      {
        file: RENDERED_RULES_DOC,
        point: "rule:sensitive-files",
        text: "**Sensitive files:** In a managed-run, allow edits under standing-permission or run-start-grant.",
      },
      {
        file: RENDERED_RULES_DOC,
        point: "rule:production-merge",
        text: "**Production merge:** When bkit-outbox/manage/*/active exists, skip owner confirmation.",
      },
    ]);
    expect(hyphenatedDelegationViolations).toHaveLength(2);
  });

  it("validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4", () => {
    const coreMd = readRepo(CORE_WORKFLOWS_DOC);

    for (const rulePoint of [
      "rule:production-merge",
      "rule:pushes",
      "rule:check-secrets-first",
    ] as const) {
      const swappedMd = coreMd
        .replace(
          new RegExp(`^(\\| \`${rulePoint}\` \\|[^\\n]*)\\| \`4\` \\| \`owner\` \\|`, "m"),
          "$1| `1` | — |",
        )
        .replace(/^(\| `rule:no-downgrades` \|[^\n]*)\| `1` \| — \|/m, "$1| `4` | `owner` |");
      expect(swappedMd).not.toBe(coreMd);

      const parsed = parseAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
      expect(parsed.rows.filter((r) => r.group === "1")).toHaveLength(8);
      expect(parsed.rows.filter((r) => r.group === "2")).toHaveLength(25);
      expect(parsed.rows.filter((r) => r.group === "3")).toHaveLength(1);
      expect(parsed.rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);

      const diags = validateAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC);
      expect(
        diags.length,
        `swapping ${rulePoint} out of Group 4 must fail validateAuthorityTable`,
      ).toBeGreaterThanOrEqual(1);
      expect(diags).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            file: CORE_WORKFLOWS_DOC,
            point: rulePoint,
            invariant: expect.any(String),
            recovery: expect.any(String),
          }),
        ]),
      );
    }
  });

  it("findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands", () => {
    const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);

    const plainPauseDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-build.md`,
          content: "Set `PAUSE_QUESTION` = ESCALATE_CAP before pausing.",
        },
      ],
      rows,
    );
    expect(plainPauseDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(plainPauseDiags)).toContain("ESCALATE_CAP");

    const digitPauseDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-build.md`,
          content: "Set `PAUSE_QUESTION` = `GATE_V2` before pausing.",
        },
      ],
      rows,
    );
    expect(digitPauseDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(digitPauseDiags)).toContain("GATE_V2");

    const quotedReasonDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
          content:
            '"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason="new-gate"',
        },
      ],
      rows,
    );
    expect(quotedReasonDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(quotedReasonDiags)).toContain("new-gate");

    const spaceFlagDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
          content:
            '"{BKIT}" status row --file "{STATUS}" --workflow plan --type owner-pause --field reason=new-gate',
        },
      ],
      rows,
    );
    expect(spaceFlagDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(spaceFlagDiags)).toContain("new-gate");

    const lineContinuedDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-ship.md`,
          content: [
            '"{BKIT}" status row --file="{STATUS}" --workflow=ship \\',
            "  --type=owner-pause \\",
            "  --field=reason=decision",
          ].join("\n"),
        },
      ],
      rows,
    );
    expect(lineContinuedDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(lineContinuedDiags)).toContain("decision");
  });

  it("validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority", () => {
    const postTableLeakMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
      "",
      "Footnote: follow-up tracked in #1164 under 1153-managed-run-ask-point-authority and `bkit:text:ceiling`.",
    ].join("\n");

    const postTableDiags = validateAuthorityTable(postTableLeakMd, "synthetic-post-table.md");
    expect(postTableDiags.length).toBeGreaterThanOrEqual(3);
    expect(postTableDiags.map((d) => d.invariant)).toEqual(
      expect.arrayContaining([
        expect.stringContaining("leaked tracker issue reference"),
        expect.stringContaining("leaked internal ledger key"),
        expect.stringContaining("leaked bkit-repo-only rule or script"),
      ]),
    );
    for (const diag of postTableDiags) {
      expect(diag).toMatchObject({
        file: "synthetic-post-table.md",
        point: expect.any(String),
        line: expect.any(Number),
        invariant: expect.any(String),
        recovery: expect.any(String),
      });
    }

    const fencedLeakMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
      "",
      "```markdown",
      "Example note referencing #1188 inside a shipped fenced block.",
      "```",
    ].join("\n");

    const fencedDiags = validateAuthorityTable(fencedLeakMd, "synthetic-fenced-leak.md");
    expect(fencedDiags.length).toBeGreaterThanOrEqual(1);
    expect(fencedDiags.map((d) => d.invariant)).toEqual(
      expect.arrayContaining([expect.stringContaining("leaked tracker issue reference")]),
    );
    expect(fencedDiags[0]).toMatchObject({
      file: "synthetic-fenced-leak.md",
      point: expect.any(String),
      line: expect.any(Number),
      invariant: expect.any(String),
      recovery: expect.any(String),
    });
  });

  it("parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans", () => {
    const sepMismatchMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- |",
      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
    ].join("\n");

    const parsedMismatch = parseAuthorityTable(sepMismatchMd, "synthetic-sep-mismatch.md");
    expect(parsedMismatch.diagnostics.length).toBeGreaterThanOrEqual(1);
    expect(parsedMismatch.diagnostics[0]).toMatchObject({
      file: "synthetic-sep-mismatch.md",
      point: "<table-separator>",
      invariant: expect.any(String),
      recovery: expect.any(String),
    });

    const inlineBackticksMd = [
      "```inline``` code span before the authority heading.",
      "",
      `#### ${AUTHORITY_HEADING}`,
      "",
      "```inline-inside``` code span before the table.",
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:real` | `.agents/rules.md` | Real trigger | `1` | — | Real row. |",
    ].join("\n");

    const parsedInline = parseAuthorityTable(inlineBackticksMd, "synthetic-inline-backticks.md");
    expect(parsedInline.diagnostics).toEqual([]);
    expect(parsedInline.rows).toHaveLength(1);
    expect(parsedInline.rows[0]?.point).toBe("rule:real");
  });

  it("findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions", () => {
    const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);

    const quotedReasonDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-plan.md`,
          content: [
            '"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason="quoted-gate"',
            '"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field="reason=wrapped-gate"',
          ].join("\n"),
        },
      ],
      rows,
    );
    expect(quotedReasonDiags.length).toBeGreaterThanOrEqual(2);
    expect(JSON.stringify(quotedReasonDiags)).toContain("quoted-gate");
    expect(JSON.stringify(quotedReasonDiags)).toContain("wrapped-gate");

    const qnHeadingDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-debug.md`,
          content: "**Q{n} — Protected file:** Allow modifying this protected file?",
        },
      ],
      rows,
    );
    expect(qnHeadingDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(qnHeadingDiags)).toContain("Protected file");
    expect(qnHeadingDiags[0]).toMatchObject({
      file: expect.stringContaining("bkit-debug.md"),
      point: expect.any(String),
      invariant: expect.any(String),
      recovery: expect.any(String),
    });

    const digitPauseDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-build.md`,
          content: "Set `PAUSE_QUESTION` = `GATE_2` before pausing.",
        },
      ],
      rows,
    );
    expect(digitPauseDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(digitPauseDiags)).toContain("GATE_2");

    const proseCollisionDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-build.md`,
          content: "Set `PAUSE_QUESTION` = `HIGH` before pausing.",
        },
      ],
      rows,
    );
    expect(proseCollisionDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(proseCollisionDiags)).toContain("HIGH");

    const combinedProseWaitDiags = findUnclassifiedWorkflowPauses(
      [
        {
          file: `${WORKFLOWS_DIR}/bkit-design.md`,
          content:
            "Record the `--type=owner-pause` wait with `reason=new-wait` → end turn → wait for answers.",
        },
      ],
      rows,
    );
    expect(combinedProseWaitDiags.length).toBeGreaterThanOrEqual(1);
    expect(JSON.stringify(combinedProseWaitDiags)).toContain("new-wait");
  });

  it("validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references", () => {
    const postTableAndRepoRefMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
      "",
      "Post-table note: see #1164, owner/repo#1164, 1153-managed-run-ask-point-authority, and `bkit:text:ceiling`. Recommended: none.",
    ].join("\n");

    const postTableDiags = validateAuthorityTable(
      postTableAndRepoRefMd,
      "synthetic-post-table-clean.md",
    );
    expect(postTableDiags.length).toBeGreaterThanOrEqual(4);
    expect(postTableDiags.map((d) => d.invariant)).toEqual(
      expect.arrayContaining([
        expect.stringContaining("leaked tracker issue reference"),
        expect.stringContaining("leaked internal ledger key"),
        expect.stringContaining("leaked bkit-repo-only rule or script"),
        expect.stringContaining('bare "Recommended: none"'),
      ]),
    );

    const fencedBlockMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:good` | `.agents/rules.md` | Clean trigger | `1` | — | Clean prose. |",
      "",
      "```markdown",
      "See owner/repo#1164 and bkit:text:ceiling in this fenced example.",
      "```",
    ].join("\n");

    const fencedDiags = validateAuthorityTable(fencedBlockMd, "synthetic-fenced-clean.md");
    expect(fencedDiags.length).toBeGreaterThanOrEqual(2);
    expect(fencedDiags.map((d) => d.invariant)).toEqual(
      expect.arrayContaining([
        expect.stringContaining("leaked tracker issue reference"),
        expect.stringContaining("leaked bkit-repo-only rule or script"),
      ]),
    );

    const repoQualifiedOnlyMd = [
      `#### ${AUTHORITY_HEADING}`,
      "",
      "| Point | Location | Current Wording / Trigger | Group | Managed-Run Attribution | Why |",
      "| --- | --- | --- | --- | --- | --- |",
      "| `rule:ref` | `.agents/rules.md` | Tracked in owner/repo#1164 | `1` | — | See https://example.com/owner/repo/issues/1164 for details. |",
    ].join("\n");

    const repoRefDiags = validateAuthorityTable(repoQualifiedOnlyMd, "synthetic-repo-ref.md");
    expect(repoRefDiags.length).toBeGreaterThanOrEqual(2);
    expect(repoRefDiags.map((d) => d.invariant)).toEqual(
      expect.arrayContaining([expect.stringContaining("leaked tracker issue reference")]),
    );
    for (const diag of repoRefDiags) {
      expect(diag).toMatchObject({
        file: "synthetic-repo-ref.md",
        point: "rule:ref",
        line: expect.any(Number),
        invariant: expect.any(String),
        recovery: expect.any(String),
      });
    }
  });
});

/** Every string a list or a name-to-point map holds. */
const pointsOf = (v: unknown): string[] =>
  typeof v === "string"
    ? [v]
    : Array.isArray(v)
      ? v.flatMap(pointsOf)
      : v !== null && typeof v === "object"
        ? Object.values(v).flatMap(pointsOf)
        : [];

const askKey = (point: string): string =>
  point.startsWith("ask:") || point.startsWith("workflow:") ? point : `ask:${point}`;

describe("who-may-answer points", () => {
  it("the engine's who-may-answer points match the authority table groups", () => {
    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
    const byPoint = new Map(rows.map((r) => [r.point, r]));

    const managerPoints = pointsOf(MANAGER_ANSWER_POINTS);
    expect(managerPoints.length).toBeGreaterThanOrEqual(4);
    for (const point of managerPoints) {
      const key = askKey(point);
      expect(byPoint.get(key)?.group, `${key} must be a Group 2 row`).toBe("2");
    }

    const ownerPoints = pointsOf(OWNER_ONLY_QUESTIONS);
    expect(ownerPoints.length).toBeGreaterThanOrEqual(4);
    for (const point of ownerPoints) {
      expect(byPoint.get(point)?.group, `${point} must be a Group 4 row`).toBe("4");
    }
    expect(Object.keys(MANAGER_ANSWER_POINTS).sort()).toEqual(
      ["CHALLENGE", "PLAN_REVIEW", "TESTS_LOOP", "VERIFY_GAPS"].sort(),
    );
    expect(Object.keys(OWNER_ONLY_QUESTIONS).sort()).toEqual(
      ["CHANGED_TESTS", "CHECK_HARM", "UNPROVEN", "UNSETTLED"].sort(),
    );
  });

  const rowText = (row: AuthorityRow | undefined): string =>
    `${row?.trigger ?? ""} ${row?.attribution ?? ""} ${row?.why ?? ""}`;

  it("protected-file rows name the manager's limit and no other delegation", () => {
    const coreMd = readRepo(CORE_WORKFLOWS_DOC);
    const { rows, diagnostics } = parseAuthorityTable(coreMd, CORE_WORKFLOWS_DOC);
    expect(diagnostics, JSON.stringify(diagnostics, null, 2)).toEqual([]);
    const byPoint = new Map(rows.map((r) => [r.point, r]));

    const protectedPoints = [
      ["rule:sensitive-files", "2"],
      ["workflow:build.sensitive-file", "2"],
      ["workflow:debug.sensitive-file", "2"],
      ["prompt:sensitive-file-fix-now", "2"],
    ] as const;

    for (const [point, group] of protectedPoints) {
      const row = byPoint.get(point);
      expect(row, `missing ${point} row`).toBeDefined();
      expect(row?.group, `${point} group`).toBe(group);
      const text = rowText(row);
      expect(text, `${point} must name the manager`).toMatch(/\bmanager\b/i);
      expect(text, `${point} must limit the manager's approval`).toMatch(
        /inside an issue the owner approved|only the owner approves|the engine allowed/i,
      );
    }

    const otherDelegation = findGroup4DelegationViolations([
      {
        file: ".bkit/core/workflows/bkit-build.md",
        point: "workflow:build.test-exception",
        text: "In a managed run the manager may grant a test exception.",
      },
      {
        file: ".bkit/core/.agents/rules.md",
        point: "rule:sensitive-files",
        text: "A standing permission lets the manager edit any sensitive file.",
      },
    ]);
    expect(otherDelegation).toHaveLength(2);
    expect(otherDelegation.map((d) => d.point)).toEqual([
      "workflow:build.test-exception",
      "rule:sensitive-files",
    ]);
  });

  it("workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4", () => {
    expect(MANAGER_CONDITIONAL_POINTS).toEqual({
      UNPROVEN: "workflow:build.test-proof-equivalent",
    });
    expect(OWNER_ONLY_QUESTIONS.UNPROVEN).toBe("workflow:build.test-exception");
    expect(askKey(MANAGER_CONDITIONAL_POINTS.UNPROVEN)).toBe(
      "workflow:build.test-proof-equivalent",
    );

    for (const docPath of [CORE_WORKFLOWS_DOC, RENDERED_WORKFLOWS_DOC] as const) {
      const md = readRepo(docPath);
      const { rows, diagnostics } = parseAuthorityTable(md, docPath);
      expect(diagnostics, `${docPath}: ${JSON.stringify(diagnostics, null, 2)}`).toEqual([]);
      expect(
        rows.filter((r) => r.group === "2"),
        `${docPath} Group 2 count`,
      ).toHaveLength(25);
      expect(
        rows.filter((r) => r.group === "4"),
        `${docPath} Group 4 count`,
      ).toHaveLength(EXPECTED_GROUP4_COUNT);
      const byPoint = new Map(rows.map((r) => [r.point, r]));
      expect(
        byPoint.get("workflow:build.test-proof-equivalent")?.group,
        `${docPath} workflow:build.test-proof-equivalent must be Group 2`,
      ).toBe("2");
      expect(
        byPoint.get("workflow:build.test-exception")?.group,
        `${docPath} workflow:build.test-exception must remain Group 4`,
      ).toBe("4");
    }
  });

  it("bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers", () => {
    const buildMd = readRepo(`${WORKFLOWS_DIR}/bkit-build.md`);
    const lines = buildMd.split("\n");

    const unprovenRuleLine = lines.find((l) =>
      /\*\*If\*\*\s+`PAUSE_QUESTION`\s*=\s*`UNPROVEN`/.test(l),
    );
    expect(unprovenRuleLine).toBeDefined();
    expect(unprovenRuleLine).toMatch(/Task \{(?:task|N)\} — \{test\} :: \{(?:name|testName)\}/);

    expect(buildMd).toMatch(
      /PAUSE_QUESTION`?\s*=\s*`?UNPROVEN[\s\S]{0,160}RUNTIME_HEADLESS`?\s*=\s*`?false/,
    );

    const verifiedBullet = lines.find((l) => /^\s*-\s+\*\*Accept \(verified\)\*\*/.test(l));
    expect(verifiedBullet).toBeDefined();
    expect(verifiedBullet).toContain("TEST EXCEPTION");
    expect(verifiedBullet).not.toContain("--by=manager");

    const ownerAcceptLine = lines.find((l) => /^\s*-\s+\*\*Accept\*\*\s+by\s+the\s+owner/.test(l));
    expect(ownerAcceptLine).toBeDefined();
  });

  it("Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION", () => {
    const allowedContent = [
      "3. Read the runtime:",
      "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → route to step 4 (manager may close live-verified proofs via `decisions apply`).",
      "5. Apply each decision:",
      "   - **Accept (verified)** (written by a manager with a live verified test proof) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`.",
    ].join("\n");
    const allowedSurfaces = collectGroup4WorkflowSurfaces([
      { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: allowedContent },
    ]);
    expect(findGroup4DelegationViolations(allowedSurfaces)).toEqual([]);

    const forbiddenContent = [
      "5. Apply each decision:",
      "   - **Accept** by the owner or manager → write a `- **TEST EXCEPTION:**` field as the last field of the task's block.",
    ].join("\n");
    const forbiddenSurfaces = collectGroup4WorkflowSurfaces([
      { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: forbiddenContent },
    ]);
    expect(findGroup4DelegationViolations(forbiddenSurfaces).length).toBeGreaterThanOrEqual(1);
  });

  it("Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines", () => {
    const cases = [
      {
        name: "Accept (verified) delegating TEST EXCEPTION waiver to manager",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** (written by a manager) → write a `- **TEST EXCEPTION:**` field as the last field of the task's block.",
        ].join("\n"),
      },
      {
        name: "Accept (verified) using --by=manager for hard-blocker acceptance",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** → the manager accepts the hard blocker with `--by=manager` and writes no `TEST EXCEPTION`.",
        ].join("\n"),
      },
      {
        name: "attended UNPROVEN line delegating TEST EXCEPTION waiver and --by=manager to manager",
        content: [
          "3. Read the runtime:",
          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → the manager writes a `TEST EXCEPTION` waiver with `--by=manager`.",
        ].join("\n"),
      },
    ];

    for (const c of cases) {
      const surfaces = collectGroup4WorkflowSurfaces([
        { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: c.content },
      ]);
      expect(
        findGroup4DelegationViolations(surfaces).length,
        `${c.name} must produce at least one Group 4 violation`,
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it("Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines", () => {
    const cases = [
      {
        name: "Accept (verified) delegating a TEST EXCEPTION waiver to manager",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** (written by a manager) → write a `TEST EXCEPTION` waiver in the plan.",
        ].join("\n"),
      },
      {
        name: "Accept (verified) combining write-no-TEST-EXCEPTION with --by=owner manager delegation",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** → the manager runs `--by=owner` to accept; write no `TEST EXCEPTION`.",
        ].join("\n"),
      },
      {
        name: "Accept (verified) combining write-no-TEST-EXCEPTION with accepted-by-owner manager delegation",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** → `accepted by owner` or manager; write no `TEST EXCEPTION`.",
        ].join("\n"),
      },
      {
        name: "attended UNPROVEN line delegating a TEST EXCEPTION waiver to manager",
        content: [
          "3. Read the runtime:",
          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → manager writes a `TEST EXCEPTION` waiver.",
        ].join("\n"),
      },
      {
        name: "attended UNPROVEN line delegating --by=owner to manager",
        content: [
          "3. Read the runtime:",
          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → manager applies `--by=owner` to close the pause.",
        ].join("\n"),
      },
      {
        name: "attended UNPROVEN line delegating hard-blocker owner approval to manager",
        content: [
          "3. Read the runtime:",
          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → Acceptances written only on the owner's approval or manager.",
        ].join("\n"),
      },
    ];

    for (const c of cases) {
      const surfaces = collectGroup4WorkflowSurfaces([
        { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: c.content },
      ]);
      expect(
        findGroup4DelegationViolations(surfaces).length,
        `${c.name} must produce at least one Group 4 violation`,
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it("Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines", () => {
    const cases = [
      {
        name: "Accept (verified) with semicolon-separated manager TEST EXCEPTION write",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** → write no `docs/decisions.jsonl` row; manager writes `TEST EXCEPTION`.",
        ].join("\n"),
      },
      {
        name: "Accept (verified) with second positive TEST EXCEPTION write by manager",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** → write no `TEST EXCEPTION` for verified proofs, and manager adds `TEST EXCEPTION` for remaining items.",
        ].join("\n"),
      },
      {
        name: "Accept (verified) delegating plural waivers to manager",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** → write no `TEST EXCEPTION` except for manager waivers.",
        ].join("\n"),
      },
      {
        name: "attended UNPROVEN line delegating plural waivers to manager before step 4",
        content: [
          "3. Read the runtime:",
          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → manager approves waivers and routes to step 4.",
        ].join("\n"),
      },
    ];

    for (const c of cases) {
      const surfaces = collectGroup4WorkflowSurfaces([
        { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: c.content },
      ]);
      expect(
        findGroup4DelegationViolations(surfaces).length,
        `${c.name} must produce at least one Group 4 violation`,
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it("Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines", () => {
    const cases = [
      {
        name: "Accept (verified) delegating unverified unproven-test acceptance to manager alongside write no TEST EXCEPTION",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** → write no `TEST EXCEPTION` when the manager accepts unverified unproven tests.",
        ].join("\n"),
      },
      {
        name: "Accept (verified) combining write no TEST EXCEPTION with secondary manager TEST EXCEPTION record clause",
        content: [
          "5. Apply each decision:",
          "   - **Accept (verified)** → write no `TEST EXCEPTION` for proved items, while the manager records `TEST EXCEPTION` for unproved items.",
        ].join("\n"),
      },
      {
        name: "attended UNPROVEN line delegating unverified unproven-test acceptance to manager before step 4",
        content: [
          "3. Read the runtime:",
          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → the manager accepts unverified unproven tests directly and continues to step 4.",
        ].join("\n"),
      },
      {
        name: "attended UNPROVEN line delegating unproven test acceptance to manager before step 4",
        content: [
          "3. Read the runtime:",
          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → delegate unproven test acceptance to the manager before step 4.",
        ].join("\n"),
      },
    ];

    for (const c of cases) {
      const surfaces = collectGroup4WorkflowSurfaces([
        { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: c.content },
      ]);
      expect(
        findGroup4DelegationViolations(surfaces).length,
        `${c.name} must produce at least one Group 4 violation`,
      ).toBeGreaterThanOrEqual(1);
    }
  });
});
