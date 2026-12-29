diff --git a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
index 38e0278f3..85974f9e9 100644
--- a/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-gateguard.cjs
@@ -655,11 +655,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index f8b5dc6b7..8bf7b1a4c 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -635,11 +635,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -4574,7 +4586,7 @@ function classifyShell(c, host, ctx) {
 // --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
 // hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
 // opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
-// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// output shape. Needs `secretFileKind` from `shell-lex.js` above it, and
 // `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it, and uses
 // `dedupKey` from `gateguard-engine.js` when the bundle has it.
 
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 027bdc8dc..614b1ab1c 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -323,7 +323,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); ReadGuard never logs an `.env` or private-key read, so a guardrails refusal never blocks the retry on any host (Antigravity CLI 1.6.1 included). Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
-| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once, except Claude plan mode's own plan file under `~/.claude/plans/` | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold exempts only Claude Code's `~/.claude/plans/` files; the Antigravity App `/swarm` coordinator's `plan.json` path is not verified (no probe has recorded it), so on Antigravity the hold still applies to it |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once, except Claude plan mode's own plan file under `~/.claude/plans/` and the Antigravity `/swarm` coordinator's `plan.json` | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold exempts only Claude Code's `~/.claude/plans/` files and Antigravity's coordinator `plan.json` |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
@@ -463,7 +463,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
-- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once. The one exemption is a real path under Claude's own `~/.claude/plans/` on Claude Code; the Antigravity coordinator `plan.json` path is unverified and not exempt.
+- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once. The only exemptions are a real path under Claude's own `~/.claude/plans/` on Claude Code, and on Antigravity exactly `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json` (`<app data dir>` = `ANTIGRAVITY_APP_DATA_DIR`, else `~/.gemini/antigravity`); every other file under the app data dir stays held once.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
@@ -572,8 +572,8 @@ Measured 2026-12-26 in a throwaway scratch consumer with synthetic data and a pa

<!-- prettier-ignore -->
 | Host | Result |
 | --- | --- |
 | Codex CLI 0.179.0 (`codex exec`, `spawn_agent` subagent) | The subagent's `PreToolUse` payload adds `agent_id` and `agent_type`; the parent's has neither. `session_id` is the parent's. `agent_id` and `transcript_path` stay the same across the subagent's calls; `turn_id` is a per-turn id, so it is not used as a key. Hold keys use `agent_id` |
-| Antigravity App 2.41.3 `/swarm` | Not probed: it needs a person in the app (steps in the build log). The coordinator `plan.json` path is unverified, so no Antigravity exemption exists |
-| Cursor | Not probed: the `cursor-agent` binary on the build machine is Grok Build 2.0.25, which is not Cursor IDE. Cursor's documented hooks name `subagent_id` only on `subagentStart`, so Cursor holds stay keyed on the conversation until a probe proves a discriminator |
+| Antigravity App 2.41.3 `/swarm` | The coordinator's `swarm_pane` skill creates and rewrites `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where `<app data dir>` is `ANTIGRAVITY_APP_DATA_DIR` with fallback `~/.gemini/antigravity` (verified on disk in five real conversations). GateGuard exempts exactly that path |
+| Cursor.app 3.36.4 (installed on the probing machine; the payloads report `cursor_version` as `"headless"` and name no version), owner-run on 2026-12-26 with a payload-logging `.cursor/hooks.json` (`preToolUse`, `beforeShellExecution`, `subagentStart`), a parent that ran `echo parent` and started one `Task` subagent that ran `ls` | Hooks fired (10 payloads). A stable subagent field exists: the subagent's own `preToolUse` and `beforeShellExecution` calls carry their own `conversation_id` and `session_id` (one value, the same on both calls), different from the parent's, so a subagent does not share its parent's `conversation_id`. They also carry `parent_agent_id` = the parent's id; the parent's own calls carry none. Only `subagentStart` carries `subagent_id` (the `Task` call's `tool_use_id`) and `parent_conversation_id`. The current Cursor hold key `payload.session_id \|\| payload.conversation_id` therefore already separates a subagent from its parent |
 
 ### ReadGuard
 
