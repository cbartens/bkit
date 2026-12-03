// install/shell-permissions.ts — generate Claude Code `Bash(...)` `permissions.deny`/`ask`
// arrays and OpenCode `permission.bash` rules directly from `.bkit/core/hooks/` rule tables
// (`SHELL_DENY_TABLE` in `guardrails-deny.js` and `SHELL_ASK_TABLE` in `guardrails-tiers.js`),
// and verify parity against `classifyShell`.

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
  leaseFlag: string;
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

type ShellDenyRule = GitForcePushDenyRule | RmRootDenyRule | ChmodRootDenyRule;

type ShellAskRule =
  | {
      id: string;
      kind: "git-no-verify";
      longFlag: string;
      commitSub: string;
      commitShortFlag: string;
      what: string;
    }
  | {
      id: string;
      kind: "git-sub";
      sub: string;
      globalOpts?: boolean;
      colonOnly?: boolean;
      hardFlag?: string;
      subcommands?: string[];
      what: string;
      hardWhat?: string;
    }
  | {
      id: string;
      kind: "git-clean";
      sub: string;
      forceShort: string;
      dryRunShort: string;
      dryRunLong: string;
      commonClusters: string[];
      what: string;
    }
  | {
      id: string;
      kind: "git-tree";
      sub: string;
      canonical: string;
      stagedLong?: string;
      stagedShort?: string;
      worktreeLong?: string;
      worktreeShort?: string;
      what: string;
    }
  | {
      id: string;
      kind: "git-rebase";
      sub: string;
      shortFlag: string;
      longFlag: string;
      what: string;
    }
  | {
      id: string;
      kind: "priv";
      programs: string[];
    }
  | {
      id: string;
      kind: "program-ops";
      programs: string[];
      operand: string;
      what: string;
    }
  | {
      id: string;
      kind: "gh-ops";
      program: string;
      subcommands: string[];
    }
  | {
      id: string;
      kind: "tests-jump";
      programs: string[];
      cliScripts: string[];
      subwords: string[];
      what: string;
    };

interface LoadedHookRuntime {
  denyTable: readonly ShellDenyRule[];
  askTable: readonly ShellAskRule[];
  classifyShell: (
    cmd: string,
    host: string,
    ctx: { cwd?: string; root?: string; dirs: string[] },
  ) => { tier: string; what?: string; fix?: string; path?: string } | null;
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

  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, askTable: SHELL_ASK_TABLE, classifyShell, hookContext });`;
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
  const out: string[] = [];
  const sub = rule.sub;
  for (const lf of rule.longFlags) {
    out.push(wrapClaudeBash(`git ${sub} ${lf}`));
    out.push(wrapClaudeBash(`git ${sub} ${lf} *`));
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

function claudePatternsForAskRule(rule: ShellAskRule): string[] {
  switch (rule.kind) {
    case "priv":
      return rule.programs.map((p) => wrapClaudeBash(`${p}:*`));
    case "program-ops":
      return rule.programs.map((p) => wrapClaudeBash(`${p} ${rule.operand}:*`));
    case "gh-ops":
      return rule.subcommands.map((sub) => wrapClaudeBash(`${rule.program} ${sub}:*`));
    case "tests-jump": {
      const tail = rule.subwords.join(" ");
      return [
        ...rule.programs.map((p) => wrapClaudeBash(`*${p}*${tail}*`)),
        ...rule.cliScripts.map((s) => wrapClaudeBash(`*${s} ${tail}*`)),
      ];
    }
    case "git-no-verify":
      return [
        wrapClaudeBash(`git * ${rule.longFlag}`),
        wrapClaudeBash(`git * ${rule.longFlag} *`),
        wrapClaudeBash(`git ${rule.commitSub} -${rule.commitShortFlag}*`),
        wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag}`),
        wrapClaudeBash(`git ${rule.commitSub} * -${rule.commitShortFlag} *`),
      ];
    case "git-sub": {
      if (rule.colonOnly) {
        return [wrapClaudeBash(`git ${rule.sub}:*`)];
      }
      const out = [wrapClaudeBash(`git ${rule.sub}:*`), wrapClaudeBash(`git ${rule.sub} *`)];
      if (rule.globalOpts) {
        out.push(wrapClaudeBash(`git -* ${rule.sub}`), wrapClaudeBash(`git -* ${rule.sub} *`));
      }
      if (rule.hardFlag) {
        out.push(
          wrapClaudeBash(`git ${rule.sub} ${rule.hardFlag}:*`),
          wrapClaudeBash(`git ${rule.sub} *${rule.hardFlag}*`),
          wrapClaudeBash(`git -* ${rule.sub} *${rule.hardFlag}*`),
        );
      }
      if (rule.subcommands) {
        for (const sub of rule.subcommands) {
          out.push(wrapClaudeBash(`git ${rule.sub} ${sub}:*`));
        }
      }
      return out;
    }
    case "git-clean":
      return [
        ...rule.commonClusters.map((cluster) => wrapClaudeBash(`git ${rule.sub} ${cluster}:*`)),
        wrapClaudeBash(`git ${rule.sub} -*${rule.forceShort}*`),
      ];
    case "git-tree":
      return [
        wrapClaudeBash(`git ${rule.sub} ${rule.canonical}:*`),
        wrapClaudeBash(`git ${rule.sub} *.`),
        wrapClaudeBash(`git ${rule.sub} * . *`),
      ];
    case "git-rebase":
      return [
        wrapClaudeBash(`git ${rule.sub} -${rule.shortFlag}:*`),
        wrapClaudeBash(`git ${rule.sub} * -${rule.shortFlag}`),
        wrapClaudeBash(`git ${rule.sub} * -${rule.shortFlag} *`),
        wrapClaudeBash(`git ${rule.sub} *${rule.longFlag}*`),
      ];
  }
}

