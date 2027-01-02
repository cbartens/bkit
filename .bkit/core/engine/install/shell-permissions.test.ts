import * as fs from "node:fs";
import * as path from "node:path";
import * as vm from "node:vm";
import { describe, expect, it } from "vitest";
import { getHooksRoot } from "../shared/package-roots";

type ParityHost = "claude" | "opencode" | "codex" | "cursor";

interface ShellPermissionsModule {
  buildClaudeShellPermissions: () => { deny: string[]; ask?: string[] };
  buildOpencodeShellPermissions: (
    base?: Record<string, "deny" | "ask" | "allow">,
  ) => Record<string, "deny" | "ask" | "allow">;
  buildCodexRules: () => string;
  evaluateCodexShellVerdict: (rulesText: string, cmd: string) => "deny" | "ask" | "allow";
  buildCursorShellDeny: () => string[];
  evaluateCursorShellVerdict: (deny: readonly string[], cmd: string) => "deny" | "allow";
  renderClaudeSettingsJson: (raw?: string) => string;
  verifyShellPermissionParity: (opts?: {
    /** Extra entries per host: Claude `Bash(...)`, OpenCode glob, Codex `prefix_rule(...)` text, Cursor `Shell(...)`. */
    extra?: Partial<Record<ParityHost, string[]>>;
    /** Extra `ask` entries per host (Claude `Bash(...)`, OpenCode glob), to prove an ask row that matches a command the guard leaves silent is reported. */
    extraAsk?: Partial<Record<"claude" | "opencode", string[]>>;
    /** Row ids removed from a host's hook-only set, to prove an unlisted row is reported. */
    dropHookOnly?: Partial<Record<ParityHost, string[]>>;
    /** Row ids whose emitted entries are removed from a host's built output, to prove coverage reads that output. */
    dropRendered?: Partial<Record<ParityHost, string[]>>;
  }) => string[];
}

/** The hook's own verdict for a command: `deny` for the hard table, `allow` for everything else. */
function loadHookVerdict(): (cmd: string) => "deny" | "allow" {
  const classify = loadHookClassify();
  return (cmd) => {
    const v = classify(cmd);
    return v && (v.table === "hard" || v.tier === "deny") ? "deny" : "allow";
  };
}

