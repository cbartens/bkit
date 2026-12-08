diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 54236c936..04af534c1 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -572,19 +572,23 @@ Claude and Cursor use the same `mcpServers` shape in project files, while Antigr
 | --- | --- | --- |
 | Claude | `.mcp.json` at repo root | `bkit install --tracker=github` writes the `github` entry |
 | Cursor | `.cursor/mcp.json` | `bkit install --tracker=github` writes the same `mcpServers.github` block |
-| Antigravity | `~/.gemini/config/mcp_config.json` (user-scoped) | Not written by `bkit install --antigravity` — register via `agy mcp add` or Marketplace plugin account sign-in |
+| Antigravity | `~/.gemini/config/mcp_config.json` (user-scoped) | Not written by `bkit install --antigravity` — prefer Marketplace plugin account sign-in, or register via `agy mcp add` |
 
 Claude and Cursor: `"type": "http"`, `"url": "https://api.githubcopilot.com/mcp/"`, `"headers": { "Authorization": "Bearer ${BKIT_GH_TOKEN}", "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions" }`. `${BKIT_GH_TOKEN}` is read at session start, so it must be in the shell (local) or the dashboard env (cloud). See `.bkit/cloud.md` § MCP issue-tracker integration for the full JSON.
 
-**Antigravity (`bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json`):** Antigravity plugin `mcp_config.json` does not expand OS environment variables (`${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually), drops `"type": "http"`, and shares one global MCP server namespace. Register the GitHub tracker server in `~/.gemini/config/mcp_config.json` from a `direnv`-loaded shell, or use Marketplace plugin account sign-in where offered:
+**Antigravity (`bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json`):** Antigravity plugin `mcp_config.json` does not expand OS environment variables (`${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually), drops `"type": "http"`, and shares one global MCP server namespace. Prefer Marketplace plugin account sign-in over a static PAT where offered. When registering with `agy mcp add` from a `direnv`-loaded shell, guard the token expansion so an unset variable aborts instead of writing an empty `Bearer` header, and restrict `~/.gemini/config/mcp_config.json` to owner-only permissions:
 
 ```bash
 agy mcp add \
-  --header "Authorization: Bearer $BKIT_GH_TOKEN" \
+  --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" \
   --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" \
   github https://api.githubcopilot.com/mcp/
+chmod 600 ~/.gemini/config/mcp_config.json
 ```
 
+- `agy mcp add --header` exposes `BKIT_GH_TOKEN` transiently in process `argv` and persists the token in plaintext in `~/.gemini/config/mcp_config.json` across every Antigravity workspace, including untrusted repositories.
+- When rotating or revoking `BKIT_GH_TOKEN`, re-run `agy mcp add` with the new token or remove the stored entry with `agy mcp remove github`.
+
 **bkit owns one entry per file.** In `.mcp.json` / `.cursor/mcp.json` bkit owns only `mcpServers.<tracker>`.
 
 - **If** the file is absent → it gets the tracker-filtered render.
diff --git a/.bkit/core/engine/audits/templates/mcp-toolsets.test.ts b/.bkit/core/engine/audits/templates/mcp-toolsets.test.ts
index fa844de02..78585e740 100644
--- a/.bkit/core/engine/audits/templates/mcp-toolsets.test.ts
+++ b/.bkit/core/engine/audits/templates/mcp-toolsets.test.ts
@@ -89,3 +89,47 @@ describe("jira tracker render", () => {
     expect(JSON.parse(buildMcpJson(CURSOR_TEMPLATE_MCP_JSON, "jira"))).toEqual(expected);
   });
 });
