diff --git a/.bkit/core/engine/checks/tips/detect.test.ts b/.bkit/core/engine/checks/tips/detect.test.ts
index 5f11e6150..64b3827b8 100644
--- a/.bkit/core/engine/checks/tips/detect.test.ts
+++ b/.bkit/core/engine/checks/tips/detect.test.ts
@@ -1,31 +1,42 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import {
   claudeSettingsHas,
   codexTopLevelHas,
+  codexUnapprovedMcpServers,
   hasJsTestRunner,
   hasLintStagedConfig,
   hasMcpServer,
   hasTestLinter,
   hasUnsharedFriction,
+  listAntigravityGlobalMcpServers,
   listMcpServers,
+  missingMcpHosts,
   readsBkitText,
   unlockedMcpServers,
 } from "./detect";
 
 let cwd: string;
+let auxDir: string;
 const write = (rel: string, content: string) => {
   fs.mkdirSync(path.dirname(path.join(cwd, rel)), { recursive: true });
   fs.writeFileSync(path.join(cwd, rel), content);
 };
+const writeAt = (root: string, rel: string, content: string) => {
+  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
+  fs.writeFileSync(path.join(root, rel), content);
+};
 
 beforeEach(() => {
   cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-detect-"));
+  auxDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-detect-aux-"));
 });
 afterEach(() => {
+  vi.unstubAllEnvs();
   fs.rmSync(cwd, { recursive: true, force: true });
+  fs.rmSync(auxDir, { recursive: true, force: true });
 });
 
 describe("listMcpServers", () => {
@@ -51,6 +62,266 @@ describe("listMcpServers", () => {
     write(".mcp.json", "{ not json");
     expect(listMcpServers(cwd)).toEqual([]);
   });
+
+  it("reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers", () => {
+    const globalConfig = path.join(auxDir, "mcp_config.json");
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    writeAt(
+      auxDir,
+      "mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          "global-stdio": { command: "/bin/bash" },
+          "global-server-url": { serverUrl: "https://mcp.sentry.dev/mcp/acme/web" },
+          "global-url": { url: "https://mcp.vercel.com/acme/web" },
+        },
+      }),
+    );
+    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
+    write(
+      ".agents/plugins/custom/mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          serena: { command: "/bin/bash", args: ["-c", "serena"] },
+          github: { serverUrl: "https://api.githubcopilot.com/mcp/" },
+          linear: { url: "https://mcp.linear.app/mcp" },
+        },
+      }),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".agents/plugins/custom/mcp_config.json", name: "serena", url: null },
+      {
+        file: ".agents/plugins/custom/mcp_config.json",
+        name: "github",
+        url: "https://api.githubcopilot.com/mcp/",
+      },
+      {
+        file: ".agents/plugins/custom/mcp_config.json",
+        name: "linear",
+        url: "https://mcp.linear.app/mcp",
+      },
+    ]);
+
+    const globalEntries = listAntigravityGlobalMcpServers();
+    expect(globalEntries).toMatchObject([
+      { name: "global-stdio", url: null },
+      { name: "global-server-url", url: "https://mcp.sentry.dev/mcp/acme/web" },
+      { name: "global-url", url: "https://mcp.vercel.com/acme/web" },
+    ]);
+    expect(globalEntries[0]?.file).toContain("mcp_config.json");
+  });
+
+  it("honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers", () => {
+    const fakeHome = path.join(auxDir, "home");
+    const explicitPath = path.join(auxDir, "explicit-mcp_config.json");
+    writeAt(
+      fakeHome,
+      ".gemini/config/mcp_config.json",
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+    );
+    writeAt(
+      auxDir,
+      "explicit-mcp_config.json",
+      JSON.stringify({ mcpServers: { custom: { serverUrl: "https://example.com/mcp" } } }),
+    );
+    vi.stubEnv("HOME", fakeHome);
+    vi.stubEnv("USERPROFILE", fakeHome);
+
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", explicitPath);
+    expect(listAntigravityGlobalMcpServers()).toMatchObject([
+      { name: "custom", url: "https://example.com/mcp" },
+    ]);
+    expect(listMcpServers(cwd)).toEqual([]);
+    expect(hasMcpServer(cwd, "custom")).toBe(false);
+
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
+    expect(listAntigravityGlobalMcpServers()).toEqual([]);
+
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", undefined);
+    expect(listAntigravityGlobalMcpServers()).toMatchObject([{ name: "serena", url: null }]);
+    expect(listMcpServers(cwd)).toEqual([]);
+    expect(hasMcpServer(cwd, "serena")).toBe(false);
+  });
+
+  it("skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments", () => {
+    const globalConfig = path.join(auxDir, "mcp_config.json");
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    writeAt(
+      auxDir,
+      "mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          "disabled-global": { serverUrl: "https://example.com/off", disabled: true },
+          "active-global": { serverUrl: "https://example.com/on" },
+        },
+      }),
+    );
+    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
+    write(
+      ".agents/plugins/custom/mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          "disabled-ag": { command: "x", disabled: true },
+          "active-ag": { command: "x", disabled: false },
+        },
+      }),
+    );
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({
+        mcp: {
+          "disabled-oc": { type: "local", command: ["x"], enabled: false },
+          "active-oc": { type: "remote", url: "https://example.com/oc", enabled: true },
+        },
+      }),
+    );
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.disabled_leading]",
+        "enabled = false",
+        'url = "https://example.com/leading"',
+        "",
+        "[mcp_servers.disabled_trailing]",
+        'url = "https://example.com/trailing"',
+        'default_tools_approval_mode = "approve"',
+        "enabled = false # temporarily disabled",
+        "",
+        "[mcp_servers.commented_out_disable]",
+        'url = "https://example.com/active" # enabled = false inside comment',
+        "# enabled = false",
+        "enabled = true # inline comment",
+        "",
+      ].join("\n"),
+    );
+
+    const repoEntries = listMcpServers(cwd);
+    expect(repoEntries).toHaveLength(3);
+    expect(repoEntries).toEqual(
+      expect.arrayContaining([
+        { file: ".opencode/opencode.json", name: "active-oc", url: "https://example.com/oc" },
+        {
+          file: ".codex/config.toml",
+          name: "commented_out_disable",
+          url: "https://example.com/active",
+        },
+        { file: ".agents/plugins/custom/mcp_config.json", name: "active-ag", url: null },
+      ]),
+    );
+    expect(listAntigravityGlobalMcpServers()).toMatchObject([
+      { name: "active-global", url: "https://example.com/on" },
+    ]);
+  });
+
+  it("skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink", () => {
+    const outsidePlugin = path.join(auxDir, "outside-plugin");
+    writeAt(outsidePlugin, "plugin.json", JSON.stringify({ name: "outside" }));
+    writeAt(
+      outsidePlugin,
+      "mcp_config.json",
+      JSON.stringify({ mcpServers: { escaped: { command: "x" } } }),
+    );
+
+    write(".agents/plugins/valid/plugin.json", JSON.stringify({ name: "valid" }));
+    write(
+      ".agents/plugins/valid/mcp_config.json",
+      JSON.stringify({ mcpServers: { kept: { command: "x" } } }),
+    );
+
+    write(
+      ".agents/plugins/no-manifest/mcp_config.json",
+      JSON.stringify({ mcpServers: { missing_manifest: { command: "x" } } }),
+    );
+
+    write(".agents/plugins/bad-manifest/plugin.json", "{ malformed");
+    write(
+      ".agents/plugins/bad-manifest/mcp_config.json",
+      JSON.stringify({ mcpServers: { malformed_manifest: { command: "x" } } }),
+    );
+
+    write(
+      ".agents/plugins/shipped-disabled/plugin.json",
+      JSON.stringify({ name: "shipped-disabled", disabled: true }),
+    );
+    write(
+      ".agents/plugins/shipped-disabled/mcp_config.json",
+      JSON.stringify({ mcpServers: { disabled_plugin: { command: "x" } } }),
+    );
+
+    write(
+      ".agents/plugins/enabled-false/plugin.json",
+      JSON.stringify({ name: "enabled-false", enabled: false }),
+    );
+    write(
+      ".agents/plugins/enabled-false/mcp_config.json",
+      JSON.stringify({ mcpServers: { enabled_false_plugin: { command: "x" } } }),
+    );
+
+    fs.symlinkSync(outsidePlugin, path.join(cwd, ".agents/plugins/linked-dir"));
+
+    write(".agents/plugins/linked-mcp/plugin.json", JSON.stringify({ name: "linked-mcp" }));
+    fs.symlinkSync(
+      path.join(outsidePlugin, "mcp_config.json"),
+      path.join(cwd, ".agents/plugins/linked-mcp/mcp_config.json"),
+    );
+
+    write(
+      ".agents/plugins/linked-manifest/mcp_config.json",
+      JSON.stringify({ mcpServers: { linked_manifest: { command: "x" } } }),
+    );
+    fs.symlinkSync(
+      path.join(outsidePlugin, "plugin.json"),
+      path.join(cwd, ".agents/plugins/linked-manifest/plugin.json"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
+    ]);
+
+    const symlinkRoot = path.join(auxDir, "symlink-agents-repo");
+    fs.mkdirSync(symlinkRoot, { recursive: true });
+    fs.symlinkSync(path.join(cwd, ".agents"), path.join(symlinkRoot, ".agents"));
+    expect(listMcpServers(symlinkRoot)).toEqual([]);
+  });
+
+  it("ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments", () => {
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.serena] # primary local lookup",
+        'command = "/bin/bash"',
+        "",
+        "[mcp_servers.serena.tools.find_symbol]",
+        'approval_mode = "approve"',
+        'url = "https://should-not-overwrite-serena.example/mcp"',
+        "",
+        "[mcp_servers.'my-single-quoted'] # single-quoted server key",
+        'url = "https://mcp.example.com/single#frag" # trailing comment',
+        "",
+        '[mcp_servers."my-double-quoted"] # double-quoted server key',
+        'url = "https://mcp.example.com/double#frag" # trailing comment',
+        "",
+        "[mcp_servers.'my-single-quoted'.tools.'run-query']",
+        'approval_mode = "prompt"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "serena", url: null },
+      {
+        file: ".codex/config.toml",
+        name: "my-single-quoted",
+        url: "https://mcp.example.com/single#frag",
+      },
+      {
+        file: ".codex/config.toml",
+        name: "my-double-quoted",
+        url: "https://mcp.example.com/double#frag",
+      },
+    ]);
+  });
 });
 
 describe("unlockedMcpServers", () => {
@@ -87,6 +358,263 @@ describe("unlockedMcpServers", () => {
     servers({ sentry: "https://mcp.sentry.dev/mcp/acme" });
     expect(unlockedMcpServers(cwd)).toHaveLength(1);
   });
+
+  it("flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs", () => {
+    const globalConfig = path.join(auxDir, "mcp_config.json");
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    writeAt(
+      auxDir,
+      "mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          "global-sentry": { serverUrl: "https://mcp.sentry.dev/mcp" },
+          "global-vercel": { url: "https://mcp.vercel.com" },
+        },
+      }),
+    );
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.sentry]",
+        'url = "https://mcp.sentry.dev/mcp"',
+        "[mcp_servers.sentry_locked]",
+        'url = "https://mcp.sentry.dev/mcp/acme/web"',
+        "",
+      ].join("\n"),
+    );
+    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
+    write(
+      ".agents/plugins/custom/mcp_config.json",
+      JSON.stringify({
+        mcpServers: {
+          supabase: { serverUrl: "https://mcp.supabase.com/mcp?read_only=true" },
+          vercel: { url: "https://mcp.vercel.com" },
+          vercel_locked: { serverUrl: "https://mcp.vercel.com/acme/web" },
+        },
+      }),
+    );
+
+    const unlocked = unlockedMcpServers(cwd);
+    expect(unlocked).toHaveLength(3);
+    expect(unlocked).toEqual(
+      expect.arrayContaining([
+        { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+        {
+          file: ".agents/plugins/custom/mcp_config.json",
+          name: "supabase",
+          url: "https://mcp.supabase.com/mcp?read_only=true",
+        },
+        {
+          file: ".agents/plugins/custom/mcp_config.json",
+          name: "vercel",
+          url: "https://mcp.vercel.com",
+        },
+      ]),
+    );
+  });
+});
+
+describe("missingMcpHosts", () => {
+  it("missingMcpHosts reports only installed hosts that lack the server", () => {
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
+    write(".claude/agents/x.md", "");
+    write(".codex/agents/x.toml", "");
+    write(".opencode/agents/x.md", "");
+    write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
+
+    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "x" } } }));
+    write(".cursor/mcp.json", JSON.stringify({ mcpServers: { serena: { command: "x" } } }));
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({ mcp: { serena: { type: "local", command: ["x"], enabled: false } } }),
+    );
+
+    const first = missingMcpHosts(cwd, "serena");
+    expect(first).toHaveLength(3);
+    expect([...first].sort()).toEqual(["antigravity", "codex", "opencode"]);
+
+    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({ mcp: { serena: { type: "local", command: ["x"] } } }),
+    );
+    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+
+    write(".cursor/agents/x.md", "");
+    const allFive = missingMcpHosts(cwd, "linear");
+    expect(allFive).toHaveLength(5);
+    expect([...allFive].sort()).toEqual(["antigravity", "claude", "codex", "cursor", "opencode"]);
+  });
+
+  it("missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json", () => {
+    const globalConfig = path.join(auxDir, "mcp_config.json");
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    write(".claude/agents/x.md", "");
+    write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
+    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "x" } } }));
+
+    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+
+    writeAt(
+      auxDir,
+      "mcp_config.json",
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+    );
+    expect(missingMcpHosts(cwd, "serena")).toEqual([]);
+
+    writeAt(
+      auxDir,
+      "mcp_config.json",
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash", disabled: true } } }),
+    );
+    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+
+    write(".agents/plugins/serena-local/plugin.json", JSON.stringify({ name: "serena-local" }));
+    write(
+      ".agents/plugins/serena-local/mcp_config.json",
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+    );
+    expect(missingMcpHosts(cwd, "serena")).toEqual([]);
+  });
+
+  it('missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server', () => {
+    const globalConfig = path.join(auxDir, "mcp_config.json");
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    writeAt(
+      auxDir,
+      "mcp_config.json",
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+    );
+
+    expect(missingMcpHosts(cwd, "serena")).toEqual(["claude"]);
+
+    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
+    expect(missingMcpHosts(cwd, "serena")).toEqual([]);
+
+    const cursorOnlyDir = path.join(auxDir, "cursor-only");
+    writeAt(
+      cursorOnlyDir,
+      ".cursor/mcp.json",
+      JSON.stringify({ mcpServers: { serena: { command: "x" } } }),
+    );
+    expect(missingMcpHosts(cursorOnlyDir, "serena")).toEqual([]);
+  });
+});
+
+describe("codexUnapprovedMcpServers", () => {
+  const writeMcpServersBlock = (servers: string[]) =>
+    write(
+      ".agents/context.md",
+      `<!-- bkit:end -->\n<!-- mcp-servers:start -->\n${servers.join("\n")}\n<!-- mcp-servers:end -->\n`,
+    );
+
+  it('codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve"', () => {
+    writeMcpServersBlock(["omitted", "auto_mode", "prompt_mode", "writes_mode", "approved"]);
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.omitted]",
+        'command = "/bin/bash"',
+        "",
+        "[mcp_servers.auto_mode]",
+        'url = "https://example.com/auto"',
+        'default_tools_approval_mode = "auto"',
+        "",
+        "[mcp_servers.prompt_mode]",
+        'url = "https://example.com/prompt"',
+        'default_tools_approval_mode = "prompt"',
+        "",
+        "[mcp_servers.writes_mode]",
+        'url = "https://example.com/writes"',
+        'default_tools_approval_mode = "writes"',
+        "",
+        "[mcp_servers.approved]",
+        'url = "https://example.com/approved"',
+        'default_tools_approval_mode = "approve"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([
+      "omitted",
+      "auto_mode",
+      "prompt_mode",
+      "writes_mode",
+    ]);
+  });
+
+  it('codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it', () => {
+    writeMcpServersBlock(["github", "serena"]);
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.github]",
+        'url = "https://api.githubcopilot.com/mcp/"',
+        'default_tools_approval_mode = "approve"',
+        "",
+        "[mcp_servers.serena]",
+        'command = "/bin/bash"',
+        "default_tools_approval_mode = 'approve'",
+        "",
+        "[mcp_servers.stripe]",
+        'url = "https://mcp.stripe.com"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+
+    const noContextDir = path.join(auxDir, "no-context");
+    writeAt(
+      noContextDir,
+      ".codex/config.toml",
+      '[mcp_servers.github]\nurl = "https://api.githubcopilot.com/mcp/"\n',
+    );
+    expect(codexUnapprovedMcpServers(noContextDir)).toEqual([]);
+  });
+
+  it("codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers", () => {
+    writeMcpServersBlock([
+      "subtable_only",
+      "commented_out",
+      "approved_with_comment",
+      "disabled_unapproved",
+      "single-quoted",
+    ]);
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.subtable_only]",
+        'command = "/bin/bash"',
+        "",
+        "[mcp_servers.subtable_only.tools.read_file]",
+        'default_tools_approval_mode = "approve"',
+        'approval_mode = "approve"',
+        "",
+        "[mcp_servers.commented_out]",
+        'command = "/bin/bash"',
+        '# default_tools_approval_mode = "approve"',
+        "",
+        "[mcp_servers.approved_with_comment]",
+        'command = "/bin/bash"',
+        'default_tools_approval_mode = "approve" # unattended mode',
+        "",
+        "[mcp_servers.disabled_unapproved]",
+        'command = "/bin/bash"',
+        "enabled = false # disabled server",
+        "",
+        "[mcp_servers.'single-quoted'] # single-quoted server header",
+        'command = "/bin/bash"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([
+      "subtable_only",
+      "commented_out",
+      "single-quoted",
+    ]);
+  });
 });
 
 describe("claudeSettingsHas", () => {
diff --git a/.bkit/core/engine/checks/tips/detect.ts b/.bkit/core/engine/checks/tips/detect.ts
index 769108bdc..54ba586b9 100644
--- a/.bkit/core/engine/checks/tips/detect.ts
+++ b/.bkit/core/engine/checks/tips/detect.ts
@@ -2,8 +2,12 @@
 // configs, host settings files, lint-staged and test-linter config forms. No network.
 
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
+import type { ModuleFlag } from "../../cli.js";
 import { git } from "../../commands/lib.js";
+import { extractMcpServers } from "../../install/cloud-env.js";
+import { detectInstalledHostModules } from "../../install/hosts.js";
 import { defaultStatus, fold, parse } from "../../ledgers/telemetry.js";
 import { BKIT_PACKAGE, cachedBkitOutdated } from "../../shared/bkit-latest.js";
 import { parseJson } from "../../shared/json.js";
@@ -12,16 +16,21 @@ import { readDependencyNames, readPackageJson } from "../../shared/package-json.
 /** True when `rel` exists under `cwd`. */
 export const exists = (cwd: string, rel: string): boolean => fs.existsSync(path.join(cwd, rel));
 
+function isRecord(value: unknown): value is Record<string, unknown> {
+  return typeof value === "object" && value !== null && !Array.isArray(value);
+}
+
+/** Parsed JSON object at absolute `filePath`, or `null` when absent, unparseable or not an object. */
+function readJsonObjectAt(filePath: string): Record<string, unknown> | null {
+  if (fs.statSync(filePath, { throwIfNoEntry: false })?.isFile() !== true) return null;
+  const parsed = parseJson(fs.readFileSync(filePath, "utf-8"));
+  if (!parsed.ok) return null;
+  return isRecord(parsed.value) ? parsed.value : null;
+}
+
 /** Parsed JSON object at `rel`, or `null` when absent, unparseable or not an object. */
 function readJsonObject(cwd: string, rel: string): Record<string, unknown> | null {
-  const p = path.join(cwd, rel);
-  if (!fs.existsSync(p)) return null;
-  const parsed = parseJson(fs.readFileSync(p, "utf-8"));
-  if (!parsed.ok) return null;
-  const value = parsed.value;
-  return typeof value === "object" && value !== null && !Array.isArray(value)
-    ? (value as Record<string, unknown>)
-    : null;
+  return readJsonObjectAt(path.join(cwd, rel));
 }
 
 /** Text of `rel`, or `""` when absent. */
@@ -37,44 +46,172 @@ export interface McpServerEntry {
   url: string | null;
 }
 
-/** Codex `[mcp_servers.<name>]` tables and their `url` keys. */
-function codexMcpServers(toml: string): Array<{ name: string; url: string | null }> {
-  const out: Array<{ name: string; url: string | null }> = [];
-  let current: { name: string; url: string | null } | null = null;
-  for (const line of toml.split(/\r?\n/)) {
-    const header = /^\s*\[([^\]]+)\]\s*$/.exec(line);
-    if (header) {
-      const m = /^mcp_servers\.("?)([^"]+)\1$/.exec(header[1]!.trim());
-      current = m ? { name: m[2]!, url: null } : null;
-      if (current) out.push(current);
+interface CodexMcpTable {
+  name: string;
+  url: string | null;
+  enabled: boolean;
+  approvalMode: string | null;
+}
+
+/** Strip a trailing unquoted `#` comment from a TOML line. */
+function stripTomlComment(line: string): string {
+  let quote: '"' | "'" | null = null;
+  for (let i = 0; i < line.length; i++) {
+    const ch = line[i]!;
+    if (quote === '"') {
+      if (ch === "\\") {
+        i++;
+        continue;
+      }
+      if (ch === '"') quote = null;
+    } else if (quote === "'") {
+      if (ch === "'") quote = null;
+    } else if (ch === '"' || ch === "'") {
+      quote = ch;
+    } else if (ch === "#") {
+      return line.slice(0, i);
+    }
+  }
+  return line;
+}
+
+/** Server name when `headerBody` is a direct `mcp_servers.<name>` table (excluding `.tools.` subtables). */
+function parseCodexMcpHeader(headerBody: string): string | null {
+  const prefix = /^mcp_servers\s*\.\s*(.+)$/.exec(headerBody.trim());
+  if (!prefix) return null;
+  const key = prefix[1]!.trim();
+  const bare = /^([A-Za-z0-9_-]+)$/.exec(key);
+  if (bare) return bare[1]!;
+  const single = /^'([^']+)'$/.exec(key);
+  if (single) return single[1]!;
+  const double = /^"((?:\\.|[^"\\])+)"$/.exec(key);
+  if (double) return double[1]!.replace(/\\(["\\])/g, "$1");
+  return null;
+}
+
+/** String value assigned to `key` on a comment-stripped TOML line, or `null`. */
+function parseTomlStringAssign(clean: string, key: string): string | null {
+  const match = new RegExp(`^${key}\\s*=\\s*(.+)$`).exec(clean);
+  if (!match) return null;
+  const rhs = match[1]!.trim();
+  const single = /^'([^']*)'$/.exec(rhs);
+  if (single) return single[1]!;
+  const double = /^"((?:\\.|[^"\\])*)"$/.exec(rhs);
+  if (double) return double[1]!.replace(/\\(["\\])/g, "$1");
+  return null;
+}
+
+/** Enabled Codex `[mcp_servers.<name>]` tables, buffered so trailing `enabled = false` filters the table. */
+function parseCodexMcpTables(toml: string): CodexMcpTable[] {
+  const tables: CodexMcpTable[] = [];
+  let current: CodexMcpTable | null = null;
+  for (const rawLine of toml.split(/\r?\n/)) {
+    const clean = stripTomlComment(rawLine).trim();
+    if (!clean) continue;
+    if (clean.startsWith("[") && clean.endsWith("]")) {
+      const name = parseCodexMcpHeader(clean.slice(1, -1));
+      current = name ? { name, url: null, enabled: true, approvalMode: null } : null;
+      if (current) tables.push(current);
       continue;
     }
-    const url = /^\s*url\s*=\s*"([^"]*)"/.exec(line);
-    if (current && url) current.url = url[1]!;
+    if (!current) continue;
+    const enabledMatch = /^enabled\s*=\s*(true|false)$/.exec(clean);
+    if (enabledMatch) {
+      current.enabled = enabledMatch[1] === "true";
+      continue;
+    }
+    const url = parseTomlStringAssign(clean, "url");
+    if (url !== null) {
+      current.url = url;
+      continue;
+    }
+    const approval = parseTomlStringAssign(clean, "default_tools_approval_mode");
+    if (approval !== null) current.approvalMode = approval;
+  }
+  return tables.filter((table) => table.enabled);
+}
+
+/** Codex `[mcp_servers.<name>]` tables and their `url` keys. */
+function codexMcpServers(toml: string): Array<{ name: string; url: string | null }> {
+  return parseCodexMcpTables(toml).map(({ name, url }) => ({ name, url }));
+}
+
+/** Active MCP server entries from a host JSON map (`mcpServers` or `mcp`). */
+function mcpEntriesFromMap(file: string, map: unknown): McpServerEntry[] {
+  if (!isRecord(map)) return [];
+  const out: McpServerEntry[] = [];
+  for (const [name, entry] of Object.entries(map)) {
+    if (!isRecord(entry)) continue;
+    if (entry["disabled"] === true || entry["enabled"] === false) continue;
+    const url =
+      typeof entry["url"] === "string"
+        ? entry["url"]
+        : typeof entry["serverUrl"] === "string"
+          ? entry["serverUrl"]
+          : null;
+    out.push({ file, name, url });
+  }
+  return out;
+}
+
+/** Resolved global Antigravity `mcp_config.json` path, or `null` when explicitly disabled (`""`). */
+function antigravityGlobalMcpPath(): string | null {
+  const override = process.env["BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG"];
+  if (override !== undefined) return override === "" ? null : override;
+  return path.join(os.homedir(), ".gemini", "config", "mcp_config.json");
+}
+
+/** Active MCP server entries from user-global Antigravity `~/.gemini/config/mcp_config.json`. */
+export function listAntigravityGlobalMcpServers(): McpServerEntry[] {
+  const globalPath = antigravityGlobalMcpPath();
+  if (globalPath === null) return [];
+  return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
+}
+
+/** Active MCP server entries across symlink-checked, enabled `.agents/plugins/<name>/mcp_config.json` files. */
+function antigravityPluginMcpServers(cwd: string): McpServerEntry[] {
+  const agentsDir = path.join(cwd, ".agents");
+  if (fs.lstatSync(agentsDir, { throwIfNoEntry: false })?.isDirectory() !== true) return [];
+  const pluginsDir = path.join(agentsDir, "plugins");
+  if (fs.lstatSync(pluginsDir, { throwIfNoEntry: false })?.isDirectory() !== true) return [];
+  const out: McpServerEntry[] = [];
+  for (const pluginName of fs.readdirSync(pluginsDir).sort()) {
+    const pluginDir = path.join(pluginsDir, pluginName);
+    if (fs.lstatSync(pluginDir, { throwIfNoEntry: false })?.isDirectory() !== true) continue;
+    const manifestPath = path.join(pluginDir, "plugin.json");
+    if (fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile() !== true) continue;
+    const manifest = readJsonObjectAt(manifestPath);
+    if (!manifest || manifest["disabled"] === true || manifest["enabled"] === false) continue;
+    const mcpPath = path.join(pluginDir, "mcp_config.json");
+    if (fs.lstatSync(mcpPath, { throwIfNoEntry: false })?.isFile() !== true) continue;
+    const relFile = path.posix.join(".agents", "plugins", pluginName, "mcp_config.json");
+    out.push(...mcpEntriesFromMap(relFile, readJsonObjectAt(mcpPath)?.["mcpServers"]));
   }
   return out;
 }
 
 /**
- * Every MCP server configured for any host: `.mcp.json` and `.cursor/mcp.json`
- * (`mcpServers`), `.opencode/opencode.json` (`mcp`), `.codex/config.toml`
- * (`[mcp_servers.<name>]`).
+ * Every active repo-local MCP server configured for any host: `.mcp.json` and
+ * `.cursor/mcp.json` (`mcpServers`), `.opencode/opencode.json` (`mcp`),
+ * `.codex/config.toml` (`[mcp_servers.<name>]`), and enabled Antigravity workspace
+ * plugins (`.agents/plugins/<name>/mcp_config.json`).
  */
 export function listMcpServers(cwd: string): McpServerEntry[] {
-  const out: McpServerEntry[] = [];
-  const fromMap = (file: string, map: unknown) => {
-    if (typeof map !== "object" || map === null) return;
-    for (const [name, entry] of Object.entries(map as Record<string, unknown>)) {
-      const url = (entry as { url?: unknown } | null)?.url;
-      out.push({ file, name, url: typeof url === "string" ? url : null });
-    }
-  };
-  fromMap(".mcp.json", readJsonObject(cwd, ".mcp.json")?.mcpServers);
-  fromMap(".cursor/mcp.json", readJsonObject(cwd, ".cursor/mcp.json")?.mcpServers);
-  fromMap(".opencode/opencode.json", readJsonObject(cwd, ".opencode/opencode.json")?.mcp);
+  const out: McpServerEntry[] = [
+    ...mcpEntriesFromMap(".mcp.json", readJsonObject(cwd, ".mcp.json")?.["mcpServers"]),
+    ...mcpEntriesFromMap(
+      ".cursor/mcp.json",
+      readJsonObject(cwd, ".cursor/mcp.json")?.["mcpServers"],
+    ),
+    ...mcpEntriesFromMap(
+      ".opencode/opencode.json",
+      readJsonObject(cwd, ".opencode/opencode.json")?.["mcp"],
+    ),
+  ];
   for (const s of codexMcpServers(readText(cwd, ".codex/config.toml"))) {
     out.push({ file: ".codex/config.toml", ...s });
   }
+  out.push(...antigravityPluginMcpServers(cwd));
   return out;
 }
 
