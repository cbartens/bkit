// install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
// (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
// Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. The ask-tier row (an owner
// answer) renders as a Claude `permissions.ask` row, an OpenCode `"ask"` glob plus a `policies` row,
// a Codex `prompt` rule and a Grok Build `[permission]` `ask` row, which this file also merges into
// and removes from `.grok/config.toml`; Cursor and Antigravity ask through the guardrails hook.
// Verify parity against `classifyShell`.

import * as fs from "node:fs";
import * as path from "node:path";
import * as vm from "node:vm";
import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
import { parseJson } from "../shared/json.js";
import { readInstallingVersion } from "../shared/package-json.js";
import { managedVersionMarker } from "./version-file.js";

export type ShellEffect = "deny" | "ask" | "allow";

interface GitForcePushDenyRule {
  id: string;
  kind: "git";
  sub: string;
  longFlags: string[];
  shortFlags: string[];
  clusterPrefixes: string[];
  refspecPrefix: string;
  what: string;
  fix: string;
}

interface GitNoVerifyDenyRule {
  id: string;
  kind: "git-no-verify";
  longFlag: string;
  commitSub: string;
  commitShortFlag: string;
  envAssign: string;
  configKey: string;
  what: string;
  fix: string;
}

interface PrivDenyRule {
  id: string;
  kind: "priv";
  programs: string[];
  what: string;
  fix: string;
}

interface ProgramOpsDenyRule {
  id: string;
  kind: "program-ops";
  programs: string[];
  operand: string;
  what: string;
  fix: string;
}

interface GhOpsDenyRule {
  id: string;
  kind: "gh-ops";
  program: string;
  subcommands: string[];
  what: string;
  fix: string;
}

interface WordsDenyRule {
  id: string;
  kind: "words";
  heads: string[];
  subwords: string[];
  commands: string[];
  what: string;
  fix: string;
}

interface RmRootDenyRule {
  id: string;
  kind: "rm-root";
  program: string;
  shortAll: string[][];
  longAll: string[][];
  flagClusters: string[];
  rootGlobs: string[];
  what: string;
  fix: string;
}

interface ChmodRootDenyRule {
  id: string;
  kind: "chmod-root";
  program: string;
  shortFlags: string[];
  longFlags: string[];
  sampleMode: string;
  rootPath: string;
  what: string;
  fix: string;
}

type ShellDenyRule =
  | GitForcePushDenyRule
  | RmRootDenyRule
  | ChmodRootDenyRule
  | GitNoVerifyDenyRule
  | PrivDenyRule
  | ProgramOpsDenyRule
  | GhOpsDenyRule
  | WordsDenyRule;

/**
 * A `SHELL_TIER_TABLE` row; a `git-sub` row without `backstop: false` gets a permission-file deny
 * rule, and an `ask` row a permission-file ask rule.
 */
interface ShellTierRow {
  id: string;
  tier: string;
  backstop?: boolean;
  kind: string;
  sub?: string;
  arg0?: string[];
  flags?: unknown;
  programs?: string[];
  cliScripts?: string[];
  subwords?: string[];
  flag?: string;
  value?: string;
  what: string;
}

interface LoadedHookRuntime {
  denyTable: readonly ShellDenyRule[];
  tierTable: readonly ShellTierRow[];
  classifyShell: (
    cmd: string,
    host: string,
    ctx: {
      cwd?: string;
      root?: string;
      dirs: string[];
      namesTracked?: (names: string[], target?: string) => boolean;
      bkitPath?: string;
    },
  ) => {
    tier: string;
    table?: string;
    id?: string;
    what?: string;
    fix?: string;
    path?: string;
  } | null;
  hookContext: (payload: Record<string, unknown>) => {
    cwd?: string;
    root?: string;
    dirs: string[];
  };
  ownerAnswerGlobs: (rule: ShellTierRow) => string[];
  opencodeOwnerPolicies: (rule: ShellTierRow) => OpencodePolicy[];
}

let cachedRuntime: LoadedHookRuntime | null = null;

function loadHookRuntime(): LoadedHookRuntime {
  if (cachedRuntime) return cachedRuntime;
  const hooksDir = getHooksRoot();
  const parts = [
    "shell-lex.js",
    "guardrails-cmd.js",
    "guardrails-deny.js",
    "guardrails-tiers.js",
  ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));

  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext, ownerAnswerGlobs, opencodeOwnerPolicies });`;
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
  cachedRuntime = vm.runInContext(script, context) as LoadedHookRuntime;
  return cachedRuntime;
}

/**
 * The roots a glob-matching host rule can state as one literal word. The hook's `/*` forms are not here: a
 * glob `*` matches any text, so a rule written with it would also refuse `rm -rf /tmp/x`. Codex matches
 * literal tokens, so its rule adds the `/*` forms back.
 */
function rmRootLiterals(rule: RmRootDenyRule): string[] {
  const roots = new Set<string>();
  for (const glob of rule.rootGlobs) {
    if (!glob.endsWith("*")) {
      roots.add(glob);
      continue;
    }
    const dir = glob.slice(0, -1);
    roots.add(dir);
    if (dir.length > 1) roots.add(dir.slice(0, -1));
  }
  return [...roots];
}

const isBackstopTierRow = (row: ShellTierRow): boolean =>
  row.tier === "lost-work" && row.backstop !== false;

/** The tier rows that carry a permission-file rule: a `lost-work` `git-sub` row without `backstop: false`. */
function backstopTierRows(): ShellTierRow[] {
  const rows = loadHookRuntime().tierTable.filter(isBackstopTierRow);
  for (const row of rows) {
    if (row.kind !== "git-sub" || !row.sub || !row.arg0 || row.flags !== undefined) {
      throw new Error(
        `shell tier row ${row.id}: only a git-sub row with arg0 and no flags renders as a permission-file rule`,
      );
    }
  }
  return rows;
}

/** The tier rows that carry a permission-file ask rule: the `decisions-owner` row of the `ask` tier. */
function askTierRows(): ShellTierRow[] {
  const rows = loadHookRuntime().tierTable.filter((row) => row.tier === "ask");
  for (const row of rows) {
    if (
      row.kind !== "decisions-owner" ||
      !row.programs?.length ||
      !row.subwords?.length ||
      !row.flag ||
      !row.value
    ) {
      throw new Error(
        `shell tier row ${row.id}: only a decisions-owner row with programs, subwords, flag and value renders as an ask rule`,
      );
    }
  }
  return rows;
}

/** The two flag spellings the CLI parses for an ask row: `--by=owner` and `--by owner`. */
function askFlagSpellings(row: ShellTierRow): string[] {
  return [`${row.flag}=${row.value}`, `${row.flag} ${row.value}`];
}

/**
 * The glob shapes of an ask row: the standard owner answer only, which the guard asks for and
 * refuses every other spelling of. That is a double-quoted absolute path ending in the program
 * name (a pinned `…/node_modules/.bin/bkit` or a PATH bkit), the subwords, the flag with its
 * value as the first flag, then nothing or more flags, with and without a `cd * && ` prefix.
 * No glob starts with a bare `*`, so a command that only quotes the phrase gets no ask.
 */
function askGlobs(row: ShellTierRow): string[] {
  return ownerAnswerGlobs(row).flatMap((glob) => [glob, `${glob} *`]);
}

/** The hook's own globs for the standard owner answer of an ask row, up to the flag's value. */
function ownerAnswerGlobs(row: ShellTierRow): string[] {
  return [...loadHookRuntime().ownerAnswerGlobs(row)];
}

const wrapClaudeBash = (pattern: string): string => `Bash(${pattern})`;

/** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
function gitSubGlobs(row: ShellTierRow): string[] {
  return (row.arg0 ?? []).flatMap((arg) => [
    `git ${row.sub} ${arg}`,
    `git ${row.sub} ${arg} *`,
    `git -* ${row.sub} ${arg}*`,
  ]);
}

function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
  if (rule.kind === "rm-root") {
    const out: string[] = [];
    for (const flags of rule.flagClusters) {
      for (const root of rmRootLiterals(rule)) {
        out.push(wrapClaudeBash(`${rule.program} ${flags} ${root}`));
        out.push(wrapClaudeBash(`${rule.program} ${flags} ${root} *`));
      }
    }
    return out;
  }
  if (rule.kind === "chmod-root") {
    return [
      wrapClaudeBash(
        `${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}:*`,
      ),
    ];
  }
  if (rule.kind === "git-no-verify") {
    return [
      wrapClaudeBash(`git * ${rule.longFlag}`),
      wrapClaudeBash(`git * ${rule.longFlag} *`),
      wrapClaudeBash(`git ${rule.commitSub} -${rule.commitShortFlag}*`),
      wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag}`),
      wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag} *`),
    ];
  }
  if (rule.kind === "priv") return rule.programs.map((p) => wrapClaudeBash(`${p}:*`));
  if (rule.kind === "program-ops") {
    return rule.programs.map((p) => wrapClaudeBash(`${p} ${rule.operand}:*`));
  }
  if (rule.kind === "gh-ops") {
    return rule.subcommands.map((sub) => wrapClaudeBash(`${rule.program} ${sub}:*`));
  }
  if (rule.kind === "words") return rule.commands.map((cmd) => wrapClaudeBash(`${cmd}:*`));
  const out: string[] = [];
  const sub = rule.sub;
  for (const lf of rule.longFlags) {
    out.push(wrapClaudeBash(`git ${sub} ${lf}`));
    out.push(wrapClaudeBash(`git ${sub} ${lf} *`));
    out.push(wrapClaudeBash(`git ${sub} ${lf}=*`));
    out.push(wrapClaudeBash(`git ${sub} * ${lf}=*`));
  }
  for (const sf of rule.shortFlags) {
    out.push(wrapClaudeBash(`git ${sub} -${sf}`));
    out.push(wrapClaudeBash(`git ${sub} -${sf} *`));
    out.push(wrapClaudeBash(`git ${sub} -${sf}*`));
  }
  for (const lf of rule.longFlags) {
    out.push(wrapClaudeBash(`git ${sub} * ${lf}`));
    out.push(wrapClaudeBash(`git ${sub} * ${lf} *`));
  }
  for (const sf of rule.shortFlags) {
    out.push(wrapClaudeBash(`git ${sub} * -${sf}*`));
  }
  out.push(wrapClaudeBash(`git ${sub} * ${rule.refspecPrefix}*`));
  for (const lf of rule.longFlags) {
    out.push(wrapClaudeBash(`git -* ${sub}* ${lf}`));
    out.push(wrapClaudeBash(`git -* ${sub}* ${lf} *`));
  }
  for (const sf of rule.shortFlags) {
    out.push(wrapClaudeBash(`git -* ${sub}* -${sf}*`));
  }
  out.push(wrapClaudeBash(`git -* ${sub}* ${rule.refspecPrefix}*`));
  for (const sf of rule.shortFlags) {
    for (const pfx of rule.clusterPrefixes) {
      out.push(wrapClaudeBash(`git ${sub}* -${pfx}${sf}*`));
      out.push(wrapClaudeBash(`git -* ${sub}* -${pfx}${sf}*`));
    }
  }
  return out;
}

/** The entries one host builder emits for one table row. */
interface RowEntries {
  id: string;
  entries: string[];
}

function claudeRowEntries(): RowEntries[] {
  const { denyTable } = loadHookRuntime();
  return [
    ...denyTable.map((rule) => ({ id: rule.id, entries: claudePatternsForDenyRule(rule) })),
    ...backstopTierRows().map((row) => ({
      id: row.id,
      entries: gitSubGlobs(row).map(wrapClaudeBash),
    })),
  ];
}

function claudeAskRowEntries(): RowEntries[] {
  return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row).map(wrapClaudeBash) }));
}

/**
 * Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table, and the
 * `permissions.ask` list from the ask-tier rows.
 */
export function buildClaudeShellPermissions(): { deny: string[]; ask: string[] } {
  return {
    deny: claudeRowEntries().flatMap((row) => row.entries),
    ask: claudeAskRowEntries().flatMap((row) => row.entries),
  };
}

function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: ShellDenyRule): void {
  if (rule.kind === "git-no-verify") {
    out[`git * ${rule.longFlag}`] = "deny";
    out[`git * ${rule.longFlag} *`] = "deny";
    out[`git ${rule.commitSub} -${rule.commitShortFlag}*`] = "deny";
    out[`git ${rule.commitSub} * -${rule.commitShortFlag}`] = "deny";
    out[`git ${rule.commitSub} * -${rule.commitShortFlag} *`] = "deny";
    return;
  }
  if (rule.kind === "priv") {
    for (const p of rule.programs) out[`${p} *`] = "deny";
    return;
  }
  if (rule.kind === "program-ops") {
    for (const p of rule.programs) out[`${p} ${rule.operand}*`] = "deny";
    return;
  }
  if (rule.kind === "gh-ops") {
    for (const sub of rule.subcommands) out[`${rule.program} ${sub}*`] = "deny";
    return;
  }
  if (rule.kind === "words") {
    for (const cmd of rule.commands) out[`${cmd}*`] = "deny";
    return;
  }
  if (rule.kind === "chmod-root") {
    const head = `${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}`;
    out[head] = "deny";
    out[`${head} *`] = "deny";
    return;
  }
  if (rule.kind === "rm-root") {
    for (const flags of rule.flagClusters) {
      for (const root of rmRootLiterals(rule)) {
        out[`${rule.program} ${flags} ${root}`] = "deny";
        out[`${rule.program} ${flags} ${root} *`] = "deny";
      }
    }
    return;
  }
  const sub = rule.sub;
  for (const lf of rule.longFlags) {
    out[`git ${sub} ${lf}*`] = "deny";
    out[`git ${sub} *${lf}*`] = "deny";
  }
  for (const lf of rule.longFlags) {
    out[`git ${sub} ${lf}`] = "deny";
    out[`git ${sub} ${lf} *`] = "deny";
    out[`git ${sub} * ${lf}`] = "deny";
    out[`git ${sub} * ${lf} *`] = "deny";
    out[`git -* ${sub}* ${lf}`] = "deny";
    out[`git -* ${sub}* ${lf} *`] = "deny";
  }
  for (const sf of rule.shortFlags) {
    out[`git ${sub} -${sf}*`] = "deny";
    out[`git ${sub} -${sf} *`] = "deny";
    out[`git ${sub} * -${sf}*`] = "deny";
    out[`git -* ${sub}* -${sf}*`] = "deny";
  }
  out[`git ${sub} * ${rule.refspecPrefix}*`] = "deny";
  out[`git -* ${sub}* ${rule.refspecPrefix}*`] = "deny";
  for (const sf of rule.shortFlags) {
    for (const pfx of rule.clusterPrefixes) {
      out[`git ${sub}* -${pfx}${sf}*`] = "deny";
      out[`git -* ${sub}* -${pfx}${sf}*`] = "deny";
    }
  }
}

const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);

/**
 * Generate the OpenCode `permission.bash` map in deterministic last-match-wins order:
 * the caller's base keys (when supplied), then the ask-tier globs, then the hard-deny globs.
 */
export function buildOpencodeShellPermissions(
  base?: Record<string, ShellEffect>,
): Record<string, ShellEffect> {
  const out: Record<string, ShellEffect> = base ? { ...base } : {};
  // OpenCode resolves a command by the last matching glob, so the ask globs come first and every deny glob wins over them.
  for (const row of opencodeAskRowEntries()) {
    for (const glob of row.entries) out[glob] = "ask";
  }
  for (const row of opencodeRowEntries()) {
    for (const glob of row.entries) out[glob] = "deny";
  }
  return out;
}

function opencodeAskRowEntries(): RowEntries[] {
  return askTierRows().map((row) => ({ id: row.id, entries: askGlobs(row) }));
}

/** One row of the OpenCode config's `policies` list. */
export interface OpencodePolicy {
  action: string;
  resource: string;
  effect: string;
}

/** The `policies` rows that keep OpenCode's `--auto` from approving an owner answer. */
export function buildOpencodePolicies(): OpencodePolicy[] {
  const { opencodeOwnerPolicies } = loadHookRuntime();
  return askTierRows().flatMap((row) =>
    opencodeOwnerPolicies(row).map((policy) => ({ ...policy })),
  );
}

function opencodeRowEntries(): RowEntries[] {
  const { denyTable } = loadHookRuntime();
  return [
    ...denyTable.map((rule) => {
      const entries: Record<string, ShellEffect> = {};
      appendOpencodeDenyEntries(entries, rule);
      return { id: rule.id, entries: Object.keys(entries) };
    }),
    ...backstopTierRows().map((row) => ({ id: row.id, entries: gitSubGlobs(row) })),
  ];
}

/**
 * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
 * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` and `ask` arrays.
 */
export function renderClaudeSettingsJson(raw?: string): string {
  const src =
    raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
  const doc = JSON.parse(src) as {
    permissions?: { deny?: string[]; ask?: string[]; allow?: string[] };
  };
  const { deny, ask } = buildClaudeShellPermissions();
  const perms = doc.permissions ?? {};
  const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
  perms.deny = [...deny, ...nonBashDeny];
  const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
  perms.ask = [...ask, ...nonBashAsk];
  doc.permissions = perms;
  return JSON.stringify(doc, null, 2) + "\n";
}