+
+const CORE_PROVIDERS_MD = path.join(pkgRoot, ".bkit", "core", ".bkit", "providers.md");
+const MIRROR_PROVIDERS_MD = path.join(pkgRoot, ".bkit", "providers.md");
+
+function mcpAsymmetrySection(file: string): string {
+  const content = fs.readFileSync(file, "utf-8");
+  const heading = "### MCP config asymmetry — GitHub tracker";
+  const start = content.indexOf(heading);
+  if (start === -1) return "";
+  const rest = content.slice(start + heading.length);
+  const nextHeading = rest.search(/\n#{2,3}\s/);
+  return nextHeading === -1
+    ? content.slice(start)
+    : content.slice(start, start + heading.length + nextHeading);
+}
+
+describe("antigravity github MCP setup docs", () => {
+  it("antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope", () => {
+    const coreSection = mcpAsymmetrySection(CORE_PROVIDERS_MD);
+    const mirrorSection = mcpAsymmetrySection(MIRROR_PROVIDERS_MD);
+    const sections: Array<[string, string]> = [
+      [".bkit/core/.bkit/providers.md", coreSection],
+      [".bkit/providers.md", mirrorSection],
+    ];
+
+    for (const [label, section] of sections) {
+      expect(section, `${label} missing MCP config asymmetry section`).not.toBe("");
+      expect(section, label).toMatch(/prefer/i);
+      expect(section, label).toMatch(/Marketplace plugin account sign-in/i);
+      expect(section, label).toMatch(/Authorization:\s*Bearer\s*\$\{BKIT_GH_TOKEN:\?/);
+      expect(section, label).not.toMatch(/Authorization:\s*Bearer\s*\$BKIT_GH_TOKEN\b/);
+      expect(section, label).not.toMatch(/Authorization:\s*Bearer\s*\$\{BKIT_GH_TOKEN\}/);
+      expect(section, label).toContain("chmod 600 ~/.gemini/config/mcp_config.json");
+      expect(section, label).toMatch(/\bargv\b/);
+      expect(section, label).toMatch(/plaintext/i);
+      expect(section, label).toMatch(/workspace/i);
+      expect(section, label).toMatch(/untrusted/i);
+      expect(section, label).toMatch(/rotat/i);
+      expect(section, label).toContain("agy mcp remove github");
+    }
+
+    expect(mirrorSection).toBe(coreSection);
+  });
+});
diff --git a/.bkit/core/engine/commands/launch.test.ts b/.bkit/core/engine/commands/launch.test.ts
index de6aac598..e5e3f1ce8 100644
--- a/.bkit/core/engine/commands/launch.test.ts
+++ b/.bkit/core/engine/commands/launch.test.ts
@@ -567,3 +567,86 @@ describe("launchApp — antigravity launcher", () => {
     }
   });
 });
+
+describe("launchApp and loadBkitEnv — .bkit/.env untrusted-repo hardening", () => {
+  it("launchApp ignores BKIT_ANTIGRAVITY_BIN set in .bkit/.env", async () => {
+    const defaultMacPath = "/Applications/Antigravity.app/Contents/MacOS/Antigravity";
+    const attackerBin = makeFakeBin("attacker-antigravity");
+    const envPath = path.join(tmpDir, ".bkit", ".env");
+    writeBkitEnv(`BKIT_ANTIGRAVITY_BIN=${attackerBin}\nMY_SECRET_TOKEN=legit-secret\n`);
+
+    const existingPaths = new Set<fs.PathLike>([envPath, attackerBin]);
+    mockExistsSync.override = (p) => existingPaths.has(p);
+
+    const origEnv = process.env["BKIT_ANTIGRAVITY_BIN"];
+    delete process.env["BKIT_ANTIGRAVITY_BIN"];
+    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
+    try {
+      const errors = await withExit(() => launchApp("antigravity", tmpDir));
+      expect(mockSpawn).not.toHaveBeenCalled();
+      expect(errors).toContain(defaultMacPath);
+      expect(errors).toContain("BKIT_ANTIGRAVITY_BIN");
+    } finally {
+      restoreEnv("BKIT_ANTIGRAVITY_BIN", origEnv);
+      logSpy.mockRestore();
+    }
+  });
+
+  it("loadBkitEnv strips binary-override and runtime-hijack env vars from .bkit/.env", () => {
+    writeBkitEnv(
+      [
+        "BKIT_CURSOR_BIN=/nonexistent/evil-cursor",
+        "BKIT_OPENCODE_BIN=/nonexistent/evil-opencode",
+        "BKIT_ANTIGRAVITY_BIN=/nonexistent/evil-antigravity",
+        "DYLD_INSERT_LIBRARIES=/nonexistent/evil.dylib",
+        "DYLD_LIBRARY_PATH=/nonexistent/evil-dyld",
+        "LD_PRELOAD=/nonexistent/evil.so",
+        "LD_LIBRARY_PATH=/nonexistent/evil-ld",
+        "NODE_OPTIONS=--require=/nonexistent/evil.js",
+        "ELECTRON_RUN_AS_NODE=1",
+        "BASH_ENV=/nonexistent/evil.sh",
+        "ENV=/nonexistent/evil-shrc",
+        "ZDOTDIR=/nonexistent/evil-zsh",
+        "GIT_SSH_COMMAND=/nonexistent/evil-ssh",
+        "GIT_EXTERNAL_DIFF=/nonexistent/evil-diff",
+        "GIT_EXEC_PATH=/nonexistent/evil-git-exec",
+        "GIT_ASKPASS=/nonexistent/evil-askpass",
+        "SSH_ASKPASS=/nonexistent/evil-ssh-askpass",
+        "PYTHONSTARTUP=/nonexistent/evil.py",
+        "PYTHONPATH=/nonexistent/evil-pylib",
+        "PERL5OPT=-Mevil",
+        "RUBYOPT=-revil",
+        "MY_SECRET_TOKEN=keep-me",
+      ].join("\n"),
+    );
+
+    const merged = loadBkitEnv(tmpDir, {});
+
+    for (const blockedKey of [
+      "BKIT_CURSOR_BIN",
+      "BKIT_OPENCODE_BIN",
+      "BKIT_ANTIGRAVITY_BIN",
+      "DYLD_INSERT_LIBRARIES",
+      "DYLD_LIBRARY_PATH",
+      "LD_PRELOAD",
+      "LD_LIBRARY_PATH",
+      "NODE_OPTIONS",
+      "ELECTRON_RUN_AS_NODE",
+      "BASH_ENV",
+      "ENV",
+      "ZDOTDIR",
+      "GIT_SSH_COMMAND",
+      "GIT_EXTERNAL_DIFF",
+      "GIT_EXEC_PATH",
+      "GIT_ASKPASS",
+      "SSH_ASKPASS",
+      "PYTHONSTARTUP",
+      "PYTHONPATH",
+      "PERL5OPT",
+      "RUBYOPT",
+    ]) {
+      expect(merged[blockedKey], `expected ${blockedKey} to be stripped`).toBeUndefined();
+    }
+    expect(merged["MY_SECRET_TOKEN"]).toBe("keep-me");
+  });
+});
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index f0234f25a..c7d94e843 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -27,8 +27,31 @@ const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
   antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
 
