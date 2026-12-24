import * as fs from "node:fs";
import * as os from "node:os";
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
  buildGrokAskRows: () => string[];
  writeGrokAskArtifact: (
    cwd: string,
    dryRun: boolean,
  ) => { path: string; wrote: boolean; missing: string[]; refused: string | null };
  removeGrokAskRows: (
    cwd: string,
    dryRun: boolean,
  ) => { outcome: "none" | "stripped" | "deleted"; refused: string | null };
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

/** Every CLI form of an owner answer: bare, path, `cli.js`, a shell variable, both flag spellings. */
const OWNER_APPLY_COMMANDS = [
  "bkit decisions apply --by=owner",
  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
  "bkit decisions apply --file=d.md --answer=Q1=A --by=owner",
  "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
  "bkit decisions apply --file=d.md --answer=Q1=A --by owner",
  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --file=d.md --by owner --answer=Q1=A",
  '"$B" decisions apply --file=d.md --by=owner --answer=Q1=A',
];

/** Answers by anyone but the owner: no ask row applies to them. */
const NON_OWNER_APPLY_COMMANDS = [
  "bkit decisions apply --by=worker --file=d.md --answer=Q1=A",
  "bkit decisions apply --file=d.md --by headless --answer=Q1=A",
  "bkit decisions apply --by=manager --file=d.md --answer=Q1=A",
  "bkit decisions list",
];

/**
 * The anchored owner-answer ask rows: each Claude row and OpenCode glob starts with a bkit
 * program form (never a bare `*`) and ends in one of the four flag shapes of either spelling.
 */
const ANCHORED_OWNER_ASK_ROW =
  /^Bash\((?!\*)[^)]*decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?\)$/;
