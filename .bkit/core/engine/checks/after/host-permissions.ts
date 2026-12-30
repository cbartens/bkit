// checks/after/host-permissions.ts — `bkit check` advisories for host permission files bkit does
// not own: ask rules in repo-local and user-level host files, and user-level settings that undo
// the guard's tier alignment. Every finding is an advisory; no file is ever written.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import type { PreflightFinding } from "../before/index.js";
import { parseJson, readTextFile } from "../../shared/json.js";
import { oneLine } from "../../shared/text.js";
import { CODEX_CONFIG_RELPATH, tomlPaths } from "../../install/codex-config.js";
import { detectInstalledHostModules } from "../../install/hosts.js";

/** Longest an ask rule may be when shown in a finding, in characters. */
const ASK_ENTRY_MAX = 200;

type Host = "claude" | "codex" | "opencode" | "cursor" | "antigravity";

interface UserFile {
  host: Host;
  /** Env override; an empty value disables the lookup. */
  env: string;
  fallback: string[];
}

const USER_FILES: UserFile[] = [
  {
    host: "claude",
    env: "BKIT_CLAUDE_USER_CONFIG",
    fallback: [path.join(".claude", "settings.json")],
  },
  { host: "codex", env: "BKIT_CODEX_USER_CONFIG", fallback: [path.join(".codex", "config.toml")] },
  {
    host: "opencode",
    env: "BKIT_OPENCODE_USER_CONFIG",
    fallback: [
      path.join(".config", "opencode", "opencode.jsonc"),
      path.join(".config", "opencode", "opencode.json"),
    ],
  },
  {
    host: "cursor",
    env: "BKIT_CURSOR_USER_CONFIG",
    fallback: [path.join(".cursor", "cli-config.json")],
  },
  {
    host: "antigravity",
    env: "BKIT_ANTIGRAVITY_USER_CONFIG",
    fallback: [path.join(".gemini", "config", "config.json")],
  },
];

const LOCAL_CLAUDE = ".claude/settings.local.json";
const LOCAL_CODEX_RULES = ".codex/rules";
const LOCAL_OPENCODE = "opencode.json";
const LOCAL_CURSOR = ".cursor/cli.json";

function userPaths(file: UserFile): string[] {
  const override = process.env[file.env];
  if (override !== undefined) return override === "" ? [] : [override];
  return file.fallback.map((rel) => path.join(os.homedir(), rel));
}

/** `text` with `//` and block comments and trailing commas removed; string contents stay as written. */
function stripJsonc(text: string): string {
  let out = "";
  let i = 0;
  while (i < text.length) {
    const ch = text[i] ?? "";
    const next = text[i + 1];
    if (ch === '"') {
      let j = i + 1;
      while (j < text.length && text[j] !== '"') j += text[j] === "\\" ? 2 : 1;
      out += text.slice(i, j + 1);
      i = j + 1;
    } else if (ch === "/" && next === "/") {
      while (i < text.length && text[i] !== "\n") i++;
    } else if (ch === "/" && next === "*") {
      const end = text.indexOf("*/", i + 2);
      i = end === -1 ? text.length : end + 2;
    } else {
      out += ch;
      i++;
    }
  }
  return out.replace(/,(\s*[}\]])/g, "$1");
}

function readText(file: string): string | null {
  const read = readTextFile(file);
  return read.ok ? read.text : null;
}

function parseObject(text: string): Record<string, unknown> | null {
  const plain = parseJson(text);
  if (plain.ok) return asObject(plain.value);
  const stripped = parseJson(stripJsonc(text));
  return stripped.ok ? asObject(stripped.value) : null;
}

