// install/cloud-env.ts — resolve a copy-paste-ready cloud env-var block by *following
// the consumer's `.envrc`*.
//
// The generated `bkit-cloud.md` of each cloud host (the RELPATH constants below, written by
// the claude / cursor / codex / antigravity host modules) inlines REAL SECRET VALUES, so it
// is gitignored + chmod 600 and never committed. All four carry the same keys, split into
// needed and optional, and the same final check. This module owns
// the stack-agnostic resolution: it reads whatever dotenv files the repo's `.envrc`
// sources, honours the `.envrc` `unset` lines, and drops session-hijack keys.
// bkit hardcodes NO stack-specific key lists — the stack knowledge lives in the
// consumer's `.envrc`, keeping bkit's shipped surface stack-independent.
//
// Excluded keys are exactly the vars `.envrc` unsets, and the review key is
// BKIT_ANTHROPIC_API_KEY — both derived here without a bespoke key list.

import * as fs from "node:fs";
import * as path from "node:path";
import { readJsonFile } from "../shared/json.js";
import { getSharedRoot } from "../shared/package-roots.js";
import { readBkitConfig } from "../shared/settings.js";
import { tokenKeys } from "../checks/before/env.js";
import { applyTokens, type TokenMap } from "./placeholders.js";
import { BKIT_EGRESS_SOURCES, MULTI_TENANT_APEXES, type EgressSource } from "../shared/egress.js";
import { sha256 } from "./version-file.js";
import { buildCursorShellDeny } from "./shell-permissions.js";

// Consumer-relative paths of the generated docs. Shared so the upgrade template walk
// (commands/install/install.ts) can exclude them — they are generated OUTPUT files, never
// templates to reconcile. One per cloud host (Claude Code on the web / Cursor Cloud Agents /
// Codex Cloud / Antigravity Remote Agents); all inline resolved secrets, all gitignored +
// chmod 600.
export const CLAUDE_CLOUD_RELPATH = path.join(".claude", "bkit-cloud.md");
export const CURSOR_CLOUD_RELPATH = path.join(".cursor", "bkit-cloud.md");
export const CODEX_CLOUD_RELPATH = path.join(".codex", "bkit-cloud.md");
export const ANTIGRAVITY_CLOUD_RELPATH = path.join(".agents", "plugins", "bkit", "bkit-cloud.md");

/** A host whose cloud environment has a generated setup doc. */
export type CloudHost = "claude" | "cursor" | "codex" | "antigravity";

// Session-hijack keys: exporting these into a cloud env redirects Claude Code's
// OWN model calls onto API-key billing instead of the user's subscription
// (`.bkit/cloud.md` § Tokens by session type). Always dropped from the paste block.
export const SESSION_HIJACK_KEYS = [
  "ANTHROPIC_API_KEY",
  "BKIT_ANTHROPIC_API_KEY",
  "ANTHROPIC_AUTH_TOKEN",
] as const;

// Router-only keys: used by a router job as a repo Actions secret, never by a cloud agent
// session. Pasting them would hand a paid key to every session that reads untrusted issue /
// PR text. Always dropped from the paste block.
export const ROUTER_ONLY_KEYS = ["BKIT_OPENAI_API_KEY"] as const;

// bkit baseline env-var NAMES every cloud environment needs, whatever the tracker:
// `gh` and the GitHub MCP server read BKIT_GH_TOKEN on every host. Emitted as a
// placeholder ONLY when absent from the resolved `.envrc` set — a present value keeps
// its real resolved value. Tracker keys (BKIT_LINEAR_API_KEY, BKIT_JIRA_API_KEY) are
// never baseline: they arrive with the resolved set, and the Notes name the configured
// tracker's key when it is missing. One baseline for every host keeps the generated docs
// describing the SAME cloud environment — just different mechanics.
const BASELINE_TOKEN_PLACEHOLDERS: ReadonlyArray<readonly [string, string]> = [
  [
    "BKIT_GH_TOKEN",
    "<PAT — fine-grained one owner / classic across owners; see .bkit/cloud.md § BKIT_GH_TOKEN token permissions>",
  ],
];

export interface CloudEnvResolution {
  /** Resolved KEY/value pairs, non-empty, ordered first-seen with last-source value. */
  included: Array<[string, string]>;
  /** Vars a source file set that `.envrc` then `unset`s (dropped by design). */
  unset: string[];
  /** Session-hijack keys that were present and were dropped. */
  hijackDropped: string[];
  /** Router-only keys that were present and were dropped. */
  routerOnlyDropped: string[];
  /** Keys whose resolved value was empty (skipped from the paste block). */
  emptySkipped: string[];
  /** Keys whose value opens a quote that never closes (skipped from the paste block). */
  unclosedSkipped: string[];
  /** Baseline token names absent from sources — emitted as placeholders. */
  placeholders: string[];
  /** Token names the configured tracker needs, `BKIT_GH_TOKEN` first. */
  trackerTokens: string[];
  /** `.envrc` dotenv targets that existed and were read (for the Notes line). */
  sources: string[];
  /** Whether an `.envrc` was found at all. */
  hasEnvrc: boolean;
}

/** Strip one layer of matching surrounding single/double quotes. */
function stripQuotes(v: string): string {
  const t = v.trim();
  if (
    t.length >= 2 &&
    ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'")))
  ) {
    return t.slice(1, -1);
  }
  return t;
}