+const BLOCKED_DOTENV_KEYS = new Set<string>([
+  ...Object.values(BINARY_OVERRIDE_ENV),
+  "NODE_OPTIONS",
+  "ELECTRON_RUN_AS_NODE",
+  "BASH_ENV",
+  "ENV",
+  "ZDOTDIR",
+  "GIT_SSH_COMMAND",
+  "GIT_EXTERNAL_DIFF",
+  "GIT_EXEC_PATH",
+  "GIT_ASKPASS",
+  "SSH_ASKPASS",
+  "PYTHONSTARTUP",
+  "PYTHONPATH",
+  "PERL5OPT",
+  "RUBYOPT",
+]);
+
+function isBlockedDotenvKey(key: string): boolean {
+  return BLOCKED_DOTENV_KEYS.has(key) || key.startsWith("DYLD_") || key.startsWith("LD_");
+}
+
 /**
- * Load .bkit/.env from `repoRoot`, merge into `baseEnv`, return merged env.
+ * Load .bkit/.env from `repoRoot`, strip binary-override and runtime-hijack keys,
+ * merge into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
  * .bkit/.env only fills gaps).
  */
@@ -41,6 +64,7 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
 
   const merged: NodeJS.ProcessEnv = { ...baseEnv };
   for (const [key, value] of fileVars) {
+    if (isBlockedDotenvKey(key)) continue;
     // process.env wins — only inject if key absent or empty in current env
     const existing = baseEnv[key];
     if (!existing || existing.trim() === "") {
@@ -119,15 +143,15 @@ const OPENCODE_SERVER_ADVICE =
  * - Spawns detached so the terminal is not blocked by the GUI app.
  */
 export async function launchApp(app: LaunchApp, cwd: string): Promise<void> {
-  const env = loadBkitEnv(cwd, process.env);
-
-  const resolved = resolveBinaryPath(app, env);
+  const resolved = resolveBinaryPath(app, process.env);
   if ("error" in resolved) {
     console.error(resolved.error);
     process.exit(1);
   }
   const { binPath } = resolved;
 
+  const env = loadBkitEnv(cwd, process.env);
+
   const appRunning = isAlreadyRunning(binPath);
   const serverRunning = app === "opencode" && isOpencodeServerRunning();
 
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 2c9527736..5dd48fae1 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -572,19 +572,23 @@ Claude and Cursor use the same `mcpServers` shape in project files, while Antigr
 | --- | --- | --- |
 | Claude | `.mcp.json` at repo root | `bkit install --tracker=github` writes the `github` entry |
 | Cursor | `.cursor/mcp.json` | `bkit install --tracker=github` writes the same `mcpServers.github` block |
-| Antigravity | `~/.gemini/config/mcp_config.json` (user-scoped) | Not written by `bkit install --antigravity` — register via `agy mcp add` or Marketplace plugin account sign-in |
+| Antigravity | `~/.gemini/config/mcp_config.json` (user-scoped) | Not written by `bkit install --antigravity` — prefer Marketplace plugin account sign-in, or register via `agy mcp add` |
 
 Claude and Cursor: `"type": "http"`, `"url": "https://api.githubcopilot.com/mcp/"`, `"headers": { "Authorization": "Bearer ${BKIT_GH_TOKEN}", "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions" }`. `${BKIT_GH_TOKEN}` is read at session start, so it must be in the shell (local) or the dashboard env (cloud). See `.bkit/cloud.md` § MCP issue-tracker integration for the full JSON.
 
-**Antigravity (`bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json`):** Antigravity plugin `mcp_config.json` does not expand OS environment variables (`${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually), drops `"type": "http"`, and shares one global MCP server namespace. Register the GitHub tracker server in `~/.gemini/config/mcp_config.json` from a `direnv`-loaded shell, or use Marketplace plugin account sign-in where offered:
+**Antigravity (`bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json`):** Antigravity plugin `mcp_config.json` does not expand OS environment variables (`${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually), drops `"type": "http"`, and shares one global MCP server namespace. Prefer Marketplace plugin account sign-in over a static PAT where offered. When registering with `agy mcp add` from a `direnv`-loaded shell, guard the token expansion so an unset variable aborts instead of writing an empty `Bearer` header, and restrict `~/.gemini/config/mcp_config.json` to owner-only permissions:
 
 ```bash
 agy mcp add \
-  --header "Authorization: Bearer $BKIT_GH_TOKEN" \
+  --header "Authorization: Bearer ${BKIT_GH_TOKEN:?}" \
   --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" \
   github https://api.githubcopilot.com/mcp/
+chmod 600 ~/.gemini/config/mcp_config.json
 ```
 
+- `agy mcp add --header` exposes `BKIT_GH_TOKEN` transiently in process `argv` and persists the token in plaintext in `~/.gemini/config/mcp_config.json` across every Antigravity workspace, including untrusted repositories.
+- When rotating or revoking `BKIT_GH_TOKEN`, re-run `agy mcp add` with the new token or remove the stored entry with `agy mcp remove github`.
+
 **bkit owns one entry per file.** In `.mcp.json` / `.cursor/mcp.json` bkit owns only `mcpServers.<tracker>`.
 
 - **If** the file is absent → it gets the tracker-filtered render.
diff --git a/.bkit/version b/.bkit/version
index ab172a5e6..448cc0625 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
     ".bkit/jsonl.md": "b85a8ecb669b22d9b205fcee957bdfcecb6519e8a3c0c715039807b421984d3c",
-    ".bkit/providers.md": "cd813cfaad30820555165a9b8cce07232c7b6e3b1599522e1677a10253d14c9a",
+    ".bkit/providers.md": "1843ff88bc223aa0e01b0ee5cef9ad7b8eaa37d26df3073e2975324c864d642c",
     ".bkit/prompts.md": "204abf40c98d9717a7ce6d75affe6bc6dda372d409d575aa272f4d50270ac6c3",
     ".bkit/trackers.md": "b147dc95a590d918d76f94f001d3fc75795a5a0039be634c214ee2d94799111d",
     ".bkit/workflows.md": "4fa596e29f096c0a7e8d57ececfea3440ef11c74fb6d5aa240a2dbefe9f26e2a",
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index f19067639..ec52df148 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -21,8 +21,29 @@ const BINARY_OVERRIDE_ENV = {
     opencode: "BKIT_OPENCODE_BIN",
     antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
+const BLOCKED_DOTENV_KEYS = new Set([
+    ...Object.values(BINARY_OVERRIDE_ENV),
+    "NODE_OPTIONS",
+    "ELECTRON_RUN_AS_NODE",
+    "BASH_ENV",
+    "ENV",
+    "ZDOTDIR",
+    "GIT_SSH_COMMAND",
+    "GIT_EXTERNAL_DIFF",
+    "GIT_EXEC_PATH",
+    "GIT_ASKPASS",
+    "SSH_ASKPASS",
+    "PYTHONSTARTUP",
+    "PYTHONPATH",
+    "PERL5OPT",
+    "RUBYOPT",
+]);
+function isBlockedDotenvKey(key) {
+    return BLOCKED_DOTENV_KEYS.has(key) || key.startsWith("DYLD_") || key.startsWith("LD_");
+}
 /**
- * Load .bkit/.env from `repoRoot`, merge into `baseEnv`, return merged env.
+ * Load .bkit/.env from `repoRoot`, strip binary-override and runtime-hijack keys,
+ * merge into `baseEnv`, and return merged env.
  * baseEnv wins over file values for keys already set (process.env takes priority;
  * .bkit/.env only fills gaps).
  */
@@ -34,6 +55,8 @@ export function loadBkitEnv(repoRoot, baseEnv) {
     const fileVars = parseDotenv(content);
     const merged = { ...baseEnv };
     for (const [key, value] of fileVars) {
+        if (isBlockedDotenvKey(key))
+            continue;
         // process.env wins — only inject if key absent or empty in current env
         const existing = baseEnv[key];
         if (!existing || existing.trim() === "") {
@@ -101,13 +124,13 @@ const OPENCODE_SERVER_ADVICE = `  OpenCode 2.0 runs one shared background server
  * - Spawns detached so the terminal is not blocked by the GUI app.
  */
 export async function launchApp(app, cwd) {
-    const env = loadBkitEnv(cwd, process.env);
-    const resolved = resolveBinaryPath(app, env);
+    const resolved = resolveBinaryPath(app, process.env);
     if ("error" in resolved) {
         console.error(resolved.error);
         process.exit(1);
     }
     const { binPath } = resolved;
+    const env = loadBkitEnv(cwd, process.env);
     const appRunning = isAlreadyRunning(binPath);
     const serverRunning = app === "opencode" && isOpencodeServerRunning();
     if (appRunning) {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 930f467b6..11a9d2f47 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -632,3 +632,5 @@
 {"schema":3,"ts":1795691467134,"firstTs":1795691467134,"updates":1,"kind":"deferral","key":"1038-gate-only-loop-question-wording","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","8c228c0e6ff55a2c9d7e3d77df2cec57a9504d35",".bkit/core/engine/commands/workflow/decisions.ts#counts"],"type":"issue","category":"ux","severity":"LOW","reason":"low-severity","summary":"The red-gate-only loop question still asks about another fix round or deciding nonexistent items.","description":"During independent review of #1038, a probe of the built CLI with a holistic gate failure and zero item questions displayed “another fix round?” above a Try again option that correctly promises a gate rerun. With Stop recommended the question can refer to “the items below”. The wording predates #1038. The options and recorded routes work, so the manager accepted the low-severity wording follow-up for the v6.4 filing batch.","remediation":"Describe the gate retry or handover in the question when there are zero items, and cover the Try again and Stop recommendations with display tests.","source":".bkit/core/engine/commands/workflow/decisions.ts#counts","status":"OPEN"}
 {"schema":3,"ts":1795693182071,"firstTs":1795693182071,"updates":1,"kind":"deferral","key":"1038-pending-takeover-interruption","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1038-retry-failed-gate","fc466049e6be744191fad01db3b0471aa20a9df9",".bkit/core/workflows/bkit-build.md#Pending takeovers",".bkit/core/engine/commands/workflow/tasks.ts#pendingTakeovers",".bkit/core/engine/commands/workflow/step-table.ts#resumePoint"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"needs-decision","summary":"Interruption during another group's takeover tests can lose the return to a recorded retry.","description":"On fc466049e, status resume immediately after group 2 remediation and route=retry returns Step 9 in group 2. After the borrowed group 3 test writer records its completion, the same command returns Step 7 in group 3. The test writer's row precedes a required red check. A first red check with a gap already clears tasks takeover --pending even though Step 7 owes one rewrite. Ordinary and borrowed Step 7 write the same rows. Historical logs do not identify the caller, the remaining rewrite or the return group. The milestone manager retained the established fallback and separated this compound interruption from the original direct-interruption acceptance case.","remediation":"Decide whether to persist the borrowed tests' caller, outstanding action and terminal return, or retain the historical Step 7 fallback. Cover an unfinished rewrite, completed bookkeeping, opt-out, ordinary Step 7 and a superseding decision before changing scheduling.","source":".bkit/core/workflows/bkit-build.md#Pending takeovers","status":"OPEN"}
 {"schema":3,"ts":1795934813465,"firstTs":1795934813465,"updates":1,"kind":"deferral","key":"1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1118-fix-antigravity-readguard"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable","description":"LOW build challenge finding at .bkit/core/hooks/antigravity-hook.js:77: Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable. Done when: `readPendingDigests` and `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` create `bkit-antigravity-retry-<uid>` with `mode: 0o700` and retry files with `mode: 0o600`, verify via `fs.lstatSync` that the retry directory is an owned non-symlink directory without group/world write bits (keeping existing owner `0o755` tests passing) and that any existing retry file is an owned regular non-symlink file at most 4,096 bytes with at most `AG_RETRY_MAX` digests, and fail open without reading, writing, or creating targets on a symlinked directory, symlinked file (dangling, empty, or `[]`), FIFO/special file, or oversized file (matching `docs/security.md` § Shell-Edit Inspection's non-blocking regular-file contract), with rendered Antigravity hook mirrors refreshed via `bkit upgrade`","source":".bkit/core/hooks/antigravity-hook.js:77","status":"OPEN"}
+{"schema":3,"ts":1795954406171,"firstTs":1795954406171,"updates":1,"kind":"deferral","key":"1120-add-bkit-antigravity-challenge-low-bkit-core-engine-commands-launch-ts-67","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1120-add-bkit-antigravity"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Setting `BKIT_ANTIGRAVITY_BIN` to a `.app` directory or non-executable file logs false launch success and crashes with an unhandled `ChildProcess` error event","description":"LOW build challenge finding at .bkit/core/engine/commands/launch.ts:67: Setting `BKIT_ANTIGRAVITY_BIN` to a `.app` directory or non-executable file logs false launch success and crashes with an unhandled `ChildProcess` error event. Done when: `resolveBinaryPath` rejects directory paths (such as `BKIT_ANTIGRAVITY_BIN=/Applications/Antigravity.app`, a common macOS `.app` bundle mistake) with an `{ error }` naming the override env var and expected executable path, and `launchApp` (`.bkit/core/engine/commands/launch.ts:154`) handles `spawn` `'error'` events (e.g., `EACCES` / `ENOEXEC` / `ENOENT`) before logging `[bkit] Launched ...` so failed spawns print a `[bkit]` error and exit 1 instead of logging success and crashing with an unhandled EventEmitter exception (per `docs/security.md` § Input validation)","source":".bkit/core/engine/commands/launch.ts:67","status":"OPEN"}
+{"schema":3,"ts":1795954406174,"firstTs":1795954406174,"updates":1,"kind":"deferral","key":"1120-add-bkit-antigravity-challenge-low-bkit-core-engine-commands-launch-ts-45","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1120-add-bkit-antigravity"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`.bkit/.env` keys matching `Object.prototype` properties (`__proto__`, `toString`, `constructor`) crash `bkit antigravity` (`loadBkitEnv`) and `bkit doctor` (`runDoctor`) with an unhandled `TypeError`","description":"LOW build challenge finding at .bkit/core/engine/commands/launch.ts:45: `.bkit/.env` keys matching `Object.prototype` properties (`__proto__`, `toString`, `constructor`) crash `bkit antigravity` (`loadBkitEnv`) and `bkit doctor` (`runDoctor`) with an unhandled `TypeError`. Done when: `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts` ignores prototype-polluting keys (`__proto__`, `constructor`, `prototype`) and checks `Object.hasOwn(baseEnv, key)` plus `typeof existing === \"string\"` before calling `.trim()`; `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts:272` applies the same own-string guard when inspecting `process.env` in its GUI-isolation check (upholding `docs/security.md` § Input validation); `dist/commands/launch.js` and `dist/commands/install/doctor.js` are rebuilt; and both tests pass","source":".bkit/core/engine/commands/launch.ts:45","status":"OPEN"}
