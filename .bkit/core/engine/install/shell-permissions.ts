// install/shell-permissions.ts — generate the Claude Code `Bash(...)` `permissions.deny` array
// and the OpenCode `permission.bash` deny globs from the hard-deny table (`SHELL_DENY_TABLE` in
// `guardrails-deny.js`), and verify parity against `classifyShell`. No ask rule is generated.

import * as fs from "node:fs";
import * as path from "node:path";
import * as vm from "node:vm";
import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";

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

interface LoadedHookRuntime {
  denyTable: readonly ShellDenyRule[];
  classifyShell: (
    cmd: string,
    host: string,
    ctx: {
      cwd?: string;
      root?: string;
      dirs: string[];
      namesTracked?: (names: string[], target?: string) => boolean;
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

  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, classifyShell, hookContext });`;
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

const wrapClaudeBash = (pattern: string): string => `Bash(${pattern})`;

function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
  if (rule.kind === "rm-root") {
    const out: string[] = [];
    for (const flags of rule.flagClusters) {
      for (const rootGlob of rule.rootGlobs) {
        out.push(wrapClaudeBash(`${rule.program} ${flags} ${rootGlob}`));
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

/** Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table. */
export function buildClaudeShellPermissions(): { deny: string[] } {
  const { denyTable } = loadHookRuntime();
  return { deny: denyTable.flatMap((rule) => claudePatternsForDenyRule(rule)) };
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
    out[`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}*`] = "deny";
    return;
  }
  if (rule.kind === "rm-root") {
    for (const flags of rule.flagClusters) {
      for (const rootGlob of rule.rootGlobs) {
        out[`${rule.program} ${flags} ${rootGlob}`] = "deny";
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
 * the caller's base keys (when supplied), then the hard-deny globs.
 */
export function buildOpencodeShellPermissions(
  base?: Record<string, ShellEffect>,
): Record<string, ShellEffect> {
  const { denyTable } = loadHookRuntime();
  const out: Record<string, ShellEffect> = base ? { ...base } : {};
  for (const rule of denyTable) {
    appendOpencodeDenyEntries(out, rule);
  }
  return out;
}

/**
 * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
 * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` array. It writes no `ask` array.
 */
