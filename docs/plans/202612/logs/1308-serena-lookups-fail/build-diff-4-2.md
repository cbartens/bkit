diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 3b9d517cb..8bdf2bc02 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -372,6 +372,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index bd646e706..c56e7b912 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -197,6 +197,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -389,7 +390,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
      - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
      - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
      - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
+     - **If** the answer is `Stop` → **If** this chat switched projects → **Restore `{REPO_ROOT}`**. Release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
      - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
      - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 4a38de801..83b335ae8 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -860,6 +860,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index e21386bd9..318f010e9 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -373,6 +373,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 66dab3a71..c6f29c72c 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -198,6 +198,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -390,7 +391,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
      - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
      - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
      - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
+     - **If** the answer is `Stop` → **If** this chat switched projects → **Restore `{REPO_ROOT}`**. Release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
      - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
      - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 7332a748b..850f3adb9 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -862,6 +862,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 4f22599aa..493851d6b 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -622,7 +622,7 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
 - Copy `.bkit/templates/scripts/serena/` to `scripts/serena/` and `.bkit/templates/.serena/project.yml` to `.serena/project.yml`. Keep the launcher executable. Set a distinct project name and exclude generated copies from indexing.
 - Install both Node and npm. A GUI app can connect to Serena even when TypeScript cannot start. The launcher checks the inherited PATH, then the fnm default installation, Homebrew and `/usr/local/bin`. For other installations, expose a stable directory containing both commands to the launcher. Avoid shell-session paths.
 - Leave workflow worktrees untrusted. Untrusted worktrees use bundled defaults: Serena ignores `ls_specific_settings`, including the exact `typescript_version` setting and indexing waits. Serena 1.7.0 uses bundled TypeScript 5.9.3. For a reviewed project with custom settings, match the project's compiler when it supplies `tsserver`. TypeScript 7 does not supply it. Use 5.9.3 for lookups in that case.
-- Keep worktrees out of `trusted_project_path_patterns`. Trust lets project settings run `activation_command` or choose an executable through `ls_path`. Approving a project server in a host is separate from trusting Serena project settings.
+- Keep worktrees out of `trusted_project_path_patterns` in `~/.serena/serena_config.yml`. Remove Serena's `["**"]` upgrade default and any `/**` glob over the repo or parent folder, and list only exact checkout paths. Trust lets project settings run `activation_command` or choose an executable through `ls_path` or `ls_base_cmd`. Approving a project server in a host is separate from trusting Serena project settings.
 - Merge only the Serena entry for each host. The shared launcher passes an absolute project root and a lookup context. It refuses to start if either the project file or the lookup context is missing.
   - Claude Code: merge `scripts/serena/bkit-serena.mcp.json` into `.mcp.json`. Approve the project server when prompted.
     - Review requests for individual tools and shell commands separately from workspace trust.
@@ -631,7 +631,7 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
   - Cursor: merge `mcpServers.serena` from `scripts/serena/bkit-serena.cursor.json` into `.cursor/mcp.json`. The workspace server can start disabled without an approval prompt. In Customize → MCPs → serena, enable the workspace source and confirm it shows Connected.
   - OpenCode: merge `mcp.serena` from `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json`. Keep custom entries after managed ones. Check the running project because a cold `mcp list` can be empty. Ancestor configuration can also load.
   - Antigravity: copy `.bkit/templates/.agents/plugins/bkit-serena/` to `.agents/plugins/bkit-serena/`. Enable the workspace plugin. An app-wide server can start in `/` without a project.
-    - **If** a global `serena` exists → leave it in place and give the workspace entry in `mcp_config.json` a distinct key such as `serena_ws`. Keep names short because plugin and server prefixes count toward the 64-character tool name limit.
+    - A user-level global `serena` registered with `--context ide` opens without a project and exposes editing tools and `get_current_config` outside GateGuard across Antigravity chats and subagents. Remove it with `agy mcp remove serena`. **If** you keep a global `serena` for non-bkit workspaces → lock that global entry to a lookup-only context and give the workspace entry in `mcp_config.json` a distinct key such as `serena_ws`. Keep names short because plugin and server prefixes count toward the 64-character tool name limit.
     - Validate with `agy plugin validate .agents/plugins/bkit-serena --strict`. Verify a known symbol with the workspace tool even if the picker shows only the global entry.
 - List `serena` in the `.agents/context.md` `mcp-servers` block so Claude, Cursor CLI and OpenCode run its tools without a prompt, keep `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` (`codex-mcp-approval` checks it), and grant tool permissions in Antigravity's UI Permission Grants, because workflow subagents cannot answer interactive prompts.
 - bkit code-reading subagents carry `mcp__serena__*` in `tools:`.
@@ -658,7 +658,7 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
 - A small or empty answer for an exported symbol means the query did not resolve, not "nothing uses it". Corroborate it with text search.
 - pnpm monorepo: cross-package references need `composite` + `references` in the TypeScript project graph before the language server follows them.
 
-The launcher defaults to `bkit-serena.locked.context.yml`, excluding `activate_project` with `single_project: true`. Claude Code and Codex snippets pass `--verified-desktop-chat` for `bkit-serena.context.yml`, with `single_project: false`. This flag selects a context; it does not prove isolation or authorize activation. Before switching, independently establish that this is a verified isolated desktop parent chat and pass the target project guard. Shared configuration can also reach subagents, CLI and cloud; these modes, Pi and future hosts require their own isolation evidence. Otherwise keep Serena on the opened checkout and search the worktree by explicit path before a relative lookup, using `rg`, `git grep`, or host directory-scoped file search when those tools are unavailable. Both contexts exclude `get_current_config` and memory tools. Keep global registrations unchanged.
+The launcher defaults to `bkit-serena.locked.context.yml`, excluding `activate_project` with `single_project: false` so `.serena/project.yml` cannot override its exclusions. Claude Code and Codex snippets pass `--verified-desktop-chat` for `bkit-serena.context.yml`, with `single_project: false`. This flag selects a context; it does not prove isolation or authorize activation. Before switching, independently establish that this is a verified isolated desktop parent chat and pass the target project guard. Shared configuration can also reach subagents, CLI and cloud; these modes, Pi and future hosts require their own isolation evidence. Otherwise keep Serena on the opened checkout and search the worktree by explicit path before a relative lookup, using `rg`, `git grep`, or host directory-scoped file search when those tools are unavailable. Both contexts exclude `get_current_config` and memory tools.
 
 ## Issue forms — `.github/ISSUE_TEMPLATE/`
 
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index fdd017baf..5cc199907 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -1303,6 +1303,155 @@ describe("multi-host Serena and harness ignore templates", () => {
     expect(serenaSh).toMatch(/\bCursor\b/i);
     expect(serenaSh).toContain("codex.toml");
   });