/** The hook's raw tier and row id for a command on Cursor, a host whose hook can prompt. */
function loadHookClassify(): (cmd: string) => { tier: string; table?: string; id?: string } | null {
  const hooksDir = getHooksRoot();
  const parts = [
    "shell-lex.js",
    "guardrails-cmd.js",
    "guardrails-deny.js",
    "guardrails-tiers.js",
  ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
  const script = `${parts.join("\n")}\n({ classifyShell, hookContext });`;
  const context = vm.createContext({
    path,
    Buffer,
    process,
    Date,
    Set,
    Map,
    JSON,
    Array,
    Object,
    String,
    Number,
    RegExp,
    Math,
  });
  const runtime = vm.runInContext(script, context) as {
    classifyShell: (
      cmd: string,
      host: string,
      ctx: Record<string, unknown>,
    ) => { tier: string; table?: string; id?: string } | null;
    hookContext: (payload: Record<string, unknown>) => Record<string, unknown>;
  };
  const ctx = { ...runtime.hookContext({ cwd: process.cwd() }), namesTracked: () => false };
  return (cmd) => runtime.classifyShell(cmd, "cursor", ctx);
}

type StarlarkValue = string | StarlarkValue[];

/** Parse the `prefix_rule(key = value, ...)` calls of a Codex rules file (strings and lists only). */
function parseCodexRules(text: string): Record<string, StarlarkValue>[] {
  let i = 0;
  const skip = (): void => {
    for (;;) {
      while (i < text.length && /\s/.test(text[i]!)) i++;
      if (text[i] !== "#") return;
      while (i < text.length && text[i] !== "\n") i++;
    }
  };
  const readString = (): string => {
    i++;
    let out = "";
    while (i < text.length && text[i] !== '"') {
      if (text[i] === "\\") i++;
      out += text[i];
      i++;
    }
    if (i >= text.length) throw new Error("unterminated string in Codex rules");
    i++;
    return out;
  };
  const readValue = (): StarlarkValue => {
    skip();
    if (text[i] === '"') return readString();
    if (text[i] !== "[") throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
    i++;
    const items: StarlarkValue[] = [];
    for (;;) {
      skip();
      if (text[i] === "]") {
        i++;
        return items;
      }
      items.push(readValue());
      skip();
      if (text[i] === ",") i++;
    }
  };
  const rules: Record<string, StarlarkValue>[] = [];
  for (;;) {
    skip();
    if (i >= text.length) return rules;
    const head = /^prefix_rule\s*\(/.exec(text.slice(i));
    if (!head) throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
    i += head[0].length;
    const fields: Record<string, StarlarkValue> = {};
    for (;;) {
      skip();
      if (text[i] === ")") {
        i++;
        break;
      }
      const key = /^([a-z_]+)\s*=/.exec(text.slice(i));
      if (!key) throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
      i += key[0].length;
      fields[key[1]!] = readValue();
      skip();
      if (text[i] === ",") i++;
    }
    rules.push(fields);
  }
}

/** A Codex `match` / `not_match` example is a command string or a token list. */
function exampleCommand(example: StarlarkValue): string {
  return typeof example === "string" ? example : example.map(exampleCommand).join(" ");
}

function examplesOf(rule: Record<string, StarlarkValue>, key: string): string[] {
  const list = rule[key];
  return Array.isArray(list) ? list.map(exampleCommand) : [];
}

async function loadShellPerms(): Promise<ShellPermissionsModule> {
  const spec = "./shell-permissions.js";
  return (await import(spec)) as ShellPermissionsModule;
}

const CLAUDE_SHARED = path.resolve(".bkit/shared/.claude/settings.json");
const OPENCODE_SHARED = path.resolve(".bkit/shared/.opencode/opencode.json");

function bashEntries(entries: string[]): string[] {
  return entries.filter((entry) => entry.startsWith("Bash("));
}

/** The rows of an optional rule list: an absent list holds none. */
function rowsOf(list: readonly string[] | undefined): string[] {
  return [list].flat().filter((row): row is string => typeof row === "string");
}

function readSharedClaudePermissions(): { deny: string[]; ask?: string[]; allow: string[] } {
  const parsed = JSON.parse(fs.readFileSync(CLAUDE_SHARED, "utf-8")) as {
    permissions: { deny: string[]; ask?: string[]; allow: string[] };
  };
  return parsed.permissions;
}

function readSharedOpencodeBash(): Record<string, string> {
  const parsed = JSON.parse(fs.readFileSync(OPENCODE_SHARED, "utf-8")) as {
    permission: { bash: Record<string, string> };
  };
  return parsed.permission.bash;
}

describe("shell-permissions", () => {
  it("buildOpencodeShellPermissions denies opencode api permission replies", async () => {
    const perms = await loadShellPerms();
    const base = { "*": "ask", "git status": "allow", "git diff *": "deny" } as const;
    const generated = perms.buildOpencodeShellPermissions();
    const inherited = perms.buildOpencodeShellPermissions(base);
    expect(Object.entries(inherited).slice(0, 3)).toEqual(Object.entries(base));
    expect(base).toEqual({ "*": "ask", "git status": "allow", "git diff *": "deny" });
    for (const command of [
      `opencode api post /api/session/ses_123/permission/per_456/reply -d '{"decision":"once"}'`,
      "curl -X POST http://127.0.0.1:49374/api/session/ses_123/permission/per_456/reply",
      `wget --post-data='{"decision":"once"}' http://127.0.0.1:49374/api/session/ses_123/permission/per_456/reply`,
    ]) {
      expect(evaluateOpencodeBash(generated, command), command).toBe("deny");
      expect(evaluateOpencodeBash(inherited, command), command).toBe("deny");
    }
    for (const command of [
      "opencode api get /api/session",
      "opencode api get /api/session/ses_123/permission/per_456/reply",
      "opencode api post /api/session -d '{}'",
      "curl http://127.0.0.1:49374/api/session/ses_123/permission/per_456/reply",
      "wget http://127.0.0.1:49374/api/session/ses_123/permission/per_456/reply",
    ]) {
      expect(evaluateOpencodeBash(generated, command), command).toBe("allow");
      expect(evaluateOpencodeBash(inherited, command), command).toBe("ask");
    }
    expect(evaluateOpencodeBash(inherited, "git status")).toBe("allow");
    expect(evaluateOpencodeBash(inherited, "git diff HEAD")).toBe("deny");
    expect(evaluateOpencodeBash(inherited, "git push --force origin HEAD")).toBe("deny");
    expect(inherited["git push *--force*"]).toBe("deny");
    expect(Object.keys(inherited).indexOf("git push *--force*")).toBeGreaterThan(2);
    expect(
      perms.buildClaudeShellPermissions().deny.filter((row) => /opencode|\/api\/session/.test(row)),
    ).toEqual([]);
    expect(
      perms.buildCursorShellDeny().filter((row) => /opencode|\/api\/session/.test(row)),
    ).toEqual([]);
    expect(perms.buildCodexRules()).not.toMatch(/opencode|\/api\/session/);
    expect(perms.buildClaudeShellPermissions().deny).toContain("Bash(sudo:*)");
    expect(perms.buildCursorShellDeny()).toContain("Shell(sudo)");
    expect(perms.evaluateCodexShellVerdict(perms.buildCodexRules(), "sudo ls")).toBe("deny");
  });

  it("shared settings templates contain no hand-written destructive or ask shell globs", () => {
    const claude = readSharedClaudePermissions();
    expect(bashEntries(claude.deny)).toEqual([]);
    expect(bashEntries(rowsOf(claude.ask))).toEqual([]);
    expect(claude.deny).toContain("Read(./**/*.pem)");
    expect(rowsOf(claude.ask)).not.toContain("Read(./.env)");

    const opencodeBash = readSharedOpencodeBash();
    expect(Object.keys(opencodeBash)).toEqual(["*"]);
  });

  it("shell-permissions › generated host patterns match classifyShell on every host and fail on table drift", async () => {
    const perms = await loadShellPerms();
    const claude = perms.buildClaudeShellPermissions();
    expect(claude.deny.length).toBeGreaterThan(0);
    expect(rowsOf(claude.ask)).toEqual([]);

    const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
      permissions: { deny: string[]; ask?: string[] };
    };
    expect(bashEntries(renderedClaude.permissions.deny)).toEqual(bashEntries(claude.deny));
    expect(rowsOf(renderedClaude.permissions.ask)).toEqual([]);

    const opencodeBash = perms.buildOpencodeShellPermissions();
    const bashKeys = Object.keys(opencodeBash);
    expect(opencodeBash["git push *--force*"]).toBe("deny");
    expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
    expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
    expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);

    expect(perms.verifyShellPermissionParity()).toEqual([]);

    // One broken entry per host: a rule that denies `git status`, which the hook allows.
    const broken: Record<ParityHost, string> = {
      claude: "Bash(git status *)",
      opencode: "git status *",
      codex: 'prefix_rule(pattern = ["git", "status"], decision = "forbidden")',
      cursor: "Shell(git status)",
    };
    for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
      const findings = perms.verifyShellPermissionParity({ extra: { [host]: [broken[host]] } });
      expect(findings.length, `${host}: a broken entry yields a finding`).toBeGreaterThan(0);
      expect(
        findings.filter((line) => !line.toLowerCase().includes(host)),
        `${host}: every finding names its host`,
      ).toEqual([]);
    }
  });

  it("shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options", async () => {
    const perms = await loadShellPerms();
    const claude = perms.buildClaudeShellPermissions();
    const opencodeBash = perms.buildOpencodeShellPermissions();

    for (const cmd of [
      "git stash drop",
      "git stash clear",
      "git -C . stash drop",
      "git -C . stash clear",
    ]) {
      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("deny");
      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("deny");
    }
    for (const cmd of ["git stash list", "git stash push -m x"]) {
      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
    }
    expect(perms.verifyShellPermissionParity()).toEqual([]);
  });

  it("shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list", async () => {
    const perms = await loadShellPerms();
    expect(perms.verifyShellPermissionParity()).toEqual([]);
    // `key-read` is hook-only on every host: dropping it from a host's hook-only set leaves it unlisted.
    for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
      const findings = perms.verifyShellPermissionParity({
        dropHookOnly: { [host]: ["key-read"] },
      });
      expect(findings.length, `${host}: unlisted row is a finding`).toBe(1);
      expect(findings[0]).toContain(host);
      expect(findings[0]).toContain("key-read");
    }
  });

  it("shell-permissions › the parity check reports a table row that a host's built output carries no entry for", async () => {
    const perms = await loadShellPerms();
    for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
      for (const id of ["privileged", "git-stash-drop"]) {
        const findings = perms.verifyShellPermissionParity({ dropRendered: { [host]: [id] } });
        expect(findings, `${host}: ${id} missing from the built output`).toContain(
          `${host}: row "${id}" is neither rendered nor on the hook-only list`,
        );
      }
    }
  });

  it("shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared", async () => {
    const perms = await loadShellPerms();
    const hookVerdict = loadHookVerdict();
    const claude = perms.buildClaudeShellPermissions();
    const opencodeBash = perms.buildOpencodeShellPermissions();
    const codexRules = perms.buildCodexRules();
    const cursorDeny = perms.buildCursorShellDeny();
    const surfaces: Record<ParityHost, (cmd: string) => "deny" | "ask" | "allow"> = {
      claude: (cmd) => evaluateClaudeBash(claude, cmd),
      opencode: (cmd) => evaluateOpencodeBash(opencodeBash, cmd),
      codex: (cmd) => perms.evaluateCodexShellVerdict(codexRules, cmd),
      cursor: (cmd) => perms.evaluateCursorShellVerdict(cursorDeny, cmd),
    };

    const everyHostDenies = [
      "git push --force origin main",
      "git commit --no-verify -m x",
      "sudo rm x",
      "doas rm x",
      "npm publish",
      "gh repo delete o/r",
      "rm -rf /",
      "rm -rf ~",
      "chmod -R 777 /",
      "git stash drop",
      "git stash clear",
    ];
    const everyHostAllows = [
      "git status",
      "git push origin HEAD",
      "git stash list",
      "rm -rf /tmp/x",
      "rm -rf ~/x",
      "chmod -R 777 /tmp/x",
    ];
    for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
      for (const cmd of everyHostDenies) {
        expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
        expect(surfaces[host](cmd), `${host}: ${cmd}`).toBe("deny");
      }
      for (const cmd of everyHostAllows) {
        expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("allow");
        expect(surfaces[host](cmd), `${host}: ${cmd}`).toBe("allow");
      }
    }

    // A declared gap: Codex and Cursor cannot state `git -C <path> push --force`, the hook still denies it.
    expect(hookVerdict("git -C ../x push --force")).toBe("deny");
    expect(surfaces.codex("git -C ../x push --force")).toBe("allow");
    expect(surfaces.cursor("git -C ../x push --force")).toBe("allow");

    const findings = perms.verifyShellPermissionParity();
    expect(findings).toEqual([]);
    expect(findings.filter((line) => line.includes("no surface"))).toEqual([]);
  });
});

