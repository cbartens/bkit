// checks/after/host-permissions.test.ts — `bkit check` reports ask rules in local and user-level
// host files, and user-level settings that undo the guard's tier alignment. Every finding is an
// advisory; no user-level file is ever written.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { detectHostPermissionAsks, detectUserHostSettings } from "./host-permissions";

const USER_ENV = [
  "BKIT_CLAUDE_USER_CONFIG",
  "BKIT_CODEX_USER_CONFIG",
  "BKIT_OPENCODE_USER_CONFIG",
  "BKIT_CURSOR_USER_CONFIG",
  "BKIT_ANTIGRAVITY_USER_CONFIG",
] as const;

let tmpDir: string;
let userDir: string;
let savedEnv: Record<string, string | undefined>;

/** Point every user-level override at a path that does not exist, inside the scratch folder. */
function isolateUserFiles(): void {
  for (const key of USER_ENV) process.env[key] = path.join(userDir, `${key}.missing`);
}

function writeUser(key: (typeof USER_ENV)[number], text: string): string {
  const file = path.join(userDir, `${key}.file`);
  fs.writeFileSync(file, text);
  process.env[key] = file;
  return file;
}

function text(findings: Array<{ detect: string; action: string }>): string {
  return findings.map((f) => `${f.detect}\n${f.action}`).join("\n");
}

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-host-perms-"));
  userDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-host-perms-user-"));
  savedEnv = Object.fromEntries(USER_ENV.map((k) => [k, process.env[k]]));
  isolateUserFiles();
});

