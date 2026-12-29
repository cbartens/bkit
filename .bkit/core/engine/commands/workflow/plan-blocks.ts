// The one reader of a plan's (or a change-shape issue's) task section: groups and
// task blocks between lowercase HTML-comment markers, each task's uppercase fields.
//
//   <!-- bkit:group N start -->
//   ### TASK GROUP N: {title}      (`### GROUP N: {title}` is read too)
//   <!-- bkit:task M start -->
//   - [ ] **TASK M:** {title}
//     - **UPDATE:** `symbol` in `file`: what changes
//     - **DONE WHEN:** ...
//     - **TEST FIRST:**
//       - `test file` `test name` fails on ...
//   <!-- bkit:task M end -->
//   <!-- bkit:group N end -->
//
// Pure text in, groups / tasks / line-numbered errors out; no file-system access, so
// `tests`, `challenge` and the run facts share it. Fenced code is skipped. Task-like
// text outside every task block is an error of kind `stray`, never silently unread.

import * as path from "node:path";

/** The task fields, written in uppercase as `**LABEL:**`. */
export const PLAN_FIELDS = [
  "CREATE",
  "READ",
  "UPDATE",
  "DELETE",
  "DEPENDS ON",
  "DONE WHEN",
  "TEST FIRST",
  "TEST EXCEPTION",
] as const;
export type PlanField = (typeof PLAN_FIELDS)[number];

/** A challenge or review task's `**Severity:**` meta value. */
export const SEVERITY = /\*\*Severity:\*\*\s*(CRITICAL|HIGH|MEDIUM|LOW)\b/;

/** Why every plan reader (`tests`, `tasks`, `ledgers triage`) refuses a plan with no task blocks. */
export const NO_MARKERS_REASON =
  "this plan has no task markers; run /bkit-build again to convert it";

/** Heading title of an engine-appended test-takeover group. */
export const TAKEOVER_GROUP_TITLE = "Planned tests the build took over";

/** Heading title of an engine-appended build-challenge group for `round`. */
export const challengeGroupTitle = (round: number): string => `Challenge round ${round} findings`;

/** Round number of a `Challenge round R findings` group title, or null for any other group title. */
export const challengeGroupRound = (title: string): number | null => {
  const m = /^Challenge round (\d+) findings$/.exec(title);
  return m ? Number(m[1]) : null;
};

/** True when `title` names an engine-appended takeover or build-challenge group. */
export const isEngineAppendedGroupTitle = (title: string): boolean =>
  title === TAKEOVER_GROUP_TITLE || /^Challenge round \d+ findings$/.test(title);

/** A CREATE / READ / UPDATE / DELETE line: `` `symbol` in `file`: what ``, or `` `file`: what ``. */
export interface PlanRef {
  /** Absent on the file-only form. A Markdown section is `§ heading text`. */
  symbol?: string;
  file: string;
  what: string;
  /** 1-based plan line. */
  line: number;
}

export interface PlanTest {
  test: string;
  name: string;
  line: number;
}

export interface PlanTestFirst {
  line: number;
  /** The `n/a — {reason}` reason, when the task names no test. */
  na?: string;
  tests: PlanTest[];
  /** 1-based lines of entries that are neither a test nor `n/a`. */
  malformed: number[];
}

/** An owner-accepted missing red: the tests it covers and its 1-based plan lines. */
export interface PlanTestException {
  tests: PlanTest[];
  lines: number[];
  /** The field's text, entries joined: the reason when the task names no test. */
  text: string;
}

export interface PlanTaskBlock {
  task: number;
  group: number;
  title: string;
  /** The task's box is ticked `[x]`. */
  done: boolean;
  /** 1-based lines of its start and end markers. */
  line: number;
  end: number;
  create: PlanRef[];
  read: PlanRef[];
  update: PlanRef[];
  delete: PlanRef[];
  dependsOn: number[];
  doneWhen?: string;
  testFirst?: PlanTestFirst;
  testException?: PlanTestException;
  /** The block's lines, markers included. */
  text: string;
}

export interface PlanGroup {
  group: number;
  title: string;
  line: number;
  end: number;
  tasks: PlanTaskBlock[];
}

export interface PlanBlockError {
  line: number;
  /** `format`: a malformed block; `stray`: task-like text outside every task block. */
  kind: "format" | "stray";
  message: string;
}

export interface PlanBlocks {
  groups: PlanGroup[];
  tasks: PlanTaskBlock[];
  errors: PlanBlockError[];
  /** 1-based line of a code fence that never closes: nothing after it is read. */
  fenceOpen?: number;
}

/** One Reuse Inventory row: the line as written, its `File` cell's paths and its `Decision` cell. */
export interface InventoryRow {
  line: string;
  files: string[];
  decision: string;
}