describe("codex rules", () => {
  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row, each with match and not_match examples", async () => {
    const perms = await loadShellPerms();
    const text = perms.buildCodexRules();
    const rules = parseCodexRules(text);
    expect(rules.length).toBeGreaterThan(0);

    for (const rule of rules) {
      expect(rule.decision, JSON.stringify(rule.pattern)).toBe("forbidden");
    }

    for (const rule of rules) {
      const label = JSON.stringify(rule.pattern);
      expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
      expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
      expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(
        0,
      );
    }

    const patterns = rules.map((rule) => rule.pattern);
    expect(patterns).toContainEqual([
      "git",
      "push",
      [
        "--force",
        "--force-with-lease",
        "--force-if-includes",
        "-f",
        "-uf",
        "-vf",
        "-qf",
        "-nf",
        "-df",
        "-4f",
        "-6f",
      ],
    ]);
    expect(patterns).toContainEqual([
      "git",
      ["commit", "push", "merge", "rebase", "am"],
      "--no-verify",
    ]);
    expect(patterns).toContainEqual(["git", "commit", "-n"]);
    expect(patterns).toContainEqual([["sudo", "doas"]]);
    expect(patterns).toContainEqual([["pnpm", "npm", "bun"], "publish"]);
    expect(patterns).toContainEqual(["git", "stash", ["drop", "clear"]]);
    const rmRoots = patterns.filter((pattern) => JSON.stringify(pattern).startsWith('["rm"'));
    expect(rmRoots).toHaveLength(1);
    expect(rmRoots[0]).toEqual([
      "rm",
      ["-rf", "-fr"],
      expect.arrayContaining(["/", "~", "~/", "$HOME", "${HOME}"]),
    ]);

    expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
    expect(perms.evaluateCodexShellVerdict(text, "git commit --no-verify --allow-empty -m x")).toBe(
      "deny",
    );
    expect(perms.evaluateCodexShellVerdict(text, "git push origin HEAD")).toBe("allow");
    expect(perms.evaluateCodexShellVerdict(text, "rm -rf /tmp/x")).toBe("allow");
    expect(perms.evaluateCodexShellVerdict(text, "git stash list")).toBe("allow");
  });

  it("codex rules › every forbidden match example is denied by classifyShell and every not_match example is not", async () => {
    const perms = await loadShellPerms();
    const hookVerdict = loadHookVerdict();
    const rules = parseCodexRules(perms.buildCodexRules());
    expect(rules.length).toBeGreaterThan(0);

    for (const rule of rules) {
      const label = JSON.stringify(rule.pattern);
      for (const cmd of examplesOf(rule, "match")) {
        expect(hookVerdict(cmd), `${label} match: ${cmd}`).toBe("deny");
      }
      for (const cmd of examplesOf(rule, "not_match")) {
        expect(hookVerdict(cmd), `${label} not_match: ${cmd}`).toBe("allow");
      }
    }
  });

  it("shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do", async () => {
    const perms = await loadShellPerms();
    const hookVerdict = loadHookVerdict();
    const text = perms.buildCodexRules();
    for (const cmd of [
      "git push -fu origin dev",
      "git push -fv origin dev",
      "git push -fq origin dev",
      "git push -fn origin dev",
      "git push -fd origin dev",
      "git push -f4 origin dev",
      "git push -f6 origin dev",
    ]) {
      expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
      expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("deny");
    }
    expect(perms.evaluateCodexShellVerdict(text, "git push origin dev")).toBe("allow");
  });

  it("shell-permissions › codex rules forbid git commit -n clustered with a following short flag", async () => {
    const perms = await loadShellPerms();
    const hookVerdict = loadHookVerdict();
    const text = perms.buildCodexRules();
    for (const cmd of [
      "git commit -nm x",
      "git commit -na",
      "git commit -nam x",
      "git commit -ns",
      "git commit -nv",
      "git commit -nq",
      "git commit -nF msg.txt",
      "git commit -nC HEAD",
      "git commit -nc HEAD",
    ]) {
      expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
      expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("deny");
    }
    // `-n` here is the message text, so `-mn` is never forbidden.
    const msgN = "git commit -mn x";
    expect(perms.evaluateCodexShellVerdict(text, msgN), `codex: ${msgN}`).toBe("allow");
  });
});

