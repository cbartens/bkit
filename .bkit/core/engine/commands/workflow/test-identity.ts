// Cycle-free leaf for test-block identity, hashing, line diffing, and pure red/green classification.
// Imports none of `tests.ts`, `context.ts`, `steps.ts`, or `open-decision.ts`, so any of them may import it.

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";

import { BKIT_TEST_FILE_SCRIPT } from "../../install/manifest.js";
import { gitReadEnv } from "../../ledgers/telemetry.js";
import { OUTPUT_LIMIT } from "../lib.js";
import { REPORT_ENV } from "./junit.js";

/** Minimal JUnit case shape accepted by pure `judgeRed` and `judgeGreen`. */
export interface CaseLike {
  name: string;
  state: string;
  message?: string;
  detail?: string;
}

/** The status row step a group's red writes: one row per `tests red` run, a state and blob per planned test. */
export const RED_STEP = "build-tests-red";

/** How a planned test stood at the group's red. */
export type RedState =
  | "red"
  | "red-replayed"
  | "red-not-loaded"
  | "passed-accepted"
  | "updated"
  | "taken-over"
  | "vacuous"
  | "missing"
  | "no-report"
  | "lint"
  | "unknown";

/** One planned test on a red row: its state, and the blob of its file as it stood then. */
export interface RedTest {
  task: number;
  test: string;
  testName: string;
  state: RedState;
  /** `git hash-object` of the test file, written to the object store; null when the file is missing. */
  blob: string | null;
  /**
   * Hash of the test's own lines (`testBlock`) as they stood; null when the file holds no
   * block for the name. Null, and absent on rows written before per-test locking, lock by `blob`.
   */
  block?: string | null;
  /** The tests step's reason, on `passed-accepted`. */
  reason?: string;
  /**
   * On `updated`: the commit the test already existed at — the group's start, or the run's
   * start for a takeover.
   */
  base?: string;
  /** The nearest earlier task naming this test that has a baseline (`planTakeovers` decides it is a takeover). */
  from?: number;
  /** Scrubbed bounded JUnit failure message captured at red (at most 500 chars). */
  failureMessage?: string;
  /** Scrubbed bounded JUnit failure detail/stack captured at red (at most 2,000 chars). */
  failureDetail?: string;
}

/**
 * The states that count as a red: the test failed, was proven failing via isolated pre-fix
 * replay (`red-replayed`), its file did not load, the tests step vouched for its pass, it is
 * an existing test updated and passing, whose diff the verifier judges (it may add expectations,
 * never remove or loosen one), or it is a test taken over from an earlier task, written in this
 * build and passing after its rewrite (reported as changed hands, not proven failing).
 */
export const RED_PROVEN: ReadonlySet<RedState> = new Set([
  "red",
  "red-replayed",
  "red-not-loaded",
  "passed-accepted",
  "updated",
  "taken-over",
]);

/** The key a planned test is looked up by: task numbers are unique across the plan. */
export const redKey = (task: number, test: string, name: string) =>
  JSON.stringify([task, test, name]);

/** The test a JUnit-style suite path (`suite > test`) names: its last segment. */
const lastSegment = (name: string) => name.split(" > ").pop()!.trim();

/**
 * Two planned test names name one test: equal, or, when one of them has no ` > ` (a bare
 * test name against a suite path), equal in their last segment. Two suite paths must match
 * whole: `a > works` and `b > works` are two tests.
 */
export const sameTestName = (a: string, b: string) =>
  a === b || ((!a.includes(" > ") || !b.includes(" > ")) && lastSegment(a) === lastSegment(b));

/** Strict Git object hash: 40-hex SHA-1 or 64-hex SHA-256. */
export const isGitObjectSha = (blob: string | null | undefined): blob is string =>
  typeof blob === "string" && /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/.test(blob);

/** The text a recorded blob holds, untrimmed; null when it is not a SHA or the object store lacks it. */
export function blobText(top: string, blob: string | null): string | null {
  if (!isGitObjectSha(blob)) return null;
  const res = spawnSync("git", ["cat-file", "-p", blob], {
    cwd: top,
    env: gitReadEnv(process.env),
    encoding: "utf-8",
    maxBuffer: OUTPUT_LIMIT,
  });
  // A stopped call can still exit 0 with the text cut.
  return !res.error && res.status === 0 ? res.stdout : null;
}

