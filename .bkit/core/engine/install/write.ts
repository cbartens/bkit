import * as fs from "node:fs";
import * as path from "node:path";
import {
  updateManagedBlock,
  extractFullManagedBlock,
  extractManagedBlock,
  findLineAnchoredMarkers,
  findUnmarkedCopy,
  selectMarkers,
  type MarkerStyle,
} from "./managed-block.js";
import type { PreflightFinding } from "../checks/before/index.js";
import { readTemplate } from "../render/parts.js";
import { parseJson } from "../shared/json.js";
import { oneLine } from "../shared/text.js";
import { applyTokens, type TokenMap } from "./placeholders.js";
import { sha256 } from "./version-file.js";

// ---------------------------------------------------------------------------
// JsonValue — generic JSON type used throughout Tier-2 JSON helpers
// ---------------------------------------------------------------------------

export type JsonValue = string | number | boolean | null | JsonValue[] | { [k: string]: JsonValue };

// ---------------------------------------------------------------------------
// deepContains — deep-containment check (BAR-167 Phase 1)
//
// Returns { ok, missing, mismatched } where:
//   ok          — true if every path in `template` is present and equal in `consumer`
//   missing     — paths present in template but absent from consumer
//   mismatched  — paths present in both but with incompatible values
//
// Semantics:
//   - Objects: for each key in template, consumer must have the same key with a
//     deep-containing value. Consumer may have extra keys (superset is ok).
//   - Arrays of primitives: template elements must all appear in consumer (subset semantics).
//   - Arrays of objects: for each template element, at least one consumer element must
//     deep-equal it (order-insensitive, asymmetric-size ok: consumer may have more).
//   - Mixed arrays: element-wise containment by type.
//   - Leaf primitives / null: exact equality required.
//   - null template at any path → ok (template owns "nothing").
//   - non-null template, null consumer → missing path.
// ---------------------------------------------------------------------------

export interface DeepContainsResult {
  ok: boolean;
  missing: string[];
  mismatched: string[];
}

export function deepContains(
  template: JsonValue,
  consumer: JsonValue,
  pathPrefix = "",
): DeepContainsResult {
  const missing: string[] = [];
  const mismatched: string[] = [];

  // null template: owns nothing → ok
  if (template === null) {
    return { ok: true, missing, mismatched };
  }

  // non-null template, null consumer → missing
  if (consumer === null) {
    missing.push(pathPrefix || "<root>");
    return { ok: false, missing, mismatched };
  }

  // Both are arrays
  if (Array.isArray(template) && Array.isArray(consumer)) {
    _deepContainsArray(template, consumer, pathPrefix, missing);
    return { ok: missing.length === 0 && mismatched.length === 0, missing, mismatched };
  }

  // Type mismatch (one is array, other is not, or different primitive types)
  if (Array.isArray(template) !== Array.isArray(consumer)) {
    mismatched.push(pathPrefix || "<root>");
    return { ok: false, missing, mismatched };
  }

  // Both are plain objects
  if (typeof template === "object" && typeof consumer === "object") {
    const tObj = template as Record<string, JsonValue>;
    const cObj = consumer as Record<string, JsonValue>;
    for (const key of Object.keys(tObj)) {
      const childPath = pathPrefix ? `${pathPrefix}.${key}` : key;
      const tVal = tObj[key]!;
      const cVal = Object.hasOwn(cObj, key) ? cObj[key] : undefined;
      if (cVal === undefined) {
        // If template has null for this key, still ok
        if (tVal === null) continue;
        missing.push(childPath);
      } else {
        const sub = deepContains(tVal, cVal, childPath);
        missing.push(...sub.missing);
        mismatched.push(...sub.mismatched);
      }
    }
    return { ok: missing.length === 0 && mismatched.length === 0, missing, mismatched };
  }

  // Both are primitives — exact equality
  if (template !== consumer) {
    mismatched.push(pathPrefix || "<root>");
    return { ok: false, missing, mismatched };
  }

  return { ok: true, missing, mismatched };
}