diff --git a/.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts b/.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts
index d8cc1f4be..985c02e92 100644
--- a/.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts
@@ -185,6 +185,26 @@ describe("installed Codex hook commands", () => {
     expect(decision(runCommand(command, cwd, catEnv))).not.toBe("deny");
   });
 
+  it("the parent's identical retry still runs", () => {
+    // The parent carries no `agent_id`: its `cat .env` is held once, its identical retry runs.
+    const command = commandFor("PreToolUse", "bkit-guardrails.cjs");
+    const cwd = path.join(consumer, "src");
+    const catEnv = {
+      session_id: newSession(),
+      hook_event_name: "PreToolUse",
+      tool_name: "Bash",
+      tool_input: { command: "cat .env" },
+    };
+    const decision = (r: ReturnType<typeof runCommand>) =>
+      (r.json as HookOutput | null)?.hookSpecificOutput?.permissionDecision;
+
+    const first = runCommand(command, cwd, catEnv);
+    expect(decision(first), first.stdout).toBe("deny");
+    const retry = runCommand(command, cwd, catEnv);
+    expect(retry.status).toBe(0);
+    expect(decision(retry), retry.stdout).not.toBe("deny");
+  });
+
   it("control: with the scripts missing at the git root every command prints nothing and exits 0", () => {
     const cwd = path.join(control, "src");
     const commands = Object.values(hooksJson.hooks)
diff --git a/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
index f073b5e47..2f9d34af3 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts
@@ -444,4 +444,31 @@ describe("gateguard hook — host plan file", () => {
     expect(held["permissionDecision"]).toBe("deny");
     expect(String(held["permissionDecisionReason"])).toContain("lies outside the repository");
   });
+
+  it("other out-of-repo edits are still held once", () => {
+    // A Claude write outside the repository and outside `~/.claude/plans/` is refused once;
+    // the identical retry runs.
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(GENERATED, "held-repo-")));
+    fs.writeFileSync(path.join(repo, "package.json"), JSON.stringify({ name: "held-scratch" }));
+    const env = { ...process.env };
+    for (const key of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) delete env[key];
+    expect(spawnSync("git", ["init", "-q"], { cwd: repo, env }).status).toBe(0);
+
+    const outside = path.join(
+      fs.realpathSync(fs.mkdtempSync(path.join(GENERATED, "held-outside-"))),
+      "notes.md",
+    );
+    const session = newSession();
+    const payload = editPayload(outside, session, { tool_name: "Write", cwd: repo });
+    const first = run(payload);
+    expect(first.status).toBe(0);
+    const firstHso = hookOutput(first);
+    expect(firstHso["permissionDecision"]).toBe("deny");
+    expect(String(firstHso["permissionDecisionReason"])).toContain("lies outside the repository");
+
+    const retry = run(payload);
+    expect(retry.status).toBe(0);
+    expect(hookOutput(retry)["permissionDecision"]).not.toBe("deny");
+    expect(retry.raw).not.toContain("lies outside the repository");
+  });
 });
diff --git a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
index fed2c0d27..0ee6217e5 100644
--- a/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts
@@ -1898,6 +1898,45 @@ it("each host exempts only its own plan file", async () => {
   });
 });
 