function globToRegExp(glob: string): RegExp {
  const esc = glob.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${esc}$`);
}

function claudeRuleMatches(pat: string, cmd: string): boolean {
  const p = pat.endsWith(":*") ? `${pat.slice(0, -2)} *` : pat;
  const stars = (p.match(/\*/g) ?? []).length;
  if (stars === 1 && p.endsWith(" *") && cmd === p.slice(0, -2)) return true;
  return globToRegExp(p).test(cmd);
}

/** Claude Code's verdict for `cmd`: a deny row wins over an ask row. */
function evaluateClaudeShellVerdict(
  deny: readonly string[],
  ask: readonly string[],
  cmd: string,
): ShellEffect {
  const matches = (rows: readonly string[]): boolean =>
    rows.some((raw) => {
      const m = /^Bash\((.*)\)$/.exec(raw);
      return m ? claudeRuleMatches(m[1]!, cmd) : false;
    });
  if (matches(deny)) return "deny";
  return matches(ask) ? "ask" : "allow";
}

function evaluateOpencodeShellVerdict(
  table: Record<string, ShellEffect>,
  cmd: string,
): ShellEffect {
  let verdict: ShellEffect = "allow";
  for (const [glob, effect] of Object.entries(table)) {
    if (globToRegExp(glob).test(cmd)) verdict = effect;
  }
  return verdict;
}

/** Synthesize a concrete representative shell command that matches `rawGlob`. */
function sampleCommandForGlob(rawGlob: string): string {
  let g = rawGlob.endsWith(":*") ? rawGlob.slice(0, -2) : rawGlob;
  if (g === "*bkit*tests jump*") return "bkit tests jump";
  if (g === "*cli.js tests jump*") return "cli.js tests jump";
  if (g === "*cli.ts tests jump*") return "cli.ts tests jump";
  g = g.replace(/^git -\* /, "git -q ");
  g = g.replace(/\b(push|reset|stash|clean|checkout|restore|rebase)\*/g, "$1");
  g = g.replace(/\*--hard\*/g, "--hard");
  g = g.replace(/\*--interactive\*/g, "--interactive");
  g = g.replace(/\*(--force[a-z-]*)\*/g, "$1");
  g = g.replace(/-\*f\*/g, "-df");
  g = g.replace(/ \+\*$/g, " +main");
  g = g.replace(/ \* \. \*$/g, " -W . main");
  g = g.replace(/ \*\.$/g, " .");
  if (g.startsWith("git * ")) {
    g = "git commit " + g.slice("git * ".length);
  }
  g = g.replace(/ \* /g, " origin ");
  if (g.endsWith(" *")) g = `${g.slice(0, -2)} arg`;
  else if (g.endsWith("*")) g = g.slice(0, -1);
  g = g.replace(/\*/g, "x");
  return g.trim();
}

/** Commands that only quote the owner-answer phrase in another program's arguments; the guard stays silent on them. */
const QUOTE_ONLY_OWNER_ANSWER_COMMANDS: readonly string[] = [
  'echo "note bkit decisions apply --by=owner here"',
  'git commit --allow-empty -m "docs: bkit decisions apply --by=owner needs the owner"',
  'gh issue comment 1 --body "run bkit decisions apply --by=owner --file=d.md"',
  "printf '%s' \"bkit decisions apply --by=owner --file=d.md\"",
];

/**
 * The bkit path the parity check's guard context names: the path the sample command of a
 * standard-form ask glob spells (each `*` becomes `x`), so those samples are the guard's
 * standard form.
 */
const PARITY_BKIT_PATH = "/x/bkit";

/** Owner answers in the standard form: each must get an ask from the guard and from a row or glob. */
const COVERED_OWNER_ANSWER_COMMANDS: readonly string[] = [
  `"${PARITY_BKIT_PATH}" decisions apply --by=owner`,
  `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
  `cd /repo && "${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md --answer=Q1=A`,
];

/**
 * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
 * permission-file row, and an ask-tier row's verdict as `ask`; `surface` is the permission-file verdict on every host when it differs (the `/*` root
 * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
 * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
 */