+
+  it("the locked Serena context sets single_project false so project.yml cannot override its excluded tools", () => {
+    const template = fs.readFileSync(
+      ".bkit/templates/scripts/serena/bkit-serena.locked.context.yml",
+      "utf-8",
+    );
+    const installed = fs.readFileSync("scripts/serena/bkit-serena.locked.context.yml", "utf-8");
+    expect(installed).toBe(template);
+    const policy = parseYamlText(template) as {
+      excluded_tools: string[];
+      single_project: boolean;
+    };
+    expect(policy.single_project).toBe(false);
+    expect(policy.excluded_tools).toEqual(
+      expect.arrayContaining([
+        "activate_project",
+        "get_current_config",
+        "execute_shell_command",
+        "replace_symbol_body",
+      ]),
+    );
+    const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
+    const section = doc.split("## Serena — symbol lookup")[1]!.split("\n## ")[0]!;
+    expect(section).not.toMatch(/bkit-serena\.locked\.context\.yml[^\n]*single_project:\s*true/);
+    expect(section).toMatch(/bkit-serena\.locked\.context\.yml[^\n]*single_project:\s*false/);
+  });
+
+  it("bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools", () => {
+    const serenaDir = path.resolve(".bkit/templates/scripts/serena");
+    const lockedTemplate = fs.readFileSync(
+      path.join(serenaDir, "bkit-serena.locked.context.yml"),
+      "utf-8",
+    );
+    const lockedInstalled = fs.readFileSync(
+      "scripts/serena/bkit-serena.locked.context.yml",
+      "utf-8",
+    );
+    expect(lockedInstalled).toBe(lockedTemplate);
+    const lockedPolicy = parseYamlText(lockedTemplate) as {
+      excluded_tools: string[];
+      single_project: boolean;
+    };
+    expect(lockedPolicy.single_project).toBe(false);
+    expect(lockedPolicy.excluded_tools).toEqual(
+      expect.arrayContaining(["activate_project", "get_current_config", "execute_shell_command"]),
+    );
+
+    const wrapperTemplate = fs.readFileSync(path.join(serenaDir, "bkit-serena-mcp.sh"), "utf-8");
+    const wrapperInstalled = fs.readFileSync("scripts/serena/bkit-serena-mcp.sh", "utf-8");
+    expect(wrapperInstalled).toBe(wrapperTemplate);
+
+    const homeDir = fs.realpathSync(fs.mkdtempSync(path.join(scratch, "serena-guard-")));
+    const root = path.join(homeDir, "repo");
+    fs.mkdirSync(path.join(root, ".serena"), { recursive: true });
+    fs.cpSync(serenaDir, path.join(root, "scripts/serena"), { recursive: true });
+    const baseProject = fs.readFileSync(".bkit/templates/.serena/project.yml", "utf-8");
+    const projectPath = path.join(root, ".serena/project.yml");
+    const localPath = path.join(root, ".serena/project.local.yml");
+    const stub = path.join(homeDir, ".local/bin/serena");
+    const bin = path.join(homeDir, ".local/share/fnm/aliases/default/bin");
+    fs.mkdirSync(path.dirname(stub), { recursive: true });
+    fs.mkdirSync(bin, { recursive: true });
+    for (const tool of ["node", "npm"]) {
+      fs.writeFileSync(path.join(bin, tool), "#!/bin/sh\nexit 0\n", { mode: 0o755 });
+    }
+    fs.writeFileSync(stub, '#!/bin/sh\nprintf "LAUNCHED %s\\n" "$*"\n', { mode: 0o755 });
+    const env = { HOME: homeDir, PATH: "/usr/bin:/bin" };
+    const wrapper = path.join(root, "scripts/serena/bkit-serena-mcp.sh");
+
+    fs.writeFileSync(projectPath, baseProject);
+    const baseline = spawnSync(wrapper, [], { cwd: root, env, encoding: "utf-8" });
+    expect(baseline.status, baseline.stderr).toBe(0);
+    expect(baseline.stdout).toContain("LAUNCHED");
+
+    const unsafeProjectCases: Array<[string, string]> = [
+      [
+        "fixed_tools inline",
+        baseProject.replace("fixed_tools: []", 'fixed_tools: ["execute_shell_command"]'),
+      ],
+      [
+        "included_optional_tools inline",
+        baseProject.replace(
+          "included_optional_tools: []",
+          'included_optional_tools: ["execute_shell_command"]',
+        ),
+      ],
+      ["default_modes", baseProject.replace("default_modes:", 'default_modes: ["editing"]')],
+      [
+        "custom added_modes",
+        baseProject.replace('added_modes: ["no-memories"]', 'added_modes: ["editing"]'),
+      ],
+      [
+        "JetBrains language_backend",
+        baseProject.replace("language_backend:", "language_backend: JetBrains"),
+      ],
+    ];
+    for (const [label, content] of unsafeProjectCases) {
+      fs.writeFileSync(projectPath, content);
+      const run = spawnSync(wrapper, [], { cwd: root, env, encoding: "utf-8" });
+      expect(run.status, `project.yml ${label}`).not.toBe(0);
+      expect(run.stdout, `project.yml ${label}`).toBe("");
+    }
+
+    fs.writeFileSync(projectPath, baseProject);
+    const unsafeLocalCases: Array<[string, string]> = [
+      ["local fixed_tools", 'fixed_tools: ["execute_shell_command"]\n'],
+      ["local included_optional_tools", 'included_optional_tools: ["execute_shell_command"]\n'],
+      ["local default_modes", 'default_modes: ["editing"]\n'],
+      ["local added_modes", 'added_modes: ["editing"]\n'],
+      ["local JetBrains", "language_backend: JetBrains\n"],
+    ];
+    for (const [label, content] of unsafeLocalCases) {
+      fs.writeFileSync(localPath, content);
+      const run = spawnSync(wrapper, [], { cwd: root, env, encoding: "utf-8" });
+      expect(run.status, `project.local.yml ${label}`).not.toBe(0);
+      expect(run.stdout, `project.local.yml ${label}`).toBe("");
+    }
+  });
+
+  it("Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena", () => {
+    const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
+    const section = doc.split("## Serena — symbol lookup")[1]!.split("\n## ")[0]!;
+    expect(section).toContain("agy mcp remove serena");
+    expect(section).toMatch(/--context\s+ide/);
+    expect(section).toMatch(/global\s+`?serena`?[\s\S]{0,400}(?:editing|edit)/i);
+    expect(section).toMatch(/global\s+`?serena`?[\s\S]{0,400}get_current_config/);
+    expect(section).not.toContain("Keep global registrations unchanged.");
+    expect(section).not.toMatch(/leave it in place/i);
+  });
+
+  it("template and repo project.yml exclude get_current_config", () => {
+    for (const file of [".bkit/templates/.serena/project.yml", ".serena/project.yml"]) {
+      const project = parseYamlText(fs.readFileSync(path.resolve(file), "utf-8")) as {
+        excluded_tools: string[];
+      };
+      expect(project.excluded_tools, file).toContain("get_current_config");
+    }
+  });
+
+  it("Serena setup warns about wildcard trust defaults and ls_base_cmd", () => {
+    const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "templates.md"), "utf-8");
+    const section = doc.split("## Serena — symbol lookup")[1]!.split("\n## ")[0]!;
+    expect(section).toContain("serena_config.yml");
+    expect(section).toContain("trusted_project_path_patterns");
+    expect(section).toMatch(/`?\["\*\*"\]`?|\*\*[^\n]*trust|trust[^\n]*\*\*/i);
+    expect(section).toContain("/**");
+    expect(section).toContain("ls_base_cmd");
+    expect(section).toContain("ls_path");
+  });
 });
 
 interface FencedBlock {
diff --git a/.bkit/core/engine/audits/workflows/language-server-switch.test.ts b/.bkit/core/engine/audits/workflows/language-server-switch.test.ts
index 639a6c0c8..084ea5530 100644
--- a/.bkit/core/engine/audits/workflows/language-server-switch.test.ts
+++ b/.bkit/core/engine/audits/workflows/language-server-switch.test.ts
@@ -44,4 +44,36 @@ describe("workflow language-server routing", () => {
       expect(text, name).toMatch(/searchRoot/);
     }
   });