+it("Antigravity's swarm plan.json write is not held", async () => {
+  // The `/swarm` coordinator (App 2.41.3) writes
+  // `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where the app data
+  // dir is `ANTIGRAVITY_APP_DATA_DIR`. Only that file is exempt; the rest of the app data dir
+  // and every other host stay refused once.
+  await inEditTierRepo(async () => {
+    const appData = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "gg-parity-appdata-")));
+    const env = { ANTIGRAVITY_APP_DATA_DIR: appData };
+    const swarm = path.join(appData, "brain", "conv-1", ".system_generated", "swarm");
+    fs.mkdirSync(swarm, { recursive: true });
+    const plan = path.join(swarm, "plan.json");
+    fs.writeFileSync(plan, "{}\n");
+    const session = newSession();
+    const own = await run("antigravity", { file: plan, session, env });
+    expect(own.advisory, "antigravity swarm plan.json").not.toContain(
+      "lies outside the repository",
+    );
+
+    // Another file under the same folder, and one under brain/ elsewhere, is still held.
+    const sibling = path.join(swarm, "notes.json");
+    const elsewhere = path.join(appData, "brain", "conv-1", "other.json");
+    for (const file of [sibling, elsewhere]) {
+      fs.writeFileSync(file, "{}\n");
+      const held = await run("antigravity", { file, session: newSession(), env });
+      expect(held.blocked, file).toBe(true);
+      expect(held.advisory, file).toContain("lies outside the repository");
+    }
+
+    // No other host exempts it.
+    for (const host of HOSTS.filter((h) => h !== "antigravity")) {
+      const foreign = await run(host, { file: plan, session: newSession(), env });
+      expect(foreign.blocked, `${host}: Antigravity's plan path`).toBe(true);
+      expect(foreign.advisory, `${host}: Antigravity's plan path`).toContain(
+        "lies outside the repository",
+      );
+    }
+  });
+});
+
 it("a Codex subagent gets its own first-edit checklist", async () => {
   // Codex reports the parent's session_id inside a subagent, plus its own `agent_id`
   // (openai/codex codex-rs/hooks/schema/generated/pre-tool-use.command.input.schema.json).
diff --git a/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts b/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
index b88b64c08..c8834e216 100644
--- a/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts
@@ -556,6 +556,22 @@ describe("readguard parity — secret files and Codex subagents", () => {
     }
   });
 
+  it("a repeated .env.example read is still flagged on each host", async () => {
+    // Example files hold no secrets: only `.env` and key files are skipped, so the repeat
+    // detection of an example file stays.
+    for (const host of HOSTS) {
+      counter += 1;
+      const dir = path.join(WORK, `example-${counter}`);
+      fs.mkdirSync(dir);
+      const file = path.join(dir, ".env.example");
+      fs.writeFileSync(file, Array.from({ length: 100 }, (_, i) => `K${i}=`).join("\n") + "\n");
+      const session = newSession();
+      const call: Call = { session, read: { file, start: 1, end: 30 } };
+      expect(await run(host, call), `${host} .env.example first read`).toBe("");
+      expect(await run(host, call), `${host} .env.example second read`).toContain("lines 1-30");
+    }
+  });
+
   it("a Codex subagent's read log is separate from its parent's", async () => {
     // Codex reports the parent's session_id inside a subagent, plus its own `agent_id`
     // (openai/codex codex-rs/hooks/schema/generated/pre-tool-use.command.input.schema.json).
diff --git a/.bkit/core/hooks/gateguard-engine.js b/.bkit/core/hooks/gateguard-engine.js
index e2bee9710..ad0bfc028 100644
--- a/.bkit/core/hooks/gateguard-engine.js
+++ b/.bkit/core/hooks/gateguard-engine.js
@@ -493,11 +493,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
diff --git a/.bkit/core/hooks/guardrails-read.js b/.bkit/core/hooks/guardrails-read.js
index 52c69aeef..c92fd060e 100644
--- a/.bkit/core/hooks/guardrails-read.js
+++ b/.bkit/core/hooks/guardrails-read.js
@@ -1,7 +1,7 @@
 // --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
 // hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
 // opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
-// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// output shape. Needs `secretFileKind` from `shell-lex.js` above it, and
 // `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it, and uses
 // `dedupKey` from `gateguard-engine.js` when the bundle has it.
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 367bad68c..ddc85cdb0 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -323,7 +323,7 @@ This section is an overview only. The per-host encoding is in § Hooks and § Pe
 | Secret files | Read tool; shell reads on all five hosts | Read tool: deny a private-key file (Claude and OpenCode: `*.pem` / `*.p12` / `id_rsa`; Antigravity and Cursor: the key files of § Permissions / auto-approve, shell row), refuse `.env` / `.env.*` once. Read-tool `.env` exceptions: Grok Build reads it with no refusal (Cursor gaps above); ReadGuard never logs an `.env` or private-key read, so a guardrails refusal never blocks the retry on any host (Antigravity CLI 1.6.1 included). Shell read (`shellSecretRead` in `classifyShell`): refused once on Claude, Antigravity, Cursor (gaps above) and OpenCode, and the identical retry runs; on every host a command that prints or sends a private key's content is denied on every call (hard deny, `privateKeyContentRead`; `cat probe.pem` denied live on Codex 0.179.0); an `.env` read, and a command that names a key file through a program that does not read it (`git rm`, `git add`, `git commit -m`), are refused once on every host, Codex included, and the identical retry runs; `ls` / `stat` / `rm` / `mv` naming a key file pass | No `Bash(...)` or `permission.bash` globs on Claude or OpenCode (§ Permissions / auto-approve); parsed shell secret reads go through `bkit-guardrails` on all five hosts |
 | Network | `curl` / `wget`, fetch tool | refused once unless host in allowlist (§ Network allowlist); a call that carries a secret-named variable is a hard deny instead (Destructive commands row) | Refused once on every host (`fetch` in `classifyShell`) except Cursor (gaps above); the identical retry runs. OpenCode 2.6.5 resolves the repo allowlist from the project root, so a `webfetch` to an allowlisted host passes on the first call |
 | Shell-as-edit-channel | A known writer (`sed -i`, `tee`, `cp` / `mv`, `prettier --write`, … — § GateGuard), redirect into a source file; script runners stay silent; targets under the repo-root `tmp/` or in a system temp folder get nothing; any other path outside the repository keeps the advisory | Advisory: edit skips pre-edit gates | Claude, Codex and Antigravity; Antigravity holds the first call once with the advisory, and the identical retry runs. Not on Cursor (gaps above), and OpenCode 2.6.5 runs `sed -i` with no advisory |
-| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once, except Claude plan mode's own plan file under `~/.claude/plans/` | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold exempts only Claude Code's `~/.claude/plans/` files; the Antigravity App `/swarm` coordinator's `plan.json` path is not verified (no probe has recorded it), so on Antigravity the hold still applies to it |
+| GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it, and the edit tools still refuse its first write once, except Claude plan mode's own plan file under `~/.claude/plans/` and the Antigravity `/swarm` coordinator's `plan.json` | Investigation checklist; gate-config path → fix-code advisory; new file → reuse nudge; `docs/**.md` → density advisory | Advisory; `BKIT_GATEGUARD=deny` denies first touch once. Gaps: none on Grok Build (gaps above); OpenCode 2.6.5 derives the project root, so `tmp/` gets no checklist and a write outside the repo is held once; the outside-repo hold exempts only Claude Code's `~/.claude/plans/` files and Antigravity's coordinator `plan.json` |
 | ReadGuard | Repeat read of an unchanged range | Use-earlier-output note | Advisory; Antigravity delivers it by refusing the repeat read once (§ ReadGuard) |
 
 - **Fail-open at runtime, fail-closed unrendered:** a rendered hook that cannot read its payload allows the call, while unrendered guardrails templates in `.bkit/core/` check `typeof lexShell !== "function"` inside the managed block so direct execution or import fails closed instead of allowing commands. Cursor's `failClosed` on `bkit-guardrails.cjs` blocks when the hook process exits non-zero, once Cursor loads `.cursor/hooks.json`.
@@ -463,7 +463,7 @@ An advisory hook, on all five hosts (Claude, Codex, Antigravity, Cursor, OpenCod
 
 What it advises:
 
-- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once. The one exemption is a real path under Claude's own `~/.claude/plans/` on Claude Code; the Antigravity coordinator `plan.json` path is unverified and not exempt.
+- Only a file under the repo-root `tmp/` or in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) gets no checklist, from the edit tools or the shell. Any other path outside the repository keeps its checklist and shell-edit advisory, and the edit tools still refuse its first write once. The only exemptions are a real path under Claude's own `~/.claude/plans/` on Claude Code, and on Antigravity exactly `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json` (`<app data dir>` = `ANTIGRAVITY_APP_DATA_DIR`, else `~/.gemini/antigravity`); every other file under the app data dir stays held once.
 - First file touch per session → investigation checklist.
 - Gate-config paths (JS / TS: tsconfig/eslint/prettier/vitest/jest/vale/slop/lint-staged; Python: ruff.toml/.ruff.toml/.flake8/mypy.ini/.mypy.ini/pylintrc/.pylintrc/pytest.ini; Go: golangci; Rust: clippy.toml/.clippy.toml/rustfmt.toml/.rustfmt.toml; mixed-purpose manifests such as package.json, pyproject.toml, setup.cfg, tox.ini are not matched) → "fix code, don't weaken gate" advisory, except under a consumer's `.bkit/templates/`, which holds reference copies. In bkit's own repo (package name `@cbartens/bkit`), that folder is the template source and stays guarded.
 - New-file writes → reuse-over-duplicate nudge.
@@ -572,8 +572,8 @@ Measured 2026-12-26 in a throwaway scratch consumer with synthetic data and a pa

<!-- prettier-ignore -->
 | Host | Result |
 | --- | --- |
 | Codex CLI 0.179.0 (`codex exec`, `spawn_agent` subagent) | The subagent's `PreToolUse` payload adds `agent_id` and `agent_type`; the parent's has neither. `session_id` is the parent's. `agent_id` and `transcript_path` stay the same across the subagent's calls; `turn_id` is a per-turn id, so it is not used as a key. Hold keys use `agent_id` |
-| Antigravity App 2.41.3 `/swarm` | Not probed: it needs a person in the app (steps in the build log). The coordinator `plan.json` path is unverified, so no Antigravity exemption exists |
-| Cursor | Not probed: the `cursor-agent` binary on the build machine is Grok Build 2.0.25, which is not Cursor IDE. Cursor's documented hooks name `subagent_id` only on `subagentStart`, so Cursor holds stay keyed on the conversation until a probe proves a discriminator |
+| Antigravity App 2.41.3 `/swarm` | The coordinator's `swarm_pane` skill creates and rewrites `<app data dir>/brain/<conversation-id>/.system_generated/swarm/plan.json`, where `<app data dir>` is `ANTIGRAVITY_APP_DATA_DIR` with fallback `~/.gemini/antigravity` (verified on disk in five real conversations). GateGuard exempts exactly that path |
+| Cursor.app 3.36.4 (installed on the probing machine; the payloads report `cursor_version` as `"headless"` and name no version), owner-run on 2026-12-26 with a payload-logging `.cursor/hooks.json` (`preToolUse`, `beforeShellExecution`, `subagentStart`), a parent that ran `echo parent` and started one `Task` subagent that ran `ls` | Hooks fired (10 payloads). A stable subagent field exists: the subagent's own `preToolUse` and `beforeShellExecution` calls carry their own `conversation_id` and `session_id` (one value, the same on both calls), different from the parent's, so a subagent does not share its parent's `conversation_id`. They also carry `parent_agent_id` = the parent's id; the parent's own calls carry none. Only `subagentStart` carries `subagent_id` (the `Task` call's `tool_use_id`) and `parent_conversation_id`. The current Cursor hold key `payload.session_id \|\| payload.conversation_id` therefore already separates a subagent from its parent |
 
 ### ReadGuard
 
diff --git a/.bkit/version b/.bkit/version
index d396d2565..024dc31a0 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,21 +208,21 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "5f18e95edb30fbaeb20b0a35cc6ed392446668b8bdad7ed738a0848abeb24e26",
     ".bkit/jsonl.md": "08b002e29ee74d94dc07b8c295196c08ea14a43b4eae1bbed6d3bba49292b1fa",
-    ".bkit/providers.md": "aa24c63d220479a1cf83f428ee39410bc923bbcbf57afd105ea645ffd58b0c60",
+    ".bkit/providers.md": "48ca6bafbb30a636c741e63573d386c655ded0e1411f22a259e0b72313e72f80",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
     ".bkit/workflows.md": "570eadb9c1298117f3bcb6c69a119333dce05c82f759491185afd87aed7bbcc8",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
-    ".claude/hooks/bkit-gateguard.cjs": "ef490a0f13ddb4ed56d7082724f9e078db6527cc61e8d4786d90b1cd60c5bf7d",
-    ".claude/hooks/bkit-guardrails.cjs": "760d10ac6d589475a6101338979fb3745b9a1e7321fa91fed40dccc954718781",
+    ".claude/hooks/bkit-gateguard.cjs": "ae224113d570d9f022e5e5db0af0b033d5e2fc4426d848b45dc96b13ca04582c",
+    ".claude/hooks/bkit-guardrails.cjs": "f3905c0e7431177005baf373eab59535fad7088ef904306b9ecae2d80afb1f9e",
     ".claude/hooks/bkit-preflight.sh": "94c34636ab580f0c06f771e4f1cf74b2b11c34ba45bd4cbb84a6176cdb542ff2",
-    ".codex/hooks/bkit-gateguard.cjs": "e4ce8aeed290666251fe82b22b3d2b983dcd5b69a22a5ec06ee388a1374a389c",
-    ".codex/hooks/bkit-guardrails.cjs": "85f40559830ade2dc16eaf6327aae87710a062eaf2d76f51e3f05e971c1e8091",
-    ".cursor/hooks/bkit-gateguard.cjs": "d1cf21a7f81624ef6c82c9600d7b57fdf326268ce2c9b069bca48905dd95600c",
-    ".cursor/hooks/bkit-guardrails.cjs": "4054e7cc71f738229440e482a2bc53184cf37b020d1aefaa03db29b592b3aeb9",
+    ".codex/hooks/bkit-gateguard.cjs": "d9e200601216de12dad5e4a051ffab2b64b8c64058170d293fc392944176ab62",
+    ".codex/hooks/bkit-guardrails.cjs": "a2c018348373967f3fdffcd30db7ae7729f223aaa4307b9516b8f348920444b5",
+    ".cursor/hooks/bkit-gateguard.cjs": "00139284645838d3843c9832189577df7825d30729170c3ec37aa8298be02181",
+    ".cursor/hooks/bkit-guardrails.cjs": "c176020a2e80e710139591fd1465ce0c43037b63be5af49ba5182b777dfd3b7e",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
-    ".opencode/plugin/bkit-gateguard.js": "9c43a0cf553ec924bf816a196419f4e5ad3bf5c912b43c41f4358fccd19b1ab9",
+    ".opencode/plugin/bkit-gateguard.js": "297db0f8b4963a072112958368b70eb17f09ba31d6a9a294fb028a3899fbff6f",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
     "GEMINI.md": "8c0678246ecf16fb247790fd00bac67d3ff2084666c9b9637b7898d334f73cd4",
     ".claude/hooks/bkit-readguard.cjs": "98dc69990d6f49fd9bfff1a3ecb715a4a0804a4735c84d817382fbb7794f1e4d",
@@ -260,7 +260,7 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "b3d19199380537bae5440de2bdce06b81d71c58a9e8b9d9c979d386377c07d8b",
     ".opencode/agents/bkit-build-plan-tasks.md": "d011f3d383687bc08d875b4c45cceb096af3301748342960bc7d40ea83cecb28",
     ".codex/agents/bkit-build-plan-tasks.toml": "314a1dcfc520cb00f2b751f46afc58054f95f40baad6b379f339986d08bc5572",
-    ".opencode/plugin/bkit-guardrails.js": "76ee8607568b4835f50b73cba77c51124ebb54c9c74d00f944e587933e3d4f22",
+    ".opencode/plugin/bkit-guardrails.js": "f67e3dda0e58d45ff8ba31a0c2bf88d18cb8c7aa0eda7042233d634d43dd131b",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134"
   },
   "claudeAllowDerived": [
diff --git a/.claude/hooks/bkit-gateguard.cjs b/.claude/hooks/bkit-gateguard.cjs
index 37cc5bf55..c444210cd 100644
--- a/.claude/hooks/bkit-gateguard.cjs
+++ b/.claude/hooks/bkit-gateguard.cjs
@@ -643,11 +643,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index 2a4194575..35b7ce867 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -636,11 +636,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -4575,7 +4587,7 @@ function classifyShell(c, host, ctx) {
 // --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
 // hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
 // opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
-// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// output shape. Needs `secretFileKind` from `shell-lex.js` above it, and
 // `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it, and uses
 // `dedupKey` from `gateguard-engine.js` when the bundle has it.
 
diff --git a/.codex/hooks/bkit-gateguard.cjs b/.codex/hooks/bkit-gateguard.cjs
index 5a52ea226..5650bed1f 100644
--- a/.codex/hooks/bkit-gateguard.cjs
+++ b/.codex/hooks/bkit-gateguard.cjs
@@ -657,11 +657,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index 844073b90..42e908969 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -634,11 +634,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
diff --git a/.cursor/hooks/bkit-gateguard.cjs b/.cursor/hooks/bkit-gateguard.cjs
index 9d3135ce7..8daa05185 100644
--- a/.cursor/hooks/bkit-gateguard.cjs
+++ b/.cursor/hooks/bkit-gateguard.cjs
@@ -645,11 +645,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index 8ea3c161a..80761f771 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -624,11 +624,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -4563,7 +4575,7 @@ function classifyShell(c, host, ctx) {
 // --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
 // hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
 // opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
-// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// output shape. Needs `secretFileKind` from `shell-lex.js` above it, and
 // `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it, and uses
 // `dedupKey` from `gateguard-engine.js` when the bundle has it.
 
diff --git a/.opencode/plugin/bkit-gateguard.js b/.opencode/plugin/bkit-gateguard.js
index 5e34bebe5..d17637dbc 100644
--- a/.opencode/plugin/bkit-gateguard.js
+++ b/.opencode/plugin/bkit-gateguard.js
@@ -667,11 +667,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 433f27df3..dd45d2444 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -642,11 +642,23 @@ function isScratchPath(filePath, cwd) {
   });
 }
 
+// True when `abs` (a real path) is the Antigravity `/swarm` coordinator's plan file:
+// `<app data dir>/brain/<one path segment>/.system_generated/swarm/plan.json`, where the app data
+// dir is `ANTIGRAVITY_APP_DATA_DIR` or `~/.gemini/antigravity`.
+function isAntigravityPlanFile(abs) {
+  const dir =
+    process.env.ANTIGRAVITY_APP_DATA_DIR || path.join(os.homedir(), ".gemini", "antigravity");
+  const rel = path.relative(path.join(editRealPath(dir), "brain"), abs).replace(/\\/g, "/");
+  return /^[^/]+\/\.system_generated\/swarm\/plan\.json$/.test(rel) && rel.split("/")[0] !== "..";
+}
+
 // True when `abs` (a real path) is the host's own plan file: a path under `~/.claude/plans/` on
-// Claude. No other host has a verified plan path. The Claude and Cursor hooks share one edit
-// driver that labels both "claude" unless the hook's folder is `.cursor`, so a hook installed
-// under `.cursor/` or named `cursor.*` is never treated as Claude.
+// Claude, or the swarm `plan.json` on Antigravity. No other host has a verified plan path. The
+// Claude and Cursor hooks share one edit driver that labels both "claude" unless the hook's
+// folder is `.cursor`, so a hook installed under `.cursor/` or named `cursor.*` is never treated
+// as Claude.
 function isHostPlanFile(abs, host) {
+  if (host === "antigravity") return isAntigravityPlanFile(abs);
   if (
     host !== "claude" ||
     /(?:[\\/]\.cursor[\\/]|[\\/]cursor\.[^\\/]*$)/.test(process.argv[1] || "")
@@ -4581,7 +4593,7 @@ function classifyShell(c, host, ctx) {
 // --- Secret-file read tier: shared by the Claude Code, Cursor and Google Antigravity guardrails
 // hooks (bkit renders it from one source). Claude's settings.json `Read(...)` rows and
 // opencode's `permission.read` map list fewer key names; each host maps a verdict to its own
-// output shape. Needs `secretFileKind` from `guardrails-tiers.js` above it, and
+// output shape. Needs `secretFileKind` from `shell-lex.js` above it, and
 // `withGuardContext`, `holdOrRetry` and `ADVICE_HOST_LABELS` from the parts around it, and uses
 // `dedupKey` from `gateguard-engine.js` when the bundle has it.
 