/** Leading whitespace width, a tab counting as one column. */
const indentOf = (line: string) => line.length - line.trimStart().length;

/** A line that only closes the block opened at its own indent. */
const CLOSER = /^(?:[)\]}]|end\b)/;

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** A comment line: a name in it is prose, not the test. */
const COMMENT = /^(?:\/\/|\/\*|\*|#|--|<!--)/;

/** A line opening a suite (`describe`, `context`, `suite`, a class), not a test. */
const SUITE = /^(?:[\w$]+\.)?(?:describe|context|suite|class)\b/;

/** A string-literal variable declaration (`const label = "name"`): holds a title value, not a test block. */
const STRING_VAR_DECL = /^(?:export\s+)?(?:const|let|var)\s+[\w$]+\s*=\s*["'`]/;

/**
 * The first line `matches` that is no comment, no string-literal variable declaration and opens
 * no suite; else the first matching suite line, so a suite that alone carries the name still
 * yields a block; else -1.
 */
function testStart(lines: string[], matches: (line: string) => boolean): number {
  let suite = -1;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!.trimStart();
    if (!matches(lines[i]!) || COMMENT.test(line) || STRING_VAR_DECL.test(line)) continue;
    if (!SUITE.test(line)) return i;
    if (suite < 0) suite = i;
  }
  return suite;
}

/** A quoted string on a line (`"…"`, `'…'` or a backtick string), its escapes kept. */
const QUOTED = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g;

/**
 * A title placeholder of Vitest's `test.each`: the printf forms (`%s`, `%d`, `%i`, `%f`, `%j`,
 * `%o`, `%#`, `%$`, and Jest's `%p`), `%%` (a literal `%`) and `$name` / `$name.path` / `$0`.
 */
const PLACEHOLDER = /%[sdifjop#$%]|\$[$\p{ID_Continue}.]+/gu;

/** A hole of a title template: the text of the name it stands for, and whether only `%#` / `%$` make it. */
interface Hole {
  text: string;
  index: boolean;
}

function expandsTo(title: string, name: string): Hole[] | null {
  const raw = title.replace(/\\(.)/g, "$1");
  const pieces = [""];
  const index: boolean[] = [];
  let last = 0;
  for (const m of raw.matchAll(PLACEHOLDER)) {
    pieces[pieces.length - 1] += raw.slice(last, m.index) + (m[0] === "%%" ? "%" : "");
    last = m.index + m[0].length;
    if (m[0] === "%%") continue;
    const isIndex = m[0] === "%#" || m[0] === "%$";
    if (pieces.length === 1 || pieces.at(-1) !== "") {
      pieces.push("");
      index.push(isIndex);
    } else index[index.length - 1] = index.at(-1)! && isIndex;
  }
  pieces[pieces.length - 1] += raw.slice(last);
  if (pieces.length < 2 || pieces.join("").trim() === "") return null;
  const first = pieces[0]!;
  const end = pieces.at(-1)!;
  if (first.length + end.length > name.length) return null;
  if (!name.startsWith(first) || !name.endsWith(end)) return null;
  const limit = name.length - end.length;
  const holes: Hole[] = [];
  let pos = first.length;
  for (let k = 1; k < pieces.length - 1; k++) {
    const piece = pieces[k]!;
    const at = name.indexOf(piece, pos);
    if (at < 0 || at + piece.length > limit) return null;
    holes.push({ text: name.slice(pos, at), index: index[k - 1]! });
    pos = at + piece.length;
  }
  holes.push({ text: name.slice(pos, limit), index: index.at(-1)! });
  return holes;
}

/** The text before an each-title, spaces removed, ends a curried call: `)(` or a backtick and `(`. */
const CURRIED = /[)`]\($/;

/** A line whose first character closes a table: `]`, `)`, `}` or a backtick. */
const TABLE_CLOSER = /^[)\]}`]/;