function asObject(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** Ask entries: Claude/Cursor `permissions.ask`, OpenCode V1 `permission` and V2 `permissions` (2.1.4). */
function jsonAsks(doc: Record<string, unknown>): string[] {
  const out: string[] = [];
  const ask = asObject(doc["permissions"])?.["ask"];
  if (Array.isArray(ask)) for (const row of ask) if (typeof row === "string") out.push(row);
  const rules = doc["permissions"];
  if (Array.isArray(rules)) {
    for (const row of rules) {
      const rule = asObject(row);
      if (typeof rule?.["action"] !== "string" || rule["effect"] !== "ask") continue;
      const resource = typeof rule["resource"] === "string" ? `.${rule["resource"]}` : "";
      out.push(`${rule["action"]}${resource}: ask`);
    }
  }
  const permission = asObject(doc["permission"]);
  for (const [tool, value] of Object.entries(permission ?? {})) {
    const table = asObject(value);
    if (table === null) {
      if (value === "ask") out.push(`${tool}: ask`);
      continue;
    }
    for (const [key, verdict] of Object.entries(table)) {
      if (verdict === "ask") out.push(`${tool}.${key}: ask`);
    }
  }
  return out;
}

/** Codex prompt rules (`decision="prompt"`) in a TOML or rules file. */
function promptRules(text: string): string[] {
  return text
    .split("\n")
    .filter((line) => /decision\s*=\s*"prompt"/.test(line))
    .map((line) => line.trim());
}

/** The index after the `)` that closes the call whose `(` is at `open`; -1 when it never closes. */
function callEnd(text: string, open: number): number {
  let depth = 0;
  let quote = "";
  for (let i = open; i < text.length; i += 1) {
    const ch = text[i] ?? "";
    if (quote !== "") {
      if (ch === "\\") i += 1;
      else if (ch === quote) quote = "";
    } else if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "(") depth += 1;
    else if (ch === ")") {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return -1;
}

/**
 * Each `prefix_rule(...)` call with `decision="prompt"` in a Codex `.rules` file, whitespace
 * collapsed. A call may span lines and use either quote style; a call after `#` on its line is
 * a comment and is skipped.
 */
function codexPromptCalls(text: string): string[] {
  const out: string[] = [];
  const calls = /prefix_rule\s*\(/g;
  for (let hit = calls.exec(text); hit !== null; hit = calls.exec(text)) {
    const lineStart = text.lastIndexOf("\n", hit.index) + 1;
    if (text.slice(lineStart, hit.index).includes("#")) continue;
    const end = callEnd(text, hit.index + hit[0].length - 1);
    if (end < 0) break;
    const call = text.slice(hit.index, end);
    calls.lastIndex = end;
    if (/\bdecision\s*=\s*["']prompt["']/.test(call)) out.push(call.replace(/\s+/g, " "));
  }
  return out;
}

/** Repo-relative `.codex/rules/*.rules` files, sorted. */
function codexRuleFiles(cwd: string): string[] {
  const dir = path.join(cwd, LOCAL_CODEX_RULES);
  if (!fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".rules"))
    .sort()
    .map((name) => `${LOCAL_CODEX_RULES}/${name}`);
}

/** The ask rows of one repo-local JSON host file; an absent or unparsable file holds none. */
function localJsonAsks(cwd: string, file: string): string[] {
  const text = readText(path.join(cwd, file));
  const doc = text === null ? null : parseObject(text);
  return doc === null ? [] : jsonAsks(doc);
}

/**
 * The ask rows in each repo-local host file, keyed by repo-relative path in a fixed order:
 * `.claude/settings.local.json`, every `.codex/rules/*.rules`, `opencode.json`, `.cursor/cli.json`.
 * A file without ask rows is left out. Reads only.
 */
function readLocalAsks(cwd: string): Map<string, string[]> {
  const byFile = new Map<string, string[]>();
  const add = (file: string, entries: string[]): void => {
    if (entries.length > 0) byFile.set(file, entries);
  };
  add(LOCAL_CLAUDE, localJsonAsks(cwd, LOCAL_CLAUDE));
  for (const file of codexRuleFiles(cwd)) {
    const text = readText(path.join(cwd, file));
    add(file, text === null ? [] : codexPromptCalls(text));
  }
  add(LOCAL_OPENCODE, localJsonAsks(cwd, LOCAL_OPENCODE));
  add(LOCAL_CURSOR, localJsonAsks(cwd, LOCAL_CURSOR));
  return byFile;
}

function askFinding(
  id: string,
  where: string,
  entries: string[],
  local: boolean,
): PreflightFinding {
  const file = oneLine(where);
  const shown = entries
    .slice(0, 5)
    .map((entry) => oneLine(entry, ASK_ENTRY_MAX))
    .join("; ");
  const more = entries.length > 5 ? ` (+${entries.length - 5} more)` : "";
  const owner = local
    ? "they are this repo's own rules"
    : "they are your own rules, and bkit never writes a user-level file";
  return {
    id,
    severity: "advisory",
    detect: `${file} holds ${entries.length} ask rule${entries.length === 1 ? "" : "s"}: ${shown}${more}. The guard refuses a recoverable command once instead of asking, so an ask here halts a run until a person answers.`,
    action: `bkit leaves these rows in place because ${owner}. An ask rule makes the host stop and wait for a person, so an unattended run halts at that command. If runs should not wait for a row, remove it from ${file}.`,
  };
}

function idFor(prefix: string, where: string): string {
  return `${prefix}-${where.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.slice(0, 120);
}

/** What selecting the `bkit` profile allows. */
const BKIT_PROFILE_ALLOWS =
  "The `bkit` profile lets commands use the network and write to `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`.";

/** Which of the two Codex applies when one file sets both. */
const BOTH_SANDBOX_SETTINGS =
  "sets both sandbox_mode and default_permissions. Codex uses default_permissions and ignores sandbox_mode.";

/** How to keep either one when `file` sets both `sandbox_mode` and `default_permissions`. */
function eitherSandboxFix(file: string): string {
  return `To keep sandbox_mode, remove default_permissions and the \`[permissions]\` tables it selects from ${file}. To keep the permission profile, remove sandbox_mode and any [sandbox_workspace_write] table from ${file}. ${BKIT_PROFILE_ALLOWS}`;
}

/**
 * Codex's older sandbox settings in the project config: `sandbox_mode` ignored beside
 * `default_permissions`, or older settings without it, which get no `bkit` profile.
 */
function projectSandboxFindings(cwd: string): PreflightFinding[] {
  const text = readText(path.join(cwd, CODEX_CONFIG_RELPATH));
  // Root names in any TOML form: a key, a dotted key, an inline table or a table header.
  const roots = new Set(tomlPaths(text ?? "").map(([root]) => root));
  const older = ["sandbox_mode", "sandbox_workspace_write"].filter((key) => roots.has(key));
  const selected = roots.has("default_permissions");
  if (selected ? !roots.has("sandbox_mode") : older.length === 0) return [];
  const file = ".codex/config.toml";
  return [
    {
      id: idFor(`host-local-sandbox-${selected ? "override" : "older"}`, file),
      severity: "advisory",
      detect: selected
        ? `${file}: ${BOTH_SANDBOX_SETTINGS}`
        : `${file}: sets ${older.join(" and ")} and no default_permissions, so bkit left these settings alone and added no \`bkit\` profile.`,
      action: selected
        ? eitherSandboxFix(file)
        : `Nothing is to do if these settings are intended. Feature worktrees need write access to \`.git\`: for the \`bkit\` profile, remove sandbox_mode and any [sandbox_workspace_write] table from ${file}, then run \`bkit upgrade\`. ${BKIT_PROFILE_ALLOWS}`,
    },
  ];
}

/**
 * Ask rules in the repo-local host files (`.claude/settings.local.json`, Codex rules,
 * `opencode.json`, Cursor), and Codex's older sandbox settings in the project config.
 */
export function detectHostPermissionAsks(cwd: string): PreflightFinding[] {
  return [
    ...[...readLocalAsks(cwd)].map(([file, entries]) =>
      askFinding(idFor("host-local-ask", file), file, entries, true),
    ),
    ...projectSandboxFindings(cwd),
  ];
}

function codexTopLevel(text: string): string {
  return text.split(/^\s*\[/m)[0] ?? "";
}

/** A root string value, written in either TOML quote style. */
function codexValue(top: string, key: string): string | null {
  const hit = new RegExp(`^\\s*${key}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "m").exec(top);
  return hit?.[1] ?? hit?.[2] ?? null;
}

/** Whether the TOML text defines `[permissions.<name>]`, itself or through a sub-table or key. */
function definesCodexProfile(text: string, name: string): boolean {
  return tomlPaths(text).some(([table, profile]) => table === "permissions" && profile === name);
}

/** The literal command prefixes Antigravity's native `Deny` list needs. */
const ANTIGRAVITY_DENY_GRANTS = [
  "command(git push --force)",
  "command(git push -f)",
  "command(git push origin main)",
  "command(git stash drop)",
  "command(git stash clear)",
  "command(bkit manage end)",
  "command(./node_modules/.bin/bkit manage end)",
  "command(sudo)",
];

// OpenCode has no separate global permission-mode preset; jsonAsks checks its permission rules.
function alignmentFindings(
  host: Host,
  file: string,
  text: string,
  cwd: string,
): PreflightFinding[] {
  const out: PreflightFinding[] = [];
  const push = (key: string, detect: string, action: string): void =>
    void out.push({
      id: idFor(`host-user-${key}`, file),
      severity: "advisory",
      detect: `${file}: ${detect}`,
      action,
    });
  if (host === "codex") {
    const top = codexTopLevel(text);
    const sandboxMode = codexValue(top, "sandbox_mode");
    const defaultPermissions = codexValue(top, "default_permissions");
    const sandboxFix = `Remove legacy sandbox_mode and any [sandbox_workspace_write] table from ${file}. Let the project .codex/config.toml that bkit writes supply the \`bkit\` profile, and pick the **\`bkit\`** item in the Codex Desktop picker. bkit does not write ${file}.`;
    if (sandboxMode !== null && defaultPermissions !== null) {
      push(
        "sandbox-override",
        BOTH_SANDBOX_SETTINGS,
        `${eitherSandboxFix(file)} For the \`bkit\` profile, let the project .codex/config.toml that bkit writes supply it, and pick the **\`bkit\`** item in the Codex Desktop picker. bkit does not write ${file}.`,
      );
    } else if (sandboxMode === "workspace-write") {
      push(
        "sandbox-mode",
        `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`,
        sandboxFix,
      );
    }
    if (
      defaultPermissions !== null &&
      !defaultPermissions.startsWith(":") &&
      !definesCodexProfile(text, defaultPermissions)
    ) {
      push(
        "permissions-selector",
        `default_permissions = "${oneLine(defaultPermissions)}" names a profile this file never defines, so projects without that profile cannot load it.`,
        `Set default_permissions = ":workspace" in ${file}. A project that needs a profile selects it in its own .codex/config.toml. bkit does not write ${file}.`,
      );
    }
    return out;
  }
  const doc = parseObject(text);
  if (doc === null) return out;
  if (host === "claude") {
    const mode = asObject(doc["permissions"])?.["defaultMode"];
    if (mode === "manual" || mode === "default" || mode === "plan") {
      push(
        "permission-mode",
        `permissions.defaultMode = "${mode}" prompts for edits and commands in every session.`,
        `For chats, set permissions.defaultMode to "acceptEdits" in ${file}. For a manager chat, enable **Allow bypass permissions mode** in Settings > Code, then pick **Bypass permissions** in the chat's Permission mode. bkit does not write this file.`,
      );
    }
  }
  if (host === "antigravity") {
    const userSettings = asObject(doc["userSettings"]);
    const preset =
      userSettings?.["permissionPreset"] ??
      doc["permissionPreset"] ??
      asObject(doc["permissions"])?.["preset"];
    const requestReview = preset === "AGENT_PERMISSION_PRESET_DEFAULT";
    if (
      typeof preset === "string" &&
      (requestReview || /ask|review|manual|strict|secure/i.test(preset))
    ) {
      push(
        "permission-preset",
        `${requestReview ? `the **Request Review** permission preset (${preset})` : `the permission preset "${preset}"`} prompts for commands the guard refuses once.`,
        `Set the Antigravity permission preset to **Auto** (AGENT_PERMISSION_PRESET_AUTO) for chats, or **Turbo** (AGENT_PERMISSION_PRESET_TURBO) for a manager chat, in ${file} or the app settings. bkit does not write this file.`,
      );
    }
    if (detectInstalledHostModules(cwd).has("antigravity")) {
      const deny = asObject(userSettings?.["globalPermissionGrants"])?.["deny"];
      const granted = new Set<unknown>(Array.isArray(deny) ? deny : []);
      const missing = ANTIGRAVITY_DENY_GRANTS.filter((grant) => !granted.has(grant));
      if (missing.length > 0) {
        push(
          "permission-grants",
          `the native Deny list lacks ${missing.join(", ")}.`,
          `Add each missing Deny grant in **Tool Permissions → Terminal Commands**. Matching is by literal command prefix (no \`*\`). Grants in a per-project file, ~/.gemini/config/projects/<uuid>.json, also count, though this check reads only ${file}. bkit does not write this file.`,
        );
      }
    }
  }
  return out;
}

/**
 * Ask rules and alignment-breaking settings in the user-level host files; `cwd` decides which
 * hosts the project installs. Reads only.
 */
export function detectUserHostSettings(cwd: string = process.cwd()): PreflightFinding[] {
  const out: PreflightFinding[] = [];
  for (const spec of USER_FILES) {
    for (const file of userPaths(spec)) {
      const text = readText(file);
      if (text === null) continue;
      let asks: string[] = [];
      if (spec.host === "codex") {
        asks = promptRules(text);
      } else {
        const doc = parseObject(text);
        asks = doc === null ? [] : jsonAsks(doc);
      }
      if (asks.length > 0) out.push(askFinding(idFor("host-user-ask", file), file, asks, false));
      out.push(...alignmentFindings(spec.host, file, text, cwd));
    }
  }
  return out;
}
