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

/**
 * Strip `bkit-*` hook commands from `doc.hooks.<event>` when `template.hooks` places that
 * exact `bkit-*` hook file under another event and no longer under `<event>`. Emptied groups
 * are dropped; consumer-added hooks in the same or sibling groups stay intact.
 */
function pruneMovedBkitHooks(doc: JsonValue, template: JsonValue): JsonValue {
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
    let eventChanged = false;
    const nextEntries: JsonValue[] = [];
    for (const entry of existingEntries) {
      if (!isPlainObject(entry)) {
        nextEntries.push(entry);
        continue;
      }
      if (Array.isArray(entry.hooks)) {
        const filteredHooks = entry.hooks.filter(
          (h) => !(isPlainObject(h) && typeof h.command === "string" && isMovedCommand(h.command)),
        );
        const topMoved = typeof entry.command === "string" && isMovedCommand(entry.command);
        if (filteredHooks.length !== entry.hooks.length || topMoved) {
          eventChanged = true;
          if (filteredHooks.length > 0) {
            const updated: { [k: string]: JsonValue } = { ...entry, hooks: filteredHooks };
            if (topMoved) delete updated.command;
            nextEntries.push(updated);
          } else if (!topMoved && typeof entry.command === "string") {
            const updated: { [k: string]: JsonValue } = { ...entry };
            delete updated.hooks;
            nextEntries.push(updated);
          }
          continue;
        }
        nextEntries.push(entry);
        continue;
      }
      if (typeof entry.command === "string" && isMovedCommand(entry.command)) {
        eventChanged = true;
        continue;
      }
      nextEntries.push(entry);
    }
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
  /** Dotted path to the array that held the entry. */
  path: string;
  /** The exact string the release shipped. */
  value: string;
}

/** The `rm` root-delete commands with a `/*` root that v6.2.0 shipped as host deny rows. */
const OVER_BROAD_ROOT_RM_ARGS: readonly string[] = ["rm -rf", "rm -fr"].flatMap((rm) =>
  ["/*", "~/*", "$HOME/*", "${HOME}/*"].map((root) => `${rm} ${root}`),
);

/**
 * Exact `"deny"` and `"ask"` keys a release shipped in `.opencode/opencode.json`
 * `permission.bash` and a later one dropped, pruned by `reconcileOpencodeJson` unless the
 * template still ships the key. Register: docs/migrations.md.
 */
export const RETIRED_OPENCODE_BASH_ENTRIES: Readonly<Record<string, "deny" | "ask">> = {
  ...Object.fromEntries(
    [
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
    ].map((key) => [key, "ask" as const]),
  ),
  // v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
  ...Object.fromEntries(
    ["chmod -R 777 /*", ...OVER_BROAD_ROOT_RM_ARGS].map((key) => [key, "deny" as const]),
  ),
};

/**
 * Exact `"ask"` keys a release shipped in `.opencode/opencode.json` `permission.read` and
 * `permission.webfetch` and a later one dropped, pruned by `reconcileOpencodeJson` unless the
 * template still ships the key. Register: docs/migrations.md.
 */
export const RETIRED_OPENCODE_PERMISSION_ENTRIES: Readonly<
  Record<"read" | "webfetch", Readonly<Record<string, "ask">>>
