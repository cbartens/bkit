// install/codex-config.ts — the non-destructive merge and strip of the project
// `.codex/config.toml`. bkit owns only the entries in MANAGED; every other line stays as written.

import * as fs from "node:fs";
import * as path from "node:path";
import {
  parseTomlDottedKey,
  parseTomlStringLiteral,
  scanTomlStatements,
  type TomlStatement,
} from "../checks/tips/detect.js";

/** Consumer-relative path of the co-owned project Codex config. */
export const CODEX_CONFIG_RELPATH = path.join(".codex", "config.toml");

/** One entry bkit manages. */
interface ManagedEntry {
  /** The table and key bkit writes it under when the file has no place for it yet. */
  table: string[];
  key: string[];
  /** The TOML literal bkit writes. */
  value: string;
  /** Stricter consumer values, which stay. Any other value is replaced by `value`. */
  stricter: string[];
  /** The value names a profile: a name of the consumer's own (no leading `:`) stays. */
  keepsOwnName?: boolean;
}

const entry = (
  table: string[],
  key: string[],
  value: string,
  stricter: string[],
): ManagedEntry => ({ table, key, value, stricter });

const PROFILE = ["permissions", "bkit"];
const FILESYSTEM = [...PROFILE, "filesystem"];
const WORKSPACE_ROOTS = [...FILESYSTEM, ":workspace_roots"];
const EXTENDS = [...PROFILE, "extends"];
const CODEX_APP_SERVER = ["plugins", "codex-app-tools@openai-bundled", "mcp_servers", "codex_app"];
const CODEX_APP_TOOLS = [...CODEX_APP_SERVER, "tools"];
const READ_ONLY = ["read", "deny", "none"];
/** Codex's older sandbox settings, which a selected permission profile would switch off. */
const OLDER_SANDBOX = ["sandbox_mode", "sandbox_workspace_write"];

const MANAGED: readonly ManagedEntry[] = [
  {
    ...entry([], ["default_permissions"], '"bkit"', [":read-only", ":workspace"]),
    keepsOwnName: true,
  },
  entry([], ["approval_policy"], '"on-request"', ["untrusted"]),
  { ...entry(PROFILE, ["extends"], '":workspace"', [":read-only"]), keepsOwnName: true },
  entry(PROFILE, ["network", "enabled"], "true", ["false"]),
  entry(FILESYSTEM, ["~/.cache/bkit"], '"write"', READ_ONLY),
  entry(FILESYSTEM, ["~/.local/share/direnv/allow"], '"write"', READ_ONLY),
  entry(WORKSPACE_ROOTS, [".git"], '"write"', READ_ONLY),
  entry(WORKSPACE_ROOTS, [".git/hooks"], '"read"', ["deny", "none"]),
  ...["create_thread", "send_message_to_thread", "attach_worktree", "set_thread_archived"].map(
    (tool) =>
      entry(CODEX_APP_TOOLS, [tool, "approval_mode"], '"approve"', ["prompt", "writes", "auto"]),
  ),
];

/** A `key = value` statement: its full path, and the path of the table section holding it. */
interface Assignment extends TomlStatement {
  section: string[];
  path: string[];
  /** The value as written, comments removed. */
  value: string;
}

/** A `[table]` header; `path` is null for an `[[array]]` entry, whose keys bkit never reads. */
interface Header extends TomlStatement {
  path: string[] | null;
}

interface CodexDocument {
  headers: Header[];
  assignments: Assignment[];
  /** A string or bracket never closes, so no line can be edited safely. */
  open: boolean;
}

function parseDocument(lines: readonly string[]): CodexDocument {
  const { statements, open } = scanTomlStatements(lines);
  const headers: Header[] = [];
  const assignments: Assignment[] = [];
  let section: string[] | null = [];
  for (const statement of statements) {
    const { text } = statement;
    if (text.startsWith("[")) {
      const parsed = text.startsWith("[[") ? null : parseTomlDottedKey(text.slice(1, -1));
      section = parsed?.keys ?? null;
      headers.push({ ...statement, path: section });
      continue;
    }
    const lhs = parseTomlDottedKey(text);
    const rest = lhs?.rest.trimStart();
    if (section === null || !lhs || !rest?.startsWith("=")) continue;
    assignments.push({
      ...statement,
      section,
      path: [...section, ...lhs.keys],
      value: rest.slice(1).trim(),
    });
  }
  return { headers, assignments, open };
}

const startsWith = (full: readonly string[], prefix: readonly string[]): boolean =>
  prefix.length <= full.length && prefix.every((segment, i) => full[i] === segment);