const ANCHORED_OWNER_ASK_GLOB =
  /^(?!\*)[^]*decisions apply (?:\* )?(?:--by[= ]owner|--by=["']owner["']|"--by=owner"|--by=\$\*|--by="\$\*")(?: \*)?$/;

/** The rows a bare `bkit` program word gets: four shapes per flag spelling. */
const BARE_OWNER_ASK_ROWS = [
  "Bash(bkit decisions apply --by=owner)",
  "Bash(bkit decisions apply --by=owner *)",
  "Bash(bkit decisions apply * --by=owner)",
  "Bash(bkit decisions apply * --by=owner *)",
  "Bash(bkit decisions apply --by owner)",
  "Bash(bkit decisions apply --by owner *)",
  "Bash(bkit decisions apply * --by owner)",
  "Bash(bkit decisions apply * --by owner *)",
];

/** The bkit program forms that still get an owner-answer ask, in both flag spellings and after `cd … &&`. */
const ANCHORED_ASK_PROGRAMS = [
  "bkit",
  "./node_modules/.bin/bkit",
  "/repo/node_modules/.bin/bkit",
  '"/repo/node_modules/.bin/bkit"',
  "node /repo/node_modules/@cbartens/bkit/dist/cli.js",
  "node --import tsx /repo/.bkit/core/engine/cli.ts",
  "pnpm bkit",
  "pnpm exec bkit",
  "npx bkit",
];
const ANCHORED_ASK_COMMANDS = ANCHORED_ASK_PROGRAMS.flatMap((program) =>
  [
    `${program} decisions apply --by=owner`,
    `${program} decisions apply --file=d.md --by=owner --answer=Q1=A`,
    `${program} decisions apply --file=d.md --by owner --answer=Q1=A`,
    `${program} decisions apply --file=d.md --answer=Q1=A --by=owner`,
  ].flatMap((command) => [command, `cd /repo && ${command}`]),
);

/** Commands that only quote the owner-answer phrase in another program's arguments (probe data, never run). */
const QUOTE_ONLY_COMMANDS = [
  'echo "note bkit decisions apply --by=owner here" >> tmp/probe.md',
  'echo "note bkit decisions apply --file=d.md --by owner here" >> tmp/probe.md',
  'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
  'gh issue comment 1234 --body "run bkit decisions apply --by=owner --file=d.md"',
  "printf '%s\\n' \"bkit decisions apply --by=owner --file=d.md\" >> tmp/probe.md",
];

/**
 * The standard owner-answer form the Claude ask rows and OpenCode ask globs name: a double-quoted
 * absolute path ending in `/bkit`, then `decisions apply --by=owner` and the other flags, with or
 * without a `cd * && ` prefix. The guard refuses every other owner-answer spelling.
 */
const STANDARD_OWNER_ASK_ROW =
  /^Bash\((?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?\)$/;
const STANDARD_OWNER_ASK_GLOB =
  /^(?:cd \* && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: \*)?$/;
/** A probe command in the standard form. */
const STANDARD_OWNER_COMMAND =
  /^(?:cd [^;&|]+ && )?"\/[^"]*\/bkit" decisions apply --by=owner(?: [^;&|]*)?$/;

/** The program-form probes in the standard form, and the rest. */
const ANCHORED_ASK_COMMANDS_STANDARD = ANCHORED_ASK_COMMANDS.filter((cmd) =>
  STANDARD_OWNER_COMMAND.test(cmd),
);
const ANCHORED_ASK_COMMANDS_OTHER = ANCHORED_ASK_COMMANDS.filter(
  (cmd) => !STANDARD_OWNER_COMMAND.test(cmd),
);

/** Owner answers in the standard form, for a pinned bkit and a PATH bkit (probe data, never run). */
const STANDARD_OWNER_COMMANDS = [
  "/repo/node_modules/.bin/bkit",
  "/usr/local/bin/bkit",
  "/home/me/work/app/node_modules/.bin/bkit",
].flatMap((bkit) =>
  [
    `"${bkit}" decisions apply --by=owner`,
    `"${bkit}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
  ].flatMap((command) => [command, `cd /repo && ${command}`]),
);

/** Owner answers the guard refuses, so no ask row or glob names them (probe data, never run). */
const NON_STANDARD_OWNER_COMMANDS = [
  "bkit decisions apply --by=owner",
  "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  "bkit decisions apply --file=d.md --by=owner --answer=Q1=A",
  'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
  "./node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "/repo/node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
  '"/repo/node_modules/.bin/bkit" decisions apply --file=d.md --by=owner --answer=Q1=A',
  '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md --answer=Q1=A',
  '"/repo/node_modules/.bin/bkit" decisions apply --by="owner" --file=d.md --answer=Q1=A',
  "node /repo/node_modules/@cbartens/bkit/dist/cli.js decisions apply --by=owner --file=d.md",
  'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
  "pnpm bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "npx @cbartens/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  "cd /repo && bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  'cd /repo; "/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md',
  '"$B" decisions apply --by=owner --file=d.md --answer=Q1=A',
];

/** The commands a parity finding says no ask row or glob covers. */
function uncoveredFindingCommands(findings: readonly string[]): string[] {
  return findings.flatMap((line) => {
    const m = /no (?:row|glob) asks for "(.*)", which/.exec(line);
    return m ? [m[1] as string] : [];
  });
}

/** Fails unless every standard-form command asks and every other owner answer gets no ask. */
function expectOnlyStandardAsks(
  label: string,
  verdict: (cmd: string) => "deny" | "ask" | "allow",
): void {
  for (const cmd of STANDARD_OWNER_COMMANDS) {
    expect(verdict(cmd), `${label}: ${cmd}`).toBe("ask");
  }
  for (const cmd of NON_STANDARD_OWNER_COMMANDS) {
    expect(verdict(cmd), `${label}: ${cmd}`).toBe("allow");
  }
}

/** The Codex rules of `text` whose decision is `prompt`. */
function codexPromptRules(text: string): Record<string, StarlarkValue>[] {
  return parseCodexRules(text).filter((rule) => rule.decision === "prompt");
}

describe("shell-permissions", () => {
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
    const ownRows = rowsOf(claude.ask);
    for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
    for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
    expect(ownRows.length).toBeGreaterThan(0);
    expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));

    const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
      permissions: { deny: string[]; ask?: string[] };
    };
    expect(bashEntries(renderedClaude.permissions.deny)).toEqual(bashEntries(claude.deny));
    expect(rowsOf(renderedClaude.permissions.ask)).toEqual(rowsOf(claude.ask));

    const opencodeBash = perms.buildOpencodeShellPermissions();
    const bashKeys = Object.keys(opencodeBash);
    expect(opencodeBash["git push *--force*"]).toBe("deny");
    expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
    expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
    expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
    expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));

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
  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples", async () => {
    const perms = await loadShellPerms();
    const text = perms.buildCodexRules();
    const rules = parseCodexRules(text);
    expect(rules.length).toBeGreaterThan(0);

    const promptRules = rules.filter((rule) => rule.decision === "prompt");
    expect(promptRules.map((rule) => rule.pattern)).toEqual([
      ["npx", "bkit", "decisions", "apply", "--by=owner"],
      ["npx", "bkit", "decisions", "apply", "--by", "owner"],
    ]);
    for (const rule of rules.filter((r) => r.decision !== "prompt")) {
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

  it("codex rules › every forbidden match example is denied by classifyShell, every prompt match example is the owner-answer refusal, and every not_match example is not", async () => {
    const perms = await loadShellPerms();
    const hookVerdict = loadHookVerdict();
    const classify = loadHookClassify();
    const rules = parseCodexRules(perms.buildCodexRules());
    expect(rules.length).toBeGreaterThan(0);

    // a prompt rule names the bare form, which is not the standard form: the guard refuses it
    for (const rule of rules.filter((r) => r.decision === "prompt")) {
      const label = JSON.stringify(rule.pattern);
      for (const cmd of examplesOf(rule, "match")) {
        expect(classify(cmd), `${label} match: ${cmd}`).toMatchObject({
          tier: "deny",
          table: "hard",
          id: "decisions-apply-owner",
        });
      }
    }
    for (const rule of rules.filter((r) => r.decision !== "prompt")) {
      const label = JSON.stringify(rule.pattern);
      for (const cmd of examplesOf(rule, "match")) {
        expect(hookVerdict(cmd), `${label} match: ${cmd}`).toBe("deny");
      }
    }
    for (const rule of rules) {
      const label = JSON.stringify(rule.pattern);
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

it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { ask?: string[] };
  };
  for (const rows of [rowsOf(claude.ask), rowsOf(rendered.permissions.ask)]) {
    expect(rows.length).toBeGreaterThan(0);
    expect(new Set(rows).size).toBe(rows.length);
    for (const row of BARE_OWNER_ASK_ROWS) expect(rows, row).not.toContain(row);
    for (const row of rows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  }
  expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...rowsOf(claude.ask)].sort());

  const opencodeBash = perms.buildOpencodeShellPermissions();
  expect(Object.keys(opencodeBash)).not.toContain("curl *");
  expect(Object.keys(opencodeBash)).not.toContain("wget *");
  const effects = Object.entries(opencodeBash);
  const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
  expect(askGlobs.length).toBeGreaterThan(0);
  for (const glob of askGlobs) {
    expect(glob, `OpenCode ask glob ${glob}`).toMatch(ANCHORED_OWNER_ASK_GLOB);
    expect(glob, `OpenCode ask glob ${glob}`).toMatch(STANDARD_OWNER_ASK_GLOB);
    expect(glob.startsWith("*"), `OpenCode ask glob ${glob} starts with a bare *`).toBe(false);
  }
  expect(
    effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
  ).toBe(true);
  // OpenCode takes the last matching glob, so every ask glob comes before the first deny glob
  const effectOrder = Object.values(opencodeBash);
  const lastAsk = effectOrder.lastIndexOf("ask");
  const firstDeny = effectOrder.indexOf("deny");
  expect(firstDeny).toBeGreaterThanOrEqual(0);
  expect(lastAsk).toBeLessThan(firstDeny);
  // only the standard form asks; the bare form is left to the guard, which refuses it
  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("allow");
  expect(
    evaluateOpencodeBash(opencodeBash, '"/repo/node_modules/.bin/bkit" decisions apply --by=owner'),
  ).toBe("ask");
  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
  expect(
    evaluateOpencodeBash(
      opencodeBash,
      'sudo "/repo/node_modules/.bin/bkit" decisions apply --by=owner',
    ),
  ).toBe("deny");
  // bkit's own Claude ask rows name only the standard form, never a bare `*`
  for (const row of rowsOf(claude.ask)) {
    expect(row, `own ask row ${row}`).toMatch(ANCHORED_OWNER_ASK_ROW);
    expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  }
  expect(perms.verifyShellPermissionParity()).toEqual([]);
});

it("writes the decisions apply --by=owner ask row for every CLI form", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const ownRows = rowsOf(claude.ask);
  expect(ownRows.length).toBeGreaterThan(0);
  for (const row of BARE_OWNER_ASK_ROWS) expect(ownRows, row).not.toContain(row);
  for (const row of ownRows) expect(row, `own ask row ${row}`).toMatch(STANDARD_OWNER_ASK_ROW);
  // only the standard form, with and without `cd * && `, asks; the bare, `--by owner`,
  // path, `cli.js` and `"$B"` forms are left to the guard, which refuses them
  for (const cmd of OWNER_APPLY_COMMANDS) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
  }
  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
  }

  // the rendered settings carry the rows in permissions.ask and keep a non-bkit ask entry
  const raw = JSON.stringify({
    permissions: { allow: [], deny: [], ask: ["WebFetch(domain:example.com)"] },
  });
  const rendered = JSON.parse(perms.renderClaudeSettingsJson(raw)) as {
    permissions: { deny: string[]; ask?: string[] };
  };
  const askRows = rowsOf(rendered.permissions.ask);
  expect(askRows).toContain("WebFetch(domain:example.com)");
  for (const row of ownRows) expect(askRows, row).toContain(row);
  expect(askRows.filter((row) => row === ownRows[0])).toHaveLength(1);
  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
  // rendering twice does not duplicate a row
  const again = JSON.parse(perms.renderClaudeSettingsJson(JSON.stringify(rendered))) as {
    permissions: { ask?: string[] };
  };
  expect(rowsOf(again.permissions.ask)).toEqual(askRows);
});

it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner", async () => {
  const perms = await loadShellPerms();
  const text = perms.buildCodexRules();
  const prompts = codexPromptRules(text);
  expect(prompts.length).toBeGreaterThan(0);
  const patterns = prompts.map((rule) => rule.pattern);
  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by=owner"]);
  expect(patterns).toContainEqual(["npx", "bkit", "decisions", "apply", "--by", "owner"]);
  for (const rule of prompts) {
    const label = JSON.stringify(rule.pattern);
    expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
    expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
    expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(0);
    for (const cmd of examplesOf(rule, "match")) {
      expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} match: ${cmd}`).toBe("ask");
    }
    for (const cmd of examplesOf(rule, "not_match")) {
      expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} not_match: ${cmd}`).toBe(
        "allow",
      );
    }
  }
  // flag-first: a prefix rule matches from the first word
  for (const cmd of [
    "npx bkit decisions apply --by=owner",
    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
    "npx bkit decisions apply --by owner --file=d.md --answer=Q1=A",
  ]) {
    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
  }
  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("allow");
  }
  // a forbidden rule still denies
  expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");

  const opencodeBash = perms.buildOpencodeShellPermissions();
  // only the standard form asks; the bare, relative-path, `cli.js` and `"$B"` forms are left
  // to the guard hook, which refuses them
  for (const cmd of OWNER_APPLY_COMMANDS) {
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
  for (const cmd of NON_OWNER_APPLY_COMMANDS) {
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");

  // a command that only quotes the owner-answer phrase gets no prompt rule and no ask glob
  for (const cmd of QUOTE_ONLY_COMMANDS) {
    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex quote-only: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode quote-only: ${cmd}`).toBe("allow");
  }
  // the parity check holds the generated OpenCode ask globs to that: they report nothing, and a
  // leading-`*` ask glob that also asks for a quote-only command is reported for OpenCode
  expect(perms.verifyShellPermissionParity()).toEqual([]);
  const findings = perms.verifyShellPermissionParity({
    extraAsk: { opencode: ["*decisions apply --by=owner *"] },
  });
  expect(findings.length).toBeGreaterThan(0);
  expect(findings.every((line) => line.startsWith("opencode"))).toBe(true);
  expect(findings.join("\n")).toMatch(/opencode ask: .*(echo|git commit|gh issue comment|printf)/);
});