/** Whether the first `.each` of `table` (spaces removed) takes a table written inline: `([` or a backtick. */
function inlineTable(table: string): boolean {
  const at = table.indexOf(".each");
  return at >= 0 && /^(?:\(\[|`)/.test(table.slice(at + ".each".length));
}

/** An identifier character, or `$`: a value's text next to one is part of a longer word. */
const WORD_CHAR = /[$\p{ID_Continue}]/u;

/** Whether `value` occurs in `table` as a whole value: no identifier character or `$` on either side. */
function holdsValue(table: string, value: string): boolean {
  for (let at = table.indexOf(value); at >= 0; at = table.indexOf(value, at + 1)) {
    const prev = table[at - 1] ?? "";
    const next = table[at + value.length] ?? "";
    if (!WORD_CHAR.test(prev) && !WORD_CHAR.test(next)) return true;
  }
  return false;
}

function eachSpan(lines: string[], name: string): { start: number; end: number } | null {
  for (const suites of [false, true])
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]!;
      const lead = line.trimStart();
      if (COMMENT.test(lead) || SUITE.test(lead) !== suites) continue;
      for (const m of line.matchAll(QUOTED)) {
        const holes = expandsTo(m[1] ?? m[2] ?? m[3]!, name);
        if (holes === null) continue;
        const before = line.slice(0, m.index).replace(/\s/g, "");
        const opensLine = before === "" && i > 0;
        if (!CURRIED.test(opensLine ? lines[i - 1]!.replace(/\s/g, "") : before)) continue;
        const from = opensLine ? i - 1 : i;
        let start = from;
        if (TABLE_CLOSER.test(lines[from]!.trimStart())) {
          const base = indentOf(lines[from]!);
          start = -1;
          for (let j = from - 1; j >= 0; j--) {
            if (lines[j]!.trim() === "" || indentOf(lines[j]!) > base) continue;
            if (indentOf(lines[j]!) === base) start = j;
            break;
          }
          if (start < 0) continue;
        }
        const table = [...lines.slice(start, i), line.slice(0, m.index)]
          .join("")
          .replace(/\s/g, "");
        if (!inlineTable(table) || table.includes("...")) continue;
        const proven = holes.every(({ text, index }) => {
          const bare = text.replace(/\s/g, "");
          if (bare === "") return false;
          return index ? /^\d+$/.test(bare) : holdsValue(table, bare);
        });
        if (proven) return { start: start + 1, end: blockEnd(lines, from) + 1 };
      }
    }
  return null;
}

/** The 0-based last line of the block opened at `from`: deeper lines, then one closing line at its indent. */
function blockEnd(lines: string[], from: number): number {
  const base = indentOf(lines[from]!);
  let end = from;
  for (let i = from + 1; i < lines.length; i++) {
    const line = lines[i]!;
    if (line.trim() === "") continue;
    if (indentOf(line) > base) {
      end = i;
      continue;
    }
    if (indentOf(line) === base && CLOSER.test(line.trimStart())) end = i;
    break;
  }
  return end;
}

/**
 * The lines of the test named `name` in `text`, or null when no line names it.
 */
export function testBlock(text: string | null, name: string): string | null {
  if (text === null) return null;
  const span = testSpan(text, name);
  return span === null
    ? null
    : text
        .split("\n")
        .slice(span.start - 1, span.end)
        .join("\n");
}

/**
 * The 1-based first and last line of the test named `name` in `text` (the lines
 * `testBlock` returns), or null when no line names it.
 */
export function testSpan(text: string, name: string): { start: number; end: number } | null {
  const lines = text.split("\n");
  const quoted = [`"${name}"`, `'${name}'`, `\`${name}\``];
  let at = testStart(lines, (l) => quoted.some((q) => l.includes(q)));
  if (at < 0) {
    const word = new RegExp(`(^|[^\\w])${escapeRegExp(name)}([^\\w]|$)`);
    at = testStart(lines, (l) => word.test(l));
  }
  if (at < 0) {
    // A suite path (`suite > test`, as a JUnit report names it): the last segment is the test.
    const last = name.split(" > ").pop()!;
    const span = last === name ? null : testSpan(text, last);
    return span ?? eachSpan(lines, name);
  }
  let start = at;
  while (
    start > 0 &&
    /^["'`]/.test(lines[start]!.trimStart()) &&
    /\($/.test(lines[start - 1]!.trimEnd())
  )
    start -= 1;
  return { start: start + 1, end: blockEnd(lines, start) + 1 };
}

/**
 * The line diff of a test's own lines, `before` to `after`: unified lines (` `, `-`, `+`)
 * over a longest common subsequence, and the counts of lines removed and added.
 */
export function lineDiff(
  before: string,
  after: string,
): { text: string; removed: number; added: number } {
  const a = before === "" ? [] : before.split("\n");
  const b = after.split("\n");
  const lcs: number[][] = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0),
  );
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      lcs[i]![j] =
        a[i] === b[j] ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!);
  const out: string[] = [];
  let removed = 0;
  let added = 0;
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      out.push(` ${a[i]}`);
      i++;
      j++;
    } else if (i < a.length && (j >= b.length || lcs[i + 1]![j]! >= lcs[i]![j + 1]!)) {
      out.push(`-${a[i]}`);
      removed++;
      i++;
    } else {
      out.push(`+${b[j]}`);
      added++;
      j++;
    }
  }
  return { text: out.join("\n"), removed, added };
}

