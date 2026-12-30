diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index c537799c1..0f7cecd26 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -83,13 +83,14 @@ network.enabled = true
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
 - bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
-- Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
+- In one config file, Codex uses `default_permissions` and ignores `sandbox_mode` and `[sandbox_workspace_write]`. Between files, the project's `.codex/config.toml` wins over `~/.codex/config.toml`.
+- While the project file uses `sandbox_mode` or `[sandbox_workspace_write]` and selects no profile with `default_permissions`, bkit adds no `bkit` profile. For the profile, remove those settings and run `bkit upgrade`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
 - Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
 - Setting `.git/hooks` read-only blocks direct hook edits, but it does not stop Git config directives inside `.git/config`.
 - `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repositories, and it does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`.
 - Use `[permissions.bkit]` only on trusted repositories.
-- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"`, sets both `sandbox_mode` and `default_permissions`, or names a `default_permissions` profile that the file does not define.
+- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or names a `default_permissions` profile that the file does not define, when it or the project file sets both `sandbox_mode` and `default_permissions`, and when the project file uses the older settings without `default_permissions`.
 - In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
 
 ### Antigravity — installs as a workspace plugin
@@ -730,7 +731,7 @@ Unattended multi-issue managed runs depend as much on each host's execution sett

<!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
 | **Claude Desktop** | Chats and subagents: `acceptEdits`. Manager and managed workers: **Bypass permissions**. Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
-| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`bkit`**, for chats, a manager and managed workers alike. The shipped `.codex/config.toml` defines that profile with `approval_policy = "on-request"` and the four `codex_app` approvals (§ Codex sandbox profile for worktrees). Set `approvals_reviewer` to `"user"` (strictest) or `"auto_review"` in your own config, in the manager chat and in worker chats: an owner answer needs no prompt under either. Existing chats keep their old settings, so start new chats after changing them. Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from every loaded Codex config file, because they mount `.git` read-only and silently override `default_permissions`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`, the `[mcp_servers.<tracker>]` table included. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
+| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`bkit`**, for chats, a manager and managed workers alike. The shipped `.codex/config.toml` defines that profile with `approval_policy = "on-request"` and the four `codex_app` approvals (§ Codex sandbox profile for worktrees). Set `approvals_reviewer` to `"user"` (strictest) or `"auto_review"` in your own config, in the manager chat and in worker chats: an owner answer needs no prompt under either. Existing chats keep their old settings, so start new chats after changing them. A project file that uses `sandbox_mode` or `[sandbox_workspace_write]` and selects no profile gets no `bkit` profile (§ Codex sandbox profile for worktrees). `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`, the `[mcp_servers.<tracker>]` table included. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
 | **Antigravity Desktop** | Chats and subagents: **Auto**. Manager and managed workers: **Turbo** plus the native `Deny` grants of § Permissions / auto-approve, which are the only hard stop for a `/swarm` worker. **Turbo** is `userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`, with the terminal sandbox off. **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
 | **OpenCode** | Run the shipped `.opencode/opencode.json` without `--auto`, and keep Desktop **Auto-accept permissions** off. Both silently approve every `ask` row; bkit ships none, so keeping them off protects the rows you added. `--auto` keeps `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and covers only the chat open in the terminal and its child sessions (§ Hooks). Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so `--auto` on the manager does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
 | **Cursor** | For chats, managers and workers alike: in the IDE, pick Run Mode **Run Everything (Unsandboxed)** and enable the tracker MCP server in `Customize → MCPs`; on the CLI, pass `--force --approve-mcps`. `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows, the configured tracker included, for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 90247ebbb..3e7ef3a5d 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -688,19 +688,135 @@ describe("host-permissions", () => {
     }
 
     for (const body of [
-      'sandbox_mode = "workspace-write"\n',
       'default_permissions = "bkit"\n',
       'default_permissions = "bkit"\n\n[profiles.ci]\nsandbox_mode = "workspace-write"\n',
     ]) {
       expect(project(body), body).toEqual([]);
     }
 
+    // The older setting alone gets a note that bkit left it in force.
+    const older = project('sandbox_mode = "workspace-write"\n');
+    expect(older).toHaveLength(1);
+    expect(older[0]?.severity).toBe("advisory");
+    expect(older[0]?.detect).toContain(".codex/config.toml");
+    expect(text(older)).toContain("sandbox_mode");
+    expect(text(older)).toContain("bkit upgrade");
+
     // The merge leaves the consumer's key as written, on a second run too.
     const merged = mergeCodexConfigToml("sandbox_mode = 'workspace-write'\n");
     expect(merged).toContain("sandbox_mode = 'workspace-write'\n");
     expect(mergeCodexConfigToml(merged)).toBe(merged);
     expect(project(merged)).toHaveLength(1);
   });
+
+  it("says that Codex ignores sandbox_mode beside default_permissions and how to keep either", () => {
+    const projectFile = path.join(tmpDir, ".codex", "config.toml");
+    fs.mkdirSync(path.dirname(projectFile), { recursive: true });
+    const read = () => [...detectHostPermissionAsks(tmpDir), ...detectUserHostSettings(tmpDir)];
+    const expectFacts = (file: string, shown: string, body: string): void => {
+      const findings = read();
+
+      expect(findings, body).toHaveLength(1);
+      expect(findings[0]?.severity).toBe("advisory");
+      expect(findings[0]?.detect).toContain(shown);
+      expect(findings[0]?.detect).toContain("sandbox_mode");
+      expect(findings[0]?.detect).toContain("default_permissions");
+      const said = text(findings).replaceAll("`", "");
+      // Which key Codex uses.
+      expect(said).toMatch(/\buses (the )?default_permissions/i);
+      expect(said).toMatch(/\bignores (the )?(legacy )?sandbox_mode/i);
+      expect(said).not.toMatch(/sandbox_mode[^\n]{0,60}overrides default_permissions/i);
+      // How to keep either one.
+      expect(findings[0]?.action).toMatch(/remove[^.\n]*default_permissions/i);
+      expect(findings[0]?.action).toContain("[permissions");
+      expect(findings[0]?.action).toMatch(/remove[^.\n]*sandbox_mode/i);
+      expect(findings[0]?.action).toContain("[sandbox_workspace_write]");
+      // What the bkit profile allows.
+      expect(said).toMatch(/network/i);
+      expect(said).toMatch(/\.git(?![a-z])/);
+      expect(said).toContain("~/.cache/bkit");
+      expect(said).toContain("~/.local/share/direnv/allow");
+      expect(fs.readFileSync(file, "utf-8"), "the advisory only reads").toBe(body);
+    };
+
+    for (const body of [
+      'sandbox_mode = "read-only"\ndefault_permissions = "bkit"\n',
+      'default_permissions = "bkit"\nsandbox_mode = "workspace-write"\n',
+    ]) {
+      fs.writeFileSync(projectFile, body);
+      expectFacts(projectFile, ".codex/config.toml", body);
+    }
+
+    fs.rmSync(projectFile);
+    for (const body of [
+      'sandbox_mode = "read-only"\ndefault_permissions = ":workspace"\n',
+      "sandbox_mode = 'workspace-write'\ndefault_permissions = ':workspace'\n",
+    ]) {
+      const home = writeUser("BKIT_CODEX_USER_CONFIG", body);
+      expectFacts(home, home, body);
+    }
+  });
+
+  it("says that bkit left a project's older Codex sandbox settings alone", () => {
+    const file = path.join(tmpDir, ".codex", "config.toml");
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const project = (body: string) => {
+      fs.writeFileSync(file, body);
+      return [...detectHostPermissionAsks(tmpDir), ...detectUserHostSettings(tmpDir)];
+    };
+    const tableOnly = "[sandbox_workspace_write]\nnetwork_access = false\n";
+
+    for (const [body, setting] of [
+      ['sandbox_mode = "read-only"\n', "sandbox_mode"],
+      ["sandbox_mode = 'danger-full-access'\n", "sandbox_mode"],
+      [tableOnly, "sandbox_workspace_write"],
+    ] as const) {
+      const findings = project(body);
+
+      expect(findings, body).toHaveLength(1);
+      expect(findings[0]?.severity).toBe("advisory");
+      expect(findings[0]?.detect).toContain(".codex/config.toml");
+      const said = text(findings).replaceAll("`", "").replaceAll("*", "");
+      expect(said).toContain(setting);
+      // bkit left the settings in force and selected nothing.
+      expect(said).toMatch(/\b(no|not add(ed)?( the| a)?) (bkit )?(permission )?profile/i);
+      expect(said).not.toMatch(/overrides default_permissions|ignores sandbox_mode/i);
+      // Why a consumer may want the profile, how to get it, and what it allows.
+      expect(said).toMatch(/worktree/i);
+      expect(said).toMatch(/remov/i);
+      expect(said).toContain("bkit upgrade");
+      expect(said).toMatch(/network/i);
+      expect(said).toMatch(/\.git(?![a-z])/);
+      expect(said).toContain("~/.cache/bkit");
+      expect(said).toContain("~/.local/share/direnv/allow");
+      expect(fs.readFileSync(file, "utf-8"), "the advisory only reads").toBe(body);
+    }
+
+    // A file with a selector and no sandbox_mode, or with the key elsewhere, gets no note.
+    for (const body of [
+      'model = "x"\n',
+      `default_permissions = ":workspace"\n\n${tableOnly}`,
+      '[profiles.ci]\nsandbox_mode = "read-only"\n',
+      '# sandbox_mode = "read-only"\n',
+    ]) {
+      expect(project(body), body).toEqual([]);
+    }
+
+    // The home file is the consumer's own: an older setting alone gets no new note there.
+    fs.rmSync(file);
+    for (const body of [
+      'sandbox_mode = "read-only"\n',
+      'sandbox_mode = "danger-full-access"\n',
+      tableOnly,
+    ]) {
+      writeUser("BKIT_CODEX_USER_CONFIG", body);
+      expect(detectUserHostSettings(tmpDir), body).toEqual([]);
+    }
+    writeUser("BKIT_CODEX_USER_CONFIG", 'sandbox_mode = "workspace-write"\n');
+    const home = detectUserHostSettings(tmpDir);
+    expect(home).toHaveLength(1);
+    expect(home[0]?.id).toMatch(/^host-user-sandbox-mode-/);
+  });
 });
 
 it("a missing Grok owner-answer row raises no advisory", () => {
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 976cc8ba0..c5268d1d1 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -244,26 +244,48 @@ function idFor(prefix: string, where: string): string {
   return `${prefix}-${where.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.slice(0, 120);
 }
 
-/** A legacy `sandbox_mode` in the project Codex config that overrides its permission profile. */
+/** What selecting the `bkit` profile allows. */
+const BKIT_PROFILE_ALLOWS =
+  "The `bkit` profile lets commands use the network and write to `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`.";
+
+/** Which of the two Codex applies when one file sets both. */
+const BOTH_SANDBOX_SETTINGS =
+  "sets both sandbox_mode and default_permissions. Codex uses default_permissions and ignores sandbox_mode.";
+
+/** How to keep either one when `file` sets both `sandbox_mode` and `default_permissions`. */
+function eitherSandboxFix(file: string): string {
+  return `To keep sandbox_mode, remove default_permissions and the \`[permissions]\` tables it selects from ${file}. To keep the permission profile, remove sandbox_mode and any [sandbox_workspace_write] table from ${file}. ${BKIT_PROFILE_ALLOWS}`;
+}
+
+/**
+ * Codex's older sandbox settings in the project config: `sandbox_mode` ignored beside
+ * `default_permissions`, or older settings without it, which get no `bkit` profile.
+ */
 function projectSandboxFindings(cwd: string): PreflightFinding[] {
   const text = readText(path.join(cwd, CODEX_CONFIG_RELPATH));
-  const top = codexTopLevel(text ?? "");
-  const sandboxMode = codexValue(top, "sandbox_mode");
-  if (sandboxMode === null || codexValue(top, "default_permissions") === null) return [];
+  // Root names in any TOML form: a key, a dotted key, an inline table or a table header.
+  const roots = new Set(tomlPaths(text ?? "").map(([root]) => root));
+  const older = ["sandbox_mode", "sandbox_workspace_write"].filter((key) => roots.has(key));
+  const selected = roots.has("default_permissions");
+  if (selected ? !roots.has("sandbox_mode") : older.length === 0) return [];
   const file = ".codex/config.toml";
   return [
     {
-      id: idFor("host-local-sandbox-override", file),
+      id: idFor(`host-local-sandbox-${selected ? "override" : "older"}`, file),
       severity: "advisory",
-      detect: `${file}: sandbox_mode = "${oneLine(sandboxMode)}" silently overrides default_permissions, so the permission profile does not take effect.`,
-      action: `Remove legacy sandbox_mode and any [sandbox_workspace_write] table from ${file}.`,
+      detect: selected
+        ? `${file}: ${BOTH_SANDBOX_SETTINGS}`
+        : `${file}: sets ${older.join(" and ")} and no default_permissions, so bkit left these settings alone and added no \`bkit\` profile.`,
+      action: selected
+        ? eitherSandboxFix(file)
+        : `Nothing is to do if these settings are intended. Feature worktrees need write access to \`.git\`: for the \`bkit\` profile, remove sandbox_mode and any [sandbox_workspace_write] table from ${file}, then run \`bkit upgrade\`. ${BKIT_PROFILE_ALLOWS}`,
     },
   ];
 }
 
 /**
  * Ask rules in the repo-local host files (`.claude/settings.local.json`, Codex rules,
- * `opencode.json`, Cursor), and a `sandbox_mode` override in the project Codex config.
+ * `opencode.json`, Cursor), and Codex's older sandbox settings in the project config.
  */
 export function detectHostPermissionAsks(cwd: string): PreflightFinding[] {
   return [
@@ -324,8 +346,8 @@ function alignmentFindings(
     if (sandboxMode !== null && defaultPermissions !== null) {
       push(
         "sandbox-override",
-        `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`,
-        sandboxFix,
+        BOTH_SANDBOX_SETTINGS,
+        `${eitherSandboxFix(file)} For the \`bkit\` profile, let the project .codex/config.toml that bkit writes supply it, and pick the **\`bkit\`** item in the Codex Desktop picker. bkit does not write ${file}.`,
       );
     } else if (sandboxMode === "workspace-write") {
       push(
diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index 762337254..7d69f8023 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -463,7 +463,7 @@ describe("SETUP_TIPS — detection", () => {
     write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
     expect(tip("serena").fires(cwd)).toBe(false);
 
-    write(".codex/agents/x.toml");
+    write(".codex/agents/bkit-x.toml");
     expect(tip("serena").fires(cwd)).toBe(true);
     write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
     expect(tip("serena").fires(cwd)).toBe(false);
@@ -514,7 +514,7 @@ describe("SETUP_TIPS — detection", () => {
     vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
     write(".serena/project.yml", "project_name: demo\n");
     write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
-    write(".codex/agents/x.toml");
+    write(".codex/agents/bkit-x.toml");
     write(".opencode/agents/x.md");
     write(".cursor/agents/x.md");
     write(".agents/plugins/bkit/plugin.json", "{}");
@@ -615,7 +615,7 @@ describe("SETUP_TIPS — detection", () => {
   });
 
   it("serena resolve prompts only for .serena/project.yml when every installed host already configures serena", () => {
-    write(".codex/agents/x.toml");
+    write(".codex/agents/bkit-x.toml");
     write(".mcp.json", JSON.stringify({ mcpServers: { serena: { command: "s" } } }));
     write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin/bash"\n');
 
@@ -813,7 +813,7 @@ describe("SETUP_TIPS — detection", () => {
       fs.rmSync(path.join(cwd, "scripts"), { recursive: true, force: true });
       expect(tip("launchd").fires(cwd)).toBe(false);
 
-      write(".codex/agents/x.toml");
+      write(".codex/agents/bkit-x.toml");
       expect(tip("launchd").fires(cwd)).toBe(true);
       write("scripts/launchd/bkit-launchd-env.sh");
       expect(tip("launchd").fires(cwd)).toBe(false);
@@ -960,7 +960,7 @@ describe("SETUP_TIPS — detection", () => {
     );
     expect(approvalTip!.fires(cwd)).toBe(false);
 
-    write(".codex/agents/x.toml");
+    write(".codex/agents/bkit-x.toml");
     expect(approvalTip!.fires(cwd)).toBe(true);
 
     write(".codex/config.toml", '[mcp_servers.stripe]\nurl = "https://mcp.stripe.com"\n');
@@ -970,7 +970,7 @@ describe("SETUP_TIPS — detection", () => {
   it("codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved", () => {
     const approvalTip = tip("codex-mcp-approval");
     pkg({ tracker: { default: "github" } });
-    write(".codex/agents/x.toml");
+    write(".codex/agents/bkit-x.toml");
     write(
       ".agents/context.md",
       "<!-- bkit:end -->\n<!-- mcp-servers:start -->\n<!-- mcp-servers:end -->\n",
@@ -996,7 +996,7 @@ describe("SETUP_TIPS — detection", () => {
     const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-approval");
     expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();
 
-    write(".codex/agents/x.toml");
+    write(".codex/agents/bkit-x.toml");
     write(
       ".agents/context.md",
       "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nserena\n<!-- mcp-servers:end -->\n",
@@ -1039,7 +1039,7 @@ describe("SETUP_TIPS — detection", () => {
     expect(approvalTip, "codex-mcp-approval tip is in the catalogue").toBeDefined();
     expect(approvalTip!.resolve).toBeDefined();
 
-    write(".codex/agents/x.toml");
+    write(".codex/agents/bkit-x.toml");
     write(
       ".agents/context.md",
       "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nserena\nsentry\n<!-- mcp-servers:end -->\n",
@@ -1154,7 +1154,7 @@ describe("SETUP_TIPS — detection", () => {
     expect(approvalTip.resolve).toBeDefined();
 
     const crafted = 'bad` "breakout"\u001b[31m';
-    write(".codex/agents/x.toml");
+    write(".codex/agents/bkit-x.toml");
     write(
       ".agents/context.md",
       `<!-- bkit:end -->\n<!-- mcp-servers:start -->\n${crafted}\nmy.server\n<!-- mcp-servers:end -->\n`,
diff --git a/.bkit/core/engine/checks/tips/detect.test.ts b/.bkit/core/engine/checks/tips/detect.test.ts
index a9b6fe06a..7db041170 100644
--- a/.bkit/core/engine/checks/tips/detect.test.ts
+++ b/.bkit/core/engine/checks/tips/detect.test.ts
@@ -555,7 +555,7 @@ describe("missingMcpHosts", () => {
   it("missingMcpHosts reports only installed hosts that lack the server", () => {
     vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
     write(".claude/agents/x.md", "");
-    write(".codex/agents/x.toml", "");
+    write(".codex/agents/bkit-x.toml", "");
     write(".opencode/agents/x.md", "");
     write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
 
@@ -790,7 +790,7 @@ describe("codexUnapprovedMcpServers", () => {
 
   it("tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers", () => {
     vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
-    write(".codex/agents/x.toml", "");
+    write(".codex/agents/bkit-x.toml", "");
     writeMcpServersBlock(["serena", "github"]);
 
     write(
diff --git a/.bkit/core/engine/commands/install/uninstall.test.ts b/.bkit/core/engine/commands/install/uninstall.test.ts
index 5ee1e68e5..bf8c1d8c1 100644
--- a/.bkit/core/engine/commands/install/uninstall.test.ts
+++ b/.bkit/core/engine/commands/install/uninstall.test.ts
@@ -153,6 +153,62 @@ describe("buildDecisionTable — codex config without the Codex module", () => {
     writeFile(config, 'approval_policy = "on-request"\n');
     expect(decisionFor()).toBe("delete");
   });
+
+  it("a bare uninstall preserves a Codex config beside the project's own Codex agents", async () => {
+    const config = ".codex/config.toml";
+    const body = 'approval_policy = "on-request"\n';
+    const bare: Parameters<typeof runUninstall>[0] = [
+      "core",
+      "claude",
+      "cursor",
+      "opencode",
+      "codex",
+      "antigravity",
+      "cloud",
+    ];
+    const decision = () =>
+      buildDecisionTable(bare, makeCtx()).find((r) => r.file === config)?.decision;
+    writeFile(config, body);
+    writeFile(".codex/agents/reviewer.toml", 'name = "reviewer"\n');
+
+    expect(decision()).toBe("preserve");
+    await runUninstall(bare, makeCtx());
+    expect(fileExists(config)).toBe(true);
+    expect(readFile(config)).toBe(body);
+
+    // One agent of bkit's own beside them marks the Codex module as installed.
+    writeFile(".codex/agents/bkit-reviewer.toml", 'name = "bkit-reviewer"\n');
+    expect(decision()).toBe("delete");
+  });
+
+  it("a bare uninstall preserves a Codex config when .codex/agents is not a folder", async () => {
+    const config = ".codex/config.toml";
+    const body = 'approval_policy = "on-request"\n';
+    const bare: Parameters<typeof runUninstall>[0] = [
+      "core",
+      "claude",
+      "cursor",
+      "opencode",
+      "codex",
+      "antigravity",
+      "cloud",
+    ];
+    const agents = path.join(tmpDir, ".codex", "agents");
+    writeFile(config, body);
+
+    for (const [layout, place] of [
+      ["a file", () => fs.writeFileSync(agents, "")],
+      ["a link to a file", () => fs.symlinkSync("config.toml", agents)],
+    ] as const) {
+      fs.rmSync(agents, { force: true });
+      place();
+
+      const entry = buildDecisionTable(bare, makeCtx()).find((r) => r.file === config);
+      expect(entry?.decision, layout).toBe("preserve");
+      await runUninstall(bare, makeCtx());
+      expect(readFile(config), layout).toBe(body);
+    }
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index d55bfb484..3b046eb8f 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -931,6 +931,33 @@ describe("generated cloud setup docs through install, upgrade, check and uninsta
     localLimit(180_000),
   );
 
+  it(
+    "upgrade leaves a Codex config alone when .codex/agents holds only the project's own agents",
+    () => {
+      expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
+      fs.writeFileSync(
+        path.join(tmpDir, "package.json"),
+        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+        "utf-8",
+      );
+      expect(runCli(["install", "--claude"]).status).toBe(0);
+      const agents = path.join(tmpDir, ".codex", "agents");
+      fs.mkdirSync(agents, { recursive: true });
+      fs.writeFileSync(path.join(agents, "reviewer.toml"), 'name = "reviewer"\n', "utf-8");
+      const config = path.join(tmpDir, ".codex", "config.toml");
+      const own = 'approval_policy = "on-request"\ndefault_permissions = ":workspace"\n';
+      fs.writeFileSync(config, own, "utf-8");
+
+      const upgrade = runCli(["upgrade", "--auto-apply"]);
+
+      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+      expect(fs.readFileSync(config, "utf-8")).toBe(own);
+      runCli(["check"]);
+      expect(fs.readFileSync(config, "utf-8")).toBe(own);
+    },
+    localLimit(180_000),
+  );
+
   it("a repo without the Antigravity host gets no Antigravity doc from install or upgrade", () => {
     expect(spawnSync("git", ["init", "-q"], { cwd: tmpDir }).status).toBe(0);
     const pkgPath = path.join(tmpDir, "package.json");
diff --git a/.bkit/core/engine/install/codex-config.test.ts b/.bkit/core/engine/install/codex-config.test.ts
index 13a993e40..99a92eb7b 100644
--- a/.bkit/core/engine/install/codex-config.test.ts
+++ b/.bkit/core/engine/install/codex-config.test.ts
@@ -673,4 +673,61 @@ describe("codex config merge", () => {
       expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(entries(consumer));
     }
   });
+
+  it("adds no bkit profile while a project uses Codex's older sandbox settings", () => {
+    const profile = [
+      at("default_permissions"),
+      at("permissions", "bkit", "extends"),
+      at("permissions", "bkit", "network", "enabled"),
+      at("permissions", "bkit", "filesystem", ":workspace_roots", ".git"),
+      at("permissions", "bkit", "filesystem", ":workspace_roots", ".git/hooks"),
+      CACHE_GRANT,
+      DIRENV_GRANT,
+    ];
+    const older = [
+      text('sandbox_mode = "read-only"'),
+      text('sandbox_mode = "danger-full-access"'),
+      text("sandbox_mode = 'workspace-write'"),
+      text("[sandbox_workspace_write]", "network_access = false"),
+      text("sandbox_workspace_write.network_access = false"),
+      text("sandbox_workspace_write = { network_access = false }"),
+      text('"sandbox_mode" = "read-only"'),
+      text("'sandbox_workspace_write'.network_access = false"),
+      text('["sandbox_workspace_write"]', "network_access = false"),
+      text('sandbox_mode = "read-only"', "", "[permissions.bkit.filesystem]", '"~/.npm" = "write"'),
+    ];
+
+    for (const consumer of older) {
+      const merged = mergeCodexConfigToml(consumer);
+
+      // approval_policy and the four codex_app approvals still arrive.
+      expect(entries(merged), consumer).toEqual({ ...without(...profile), ...entries(consumer) });
+      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
+      expect(drifts(merged), consumer).toBe(false);
+    }
+
+    // A file that selects a profile, or holds the names elsewhere, merges as before.
+    for (const consumer of [
+      text('sandbox_mode = "read-only"', 'default_permissions = "bkit"'),
+      text(
+        'default_permissions = "work"',
+        "",
+        "[sandbox_workspace_write]",
+        "network_access = true",
+      ),
+      text("[profiles.ci]", 'sandbox_mode = "read-only"'),
+      text("[profiles.ci.sandbox_workspace_write]", "network_access = false"),
+      text('# sandbox_mode = "read-only"', "# [sandbox_workspace_write]"),
+      text("instructions = 'set sandbox_mode = \"read-only\"'"),
+    ]) {
+      const merged = mergeCodexConfigToml(consumer);
+
+      expect(entries(merged), consumer).toEqual({ ...MANAGED, ...entries(consumer) });
+      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
+      expect(drifts(merged), consumer).toBe(false);
+    }
+
+    const multiline = text('instructions = """', 'sandbox_mode = "read-only"', '"""');
+    expect(mergeCodexConfigToml(multiline)).toContain('default_permissions = "bkit"');
+  });
 });
diff --git a/.bkit/core/engine/install/codex-config.ts b/.bkit/core/engine/install/codex-config.ts
index f91b6a7de..342b22712 100644
--- a/.bkit/core/engine/install/codex-config.ts
+++ b/.bkit/core/engine/install/codex-config.ts
@@ -40,6 +40,8 @@ const EXTENDS = [...PROFILE, "extends"];
 const CODEX_APP_SERVER = ["plugins", "codex-app-tools@openai-bundled", "mcp_servers", "codex_app"];
 const CODEX_APP_TOOLS = [...CODEX_APP_SERVER, "tools"];
 const READ_ONLY = ["read", "deny", "none"];
+/** Codex's older sandbox settings, which a selected permission profile would switch off. */
+const OLDER_SANDBOX = ["sandbox_mode", "sandbox_workspace_write"];
 
 const MANAGED: readonly ManagedEntry[] = [
   { ...entry([], ["default_permissions"], '"bkit"', [":read-only"]), keepsOwnName: true },
@@ -108,21 +110,31 @@ const startsWith = (full: readonly string[], prefix: readonly string[]): boolean
 const samePath = (a: readonly string[], b: readonly string[]): boolean =>
   a.length === b.length && startsWith(a, b);
 
+/** Every table header path and key path of a parsed document. */
+function pathsOf({ headers, assignments }: CodexDocument): string[][] {
+  return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
+}
+
 /** Every table header path and key path the TOML text defines. */
 export function tomlPaths(toml: string): string[][] {
-  const { headers, assignments } = parseDocument(toml.split(/\r?\n/));
-  return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
+  return pathsOf(parseDocument(toml.split(/\r?\n/)));
 }
 
 /** The folders filesystem keys name: `"."` adds none to its table's, `":root"` and `"/"` are the top. */
 const folders = (keys: readonly string[]): string[] =>
   keys.flatMap((k) => k.split("/")).filter((s) => !["", ".", ":root"].includes(s));
 
-/** Whether a stricter consumer setting covers the absent entry at `full`, so the merge skips it. */
+/** Whether a consumer setting covers the absent entry at `full`, so the merge skips it. */
 function isCovered(doc: CodexDocument, full: readonly string[]): boolean {
   const valueAt = (key: readonly string[]): string | undefined =>
     doc.assignments.find((a) => samePath(a.path, key))?.value;
 
+  // Selecting or defining a profile would switch the older settings off.
+  if (full[0] === "default_permissions" || startsWith(full, PROFILE)) {
+    const roots = new Set(pathsOf(doc).map(([root]) => root));
+    if (!roots.has("default_permissions") && OLDER_SANDBOX.some((key) => roots.has(key)))
+      return true;
+  }
   if (startsWith(full, CODEX_APP_TOOLS)) {
     const mode = valueAt([...CODEX_APP_SERVER, "default_tools_approval_mode"]);
     return mode !== undefined && plainValue(mode) !== "approve";
diff --git a/.bkit/core/engine/install/hosts.ts b/.bkit/core/engine/install/hosts.ts
index 3e561efa7..9706701d2 100644
--- a/.bkit/core/engine/install/hosts.ts
+++ b/.bkit/core/engine/install/hosts.ts
@@ -24,7 +24,13 @@ export function detectInstalledHostModules(cwd: string): Set<ModuleFlag> {
   if (fs.existsSync(path.join(cwd, ".claude", "agents"))) mods.add("claude");
   if (fs.existsSync(path.join(cwd, ".cursor", "agents"))) mods.add("cursor");
   if (fs.existsSync(path.join(cwd, ".opencode", "agents"))) mods.add("opencode");
-  if (fs.existsSync(path.join(cwd, ".codex", "agents"))) mods.add("codex");
+  // A project's own Codex agents alone do not mark the module: a `bkit-` agent does, or an
+  // empty folder.
+  const codex = path.join(cwd, ".codex", "agents");
+  const codexAgents =
+    fs.existsSync(codex) && fs.statSync(codex).isDirectory() ? fs.readdirSync(codex) : null;
+  if (codexAgents?.length === 0 || codexAgents?.some((f) => /^bkit-.*\.toml$/.test(f)))
+    mods.add("codex");
   if (ANTIGRAVITY_SENTINELS.some((rel) => fs.existsSync(path.join(cwd, rel))))
     mods.add("antigravity");
   return mods;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 31fdc3bb5..59e8192cb 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -22,3 +22,8 @@
 {"schema":3,"ts":1798622356229,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":20,"lastConfirmed":1798622356229}
 {"schema":3,"ts":1798622885428,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":21,"lastConfirmed":1798622885428}
 {"schema":3,"ts":1798622927037,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"b227b3b9d5e561180ef67af79c93cfde4daebe9c"},"recurrenceCount":3,"lastConfirmed":1798622927037}
+{"schema":3,"ts":1798625991501,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/checks/tips/catalogue.test.ts` \"codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2f548717ac264d30d0c6b58398e0df8e132ca42f"},"recurrenceCount":1}
+{"schema":3,"ts":1798626098958,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":22,"lastConfirmed":1798626098958}
+{"schema":3,"ts":1798626167721,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":23,"lastConfirmed":1798626167721}
+{"schema":3,"ts":1798626606540,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":24,"lastConfirmed":1798626606540}
+{"schema":3,"ts":1798627401353,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":25,"lastConfirmed":1798627401353}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 0b8098a97..863ceac06 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -83,13 +83,14 @@ network.enabled = true
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
 - bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
-- Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
+- In one config file, Codex uses `default_permissions` and ignores `sandbox_mode` and `[sandbox_workspace_write]`. Between files, the project's `.codex/config.toml` wins over `~/.codex/config.toml`.
+- While the project file uses `sandbox_mode` or `[sandbox_workspace_write]` and selects no profile with `default_permissions`, bkit adds no `bkit` profile. For the profile, remove those settings and run `bkit upgrade`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
 - Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
 - Setting `.git/hooks` read-only blocks direct hook edits, but it does not stop Git config directives inside `.git/config`.
 - `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repositories, and it does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`.
 - Use `[permissions.bkit]` only on trusted repositories.
-- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"`, sets both `sandbox_mode` and `default_permissions`, or names a `default_permissions` profile that the file does not define.
+- `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or names a `default_permissions` profile that the file does not define, when it or the project file sets both `sandbox_mode` and `default_permissions`, and when the project file uses the older settings without `default_permissions`.
 - In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
 
 ### Antigravity — installs as a workspace plugin
@@ -730,7 +731,7 @@ Unattended multi-issue managed runs depend as much on each host's execution sett

<!-- prettier-ignore -->
 | Host | Ideal smooth-run settings | Worker and messaging behaviour | Status |
 | --- | --- | --- | --- |
 | **Claude Desktop** | Chats and subagents: `acceptEdits`. Manager and managed workers: **Bypass permissions**. Enable **Allow bypass permissions mode** once in Settings > Code, then switch the manager chat's `+` menu → **Permission mode** to **Bypass permissions** (`bypassPermissions`). Keep `~/.claude/settings.json` `defaultMode` unset or `acceptEdits` so casual chats stay conservative. `Auto` drops `Bash(*)` and runs a background safety classifier that may still refuse `bkit decisions apply --by=owner`, so `Bypass permissions` is recommended; on Claude Desktop 19.39161.1 `Auto` runs `set_remote_control` with no prompt. `Accept edits` removes the classifier but still prompts on `set_remote_control` and `archive_session`, even with `mcp__ccd_session_mgmt__*` in `permissions.allow`. | Spawned workers (`start_session`) inherit the manager's mode (`bypassPermissions` or `acceptEdits`), and `SendMessage` delivers without mismatch drops. bkit's `permissions.deny` and `PreToolUse` hooks (`bkit-guardrails.cjs`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`) remain enforced in `Bypass permissions`, while manager tools (`start_session`, `set_remote_control`, `archive_session`) and `bkit decisions apply --by=owner` run with zero clicks. `start_session` still requires a user-typed turn, so keep idle `Spare workers`. `archive_session` fails while the worker is mid-turn, and `PushNotification` is held back while the app window is active. | Live-verified |
-| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`bkit`**, for chats, a manager and managed workers alike. The shipped `.codex/config.toml` defines that profile with `approval_policy = "on-request"` and the four `codex_app` approvals (§ Codex sandbox profile for worktrees). Set `approvals_reviewer` to `"user"` (strictest) or `"auto_review"` in your own config, in the manager chat and in worker chats: an owner answer needs no prompt under either. Existing chats keep their old settings, so start new chats after changing them. Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from every loaded Codex config file, because they mount `.git` read-only and silently override `default_permissions`. `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`, the `[mcp_servers.<tracker>]` table included. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
+| **Codex Desktop / CLI** | In the Codex Desktop approval picker, choose **`bkit`**, for chats, a manager and managed workers alike. The shipped `.codex/config.toml` defines that profile with `approval_policy = "on-request"` and the four `codex_app` approvals (§ Codex sandbox profile for worktrees). Set `approvals_reviewer` to `"user"` (strictest) or `"auto_review"` in your own config, in the manager chat and in worker chats: an owner answer needs no prompt under either. Existing chats keep their old settings, so start new chats after changing them. A project file that uses `sandbox_mode` or `[sandbox_workspace_write]` and selects no profile gets no `bkit` profile (§ Codex sandbox profile for worktrees). `Custom (config.toml)` ignores `default_permissions` and starts read-only; CLI 0.179.0 rejects `on-failure`, and `never` refuses `codex_app` `create_thread` ("MCP tool call requires approval, but approval policy is never"). Alternatively, choose **`Full access`** for immediate zero-friction runs without editing `config.toml` (unrestricted filesystem and network, relying on bkit's hooks and rules once `.codex/` is trusted). **`Approve for me`** runs automatic review (Guardian, `approvals_reviewer = "auto_review"`) and drops the `[permissions.bkit]` profile (seen with CLI 0.179.0 `--approve-for-me`), so `.git` is read-only and network is off; Guardian occasionally declines sidebar-chat creation, out-of-sandbox writes, or a tracker comment it classes as publication; **`Ask for approval`** stalls unattended runs. Also trust the `.codex/` layer so hooks and `.codex/rules/bkit.rules` load, and set `default_tools_approval_mode = "approve"` per enabled MCP server in `.codex/config.toml`, the `[mcp_servers.<tracker>]` table included. | Include explicit sidebar-chat creation and messaging authorisation in the manager's opening prompt so automatic approval review does not block new worker or reviewer chats. Pass `fork_turns: "none"` on every `spawn_agent` call so subagents keep their pinned model and effort. Hooks cannot prompt (`permissionDecision: "ask"` is ignored), so refused-once commands run on identical retry and production commands stay hard-denied. Keep `.worktrees/{FID}` rather than Codex Desktop Worktree mode (`~/.codex/worktrees/<id>`). | Live-verified |
 | **Antigravity Desktop** | Chats and subagents: **Auto**. Manager and managed workers: **Turbo** plus the native `Deny` grants of § Permissions / auto-approve, which are the only hard stop for a `/swarm` worker. **Turbo** is `userSettings.permissionPreset` `AGENT_PERMISSION_PRESET_TURBO`, `autoExecutionPolicy` `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`, with the terminal sandbox off. **Auto** (`AGENT_PERMISSION_PRESET_AUTO`) also runs with no prompt and keeps the sandbox on; **Request Review** (`AGENT_PERMISSION_PRESET_DEFAULT`) prompts when a command leaves the sandbox. The composer's Local Permissions pill sets the preset per chat. On the CLI, `agy --mode auto` runs with no prompt, and `plan` / `accept-edits` prompt on the first shell command. Enable **Run-in-background**, **Internet Access** and **Non-Workspace File Access**, and grant MCP server tools in user-level UI Permission Grants. | Start the manager with `/swarm` on `gemini-4-neon-high`; `swarm` workers run no bkit hook and add their own helpers only with `swarm(action="add")` (§ Antigravity). In the manager chat, use `invoke_subagent` (`TypeName: "self"`, `Model: "inherit"`) for same-model helpers and `swarm(action="add", model="<model>-<effort>")` for cross-effort or independent judges (never `Model: "pro"`). App/IDE has no auto-compaction window setting, so act on bkit's once-per-chat `/compact` advice. | Live-verified (production stays hard-denied) |
 | **OpenCode** | Run the shipped `.opencode/opencode.json` without `--auto`, and keep Desktop **Auto-accept permissions** off. Both silently approve every `ask` row; bkit ships none, so keeping them off protects the rows you added. `--auto` keeps `permission.bash` `"deny"` rules and `bkit-guardrails.js` `execute.before` throws enforced, and covers only the chat open in the terminal and its child sessions (§ Hooks). Listed MCP servers auto-approve via `"<server>_*": "allow"` in `.opencode/opencode.json`. | Single-workflow execution and guardrails are verified under `--auto`. On 2.6.5 a manager starts and prompts a worker through `tools.opencode.session.create` / `session.prompt` with no prompt, and the worker's guardrails hold. A worker created this way is a separate session, not a child, so `--auto` on the manager does not cover it: its permission request waits unseen in the worker, never reaches the manager's screen, and the manager can answer it itself through `opencode api`. A full managed run is not live-tested. | Single-run and manager-to-worker probe verified; full managed run unverified |
 | **Cursor** | For chats, managers and workers alike: in the IDE, pick Run Mode **Run Everything (Unsandboxed)** and enable the tracker MCP server in `Customize → MCPs`; on the CLI, pass `--force --approve-mcps`. `.cursor/cli.json` carries generated `permissions.deny` (`Shell(...)`) and `Mcp(<server>:*)` allow rows, the configured tracker included, for Cursor CLI and cloud agents; Grok Build reads only the `deny` rows, and Cursor IDE ignores the file. `.cursor/hooks/bkit-guardrails.cjs` enforces the shell and read tiers (§ Guardrails). Cursor IDE keeps its Run Mode and MCP enablement in app state (§ Permissions / auto-approve, Modes row). | Local delegation uses subagents only: IDE `Task` and the Agents Window, Grok Build `Task` and `SendToAgent` (agents of one session), with no local cross-session manager API. Cursor Projects, in the Agents Window, has a coordinator agent that delegates to other agents, but it runs them on Cloud Agents, needs a plan that includes those, and starts a local agent only to test something on your machine (<https://docs.grok.com/build/agents-window/agent/projects>). Remote Control on Grok Build 2.0 or later (`/remote`): a paired phone starts and follows sessions, answers questions and allows a tool call once or rejects it, but not in a `grok -p` run (<https://docs.grok.com/build/features/remote-control>). Remote Control in the Agents Window (`/remote-control`) moves the agent loop to the cloud, while tool calls run on the computer (<https://docs.grok.com/build/agents-window/cloud-agent/mobile>). Grok Build sends a terminal alert when a turn ends or an approval waits, by default only while that terminal is unfocused (`[ui.notifications]`). On the CLI, `agent usage` prints the usage meter. A Grok Build subagent's `ask` reaches the parent chat. `tools:` frontmatter is not enforced by Cursor CLI, and pre-tool `additional_context` delivery on the default edit driver is unverified. | Managed orchestration unverified |
diff --git a/.bkit/version b/.bkit/version
index c1a97170b..fd402a21a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
     ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
-    ".bkit/providers.md": "05391420686a85b73f95b83106d6f6ec8a9d2ae0360f65937e3f55ab53f045d6",
+    ".bkit/providers.md": "6843ae6723ee2d129d81ced033699b259068a7e67b386ffe3dae3a626e96fae2",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 41fdfa09e..a55bf8143 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -234,26 +234,43 @@ function askFinding(id, where, entries, local) {
 function idFor(prefix, where) {
     return `${prefix}-${where.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.slice(0, 120);
 }
-/** A legacy `sandbox_mode` in the project Codex config that overrides its permission profile. */
+/** What selecting the `bkit` profile allows. */
+const BKIT_PROFILE_ALLOWS = "The `bkit` profile lets commands use the network and write to `.git`, `~/.cache/bkit` and `~/.local/share/direnv/allow`.";
+/** Which of the two Codex applies when one file sets both. */
+const BOTH_SANDBOX_SETTINGS = "sets both sandbox_mode and default_permissions. Codex uses default_permissions and ignores sandbox_mode.";
+/** How to keep either one when `file` sets both `sandbox_mode` and `default_permissions`. */
+function eitherSandboxFix(file) {
+    return `To keep sandbox_mode, remove default_permissions and the \`[permissions]\` tables it selects from ${file}. To keep the permission profile, remove sandbox_mode and any [sandbox_workspace_write] table from ${file}. ${BKIT_PROFILE_ALLOWS}`;
+}
+/**
+ * Codex's older sandbox settings in the project config: `sandbox_mode` ignored beside
+ * `default_permissions`, or older settings without it, which get no `bkit` profile.
+ */
 function projectSandboxFindings(cwd) {
     const text = readText(path.join(cwd, CODEX_CONFIG_RELPATH));
-    const top = codexTopLevel(text ?? "");
-    const sandboxMode = codexValue(top, "sandbox_mode");
-    if (sandboxMode === null || codexValue(top, "default_permissions") === null)
+    // Root names in any TOML form: a key, a dotted key, an inline table or a table header.
+    const roots = new Set(tomlPaths(text ?? "").map(([root]) => root));
+    const older = ["sandbox_mode", "sandbox_workspace_write"].filter((key) => roots.has(key));
+    const selected = roots.has("default_permissions");
+    if (selected ? !roots.has("sandbox_mode") : older.length === 0)
         return [];
     const file = ".codex/config.toml";
     return [
         {
-            id: idFor("host-local-sandbox-override", file),
+            id: idFor(`host-local-sandbox-${selected ? "override" : "older"}`, file),
             severity: "advisory",
-            detect: `${file}: sandbox_mode = "${oneLine(sandboxMode)}" silently overrides default_permissions, so the permission profile does not take effect.`,
-            action: `Remove legacy sandbox_mode and any [sandbox_workspace_write] table from ${file}.`,
+            detect: selected
+                ? `${file}: ${BOTH_SANDBOX_SETTINGS}`
+                : `${file}: sets ${older.join(" and ")} and no default_permissions, so bkit left these settings alone and added no \`bkit\` profile.`,
+            action: selected
+                ? eitherSandboxFix(file)
+                : `Nothing is to do if these settings are intended. Feature worktrees need write access to \`.git\`: for the \`bkit\` profile, remove sandbox_mode and any [sandbox_workspace_write] table from ${file}, then run \`bkit upgrade\`. ${BKIT_PROFILE_ALLOWS}`,
         },
     ];
 }
 /**
  * Ask rules in the repo-local host files (`.claude/settings.local.json`, Codex rules,
- * `opencode.json`, Cursor), and a `sandbox_mode` override in the project Codex config.
+ * `opencode.json`, Cursor), and Codex's older sandbox settings in the project config.
  */
 export function detectHostPermissionAsks(cwd) {
     return [
@@ -299,7 +316,7 @@ function alignmentFindings(host, file, text, cwd) {
         const defaultPermissions = codexValue(top, "default_permissions");
         const sandboxFix = `Remove legacy sandbox_mode and any [sandbox_workspace_write] table from ${file}. Let the project .codex/config.toml that bkit writes supply the \`bkit\` profile, and pick the **\`bkit\`** item in the Codex Desktop picker. bkit does not write ${file}.`;
         if (sandboxMode !== null && defaultPermissions !== null) {
-            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, sandboxFix);
+            push("sandbox-override", BOTH_SANDBOX_SETTINGS, `${eitherSandboxFix(file)} For the \`bkit\` profile, let the project .codex/config.toml that bkit writes supply it, and pick the **\`bkit\`** item in the Codex Desktop picker. bkit does not write ${file}.`);
         }
         else if (sandboxMode === "workspace-write") {
             push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, sandboxFix);
diff --git a/dist/install/codex-config.js b/dist/install/codex-config.js
index 2d226a4ff..df6254733 100644
--- a/dist/install/codex-config.js
+++ b/dist/install/codex-config.js
@@ -13,6 +13,8 @@ const EXTENDS = [...PROFILE, "extends"];
 const CODEX_APP_SERVER = ["plugins", "codex-app-tools@openai-bundled", "mcp_servers", "codex_app"];
 const CODEX_APP_TOOLS = [...CODEX_APP_SERVER, "tools"];
 const READ_ONLY = ["read", "deny", "none"];
+/** Codex's older sandbox settings, which a selected permission profile would switch off. */
+const OLDER_SANDBOX = ["sandbox_mode", "sandbox_workspace_write"];
 const MANAGED = [
     { ...entry([], ["default_permissions"], '"bkit"', [":read-only"]), keepsOwnName: true },
     entry([], ["approval_policy"], '"on-request"', ["untrusted"]),
@@ -52,16 +54,25 @@ function parseDocument(lines) {
 }
 const startsWith = (full, prefix) => prefix.length <= full.length && prefix.every((segment, i) => full[i] === segment);
 const samePath = (a, b) => a.length === b.length && startsWith(a, b);
+/** Every table header path and key path of a parsed document. */
+function pathsOf({ headers, assignments }) {
+    return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
+}
 /** Every table header path and key path the TOML text defines. */
 export function tomlPaths(toml) {
-    const { headers, assignments } = parseDocument(toml.split(/\r?\n/));
-    return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
+    return pathsOf(parseDocument(toml.split(/\r?\n/)));
 }
 /** The folders filesystem keys name: `"."` adds none to its table's, `":root"` and `"/"` are the top. */
 const folders = (keys) => keys.flatMap((k) => k.split("/")).filter((s) => !["", ".", ":root"].includes(s));
-/** Whether a stricter consumer setting covers the absent entry at `full`, so the merge skips it. */
+/** Whether a consumer setting covers the absent entry at `full`, so the merge skips it. */
 function isCovered(doc, full) {
     const valueAt = (key) => doc.assignments.find((a) => samePath(a.path, key))?.value;
+    // Selecting or defining a profile would switch the older settings off.
+    if (full[0] === "default_permissions" || startsWith(full, PROFILE)) {
+        const roots = new Set(pathsOf(doc).map(([root]) => root));
+        if (!roots.has("default_permissions") && OLDER_SANDBOX.some((key) => roots.has(key)))
+            return true;
+    }
     if (startsWith(full, CODEX_APP_TOOLS)) {
         const mode = valueAt([...CODEX_APP_SERVER, "default_tools_approval_mode"]);
         return mode !== undefined && plainValue(mode) !== "approve";
diff --git a/dist/install/hosts.js b/dist/install/hosts.js
index 9f860d752..1726bcd5e 100644
--- a/dist/install/hosts.js
+++ b/dist/install/hosts.js
@@ -21,7 +21,11 @@ export function detectInstalledHostModules(cwd) {
         mods.add("cursor");
     if (fs.existsSync(path.join(cwd, ".opencode", "agents")))
         mods.add("opencode");
-    if (fs.existsSync(path.join(cwd, ".codex", "agents")))
+    // A project's own Codex agents alone do not mark the module: a `bkit-` agent does, or an
+    // empty folder.
+    const codex = path.join(cwd, ".codex", "agents");
+    const codexAgents = fs.existsSync(codex) && fs.statSync(codex).isDirectory() ? fs.readdirSync(codex) : null;
+    if (codexAgents?.length === 0 || codexAgents?.some((f) => /^bkit-.*\.toml$/.test(f)))
         mods.add("codex");
     if (ANTIGRAVITY_SENTINELS.some((rel) => fs.existsSync(path.join(cwd, rel))))
         mods.add("antigravity");
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index de49aee6b..e4fc0a251 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -570,3 +570,5 @@
 {"schema":3,"ts":1798617786608,"firstTs":1798617786608,"updates":1,"kind":"failure","key":"codex-config-merge-adds-grant-under-inline-table-deny","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/install/codex-config.ts","1282-smooth-run-settings"],"category":"runtime","severity":"MEDIUM","status":"OPEN","summary":"The Codex config merge adds a write grant below a folder the consumer closed in an inline table","description":"With `[permissions.bkit.filesystem]` holding `\"~/.cache\" = { \".\" = \"deny\" }`, the merge adds `\"~/.cache/bkit\" = \"write\"`. The cover rule reads keys written as dotted keys or under a table header, not the keys inside an inline table value."}
 {"schema":3,"ts":1798620782786,"firstTs":1798617786605,"updates":2,"kind":"failure","key":"codex-config-uninstall-keeps-entries-after-consumer-tightens","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/install/codex-config.ts","1282-smooth-run-settings"],"category":"runtime","severity":"MEDIUM","status":"CLOSED","summary":"`bkit uninstall --codex` keeps entries bkit wrote when the consumer adds a stricter covering setting after install","description":"The strip treats an entry that a stricter consumer setting covers as one the merge could not have added. Install, then set `default_tools_approval_mode = \"prompt\"` on the codex_app server, then uninstall: bkit's four `approval_mode = \"approve\"` entries stay and override the consumer's setting. The same holds for the filesystem grants after `\"~/.cache\" = \"deny\"` is added, and for the profile entries after `extends` becomes `\":read-only\"`. Fixed by TASK 13 of the 1282 build in 0ea917a73, with planned tests in codex-config.test.ts."}
 {"schema":3,"ts":1798620782789,"firstTs":1798617786608,"updates":2,"kind":"failure","key":"codex-config-merge-adds-grant-under-inline-table-deny","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/install/codex-config.ts","1282-smooth-run-settings"],"category":"runtime","severity":"MEDIUM","status":"CLOSED","summary":"The Codex config merge adds a write grant below a folder the consumer closed in an inline table","description":"With `[permissions.bkit.filesystem]` holding `\"~/.cache\" = { \".\" = \"deny\" }`, the merge adds `\"~/.cache/bkit\" = \"write\"`. The cover rule reads keys written as dotted keys or under a table header, not the keys inside an inline table value. Fixed by TASK 13 of the 1282 build in 0ea917a73, with planned tests in codex-config.test.ts."}
+{"schema":3,"ts":1798626576272,"firstTs":1798626576272,"updates":1,"kind":"failure","key":"detect-installed-host-modules-throws-on-codex-agents-file","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/install/hosts.ts","1282-smooth-run-settings"],"category":"runtime","severity":"LOW","status":"OPEN","summary":"`bkit uninstall` and `bkit tips` crash with `ENOTDIR` when `.codex/agents` is a file","description":"`detectInstalledHostModules` calls `fs.readdirSync` on any existing `.codex/agents` path, so a regular file or a link to one throws `ENOTDIR`, and an unreadable folder throws `EACCES`. Repro: in a repo with `bkit install --claude`, create `.codex/config.toml` and an empty regular file `.codex/agents`, then run `bkit uninstall`: exit 1, nothing removed. At 107d0b318, before TASK 14 of the 1282 build, the same uninstall exits 0 and removes the bkit files, and `bkit tips` exits 0. `bkit check`, `bkit doctor` and `bkit upgrade` fail in both versions. Done when a `.codex/agents` path that is not a folder counts as no Codex module and does not throw."}
+{"schema":3,"ts":1798626674107,"firstTs":1798626576272,"updates":2,"kind":"failure","key":"detect-installed-host-modules-throws-on-codex-agents-file","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":[".bkit/core/engine/install/hosts.ts","1282-smooth-run-settings"],"category":"runtime","severity":"LOW","status":"CLOSED","summary":"`bkit uninstall` and `bkit tips` crash with `ENOTDIR` when `.codex/agents` is a file","description":"`detectInstalledHostModules` called `fs.readdirSync` on any existing `.codex/agents` path, so a regular file or a link to one threw `ENOTDIR`. It now reads the path only when it is a folder, so any other path counts as no Codex module. Covered by the uninstall.test.ts case `a bare uninstall preserves a Codex config when .codex/agents is not a folder`. An unreadable folder still throws `EACCES`."}