/** The Reuse Inventory table: its header and separator lines, and its rows. */
export interface ReuseInventory {
  head: string[];
  rows: InventoryRow[];
}

const tableCells = (row: string) =>
  row
    .split("|")
    .slice(1, -1)
    .map((c) => c.trim());

/**
 * The first table under the first heading matching `heading`, before the next heading of
 * the same or a higher level: the header line's index and its cells. No heading or table → null.
 */
function firstTable(lines: string[], heading: RegExp): { head: number; cols: string[] } | null {
  const start = lines.findIndex((l) => heading.test(l));
  if (start < 0) return null;
  const level = /^#+/.exec(lines[start]!)![0].length;
  const ends = (l: string) => new RegExp(`^#{1,${level}} `).test(l);
  let head = -1;
  for (let i = start + 1; i < lines.length && !ends(lines[i]!); i++)
    if (/^\s*\|/.test(lines[i]!)) {
      head = i;
      break;
    }
  if (head < 0) return null;
  return { head, cols: tableCells(lines[head]!) };
}

/** The test tier `docs/testing.md` records for a test file's name. */
export const testTier = (file: string) =>
  /\.integration\.test\./.test(file)
    ? "Integration"
    : /\.live\.test\./.test(file)
      ? "@live (golden)"
      : /\.e2e\.(?:test|spec)\.|(?:^|\/)e2e\//i.test(file)
        ? "E2E"
        : "Unit";

/**
 * The plan's Reuse Inventory: the first table under the first heading naming Reuse
 * Inventory, before the next heading of the same or a higher level. Each row's `File`
 * cell gives its backticked paths, normalised. No heading, table or `File` column → null.
 */