/** A repo-relative path with no `..` segment, no NUL byte, and no root/drive prefix, in `/` form; else null. */
export function safeRelative(p: string): string | null {
  if (p.includes("\0")) return null;
  const norm = path.posix.normalize(p.replace(/\\/g, "/"));
  if (norm === "." || norm === "" || norm.startsWith("/") || /^[a-z]:/i.test(norm)) return null;
  if (norm.split("/").includes("..")) return null;
  return norm;
}

function isWithinRoot(target: string, rootReal: string): boolean {
  const rel = path.relative(rootReal, target);
  return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
}

/**
 * Resolve `relPath` inside `root`, rejecting traversal (`..`), absolute/drive paths, NUL bytes,
 * and symlinks whose resolved `realpath` escapes `root`. Returns the contained absolute path
 * (real path for existing files, or validated target path when `allowMissing: true`), else null.
 */
export function resolveContainedPath(
  root: string,
  relPath: string,
  opts?: { allowMissing?: boolean },
): string | null {
  const rel = safeRelative(relPath);
  if (rel === null) return null;
  let rootReal: string;
  try {
    rootReal = fs.realpathSync(root);
  } catch {
    return null;
  }
  const segments = rel.split("/");
  const candidate = path.resolve(rootReal, ...segments);
  if (!isWithinRoot(candidate, rootReal)) return null;
  if (!opts?.allowMissing) {
    try {
      const targetReal = fs.realpathSync(candidate);
      if (!isWithinRoot(targetReal, rootReal)) return null;
      if (!fs.statSync(targetReal).isFile()) return null;
      return targetReal;
    } catch {
      return null;
    }
  }
  // Walk top-down so dangling leaf or parent symlinks fail closed instead of falling through ENOENT.
  let cur = rootReal;
  for (let i = 0; i < segments.length; i += 1) {
    const next = path.join(cur, segments[i]!);
    let stat: fs.Stats;
    try {
      stat = fs.lstatSync(next);
    } catch (err) {
      if ((err as NodeJS.ErrnoException)?.code !== "ENOENT") return null;
      const tail = path.resolve(cur, ...segments.slice(i));
      return isWithinRoot(tail, rootReal) ? tail : null;
    }
    if (stat.isSymbolicLink()) {
      let resolved: string;
      try {
        resolved = fs.realpathSync(next);
      } catch {
        return null;
      }
      if (resolved !== rootReal && !isWithinRoot(resolved, rootReal)) return null;
      if (i === segments.length - 1 && !isWithinRoot(resolved, rootReal)) return null;
      cur = resolved;
    } else {
      cur = next;
    }
  }
  if (!isWithinRoot(cur, rootReal)) return null;
  let curStat: fs.Stats;
  try {
    curStat = fs.statSync(cur);
  } catch {
    return null;
  }
  if (!curStat.isFile()) return null;
  return cur;
}

/**
 * The line diff of the test's own lines from the baseline text `blob` to the file now, and
 * whether it only adds lines; null when either side cannot be read.
 */