/** Generate Claude Code `Bash(...)` `permissions.deny` and `permissions.ask` lists from hook tables. */
export function buildClaudeShellPermissions(): { deny: string[]; ask: string[] } {
  const { denyTable, askTable } = loadHookRuntime();
  const deny = denyTable.flatMap((rule) => claudePatternsForDenyRule(rule));
  const ask = askTable.flatMap((rule) => claudePatternsForAskRule(rule));
  return { deny, ask };
}

function appendOpencodeAskEntries(out: Record<string, ShellEffect>, rule: ShellAskRule): void {
  switch (rule.kind) {
    case "priv":
      for (const p of rule.programs) out[`${p} *`] = "ask";
      return;
    case "program-ops":
      for (const p of rule.programs) out[`${p} ${rule.operand}*`] = "ask";
      return;
    case "gh-ops":
      for (const sub of rule.subcommands) out[`${rule.program} ${sub}*`] = "ask";
      return;
    case "tests-jump": {
      const tail = rule.subwords.join(" ");
      for (const p of rule.programs) out[`*${p}*${tail}*`] = "ask";
      for (const s of rule.cliScripts) out[`*${s} ${tail}*`] = "ask";
      return;
    }
    case "git-no-verify":
      out[`git * ${rule.longFlag}`] = "ask";
      out[`git * ${rule.longFlag} *`] = "ask";
      out[`git ${rule.commitSub} -${rule.commitShortFlag}*`] = "ask";
      out[`git ${rule.commitSub} * -${rule.commitShortFlag}`] = "ask";
      out[`git ${rule.commitSub} * -${rule.commitShortFlag} *`] = "ask";
      return;
    case "git-sub":
      out[`git ${rule.sub}*`] = "ask";
      if (rule.globalOpts) out[`git -* ${rule.sub}*`] = "ask";
      if (rule.hardFlag) {
        out[`git ${rule.sub} ${rule.hardFlag}*`] = "ask";
        out[`git ${rule.sub} *${rule.hardFlag}*`] = "ask";
        out[`git -* ${rule.sub} *${rule.hardFlag}*`] = "ask";
      }
      if (rule.subcommands) {
        for (const sub of rule.subcommands) out[`git ${rule.sub} ${sub}*`] = "ask";
      }
      return;
    case "git-clean":
      for (const cluster of rule.commonClusters) out[`git ${rule.sub} ${cluster}*`] = "ask";
      out[`git ${rule.sub} -*${rule.forceShort}*`] = "ask";
      return;
    case "git-tree":
      out[`git ${rule.sub} ${rule.canonical}*`] = "ask";
      out[`git ${rule.sub} *.`] = "ask";
      out[`git ${rule.sub} * . *`] = "ask";
      return;
    case "git-rebase":
      out[`git ${rule.sub} -${rule.shortFlag}*`] = "ask";
      out[`git ${rule.sub} * -${rule.shortFlag}`] = "ask";
      out[`git ${rule.sub} * -${rule.shortFlag} *`] = "ask";
      out[`git ${rule.sub} *${rule.longFlag}*`] = "ask";
      return;
  }
}