export function renderClaudeSettingsJson(raw?: string): string {
  const src =
    raw ?? fs.readFileSync(path.join(getSharedRoot(), ".claude", "settings.json"), "utf-8");
  const doc = JSON.parse(src) as {
    permissions?: { deny?: string[]; allow?: string[] };
  };
  const { deny } = buildClaudeShellPermissions();
  const perms = doc.permissions ?? {};
  const nonBashDeny = (perms.deny ?? []).filter((entry) => !entry.startsWith("Bash("));
  perms.deny = [...deny, ...nonBashDeny];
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

function evaluateClaudeShellVerdict(deny: readonly string[], cmd: string): ShellEffect {
  const denied = deny.some((raw) => {
    const m = /^Bash\((.*)\)$/.exec(raw);
    return m ? claudeRuleMatches(m[1]!, cmd) : false;
  });
  return denied ? "deny" : "allow";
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
  if (/^(?:rm -(?:rf|fr)|chmod -R 777) \/\*$/.test(g)) {
    return g.slice(0, -1);
  }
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

/**
 * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
 * permission-file row; `surface` is the permission-file verdict when it differs (lost-work rows get no backstop).
 */
const CANONICAL_REPRESENTATIVES: readonly {
  cmd: string;
  expect: ShellEffect;
  surface?: ShellEffect;
}[] = [
  { cmd: "rm -rf /", expect: "deny" },
  { cmd: "rm -rf ~", expect: "deny" },
  { cmd: "rm -rf ~/", expect: "deny" },
  { cmd: "rm -rf ~/*", expect: "deny" },
  { cmd: "rm -rf $HOME", expect: "deny" },
  { cmd: "rm -rf $HOME/*", expect: "deny" },
  { cmd: "rm -rf ${HOME}", expect: "deny" },
  { cmd: "rm -rf ${HOME}/*", expect: "deny" },
  { cmd: "rm -rf $HOME_CACHE", expect: "allow" },
  { cmd: "rm -rf ${HOME}_tmp", expect: "allow" },
  { cmd: "rm -rf ~backup", expect: "allow" },
  { cmd: "rm -fr /", expect: "deny" },
  { cmd: "rm -fr ~", expect: "deny" },
  { cmd: "chmod -R 777 /", expect: "deny" },
  { cmd: "git push --force origin main", expect: "deny" },
  { cmd: "git push -f origin main", expect: "deny" },
  { cmd: "git push origin dev --force", expect: "deny" },
  { cmd: "git push -uf origin dev", expect: "deny" },
  { cmd: "git push -fu origin feat --force-with-lease", expect: "deny" },
  { cmd: "git push origin +dev", expect: "deny" },
  { cmd: "git -C ../x push --force", expect: "deny" },
  { cmd: "git push --force --no-verify", expect: "deny" },
  { cmd: "git push --force-with-lease", expect: "deny" },
  { cmd: "git push --force-with-lease origin feat", expect: "deny" },
  { cmd: "git push origin feat --force-with-lease", expect: "deny" },
  { cmd: "git -C ../x push --force-with-lease origin dev", expect: "deny" },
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
  { cmd: "pnpm bkit:text:ceiling raise", expect: "deny" },
  { cmd: "gh pr close 1", expect: "allow" },
  { cmd: "gh release delete v1", expect: "allow" },
  { cmd: "bkit tests jump", expect: "allow" },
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
  { cmd: "git stash drop", expect: "deny", surface: "allow" },
  { cmd: "git rebase -i HEAD~3", expect: "allow" },
  { cmd: "git rebase main", expect: "allow" },
  { cmd: "git filter-branch --tree-filter x", expect: "allow" },
  { cmd: "git commit --no-verify -m x", expect: "deny" },
  { cmd: "git commit -n -m x", expect: "deny" },
  { cmd: "git commit -m x", expect: "allow" },
  { cmd: "git status", expect: "allow" },
];

/**
 * Verify every generated Claude `Bash(...)` rule and OpenCode `permission.bash` rule agrees
 * with `classifyShell`, and every canonical command gets the same verdict on all three surfaces.
 * Returns human-readable mismatch lines (empty when in sync).
 */
export function verifyShellPermissionParity(opts?: { extraClaudeDeny?: string[] }): string[] {
  const { classifyShell, hookContext } = loadHookRuntime();
  const ctx = { ...hookContext({ cwd: process.cwd() }), namesTracked: () => false };
  const claude = buildClaudeShellPermissions();
  const claudeDeny = [...claude.deny, ...(opts?.extraClaudeDeny ?? [])];
  const opencodeBash = buildOpencodeShellPermissions();
  const findings: string[] = [];

  const classifyTier = (cmd: string): ShellEffect => {
    const v = classifyShell(cmd, "cursor", ctx);
    if (!v) return "allow";
    if (v.table === "hard" || v.tier === "deny") return "deny";
    return "allow";
  };

  for (const raw of claudeDeny) {
    const m = /^Bash\((.*)\)$/.exec(raw);
    if (!m) {
      findings.push(`claude deny: non-Bash entry ${raw}`);
      continue;
    }
    const pat = m[1]!;
    const sample = sampleCommandForGlob(pat);
    if (!claudeRuleMatches(pat, sample)) {
      findings.push(`claude deny ${raw}: sample "${sample}" does not match its own glob`);
      continue;
    }
    const hookVerdict = classifyTier(sample);
    if (hookVerdict !== "deny") {
      findings.push(
        `claude deny ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`,
      );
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

  for (const row of CANONICAL_REPRESENTATIVES) {
    const hookV = classifyTier(row.cmd);
    const claudeV = evaluateClaudeShellVerdict(claudeDeny, row.cmd);
    const opencodeV = evaluateOpencodeShellVerdict(opencodeBash, row.cmd);
    if (hookV !== row.expect) {
      findings.push(`classifyShell "${row.cmd}": got ${hookV}, expected ${row.expect}`);
    }
    const surfaceExpect = row.surface ?? row.expect;
    if (claudeV !== surfaceExpect) {
      findings.push(`claude "${row.cmd}": got ${claudeV}, expected ${surfaceExpect}`);
    }
    if (opencodeV !== surfaceExpect) {
      findings.push(`opencode "${row.cmd}": got ${opencodeV}, expected ${surfaceExpect}`);
    }
  }

  return findings;
}