export function baselineDiff(
  top: string,
  blob: string | null,
  test: string,
  name: string,
): { additive: boolean; diff: string } | null {
  // A null blob is a red that recorded the file `missing`: every line of the test is added.
  const was = blob === null ? "" : testBlock(blobText(top, blob), name);
  const abs = resolveContainedPath(top, test);
  const now = abs !== null ? testBlock(fs.readFileSync(abs, "utf-8"), name) : null;
  if (was === null || now === null) return null;
  const d = lineDiff(was, now);
  return { additive: d.removed === 0, diff: d.text };
}

/** The sha-1 of a test's own lines (`testBlock`), or null when `text` holds no such test. */
export function blockHash(text: string | null, name: string): string | null {
  const block = testBlock(text, name);
  return block === null ? null : createHash("sha1").update(block).digest("hex");
}

/** A report case is the named test when its name is the name, or ends with it as the last segment. */
export const isNamedCase = (caseName: string, want: string) =>
  caseName === want || caseName.endsWith(` ${want}`);

const caseNames = (cases: readonly CaseLike[]) =>
  cases.length === 0
    ? "the report holds no tests"
    : `the report holds ${cases
        .slice(0, 5)
        .map((c) => `"${c.name}"`)
        .join(", ")}${cases.length > 5 ? ", …" : ""}`;

/** The stem a load error names: the test file's base name without its extension. */
const fileStem = (file: string) => path.posix.basename(file).replace(/\.[^.]*$/, "");

/** The red states `judgeRed` tells apart. */
export type JudgedRed = Extract<
  RedState,
  "red" | "red-not-loaded" | "vacuous" | "missing" | "no-report"
>;

/**
 * How `want` stood in a red run of `file`, from its JUnit report and the run's printed
 * `output`: `red` (the named test failed or errored), `red-not-loaded` (the report holds no
 * case, or only non-passing cases named after the file itself while the output names none of
 * the file's planned tests `names`: a load error, which an import of unwritten code is),
 * `vacuous` (the named test passed, so it proves nothing before the task's code), `missing`
 * (it did not run, was skipped, or the file ran but the report holds no case of that name) or
 * `no-report`.
 */
export function judgeRed(
  cases: readonly CaseLike[] | null,
  want: string,
  file: string,
  run: { output: string; names: readonly string[] } = { output: "", names: [] },
): { state: JudgedRed; detail: string } {
  if (cases === null)
    return {
      state: "no-report",
      detail: `no JUnit report at $${REPORT_ENV} — ${BKIT_TEST_FILE_SCRIPT} must write one`,
    };
  const named = cases.filter((c) => isNamedCase(c.name, want));
  if (named.length === 0) {
    const stem = fileStem(file);
    const fileLevel = cases.every((c) => c.state !== "passed" && c.name.includes(stem));
    const printed = run.names.find((n) => run.output.includes(n));
    if (cases.length === 0 || (fileLevel && printed === undefined))
      return {
        state: "red-not-loaded",
        detail: `\`${file}\` did not load${cases[0]?.message ? `: ${cases[0].message}` : ""}`,
      };
    if (fileLevel)
      return {
        state: "missing",
        detail: `\`${file}\` ran (its output names "${printed}"), but its report has no case "${want}"; ${caseNames(cases)}`,
      };
    return { state: "missing", detail: `"${want}" did not run; ${caseNames(cases)}` };
  }
  if (named.some((c) => c.state === "passed"))
    return {
      state: "vacuous",
      detail: `"${want}" passes at its red, so it proves nothing`,
    };
  if (named.some((c) => c.state === "skipped"))
    return { state: "missing", detail: `"${want}" was skipped, not run` };
  const failed = named.find((c) => c.state !== "passed")!;
  return { state: "red", detail: `${failed.state}${failed.message ? `: ${failed.message}` : ""}` };
}

/** Why a run is not green for `want`, or null when every case of the named test passed. */
export function judgeGreen(cases: readonly CaseLike[] | null, want: string): string | null {
  if (cases === null)
    return `no JUnit report at $${REPORT_ENV} — ${BKIT_TEST_FILE_SCRIPT} must write one`;
  const named = cases.filter((c) => isNamedCase(c.name, want));
  if (named.length === 0) return `the named test "${want}" did not run; ${caseNames(cases)}`;
  const bad = named.find((c) => c.state !== "passed");
  return bad === undefined
    ? null
    : `"${want}" ${bad.state}${bad.message ? `: ${bad.message}` : ""}`;
}