export function reuseInventory(text: string): ReuseInventory | null {
  const lines = text.split(/\r?\n/);
  const table = firstTable(lines, /^#{2,4} .*Reuse Inventory/i);
  if (table === null) return null;
  const file = table.cols.findIndex((c) => /^file\b/i.test(c));
  const decision = table.cols.findIndex((c) => /^decision\b/i.test(c));
  if (file < 0) return null;
  const rows: InventoryRow[] = [];
  for (let i = table.head + 2; i < lines.length && /^\s*\|/.test(lines[i]!); i++) {
    const cells = tableCells(lines[i]!);
    rows.push({
      line: lines[i]!,
      files: rawSpans(cells[file] ?? "").map((f) => path.posix.normalize(f)),
      decision: decision < 0 ? "" : (cells[decision] ?? ""),
    });
  }
  return { head: lines.slice(table.head, table.head + 2), rows };
}

/** One `Derived Test Matrix` row: its cells, its line, its parsed tier, and the tasks its `Task` cell names. */
export interface MatrixRow {
  /** The row as written. */
  line: string;
  /** 1-based plan line. */
  number: number;
  /** The row's cells, in header order. */
  cells: string[];
  /** The row's `Type` cell when the header carries a `Type` column; null otherwise. */
  tier: string | null;
  /** The task numbers its `Task` cell names. */
  tasks: number[];
}

/** The plan's `Derived Test Matrix` table: its header, the `Type` and `Task` columns and its rows. */
export interface DerivedTestMatrix {
  /** The header and separator lines. */
  head: string[];
  /** 1-based line of the header row. */
  line: number;
  /** The `Type` column's index; null when the header carries none. */
  typeColumn: number | null;
  /** The `Task` column's index; null when the header carries none. */
  taskColumn: number | null;
  rows: MatrixRow[];
}

/** One `Supersession Inventory` row: its line and the backticked paths it names. */
export interface SupersessionRow {
  /** The row as written. */
  line: string;
  /** 1-based plan line. */
  number: number;
  /** The row's backticked paths, normalised. */
  files: string[];
}

/** The plan's `Derived Test Matrix` over `tableCells`; null when the plan has no such table. */
export function derivedTestMatrix(text: string): DerivedTestMatrix | null {
  const lines = text.split(/\r?\n/);
  const table = firstTable(lines, /^#{2,4} .*Derived Test Matrix/i);
  if (table === null) return null;
  const typeColumn = table.cols.findIndex((c) => /^type\b/i.test(c));
  const column = table.cols.findIndex((c) => /^task\b/i.test(c));
  const rows: MatrixRow[] = [];
  for (let i = table.head + 2; i < lines.length && /^\s*\|/.test(lines[i]!); i++) {
    const cells = tableCells(lines[i]!);
    const rawTier = typeColumn < 0 ? "" : (cells[typeColumn] ?? "").trim();
    rows.push({
      line: lines[i]!,
      number: i + 1,
      cells,
      tier: rawTier === "" ? null : rawTier,
      tasks: column < 0 ? [] : [...(cells[column] ?? "").matchAll(/\d+/g)].map((m) => Number(m[0])),
    });
  }
  return {
    head: lines.slice(table.head, table.head + 2),
    line: table.head + 1,
    typeColumn: typeColumn < 0 ? null : typeColumn,
    taskColumn: column < 0 ? null : column,
    rows,
  };
}

/** The plan's `Supersession Inventory` rows over `tableCells`; null when the plan has no such table. */
export function supersessionInventory(text: string): SupersessionRow[] | null {
  const lines = text.split(/\r?\n/);
  const table = firstTable(lines, /^#{2,4} .*Supersession Inventory/i);
  if (table === null) return null;
  const column = table.cols.findIndex((c) => /^existing\b/i.test(c));
  const rows: SupersessionRow[] = [];
  for (let i = table.head + 2; i < lines.length && /^\s*\|/.test(lines[i]!); i++) {
    const cells = tableCells(lines[i]!);
    rows.push({
      line: lines[i]!,
      number: i + 1,
      files: spansOf(cells[column < 0 ? 0 : column] ?? "").map((f) => path.posix.normalize(f)),
    });
  }
  return rows;
}

/** One `Documentation Updates` row: the line as written and its cells. */
export interface DocumentationRow {
  line: string;
  cells: string[];
}

/** The plan's `Documentation Updates` header lines and rows over `tableCells`; null when the plan has no such table. */
export function documentationUpdates(
  text: string,
): { head: string[]; rows: DocumentationRow[] } | null {
  const lines = text.split(/\r?\n/);
  const table = firstTable(lines, /^#{2,4} .*Documentation Updates/i);
  if (table === null) return null;
  const rows: DocumentationRow[] = [];
  for (let i = table.head + 2; i < lines.length && /^\s*\|/.test(lines[i]!); i++)
    rows.push({ line: lines[i]!, cells: tableCells(lines[i]!) });
  return { head: lines.slice(table.head, table.head + 2), rows };
}

/** One `Out of Scope` row: the line as written, its 1-based line, and its cells. */
export interface OutOfScopeRow {
  /** The row as written. */
  line: string;
  /** 1-based plan line. */
  number: number;
  /** The row's cells, in header order. */
  cells: string[];
}

/** The plan's `Out of Scope` rows over `tableCells`; null when the plan has no such table. */
export function outOfScope(text: string): OutOfScopeRow[] | null {
  const lines = text.split(/\r?\n/);
  const table = firstTable(lines, /^#{2,4} .*Out of Scope/i);
  if (table === null) return null;
  const rows: OutOfScopeRow[] = [];
  for (let i = table.head + 2; i < lines.length && /^\s*\|/.test(lines[i]!); i++)
    rows.push({ line: lines[i]!, number: i + 1, cells: tableCells(lines[i]!) });
  return rows;
}

/** The error for a code fence opened at `line` and never closed. */
export const fenceNeverClosed = (line: number) =>
  `the code fence at line ${line} is never closed; nothing after it is read`;

/** The fields a task writes at most once; CREATE / READ / UPDATE / DELETE repeat, one line per ref. */
const SINGLE_FIELDS: ReadonlySet<PlanField> = new Set([
  "DEPENDS ON",
  "DONE WHEN",
  "TEST FIRST",
  "TEST EXCEPTION",
]);

const MARKER = /^\s*<!--\s*bkit:(group|task)\s+(\d+)\s+(start|end)\s*-->\s*$/;
const GROUP_HEAD = /^###\s+(?:TASK\s+)?GROUP\s+(\d+):\s*(.*)$/;
export const TASK_HEAD = /^\s*- \[([ xX])\] \*\*TASK (\d+):\*\*\s*(.*)$/;
const LABEL_LINE = /^(\s*)(?:- )?\*\*([A-Za-z][A-Za-z -]*?):\*\*\s*(.*)$/;
const SUB_BULLET = /^(\s*)- (.*)$/;
const FENCE = /^\s*(`{3,}|~{3,})(.*)$/;
const FENCE_CLOSE = /^\s*(`{3,}|~{3,})\s*$/;

/** The open fence after a line; closing fences match its character and minimum length. */
export function nextFence(line: string, open: string | null): string | null {
  const m = FENCE.exec(line);
  const mark = m?.[1];
  if (mark === undefined) return open;
  if (open === null) {
    // CommonMark: backtick fence info strings cannot contain backticks.
    if (mark[0] === "`" && m![2]!.includes("`")) return null;
    return mark;
  }
  // A closing fence carries no info string: only the fence characters and spaces.
  const closes = mark.startsWith(open) && FENCE_CLOSE.test(line);
  return closes ? null : open;
}

const STRAY_TASK = /\*\*\s*task\s+\d+/i;
/** A bold `**TASK N:**` inside a task block other than its own task line. */
const INNER_TASK = /(?<!\S)\*\*task\s+\d+\s*:?\s*\*\*/i;
const STRAY_FIELD = new RegExp(
  String.raw`\*\*\s*(${[...PLAN_FIELDS, "TEST-ORDER EXCEPTION"].join("|")})\s*(?::\*\*|\*\*\s*:)`,
  "i",
);

/**
 * One inline code span of a plan line, its text the one capture group: `\`` inside it is a
 * backtick, so the span ends at the first later backtick no backslash precedes. A span ending
 * in a backslash therefore runs on to the next unescaped backtick: into the next span on the
 * line when one follows, else it ends at its own closing backtick.
 */
export const CODE_SPAN = /`((?:\\`|[^`])+)`/.source;

/** A span of two or more backticks, a `CODE_SPAN`, or an empty one-backtick span. */
export const ANY_SPAN = new RegExp(String.raw`(\x60{2,})[\s\S]*?\1|${CODE_SPAN}|\x60\x60`, "g");

/** `text` with inline code spans removed: prose naming a label is not the label. */
const withoutCode = (text: string) => text.replace(ANY_SPAN, "");

/** A `CODE_SPAN` capture as its value: each `\`` read as a backtick. */
export const spanValue = (captured: string) => captured.replace(/\\`/g, "`");

/** `value` as one inline code span that `CODE_SPAN` reads back: each backtick written `\``. */
export const codeSpan = (value: string) => `\`${value.replace(/`/g, "\\`")}\``;

/** The values of the inline code spans in `text`, untrimmed. */
export const rawSpans = (text: string) =>
  [...text.matchAll(new RegExp(CODE_SPAN, "g"))].map((m) => spanValue(m[1]!));

/** The values of the inline code spans in `text`, each trimmed. */
export const spansOf = (text: string) => rawSpans(text).map((s) => s.trim());

const SYMBOL_REF = new RegExp(String.raw`^${CODE_SPAN}\s+in\s+${CODE_SPAN}\s*(?::\s*([\s\S]*))?$`);
const SECTION_REF = new RegExp(String.raw`^(§[^\x60]*?)\s+in\s+${CODE_SPAN}\s*(?::\s*([\s\S]*))?$`);
const FILE_REF = new RegExp(String.raw`^${CODE_SPAN}\s*(?::\s*([\s\S]*))?$`);

/** A CREATE / READ / UPDATE / DELETE value, or null when it is none of the forms. */
export function parseRef(value: string, line: number): PlanRef | null {
  const v = value.trim();
  const sym = SYMBOL_REF.exec(v);
  if (sym)
    return {
      symbol: spanValue(sym[1]!).trim(),
      file: spanValue(sym[2]!).trim(),
      what: (sym[3] ?? "").trim(),
      line,
    };
  const section = SECTION_REF.exec(v);
  if (section)
    return {
      symbol: section[1]!.trim(),
      file: spanValue(section[2]!).trim(),
      what: (section[3] ?? "").trim(),
      line,
    };
  const file = FILE_REF.exec(v);
  if (file) return { file: spanValue(file[1]!).trim(), what: (file[2] ?? "").trim(), line };
  return null;
}

interface FieldEntry {
  label: PlanField;
  line: number;
  value: string;
  indent: number;
  items: Array<{ line: number; text: string }>;
  last: number;
}

const testOf = (text: string, line: number): PlanTest | null => {
  const spans = spansOf(text);
  return spans.length >= 2
    ? { test: path.posix.normalize(spans[0]!), name: spans[1]!, line }
    : null;
};

/** One task's fields from its entries; format errors are pushed to `errors`. */
function taskFromFields(
  head: { task: number; group: number; title: string; done: boolean; line: number; end: number },
  fields: FieldEntry[],
  text: string,
  errors: PlanBlockError[],
): PlanTaskBlock {
  const t: PlanTaskBlock = {
    ...head,
    create: [],
    read: [],
    update: [],
    delete: [],
    dependsOn: [],
    text,
  };
  const refs: Record<string, PlanRef[]> = {
    CREATE: t.create,
    READ: t.read,
    UPDATE: t.update,
    DELETE: t.delete,
  };
  for (const f of fields) {
    const entries = [
      ...(f.value.trim() === "" ? [] : [{ line: f.line, text: f.value }]),
      ...f.items,
    ];
    if (f.label in refs) {
      if (entries.length === 0)
        errors.push({
          line: f.line,
          kind: "format",
          message: `TASK ${t.task}: ${f.label} is empty`,
        });
      for (const e of entries) {
        const ref = parseRef(e.text, e.line);
        if (ref === null)
          errors.push({
            line: e.line,
            kind: "format",
            message: `TASK ${t.task}: ${f.label} is neither \`symbol\` in \`file\`: what nor \`file\`: what`,
          });
        else refs[f.label]!.push(ref);
      }
    } else if (f.label === "DEPENDS ON") {
      // `TASK N` names when the entry has them, else bare numbers as the template writes them;
      // an entry starting `none` names no task, whatever follows it. `GROUP N` numbers name
      // groups, never tasks.
      for (const e of entries) {
        if (/^none\b/i.test(e.text.trim())) continue;
        const text = e.text.replace(/\bGROUPS?\s+\d+(?:\s*(?:,|&|-|–|and)\s*\d+)*/gi, "");
        const named = [...text.matchAll(/TASK\s+(\d+)/gi)];
        const nums = named.length > 0 ? named : [...text.matchAll(/\b(\d+)\b/g)];
        for (const m of nums) t.dependsOn.push(Number(m[1]));
      }
    } else if (f.label === "DONE WHEN") {
      t.doneWhen = entries.map((e) => e.text.trim()).join(" ");
    } else if (f.label === "TEST FIRST") {
      const tf: PlanTestFirst = { line: f.line, tests: [], malformed: [] };
      for (const e of entries) {
        if (/^n\/a\b/i.test(e.text.trim())) {
          tf.na = e.text.trim().replace(/^n\/a\s*[—–-]?\s*/i, "");
          continue;
        }
        const test = testOf(e.text, e.line);
        if (test === null) tf.malformed.push(e.line);
        else tf.tests.push(test);
      }
      t.testFirst = tf;
    } else {
      const tests = entries.map((e) => testOf(e.text, e.line)).filter((x) => x !== null);
      const lines = Array.from({ length: f.last - f.line + 1 }, (_, k) => f.line + k);
      t.testException = { tests, lines, text: entries.map((e) => e.text.trim()).join(" ") };
    }
  }
  return t;
}

/** Groups, tasks and errors of a plan's (or issue's) task section. */
export function parsePlanBlocks(text: string): PlanBlocks {
  const lines = text.split(/\r?\n/);
  const errors: PlanBlockError[] = [];
  const groups: PlanGroup[] = [];
  const tasks: PlanTaskBlock[] = [];
  const groupSeen = new Map<number, number>();
  const taskSeen = new Map<number, number>();
  const err = (line: number, message: string) => errors.push({ line, kind: "format", message });
  /**
   * Group numbers ascend through the file: the build runs groups in file order. Task numbers
   * ascend within a group, so a Decision Pause task numbered above the plan's highest can join
   * the paused group.
   */
  let lastGroup = 0;
  let lastTask = 0;
  const numbered = (kind: "GROUP" | "TASK", no: number, last: number, n: number) => {
    if (no === 0) err(n, `${kind} 0: ${kind.toLowerCase()} numbers start at 1`);
    else if (no <= last)
      err(
        n,
        `${kind} ${no} comes after ${kind} ${last}; number ${kind.toLowerCase()}s in ascending order`,
      );
  };

  let fence: string | null = null;
  let fenceLine = 0;
  let group: PlanGroup | null = null;
  let task: {
    task: number;
    line: number;
    head: RegExpExecArray | null;
    fields: FieldEntry[];
    /** The field later lines continue; null after a line that is no field. */
    current: FieldEntry | null;
    counted: boolean;
  } | null = null;
  /** The marker whose next non-blank line must be its heading. */
  let expect: { kind: "group" | "task"; n: number; line: number } | null = null;

  const closeTask = (end: number) => {
    const open = task!;
    task = null;
    if (!open.counted) return;
    const block = taskFromFields(
      {
        task: open.task,
        group: group?.group ?? 0,
        title: (open.head?.[3] ?? "").trim(),
        done: open.head !== null && open.head[1] !== " ",
        line: open.line,
        end,
      },
      open.fields,
      lines.slice(open.line - 1, end).join("\n"),
      errors,
    );
    tasks.push(block);
    group?.tasks.push(block);
  };

  for (const [i, raw] of lines.entries()) {
    const n = i + 1;
    const next = nextFence(raw, fence);
    if (next !== fence) {
      fence = next;
      fenceLine = n;
      continue;
    }
    if (fence !== null) continue;

    if (expect !== null && raw.trim() !== "") {
      const want = expect;
      expect = null;
      if (want.kind === "group") {
        const h = GROUP_HEAD.exec(raw);
        if (h === null)
          err(
            n,
            `GROUP ${want.n} (line ${want.line}) is not followed by \`### TASK GROUP ${want.n}: {title}\``,
          );
        else if (Number(h[1]) !== want.n)
          err(
            n,
            `heading says GROUP ${h[1]}, its marker at line ${want.line} says GROUP ${want.n}`,
          );
        else if (group !== null) group.title = h[2]!.trim();
        if (h !== null) continue;
      } else {
        const h = TASK_HEAD.exec(raw);
        if (h === null)
          err(
            n,
            `TASK ${want.n} (line ${want.line}) is not followed by \`- [ ] **TASK ${want.n}:** {title}\``,
          );
        else if (Number(h[2]) !== want.n)
          err(
            n,
            `task line says TASK ${h[2]}, its marker at line ${want.line} says TASK ${want.n}`,
          );
        else if (task !== null) task.head = h;
        if (h !== null) continue;
      }
    }

    const marker = MARKER.exec(raw);
    if (marker) {
      const kind = marker[1] === "group" ? "group" : "task";
      const edge = marker[3];
      const no = Number(marker[2]);
      if (kind === "group" && edge === "start") {
        if (task !== null) {
          err(n, `GROUP ${no} starts inside TASK ${task.task} (line ${task.line})`);
          closeTask(n - 1);
        }
        if (group !== null)
          err(n, `GROUP ${no} starts inside GROUP ${group.group} (line ${group.line})`);
        if (groupSeen.has(no)) err(n, `GROUP ${no} is already used at line ${groupSeen.get(no)}`);
        else {
          groupSeen.set(no, n);
          numbered("GROUP", no, lastGroup, n);
          lastGroup = no;
        }
        lastTask = 0;
        group = { group: no, title: "", line: n, end: n, tasks: [] };
        groups.push(group);
        expect = { kind, n: no, line: n };
      } else if (kind === "task" && edge === "start") {
        if (task !== null) {
          err(n, `TASK ${no} starts inside TASK ${task.task} (line ${task.line})`);
          closeTask(n - 1);
        }
        if (group === null)
          err(n, `TASK ${no} starts outside a group: wrap it in \`<!-- bkit:group N start -->\``);
        const dup = taskSeen.has(no);
        if (dup)
          err(
            n,
            `TASK ${no} is already used at line ${taskSeen.get(no)}; task numbers are unique in the plan`,
          );
        else {
          taskSeen.set(no, n);
          numbered("TASK", no, lastTask, n);
          lastTask = no;
        }
        task = {
          task: no,
          line: n,
          head: null,
          fields: [],
          current: null,
          counted: group !== null && !dup,
        };
        expect = { kind, n: no, line: n };
      } else if (kind === "task") {
        if (task === null) err(n, `\`<!-- bkit:task ${no} end -->\` has no open TASK ${no}`);
        else {
          if (task.task !== no)
            err(
              n,
              `\`<!-- bkit:task ${no} end -->\` closes TASK ${task.task}, opened at line ${task.line}`,
            );
          closeTask(n);
        }
      } else {
        if (task !== null) {
          err(n, `GROUP ${no} ends inside TASK ${task.task} (line ${task.line})`);
          closeTask(n - 1);
        }
        if (group === null) err(n, `\`<!-- bkit:group ${no} end -->\` has no open GROUP ${no}`);
        else {
          if (group.group !== no)
            err(
              n,
              `\`<!-- bkit:group ${no} end -->\` closes GROUP ${group.group}, opened at line ${group.line}`,
            );
          group.end = n;
          group = null;
        }
      }
      continue;
    }

    if (task !== null) {
      if (INNER_TASK.test(withoutCode(raw))) {
        err(
          n,
          `TASK ${task.task}: a second task line inside its block; give that task its own \`<!-- bkit:task N start -->\` block`,
        );
        task.current = null;
        continue;
      }
      const label = LABEL_LINE.exec(raw);
      if (label) {
        const name = label[2]!.trim();
        const known = PLAN_FIELDS.find((f) => f === name);
        const first = task.fields.find((f) => f.label === known);
        if (known !== undefined && SINGLE_FIELDS.has(known) && first !== undefined) {
          err(
            n,
            `TASK ${task.task}: **${known}:** is written twice (first at line ${first.line}); write each field once`,
          );
          task.current = null;
          continue;
        }
        if (known !== undefined) {
          task.current = {
            label: known,
            line: n,
            value: label[3]!,
            indent: label[1]!.length,
            items: [],
            last: n,
          };
          task.fields.push(task.current);
          continue;
        }
        if (PLAN_FIELDS.some((f) => f === name.toUpperCase()))
          err(n, `TASK ${task.task}: write the label in uppercase: **${name.toUpperCase()}:**`);
        else if (/^[A-Z][A-Z -]*$/.test(name))
          err(
            n,
            `TASK ${task.task}: unknown label **${name}:** (fields: ${PLAN_FIELDS.join(", ")})`,
          );
        task.current = null;
        continue;
      }
      const field = task.current;
      if (field === null || raw.trim() === "") continue;
      const bullet = SUB_BULLET.exec(raw);
      if (bullet && bullet[1]!.length <= field.indent) task.current = null;
      else {
        if (bullet) field.items.push({ line: n, text: bullet[2]! });
        else if (field.items.length > 0) field.items.at(-1)!.text += ` ${raw.trim()}`;
        else field.value += ` ${raw.trim()}`;
        field.last = n;
      }
      continue;
    }

    if (raw.trim() === "") continue;
    const prose = withoutCode(raw);
    if (STRAY_TASK.test(prose) || STRAY_FIELD.test(prose))
      errors.push({
        line: n,
        kind: "stray",
        message: `task-like text outside every task block: ${raw.trim()}`,
      });
  }

  if (fence !== null) err(fenceLine, fenceNeverClosed(fenceLine));
  if (task !== null) {
    const open = task as { task: number; line: number };
    err(open.line, `TASK ${open.task} has no \`<!-- bkit:task ${open.task} end -->\``);
    closeTask(lines.length);
  }
  if (group !== null) {
    const open = group as PlanGroup;
    err(open.line, `GROUP ${open.group} has no \`<!-- bkit:group ${open.group} end -->\``);
    open.end = lines.length;
  }
  if (expect !== null) {
    const want = expect as { kind: string; n: number; line: number };
    err(want.line, `${want.kind.toUpperCase()} ${want.n} has no heading line`);
  }
  errors.sort((a, b) => a.line - b.line);
  return fence === null
    ? { groups, tasks, errors }
    : { groups, tasks, errors, fenceOpen: fenceLine };
}

/**
 * The task numbers a plan-execute log records `DONE — TASK N` for, in log order. `verbs`
 * widens the reader to the log's other closing lines (`BLOCKED`), so one parser serves
 * every caller; the default reads `DONE` only, which is what "the task is done" means.
 */
export function doneTasks(log: string, verbs: readonly string[] = ["DONE"]): number[] {
  const closing = verbs.map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return [...log.matchAll(new RegExp(`^(?:${closing})\\s*[—–-]+\\s*TASK\\s+(\\d+)\\b`, "gim"))].map(
    (m) => Number(m[1]),
  );
}

const BREAKING_HEADING = /^breaking changes\b/i;
const HUMAN_CONFIRMATION_HEADING = /^human confirmation\b/i;
const BREAKING_CONFIRMED_BOX = /^[-*]\s+\[[xX]\]\s+\*\*Breaking Changes confirmed\b/i;
/** The `Sensitive-file changes` label, with or without a suffix such as `(Task 2)`. */
export const SENSITIVE_LABEL_SOURCE = String.raw`(?:\*\*Sensitive-file changes\b[^*]*?(?::\*\*|\*\*:)|Sensitive-file changes(?:\s*\([^)]*\))?:)`;
const SENSITIVE_LABEL = new RegExp(String.raw`^(?:[-*]\s+)?${SENSITIVE_LABEL_SOURCE}`, "i");
const SENSITIVE_LABEL_PREFIX = new RegExp(
  String.raw`^[ \t]*(?:[-*]\s+)?${SENSITIVE_LABEL_SOURCE}[ \t]*`,
  "i",
);
const BREAKING_BOX = /^[-*]\s+\[[ xX]\]\s+\*{0,2}Breaking Changes confirmed\b/i;
const NONE_BARE = /^(?:[-*]\s+)?\(?none\)?\.?$/i;
const NONE_EXPLAINED = /^\(?none\)?\s*(?:$|[.—(-])/i;
/** A list item, table row, code fence or HTML comment. */
const STRUCTURE = /^\s*(?:(?:[-*+]|\d+[.)])\s|\||`{3,}|~{3,})|<!--/m;

/**
 * Words that name a change a leading `None` does not cover; `only` and `but` count only straight
 * after it.
 */
const EXCEPTION =
  /^\(?none\)?[\s.—(-]*(?:only|but)\b|\b(?:except|exception|apart\s+from|aside\s+from|other\s+than|besides|save\s+for|however)\b/i;

/** Whether a `Sensitive-file changes` body says there are none. */
export const isNoSensitiveChange = (body: string): boolean =>
  NONE_BARE.test(body) ||
  (NONE_EXPLAINED.test(body) && !STRUCTURE.test(body) && !EXCEPTION.test(body));

const stripHeadingPrefix = (text: string) => text.replace(/^[^A-Za-z0-9]+/, "").trim();

/**
 * Strips fenced code blocks and HTML comments from `lines`, returning the
 * non-comment, non-fenced text of each line (blank string for skipped lines).
 */
function stripFencesAndComments(lines: readonly string[]): string[] {
  const out: string[] = [];
  let fence: string | null = null;
  let inComment = false;
  for (const raw of lines) {
    if (!inComment) {
      const afterFence = nextFence(raw, fence);
      if (fence !== null || afterFence !== null) {
        fence = afterFence;
        out.push("");
        continue;
      }
    }
    let line = "";
    let i = 0;
    while (i < raw.length) {
      if (inComment) {
        const end = raw.indexOf("-->", i);
        if (end < 0) {
          i = raw.length;
        } else {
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
        while (i + len < raw.length && raw[i + len] === "`") len += 1;
        let close = -1;
        let j = i + len;
        while (j < raw.length) {
          if (raw[j] === "`") {
            let run = 1;
            while (j + run < raw.length && raw[j + run] === "`") run += 1;
            if (run === len) {
              close = j;
              break;
            }
            j += run;
            continue;
          }
          j += 1;
        }
        if (close >= 0) {
          line += raw.slice(i, close + len);
          i = close + len;
          continue;
        }
        line += raw.slice(i, i + len);
        i += len;
        continue;
      }
      line += raw[i]!;
      i += 1;
    }
    out.push(line);
  }
  return out;
}

/**
 * The first `## Breaking Changes...` / `### Breaking Changes...` section up to the next heading of
 * the same or higher level: its lines as written (`raw`) beside their text outside code fences and
 * HTML comments (`clean`).
 */
function breakingChangesSection(
  lines: readonly string[],
): { raw: string[]; clean: string[] } | undefined {
  const clean = stripFencesAndComments(lines);
  let start = -1;
  let level = 0;
  for (let i = 0; i < clean.length; i++) {
    const m = /^(#{2,3})\s+(.*?)\s*$/.exec(clean[i]!);
    if (m === null) continue;
    if (BREAKING_HEADING.test(stripHeadingPrefix(m[2]!))) {
      start = i + 1;
      level = m[1]!.length;
      break;
    }
  }
  if (start < 0) return undefined;
  let end = start;
  while (end < clean.length) {
    const h = /^(#{1,6})\s+/.exec(clean[end]!);
    if (h !== null && h[1]!.length <= level) break;
    end++;
  }
  return { raw: lines.slice(start, end), clean: clean.slice(start, end) };
}

/** True when the plan's `Breaking Changes` section has a ticked `Breaking Changes confirmed` box. */
export function isBreakingChangesConfirmed(lines: readonly string[]): boolean {
  const section = breakingChangesSection(lines)?.clean;
  if (section === undefined) return false;
  return section.some((line) => BREAKING_CONFIRMED_BOX.test(line.trim()));
}

/**
 * Each label's text as written, up to the next label, the `Breaking Changes confirmed` box, the
 * `Human Confirmation` heading or the section's end; a bulleted label's text also ends at a bullet
 * of its indent or lower.
 */
function sensitiveFileChangeBlocks(lines: readonly string[]): string[] {
  const section = breakingChangesSection(lines);
  if (section === undefined) return [];
  const { raw, clean } = section;
  const blocks: string[] = [];
  let from: number | undefined;
  let bulletIndent: number | undefined;
  for (let i = 0; i <= clean.length; i++) {
    const line = clean[i] ?? "";
    const trimmed = line.trim();
    const indent = line.length - line.trimStart().length;
    const isBullet = /^[-*]\s+/.test(trimmed);
    const heading = /^#{1,6}\s+(.*)$/.exec(line);
    const isEnd =
      i === clean.length ||
      (heading !== null && HUMAN_CONFIRMATION_HEADING.test(stripHeadingPrefix(heading[1]!)));
    const isLabel = SENSITIVE_LABEL.test(trimmed);
    const isSibling = bulletIndent !== undefined && isBullet && indent <= bulletIndent;
    if (from !== undefined && (isEnd || isLabel || isSibling || BREAKING_BOX.test(trimmed))) {
      blocks.push(raw.slice(from, i).join("\n").trim());
      from = undefined;
    }
    if (isEnd) break;
    if (isLabel) {
      from = i;
      bulletIndent = isBullet ? indent : undefined;
    }
  }
  return blocks;
}

/** The plan's `Sensitive-file changes:` entries from `Breaking Changes`, each as written. */
export function sensitiveFileChanges(lines: readonly string[]): string | undefined {
  const blocks = sensitiveFileChangeBlocks(lines);
  return blocks.length > 0 ? blocks.join("\n") : undefined;
}

/** The entries' text without their labels, entries that mean none left out; `""` when none remain. */
export function extractSensitiveChanges(planText: string): string {
  return sensitiveFileChangeBlocks(planText.split(/\r?\n/))
    .map((block) => block.replace(SENSITIVE_LABEL_PREFIX, "").trim())
    .filter((body) => body !== "" && !isNoSensitiveChange(body))
    .join("\n");
}

/** Normalises non-empty sensitive-file change lines for cross-checking between plan and pause. */
export function normalizeSensitiveLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) =>
      line
        .trim()
        .replace(/^[-*]\s+/, "")
        .replace(/\s+/g, " ")
        .replace(/\.$/, "")
        .trim(),
    )
    .filter((line) => line !== "");
}