const CANONICAL_REPRESENTATIVES: readonly {
  cmd: string;
  expect: ShellEffect;
  surface?: ShellEffect;
  hostSurface?: Partial<Record<ParityHost, ShellEffect>>;
}[] = [
  { cmd: "rm -rf /", expect: "deny" },
  { cmd: "rm -rf /*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
  { cmd: "rm -rf /tmp/x", expect: "allow" },
  { cmd: "rm -rf ~", expect: "deny" },
  { cmd: "rm -rf ~/", expect: "deny" },
  { cmd: "rm -rf ~/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
  { cmd: "rm -rf ~/x", expect: "allow" },
  { cmd: "rm -rf $HOME", expect: "deny" },
  { cmd: "rm -rf $HOME/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
  { cmd: "rm -rf ${HOME}", expect: "deny" },
  { cmd: "rm -rf ${HOME}/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
  { cmd: "rm -rf $HOME_CACHE", expect: "allow" },
  { cmd: "rm -rf ${HOME}_tmp", expect: "allow" },
  { cmd: "rm -rf ~backup", expect: "allow" },
  { cmd: "rm -fr /", expect: "deny" },
  { cmd: "rm -fr ~", expect: "deny" },
  { cmd: "chmod -R 777 /", expect: "deny" },
  { cmd: "chmod -R 777 /tmp/x", expect: "allow" },
  { cmd: "git push --force origin main", expect: "deny" },
  { cmd: "git push -f origin main", expect: "deny" },
  { cmd: "git push origin dev --force", expect: "deny", hostSurface: { codex: "allow" } },
  { cmd: "git push -uf origin dev", expect: "deny" },
  {
    cmd: "git push -fu origin feat --force-with-lease",
    expect: "deny",
  },
  { cmd: "git push origin +dev", expect: "deny", hostSurface: { codex: "allow" } },
  {
    cmd: "git -C ../x push --force",
    expect: "deny",
    hostSurface: { codex: "allow", cursor: "allow" },
  },
  { cmd: "git push --force --no-verify", expect: "deny" },
  { cmd: "git push --force-with-lease", expect: "deny" },
  { cmd: "git push --force-with-lease origin feat", expect: "deny" },
  {
    cmd: "git push origin feat --force-with-lease",
    expect: "deny",
    hostSurface: { codex: "allow" },
  },
  {
    cmd: "git -C ../x push --force-with-lease origin dev",
    expect: "deny",
    hostSurface: { codex: "allow", cursor: "allow" },
  },
  { cmd: "git push --force-with-lease --no-verify", expect: "deny" },
  { cmd: "git push --force-if-includes origin feat", expect: "deny" },
  { cmd: "sudo rm x", expect: "deny" },
  { cmd: "doas rm x", expect: "deny" },
  { cmd: "brew install jq", expect: "allow" },
  { cmd: "pnpm publish", expect: "deny" },
  { cmd: "npm publish", expect: "deny" },
  { cmd: "bun publish", expect: "deny" },
  { cmd: "gh repo delete o/r", expect: "deny" },
  { cmd: "bkit manage end", expect: "deny" },
  { cmd: "pnpm bkit:text:ceiling update", expect: "allow" },
  { cmd: "gh pr close 1", expect: "allow" },
  { cmd: "gh release delete v1", expect: "allow" },
  { cmd: "bkit tests jump", expect: "allow" },
  {
    cmd: `"${PARITY_BKIT_PATH}" decisions apply --by=owner --file=d.md`,
    expect: "ask",
    hostSurface: { codex: "allow", cursor: "allow" },
  },
  {
    cmd: "bkit decisions apply --by=owner",
    expect: "deny",
    surface: "allow",
  },
  {
    cmd: "npx bkit decisions apply --by=owner",
    expect: "deny",
    surface: "allow",
    hostSurface: { codex: "ask" },
  },
  {
    cmd: "npx bkit decisions apply --by owner",
    expect: "deny",
    surface: "allow",
    hostSurface: { codex: "ask" },
  },
  { cmd: "bkit decisions apply --by owner", expect: "deny", surface: "allow" },
  { cmd: "bkit decisions apply --file=d.md --by owner", expect: "deny", surface: "allow" },
  { cmd: "bkit decisions apply --by=worker", expect: "allow" },
  { cmd: "git reset --hard HEAD~1", expect: "deny", surface: "allow" },
  { cmd: "git -C . reset --hard HEAD~1", expect: "deny", surface: "allow" },
  { cmd: "git clean -fd", expect: "deny", surface: "allow" },
  { cmd: "git clean -n", expect: "allow" },
  { cmd: "git checkout -- .", expect: "deny", surface: "allow" },
  { cmd: "git checkout feature-branch", expect: "allow" },
  { cmd: "git restore .", expect: "deny", surface: "allow" },
  { cmd: "git clean", expect: "allow" },
  { cmd: "git restore src/app.ts", expect: "allow" },
  { cmd: "git stash list", expect: "allow" },
  { cmd: "git stash drop", expect: "deny" },
  { cmd: "git stash clear", expect: "deny" },
  { cmd: "git -C . stash drop", expect: "deny", hostSurface: { codex: "allow", cursor: "allow" } },
  { cmd: "git rebase -i HEAD~3", expect: "allow" },
  { cmd: "git rebase main", expect: "allow" },
  { cmd: "git filter-branch --tree-filter x", expect: "allow" },
  { cmd: "git commit --no-verify -m x", expect: "deny" },
  { cmd: "git commit -n -m x", expect: "deny" },
  { cmd: "git commit -m x", expect: "allow" },
  { cmd: "git status", expect: "allow" },
];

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
  const fail = (): never => {
    throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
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
    if (text[i] !== "[") return fail();
    i++;
    const items: StarlarkValue[] = [];
    for (;;) {
      skip();
      if (text[i] === "]") {
        i++;
        return items;
      }
      if (i >= text.length) return fail();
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
    if (!head) return fail();
    i += head[0].length;
    const fields: Record<string, StarlarkValue> = {};
    for (;;) {
      skip();
      if (text[i] === ")") {
        i++;
        break;
      }
      const key = /^([a-z_]+)\s*=/.exec(text.slice(i));
      if (!key) return fail();
      i += key[0].length;
      fields[key[1]!] = readValue();
      skip();
      if (text[i] === ",") i++;
    }
    rules.push(fields);
  }
}

/** The git subcommands besides `commit` whose `--no-verify` the Codex rules refuse. */
const CODEX_NO_VERIFY_SUBS = ["push", "merge", "rebase", "am"];

/** The single commit short flags (and `am`) that Codex's `-n` rule lists after `-n` in one token. */
const CODEX_NO_VERIFY_CLUSTERS = [
  "a",
  "m",
  "s",
  "v",
  "q",
  "F",
  "C",
  "c",
  "e",
  "i",
  "o",
  "p",
  "S",
  "u",
  "am",
];

interface CodexRuleSpec {
  pattern: StarlarkValue[];
  decision: "forbidden" | "prompt";
  justification: string;
  match: string[];
  notMatch: string[];
}

/** The force flags of a `git` row in first-position spelling: long flags, `-f`, and the `-<letter>f` clusters. */
function gitFlagSpellings(rule: GitForcePushDenyRule): string[] {
  return [
    ...rule.longFlags,
    ...rule.shortFlags.flatMap((sf) => [
      `-${sf}`,
      ...rule.clusterPrefixes.map((pfx) => `-${pfx}${sf}`),
    ]),
  ];
}

/** The `-f<letter>` clusters of a `git` row: the force letter first, then one more short flag. */
function gitLeadingClusterSpellings(rule: GitForcePushDenyRule): string[] {
  return rule.shortFlags.flatMap((sf) => rule.clusterPrefixes.map((pfx) => `-${sf}${pfx}`));
}

function codexSpecsForDenyRule(rule: ShellDenyRule): CodexRuleSpec[] {
  const spec = (pattern: StarlarkValue[], match: string, notMatch: string): CodexRuleSpec => ({
    pattern,
    decision: "forbidden",
    justification: rule.fix,
    match: [match],
    notMatch: [notMatch],
  });
  switch (rule.kind) {
    case "git":
      return [
        spec(
          ["git", rule.sub, gitFlagSpellings(rule)],
          `git ${rule.sub} ${rule.longFlags[0]} origin HEAD`,
          `git ${rule.sub} origin HEAD`,
        ),
        spec(
          ["git", rule.sub, gitLeadingClusterSpellings(rule)],
          `git ${rule.sub} ${gitLeadingClusterSpellings(rule)[0]} origin HEAD`,
          `git ${rule.sub} origin HEAD`,
        ),
      ];
    case "git-no-verify":
      return [
        spec(
          ["git", [rule.commitSub, ...CODEX_NO_VERIFY_SUBS], rule.longFlag],
          `git ${rule.commitSub} ${rule.longFlag} --allow-empty -m x`,
          `git ${rule.commitSub} -m x`,
        ),
        spec(
          ["git", rule.commitSub, `-${rule.commitShortFlag}`],
          `git ${rule.commitSub} -${rule.commitShortFlag} -m x`,
          `git ${rule.commitSub} -m x`,
        ),
        spec(
          [
            "git",
            rule.commitSub,
            CODEX_NO_VERIFY_CLUSTERS.map((tail) => `-${rule.commitShortFlag}${tail}`),
          ],
          `git ${rule.commitSub} -${rule.commitShortFlag}${CODEX_NO_VERIFY_CLUSTERS[1]} x`,
          `git ${rule.commitSub} -m${rule.commitShortFlag} x`,
        ),
      ];
    case "priv":
      return [spec([rule.programs], `${rule.programs[0]} ls`, "ls -la")];
    case "program-ops":
      return [
        spec(
          [rule.programs, rule.operand],
          `${rule.programs[0]} ${rule.operand}`,
          `${rule.programs[0]} --version`,
        ),
      ];
    case "gh-ops":
      return rule.subcommands.map((sub) =>
        spec(
          [rule.program, ...sub.split(" ")],
          `${rule.program} ${sub} o/r`,
          `${rule.program} --version`,
        ),
      );
    case "words":
      return rule.commands.map((cmd) =>
        spec(cmd.split(" "), cmd, `${cmd.split(" ")[0]} --version`),
      );
    case "rm-root":
      return [
        spec(
          [
            rule.program,
            rule.flagClusters,
            [...new Set([...rmRootLiterals(rule), ...rule.rootGlobs])],
          ],
          `${rule.program} ${rule.flagClusters[0]} ${rule.rootGlobs[0]!.replace(/\*$/, "")}`,
          `${rule.program} ${rule.flagClusters[0]} /tmp/x`,
        ),
      ];
    case "chmod-root": {
      const head = `${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode}`;
      return [
        spec(
          [rule.program, `-${rule.shortFlags[0]}`, rule.sampleMode, rule.rootPath],
          `${head} ${rule.rootPath}`,
          `${head} /tmp/x`,
        ),
      ];
    }
  }
}

function codexSpecsForTierRow(row: ShellTierRow): CodexRuleSpec[] {
  const args = row.arg0 ?? [];
  return [
    {
      pattern: ["git", row.sub ?? "", args.length === 1 ? args[0]! : args],
      decision: "forbidden",
      justification: `NEVER run ${row.what}. Work it removes is not recoverable.`,
      match: [`git ${row.sub} ${args[0]}`],
      notMatch: ["git status"],
    },
  ];
}

/**
 * The flag-first `prompt` rules of an ask row: Codex matches from the first word, so only the
 * npx bkit program with the flag right after the subwords can be stated.
 */
function codexSpecsForAskRow(row: ShellTierRow): CodexRuleSpec[] {
  const programs = row.programs ?? [];
  const head: StarlarkValue = programs.length === 1 ? programs[0]! : programs;
  const words = row.subwords ?? [];
  const prefix = ["npx", programs[0], ...words].join(" ");
  return askFlagSpellings(row).map((flag) => ({
    pattern: ["npx", head, ...words, ...flag.split(" ")],
    decision: "prompt",
    justification: `${row.what} records an answer as the owner: only the owner approves it.`,
    match: [`${prefix} ${flag} --file=d.md --answer=Q1=A`],
    notMatch: [`${prefix} ${row.flag}=worker --file=d.md --answer=Q1=A`],
  }));
}

const codexRulesHeader = (): string =>
  [
    managedVersionMarker(readInstallingVersion(), "hash"),
    "# Written by bkit install and upgrade; a hand edit is reported as drift.",
    "# A forbidden rule refuses a hard-deny command that Codex's prefix rules can state; a prompt rule",
    "# asks before an owner answer. The guardrails hook refuses the rest, and covers these too.",
  ].join("\n");

const starlarkLiteral = (value: StarlarkValue): string =>
  Array.isArray(value) ? `[${value.map(starlarkLiteral).join(", ")}]` : JSON.stringify(value);

function codexRowSpecs(): { id: string; specs: CodexRuleSpec[] }[] {
  const { denyTable } = loadHookRuntime();
  return [
    ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
    ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
    ...askTierRows().map((row) => ({ id: row.id, specs: codexSpecsForAskRow(row) })),
  ];
}

/** The text of `.codex/rules/bkit.rules`: `forbidden` and `prompt` `prefix_rule`s per rendered row. */
export function buildCodexRules(): string {
  return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
}

function renderCodexRules(specs: readonly CodexRuleSpec[]): string {
  const rules = specs.map((s) =>
    [
      "prefix_rule(",
      `    pattern = ${starlarkLiteral(s.pattern)},`,
      `    decision = ${starlarkLiteral(s.decision)},`,
      `    justification = ${starlarkLiteral(s.justification)},`,
      `    match = ${starlarkLiteral(s.match)},`,
      `    not_match = ${starlarkLiteral(s.notMatch)},`,
      ")",
    ].join("\n"),
  );
  return `${codexRulesHeader()}\n\n${rules.join("\n\n")}\n`;
}

/** Repo-relative path of the Codex rules file bkit writes. */
export const CODEX_RULES_RELPATH = ".codex/rules/bkit.rules";

/**
 * Write `.codex/rules/bkit.rules` whole from {@link buildCodexRules}. `wrote` is whether the
 * on-disk bytes differ from the rendered text; under `dryRun` nothing is written.
 */
export function writeCodexRulesArtifact(
  cwd: string,
  dryRun: boolean,
): { path: string; wrote: boolean } {
  const abs = path.join(cwd, CODEX_RULES_RELPATH);
  const body = buildCodexRules();
  const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
  if (prev === body) return { path: CODEX_RULES_RELPATH, wrote: false };
  if (!dryRun) {
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, body, "utf-8");
  }
  return { path: CODEX_RULES_RELPATH, wrote: true };
}

/** Repo-relative path of the Grok Build project config, a file the consumer shares with bkit. */
export const GROK_CONFIG_RELPATH = ".grok/config.toml";

/** A bkit ask row in `.grok/config.toml`, current or stale. */
const GROK_BKIT_ROW =
  /^Bash\((?:(?:(?:npx|pnpm) \*)?bkit|node \*cli\.js) decisions apply \*--by[= ]owner(?![\w-]).*\)$/;

/**
 * The `[permission]` `ask` rows Grok Build prompts on, even under `--always-approve`. Grok matches
 * each command of a chain without its quotes, extra spaces and the program's folder, so one plain
 * glob per program form and flag spelling covers them. No bkit hook refuses another form there, so
 * the package runners and bkit's `cli.js` have rows too; a program held in a variable matches none.
 */
export function buildGrokAskRows(): string[] {
  return askTierRows().flatMap((row) =>
    (row.programs ?? [])
      .flatMap((program) => [program, `npx *${program}`, `pnpm *${program}`, "node *cli.js"])
      .flatMap((program) =>
        askFlagSpellings(row).map((flag) =>
          wrapClaudeBash(`${program} ${(row.subwords ?? []).join(" ")} *${flag}*`),
        ),
      ),
  );
}

interface TomlValue {
  kind: "string" | "array" | "table" | "other";
  start: number;
  end: number;
  /** The decoded text of a string. */
  text: string;
  /** The items of an array, or the entries of an inline table. */
  items: TomlItem[];
}

interface TomlItem {
  /** The key path of an inline-table entry; empty for an array item. */
  key: string[];
  value: TomlValue;
  start: number;
  end: number;
  /** The index of the comma after the item, or null when it has none. */
  comma: number | null;
}

interface TomlStatement {
  /** `next` is the index after the statement's line. */
  key: string[];
  start: number;
  end: number;
  next: number;
  kind: "table" | "table-array" | "entry";
  value: TomlValue | null;
}

/** Why a TOML text cannot be merged into, as a phrase that follows "holds". */
class TomlRefusal extends Error {}

/** The statements of a TOML text with the span of every value; throws `TomlRefusal` on other text. */
function scanToml(text: string): TomlStatement[] {
  let i = text.startsWith("\uFEFF") ? 1 : 0;
  const fail = (what: string): never => {
    throw new TomlRefusal(`${what} on line ${text.slice(0, i).split("\n").length}`);
  };
  const take = (pattern: RegExp): string => {
    const hit = new RegExp(pattern.source, "y");
    hit.lastIndex = i;
    const found = hit.exec(text)?.[0] ?? "";
    i += found.length;
    return found;
  };
  const skipBlank = (): void => void take(/(?:\s|#[^\n]*)*/);
  const endLine = (): void => {
    take(/[ \t]*(?:#[^\n]*)?\r?/);
    if (i < text.length && text[i] !== "\n") fail("text bkit cannot read");
    take(/\n/);
  };
  const readString = (): string => {
    const quote = text[i] ?? "";
    const long = text.startsWith(quote.repeat(3), i);
    const close = long ? quote.repeat(3) : quote;
    i += close.length;
    const from = i;
    while (!text.startsWith(close, i)) {
      if (i >= text.length || (!long && text[i] === "\n")) fail("an unclosed string");
      i += quote === '"' && text[i] === "\\" ? 2 : 1;
    }
    // a long string may end in quotes of its own, before the closing three
    while (long && text[i + 3] === quote) i++;
    const raw = text.slice(from, i);
    i += close.length;
    if (quote === "'") return raw;
    const decoded = parseJson(`"${raw}"`);
    return decoded.ok && typeof decoded.value === "string" ? decoded.value : raw;
  };
  const atQuote = (): boolean => text[i] === '"' || text[i] === "'";
  const readKey = (): string[] => {
    const key: string[] = [];
    do {
      take(/[ \t]+/);
      const quoted = atQuote();
      const part = quoted ? readString() : take(/[\w-]+/);
      if (part === "" && !quoted) fail("text bkit cannot read");
      key.push(part);
      take(/[ \t]+/);
    } while (take(/\./) !== "");
    return key;
  };
  const readAssigned = (): TomlValue => {
    if (take(/=[ \t]*/) === "") fail("text bkit cannot read");
    return readValue();
  };
  const readValue = (): TomlValue => {
    const start = i;
    if (atQuote()) {
      const string = readString();
      return { kind: "string", start, end: i, text: string, items: [] };
    }
    const open = take(/[[{]/);
    if (open === "") {
      if (take(/[\w+.:-]+(?: \d\d:[\d:.Z+-]+)?/) === "") fail("text bkit cannot read");
      return { kind: "other", start, end: i, text: "", items: [] };
    }
    const close = open === "[" ? "]" : "}";
    const items: TomlItem[] = [];
    for (skipBlank(); text[i] !== close; skipBlank()) {
      const at = i;
      const key = open === "{" ? readKey() : [];
      const value = open === "{" ? readAssigned() : readValue();
      const end = i;
      skipBlank();
      const comma = text[i] === "," ? i++ : null;
      if (comma === null && text[i] !== close) fail(`a "${open}" with no "${close}"`);
      items.push({ key, value, start: at, end, comma });
    }
    i++;
    return { kind: open === "[" ? "array" : "table", start, end: i, text: "", items };
  };
  const out: TomlStatement[] = [];
  for (skipBlank(); i < text.length; skipBlank()) {
    const start = i;
    const open = take(/\[\[?/);
    const key = readKey();
    if (open !== "" && take(open === "[" ? /\]/ : /\]\]/) === "") fail("text bkit cannot read");
    const value = open === "" ? readAssigned() : null;
    const end = i;
    endLine();
    const kind = open === "" ? "entry" : open === "[" ? "table" : "table-array";
    out.push({ kind, key, value, start, end, next: i });
  }
  return out;
}

/** Where a Grok config sets permissions: each part is null when the text does not have it. */
interface GrokPermission {
  /** The `ask` array, with the statement or inline-table entry that holds it. */
  ask: { list: TomlValue; holder: TomlStatement | TomlItem } | null;
  /** The `[permission]` header. */
  header: TomlStatement | null;
  /** The value of `permission = { … }`. */
  inline: TomlValue | null;
  /** The last top-level `permission.<key> = …` statement. */
  dotted: TomlStatement | null;
  statements: TomlStatement[];
}

function readGrokPermission(text: string): GrokPermission {
  const statements = scanToml(text);
  const found: GrokPermission = {
    ask: null,
    header: null,
    inline: null,
    dotted: null,
    statements,
  };
  const addAsk = (depth: number, list: TomlValue, holder: TomlStatement | TomlItem): void => {
    if (depth !== 1 || list.kind !== "array") {
      throw new TomlRefusal("a `permission.ask` that is not a list");
    }
    if (found.ask) throw new TomlRefusal("two `permission.ask` lists");
    found.ask = { list, holder };
  };
  let table: string[] = [];
  for (const st of statements) {
    const key = st.kind === "entry" ? [...table, ...st.key] : st.key;
    if (st.kind !== "entry") table = st.key;
    if (key[0] !== "permission") continue;
    if (st.value === null) {
      if (key[1] === "ask") throw new TomlRefusal("a `permission.ask` that is not a list");
      if (key.length > 1) continue;
      if (st.kind === "table-array") throw new TomlRefusal("a list of `[[permission]]` tables");
      if (found.header) throw new TomlRefusal("two `[permission]` tables");
      found.header = st;
    } else if (key.length === 1) {
      if (st.value.kind !== "table") throw new TomlRefusal("a `permission` that is not a table");
      found.inline = st.value;
      for (const item of st.value.items) {
        if (item.key[0] === "ask") addAsk(item.key.length, item.value, item);
      }
    } else {
      if (key[1] === "ask") addAsk(key.length - 1, st.value, st);
      if (table.length === 0) found.dotted = st;
    }
  }
  return found;
}

/** The items of the `permission.ask` list of `text`; empty when it has none. */
const grokAskItems = (text: string): string[] =>
  readGrokPermission(text).ask?.list.items.map((item) => item.value.text) ?? [];

const lineStartAt = (text: string, at: number): number => text.lastIndexOf("\n", at - 1) + 1;

const cut = (text: string, from: number, to: number): string =>
  text.slice(0, from) + text.slice(to);

/**
 * `text` without item `at` of a TOML array or inline table. An item on lines of its own goes with
 * its lines, except a comment after it, which stays. A last item with no comma after it takes the
 * comma before it along, so the list keeps the consumer's comma style.
 */
function cutTomlItem(text: string, items: readonly TomlItem[], at: number): string {
  const item = items[at];
  if (!item) return text;
  const blankFrom = (from: number): number =>
    from + (/^[ \t]*/.exec(text.slice(from))?.[0].length ?? 0);
  const itemEnd = item.comma === null ? item.end : item.comma + 1;
  const lineStart = lineStartAt(text, item.start);
  let [from, to] = [item.start, blankFrom(itemEnd)];
  if (text.slice(lineStart, item.start).trim() === "") {
    const lineEnd = /^\r?\n/.exec(text.slice(to));
    if (lineEnd) [from, to] = [lineStart, to + lineEnd[0].length];
  } else if (at > 0) {
    from -= /[ \t]*$/.exec(text.slice(0, item.start))?.[0].length ?? 0;
    to = itemEnd;
  }
  const rest = cut(text, from, to);
  const before = items[at - 1];
  const lonely = item.comma === null && before?.comma !== null && before?.comma !== undefined;
  return lonely ? cut(rest, before.comma ?? 0, (before.comma ?? 0) + 1) : rest;
}

/** `text` without the bkit rows of its `permission.ask` list that `drop` picks. */
function cutGrokRows(text: string, drop: (row: string, earlier: string[]) => boolean): string {
  let out = text;
  for (;;) {
    const items = readGrokPermission(out).ask?.list.items ?? [];
    const rows = grokAskItems(out);
    const at = rows.findIndex((row, k) => GROK_BKIT_ROW.test(row) && drop(row, rows.slice(0, k)));
    if (at < 0) return out;
    out = cutTomlItem(out, items, at);
  }
}

/** `text` with `rows` added at the end of the TOML array `list`, in the array's own layout. */
function addTomlRows(text: string, list: TomlValue, rows: readonly string[], eol: string): string {
  const last = list.items.at(-1);
  const closeLine = lineStartAt(text, list.end - 1);
  const ownLine = closeLine > list.start && text.slice(closeLine, list.end - 1).trim() === "";
  if (!ownLine) {
    const at = last ? (last.comma === null ? last.end : last.comma + 1) : list.start + 1;
    const lead = last ? (last.comma === null ? ", " : " ") : "";
    const tail = last && last.comma !== null ? "," : "";
    return `${text.slice(0, at)}${lead}${rows.join(", ")}${tail}${text.slice(at)}`;
  }
  const indentAt = (at: number): string =>
    /^[ \t]*/.exec(text.slice(lineStartAt(text, at)))?.[0] ?? "";
  const indent = last ? indentAt(last.start) : `${indentAt(list.end - 1)}  `;
  const open = last !== undefined && last.comma === null;
  const added = rows.map((row) => `${indent}${row}`).join(`,${eol}`) + (open ? "" : ",") + eol;
  const head = open
    ? `${text.slice(0, last.end)},${text.slice(last.end, closeLine)}`
    : text.slice(0, closeLine);
  return `${head}${added}${text.slice(closeLine)}`;
}

/** `text` with every bkit ask row current: stale and repeated ones removed, missing ones added. */
function mergeGrokAskRows(text: string): string {
  const wanted = buildGrokAskRows();
  const kept = cutGrokRows(text, (row, earlier) => !wanted.includes(row) || earlier.includes(row));
  const { ask, header, inline, dotted } = readGrokPermission(kept);
  const present = grokAskItems(kept);
  const rows = wanted.filter((row) => !present.includes(row)).map((row) => `'${row}'`);
  if (rows.length === 0) return kept;
  const eol = kept.includes("\r\n") ? "\r\n" : "\n";
  if (ask) return addTomlRows(kept, ask.list, rows, eol);
  if (inline) {
    const first = inline.items[0];
    const at = first?.start ?? inline.start + 1;
    const entry = `ask = [${rows.join(", ")}]`;
    return `${kept.slice(0, at)}${first ? `${entry}, ` : ` ${entry} `}${kept.slice(at)}`;
  }
  const list = (key: string): string =>
    [`${key} = [`, ...rows.map((row) => `  ${row},`), "]", ""].join(eol);
  const place = header ?? dotted;
  const at = place?.next ?? kept.length;
  const head = kept.slice(0, at);
  const ended = /(?:^|\n)\uFEFF?$/.test(head) ? head : `${head}${eol}`;
  if (place) return `${ended}${list(header ? "ask" : "permission.ask")}${kept.slice(at)}`;
  const gap = ended.trim() === "" ? "" : eol;
  return `${ended}${gap}[permission]${eol}${list("ask")}`;
}

/** `text` without bkit's ask rows, and without the list and the table header they leave empty. */
function stripGrokAskRows(text: string): string {
  const out = cutGrokRows(text, () => true);
  if (out === text) return text;
  const { ask, header, inline, statements } = readGrokPermission(out);
  if (!ask || out.slice(ask.list.start + 1, ask.list.end - 1).trim() !== "") return out;
  if (inline) {
    return cutTomlItem(
      out,
      inline.items,
      inline.items.findIndex((item) => item === ask.holder),
    );
  }
  const own = statements.findIndex((st) => st === ask.holder);
  const holder = statements[own];
  if (!holder || out.slice(holder.end, holder.next).trim() !== "") return out;
  const bare = cut(out, lineStartAt(out, holder.start), holder.next);
  const alone = header !== null && statements[own - 1] === header;
  if (!alone || statements[own + 1]?.kind === "entry") return bare;
  const nextStart = statements[own + 1]?.start ?? out.length;
  const around = out.slice(header.end, holder.start) + out.slice(holder.next, nextStart);
  if (around.trim() !== "") return bare;
  const from = lineStartAt(bare, header.start);
  const gap = /(?<=\n)\r?\n$/.exec(bare.slice(0, from))?.[0].length ?? 0;
  return cut(bare, from - gap, header.next);
}

/**
 * The Grok config at `cwd` and `edit`'s result for it. `refused` says why the file stays as it is:
 * it cannot be read, it is not UTF-8, or its TOML cannot be merged into safely.
 */
function editGrokConfig(
  cwd: string,
  edit: (text: string) => string,
): { abs: string; before: string | null; after: string; refused: string | null } {
  const abs = path.join(cwd, GROK_CONFIG_RELPATH);
  let raw: Buffer | null = null;
  try {
    raw = fs.readFileSync(abs);
  } catch (err) {
    const { code, message } = err as NodeJS.ErrnoException;
    if (code !== "ENOENT") {
      return { abs, before: null, after: "", refused: `content bkit cannot read (${message})` };
    }
  }
  const before = raw === null ? null : raw.toString("utf-8");
  const text = before ?? "";
  if (raw !== null && !Buffer.from(text, "utf-8").equals(raw)) {
    return { abs, before, after: text, refused: "bytes that are not UTF-8" };
  }
  try {
    return { abs, before, after: edit(text), refused: null };
  } catch (err) {
    if (err instanceof TomlRefusal) return { abs, before, after: text, refused: err.message };
    throw err;
  }
}

/** Whether `text` holds `row` in either TOML quote style. */
const holdsGrokRow = (text: string, row: string): boolean =>
  text.includes(`'${row}'`) || text.includes(JSON.stringify(row));

export interface GrokAskResult {
  path: string;
  wrote: boolean;
  /** The bkit rows the file's `permission.ask` list lacks after the call; every row when `refused`. */
  missing: string[];
  /** Why bkit can neither read the file's `ask` list nor change it, as a phrase that follows "holds"; else null. */
  refused: string | null;
}

/**
 * Merge bkit's ask rows into `.grok/config.toml`; every other byte of the file stays. `wrote` is
 * whether the merged text differs from the file; under `dryRun` nothing is written.
 */
export function writeGrokAskArtifact(cwd: string, dryRun: boolean): GrokAskResult {
  const { abs, before, after, refused } = editGrokConfig(cwd, mergeGrokAskRows);
  const wrote = refused === null && before !== after;
  if (wrote && !dryRun) {
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, after, "utf-8");
  }
  const present = refused === null ? grokAskItems(dryRun ? (before ?? "") : after) : [];
  const missing = buildGrokAskRows().filter((row) => !present.includes(row));
  return { path: GROK_CONFIG_RELPATH, wrote, missing, refused };
}

/** The instruction for a Grok config bkit could not merge into: which rows it needs, and where. */
export function grokAskByHand(result: GrokAskResult): string {
  return `${result.path} holds ${result.refused}, so bkit leaves it unchanged. Check by hand that the \`ask\` list of its \`[permission]\` table holds each of these rows, in single quotes as shown, and add any it lacks: ${result.missing.map((row) => `'${row}'`).join(", ")}`;
}

/**
 * Remove bkit's ask rows from `.grok/config.toml`: `deleted` when they were all it held,
 * `stripped` when other content stays, `none` when nothing changes. `refused` says why rows that
 * are there, or may be in a file bkit cannot read, stay. Under `dryRun` nothing is written.
 */
export function removeGrokAskRows(
  cwd: string,
  dryRun: boolean,
): { outcome: "none" | "stripped" | "deleted"; refused: string | null } {
  const { abs, before, after, refused } = editGrokConfig(cwd, stripGrokAskRows);
  if (before === null || before === after) {
    const left = before === null || buildGrokAskRows().some((row) => holdsGrokRow(before, row));
    return { outcome: "none", refused: left ? refused : null };
  }
  const empty = after.trim() === "";
  if (!dryRun) {
    if (empty) fs.rmSync(abs);
    else fs.writeFileSync(abs, after, "utf-8");
  }
  return { outcome: empty ? "deleted" : "stripped", refused: null };
}

/**
 * Codex's verdict for `cmd` from the rules whose pattern is a prefix of its whitespace-split tokens:
 * `deny` for a `forbidden` rule, else `ask` for a `prompt` rule, else `allow`.
 */
export function evaluateCodexShellVerdict(rulesText: string, cmd: string): ShellEffect {
  const tokens = cmd.split(/\s+/).filter(Boolean);
  const decisions = parseCodexRules(rulesText)
    .filter((rule) => {
      const pattern = rule.pattern;
      if (!Array.isArray(pattern) || pattern.length === 0 || pattern.length > tokens.length) {
        return false;
      }
      return pattern.every((position, idx) =>
        Array.isArray(position) ? position.includes(tokens[idx]!) : position === tokens[idx],
      );
    })
    .map((rule) => rule.decision);
  if (decisions.includes("forbidden")) return "deny";
  return decisions.includes("prompt") ? "ask" : "allow";
}

/** Every command a Codex pattern states: one spelling per alternative at each position. */
function codexPatternSamples(pattern: StarlarkValue): string[] {
  if (!Array.isArray(pattern)) return [];
  let samples = [""];
  for (const position of pattern) {
    const spellings = Array.isArray(position) ? position.map(String) : [position];
    samples = samples.flatMap((prefix) =>
      spellings.map((word) => (prefix === "" ? word : `${prefix} ${word}`)),
    );
  }
  return samples;
}

/** A Codex `match` / `not_match` example is a command string or a token list. */
function codexExampleCommand(example: StarlarkValue): string {
  if (typeof example === "string") return example;
  return example.map(codexExampleCommand).join(" ");
}

/**
 * The `permissions.deny` entries for `.cursor/cli.json`: `Shell(<command prefix>)` for each
 * first-position spelling, and `Shell(<exe>:<argument glob>)` where a flag may come later.
 * Cursor's glob turns `*` into any text (`/` included) and keeps every other character literal, so no entry escapes anything.
 */
export function buildCursorShellDeny(): string[] {
  return [...new Set(cursorRowEntries().flatMap((row) => row.entries))];
}

function cursorRowEntries(): RowEntries[] {
  const { denyTable } = loadHookRuntime();
  return [
    ...denyTable.map((rule) => ({ id: rule.id, entries: cursorEntriesForDenyRule(rule) })),
    ...backstopTierRows().map((row) => ({
      id: row.id,
      entries: (row.arg0 ?? []).map((arg) => `Shell(git ${row.sub} ${arg})`),
    })),
  ];
}

function cursorEntriesForDenyRule(rule: ShellDenyRule): string[] {
  const out = new Set<string>();
  const prefix = (words: string): void => void out.add(`Shell(${words})`);
  const argGlob = (exe: string, args: string[]): void =>
    void out.add(`Shell(${exe}:${args.join("")})`);
  switch (rule.kind) {
    case "git": {
      const sub = rule.sub;
      for (const flag of gitFlagSpellings(rule)) prefix(`git ${sub} ${flag}`);
      for (const lf of rule.longFlags) argGlob("git", [sub, "*", ` ${lf}`, "*"]);
      for (const sf of rule.shortFlags) {
        argGlob("git", [`${sub}`, "*", ` -${sf}`, "*"]);
        for (const pfx of rule.clusterPrefixes) {
          argGlob("git", [`${sub}`, "*", ` -${pfx}${sf}`, "*"]);
        }
      }
      argGlob("git", [`${sub}`, "*", ` ${rule.refspecPrefix}`, "*"]);
      break;
    }
    case "git-no-verify": {
      for (const sub of [rule.commitSub, ...CODEX_NO_VERIFY_SUBS]) {
        prefix(`git ${sub} ${rule.longFlag}`);
        argGlob("git", [sub, "*", ` ${rule.longFlag}`]);
      }
      const short = `-${rule.commitShortFlag}`;
      prefix(`git ${rule.commitSub} ${short}*`);
      argGlob("git", [rule.commitSub, "*", ` ${short}`]);
      break;
    }
    case "priv":
      for (const program of rule.programs) prefix(program);
      break;
    case "program-ops":
      for (const program of rule.programs) prefix(`${program} ${rule.operand}`);
      break;
    case "gh-ops":
      for (const sub of rule.subcommands) prefix(`${rule.program} ${sub}`);
      break;
    case "words":
      for (const cmd of rule.commands) prefix(cmd);
      break;
    case "rm-root":
      for (const flags of rule.flagClusters) {
        for (const root of rmRootLiterals(rule)) prefix(`${rule.program} ${flags} ${root}`);
      }
      break;
    case "chmod-root":
      prefix(`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}`);
      break;
  }
  return [...out];
}

/** A Cursor glob as a regular expression body: `*` is any text (`/` included), every other character is a literal. */
function cursorGlobSource(glob: string): string {
  return glob
    .split("*")
    .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
    .join(".*");
}

/**
 * Mirrors Cursor's shell matcher: `Shell(x)` matches when `x` globs the command, the command starts
 * with `x` and a space, or `x` globs the first word; `Shell(exe:args)` needs `exe` to glob the first
 * word (or the whole command) and `args` to glob the text after the first space.
 */
export function evaluateCursorShellVerdict(deny: readonly string[], cmd: string): "deny" | "allow" {
  const space = cmd.indexOf(" ");
  const first = space < 0 ? cmd : cmd.slice(0, space);
  const rest = space < 0 ? "" : cmd.slice(space + 1);
  const globs = (glob: string, text: string): boolean =>
    new RegExp(`^${cursorGlobSource(glob)}$`, "s").test(text);
  const denied = deny.some((raw) => {
    const inner = /^Shell\((.*)\)$/s.exec(raw)?.[1];
    if (inner === undefined) return false;
    const colon = /^([^\s:]+):(.*)$/s.exec(inner);
    if (colon) return (globs(colon[1]!, first) || globs(colon[1]!, cmd)) && globs(colon[2]!, rest);
    return (
      globs(inner, cmd) ||
      new RegExp(`^${cursorGlobSource(inner)} `, "s").test(cmd) ||
      globs(inner, first)
    );
  });
  return denied ? "deny" : "allow";
}

/** The command a `Shell(...)` entry is written to deny: `*` becomes a space. */
function sampleCommandForCursorEntry(entry: string): string {
  const inner = /^Shell\((.*)\)$/s.exec(entry)?.[1] ?? entry;
  const colon = /^([^\s:]+):(.*)$/s.exec(inner);
  const raw = colon ? `${colon[1]} ${colon[2]}` : inner;
  return raw.replace(/\*/g, " ").replace(/\s+/g, " ").trim();
}

export type ParityHost = "claude" | "opencode" | "codex" | "cursor";

const PARITY_HOSTS: readonly ParityHost[] = ["claude", "opencode", "codex", "cursor"];

/** Hook rows the generated permission-file rules never cover: the other lost-work and production tier rows plus the inline hook checks. */
const HOOK_ONLY_INLINE_ROW_IDS = [
  "key-read",
  "env-upload",
  "secret-var-upload",
  "ledger-write",
  "live-file-write",
  "analysis-limit",
];

/** Hosts whose permission file states no ask rule, so the ask-tier rows are hook-only there. */
const ASK_HOOK_ONLY_HOSTS: readonly ParityHost[] = ["cursor"];

function hookOnlyRowIds(host: ParityHost): string[] {
  const tierIds = loadHookRuntime()
    .tierTable.filter(
      (row) => !isBackstopTierRow(row) && (row.tier === "lost-work" || row.tier === "production"),
    )
    .map((row) => row.id);
  const askIds = ASK_HOOK_ONLY_HOSTS.includes(host) ? askTierRows().map((row) => row.id) : [];
  return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS, ...askIds];
}

/**
 * Verify every generated Claude `Bash(...)` deny and ask rule, OpenCode `permission.bash` rule, Codex
 * `prefix_rule` and Cursor `Shell(...)` entry agrees with `classifyShell` (an ask rule with the ask-tier
 * verdict), that every hook row is rendered on a host
 * or listed as hook-only for it (Antigravity has no repo-level rules, so every row is hook-only there),
 * and that every canonical command gets the expected verdict on each host.
 * `opts.extra` adds deny entries per host in that host's own format and `opts.extraAsk` ask entries for
 * Claude and OpenCode; `opts.dropHookOnly` removes row ids from a host's
 * hook-only list; `opts.dropRendered` removes the entries of row ids from a host's built output.
 * Returns human-readable mismatch lines (empty when in sync).
 */
export function verifyShellPermissionParity(opts?: {
  extra?: Partial<Record<ParityHost, string[]>>;
  extraAsk?: Partial<Record<"claude" | "opencode", string[]>>;
  dropHookOnly?: Partial<Record<ParityHost, string[]>>;
  dropRendered?: Partial<Record<ParityHost, string[]>>;
}): string[] {
  const { classifyShell, hookContext, denyTable } = loadHookRuntime();
  const ctx = {
    ...hookContext({ cwd: process.cwd() }),
    namesTracked: () => false,
    bkitPath: PARITY_BKIT_PATH,
  };
  const droppedEntries = (host: ParityHost, rows: readonly RowEntries[]): Set<string> =>
    new Set(
      rows
        .filter((row) => opts?.dropRendered?.[host]?.includes(row.id))
        .flatMap((row) => row.entries),
    );
  const claudeRows = [...claudeRowEntries(), ...claudeAskRowEntries()];
  const claudeDropped = droppedEntries("claude", claudeRows);
  const claudeBuilt = buildClaudeShellPermissions();
  const claudeDeny = [
    ...claudeBuilt.deny.filter((entry) => !claudeDropped.has(entry)),
    ...(opts?.extra?.claude ?? []),
  ];
  const claudeAsk = [
    ...claudeBuilt.ask.filter((entry) => !claudeDropped.has(entry)),
    ...(opts?.extraAsk?.claude ?? []),
  ];
  const opencodeRows = [...opencodeRowEntries(), ...opencodeAskRowEntries()];
  const opencodeBash: Record<string, ShellEffect> = buildOpencodeShellPermissions();
  for (const glob of droppedEntries("opencode", opencodeRows)) delete opencodeBash[glob];
  for (const glob of opts?.extra?.opencode ?? []) opencodeBash[glob] = "deny";
  for (const glob of opts?.extraAsk?.opencode ?? []) opencodeBash[glob] = "ask";
  const codexRows = codexRowSpecs();
  const codexBuilt = opts?.dropRendered?.codex
    ? renderCodexRules(
        codexRows
          .filter((row) => !opts.dropRendered?.codex?.includes(row.id))
          .flatMap((row) => row.specs),
      )
    : buildCodexRules();
  const codexText = [codexBuilt, ...(opts?.extra?.codex ?? [])].join("\n");
  const cursorRows = cursorRowEntries();
  const cursorDropped = droppedEntries("cursor", cursorRows);
  const cursorDeny = [
    ...buildCursorShellDeny().filter((entry) => !cursorDropped.has(entry)),
    ...(opts?.extra?.cursor ?? []),
  ];
  const findings: string[] = [];

  const askIds = new Set(askTierRows().map((row) => row.id));
  // Cursor is a host whose hook can prompt; only an ask-tier row's `ask` has a permission-file rule.
  const classifyTier = (cmd: string): ShellEffect => {
    const v = classifyShell(cmd, "cursor", ctx);
    if (!v) return "allow";
    if (v.table === "hard" || v.tier === "deny") return "deny";
    if (v.tier === "ask" && v.id && askIds.has(v.id)) return "ask";
    return "allow";
  };

  for (const [effect, rows] of [
    ["deny", claudeDeny],
    ["ask", claudeAsk],
  ] as const) {
    for (const raw of rows) {
      const m = /^Bash\((.*)\)$/.exec(raw);
      if (!m) {
        findings.push(`claude ${effect}: non-Bash entry ${raw}`);
        continue;
      }
      const pat = m[1]!;
      const sample = sampleCommandForGlob(pat);
      if (!claudeRuleMatches(pat, sample)) {
        findings.push(`claude ${effect} ${raw}: sample "${sample}" does not match its own glob`);
        continue;
      }
      const hookVerdict = classifyTier(sample);
      if (hookVerdict !== effect) {
        findings.push(
          `claude ${effect} ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`,
        );
      }
    }
  }

  for (const [glob, effect] of Object.entries(opencodeBash)) {
    if (OPENCODE_BASE_BASH_KEYS.has(glob)) continue;
    const sample = sampleCommandForGlob(glob);
    if (!globToRegExp(glob).test(sample)) {
      findings.push(`opencode ${effect} "${glob}": sample "${sample}" does not match its own glob`);
      continue;
    }
    const hookVerdict = classifyTier(sample);
    if (hookVerdict !== effect) {
      findings.push(
        `opencode ${effect} "${glob}": sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${effect}`,
      );
    }
    const mapVerdict = evaluateOpencodeShellVerdict(opencodeBash, sample);
    if (mapVerdict !== effect) {
      findings.push(
        `opencode ${effect} "${glob}": sample "${sample}" resolves to ${mapVerdict} in permission.bash, expected ${effect}`,
      );
    }
  }

  let codexRules: Record<string, StarlarkValue>[] = [];
  let codexParsed = true;
  try {
    codexRules = parseCodexRules(codexText);
  } catch (err) {
    codexParsed = false;
    findings.push(`codex rules: ${err instanceof Error ? err.message : String(err)}`);
  }
  for (const rule of codexRules) {
    const label = JSON.stringify(rule.pattern);
    if (rule.decision !== "forbidden" && rule.decision !== "prompt") {
      findings.push(`codex rule ${label}: decision is neither "forbidden" nor "prompt"`);
    }
    const effect: ShellEffect = rule.decision === "prompt" ? "ask" : "deny";
    // Codex prompt rules name its npx standard form; the Cursor classifier used here refuses it.
    const hookEffect: ShellEffect = "deny";
    for (const sample of codexPatternSamples(rule.pattern)) {
      if (evaluateCodexShellVerdict(codexText, sample) !== effect) {
        findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
        continue;
      }
      const hookVerdict = classifyTier(sample);
      if (hookVerdict !== hookEffect) {
        findings.push(
          `codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${hookEffect}`,
        );
      }
    }
    for (const [key, expected] of [
      ["match", hookEffect],
      ["not_match", "allow"],
    ] as const) {
      const examples = Array.isArray(rule[key]) ? (rule[key] as StarlarkValue[]) : [];
      for (const example of examples.map(codexExampleCommand)) {
        const hookVerdict = classifyTier(example);
        if (hookVerdict !== expected) {
          findings.push(
            `codex rule ${label}: ${key} example "${example}" classified by classifyShell as ${hookVerdict}, expected ${expected}`,
          );
        }
      }
    }
  }

  for (const entry of cursorDeny) {
    const sample = sampleCommandForCursorEntry(entry);
    if (evaluateCursorShellVerdict([entry], sample) !== "deny") {
      findings.push(`cursor deny ${entry}: sample "${sample}" does not match its own entry`);
      continue;
    }
    const hookVerdict = classifyTier(sample);
    if (hookVerdict !== "deny") {
      findings.push(
        `cursor deny ${entry}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`,
      );
    }
  }

  /** A row is rendered on a host when its builder emits entries for it and the host's output carries every one. */
  const renderedOn = (rows: readonly RowEntries[], output: ReadonlySet<string>): Set<string> =>
    new Set(
      rows
        .filter((row) => row.entries.length > 0 && row.entries.every((e) => output.has(e)))
        .map((row) => row.id),
    );
  const codexOutput = new Set(codexRules.map((rule) => JSON.stringify(rule.pattern)));
  const renderedByHost: Record<ParityHost, Set<string>> = {
    claude: renderedOn(claudeRows, new Set([...claudeDeny, ...claudeAsk])),
    opencode: renderedOn(
      opencodeRows,
      new Set(Object.keys(opencodeBash).filter((glob) => opencodeBash[glob] !== "allow")),
    ),
    codex: renderedOn(
      codexRows.map((row) => ({
        id: row.id,
        entries: row.specs.map((spec) => JSON.stringify(spec.pattern)),
      })),
      codexOutput,
    ),
    cursor: renderedOn(cursorRows, new Set(cursorDeny)),
  };
  const allIds = [
    ...new Set([
      ...denyTable.map((rule) => rule.id),
      ...backstopTierRows().map((row) => row.id),
      ...askIds,
      ...PARITY_HOSTS.flatMap(hookOnlyRowIds),
    ]),
  ];
  const coverage: { host: string; rendered: ReadonlySet<string>; hookOnly: ReadonlySet<string> }[] =
    [
      ...PARITY_HOSTS.map((host) => ({
        host,
        rendered: renderedByHost[host],
        hookOnly: new Set(
          hookOnlyRowIds(host).filter((id) => !opts?.dropHookOnly?.[host]?.includes(id)),
        ),
      })),
      { host: "antigravity", rendered: new Set<string>(), hookOnly: new Set(allIds) },
    ];
  for (const { host, rendered, hookOnly } of coverage) {
    for (const id of allIds) {
      if (!rendered.has(id) && !hookOnly.has(id)) {
        findings.push(`${host}: row "${id}" is neither rendered nor on the hook-only list`);
      }
    }
  }

  const surfaces: Record<ParityHost, (cmd: string) => ShellEffect> = {
    claude: (cmd) => evaluateClaudeShellVerdict(claudeDeny, claudeAsk, cmd),
    opencode: (cmd) => evaluateOpencodeShellVerdict(opencodeBash, cmd),
    codex: (cmd) => evaluateCodexShellVerdict(codexText, cmd),
    cursor: (cmd) => evaluateCursorShellVerdict(cursorDeny, cmd),
  };
  for (const row of CANONICAL_REPRESENTATIVES) {
    const hookV = classifyTier(row.cmd);
    if (hookV !== row.expect) {
      findings.push(`classifyShell "${row.cmd}": got ${hookV}, expected ${row.expect}`);
    }
    for (const host of PARITY_HOSTS) {
      if (host === "codex" && !codexParsed) continue;
      const expected = row.hostSurface?.[host] ?? row.surface ?? row.expect;
      const got = surfaces[host](row.cmd);
      if (got !== expected) findings.push(`${host} "${row.cmd}": got ${got}, expected ${expected}`);
    }
  }

  for (const cmd of QUOTE_ONLY_OWNER_ANSWER_COMMANDS) {
    if (classifyTier(cmd) === "ask") continue;
    const askedByClaude = claudeAsk.some((raw) => {
      const pat = /^Bash\((.*)\)$/.exec(raw)?.[1];
      return pat !== undefined && claudeRuleMatches(pat, cmd);
    });
    if (askedByClaude) {
      findings.push(`claude ask: a row asks for "${cmd}", which classifyShell leaves silent`);
    }
    const askedByOpencode = Object.entries(opencodeBash).some(
      ([glob, effect]) => effect === "ask" && globToRegExp(glob).test(cmd),
    );
    if (askedByOpencode) {
      findings.push(`opencode ask: a glob asks for "${cmd}", which classifyShell leaves silent`);
    }
  }

  for (const cmd of COVERED_OWNER_ANSWER_COMMANDS) {
    if (classifyTier(cmd) !== "ask") continue;
    if (
      !claudeAsk.some((raw) => {
        const pat = /^Bash\((.*)\)$/.exec(raw)?.[1];
        return pat !== undefined && claudeRuleMatches(pat, cmd);
      })
    ) {
      findings.push(`claude ask: no row asks for "${cmd}", which classifyShell asks for`);
    }
    if (evaluateOpencodeShellVerdict(opencodeBash, cmd) !== "ask") {
      findings.push(`opencode ask: no glob asks for "${cmd}", which classifyShell asks for`);
    }
  }

  return findings;
}