function _deepContainsArray(
  template: JsonValue[],
  consumer: JsonValue[],
  pathPrefix: string,
  missing: string[],
): void {
  // Classify template elements as primitive or object
  for (let i = 0; i < template.length; i++) {
    const tEl = template[i]!;
    const elPath = pathPrefix ? `${pathPrefix}[${i}]` : `[${i}]`;

    if (tEl === null || typeof tEl !== "object") {
      // Primitive — subset: consumer must contain this value
      if (!consumer.includes(tEl)) {
        missing.push(elPath);
      }
    } else if (Array.isArray(tEl)) {
      // Nested array element — must find an equal consumer element
      const found = consumer.some((cEl) => Array.isArray(cEl) && deepContains(tEl, cEl, "").ok);
      if (!found) {
        missing.push(elPath);
      }
    } else {
      // Object element — order-insensitive deep-equal containment
      const found = consumer.some(
        (cEl) =>
          cEl !== null &&
          typeof cEl === "object" &&
          !Array.isArray(cEl) &&
          deepContains(tEl, cEl, "").ok,
      );
      if (!found) {
        missing.push(elPath);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// deepMergeJson — recursive JSON merge primitive (P3.T1)
//
// Semantics (from DE-8 contract spec):
//   - Objects: merge recursively (override keys win; base keys retained if absent from override)
//   - Arrays: override replaces base (no concat — arrays are treated as atomic values)
//   - Primitives / null: override replaces base
// ---------------------------------------------------------------------------

function setOwnProperty(target: { [k: string]: JsonValue }, key: string, value: JsonValue): void {
  Object.defineProperty(target, key, {
    value,
    writable: true,
    enumerable: true,
    configurable: true,
  });
}

export function deepMergeJson(base: JsonValue, override: JsonValue): JsonValue {
  if (override === null || typeof override !== "object" || Array.isArray(override)) {
    return override;
  }
  if (base === null || typeof base !== "object" || Array.isArray(base)) {
    // base is not a plain object — override wins wholesale
    return override;
  }
  // Both are plain objects — recursive merge.
  //
  // Key ORDER follows `override` (the bkit template) for keys it defines, then appends
  // base-only (consumer) keys. Order-significant maps like opencode's last-match-wins
  // `permission.bash` keep the template's order (`git push --force-with-lease*: allow`
  // stays after `git push --force*: deny`).
  const baseObj = base as { [k: string]: JsonValue };
  const overrideObj = override as { [k: string]: JsonValue };
  const result: { [k: string]: JsonValue } = {};
  // 1. Template keys first, in template order (recurse where both sides are plain objects).
  for (const [key, val] of Object.entries(overrideObj)) {
    const hasBase = Object.hasOwn(baseObj, key);
    const baseVal = hasBase ? baseObj[key] : undefined;
    if (
      hasBase &&
      baseVal !== null &&
      typeof baseVal === "object" &&
      !Array.isArray(baseVal) &&
      val !== null &&
      typeof val === "object" &&
      !Array.isArray(val)
    ) {
      setOwnProperty(result, key, deepMergeJson(baseVal, val));
    } else {
      setOwnProperty(result, key, val);
    }
  }
  // 2. Consumer-only keys preserved, appended after the template's keys.
  for (const [key, val] of Object.entries(baseObj)) {
    if (!Object.hasOwn(result, key)) {
      setOwnProperty(result, key, val);
    }
  }
  return result;
}

// ---------------------------------------------------------------------------
// mergeManagedJson — list-aware merge for managed Tier-2 JSON files
//
//   - Objects: merge like deepMergeJson (template keys first, consumer-only keys appended)
//   - Lists of plain values: template entries in template order, then consumer-only entries
//   - Lists of objects (hook groups): a consumer group sharing a hook `command`, or the same
//     bkit hook file (`bkit-*.cjs`), with a template group is replaced by it; other consumer groups follow the template's groups
//   - Anything else: the template wins
// ---------------------------------------------------------------------------

function isPlainObject(v: JsonValue | undefined): v is { [k: string]: JsonValue } {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function groupCommands(group: { [k: string]: JsonValue }): string[] {
  const out: string[] = [];
  if (typeof group.command === "string") out.push(group.command);
  const hooks = group.hooks;
  if (!Array.isArray(hooks)) return out;
  for (const h of hooks) {
    if (isPlainObject(h) && typeof h.command === "string") out.push(h.command);
  }
  return out;
}

// The bkit hook file a command runs (`bkit-gateguard.cjs`, `bkit-preflight.sh`, ...), matched
// only as a standalone basename so consumer hooks embedding a bkit filename stay untouched.
function bkitHookFile(command: string): string | undefined {
  return /(?<![A-Za-z0-9_.-])bkit-[a-z0-9-]+\.(?:cjs|js|sh)(?![A-Za-z0-9_./\\-])/.exec(
    command,
  )?.[0];
}

function mergeManagedList(base: JsonValue[], override: JsonValue[]): JsonValue[] {
  const objectLists = [...base, ...override].every((e) => isPlainObject(e));
  if (objectLists) {
    const templateCommands = new Set<string>();
    for (const g of override) {
      for (const c of groupCommands(g as { [k: string]: JsonValue })) {
        templateCommands.add(c);
        const file = bkitHookFile(c);
        if (file) templateCommands.add(`bkit-file:${file}`);
      }
    }
    const isTemplateCommand = (c: string): boolean => {
      const file = bkitHookFile(c);
      return (
        templateCommands.has(c) || (file !== undefined && templateCommands.has(`bkit-file:${file}`))
      );
    };
    const templateKeys = new Set(override.map((g) => JSON.stringify(g)));
    const merged = override.map((g) => ({ ...(g as { [k: string]: JsonValue }) }));
    const kept: JsonValue[] = [];
    for (const g of base) {
      if (templateKeys.has(JSON.stringify(g))) continue;
      const group = g as { [k: string]: JsonValue };
      const cmds = groupCommands(group);
      if (!cmds.some(isTemplateCommand)) {
        kept.push(g);
        continue;
      }
      // A replaced bkit group: its consumer-added hooks move into the matching template group.
      if (!Array.isArray(group.hooks)) continue;
      const extras = group.hooks.filter(
        (h) => isPlainObject(h) && typeof h.command === "string" && !isTemplateCommand(h.command),
      );
      if (extras.length === 0) continue;
      const target = merged.find((t) =>
        groupCommands(t).some((c) =>
          cmds.some(
            (bc) =>
              bc === c || (bkitHookFile(c) !== undefined && bkitHookFile(c) === bkitHookFile(bc)),
          ),
        ),
      );
      if (!target || !Array.isArray(target.hooks)) continue;
      // The guardrails group matches `Bash|Read`; a consumer hook in its old `Bash` group must not start firing on `Read`.
      const isGuardrails = cmds.some((c) => bkitHookFile(c) === "bkit-guardrails.cjs");
      if (isGuardrails && group.matcher !== target.matcher) {
        kept.push({ ...group, hooks: extras });
        continue;
      }
      const have = new Set(target.hooks.map((h) => JSON.stringify(h)));
      const add = extras.filter((h) => !have.has(JSON.stringify(h)));
      target.hooks = [...target.hooks, ...add];
    }
    return [...merged, ...kept];
  }
  const seen = new Set(override.map((e) => JSON.stringify(e)));
  const extras = base.filter((e) => !seen.has(JSON.stringify(e)));
  return [...override, ...extras];
}

/** A `bkit-*` hook command stripped from `event` because the template runs its file under `targets`. */
interface MovedBkitHook {
  event: string;
  command: string;
  targets: string[];
}

/**
 * Strip the commands `isStripped` accepts from the hook groups of one event (`hooks[]` entries
 * and a top-level `command`). A group left with no command is dropped; every other hook stays.
 */
function stripHookCommands(
  entries: readonly JsonValue[],
  isStripped: (command: string) => boolean,
  onStrip?: (command: string) => void,
): { entries: JsonValue[]; changed: boolean } {
  let changed = false;
  const next: JsonValue[] = [];
  const hit = (command: string): boolean => {
    const stripped = isStripped(command);
    if (stripped) onStrip?.(command);
    return stripped;
  };
  for (const entry of entries) {
    if (!isPlainObject(entry)) {
      next.push(entry);
      continue;
    }
    if (Array.isArray(entry.hooks)) {
      const keptHooks = entry.hooks.filter(
        (h) => !(isPlainObject(h) && typeof h.command === "string" && hit(h.command)),
      );
      const topStripped = typeof entry.command === "string" && hit(entry.command);
      if (keptHooks.length !== entry.hooks.length || topStripped) {
        changed = true;
        if (keptHooks.length > 0) {
          const updated: { [k: string]: JsonValue } = { ...entry, hooks: keptHooks };
          if (topStripped) delete updated.command;
          next.push(updated);
        } else if (!topStripped && typeof entry.command === "string") {
          const updated: { [k: string]: JsonValue } = { ...entry };
          delete updated.hooks;
          next.push(updated);
        }
        continue;
      }
      next.push(entry);
      continue;
    }
    if (typeof entry.command === "string" && hit(entry.command)) {
      changed = true;
      continue;
    }
    next.push(entry);
  }
  return { entries: next, changed };
}

/**
 * Strip `bkit-*` hook commands from `doc.hooks.<event>` when `template.hooks` places that
 * exact `bkit-*` hook file under another event and no longer under `<event>`. Emptied groups
 * are dropped; consumer-added hooks in the same or sibling groups stay intact.
 */
function pruneMovedBkitHooks(
  doc: JsonValue,
  template: JsonValue,
  moved?: MovedBkitHook[],
): JsonValue {
  if (!isPlainObject(doc) || !isPlainObject(template)) return doc;
  if (!isPlainObject(doc.hooks) || !isPlainObject(template.hooks)) return doc;

  const templateFilesByEvent = new Map<string, Set<string>>();
  const allTemplateHookFiles = new Set<string>();
  for (const [event, entries] of Object.entries(template.hooks)) {
    if (!Array.isArray(entries)) continue;
    const files = new Set<string>();
    for (const entry of entries) {
      if (!isPlainObject(entry)) continue;
      for (const cmd of groupCommands(entry)) {
        const file = bkitHookFile(cmd);
        if (file !== undefined) {
          files.add(file);
          allTemplateHookFiles.add(file);
        }
      }
    }
    templateFilesByEvent.set(event, files);
  }
  if (allTemplateHookFiles.size === 0) return doc;

  let docChanged = false;
  const nextHooksMap: { [k: string]: JsonValue } = {};
  for (const [event, existingEntries] of Object.entries(doc.hooks)) {
    if (!Array.isArray(existingEntries)) {
      setOwnProperty(nextHooksMap, event, existingEntries);
      continue;
    }
    const keepInEvent = templateFilesByEvent.get(event);
    const isMovedCommand = (cmd: string): boolean => {
      const file = bkitHookFile(cmd);
      return (
        file !== undefined && allTemplateHookFiles.has(file) && !(keepInEvent?.has(file) ?? false)
      );
    };
    const stripped = stripHookCommands(existingEntries, isMovedCommand, (command) =>
      moved?.push({
        event,
        command,
        targets: [...templateFilesByEvent]
          .filter(([, files]) => files.has(bkitHookFile(command) ?? ""))
          .map(([e]) => e),
      }),
    );
    const eventChanged = stripped.changed;
    const nextEntries = stripped.entries;
    if (!eventChanged) {
      setOwnProperty(nextHooksMap, event, existingEntries);
      continue;
    }
    docChanged = true;
    if (nextEntries.length > 0 || Object.hasOwn(template.hooks, event)) {
      setOwnProperty(nextHooksMap, event, nextEntries);
    }
  }
  return docChanged ? { ...doc, hooks: nextHooksMap } : doc;
}

/**
 * Take the hook commands that run one of `hookFiles` out of `hooks.<event>` in `filePath`.
 * Every other hook and key stays, and a file left with nothing is deleted. Returns what
 * happened, or null when the file holds no such command. A dry run changes nothing.
 */
export function removeHookRegistrations(
  filePath: string,
  hookFiles: readonly string[],
  dryRun: boolean,
): "deleted" | "updated" | null {
  if (!fs.existsSync(filePath)) return null;
  const read = parseJson(fs.readFileSync(filePath, "utf-8"));
  if (!read.ok) {
    throw new Error(
      `[bkit] ${filePath} is malformed JSON — fix manually, then run the command again`,
    );
  }
  const doc = read.value as JsonValue;
  if (!isPlainObject(doc) || !isPlainObject(doc.hooks)) return null;

  const runsHookFile = (command: string): boolean => {
    const file = bkitHookFile(command);
    return file !== undefined && hookFiles.includes(file);
  };
  let changed = false;
  const events: { [k: string]: JsonValue } = {};
  for (const [event, entries] of Object.entries(doc.hooks)) {
    const stripped = Array.isArray(entries) ? stripHookCommands(entries, runsHookFile) : null;
    if (!stripped?.changed) {
      setOwnProperty(events, event, entries);
      continue;
    }
    changed = true;
    if (stripped.entries.length > 0) setOwnProperty(events, event, stripped.entries);
  }
  if (!changed) return null;

  const next: { [k: string]: JsonValue } = { ...doc, hooks: events };
  if (Object.keys(events).length === 0) delete next.hooks;
  const empty = Object.keys(next).length === 0;
  if (!dryRun) {
    if (empty) fs.rmSync(filePath);
    else fs.writeFileSync(filePath, JSON.stringify(next, null, 2) + "\n", "utf-8");
  }
  return empty ? "deleted" : "updated";
}

export function mergeManagedJson(base: JsonValue, override: JsonValue): JsonValue {
  if (Array.isArray(override)) {
    return Array.isArray(base) ? mergeManagedList(base, override) : override;
  }
  if (!isPlainObject(override) || !isPlainObject(base)) return override;
  const baseObj = pruneMovedBkitHooks(base, override) as { [k: string]: JsonValue };
  const result: { [k: string]: JsonValue } = {};
  for (const [key, val] of Object.entries(override)) {
    setOwnProperty(
      result,
      key,
      Object.hasOwn(baseObj, key) ? mergeManagedJson(baseObj[key] as JsonValue, val) : val,
    );
  }
  for (const [key, val] of Object.entries(baseObj)) {
    if (!Object.hasOwn(result, key)) setOwnProperty(result, key, val);
  }
  return result;
}

// ---------------------------------------------------------------------------
// MCP tracker entry — bkit owns the template's parts of the entry, not the whole entry (#613)
//
//   - every key the template sets is reset to the template's value
//   - `headers["X-MCP-Toolsets"]` keeps the consumer's list and appends any template toolset
//     it lacks, so a consumer can enable extra toolsets and a toolset bkit adds still lands
//   - every other consumer key, header and toolset is kept
// ---------------------------------------------------------------------------

export const MCP_TOOLSETS_HEADER = "X-MCP-Toolsets";

/** Split an `X-MCP-Toolsets` value into toolset names (trimmed, empties dropped). */
export function parseToolsets(value: string): string[] {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s !== "");
}

/** True for a JSON object (not null, not an array). */
export function isJsonObject(v: JsonValue | undefined): v is { [k: string]: JsonValue } {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

/** Merge bkit's tracker entry `owned` into the consumer's `existing` entry (rules above). */
export function mergeTrackerEntry(existing: JsonValue | undefined, owned: JsonValue): JsonValue {
  if (!isJsonObject(existing) || !isJsonObject(owned)) return owned;
  const merged = deepMergeJson(existing, owned) as { [k: string]: JsonValue };
  const ownedHeaders = owned.headers;
  const existingHeaders = existing.headers;
  if (isJsonObject(ownedHeaders) && isJsonObject(existingHeaders)) {
    const ownedSets = ownedHeaders[MCP_TOOLSETS_HEADER];
    const existingSets = existingHeaders[MCP_TOOLSETS_HEADER];
    if (typeof ownedSets === "string" && typeof existingSets === "string") {
      const have = parseToolsets(existingSets);
      const missing = parseToolsets(ownedSets).filter((t) => !have.includes(t));
      (merged.headers as { [k: string]: JsonValue })[MCP_TOOLSETS_HEADER] =
        missing.length === 0 ? existingSets : [...have, ...missing].join(",");
    }
  }
  return merged;
}

/** True when `existing` already holds everything `mergeTrackerEntry` would write. */
export function trackerEntryInSync(existing: JsonValue | undefined, owned: JsonValue): boolean {
  if (existing === undefined) return false;
  return deepContains(mergeTrackerEntry(existing, owned), existing).ok;
}

// ---------------------------------------------------------------------------
// Retired settings entries (#985) — exact plain values a release shipped and a later one
// dropped. Register: docs/migrations.md. Add one line here plus one migration row per entry.
// ---------------------------------------------------------------------------

export interface RetiredSettingsEntry {
  /** Repo-relative path of the JSON file. */
  file: string;
  /** Dotted path to the array (member row, hook-command row) or object (map-key row) that held the entry. */
  path: string;
  /** Map-key row: the key the release shipped in the object at `path`. */
  key?: string;
  /** The exact string the release shipped: an array member, the value held under `key`, or a hook command. */
  value: string;
  /** Hook-command row: `path` is `hooks.<event>` and `value` the exact hook command. */
  hook?: boolean;
}

/** The `rm` root-delete commands with a `/*` root that v6.2.0 shipped as host deny rows. */
const OVER_BROAD_ROOT_RM_ARGS: readonly string[] = ["rm -rf", "rm -fr"].flatMap((rm) =>
  ["/*", "~/*", "$HOME/*", "${HOME}/*"].map((root) => `${rm} ${root}`),
);

const OPENCODE_FILE = ".opencode/opencode.json";

/** The `permission.bash` keys v6.2.0 and earlier shipped as `"ask"` rows. */
const OPENCODE_ASK_BASH_KEYS: readonly string[] = [
  "sudo *",
  "doas *",
  "brew install*",
  "pnpm publish*",
  "npm publish*",
  "bun publish*",
  "curl *",
  "wget *",
  "git push*",
  "git -* push*",
  "git push * --force-with-lease*",
  "git reset*",
  "git -* reset*",
  "git reset --hard*",
  "git clean -fd*",
  "git clean -fdx*",
  "git filter-branch*",
  "git checkout -- .*",
  "git restore .*",
  "git stash*",
  "git -* stash*",
  "git stash drop*",
  "git stash clear*",
  "git rebase -i*",
  "gh repo delete*",
  "gh pr close*",
  "gh pr merge*",
  "gh release delete*",
  "git reset *--hard*",
  "git -* reset *--hard*",
  "git clean -*f*",
  "git checkout *.",
  "git checkout * . *",
  "git restore *.",
  "git restore * . *",
  "git rebase * -i",
  "git rebase * -i *",
  "git rebase *--interactive*",
  "git * --no-verify",
  "git * --no-verify *",
  "git commit -n*",
  "git commit * -n",
  "git commit * -n *",
  "*bkit*tests jump*",
  "*cli.js tests jump*",
  "*cli.ts tests jump*",
];

/** Every `permissions.ask` row the v6.2.0 release shipped in `.claude/settings.json`. */
const V620_CLAUDE_ASK_ROWS: readonly string[] = [
  "Bash(sudo:*)",
  "Bash(doas:*)",
  "Bash(brew install:*)",
  "Bash(pnpm publish:*)",
  "Bash(npm publish:*)",
  "Bash(bun publish:*)",
  "Bash(git reset --hard:*)",
  "Bash(git clean -fd:*)",
  "Bash(git clean -fdx:*)",
  "Bash(git filter-branch:*)",
  "Bash(git checkout -- .:*)",
  "Bash(git restore .:*)",
  "Bash(git stash drop:*)",
  "Bash(git stash clear:*)",
  "Bash(git rebase -i:*)",
  "Bash(gh repo delete:*)",
  "Bash(gh pr close:*)",
  "Bash(gh release delete:*)",
  "Bash(git reset *--hard*)",
  "Bash(git -* reset *--hard*)",
  "Bash(git clean -*f*)",
  "Bash(git checkout *.)",
  "Bash(git checkout * . *)",
  "Bash(git restore *.)",
  "Bash(git restore * . *)",
  "Bash(git rebase * -i)",
  "Bash(git rebase * -i *)",
  "Bash(git rebase *--interactive*)",
  "Bash(git * --no-verify)",
  "Bash(git * --no-verify *)",
  "Bash(git commit -n*)",
  "Bash(git commit * -n)",
  "Bash(git commit * -n *)",
  "Bash(*bkit*tests jump*)",
  "Bash(*cli.js tests jump*)",
  "Bash(*cli.ts tests jump*)",
  "Read(./.env)",
  "Read(./.env.*)",
  "Read(./**/.env)",
  "Read(./**/.env.*)",
  "Read(./.bkit/.env)",
];

export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
  // OpenCode, shipped through v6.2.0, dropped in v6.3.0: the template ships no ask row.
  ...OPENCODE_ASK_BASH_KEYS.map((key) => ({
    file: OPENCODE_FILE,
    path: "permission.bash",
    key,
    value: "ask",
  })),
  // OpenCode, v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
  ...["chmod -R 777 /*", ...OVER_BROAD_ROOT_RM_ARGS].map((key) => ({
    file: OPENCODE_FILE,
    path: "permission.bash",
    key,
    value: "deny",
  })),
  ...["*.env", "*.env.*"].map((key) => ({
    file: OPENCODE_FILE,
    path: "permission.read",
    key,
    value: "ask",
  })),
  { file: OPENCODE_FILE, path: "permission.webfetch", key: "*", value: "ask" },
  // v6.2.0, dropped in v6.3.0: the shipped permission files carry no ask rule.
  ...V620_CLAUDE_ASK_ROWS.map((value) => ({
    file: ".claude/settings.json",
    path: "permissions.ask",
    value,
  })),
  // v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
  ...OVER_BROAD_ROOT_RM_ARGS.map((cmd) => ({
    file: ".claude/settings.json",
    path: "permissions.deny",
    value: `Bash(${cmd})`,
  })),
  // v6.3.0, dropped in v6.4.0: `bkit:text:ceiling` has no `raise` command.
  {
    file: OPENCODE_FILE,
    path: "permission.bash",
    key: "pnpm bkit:text:ceiling raise*",
    value: "deny",
  },
  {
    file: ".claude/settings.json",
    path: "permissions.deny",
    value: "Bash(pnpm bkit:text:ceiling raise:*)",
  },
  // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push is a hard deny, and Claude evaluates deny before allow.
  {
    file: ".claude/settings.json",
    path: "permissions.allow",
    value: "Bash(git push --force-with-lease:*)",
  },
  // Cursor, v2.0.0-v6.3.0: `sessionStop` is no Cursor event, so Cursor refused the whole file.
  {
    file: ".cursor/hooks.json",
    path: "hooks.sessionStop",
    value: "echo '[bkit] session stopped'",
    hook: true,
  },
  // v3.0.0-v5.4.0, dropped in v5.5.0.
  { file: ".claude/settings.json", path: "permissions.allow", value: "mcp__claude_ai_Linear__*" },
  // v0.4.0-v2.2.3 (get_issue, list_issues, save_issue, list_comments, save_comment from v0.4.0;
  // the rest from v2.0.5), all last shipped in v2.2.3.
  ...[
    "list_teams",
    "list_projects",
    "list_issues",
    "list_issue_labels",
    "list_issue_statuses",
    "get_issue",
    "get_issue_status",
    "save_issue",
    "list_comments",
    "save_comment",
  ].map((tool) => ({
    file: ".claude/settings.json",
    path: "permissions.allow",
    value: `mcp__claude_ai_Linear__${tool}`,
  })),
];

const REGISTERED_RETIRED_ENTRIES: ReadonlySet<RetiredSettingsEntry> = new Set(
  RETIRED_SETTINGS_ENTRIES,
);

/**
 * A caller-supplied member row may retire `permissions.allow` only, and a caller-supplied
 * hook-command row only a `bkit-*` hook file under `hooks.<event>`; a row registered in
 * `RETIRED_SETTINGS_ENTRIES` may also retire a superseded deny, ask or map-key entry.
 */
function assertRetirableEntry(entry: RetiredSettingsEntry): void {
  if (REGISTERED_RETIRED_ENTRIES.has(entry)) return;
  if (entry.hook === true) {
    if (/^hooks\.[^.]+$/.test(entry.path) && bkitHookFile(entry.value) !== undefined) return;
    throw new Error(
      `[bkit] retired hook command "${entry.value}" names ${entry.path}; only a bkit-* hook file under hooks.<event> can be retired`,
    );
  }
  if (entry.key !== undefined || entry.path !== "permissions.allow") {
    throw new Error(
      `[bkit] retired settings entry "${entry.key ?? entry.value}" names ${entry.path}; only permissions.allow entries can be retired`,
    );
  }
}

function matchesRetiredFile(rel: string, file: string): boolean {
  const norm = rel.replace(/\\/g, "/");
  return norm === file || norm.endsWith("/" + file);
}

function valueAt(doc: JsonValue | undefined, dotted: string): JsonValue | undefined {
  let cur: JsonValue | undefined = doc;
  for (const key of dotted.split(".")) {
    if (!isPlainObject(cur)) return undefined;
    cur = Object.hasOwn(cur, key) ? cur[key] : undefined;
  }
  return cur;
}

function arrayAt(doc: JsonValue | undefined, dotted: string): JsonValue[] | undefined {
  const cur = valueAt(doc, dotted);
  return Array.isArray(cur) ? cur : undefined;
}

function objectAt(
  doc: JsonValue | undefined,
  dotted: string,
): { [k: string]: JsonValue } | undefined {
  const cur = valueAt(doc, dotted);
  return isPlainObject(cur) ? cur : undefined;
}

/** True when the rendered template ships the row's member, key or hook command at its path. */
function templateShips(template: JsonValue | undefined, entry: RetiredSettingsEntry): boolean {
  if (template === undefined) return false;
  if (entry.key !== undefined) {
    const map = objectAt(template, entry.path);
    return map !== undefined && Object.hasOwn(map, entry.key);
  }
  const held = arrayAt(template, entry.path);
  if (held === undefined) return false;
  if (entry.hook === true) {
    return held.some((g) => isPlainObject(g) && groupCommands(g).includes(entry.value));
  }
  return held.includes(entry.value);
}

export interface RetiredSettingsFinding {
  file: string;
  path: string;
  /** Map-key finding: the retired key. */
  key?: string;
  /** The member, the value held under `key`, or the hook command. */
  value: string;
  /** The value the retired row names. */
  retired: string;
  /** Hook-command finding (a retired row or a moved bkit hook). */
  hook?: boolean;
  /** A moved bkit hook: the events the template runs its file under. */
  movedTo?: string[];
}

const retiredStem = (entry: RetiredSettingsEntry): string => entry.value.replace(/\*$/, "");

/**
 * Retired entries still present (`retired`), and entries that only start like one or hold a
 * retired key under another value (`edited`: kept, each reported once against the retired
 * entry with the longest stem). A member, key or hook command the rendered `template` ships
 * at the path gives no finding.
 */
export function findRetiredSettingsEntries(
  rel: string,
  doc: JsonValue,
  template?: JsonValue,
  list: readonly RetiredSettingsEntry[] = RETIRED_SETTINGS_ENTRIES,
): { retired: RetiredSettingsFinding[]; edited: RetiredSettingsFinding[] } {
  const retired: RetiredSettingsFinding[] = [];
  const edited: RetiredSettingsFinding[] = [];
  for (const entry of list) assertRetirableEntry(entry);
  const forFile = list.filter((e) => matchesRetiredFile(rel, e.file));
  const members = forFile.filter((e) => e.key === undefined && e.hook !== true);
  for (const dotted of new Set(members.map((e) => e.path))) {
    const held = arrayAt(doc, dotted);
    if (!held) continue;
    const onPath = members.filter((e) => e.path === dotted);
    for (const item of held) {
      if (typeof item !== "string") continue;
      const finding = (e: RetiredSettingsEntry) => ({
        file: e.file,
        path: e.path,
        value: item,
        retired: e.value,
      });
      const exact = onPath.find((e) => e.value === item);
      if (exact) {
        if (!templateShips(template, exact)) retired.push(finding(exact));
        continue;
      }
      if (template !== undefined && (arrayAt(template, dotted) ?? []).includes(item)) continue;
      const like = onPath
        .filter((e) => item.startsWith(retiredStem(e)))
        .sort((a, b) => retiredStem(b).length - retiredStem(a).length)[0];
      if (like) edited.push(finding(like));
    }
  }
  for (const entry of forFile) {
    if (entry.key !== undefined) {
      const map = objectAt(doc, entry.path);
      if (!map || !Object.hasOwn(map, entry.key) || templateShips(template, entry)) continue;
      const held = map[entry.key]!;
      const finding = {
        file: entry.file,
        path: entry.path,
        key: entry.key,
        value: typeof held === "string" ? held : JSON.stringify(held),
        retired: entry.value,
      };
      (held === entry.value ? retired : edited).push(finding);
    } else if (entry.hook === true) {
      const groups = arrayAt(doc, entry.path) ?? [];
      const present = groups.some(
        (g) => isPlainObject(g) && groupCommands(g).includes(entry.value),
      );
      if (!present || templateShips(template, entry)) continue;
      retired.push({
        file: entry.file,
        path: entry.path,
        value: entry.value,
        retired: entry.value,
        hook: true,
      });
    }
  }
  return { retired, edited };
}

const findingLabel = (e: RetiredSettingsFinding): string =>
  e.key === undefined ? `"${oneLine(e.value)}"` : `"${oneLine(e.key)}": "${oneLine(e.value)}"`;

/**
 * Report what {@link writeTier2JsonContained} or `reconcileOpencodeJson` found, naming each
 * retired entry once. A `bkit check` dry run adds the file's entries to the one
 * `retired-settings-entry` advisory; any other run prints one line per removed entry and
 * then, once for the file, how to keep a removed `.claude/settings.json` grant. A look-alike
 * or a retired key held with another value is printed only when no advisory list is passed
 * (`bkit upgrade`), so one upgrade run names it once and `bkit check` / `bkit install` never
 * report it.
 */
export function reportRetiredSettingsEntries(
  dstPath: string,
  found: { retired: RetiredSettingsFinding[]; edited: RetiredSettingsFinding[] },
  dryRun: boolean,
  advisories: PreflightFinding[] | undefined,
  derivedKeep: readonly string[],
): void {
  const retired = [
    ...new Map(
      found.retired.map((e) => [[e.file, e.path, e.key ?? "", e.value].join("\0"), e]),
    ).values(),
  ];
  const named = (e: RetiredSettingsFinding): string =>
    e.movedTo
      ? `${findingLabel(e)} (${oneLine(e.path)}, now ${e.movedTo.join(", ")})`
      : `${findingLabel(e)} (${oneLine(e.path)})`;
  if (dryRun && advisories) {
    if (retired.length === 0) return;
    const detect = `${dstPath}: retired entries bkit removes: ${retired.map(named).join(", ")}.`;
    const held = advisories.find((a) => a.id === "retired-settings-entry");
    if (held) {
      held.detect = `${held.detect} ${detect}`;
      return;
    }
    advisories.push({
      id: "retired-settings-entry",
      severity: "advisory",
      detect,
      action: "Run bkit upgrade to remove a retired entry.",
    });
    return;
  }
  for (const e of retired) {
    const what = e.movedTo
      ? `a hook bkit now runs under ${e.movedTo.join(", ")}`
      : "an entry bkit retired";
    console.log(
      `[bkit] ${e.file}: ${dryRun ? "would remove" : "removed"} ${findingLabel(e)} from ${oneLine(e.path)}, ${what}.`,
    );
  }
  const grants = retired.filter(
    (e) => e.key === undefined && e.hook !== true && e.file === ".claude/settings.json",
  );
  if (grants.length > 0) console.log(keepRemovedGrantAdvice(grants, derivedKeep, dryRun));
  if (advisories) return;
  for (const e of found.edited) {
    console.warn(
      e.key === undefined
        ? `[bkit] ${e.file}: ${e.path} holds "${oneLine(e.value)}", which starts like the retired entry "${e.retired}"; bkit removes exact matches only, so it is kept.`
        : `[bkit] ${e.file}: ${e.path} holds ${findingLabel(e)}, another value than the retired "${e.key}": "${e.retired}"; bkit removes exact matches only, so it is kept.`,
    );
  }
}

/**
 * How to keep a grant bkit removed, as one line for the file. A grant whose server
 * wildcard the `mcp-servers` block derives (`derivedKeep`) is named as covered by it. Any other grant gets
 * `.claude/settings.local.json` for one person and, for an MCP connector grant, listing
 * its server in the `mcp-servers` block for the whole team, which derives its Claude
 * wildcard (`.bkit/providers.md` § MCP servers).
 */
function keepRemovedGrantAdvice(
  retired: readonly RetiredSettingsFinding[],
  derivedKeep: readonly string[],
  dryRun: boolean,
): string {
  const serverOf = (value: string) => /^mcp__claude_ai_(.+?)__/.exec(value)?.[1];
  const wildcardOf = (server: string) => `mcp__claude_ai_${server}__*`;
  const parts: string[] = [];
  const open: RetiredSettingsFinding[] = [];
  for (const e of retired) {
    const server = serverOf(e.value);
    if (server !== undefined && derivedKeep.includes(wildcardOf(server))) {
      parts.push(
        `"${e.value}" ${dryRun ? "would be" : "is"} covered by "${wildcardOf(server)}", which bkit derives from the mcp-servers block in .agents/context.md.`,
      );
    } else {
      open.push(e);
    }
  }
  if (open.length > 0) {
    const grant = dryRun ? "a grant bkit would remove" : "a removed grant";
    parts.push(
      `to keep ${grant} for yourself, add it to your personal .claude/settings.local.json.`,
    );
    const servers = [...new Set(open.flatMap((e) => serverOf(e.value) ?? []))];
    if (servers.length > 0) {
      const names = servers.map((s) => `"${s}"`).join(" and ");
      const wildcards = servers.map((s) => `"${wildcardOf(s)}"`).join(" and ");
      parts.push(
        `To allow it for the whole team, list the ${names} server in the mcp-servers block of .agents/context.md and run bkit upgrade; bkit then derives ${wildcards} for Claude, which pre-approves every tool on the server, reads and writes (see .bkit/providers.md § MCP servers).`,
      );
    }
  }
  return `[bkit] ${retired[0]!.file}: ${parts.join(" ")}`;
}

/**
 * The document without the exact retired entries (members, map keys holding the retired value,
 * hook commands); a document holding none comes back as is. With a rendered `template`, a
 * member, key or hook command it ships at the row's path stays, and a hook-command row only
 * acts when a template is passed.
 */
export function pruneRetiredSettingsEntries(
  rel: string,
  doc: JsonValue,
  list: readonly RetiredSettingsEntry[] = RETIRED_SETTINGS_ENTRIES,
  template?: JsonValue,
): JsonValue {
  let out = doc;
  for (const entry of list) {
    assertRetirableEntry(entry);
    if (!matchesRetiredFile(rel, entry.file)) continue;
    if (entry.hook === true && template === undefined) continue;
    if (templateShips(template, entry)) continue;
    const keys = entry.path.split(".");
    const walk = (node: JsonValue, i: number): JsonValue => {
      if (!isPlainObject(node)) return node;
      const child = Object.hasOwn(node, keys[i]!) ? node[keys[i]!] : undefined;
      if (child === undefined) return node;
      if (i === keys.length - 1) {
        if (entry.key !== undefined) {
          if (!isPlainObject(child) || !Object.hasOwn(child, entry.key)) return node;
          if (child[entry.key] !== entry.value) return node;
          const rest = Object.entries(child).filter(([k]) => k !== entry.key);
          return { ...node, [keys[i]!]: Object.fromEntries(rest) };
        }
        if (!Array.isArray(child)) return node;
        if (entry.hook === true) {
          const stripped = stripHookCommands(child, (c) => c === entry.value);
          if (!stripped.changed) return node;
          if (stripped.entries.length === 0) {
            return Object.fromEntries(Object.entries(node).filter(([k]) => k !== keys[i]));
          }
          return { ...node, [keys[i]!]: stripped.entries };
        }
        if (!child.includes(entry.value)) return node;
        return { ...node, [keys[i]!]: child.filter((x) => x !== entry.value) };
      }
      const next = walk(child, i + 1);
      return next === child ? node : { ...node, [keys[i]!]: next };
    };
    out = walk(out, 0);
  }
  return out;
}

// ---------------------------------------------------------------------------
// writeTier2JsonContained — deep-containment JSON helper (BAR-167 Phase 1)
//
// Contract:
//   - dest absent         → write template as-is (first install)
//   - dest present, valid JSON, template contained → no-op (idempotent)
//   - dest present, valid JSON, template contained, retired entries held → the document
//     without them, in the file's own key and entry order
//   - dest present, valid JSON, containment fails → deepMergeJson(existing, template)
//     (template wins on key collisions; consumer-only keys outside template tree preserved)
//   - dest present, malformed JSON → throw; the consumer fixes it by hand
//   - schemaFlipped: true when a path value changed type during deep-merge
// ---------------------------------------------------------------------------

export function writeTier2JsonContained(
  srcPath: string,
  dstPath: string,
  dryRun: boolean,
  ws: WriteSet,
  advisories?: PreflightFinding[],
  /** Values bkit derives into this file at install time; never pruned or reported as retired. */
  derivedKeep: readonly string[] = [],
  /** Optional rendered template JSON string (e.g. `renderClaudeSettingsJson`). */
  contentOverride?: string,
  /** Root the moved-hook finding names its file against; defaults to the working directory. */
  projectRoot: string = process.cwd(),
): void {
  const srcRaw = contentOverride ?? fs.readFileSync(srcPath, "utf-8");
  const templateRead = parseJson(srcRaw);
  if (!templateRead.ok) {
    throw new Error(`writeTier2JsonContained: template at ${srcPath} is not valid JSON`);
  }
  const template = templateRead.value as Record<string, JsonValue>;

  if (!fs.existsSync(dstPath)) {
    // First install — write template as-is
    ensureDir(path.dirname(dstPath));
    if (!dryRun) {
      fs.writeFileSync(dstPath, JSON.stringify(template, null, 2) + "\n", "utf-8");
      if (fs.existsSync(srcPath)) {
        const srcMode = fs.statSync(srcPath).mode;
        fs.chmodSync(dstPath, srcMode);
      }
    }
    ws.writes.push({ path: dstPath, action: "write" });
    return;
  }

  // dest exists — read and check containment
  const dstRaw = fs.readFileSync(dstPath, "utf-8");
  const existingRead = parseJson(dstRaw);
  if (!existingRead.ok) {
    // Malformed destination — refuse to overwrite; require manual fix (matches malformed-package-json blocker discipline)
    throw new Error(
      `[bkit] ${dstPath} is malformed JSON — fix manually before running bkit install`,
    );
  }
  const existing = existingRead.value as Record<string, JsonValue>;

  // Take back entries a release retired and strip bkit hooks moved to another event.
  const liveList = RETIRED_SETTINGS_ENTRIES.filter(
    (e) => matchesRetiredFile(dstPath, e.file) && !derivedKeep.includes(e.value),
  );
  const settingsPruned = pruneRetiredSettingsEntries(
    dstPath,
    existing as JsonValue,
    liveList,
    template as JsonValue,
  );
  const moved: MovedBkitHook[] = [];
  const pruned = pruneMovedBkitHooks(settingsPruned, template as JsonValue, moved);
  const prunedChanged = JSON.stringify(pruned) !== JSON.stringify(existing);
  const found = findRetiredSettingsEntries(
    dstPath,
    existing as JsonValue,
    template as JsonValue,
    liveList,
  );
  const movedFile = (path.isAbsolute(dstPath) ? path.relative(projectRoot, dstPath) : dstPath)
    .split(path.sep)
    .join("/");
  for (const m of moved) {
    found.retired.push({
      file: movedFile,
      path: `hooks.${m.event}`,
      value: m.command,
      retired: m.command,
      hook: true,
      movedTo: m.targets,
    });
  }

  // A contained template needs no merge: the pruned document keeps the file's own order.
  // Otherwise deep-merge with the existing file as base and the template winning conflicts.
  const containsResult = deepContains(template as JsonValue, pruned);
  if (!containsResult.ok || prunedChanged) {
    const next = containsResult.ok ? pruned : mergeManagedJson(pruned, template as JsonValue);
    const nextStr = JSON.stringify(next, null, 2) + "\n";
    if (nextStr !== dstRaw) {
      if (!dryRun) fs.writeFileSync(dstPath, nextStr, "utf-8");
      ws.writes.push({ path: dstPath, action: "update" });
    }
  }
  reportRetiredSettingsEntries(dstPath, found, dryRun, advisories, derivedKeep);
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

export function ensureDir(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
}

/**
 * Give an existing `dstPath` the executable bits `srcPath` carries. Hosts run some hooks
 * directly (Cursor's `bkit-preflight.sh`), so a lost bit is drift: recorded in `ws` (a dry
 * run included, so `bkit check` fails) and restored on a real run. No-op on Windows.
 */
export function restoreExecBits(
  srcPath: string,
  dstPath: string,
  dryRun: boolean,
  ws: WriteSet,
): void {
  if (process.platform === "win32" || !fs.existsSync(dstPath)) return;
  const execBits = fs.statSync(srcPath).mode & 0o111;
  const dstMode = fs.statSync(dstPath).mode;
  if ((dstMode & execBits) === execBits) return;
  if (!dryRun) fs.chmodSync(dstPath, (dstMode | execBits) & 0o7777);
  if (!ws.writes.some((w) => w.path === dstPath)) {
    ws.writes.push({ path: dstPath, action: "update" });
  }
}

// ---------------------------------------------------------------------------
// fully-managed format — idempotent rewrite of whole file after token substitution
//
// Semantics: always writes the src content (with tokens applied) to dst.
// If dst exists with identical content, no-op (no double-count in WriteSet).
// ---------------------------------------------------------------------------

export function writeTier1(
  srcPath: string,
  dstPath: string,
  tokens: TokenMap,
  dryRun: boolean,
  ws: WriteSet,
): void {
  const srcRaw = readTemplate(srcPath);
  const srcContent = applyTokens(srcRaw, tokens);

  if (fs.existsSync(dstPath)) {
    const existing = fs.readFileSync(dstPath, "utf-8");
    if (existing === srcContent) {
      restoreExecBits(srcPath, dstPath, dryRun, ws);
      return;
    }
  }

  ensureDir(path.dirname(dstPath));
  if (!dryRun) {
    fs.writeFileSync(dstPath, srcContent, "utf-8");
    // Preserve executable bit from src
    const srcMode = fs.statSync(srcPath).mode;
    fs.chmodSync(dstPath, srcMode);
  }

  ws.writes.push({ path: dstPath, action: "write" });
}

// ---------------------------------------------------------------------------
// markered-text format — managed-block (bkit owns content between markers; consumer owns rest)
//
// Semantics:
//   - dest absent            → write whole file (with token substitution)
//   - dest has markers       → update only the bkit block (tokens applied to new block content)
//   - dest present, no marks → append full block at EOF; preserve consumer content above
//   - no marks, markdown dest already holds an unmarked copy of the block (findUnmarkedCopy)
//                            → warn + skip; appending would leave a frozen duplicate above it
//
// markerStyle: "html-comment" for markdown, shell and `.gitignore` (`# ` prefix allowed);
// "slash-comment" for JS.
// ---------------------------------------------------------------------------

/**
 * sha256 of the driver (everything outside the managed block) of hook files a bkit
 * release shipped and install / upgrade replaces whole, keyed by consumer path. Either the
 * current managed block cannot work through the driver's output, or the driver works and its
 * header names a registration file other than the one bkit writes. Uninstall deletes a hook
 * file only when its driver matches the template. Register: docs/migrations.md.
 */
export const RETIRED_DRIVER_HASHES: Readonly<Record<string, readonly string[]>> = {
  // The three lists below hold 5.1.0, 5.2.0-6.2.0 and 6.3.0-6.4.0, in that order.
  // 5.1.0: Claude-shaped `hookSpecificOutput`; Antigravity reads `{ decision, reason }`.
  // The other two: working drivers that name `.agents/plugins/bkit/hooks.json` as the registration.
  ".agents/plugins/bkit/hooks/bkit-gateguard.cjs": [
    "544dbcc2bab81875789563a2925bb5dc7b5dbbcf185f216fb3281cfa01ec030d",
    "42c687c7f91e47b110dd657abed89a45d987f4b8e31edea27bb5c849e0db3776",
    "3391b71399b017caa16d8a8179c96b4c9255f89d1ef5174b999bc2c1afddf4df",
  ],
  ".agents/plugins/bkit/hooks/bkit-guardrails.cjs": [
    "8e5d75f7e1a4527889dafa6a250ae370e2acf1b5fc7d58929dfc759489746e14",
    "bf9f8210bf039236c6ed010488ff96acb2b5956a4b1a702e448af81305cca524",
    "4e9c8c24be1284a317a176baa29347f70f865933a69821e452c616b843524edc",
  ],
  ".agents/plugins/bkit/hooks/bkit-readguard.cjs": [
    "d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9",
    "a8923b16f703bbdf103024a572a64b2ed086e1aa3421d4af46c4e1a6eab8bcad",
    "eb11daf690187467b48a070948b4b5515a3296febb37d0f800d4c1c6c3dc7a57",
  ],
  // 6.1.0-6.2.0: `PreToolUse` deny-once driver; `SessionStart` expects `bkitAntigravityRules` `{ injectSteps }`.
  // 6.3.0-6.4.0: a working driver that names `.agents/plugins/bkit/hooks.json` as the registration.
  ".agents/plugins/bkit/hooks/bkit-rules.cjs": [
    "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f",
    "81c77856ec0fcdf8ea2c51a362fb633f78fa29e748e61cc38c012ef1d35adec2",
  ],
  // 5.0.0-6.1.1: emits `additionalContext` only, so `{ verdict: "deny" }` is dropped.
  // 6.2.0: emits `permissionDecision` only for `"deny"`, so `{ verdict: "ask" }` is dropped.
  ".claude/hooks/bkit-guardrails.cjs": [
    "dae41b58e61b055c816ef50f35a763949ec99d1c532dccab980c88d21f4c84f3",
    "e53df0b2169709f9598e32bf669285565fa1b0d972f5e9f0872360261ecc4a2c",
  ],
  // 6.2.0: turns every non-deny verdict into advisory context, so a `hold` verdict would run.
  ".codex/hooks/bkit-guardrails.cjs": [
    "ec25ae7605b88dcf63910914b42c1149cb36c9ba7deaaf0e0bec272fb331af19",
  ],
  // 6.2.0: 2-argument `bkitGuardrails(tool, args)` driver drops `sessionID` on every call.
  // 6.3.0 and pre-fix dev: `read` ignores the v2 `path` key and the repo checks use the server's `process.cwd()`.
  ".opencode/plugin/bkit-guardrails.js": [
    "1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601",
    "92942053f5836e85f0232fd1bc6ed1a5c796362f3f7d897ed087532ca1b5299a",
    "32893089c0b24793c0344e2d09b5a306e68044137476def8f80e7158cdc7efb3",
  ],
  // 6.3.0 and pre-fix dev: the new-file test and the outside-repo hold use the server's `process.cwd()`.
  ".opencode/plugin/bkit-gateguard.js": [
    "16e49cd01b7404e27a3308f664fbf8a24d17249cb505daccfbab4a2c05143613",
  ],
  // 6.1.0-6.2.0: `PreToolUse`-only driver; misses `SessionStart` (`source: "compact"`) advice.
  ".codex/hooks/bkit-rules.cjs": [
    "bb7910c523cdcf2c0684a96c1ed2faf5b0bc840c8e0b0016e999a4a1f0784c18",
  ],
  // 6.1.0-6.2.0: startup-only driver; subscribes to neither 1.x `session.compacted` nor 2.x `session.compaction.ended`.
  // 6.3.0 and pre-fix dev: `subscribe("session.compaction.ended", cb)` is not the v2.6.5 `{ types }` stream, so `/compact` never re-arms.
  ".opencode/plugin/bkit-rules.js": [
    "8eaea2dc56ebe2f651f793e9e7e56e57f51bacf70e9ba8930b604f6a97567466",
    "b52025ac130e9267b129244a71d8658b8aedb3f45b32abfc6dc02c3654759d2e",
    "6b481eb5e296f6f713d60d7a58505f418f073518740a77a095893524e4f4c51d",
  ],
};

const ANTIGRAVITY_DRIVER_FIX = {
  isStale: (driver: string) => driver.includes("hookSpecificOutput"),
  fix: 'writes Claude-shaped `hookSpecificOutput`, which Antigravity ignores — the hook never takes effect. Emit the managed block\'s result as Antigravity\'s `{ "decision": "allow" | "deny" | "ask", "reason": "…" }` (only a deny\'s reason reaches the model), or delete the file and re-run `bkit install --antigravity` to get bkit\'s driver.',
};

/** Per retired-driver path: what marks an edited driver as stale, and the printed fix. */
const EDITED_DRIVER_FIXES: Readonly<
  Record<string, { isStale: (driver: string) => boolean; fix: string }>
> = {
  ".agents/plugins/bkit/hooks/bkit-gateguard.cjs": ANTIGRAVITY_DRIVER_FIX,
  ".agents/plugins/bkit/hooks/bkit-guardrails.cjs": ANTIGRAVITY_DRIVER_FIX,
  ".agents/plugins/bkit/hooks/bkit-readguard.cjs": ANTIGRAVITY_DRIVER_FIX,
  ".agents/plugins/bkit/hooks/bkit-rules.cjs": {
    isStale: (driver) => !driver.includes("bkitAntigravityRules"),
    fix: "does not call `bkitAntigravityRules()`, so Antigravity `SessionStart` never receives `{ injectSteps }`. Emit `bkitAntigravityRules(JSON.parse(raw)) ?? {}`, or delete the file and re-run `bkit install --antigravity` to get bkit's driver.",
  },
  ".claude/hooks/bkit-guardrails.cjs": {
    // An object key, not the 5.0.0-6.1.1 header's "no `permissionDecision` is ever emitted",
    // plus `"ask"` verdict handling so v6.2.0 deny-only drivers warn until updated.
    isStale: (driver) => !/permissionDecision["']?\s*:/.test(driver) || !/["']ask["']/.test(driver),
    fix: 'drops `deny` or `ask` verdicts from `bkitGuardrails()`. When `result.verdict === "deny" || result.verdict === "ask"`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: result.verdict, permissionDecisionReason: result.reason } }` (`permissionDecision: "deny"` or `"ask"`), or delete the file and re-run `bkit install` to get bkit\'s driver.',
  },
  ".codex/hooks/bkit-guardrails.cjs": {
    isStale: (driver) => !driver.includes('"hold"'),
    fix: 'does not handle the `hold` verdict, so Codex runs the first call of every ask-tier command (`git reset`, `git stash`, `git push`) instead of blocking it once. When `bkitGuardrails()` returns `{ verdict: "hold", reason }`, emit `{ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: result.reason } }` as for `deny`, or delete the file and re-run `bkit install` to get bkit\'s driver.',
  },
  ".opencode/plugin/bkit-guardrails.js": {
    isStale: (driver) => !driver.includes("sessionID"),
    fix: "does not forward `sessionID` to `bkitGuardrails(tool, args, sessionID)`, so held ask-tier and secret-read commands share one bucket across sessions. Pass `hookInput?.sessionID` (v1) and `event?.sessionID` (v2) as the third argument to `bkitGuardrails()`, or delete the file and re-run `bkit install --opencode` to get bkit's driver.",
  },
  ".codex/hooks/bkit-rules.cjs": {
    isStale: (driver) => !driver.includes('"compact"') || !driver.includes('"SessionStart"'),
    fix: 'does not handle `SessionStart` (`source === "compact"`), so Codex sessions miss the post-compaction `.agents/rules.md` re-read advisory. On `SessionStart`, emit `{ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: payload.source === "compact" ? rulesCompactAdvice(payload.session_id) : rulesReadAdviceOnce(payload.session_id) } }`, or delete the file and re-run `bkit install --codex` to get bkit\'s driver.',
  },
  ".opencode/plugin/bkit-rules.js": {
    isStale: (driver) =>
      !driver.includes('"session.compacted"') || !driver.includes('"session.compaction.ended"'),
    fix: 'does not subscribe to OpenCode 1.x `session.compacted` and 2.x `session.compaction.ended`, so compacted OpenCode sessions miss the post-compaction `.agents/rules.md` re-read advisory. Call `rearmRulesCompactAdvice(sessionID)` from `server().event` (`event.type === "session.compacted"`) and `ctx.event?.subscribe("session.compaction.ended", …)` in `setup(ctx)`, or delete the file and re-run `bkit install --opencode=<provider>` to get bkit\'s driver.',
  },
};

/** The text outside a file's single managed block, or null without exactly one block. */
export function driverText(content: string, markerStyle: MarkerStyle): string | null {
  const [startMarker, endMarker] = selectMarkers(markerStyle);
  const starts = findLineAnchoredMarkers(content, startMarker);
  const ends = findLineAnchoredMarkers(content, endMarker);
  if (starts.length !== 1 || ends.length !== 1 || ends[0]! < starts[0]!) return null;
  return content.slice(0, starts[0]) + content.slice(ends[0]);
}

/**
 * True when `dstPath` still carries a retired bkit driver the consumer never edited. An
 * edited driver still on the retired output shape is kept and gets a printed fix.
 */
function hasRetiredDriver(dstPath: string, content: string, markerStyle: MarkerStyle): boolean {
  const posix = dstPath.replace(/\\/g, "/");
  const key = Object.keys(RETIRED_DRIVER_HASHES).find(
    (rel) => posix === rel || posix.endsWith(`/${rel}`),
  );
  if (key === undefined) return false;
  const driver = driverText(content, markerStyle);
  if (driver === null) return false;
  if (RETIRED_DRIVER_HASHES[key]!.includes(sha256(driver))) return true;
  const edited = EDITED_DRIVER_FIXES[key];
  if (edited?.isStale(driver)) {
    console.warn(`[bkit] ${dstPath}: your driver below \`// bkit:end\` ${edited.fix}`);
  }
  return false;
}

export function writeTier2(
  srcPath: string,
  dstPath: string,
  tokens: TokenMap,
  markerStyle: MarkerStyle,
  dryRun: boolean,
  ws: WriteSet,
): void {
  writeTier2Content(srcPath, dstPath, tokens, markerStyle, dryRun, ws);
  restoreExecBits(srcPath, dstPath, dryRun, ws);
}

function writeTier2Content(
  srcPath: string,
  dstPath: string,
  tokens: TokenMap,
  markerStyle: MarkerStyle,
  dryRun: boolean,
  ws: WriteSet,
): void {
  const srcRaw = readTemplate(srcPath);

  // A retired, unedited bkit driver is bkit's code, not the consumer's: replace the
  // whole file so the new driver ships with the new block.
  if (
    fs.existsSync(dstPath) &&
    hasRetiredDriver(dstPath, fs.readFileSync(dstPath, "utf-8"), markerStyle)
  ) {
    if (!dryRun) fs.writeFileSync(dstPath, applyTokens(srcRaw, tokens), "utf-8");
    ws.writes.push({ path: dstPath, action: "write" });
    return;
  }

  if (!fs.existsSync(dstPath)) {
    // dest missing → write whole template (with tokens applied)
    const content = applyTokens(srcRaw, tokens);
    ensureDir(path.dirname(dstPath));
    if (!dryRun) {
      fs.writeFileSync(dstPath, content, "utf-8");
      const srcMode = fs.statSync(srcPath).mode;
      fs.chmodSync(dstPath, srcMode);
    }
    ws.writes.push({ path: dstPath, action: "write" });
    return;
  }

  const destContent = fs.readFileSync(dstPath, "utf-8");
  const fullBlock = extractFullManagedBlock(srcRaw, markerStyle);

  if (fullBlock === null) {
    // Template has no block for this marker style — nothing to manage
    return;
  }

  // Check if dest already has markers
  const blockContent = extractManagedBlock(destContent, markerStyle);

  if (blockContent === null) {
    // extractManagedBlock returns null for BOTH "no markers" and "ambiguous markers"
    // (duplicates / inverted). Only the former should append — appending on the latter
    // compounds corruption (dogfood docs grew a second stamped block every install).
    const [startMarker, endMarker] = selectMarkers(markerStyle);
    const starts = findLineAnchoredMarkers(destContent, startMarker);
    const ends = findLineAnchoredMarkers(destContent, endMarker);
    if (starts.length > 0 || ends.length > 0) {
      console.warn(
        `[bkit] Managed block markers present but unparseable in ${dstPath} — skipping (expected exactly one start/end)`,
      );
      return;
    }

    // dest has no markers → append full block at EOF (with tokens applied)
    const appliedBlock = applyTokens(fullBlock, tokens);
    const copyTitle = dstPath.endsWith(".md") ? findUnmarkedCopy(destContent, appliedBlock) : null;
    if (copyTitle !== null) {
      console.warn(
        `[bkit] ${dstPath} has no managed-block markers but already holds an older bkit copy (\`${copyTitle}\`) — skipping, so it is not duplicated. Delete the file and re-run install; then re-add any lines you wrote yourself below \`<!-- bkit:end -->\`.`,
      );
      return;
    }
    const sep =
      destContent.length === 0
        ? ""
        : destContent.endsWith("\n\n")
          ? ""
          : destContent.endsWith("\n")
            ? "\n"
            : "\n\n";
    const tail = appliedBlock.endsWith("\n") ? "" : "\n";
    if (!dryRun) {
      fs.writeFileSync(dstPath, destContent + sep + appliedBlock + tail, "utf-8");
    }
    ws.writes.push({ path: dstPath, action: "append" });
    return;
  }

  // dest has markers → update managed block with new content (tokens applied)
  const newBlockContent = extractManagedBlock(srcRaw, markerStyle);
  if (newBlockContent === null) return;

  const appliedNewContent = applyTokens(newBlockContent, tokens);
  if (updateManagedBlock(dstPath, appliedNewContent, dryRun, markerStyle)) {
    ws.writes.push({ path: dstPath, action: "update" });
  }
}

// ---------------------------------------------------------------------------
// Managed package.json scripts — add-if-missing with consumer ownership
//
// Semantics:
//   - File absent           → no-op, returns missingPkg: true
//   - File malformed JSON   → no-op, returns malformed: true
//   - script key absent     → add with default value (recorded as one update)
//   - script key exists     → preserve consumer value (never overwrite)
//
// One WriteSet entry per call when any script was added. Drift
// surfaces in `bkit check` because `dryRun=true` still pushes to ws.writes.
// ---------------------------------------------------------------------------

export function ensurePackageJsonScripts(
  scripts: Record<string, string>,
  dryRun: boolean,
  ws: WriteSet,
): {
  added: string[];
  preserved: string[];
  missingPkg: boolean;
  malformed: boolean;
} {
  const pkgPath = "package.json";
  if (!fs.existsSync(pkgPath)) {
    return { added: [], preserved: [], missingPkg: true, malformed: false };
  }
  const raw = fs.readFileSync(pkgPath, "utf-8");
  const parsed = parseJson(raw);
  if (!parsed.ok) {
    return { added: [], preserved: [], missingPkg: false, malformed: true };
  }
  const pkg = parsed.value as Record<string, unknown>;

  let pkgScripts = (pkg.scripts as Record<string, string> | undefined) ?? undefined;
  const added: string[] = [];
  const preserved: string[] = [];

  for (const [name, value] of Object.entries(scripts)) {
    if (pkgScripts && Object.prototype.hasOwnProperty.call(pkgScripts, name)) {
      preserved.push(name);
    } else {
      if (!pkgScripts) {
        pkgScripts = {};
        pkg.scripts = pkgScripts;
      }
      pkgScripts[name] = value;
      added.push(name);
    }
  }

  if (added.length > 0) {
    ws.writes.push({ path: pkgPath, action: "update" });
    if (!dryRun) {
      // Preserve indent style and trailing newline of the original file.
      const indentMatch = raw.match(/\n([ \t]+)"/);
      const indent = indentMatch ? indentMatch[1] : "  ";
      const trailingNewline = raw.endsWith("\n") ? "\n" : "";
      fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, indent) + trailingNewline, "utf-8");
    }
  }
  return { added, preserved, missingPkg: false, malformed: false };
}

// Shared WriteSet accumulator — both check and install paths populate this identically,
// ensuring parity by construction (eliminates future dry-run divergence).
export interface WriteEntry {
  path: string;
  action: "write" | "update" | "append";
  /**
   * A copy-and-own file a brand migration rewrote (`docs/migrations.md`), or
   * `.codex/config.toml`, which bkit shares with the consumer. It stays in the write set for
   * dry-run parity and `bkit check`, and never gets a canonical hash.
   */
  unhashed?: true;
}

export interface WriteSet {
  writes: WriteEntry[];
}