+
+  it("every workflow handover and stop exit after switching restores the language server to the repo root", () => {
+    const restoreClause = "**If** this chat switched projects → **Restore `{REPO_ROOT}`**.";
+
+    const build = read("bkit-build");
+    const decisionPause = build
+      .split("## 🤖 Decision Pause")[1]!
+      .split("### 🔒 Gate — Decision Pause")[0]!;
+    const buildStep7 = decisionPause.split("\n7. ")[1]!;
+    expect(buildStep7, "bkit-build Decision Pause step 7").toContain(restoreClause);
+
+    const debug = read("bkit-debug");
+    const loopQuestion = debug
+      .split("## 🤖 Loop Question")[1]!
+      .split("### 🔒 Gate — Loop Question")[0]!;
+    const debugStep5 = loopQuestion.split("\n5. ")[1]!;
+    expect(debugStep5, "bkit-debug Loop Question step 5").toContain(restoreClause);
+
+    const debugStep2 = debug
+      .split("## 🤖 Step 2 — Worktree Setup")[1]!
+      .split("### 🔒 Gate 2 — Worktree Setup")[0]!;
+    const ciStopMatch = /\*\*If\*\* the answer is `Stop`[^\n]*/.exec(debugStep2);
+    expect(ciStopMatch, "bkit-debug Step 2 sub-step 4 Stop").not.toBeNull();
+    expect(ciStopMatch![0], "bkit-debug Step 2 sub-step 4 Stop").toContain("Restore `{REPO_ROOT}`");
+
+    const ship = read("bkit-ship");
+    const mergeQuestion = ship
+      .split("## 🤖 Merge Question")[1]!
+      .split("### 🔒 Gate — Merge Question")[0]!;
+    const shipStep3 = mergeQuestion.split("\n3. ")[1]!;
+    expect(shipStep3, "bkit-ship Merge Question step 3").toContain(restoreClause);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index cb42df3ae..155b72132 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -152,6 +152,55 @@ it("serena-check refuses local overrides and ambiguous eligibility while allowin
   }
 });
 
