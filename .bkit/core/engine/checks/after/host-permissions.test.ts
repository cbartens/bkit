// checks/after/host-permissions.test.ts — `bkit check` reports ask rules in local and user-level
// host files, and user-level settings that undo the guard's tier alignment. Every finding is an
// advisory; no user-level file is ever written.

import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { detectHostPermissionAsks, detectUserHostSettings } from "./host-permissions";
import { renderAdvisoriesMarkdown } from "./index";
import { mergeCodexConfigToml } from "../../install/codex-config";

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

  it("detectUserHostSettings › raises no advisory for a Codex approvals_reviewer of user", () => {
    writeUser("BKIT_CODEX_USER_CONFIG", 'approvals_reviewer = "user"\n');

    expect(detectUserHostSettings()).toEqual([]);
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

  it("advisory for Codex workspace-write names no Git exception for the home file", () => {
    writeUser("BKIT_CODEX_USER_CONFIG", 'sandbox_mode = "workspace-write"\n');

    const findings = detectUserHostSettings();
    const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

    expect(finding).toBeDefined();
    expect(finding?.action).not.toContain('".git/config" = "read"');
  });

  it("advisory for Codex sandbox points at the project .codex/config.toml", () => {
    writeUser("BKIT_CODEX_USER_CONFIG", 'sandbox_mode = "workspace-write"\n');

    const findings = detectUserHostSettings();
    const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

    expect(finding).toBeDefined();
    expect(finding?.action).toContain(".codex/config.toml");
  });

  it("advisory for Codex sandbox fires with and without a home default_permissions", () => {
    for (const content of [
      'sandbox_mode = "workspace-write"\n',
      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);
      const findings = detectUserHostSettings();
      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

      expect(finding).toBeDefined();
    }
  });

  it("advisory for Codex sandbox claims no protection from bkit guardrails", () => {
    for (const content of [
      'sandbox_mode = "workspace-write"\n',
      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);
      const findings = detectUserHostSettings();
      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

      expect(finding).toBeDefined();
      expect(finding?.action).not.toMatch(/rely on bkit(?:-guardrails| guardrails)/i);
    }
  });

  it("advisory for Codex sandbox gives the same project-file fix for both home selectors", () => {
    for (const content of [
      'sandbox_mode = "workspace-write"\n',
      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);
      const findings = detectUserHostSettings();
      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));

      expect(finding).toBeDefined();
      expect(finding?.action).toContain(".codex/config.toml");
    }
  });

  it("flags a home default_permissions profile the home file never defines and names the file", () => {
    for (const content of [
      'default_permissions = "bkit"\n',
      "default_permissions = 'work'\n",
      'default_permissions = "bkit"\n\n[permissions.other]\nextends = ":workspace"\n',
    ]) {
      const file = writeUser("BKIT_CODEX_USER_CONFIG", content);

      const findings = detectUserHostSettings(tmpDir);

      expect(findings, content).toHaveLength(1);
      expect(findings[0]?.severity).toBe("advisory");
      expect(findings[0]?.detect).toContain(file);
      expect(findings[0]?.detect).toContain("default_permissions");
      expect(findings[0]?.action).toContain(file);
      expect(findings[0]?.action).toContain('default_permissions = ":workspace"');
      expect(fs.readFileSync(file, "utf-8")).toBe(content);
    }

    // A selector the home file does define, a built-in one, or none at all is quiet.
    for (const content of [
      'model = "x"\n',
      'default_permissions = ":workspace"\n\n[permissions.bkit]\nextends = ":workspace"\n',
      'default_permissions = "bkit"\n\n[permissions.bkit]\nextends = ":workspace"\n',
      'default_permissions = "bkit"\n\n[permissions.bkit.network]\nenabled = true\n',
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);
      expect(detectUserHostSettings(tmpDir), content).toEqual([]);
    }

    // The selector in the project file alone says nothing about the home file.
    fs.mkdirSync(path.join(tmpDir, ".codex"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, ".codex", "config.toml"), 'default_permissions = "bkit"\n');
    writeUser("BKIT_CODEX_USER_CONFIG", "");
    expect(detectUserHostSettings(tmpDir)).toEqual([]);
  });

  it("never recommends approval_policy never or on-failure or home network and Git exceptions", () => {
    for (const content of [
      'approval_policy = "untrusted"\napprovals_reviewer = "user"\n',
      'approval_policy = "on-request"\napprovals_reviewer = "user"\n',
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);
      expect(detectUserHostSettings(tmpDir), content).toEqual([]);
    }

    for (const content of [
      'sandbox_mode = "workspace-write"\n',
      "sandbox_mode = 'workspace-write'\n",
      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
      "sandbox_mode = 'workspace-write'\ndefault_permissions = 'bkit'\n",
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", content);

      const findings = detectUserHostSettings(tmpDir);
      const sandbox = findings.find((f) => f.detect.includes("sandbox_mode"));

      expect(sandbox, content).toBeDefined();
      expect(sandbox?.action).toContain("sandbox_mode");
      expect(sandbox?.action).toContain("[sandbox_workspace_write]");
      expect(sandbox?.action).toContain(".codex/config.toml");
      expect(sandbox?.action).toContain("**`bkit`**");
      for (const finding of findings) {
        expect(finding.action).not.toMatch(/"never"|"on-failure"/);
        expect(finding.action).not.toMatch(/network\.enabled|"\.git"|\.git\/hooks/);
      }
    }
  });

  it("flags Claude defaultMode manual beside default and plan", () => {
    for (const mode of ["manual", "default", "plan"]) {
      const file = writeUser(
        "BKIT_CLAUDE_USER_CONFIG",
        JSON.stringify({ permissions: { defaultMode: mode } }),
      );

      const findings = detectUserHostSettings(tmpDir);

      expect(findings, mode).toHaveLength(1);
      expect(findings[0]?.id).toMatch(/^host-user-permission-mode-/);
      expect(findings[0]?.severity).toBe("advisory");
      expect(findings[0]?.detect).toContain(file);
      expect(findings[0]?.detect).toContain(`"${mode}"`);
      expect(findings[0]?.action).toContain("acceptEdits");
      expect(findings[0]?.action).toContain("Bypass permissions");
    }
    for (const mode of ["acceptEdits", "bypassPermissions", "auto"]) {
      writeUser("BKIT_CLAUDE_USER_CONFIG", JSON.stringify({ permissions: { defaultMode: mode } }));
      expect(detectUserHostSettings(tmpDir), mode).toEqual([]);
    }
  });

  it("flags the Antigravity Request Review preset AGENT_PERMISSION_PRESET_DEFAULT and not Auto or Turbo", () => {
    const preset = (value: string): string =>
      JSON.stringify({ userSettings: { permissionPreset: value } });
    const file = writeUser(
      "BKIT_ANTIGRAVITY_USER_CONFIG",
      preset("AGENT_PERMISSION_PRESET_DEFAULT"),
    );

    const findings = detectUserHostSettings(tmpDir);

    expect(findings).toHaveLength(1);
    expect(findings[0]?.id).toMatch(/^host-user-permission-preset-/);
    expect(findings[0]?.detect).toContain(file);
    expect(findings[0]?.detect).toContain("Request Review");
    expect(findings[0]?.action).toContain("AGENT_PERMISSION_PRESET_AUTO");
    expect(findings[0]?.action).toContain("AGENT_PERMISSION_PRESET_TURBO");

    for (const value of ["AGENT_PERMISSION_PRESET_AUTO", "AGENT_PERMISSION_PRESET_TURBO"]) {
      writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", preset(value));
      expect(detectUserHostSettings(tmpDir), value).toEqual([]);
    }
  });

  it("lists missing Antigravity Deny grants only when the project installs Antigravity", () => {
    const grants = [
      "command(git push --force)",
      "command(git push -f)",
      "command(git push origin main)",
      "command(git stash drop)",
      "command(git stash clear)",
      "command(bkit manage end)",
      "command(./node_modules/.bin/bkit manage end)",
      "command(sudo)",
    ];
    const config = (deny: string[]): string =>
      JSON.stringify({
        userSettings: {
          permissionPreset: "AGENT_PERMISSION_PRESET_TURBO",
          globalPermissionGrants: { deny },
        },
      });
    writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config([]));
    expect(detectUserHostSettings(tmpDir)).toEqual([]);

    fs.mkdirSync(path.join(tmpDir, ".agents", "plugins", "bkit"), { recursive: true });
    fs.writeFileSync(path.join(tmpDir, ".agents", "plugins", "bkit", "plugin.json"), "{}\n");

    const file = writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config([]));
    const none = detectUserHostSettings(tmpDir);

    expect(none).toHaveLength(1);
    expect(none[0]?.severity).toBe("advisory");
    for (const grant of grants) expect(text(none)).toContain(grant);
    expect(none[0]?.action).toContain("Tool Permissions");
    expect(none[0]?.action).toContain("~/.gemini/config/projects/");
    expect(none[0]?.action).toMatch(/bkit does not write/);
    expect(text(none)).not.toMatch(/\bAsk\b|command\([^)]*\*/);
    expect(fs.readFileSync(file, "utf-8")).toBe(config([]));

    const present = grants.filter((_, i) => i % 2 === 0);
    const missing = grants.filter((_, i) => i % 2 === 1);
    writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config(present));
    const some = detectUserHostSettings(tmpDir);

    expect(some).toHaveLength(1);
    for (const grant of missing) expect(text(some)).toContain(grant);
    for (const grant of present) expect(text(some)).not.toContain(grant);

    writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config(grants));
    expect(detectUserHostSettings(tmpDir)).toEqual([]);
  });

  it("flags a legacy sandbox_mode in the project Codex config", () => {
    const file = path.join(tmpDir, ".codex", "config.toml");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const project = (body: string) => {
      fs.writeFileSync(file, body);
      return [...detectHostPermissionAsks(tmpDir), ...detectUserHostSettings(tmpDir)];
    };

    for (const body of [
      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
      "sandbox_mode = 'workspace-write'\ndefault_permissions = 'bkit'\n",
      'default_permissions = "bkit"\nsandbox_mode = "danger-full-access"\n\n[sandbox_workspace_write]\nnetwork_access = true\n',
    ]) {
      const findings = project(body);

      expect(findings, body).toHaveLength(1);
      expect(findings[0]?.severity).toBe("advisory");
      expect(findings[0]?.detect).toContain(".codex/config.toml");
      expect(findings[0]?.detect).toContain("sandbox_mode");
      expect(findings[0]?.action).toMatch(/remove/i);
      expect(findings[0]?.action).toContain("sandbox_mode");
      expect(findings[0]?.action).toContain("[sandbox_workspace_write]");
      expect(fs.readFileSync(file, "utf-8"), "the advisory only reads").toBe(body);
    }

    for (const body of [
      'default_permissions = "bkit"\n',
      'default_permissions = "bkit"\n\n[profiles.ci]\nsandbox_mode = "workspace-write"\n',
    ]) {
      expect(project(body), body).toEqual([]);
    }

    // The older setting alone gets a note that bkit left it in force.
    const older = project('sandbox_mode = "workspace-write"\n');
    expect(older).toHaveLength(1);
    expect(older[0]?.severity).toBe("advisory");
    expect(older[0]?.detect).toContain(".codex/config.toml");
    expect(text(older)).toContain("sandbox_mode");
    expect(text(older)).toContain("bkit upgrade");

    // The merge leaves the consumer's key as written, on a second run too.
    const merged = mergeCodexConfigToml("sandbox_mode = 'workspace-write'\n");
    expect(merged).toContain("sandbox_mode = 'workspace-write'\n");
    expect(mergeCodexConfigToml(merged)).toBe(merged);
    expect(project(merged)).toHaveLength(1);
  });

  it("says that Codex ignores sandbox_mode beside default_permissions and how to keep either", () => {
    const projectFile = path.join(tmpDir, ".codex", "config.toml");
    fs.mkdirSync(path.dirname(projectFile), { recursive: true });
    const read = () => [...detectHostPermissionAsks(tmpDir), ...detectUserHostSettings(tmpDir)];
    const expectFacts = (file: string, shown: string, body: string): void => {
      const findings = read();

      expect(findings, body).toHaveLength(1);
      expect(findings[0]?.severity).toBe("advisory");
      expect(findings[0]?.detect).toContain(shown);
      expect(findings[0]?.detect).toContain("sandbox_mode");
      expect(findings[0]?.detect).toContain("default_permissions");
      const said = text(findings).replaceAll("`", "");
      // Which key Codex uses.
      expect(said).toMatch(/\buses (the )?default_permissions/i);
      expect(said).toMatch(/\bignores (the )?(legacy )?sandbox_mode/i);
      expect(said).not.toMatch(/sandbox_mode[^\n]{0,60}overrides default_permissions/i);
      // How to keep either one.
      expect(findings[0]?.action).toMatch(/remove[^.\n]*default_permissions/i);
      expect(findings[0]?.action).toContain("[permissions");
      expect(findings[0]?.action).toMatch(/remove[^.\n]*sandbox_mode/i);
      expect(findings[0]?.action).toContain("[sandbox_workspace_write]");
      // What the bkit profile allows.
      expect(said).toMatch(/network/i);
      expect(said).toMatch(/\.git(?![a-z])/);
      expect(said).toContain("~/.cache/bkit");
      expect(said).toContain("~/.local/share/direnv/allow");
      expect(fs.readFileSync(file, "utf-8"), "the advisory only reads").toBe(body);
    };

    for (const body of [
      'sandbox_mode = "read-only"\ndefault_permissions = "bkit"\n',
      'default_permissions = "bkit"\nsandbox_mode = "workspace-write"\n',
    ]) {
      fs.writeFileSync(projectFile, body);
      expectFacts(projectFile, ".codex/config.toml", body);
    }

    fs.rmSync(projectFile);
    for (const body of [
      'sandbox_mode = "read-only"\ndefault_permissions = ":workspace"\n',
      "sandbox_mode = 'workspace-write'\ndefault_permissions = ':workspace'\n",
    ]) {
      const home = writeUser("BKIT_CODEX_USER_CONFIG", body);
      expectFacts(home, home, body);
    }
  });

  it("says that bkit left a project's older Codex sandbox settings alone", () => {
    const file = path.join(tmpDir, ".codex", "config.toml");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const project = (body: string) => {
      fs.writeFileSync(file, body);
      return [...detectHostPermissionAsks(tmpDir), ...detectUserHostSettings(tmpDir)];
    };
    const tableOnly = "[sandbox_workspace_write]\nnetwork_access = false\n";

    for (const [body, setting] of [
      ['sandbox_mode = "read-only"\n', "sandbox_mode"],
      ["sandbox_mode = 'danger-full-access'\n", "sandbox_mode"],
      [tableOnly, "sandbox_workspace_write"],
    ] as const) {
      const findings = project(body);

      expect(findings, body).toHaveLength(1);
      expect(findings[0]?.severity).toBe("advisory");
      expect(findings[0]?.detect).toContain(".codex/config.toml");
      const said = text(findings).replaceAll("`", "").replaceAll("*", "");
      expect(said).toContain(setting);
      // bkit left the settings in force and selected nothing.
      expect(said).toMatch(/\b(no|not add(ed)?( the| a)?) (bkit )?(permission )?profile/i);
      expect(said).not.toMatch(/overrides default_permissions|ignores sandbox_mode/i);
      // Why a consumer may want the profile, how to get it, and what it allows.
      expect(said).toMatch(/worktree/i);
      expect(said).toMatch(/remov/i);
      expect(said).toContain("bkit upgrade");
      expect(said).toMatch(/network/i);
      expect(said).toMatch(/\.git(?![a-z])/);
      expect(said).toContain("~/.cache/bkit");
      expect(said).toContain("~/.local/share/direnv/allow");
      expect(fs.readFileSync(file, "utf-8"), "the advisory only reads").toBe(body);
    }

    // A file with a selector and no sandbox_mode, or with the key elsewhere, gets no note.
    for (const body of [
      'model = "x"\n',
      `default_permissions = ":workspace"\n\n${tableOnly}`,
      '[profiles.ci]\nsandbox_mode = "read-only"\n',
      '# sandbox_mode = "read-only"\n',
    ]) {
      expect(project(body), body).toEqual([]);
    }

    // The home file is the consumer's own: an older setting alone gets no new note there.
    fs.rmSync(file);
    for (const body of [
      'sandbox_mode = "read-only"\n',
      'sandbox_mode = "danger-full-access"\n',
      tableOnly,
    ]) {
      writeUser("BKIT_CODEX_USER_CONFIG", body);
      expect(detectUserHostSettings(tmpDir), body).toEqual([]);
    }
    writeUser("BKIT_CODEX_USER_CONFIG", 'sandbox_mode = "workspace-write"\n');
    const home = detectUserHostSettings(tmpDir);
    expect(home).toHaveLength(1);
    expect(home[0]?.id).toMatch(/^host-user-sandbox-mode-/);
  });
});

it("a missing Grok owner-answer row raises no advisory", () => {
  fs.mkdirSync(path.join(tmpDir, ".cursor", "agents"), { recursive: true });
  expect(detectHostPermissionAsks(tmpDir)).toEqual([]);

  const grokConfig = path.join(tmpDir, ".grok", "config.toml");
  fs.mkdirSync(path.dirname(grokConfig), { recursive: true });
  fs.writeFileSync(grokConfig, '[permissions]\nask = ["Bash(git push *)"]\n');
  const findings = detectHostPermissionAsks(tmpDir);
  expect(findings.map((f) => f.id)).not.toContain("grok-owner-ask-missing");
});