it("the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const opencodeBash = perms.buildOpencodeShellPermissions();
  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { deny: string[]; ask?: string[] };
  };
  // no row or glob starts with a bare `*`
  for (const row of rowsOf(claude.ask)) expect(row, row).toMatch(ANCHORED_OWNER_ASK_ROW);
  const askGlobs = Object.entries(opencodeBash)
    .filter(([, effect]) => effect === "ask")
    .map(([glob]) => glob);
  expect(askGlobs.length).toBeGreaterThan(0);
  for (const glob of askGlobs) expect(glob.startsWith("*"), `ask glob ${glob}`).toBe(false);
  // of the bkit program forms, only the standard form asks, on both hosts; `bkit`,
  // `./node_modules/.bin/bkit`, `pnpm bkit`, `npx bkit` and the rest are refused by the guard
  for (const cmd of ANCHORED_ASK_COMMANDS_STANDARD) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("ask");
    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("ask");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
  }
  for (const cmd of ANCHORED_ASK_COMMANDS_OTHER) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  expect(ANCHORED_ASK_COMMANDS_STANDARD.length).toBeGreaterThan(0);
  expect(ANCHORED_ASK_COMMANDS_OTHER).toContain("bkit decisions apply --by=owner");
  expect(ANCHORED_ASK_COMMANDS_OTHER).toContain("npx bkit decisions apply --by=owner");
  // a command that only quotes the phrase in another program's arguments gets no ask
  for (const cmd of QUOTE_ONLY_COMMANDS) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  // the deny globs still win: every ask glob comes before the first deny glob
  const effectOrder = Object.values(opencodeBash);
  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
  expect(perms.verifyShellPermissionParity()).toEqual([]);
});