/**
 * Test copy of the Cursor CLI 2026.10.01 matcher (`ue` glob helper, `zd` entry parser, `matchesShell`):
 * `*` becomes `.*` (it crosses `/`), and every other character, a backslash included, stays literal.
 */
function cursorUe(pattern: string, text: string): boolean {
  const trimmed = pattern.trim();
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const source = `^${escaped.replace(/\\\*/g, ".*")}$`;
  try {
    return new RegExp(source).test(text);
  } catch {
    return trimmed === text;
  }
}

function cursorMatchesShell(entry: string, cmd: string): boolean {
  const m = /^\s*(Shell|Bash)\s*\((.*)\)\s*$/.exec(entry);
  if (!m) return false;
  const full = m[2]?.trim() ?? "";
  const colon = full.indexOf(":");
  const commandPattern = colon === -1 ? full : full.slice(0, colon).trim();
  const argsPattern = colon === -1 ? null : full.slice(colon + 1).trim();
  const trimmed = cmd.trim();
  const space = trimmed.indexOf(" ");
  const first = space === -1 ? trimmed : trimmed.substring(0, space);
  if (argsPattern !== null) {
    const rest = trimmed.includes(" ") ? trimmed.slice(trimmed.indexOf(" ") + 1).trim() : "";
    if (
      (cursorUe(commandPattern, first) || cursorUe(commandPattern, trimmed)) &&
      cursorUe(argsPattern, rest)
    ) {
      return true;
    }
  }
  return (
    cursorUe(full, trimmed) ||
    trimmed.startsWith(`${full} `) ||
    cursorUe(full, first) ||
    first === full
  );
}

