// checks/after/host-permissions.ts — `bkit check` advisories for host permission files bkit does
// not own: ask rules in repo-local and user-level host files, and user-level settings that undo
// the guard's tier alignment. Every finding is an advisory; no file is ever written.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import type { PreflightFinding } from "../before/index.js";
import { detectInstalledHostModules } from "../../install/hosts.js";
import { grokAskByHand, writeGrokAskArtifact } from "../../install/shell-permissions.js";
import { parseJson, readTextFile } from "../../shared/json.js";
import { oneLine } from "../../shared/text.js";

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

/** A Codex prompt rule `bkit install` writes for `--by=owner`, in either flag spelling. */
const BKIT_OWNER_CODEX_RULE =
  /\bpattern\s*=\s*\[\s*"npx",\s*"bkit",\s*"decisions",\s*"apply",\s*(?:"--by=owner"|"--by",\s*"owner")\s*\]/;

/**
 * A `--by=owner` `permissions.ask` row treated as bkit's own. It matches the four standard-form rows
 * `bkit install` writes: a quoted absolute-path glob ending in `/bkit`, then
 * `decisions apply --by=owner`, with ` *` after it, `cd * && ` before it, or both. It is wider than
 * those rows: any program text not starting with `*` that ends in `bkit` or `cli.js` / `cli.ts`, an
 * optional `* ` before the flag, and the quoted, variable and `--by owner` flag spellings, so a row
 * in any of those forms is also left out as bkit's own.
 */
const BKIT_OWNER_ASK_ROW =
  /^Bash\((?!\*)[^)]*(?:bkit|cli\.[jt]s)"? decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?\)$/;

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
 * bkit's own `--by=owner` rows (Codex rules, Cursor) are left out, and a file without other ask rows is left out. Reads only.
 */
function readLocalAsks(cwd: string): Map<string, string[]> {
  const byFile = new Map<string, string[]>();
  const add = (file: string, entries: string[]): void => {
    if (entries.length > 0) byFile.set(file, entries);
  };
  add(LOCAL_CLAUDE, localJsonAsks(cwd, LOCAL_CLAUDE));
  for (const file of codexRuleFiles(cwd)) {
    const text = readText(path.join(cwd, file));
    add(
      file,
      text === null
        ? []
        : codexPromptCalls(text).filter((call) => !BKIT_OWNER_CODEX_RULE.test(call)),
    );
  }
  add(LOCAL_OPENCODE, localJsonAsks(cwd, LOCAL_OPENCODE));
  add(
    LOCAL_CURSOR,
    localJsonAsks(cwd, LOCAL_CURSOR).filter((row) => !BKIT_OWNER_ASK_ROW.test(row)),
  );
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

/**
 * The bkit ask rows `.grok/config.toml` lacks, or may lack when bkit cannot read its `ask` list,
 * while the Cursor module, which writes them, is installed.
 */
function missingGrokAsks(cwd: string): PreflightFinding[] {
  if (!detectInstalledHostModules(cwd).has("cursor")) return [];
  const grok = writeGrokAskArtifact(cwd, true);
  if (grok.missing.length === 0) return [];
  const readable = grok.refused === null;
  const found = readable
    ? `${grok.path} lacks ${grok.missing.map((row) => `'${row}'`).join(", ")}`
    : `bkit cannot tell whether ${grok.path} holds its owner-answer ask rows`;
  return [
    {
      id: "grok-owner-ask-missing",
      severity: "advisory",
      detect: `${found}. Without each of those rows Grok Build can apply an owner answer without asking the owner.`,
      action: readable
        ? "Run `bkit upgrade`, which adds what is missing and leaves the rest of the file as it is."
        : `${grokAskByHand(grok)}.`,
    },
  ];
}

/**
 * Ask rules in the repo-local host files (`.claude/settings.local.json`, Codex rules,
 * `opencode.json`, Cursor), and bkit's own ask rows a host file lacks.
 */
export function detectHostPermissionAsks(cwd: string): PreflightFinding[] {
  return [
    ...[...readLocalAsks(cwd)].map(([file, entries]) =>
      askFinding(idFor("host-local-ask", file), file, entries, true),
    ),
    ...missingGrokAsks(cwd),
  ];
}

function codexTopLevel(text: string): string {
  return text.split(/^\s*\[/m)[0] ?? "";
}

function codexValue(top: string, key: string): string | null {
  const hit = new RegExp(`^\\s*${key}\\s*=\\s*"([^"]*)"`, "m").exec(top);
  return hit?.[1] ?? null;
}

// OpenCode has no separate global permission-mode preset; jsonAsks checks its permission rules.
function alignmentFindings(host: Host, file: string, text: string): PreflightFinding[] {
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
    const policy = codexValue(top, "approval_policy");
    if (policy !== null && policy !== "never" && policy !== "on-failure") {
      push(
        "approval-policy",
        `approval_policy = "${policy}" makes Codex prompt for commands the guard refuses once.`,
        `Set approval_policy to "never" or "on-failure" in ${file}, or run Codex with that setting per project. bkit does not write this file.`,
      );
    }
    const reviewer = codexValue(top, "approvals_reviewer");
    if (reviewer === "user") {
      push(
        "approvals-reviewer",
        `approvals_reviewer = "user" routes every approval to a person.`,
        `Remove approvals_reviewer or set it to "auto_review" in ${file}. bkit does not write this file.`,
      );
    }
    const sandboxMode = codexValue(top, "sandbox_mode");
    const defaultPermissions = codexValue(top, "default_permissions");
    if (sandboxMode !== null && defaultPermissions !== null) {
      push(
        "sandbox-override",
        `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`,
        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`,
      );
    } else if (sandboxMode === "workspace-write") {
      push(
        "sandbox-mode",
        `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`,
        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`,
      );
    }
    return out;
  }
  const doc = parseObject(text);
  if (doc === null) return out;
  if (host === "claude") {
    const mode = asObject(doc["permissions"])?.["defaultMode"];
    if (mode === "default" || mode === "plan") {
      push(
        "permission-mode",
        `permissions.defaultMode = "${String(mode)}" prompts for edits and commands in every session.`,
        `Set permissions.defaultMode to "acceptEdits" in ${file}. bkit does not write this file.`,
      );
    }
  }
  if (host === "antigravity") {
    const preset =
      asObject(doc["userSettings"])?.["permissionPreset"] ??
      doc["permissionPreset"] ??
      asObject(doc["permissions"])?.["preset"];
    if (typeof preset === "string" && /ask|review|manual|strict|secure/i.test(preset)) {
      push(
        "permission-preset",
        `the permission preset "${preset}" prompts for commands the guard refuses once.`,
        `Switch the Antigravity permission preset to Turbo in ${file} or the app settings. bkit does not write this file.`,
      );
    }
  }
  return out;
}

/** Ask rules and alignment-breaking settings in the user-level host files. Reads only. */
export function detectUserHostSettings(): PreflightFinding[] {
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
      out.push(...alignmentFindings(spec.host, file, text));
    }
  }
  return out;
}