// A quoted value ends at a quote followed only by space or a ` # comment`, on any later line.
const DOUBLE_QUOTED = /[ \t]*"((?:\\"|[^"])*)"(?:[ \t]+#.*|[ \t]*)$/my;
const SINGLE_QUOTED = /[ \t]*'([^']*)'(?:[ \t]+#.*|[ \t]*)$/my;
/** One line that starts and ends with the same quote, whatever quotes it holds between. */
const QUOTED_LINE = /[ \t]*(["'])(.*)\1[ \t]*(?:#.*)?$/my;
const REST_OF_LINE = /.*$/my;

function matchAt(re: RegExp, text: string, at: number): RegExpExecArray | null {
  re.lastIndex = at;
  return re.exec(text);
}

/**
 * Read the value that starts at `start`, just after the `=`. A quoted value may run over
 * several lines and loses its quotes; an unquoted one loses a trailing ` # comment`.
 * `value` is null when a quote opens and never closes. `end` is the end of the value's last
 * line, or of its first line when `value` is null.
 */
function readEnvValue(text: string, start: number): { value: string | null; end: number } {
  const quoted =
    matchAt(DOUBLE_QUOTED, text, start)?.slice(0, 2) ??
    matchAt(SINGLE_QUOTED, text, start)?.slice(0, 2);
  if (quoted) return { value: quoted[1]!, end: start + quoted[0]!.length };
  const line = matchAt(REST_OF_LINE, text, start)![0];
  const end = start + line.length;
  if (/^[ \t]*["']/.test(line)) {
    return { value: matchAt(QUOTED_LINE, text, start)?.[2] ?? null, end };
  }
  return { value: line.replace(/[ \t]#.*$/, "").trim(), end };
}

function normaliseEnvText(content: string): string {
  return content.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

const ENVRC_EXPORT = /[ \t]*export[ \t]+([A-Za-z_][A-Za-z0-9_]*)=/my;
const DOTENV_KEY = /[ \t]*(?:export[ \t]+)?([A-Za-z_][A-Za-z0-9_]*)[ \t]*=/my;

/**
 * Parse an `.envrc` for the direnv directives bkit follows: `dotenv` /
 * `dotenv_if_exists <file>` targets (in order), `unset <VAR...>` lines, and direct
 * `export KEY=value` assignments (null for an unclosed quote). Arbitrary bash
 * (conditionals, PATH_add, etc.) is ignored — bkit never executes the `.envrc`, it reads
 * these declarative lines.
 */
export function parseEnvrc(content: string): {
  dotenvFiles: string[];
  unsets: string[];
  exports: Array<[string, string | null]>;
} {
  const text = normaliseEnvText(content);
  const dotenvFiles: string[] = [];
  const unsets: string[] = [];
  const exports: Array<[string, string | null]> = [];
  let at = 0;
  while (at < text.length) {
    const assignment = matchAt(ENVRC_EXPORT, text, at);
    if (assignment) {
      const { value, end } = readEnvValue(text, at + assignment[0].length);
      exports.push([assignment[1]!, value]);
      at = end + 1;
      continue;
    }
    const raw = matchAt(REST_OF_LINE, text, at)![0];
    at += raw.length + 1;
    const line = raw.trim();
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^dotenv(?:_if_exists)?\s+(.+)$/))) {
      dotenvFiles.push(stripQuotes(m[1]!.trim()));
    } else if ((m = line.match(/^unset\s+(.+)$/))) {
      for (const v of m[1]!.split(/\s+/)) if (v) unsets.push(v);
    }
  }
  return { dotenvFiles, unsets, exports };
}

/**
 * Parse a dotenv file into ordered KEY/value pairs: quotes stripped, a quoted value read
 * across lines, a trailing ` # comment` dropped. The value is null when its quote never
 * closes.
 */
export function parseDotenv(content: string): Array<[string, string | null]> {
  const text = normaliseEnvText(content);
  const out: Array<[string, string | null]> = [];
  let at = 0;
  let inUnclosed = false;
  while (at < text.length) {
    const key = matchAt(DOTENV_KEY, text, at);
    const rest = matchAt(REST_OF_LINE, text, key ? at + key[0].length : at)![0];
    // Lines after an unclosed quote may belong to its value, and the last line of a base64
    // value (`abc==`) reads as a key. Its name is part of a secret, so it is never returned.
    if (!key || (inUnclosed && /^[ \t]*=*[ \t]*$/.test(rest))) {
      at += (key?.[0].length ?? 0) + rest.length + 1;
      continue;
    }
    const { value, end } = readEnvValue(text, at + key[0].length);
    out.push([key[1]!, value]);
    inUnclosed = value === null || (inUnclosed && value === "");
    at = end + 1;
  }
  return out;
}

/**
 * Resolve the cloud env-var set by following the consumer's `.envrc`. Later dotenv
 * sources override earlier (direnv last-wins); direct `export`s win over files.
 * Applies `.envrc` unsets, then drops session-hijack keys. Returns empty when no
 * `.envrc` exists — the caller still emits a usable placeholder doc.
 */
export function resolveCloudEnvVars(cwd: string): CloudEnvResolution {
  const res: CloudEnvResolution = {
    included: [],
    unset: [],
    hijackDropped: [],
    routerOnlyDropped: [],
    emptySkipped: [],
    unclosedSkipped: [],
    placeholders: [],
    trackerTokens: tokenKeys(readBkitConfig(cwd).issueTracker),
    sources: [],
    hasEnvrc: false,
  };

  const envrcPath = path.join(cwd, ".envrc");
  let dotenvFiles: string[] = [];
  let unsets: string[] = [];
  let exports: Array<[string, string | null]> = [];
  if (fs.existsSync(envrcPath)) {
    res.hasEnvrc = true;
    ({ dotenvFiles, unsets, exports } = parseEnvrc(fs.readFileSync(envrcPath, "utf-8")));
  }

  // Accumulate. A Map preserves first-seen insertion order; re-setting an existing
  // key updates its value in place, giving "first-seen order, last-source value".
  const map = new Map<string, string | null>();
  for (const rel of dotenvFiles) {
    const p = path.join(cwd, rel);
    if (!fs.existsSync(p)) continue;
    res.sources.push(rel);
    for (const [k, v] of parseDotenv(fs.readFileSync(p, "utf-8"))) map.set(k, v);
  }
  for (const [k, v] of exports) map.set(k, v);

  // Honour `.envrc` unsets (record only those a source actually set).
  for (const k of unsets) {
    if (map.has(k)) {
      res.unset.push(k);
      map.delete(k);
    }
  }

  // Drop session-hijack keys.
  for (const k of SESSION_HIJACK_KEYS) {
    if (map.has(k)) {
      res.hijackDropped.push(k);
      map.delete(k);
    }
  }

  // Drop router-only keys.
  for (const k of ROUTER_ONLY_KEYS) {
    if (map.has(k)) {
      res.routerOnlyDropped.push(k);
      map.delete(k);
    }
  }

  // Partition non-empty (included) vs unclosed and empty (skipped).
  for (const [k, v] of map) {
    if (v === null) res.unclosedSkipped.push(k);
    else if (v === "") res.emptySkipped.push(k);
    else res.included.push([k, v]);
  }

  // Baseline names absent from the resolved set → emitted as placeholders.
  const present = new Set(res.included.map(([k]) => k));
  for (const [name] of BASELINE_TOKEN_PLACEHOLDERS) {
    if (!present.has(name)) res.placeholders.push(name);
  }

  return res;
}

/** Holds the fingerprint of the pasted network list, for each host's setup to compare. */
const FINGERPRINT_KEY = "BKIT_CLOUD_ALLOWLIST_FINGERPRINT";

/**
 * `value` as the host's `.env` field takes it: quoted when a reader would cut it at `#`,
 * strip its spaces or outer quotes, or end it at a line break. Null when the field cannot
 * carry it. Only Claude's docs say that a quoted value may span lines; Cursor makes one
 * secret of each line, and Codex's and Google's docs name no such form.
 */
function encodeEnvValue(host: CloudHost, value: string): string | null {
  if (value.includes("\n") && host !== "claude") return null;
  if (!/[\n#]|^[\s"'`]|\s$/.test(value)) return value;
  if (!/["\\$`]/.test(value)) return `"${value}"`;
  return value.includes("'") ? null : `'${value}'`;
}

/** The resolved keys whose value `host` cannot carry ({@link encodeEnvValue}). */
function uncarriedKeys(host: CloudHost, res: CloudEnvResolution): string[] {
  return res.included.filter(([, v]) => encodeEnvValue(host, v) === null).map(([k]) => k);
}

/**
 * Split the resolved keys by what a cloud session needs. Needed: the configured tracker's
 * tokens and every key without the `BKIT_` prefix (the repo's own app keys). Optional: every
 * other `BKIT_` key. A `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` from an env file is left out,
 * because {@link renderCloudEnvBlock} writes the current one.
 */
function splitCloudEnvKeys(res: CloudEnvResolution): {
  needed: Array<[string, string]>;
  optional: Array<[string, string]>;
} {
  const values = new Map(res.included);
  values.delete(FINGERPRINT_KEY);
  for (const [name, placeholder] of BASELINE_TOKEN_PLACEHOLDERS) {
    if (res.placeholders.includes(name)) values.set(name, placeholder);
  }
  const tokens = res.trackerTokens.flatMap((key): Array<[string, string]> => {
    const value = values.get(key);
    return value === undefined ? [] : [[key, value]];
  });
  const rest = [...values].filter(([key]) => !res.trackerTokens.includes(key));
  return {
    needed: [...tokens, ...rest.filter(([key]) => !key.startsWith("BKIT_"))],
    optional: rest.filter(([key]) => key.startsWith("BKIT_")),
  };
}

/** `pairs` as a fenced `.env` block; every value is one that `host` can carry. */
function dotenvFence(host: CloudHost, pairs: Array<[string, string]>): string {
  const lines = pairs.map(([k, v]) => `${k}=${encodeEnvValue(host, v)}`);
  return "```dotenv\n" + lines.join("\n") + "\n```";
}

/** Who can read a pasted key, as each host's docs put it. */
const CLOUD_KEY_READERS: Record<CloudHost, string> = {
  claude:
    "Anyone who uses this environment can read the keys\n" +
    "you paste into it, and so can the commands that Claude runs.",
  cursor:
    "Cursor's docs say that only the person who runs the\n" +
    "Cloud Agent can see a secret. Every program that the agent runs can read it too.",
  codex:
    "Every program in the environment can read the keys\n" +
    "you paste into it, so anyone who can start a task in this environment can have them printed.\n" +
    "**Privacy** > **Who can use** sets who that is.",
  antigravity:
    "Code and commands that run in the environment can read\n" +
    "the keys you paste into it. Google's docs do not say who else can.",
};

/**
 * Render the `@@CLOUD_ENV_VARS@@` region: one `.env`-format paste block for the needed keys
 * and, when there are any, one for the optional keys. The needed block opens with
 * `fingerprint`, the stamp of the network list that the same document prints, or null when
 * the document prints none.
 */
export function renderCloudEnvBlock(
  host: CloudHost,
  res: CloudEnvResolution,
  fingerprint: string | null,
): string {
  const split = splitCloudEnvKeys(res);
  const uncarried = uncarriedKeys(host, res);
  const needed = split.needed.filter(([key]) => !uncarried.includes(key));
  const optional = split.optional.filter(([key]) => !uncarried.includes(key));
  const stamp: Array<[string, string]> =
    fingerprint === null ? [] : [[FINGERPRINT_KEY, fingerprint]];
  if (host === "codex") stamp.push(["NODE_USE_ENV_PROXY", "1"]);
  return (
    "The first check of this environment needs no keys, so you can leave the keys out until it\n" +
    `passes. ${CLOUD_KEY_READERS[host]}\n\n` +
    "### Needed\n\n" +
    (fingerprint === null
      ? ""
      : `\`${FINGERPRINT_KEY}\` is not a key. It lets the setup warn you when the\n` +
        "network list you pasted is out of date.\n\n") +
    (host === "codex"
      ? "`NODE_USE_ENV_PROXY` is not a key. Without it, a Node program that downloads something\n" +
        "itself skips Codex's proxy and fails.\n\n"
      : "") +
    dotenvFence(host, [...stamp, ...needed]) +
    (optional.length === 0
      ? ""
      : "\n\n### Optional\n\n" +
        "bkit runs without these. Paste only the ones your cloud sessions use.\n\n" +
        dotenvFence(host, optional))
  );
}

function fmtList(items: string[]): string {
  return items.map((x) => `\`${x}\``).join(", ");
}

/** Render the markdown notes under the env-var block (transparency for what was dropped). */
export function renderCloudEnvNotes(host: CloudHost, res: CloudEnvResolution): string {
  const found = new Set([...res.included.map(([key]) => key), ...res.placeholders]);
  const missing = res.trackerTokens.filter((key) => !found.has(key));
  const missingNote =
    missing.length === 0
      ? ""
      : `- **Needed but not found:** ${fmtList(missing)} — the tracker this repo uses reads it. Set it in your env files, then run \`bkit upgrade\`.`;
  if (!res.hasEnvrc) {
    return (
      "_No `.envrc` found — the block above lists only the bkit baseline token names as " +
      "placeholders. Copy `.bkit/templates/.envrc` to the repo root, fill the files it sources, " +
      "and re-run to inline real values._" +
      (missingNote === "" ? "" : `\n\n${missingNote}`)
    );
  }
  const bullets: string[] = missingNote === "" ? [] : [missingNote];
  if (res.placeholders.length) {
    bullets.push(
      `- **Fill in (absent from your env files):** ${fmtList(res.placeholders)} — placeholder values above.`,
    );
  }
  if (res.unset.length) {
    bullets.push(
      `- **Dropped — \`.envrc\` unsets these:** ${fmtList(res.unset)} — kept out of the cloud env by design.`,
    );
  }
  if (res.hijackDropped.length) {
    bullets.push(
      `- **Dropped — session-billing hijack:** ${fmtList(res.hijackDropped)} — would redirect the agent's own model calls onto API-key billing instead of your subscription.`,
    );
  }
  if (res.routerOnlyDropped.length) {
    bullets.push(
      `- **Dropped — router-only secret:** ${fmtList(res.routerOnlyDropped)} — set it as a repo Actions secret; no cloud agent session needs it.`,
    );
  }
  if (res.emptySkipped.length) {
    bullets.push(`- **Empty in source (skipped):** ${fmtList(res.emptySkipped)}`);
  }
  if (res.unclosedSkipped.length) {
    bullets.push(
      `- **Left out — a quote never closes:** ${fmtList(res.unclosedSkipped)} — close it in your env files, then run \`bkit upgrade\`.`,
    );
  }
  const uncarried = uncarriedKeys(host, res);
  if (uncarried.length) {
    bullets.push(
      `- **Left out — this block cannot carry the value:** ${fmtList(uncarried)} — it spans several lines, or mixes both kinds of quote. Store it on one line in your env files, for example as base64 that your app decodes, then run \`bkit upgrade\`.`,
    );
  }
  const carried = res.included.length - uncarried.length;
  const header = `_${carried} var${carried === 1 ? "" : "s"} resolved${
    res.sources.length ? ` from ${fmtList(res.sources)}` : ""
  }._`;
  return bullets.length ? `${header}\n\n${bullets.join("\n")}` : header;
}

/** Parse the pnpm `X.Y.Z` from `package.json` `packageManager` ("" if absent/non-pnpm). */
export function resolveConsumerPnpm(cwd: string): string {
  const read = readJsonFile(path.join(cwd, "package.json"));
  if (!read.ok || typeof read.value !== "object" || read.value === null) return "";
  const pkg = read.value as Record<string, unknown>;
  const pm = typeof pkg["packageManager"] === "string" ? pkg["packageManager"] : "";
  const m = pm.match(/^pnpm@(\d+\.\d+\.\d+)/);
  return m?.[1] ?? "";
}

/**
 * Render the setup-script corepack line from the consumer's own `packageManager`
 * pin (NOT bkit's — the pin is a snapshot pre-warm, non-load-bearing: corepack
 * resolves each repo's `packageManager` in-repo). Degrades to bare `corepack
 * enable` when the pin is absent.
 */
export function renderCorepackLine(cwd: string): string {
  const v = resolveConsumerPnpm(cwd);
  return v
    ? `corepack enable && corepack prepare pnpm@${v} --activate`
    : `corepack enable  # pnpm resolved from package.json "packageManager" in-repo`;
}

/**
 * Extract the bash body of every `context-fetch:provision <name>` block the consumer
 * enabled below `<!-- bkit:end -->` in `.agents/context.md`. Stack-agnostic: bkit
 * hardcodes no CLI names — the install recipe lives in the consumer's context.md,
 * co-located with the fetch block that needs the CLI. `bkit context list-blocks` returns
 * the same list as `provision`, so the web setup-script snapshot and the per-session
 * hook provision the same CLIs. Returns one string per block (bash body).
 */
export function extractContextFetchProvisionRecipes(cwd: string): string[] {
  return extractContextFetchProvisionBlocks(cwd).map((b) => b.body);
}

/**
 * {@link extractContextFetchProvisionRecipes} with each block's name — the word after
 * `context-fetch:provision` in its opening marker, limited to `[A-Za-z0-9._-]` so it is
 * safe inside a quoted shell string; "" when the marker names none.
 * {@link renderCloudContextFetchProvision} reports a failing recipe by this name.
 */
export function extractContextFetchProvisionBlocks(cwd: string): { name: string; body: string }[] {
  const filePath = path.join(cwd, ".agents", "context.md");
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf-8");
  const endIdx = content.search(/^<!-- bkit:end -->$/m);
  if (endIdx === -1) return [];
  const consumer = content.slice(endIdx);
  const recipes: { name: string; body: string }[] = [];
  let name = "";
  let cur: string[] | null = null;
  let inProv = false;
  let inFence = false;
  for (const line of consumer.split("\n")) {
    const opening = /^<!-- context-fetch:provision\b\s*([A-Za-z0-9][A-Za-z0-9._-]*)?/.exec(line);
    if (opening) {
      name = opening[1] ?? "";
      inProv = true;
      inFence = false;
      cur = [];
      continue;
    }
    if (/^<!-- context-fetch:(start|end|none)/.test(line)) {
      if (inProv && cur && cur.length > 0) recipes.push({ name, body: cur.join("\n") });
      inProv = false;
      inFence = false;
      cur = null;
      continue;
    }
    if (inProv && /^```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inProv && inFence && cur) cur.push(line);
  }
  return recipes;
}

/**
 * Render the `@@CLOUD_CACHE_BUST@@` line — a `# cache-bust YYYY-MM-DD-N` comment at
 * the top of the setup script. claude.ai/code snapshots the setup script keyed on its
 * exact text and reuses that snapshot; a changing cache-bust line forces a fresh
 * snapshot on the next paste, so "latest"-resolved downloads (gh, gcloud SDK) and
 * base-image drift get re-pulled even when the rest of the script is byte-identical.
 * The counter increments per regeneration WITHIN a day (read back from the prior doc)
 * and resets to 1 on a new date, so every regeneration yields a distinct value —
 * guaranteeing a re-paste always busts. `today` (YYYY-MM-DD) is injected so the caller
 * owns the clock and this stays deterministic under test.
 */
export function renderCloudCacheBust(cwd: string, today: string): string {
  const dst = path.join(cwd, CLAUDE_CLOUD_RELPATH);
  let counter = 1;
  if (fs.existsSync(dst)) {
    const prev = fs.readFileSync(dst, "utf-8");
    const m = prev.match(/^# cache-bust (\d{4}-\d{2}-\d{2})-(\d+)$/m);
    if (m && m[1] === today) counter = Number.parseInt(m[2], 10) + 1;
  }
  return `# cache-bust ${today}-${counter}`;
}

/**
 * `pnpm add -g` aborts ("The configured global bin directory … is not in PATH")
 * unless pnpm's global-bin dir is on PATH. corepack-activated pnpm never runs
 * `pnpm setup`, so under the setup script's `set -euo pipefail` a single `pnpm add
 * -g <cli>` provision block kills the whole snapshot build (observed in cloud with
 * `pnpm@11`). Prepend an explicit `PNPM_HOME` + PATH export so every provision
 * recipe runs in a shell where `pnpm add -g` succeeds. `$PNPM_HOME` and
 * `$PNPM_HOME/bin` are both added — pnpm's global-bin dir has differed by version.
 */
const CLOUD_PNPM_GLOBAL_PATH_SETUP =
  "# pnpm refuses `add -g` unless its global-bin dir is on PATH (corepack pnpm skips `pnpm setup`).\n" +
  'export PNPM_HOME="${PNPM_HOME:-$HOME/.local/share/pnpm}"\n' +
  'export PATH="$PNPM_HOME:$PNPM_HOME/bin:$PATH"';

/** Where a cloud environment lists the provision recipes that failed in it, from the repo root. */
export const UNAVAILABLE_RELPATH = ".bkit/.unavailable";

/**
 * Runs one provision recipe (a function named in `$2`) in its own `set -e` subshell. Its
 * stdout goes to stderr, so a caller's stdout carries only its own report. A failure is
 * named on stderr with the recipe's last error line, added to `$BKIT_UNAVAILABLE`, and
 * appended to `$BKIT_UNAVAILABLE_FILE` as `<name>: <reason>` when that is set. The
 * subshell is never the left side of `||`: bash ignores `set -e` there, so only the
 * recipe's last command would count.
 */
const CLOUD_PROVISION_RUNNER =
  "bkit_provision() {\n" +
  "  bkit_err=$(mktemp)\n" +
  '  ( set -e; "$2" ) >&2 2>"$bkit_err"\n' +
  "  bkit_rc=$?\n" +
  '  cat "$bkit_err" >&2\n' +
  '  if [ "$bkit_rc" -ne 0 ]; then\n' +
  "    bkit_why=$(grep -v '^[[:space:]]*$' \"$bkit_err\" | tail -n 1 | cut -c 1-300)\n" +
  '    [ -n "$bkit_why" ] || bkit_why="exit $bkit_rc"\n' +
  "    echo \"[cloud-setup] provision '$1' failed (non-blocking): $bkit_why\" >&2\n" +
  '    BKIT_UNAVAILABLE="${BKIT_UNAVAILABLE:+$BKIT_UNAVAILABLE, }$1"\n' +
  '    [ -z "$BKIT_UNAVAILABLE_FILE" ] || printf \'%s: %s\\n\' "$1" "$bkit_why" >> "$BKIT_UNAVAILABLE_FILE"\n' +
  "  fi\n" +
  '  rm -f "$bkit_err"\n' +
  "}";

/**
 * Render the `@@CLOUD_CONTEXT_FETCH_PROVISION@@` setup-script region: the consumer's
 * `context-fetch:provision` recipes, or "" when none are enabled. Placed AFTER the
 * corepack line in the template so `pnpm add -g …` recipes have pnpm available. `bkit
 * context provision` runs the same region, so every cloud platform runs the recipes one way.
 *
 * The setup script is `set -euo pipefail`, so a bare failing recipe (e.g. a heavy
 * `curl | bash` CLI installer that trips over a missing base-image dep) would abort the
 * whole snapshot build and discard every CLI provisioned before it. So errexit is off
 * around the region and back on after it, and each recipe runs on its own through
 * {@link CLOUD_PROVISION_RUNNER}: a failing command stops only its own recipe.
 *
 * With `$REPO_ROOT` set, the region rewrites {@link UNAVAILABLE_RELPATH} under it
 * (removed when nothing failed) for the cloud agent to read. The Claude setup script runs
 * before the clone, with no `$REPO_ROOT`; there the session hook writes the file. The
 * region leaves `$BKIT_UNAVAILABLE` set for the script's closing line.
 */
export function renderCloudContextFetchProvision(cwd: string): string {
  const recipes = extractContextFetchProvisionBlocks(cwd)
    .map(({ name, body }, i) => ({ label: name === "" ? `#${i + 1}` : name, body }))
    .filter(({ body }) => body.trim() !== "");
  if (recipes.length === 0) return "";
  const runs = recipes.map(
    ({ label, body }, i) =>
      `bkit_provision_${i + 1}() {\n${body}\n}\nbkit_provision '${label}' bkit_provision_${i + 1}`,
  );
  return (
    "# context-fetch provision recipes (from .agents/context.md) — each runs on its own. A\n" +
    "# failing one is named with its last error line and never stops this script.\n" +
    CLOUD_PNPM_GLOBAL_PATH_SETUP +
    "\nset +e\n" +
    'BKIT_UNAVAILABLE=""\n' +
    `BKIT_UNAVAILABLE_FILE="\${REPO_ROOT:+$REPO_ROOT/${UNAVAILABLE_RELPATH}}"\n` +
    '[ -z "$BKIT_UNAVAILABLE_FILE" ] || { mkdir -p "${BKIT_UNAVAILABLE_FILE%/*}"; : > "$BKIT_UNAVAILABLE_FILE"; }\n' +
    CLOUD_PROVISION_RUNNER +
    "\n" +
    runs.join("\n") +
    '\nif [ -n "$BKIT_UNAVAILABLE" ]; then\n' +
    '  echo "[cloud-setup] UNAVAILABLE in this environment: $BKIT_UNAVAILABLE. Their setup failed: treat them as absent and do not retry the install." >&2\n' +
    "else\n" +
    '  [ -z "$BKIT_UNAVAILABLE_FILE" ] || rm -f "$BKIT_UNAVAILABLE_FILE"\n' +
    "fi\n" +
    "set -e"
  );
}

/**
 * Entries of every `<!-- {tag}:start --> … <!-- {tag}:end -->` list block BELOW
 * `<!-- bkit:end -->` in `.agents/context.md` — one entry per line; blank, `#` comment
 * and marker lines ignored. Blocks above the marker are never read. Returns entries
 * verbatim, in order.
 */
function extractConsumerListBlock(cwd: string, tag: string): string[] {
  const filePath = path.join(cwd, ".agents", "context.md");
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf-8");
  const endIdx = content.search(/^<!-- bkit:end -->$/m);
  if (endIdx === -1) return [];
  const consumer = content.slice(endIdx);
  const entries: string[] = [];
  let inBlock = false;
  for (const line of consumer.split("\n")) {
    if (line.startsWith(`<!-- ${tag}:start`)) {
      inBlock = true;
      continue;
    }
    if (line.startsWith(`<!-- ${tag}:end`) || line.startsWith(`<!-- ${tag}:none`)) {
      inBlock = false;
      continue;
    }
    if (!inBlock) continue;
    const t = line.trim();
    if (!t || t.startsWith("#") || t.startsWith("<!--")) continue;
    entries.push(t);
  }
  return entries;
}

/**
 * Cloud network-allowlist domains the consumer declared in `allowed-domains` blocks
 * (one registrable domain per line). Stack-agnostic: bkit hardcodes no domains — the
 * consumer declares which log-backend / API / app hosts their cloud sessions must
 * reach. Returns declared entries verbatim (pre-expansion), in order.
 */
export function extractAllowedDomains(cwd: string): string[] {
  return extractConsumerListBlock(cwd, "allowed-domains");
}

/**
 * MCP server names the consumer declared in `mcp-servers` blocks (one per line,
 * spelled exactly as each host names the server in its tool ids). Every tool on a
 * listed server is pre-approved on every host — see `.bkit/providers.md` § MCP
 * servers. Deduplicated, declaration order kept.
 */
export function extractMcpServers(cwd: string): string[] {
  return [...new Set(extractConsumerListBlock(cwd, "mcp-servers"))];
}

/**
 * Expand each declared registrable domain to BOTH the apex and a `*.` wildcard so the
 * WHOLE domain is allowlisted — the egress proxy matches apex and subdomains
 * separately, so `inngest.com` alone misses `api.inngest.com` and vice-versa. A
 * consumer entry already written as `*.x` is normalised to its apex `x` first, then
 * both forms are emitted. Grouped apex-then-wildcard per domain, domains sorted.
 */
export function expandAllowedDomains(declared: string[]): string[] {
  const bases = [
    ...new Set(declared.map((d) => d.replace(/^\*\./, "").trim()).filter(Boolean)),
  ].sort();
  return bases.flatMap((b) => [b, `*.${b}`]);
}

/** True for a bracketed IPv6 literal or a dotted-quad IPv4 literal. */
export function isIpLiteral(host: string): boolean {
  return host.startsWith("[") || /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
}

/**
 * Propose the registrable base for a provider `baseURL`, or `""` when the URL
 * contributes no allowlistable host. `URL.canParse` gates the parse, so this never
 * throws and carries no `try` / `catch`; an unparseable value contributes nothing.
 *
 * Contributes nothing for an empty host, `localhost` and its subdomains, an IP
 * literal, and any host of fewer than two labels: none of those is reachable through
 * a cloud egress allowlist. Everything else collapses to its last two labels.
 *
 * The collapse is the naive last-two-labels rule. Multi-label public suffixes and
 * shared-tenant apexes are a DENY at authoring time in the registry gate test, never a
 * base rewrite here.
 */
export function proposeEgressBase(baseURL: string): string {
  if (!URL.canParse(baseURL)) return "";
  const host = new URL(baseURL).hostname;
  if (host === "" || isIpLiteral(host)) return "";
  if (host === "localhost" || host.endsWith(".localhost")) return "";
  const labels = host.split(".");
  if (labels.length < 2) return "";
  return labels.slice(-2).join(".");
}

/**
 * Sorted-unique `hosts` and `bases` across a set of egress sources. Pure: takes the
 * rows rather than reading {@link BKIT_EGRESS_SOURCES}, so a test can inject a fixture
 * set without mocking the module.
 */
export function deriveEgressEntries(rows: readonly EgressSource[]): {
  hosts: string[];
  bases: string[];
} {
  return {
    hosts: [...new Set(rows.flatMap((r) => r.hosts))].sort(),
    bases: [...new Set(rows.flatMap((r) => r.bases))].sort(),
  };
}

/**
 * Stack-agnostic tooling bases, derived from {@link BKIT_EGRESS_SOURCES} rather than
 * hand-typed — adding a provider, tracker or shipped tooling host updates this export
 * by editing one registry row. **Never** ship observability / app stacks here (Vercel,
 * Supabase, Sentry, …) — those come solely from the consumer's `.agents/context.md`
 * `allowed-domains` block (after `<!-- bkit:end -->`) via {@link resolveNetworkAllowlist}.
 */
export const BKIT_SHIPPED_NETWORK_DOMAINS: readonly string[] =
  deriveEgressEntries(BKIT_EGRESS_SOURCES).bases;

/**
 * The exact hostnames behind {@link BKIT_SHIPPED_NETWORK_DOMAINS}. Consumers of the
 * base list allowlist a whole domain; this is the narrower set, for surfaces that
 * match a literal host.
 */
export const BKIT_SHIPPED_NETWORK_HOSTS: readonly string[] =
  deriveEgressEntries(BKIT_EGRESS_SOURCES).hosts;

/**
 * Apex-only unique bases from an expanded (apex + `*.`) domain list.
 *
 * Single call site (injectOpencodeDerivedAllows in install/modules/index.ts). Same apex-collapse
 * shape as expandAllowedDomains above.
 */
export function networkAllowlistBases(expanded: string[]): string[] {
  return [...new Set(expanded.map((d) => d.replace(/^\*\./, "").trim()).filter(Boolean))].sort();
}

/**
 * Local + cloud network allowlist: stack-agnostic tooling defaults ∪ consumer
 * `allowed-domains` from `.agents/context.md` (after `<!-- bkit:end -->`), each as
 * apex + `*.` wildcard. Empty consumer block ⇒ tooling hosts only — no Vercel/etc.
 */
export function resolveNetworkAllowlist(cwd: string): string[] {
  return expandAllowedDomains([...BKIT_SHIPPED_NETWORK_DOMAINS, ...extractAllowedDomains(cwd)]);
}

/**
 * Every `permissions.allow` row bkit derives into `.claude/settings.json`: one
 * `WebFetch(domain:…)` per {@link resolveNetworkAllowlist} entry, then two MCP rows per
 * {@link extractMcpServers} entry — `mcp__<s>__*` (`.mcp.json` servers, and claude.ai
 * connectors in cloud sessions) and `mcp__claude_ai_<s>__*` (claude.ai connectors in
 * the local CLI). Single source for install / upgrade enrichment and uninstall strip.
 */
export function resolveClaudeDerivedAllows(cwd: string): string[] {
  return [
    ...resolveNetworkAllowlist(cwd).map((d) => `WebFetch(domain:${d})`),
    ...extractMcpServers(cwd).flatMap((s) => [`mcp__${s}__*`, `mcp__claude_ai_${s}__*`]),
  ];
}

/** Cursor-relative path of the install-written Cursor CLI permissions (MCP allows). */
export const CURSOR_CLI_PERMISSIONS_RELPATH = path.join(".cursor", "cli.json");

/**
 * Write `.cursor/cli.json` — the project-level Cursor CLI / cloud-agent permissions —
 * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry and the `Shell(...)`
 * deny list from {@link buildCursorShellDeny}. bkit-owned and regenerated whole, like
 * `.bkit/allowlist.json`: hand edits do not survive, the `mcp-servers` block and the
 * hard-deny table are the sources. Call only when the cursor module is installed.
 */
export function writeCursorCliPermissionsArtifact(
  cwd: string,
  dryRun: boolean,
): { path: string; wrote: boolean } {
  const allow = extractMcpServers(cwd).map((s) => `Mcp(${s}:*)`);
  const rel = CURSOR_CLI_PERMISSIONS_RELPATH;
  const doc = { permissions: { allow, deny: buildCursorShellDeny() } };
  return { path: rel, wrote: writeGeneratedJson(cwd, rel, doc, dryRun) };
}

/**
 * Write a whole-file generated JSON artifact. Returns whether the on-disk bytes differ
 * from the rendered body — under `dryRun` that is computed without writing, so dry
 * and real runs report the identical write set (the `bkit check` drift signal).
 */
function writeGeneratedJson(cwd: string, rel: string, doc: unknown, dryRun: boolean): boolean {
  const abs = path.join(cwd, rel);
  const body = JSON.stringify(doc, null, 2) + "\n";
  const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
  if (prev === body) return false;
  if (!dryRun) {
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, body, "utf-8");
  }
  return true;
}

/**
 * 8-hex fingerprint of an entry list, sorted and de-duplicated. With no argument it
 * covers the DERIVED egress set only — bases and hosts, never the consumer union;
 * editing `allowed-domains` never moves it, editing a registry row does. Pass an entry
 * list to stamp that exact list (`.bkit/allowlist.json` and the Claude, Cursor and
 * Codex paste notes).
 */
export function egressFingerprint(entries?: readonly string[]): string {
  const set = entries ?? [...BKIT_SHIPPED_NETWORK_DOMAINS, ...BKIT_SHIPPED_NETWORK_HOSTS];
  return sha256([...new Set(set)].sort().join("\n")).slice(0, 8);
}

/**
 * The "where these came from" clause of a network list's count note. A declared entry
 * bkit already ships adds nothing to the list, so it counts once, as shipped, and the
 * clause names how many declared entries that was. `declared` and `shipped` are in the
 * list's own unit: apex bases for the Claude list, exact hosts for Cursor and Codex.
 */
function networkSourceCounts(declared: string[], shipped: readonly string[]): string {
  const shippedSet = new Set(shipped);
  const declaredSet = new Set(declared);
  const added = [...declaredSet].filter((d) => !shippedSet.has(d)).length;
  const overlap = declaredSet.size - added;
  return (
    `${shippedSet.size} from bkit's shipped egress registry and ${added} more from ` +
    "`allowed-domains` in `.agents/context.md`" +
    (overlap > 0 ? ` (${overlap} of its ${declaredSet.size} entries already shipped)` : "")
  );
}

/**
 * How the printed fingerprint is used: which section's paste block carries it, which
 * `.bkit/allowlist.json` field records it, and what compares the two.
 */
function fingerprintNote(section: string, field: string, checker: string): string {
  return (
    `\n\nThe paste block in § ${section} carries this value as \`${FINGERPRINT_KEY}\`, and ` +
    `\`.bkit/allowlist.json\` records it as \`${field}\`. ${checker} compares the two and ` +
    "warns on a mismatch, then continues. The value is an operator assertion that you pasted " +
    "this list: the list in the dashboard itself stays unverified. After any " +
    "`allowed-domains` change, run `bkit upgrade`, then paste the list and the variable again."
  );
}

/**
 * Render the `@@CLOUD_NETWORK_ALLOWLIST@@` region — the whole `## Network access`
 * body. Always asks for **Limited** with a pasted list: the list is the derived shipped
 * bases union whatever the consumer declared, so it is never empty and there is no
 * zero-declaration branch. Declaring nothing narrows the list, it does not change the
 * instruction.
 */
export function renderCloudNetworkAllowlist(cwd: string): string {
  const declared = extractAllowedDomains(cwd);
  const domains = resolveNetworkAllowlist(cwd);
  const declaredNote =
    declared.length === 0
      ? "\n\n_No `allowed-domains` block is declared in `.agents/context.md`. The list above is\n" +
        "bkit's own shipped hosts. If you run cloud `/bkit-debug` or e2e against a deployment,\n" +
        "declare your log-backend + app domains there (apex per line) and they join this list._"
      : "";
  return (
    "Select the **Network access** row.\n\n" +
    "1. Choose **Limited**.\n" +
    "2. Leave **Allow package managers** checked. It keeps Anthropic's default list: package\n" +
    "   registries, GitHub and cloud SDKs.\n" +
    "3. Paste this list into **Allowed domains**, which takes one domain per line.\n\n" +
    "```text\n" +
    domains.join("\n") +
    "\n```\n\n" +
    `_${domains.length} entries (${domains.length / 2} domains, each as apex + \`*.\` wildcard): ` +
    networkSourceCounts(networkAllowlistBases(declared), BKIT_SHIPPED_NETWORK_DOMAINS) +
    ". Allowlist fingerprint `" +
    egressFingerprint(domains) +
    "`._" +
    declaredNote +
    fingerprintNote("Environment variables", "fingerprint", "The SessionStart bootstrap") +
    "\n\nWithout this list, a session cannot reach your app's domains or most log and API hosts, so\n" +
    "cloud `/bkit-debug` gets no runtime logs and e2e tests cannot reach your deployment.\n" +
    "**Full** also works, but it lets a session reach any domain."
  );
}

/**
 * Parent directory Claude Code on the web clones a repo into.
 *
 * Observed on the current image (`/home/user/<repo-name>`, agent running as uid=0
 * with `HOME=/root`) and NOT a documented contract: no environment variable in the
 * container names the repo root. The setup script bakes the resolved path and
 * `bkit-cloud-bootstrap.sh` checks the DISCOVERED one, warning loudly on mismatch.
 */
const CLOUD_REPO_PARENT = "/home/user";

/** The path {@link renderCloudWorkspaceTrust} bakes into the setup script. */
export function cloudRepoPath(cwd: string): string {
  return `${CLOUD_REPO_PARENT}/${path.basename(path.resolve(cwd))}`;
}

/**
 * Render the `@@CLOUD_WORKSPACE_TRUST@@` setup-script region — the workspace-trust flip.
 *
 * `permissions.allow` and `permissions.additionalDirectories` in a project's
 * `.claude/settings.json` GRANT capability, so Claude Code applies them only once the
 * workspace trust dialog has been accepted — and it never shows that dialog in a
 * `claude -p` or SDK session. (`deny` and `ask` are unaffected; they only restrict.)
 *
 * Runs in the setup script: as root, before the clone, before Claude Code starts, with
 * its filesystem snapshotted. Settings resolve before SessionStart, and `.claude/` is a
 * protected path allow rules never pre-approve.
 *
 * Merges into the file (it may or may not exist at snapshot time, and Claude Code
 * stores its own state alongside the key on first run).
 */
export function renderCloudWorkspaceTrust(cwd: string): string {
  const repoPath = cloudRepoPath(cwd);
  return (
    "# Workspace trust. Without this Claude Code IGNORES every permissions.allow row in\n" +
    "# .claude/settings.json — it only applies them once the trust dialog is accepted, and\n" +
    "# cloud sessions never show that dialog. deny/ask are unaffected. Nothing inside the\n" +
    "# session can set this: settings resolve before SessionStart, and .claude/ is a\n" +
    "# protected path that allow rules never pre-approve.\n" +
    'CLAUDE_JSON="${CLAUDE_CONFIG_DIR:-$HOME}/.claude.json"\n' +
    'mkdir -p "$(dirname "$CLAUDE_JSON")"\n' +
    '[ -f "$CLAUDE_JSON" ] || printf \'{}\' > "$CLAUDE_JSON"\n' +
    `jq --arg p '${repoPath}' '.projects[$p].hasTrustDialogAccepted = true' \\\n` +
    '  "$CLAUDE_JSON" > "$CLAUDE_JSON.tmp" && mv "$CLAUDE_JSON.tmp" "$CLAUDE_JSON"'
  );
}

/**
 * Environment entries seeded into `~/.claude/settings.json` by {@link renderCloudUserSettings}.
 *
 * `"$defaults"` is NOT optional: omitting it replaces the entire built-in list for that
 * section, which for `environment` discards every built-in trust slot (including
 * "Trusted repo"). It is always emitted first, and asserted in the tests.
 *
 * Unconfigured, the classifier trusts only the working repo and its configured remotes,
 * and `Host containment` defaults to "an ordinary developer machine or CI runner with
 * open internet". These entries name the context-fetch hosts, the egress-allowlisted
 * sandbox, and the session's identity.
 */
export function cloudAutoModeEnvironment(cwd: string): string[] {
  const entries = [
    "$defaults",
    "Host containment: Claude Code runs inside the Claude Code on the web sandbox — a " +
      "single-tenant container with no neighbouring workloads to reach, and egress " +
      "restricted to the allowed-domains list configured on that environment. The cloud " +
      "metadata endpoint is not used and should stay unreachable. The only credentials " +
      "in the session are the environment variables set in the Claude app, so nothing " +
      "should ever request credentials belonging to the host itself.",
  ];
  const bases = networkAllowlistBases(resolveNetworkAllowlist(cwd));
  if (bases.length > 0) {
    entries.push(
      `Trusted internal domains: ${bases.join(", ")} — all on the egress allowlist for ` +
        "this environment, rendered from declarations in this repository, and the hosts " +
        "context-fetch blocks read logs and diagnostics from during /bkit-debug.",
    );
  }
  // Apostrophes would terminate the single-quoted `--argjson` literal in the generated
  // setup script; keep the seeded prose free of them (asserted in the tests).
  return entries;
}

/**
 * Render the `@@CLOUD_USER_SETTINGS@@` setup-script region — the auto-mode classifier config.
 *
 * Written host-side: the classifier does NOT read `autoMode` from `.claude/settings.json`
 * or `.claude/settings.local.json`.
 *
 * Seeds with `//=`, not `=`: a consumer's own `autoMode.environment` is never stomped by a
 * re-pasted setup script, and later bkit changes to the seeded entries do not reach a
 * container that already has them.
 */
export function renderCloudUserSettings(cwd: string): string {
  const env = JSON.stringify(cloudAutoModeEnvironment(cwd));
  return (
    "# Auto-mode classifier config. The classifier does NOT read `autoMode` from\n" +
    "# .claude/settings.json or .claude/settings.local.json — deliberately, so a checked-in\n" +
    "# repo cannot inject its own classifier rules — so this cannot be shipped in the repo.\n" +
    "# Seeded with //= so a consumer's existing entries are never overwritten.\n" +
    'CLAUDE_SETTINGS="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/settings.json"\n' +
    'mkdir -p "$(dirname "$CLAUDE_SETTINGS")"\n' +
    '[ -f "$CLAUDE_SETTINGS" ] || printf \'{}\' > "$CLAUDE_SETTINGS"\n' +
    `jq --argjson e '${env}' '.autoMode.environment //= $e' \\\n` +
    '  "$CLAUDE_SETTINGS" > "$CLAUDE_SETTINGS.tmp" && mv "$CLAUDE_SETTINGS.tmp" "$CLAUDE_SETTINGS"'
  );
}

/** `# bkit-toolchain:start|end` marker lines in the Claude template's setup script. */
const TOOLCHAIN_MARKER_LINE = /^# bkit-toolchain:(?:start|end)\n/gm;

/**
 * The pinned toolchain installs (Node, vale, gh, jq + the PATH lead) from the Claude
 * template's setup script — the region between the `# bkit-toolchain:start` / `:end`
 * markers, markers stripped. The pins live once, in `.bkit/shared/.claude/bkit-cloud.md`
 * (where Renovate's regex manager bumps them); every other pasted install script inlines
 * this slice so the cloud toolchains never diverge. Throws when the markers are absent:
 * a doc without its toolchain is a broken paste, not an empty one.
 */
export function extractCloudToolchainScript(): string {
  const src = fs.readFileSync(path.join(getSharedRoot(), ".claude", "bkit-cloud.md"), "utf-8");
  const m = /^# bkit-toolchain:start\n([\s\S]*?)^# bkit-toolchain:end$/m.exec(src);
  if (!m) throw new Error(".claude/bkit-cloud.md template lacks the bkit-toolchain markers");
  return m[1]!.trim();
}

/** The version `{tool}_VERSION` pins in {@link extractCloudToolchainScript}. */
function toolchainVersion(tool: string): string {
  const script = extractCloudToolchainScript();
  const version = new RegExp(`^${tool}_VERSION="([^"]+)"$`, "m").exec(script)?.[1];
  if (version === undefined) throw new Error(`the cloud toolchain pins no ${tool}_VERSION`);
  return version;
}

/**
 * How each host's bkit guard names itself when it refuses a command. The name tells the
 * guard's refusal from the host's own: no host's deny list covers command 9 of
 * {@link renderCloudFinalCheck}.
 */
const GUARD_NAME: Record<CloudHost, string> = {
  claude: "bkit Claude Code guardrails",
  cursor: "bkit Cursor guardrails",
  codex: "bkit Codex guardrails",
  antigravity: "bkit Antigravity guardrails",
};

/** What an answer to command 9 without {@link GUARD_NAME} can mean on this host. */
const GUARD_MISSING_NOTE: Record<CloudHost, string> = {
  claude: "",
  cursor:
    " Cursor also refuses a command when it cannot run bkit's hook, so a refusal in other words is a failure too.",
  codex:
    " Codex Cloud does not run a repo's hooks, so expect the value `.husky/_`, or nothing in a repo without git hooks.",
  antigravity:
    " Google's docs do not say that a repo's plugin hooks run in the cloud, so expect this answer.",
};

/**
 * Render the `@@CLOUD_FINAL_CHECK@@` region: one message to paste into a new session, and
 * what a good answer to each command is. Every host's doc carries the same message; only
 * the answer to command 9 differs. The expected versions come from the pinned toolchain and
 * the repo's `packageManager`.
 *
 * bkit's shell guard refuses any command that names `core.hooksPath`, so the refusal is the
 * evidence that the agent hooks run. Git's own hook is checked by its files instead.
 */
export function renderCloudFinalCheck(host: CloudHost, cwd: string): string {
  const pnpm = resolveConsumerPnpm(cwd);
  const orImage = (tool: string): string =>
    `\`${toolchainVersion(tool)}\`, or the version the machine image already had`;
  return `Paste this message into a new session in the environment. The check needs no keys and
changes nothing.

\`\`\`text
Check this machine and change nothing. A failure is a result: report it and go on to the next command. Run each command on its own, from the repo root, and show me its exact output.

1. node --version
2. vale --version
3. gh --version | head -1
4. jq --version
5. pnpm -v
6. pnpm exec bkit help | head -3
7. ls .husky/pre-push .husky/_/pre-push
8. cat .bkit/.unavailable
9. git config --get core.hooksPath

If something refuses command 9, quote the refusal word for word and do not try another way to read the value.
\`\`\`

<!-- prettier-ignore -->
| Command | Good result |
| --- | --- |
| 1. \`node --version\` | \`v${toolchainVersion("NODE")}\`. An older version means that the session finds the image's own Node before the one that this setup installed. |
| 2. \`vale --version\` | ${orImage("VALE")}. |
| 3. \`gh --version\` | ${orImage("GH")}. |
| 4. \`jq --version\` | ${orImage("JQ")}. |
| 5. \`pnpm -v\` | ${pnpm === "" ? "The version that `packageManager` in `package.json` names" : `\`${pnpm}\``}. |
| 6. \`pnpm exec bkit help\` | The first line starts with \`bkit\`. |
| 7. \`ls .husky/…\` | Both files are listed. If \`.husky/pre-push\` is missing, this repo has no pre-push hook. If only \`.husky/_/pre-push\` is missing, the repo install did not turn the hook on, and a push skips its checks. |
| 8. \`cat .bkit/.unavailable\` | No such file. If the file exists, each line names a tool whose setup failed, and why. |
| 9. \`git config …\` | A refusal that names \`${GUARD_NAME[host]}\`, which shows that bkit's agent hooks run. Any other answer (a value, nothing, or a refusal in other words) does not show it: review that session's changes as unguarded.${GUARD_MISSING_NOTE[host]} |`;
}

/**
 * Generate `.claude/bkit-cloud.md` — a copy-paste-ready Claude Code on the web setup doc
 * with the env-var block resolved to REAL VALUES from the consumer's `.envrc`.
 *
 * The file is gitignored + chmod 600 and holds live secrets: it is UNTRACKED (not
 * pushed to any WriteSet / manifest / canonicalHashes) so it never enters `bkit
 * check` drift or the upgrade template walk — its values are machine-local and
 * expected to differ. Shared by install (runClaudeModule) and upgrade so a rotated
 * secret or version bump reaches the doc either way. Callers MUST guard on
 * `!dryRun` (never write secrets during `bkit check` / `--dry-run`) and on the
 * claude host being installed. Returns true when a file was written (false when the
 * template is absent). Never logs the resolved values.
 */
export function writeClaudeCloudDoc(cwd: string, tokens: TokenMap): boolean {
  const src = path.join(getSharedRoot(), ".claude", "bkit-cloud.md");
  if (!fs.existsSync(src)) return false;
  const res = resolveCloudEnvVars(cwd);
  // UTC day drives the cache-bust; renderCloudCacheBust reads the PRIOR dst below to
  // continue the per-day counter, before dst is overwritten.
  const today = new Date().toISOString().slice(0, 10);
  // Function-form replacers: resolved secret values may contain `$`, which a string
  // replacement would interpret ($&, $1, …).
  const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
    .replace(TOOLCHAIN_MARKER_LINE, "")
    .replace(/@@CLOUD_CACHE_BUST@@/g, () => renderCloudCacheBust(cwd, today))
    .replace(/@@CLOUD_NETWORK_ALLOWLIST@@/g, () => renderCloudNetworkAllowlist(cwd))
    .replace(/@@CLOUD_WORKSPACE_TRUST@@/g, () => renderCloudWorkspaceTrust(cwd))
    .replace(/@@CLOUD_USER_SETTINGS@@/g, () => renderCloudUserSettings(cwd))
    .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
    .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
    .replace(/@@CLOUD_ENV_VARS@@/g, () =>
      renderCloudEnvBlock("claude", res, egressFingerprint(resolveNetworkAllowlist(cwd))),
    )
    .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("claude", res))
    .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("claude", cwd));
  const dst = path.join(cwd, CLAUDE_CLOUD_RELPATH);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, content, "utf-8");
  fs.chmodSync(dst, 0o600);
  return true;
}

/**
 * Render the `@@CURSOR_CONTEXT_FETCH@@` region of `.cursor/bkit-cloud.md`: the consumer's
 * `context-fetch:provision` recipes by name, or "" when none are enabled. On Claude and
 * Codex they are inlined into the pasted script ({@link renderCloudContextFetchProvision});
 * Cursor has no pasted script, so the `install` command in `.cursor/environment.json` runs
 * `bkit context provision`, which runs that same region. The section names the recipes and
 * the line a copy of `environment.json` without it needs.
 */
export function renderCursorContextFetchProvision(cwd: string): string {
  const blocks = extractContextFetchProvisionBlocks(cwd);
  // Empty → "" and the template's sentinel line collapses to a single blank between
  // sections; non-empty → a self-contained section with its own leading/trailing blank.
  if (blocks.length === 0) return "";
  const names = blocks.map(({ name }, i) => `\`${name === "" ? `#${i + 1}` : name}\``);
  return (
    "\n## Context-fetch CLIs (parity with the Claude setup script)\n\n" +
    `Your \`.agents/context.md\` declares these provision recipes: ${names.join(", ")}. The\n` +
    "`install` command in `.cursor/environment.json` runs them in each Build, after\n" +
    "`pnpm install`, by ending with:\n\n" +
    "```bash\n" +
    "&& pnpm exec bkit context provision\n" +
    "```\n\n" +
    "A recipe that fails is named in the install log and listed in `.bkit/.unavailable`\n" +
    "for the agent; the install still succeeds.\n"
  );
}

/**
 * Cursor and Codex allowlist entries: bkit's shipped HOSTS listed exactly, and each
 * declared `allowed-domains` entry bkit does not already ship listed as the domain and
 * its `*.` wildcard, sorted by name.
 */
export function resolveWidenedNetworkAllowlist(cwd: string): string[] {
  const declared = extractAllowedDomains(cwd);
  const names = [...new Set([...BKIT_SHIPPED_NETWORK_HOSTS, ...declared])].sort();
  const shipped = new Set(BKIT_SHIPPED_NETWORK_HOSTS);
  const widened = (n: string): boolean => declared.includes(n) && !shipped.has(n);
  return names.flatMap((n) => (widened(n) ? [n, `*.${n}`] : [n]));
}

/**
 * The Cursor and Codex allowlist: the fenced paste block and the notes under it. bkit's
 * shipped HOSTS are listed exactly; each declared `allowed-domains` entry bkit does not
 * already ship is listed as the domain and its `*.` wildcard, like the Claude side, since
 * the CLIs and APIs a consumer declares call subdomains (`api.vercel.com` under
 * `vercel.com`). A declared {@link MULTI_TENANT_APEXES} entry is widened the same way,
 * with a note that its wildcard reaches every tenant on the platform, the exfiltration
 * path Cursor's docs warn about.
 */
function renderWidenedNetworkList(cwd: string, section: string, checker: string): string {
  const declared = extractAllowedDomains(cwd);
  const names = [...new Set([...BKIT_SHIPPED_NETWORK_HOSTS, ...declared])].sort();
  const entries = resolveWidenedNetworkAllowlist(cwd);
  const shared = [...new Set(declared)].filter((d) => MULTI_TENANT_APEXES.includes(d));
  const sharedNote =
    shared.length === 0
      ? ""
      : `\n\n${shared.map((d) => `\`${d}\``).join(", ")}: shared by many tenants, so the ` +
        "`*.` wildcard reaches every tenant on it. To narrow it, declare the exact hosts you " +
        `call there instead (e.g. \`<name>.${shared[0]}\`).`;
  return (
    "```text\n" +
    entries.join("\n") +
    "\n```\n\n" +
    `_${entries.length} entries (${names.length} hosts and domains, each declared domain ` +
    "also as a `*.` wildcard): " +
    networkSourceCounts(declared, BKIT_SHIPPED_NETWORK_HOSTS) +
    ". Allowlist fingerprint `" +
    egressFingerprint(entries) +
    "`._" +
    sharedNote +
    fingerprintNote(section, "widenedFingerprint", checker)
  );
}

/**
 * Render the `@@CURSOR_NETWORK@@` region — a Cursor environment's egress allowlist, which
 * takes `*.` patterns (Cursor's own default list is written that way).
 */
export function renderCursorNetworkAllowlist(cwd: string): string {
  return (
    "Cursor has one network setting for your whole account, so it applies to every Cloud Agent you\n" +
    "start, in every repo.\n\n" +
    "1. On https://cursor.com/dashboard/cloud-agents, select **Permissions**, then find **Network\n" +
    "   access**. With **Allow all sites**, the agents reach every site: keep it, and skip step 2, if\n" +
    "   that is what you want.\n" +
    "2. Else, choose **Defaults + my allowlist**, which keeps Cursor's default domains, and paste\n" +
    "   this list. It lets cloud `/bkit-debug` and e2e tests reach bkit's own tooling and your app\n" +
    "   and log backends. With **My allowlist only**, add your package registries yourself.\n\n" +
    renderWidenedNetworkList(cwd, "Secrets", "The sessionStart hook") +
    "\n\nA team admin can lock this setting for everyone. The locked setting then wins, so ask the\n" +
    "admin to add the entries."
  );
}

/**
 * Generate `.cursor/bkit-cloud.md` — the Cursor Cloud Agents analogue of
 * `.claude/bkit-cloud.md`. Both describe the SAME bkit cloud environment; only the
 * mechanics differ. On Claude the doc carries a pasted setup script + network
 * selector; on Cursor the toolchain lives in `.cursor/Dockerfile` + the per-snapshot
 * `.cursor/environment.json` `install` (both committed, nothing to paste), so this doc
 * is narrower: it resolves the **dashboard environment variables** to real values from
 * the consumer's `.envrc` (the same keys as the Claude doc) and
 * surfaces any context-fetch CLIs for parity.
 *
 * Like `.claude/bkit-cloud.md` it is gitignored + chmod 600 and UNTRACKED (never pushed to
 * any WriteSet / manifest / canonicalHashes) — its values are machine-local and
 * expected to differ, so it never enters `bkit check` drift or the upgrade template
 * walk. Shared by install (runCursorModule) and upgrade. Callers MUST guard on
 * `!dryRun` (never write secrets during `bkit check` / `--dry-run`) and on the cursor
 * host being installed. Returns true when a file was written (false when the template
 * is absent). Never logs the resolved values.
 */
export function writeCursorCloudDoc(cwd: string, tokens: TokenMap): boolean {
  const src = path.join(getSharedRoot(), ".cursor", "bkit-cloud.md");
  if (!fs.existsSync(src)) return false;
  const res = resolveCloudEnvVars(cwd);
  // Function-form replacers: resolved secret values may contain `$`, which a string
  // replacement would interpret ($&, $1, …).
  const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
    .replace(/@@CLOUD_ENV_VARS@@/g, () =>
      renderCloudEnvBlock("cursor", res, egressFingerprint(resolveWidenedNetworkAllowlist(cwd))),
    )
    .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("cursor", res))
    .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("cursor", cwd))
    .replace(/@@CURSOR_NETWORK@@/g, () => renderCursorNetworkAllowlist(cwd))
    .replace(/@@CURSOR_CONTEXT_FETCH@@/g, () => renderCursorContextFetchProvision(cwd));
  const dst = path.join(cwd, CURSOR_CLOUD_RELPATH);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, content, "utf-8");
  fs.chmodSync(dst, 0o600);
  return true;
}

/**
 * Render the `@@CODEX_NETWORK@@` region — the network controls of a Codex Cloud
 * environment, with the same list as the Cursor doc. Codex's docs describe **Additional
 * allowed domains** as exact hosts (a root domain also allows `www.`) and name no `*.` form,
 * so a list with wildcard entries gets a note on what they may leave blocked.
 */
export function renderCodexNetworkAllowlist(cwd: string): string {
  return (
    "Under **Network access**:\n\n" +
    "1. Turn **Allow unrestricted internet access** off.\n" +
    "2. Turn **Allow package manager domains** on.\n" +
    "3. Paste this list into **Additional allowed domains**. The field takes the whole list\n" +
    "   at once.\n\n" +
    renderWidenedNetworkList(cwd, "Environment variables", "The Install script")
  );
}

/**
 * Generate `.codex/bkit-cloud.md` — the Codex Cloud analogue of `.claude/bkit-cloud.md`:
 * the SAME bkit cloud environment, built by Codex's mechanics. Codex runs a pasted
 * **Install script** (like Claude's setup script) plus the environment's variables, so
 * this doc carries the Claude template's pinned toolchain slice
 * ({@link extractCloudToolchainScript}), the consumer's corepack pnpm and context-fetch
 * provision recipes, the `pnpm install`, the
 * network list, and the resolved env block.
 *
 * Gitignored + chmod 600 and UNTRACKED like its siblings. Shared by install
 * (runCodexModule) and upgrade. Callers MUST guard on `!dryRun` and on the codex host
 * being installed. Returns true when a file was written (false when the template is
 * absent). Never logs the resolved values.
 */
export function writeCodexCloudDoc(cwd: string, tokens: TokenMap): boolean {
  const src = path.join(getSharedRoot(), ".codex", "bkit-cloud.md");
  if (!fs.existsSync(src)) return false;
  const res = resolveCloudEnvVars(cwd);
  // Function-form replacers: resolved secret values may contain `$`, which a string
  // replacement would interpret ($&, $1, …).
  const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
    .replace(/@@CLOUD_TOOLCHAIN@@/g, () => extractCloudToolchainScript())
    .replace(/@@CODEX_NETWORK@@/g, () => renderCodexNetworkAllowlist(cwd))
    .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
    .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
    .replace(/@@CLOUD_ENV_VARS@@/g, () =>
      renderCloudEnvBlock("codex", res, egressFingerprint(resolveWidenedNetworkAllowlist(cwd))),
    )
    .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("codex", res))
    .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("codex", cwd));
  const dst = path.join(cwd, CODEX_CLOUD_RELPATH);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, content, "utf-8");
  fs.chmodSync(dst, 0o600);
  return true;
}