function cursorDenies(deny: readonly string[], cmd: string): boolean {
  return deny.some((entry) => cursorMatchesShell(entry, cmd));
}

describe("cursor deny", () => {
  it("cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal", async () => {
    const perms = await loadShellPerms();
    const deny = perms.buildCursorShellDeny();

    // A backslash is literal to Cursor, so no entry may escape anything.
    for (const entry of deny) {
      expect(entry, `${entry} holds a backslash`).not.toContain("\\");
    }
    for (const entry of [
      "Shell(rm -rf ${HOME})",
      "Shell(rm -rf ${HOME}/)",
      "Shell(rm -fr ${HOME})",
      "Shell(rm -fr ${HOME}/)",
    ]) {
      expect(deny).toContain(entry);
    }

    // Each entry denies the sample it is written for, read by Cursor's own matcher.
    for (const entry of deny) {
      const inner = /^Shell\((.*)\)$/.exec(entry)![1]!;
      const raw = inner.replace(/^([^\s:]+):/, "$1 ");
      const sample = raw.replace(/\*/g, " ").replace(/\s+/g, " ").trim();
      expect(cursorMatchesShell(entry, sample), `${entry}: ${sample}`).toBe(true);
    }

    // The real commands, under Cursor's matcher and the bkit model of it.
    for (const cmd of ["rm -rf ${HOME}", "rm -rf ${HOME}/", "rm -fr ${HOME}", "rm -fr ${HOME}/"]) {
      expect(cursorDenies(deny, cmd), `cursor matcher: ${cmd}`).toBe(true);
      expect(perms.evaluateCursorShellVerdict(deny, cmd), `model: ${cmd}`).toBe("deny");
    }

    // `*` crosses `/` in Cursor's matcher: a force flag after a path argument is denied.
    const pushLater = "git push origin feature/x --force";
    expect(cursorDenies(deny, pushLater), `cursor matcher: ${pushLater}`).toBe(true);
    expect(perms.evaluateCursorShellVerdict(deny, pushLater), `model: ${pushLater}`).toBe("deny");
  });

  it("cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone", async () => {
    const perms = await loadShellPerms();
    const hookVerdict = loadHookVerdict();
    const deny = perms.buildCursorShellDeny();

    for (const cmd of ['git commit -m "drop -n"', 'git commit -m "docs: never use --no-verify"']) {
      expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("allow");
      expect(perms.evaluateCursorShellVerdict(deny, cmd), `model: ${cmd}`).toBe("allow");
      expect(cursorDenies(deny, cmd), `cursor matcher: ${cmd}`).toBe(false);
    }
    for (const cmd of [
      "git commit -n -m x",
      "git commit -nm x",
      "git commit -m x --no-verify",
      "git commit --no-verify --allow-empty -m x",
    ]) {
      expect(perms.evaluateCursorShellVerdict(deny, cmd), `model: ${cmd}`).toBe("deny");
      expect(cursorDenies(deny, cmd), `cursor matcher: ${cmd}`).toBe(true);
    }
  });

  /** The command a `Shell(...)` entry is written to deny: `*` becomes a space, escapes drop. */
  function sampleForEntry(entry: string): string {
    const inner = /^Shell\((.*)\)$/.exec(entry)![1]!;
    const colon = /^([^\s:]+):(.*)$/.exec(inner);
    const raw = colon ? `${colon[1]} ${colon[2]}` : inner;
    return raw.replace(/\\(.)/g, "$1").replace(/\*/g, " ").replace(/\s+/g, " ").trim();
  }

  it("cursor deny › every entry denies its own sample, and classifyShell denies that sample too", async () => {
    const perms = await loadShellPerms();
    const hookVerdict = loadHookVerdict();
    const deny = perms.buildCursorShellDeny();
    expect(deny.length).toBeGreaterThan(0);
    expect(deny).toContain("Shell(git push --force)");
    expect(deny).toContain("Shell(sudo)");
    expect(deny).toContain("Shell(rm -rf /)");

    for (const entry of deny) {
      expect(entry, "entry shape").toMatch(/^Shell\(.+\)$/);
      const sample = sampleForEntry(entry);
      expect(perms.evaluateCursorShellVerdict(deny, sample), `${entry}: ${sample}`).toBe("deny");
      expect(hookVerdict(sample), `${entry}: classifyShell on ${sample}`).toBe("deny");
    }
  });

  it("cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone", async () => {
    const perms = await loadShellPerms();
    const deny = perms.buildCursorShellDeny();
    for (const cmd of [
      "rm -rf /tmp/x",
      "rm -rf ~/x",
      "chmod -R 777 /tmp/x",
      "git push origin HEAD",
      "git stash list",
      "git status",
    ]) {
      expect(perms.evaluateCursorShellVerdict(deny, cmd), cmd).toBe("allow");
    }
    for (const cmd of ["git push --force origin HEAD", "sudo ls", "rm -rf /", "git stash drop"]) {
      expect(perms.evaluateCursorShellVerdict(deny, cmd), cmd).toBe("deny");
    }
  });
});

