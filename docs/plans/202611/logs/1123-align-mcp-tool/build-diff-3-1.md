diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index 202cceea6..965a8882f 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -417,6 +417,125 @@ describe("SETUP_TIPS — detection", () => {
     expect(tip("serena").fires(cwd)).toBe(false);
   });
 
+  it("serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena", () => {
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
+    write(".serena/project.yml", "project_name: demo\n");
+    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
+    expect(tip("serena").fires(cwd)).toBe(false);
+
+    write(".codex/agents/x.toml");
+    expect(tip("serena").fires(cwd)).toBe(true);
+    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
+    expect(tip("serena").fires(cwd)).toBe(false);
+
+    write(".cursor/agents/x.md");
+    expect(tip("serena").fires(cwd)).toBe(true);
+    write(".cursor/mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
+    expect(tip("serena").fires(cwd)).toBe(false);
+
+    write(".opencode/agents/x.md");
+    expect(tip("serena").fires(cwd)).toBe(true);
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({ mcp: { serena: { type: "local", command: ["s"] } } }),
+    );
+    expect(tip("serena").fires(cwd)).toBe(false);
+
+    write(".agents/plugins/bkit/plugin.json", "{}");
+    expect(tip("serena").fires(cwd)).toBe(true);
+    write(".agents/plugins/serena-local/plugin.json", JSON.stringify({ name: "serena-local" }));
+    write(
+      ".agents/plugins/serena-local/mcp_config.json",
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+    );
+    expect(tip("serena").fires(cwd)).toBe(false);
+  });
+
+  it("serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity", () => {
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
+    write(".serena/project.yml", "project_name: demo\n");
+    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
+    write(".codex/agents/x.toml");
+    write(".opencode/agents/x.md");
+    write(".cursor/agents/x.md");
+    write(".agents/plugins/bkit/plugin.json", "{}");
+
+    const serenaTip = tip("serena");
+    expect(serenaTip.resolve).toBeDefined();
+    const secondary = serenaTip.resolve!(cwd);
+    expect(secondary.ask).not.toContain("bkit-serena.mcp.json");
+    expect(secondary.ask).not.toContain(".mcp.json");
+    expect(secondary.ask).toContain("bkit-serena.codex.toml");
+    expect(secondary.ask).toContain(".codex/config.toml");
+    expect(secondary.ask).toContain("bkit-serena.opencode.json");
+    expect(secondary.ask).toContain(".opencode/opencode.json");
+    expect(secondary.ask).toContain(".cursor/mcp.json");
+    expect(secondary.ask).toMatch(/bkit-serena\.antigravity\.json|--context ide/);
+    expect(secondary.ask).toMatch(/agy mcp add|bkit-serena\.antigravity\.json/);
+    expect(secondary.steps).toContain(".bkit/templates.md");
+
+    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({ mcp: { serena: { type: "local", command: ["s"] } } }),
+    );
+    const cursorAndAntigravity = serenaTip.resolve!(cwd);
+    expect(cursorAndAntigravity.ask).not.toContain(".codex/config.toml");
+    expect(cursorAndAntigravity.ask).not.toContain(".opencode/opencode.json");
+    expect(cursorAndAntigravity.ask).toContain(".cursor/mcp.json");
+    expect(cursorAndAntigravity.ask).toMatch(/agy mcp add|bkit-serena\.antigravity\.json/);
+
+    fs.rmSync(path.join(cwd, ".mcp.json"));
+    const withClaude = serenaTip.resolve!(cwd);
+    expect(withClaude.ask).toContain("bkit-serena.mcp.json");
+    expect(withClaude.ask).toContain(".mcp.json");
+  });
+
+  it("serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena", () => {
+    fs.rmSync(path.join(cwd, ".claude"), { recursive: true, force: true });
+    const globalConfig = path.join(cwd, "global-mcp_config.json");
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    write(".serena/project.yml", "project_name: demo\n");
+    write(".agents/plugins/bkit/plugin.json", "{}");
+
+    const serenaTip = tip("serena");
+    expect(serenaTip.fires(cwd)).toBe(true);
+    expect(serenaTip.resolve).toBeDefined();
+    const resolved = serenaTip.resolve!(cwd);
+    expect(resolved.ask).toContain("agy mcp add");
+    expect(resolved.ask).not.toContain("bkit-serena.mcp.json");
+    expect(resolved.ask).not.toContain(".codex/config.toml");
+    expect(resolved.ask).not.toContain(".opencode/opencode.json");
+    expect(resolved.ask).not.toContain(".cursor/mcp.json");
+
+    fs.writeFileSync(
+      globalConfig,
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+    );
+    expect(serenaTip.fires(cwd)).toBe(false);
+  });
+
+  it("serena resolve prompts only for .serena/project.yml when every installed host already configures serena", () => {
+    write(".codex/agents/x.toml");
+    write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
+    write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
+
+    const serenaTip = tip("serena");
+    expect(serenaTip.fires(cwd)).toBe(true);
+    expect(serenaTip.resolve).toBeDefined();
+    const resolved = serenaTip.resolve!(cwd);
+    expect(resolved.ask).toContain(".serena/project.yml");
+    expect(resolved.ask).toMatch(/copy/i);
+    expect(resolved.ask).not.toContain(".mcp.json");
+    expect(resolved.ask).not.toContain(".codex/config.toml");
+    expect(resolved.ask).not.toContain(".opencode/opencode.json");
+    expect(resolved.ask).not.toContain(".cursor/mcp.json");
+    expect(resolved.ask).not.toContain("agy mcp add");
+
+    write(".serena/project.yml", "project_name: demo\n");
+    expect(serenaTip.fires(cwd)).toBe(false);
+  });
+
   it("compaction-window and claude-connectors fire per Claude Code setting", () => {
     expect(tip("compaction-window").fires(cwd)).toBe(true);
     expect(tip("claude-connectors").fires(cwd)).toBe(true);
@@ -455,6 +574,30 @@ describe("SETUP_TIPS — detection", () => {
     }
   });
 
+  it("launchd tip fires on claude-only and codex-only macOS installs", () => {
+    vi.stubEnv("CI", "");
+    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
+    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
+    const origPlatform = Object.getOwnPropertyDescriptor(process, "platform")!;
+    Object.defineProperty(process, "platform", { ...origPlatform, value: "darwin" });
+    try {
+      expect(tip("launchd").fires(cwd)).toBe(true);
+      write("scripts/launchd/bkit-launchd-env.sh");
+      expect(tip("launchd").fires(cwd)).toBe(false);
+
+      fs.rmSync(path.join(cwd, ".claude"), { recursive: true, force: true });
+      fs.rmSync(path.join(cwd, "scripts"), { recursive: true, force: true });
+      expect(tip("launchd").fires(cwd)).toBe(false);
+
+      write(".codex/agents/x.toml");
+      expect(tip("launchd").fires(cwd)).toBe(true);
+      write("scripts/launchd/bkit-launchd-env.sh");
+      expect(tip("launchd").fires(cwd)).toBe(false);
+    } finally {
+      Object.defineProperty(process, "platform", origPlatform);
+    }
+  });
+
   it("tmp-prune fires only once a pre-push hook exists without the prune script", () => {
     expect(tip("tmp-prune").fires(cwd)).toBe(false);
     write(".husky/pre-push");
@@ -551,6 +694,164 @@ describe("SETUP_TIPS — detection", () => {
     expect(tip("mcp-scope").fires(cwd)).toBe(true);
   });
 
+  it("codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers", () => {
+    const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-approval");
+    expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();
+    const contextFetchIdx = SETUP_TIPS.findIndex((t) => t.id === "context-fetch");
+    const optionalIdx = SETUP_TIPS.findIndex((t) => t.id === "issue-forms");
+    const approvalIdx = SETUP_TIPS.findIndex((t) => t.id === "codex-mcp-approval");
+    expect(approvalIdx).toBeGreaterThan(contextFetchIdx);
+    expect(approvalIdx).toBeLessThan(optionalIdx);
+    expect([...workflowsOf(approvalTip!)]).toEqual([...ALL_WORKFLOWS]);
+    expect(approvalTip!.steps).toContain(".bkit/providers.md");
+    expect(approvalTip!.steps).toContain("§ MCP servers");
+
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nserena\n<!-- mcp-servers:end -->\n",
+    );
+    write(
+      ".codex/config.toml",
+      '[mcp_servers.github]\nurl = "https://api.githubcopilot.com/mcp/"\n',
+    );
+    expect(approvalTip!.fires(cwd)).toBe(false);
+
+    write(".codex/agents/x.toml");
+    expect(approvalTip!.fires(cwd)).toBe(true);
+
+    write(".codex/config.toml", '[mcp_servers.stripe]\nurl = "https://mcp.stripe.com"\n');
+    expect(approvalTip!.fires(cwd)).toBe(false);
+  });
+
+  it('codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"', () => {
+    const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-approval");
+    expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();
+
+    write(".codex/agents/x.toml");
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nserena\n<!-- mcp-servers:end -->\n",
+    );
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.serena]",
+        'command = "/bin/bash"',
+        'default_tools_approval_mode = "approve"',
+        "",
+        "[mcp_servers.github]",
+        'url = "https://api.githubcopilot.com/mcp/"',
+        "",
+      ].join("\n"),
+    );
+    expect(approvalTip!.fires(cwd)).toBe(true);
+
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.serena]",
+        'command = "/bin/bash"',
+        'default_tools_approval_mode = "approve"',
+        "",
+        "[mcp_servers.github]",
+        'url = "https://api.githubcopilot.com/mcp/"',
+        'default_tools_approval_mode = "approve"',
+        "",
+        "[mcp_servers.stripe]",
+        'url = "https://mcp.stripe.com"',
+        "",
+      ].join("\n"),
+    );
+    expect(approvalTip!.fires(cwd)).toBe(false);
+  });
+
+  it("codex-mcp-approval resolve names the unapproved Codex servers", () => {
+    const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-approval");
+    expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();
+    expect(approvalTip!.resolve).toBeDefined();
+
+    write(".codex/agents/x.toml");
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nserena\nsentry\n<!-- mcp-servers:end -->\n",
+    );
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.serena]",
+        'command = "/bin/bash"',
+        'default_tools_approval_mode = "approve"',
+        "",
+        "[mcp_servers.github]",
+        'url = "https://api.githubcopilot.com/mcp/"',
+        "",
+        "[mcp_servers.sentry]",
+        'url = "https://mcp.sentry.dev/mcp/acme/web"',
+        'default_tools_approval_mode = "prompt"',
+        "",
+        "[mcp_servers.stripe]",
+        'url = "https://mcp.stripe.com"',
+        "",
+      ].join("\n"),
+    );
+
+    const resolved = approvalTip!.resolve!(cwd);
+    expect(resolved.ask).toContain(".codex/config.toml");
+    expect(resolved.ask).toContain("github");
+    expect(resolved.ask).toContain("sentry");
+    expect(resolved.ask).not.toContain("serena");
+    expect(resolved.ask).not.toContain("stripe");
+    expect(resolved.steps).toContain(".bkit/providers.md");
+  });
+
+  it("mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file", () => {
+    const scopeTip = tip("mcp-scope");
+    expect(scopeTip.ask).toContain(".mcp.json");
+    expect(scopeTip.ask).toContain(".cursor/mcp.json");
+    expect(scopeTip.ask).toContain(".opencode/opencode.json");
+    expect(scopeTip.ask).toContain(".codex/config.toml");
+    expect(scopeTip.ask).toContain(".agents/plugins/<name>/mcp_config.json");
+    expect(`${scopeTip.ask} ${scopeTip.steps}`).toContain("~/.gemini/config/mcp_config.json");
+    expect(scopeTip.resolve).toBeDefined();
+
+    write(
+      ".mcp.json",
+      JSON.stringify({ mcpServers: { sentry: { url: "https://mcp.sentry.dev/mcp/acme/web" } } }),
+    );
+    write(".agents/plugins/custom/plugin.json", JSON.stringify({ name: "custom" }));
+    write(
+      ".agents/plugins/custom/mcp_config.json",
+      JSON.stringify({ mcpServers: { sentry: { serverUrl: "https://mcp.sentry.dev/mcp" } } }),
+    );
+    expect(scopeTip.fires(cwd)).toBe(true);
+
+    const pluginOnly = scopeTip.resolve!(cwd);
+    expect(pluginOnly.ask).toContain(".agents/plugins/custom/mcp_config.json");
+    expect(pluginOnly.ask).not.toContain(".mcp.json");
+    expect(pluginOnly.ask).not.toContain(".cursor/mcp.json");
+    expect(pluginOnly.ask).not.toContain(".opencode/opencode.json");
+    expect(pluginOnly.ask).not.toContain(".codex/config.toml");
+    expect(pluginOnly.steps).toContain(".bkit/providers.md");
+
+    write(
+      ".agents/plugins/custom/mcp_config.json",
+      JSON.stringify({
+        mcpServers: { sentry: { serverUrl: "https://mcp.sentry.dev/mcp/acme/web" } },
+      }),
+    );
+    expect(scopeTip.fires(cwd)).toBe(false);
+
+    write(".codex/config.toml", '[mcp_servers.vercel]\nurl = "https://mcp.vercel.com"\n');
+    expect(scopeTip.fires(cwd)).toBe(true);
+
+    const codexOnly = scopeTip.resolve!(cwd);
+    expect(codexOnly.ask).toContain(".codex/config.toml");
+    expect(codexOnly.ask).not.toContain(".mcp.json");
+    expect(codexOnly.ask).not.toContain(".cursor/mcp.json");
+    expect(codexOnly.ask).not.toContain(".opencode/opencode.json");
+    expect(codexOnly.ask).not.toContain(".agents/plugins/custom/mcp_config.json");
+  });
+
   it("bkit-output-json fires while a copied script reads bkit output without --json", () => {
     expect(tip("bkit-output-json").fires(cwd)).toBe(false);
     write(".claude/hooks/bkit-cloud-bootstrap.sh", '"$BKIT" context list-blocks | jq -r .x\n');
diff --git a/.bkit/core/engine/checks/tips/catalogue.ts b/.bkit/core/engine/checks/tips/catalogue.ts
index 45fd134ec..ed3c275dd 100644
--- a/.bkit/core/engine/checks/tips/catalogue.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.ts
@@ -41,20 +41,21 @@ import { buildTrackerSetupAdvisory } from "../after/github.js";
 import { buildDepUpdaterSetupAdvisory, detectProjectDocs } from "../after/tools.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import type { ComplyPhase, TipsContext } from "../../cli.js";
+import type { ComplyPhase, ModuleFlag, TipsContext } from "../../cli.js";
 import {
   anyWorkflowMentions,
   claudeSettingsHas,
   codexTopLevelHas,
+  codexUnapprovedMcpServers,
   exists,
   hasJsTestRunner,
   hasLintStagedConfig,
-  hasMcpServer,
   hasNoProjectGoals,
   hasProjectGoalsHeading,
   hasNewerBkit,
   hasTestLinter,
   hasUnsharedFriction,
+  missingMcpHosts,
   readsBkitText,
   unlockedMcpServers,
 } from "./detect.js";
@@ -95,6 +96,79 @@ export const ALL_WORKFLOWS: readonly ComplyPhase[] = ["design", "plan", "build",
 export const EVERY_CONTEXT: readonly TipsContext[] = [...ALL_WORKFLOWS, "audit", "utility"];
 
 const CLOUD_STEPS = "`.bkit/cloud.md`; `.bkit/templates.md` § Cloud-agent workflow and § Cursor.";
+const SERENA_STEPS = "`.bkit/templates.md` § Serena.";
+const CODEX_APPROVAL_STEPS =
+  '`.bkit/providers.md` § MCP servers. Set `default_tools_approval_mode = "approve"` on each enabled `[mcp_servers.<name>]` table in `.codex/config.toml` that `.agents/context.md` lists in `<!-- mcp-servers:start -->`.';
+const MCP_SCOPE_STEPS =
+  "`.bkit/providers.md` § MCP project scope. Lock the server URL to one account and project in every repo-local host MCP file (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, `.agents/plugins/<name>/mcp_config.json`; move project-locked Antigravity servers from `~/.gemini/config/mcp_config.json` into `.agents/plugins/<name>/mcp_config.json`), e.g. `https://mcp.sentry.dev/mcp/<org>/<project>`, `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true`, `https://mcp.vercel.com/<team>/<project>`.";
+
+function joinAnd(items: readonly string[]): string {
+  if (items.length <= 1) return items[0] ?? "";
+  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
+}
+
+function serenaHostTarget(host: ModuleFlag): string | null {
+  switch (host) {
+    case "claude":
+      return "add the `serena` server from scripts/serena/bkit-serena.mcp.json to .mcp.json";
+    case "codex":
+      return "merge `[mcp_servers.serena]` from scripts/serena/bkit-serena.codex.toml into .codex/config.toml";
+    case "opencode":
+      return "merge `mcp.serena` from scripts/serena/bkit-serena.opencode.json into .opencode/opencode.json";
+    case "cursor":
+      return "add `mcpServers.serena` from scripts/serena/bkit-serena.antigravity.json (`--context ide`) to .cursor/mcp.json";
+    case "antigravity":
+      return "register `serena` via `agy mcp add` or merge scripts/serena/bkit-serena.antigravity.json into ~/.gemini/config/mcp_config.json or .agents/plugins/<name>/mcp_config.json";
+    default:
+      return null;
+  }
+}
+
+/** The `serena` tip's `ask` / `steps` for the hosts still missing `serena` (or `.serena/project.yml`). */
+function serenaTipText(cwd: string): { ask: string; steps: string } {
+  const targets = missingMcpHosts(cwd, "serena")
+    .map(serenaHostTarget)
+    .filter((t): t is string => t !== null);
+  if (targets.length === 0) {
+    return {
+      ask: "Copy .bkit/templates/.serena/project.yml to .serena/project.yml (details: .bkit/templates.md § Serena).",
+      steps: SERENA_STEPS,
+    };
+  }
+  const setup = exists(cwd, ".serena/project.yml")
+    ? "Ensure `serena-agent` is installed (`brew install uv` and `uv tool install -p 3.13 serena-agent`) and .bkit/templates/scripts/serena/ is copied to scripts/serena/"
+    : "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/";
+  return {
+    ask: `${setup}, then ${joinAnd(targets)} (details: .bkit/templates.md § Serena).`,
+    steps: SERENA_STEPS,
+  };
+}
+
+/** The `codex-mcp-approval` tip's `ask` / `steps` naming unapproved listed Codex MCP servers. */
+function codexApprovalTipText(cwd: string): { ask: string; steps: string } {
+  const servers = codexUnapprovedMcpServers(cwd).map((name) => `\`[mcp_servers.${name}]\``);
+  const target =
+    servers.length > 0
+      ? joinAnd(servers)
+      : "each `mcp-servers`-listed `[mcp_servers.<name>]` table";
+  return {
+    ask: `Add \`default_tools_approval_mode = "approve"\` to ${target} in .codex/config.toml (details: .bkit/providers.md § MCP servers).`,
+    steps: CODEX_APPROVAL_STEPS,
+  };
+}
+
+/** The `mcp-scope` tip's `ask` / `steps` naming only repo-local MCP files with unlocked URLs. */
+function mcpScopeTipText(cwd: string): { ask: string; steps: string } {
+  const files = [...new Set(unlockedMcpServers(cwd).map((s) => s.file))];
+  const target =
+    files.length > 0
+      ? joinAnd(files)
+      : ".mcp.json, .cursor/mcp.json, .opencode/opencode.json, .codex/config.toml and .agents/plugins/<name>/mcp_config.json";
+  return {
+    ask: `Lock each unlocked server URL in ${target} to this project, following .bkit/providers.md § MCP project scope.`,
+    steps: MCP_SCOPE_STEPS,
+  };
+}
 
 /** The `cloud` tip's `ask` / `steps` for the recorded `bkit.cloud.agent`. */
 function cloudTipText(agent: string): { ask: string; steps: string } {
@@ -215,8 +289,10 @@ export const SETUP_TIPS: readonly SetupTip[] = [
     line: "Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.",
     why: 'Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.',
     ask: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then add the `serena` server from scripts/serena/bkit-serena.mcp.json to .mcp.json (details: .bkit/templates.md § Serena).",
-    steps: "`.bkit/templates.md` § Serena.",
-    fires: (cwd) => !exists(cwd, ".serena/project.yml") || !hasMcpServer(cwd, "serena"),
+    steps: SERENA_STEPS,
+    resolve: serenaTipText,
+    fires: (cwd) =>
+      !exists(cwd, ".serena/project.yml") || missingMcpHosts(cwd, "serena").length > 0,
   },
   {
     id: "ci-workflow",
@@ -332,6 +408,17 @@ export const SETUP_TIPS: readonly SetupTip[] = [
   },
 
   // --- cost: running cost ---------------------------------------------------------------
+  {
+    id: "codex-mcp-approval",
+    workflows: ALL_WORKFLOWS,
+    title: "Let Codex run listed MCP tools without stopping",
+    line: "Codex stops to ask before calling tools on your allowed MCP servers, stalling unattended runs. Approve those servers in .codex/config.toml.",
+    why: 'Listing an MCP server in .agents/context.md approves it for Claude, Cursor and OpenCode, whereas Codex reads .codex/config.toml instead. Adding `default_tools_approval_mode = "approve"` to each listed `[mcp_servers.<name>]` table lets Codex call those tools without pausing while leaving unlisted servers prompt-gated.',
+    ask: 'Add `default_tools_approval_mode = "approve"` to each `[mcp_servers.<name>]` table in .codex/config.toml whose server is listed under `mcp-servers` in .agents/context.md (details: .bkit/providers.md § MCP servers).',
+    steps: CODEX_APPROVAL_STEPS,
+    resolve: codexApprovalTipText,
+    fires: (cwd) => hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0,
+  },
   {
     id: "compaction-window",
     workflows: ["design", "plan", "build"],
@@ -357,9 +444,9 @@ export const SETUP_TIPS: readonly SetupTip[] = [
     title: "Lock MCP servers to this project",
     line: "Some of this project's MCP servers can see every project on your account, so agents spend calls working out which one is yours. Lock them to this project.",
     why: "An MCP server (a connection that lets an agent use an outside service directly) that can see your whole account makes agents look up account and project IDs before they can do anything. Locked to one project, those lookup steps disappear and every call goes straight to the right place.",
-    ask: "Lock each server URL in .mcp.json, .cursor/mcp.json and .opencode/opencode.json to this project, following .bkit/providers.md § MCP project scope.",
-    steps:
-      "`.bkit/providers.md` § MCP project scope. Lock the server URL to one account and project in every host's MCP file, e.g. `https://mcp.sentry.dev/mcp/<org>/<project>`, `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true`, `https://mcp.vercel.com/<team>/<project>`.",
+    ask: "Lock each server URL in .mcp.json, .cursor/mcp.json, .opencode/opencode.json, .codex/config.toml and .agents/plugins/<name>/mcp_config.json to this project (moving any project-locked Antigravity server out of ~/.gemini/config/mcp_config.json into .agents/plugins/<name>/mcp_config.json), following .bkit/providers.md § MCP project scope.",
+    steps: MCP_SCOPE_STEPS,
+    resolve: mcpScopeTipText,
     fires: (cwd) => unlockedMcpServers(cwd).length > 0,
   },
   {
@@ -583,11 +670,7 @@ export const SETUP_TIPS: readonly SetupTip[] = [
     steps: "`.bkit/templates.md` § Launchd GUI environment.",
     fires: (cwd) => {
       if (process.platform !== "darwin" || isCloudOrCi()) return false;
-      const h = hosts(cwd);
-      return (
-        (h.has("cursor") || h.has("opencode") || h.has("antigravity")) &&
-        !exists(cwd, "scripts/launchd")
-      );
+      return hosts(cwd).size > 0 && !exists(cwd, "scripts/launchd");
     },
   },
 ];
diff --git a/dist/checks/tips/catalogue.js b/dist/checks/tips/catalogue.js
index 107c3359f..1af58ba80 100644
--- a/dist/checks/tips/catalogue.js
+++ b/dist/checks/tips/catalogue.js
@@ -33,13 +33,78 @@ import { buildTrackerSetupAdvisory } from "../after/github.js";
 import { buildDepUpdaterSetupAdvisory, detectProjectDocs } from "../after/tools.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { anyWorkflowMentions, claudeSettingsHas, codexTopLevelHas, exists, hasJsTestRunner, hasLintStagedConfig, hasMcpServer, hasNoProjectGoals, hasProjectGoalsHeading, hasNewerBkit, hasTestLinter, hasUnsharedFriction, readsBkitText, unlockedMcpServers, } from "./detect.js";
+import { anyWorkflowMentions, claudeSettingsHas, codexTopLevelHas, codexUnapprovedMcpServers, exists, hasJsTestRunner, hasLintStagedConfig, hasNoProjectGoals, hasProjectGoalsHeading, hasNewerBkit, hasTestLinter, hasUnsharedFriction, missingMcpHosts, readsBkitText, unlockedMcpServers, } from "./detect.js";
 const hosts = (cwd) => detectInstalledHostModules(cwd);
 /** Every phase workflow. A value import of `COMPLY_PHASES` would cycle through cli.ts. */
 export const ALL_WORKFLOWS = ["design", "plan", "build", "debug", "ship"];
 /** Every `bkit tips --workflow=` context: the phase workflows, then the two agent closes. */
 export const EVERY_CONTEXT = [...ALL_WORKFLOWS, "audit", "utility"];
 const CLOUD_STEPS = "`.bkit/cloud.md`; `.bkit/templates.md` § Cloud-agent workflow and § Cursor.";
+const SERENA_STEPS = "`.bkit/templates.md` § Serena.";
+const CODEX_APPROVAL_STEPS = '`.bkit/providers.md` § MCP servers. Set `default_tools_approval_mode = "approve"` on each enabled `[mcp_servers.<name>]` table in `.codex/config.toml` that `.agents/context.md` lists in `<!-- mcp-servers:start -->`.';
+const MCP_SCOPE_STEPS = "`.bkit/providers.md` § MCP project scope. Lock the server URL to one account and project in every repo-local host MCP file (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, `.agents/plugins/<name>/mcp_config.json`; move project-locked Antigravity servers from `~/.gemini/config/mcp_config.json` into `.agents/plugins/<name>/mcp_config.json`), e.g. `https://mcp.sentry.dev/mcp/<org>/<project>`, `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true`, `https://mcp.vercel.com/<team>/<project>`.";
+function joinAnd(items) {
+    if (items.length <= 1)
+        return items[0] ?? "";
+    return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
+}
+function serenaHostTarget(host) {
+    switch (host) {
+        case "claude":
+            return "add the `serena` server from scripts/serena/bkit-serena.mcp.json to .mcp.json";
+        case "codex":
+            return "merge `[mcp_servers.serena]` from scripts/serena/bkit-serena.codex.toml into .codex/config.toml";
+        case "opencode":
+            return "merge `mcp.serena` from scripts/serena/bkit-serena.opencode.json into .opencode/opencode.json";
+        case "cursor":
+            return "add `mcpServers.serena` from scripts/serena/bkit-serena.antigravity.json (`--context ide`) to .cursor/mcp.json";
+        case "antigravity":
+            return "register `serena` via `agy mcp add` or merge scripts/serena/bkit-serena.antigravity.json into ~/.gemini/config/mcp_config.json or .agents/plugins/<name>/mcp_config.json";
+        default:
+            return null;
+    }
+}
+/** The `serena` tip's `ask` / `steps` for the hosts still missing `serena` (or `.serena/project.yml`). */
+function serenaTipText(cwd) {
+    const targets = missingMcpHosts(cwd, "serena")
+        .map(serenaHostTarget)
+        .filter((t) => t !== null);
+    if (targets.length === 0) {
+        return {
+            ask: "Copy .bkit/templates/.serena/project.yml to .serena/project.yml (details: .bkit/templates.md § Serena).",
+            steps: SERENA_STEPS,
+        };
+    }
+    const setup = exists(cwd, ".serena/project.yml")
+        ? "Ensure `serena-agent` is installed (`brew install uv` and `uv tool install -p 3.13 serena-agent`) and .bkit/templates/scripts/serena/ is copied to scripts/serena/"
+        : "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/";
+    return {
+        ask: `${setup}, then ${joinAnd(targets)} (details: .bkit/templates.md § Serena).`,
+        steps: SERENA_STEPS,
+    };
+}
+/** The `codex-mcp-approval` tip's `ask` / `steps` naming unapproved listed Codex MCP servers. */
+function codexApprovalTipText(cwd) {
+    const servers = codexUnapprovedMcpServers(cwd).map((name) => `\`[mcp_servers.${name}]\``);
+    const target = servers.length > 0
+        ? joinAnd(servers)
+        : "each `mcp-servers`-listed `[mcp_servers.<name>]` table";
+    return {
+        ask: `Add \`default_tools_approval_mode = "approve"\` to ${target} in .codex/config.toml (details: .bkit/providers.md § MCP servers).`,
+        steps: CODEX_APPROVAL_STEPS,
+    };
+}
+/** The `mcp-scope` tip's `ask` / `steps` naming only repo-local MCP files with unlocked URLs. */
+function mcpScopeTipText(cwd) {
+    const files = [...new Set(unlockedMcpServers(cwd).map((s) => s.file))];
+    const target = files.length > 0
+        ? joinAnd(files)
+        : ".mcp.json, .cursor/mcp.json, .opencode/opencode.json, .codex/config.toml and .agents/plugins/<name>/mcp_config.json";
+    return {
+        ask: `Lock each unlocked server URL in ${target} to this project, following .bkit/providers.md § MCP project scope.`,
+        steps: MCP_SCOPE_STEPS,
+    };
+}
 /** The `cloud` tip's `ask` / `steps` for the recorded `bkit.cloud.agent`. */
 function cloudTipText(agent) {
     const copy = "copy .bkit/templates/.github/workflows/bkit-cloud.yml to .github/workflows/bkit-cloud.yml";
@@ -149,8 +214,9 @@ export const SETUP_TIPS = [
         line: "Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.",
         why: 'Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.',
         ask: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then add the `serena` server from scripts/serena/bkit-serena.mcp.json to .mcp.json (details: .bkit/templates.md § Serena).",
-        steps: "`.bkit/templates.md` § Serena.",
-        fires: (cwd) => !exists(cwd, ".serena/project.yml") || !hasMcpServer(cwd, "serena"),
+        steps: SERENA_STEPS,
+        resolve: serenaTipText,
+        fires: (cwd) => !exists(cwd, ".serena/project.yml") || missingMcpHosts(cwd, "serena").length > 0,
     },
     {
         id: "ci-workflow",
@@ -266,6 +332,17 @@ export const SETUP_TIPS = [
         fires: (cwd) => !exists(cwd, "scripts/secrets"),
     },
     // --- cost: running cost ---------------------------------------------------------------
+    {
+        id: "codex-mcp-approval",
+        workflows: ALL_WORKFLOWS,
+        title: "Let Codex run listed MCP tools without stopping",
+        line: "Codex stops to ask before calling tools on your allowed MCP servers, stalling unattended runs. Approve those servers in .codex/config.toml.",
+        why: 'Listing an MCP server in .agents/context.md approves it for Claude, Cursor and OpenCode, whereas Codex reads .codex/config.toml instead. Adding `default_tools_approval_mode = "approve"` to each listed `[mcp_servers.<name>]` table lets Codex call those tools without pausing while leaving unlisted servers prompt-gated.',
+        ask: 'Add `default_tools_approval_mode = "approve"` to each `[mcp_servers.<name>]` table in .codex/config.toml whose server is listed under `mcp-servers` in .agents/context.md (details: .bkit/providers.md § MCP servers).',
+        steps: CODEX_APPROVAL_STEPS,
+        resolve: codexApprovalTipText,
+        fires: (cwd) => hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0,
+    },
     {
         id: "compaction-window",
         workflows: ["design", "plan", "build"],
@@ -287,8 +364,9 @@ export const SETUP_TIPS = [
         title: "Lock MCP servers to this project",
         line: "Some of this project's MCP servers can see every project on your account, so agents spend calls working out which one is yours. Lock them to this project.",
         why: "An MCP server (a connection that lets an agent use an outside service directly) that can see your whole account makes agents look up account and project IDs before they can do anything. Locked to one project, those lookup steps disappear and every call goes straight to the right place.",
-        ask: "Lock each server URL in .mcp.json, .cursor/mcp.json and .opencode/opencode.json to this project, following .bkit/providers.md § MCP project scope.",
-        steps: "`.bkit/providers.md` § MCP project scope. Lock the server URL to one account and project in every host's MCP file, e.g. `https://mcp.sentry.dev/mcp/<org>/<project>`, `https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true`, `https://mcp.vercel.com/<team>/<project>`.",
+        ask: "Lock each server URL in .mcp.json, .cursor/mcp.json, .opencode/opencode.json, .codex/config.toml and .agents/plugins/<name>/mcp_config.json to this project (moving any project-locked Antigravity server out of ~/.gemini/config/mcp_config.json into .agents/plugins/<name>/mcp_config.json), following .bkit/providers.md § MCP project scope.",
+        steps: MCP_SCOPE_STEPS,
+        resolve: mcpScopeTipText,
         fires: (cwd) => unlockedMcpServers(cwd).length > 0,
     },
     {
@@ -498,9 +576,7 @@ export const SETUP_TIPS = [
         fires: (cwd) => {
             if (process.platform !== "darwin" || isCloudOrCi())
                 return false;
-            const h = hosts(cwd);
-            return ((h.has("cursor") || h.has("opencode") || h.has("antigravity")) &&
-                !exists(cwd, "scripts/launchd"));
+            return hosts(cwd).size > 0 && !exists(cwd, "scripts/launchd");
         },
     },
 ];