afterEach(() => {
  for (const key of USER_ENV) {
    if (savedEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[key];
  }
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.rmSync(userDir, { recursive: true, force: true });
});

describe("host-permissions", () => {
  it("detectHostPermissionAsks › reports local ask rules per host", () => {
    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".claude", "settings.local.json"),
      JSON.stringify({ permissions: { ask: ["Bash(git stash drop:*)"] } }),
    );
    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".codex", "rules", "local.rules"),
      'prefix_rule(pattern=["git", "reset"], decision="prompt")\n',
    );
    fs.writeFileSync(
      path.join(tmpDir, "opencode.json"),
      JSON.stringify({ permission: { bash: { "git push *": "ask" } } }),
    );

    const findings = detectHostPermissionAsks(tmpDir);
    const all = text(findings);

    expect(findings.length).toBeGreaterThan(0);
    expect(all).toContain(".claude/settings.local.json");
    expect(all).toContain(".codex/rules/local.rules");
    expect(all).toContain("opencode.json");
  });

  it("detectHostPermissionAsks › lists a local ask row and leaves it to the repo", () => {
    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
    const file = path.join(tmpDir, ".claude", "settings.local.json");
    const body = JSON.stringify({ permissions: { ask: ["Bash(vercel deploy:*)"] } });
    fs.writeFileSync(file, body);

    const findings = detectHostPermissionAsks(tmpDir);

    expect(findings).toHaveLength(1);
    const [finding] = findings;
    expect(finding?.severity).toBe("advisory");
    expect(finding?.detect).toContain(".claude/settings.local.json");
    expect(finding?.detect).toContain("Bash(vercel deploy:*)");
    expect(finding?.action).toContain(".claude/settings.local.json");
    expect(finding?.action).not.toContain("bkit.guard");
    expect(finding?.action).not.toContain("bkit upgrade");
    expect(fs.readFileSync(file, "utf-8")).toBe(body);
  });

  it("detectHostPermissionAsks › lists Codex prompt rules from every rules file, multi-line and single-quoted", () => {
    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".codex", "rules", "deploy.rules"),
      "prefix_rule(\n  pattern=['fly', 'deploy'],\n  decision='prompt',\n)\n",
    );
    fs.writeFileSync(
      path.join(tmpDir, ".codex", "rules", "local.rules"),
      [
        'prefix_rule(justification="prod", decision="prompt", pattern=["netlify", "deploy"])',
        '# prefix_rule(pattern=["old"], decision="prompt")',
        'prefix_rule(pattern=["ls"], decision="allow")',
        "",
      ].join("\n"),
    );

    const all = text(detectHostPermissionAsks(tmpDir));

    expect(all).toContain(".codex/rules/deploy.rules holds 1 ask rule");
    expect(all).toContain("fly");
    expect(all).toContain(".codex/rules/local.rules holds 1 ask rule");
    expect(all).toContain("netlify");
    expect(all).not.toContain('"old"');
    expect(all).not.toContain('"ls"');
  });

  it("detectUserHostSettings › reports user-level ask rules", () => {
    writeUser(
      "BKIT_OPENCODE_USER_CONFIG",
      JSON.stringify({ permission: { bash: { "git stash drop *": "ask" } } }),
    );
    writeUser(
      "BKIT_CLAUDE_USER_CONFIG",
      JSON.stringify({ permissions: { ask: ["Bash(git reset:*)"] } }),
    );

    const findings = detectUserHostSettings();
    const all = text(findings);

    expect(findings.length).toBeGreaterThan(0);
    expect(all).toContain(process.env["BKIT_OPENCODE_USER_CONFIG"]);
    expect(all).toContain(process.env["BKIT_CLAUDE_USER_CONFIG"]);
    expect(all).toContain("git stash drop");
    expect(all).not.toContain("bkit.guard");
    expect(all).not.toContain("bkit upgrade");
  });

  it("detectUserHostSettings › reports alignment-breaking user settings with the fix", () => {
    writeUser(
      "BKIT_CODEX_USER_CONFIG",
      'approval_policy = "untrusted"\napprovals_reviewer = "user"\n',
    );

    const findings = detectUserHostSettings();

    const policy = findings.find((f) => f.detect.includes("approval_policy"));
    expect(policy).toBeDefined();
    expect(policy?.detect).toContain(process.env["BKIT_CODEX_USER_CONFIG"]);
    expect(policy?.action.trim().length).toBeGreaterThan(0);
    expect(policy?.action).toContain("approval_policy");
  });

  it("detectUserHostSettings › user-level findings are advisories, never blockers", () => {
    writeUser(
      "BKIT_CLAUDE_USER_CONFIG",
      JSON.stringify({ permissions: { ask: ["Bash(git reset:*)"] } }),
    );
    writeUser("BKIT_CODEX_USER_CONFIG", 'approval_policy = "untrusted"\n');
    writeUser(
      "BKIT_OPENCODE_USER_CONFIG",
      JSON.stringify({ permission: { bash: { "git push *": "ask" } } }),
    );

    const findings = detectUserHostSettings();

    expect(findings.length).toBeGreaterThan(0);
    expect(findings.filter((f) => f.severity === "blocker")).toEqual([]);
    expect(findings.every((f) => f.severity === "advisory")).toBe(true);
  });

  it("detectUserHostSettings › never writes a user-level file", () => {
    const files = [
      writeUser(
        "BKIT_CLAUDE_USER_CONFIG",
        JSON.stringify({ permissions: { ask: ["Bash(git reset:*)"] } }),
      ),
      writeUser("BKIT_CODEX_USER_CONFIG", 'approval_policy = "untrusted"\n'),
      writeUser(
        "BKIT_OPENCODE_USER_CONFIG",
        JSON.stringify({ permission: { bash: { "git push *": "ask" } } }),
      ),
    ];
    const old = new Date("2020-01-01T00:00:00Z");
    for (const f of files) fs.utimesSync(f, old, old);
    const before = files.map((f) => ({
      mtime: fs.statSync(f).mtimeMs,
      body: fs.readFileSync(f, "utf-8"),
    }));

    const findings = detectUserHostSettings();

    expect(findings.length).toBeGreaterThan(0);
    const after = files.map((f) => ({
      mtime: fs.statSync(f).mtimeMs,
      body: fs.readFileSync(f, "utf-8"),
    }));
    expect(after).toEqual(before);
  });
});