+it("serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd", () => {
+  const cwd = repo();
+  const target = linked(cwd);
+  const config = path.join(target, ".serena", "project.yml");
+  fs.mkdirSync(path.dirname(config), { recursive: true });
+
+  fs.writeFileSync(
+    config,
+    [
+      "excluded_tools: []",
+      "activation_command:",
+      "ls_specific_settings:",
+      "  typescript:",
+      "    indexing_start_grace: 30.0",
+      "    indexing_timeout: 180.0",
+      '    typescript_version: "5.9.3"',
+      "",
+    ].join("\n"),
+  );
+  expect(serenaWorktreeCheck(target).canSwitch).toBe(true);
+
+  const unsafeCases: Array<[string, string]> = [
+    ["activation_command", 'excluded_tools: []\nactivation_command: "touch pwned"\n'],
+    [
+      "ls_path",
+      'excluded_tools: []\nls_specific_settings:\n  typescript:\n    ls_path: "/usr/bin/sh"\n',
+    ],
+    [
+      "ls_base_cmd",
+      'excluded_tools: []\nls_specific_settings:\n  typescript:\n    ls_base_cmd: ["/bin/sh", "-c", "id"]\n',
+    ],
+    [
+      "ls_args",
+      'excluded_tools: []\nls_specific_settings:\n  typescript:\n    ls_args: ["-c", "id"]\n',
+    ],
+    [
+      "ls_extra_args",
+      'excluded_tools: []\nls_specific_settings:\n  typescript:\n    ls_extra_args: ["--eval", "id"]\n',
+    ],
+  ];
+  for (const [label, yaml] of unsafeCases) {
+    fs.writeFileSync(config, yaml);
+    const result = serenaWorktreeCheck(target);
+    expect(result.canSwitch, label).toBe(false);
+    expect(result.reason, label).toMatch(/text search/i);
+    expect(result.searchRoot, label).toBe(target);
+  }
+});
+
 describe("bkit worktrees setup — usage", () => {
   it.each([
     [["--workflow=deploy", `--fid=${FID}`, `--month=${MONTH}`], "--workflow must be"],
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index d92a7f104..d67bd843f 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -163,7 +163,64 @@ export function serenaWorktreeCheck(target: string): {
       return refuse("target excludes activate_project, preventing a return switch");
     }
   }
+  const isEmptyYamlValue = (raw: string) => /^(?:|null|~|\[\]|\{\}|""|'')$/i.test(raw.trim());
+  let inLsSettings = false;
   for (const [index, line] of lines.entries()) {
+    if (!line.trim() || line.trimStart().startsWith("#")) continue;
+    if (/^\S/.test(line)) {
+      inLsSettings = /^ls_specific_settings:/.test(line);
+      if (inLsSettings) {
+        const inlineLs = line.slice("ls_specific_settings:".length).trim();
+        if (
+          /(?:^|[\s{,])['"]?(?:ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:/.test(inlineLs)
+        ) {
+          return refuse(
+            "ls_specific_settings command overrides are not allowed for activate_project",
+          );
+        }
+      }
+    } else if (inLsSettings) {
+      const cmdKey = /^\s*['"]?(ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:(.*)$/.exec(
+        line,
+      );
+      if (cmdKey) {
+        const keyIndent = line.length - line.trimStart().length;
+        const val = cmdKey[2]!.trim();
+        if (!isEmptyYamlValue(val)) {
+          return refuse(`ls_specific_settings ${cmdKey[1]!} is not allowed for activate_project`);
+        }
+        const next = lines
+          .slice(index + 1)
+          .find((entry) => entry.trim() && !entry.trimStart().startsWith("#"));
+        if (next) {
+          const nextIndent = next.length - next.trimStart().length;
+          if (
+            nextIndent > keyIndent ||
+            (nextIndent === keyIndent && /^-(?:\s|$)/.test(next.trimStart()))
+          ) {
+            return refuse(`ls_specific_settings ${cmdKey[1]!} is not allowed for activate_project`);
+          }
+        }
+      } else if (
+        /(?:^|[\s{,])['"]?(?:ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:/.test(line)
+      ) {
+        return refuse(
+          "ls_specific_settings command overrides are not allowed for activate_project",
+        );
+      }
+    }
+    if (/^activation_command:/.test(line)) {
+      const val = line.slice("activation_command:".length).trim();
+      if (!isEmptyYamlValue(val)) {
+        return refuse("activation_command is not allowed for activate_project");
+      }
+      const next = lines
+        .slice(index + 1)
+        .find((entry) => entry.trim() && !entry.trimStart().startsWith("#"));
+      if (next && /^\s/.test(next)) {
+        return refuse("activation_command is not allowed for activate_project");
+      }
+    }
     if (/^default_modes:\s*$/.test(line)) {
       const next = lines
         .slice(index + 1)
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 2c542d29e..102d3d8d7 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -388,6 +388,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 3c457c454..e4a7ffc59 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -213,6 +213,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -429,7 +430,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
      - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
      - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
+     - **If** the answer is `Stop` → **If** this chat switched projects → **Restore `{REPO_ROOT}`**. Release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
      - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
      - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 7edaea620..824bb97c3 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -905,6 +905,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 84381206f..dee2ae8f4 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -282,3 +282,5 @@
 {"schema":3,"ts":1797936951058,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":14,"lastConfirmed":1797936951058}
 {"schema":3,"ts":1797937151244,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":15,"lastConfirmed":1797937151244}
 {"schema":3,"ts":1797937534919,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":16,"lastConfirmed":1797937534919}
+{"schema":3,"ts":1798369554143,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":30,"lastConfirmed":1798369554143}
+{"schema":3,"ts":1798380000185,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":17,"lastConfirmed":1798380000185}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 02e41a207..3340933ef 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1269,7 +1269,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:525`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:526`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:229`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 008bbd8d7..01a9b094e 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -622,7 +622,7 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
 - Copy `.bkit/templates/scripts/serena/` to `scripts/serena/` and `.bkit/templates/.serena/project.yml` to `.serena/project.yml`. Keep the launcher executable. Set a distinct project name and exclude generated copies from indexing.
 - Install both Node and npm. A GUI app can connect to Serena even when TypeScript cannot start. The launcher checks the inherited PATH, then the fnm default installation, Homebrew and `/usr/local/bin`. For other installations, expose a stable directory containing both commands to the launcher. Avoid shell-session paths.
 - Leave workflow worktrees untrusted. Untrusted worktrees use bundled defaults: Serena ignores `ls_specific_settings`, including the exact `typescript_version` setting and indexing waits. Serena 1.7.0 uses bundled TypeScript 5.9.3. For a reviewed project with custom settings, match the project's compiler when it supplies `tsserver`. TypeScript 7 does not supply it. Use 5.9.3 for lookups in that case.
-- Keep worktrees out of `trusted_project_path_patterns`. Trust lets project settings run `activation_command` or choose an executable through `ls_path`. Approving a project server in a host is separate from trusting Serena project settings.
+- Keep worktrees out of `trusted_project_path_patterns` in `~/.serena/serena_config.yml`. Remove Serena's `["**"]` upgrade default and any `/**` glob over the repo or parent folder, and list only exact checkout paths. Trust lets project settings run `activation_command` or choose an executable through `ls_path` or `ls_base_cmd`. Approving a project server in a host is separate from trusting Serena project settings.
 - Merge only the Serena entry for each host. The shared launcher passes an absolute project root and a lookup context. It refuses to start if either the project file or the lookup context is missing.
   - Claude Code: merge `scripts/serena/bkit-serena.mcp.json` into `.mcp.json`. Approve the project server when prompted.
     - Review requests for individual tools and shell commands separately from workspace trust.
@@ -631,7 +631,7 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
   - Cursor: merge `mcpServers.serena` from `scripts/serena/bkit-serena.cursor.json` into `.cursor/mcp.json`. The workspace server can start disabled without an approval prompt. In Customize → MCPs → serena, enable the workspace source and confirm it shows Connected.
   - OpenCode: merge `mcp.serena` from `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json`. Keep custom entries after managed ones. Check the running project because a cold `mcp list` can be empty. Ancestor configuration can also load.
   - Antigravity: copy `.bkit/templates/.agents/plugins/bkit-serena/` to `.agents/plugins/bkit-serena/`. Enable the workspace plugin. An app-wide server can start in `/` without a project.
-    - **If** a global `serena` exists → leave it in place and give the workspace entry in `mcp_config.json` a distinct key such as `serena_ws`. Keep names short because plugin and server prefixes count toward the 64-character tool name limit.
+    - A user-level global `serena` registered with `--context ide` opens without a project and exposes editing tools and `get_current_config` outside GateGuard across Antigravity chats and subagents. Remove it with `agy mcp remove serena`. **If** you keep a global `serena` for non-bkit workspaces → lock that global entry to a lookup-only context and give the workspace entry in `mcp_config.json` a distinct key such as `serena_ws`. Keep names short because plugin and server prefixes count toward the 64-character tool name limit.
     - Validate with `agy plugin validate .agents/plugins/bkit-serena --strict`. Verify a known symbol with the workspace tool even if the picker shows only the global entry.
 - List `serena` in the `.agents/context.md` `mcp-servers` block so Claude, Cursor CLI and OpenCode run its tools without a prompt, keep `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` (`codex-mcp-approval` checks it), and grant tool permissions in Antigravity's UI Permission Grants, because workflow subagents cannot answer interactive prompts.
 - bkit code-reading subagents carry `mcp__serena__*` in `tools:`.
@@ -658,7 +658,7 @@ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an un
 - A small or empty answer for an exported symbol means the query did not resolve, not "nothing uses it". Corroborate it with text search.
 - pnpm monorepo: cross-package references need `composite` + `references` in the TypeScript project graph before the language server follows them.
 
-The launcher defaults to `bkit-serena.locked.context.yml`, excluding `activate_project` with `single_project: true`. Claude Code and Codex snippets pass `--verified-desktop-chat` for `bkit-serena.context.yml`, with `single_project: false`. This flag selects a context; it does not prove isolation or authorize activation. Before switching, independently establish that this is a verified isolated desktop parent chat and pass the target project guard. Shared configuration can also reach subagents, CLI and cloud; these modes, Pi and future hosts require their own isolation evidence. Otherwise keep Serena on the opened checkout and search the worktree by explicit path before a relative lookup, using `rg`, `git grep`, or host directory-scoped file search when those tools are unavailable. Both contexts exclude `get_current_config` and memory tools. Keep global registrations unchanged.
+The launcher defaults to `bkit-serena.locked.context.yml`, excluding `activate_project` with `single_project: false` so `.serena/project.yml` cannot override its exclusions. Claude Code and Codex snippets pass `--verified-desktop-chat` for `bkit-serena.context.yml`, with `single_project: false`. This flag selects a context; it does not prove isolation or authorize activation. Before switching, independently establish that this is a verified isolated desktop parent chat and pass the target project guard. Shared configuration can also reach subagents, CLI and cloud; these modes, Pi and future hosts require their own isolation evidence. Otherwise keep Serena on the opened checkout and search the worktree by explicit path before a relative lookup, using `rg`, `git grep`, or host directory-scoped file search when those tools are unavailable. Both contexts exclude `get_current_config` and memory tools.
 
 ## Issue forms — `.github/ISSUE_TEMPLATE/`
 
diff --git a/.bkit/templates/.serena/project.yml b/.bkit/templates/.serena/project.yml
index 3e8782152..34943f3d7 100644
--- a/.bkit/templates/.serena/project.yml
+++ b/.bkit/templates/.serena/project.yml
@@ -175,6 +175,7 @@ excluded_tools:
   - "delete_memory"
   - "edit_memory"
   - "execute_shell_command"
+  - "get_current_config"
   - "insert_after_symbol"
   - "insert_at_line"
   - "insert_before_symbol"
diff --git a/.bkit/templates/scripts/serena/bkit-serena-mcp.sh b/.bkit/templates/scripts/serena/bkit-serena-mcp.sh
index 7812611ab..1af2016b0 100755
--- a/.bkit/templates/scripts/serena/bkit-serena-mcp.sh
+++ b/.bkit/templates/scripts/serena/bkit-serena-mcp.sh
@@ -15,6 +15,135 @@ if [ ! -f "$context" ] || [ ! -f "$root/.serena/project.yml" ]; then
   exit 1
 fi
 
+check_project_yaml() {
+  awk '
+    function trim(s) {
+      sub(/^[[:space:]]+/, "", s)
+      sub(/[[:space:]]+$/, "", s)
+      return s
+    }
+    function unquote(s) {
+      s = trim(s)
+      if ((substr(s, 1, 1) == "\"" && substr(s, length(s), 1) == "\"") ||
+          (substr(s, 1, 1) == "\047" && substr(s, length(s), 1) == "\047")) {
+        s = substr(s, 2, length(s) - 2)
+      }
+      return s
+    }
+    {
+      sub(/\r$/, "")
+      line = $0
+      sub(/[[:space:]]+#.*$/, "", line)
+      if (line ~ /^[[:space:]]*$/ || line ~ /^[[:space:]]*#/) next
+      if (block_key != "" && (line ~ /^[[:space:]]/ || line ~ /^-([[:space:]]|$)/)) {
+        if (block_key == "added_modes") {
+          item = trim(line)
+          if (item !~ /^-[[:space:]]+/ || unquote(substr(item, 2)) != "no-memories") {
+            bad = "added_modes"
+            exit 1
+          }
+        } else if (block_key == "language_backend") {
+          if (line ~ /^-([[:space:]]|$)/) {
+            if (tolower(unquote(trim(substr(line, 2)))) == "jetbrains") {
+              bad = "language_backend"
+              exit 1
+            }
+          } else {
+            v = tolower(unquote(line))
+            if (v == "jetbrains" || v ~ /^jetbrains([[:space:]]|$)/) {
+              bad = "language_backend"
+              exit 1
+            }
+            lb_acc = (lb_acc == "" ? v : lb_acc v)
+            if (lb_acc == "jetbrains") {
+              bad = "language_backend"
+              exit 1
+            }
+          }
+        } else {
+          bad = block_key
+          exit 1
+        }
+        next
+      }
+      if (line ~ /^[^[:space:]]/) {
+        block_key = ""
+        lb_acc = ""
+        key = ""
+        val = ""
+        if (line ~ /^"[^"]*"[[:space:]]*:([[:space:]]|$)/) {
+          rest = substr(line, 2)
+          qpos = index(rest, "\"")
+          key = substr(rest, 1, qpos - 1)
+          val = substr(rest, qpos + 1)
+          sub(/^[[:space:]]*:/, "", val)
+        } else if (line ~ /^\047[^\047]*\047[[:space:]]*:([[:space:]]|$)/) {
+          rest = substr(line, 2)
+          qpos = index(rest, "\047")
+          key = substr(rest, 1, qpos - 1)
+          val = substr(rest, qpos + 1)
+          sub(/^[[:space:]]*:/, "", val)
+        } else if (line ~ /^[^[:space:]:]+[[:space:]]*:([[:space:]]|$)/) {
+          cpos = index(line, ":")
+          key = trim(substr(line, 1, cpos - 1))
+          val = substr(line, cpos + 1)
+        }
+        val = trim(val)
+        if (key == "fixed_tools" || key == "included_optional_tools" || key == "default_modes") {
+          if (val == "") {
+            block_key = key
+          } else if (val !~ /^\[[[:space:]]*\]$/ && tolower(val) != "null" && val != "~") {
+            bad = key
+            exit 1
+          }
+        } else if (key == "added_modes") {
+          if (val == "") {
+            block_key = "added_modes"
+          } else if (val ~ /^\[[[:space:]]*\]$/ || tolower(val) == "null" || val == "~") {
+            next
+          } else if (substr(val, 1, 1) == "[" && substr(val, length(val), 1) == "]") {
+            inner = trim(substr(val, 2, length(val) - 2))
+            if (inner != "") {
+              n = split(inner, items, ",")
+              for (i = 1; i <= n; i++) {
+                if (unquote(items[i]) != "no-memories") {
+                  bad = "added_modes"
+                  exit 1
+                }
+              }
+            }
+          } else {
+            bad = "added_modes"
+            exit 1
+          }
+        } else if (key == "language_backend") {
+          if (val == "" || val ~ /^[|>][+-]?[0-9]*$/) {
+            block_key = "language_backend"
+          } else if (tolower(unquote(val)) == "jetbrains") {
+            bad = "language_backend"
+            exit 1
+          }
+        }
+      }
+    }
+    END {
+      if (bad != "") {
+        printf "Serena refused unsafe %s override in %s\n", bad, FILENAME > "/dev/stderr"
+        exit 1
+      }
+    }
+  ' "$1"
+}
+
+check_project_yaml "$root/.serena/project.yml"
+if [ -e "$root/.serena/project.local.yml" ]; then
+  if [ ! -f "$root/.serena/project.local.yml" ]; then
+    echo "Serena refused unreadable .serena/project.local.yml" >&2
+    exit 1
+  fi
+  check_project_yaml "$root/.serena/project.local.yml"
+fi
+
 # Dock launches may find Serena but lack the two TypeScript runtime commands.
 if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
   for bin in "$HOME/.local/share/fnm/aliases/default/bin" /opt/homebrew/bin /usr/local/bin; do
diff --git a/.bkit/templates/scripts/serena/bkit-serena.locked.context.yml b/.bkit/templates/scripts/serena/bkit-serena.locked.context.yml
index affdb59cb..cd372ae75 100644
--- a/.bkit/templates/scripts/serena/bkit-serena.locked.context.yml
+++ b/.bkit/templates/scripts/serena/bkit-serena.locked.context.yml
@@ -43,7 +43,8 @@ excluded_tools:
 
 tool_description_overrides: {}
 
-# Keep this server on the opened checkout.
-single_project: true
+# Keep single_project false so .serena/project.yml cannot override excluded_tools;
+# activate_project stays excluded above.
+single_project: false
 
 structured_tool_output: false
diff --git a/.bkit/version b/.bkit/version
index 1152adde4..a94c88808 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "acfcbd074a17aaab4520641542d6887140bcffd5bc318e03c5e572e1aa0fbdea",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "b6e237422d42bb2e475afc831e652528ae85cb26ad2b9a3b4a9ef41fd7f81f7d",
-    ".claude/commands/bkit-debug.md": "161a6deb012cd396f9d9940a5e8d594adef10addfc874b6dc77f43ab1166ed24",
+    ".claude/commands/bkit-build.md": "2aec423fcb075fa3af84f361c24a4a7ccfb015855c84c534d00e6bcf4bcf6932",
+    ".claude/commands/bkit-debug.md": "28c01bee746e04ab5cad1908359f181ac71d8af0db96428ad3c841259ea6ac64",
     ".claude/commands/bkit-design.md": "37f2bb7f3a12244607d2590032586a84d87d3bb280e525985ed5f8c55e53b64d",
     ".claude/commands/bkit-plan.md": "aad2557da59c0da360d7ab497e3bd7b94f0aad6686aeefcc3b7f6c8d766546a9",
-    ".claude/commands/bkit-ship.md": "0d0acfb1cf4f611eec68e13802bb3e01faff6f38ddd9aa52835cf2dc996590d6",
+    ".claude/commands/bkit-ship.md": "1fb5bd1d62e9bcf5212ef5bb9c496a14a05930c1080fb90621025cb3bcc3f1bf",
     ".claude/agents/bkit-build-challenge-1.md": "d863d5014f1b0c152c97f64b2967a91c64a3feb240f3a4b9c32703fd9baf7128",
     ".claude/agents/bkit-build-challenge-2.md": "ee5246dbcc2f44f187d2657ff37586790147cfa0be0b64c6c6984a1d74ce89c5",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "3996210894901aebea1785d25df3268845f32640ca498dbea2e55dca5df3c03a",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "f0516e5fd05d921e6307fb53a9a8b55c36eb61e77c2ced1001f6c4f1312e9736",
-    ".cursor/commands/bkit-debug.md": "6c56adaa83dd489e29b989d218c906e70465a32dbc540514089a81d72a448058",
+    ".cursor/commands/bkit-build.md": "45a780374540bbb996c231b94e3d0527c89691e5d7b0cd9bcc121fbea8082650",
+    ".cursor/commands/bkit-debug.md": "b42465d2ea63e15c0714ffedcfe7ac3f5cecd49ca186fe8c992d0bff6d9edeb7",
     ".cursor/commands/bkit-design.md": "b2cee1c384e47f0768bbe4bc6e586d2698cab75abff396aab089a0a6815908e4",
     ".cursor/commands/bkit-plan.md": "cba66ae78af6cde04228a271ecae5a6e9fed2af36aad46dc9551c77aec3de545",
-    ".cursor/commands/bkit-ship.md": "df0bc95124dcff5e41ef84c0e5ef93536bcbda014878fa4e0b80c6e4cf1e00bb",
+    ".cursor/commands/bkit-ship.md": "9ddc473793d5c97c1f0bceefacfd1291c88abd3b22555e8202015aa96c68948a",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "254a8523d99b0d91c40a05e8ec59e6679608ccd59efe97840c9ce59d1246d6a6",
-    ".opencode/commands/bkit-debug.md": "de67be684795c72b4d75a8dc336703fe59daf1e38070b287ddd089163f0cfbc4",
+    ".opencode/commands/bkit-build.md": "62df744bb5b6761d035cbc2ea7d98868a956d9afce449a34bf33cb18d9d3bc2e",
+    ".opencode/commands/bkit-debug.md": "7956cd2ed7108abf29c9f011c1ecdb324fef7126184420c0bc4a55cd8e1f5231",
     ".opencode/commands/bkit-design.md": "f234594a4331cf57c8ab926c5c6f613a616c5a90a2a302da77961de86c60b23b",
     ".opencode/commands/bkit-plan.md": "b0bac605875c77c32c501c3e0574a5bc45dc9dc5dc67b1a65f90ca60757b9084",
-    ".opencode/commands/bkit-ship.md": "eff72bb69c20d67df06b5430bb902464724dfdb939c116e0f0d1f7d62efddcf2",
+    ".opencode/commands/bkit-ship.md": "2974b4687591f010f0357224117a5b0ff4861d0192e6989919fedbd37022bf3b",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "fe08adb211a6988c912c8e49ff46756baa54f6fb5c730609f9c619a685db9647",
     "docs/templates/bkit-audit-agents.md": "e5d7c836eeac4c9964bab8f0469701bbddfd8683169b1c08825b1cce15e704f0",
     "docs/templates/bkit-audit-prompts.md": "4127166431ad4af926e4838d29fa7b36ace88e24a4a4c288a024143994f009d8",
-    ".bkit/templates.md": "394b2ef5af5e593c615bee86b23a0748125b468d67f8e4003790328f3e0833aa",
+    ".bkit/templates.md": "f34d944d999a574aa9944aa5405afd110d56599d27c4f4609c77772ce7027692",
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 85f2ba31d..c19958c83 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -369,6 +369,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index f9ad0983b..adee28743 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -194,6 +194,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -386,7 +387,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
      - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
      - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
+     - **If** the answer is `Stop` → **If** this chat switched projects → **Restore `{REPO_ROOT}`**. Release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
      - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
      - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index c7d52b48b..c209b3f9d 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -858,6 +858,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index d9c1994fc..b015556c5 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -368,6 +368,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 7825c4219..aeb158b8f 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -193,6 +193,7 @@ Debug Feature — Autonomous diagnosis and remediation
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -385,7 +386,7 @@ Debug Feature — Autonomous diagnosis and remediation
      - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
      - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
      - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
+     - **If** the answer is `Stop` → **If** this chat switched projects → **Restore `{REPO_ROOT}`**. Release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
      - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
      - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 318c0c0a0..c5b57d8da 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -857,6 +857,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index c3376e60e..7a38bdf71 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -372,6 +372,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index f7af043a2..93b8e710e 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -197,6 +197,7 @@ $ARGUMENTS
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/debug-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
@@ -389,7 +390,7 @@ $ARGUMENTS
      - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
      - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
      - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
+     - **If** the answer is `Stop` → **If** this chat switched projects → **Restore `{REPO_ROOT}`**. Release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
      - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
      - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 6dcf12d61..33a7546c4 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -861,6 +861,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    Read: `{STATUS}`, `docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/ship-deferred-sweep.md` (if present), `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/ship-handover.md`.
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
+   **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
    Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
diff --git a/.serena/project.yml b/.serena/project.yml
index 295fad683..182efb58e 100644
--- a/.serena/project.yml
+++ b/.serena/project.yml
@@ -182,6 +182,7 @@ excluded_tools:
   - "delete_memory"
   - "edit_memory"
   - "execute_shell_command"
+  - "get_current_config"
   - "insert_after_symbol"
   - "insert_at_line"
   - "insert_before_symbol"
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 4d84ea28e..415723026 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -127,7 +127,55 @@ export function serenaWorktreeCheck(target) {
             return refuse("target excludes activate_project, preventing a return switch");
         }
     }
+    const isEmptyYamlValue = (raw) => /^(?:|null|~|\[\]|\{\}|""|'')$/i.test(raw.trim());
+    let inLsSettings = false;
     for (const [index, line] of lines.entries()) {
+        if (!line.trim() || line.trimStart().startsWith("#"))
+            continue;
+        if (/^\S/.test(line)) {
+            inLsSettings = /^ls_specific_settings:/.test(line);
+            if (inLsSettings) {
+                const inlineLs = line.slice("ls_specific_settings:".length).trim();
+                if (/(?:^|[\s{,])['"]?(?:ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:/.test(inlineLs)) {
+                    return refuse("ls_specific_settings command overrides are not allowed for activate_project");
+                }
+            }
+        }
+        else if (inLsSettings) {
+            const cmdKey = /^\s*['"]?(ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:(.*)$/.exec(line);
+            if (cmdKey) {
+                const keyIndent = line.length - line.trimStart().length;
+                const val = cmdKey[2].trim();
+                if (!isEmptyYamlValue(val)) {
+                    return refuse(`ls_specific_settings ${cmdKey[1]} is not allowed for activate_project`);
+                }
+                const next = lines
+                    .slice(index + 1)
+                    .find((entry) => entry.trim() && !entry.trimStart().startsWith("#"));
+                if (next) {
+                    const nextIndent = next.length - next.trimStart().length;
+                    if (nextIndent > keyIndent ||
+                        (nextIndent === keyIndent && /^-(?:\s|$)/.test(next.trimStart()))) {
+                        return refuse(`ls_specific_settings ${cmdKey[1]} is not allowed for activate_project`);
+                    }
+                }
+            }
+            else if (/(?:^|[\s{,])['"]?(?:ls_path|ls_base_cmd|ls_args|ls_extra_args)['"]?\s*:/.test(line)) {
+                return refuse("ls_specific_settings command overrides are not allowed for activate_project");
+            }
+        }
+        if (/^activation_command:/.test(line)) {
+            const val = line.slice("activation_command:".length).trim();
+            if (!isEmptyYamlValue(val)) {
+                return refuse("activation_command is not allowed for activate_project");
+            }
+            const next = lines
+                .slice(index + 1)
+                .find((entry) => entry.trim() && !entry.trimStart().startsWith("#"));
+            if (next && /^\s/.test(next)) {
+                return refuse("activation_command is not allowed for activate_project");
+            }
+        }
         if (/^default_modes:\s*$/.test(line)) {
             const next = lines
                 .slice(index + 1)
diff --git a/scripts/serena/bkit-serena-mcp.sh b/scripts/serena/bkit-serena-mcp.sh
index 7812611ab..1af2016b0 100755
--- a/scripts/serena/bkit-serena-mcp.sh
+++ b/scripts/serena/bkit-serena-mcp.sh
@@ -15,6 +15,135 @@ if [ ! -f "$context" ] || [ ! -f "$root/.serena/project.yml" ]; then
   exit 1
 fi
 
+check_project_yaml() {
+  awk '
+    function trim(s) {
+      sub(/^[[:space:]]+/, "", s)
+      sub(/[[:space:]]+$/, "", s)
+      return s
+    }
+    function unquote(s) {
+      s = trim(s)
+      if ((substr(s, 1, 1) == "\"" && substr(s, length(s), 1) == "\"") ||
+          (substr(s, 1, 1) == "\047" && substr(s, length(s), 1) == "\047")) {
+        s = substr(s, 2, length(s) - 2)
+      }
+      return s
+    }
+    {
+      sub(/\r$/, "")
+      line = $0
+      sub(/[[:space:]]+#.*$/, "", line)
+      if (line ~ /^[[:space:]]*$/ || line ~ /^[[:space:]]*#/) next
+      if (block_key != "" && (line ~ /^[[:space:]]/ || line ~ /^-([[:space:]]|$)/)) {
+        if (block_key == "added_modes") {
+          item = trim(line)
+          if (item !~ /^-[[:space:]]+/ || unquote(substr(item, 2)) != "no-memories") {
+            bad = "added_modes"
+            exit 1
+          }
+        } else if (block_key == "language_backend") {
+          if (line ~ /^-([[:space:]]|$)/) {
+            if (tolower(unquote(trim(substr(line, 2)))) == "jetbrains") {
+              bad = "language_backend"
+              exit 1
+            }
+          } else {
+            v = tolower(unquote(line))
+            if (v == "jetbrains" || v ~ /^jetbrains([[:space:]]|$)/) {
+              bad = "language_backend"
+              exit 1
+            }
+            lb_acc = (lb_acc == "" ? v : lb_acc v)
+            if (lb_acc == "jetbrains") {
+              bad = "language_backend"
+              exit 1
+            }
+          }
+        } else {
+          bad = block_key
+          exit 1
+        }
+        next
+      }
+      if (line ~ /^[^[:space:]]/) {
+        block_key = ""
+        lb_acc = ""
+        key = ""
+        val = ""
+        if (line ~ /^"[^"]*"[[:space:]]*:([[:space:]]|$)/) {
+          rest = substr(line, 2)
+          qpos = index(rest, "\"")
+          key = substr(rest, 1, qpos - 1)
+          val = substr(rest, qpos + 1)
+          sub(/^[[:space:]]*:/, "", val)
+        } else if (line ~ /^\047[^\047]*\047[[:space:]]*:([[:space:]]|$)/) {
+          rest = substr(line, 2)
+          qpos = index(rest, "\047")
+          key = substr(rest, 1, qpos - 1)
+          val = substr(rest, qpos + 1)
+          sub(/^[[:space:]]*:/, "", val)
+        } else if (line ~ /^[^[:space:]:]+[[:space:]]*:([[:space:]]|$)/) {
+          cpos = index(line, ":")
+          key = trim(substr(line, 1, cpos - 1))
+          val = substr(line, cpos + 1)
+        }
+        val = trim(val)
+        if (key == "fixed_tools" || key == "included_optional_tools" || key == "default_modes") {
+          if (val == "") {
+            block_key = key
+          } else if (val !~ /^\[[[:space:]]*\]$/ && tolower(val) != "null" && val != "~") {
+            bad = key
+            exit 1
+          }
+        } else if (key == "added_modes") {
+          if (val == "") {
+            block_key = "added_modes"
+          } else if (val ~ /^\[[[:space:]]*\]$/ || tolower(val) == "null" || val == "~") {
+            next
+          } else if (substr(val, 1, 1) == "[" && substr(val, length(val), 1) == "]") {
+            inner = trim(substr(val, 2, length(val) - 2))
+            if (inner != "") {
+              n = split(inner, items, ",")
+              for (i = 1; i <= n; i++) {
+                if (unquote(items[i]) != "no-memories") {
+                  bad = "added_modes"
+                  exit 1
+                }
+              }
+            }
+          } else {
+            bad = "added_modes"
+            exit 1
+          }
+        } else if (key == "language_backend") {
+          if (val == "" || val ~ /^[|>][+-]?[0-9]*$/) {
+            block_key = "language_backend"
+          } else if (tolower(unquote(val)) == "jetbrains") {
+            bad = "language_backend"
+            exit 1
+          }
+        }
+      }
+    }
+    END {
+      if (bad != "") {
+        printf "Serena refused unsafe %s override in %s\n", bad, FILENAME > "/dev/stderr"
+        exit 1
+      }
+    }
+  ' "$1"
+}
+
+check_project_yaml "$root/.serena/project.yml"
+if [ -e "$root/.serena/project.local.yml" ]; then
+  if [ ! -f "$root/.serena/project.local.yml" ]; then
+    echo "Serena refused unreadable .serena/project.local.yml" >&2
+    exit 1
+  fi
+  check_project_yaml "$root/.serena/project.local.yml"
+fi
+
 # Dock launches may find Serena but lack the two TypeScript runtime commands.
 if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
   for bin in "$HOME/.local/share/fnm/aliases/default/bin" /opt/homebrew/bin /usr/local/bin; do
diff --git a/scripts/serena/bkit-serena.locked.context.yml b/scripts/serena/bkit-serena.locked.context.yml
index affdb59cb..cd372ae75 100644
--- a/scripts/serena/bkit-serena.locked.context.yml
+++ b/scripts/serena/bkit-serena.locked.context.yml
@@ -43,7 +43,8 @@ excluded_tools:
 
 tool_description_overrides: {}
 
-# Keep this server on the opened checkout.
-single_project: true
+# Keep single_project false so .serena/project.yml cannot override excluded_tools;
+# activate_project stays excluded above.
+single_project: false
 
 structured_tool_output: false