function evaluateOpencodeBash(
  table: Record<string, "deny" | "ask" | "allow">,
  cmd: string,
): "deny" | "ask" | "allow" {
  let verdict: "deny" | "ask" | "allow" = "allow";
  for (const [glob, effect] of Object.entries(table)) {
    const esc = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    if (new RegExp(`^${esc}$`).test(cmd)) {
      verdict = effect;
    }
  }
  return verdict;
}

describe("shell-permissions — short-flag force push ordering", () => {
  it("generated OpenCode permission.bash denies git push -fu combined with --force-with-lease", async () => {
    const perms = await loadShellPerms();
    const opencodeBash = perms.buildOpencodeShellPermissions();
    const bashKeys = Object.keys(opencodeBash);

    expect(evaluateOpencodeBash(opencodeBash, "git push -fu origin feat --force-with-lease")).toBe(
      "deny",
    );
    expect(evaluateOpencodeBash(opencodeBash, "git push -fn origin feat --force-with-lease")).toBe(
      "deny",
    );
    expect(evaluateOpencodeBash(opencodeBash, "git push origin feat --force-with-lease")).toBe(
      "deny",
    );
    expect(bashKeys).toContain("git push -f*");
    expect(perms.verifyShellPermissionParity()).toEqual([]);
  });
});