@@ -82,6 +219,54 @@ export function listMcpServers(cwd: string): McpServerEntry[] {
 export const hasMcpServer = (cwd: string, name: string): boolean =>
   listMcpServers(cwd).some((s) => s.name === name);
 
+function hostHasMcpServer(host: ModuleFlag, local: McpServerEntry[], name: string): boolean {
+  switch (host) {
+    case "claude":
+      return local.some((s) => s.file === ".mcp.json");
+    case "cursor":
+      return local.some((s) => s.file === ".cursor/mcp.json");
+    case "opencode":
+      return local.some((s) => s.file === ".opencode/opencode.json");
+    case "codex":
+      return local.some((s) => s.file === ".codex/config.toml");
+    case "antigravity":
+      return (
+        local.some((s) => s.file.startsWith(".agents/plugins/")) ||
+        listAntigravityGlobalMcpServers().some((s) => s.name === name)
+      );
+    default:
+      return true;
+  }
+}
+
+/**
+ * Installed hosts whose own MCP config lacks an active server named `name`.
+ * When no host module is installed yet, returns `[]` if any repo-local MCP config
+ * already declares `name`, else `["claude"]`.
+ */
+export function missingMcpHosts(cwd: string, name: string): ModuleFlag[] {
+  const installed = detectInstalledHostModules(cwd);
+  const local = listMcpServers(cwd).filter((s) => s.name === name);
+  if (installed.size === 0) return local.length > 0 ? [] : ["claude"];
+  return [...installed].filter((host) => !hostHasMcpServer(host, local, name));
+}
+
+/**
+ * Enabled `[mcp_servers.<name>]` names in `.codex/config.toml` that appear in
+ * `.agents/context.md`'s `mcp-servers` allowlist and lack
+ * `default_tools_approval_mode = "approve"`.
+ */
+export function codexUnapprovedMcpServers(cwd: string): string[] {
+  const allowed = new Set(extractMcpServers(cwd));
+  if (allowed.size === 0) return [];
+  const tables = parseCodexMcpTables(readText(cwd, ".codex/config.toml"));
+  return [
+    ...new Set(
+      tables.filter((t) => allowed.has(t.name) && t.approvalMode !== "approve").map((t) => t.name),
+    ),
+  ];
+}
+
 /**
  * Remote MCP services that accept a URL locked to one account + project, and the test
  * for a locked URL. A locked server hides its ID-lookup tools and defaults every call to
diff --git a/dist/checks/tips/detect.js b/dist/checks/tips/detect.js
index dda812dde..aa1927cb2 100644
--- a/dist/checks/tips/detect.js
+++ b/dist/checks/tips/detect.js
@@ -1,76 +1,255 @@
 // checks/tips/detect.ts — local-only probes the setup-tip catalogue keys on: host MCP
 // configs, host settings files, lint-staged and test-linter config forms. No network.
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 import { git } from "../../commands/lib.js";
+import { extractMcpServers } from "../../install/cloud-env.js";
+import { detectInstalledHostModules } from "../../install/hosts.js";
 import { defaultStatus, fold, parse } from "../../ledgers/telemetry.js";
 import { BKIT_PACKAGE, cachedBkitOutdated } from "../../shared/bkit-latest.js";
 import { parseJson } from "../../shared/json.js";
 import { readDependencyNames, readPackageJson } from "../../shared/package-json.js";
 /** True when `rel` exists under `cwd`. */
 export const exists = (cwd, rel) => fs.existsSync(path.join(cwd, rel));
-/** Parsed JSON object at `rel`, or `null` when absent, unparseable or not an object. */
-function readJsonObject(cwd, rel) {
-    const p = path.join(cwd, rel);
-    if (!fs.existsSync(p))
+function isRecord(value) {
+    return typeof value === "object" && value !== null && !Array.isArray(value);
+}
+/** Parsed JSON object at absolute `filePath`, or `null` when absent, unparseable or not an object. */
+function readJsonObjectAt(filePath) {
+    if (fs.statSync(filePath, { throwIfNoEntry: false })?.isFile() !== true)
         return null;
-    const parsed = parseJson(fs.readFileSync(p, "utf-8"));
+    const parsed = parseJson(fs.readFileSync(filePath, "utf-8"));
     if (!parsed.ok)
         return null;
-    const value = parsed.value;
-    return typeof value === "object" && value !== null && !Array.isArray(value)
-        ? value
-        : null;
+    return isRecord(parsed.value) ? parsed.value : null;
+}
+/** Parsed JSON object at `rel`, or `null` when absent, unparseable or not an object. */
+function readJsonObject(cwd, rel) {
+    return readJsonObjectAt(path.join(cwd, rel));
 }
 /** Text of `rel`, or `""` when absent. */
 function readText(cwd, rel) {
     const p = path.join(cwd, rel);
     return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : "";
 }
-/** Codex `[mcp_servers.<name>]` tables and their `url` keys. */
-function codexMcpServers(toml) {
-    const out = [];
+/** Strip a trailing unquoted `#` comment from a TOML line. */
+function stripTomlComment(line) {
+    let quote = null;
+    for (let i = 0; i < line.length; i++) {
+        const ch = line[i];
+        if (quote === '"') {
+            if (ch === "\\") {
+                i++;
+                continue;
+            }
+            if (ch === '"')
+                quote = null;
+        }
+        else if (quote === "'") {
+            if (ch === "'")
+                quote = null;
+        }
+        else if (ch === '"' || ch === "'") {
+            quote = ch;
+        }
+        else if (ch === "#") {
+            return line.slice(0, i);
+        }
+    }
+    return line;
+}
+/** Server name when `headerBody` is a direct `mcp_servers.<name>` table (excluding `.tools.` subtables). */
+function parseCodexMcpHeader(headerBody) {
+    const prefix = /^mcp_servers\s*\.\s*(.+)$/.exec(headerBody.trim());
+    if (!prefix)
+        return null;
+    const key = prefix[1].trim();
+    const bare = /^([A-Za-z0-9_-]+)$/.exec(key);
+    if (bare)
+        return bare[1];
+    const single = /^'([^']+)'$/.exec(key);
+    if (single)
+        return single[1];
+    const double = /^"((?:\\.|[^"\\])+)"$/.exec(key);
+    if (double)
+        return double[1].replace(/\\(["\\])/g, "$1");
+    return null;
+}
+/** String value assigned to `key` on a comment-stripped TOML line, or `null`. */
+function parseTomlStringAssign(clean, key) {
+    const match = new RegExp(`^${key}\\s*=\\s*(.+)$`).exec(clean);
+    if (!match)
+        return null;
+    const rhs = match[1].trim();
+    const single = /^'([^']*)'$/.exec(rhs);
+    if (single)
+        return single[1];
+    const double = /^"((?:\\.|[^"\\])*)"$/.exec(rhs);
+    if (double)
+        return double[1].replace(/\\(["\\])/g, "$1");
+    return null;
+}
+/** Enabled Codex `[mcp_servers.<name>]` tables, buffered so trailing `enabled = false` filters the table. */
+function parseCodexMcpTables(toml) {
+    const tables = [];
     let current = null;
-    for (const line of toml.split(/\r?\n/)) {
-        const header = /^\s*\[([^\]]+)\]\s*$/.exec(line);
-        if (header) {
-            const m = /^mcp_servers\.("?)([^"]+)\1$/.exec(header[1].trim());
-            current = m ? { name: m[2], url: null } : null;
+    for (const rawLine of toml.split(/\r?\n/)) {
+        const clean = stripTomlComment(rawLine).trim();
+        if (!clean)
+            continue;
+        if (clean.startsWith("[") && clean.endsWith("]")) {
+            const name = parseCodexMcpHeader(clean.slice(1, -1));
+            current = name ? { name, url: null, enabled: true, approvalMode: null } : null;
             if (current)
-                out.push(current);
+                tables.push(current);
             continue;
         }
-        const url = /^\s*url\s*=\s*"([^"]*)"/.exec(line);
-        if (current && url)
-            current.url = url[1];
+        if (!current)
+            continue;
+        const enabledMatch = /^enabled\s*=\s*(true|false)$/.exec(clean);
+        if (enabledMatch) {
+            current.enabled = enabledMatch[1] === "true";
+            continue;
+        }
+        const url = parseTomlStringAssign(clean, "url");
+        if (url !== null) {
+            current.url = url;
+            continue;
+        }
+        const approval = parseTomlStringAssign(clean, "default_tools_approval_mode");
+        if (approval !== null)
+            current.approvalMode = approval;
+    }
+    return tables.filter((table) => table.enabled);
+}
+/** Codex `[mcp_servers.<name>]` tables and their `url` keys. */
+function codexMcpServers(toml) {
+    return parseCodexMcpTables(toml).map(({ name, url }) => ({ name, url }));
+}
+/** Active MCP server entries from a host JSON map (`mcpServers` or `mcp`). */
+function mcpEntriesFromMap(file, map) {
+    if (!isRecord(map))
+        return [];
+    const out = [];
+    for (const [name, entry] of Object.entries(map)) {
+        if (!isRecord(entry))
+            continue;
+        if (entry["disabled"] === true || entry["enabled"] === false)
+            continue;
+        const url = typeof entry["url"] === "string"
+            ? entry["url"]
+            : typeof entry["serverUrl"] === "string"
+                ? entry["serverUrl"]
+                : null;
+        out.push({ file, name, url });
+    }
+    return out;
+}
+/** Resolved global Antigravity `mcp_config.json` path, or `null` when explicitly disabled (`""`). */
+function antigravityGlobalMcpPath() {
+    const override = process.env["BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG"];
+    if (override !== undefined)
+        return override === "" ? null : override;
+    return path.join(os.homedir(), ".gemini", "config", "mcp_config.json");
+}
+/** Active MCP server entries from user-global Antigravity `~/.gemini/config/mcp_config.json`. */
+export function listAntigravityGlobalMcpServers() {
+    const globalPath = antigravityGlobalMcpPath();
+    if (globalPath === null)
+        return [];
+    return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
+}
+/** Active MCP server entries across symlink-checked, enabled `.agents/plugins/<name>/mcp_config.json` files. */
+function antigravityPluginMcpServers(cwd) {
+    const agentsDir = path.join(cwd, ".agents");
+    if (fs.lstatSync(agentsDir, { throwIfNoEntry: false })?.isDirectory() !== true)
+        return [];
+    const pluginsDir = path.join(agentsDir, "plugins");
+    if (fs.lstatSync(pluginsDir, { throwIfNoEntry: false })?.isDirectory() !== true)
+        return [];
+    const out = [];
+    for (const pluginName of fs.readdirSync(pluginsDir).sort()) {
+        const pluginDir = path.join(pluginsDir, pluginName);
+        if (fs.lstatSync(pluginDir, { throwIfNoEntry: false })?.isDirectory() !== true)
+            continue;
+        const manifestPath = path.join(pluginDir, "plugin.json");
+        if (fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile() !== true)
+            continue;
+        const manifest = readJsonObjectAt(manifestPath);
+        if (!manifest || manifest["disabled"] === true || manifest["enabled"] === false)
+            continue;
+        const mcpPath = path.join(pluginDir, "mcp_config.json");
+        if (fs.lstatSync(mcpPath, { throwIfNoEntry: false })?.isFile() !== true)
+            continue;
+        const relFile = path.posix.join(".agents", "plugins", pluginName, "mcp_config.json");
+        out.push(...mcpEntriesFromMap(relFile, readJsonObjectAt(mcpPath)?.["mcpServers"]));
     }
     return out;
 }
 /**
- * Every MCP server configured for any host: `.mcp.json` and `.cursor/mcp.json`
- * (`mcpServers`), `.opencode/opencode.json` (`mcp`), `.codex/config.toml`
- * (`[mcp_servers.<name>]`).
+ * Every active repo-local MCP server configured for any host: `.mcp.json` and
+ * `.cursor/mcp.json` (`mcpServers`), `.opencode/opencode.json` (`mcp`),
+ * `.codex/config.toml` (`[mcp_servers.<name>]`), and enabled Antigravity workspace
+ * plugins (`.agents/plugins/<name>/mcp_config.json`).
  */
 export function listMcpServers(cwd) {
-    const out = [];
-    const fromMap = (file, map) => {
-        if (typeof map !== "object" || map === null)
-            return;
-        for (const [name, entry] of Object.entries(map)) {
-            const url = entry?.url;
-            out.push({ file, name, url: typeof url === "string" ? url : null });
-        }
-    };
-    fromMap(".mcp.json", readJsonObject(cwd, ".mcp.json")?.mcpServers);
-    fromMap(".cursor/mcp.json", readJsonObject(cwd, ".cursor/mcp.json")?.mcpServers);
-    fromMap(".opencode/opencode.json", readJsonObject(cwd, ".opencode/opencode.json")?.mcp);
+    const out = [
+        ...mcpEntriesFromMap(".mcp.json", readJsonObject(cwd, ".mcp.json")?.["mcpServers"]),
+        ...mcpEntriesFromMap(".cursor/mcp.json", readJsonObject(cwd, ".cursor/mcp.json")?.["mcpServers"]),
+        ...mcpEntriesFromMap(".opencode/opencode.json", readJsonObject(cwd, ".opencode/opencode.json")?.["mcp"]),
+    ];
     for (const s of codexMcpServers(readText(cwd, ".codex/config.toml"))) {
         out.push({ file: ".codex/config.toml", ...s });
     }
+    out.push(...antigravityPluginMcpServers(cwd));
     return out;
 }
 /** True when any host config declares an MCP server named `name`. */
 export const hasMcpServer = (cwd, name) => listMcpServers(cwd).some((s) => s.name === name);