it("verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent", async () => {
  const perms = await loadShellPerms();
  // the anchored rows report nothing
  expect(perms.verifyShellPermissionParity()).toEqual([]);
  // an owner-answer ask glob that starts with a bare `*` also asks for a command that only
  // quotes the phrase, which the guard leaves silent
  const findings = perms.verifyShellPermissionParity({
    extraAsk: {
      claude: ["Bash(*decisions apply --by=owner *)"],
      opencode: ["*decisions apply --by=owner *"],
    },
  });
  expect(findings.length).toBeGreaterThan(0);
  expect(findings.join("\n")).toMatch(/claude/);
  expect(findings.join("\n")).toMatch(/opencode/);
  expect(findings.join("\n")).toMatch(/echo|git commit|gh issue comment|printf/);
});

describe("shell-permissions — OpenCode --by=owner ask globs against deny globs", () => {
  it("the rendered OpenCode config denies sudo bkit decisions apply --by=owner", async () => {
    const perms = await loadShellPerms();
    const opencodeBash = perms.buildOpencodeShellPermissions();

    const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
    // the rendered map is what install writes: the shared source's base keys, then the generated ask and deny globs
    const sharedBash = readSharedOpencodeBash() as Record<string, "deny" | "ask" | "allow">;
    const renderedBash = perms.buildOpencodeShellPermissions(sharedBash);
    expect(Object.keys(renderedBash)[0]).toBe("*");
    expect(renderedBash["*"]).toBe("allow");
    // the generated globs and the rendered OpenCode config agree
    for (const [label, bash] of [
      ["generated", opencodeBash],
      ["rendered", renderedBash],
    ] as const) {
      expect(evaluateOpencodeBash(bash, "sudo bkit decisions apply --by=owner"), label).toBe(
        "deny",
      );
      expect(
        evaluateOpencodeBash(bash, "sudo bkit decisions apply --by owner --file=d.md"),
        label,
      ).toBe("deny");
      expect(evaluateOpencodeBash(bash, `sudo ${standard}`), label).toBe("deny");
      // only the standard form asks; the bare form is left to the guard, which refuses it
      expect(evaluateOpencodeBash(bash, standard), label).toBe("ask");
      expect(evaluateOpencodeBash(bash, "bkit decisions apply --by=owner"), label).toBe("allow");
    }
    expect(perms.verifyShellPermissionParity()).toEqual([]);
  });
});

it("the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { deny: string[]; ask?: string[] };
  };
  const opencodeBash = perms.buildOpencodeShellPermissions();
  const forms = [
    "node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
    "../node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
    '"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
    "node_modules/.bin/bkit decisions apply --file=d.md --by owner --answer=Q1=A",
    "cd /repo && node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
  ];
  // the relative path forms are not the standard form: the guard refuses them, and no row asks
  for (const cmd of forms) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  // the standard form, a double-quoted absolute path, asks
  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
  expectOnlyStandardAsks("rendered", (cmd) => evaluateClaudeBash(rendered.permissions, cmd));
  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
  // no row or glob starts with a bare `*`, and the deny globs still win
  for (const row of rowsOf(claude.ask)) {
    expect(/^Bash\(\*/.test(row), `own ask row ${row}`).toBe(false);
  }
  const askGlobs = Object.entries(opencodeBash)
    .filter(([, effect]) => effect === "ask")
    .map(([glob]) => glob);
  for (const glob of askGlobs) expect(glob.startsWith("*"), `ask glob ${glob}`).toBe(false);
  const effectOrder = Object.values(opencodeBash);
  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
  expect(
    evaluateOpencodeBash(opencodeBash, "sudo node_modules/.bin/bkit decisions apply --by=owner"),
  ).toBe("deny");
  expect(perms.verifyShellPermissionParity()).toEqual([]);
});

it("verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches", async () => {
  const perms = await loadShellPerms();
  expect(perms.verifyShellPermissionParity()).toEqual([]);
  const findings = perms.verifyShellPermissionParity({
    dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] },
  });
  const text = findings.join("\n");
  expect(findings.length).toBeGreaterThan(0);
  expect(text).toMatch(/claude/);
  expect(text).toMatch(/opencode/);
  // the reported forms are the standard form only: the guard refuses every other spelling
  const reported = uncoveredFindingCommands(findings);
  expect(reported.length).toBeGreaterThan(0);
  for (const cmd of reported) expect(cmd, cmd).toMatch(STANDARD_OWNER_COMMAND);
  expect(text).toMatch(/"\/[^"]*\/bkit" decisions apply --by=owner/);
  expect(text).not.toContain('"node_modules/.bin/bkit decisions apply --by=owner');
});

