// install/cloud-env.ts — the two generated files of each cloud host: the setup guide
// (`bkit-cloud.md`) and, beside it, the keys file (`.env.bkit-cloud`).
//
// The guide holds the steps and scripts and no key value, so an agent can follow it. The keys
// file holds REAL SECRET VALUES, so it is owner-only from the moment it exists and is written
// only where git ignores it. All four hosts carry the same keys, split into needed and
// optional, and the same final check.
//
// The keys come from *following the consumer's `.envrc`*: this module reads whatever dotenv
// files it sources, honours its `unset` lines, and drops session-hijack keys. bkit hardcodes
// NO stack-specific key lists — the stack knowledge lives in the consumer's `.envrc`, keeping
// bkit's shipped surface stack-independent.
//
// Excluded keys are exactly the vars `.envrc` unsets, and the review key is
// BKIT_ANTHROPIC_API_KEY — both derived here without a bespoke key list.

import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as path from "node:path";
import { readJsonFile } from "../shared/json.js";
import { getSharedRoot } from "../shared/package-roots.js";
import { readBkitConfig } from "../shared/settings.js";
import { tokenKeys } from "../checks/before/env.js";
import { applyTokens, type TokenMap } from "./placeholders.js";
import { BKIT_EGRESS_SOURCES, type EgressSource } from "../shared/egress.js";
import { buildCursorShellDeny } from "./shell-permissions.js";

// Consumer-relative paths of the generated guides, one per cloud host (Claude Code on the web /
// Cursor Cloud Agents / Codex Cloud / Antigravity Remote Agents). Shared so the upgrade template
// walk (commands/install/upgrade.ts) can exclude them: they are generated OUTPUT files, never
// templates to reconcile.
export const CLAUDE_CLOUD_RELPATH = path.join(".claude", "bkit-cloud.md");
export const CURSOR_CLOUD_RELPATH = path.join(".cursor", "bkit-cloud.md");
export const CODEX_CLOUD_RELPATH = path.join(".codex", "bkit-cloud.md");
export const ANTIGRAVITY_CLOUD_RELPATH = path.join(".agents", "plugins", "bkit", "bkit-cloud.md");

/** A host whose cloud environment has a generated setup doc. */
export type CloudHost = "claude" | "cursor" | "codex" | "antigravity";

/** The generated guide of each cloud host. */
export const CLOUD_GUIDE_RELPATHS: Record<CloudHost, string> = {
  claude: CLAUDE_CLOUD_RELPATH,
  cursor: CURSOR_CLOUD_RELPATH,
  codex: CODEX_CLOUD_RELPATH,
  antigravity: ANTIGRAVITY_CLOUD_RELPATH,
};

/**
 * The keys file beside `host`'s guide. bkit's guards treat any `.env.*` name as a secrets file
 * and refuse an agent's first read of it.
 */
export function cloudKeysRelpath(host: CloudHost): string {
  return path.join(path.dirname(CLOUD_GUIDE_RELPATHS[host]), ".env.bkit-cloud");
}

/** What the install and upgrade logs say of a guide they wrote. */
export function cloudGuideLogNote(host: CloudHost): string {
  return `gitignored; its keys are in ${cloudKeysRelpath(host)}`;
}

// Session-hijack keys: exporting these into a cloud env redirects Claude Code's
// OWN model calls onto API-key billing instead of the user's subscription
// (`.bkit/cloud.md` § Tokens by session type). Always dropped from the keys file.
export const SESSION_HIJACK_KEYS = [
  "ANTHROPIC_API_KEY",
  "BKIT_ANTHROPIC_API_KEY",
  "ANTHROPIC_AUTH_TOKEN",
] as const;

// Router-only keys: used by a router job as a repo Actions secret, never by a cloud agent
// session. Pasting them would hand a paid key to every session that reads untrusted issue /
// PR text. Always dropped from the keys file.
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
  /** Keys whose resolved value was empty (left out of the keys file). */
  emptySkipped: string[];
  /** Keys whose value opens a quote that never closes (left out of the keys file). */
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
 * `.envrc` exists — the keys file then holds only the baseline placeholder.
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
 * other `BKIT_` key.
 */
