import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

interface ShellPermissionsModule {
  buildClaudeShellPermissions: () => { deny: string[]; ask?: string[] };
  buildOpencodeShellPermissions: () => Record<string, "deny" | "ask" | "allow">;
  renderClaudeSettingsJson: (raw?: string) => string;
  verifyShellPermissionParity: (opts?: { extraClaudeDeny?: string[] }) => string[];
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
  it("shared settings templates contain no hand-written destructive or ask shell globs", () => {
    const claude = readSharedClaudePermissions();
    expect(bashEntries(claude.deny)).toEqual([]);
    expect(bashEntries(rowsOf(claude.ask))).toEqual([]);
    expect(claude.deny).toContain("Read(./**/*.pem)");
    expect(rowsOf(claude.ask)).not.toContain("Read(./.env)");

    const opencodeBash = readSharedOpencodeBash();
    expect(Object.keys(opencodeBash)).toEqual(["*"]);
  });

  it("generated Claude and OpenCode shell patterns match classifyShell and fail on table drift", async () => {
    const perms = await loadShellPerms();
    const claude = perms.buildClaudeShellPermissions();
    expect(claude.deny.length).toBeGreaterThan(0);
    expect(rowsOf(claude.ask)).toEqual([]);

    const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
      permissions: { deny: string[]; ask?: string[] };
    };
    expect(bashEntries(renderedClaude.permissions.deny)).toEqual(bashEntries(claude.deny));
    expect(renderedClaude.permissions.ask).toBeUndefined();

    const opencodeBash = perms.buildOpencodeShellPermissions();
    const bashKeys = Object.keys(opencodeBash);
    expect(opencodeBash["git push *--force*"]).toBe("deny");
    expect(opencodeBash["git push --force-with-lease*"]).toBe("deny");
    expect(opencodeBash["git push --force-if-includes*"]).toBe("deny");
    expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);

    expect(perms.verifyShellPermissionParity()).toEqual([]);
    expect(
      perms.verifyShellPermissionParity({ extraClaudeDeny: ["Bash(git status *)"] }).length,
    ).toBeGreaterThan(0);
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
  it("generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup", async () => {
    const perms = await loadShellPerms();
    const claude = perms.buildClaudeShellPermissions();
    const opencodeBash = perms.buildOpencodeShellPermissions();

    for (const safeCmd of ["rm -rf $HOME_CACHE", "rm -rf ${HOME}_tmp", "rm -rf ~backup"]) {
      expect(evaluateClaudeBash(claude, safeCmd), `claude: ${safeCmd}`).toBe("allow");
      expect(evaluateOpencodeBash(opencodeBash, safeCmd), `opencode: ${safeCmd}`).toBe("allow");
    }

    for (const rootCmd of [
      "rm -rf ~",
      "rm -rf ~/*",
      "rm -rf $HOME",
      "rm -rf $HOME/*",
      "rm -rf ${HOME}",
      "rm -rf ${HOME}/*",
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
    "git stash drop",
    "git stash clear",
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
    "sudo ls",
    "rm -rf ~",
    "npm publish",
  ];
  for (const cmd of hard) {
    expect(evaluateClaudeBash(claude, cmd), `hard-tier command: ${cmd}`).toBe("deny");
  }
});

it("shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs", async () => {
  const perms = await loadShellPerms();
  const claude = perms.buildClaudeShellPermissions();
  expect(rowsOf(claude.ask)).toEqual([]);
  const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
    permissions: { ask?: string[] };
  };
  expect(rendered.permissions.ask).toBeUndefined();

  const opencodeBash = perms.buildOpencodeShellPermissions();
  expect(Object.keys(opencodeBash)).not.toContain("curl *");
  expect(Object.keys(opencodeBash)).not.toContain("wget *");
  expect(Object.values(opencodeBash).every((effect) => effect === "deny")).toBe(true);
  expect(perms.verifyShellPermissionParity()).toEqual([]);
});