it("the owner-answer ask rows ask for a quoted or variable --by value", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { deny: string[]; ask?: string[] };
  };
  const opencodeBash = perms.buildOpencodeShellPermissions();
  // only the standard form's plain `--by=owner` first asks; a quoted value, `--by owner` and a
  // bare `bkit` are not the standard form, so the guard refuses them and no row asks
  const notStandard = [
    'bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
    'bkit decisions apply --file=d.md --answer=Q1=A --by="owner"',
    'bkit decisions apply --file=d.md --by="owner" --answer=Q1=A',
    'cd /repo && bkit decisions apply --by="owner" --file=d.md --answer=Q1=A',
    "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
    "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
    '"/repo/node_modules/.bin/bkit" decisions apply --by="owner" --file=d.md --answer=Q1=A',
    '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md --answer=Q1=A',
  ];
  for (const cmd of notStandard) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
  expect(evaluateClaudeBash(claude, standard)).toBe("ask");
  expect(evaluateClaudeBash(rendered.permissions, standard)).toBe("ask");
  expect(evaluateOpencodeBash(opencodeBash, standard)).toBe("ask");
  // the four spellings only an agent getting around the prompt writes are left to the hook
  const leftToHook = [
    "bkit decisions apply --by='owner' --file=d.md --answer=Q1=A",
    'bkit decisions apply "--by=owner" --file=d.md --answer=Q1=A',
    'bkit decisions apply --by="$WHO" --file=d.md --answer=Q1=A',
    "bkit decisions apply --by=$WHO --file=d.md --answer=Q1=A",
  ];
  for (const cmd of leftToHook) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  // a non-owner quoted value gets no ask
  for (const cmd of [
    'bkit decisions apply --by="worker" --file=d.md --answer=Q1=A',
    "bkit decisions apply --by='manager' --file=d.md --answer=Q1=A",
  ]) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  const effectOrder = Object.values(opencodeBash);
  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
  expect(perms.verifyShellPermissionParity()).toEqual([]);
});

it("the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { deny: string[]; ask?: string[] };
  };
  const opencodeBash = perms.buildOpencodeShellPermissions();
  const forms = [
    "pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
    "npx @cbartens/bkit decisions apply --by owner --file=d.md --answer=Q1=A",
    'node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A',
    '"node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A',
    "cd /repo; bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
    "cd /repo && pnpm -s bkit decisions apply --by owner --file=d.md --answer=Q1=A",
    "pnpm -s bkit decisions apply --file=d.md --answer=Q1=A --by=owner",
  ];
  // these forms are not the standard form: the guard refuses them, and no row or glob asks
  for (const cmd of forms) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  // no row or glob starts with a bare `*`, and the deny globs still win
  for (const row of rowsOf(claude.ask)) {
    expect(/^Bash\(\*/.test(row), `own ask row ${row}`).toBe(false);
  }
  const effectOrder = Object.values(opencodeBash);
  expect(effectOrder.lastIndexOf("ask")).toBeLessThan(effectOrder.indexOf("deny"));
  // the parity check runs only the standard form through the rows and finds none missing
  expect(perms.verifyShellPermissionParity()).toEqual([]);
  const findings = perms.verifyShellPermissionParity({
    dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] },
  });
  const text = findings.join("\n");
  expect(text).not.toContain("pnpm -s bkit decisions apply --by=owner");
  expect(text).not.toContain("npx @cbartens/bkit decisions apply --by=owner");
  const reported = uncoveredFindingCommands(findings);
  expect(reported.length).toBeGreaterThan(0);
  for (const cmd of reported) expect(cmd, cmd).toMatch(STANDARD_OWNER_COMMAND);
});

it("the owner-answer ask rows name only the standard form on Claude and on OpenCode", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { deny: string[]; ask?: string[] };
  };
  const opencodeBash = perms.buildOpencodeShellPermissions();
  const claudeRows = rowsOf(claude.ask);
  const opencodeGlobs = Object.entries(opencodeBash)
    .filter(([, effect]) => effect === "ask")
    .map(([glob]) => glob);
  // every row and glob is the double-quoted absolute `/bkit` path with `--by=owner` first
  expect(claudeRows.length).toBeGreaterThan(0);
  expect(new Set(claudeRows).size).toBe(claudeRows.length);
  for (const row of claudeRows) expect(row, row).toMatch(STANDARD_OWNER_ASK_ROW);
  expect(rowsOf(rendered.permissions.ask).sort()).toEqual([...claudeRows].sort());
  expect(opencodeGlobs.length).toBeGreaterThan(0);
  expect(new Set(opencodeGlobs).size).toBe(opencodeGlobs.length);
  for (const glob of opencodeGlobs) expect(glob, glob).toMatch(STANDARD_OWNER_ASK_GLOB);
  // both with and without the `cd * && ` prefix
  expect(claudeRows.some((row) => row.startsWith('Bash("/'))).toBe(true);
  expect(claudeRows.some((row) => row.startsWith("Bash(cd * && "))).toBe(true);
  expect(opencodeGlobs.some((glob) => glob.startsWith('"/'))).toBe(true);
  expect(opencodeGlobs.some((glob) => glob.startsWith("cd * && "))).toBe(true);
  expectOnlyStandardAsks("claude", (cmd) => evaluateClaudeBash(claude, cmd));
  expectOnlyStandardAsks("opencode", (cmd) => evaluateOpencodeBash(opencodeBash, cmd));
});

const GROK_ROWS = [
  "'Bash(bkit decisions apply *--by=owner*)'",
  "'Bash(bkit decisions apply *--by owner*)'",
  "'Bash(npx *bkit decisions apply *--by=owner*)'",
  "'Bash(npx *bkit decisions apply *--by owner*)'",
  "'Bash(pnpm *bkit decisions apply *--by=owner*)'",
  "'Bash(pnpm *bkit decisions apply *--by owner*)'",
  "'Bash(node *cli.js decisions apply *--by=owner*)'",
  "'Bash(node *cli.js decisions apply *--by owner*)'",
];
const GROK_INLINE = GROK_ROWS.join(", ");
/** `rows` as the lines of a multi-line TOML list, each after `indent` and with a comma. */
const grokLines = (indent = "  ", rows: readonly string[] = GROK_ROWS): string =>
  rows.map((row) => `${indent}${row},\n`).join("");