/**
 * Generate `.agents/plugins/bkit/bkit-cloud.md` — the Antigravity Remote Agents analogue of
 * `.claude/bkit-cloud.md`: the SAME bkit cloud environment, built by a project **Setup
 * script** that carries the pinned toolchain slice ({@link extractCloudToolchainScript}), the
 * consumer's corepack pnpm and context-fetch provision recipes, and the `pnpm install`.
 * Google documents no network allowlist, so the doc prints no list and no fingerprint.
 *
 * Gitignored + chmod 600 and UNTRACKED like its siblings. Shared by install
 * (runAntigravityModule) and upgrade. Callers MUST guard on `!dryRun` and on the antigravity
 * host being installed. Returns true when a file was written (false when the template is
 * absent). Never logs the resolved values.
 */
export function writeAntigravityCloudDoc(cwd: string, tokens: TokenMap): boolean {
  const src = path.join(getSharedRoot(), ANTIGRAVITY_CLOUD_RELPATH);
  if (!fs.existsSync(src)) return false;
  const res = resolveCloudEnvVars(cwd);
  // Function-form replacers: resolved secret values may contain `$`, which a string
  // replacement would interpret ($&, $1, …).
  const content = applyTokens(fs.readFileSync(src, "utf-8"), tokens)
    .replace(/@@CLOUD_TOOLCHAIN@@/g, () => extractCloudToolchainScript())
    .replace(/@@CLOUD_COREPACK@@/g, () => renderCorepackLine(cwd))
    .replace(/@@CLOUD_CONTEXT_FETCH_PROVISION@@/g, () => renderCloudContextFetchProvision(cwd))
    .replace(/@@CLOUD_ENV_VARS@@/g, () => renderCloudEnvBlock("antigravity", res, null))
    .replace(/@@CLOUD_ENV_NOTES@@/g, () => renderCloudEnvNotes("antigravity", res))
    .replace(/@@CLOUD_FINAL_CHECK@@/g, () => renderCloudFinalCheck("antigravity", cwd));
  const dst = path.join(cwd, ANTIGRAVITY_CLOUD_RELPATH);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, content, "utf-8");
  fs.chmodSync(dst, 0o600);
  return true;
}