const samePath = (a: readonly string[], b: readonly string[]): boolean =>
  a.length === b.length && startsWith(a, b);

/** Every table header path and key path of a parsed document. */
function pathsOf({ headers, assignments }: CodexDocument): string[][] {
  return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
}

/** Every table header path and key path the TOML text defines. */
export function tomlPaths(toml: string): string[][] {
  return pathsOf(parseDocument(toml.split(/\r?\n/)));
}

/** The folders filesystem keys name: `"."` adds none to its table's, `":root"` and `"/"` are the top. */
const folders = (keys: readonly string[]): string[] =>
  keys.flatMap((k) => k.split("/")).filter((s) => !["", ".", ":root"].includes(s));

/** Whether a consumer setting covers the absent entry at `full`, so the merge skips it. */
function isCovered(doc: CodexDocument, full: readonly string[]): boolean {
  const valueAt = (key: readonly string[]): string | undefined =>
    doc.assignments.find((a) => samePath(a.path, key))?.value;

  // Selecting or defining a profile would switch the older settings off.
  if (full[0] === "default_permissions" || startsWith(full, PROFILE)) {
    const roots = new Set(pathsOf(doc).map(([root]) => root));
    if (!roots.has("default_permissions") && OLDER_SANDBOX.some((key) => roots.has(key)))
      return true;
  }
  if (startsWith(full, CODEX_APP_TOOLS)) {
    const mode = valueAt([...CODEX_APP_SERVER, "default_tools_approval_mode"]);
    return mode !== undefined && plainValue(mode) !== "approve";
  }
  if (!startsWith(full, PROFILE)) return false;
  const base = parseTomlStringLiteral(valueAt(EXTENDS) ?? "")?.value;
  if (base === ":read-only" || base?.startsWith(":") === false) return true;
  if (!startsWith(full, FILESYSTEM)) return false;

  // The nearest consumer key above the path opens it only with "write"; workspace paths have
  // their own keys.
  const target = folders(full.slice(FILESYSTEM.length));
  const above = doc.assignments
    .filter((a) => startsWith(a.path, FILESYSTEM))
    .map((a) => ({ folder: folders(a.path.slice(FILESYSTEM.length)), value: plainValue(a.value) }))
    .filter(
      ({ folder }) =>
        startsWith(target, folder) &&
        (target[0] !== ":workspace_roots" || folder[0] === ":workspace_roots"),
    );
  const nearest = Math.max(...above.map((a) => a.folder.length));
  return above.some((a) => a.folder.length === nearest && a.value !== "write");
}

/** A value as compared with the managed ones: a string's content, else the text itself. */
function plainValue(value: string): string {
  const literal = parseTomlStringLiteral(value);
  return literal ? literal.value : value;
}

/** Whether `value` is bkit's own, written as the same TOML type in either quote style. */
function isManagedValue(value: string, managed: string): boolean {
  return (
    (parseTomlStringLiteral(value) !== null) === managed.startsWith('"') &&
    plainValue(value) === plainValue(managed)
  );
}

