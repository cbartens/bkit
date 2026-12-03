import * as fs from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

interface ShellPermissionsModule {
  buildClaudeShellPermissions: () => { deny: string[]; ask: string[] };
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

function readSharedClaudePermissions(): { deny: string[]; ask: string[]; allow: string[] } {
  const parsed = JSON.parse(fs.readFileSync(CLAUDE_SHARED, "utf-8")) as {
    permissions: { deny: string[]; ask: string[]; allow: string[] };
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
    expect(bashEntries(claude.ask)).toEqual([]);
    expect(claude.deny).toContain("Read(./**/*.pem)");
    expect(claude.ask).toContain("Read(./.env)");

    const opencodeBash = readSharedOpencodeBash();
    expect(Object.keys(opencodeBash)).toEqual(["*", "curl *", "wget *"]);
  });

  it("generated Claude and OpenCode shell patterns match classifyShell and fail on table drift", async () => {
    const perms = await loadShellPerms();
    const claude = perms.buildClaudeShellPermissions();
    expect(claude.deny.length).toBeGreaterThan(0);
    expect(claude.ask.length).toBeGreaterThan(0);
    expect(claude.deny.every((entry) => entry.startsWith("Bash("))).toBe(true);
    expect(claude.ask.every((entry) => entry.startsWith("Bash("))).toBe(true);

    const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
      permissions: { deny: string[]; ask: string[] };
    };
    expect(bashEntries(renderedClaude.permissions.deny)).toEqual(claude.deny);
    expect(bashEntries(renderedClaude.permissions.ask)).toEqual(claude.ask);

    const opencodeBash = perms.buildOpencodeShellPermissions();
    const bashKeys = Object.keys(opencodeBash);
    expect(opencodeBash["git push *--force*"]).toBe("deny");
    expect(opencodeBash["git push --force-with-lease*"]).toBe("ask");
    expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
    expect(bashKeys.indexOf("git push --force-with-lease*")).toBeGreaterThan(
      bashKeys.indexOf("git push *--force*"),
    );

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
      "ask",
    );
    expect(bashKeys.indexOf("git push -f*")).toBeGreaterThan(
      bashKeys.indexOf("git push * --force-with-lease*"),
    );
    expect(perms.verifyShellPermissionParity()).toEqual([]);
  });
});

function evaluateClaudeBash(
  perms: { deny: readonly string[]; ask: readonly string[] },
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
  if (matches(perms.ask)) return "ask";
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
