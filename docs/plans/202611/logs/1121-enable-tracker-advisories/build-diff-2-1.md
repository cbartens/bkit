diff --git a/.bkit/core/engine/checks/after/github.test.ts b/.bkit/core/engine/checks/after/github.test.ts
index 715e32b4a..7ed3c01a8 100644
--- a/.bkit/core/engine/checks/after/github.test.ts
+++ b/.bkit/core/engine/checks/after/github.test.ts
@@ -781,4 +781,71 @@ describe("installed-host gating for Antigravity, Codex, and OpenCode", () => {
     fs.mkdirSync(path.join(tmpDir, ".opencode", "agents"), { recursive: true });
     expect(buildGithubProjectAdvisory(tmpDir)?.id).toBe("github-project-board-sync-unconfigured");
   });
+
+  it("buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json", () => {
+    const validBoardPkg = {
+      name: "x",
+      bkit: {
+        tracker: {
+          default: "github",
+          github: { project: "https://github.com/orgs/acme/projects/7" },
+        },
+      },
+    };
+    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify(validBoardPkg));
+
+    for (const hostAgentsDir of [
+      path.join(".agents", "plugins", "bkit", "agents"),
+      path.join(".codex", "agents"),
+      path.join(".opencode", "agents"),
+      path.join(".cursor", "agents"),
+    ]) {
+      const topDir = hostAgentsDir.split(path.sep)[0]!;
+      fs.mkdirSync(path.join(tmpDir, hostAgentsDir), { recursive: true });
+      expect(buildGithubProjectAdvisory(tmpDir), hostAgentsDir).toBeNull();
+      fs.rmSync(path.join(tmpDir, topDir), { recursive: true, force: true });
+    }
+
+    // Antigravity-only still fires when bkit.tracker.github.project is absent or invalid without .mcp.json.
+    fs.mkdirSync(path.join(tmpDir, ".agents", "plugins", "bkit", "agents"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "x", bkit: { tracker: { default: "github" } } }),
+    );
+    const absentRes = buildGithubProjectAdvisory(tmpDir);
+    expect(absentRes?.id).toBe("github-project-board-sync-unconfigured");
+    expect(absentRes?.detect).toContain("`bkit.tracker.github.project` is empty or absent");
+
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({
+        name: "x",
+        bkit: {
+          tracker: { default: "github", github: { project: "https://github.com/acme/web" } },
+        },
+      }),
+    );
+    const invalidRes = buildGithubProjectAdvisory(tmpDir);
+    expect(invalidRes?.id).toBe("github-project-board-sync-unconfigured");
+    expect(invalidRes?.detect).toContain(
+      "`bkit.tracker.github.project` is not a GitHub Projects board URL",
+    );
+
+    // Explicit stale .mcp.json omitting `projects` (toolset === "missing") still fires on non-Claude hosts.
+    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify(validBoardPkg));
+    fs.writeFileSync(
+      path.join(tmpDir, ".mcp.json"),
+      JSON.stringify({
+        mcpServers: { github: { headers: { "X-MCP-Toolsets": "context,issues,pull_requests" } } },
+      }),
+    );
+    const staleMcpRes = buildGithubProjectAdvisory(tmpDir);
+    expect(staleMcpRes?.id).toBe("github-project-board-sync-unconfigured");
+    expect(staleMcpRes?.detect).toContain("`projects` toolset is missing");
+
+    // Claude installs without .mcp.json (toolset === "unknown") still fire.
+    fs.unlinkSync(path.join(tmpDir, ".mcp.json"));
+    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
+    expect(buildGithubProjectAdvisory(tmpDir)?.id).toBe("github-project-board-sync-unconfigured");
+  });
 });