> = {
  read: { "*.env": "ask", "*.env.*": "ask" },
  webfetch: { "*": "ask" },
};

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
  // v4.12.0-v6.2.0, dropped in v6.3.0: a lease push is a hard deny, and Claude evaluates deny before allow.
  {
    file: ".claude/settings.json",
    path: "permissions.allow",
    value: "Bash(git push --force-with-lease:*)",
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
 * Arbitrary caller-supplied entries may retire `permissions.allow` only; an exact bkit-shipped
 * entry registered in `RETIRED_SETTINGS_ENTRIES` may also retire a superseded `permissions.deny`
 * or `permissions.ask` row.
 */
function assertRetirableEntry(entry: RetiredSettingsEntry): void {
  if (entry.path !== "permissions.allow" && !REGISTERED_RETIRED_ENTRIES.has(entry)) {
    throw new Error(
      `[bkit] retired settings entry "${entry.value}" names ${entry.path}; only permissions.allow entries can be retired`,
    );
  }
}

function matchesRetiredFile(rel: string, file: string): boolean {
  const norm = rel.replace(/\\/g, "/");
  return norm === file || norm.endsWith("/" + file);
}

function arrayAt(doc: JsonValue | undefined, dotted: string): JsonValue[] | undefined {
  let cur: JsonValue | undefined = doc;
  for (const key of dotted.split(".")) {
    if (cur === null || typeof cur !== "object" || Array.isArray(cur)) return undefined;
    cur = (cur as { [k: string]: JsonValue })[key];
  }
  return Array.isArray(cur) ? cur : undefined;
}

export interface RetiredSettingsFinding {
  file: string;
  path: string;
  value: string;
  retired: string;
}

const retiredStem = (entry: RetiredSettingsEntry): string => entry.value.replace(/\*$/, "");

/**
 * Retired entries still present (`retired`), and entries that only start like one
 * (`edited`: kept, each reported once against the retired entry with the longest stem).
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
  for (const dotted of new Set(forFile.map((e) => e.path))) {
    const held = arrayAt(doc, dotted);
    if (!held) continue;
    const onPath = forFile.filter((e) => e.path === dotted);
    const shipped = template === undefined ? [] : (arrayAt(template, dotted) ?? []);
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
        retired.push(finding(exact));
        continue;
      }
      if (shipped.includes(item)) continue;
      const like = onPath
        .filter((e) => item.startsWith(retiredStem(e)))
        .sort((a, b) => retiredStem(b).length - retiredStem(a).length)[0];
      if (like) edited.push(finding(like));
    }
  }
  return { retired, edited };
}

/**
 * Report what {@link writeTier2JsonContained} found, naming each retired value once. A
 * `bkit check` dry run gets one advisory; any other run prints one line per removed entry
 * and then, once for the file, how to keep a removed grant. A look-alike is printed only
 * when no advisory list is passed (`bkit upgrade`), so one upgrade run names it once and
 * `bkit check` / `bkit install` never report it.
 */
function reportRetiredSettingsEntries(
  dstPath: string,
  found: { retired: RetiredSettingsFinding[]; edited: RetiredSettingsFinding[] },
  dryRun: boolean,
  advisories: PreflightFinding[] | undefined,
  derivedKeep: readonly string[],
): void {
  const retired = [...new Map(found.retired.map((e) => [e.value, e])).values()];
  if (dryRun && advisories) {
    if (retired.length === 0) return;
    advisories.push({
      id: "retired-settings-entry",
      severity: "advisory",
      detect: `${dstPath}: retired entries bkit removes: ${retired.map((e) => `"${e.value}" (${e.path})`).join(", ")}.`,
      action: "Run bkit upgrade to remove a retired entry.",
    });
    return;
  }
  for (const e of retired) {
    console.log(
      dryRun
        ? `[bkit] ${e.file}: would remove "${e.value}" from ${e.path}, an entry bkit retired.`
        : `[bkit] ${e.file}: removed "${e.value}" from ${e.path}, an entry bkit retired.`,
    );
  }
  if (retired.length > 0) console.log(keepRemovedGrantAdvice(retired, derivedKeep, dryRun));
  if (advisories) return;
  for (const e of found.edited) {
    console.warn(
      `[bkit] ${e.file}: ${e.path} holds "${e.value}", which starts like the retired entry "${e.retired}"; bkit removes exact matches only, so it is kept.`,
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

/** The document without the exact retired strings; a document holding none comes back as is. */
export function pruneRetiredSettingsEntries(
  rel: string,
  doc: JsonValue,
  list: readonly RetiredSettingsEntry[] = RETIRED_SETTINGS_ENTRIES,
): JsonValue {
  let out = doc;
  for (const entry of list) {
    assertRetirableEntry(entry);
    if (!matchesRetiredFile(rel, entry.file)) continue;
    const keys = entry.path.split(".");
    const walk = (node: JsonValue, i: number): JsonValue => {
      if (node === null || typeof node !== "object" || Array.isArray(node)) return node;
      const obj = node as { [k: string]: JsonValue };
      const child = obj[keys[i]!];
      if (child === undefined) return node;
      if (i === keys.length - 1) {
        if (!Array.isArray(child) || !child.includes(entry.value)) return node;
        return { ...obj, [keys[i]!]: child.filter((x) => x !== entry.value) };
      }
      const next = walk(child, i + 1);
      return next === child ? node : { ...obj, [keys[i]!]: next };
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
  const liveList = RETIRED_SETTINGS_ENTRIES.filter((e) => !derivedKeep.includes(e.value));
  const settingsPruned = pruneRetiredSettingsEntries(dstPath, existing as JsonValue, liveList);
  const pruned = pruneMovedBkitHooks(settingsPruned, template as JsonValue);
  const prunedChanged = JSON.stringify(pruned) !== JSON.stringify(existing);
  const found = findRetiredSettingsEntries(
    dstPath,
    existing as JsonValue,
    template as JsonValue,
    liveList,
  );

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
 * release shipped with an output the current managed block cannot work through, keyed by
 * consumer path. Register: docs/migrations.md.
 */
export const RETIRED_DRIVER_HASHES: Readonly<Record<string, readonly string[]>> = {
  // 5.1.0: Claude-shaped `hookSpecificOutput`; Antigravity reads `{ decision, reason }`.
  ".agents/plugins/bkit/hooks/bkit-gateguard.cjs": [
    "544dbcc2bab81875789563a2925bb5dc7b5dbbcf185f216fb3281cfa01ec030d",
  ],
  ".agents/plugins/bkit/hooks/bkit-guardrails.cjs": [
    "8e5d75f7e1a4527889dafa6a250ae370e2acf1b5fc7d58929dfc759489746e14",
  ],
  // 5.1.0: Claude-shaped `hookSpecificOutput` (5.2.0-6.2.0 `a8923b16…` already emits `{ decision, reason }`).
  ".agents/plugins/bkit/hooks/bkit-readguard.cjs": [
    "d85c627a954f805a2f218442f7011c92c6d473afb3e4a6ede0844a025db9c5c9",
  ],
  // 6.1.0-6.2.0: `PreToolUse` deny-once driver; `SessionStart` expects `bkitAntigravityRules` `{ injectSteps }`.
  ".agents/plugins/bkit/hooks/bkit-rules.cjs": [
    "6956bda14e99fe4578a0baa63279b3191d66062cc3106cea1ccfab63d935922f",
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
  ".opencode/plugin/bkit-guardrails.js": [
    "1ce76d35288a8827d609c7bdcdf3bf1b7dfdcad5cade7ea7fd9f7bfbf53c6601",
  ],
  // 6.1.0-6.2.0: `PreToolUse`-only driver; misses `SessionStart` (`source: "compact"`) advice.
  ".codex/hooks/bkit-rules.cjs": [
    "bb7910c523cdcf2c0684a96c1ed2faf5b0bc840c8e0b0016e999a4a1f0784c18",
  ],
  // 6.1.0-6.2.0: startup-only driver; subscribes to neither 1.x `session.compacted` nor 2.x `session.compaction.ended`.
  ".opencode/plugin/bkit-rules.js": [
    "8eaea2dc56ebe2f651f793e9e7e56e57f51bacf70e9ba8930b604f6a97567466",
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
   * A copy-and-own file a brand migration rewrote (`docs/migrations.md`). It stays in the
   * write set for dry-run parity and `bkit check`, and never gets a canonical hash.
   */
  unhashed?: true;
}

export interface WriteSet {
  writes: WriteEntry[];
}