function splitCloudEnvKeys(res: CloudEnvResolution): {
  needed: Array<[string, string]>;
  optional: Array<[string, string]>;
} {
  const values = new Map(res.included);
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

/** {@link splitCloudEnvKeys} without the keys whose value `host` cannot carry. */
function carriedCloudEnvKeys(
  host: CloudHost,
  res: CloudEnvResolution,
): ReturnType<typeof splitCloudEnvKeys> {
  const uncarried = uncarriedKeys(host, res);
  const { needed, optional } = splitCloudEnvKeys(res);
  const carried = ([key]: [string, string]): boolean => !uncarried.includes(key);
  return { needed: needed.filter(carried), optional: optional.filter(carried) };
}

/** Render `host`'s keys file: `.env` lines under `# Needed` and, when there are any, `# Optional`. */
export function renderCloudKeysFile(host: CloudHost, res: CloudEnvResolution): string {
  const { needed, optional } = carriedCloudEnvKeys(host, res);
  const section = (heading: string, pairs: Array<[string, string]>): string =>
    `# ${heading}\n` + pairs.map(([k, v]) => `${k}=${encodeEnvValue(host, v)}\n`).join("");
  return (
    section("Needed", needed) + (optional.length === 0 ? "" : `\n${section("Optional", optional)}`)
  );
}

/**
 * Write `host`'s keys file, 0600 from its first byte: the old file is unlinked and a new one
 * created, so neither a wider mode nor an open handle on the old one reaches the new values.
 * Writes nothing where git would pick the file up, for example when bkit's `.gitignore` block
 * is damaged, and says so. Never logs a value.
 */
function writeCloudKeysFile(cwd: string, host: CloudHost, res: CloudEnvResolution): void {
  const rel = cloudKeysRelpath(host);
  // 0 = ignored, 1 = not ignored or tracked; anything else = no git repo here.
  const env = { ...process.env, GIT_NO_LAZY_FETCH: "1" };
  const args = ["-c", "core.fsmonitor=false", "check-ignore", "-q", rel];
  if (spawnSync("git", args, { cwd, env }).status === 1) {
    console.warn(
      `[bkit] ${rel} not written, because git does not ignore it. Repair the bkit block in .gitignore (one bkit:start and one bkit:end line), run \`git rm --cached ${rel}\` if git tracks the file, then run \`bkit upgrade\`.`,
    );
    return;
  }
  const abs = path.join(cwd, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.rmSync(abs, { force: true });
  fs.writeFileSync(abs, renderCloudKeysFile(host, res), { mode: 0o600, flag: "wx" });
}

/** Who can read a pasted key, as each host's docs put it. */
const CLOUD_KEY_READERS: Record<CloudHost, string> = {
  claude:
    "Anyone who uses this environment can read the keys, and so can the commands that\nClaude runs.",
  cursor:
    "Cursor's docs say that only the person who runs the Cloud Agent can see a secret. Every\n" +
    "program that the agent runs can read it too.",
  codex:
    "Every program in the environment can read the keys, so anyone who can start a task in this\n" +
    "environment can have them printed. Choose who that is under **Privacy** > **Who can use**.",
  antigravity:
    "Code and commands that run in the environment can read the keys. Google's docs do not say\n" +
    "who else can.",
};

/**
 * Render the `@@CLOUD_ENV_VARS@@` region: which lines of the keys file to paste. It names the
 * keys and never a value.
 */
export function renderCloudEnvBlock(host: CloudHost, res: CloudEnvResolution): string {
  const { needed, optional } = carriedCloudEnvKeys(host, res);
  const names = (pairs: Array<[string, string]>): string => fmtList(pairs.map(([key]) => key));
  return (
    `Open \`${cloudKeysRelpath(host)}\` in your own editor and paste:\n\n` +
    `- Every line under \`# Needed\`: ${names(needed)}.\n` +
    (optional.length === 0
      ? ""
      : `- From \`# Optional\`, only the lines that your cloud sessions use: ${names(optional)}.\n`) +
    "\nLeave out the comment lines, which start with `#`. The cloud machine does not get your local\n" +
    "direnv variables, your user-level pnpm token or your GitHub Actions secrets.\n\n" +
    "The first check of this environment needs no keys, so you can leave them out until it passes.\n" +
    CLOUD_KEY_READERS[host]
  );
}

function fmtList(items: readonly string[]): string {
  return items.map((x) => `\`${x}\``).join(", ");
}

/**
 * Render the markdown notes under the keys step: what is missing or was left out, by name. It
 * ends in a bullet list, which each host's template continues.
 */
export function renderCloudEnvNotes(host: CloudHost, res: CloudEnvResolution): string {
  const found = new Set([...res.included.map(([key]) => key), ...res.placeholders]);
  const uncarried = uncarriedKeys(host, res);
  const carried = res.included.length - uncarried.length;
  const header = res.hasEnvrc
    ? `The keys file holds ${carried} key${carried === 1 ? "" : "s"}${
        res.sources.length ? ` from ${fmtList(res.sources)}` : ""
      }. After you change an env file, run \`bkit upgrade\` to write it again.`
    : "No `.envrc` found, so the keys file holds only a placeholder. Copy `.bkit/templates/.envrc` to " +
      "the repo root, fill in the env files it loads, then run `bkit upgrade`.";
  const notes: Array<[string, readonly string[], string]> = [
    [
      "Needed but not found",
      res.trackerTokens.filter((key) => !found.has(key)),
      " Your tracker needs it. Set it in your env files.",
    ],
    [
      "Fill in",
      res.hasEnvrc ? res.placeholders : [],
      " The keys file holds a placeholder. Set the value in your env files.",
    ],
    ["Left out, because `.envrc` unsets it", res.unset, ""],
    [
      "Left out, because it would bill the agent's model calls to an API key instead of your subscription",
      res.hijackDropped,
      "",
    ],
    [
      "Left out, because no cloud session needs it",
      res.routerOnlyDropped,
      " Set it as a repo Actions secret.",
    ],
    ["Left out, because it is empty", res.emptySkipped, ""],
    ["Left out, because a quote never closes", res.unclosedSkipped, " Close it in your env files."],
    [
      "Left out, because this host's field cannot carry the value",
      uncarried,
      " The value spans several lines, or mixes both kinds of quote. Store it on one line in your env files, for example as base64 that your app decodes.",
    ],
  ];
  const bullets = notes
    .filter(([, keys]) => keys.length > 0)
    .map(([label, keys, action]) => `- **${label}:** ${fmtList(keys)}.${action}`);
  bullets.push(
    "- The permissions that `BKIT_GH_TOKEN` needs are in `.bkit/cloud.md` § `BKIT_GH_TOKEN` — token permissions.",
  );
  return `${header}\n\n${bullets.join("\n")}`;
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
 * Network-allowlist domains the consumer declared in `allowed-domains` blocks (one
 * registrable domain per line). Stack-agnostic: bkit hardcodes no domains — the
 * consumer declares which log-backend / API / app hosts their agents reach. Returns declared entries verbatim (pre-expansion), in order.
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
 * WHOLE domain is allowlisted — Claude's `WebFetch(domain:…)` rules match apex and
 * subdomains separately, so `inngest.com` alone misses `api.inngest.com` and vice-versa. A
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
 * literal, and any host of fewer than two labels: none of those belongs on a network
 * allowlist. Everything else collapses to its last two labels.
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
 * Apex-only unique bases from an expanded (apex + `*.`) domain list.
 *
 * Single call site (injectOpencodeDerivedAllows in install/modules/index.ts). Same apex-collapse
 * shape as expandAllowedDomains above.
 */
export function networkAllowlistBases(expanded: string[]): string[] {
  return [...new Set(expanded.map((d) => d.replace(/^\*\./, "").trim()).filter(Boolean))].sort();
}

/**
 * The network allowlist the guard hooks read: stack-agnostic tooling defaults ∪ consumer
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
 * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry and for the configured
 * issue tracker (unless `none`), and the `Shell(...)` deny list from
 * {@link buildCursorShellDeny}. bkit-owned and regenerated whole, like `.bkit/allowlist.json`:
 * hand edits do not survive; the `mcp-servers` block, `bkit.tracker` and the hard-deny table are
 * the sources. Call only when the cursor module is installed.
 */
export function writeCursorCliPermissionsArtifact(
  cwd: string,
  dryRun: boolean,
): { path: string; wrote: boolean } {
  const tracker = readBkitConfig(cwd).issueTracker;
  const servers = new Set([...extractMcpServers(cwd), ...(tracker === "none" ? [] : [tracker])]);
  const allow = [...servers].map((s) => `Mcp(${s}:*)`);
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
 * open internet". These entries name the context-fetch hosts and the sandbox.
 */
export function cloudAutoModeEnvironment(cwd: string): string[] {
  const entries = [
    "$defaults",
    "Host containment: Claude Code runs inside the Claude Code on the web sandbox — a " +
      "single-tenant container with no neighbouring workloads to reach, and with open internet access. " +
      "The cloud metadata endpoint is not used and should stay unreachable. The only credentials " +
      "in the session are the environment variables set in the Claude app, so nothing " +
      "should ever request credentials belonging to the host itself.",
  ];
  const bases = networkAllowlistBases(resolveNetworkAllowlist(cwd));
  if (bases.length > 0) {
    entries.push(
      `Trusted internal domains: ${bases.join(", ")} — the network allowlist this ` +
        "repository declares, and the hosts " +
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
    `\`${toolchainVersion(tool)}\`, or the version that the machine image already had`;
  return `Paste this message into a new session in the environment:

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
| 1. \`node --version\` | \`v${toolchainVersion("NODE")}\`. An older version means that the session finds the image's own Node first. |
| 2. \`vale --version\` | ${orImage("VALE")}. |
| 3. \`gh --version\` | ${orImage("GH")}. |
| 4. \`jq --version\` | ${orImage("JQ")}. |
| 5. \`pnpm -v\` | ${pnpm === "" ? "The version that `packageManager` in `package.json` names" : `\`${pnpm}\``}. |
| 6. \`pnpm exec bkit help\` | The first line starts with \`bkit\`. |
| 7. \`ls .husky/…\` | Both files are listed. If \`.husky/pre-push\` is missing, this repo has no pre-push hook. If only \`.husky/_/pre-push\` is missing, a push skips its checks, because the repo install did not turn the hook on. |
| 8. \`cat .bkit/.unavailable\` | No such file. If the file exists, each line names a tool whose setup failed, and why. |
| 9. \`git config …\` | A refusal that names \`${GUARD_NAME[host]}\`, which shows that bkit's agent hooks run. After any other answer (a value, nothing, or a refusal in other words), review that session's changes as unguarded.${GUARD_MISSING_NOTE[host]} |`;
}

/** Who does which step of a host's setup when an agent drives the browser, in the guide's order. */
const AGENT_ROUTE: Record<
  CloudHost,
  { site: string; keysSection: string; agent: string; person: readonly string[] }
> = {
  claude: {
    site: "claude.ai",
    keysSection: "§ 4",
    agent:
      "creates the environment, sets the network access, pastes the setup script, runs the check and records the environment's ID in `package.json`",
    person: [
      "Sign in.",
      "Paste the keys (§ 4), then select **Add environment** (§ 5).",
      "Pick the environment with `/remote-env` in your terminal (§ 6).",
    ],
  },
  cursor: {
    site: "cursor.com",
    keysSection: "§ 4",
    agent:
      "checks the two setup files, creates the environment, sets the network access, waits for the Build, runs the check and records the environment's ID in `package.json`",
    person: [
      "Sign in.",
      "Agree to the network change (§ 3), which covers your whole account.",
      "Paste and save the keys (§ 4).",
    ],
  },
  codex: {
    site: "chatgpt.com",
    keysSection: "§ 5",
    agent:
      "creates the environment, pastes the install script, sets the network access, adds `NODE_USE_ENV_PROXY`, publishes, records the environment's ID in `package.json` and runs the check",
    person: [
      "Sign in.",
      "Give the GitHub app access to this repo (§ 1), and connect GitHub if ChatGPT prompts you (§ 2).",
      "Choose who may use the environment, under **Privacy** > **Who can use** (§ 5).",
      "Paste and save the keys (§ 5).",
    ],
  },
  antigravity: {
    site: "antigravity.google.com",
    keysSection: "§ 4",
    agent: "creates the project, pastes the setup script and runs the check",
    person: [
      "Sign in with a personal Google Account (§ 1).",
      "Connect GitHub (§ 2).",
      "Paste and save the keys (§ 4).",
      "Choose the permission preset, which sets how much the agent may do without asking (§ 6).",
    ],
  },
};

/**
 * Render the `@@CLOUD_AGENT_ROUTE@@` region: who does what when an agent with browser control
 * does the setup, and the message that starts it.
 */
export function renderCloudAgentRoute(host: CloudHost): string {
  const { site, keysSection, agent, person } = AGENT_ROUTE[host];
  return `## Let an agent do the setup

An agent on this machine that can control a browser where you are signed in to ${site} can do this
setup. It does not need computer control.

The agent ${agent}. Your steps:

${person.map((step) => `- ${step}`).join("\n")}

Paste this message to the agent:

\`\`\`text
Set up this repo's cloud environment in the browser where I am signed in. Follow ${CLOUD_GUIDE_RELPATHS[host]} in order.

- Stop at each step that it lists under "Your steps", tell me what to do, and wait until I say that it is done.
- NEVER open ${cloudKeysRelpath(host)}, which holds live keys. I paste them myself in ${keysSection}.
- NEVER read or take a screenshot of a page while it shows key values.
- At the end, report the result of each check command and every place where the screen differed from the guide.
\`\`\``;
}

/**
 * Generate `host`'s two cloud files from its template: the keys file and the guide. Both are
 * UNTRACKED (not in any WriteSet / manifest / canonicalHashes), so they never enter `bkit check`
 * drift or the upgrade template walk: their content is machine-local and expected to differ.
 * Install (the host module) and upgrade share this, so a rotated secret or a version bump reaches
 * both files either way. Callers MUST guard on `!dryRun` (never write secrets during `bkit check` /
 * `--dry-run`), on the host being installed, and run it after `.gitignore` is written. Returns
 * false when the template is absent.
 *
 * Each region renders only when the host's template holds its sentinel.
 */
function writeCloudFiles(host: CloudHost, cwd: string, tokens: TokenMap): boolean {
  const rel = CLOUD_GUIDE_RELPATHS[host];
  const src = path.join(getSharedRoot(), rel);
  if (!fs.existsSync(src)) return false;
  const res = resolveCloudEnvVars(cwd);
  writeCloudKeysFile(cwd, host, res);
  // UTC day drives the cache-bust; renderCloudCacheBust reads the PRIOR guide to continue the
  // per-day counter, before the guide is overwritten.
  const today = new Date().toISOString().slice(0, 10);
  const regions: Record<string, () => string> = {
    "@@CLOUD_AGENT_ROUTE@@": () => renderCloudAgentRoute(host),
    "@@CLOUD_CACHE_BUST@@": () => renderCloudCacheBust(cwd, today),
    "@@CLOUD_WORKSPACE_TRUST@@": () => renderCloudWorkspaceTrust(cwd),
    "@@CLOUD_USER_SETTINGS@@": () => renderCloudUserSettings(cwd),
    "@@CLOUD_TOOLCHAIN@@": () => extractCloudToolchainScript(),
    "@@CLOUD_COREPACK@@": () => renderCorepackLine(cwd),
    "@@CLOUD_CONTEXT_FETCH_PROVISION@@": () => renderCloudContextFetchProvision(cwd),
    "@@CLOUD_ENV_VARS@@": () => renderCloudEnvBlock(host, res),
    "@@CLOUD_ENV_NOTES@@": () => renderCloudEnvNotes(host, res),
    "@@CLOUD_FINAL_CHECK@@": () => renderCloudFinalCheck(host, cwd),
    "@@CURSOR_CONTEXT_FETCH@@": () => renderCursorContextFetchProvision(cwd),
  };
  let content = applyTokens(fs.readFileSync(src, "utf-8"), tokens).replace(
    TOOLCHAIN_MARKER_LINE,
    "",
  );
  // Function-form replacers: a rendered script holds `$`, which a string replacement would
  // interpret ($&, $1, …).
  for (const [sentinel, render] of Object.entries(regions)) {
    content = content.replaceAll(sentinel, () => render());
  }
  const dst = path.join(cwd, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, content, "utf-8");
  fs.chmodSync(dst, 0o600);
  return true;
}

/**
 * Claude Code on the web: a pasted setup script plus the network access and the variables.
 * See {@link writeCloudFiles}.
 */
export function writeClaudeCloudDoc(cwd: string, tokens: TokenMap): boolean {
  return writeCloudFiles("claude", cwd, tokens);
}

/**
 * Cursor Cloud Agents: the toolchain lives in the committed `.cursor/Dockerfile` and
 * `.cursor/environment.json`, so the guide carries no script. See {@link writeCloudFiles}.
 */
export function writeCursorCloudDoc(cwd: string, tokens: TokenMap): boolean {
  return writeCloudFiles("cursor", cwd, tokens);
}

/**
 * Codex Cloud: a pasted **Install script** that also installs the repo's dependencies.
 * See {@link writeCloudFiles}.
 */
export function writeCodexCloudDoc(cwd: string, tokens: TokenMap): boolean {
  return writeCloudFiles("codex", cwd, tokens);
}

/**
 * Antigravity Remote Agents: a project **Setup script** that also installs the repo's
 * dependencies. See {@link writeCloudFiles}.
 */
export function writeAntigravityCloudDoc(cwd: string, tokens: TokenMap): boolean {
  return writeCloudFiles("antigravity", cwd, tokens);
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
    "\n## Context-fetch CLIs\n\n" +
    `\`.agents/context.md\` declares these provision recipes: ${names.join(", ")}. Each Build runs\n` +
    "them if the `install` command in `.cursor/environment.json` ends with:\n\n" +
    "```bash\n" +
    "&& pnpm exec bkit context provision\n" +
    "```\n\n" +
    "A recipe that fails does not stop the install. The install log and `.bkit/.unavailable` name it.\n"
  );
}