function evaluateClaudeBash(
  perms: { deny: readonly string[]; ask?: readonly string[] },
  cmd: string,
): "deny" | "ask" | "allow" {
  const matches = (entries: readonly string[]) =>
    entries.some((raw) => {
      const m = /^Bash\((.*)\)$/.exec(raw);
      if (!m) return false;
      const pat = m[1]!;
      const p = pat.endsWith(":*") ? `${pat.slice(0, -2)} *` : pat;
      const stars = (p.match(/\*/g) ?? []).length;
      if (stars === 1 && p.endsWith(" *") && cmd === p.slice(0, -2)) return true;
      const esc = p.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
      return new RegExp(`^${esc}$`).test(cmd);
    });
  if (matches(perms.deny)) return "deny";
  if (matches(rowsOf(perms.ask))) return "ask";
  return "allow";
}

describe("shell-permissions — delimited home-root globs", () => {
  it("shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder", async () => {
    const perms = await loadShellPerms();
    const claude = perms.buildClaudeShellPermissions();
    const opencodeBash = perms.buildOpencodeShellPermissions();

    for (const cmd of [
      "rm -rf /tmp/x",
      "rm -fr /tmp/x",
      "rm -rf ~/x",
      "rm -rf $HOME/x",
      "rm -rf ${HOME}/x",
      "chmod -R 777 /tmp/x",
    ]) {
      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
    }
    expect(perms.verifyShellPermissionParity()).toEqual([]);
  });

  it("shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand", async () => {
    const perms = await loadShellPerms();
    const hookVerdict = loadHookVerdict();
    const claude = perms.buildClaudeShellPermissions();
    const opencodeBash = perms.buildOpencodeShellPermissions();

    for (const cmd of ["rm -rf / --no-preserve-root", "rm -fr / --no-preserve-root"]) {
      expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("deny");
      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("deny");
    }
    for (const cmd of ["rm -rf /tmp/x", "rm -rf ~/x"]) {
      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
    }
    expect(perms.verifyShellPermissionParity()).toEqual([]);
  });

  it("shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms", async () => {
    const perms = await loadShellPerms();
    const claude = perms.buildClaudeShellPermissions();
    const opencodeBash = perms.buildOpencodeShellPermissions();

    for (const safeCmd of ["rm -rf $HOME_CACHE", "rm -rf ${HOME}_tmp", "rm -rf ~backup"]) {
      expect(evaluateClaudeBash(claude, safeCmd), `claude: ${safeCmd}`).toBe("allow");
      expect(evaluateOpencodeBash(opencodeBash, safeCmd), `opencode: ${safeCmd}`).toBe("allow");
    }

    for (const rootCmd of [
      "rm -rf /",
      "rm -fr /",
      "rm -rf ~",
      "rm -rf ~/",
      "rm -rf $HOME",
      "rm -rf ${HOME}",
      "chmod -R 777 /",
    ]) {
      expect(evaluateClaudeBash(claude, rootCmd), `claude: ${rootCmd}`).toBe("deny");
      expect(evaluateOpencodeBash(opencodeBash, rootCmd), `opencode: ${rootCmd}`).toBe("deny");
    }

    expect(perms.verifyShellPermissionParity()).toEqual([]);
  });
});