function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: ShellDenyRule): void {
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
  // OpenCode uses last-match-wins: lease-guarded pushes override the broad `*--force*`
  // glob above, while exact `--force` / `-f` / `+refspec` globs below still deny combined
  // force flags (`git push --force-with-lease --force` or `git push -fu ... --force-with-lease`).
  out[`git ${sub} ${rule.leaseFlag}*`] = "ask";
  out[`git ${sub} * ${rule.leaseFlag}*`] = "ask";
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

const OPENCODE_BASE_BASH_KEYS = new Set(["*", "curl *", "wget *"]);

/**
 * Generate the full OpenCode `permission.bash` map in deterministic last-match-wins order:
 * base keys (`*`, `curl *`, `wget *`), then `ask` globs, then `deny` globs (with
 * `--force-with-lease*` ask overrides ordered right after `git push *--force*` and ahead of
 * exact `--force` / `-f` / `+refspec` deny globs).
 */
export function buildOpencodeShellPermissions(
  base?: Record<string, ShellEffect>,
): Record<string, ShellEffect> {
  const { denyTable, askTable } = loadHookRuntime();
  const out: Record<string, ShellEffect> = base
    ? { ...base }
    : {
        "*": "allow",
        "curl *": "ask",
        "wget *": "ask",
      };
  for (const rule of askTable) {
    appendOpencodeAskEntries(out, rule);
  }
  for (const rule of denyTable) {
    appendOpencodeDenyEntries(out, rule);
  }
  return out;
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
  const nonBashAsk = (perms.ask ?? []).filter((entry) => !entry.startsWith("Bash("));
  perms.deny = [...deny, ...nonBashDeny];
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

function evaluateClaudeShellVerdict(
  deny: readonly string[],
  ask: readonly string[],
  cmd: string,
): ShellEffect {
  const matches = (entries: readonly string[]) =>
    entries.some((raw) => {
      const m = /^Bash\((.*)\)$/.exec(raw);
      return m ? claudeRuleMatches(m[1]!, cmd) : false;
    });
  if (matches(deny)) return "deny";
  if (matches(ask)) return "ask";
  return "allow";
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
  g = g.replace(/\*--force\*/g, "--force");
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

const CANONICAL_REPRESENTATIVES: readonly { cmd: string; expect: ShellEffect }[] = [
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
  { cmd: "git push --force-with-lease", expect: "ask" },
  { cmd: "git push --force-with-lease origin feat", expect: "ask" },
  { cmd: "git push origin feat --force-with-lease", expect: "ask" },
  { cmd: "git -C ../x push --force-with-lease origin dev", expect: "ask" },
  { cmd: "git push --force-with-lease --no-verify", expect: "ask" },
  { cmd: "sudo rm x", expect: "ask" },
  { cmd: "doas rm x", expect: "ask" },
  { cmd: "brew install jq", expect: "ask" },
  { cmd: "pnpm publish", expect: "ask" },
  { cmd: "npm publish", expect: "ask" },
  { cmd: "bun publish", expect: "ask" },
  { cmd: "gh repo delete o/r", expect: "ask" },
  { cmd: "gh pr close 1", expect: "ask" },
  { cmd: "gh release delete v1", expect: "ask" },
  { cmd: "bkit tests jump", expect: "ask" },
  { cmd: "git reset --hard HEAD~1", expect: "ask" },
  { cmd: "git -C . reset --hard HEAD~1", expect: "ask" },
  { cmd: "git clean -fd", expect: "ask" },
  { cmd: "git clean -n", expect: "allow" },
  { cmd: "git checkout -- .", expect: "ask" },
  { cmd: "git checkout feature-branch", expect: "allow" },
  { cmd: "git restore .", expect: "ask" },
  { cmd: "git restore src/app.ts", expect: "allow" },
  { cmd: "git stash drop", expect: "ask" },
  { cmd: "git rebase -i HEAD~3", expect: "ask" },
  { cmd: "git rebase main", expect: "allow" },
  { cmd: "git filter-branch --tree-filter x", expect: "ask" },
  { cmd: "git commit --no-verify -m x", expect: "ask" },
  { cmd: "git commit -n -m x", expect: "ask" },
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
  const ctx = hookContext({ cwd: process.cwd() });
  const claude = buildClaudeShellPermissions();
  const claudeDeny = [...claude.deny, ...(opts?.extraClaudeDeny ?? [])];
  const claudeAsk = claude.ask;
  const opencodeBash = buildOpencodeShellPermissions();
  const findings: string[] = [];

  const classifyTier = (cmd: string): ShellEffect => {
    const v = classifyShell(cmd, "cursor", ctx);
    if (!v) return "allow";
    if (v.tier === "deny") return "deny";
    if (v.tier === "ask") return "ask";
    return "allow";
  };

  for (const [tier, entries] of [
    ["deny", claudeDeny],
    ["ask", claudeAsk],
  ] as const) {
    for (const raw of entries) {
      const m = /^Bash\((.*)\)$/.exec(raw);
      if (!m) {
        findings.push(`claude ${tier}: non-Bash entry ${raw}`);
        continue;
      }
      const pat = m[1]!;
      const sample = sampleCommandForGlob(pat);
      if (!claudeRuleMatches(pat, sample)) {
        findings.push(`claude ${tier} ${raw}: sample "${sample}" does not match its own glob`);
        continue;
      }
      const hookVerdict = classifyTier(sample);
      if (hookVerdict !== tier) {
        findings.push(
          `claude ${tier} ${raw}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected ${tier}`,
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

  for (const row of CANONICAL_REPRESENTATIVES) {
    const hookV = classifyTier(row.cmd);
    const claudeV = evaluateClaudeShellVerdict(claudeDeny, claudeAsk, row.cmd);
    const opencodeV = evaluateOpencodeShellVerdict(opencodeBash, row.cmd);
    if (hookV !== row.expect) {
      findings.push(`classifyShell "${row.cmd}": got ${hookV}, expected ${row.expect}`);
    }
    if (claudeV !== row.expect) {
      findings.push(`claude "${row.cmd}": got ${claudeV}, expected ${row.expect}`);
    }
    if (opencodeV !== row.expect) {
      findings.push(`opencode "${row.cmd}": got ${opencodeV}, expected ${row.expect}`);
    }
  }

  return findings;
}