/** The multi-line `ask` list bkit writes, under `key`. */
const grokAsk = (key = "ask"): string => `${key} = [\n${grokLines()}]\n`;

/** Consumer `.grok/config.toml` texts and what install turns each into; uninstall turns each back. */
const GROK_MERGES: Record<string, [before: string, after: string]> = {
  "no [permission] table": [
    '# mine ]\nmodel = "x" # [permission]\n',
    `# mine ]\nmodel = "x" # [permission]\n\n[permission]\n${grokAsk()}`,
  ],
  "an ask list in another table": [
    '[other]\nask = ["Bash(x)"]\n',
    `[other]\nask = ["Bash(x)"]\n\n[permission]\n${grokAsk()}`,
  ],
  "a table without ask": [
    '[permission] # keep\nallow = ["Bash(git *)"]\n\n[ui]\nx = 1\n',
    `[permission] # keep\n${grokAsk()}allow = ["Bash(git *)"]\n\n[ui]\nx = 1\n`,
  ],
  "a quoted, spaced table name and sub-tables": [
    '[ "permission" ]\nmode = "ask"\n[[permission.rules]]\naction = "deny"\n[permission.x]\nask = 1\n',
    `[ "permission" ]\n${grokAsk()}mode = "ask"\n[[permission.rules]]\naction = "deny"\n[permission.x]\nask = 1\n`,
  ],
  "a single-line ask list": [
    '[permission]\nask = ["Bash(rm [a]#*)", \'Bash(x ] # "y)\'] # note ]\n',
    `[permission]\nask = ["Bash(rm [a]#*)", 'Bash(x ] # "y)', ${GROK_INLINE}] # note ]\n`,
  ],
  "a single-line list with a trailing comma": [
    '[permission]\nask = [ "Bash(a)", ]\n',
    `[permission]\nask = [ "Bash(a)", ${GROK_INLINE}, ]\n`,
  ],
  "a multi-line list": [
    '[permission]\nask = [\n    "Bash(a)", # why ] #\n    # "Bash(off)",\n    "Bash(b)",\n] # end\nx = 1\n',
    `[permission]\nask = [\n    "Bash(a)", # why ] #\n    # "Bash(off)",\n    "Bash(b)",\n${grokLines("    ")}] # end\nx = 1\n`,
  ],
  "a multi-line list with no trailing comma": [
    '[permission]\nask = [\n\t"Bash(a)",\n\t"Bash(b)" # last\n\t# ]\n]\n',
    `[permission]\nask = [\n\t"Bash(a)",\n\t"Bash(b)", # last\n\t# ]\n${grokLines("\t").slice(0, -2)}\n]\n`,
  ],
  "a dotted ask key": [
    'permission.ask = ["Bash(a)"]\n[ui]\nx = 1\n',
    `permission.ask = ["Bash(a)", ${GROK_INLINE}]\n[ui]\nx = 1\n`,
  ],
  "dotted keys without ask": [
    'permission.allow = ["Bash(a)"]\n\n[ui]\nx = 1\n',
    `permission.allow = ["Bash(a)"]\n${grokAsk("permission.ask")}\n[ui]\nx = 1\n`,
  ],
  "an inline table with ask": [
    'permission = { ask = ["Bash(a)"], deny = [] }\n',
    `permission = { ask = ["Bash(a)", ${GROK_INLINE}], deny = [] }\n`,
  ],
  "an inline table without ask": [
    "permission = { deny = [] }\n",
    `permission = { ask = [${GROK_INLINE}], deny = [] }\n`,
  ],
  "strings that look like tables": [
    'a = \'\'\'\n[permission]\nask = [\n\'\'\'\nb = """x \\""" ] #"""\nc = 1979-05-27 07:32:00\n[d."e.f"]\ng = [[1, 2], [{ h = \'#\' }]]\n',
    `a = '''\n[permission]\nask = [\n'''\nb = """x \\""" ] #"""\nc = 1979-05-27 07:32:00\n[d."e.f"]\ng = [[1, 2], [{ h = '#' }]]\n\n[permission]\n${grokAsk()}`,
  ],
};