diff --git a/.bkit/core/engine/checks/after/github.ts b/.bkit/core/engine/checks/after/github.ts
index fe0ade5db..37ab5a718 100644
--- a/.bkit/core/engine/checks/after/github.ts
+++ b/.bkit/core/engine/checks/after/github.ts
@@ -187,10 +187,13 @@ export function detectProjectsToolset(cwd: string): TokenPresence {
  *
  * Gates: at least one host module installed (`detectInstalledHostModules(cwd).size > 0`) AND tracker === "github".
  * Stays quiet on explicit opt-out (`bkit.tracker.github.project: false`) or when both
- * detectable prerequisites are satisfied (PAT scope can't be checked locally).
+ * detectable prerequisites are satisfied (only `--claude` writes root `.mcp.json`, so
+ * `toolset === "unknown"` satisfies the toolset check when `claude` is not installed;
+ * PAT scope can't be checked locally).
  */
 export function buildGithubProjectAdvisory(cwd: string): PreflightFinding | null {
-  if (detectInstalledHostModules(cwd).size === 0) return null;
+  const hosts = detectInstalledHostModules(cwd);
+  if (hosts.size === 0) return null;
   if (readBkitConfig(cwd).issueTracker !== "github") return null;
 
   const configState = readGithubProjectConfig(cwd);
@@ -198,7 +201,7 @@ export function buildGithubProjectAdvisory(cwd: string): PreflightFinding | null
 
   const toolset = detectProjectsToolset(cwd);
   const configOk = configState === "configured";
-  const toolsetOk = toolset === "present";
+  const toolsetOk = toolset === "present" || (toolset === "unknown" && !hosts.has("claude"));
   if (configOk && toolsetOk) return null;
 
   const missing: string[] = [];
diff --git a/.bkit/core/engine/commands/install/doctor.test.ts b/.bkit/core/engine/commands/install/doctor.test.ts
index 119fb0eeb..43489af41 100644
--- a/.bkit/core/engine/commands/install/doctor.test.ts
+++ b/.bkit/core/engine/commands/install/doctor.test.ts
@@ -175,6 +175,40 @@ describe("runStatus — read-only host/provider status", () => {
       "antigravity: INSTALLED  (provider: google / model: none pinned in .agents/plugins/bkit/agents/)",
     );
   });
+
+  it("runStatus skips non-file md entries and non-directory agents path without crashing", () => {
+    const agentsDir = path.join(cwd, ".agents", "plugins", "bkit", "agents");
+
+    // 1. .md subdirectory alongside a readable .md file (avoids EISDIR)
+    writeAntigravityAgent("bkit-a.md", "gemini-4-carbon");
+    fs.mkdirSync(path.join(agentsDir, "subdir.md"), { recursive: true });
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain("antigravity: INSTALLED  (provider: google / model: gemini-4-carbon)");
+
+    // 2. Dangling .md symlink alongside readable .md files (avoids ENOENT)
+    logSpy.mockClear();
+    fs.rmSync(path.join(agentsDir, "subdir.md"), { recursive: true, force: true });
+    writeAntigravityAgent("bkit-b.md", "gemini-4-neon");
+    fs.symlinkSync(path.join(cwd, "missing-target.md"), path.join(agentsDir, "dangling.md"));
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain(
+      "antigravity: INSTALLED  (provider: google / models: gemini-4-carbon (1 agent), gemini-4-neon (1 agent))",
+    );
+
+    // 3. .agents/plugins/bkit/agents is a regular file instead of a directory (avoids ENOTDIR)
+    logSpy.mockClear();
+    fs.rmSync(agentsDir, { recursive: true, force: true });
+    fs.writeFileSync(
+      path.join(cwd, ".agents", "plugins", "bkit", "plugin.json"),
+      '{"name":"bkit"}',
+      "utf-8",
+    );
+    fs.writeFileSync(agentsDir, "not a directory\n", "utf-8");
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain(
+      "antigravity: INSTALLED  (provider: google / model: none pinned in .agents/plugins/bkit/agents/)",
+    );
+  });
 });
 
 describe("readOpencodeModelPins / formatOpencodeModelPins", () => {
diff --git a/.bkit/core/engine/commands/install/doctor.ts b/.bkit/core/engine/commands/install/doctor.ts
index 919640721..415ce5830 100644
--- a/.bkit/core/engine/commands/install/doctor.ts
+++ b/.bkit/core/engine/commands/install/doctor.ts
@@ -6,7 +6,7 @@ import * as path from "node:path";
 import { detectOpencodeProvider, detectOpencodeProviders } from "./install.js";
 import { type ModuleFlag } from "../../cli.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
-import { readJsonFile } from "../../shared/json.js";
+import { readDirNames, readJsonFile, readTextFile } from "../../shared/json.js";
 import { LOG_PREFIX, setLogPrefix } from "../../shared/log-prefix.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { getCoreRoot, getSharedRoot, getTemplatesRoot } from "../../shared/package-roots.js";
@@ -33,12 +33,24 @@ export interface OpencodeModelPin {
 }
 
 function readAgentModelPins(agentsDir: string): OpencodeModelPin[] {
-  if (!fs.existsSync(agentsDir)) return [];
+  if (
+    !fs.existsSync(agentsDir) ||
+    !fs.statSync(agentsDir, { throwIfNoEntry: false })?.isDirectory()
+  ) {
+    return [];
+  }
+  const dir = readDirNames(agentsDir);
+  if (!dir.ok) return [];
   const counts = new Map<string, number>();
-  for (const name of fs.readdirSync(agentsDir)) {
+  for (const name of dir.names) {
     if (!name.endsWith(".md")) continue;
-    const content = fs.readFileSync(path.join(agentsDir, name), "utf-8");
-    const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
+    const filePath = path.join(agentsDir, name);
+    if (!fs.existsSync(filePath) || !fs.statSync(filePath, { throwIfNoEntry: false })?.isFile()) {
+      continue;
+    }
+    const read = readTextFile(filePath);
+    if (!read.ok) continue;
+    const fm = read.text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
     const model = fm ? parseFrontmatter(fm[1]).get("model")?.trim() : undefined;
     if (model) counts.set(model, (counts.get(model) ?? 0) + 1);
   }
diff --git a/dist/checks/after/github.js b/dist/checks/after/github.js
index e2a07e85e..4228feaff 100644
--- a/dist/checks/after/github.js
+++ b/dist/checks/after/github.js
@@ -171,10 +171,13 @@ export function detectProjectsToolset(cwd) {
  *
  * Gates: at least one host module installed (`detectInstalledHostModules(cwd).size > 0`) AND tracker === "github".
  * Stays quiet on explicit opt-out (`bkit.tracker.github.project: false`) or when both
- * detectable prerequisites are satisfied (PAT scope can't be checked locally).
+ * detectable prerequisites are satisfied (only `--claude` writes root `.mcp.json`, so
+ * `toolset === "unknown"` satisfies the toolset check when `claude` is not installed;
+ * PAT scope can't be checked locally).
  */
 export function buildGithubProjectAdvisory(cwd) {
-    if (detectInstalledHostModules(cwd).size === 0)
+    const hosts = detectInstalledHostModules(cwd);
+    if (hosts.size === 0)
         return null;
     if (readBkitConfig(cwd).issueTracker !== "github")
         return null;
@@ -183,7 +186,7 @@ export function buildGithubProjectAdvisory(cwd) {
         return null;
     const toolset = detectProjectsToolset(cwd);
     const configOk = configState === "configured";
-    const toolsetOk = toolset === "present";
+    const toolsetOk = toolset === "present" || (toolset === "unknown" && !hosts.has("claude"));
     if (configOk && toolsetOk)
         return null;
     const missing = [];
diff --git a/dist/commands/install/doctor.js b/dist/commands/install/doctor.js
index 265e68c59..a79fae076 100644
--- a/dist/commands/install/doctor.js
+++ b/dist/commands/install/doctor.js
@@ -4,7 +4,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { detectOpencodeProvider, detectOpencodeProviders } from "./install.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
-import { readJsonFile } from "../../shared/json.js";
+import { readDirNames, readJsonFile, readTextFile } from "../../shared/json.js";
 import { LOG_PREFIX, setLogPrefix } from "../../shared/log-prefix.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { getCoreRoot, getSharedRoot, getTemplatesRoot } from "../../shared/package-roots.js";
@@ -16,14 +16,25 @@ import { detectInstalledHostModules } from "../../install/hosts.js";
 import { ANTIGRAVITY_AGENTS_DIR, ANTIGRAVITY_PLUGIN_DIR, } from "../../install/modules/antigravity.js";
 import { parseFrontmatter } from "../../render/hosts.js";
 function readAgentModelPins(agentsDir) {
-    if (!fs.existsSync(agentsDir))
+    if (!fs.existsSync(agentsDir) ||
+        !fs.statSync(agentsDir, { throwIfNoEntry: false })?.isDirectory()) {
+        return [];
+    }
+    const dir = readDirNames(agentsDir);
+    if (!dir.ok)
         return [];
     const counts = new Map();
-    for (const name of fs.readdirSync(agentsDir)) {
+    for (const name of dir.names) {
         if (!name.endsWith(".md"))
             continue;
-        const content = fs.readFileSync(path.join(agentsDir, name), "utf-8");
-        const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
+        const filePath = path.join(agentsDir, name);
+        if (!fs.existsSync(filePath) || !fs.statSync(filePath, { throwIfNoEntry: false })?.isFile()) {
+            continue;
+        }
+        const read = readTextFile(filePath);
+        if (!read.ok)
+            continue;
+        const fm = read.text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
         const model = fm ? parseFrontmatter(fm[1]).get("model")?.trim() : undefined;
         if (model)
             counts.set(model, (counts.get(model) ?? 0) + 1);
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 3bdb050ec..0cd301c7d 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -638,3 +638,6 @@
 {"schema":3,"ts":1795934813465,"firstTs":1795934813465,"updates":1,"kind":"deferral","key":"1118-fix-antigravity-readguard-challenge-low-bkit-core-hooks-antigravity-hook-js-77","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1118-fix-antigravity-readguard"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable","description":"LOW build challenge finding at .bkit/core/hooks/antigravity-hook.js:77: Shared-`/tmp` retry store follows symlinks to create or overwrite target files, hangs on FIFOs, reads unbounded bytes, and leaves digests world-readable. Done when: `readPendingDigests` and `adviseOnceDelivery` in `.bkit/core/hooks/antigravity-hook.js` create `bkit-antigravity-retry-<uid>` with `mode: 0o700` and retry files with `mode: 0o600`, verify via `fs.lstatSync` that the retry directory is an owned non-symlink directory without group/world write bits (keeping existing owner `0o755` tests passing) and that any existing retry file is an owned regular non-symlink file at most 4,096 bytes with at most `AG_RETRY_MAX` digests, and fail open without reading, writing, or creating targets on a symlinked directory, symlinked file (dangling, empty, or `[]`), FIFO/special file, or oversized file (matching `docs/security.md` § Shell-Edit Inspection's non-blocking regular-file contract), with rendered Antigravity hook mirrors refreshed via `bkit upgrade`","source":".bkit/core/hooks/antigravity-hook.js:77","status":"OPEN"}
 {"schema":3,"ts":1795954406171,"firstTs":1795954406171,"updates":1,"kind":"deferral","key":"1120-add-bkit-antigravity-challenge-low-bkit-core-engine-commands-launch-ts-67","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1120-add-bkit-antigravity"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Setting `BKIT_ANTIGRAVITY_BIN` to a `.app` directory or non-executable file logs false launch success and crashes with an unhandled `ChildProcess` error event","description":"LOW build challenge finding at .bkit/core/engine/commands/launch.ts:67: Setting `BKIT_ANTIGRAVITY_BIN` to a `.app` directory or non-executable file logs false launch success and crashes with an unhandled `ChildProcess` error event. Done when: `resolveBinaryPath` rejects directory paths (such as `BKIT_ANTIGRAVITY_BIN=/Applications/Antigravity.app`, a common macOS `.app` bundle mistake) with an `{ error }` naming the override env var and expected executable path, and `launchApp` (`.bkit/core/engine/commands/launch.ts:154`) handles `spawn` `'error'` events (e.g., `EACCES` / `ENOEXEC` / `ENOENT`) before logging `[bkit] Launched ...` so failed spawns print a `[bkit]` error and exit 1 instead of logging success and crashing with an unhandled EventEmitter exception (per `docs/security.md` § Input validation)","source":".bkit/core/engine/commands/launch.ts:67","status":"OPEN"}
 {"schema":3,"ts":1795954406174,"firstTs":1795954406174,"updates":1,"kind":"deferral","key":"1120-add-bkit-antigravity-challenge-low-bkit-core-engine-commands-launch-ts-45","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1120-add-bkit-antigravity"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`.bkit/.env` keys matching `Object.prototype` properties (`__proto__`, `toString`, `constructor`) crash `bkit antigravity` (`loadBkitEnv`) and `bkit doctor` (`runDoctor`) with an unhandled `TypeError`","description":"LOW build challenge finding at .bkit/core/engine/commands/launch.ts:45: `.bkit/.env` keys matching `Object.prototype` properties (`__proto__`, `toString`, `constructor`) crash `bkit antigravity` (`loadBkitEnv`) and `bkit doctor` (`runDoctor`) with an unhandled `TypeError`. Done when: `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts` ignores prototype-polluting keys (`__proto__`, `constructor`, `prototype`) and checks `Object.hasOwn(baseEnv, key)` plus `typeof existing === \"string\"` before calling `.trim()`; `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts:272` applies the same own-string guard when inspecting `process.env` in its GUI-isolation check (upholding `docs/security.md` § Input validation); `dist/commands/launch.js` and `dist/commands/install/doctor.js` are rebuilt; and both tests pass","source":".bkit/core/engine/commands/launch.ts:45","status":"OPEN"}
+{"schema":3,"ts":1795970365649,"firstTs":1795970365649,"updates":1,"kind":"deferral","key":"1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-41","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1121-enable-tracker-advisories"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`readAgentModelPins` bleeds past empty YAML frontmatter into markdown body and misreports body `model:` lines as model pins","description":"LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:41: `readAgentModelPins` bleeds past empty YAML frontmatter into markdown body and misreports body `model:` lines as model pins. Done when: `readAgentModelPins` matches YAML frontmatter with `/^---\\r?\\n(?:([\\s\\S]*?)\\r?\\n)?---(?:\\r?\\n|$)/` and parses `fm[1]` only when defined, so empty frontmatter (`---\\n---`) never captures markdown body content up to a later `---` horizontal rule and non-fence lines starting with `---` never terminate frontmatter prematurely, with `dist/commands/install/doctor.js` rebuilt in sync.","source":".bkit/core/engine/commands/install/doctor.ts:41","status":"OPEN"}
+{"schema":3,"ts":1795970365651,"firstTs":1795970365651,"updates":1,"kind":"deferral","key":"1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-40","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1121-enable-tracker-advisories"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A cloned repo with a symlinked `.md` entry (or non-regular file / directory) inside `.agents/plugins/bkit/agents/` or `.opencode/agents/` causes read-only `bkit status` (`readAgentModelPins`) to follow symlinks outside the repository (disclosing `model:` frontmatter values or hanging on special files like FIFOs/`/dev/zero`) or crash with unhandled `EISDIR`/`ENOTDIR`","description":"LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:40: A cloned repo with a symlinked `.md` entry (or non-regular file / directory) inside `.agents/plugins/bkit/agents/` or `.opencode/agents/` causes read-only `bkit status` (`readAgentModelPins`) to follow symlinks outside the repository (disclosing `model:` frontmatter values or hanging on special files like FIFOs/`/dev/zero`) or crash with unhandled `EISDIR`/`ENOTDIR`. Done when: `readAgentModelPins` in `.bkit/core/engine/commands/install/doctor.ts` verifies with `fs.lstatSync` that `agentsDir` (and its parent segments inside `cwd`) is a real directory (not a symlink or file) resolving within `fs.realpathSync(cwd)`, iterates with `fs.readdirSync(agentsDir, { withFileTypes: true })`, skips any entry where `!entry.isFile()` (ignoring symlinks, subdirectories, FIFOs, and special files, matching `docs/security.md` § Trust boundaries / § Shell-Edit Inspection and `docs/observability.md` § Project documentation advisories), rebuilds `dist/commands/install/doctor.js`, and the new unit test passes","source":".bkit/core/engine/commands/install/doctor.ts:40","status":"OPEN"}
+{"schema":3,"ts":1795970365652,"firstTs":1795970365652,"updates":1,"kind":"deferral","key":"1121-enable-tracker-advisories-challenge-low-bkit-core-engine-commands-install-doctor-ts-42","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1121-enable-tracker-advisories"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A crafted `.agents/plugins/bkit/agents/*.md` or `.opencode/agents/*.md` file with a multiline `model: |` frontmatter block or ANSI/C0 control characters injects forged `[bkit-status]` log lines and raw terminal escape sequences directly into `bkit status` stdout","description":"LOW build challenge finding at .bkit/core/engine/commands/install/doctor.ts:42: A crafted `.agents/plugins/bkit/agents/*.md` or `.opencode/agents/*.md` file with a multiline `model: |` frontmatter block or ANSI/C0 control characters injects forged `[bkit-status]` log lines and raw terminal escape sequences directly into `bkit status` stdout. Done when: `readAgentModelPins` in `.bkit/core/engine/commands/install/doctor.ts` rejects or strips any `model:` value containing newlines or C0/C1 control characters (`[\\x00-\\x1f\\x7f-\\x9f]`), upholding `docs/security.md` § Trust boundaries / § Input validation and `docs/observability.md` § Log Format (`[{Context}]` bracketed line integrity), rebuilds `dist/commands/install/doctor.js`, and the new unit test passes","source":".bkit/core/engine/commands/install/doctor.ts:42","status":"OPEN"}
