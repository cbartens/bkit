diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 2d5fc264b..f4320ac0c 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -301,6 +301,15 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | --- | --- |
 | Model per phase | Launch on the `OpenAI` cell above before the first prompt: `codex -m gpt-6-astra -c model_reasoning_effort=medium` → `$bkit-design`, `$bkit-plan`, `$bkit-debug`; `codex -m gpt-6.1-sol -c model_reasoning_effort=medium` → `$bkit-build`, `$bkit-ship`. The `-c` flag sets the effort, because `.codex/config.toml` sets none. |
 
+**Antigravity session setup:** the orchestrator runs on the session model and effort, and workflow skills read each subagent's `.agents/plugins/bkit/agents/*.md` `model:` and `effort:` pins to route subagents.
+
+<!-- prettier-ignore -->
+| Goal | How |
+| --- | --- |
+| Model per phase (CLI) | Launch on the `Google` cell above before the first prompt: `agy --model gemini-4-neon-medium` → `bkit-design`, `bkit-plan`, `bkit-debug`; `agy --model gemini-4-carbon-medium` → `bkit-build`, `bkit-ship`. |
+| Model per phase (App 2.0) | Select the phase's `Google` model (`gemini-4-neon` or `gemini-4-carbon`) at `medium` thinking in the Antigravity App 2.0 chat model selector before starting the workflow skill. |
+| Subagent delegation | Matching pins spawn through `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Cross-model or cross-effort pins spawn through `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`). Never pass `Model: "pro"` to `invoke_subagent`, because `"pro"` resolves to `gemini-4-hydrogen` and downgrades `gemini-4-carbon` and `gemini-4-neon`. |
+
 ## Design Phase
 
 <!-- prettier-ignore -->
diff --git a/.bkit/core/engine/checks/after/github.test.ts b/.bkit/core/engine/checks/after/github.test.ts
index 6d5766191..715e32b4a 100644
--- a/.bkit/core/engine/checks/after/github.test.ts
+++ b/.bkit/core/engine/checks/after/github.test.ts
@@ -237,7 +237,7 @@ describe("buildGithubProjectAdvisory", () => {
 
   beforeEach(() => {
     // Advisory only fires when workflows are installed.
-    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
+    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
   });
 
   it("returns null when workflows are not installed", () => {
@@ -523,7 +523,7 @@ describe("buildCloudSetupAdvisory", () => {
 describe("buildTrackerSetupAdvisory — explicit-none opt-out symmetry", () => {
   beforeEach(() => {
     // The advisory only fires when workflows are installed.
-    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
+    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
   });
 
   it("nudges (tracker-setup-none) when bkit.tracker.default is absent (undecided)", () => {
@@ -591,7 +591,7 @@ describe("buildTrackerSetupAdvisory — explicit-none opt-out symmetry", () => {
       );
       fs.rmSync(path.join(tmpDir, ".claude"), { recursive: true, force: true });
       expect(buildTrackerSetupAdvisory(tmpDir)).toBeNull();
-      fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
+      fs.mkdirSync(path.join(tmpDir, ".cursor", "agents"), { recursive: true });
       expect(buildTrackerSetupAdvisory(tmpDir)?.id).toBe(`tracker-setup-${tracker}`);
     },
   );
@@ -709,3 +709,76 @@ describe("buildGithubProjectTokenScopeAdvisory", () => {
     expect(env.GH_TOKEN).toBe("ghp_secretvalue");
   });
 });
+
+describe("installed-host gating for Antigravity, Codex, and OpenCode", () => {
+  it("buildTrackerSetupAdvisory fires for antigravity-only install", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "x", bkit: { tracker: { default: "github" } } }),
+    );
+    expect(buildTrackerSetupAdvisory(tmpDir)).toBeNull();
+
+    fs.mkdirSync(path.join(tmpDir, ".agents", "plugins", "bkit", "agents"), { recursive: true });
+    const gh = buildTrackerSetupAdvisory(tmpDir);
+    expect(gh).not.toBeNull();
+    expect(gh!.id).toBe("tracker-setup-github");
+    expect(gh!.severity).toBe("advisory");
+    expect(gh!.action).toContain("BKIT_GH_TOKEN");
+
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "x", bkit: { tracker: { default: "asana" } } }),
+    );
+    const unknown = buildTrackerSetupAdvisory(tmpDir);
+    expect(unknown?.id).toBe("tracker-setup-unknown");
+    expect(unknown?.severity).toBe("blocker");
+
+    fs.rmSync(path.join(tmpDir, ".agents"), { recursive: true, force: true });
+    fs.mkdirSync(path.join(tmpDir, ".claude"), { recursive: true });
+    expect(buildTrackerSetupAdvisory(tmpDir)).toBeNull();
+
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "x", bkit: { tracker: { default: "github" } } }),
+    );
+    fs.mkdirSync(path.join(tmpDir, ".codex", "agents"), { recursive: true });
+    expect(buildTrackerSetupAdvisory(tmpDir)?.id).toBe("tracker-setup-github");
+
+    fs.rmSync(path.join(tmpDir, ".codex"), { recursive: true, force: true });
+    fs.mkdirSync(path.join(tmpDir, ".opencode", "agents"), { recursive: true });
+    expect(buildTrackerSetupAdvisory(tmpDir)?.id).toBe("tracker-setup-github");
+  });
+
+  it("buildGithubProjectAdvisory fires for antigravity-only install", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "x", bkit: { tracker: { default: "github" } } }),
+    );
+    fs.writeFileSync(
+      path.join(tmpDir, ".mcp.json"),
+      JSON.stringify({
+        mcpServers: { github: { headers: { "X-MCP-Toolsets": "context,issues,pull_requests" } } },
+      }),
+    );
+    expect(buildGithubProjectAdvisory(tmpDir)).toBeNull();
+
+    fs.mkdirSync(path.join(tmpDir, ".agents", "plugins", "bkit", "agents"), { recursive: true });
+    const res = buildGithubProjectAdvisory(tmpDir);
+    expect(res).not.toBeNull();
+    expect(res!.id).toBe("github-project-board-sync-unconfigured");
+    expect(res!.severity).toBe("advisory");
+    expect(res!.detect).toContain("`bkit.tracker.github.project` is empty or absent");
+    expect(res!.detect).toContain("`projects` toolset is missing");
+
+    fs.rmSync(path.join(tmpDir, ".agents"), { recursive: true, force: true });
+    fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
+    expect(buildGithubProjectAdvisory(tmpDir)).toBeNull();
+
+    fs.mkdirSync(path.join(tmpDir, ".codex", "agents"), { recursive: true });
+    expect(buildGithubProjectAdvisory(tmpDir)?.id).toBe("github-project-board-sync-unconfigured");
+
+    fs.rmSync(path.join(tmpDir, ".codex"), { recursive: true, force: true });
+    fs.mkdirSync(path.join(tmpDir, ".opencode", "agents"), { recursive: true });
+    expect(buildGithubProjectAdvisory(tmpDir)?.id).toBe("github-project-board-sync-unconfigured");
+  });
+});
diff --git a/.bkit/core/engine/checks/after/github.ts b/.bkit/core/engine/checks/after/github.ts
index 61b1dc573..fe0ade5db 100644
--- a/.bkit/core/engine/checks/after/github.ts
+++ b/.bkit/core/engine/checks/after/github.ts
@@ -6,6 +6,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { execFileSync } from "node:child_process";
 import type { PreflightFinding } from "../before/index.js";
+import { detectInstalledHostModules } from "../../install/hosts.js";
 import { ISSUE_TRACKERS } from "../../install/manifest.js";
 import { MCP_TOOLSETS_HEADER, parseToolsets } from "../../install/write.js";
 import { parseJson, readJsonFile } from "../../shared/json.js";
@@ -76,12 +77,10 @@ export function detectActionsWritePermissions(): TokenPresence {
  * - unknown   → blocker naming the value and the valid names (the tracker guard fails on it too).
  * - `none`    → prompt to run `bkit install --tracker=github`, `--tracker=linear` or `--tracker=jira`.
  *
- * Only fires when bkit workflows are installed (.claude/ or .cursor/ present).
+ * Only fires when at least one host module is installed (`detectInstalledHostModules(cwd).size > 0`).
  */
 export function buildTrackerSetupAdvisory(cwd: string): PreflightFinding | null {
-  const hasClaude = fs.existsSync(path.join(cwd, ".claude"));
-  const hasCursor = fs.existsSync(path.join(cwd, ".cursor"));
-  if (!hasClaude && !hasCursor) return null;
+  if (detectInstalledHostModules(cwd).size === 0) return null;
 
   const { issueTracker: tracker, issueTrackerExplicit, issueTrackerUnknown } = readBkitConfig(cwd);
 
@@ -186,14 +185,12 @@ export function detectProjectsToolset(cwd: string): TokenPresence {
  * sync silently no-ops — the URL alone is useless if the toolset lacks
  * `projects`, and vice versa. Emits one advisory naming what's missing.
  *
- * Gates: workflows installed (.claude/ or .cursor/) AND tracker === "github".
+ * Gates: at least one host module installed (`detectInstalledHostModules(cwd).size > 0`) AND tracker === "github".
  * Stays quiet on explicit opt-out (`bkit.tracker.github.project: false`) or when both
  * detectable prerequisites are satisfied (PAT scope can't be checked locally).
  */
 export function buildGithubProjectAdvisory(cwd: string): PreflightFinding | null {
-  const hasClaude = fs.existsSync(path.join(cwd, ".claude"));
-  const hasCursor = fs.existsSync(path.join(cwd, ".cursor"));
-  if (!hasClaude && !hasCursor) return null;
+  if (detectInstalledHostModules(cwd).size === 0) return null;
   if (readBkitConfig(cwd).issueTracker !== "github") return null;
 
   const configState = readGithubProjectConfig(cwd);
diff --git a/.bkit/core/engine/commands/install/doctor.test.ts b/.bkit/core/engine/commands/install/doctor.test.ts
index 5502926a2..119fb0eeb 100644
--- a/.bkit/core/engine/commands/install/doctor.test.ts
+++ b/.bkit/core/engine/commands/install/doctor.test.ts
@@ -1,10 +1,18 @@
-// commands/install/doctor.test.ts — Unit tests for `bkit status`.
+// commands/install/doctor.test.ts — Unit tests for `bkit status` and `bkit doctor`.
 
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";
-import { formatOpencodeModelPins, readOpencodeModelPins, runStatus } from "./doctor";
+import { formatOpencodeModelPins, readOpencodeModelPins, runDoctor, runStatus } from "./doctor";
+
+const { execSync, execFileSync, spawnSync } = vi.hoisted(() => ({
+  execSync: vi.fn(),
+  execFileSync: vi.fn(),
+  spawnSync: vi.fn(),
+}));
+
+vi.mock("node:child_process", () => ({ execSync, execFileSync, spawnSync }));
 
 describe("runStatus — read-only host/provider status", () => {
   let cwd: string;
@@ -125,6 +133,48 @@ describe("runStatus — read-only host/provider status", () => {
     runStatus(cwd, "[bkit]");
     expect(out()).toContain("model: none pinned in .opencode/agents/");
   });
+
+  const writeAntigravityAgent = (name: string, model: string | null): void => {
+    const dir = path.join(cwd, ".agents", "plugins", "bkit", "agents");
+    fs.mkdirSync(dir, { recursive: true });
+    const modelLine = model === null ? "" : `model: ${model}\n`;
+    fs.writeFileSync(
+      path.join(dir, name),
+      `---\nname: ${name.replace(/\.md$/, "")}\n${modelLine}effort: medium\n---\n\nBody.\n`,
+      "utf-8",
+    );
+  };
+
+  it("runStatus summarizes antigravity google model pins", () => {
+    writeAntigravityAgent("bkit-a.md", "gemini-4-carbon");
+    writeAntigravityAgent("bkit-b.md", "gemini-4-carbon");
+    writeAntigravityAgent("bkit-c.md", "gemini-4-neon");
+    writeAntigravityAgent("bkit-d.md", null);
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain(
+      "antigravity: INSTALLED  (provider: google / models: gemini-4-carbon (2 agents), gemini-4-neon (1 agent))",
+    );
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".agents", "plugins", "bkit", "agents"), {
+      recursive: true,
+      force: true,
+    });
+    writeAntigravityAgent("bkit-only.md", "gemini-4-carbon");
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain("antigravity: INSTALLED  (provider: google / model: gemini-4-carbon)");
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".agents", "plugins", "bkit", "agents"), {
+      recursive: true,
+      force: true,
+    });
+    fs.mkdirSync(path.join(cwd, ".agents", "plugins", "bkit", "agents"), { recursive: true });
+    runStatus(cwd, "[bkit]");
+    expect(out()).toContain(
+      "antigravity: INSTALLED  (provider: google / model: none pinned in .agents/plugins/bkit/agents/)",
+    );
+  });
 });
 
 describe("readOpencodeModelPins / formatOpencodeModelPins", () => {
@@ -158,3 +208,77 @@ describe("readOpencodeModelPins / formatOpencodeModelPins", () => {
     expect(readOpencodeModelPins(path.join(os.tmpdir(), "bkit-no-such-dir-xyz"))).toEqual([]);
   });
 });
+
+describe("runDoctor — antigravity host diagnostics", () => {
+  let originalCwd: string;
+  let cwd: string;
+  let logSpy: MockInstance<typeof console.log>;
+
+  beforeEach(() => {
+    originalCwd = process.cwd();
+    cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-doctor-"));
+    process.chdir(cwd);
+    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ name: "test-pkg" }), "utf-8");
+    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
+    execFileSync.mockImplementation(() => {
+      throw new Error("gh unavailable");
+    });
+    spawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
+  });
+
+  afterEach(() => {
+    logSpy.mockRestore();
+    process.chdir(originalCwd);
+    fs.rmSync(cwd, { recursive: true, force: true });
+    execSync.mockReset();
+    execFileSync.mockReset();
+    spawnSync.mockReset();
+  });
+
+  const out = () => logSpy.mock.calls.map((c) => String(c[0])).join("\n");
+
+  const mockWhichAgy = (foundPath: string | null): void => {
+    spawnSync.mockImplementation((cmd: string, args?: readonly string[]) => {
+      if (foundPath !== null && cmd === "which" && args?.[0] === "agy") {
+        return { status: 0, stdout: `${foundPath}\n`, stderr: "" };
+      }
+      return { status: 1, stdout: "", stderr: "" };
+    });
+  };
+
+  it("runDoctor prints antigravity host diagnostics when antigravity is installed", async () => {
+    await runDoctor(new Set(), null);
+    expect(out()).not.toContain("--- antigravity host diagnostics ---");
+
+    logSpy.mockClear();
+    fs.mkdirSync(path.join(cwd, ".agents", "plugins", "bkit", "agents"), { recursive: true });
+    fs.writeFileSync(
+      path.join(cwd, ".agents", "plugins", "bkit", "hooks.json"),
+      '{"hooks":{}}',
+      "utf-8",
+    );
+    mockWhichAgy("/usr/local/bin/agy");
+    await runDoctor(new Set(), null);
+    const foundOut = out();
+    expect(foundOut).toContain("--- antigravity host diagnostics ---");
+    expect(foundOut).toContain("agy binary: FOUND (/usr/local/bin/agy)");
+    expect(foundOut).toMatch(/\.agents\/plugins\/bkit\/hooks\.json[^\n]*\bPRESENT\b/);
+
+    logSpy.mockClear();
+    fs.unlinkSync(path.join(cwd, ".agents", "plugins", "bkit", "hooks.json"));
+    mockWhichAgy(null);
+    await expect(runDoctor(new Set(), null)).resolves.toBeUndefined();
+    const missingOut = out();
+    expect(missingOut).toContain("--- antigravity host diagnostics ---");
+    expect(missingOut).toContain("agy binary: NOT FOUND");
+    expect(missingOut).toMatch(/\.agents\/plugins\/bkit\/hooks\.json[^\n]*\bABSENT\b/);
+
+    logSpy.mockClear();
+    fs.rmSync(path.join(cwd, ".agents"), { recursive: true, force: true });
+    await expect(runDoctor(new Set(["antigravity"]), null)).resolves.toBeUndefined();
+    const flagOut = out();
+    expect(flagOut).toContain("--- antigravity host diagnostics ---");
+    expect(flagOut).toContain("agy binary: NOT FOUND");
+    expect(flagOut).toMatch(/\.agents\/plugins\/bkit\/hooks\.json[^\n]*\bABSENT\b/);
+  });
+});
diff --git a/.bkit/core/engine/commands/install/doctor.ts b/.bkit/core/engine/commands/install/doctor.ts
index ddd6880d7..919640721 100644
--- a/.bkit/core/engine/commands/install/doctor.ts
+++ b/.bkit/core/engine/commands/install/doctor.ts
@@ -20,21 +20,19 @@ import type { SuppressionNote } from "../../checks/after/suppression.js";
 import { collectTips } from "../../checks/tips/index.js";
 import { parseDotenv } from "../../install/cloud-env.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
+import {
+  ANTIGRAVITY_AGENTS_DIR,
+  ANTIGRAVITY_PLUGIN_DIR,
+} from "../../install/modules/antigravity.js";
 import { parseFrontmatter } from "../../render/hosts.js";
 
-/** One distinct opencode model pin and how many agent files carry it. */
+/** One distinct agent model pin and how many agent files carry it. */
 export interface OpencodeModelPin {
   model: string;
   agents: number;
 }
 
-/**
- * The `model:` pins in the frontmatter of `.opencode/agents/*.md` — where bkit renders the
- * opencode per-agent pins — grouped by model, most-used first (ties by model id). `[]` when
- * the directory is absent or no agent carries a pin.
- */
-export function readOpencodeModelPins(cwd: string): OpencodeModelPin[] {
-  const agentsDir = path.join(cwd, ".opencode", "agents");
+function readAgentModelPins(agentsDir: string): OpencodeModelPin[] {
   if (!fs.existsSync(agentsDir)) return [];
   const counts = new Map<string, number>();
   for (const name of fs.readdirSync(agentsDir)) {
@@ -49,18 +47,31 @@ export function readOpencodeModelPins(cwd: string): OpencodeModelPin[] {
     .sort((a, b) => b.agents - a.agents || a.model.localeCompare(b.model));
 }
 
-/** `model: <id>` for one distinct pin, else `models: <id> (N agents), …`. */
-export function formatOpencodeModelPins(pins: readonly OpencodeModelPin[]): string {
-  if (pins.length === 0) return "model: none pinned in .opencode/agents/";
+function formatAgentModelPins(pins: readonly OpencodeModelPin[], agentsRelDir: string): string {
+  if (pins.length === 0) return `model: none pinned in ${agentsRelDir}/`;
   if (pins.length === 1) return `model: ${pins[0].model}`;
   const list = pins.map((p) => `${p.model} (${p.agents} agent${p.agents === 1 ? "" : "s"})`);
   return `models: ${list.join(", ")}`;
 }
 
+/**
+ * The `model:` pins in the frontmatter of `.opencode/agents/*.md` — where bkit renders the
+ * opencode per-agent pins — grouped by model, most-used first (ties by model id). `[]` when
+ * the directory is absent or no agent carries a pin.
+ */
+export function readOpencodeModelPins(cwd: string): OpencodeModelPin[] {
+  return readAgentModelPins(path.join(cwd, ".opencode", "agents"));
+}
+
+/** `model: <id>` for one distinct pin, else `models: <id> (N agents), …`. */
+export function formatOpencodeModelPins(pins: readonly OpencodeModelPin[]): string {
+  return formatAgentModelPins(pins, ".opencode/agents");
+}
+
 /**
  * `bkit status` — read-only host/provider status.
  * Reports current host+provider sampled from .claude/, .cursor/, package.json and the
- * opencode agent model pins in .opencode/agents/. Writes nothing.
+ * agent model pins in .opencode/agents/ and .agents/plugins/bkit/agents/. Writes nothing.
  */
 export function runStatus(cwd: string, logPrefix: string): void {
   console.log(`${logPrefix} Host/provider status (read-only — no writes)`);
@@ -130,6 +141,10 @@ export function runStatus(cwd: string, logPrefix: string): void {
 
   // --- antigravity host ---
   const antigravityPresent = detectInstalledHostModules(cwd).has("antigravity");
+  const antigravityModel = formatAgentModelPins(
+    readAgentModelPins(path.join(cwd, ANTIGRAVITY_AGENTS_DIR)),
+    ANTIGRAVITY_AGENTS_DIR,
+  );
 
   const opencodeStatus = opencodePresent
     ? `INSTALLED  (${providerLabel}: ${opencodeProviderDisplay} / ${opencodeModel})`
@@ -138,9 +153,10 @@ export function runStatus(cwd: string, logPrefix: string): void {
   console.log(
     `${logPrefix} codex:   ${codexPresent ? "INSTALLED  (provider: openai)" : "absent (run: bkit install --codex)"}`,
   );
-  console.log(
-    `${logPrefix} antigravity: ${antigravityPresent ? "INSTALLED  (provider: google)" : "absent (run: bkit install --antigravity)"}`,
-  );
+  const antigravityStatus = antigravityPresent
+    ? `INSTALLED  (provider: google / ${antigravityModel})`
+    : "absent (run: bkit install --antigravity)";
+  console.log(`${logPrefix} antigravity: ${antigravityStatus}`);
 
   // --- summary ---
   const installedHosts = [
@@ -174,7 +190,9 @@ export async function runDoctor(
   // Broken install: the opencode host is on disk but neither provider signal survives.
   // `bkit check` and `bkit upgrade` exit 1 with the fix; doctor reports it here and does
   // not enforce.
-  const opencodePresent = detectInstalledHostModules(process.cwd()).has("opencode");
+  const installedModules = detectInstalledHostModules(process.cwd());
+  const opencodePresent = installedModules.has("opencode");
+  const antigravityPresent = installedModules.has("antigravity");
   if (opencodePresent) {
     if (detectOpencodeProvider(process.cwd()) === null) {
       allFindings.push({
@@ -258,6 +276,27 @@ export async function runDoctor(
     }
   }
 
+  // antigravity host diagnostics: report agy CLI binary and plugin hooks.json presence.
+  if (antigravityPresent || modules.has("antigravity")) {
+    console.log(`${LOG_PREFIX} --- antigravity host diagnostics ---`);
+    const { spawnSync: spawnSyncLocal } = await import("node:child_process");
+    const whichResult = spawnSyncLocal("which", ["agy"], { encoding: "utf-8" });
+    const agyInstalled =
+      whichResult.status === 0 &&
+      typeof whichResult.stdout === "string" &&
+      whichResult.stdout.trim().length > 0;
+    console.log(
+      `${LOG_PREFIX} agy binary: ${agyInstalled ? "FOUND (" + whichResult.stdout.trim() + ")" : "NOT FOUND (install Antigravity CLI or add agy to PATH)"}`,
+    );
+    const hooksJsonRel = `${ANTIGRAVITY_PLUGIN_DIR}/hooks.json`;
+    const hooksJsonPresent = fs.existsSync(
+      path.join(process.cwd(), ANTIGRAVITY_PLUGIN_DIR, "hooks.json"),
+    );
+    console.log(
+      `${LOG_PREFIX} ${hooksJsonRel}: ${hooksJsonPresent ? "PRESENT" : "ABSENT (run: bkit install --antigravity)"}`,
+    );
+  }
+
   // GUI-isolation check: flag any .bkit/.env keys that are set (non-empty) in the
   // file but absent or empty in process.env. This happens when the app was launched
   // via Dock/Finder (launchd) rather than from a direnv-active terminal — the env
diff --git a/.bkit/core/engine/install/manifest.ts b/.bkit/core/engine/install/manifest.ts
index 336f6c367..91fcabc59 100644
--- a/.bkit/core/engine/install/manifest.ts
+++ b/.bkit/core/engine/install/manifest.ts
@@ -508,34 +508,36 @@ export const ANTIGRAVITY_MANIFEST: ManifestEntry[] = [
   // plugin.json — the required plugin manifest. Tier-2 json (deep-contained): bkit owns
   // the schema/name/description keys (the schema is `additionalProperties: false`).
   { path: ".agents/plugins/bkit/plugin.json", format: "json", module: "antigravity" },
-  // hooks.json — Tier-2 json (deep-contained): bkit owns the PreToolUse GateGuard and
-  // guardrails entries, consumers may add their own event groups alongside them.
+  // hooks.json — Tier-2 json (deep-contained): bkit owns the SessionStart rules entry and
+  // the PreToolUse GateGuard, guardrails, and ReadGuard entries; consumers may add their
+  // own event groups alongside them.
   { path: ".agents/plugins/bkit/hooks.json", format: "json", module: "antigravity" },
   // bkit-gateguard.cjs — Tier-2 markered-text, twin of the Claude/Codex hook (same
-  // stdin/stdout contract); differs in the tool names (`write_to_file` /
-  // `replace_file_content`) and the payload path field.
+  // stdin/stdout contract); registered on PreToolUse IDE + App 2.0 matcher
+  // `write_to_file|replace_file_content|multi_replace_file_content|write_file|edit_file`.
   {
     path: ".agents/plugins/bkit/hooks/bkit-gateguard.cjs",
     format: "markered-text",
     module: "antigravity",
   },
   // bkit-readguard.cjs — Tier-2 markered-text, twin of the Claude hook. Registered on
-  // matcher `view_file|run_command`.
+  // PreToolUse IDE + App 2.0 matcher `view_file|read_file|run_command`.
   {
     path: ".agents/plugins/bkit/hooks/bkit-readguard.cjs",
     format: "markered-text",
     module: "antigravity",
   },
   // bkit-guardrails.cjs — Tier-2 markered-text, twin of the Cursor/Codex hook. Registered
-  // on matcher `view_file|run_command`, Antigravity's file-read and shell tool names.
+  // on PreToolUse IDE + App 2.0 matcher `view_file|read_file|run_command`, Antigravity's
+  // file-read and shell tool names.
   {
     path: ".agents/plugins/bkit/hooks/bkit-guardrails.cjs",
     format: "markered-text",
     module: "antigravity",
   },
-  // bkit-rules.cjs — Tier-2 markered-text. Delivers the rules-read advisory once per
-  // session by denying the first tool call with the advisory as the reason (Antigravity's
-  // only channel to the model); the identical retry is allowed.
+  // bkit-rules.cjs — Tier-2 markered-text. Registered on SessionStart: injects the
+  // rules-read advisory once per conversation via `injectSteps`, with a PreToolUse
+  // deny-once fallback if registered on PreToolUse.
   {
     path: ".agents/plugins/bkit/hooks/bkit-rules.cjs",
     format: "markered-text",
diff --git a/.bkit/core/engine/install/modules/antigravity.test.ts b/.bkit/core/engine/install/modules/antigravity.test.ts
index 52bedf2a9..942ae87e0 100644
--- a/.bkit/core/engine/install/modules/antigravity.test.ts
+++ b/.bkit/core/engine/install/modules/antigravity.test.ts
@@ -241,4 +241,38 @@ describe("runAntigravityModule", () => {
     runAntigravityModule(ctx);
     expect(ctx.advisories.some((a) => a.id === "antigravity-codex-skill-overlap")).toBe(false);
   });
+
+  it("antigravity-setup advisory describes SessionStart and hybrid swarm delegation", () => {
+    const ctx = makeCtx({ installedModules: new Set(["core", "codex", "antigravity"]) });
+    runAntigravityModule(ctx);
+
+    const setup = ctx.advisories.find((a) => a.id === "antigravity-setup");
+    expect(setup).toBeDefined();
+    const action = setup!.action;
+
+    expect(action).toContain("SessionStart");
+    expect(action).toContain("PreToolUse");
+    expect(action).toContain(".agents/plugins/bkit/hooks.json");
+    for (const tool of [
+      "write_to_file",
+      "replace_file_content",
+      "multi_replace_file_content",
+      "write_file",
+      "edit_file",
+      "view_file",
+      "read_file",
+      "run_command",
+    ]) {
+      expect(action).toContain(tool);
+    }
+
+    expect(action).toContain("invoke_subagent");
+    expect(action).toContain('TypeName: "self"');
+    expect(action).toContain('Workspace: "inherit"');
+    expect(action).toContain('Model: "inherit"');
+    expect(action).toContain("swarm");
+    expect(action).toContain('action: "add"');
+    expect(action).toContain("<model>-<effort>");
+    expect(action).toContain('workspace: "inherit"');
+  });
 });
diff --git a/.bkit/core/engine/install/modules/antigravity.ts b/.bkit/core/engine/install/modules/antigravity.ts
index 7bb2ae1f9..6dc35f9d6 100644
--- a/.bkit/core/engine/install/modules/antigravity.ts
+++ b/.bkit/core/engine/install/modules/antigravity.ts
@@ -39,7 +39,10 @@ import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite
 // `.agents/skills/bkit-<wf>/SKILL.md` and this module never writes there.
 //
 // Workflow skills delegate subagents natively via `invoke_subagent` (`TypeName: "self"`,
-// `Workspace: "inherit"`), pointing each fresh subagent at `.agents/plugins/bkit/agents/<name>.md`.
+// `Workspace: "inherit"`, `Model: "inherit"`) when the subagent's `model:` / `effort:` pins
+// match the session, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`,
+// `workspace: "inherit"`) across model or effort boundaries, pointing each fresh subagent at
+// `.agents/plugins/bkit/agents/<name>.md`.
 //
 // `.agents/plugins/` may hold consumer plugins, so every sweep here is scoped to the
 // `bkit` plugin directory (and, within it, to `bkit-` prefixed entries).
@@ -233,7 +236,7 @@ export function runAntigravityModule(ctx: ModuleContext): void {
     action:
       "Three things that differ from the other hosts:\n" +
       "1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).\n" +
-      '2. Workflow skills spawn subagents natively with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`) in a fresh conversation, instructing each subagent to read and follow its `.agents/plugins/bkit/agents/<name>.md` prompt file.\n' +
+      '2. Workflow skills use hybrid subagent delegation in fresh contexts, instructing each subagent to read and follow `.agents/plugins/bkit/agents/<name>.md`: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) when the subagent\'s `model:` and `effort:` pins match the session, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) across model or effort boundaries.\n' +
       "3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.",
   });
 
@@ -249,7 +252,7 @@ export function runAntigravityModule(ctx: ModuleContext): void {
       detect:
         "Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).",
       action:
-        "In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.",
+        "In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.",
     });
   }
 }
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index bcf78c566..1323084a1 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -301,6 +301,15 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | --- | --- |
 | Model per phase | Launch on the `OpenAI` cell above before the first prompt: `codex -m gpt-6-astra -c model_reasoning_effort=medium` → `$bkit-design`, `$bkit-plan`, `$bkit-debug`; `codex -m gpt-6.1-sol -c model_reasoning_effort=medium` → `$bkit-build`, `$bkit-ship`. The `-c` flag sets the effort, because `.codex/config.toml` sets none. |
 
+**Antigravity session setup:** the orchestrator runs on the session model and effort, and workflow skills read each subagent's `.agents/plugins/bkit/agents/*.md` `model:` and `effort:` pins to route subagents.
+
+<!-- prettier-ignore -->
+| Goal | How |
+| --- | --- |
+| Model per phase (CLI) | Launch on the `Google` cell above before the first prompt: `agy --model gemini-4-neon-medium` → `bkit-design`, `bkit-plan`, `bkit-debug`; `agy --model gemini-4-carbon-medium` → `bkit-build`, `bkit-ship`. |
+| Model per phase (App 2.0) | Select the phase's `Google` model (`gemini-4-neon` or `gemini-4-carbon`) at `medium` thinking in the Antigravity App 2.0 chat model selector before starting the workflow skill. |
+| Subagent delegation | Matching pins spawn through `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Cross-model or cross-effort pins spawn through `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`). Never pass `Model: "pro"` to `invoke_subagent`, because `"pro"` resolves to `gemini-4-hydrogen` and downgrades `gemini-4-carbon` and `gemini-4-neon`. |
+
 ## Design Phase
 
 <!-- prettier-ignore -->
diff --git a/.bkit/version b/.bkit/version
index a1845b526..630e77368 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -209,7 +209,7 @@
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
     ".bkit/jsonl.md": "b85a8ecb669b22d9b205fcee957bdfcecb6519e8a3c0c715039807b421984d3c",
     ".bkit/providers.md": "1843ff88bc223aa0e01b0ee5cef9ad7b8eaa37d26df3073e2975324c864d642c",
-    ".bkit/prompts.md": "204abf40c98d9717a7ce6d75affe6bc6dda372d409d575aa272f4d50270ac6c3",
+    ".bkit/prompts.md": "48956eff443931ef287a8dd69f2b1ca2745cc5188362d9767e5c6068b6be7450",
     ".bkit/trackers.md": "b147dc95a590d918d76f94f001d3fc75795a5a0039be634c214ee2d94799111d",
     ".bkit/workflows.md": "4fa596e29f096c0a7e8d57ececfea3440ef11c74fb6d5aa240a2dbefe9f26e2a",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
diff --git a/DETAILS.md b/DETAILS.md
index f9697ddcc..bcf05abc0 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2066 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2068 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
@@ -356,13 +356,13 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands -->|504| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|435| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
+  n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
-  n_bkit_core_engine_checks -->|83| n_bkit_core_engine_install
+  n_bkit_core_engine_checks -->|87| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
-  n_bkit_core_engine_commands -->|42| n_bkit_core_engine_render
+  n_bkit_core_engine_commands -->|43| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
diff --git a/dist/checks/after/github.js b/dist/checks/after/github.js
index 04afc70c0..e2a07e85e 100644
--- a/dist/checks/after/github.js
+++ b/dist/checks/after/github.js
@@ -4,6 +4,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { execFileSync } from "node:child_process";
+import { detectInstalledHostModules } from "../../install/hosts.js";
 import { ISSUE_TRACKERS } from "../../install/manifest.js";
 import { MCP_TOOLSETS_HEADER, parseToolsets } from "../../install/write.js";
 import { parseJson, readJsonFile } from "../../shared/json.js";
@@ -70,12 +71,10 @@ export function detectActionsWritePermissions() {
  * - unknown   → blocker naming the value and the valid names (the tracker guard fails on it too).
  * - `none`    → prompt to run `bkit install --tracker=github`, `--tracker=linear` or `--tracker=jira`.
  *
- * Only fires when bkit workflows are installed (.claude/ or .cursor/ present).
+ * Only fires when at least one host module is installed (`detectInstalledHostModules(cwd).size > 0`).
  */
 export function buildTrackerSetupAdvisory(cwd) {
-    const hasClaude = fs.existsSync(path.join(cwd, ".claude"));
-    const hasCursor = fs.existsSync(path.join(cwd, ".cursor"));
-    if (!hasClaude && !hasCursor)
+    if (detectInstalledHostModules(cwd).size === 0)
         return null;
     const { issueTracker: tracker, issueTrackerExplicit, issueTrackerUnknown } = readBkitConfig(cwd);
     if (issueTrackerUnknown !== null) {
@@ -170,14 +169,12 @@ export function detectProjectsToolset(cwd) {
  * sync silently no-ops — the URL alone is useless if the toolset lacks
  * `projects`, and vice versa. Emits one advisory naming what's missing.
  *
- * Gates: workflows installed (.claude/ or .cursor/) AND tracker === "github".
+ * Gates: at least one host module installed (`detectInstalledHostModules(cwd).size > 0`) AND tracker === "github".
  * Stays quiet on explicit opt-out (`bkit.tracker.github.project: false`) or when both
  * detectable prerequisites are satisfied (PAT scope can't be checked locally).
  */
 export function buildGithubProjectAdvisory(cwd) {
-    const hasClaude = fs.existsSync(path.join(cwd, ".claude"));
-    const hasCursor = fs.existsSync(path.join(cwd, ".cursor"));
-    if (!hasClaude && !hasCursor)
+    if (detectInstalledHostModules(cwd).size === 0)
         return null;
     if (readBkitConfig(cwd).issueTracker !== "github")
         return null;
diff --git a/dist/commands/install/doctor.js b/dist/commands/install/doctor.js
index 2e9f68474..265e68c59 100644
--- a/dist/commands/install/doctor.js
+++ b/dist/commands/install/doctor.js
@@ -13,14 +13,9 @@ import { runPostInstallCheck, formatChecklist, writeAdvisoriesArtifact, } from "
 import { collectTips } from "../../checks/tips/index.js";
 import { parseDotenv } from "../../install/cloud-env.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
+import { ANTIGRAVITY_AGENTS_DIR, ANTIGRAVITY_PLUGIN_DIR, } from "../../install/modules/antigravity.js";
 import { parseFrontmatter } from "../../render/hosts.js";
-/**
- * The `model:` pins in the frontmatter of `.opencode/agents/*.md` — where bkit renders the
- * opencode per-agent pins — grouped by model, most-used first (ties by model id). `[]` when
- * the directory is absent or no agent carries a pin.
- */
-export function readOpencodeModelPins(cwd) {
-    const agentsDir = path.join(cwd, ".opencode", "agents");
+function readAgentModelPins(agentsDir) {
     if (!fs.existsSync(agentsDir))
         return [];
     const counts = new Map();
@@ -37,19 +32,30 @@ export function readOpencodeModelPins(cwd) {
         .map(([model, agents]) => ({ model, agents }))
         .sort((a, b) => b.agents - a.agents || a.model.localeCompare(b.model));
 }
-/** `model: <id>` for one distinct pin, else `models: <id> (N agents), …`. */
-export function formatOpencodeModelPins(pins) {
+function formatAgentModelPins(pins, agentsRelDir) {
     if (pins.length === 0)
-        return "model: none pinned in .opencode/agents/";
+        return `model: none pinned in ${agentsRelDir}/`;
     if (pins.length === 1)
         return `model: ${pins[0].model}`;
     const list = pins.map((p) => `${p.model} (${p.agents} agent${p.agents === 1 ? "" : "s"})`);
     return `models: ${list.join(", ")}`;
 }
+/**
+ * The `model:` pins in the frontmatter of `.opencode/agents/*.md` — where bkit renders the
+ * opencode per-agent pins — grouped by model, most-used first (ties by model id). `[]` when
+ * the directory is absent or no agent carries a pin.
+ */
+export function readOpencodeModelPins(cwd) {
+    return readAgentModelPins(path.join(cwd, ".opencode", "agents"));
+}
+/** `model: <id>` for one distinct pin, else `models: <id> (N agents), …`. */
+export function formatOpencodeModelPins(pins) {
+    return formatAgentModelPins(pins, ".opencode/agents");
+}
 /**
  * `bkit status` — read-only host/provider status.
  * Reports current host+provider sampled from .claude/, .cursor/, package.json and the
- * opencode agent model pins in .opencode/agents/. Writes nothing.
+ * agent model pins in .opencode/agents/ and .agents/plugins/bkit/agents/. Writes nothing.
  */
 export function runStatus(cwd, logPrefix) {
     console.log(`${logPrefix} Host/provider status (read-only — no writes)`);
@@ -116,12 +122,16 @@ export function runStatus(cwd, logPrefix) {
     const codexPresent = fs.existsSync(codexDir);
     // --- antigravity host ---
     const antigravityPresent = detectInstalledHostModules(cwd).has("antigravity");
+    const antigravityModel = formatAgentModelPins(readAgentModelPins(path.join(cwd, ANTIGRAVITY_AGENTS_DIR)), ANTIGRAVITY_AGENTS_DIR);
     const opencodeStatus = opencodePresent
         ? `INSTALLED  (${providerLabel}: ${opencodeProviderDisplay} / ${opencodeModel})`
         : "absent (run: bkit install --opencode=<provider>)";
     console.log(`${logPrefix} opencode: ${opencodeStatus}`);
     console.log(`${logPrefix} codex:   ${codexPresent ? "INSTALLED  (provider: openai)" : "absent (run: bkit install --codex)"}`);
-    console.log(`${logPrefix} antigravity: ${antigravityPresent ? "INSTALLED  (provider: google)" : "absent (run: bkit install --antigravity)"}`);
+    const antigravityStatus = antigravityPresent
+        ? `INSTALLED  (provider: google / ${antigravityModel})`
+        : "absent (run: bkit install --antigravity)";
+    console.log(`${logPrefix} antigravity: ${antigravityStatus}`);
     // --- summary ---
     const installedHosts = [
         claudePresent ? "claude" : null,
@@ -142,7 +152,9 @@ export async function runDoctor(modules, opencodeProvider) {
     // Broken install: the opencode host is on disk but neither provider signal survives.
     // `bkit check` and `bkit upgrade` exit 1 with the fix; doctor reports it here and does
     // not enforce.
-    const opencodePresent = detectInstalledHostModules(process.cwd()).has("opencode");
+    const installedModules = detectInstalledHostModules(process.cwd());
+    const opencodePresent = installedModules.has("opencode");
+    const antigravityPresent = installedModules.has("antigravity");
     if (opencodePresent) {
         if (detectOpencodeProvider(process.cwd()) === null) {
             allFindings.push({
@@ -214,6 +226,19 @@ export async function runDoctor(modules, opencodeProvider) {
             }
         }
     }
+    // antigravity host diagnostics: report agy CLI binary and plugin hooks.json presence.
+    if (antigravityPresent || modules.has("antigravity")) {
+        console.log(`${LOG_PREFIX} --- antigravity host diagnostics ---`);
+        const { spawnSync: spawnSyncLocal } = await import("node:child_process");
+        const whichResult = spawnSyncLocal("which", ["agy"], { encoding: "utf-8" });
+        const agyInstalled = whichResult.status === 0 &&
+            typeof whichResult.stdout === "string" &&
+            whichResult.stdout.trim().length > 0;
+        console.log(`${LOG_PREFIX} agy binary: ${agyInstalled ? "FOUND (" + whichResult.stdout.trim() + ")" : "NOT FOUND (install Antigravity CLI or add agy to PATH)"}`);
+        const hooksJsonRel = `${ANTIGRAVITY_PLUGIN_DIR}/hooks.json`;
+        const hooksJsonPresent = fs.existsSync(path.join(process.cwd(), ANTIGRAVITY_PLUGIN_DIR, "hooks.json"));
+        console.log(`${LOG_PREFIX} ${hooksJsonRel}: ${hooksJsonPresent ? "PRESENT" : "ABSENT (run: bkit install --antigravity)"}`);
+    }
     // GUI-isolation check: flag any .bkit/.env keys that are set (non-empty) in the
     // file but absent or empty in process.env. This happens when the app was launched
     // via Dock/Finder (launchd) rather than from a direnv-active terminal — the env
diff --git a/dist/install/manifest.js b/dist/install/manifest.js
index 92cc22856..b5b9cf470 100644
--- a/dist/install/manifest.js
+++ b/dist/install/manifest.js
@@ -440,34 +440,36 @@ export const ANTIGRAVITY_MANIFEST = [
     // plugin.json — the required plugin manifest. Tier-2 json (deep-contained): bkit owns
     // the schema/name/description keys (the schema is `additionalProperties: false`).
     { path: ".agents/plugins/bkit/plugin.json", format: "json", module: "antigravity" },
-    // hooks.json — Tier-2 json (deep-contained): bkit owns the PreToolUse GateGuard and
-    // guardrails entries, consumers may add their own event groups alongside them.
+    // hooks.json — Tier-2 json (deep-contained): bkit owns the SessionStart rules entry and
+    // the PreToolUse GateGuard, guardrails, and ReadGuard entries; consumers may add their
+    // own event groups alongside them.
     { path: ".agents/plugins/bkit/hooks.json", format: "json", module: "antigravity" },
     // bkit-gateguard.cjs — Tier-2 markered-text, twin of the Claude/Codex hook (same
-    // stdin/stdout contract); differs in the tool names (`write_to_file` /
-    // `replace_file_content`) and the payload path field.
+    // stdin/stdout contract); registered on PreToolUse IDE + App 2.0 matcher
+    // `write_to_file|replace_file_content|multi_replace_file_content|write_file|edit_file`.
     {
         path: ".agents/plugins/bkit/hooks/bkit-gateguard.cjs",
         format: "markered-text",
         module: "antigravity",
     },
     // bkit-readguard.cjs — Tier-2 markered-text, twin of the Claude hook. Registered on
-    // matcher `view_file|run_command`.
+    // PreToolUse IDE + App 2.0 matcher `view_file|read_file|run_command`.
     {
         path: ".agents/plugins/bkit/hooks/bkit-readguard.cjs",
         format: "markered-text",
         module: "antigravity",
     },
     // bkit-guardrails.cjs — Tier-2 markered-text, twin of the Cursor/Codex hook. Registered
-    // on matcher `view_file|run_command`, Antigravity's file-read and shell tool names.
+    // on PreToolUse IDE + App 2.0 matcher `view_file|read_file|run_command`, Antigravity's
+    // file-read and shell tool names.
     {
         path: ".agents/plugins/bkit/hooks/bkit-guardrails.cjs",
         format: "markered-text",
         module: "antigravity",
     },
-    // bkit-rules.cjs — Tier-2 markered-text. Delivers the rules-read advisory once per
-    // session by denying the first tool call with the advisory as the reason (Antigravity's
-    // only channel to the model); the identical retry is allowed.
+    // bkit-rules.cjs — Tier-2 markered-text. Registered on SessionStart: injects the
+    // rules-read advisory once per conversation via `injectSteps`, with a PreToolUse
+    // deny-once fallback if registered on PreToolUse.
     {
         path: ".agents/plugins/bkit/hooks/bkit-rules.cjs",
         format: "markered-text",
diff --git a/dist/install/modules/antigravity.js b/dist/install/modules/antigravity.js
index 58ae4086a..bc520028d 100644
--- a/dist/install/modules/antigravity.js
+++ b/dist/install/modules/antigravity.js
@@ -27,7 +27,10 @@ import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite
 // `.agents/skills/bkit-<wf>/SKILL.md` and this module never writes there.
 //
 // Workflow skills delegate subagents natively via `invoke_subagent` (`TypeName: "self"`,
-// `Workspace: "inherit"`), pointing each fresh subagent at `.agents/plugins/bkit/agents/<name>.md`.
+// `Workspace: "inherit"`, `Model: "inherit"`) when the subagent's `model:` / `effort:` pins
+// match the session, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`,
+// `workspace: "inherit"`) across model or effort boundaries, pointing each fresh subagent at
+// `.agents/plugins/bkit/agents/<name>.md`.
 //
 // `.agents/plugins/` may hold consumer plugins, so every sweep here is scoped to the
 // `bkit` plugin directory (and, within it, to `bkit-` prefixed entries).
@@ -196,7 +199,7 @@ export function runAntigravityModule(ctx) {
         detect: "antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).",
         action: "Three things that differ from the other hosts:\n" +
             "1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).\n" +
-            '2. Workflow skills spawn subagents natively with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`) in a fresh conversation, instructing each subagent to read and follow its `.agents/plugins/bkit/agents/<name>.md` prompt file.\n' +
+            '2. Workflow skills use hybrid subagent delegation in fresh contexts, instructing each subagent to read and follow `.agents/plugins/bkit/agents/<name>.md`: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) when the subagent\'s `model:` and `effort:` pins match the session, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) across model or effort boundaries.\n' +
             "3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.",
     });
     // Both hosts installed: Antigravity's skill selector lists TWO sets of bkit-* skills.
@@ -208,7 +211,7 @@ export function runAntigravityModule(ctx) {
             id: "antigravity-codex-skill-overlap",
             severity: "advisory",
             detect: "Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).",
-            action: "In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.",
+            action: "In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.",
         });
     }
 }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 4fcec842f..81d377cdf 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2066 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2068 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>384 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>66 symbols · 4 files"]
@@ -135,13 +135,13 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>210 symbols · 2 files"]
   n_bkit_core_engine_commands -->|504| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|435| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|224| n_bkit_core_engine_install
+  n_bkit_core_engine_commands -->|226| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|187| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|147| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
-  n_bkit_core_engine_checks -->|83| n_bkit_core_engine_install
+  n_bkit_core_engine_checks -->|87| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
-  n_bkit_core_engine_commands -->|42| n_bkit_core_engine_render
+  n_bkit_core_engine_commands -->|43| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|35| n_bkit_core_engine_commands
   n_bkit_core_engine_ledgers -->|20| n_bkit_core_engine_shared
   n_bkit_core_engine_install -->|19| n_bkit_core_engine_checks
@@ -264,7 +264,7 @@ flowchart LR
         n_bkit_core_engine_commands_ci_pins["pins<br/>10 symbols · 1 files"]
         n_bkit_core_engine_commands_ci_push_gate["push-gate<br/>15 symbols · 1 files"]
       end
-      n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>6 symbols · 1 files"]
+      n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>8 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>16 symbols · 1 files"]
       n_bkit_core_engine_commands_lib["lib<br/>88 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 799710621..318a013c5 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -417,3 +417,4 @@
 {"schema":3,"ts":1795928719005,"firstTs":1795927661066,"updates":2,"kind":"failure","key":"template-copies-lint-staged-test-prunes-repo-node-modules","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":[".bkit/core/engine/install/template-copies.integration.test.ts:leaves a staged template copy unchanged under plain lint-staged","vitest.setup.ts:84",".bkit/core/engine/audits/repo/check-dist.integration.test.ts:58","scripts/gate/bkit-check-dist.mjs:88","scripts/graphify/bkit-graphify.sh:352","1113","https://github.com/cbartens/bkit/issues/1113"],"category":"testing","severity":"CRITICAL","status":"CLOSED","summary":"template-copies.integration.test.ts 'leaves a staged template copy unchanged under plain lint-staged' removed every package from the repo's node_modules","description":"The test built a scratch project in the OS temp folder, linked the repo's node_modules into it and ran `pnpm lint-staged` there. The scratch package.json pins no package manager, so Corepack downloaded pnpm 12.23.0 from the registry. That pnpm checked the scratch project's dependencies before the run, found none declared, and removed 184 packages through the link: `Packages: -184`, `Done in 935ms using pnpm v12.23.0`, then `Command \"lint-staged\" not found`. The repo's node_modules/.bin was empty afterwards, so 20 tests of upgrade.integration.test.ts in the same run failed with `tsx not found`, and every other session on the checkout lost its tools. Seen on 2026-11-29 in a run of 47 named test files. Restored with `CI=true pnpm install --frozen-lockfile`.","rootCause":"Two facts together. (1) The test handed a scratch project the repo's real node_modules through a symlink and ran an unpinned `pnpm` in it. (2) vitest.setup.ts points XDG_CACHE_HOME of every test worker at an empty temp folder, and Corepack keeps its cache and its last-known-good version under that variable. With no `packageManager` field and no last-known-good version, Corepack asks the registry for the newest stable pnpm, which was 12.23.0, and that version reconciles dependencies before it runs a script. Not established: why the same test passed earlier on 2026-11-29.","remediation":"Fixed in the test: the scratch project has no node_modules and no package manager runs in it. The test starts the repo's own node_modules/.bin/lint-staged directly, with the repo's .bin on PATH for the prettier task, and asserts that the scratch project has no node_modules after the run. Checked by changing the scratch .prettierignore so it no longer covers the template copies: the test then fails. Three other places still link the whole node_modules into a scratch folder (check-dist.integration.test.ts:58, scripts/gate/bkit-check-dist.mjs:88, scripts/graphify/bkit-graphify.sh:352 and its template copy); none runs a package manager there today."}
 {"schema":3,"ts":1795928719007,"firstTs":1795066518084,"updates":2,"kind":"failure","key":"test-file-script-corepack-could-not-fetch-pnpm-under-parallel-gates","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":[".bkit/core/engine/audits/repo/test-file-script.integration.test.ts","vitest.setup.ts:84","1064-takeover-task-whose","1052","1113"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Flaky: 16 tests of test-file-script.integration.test.ts fail with corepack could not fetch pnpm while other builds run their gates","description":"In build 1064-takeover-task-whose a full gate run started by the holistic fix agent failed 16 tests of test-file-script.integration.test.ts, each because corepack could not fetch pnpm. Two other builds ran their gates at the same time, load average about 20. The same file alone passed 17 of 17 and the workflow's gate re-run passed with no file change.","rootCause":"vitest.setup.ts points XDG_CACHE_HOME of every test worker at an empty temp folder, and Corepack keeps its downloaded pnpm copies under that variable. So every test worker that starts `pnpm` downloads pnpm from the registry again: the pinned 10.34.9 in the repo root, or the newest stable version in a folder with no `packageManager` field. Seen on disk on 2026-11-29: the leftover worker folders `$TMPDIR/bkit-test-xdg-*/cache/node/corepack/v1/pnpm/` held 5 copies of 10.34.9 and 14 copies of 12.23.0. A download that fails under load fails the test.","remediation":"Give test workers a Corepack cache that already holds the pinned pnpm (set COREPACK_HOME in vitest.setup.ts to the real cache), or set COREPACK_DEFAULT_TO_LATEST=0 so an unpinned folder never fetches the newest version; or make the tests start the already-resolved pnpm. Tracked with the other load failures (see references)."}
 {"schema":3,"ts":1795943458982,"firstTs":1795943458982,"updates":1,"kind":"failure","key":"issues-related-exits-80-on-an-unreadable-hit-instead-of-skipping-it","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":[".bkit/core/engine/commands/workflow/issues.ts:relatedVerb",".bkit/core/.bkit/workflows.md","467-design-related-issue-parse-skip-and-note","1113","https://github.com/cbartens/bkit/issues/1113"],"category":"workflow","severity":"LOW","status":"OPEN","summary":"bkit issues related exits 80 and writes nothing when one hit cannot be read, while the docs and decision 467-design-related-issue-parse-skip-and-note say the hit is named and skipped","description":"`relatedVerb` in `.bkit/core/engine/commands/workflow/issues.ts` fetches each hit in a loop and returns exit 80 from the first `fetchIssue` call that throws, before any file is written. `.bkit/core/.bkit/workflows.md` § Related-issues scan says a hit the engine cannot read is named under its heading and skipped, and the run carries on. The decision row `467-design-related-issue-parse-skip-and-note` (owner decision of 2026-10-10) says the same. Found on 2026-11-29 while adding the URL line to the file. Not reproduced in a run: read from the code.","rootCause":"The skip-and-name behaviour was written for the workflow step that read each related issue through the tracker MCP. When the read moved into the engine command, one failed read became exit 80, which sends all hits to the tracker MCP route. That route's line says to fetch all hits and has no instruction for a hit the MCP cannot read either.","remediation":"Owner decides which side is right. Either the command skips an unreadable hit, names it under its heading and carries on (matching the decision), or the docs and the decision row describe the exit 80 route and the workflow's MCP fallback line says what to do with a hit it cannot read."}
+{"schema":3,"ts":1795966595636,"firstTs":1795966595636,"updates":1,"kind":"failure","key":"1125-dogfood-templates-missing-bkit-gate-changed-entry","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"gemini-4-carbon"},"references":["1125","cee3358d9927f84fc5c4f14bbd6d74f93c484e5f",".bkit/templates/scripts/ci/bkit-gate-changed.mjs",".bkit/core/engine/audits/repo/dogfood-templates.test.ts"],"category":"testing","summary":"dogfood-templates.test.ts fails because .bkit/templates/scripts/ci/bkit-gate-changed.mjs has no ADOPTED entry","severity":"MEDIUM","description":"Commit cee3358d9 (feat(1125): ship changed-files gate template and dogfood shared batch runner) added .bkit/templates/scripts/ci/bkit-gate-changed.mjs without adding scripts/ci/bkit-gate-changed.mjs to ADOPTED in .bkit/core/engine/audits/repo/dogfood-templates.test.ts, failing 'every template has an entry, and every entry is a template' when named-path tests run.","rootCause":"Commit cee3358d9 added a new shipped template under .bkit/templates/scripts/ci/ while adopting this repo's tailored copy at scripts/gate/bkit-gate-changed.mjs, without registering scripts/ci/bkit-gate-changed.mjs in ADOPTED.","remediation":"Add a distinct/adopted entry (copyAs: 'scripts/gate/bkit-gate-changed.mjs' or distinct) for 'scripts/ci/bkit-gate-changed.mjs' in .bkit/core/engine/audits/repo/dogfood-templates.test.ts.","status":"OPEN"}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 574343cfd..568d4072b 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -189,3 +189,4 @@
 {"schema":3,"ts":1795596130257,"firstTs":1795596130257,"updates":1,"kind":"knowledge","key":"codex-guardian-reviewer-runs-as-subagents-marked-other-guardian","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"harvest-chat-scan"},"references":["scripts/harvest/bkit-harvest.mjs"],"summary":"Codex's guardian (its safety reviewer) runs as subagent chats whose `session_meta.source.subagent` is `{other: \"guardian\"}`, with no agent type","description":"These subagents carry no `agent_type`, so a reader that names subagents by agent type labels them unknown. Counted as ordinary non-bkit agents, they flip a workflow chat's class away from workflow. They are the host's own reviewer, not agents the user or bkit started.","remediation":"Name them `codex-<other>` and leave host agents such as `codex-guardian` out of the bkit-vs-other agent comparison in `chatClass`.","status":"ACTIVE"}
 {"schema":3,"ts":1795761827706,"firstTs":1795761827706,"updates":1,"kind":"knowledge","key":"fk-referential-action-on-immutability-guarded-table-blocks-deletes","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1113",".bkit/core/docs/templates/bkit-audit-database.md"],"summary":"A foreign key with `ON DELETE SET NULL` or `CASCADE` on a table an immutability trigger guards makes deleting the referenced row fail","description":"Applies when a migration adds a foreign key to an append-only table, such as an audit or event ledger, that a trigger protects from UPDATE and DELETE. Nothing fails when the migration is applied. The failure appears later, when someone deletes a row the ledger points at, and the error names the trigger, not the foreign key.","rootCause":"The referential action is itself a write to the guarded table: `SET NULL` updates the referencing rows and `CASCADE` deletes them. The immutability trigger rejects that write, so the database rolls back the delete of the referenced row.","remediation":"Give an append-only table a plain `uuid` column with no foreign key, and accept that it can hold ids of rows that no longer exist. The database audit template checks for the pattern in Step 11 (Integrity).","status":"ACTIVE"}
 {"schema":3,"ts":1795914778036,"firstTs":1795914778036,"updates":1,"kind":"knowledge","key":"codex-spawn-agent-defaults-fork-turns-to-all","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1111",".bkit/core/engine/render/hosts.ts",".bkit/core/engine/install/modules/codex.ts",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"Codex spawn_agent defaults fork_turns to \"all\", copying the full parent conversation and locking the parent model and reasoning effort","rootCause":"Codex MultiAgentV2 spawn_agent defaults fork_turns to \"all\" when omitted, and .codex/agents/*.toml exposes no fork_turns config key; full-history forks copy the parent thread history and ignore role model and reasoning_effort overrides.","remediation":"Rewrite Agent tool invocations in rendered Codex workflow skills (.agents/skills/bkit-*/SKILL.md) via applyCodexToolRewrites to spawn_agent with fork_turns: \"none\" and include the Subagent spawns protocol bullet covering retries and re-asks while keeping followup_task for continuations."}
+{"schema":3,"ts":1795966595889,"firstTs":1795966595889,"updates":1,"kind":"knowledge","key":"bkit-generate-graph-refresh-reads-index-not-worktree","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"gemini-4-carbon"},"references":["1121","package.json","scripts/graphify/bkit-graphify.sh","docs/capabilities.md","DETAILS.md"],"summary":"pnpm bkit:generate runs bkit:graph:refresh against git write-tree (the index), reverting unstaged docs/capabilities.md and DETAILS.md in subagent steps where git add is forbidden","description":"bkit-build-plan-tasks forbids git add and git commit, then runs pnpm bkit:generate after code edits. Because bkit:graph:refresh builds in a throwaway checkout of git write-tree (the staged index) rather than the working tree, running pnpm bkit:generate with an unstaged worktree overwrites docs/capabilities.md and DETAILS.md with HEAD's graph.","rootCause":"scripts/graphify/bkit-graphify.sh refresh reads git write-tree so human pre-commit runs exclude unrelated unstaged edits, whereas build subagents leave all code edits unstaged for bkit steps finish.","remediation":"After pnpm bkit:generate in an unstaged subagent step, run bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check so docs/capabilities.md and DETAILS.md match the working tree before bkit steps finish commits them."}