it("writes the owner-answer ask rows into .grok/config.toml and keeps consumer content", async () => {
  const perms = await loadShellPerms();
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-grok-"));
  const file = path.join(cwd, ".grok", "config.toml");
  try {
    // no file: bkit's rows are all it holds, and uninstall deletes it
    expect(perms.writeGrokAskArtifact(cwd, true)).toMatchObject({ wrote: true, refused: null });
    expect(fs.existsSync(file)).toBe(false);
    expect(perms.writeGrokAskArtifact(cwd, false)).toEqual({
      path: ".grok/config.toml",
      wrote: true,
      missing: [],
      refused: null,
    });
    expect(fs.readFileSync(file, "utf-8")).toBe(`[permission]\n${grokAsk()}`);
    expect(perms.removeGrokAskRows(cwd, false)).toEqual({ outcome: "deleted", refused: null });
    expect(fs.existsSync(file)).toBe(false);
    for (const eol of ["\n", "\r\n"]) {
      for (const [form, texts] of Object.entries(GROK_MERGES)) {
        const label = `${form} ${JSON.stringify(eol)}`;
        const [before, after] = texts.map((text) => text.replaceAll("\n", eol)) as [string, string];
        fs.writeFileSync(file, before);
        expect(perms.writeGrokAskArtifact(cwd, false), label).toMatchObject({ wrote: true });
        expect(fs.readFileSync(file, "utf-8"), label).toBe(after);
        // a second run, and a check, find nothing to write
        expect(perms.writeGrokAskArtifact(cwd, false), label).toMatchObject({ wrote: false });
        expect(fs.readFileSync(file, "utf-8"), label).toBe(after);
        expect(perms.removeGrokAskRows(cwd, true), label).toMatchObject({ outcome: "stripped" });
        expect(fs.readFileSync(file, "utf-8"), label).toBe(after);
        expect(perms.removeGrokAskRows(cwd, false), label).toMatchObject({ outcome: "stripped" });
        expect(fs.readFileSync(file, "utf-8"), label).toBe(before);
        expect(perms.removeGrokAskRows(cwd, false), label).toMatchObject({ outcome: "none" });
      }
    }
    // an empty list, an empty inline table, a byte-order mark and a last line with no line end
    for (const [before, after] of [
      ["[permission]\nask = []\nx = 1\n", `[permission]\nask = [${GROK_INLINE}]\nx = 1\n`],
      ["permission = {}\n", `permission = { ask = [${GROK_INLINE}] }\n`],
      ["\uFEFFx = 1", `\uFEFFx = 1\n\n[permission]\n${grokAsk()}`],
      ["[permission]", `[permission]\n${grokAsk()}`],
    ] as const) {
      fs.writeFileSync(file, before);
      expect(perms.writeGrokAskArtifact(cwd, false).wrote, before).toBe(true);
      expect(fs.readFileSync(file, "utf-8"), before).toBe(after);
    }
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
});

it("replaces a stale Grok owner-answer row, adds a missing one and leaves the consumer's own rows", async () => {
  const perms = await loadShellPerms();
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-grok-"));
  const file = path.join(cwd, ".grok", "config.toml");
  fs.mkdirSync(path.dirname(file));
  const mine = [
    '"Bash(bkit decisions apply --by=owner)"',
    "'Bash(bkit decisions apply *--by=manager*)'",
    "'Bash(bkit status*)'",
  ];
  try {
    const stale = [
      '"Bash(bkit decisions apply *--by=owner)"',
      "'Bash(npx *bkit decisions apply *--by owner *)'",
    ];
    fs.writeFileSync(
      file,
      `[permission]\nask = [\n  ${stale[0]},\n  ${mine[0]}, # mine\n  ${mine[1]},\n  ${stale[1]}, # why\n  ${mine[2]},\n]\n`,
    );
    expect(perms.writeGrokAskArtifact(cwd, false).wrote).toBe(true);
    expect(fs.readFileSync(file, "utf-8")).toBe(
      `[permission]\nask = [\n  ${mine[0]}, # mine\n  ${mine[1]},\n  # why\n  ${mine[2]},\n${grokLines()}]\n`,
    );
    // one current row, in the other quote style, stays where it is; only the other rows are added
    const kept = '"Bash(bkit decisions apply *--by owner*)"';
    const added = GROK_ROWS.filter((_, k) => k !== 1);
    fs.writeFileSync(file, `[permission]\nask = [${stale[0]}, ${kept}, ${mine[0]}]\n`);
    expect(perms.writeGrokAskArtifact(cwd, true)).toMatchObject({
      wrote: true,
      missing: added.map((row) => row.slice(1, -1)),
    });
    perms.writeGrokAskArtifact(cwd, false);
    expect(fs.readFileSync(file, "utf-8")).toBe(
      `[permission]\nask = [${kept}, ${mine[0]}, ${added.join(", ")}]\n`,
    );
    expect(perms.removeGrokAskRows(cwd, false)).toMatchObject({ outcome: "stripped" });
    expect(fs.readFileSync(file, "utf-8")).toBe(`[permission]\nask = [${mine[0]}]\n`);
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
});

it("leaves a .grok/config.toml it cannot merge unchanged and names the rows to add", async () => {
  const perms = await loadShellPerms();
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-grok-"));
  const file = path.join(cwd, ".grok", "config.toml");
  fs.mkdirSync(path.dirname(file));
  const rows = perms.buildGrokAskRows();
  const refusals: Record<string, string | Buffer> = {
    "a list of permission tables": '[[permission]]\nask = ["Bash(a)"]\n',
    "an ask table": '[permission.ask]\nx = ["Bash(a)"]\n',
    "a dotted key under ask": "[permission]\nask.x = 1\n",
    "ask is a string": '[permission]\nask = "Bash(a)"\n',
    "permission is a string": 'permission = "x"\n',
    "two [permission] tables": "[permission]\nx = 1\n[permission]\ny = 2\n",
    "ask set twice": "[permission]\nask = []\nask = []\n",
    "an unclosed list": '[permission]\nask = ["Bash(a)"\n',
    "an unclosed string": '[permission]\nask = ["Bash(a)]\n',
    "text after a value": "[permission]\nx = 1 y = 2\n",
    "not TOML": "{ permission: 1 }\n",
    "bytes that are not UTF-8": Buffer.from([0x78, 0x20, 0x3d, 0x20, 0x27, 0xff, 0x27, 0x0a]),
  };
  try {
    for (const [form, content] of Object.entries(refusals)) {
      fs.writeFileSync(file, content);
      const before = fs.readFileSync(file);
      expect(perms.writeGrokAskArtifact(cwd, false), form).toEqual({
        path: ".grok/config.toml",
        wrote: false,
        missing: rows,
        refused: expect.any(String),
      });
      expect(perms.removeGrokAskRows(cwd, false), form).toMatchObject({ outcome: "none" });
      expect(fs.readFileSync(file).equals(before), form).toBe(true);
    }
    // a path that exists and cannot be read as a file
    fs.rmSync(file);
    fs.mkdirSync(file);
    expect(perms.writeGrokAskArtifact(cwd, false)).toMatchObject({
      wrote: false,
      missing: rows,
      refused: expect.stringContaining("EISDIR"),
    });
    expect(perms.removeGrokAskRows(cwd, false)).toEqual({
      outcome: "none",
      refused: expect.stringContaining("EISDIR"),
    });
    fs.rmdirSync(file);
    // `.grok` itself is a file, so its config can neither be read nor created
    const folder = path.dirname(file);
    fs.rmdirSync(folder);
    fs.writeFileSync(folder, "mine\n");
    expect(perms.writeGrokAskArtifact(cwd, false)).toMatchObject({
      wrote: false,
      missing: rows,
      refused: expect.stringContaining("ENOTDIR"),
    });
    expect(fs.readFileSync(folder, "utf-8")).toBe("mine\n");
    fs.rmSync(folder);
    fs.mkdirSync(folder);
    // bkit cannot tell whether such a file holds rows added by hand, and uninstall cannot remove them
    const byHand = `[[permission]]\nask = [${JSON.stringify(rows[0])}, ${GROK_ROWS.slice(1).join(", ")}]\n`;
    fs.writeFileSync(file, byHand);
    expect(perms.writeGrokAskArtifact(cwd, false)).toMatchObject({
      wrote: false,
      missing: rows,
      refused: expect.any(String),
    });
    expect(perms.removeGrokAskRows(cwd, false)).toEqual({
      outcome: "none",
      refused: expect.any(String),
    });
    expect(fs.readFileSync(file, "utf-8")).toBe(byHand);
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
});

/**
 * Grok's verdict for `cmd` from `Bash(<glob>)` ask rows, where `*` is any text. Grok matches each
 * command of a chain on its words: no quotes, one space between them, the program without its folder.
 */
function evaluateGrokAsk(rows: readonly string[], cmd: string): "ask" | "allow" {
  const commands = cmd.split(/\s*(?:&&|;)\s*/).map((part) => {
    const words = (part.match(/(?:"[^"]*"|'[^']*'|[^\s"'])+/g) ?? []).map((word) =>
      word.replace(/["']/g, ""),
    );
    return [path.basename(words[0] ?? ""), ...words.slice(1)].join(" ");
  });
  const asks = rows.some((row) => {
    const glob = row.replace(/^Bash\(|\)$/g, "");
    const source = glob.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replaceAll("*", ".*");
    return commands.some((command) => new RegExp(`^${source}$`).test(command));
  });
  return asks ? "ask" : "allow";
}

it("the Grok ask rows ask for every owner-answer spelling Grok normalizes", async () => {
  const perms = await loadShellPerms();
  expect(perms.buildGrokAskRows()).toEqual(GROK_ROWS.map((row) => row.slice(1, -1)));
  const verdict = (cmd: string) => evaluateGrokAsk(perms.buildGrokAskRows(), cmd);
  for (const cmd of [
    ...STANDARD_OWNER_COMMANDS,
    "bkit decisions apply --by=owner",
    "bkit decisions apply --file=d.md --by owner --answer=Q1=A",
    'bkit  decisions apply --by="owner" --file=d.md',
    "/repo/node_modules/.bin/bkit decisions apply --file=d.md --by=owner",
    '"/repo/node_modules/.bin/bkit" decisions apply --by owner --file=d.md',
    "npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
    "cd /repo && npx bkit decisions apply --file=d.md --by owner",
    "npx -y bkit decisions apply --by=owner --file=d.md",
    "npx @cbartens/bkit decisions apply --by=owner --file=d.md",
    "pnpm bkit decisions apply --by=owner --file=d.md",
    "pnpm exec bkit decisions apply --by=owner --file=d.md",
    "node ./node_modules/@cbartens/bkit/dist/cli.js decisions apply --by owner --file=d.md",
  ]) {
    expect(verdict(cmd), cmd).toBe("ask");
  }
  for (const cmd of [
    ...QUOTE_ONLY_COMMANDS,
    '"/repo/node_modules/.bin/bkit" decisions apply --by=manager --file=d.md --answer=Q1=A',
    'cd /repo && "/repo/node_modules/.bin/bkit" decisions apply --by=headless --file=d.md',
    "npx bkit decisions apply --by manager --file=d.md --answer=Q1=A",
    "pnpm exec bkit decisions apply --by=manager --file=d.md --answer=Q1=A",
    "node dist/cli.js decisions apply --by=headless --file=d.md",
  ]) {
    expect(verdict(cmd), cmd).toBe("allow");
  }
});

it("the widened owner-answer ask rows still give no ask for a command that only quotes the phrase", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { deny: string[]; ask?: string[] };
  };
  const opencodeBash = perms.buildOpencodeShellPermissions();
  const quoteOnly = [
    ...QUOTE_ONLY_COMMANDS,
    'echo "pnpm -s bkit decisions apply --by=owner here" >> tmp/probe.md',
    'echo "npx @cbartens/bkit decisions apply --by=owner here" >> tmp/probe.md',
    'git commit --allow-empty -m "docs: pnpm -s bkit decisions apply --by=owner needs the owner"',
    'git commit --allow-empty -m "docs: npx @cbartens/bkit decisions apply --by=owner needs the owner"',
    'gh issue comment 1234 --body "run pnpm -s bkit decisions apply --by=owner --file=d.md"',
    'gh issue comment 1234 --body "run npx @cbartens/bkit decisions apply --by=owner --file=d.md"',
    'echo "node_modules/.bin/bkit decisions apply --by=owner here" >> tmp/probe.md',
    'echo "bkit decisions apply --by=\\"owner\\" here" >> tmp/probe.md',
  ];
  for (const cmd of quoteOnly) {
    expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
    expect(evaluateClaudeBash(rendered.permissions, cmd), `rendered: ${cmd}`).toBe("allow");
    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  }
  expect(perms.verifyShellPermissionParity()).toEqual([]);
});