+function hostHasMcpServer(host, local, name) {
+    switch (host) {
+        case "claude":
+            return local.some((s) => s.file === ".mcp.json");
+        case "cursor":
+            return local.some((s) => s.file === ".cursor/mcp.json");
+        case "opencode":
+            return local.some((s) => s.file === ".opencode/opencode.json");
+        case "codex":
+            return local.some((s) => s.file === ".codex/config.toml");
+        case "antigravity":
+            return (local.some((s) => s.file.startsWith(".agents/plugins/")) ||
+                listAntigravityGlobalMcpServers().some((s) => s.name === name));
+        default:
+            return true;
+    }
+}
+/**
+ * Installed hosts whose own MCP config lacks an active server named `name`.
+ * When no host module is installed yet, returns `[]` if any repo-local MCP config
+ * already declares `name`, else `["claude"]`.
+ */
+export function missingMcpHosts(cwd, name) {
+    const installed = detectInstalledHostModules(cwd);
+    const local = listMcpServers(cwd).filter((s) => s.name === name);
+    if (installed.size === 0)
+        return local.length > 0 ? [] : ["claude"];
+    return [...installed].filter((host) => !hostHasMcpServer(host, local, name));
+}
+/**
+ * Enabled `[mcp_servers.<name>]` names in `.codex/config.toml` that appear in
+ * `.agents/context.md`'s `mcp-servers` allowlist and lack
+ * `default_tools_approval_mode = "approve"`.
+ */
+export function codexUnapprovedMcpServers(cwd) {
+    const allowed = new Set(extractMcpServers(cwd));
+    if (allowed.size === 0)
+        return [];
+    const tables = parseCodexMcpTables(readText(cwd, ".codex/config.toml"));
+    return [
+        ...new Set(tables.filter((t) => allowed.has(t.name) && t.approvalMode !== "approve").map((t) => t.name)),
+    ];
+}
 /**
  * Remote MCP services that accept a URL locked to one account + project, and the test
  * for a locked URL. A locked server hides its ID-lookup tools and defaults every call to
diff --git a/vitest.setup.ts b/vitest.setup.ts
index 89f50c9cc..101ad72cc 100644
--- a/vitest.setup.ts
+++ b/vitest.setup.ts
@@ -80,13 +80,15 @@ delete process.env.ANTIGRAVITY_APP_DATA_DIR;
 // write into the live run. A test of the journal sets `BKIT_ENGINE_JOURNAL` itself.
 process.env.BKIT_ENGINE_JOURNAL = "off";
 
-// No test reads or writes the developer's real bkit config and cache folders: a real
-// `~/.config/bkit/disk-prune.mjs` holds delete steps, and any test that mints a worktree
-// runs `bkit disk prune`'s low-disk check (`commands/workflow/disk.ts`). Each worker gets
-// an empty folder of its own; a test that needs one sets its own.
+// No test reads or writes the developer's real bkit config, cache or global Antigravity MCP
+// folders: a real `~/.config/bkit/disk-prune.mjs` holds delete steps, any test that mints a
+// worktree runs `bkit disk prune`'s low-disk check (`commands/workflow/disk.ts`), and MCP tip
+// probes inspect `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` before `~/.gemini/config/mcp_config.json`.
+// Each worker gets an empty folder of its own; a test that needs one sets its own.
 const xdg = path.join(os.tmpdir(), `bkit-test-xdg-${process.pid}`);
 process.env.XDG_CONFIG_HOME = path.join(xdg, "config");
 process.env.XDG_CACHE_HOME = path.join(xdg, "cache");
+process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG = path.join(xdg, "gemini-mcp_config.json");
 
 // The GateGuard hooks keep per-session state in `os.tmpdir()/bkit-gateguard-<uid>` and scan
 // that whole folder on every call to drop old session files. The hook suites leave tens of
