// checks/after/host-permissions.test.ts — `bkit check` reports ask rules in local and user-level
// host files, and user-level settings that undo the guard's tier alignment. Every finding is an
// advisory; no user-level file is ever written.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  buildClaudeShellPermissions,
  buildGrokAskRows,
  writeGrokAskArtifact,
} from "../../install/shell-permissions";
import { detectHostPermissionAsks, detectUserHostSettings } from "./host-permissions";
import { renderAdvisoriesMarkdown } from "./index";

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

/** A line break, C0 or C1 control character, or U+2028 / U+2029. */
const CONTROL = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;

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
  it('detectUserHostSettings › reports OpenCode V2 permissions rules whose effect is "ask" as an advisory and leaves the file unchanged', () => {
    const body = JSON.stringify({
      permissions: [{ action: "shell", resource: "git push *", effect: "ask" }],
    });
    const file = writeUser("BKIT_OPENCODE_USER_CONFIG", body);
    fs.utimesSync(file, new Date("2020-01-01T00:00:00Z"), new Date("2020-01-01T00:00:00Z"));
    const before = { body: fs.readFileSync(file), mtime: fs.statSync(file).mtimeMs };

    const findings = detectUserHostSettings();

    expect(findings).toHaveLength(1);
    expect(findings[0]?.id).toMatch(/^host-user-ask-/);
    expect(findings[0]?.severity).toBe("advisory");
    expect(findings[0]?.detect).toContain(file);
    expect(findings[0]?.detect).toContain("holds 1 ask rule: shell.git push *: ask");
    expect(findings[0]?.action).toContain(file);
    expect({ body: fs.readFileSync(file), mtime: fs.statSync(file).mtimeMs }).toEqual(before);
  });

  it("detectHostPermissionAsks › reports V2 permissions ask rules in the repo-root opencode.json", () => {
    const file = path.join(tmpDir, "opencode.json");
    const body = JSON.stringify({
      permissions: [{ action: "shell", resource: "git push *", effect: "ask" }],
    });
    fs.writeFileSync(file, body);

    const findings = detectHostPermissionAsks(tmpDir);

    expect(findings).toHaveLength(1);
    expect(findings[0]?.id).toBe("host-local-ask-opencode-json");
    expect(findings[0]?.severity).toBe("advisory");
    expect(findings[0]?.detect).toContain("opencode.json holds 1 ask rule: shell.git push *: ask");
    expect(findings[0]?.action).toContain("opencode.json");
    expect(fs.readFileSync(file, "utf-8")).toBe(body);
  });

  it("keeps a V2 permissions rule with line breaks and control characters on one line of the ask advisory", () => {
    fs.writeFileSync(
      path.join(tmpDir, "opencode.json"),
      JSON.stringify({
        permissions: [
          {
            action: "shell\n## Forged\n**Action:** do X",
            resource: "git\r\npush\u0007\u0085\u2028## Forged two\u2029**Action:** do Y\t*",
            effect: "ask",
          },
        ],
      }),
    );

    const findings = detectHostPermissionAsks(tmpDir);
    const md = renderAdvisoriesMarkdown(findings, { mode: "check", version: "0.0.0" });

    expect(findings).toHaveLength(1);
    expect(findings[0]?.id).toBe("host-local-ask-opencode-json");
    expect(findings[0]?.detect).not.toMatch(CONTROL);
    expect(findings[0]?.action).not.toMatch(CONTROL);
    expect(md.split("\n").filter((line) => line.startsWith("## "))).toEqual([
      "## 1/1 [advisory] host-local-ask-opencode-json",
    ]);
    expect(md.split("\n").filter((line) => line.startsWith("**Action:**"))).toHaveLength(1);
  });

  it("keeps a V1 permission key with line breaks and control characters on one line of the user-level ask advisory", () => {
    writeUser(
      "BKIT_OPENCODE_USER_CONFIG",
      JSON.stringify({
        permission: {
          bash: { "git push\n## Forged\n**Action:** do X\u2028": "ask" },
          "edit\r\n## Forged edit\u0085**Action:** do Y": "ask",
        },
      }),
    );

    const findings = detectUserHostSettings();
    const md = renderAdvisoriesMarkdown(findings, { mode: "check", version: "0.0.0" });

    expect(findings).toHaveLength(1);
    expect(findings[0]?.id).toMatch(/^host-user-ask-/);
    expect(findings[0]?.detect).toContain("holds 2 ask rules");
    expect(findings[0]?.detect).not.toMatch(CONTROL);
    expect(findings[0]?.action).not.toMatch(CONTROL);
    expect(md.split("\n").filter((line) => line.startsWith("## "))).toHaveLength(1);
    expect(md.split("\n").filter((line) => line.startsWith("**Action:**"))).toHaveLength(1);
  });

  it("caps a long V2 permissions resource in the ask advisory", () => {
    const resource = `git push ${"x".repeat(4000)}`;
    fs.writeFileSync(
      path.join(tmpDir, "opencode.json"),
      JSON.stringify({ permissions: [{ action: "shell", resource, effect: "ask" }] }),
    );

    const findings = detectHostPermissionAsks(tmpDir);

    expect(findings).toHaveLength(1);
    expect(findings[0]?.detect).toContain("holds 1 ask rule: shell.git push x");
    expect(findings[0]?.detect).not.toContain(resource);
    expect(findings[0]?.detect).toMatch(/shell\.git push x+…/);
  });

  it("keeps a Codex rules file name with a line break on one line of the ask advisory", () => {
    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".codex", "rules", "a\n## Forged\r**Action:** do X\u2028.rules"),
      'prefix_rule(decision="prompt", pattern=["netlify", "deploy"])\n',
    );

    const findings = detectHostPermissionAsks(tmpDir);
    const md = renderAdvisoriesMarkdown(findings, { mode: "check", version: "0.0.0" });

    expect(findings).toHaveLength(1);
    expect(findings[0]?.id).toMatch(/^host-local-ask-/);
    expect(findings[0]?.detect).toContain("holds 1 ask rule");
    expect(findings[0]?.detect).not.toMatch(CONTROL);
    expect(findings[0]?.action).not.toMatch(CONTROL);
    expect(md.split("\n").filter((line) => line.startsWith("## "))).toHaveLength(1);
    expect(md.split("\n").filter((line) => line.startsWith("**Action:**"))).toHaveLength(1);
  });

  it("detectUserHostSettings › counts V1 and V2 asks in one OpenCode file, lists a V2 rule without a resource by its action, keeps an ask a later allow overrides, and skips allow, deny and malformed V2 entries", () => {
    writeUser(
      "BKIT_OPENCODE_USER_CONFIG",
      JSON.stringify({
        permission: { bash: { "git stash drop *": "ask" } },
        permissions: [
          { action: "shell", resource: "git push *", effect: "ask" },
          { action: "shell", resource: "git push *", effect: "allow" },
          { action: "webfetch", resource: 42, effect: "ask" },
          { action: "read", resource: "*", effect: "allow" },
          { action: "write", resource: "*", effect: "deny" },
          null,
          "ask",
          ["ask"],
          {},
          { resource: "missing-action", effect: "ask" },
          { action: 42, resource: "non-string-action", effect: "ask" },
          { action: "missing-effect", resource: "*" },
          { action: "invalid-effect", resource: "*", effect: "prompt" },
        ],
      }),
    );

    const findings = detectUserHostSettings();

    expect(findings).toHaveLength(1);
    expect(findings[0]?.severity).toBe("advisory");
    expect(findings[0]?.detect).toContain("holds 3 ask rules");
    expect(findings[0]?.detect).toContain("bash.git stash drop *: ask");
    expect(findings[0]?.detect).toContain("shell.git push *: ask");
    expect(findings[0]?.detect).toContain("webfetch: ask");
    expect(findings[0]?.detect).not.toContain("webfetch.42");
    expect(findings[0]?.detect).not.toContain("read.*");
    expect(findings[0]?.detect).not.toContain("write.*");
    expect(findings[0]?.detect).not.toContain("missing-action");
    expect(findings[0]?.detect).not.toContain("non-string-action");
    expect(findings[0]?.detect).not.toContain("missing-effect");
    expect(findings[0]?.detect).not.toContain("invalid-effect");
  });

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

  it("detectHostPermissionAsks › names the Grok ask rows the Cursor module's project lacks", () => {
    expect(detectHostPermissionAsks(tmpDir)).toEqual([]);
    fs.mkdirSync(path.join(tmpDir, ".cursor", "agents"), { recursive: true });
    const [missing] = detectHostPermissionAsks(tmpDir);
    expect(missing).toMatchObject({ id: "grok-owner-ask-missing", severity: "advisory" });
    for (const row of buildGrokAskRows()) expect(missing?.detect).toContain(row);
    expect(missing?.action).toContain("bkit upgrade");
    expect(fs.existsSync(path.join(tmpDir, ".grok"))).toBe(false);

    const file = path.join(tmpDir, ".grok", "config.toml");
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, 'permission = "x"\n');
    const [refused] = detectHostPermissionAsks(tmpDir);
    expect(refused?.action).toContain("by hand");
    for (const row of buildGrokAskRows()) expect(refused?.action).toContain(row);

    // the owner added the rows to a file bkit cannot read: the finding stays, and stays true
    const added = buildGrokAskRows().map((row) => `'${row}'`);
    fs.writeFileSync(file, `[[permission]]\nask = [${added.join(", ")}]\n`);
    const [byHand] = detectHostPermissionAsks(tmpDir);
    expect(byHand?.detect).toContain("cannot tell");
    expect(byHand?.detect).not.toContain("lacks");
    expect(byHand?.action).toContain("Check by hand");
    for (const row of added) expect(byHand?.action).toContain(row);

    fs.rmSync(file);
    writeGrokAskArtifact(tmpDir, false);
    expect(detectHostPermissionAsks(tmpDir)).toEqual([]);
  });

  it("detectHostPermissionAsks › names a Grok ask row that only a comment or another list holds", () => {
    fs.mkdirSync(path.join(tmpDir, ".cursor", "agents"), { recursive: true });
    const file = path.join(tmpDir, ".grok", "config.toml");
    fs.mkdirSync(path.dirname(file));
    const [comment, allowed, other, held] = buildGrokAskRows().map((row) => `'${row}'`);
    fs.writeFileSync(
      file,
      `# ${comment}\n[permission]\nallow = [${allowed}]\nask = [\n  # ${comment}\n  ${held},\n]\n[mine]\nask = [${other}]\n`,
    );
    const [finding] = detectHostPermissionAsks(tmpDir);
    for (const row of [comment, allowed, other]) expect(finding?.detect).toContain(row);
    expect(finding?.detect).not.toContain(held);
    expect(finding?.action).toContain("bkit upgrade");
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

  it('advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile', () => {
    const file = writeUser(
      "BKIT_CODEX_USER_CONFIG",
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
    );

    const findings = detectUserHostSettings();
    const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

    expect(finding).toBeDefined();
    expect(finding?.severity).toBe("advisory");
    expect(finding?.detect).toContain(file);
    expect(finding?.detect).toContain("workspace-write");
    expect(finding?.action).toContain('default_permissions = "bkit"');
    expect(finding?.action).toContain('extends = ":workspace"');
    expect(finding?.action).toContain('".git" = "write"');
    expect(finding?.action).toContain('".git/hooks" = "read"');
    expect(finding?.action).toContain("network.enabled = true");
    expect(finding?.action).toContain("sandbox_mode");
  });

  it("advises when Codex config sets both sandbox_mode and default_permissions", () => {
    const file = writeUser(
      "BKIT_CODEX_USER_CONFIG",
      [
        'approval_policy = "never"',
        'sandbox_mode = "workspace-write"',
        'default_permissions = "bkit"',
        "",
        '[permissions.bkit.filesystem.":workspace_roots"]',
        'extends = ":workspace"',
        '".git" = "write"',
        '".git/hooks" = "read"',
        "",
        "[permissions.bkit.network]",
        "enabled = true",
        "",
      ].join("\n"),
    );

    const findings = detectUserHostSettings();
    const finding = findings.find((f) => f.detect.includes("default_permissions"));

    expect(finding).toBeDefined();
    expect(finding?.severity).toBe("advisory");
    expect(finding?.detect).toContain(file);
    expect(finding?.detect).toContain("sandbox_mode");
    expect(finding?.action).toContain("sandbox_mode");
    expect(finding?.action).toContain("[permissions.bkit]");
  });

  it('emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode', () => {
    writeUser(
      "BKIT_CODEX_USER_CONFIG",
      [
        'approval_policy = "never"',
        'default_permissions = "bkit"',
        "",
        '[permissions.bkit.filesystem.":workspace_roots"]',
        'extends = ":workspace"',
        '".git" = "write"',
        '".git/hooks" = "read"',
        "",
        "[permissions.bkit.network]",
        "enabled = true",
        "",
      ].join("\n"),
    );

    expect(detectUserHostSettings()).toEqual([]);
  });

  it('emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"', () => {
    writeUser(
      "BKIT_CODEX_USER_CONFIG",
      'approval_policy = "never"\nsandbox_mode = "danger-full-access"\n',
    );

    expect(detectUserHostSettings()).toEqual([]);
  });

  it("advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat", () => {
    writeUser(
      "BKIT_CODEX_USER_CONFIG",
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
    );

    const findings = detectUserHostSettings();
    const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

    expect(finding).toBeDefined();
    expect(finding?.action).toContain('".git" = "write"');
    expect(finding?.action).not.toContain('".git/config" = "read"');
    expect(finding?.action).toContain(".git/config");
  });

  it("advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in", () => {
    writeUser(
      "BKIT_CODEX_USER_CONFIG",
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
    );

    const findings = detectUserHostSettings();
    const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

    expect(finding).toBeDefined();
    expect(finding?.action).toContain("network.enabled = true");
    expect(finding?.action).toMatch(/all.*repos|every.*repo|workstation-wide|across all/i);
    expect(finding?.action).toContain(".codex/config.toml");
    expect(finding?.action).toContain("--profile");
  });

  it("advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in", () => {
    for (const content of [
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);
      const findings = detectUserHostSettings();
      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

      expect(finding).toBeDefined();
      expect(finding?.action).toMatch(
        /~\/\.codex\/bkit\.config\.toml|-c\s+default_permissions=bkit/,
      );
    }
  });

  it("advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it", () => {
    for (const content of [
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);
      const findings = detectUserHostSettings();
      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

      expect(finding).toBeDefined();
      expect(finding?.action).not.toMatch(/rely on bkit(?:-guardrails| guardrails)/i);
      expect(finding?.action).toMatch(/trusted repo/i);
      expect(finding?.action).toMatch(/(?:does not|do not|cannot|won't)\s+block/i);
      expect(finding?.action).toMatch(
        /direct\s+`?\.git\/config`?|core\.fsmonitor|core\.sshCommand|credential\.helper|diff\.external/i,
      );
    }
  });

  it("advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in", () => {
    for (const content of [
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);
      const findings = detectUserHostSettings();
      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

      expect(finding).toBeDefined();
      expect(finding?.action).toContain("network.enabled = true");
      expect(finding?.action).toContain(".codex/config.toml");
      expect(finding?.action).toContain("~/.codex/bkit.config.toml");
      expect(finding?.action).toContain("codex --profile bkit");
      expect(finding?.action).toMatch(/~\/\.codex\/bkit\.config\.toml.*codex --profile bkit/);
    }
  });
});

/** bkit's own `--by=owner` Codex prompt rules, in the shape `.codex/rules/bkit.rules` carries them. */
function bkitOwnerCodexRules(): string {
  const rule = (pattern: string, match: string): string =>
    [
      "prefix_rule(",
      `    pattern = [${pattern}],`,
      '    decision = "prompt",',
      '    justification = "bkit decisions apply --by=owner records an answer as the owner: only the owner approves it.",',
      `    match = ["${match}"],`,
      '    not_match = ["bkit decisions apply --by=worker --file=d.md --answer=Q1=A"],',
      ")",
      "",
    ].join("\n");
  return [
    rule(
      '"npx", "bkit", "decisions", "apply", "--by=owner"',
      "npx bkit decisions apply --by=owner --file=d.md",
    ),
    rule(
      '"npx", "bkit", "decisions", "apply", "--by", "owner"',
      "npx bkit decisions apply --by owner --file=d.md",
    ),
  ].join("\n");
}

describe("host-permissions — bkit's own --by=owner rows", () => {
  it("bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory", () => {
    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
    const rules = bkitOwnerCodexRules()
      .replaceAll('pattern = ["bkit"', 'pattern = ["npx", "bkit"')
      .replaceAll('match = ["bkit decisions', 'match = ["npx bkit decisions');
    fs.writeFileSync(path.join(tmpDir, ".codex", "rules", "bkit.rules"), rules);

    const findings = detectHostPermissionAsks(tmpDir);

    expect(findings.map((f) => f.id)).not.toContain("host-local-ask-codex-rules-bkit-rules");
    expect(findings).toEqual([]);
  });

  it("another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted", () => {
    fs.mkdirSync(path.join(tmpDir, ".codex", "rules"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".codex", "rules", "bkit.rules"),
      `${bkitOwnerCodexRules()}\nprefix_rule(pattern=["fly", "deploy"], decision="prompt")\n`,
    );

    const findings = detectHostPermissionAsks(tmpDir);

    expect(findings).toHaveLength(1);
    const [finding] = findings;
    expect(finding?.id).toBe("host-local-ask-codex-rules-bkit-rules");
    expect(finding?.detect).toContain(".codex/rules/bkit.rules holds 1 ask rule:");
    expect(finding?.detect).toContain("fly");
    expect(finding?.detect).not.toContain("--by");
  });

  it("bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory", () => {
    // the rows bkit install generates today: the standard form only (a quoted absolute path to bkit)
    const generatedAsk = buildClaudeShellPermissions().ask;
    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner)');
    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner *)');
    fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
    fs.writeFileSync(
      path.join(tmpDir, ".cursor", "cli.json"),
      JSON.stringify({
        permissions: {
          deny: ["Shell(sudo)"],
          ask: generatedAsk,
        },
      }),
    );

    const findings = detectHostPermissionAsks(tmpDir);

    expect(findings.map((f) => f.id)).not.toContain("host-local-ask-cursor-cli-json");
    expect(findings).toEqual([]);
  });
});