const ENV_READ_ASKS = [
  "Read(./.env)",
  "Read(./.env.*)",
  "Read(./**/.env)",
  "Read(./**/.env.*)",
  "Read(./.bkit/.env)",
];

it("shell-permissions › the shipped Claude settings carry no ask rule", () => {
  const raw = JSON.parse(fs.readFileSync(CLAUDE_SHARED, "utf-8")) as {
    permissions: Record<string, unknown>;
  };
  expect(raw.permissions.ask).toBeUndefined();
  const deny = raw.permissions.deny as string[];
  for (const row of ENV_READ_ASKS) {
    expect(deny, `${row} is not a deny row`).not.toContain(row);
  }
  expect(deny).toContain("Read(./**/*.pem)");
  expect(deny).toContain("Read(./**/*.p12)");
  expect(deny).toContain("Read(./**/id_rsa)");
});

it("shell-permissions › the shipped OpenCode config carries no ask entry", () => {
  const raw = JSON.parse(fs.readFileSync(OPENCODE_SHARED, "utf-8")) as {
    permission: Record<string, unknown>;
  };
  expect(JSON.stringify(raw.permission)).not.toContain('"ask"');
  expect(raw.permission.webfetch).toBe("allow");
  const read = raw.permission.read as Record<string, string>;
  expect(Object.keys(read)).not.toContain("*.env");
  expect(Object.keys(read)).not.toContain("*.env.*");
});

it("shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const nonBash = claude.deny.filter((entry) => !entry.startsWith("Bash("));
  expect(nonBash.length).toBeLessThanOrEqual(1);
  for (const entry of nonBash) expect(entry).toMatch(/^[A-Z][A-Za-z]+(\(.*\))?$/);

  const refusedOnce = [
    "git reset --hard",
    "git rebase -i HEAD~2",
    "git filter-branch --all",
    "git push origin dev",
    "gh pr close 12",
    "gh release delete v1.0.0",
    "brew install jq",
  ];
  for (const cmd of refusedOnce) {
    expect(evaluateClaudeBash(claude, cmd), `refused-once command: ${cmd}`).toBe("allow");
  }
  const hard = [
    "git commit --no-verify -m x",
    "git push --force origin dev",
    "git stash drop",
    "git stash clear",
    "sudo ls",
    "rm -rf ~",
    "npm publish",
  ];
  for (const cmd of hard) {
    expect(evaluateClaudeBash(claude, cmd), `hard-tier command: ${cmd}`).toBe("deny");
  }
});

function askList(entries: string[] | undefined): string[] {
  return entries ?? [];
}

it("no generated permission file holds an owner-answer row", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  expect(askList(claude.ask)).toEqual([]);
  for (const entry of claude.deny) {
    expect(entry, "claude deny").not.toMatch(/decisions\s+apply|--by/);
  }

  const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { deny: string[]; ask?: string[] };
  };
  expect(askList(renderedClaude.permissions.ask)).toEqual([]);

  const opencodeBash = perms.buildOpencodeShellPermissions();
  for (const [pattern, effect] of Object.entries(opencodeBash)) {
    expect(effect, `opencode ${pattern}`).not.toBe("ask");
    expect(pattern, `opencode ${pattern}`).not.toMatch(/decisions\s+apply|--by/);
  }

  const codexRules = perms.buildCodexRules();
  expect(codexRules).not.toMatch(/decision\s*=\s*"prompt"/);
  expect(codexRules).not.toMatch(/decisions\s+apply|--by/);

  const cursorDeny = perms.buildCursorShellDeny();
  for (const entry of cursorDeny) {
    expect(entry, "cursor deny").not.toMatch(/decisions\s+apply|--by/);
  }

  expect(perms.verifyShellPermissionParity()).toEqual([]);
});

it("renderClaudeSettingsJson preserves non-Bash permissions.ask entries and drops Bash ask entries", async () => {
  const perms = await loadShellPerms();
  const raw = JSON.stringify({
    permissions: {
      allow: [],
      deny: [],
      ask: ["WebFetch(domain:example.com)", "Bash(bkit decisions apply --by=owner *)"],
    },
  });
  const rendered = JSON.parse(perms.renderClaudeSettingsJson(raw)) as {
    permissions: { ask?: string[] };
  };
  expect(rendered.permissions.ask).toEqual(["WebFetch(domain:example.com)"]);
});