/** A line that selects or extends the `bkit` profile, at any depth. */
const NAMES_PROFILE = /\b(?:extends|default_permissions)["']?\s*=\s*(["'])bkit\1/;

const tomlKey = (segments: readonly string[]): string =>
  segments.map((s) => (/^[A-Za-z0-9_-]+$/.test(s) ? s : JSON.stringify(s))).join(".");

/** Append `line` after the last statement of the section headed by `header` (null: the root). */
function insertInSection(
  lines: string[],
  doc: CodexDocument,
  header: readonly string[],
  line: string,
): void {
  const own = doc.assignments.filter((a) => samePath(a.section, header));
  const head = doc.headers.find((h) => h.path !== null && samePath(h.path, header));
  const after = own.at(-1) ?? head;
  if (after) lines.splice(after.end + 1, 0, line);
  else lines.splice(0, 0, line, ...(lines[0]?.trim() ? [""] : []));
}

function addEntry(lines: string[], doc: CodexDocument, managed: ManagedEntry): void {
  const full = [...managed.table, ...managed.key];
  const parent = full.slice(0, -1);
  const hasHeader = (table: readonly string[]): boolean =>
    table.length === 0 || doc.headers.some((h) => h.path !== null && samePath(h.path, table));
  const write = (section: readonly string[]): void =>
    insertInSection(
      lines,
      doc,
      section,
      `${tomlKey(full.slice(section.length))} = ${managed.value}`,
    );

  if (hasHeader(parent)) return write(parent);

  // A table a dotted key already created takes more keys only from that same section.
  for (let depth = parent.length; depth > 0; depth -= 1) {
    const table = parent.slice(0, depth);
    if (hasHeader(table)) break;
    const dotted = doc.assignments.find(
      (a) => a.section.length < depth && a.path.length > depth && startsWith(a.path, table),
    );
    if (dotted) return write(dotted.section);
  }

  const impliedByHeader = doc.headers.some((h) => h.path !== null && startsWith(h.path, parent));
  const table = managed.key.length > 1 && impliedByHeader ? parent : managed.table;
  if (hasHeader(table)) return write(table);
  while (lines.length > 0 && lines.at(-1)?.trim() === "") lines.pop();
  if (lines.length > 0) lines.push("");
  lines.push(`[${tomlKey(table)}]`, `${tomlKey(full.slice(table.length))} = ${managed.value}`);
}

/** Replace the value of `found` with `value`, keeping the line's key, spacing and comment. */
function replaceValue(lines: string[], found: Assignment, value: string): void {
  const first = lines[found.start] ?? "";
  if (found.start === found.end) {
    const at = first.indexOf(found.value, first.indexOf("="));
    lines[found.start] = first.slice(0, at) + value + first.slice(at + found.value.length);
    return;
  }
  const replaced = `${first.slice(0, first.indexOf("=")).trimEnd()} = ${value}`;
  lines.splice(found.start, found.end - found.start + 1, replaced);
}

/** Bring one managed entry into `lines`; a no-op when it is there or the consumer's own wins. */
function applyEntry(lines: string[], managed: ManagedEntry): void {
  const doc = parseDocument(lines);
  if (doc.open) return;
  const full = [...managed.table, ...managed.key];
  // An inline `permissions` table cannot take the `bkit` profile, so bkit must not select it.
  const inline = doc.assignments.some((a) => samePath(a.path, ["permissions"]));
  if (inline && full[0] === "default_permissions") return;
  const found = doc.assignments.find((a) => samePath(a.path, full));
  if (found) {
    const value = plainValue(found.value);
    const ownName =
      managed.keepsOwnName === true &&
      parseTomlStringLiteral(found.value)?.value.startsWith(":") === false;
    const kept = value === plainValue(managed.value) || managed.stricter.includes(value) || ownName;
    // An inline table (a granular approval policy) is the consumer's own choice.
    if (!kept && !found.value.startsWith("{")) replaceValue(lines, found, managed.value);
    return;
  }
  // The path, or a table on the way to it, is already a value or a table: adding it would
  // define that name twice.
  const taken =
    doc.assignments.some((a) => startsWith(full, a.path) || startsWith(a.path, full)) ||
    doc.headers.some((h) => h.path !== null && startsWith(h.path, full));
  if (!taken && !isCovered(doc, full)) addEntry(lines, doc, managed);
}

const lineEnding = (text: string): string => (text.includes("\r\n") ? "\r\n" : "\n");

/** A byte order mark: it stays at the very start, outside what the merge and strip edit. */
const BOM = "\uFEFF";

/**
 * `existing` with every managed entry present: root keys above the first `[table]`, missing
 * entries added, looser values replaced. A file that already holds them comes back unchanged.
 */
export function mergeCodexConfigToml(existing: string | null): string {
  if (existing?.startsWith(BOM)) return `${BOM}${mergeCodexConfigToml(existing.slice(1))}`;
  const text = existing ?? "";
  const lines = text.split(/\r?\n/);
  if (lines.at(-1) === "") lines.pop();
  const before = lines.join("\n");
  for (const managed of MANAGED) applyEntry(lines, managed);
  if (lines.join("\n") === before) return text;
  const eol = lineEnding(text);
  return `${lines.join(eol)}${eol}`;
}

/**
 * `existing` without the managed entries that hold bkit's value, without the whole `bkit`
 * profile (the consumer's own entries and comments in it included), and without the table headers
 * that leaves empty. The profile stays whole while a remaining line names it. While any profile
 * stays, bkit's `default_permissions` becomes `":workspace"`. Null when nothing else remains.
 */
export function stripCodexConfigToml(existing: string): string | null {
  if (existing.startsWith(BOM)) {
    const stripped = stripCodexConfigToml(existing.slice(1));
    return stripped === null ? null : `${BOM}${stripped}`;
  }
  const lines = existing.split(/\r?\n/);
  const doc = parseDocument(lines);
  if (doc.open) return existing;
  const managed = doc.assignments.filter((a) =>
    MANAGED.some(
      (m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value),
    ),
  );
  const managedLines = new Set(managed.map((a) => a.start));
  const named = scanTomlStatements(lines).statements.some(
    (s) => !managedLines.has(s.start) && NAMES_PROFILE.test(s.text),
  );
  const inProfile = (p: readonly string[]): boolean => startsWith(p, PROFILE);
  const owned = named
    ? managed.filter((a) => !inProfile(a.path))
    : doc.assignments.filter((a) => inProfile(a.path) || managed.includes(a));
  const profileHeaders = new Set(
    named ? [] : doc.headers.filter((h) => h.path !== null && inProfile(h.path)),
  );
  if (owned.length === 0 && profileHeaders.size === 0) return existing;

  // Codex refuses a file that defines a profile and selects none.
  const selector = owned.find((a) => samePath(a.path, ["default_permissions"]));
  const profileStays =
    doc.assignments.some((a) => a.path[0] === "permissions" && !owned.includes(a)) ||
    doc.headers.some((h) => h.path?.[0] === "permissions" && h.path[1] && !profileHeaders.has(h));
  if (selector && profileStays) {
    replaceValue(lines, selector, '":workspace"');
    return stripCodexConfigToml(lines.join(lineEnding(existing)));
  }

  const drop = new Set<number>();
  for (const { start, end } of owned) {
    for (let i = start; i <= end; i += 1) drop.add(i);
  }
  for (const [index, header] of doc.headers.entries()) {
    const next = doc.headers[index + 1]?.start ?? lines.length;
    const body = doc.assignments.filter((a) => a.start > header.start && a.start < next);
    const emptied = body.length > 0 && body.every((a) => owned.includes(a));
    if (!emptied && !profileHeaders.has(header)) continue;
    if (profileHeaders.has(header)) {
      // A removed profile section takes its comment lines: all of them when another profile
      // header follows, else those up to its last entry, so a comment above the next table stays.
      const following = doc.headers[index + 1];
      const end =
        following && profileHeaders.has(following)
          ? following.start - 1
          : (body.at(-1)?.end ?? header.start);
      for (let i = header.start; i <= end; i += 1) drop.add(i);
    }
    drop.add(header.start);
    for (let i = header.start - 1; i >= 0 && lines[i]?.trim() === ""; i -= 1) drop.add(i);
  }

  const left = lines.filter((_, i) => !drop.has(i));
  while (left.length > 0 && left[0]?.trim() === "") left.shift();
  while (left.length > 0 && left.at(-1)?.trim() === "") left.pop();
  if (left.length === 0) return null;
  const eol = lineEnding(existing);
  return `${left.join(eol)}${eol}`;
}

/** Whether `cwd`'s `.codex` or its `config.toml` is a symbolic link, which bkit leaves alone. */
export function isLinkedCodexConfig(cwd: string): boolean {
  return [path.dirname(CODEX_CONFIG_RELPATH), CODEX_CONFIG_RELPATH].some(
    (rel) =>
      fs.lstatSync(path.join(cwd, rel), { throwIfNoEntry: false })?.isSymbolicLink() === true,
  );
}

/** Projects already warned about a link: one command reads the config more than once. */
const warnedLinks = new Set<string>();

/**
 * Merge the managed entries into `cwd`'s `.codex/config.toml`. `wrote` is whether the on-disk
 * bytes differ from the merged text; under `dryRun` nothing is written.
 */
export function writeCodexConfigToml(
  cwd: string,
  dryRun: boolean,
): { path: string; wrote: boolean } {
  if (isLinkedCodexConfig(cwd)) {
    if (!warnedLinks.has(cwd)) {
      console.warn(
        `${CODEX_CONFIG_RELPATH}: the file or its folder is a symbolic link — left unchanged; replace the link with a real one, then run \`bkit upgrade\`.`,
      );
    }
    warnedLinks.add(cwd);
    return { path: CODEX_CONFIG_RELPATH, wrote: false };
  }
  const abs = path.join(cwd, CODEX_CONFIG_RELPATH);
  const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
  if (prev !== null && parseDocument(prev.split(/\r?\n/)).open) {
    console.warn(
      `${CODEX_CONFIG_RELPATH}: a string or bracket never closes — left unchanged; fix the file, then run \`bkit upgrade\`.`,
    );
    return { path: CODEX_CONFIG_RELPATH, wrote: false };
  }
  const body = mergeCodexConfigToml(prev);
  if (prev === body) return { path: CODEX_CONFIG_RELPATH, wrote: false };
  if (!dryRun) {
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, body, "utf-8");
  }
  return { path: CODEX_CONFIG_RELPATH, wrote: true };
}
