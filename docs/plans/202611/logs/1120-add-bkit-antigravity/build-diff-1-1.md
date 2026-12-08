diff --git a/.bkit/cli.md b/.bkit/cli.md
index 3c6c8ba5a..c94ce2d96 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -68,6 +68,7 @@ First install, upgrade and uninstall: `.bkit/install.md`. Upgrade prompt to past
 | `bkit status` | — | Current host and provider. Writes nothing. Exits 0. |
 | `bkit cursor` | — | Launch Cursor with .bkit/.env loaded into its environment. |
 | `bkit opencode` | — | Launch the OpenCode desktop app with .bkit/.env loaded. |
+| `bkit antigravity` | — | Launch Google Antigravity with .bkit/.env loaded. |
 | `bkit comply` | `--phase=<phase>` | Compliance grader for one workflow phase; appends stats rows. Exits 0. |
 | `bkit telemetry summary` | `--phase=<workflow>` | One workflow run's metrics against the median of the previous five. Exits 0. |
 | `bkit stats` | — | This repo's stats report, written to .bkit/stats.md. Exits 0. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index ae32c1f46..713aae955 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -68,6 +68,7 @@ First install, upgrade and uninstall: `.bkit/install.md`. Upgrade prompt to past
 | `bkit status` | — | Current host and provider. Writes nothing. Exits 0. |
 | `bkit cursor` | — | Launch Cursor with .bkit/.env loaded into its environment. |
 | `bkit opencode` | — | Launch the OpenCode desktop app with .bkit/.env loaded. |
+| `bkit antigravity` | — | Launch Google Antigravity with .bkit/.env loaded. |
 | `bkit comply` | `--phase=<phase>` | Compliance grader for one workflow phase; appends stats rows. Exits 0. |
 | `bkit telemetry summary` | `--phase=<workflow>` | One workflow run's metrics against the median of the previous five. Exits 0. |
 | `bkit stats` | — | This repo's stats report, written to .bkit/stats.md. Exits 0. |
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index c1e61ee15..54236c936 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -86,25 +86,27 @@ A new host needs a row in the table above, a `run<Host>Module` (`.bkit/core/engi
 
 ---
 
-## macOS GUI-isolation — `bkit cursor` / `bkit opencode`
+## macOS GUI-isolation — `bkit cursor` / `bkit opencode` / `bkit antigravity`
 
-**Root cause:** macOS GUI apps (Dock / Finder / Spotlight) run under `launchd`, and they do not inherit the login shell's env. `direnv` exports from `.bkit/.env` stay in the shell. Token placeholders (`${BKIT_GH_TOKEN}` in `.cursor/mcp.json`, `{env:BKIT_OPENCODE_API_KEY}` in `.opencode/opencode.json`) then resolve empty, and MCP auth fails.
+**Root cause:** macOS GUI apps (Dock / Finder / Spotlight) run under `launchd`, and they do not inherit the login shell's env. `direnv` exports from `.bkit/.env` stay in the shell. Token placeholders (`${BKIT_GH_TOKEN}` in `.cursor/mcp.json`, `{env:BKIT_OPENCODE_API_KEY}` in `.opencode/opencode.json`) and subprocess credentials (`BKIT_GH_TOKEN` in Antigravity `run_command` calls and stdio MCP servers) then resolve empty, and CLI or MCP auth fails.
 
 **Shared service env (OpenCode):** `{env:…}` in `.opencode/opencode.json` resolves in OpenCode's background service. That service is machine-global, one per user, and its env is fixed when the service starts. A repo-local direnv `.env` is invisible to it (one repo's `apps/web/.env.local` never reaches another), and the service env is the union of every repo's MCP tokens. To add or rotate a token, source it, then run `opencode service restart`.
 
-**Fix — launcher verbs:** `bkit cursor` / `bkit opencode` exec the app binary with `.bkit/.env` merged into the child env. The fix is dynamic and per-repo, and it keeps no global state.
+**Fix — launcher verbs:** `bkit cursor` / `bkit opencode` / `bkit antigravity` exec the app binary with `.bkit/.env` merged into the child env. The fix is dynamic and per-repo, and it keeps no global state.
 
 ```
-bkit cursor    # /Applications/Cursor.app/Contents/MacOS/Cursor
-bkit opencode  # /Applications/opencode.app/Contents/MacOS/opencode
+bkit cursor       # /Applications/Cursor.app/Contents/MacOS/Cursor
+bkit opencode     # /Applications/opencode.app/Contents/MacOS/opencode
+bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
-- **Quit first.** A running instance keeps its launch-time env, so the app must be exec'd again.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` for non-standard paths.
+- **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
+- **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
 
-**`bkit doctor` check:** reports each `.bkit/.env` key that has a non-empty value in the file but is absent from `process.env`, which marks a Dock / Finder session. Its advisory points to `bkit cursor` / `bkit opencode`.
+**`bkit doctor` check:** reports each `.bkit/.env` key that has a non-empty value in the file but is absent from `process.env`, which marks a Dock / Finder session. Its advisory points to `bkit cursor` / `bkit opencode` / `bkit antigravity`.
 
 **launchctl fallback (opt-in, not recommended):** it exposes the key to every app in the login session, not only the intended one, and the key does not persist across reboots. It needs a manual re-run after each restart, and manual rotation and removal, so prefer the launcher verbs.
 
@@ -563,15 +565,25 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 
 ### MCP config asymmetry — GitHub tracker
 
-Both hosts use the same `mcpServers` shape, in different files:
+Claude and Cursor use the same `mcpServers` shape in project files, while Antigravity uses user-scoped setup:
 
 <!-- prettier-ignore -->
 | Host | File | Written by |
 | --- | --- | --- |
 | Claude | `.mcp.json` at repo root | `bkit install --tracker=github` writes the `github` entry |
 | Cursor | `.cursor/mcp.json` | `bkit install --tracker=github` writes the same `mcpServers.github` block |
+| Antigravity | `~/.gemini/config/mcp_config.json` (user-scoped) | Not written by `bkit install --antigravity` — register via `agy mcp add` or Marketplace plugin account sign-in |
 
-Both: `"type": "http"`, `"url": "https://api.githubcopilot.com/mcp/"`, `"headers": { "Authorization": "Bearer ${BKIT_GH_TOKEN}", "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions" }`. `${BKIT_GH_TOKEN}` is read at session start, so it must be in the shell (local) or the dashboard env (cloud). See `.bkit/cloud.md` § MCP issue-tracker integration for the full JSON.
+Claude and Cursor: `"type": "http"`, `"url": "https://api.githubcopilot.com/mcp/"`, `"headers": { "Authorization": "Bearer ${BKIT_GH_TOKEN}", "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions" }`. `${BKIT_GH_TOKEN}` is read at session start, so it must be in the shell (local) or the dashboard env (cloud). See `.bkit/cloud.md` § MCP issue-tracker integration for the full JSON.
+
+**Antigravity (`bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json`):** Antigravity plugin `mcp_config.json` does not expand OS environment variables (`${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually), drops `"type": "http"`, and shares one global MCP server namespace. Register the GitHub tracker server in `~/.gemini/config/mcp_config.json` from a `direnv`-loaded shell, or use Marketplace plugin account sign-in where offered:
+
+```bash
+agy mcp add \
+  --header "Authorization: Bearer $BKIT_GH_TOKEN" \
+  --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" \
+  github https://api.githubcopilot.com/mcp/
+```
 
 **bkit owns one entry per file.** In `.mcp.json` / `.cursor/mcp.json` bkit owns only `mcpServers.<tracker>`.
 
diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index 26a3893f6..202cceea6 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -437,6 +437,24 @@ describe("SETUP_TIPS — detection", () => {
     expect(tip("cursor-files").fires(cwd)).toBe(true);
   });
 
+  it("launchd tip fires on antigravity-only install", () => {
+    fs.rmSync(path.join(cwd, ".claude"), { recursive: true });
+    vi.stubEnv("CI", "");
+    vi.stubEnv("CLAUDE_CODE_REMOTE", "");
+    vi.stubEnv("CURSOR_REMOTE_AGENT", "");
+    const origPlatform = Object.getOwnPropertyDescriptor(process, "platform")!;
+    Object.defineProperty(process, "platform", { ...origPlatform, value: "darwin" });
+    try {
+      expect(tip("launchd").fires(cwd)).toBe(false);
+      write(".agents/plugins/bkit/plugin.json", "{}");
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
diff --git a/.bkit/core/engine/checks/tips/catalogue.ts b/.bkit/core/engine/checks/tips/catalogue.ts
index 5351aba93..45fd134ec 100644
--- a/.bkit/core/engine/checks/tips/catalogue.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.ts
@@ -584,7 +584,10 @@ export const SETUP_TIPS: readonly SetupTip[] = [
     fires: (cwd) => {
       if (process.platform !== "darwin" || isCloudOrCi()) return false;
       const h = hosts(cwd);
-      return (h.has("cursor") || h.has("opencode")) && !exists(cwd, "scripts/launchd");
+      return (
+        (h.has("cursor") || h.has("opencode") || h.has("antigravity")) &&
+        !exists(cwd, "scripts/launchd")
+      );
     },
   },
 ];
diff --git a/.bkit/core/engine/cli.test.ts b/.bkit/core/engine/cli.test.ts
index 767022455..5108c7b95 100644
--- a/.bkit/core/engine/cli.test.ts
+++ b/.bkit/core/engine/cli.test.ts
@@ -7,6 +7,7 @@
 
 import { describe, expect, it, vi } from "vitest";
 import {
+  main,
   parseArgs,
   printUsage,
   resolveModules,
@@ -564,6 +565,38 @@ describe("parseArgs — launcher verbs", () => {
     const msg = expectExit(() => parseArgs(["opencode", "--openrouter"]));
     expect(msg).toMatch(/takes no flags/);
   });
+
+  it("routes antigravity verb to launchApp", async () => {
+    expect(CLASSIC_VERBS.has("antigravity")).toBe(true);
+
+    const parsed = parseArgs(["antigravity"]);
+    expect(parsed.verb).toBe("antigravity");
+    expect(parsed.moduleFlags.size).toBe(0);
+
+    const flagMsg = expectExit(() => parseArgs(["antigravity", "--claude"]));
+    expect(flagMsg).toContain("`bkit antigravity` takes no flags");
+
+    const origArgv = process.argv;
+    process.argv = ["node", "cli.js", "antigravity"];
+    vi.stubEnv("BKIT_ANTIGRAVITY_BIN", "/nonexistent/antigravity-bin-xyz");
+    const exitSpy = vi.spyOn(process, "exit").mockImplementation((_code) => {
+      throw new Error("process.exit called");
+    });
+    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
+    try {
+      await expect(main()).rejects.toThrow("process.exit called");
+      expect(exitSpy).toHaveBeenCalledWith(1);
+      const errText = errorSpy.mock.calls.map((c) => String(c[0])).join("\n");
+      expect(errText).toMatch(/antigravity binary not found/i);
+      expect(errText).toContain("/nonexistent/antigravity-bin-xyz");
+      expect(errText).toContain("BKIT_ANTIGRAVITY_BIN");
+    } finally {
+      process.argv = origArgv;
+      vi.unstubAllEnvs();
+      exitSpy.mockRestore();
+      errorSpy.mockRestore();
+    }
+  });
 });
 
 describe("printUsage — launcher verbs in help text", () => {
@@ -604,6 +637,16 @@ describe("printUsage — launcher verbs in help text", () => {
     expect(output).toContain("launchd template set");
     expect(output).toContain("`.bkit/templates.md` § Launchd GUI environment");
   });
+
+  it("documents bkit antigravity, BKIT_ANTIGRAVITY_BIN and native subagent delegation in help text", () => {
+    const output = usage();
+    expect(output).toMatch(/bkit antigravity\s/);
+    expect(output).toContain("BKIT_ANTIGRAVITY_BIN");
+    expect(output).toContain("invoke_subagent");
+    expect(output).toContain("swarm");
+    expect(output).not.toContain("There is no native");
+    expect(output).not.toContain("in-session");
+  });
 });
 
 describe("printUsage — status + opencode in help text", () => {
diff --git a/.bkit/core/engine/cli.ts b/.bkit/core/engine/cli.ts
index 0a64a0815..d3f7c69e8 100644
--- a/.bkit/core/engine/cli.ts
+++ b/.bkit/core/engine/cli.ts
@@ -51,6 +51,7 @@ export const CLASSIC_VERBS: ReadonlySet<string> = new Set([
   "tips",
   "cursor",
   "opencode",
+  "antigravity",
   "help",
 ]);
 
@@ -63,6 +64,7 @@ export type Verb =
   | "upgrade"
   | "cursor"
   | "opencode"
+  | "antigravity"
   | "comply"
   | "stats"
   | "telemetry"
@@ -271,7 +273,7 @@ export function parseArgs(argv: string[]): ParsedArgs {
   } else if (firstArg === "tips") {
     verb = "tips";
     args.shift();
-  } else if (firstArg === "cursor" || firstArg === "opencode") {
+  } else if (firstArg === "cursor" || firstArg === "opencode" || firstArg === "antigravity") {
     verb = firstArg as Verb;
     args.shift();
     // Launcher verbs take no flags — reject any remaining args up-front.
@@ -728,6 +730,16 @@ export const CLASSIC_VERB_HELP: readonly ClassicVerbHelp[] = [
       "Override binary path via BKIT_OPENCODE_BIN=<path>.",
     ],
   },
+  {
+    verb: "antigravity",
+    args: "",
+    summary: "Launch Google Antigravity with .bkit/.env loaded.",
+    flags: [],
+    detail: [
+      "Same as `bkit cursor` but for the Google Antigravity app.",
+      "Override binary path via BKIT_ANTIGRAVITY_BIN=<path>.",
+    ],
+  },
   {
     verb: "comply",
     args: "--phase=<phase>",
@@ -840,9 +852,9 @@ Module flags (composable; symmetric install ↔ uninstall):
                   on one gateway (google). Installs as a workspace PLUGIN at
                   .agents/plugins/bkit/ — plugin.json + skills/bkit-*/SKILL.md (workflow
                   skills) + agents/bkit-*.md (subagent prompts) + hooks.json + hooks/*.cjs,
-                  keeping .agents/ root Codex's. Plus root GEMINI.md. There is no native
-                  subagent tool: the orchestrator loads each prompt with view_file and runs
-                  it in-session.
+                  keeping .agents/ root Codex's. Plus root GEMINI.md. Workflow skills
+                  delegate over .agents/plugins/bkit/agents/bkit-*.md via native
+                  invoke_subagent (TypeName: "self", Workspace: "inherit") and swarm.
 
 Dependency updaters (copy an example and own it):
   .bkit/templates/.github/renovate.json5
@@ -907,16 +919,18 @@ Examples:
   bkit uninstall --claude                     Remove the claude host only (core kept).
   bkit cursor                                 Launch Cursor with .bkit/.env (MCP tokens).
   bkit opencode                               Launch opencode with .bkit/.env (API key).
+  bkit antigravity                            Launch Antigravity with .bkit/.env (MCP/CLI tokens).
 
 macOS GUI-isolation note (launchctl fallback):
-  If you prefer launching via the Dock/Spotlight instead of \`bkit cursor\` / \`bkit opencode\`,
-  make the tokens visible to launchd-launched GUI apps with a one-shot setenv (does NOT
-  survive reboot — must re-run after each restart):
+  If you prefer launching via the Dock/Spotlight instead of \`bkit cursor\` / \`bkit opencode\` /
+  \`bkit antigravity\`, make the tokens visible to launchd-launched GUI apps with a one-shot
+  setenv (does NOT survive reboot — must re-run after each restart):
     launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"
     launchctl setenv BKIT_OPENCODE_API_KEY "$BKIT_OPENCODE_API_KEY"   # etc.
   For a persistent approach that re-reads the tokens file on every change, copy the
   launchd template set (see \`.bkit/templates.md\` § Launchd GUI environment). Rotation
-  then needs no re-bootstrap — prefer \`bkit cursor\` / \`bkit opencode\` for the dynamic model.
+  then needs no re-bootstrap — prefer \`bkit cursor\` / \`bkit opencode\` / \`bkit antigravity\`
+  for the dynamic model.
 
 Docs: https://github.com/cbartens/bkit/blob/main/README.md` + commandsUsage(),
   );
@@ -1029,7 +1043,7 @@ export async function main() {
   // Launcher verbs — exec the GUI app binary with .bkit/.env merged into the env
   // so that MCP token placeholders (BKIT_GH_TOKEN, BKIT_OPENCODE_API_KEY, …) resolve correctly
   // even when launched from the Dock/Finder (macOS GUI-isolation).
-  if (verb === "cursor" || verb === "opencode") {
+  if (verb === "cursor" || verb === "opencode" || verb === "antigravity") {
     await launchApp(verb, process.cwd());
     return;
   }
diff --git a/.bkit/core/engine/commands/install/doctor.ts b/.bkit/core/engine/commands/install/doctor.ts
index 86b24a91c..ddd6880d7 100644
--- a/.bkit/core/engine/commands/install/doctor.ts
+++ b/.bkit/core/engine/commands/install/doctor.ts
@@ -262,7 +262,7 @@ export async function runDoctor(
   // file but absent or empty in process.env. This happens when the app was launched
   // via Dock/Finder (launchd) rather than from a direnv-active terminal — the env
   // vars never make it into the process. The finding points at `bkit cursor` /
-  // `bkit opencode`.
+  // `bkit opencode` / `bkit antigravity`.
   const bkitEnvPath = path.join(process.cwd(), ".bkit", ".env");
   if (fs.existsSync(bkitEnvPath)) {
     const fileVars = new Map(parseDotenv(fs.readFileSync(bkitEnvPath, "utf-8")));
@@ -280,7 +280,7 @@ export async function runDoctor(
           `${LOG_PREFIX} inherit the login shell / direnv env):\n` +
           guiMissing.map((k) => `${LOG_PREFIX}   ${k}`).join("\n") +
           "\n" +
-          `${LOG_PREFIX} Fix: launch the app via \`bkit cursor\` or \`bkit opencode\` — these\n` +
+          `${LOG_PREFIX} Fix: launch the app via \`bkit cursor\`, \`bkit opencode\` or \`bkit antigravity\` — these\n` +
           `${LOG_PREFIX} verbs exec the binary directly with .bkit/.env merged in.`,
       );
     } else {
diff --git a/.bkit/core/engine/commands/launch.test.ts b/.bkit/core/engine/commands/launch.test.ts
index 064636c15..de6aac598 100644
--- a/.bkit/core/engine/commands/launch.test.ts
+++ b/.bkit/core/engine/commands/launch.test.ts
@@ -6,7 +6,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
-// Mock node:child_process before importing launch.ts (Vitest hoists vi.mock calls).
+// Mock node:child_process and node:fs.existsSync before importing launch.ts (Vitest hoists vi.mock calls).
 const mockSpawnSync = vi.fn();
 const mockSpawn = vi.fn();
 vi.mock("node:child_process", () => ({
@@ -14,6 +14,16 @@ vi.mock("node:child_process", () => ({
   spawn: (...args: unknown[]) => mockSpawn(...args),
 }));
 
+const mockExistsSync = vi.hoisted(() => ({
+  override: undefined as ((p: fs.PathLike) => boolean) | undefined,
+}));
+vi.mock("node:fs", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("node:fs")>();
+  const existsSync: typeof actual.existsSync = (p) =>
+    mockExistsSync.override ? mockExistsSync.override(p) : actual.existsSync(p);
+  return { ...actual, existsSync, default: { ...actual, existsSync } };
+});
+
 import {
   loadBkitEnv,
   resolveBinaryPath,
@@ -38,6 +48,7 @@ beforeEach(() => {
 });
 
 afterEach(() => {
+  mockExistsSync.override = undefined;
   fs.rmSync(tmpDir, { recursive: true, force: true });
   vi.restoreAllMocks();
 });
@@ -472,3 +483,87 @@ describe("launchApp — env merge from .bkit/.env", () => {
     vi.restoreAllMocks();
   });
 });
+
+describe("launchApp — antigravity launcher", () => {
+  it("resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env", async () => {
+    const defaultMacPath = "/Applications/Antigravity.app/Contents/MacOS/Antigravity";
+    mockExistsSync.override = (p) => p === defaultMacPath;
+    expect(resolveBinaryPath("antigravity", {})).toEqual({ binPath: defaultMacPath });
+
+    mockExistsSync.override = () => false;
+    const missingDefault = resolveBinaryPath("antigravity", {});
+    expect(missingDefault).toMatchObject({
+      error: expect.stringContaining(defaultMacPath),
+    });
+    expect(missingDefault).toMatchObject({
+      error: expect.stringContaining("BKIT_ANTIGRAVITY_BIN"),
+    });
+
+    mockExistsSync.override = undefined;
+    const missingOverride = resolveBinaryPath("antigravity", {
+      BKIT_ANTIGRAVITY_BIN: "/nonexistent/Antigravity-xyz",
+    });
+    expect(missingOverride).toMatchObject({
+      error: expect.stringContaining("BKIT_ANTIGRAVITY_BIN"),
+    });
+
+    const fakeBin = makeFakeBin("fake-antigravity");
+    expect(resolveBinaryPath("antigravity", { BKIT_ANTIGRAVITY_BIN: fakeBin })).toEqual({
+      binPath: fakeBin,
+    });
+
+    const origEnv = process.env["BKIT_ANTIGRAVITY_BIN"];
+    process.env["BKIT_ANTIGRAVITY_BIN"] = fakeBin;
+    writeBkitEnv("MY_SECRET_TOKEN=antigravity-secret");
+    mockSpawnSync.mockReturnValue({ status: 1, stdout: "", stderr: "" });
+    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
+    try {
+      await launchApp("antigravity", tmpDir);
+      expect(mockSpawnSync).toHaveBeenCalledTimes(1);
+      expect(mockSpawn).toHaveBeenCalledTimes(1);
+      const [calledCmd, capturedArgs, capturedOpts] = mockSpawn.mock.calls[0]!;
+      expect(calledCmd).toBe(fakeBin);
+      expect(capturedArgs).toEqual([]);
+      expect(capturedOpts).toMatchObject({
+        cwd: tmpDir,
+        detached: true,
+        stdio: "ignore",
+      });
+      expect((capturedOpts as { env?: Record<string, string> }).env?.["MY_SECRET_TOKEN"]).toBe(
+        "antigravity-secret",
+      );
+    } finally {
+      restoreEnv("BKIT_ANTIGRAVITY_BIN", origEnv);
+      logSpy.mockRestore();
+    }
+  });
+
+  it("antigravity warns with Cmd+Q when already running without probing opencode serve", async () => {
+    const fakeBin = makeFakeBin("fake-antigravity-running");
+    const origEnv = process.env["BKIT_ANTIGRAVITY_BIN"];
+    process.env["BKIT_ANTIGRAVITY_BIN"] = fakeBin;
+    mockSpawnSync.mockReturnValue({ status: 0, stdout: "99999\n", stderr: "" });
+    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
+    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
+    try {
+      await launchApp("antigravity", tmpDir);
+      expect(mockSpawnSync).toHaveBeenCalledTimes(1);
+      expect(mockSpawnSync).toHaveBeenCalledWith("pgrep", ["-f", fakeBin], expect.anything());
+      expect(warnSpy).toHaveBeenCalledTimes(1);
+      const msg = String(warnSpy.mock.calls[0]![0]);
+      expect(msg).toMatch(/antigravity is already running/i);
+      expect(msg).toContain("Cmd+Q");
+      expect(msg).toContain("pnpm bkit antigravity");
+      expect(msg).not.toMatch(/opencode serve|shared background server/i);
+      expect(mockSpawn).toHaveBeenCalledTimes(1);
+      const [calledCmd, capturedArgs, capturedOpts] = mockSpawn.mock.calls[0]!;
+      expect(calledCmd).toBe(fakeBin);
+      expect(capturedArgs).toEqual([]);
+      expect(capturedOpts).toMatchObject({ cwd: tmpDir, detached: true, stdio: "ignore" });
+    } finally {
+      restoreEnv("BKIT_ANTIGRAVITY_BIN", origEnv);
+      warnSpy.mockRestore();
+      logSpy.mockRestore();
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/launch.ts b/.bkit/core/engine/commands/launch.ts
index 398109053..f0234f25a 100644
--- a/.bkit/core/engine/commands/launch.ts
+++ b/.bkit/core/engine/commands/launch.ts
@@ -1,4 +1,4 @@
-// commands/launch.ts — `bkit cursor` / `bkit opencode` launcher verbs.
+// commands/launch.ts — `bkit cursor` / `bkit opencode` / `bkit antigravity` launcher verbs.
 //
 // Resolves .bkit/.env in the current repo root, merges it over process.env,
 // and exec's the GUI app binary directly so it inherits the per-repo token set.
@@ -10,19 +10,21 @@ import * as path from "node:path";
 import { spawnSync, spawn } from "node:child_process";
 import { parseDotenv } from "../install/cloud-env.js";
 
-export type LaunchApp = "cursor" | "opencode";
+export type LaunchApp = "cursor" | "opencode" | "antigravity";
 
 /**
- * Default binary paths. Override via BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN env vars.
+ * Default binary paths. Override via BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN / BKIT_ANTIGRAVITY_BIN env vars.
  */
 const DEFAULT_BINARY: Record<LaunchApp, string> = {
   cursor: "/Applications/Cursor.app/Contents/MacOS/Cursor",
   opencode: "/Applications/opencode.app/Contents/MacOS/opencode",
+  antigravity: "/Applications/Antigravity.app/Contents/MacOS/Antigravity",
 };
 
 const BINARY_OVERRIDE_ENV: Record<LaunchApp, string> = {
   cursor: "BKIT_CURSOR_BIN",
   opencode: "BKIT_OPENCODE_BIN",
+  antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
 
 /**
@@ -50,7 +52,7 @@ export function loadBkitEnv(repoRoot: string, baseEnv: NodeJS.ProcessEnv): NodeJ
 
 /**
  * Resolve the binary path for `app`:
- *   1. Override env var (BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN)
+ *   1. Override env var (BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN / BKIT_ANTIGRAVITY_BIN)
  *   2. Default path
  * Returns the path string if found, or null with a user-visible error message.
  */
@@ -145,8 +147,8 @@ export async function launchApp(app: LaunchApp, cwd: string): Promise<void> {
     );
   }
 
-  // Cursor: pass repo dir so it opens the folder. opencode: no positional needed
-  // (it reads opencode.json from cwd, and cwd is inherited via { cwd } spawn option).
+  // Cursor: pass repo dir so it opens the folder. opencode / antigravity: no positional needed
+  // (cwd is inherited via { cwd } spawn option).
   const args = app === "cursor" ? [cwd] : [];
 
   const child = spawn(binPath, args, {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 8799e9fb1..e72d60dd7 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,4 @@
 {"schema":3,"ts":1795686794647,"kind":"friction","key":"build-optional-skill-installer-scope","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-install-skills"},"category":"permission-prompt","description":"The build skills helper attempted an optional Node.js skill installation beyond its report-only assignment. Automatic approval declined the installer. The manager confirmed using the installed skills.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794648,"kind":"friction","key":"build-local-instructions-reconcile-after-workflow-edit","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"Workflow generation stopped at new and obsolete local instruction entries. The scoped brief required a manager exception before reconciling those entries. Restoring the shared phrase kept its carrier list intact.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794649,"kind":"friction","key":"build-helper-fallback-during-active-test-run","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"The 20-minute helper timer expired while the changed-file tests were running. The resumed helper reused the original test process and preserved the five completed tasks.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1795948319183,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":2,"lastConfirmed":1795948319183}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 880a7213d..2c9527736 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -86,25 +86,27 @@ A new host needs a row in the table above, a `run<Host>Module` (`.bkit/core/engi
 
 ---
 
-## macOS GUI-isolation — `bkit cursor` / `bkit opencode`
+## macOS GUI-isolation — `bkit cursor` / `bkit opencode` / `bkit antigravity`
 
-**Root cause:** macOS GUI apps (Dock / Finder / Spotlight) run under `launchd`, and they do not inherit the login shell's env. `direnv` exports from `.bkit/.env` stay in the shell. Token placeholders (`${BKIT_GH_TOKEN}` in `.cursor/mcp.json`, `{env:BKIT_OPENCODE_API_KEY}` in `.opencode/opencode.json`) then resolve empty, and MCP auth fails.
+**Root cause:** macOS GUI apps (Dock / Finder / Spotlight) run under `launchd`, and they do not inherit the login shell's env. `direnv` exports from `.bkit/.env` stay in the shell. Token placeholders (`${BKIT_GH_TOKEN}` in `.cursor/mcp.json`, `{env:BKIT_OPENCODE_API_KEY}` in `.opencode/opencode.json`) and subprocess credentials (`BKIT_GH_TOKEN` in Antigravity `run_command` calls and stdio MCP servers) then resolve empty, and CLI or MCP auth fails.
 
 **Shared service env (OpenCode):** `{env:…}` in `.opencode/opencode.json` resolves in OpenCode's background service. That service is machine-global, one per user, and its env is fixed when the service starts. A repo-local direnv `.env` is invisible to it (one repo's `apps/web/.env.local` never reaches another), and the service env is the union of every repo's MCP tokens. To add or rotate a token, source it, then run `opencode service restart`.
 
-**Fix — launcher verbs:** `bkit cursor` / `bkit opencode` exec the app binary with `.bkit/.env` merged into the child env. The fix is dynamic and per-repo, and it keeps no global state.
+**Fix — launcher verbs:** `bkit cursor` / `bkit opencode` / `bkit antigravity` exec the app binary with `.bkit/.env` merged into the child env. The fix is dynamic and per-repo, and it keeps no global state.
 
 ```
-bkit cursor    # /Applications/Cursor.app/Contents/MacOS/Cursor
-bkit opencode  # /Applications/opencode.app/Contents/MacOS/opencode
+bkit cursor       # /Applications/Cursor.app/Contents/MacOS/Cursor
+bkit opencode     # /Applications/opencode.app/Contents/MacOS/opencode
+bkit antigravity  # /Applications/Antigravity.app/Contents/MacOS/Antigravity
 ```
 
-- **Quit first.** A running instance keeps its launch-time env, so the app must be exec'd again.
-- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` for non-standard paths.
+- **Quit first.** A running instance keeps its launch-time env, so quit the app (`Cmd+Q`) before re-running the verb.
+- **Binary override:** `BKIT_CURSOR_BIN=<path>` / `BKIT_OPENCODE_BIN=<path>` / `BKIT_ANTIGRAVITY_BIN=<path>` for non-standard paths.
 - **Cursor:** the verb passes the repo `cwd` as a positional argument.
 - **OpenCode:** the verb passes no positional argument, and OpenCode reads `opencode.json` from `cwd`.
+- **Antigravity:** the verb spawns detached with no positional argument and `cwd` inherited, so `run_command` subprocesses and stdio MCP servers inherit `.bkit/.env`.
 
-**`bkit doctor` check:** reports each `.bkit/.env` key that has a non-empty value in the file but is absent from `process.env`, which marks a Dock / Finder session. Its advisory points to `bkit cursor` / `bkit opencode`.
+**`bkit doctor` check:** reports each `.bkit/.env` key that has a non-empty value in the file but is absent from `process.env`, which marks a Dock / Finder session. Its advisory points to `bkit cursor` / `bkit opencode` / `bkit antigravity`.
 
 **launchctl fallback (opt-in, not recommended):** it exposes the key to every app in the login session, not only the intended one, and the key does not persist across reboots. It needs a manual re-run after each restart, and manual rotation and removal, so prefer the launcher verbs.
 
@@ -563,15 +565,25 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 
 ### MCP config asymmetry — GitHub tracker
 
-Both hosts use the same `mcpServers` shape, in different files:
+Claude and Cursor use the same `mcpServers` shape in project files, while Antigravity uses user-scoped setup:
 
 <!-- prettier-ignore -->
 | Host | File | Written by |
 | --- | --- | --- |
 | Claude | `.mcp.json` at repo root | `bkit install --tracker=github` writes the `github` entry |
 | Cursor | `.cursor/mcp.json` | `bkit install --tracker=github` writes the same `mcpServers.github` block |
+| Antigravity | `~/.gemini/config/mcp_config.json` (user-scoped) | Not written by `bkit install --antigravity` — register via `agy mcp add` or Marketplace plugin account sign-in |
 
-Both: `"type": "http"`, `"url": "https://api.githubcopilot.com/mcp/"`, `"headers": { "Authorization": "Bearer ${BKIT_GH_TOKEN}", "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions" }`. `${BKIT_GH_TOKEN}` is read at session start, so it must be in the shell (local) or the dashboard env (cloud). See `.bkit/cloud.md` § MCP issue-tracker integration for the full JSON.
+Claude and Cursor: `"type": "http"`, `"url": "https://api.githubcopilot.com/mcp/"`, `"headers": { "Authorization": "Bearer ${BKIT_GH_TOKEN}", "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions" }`. `${BKIT_GH_TOKEN}` is read at session start, so it must be in the shell (local) or the dashboard env (cloud). See `.bkit/cloud.md` § MCP issue-tracker integration for the full JSON.
+
+**Antigravity (`bkit install --antigravity` writes no `.agents/plugins/bkit/mcp_config.json`):** Antigravity plugin `mcp_config.json` does not expand OS environment variables (`${BKIT_GH_TOKEN}` in `headers` is sent literally unless declared in `variables`, which starts the plugin disabled until filled in manually), drops `"type": "http"`, and shares one global MCP server namespace. Register the GitHub tracker server in `~/.gemini/config/mcp_config.json` from a `direnv`-loaded shell, or use Marketplace plugin account sign-in where offered:
+
+```bash
+agy mcp add \
+  --header "Authorization: Bearer $BKIT_GH_TOKEN" \
+  --header "X-MCP-Toolsets: context,issues,pull_requests,repos,users,projects,actions" \
+  github https://api.githubcopilot.com/mcp/
+```
 
 **bkit owns one entry per file.** In `.mcp.json` / `.cursor/mcp.json` bkit owns only `mcpServers.<tracker>`.
 
diff --git a/.bkit/version b/.bkit/version
index 814c6e60b..7cc46b151 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "8d62c438ca6293483e6c752e9864d8123a0fa642906dfb15bc08b09a3b224b92",
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
     ".bkit/jsonl.md": "b85a8ecb669b22d9b205fcee957bdfcecb6519e8a3c0c715039807b421984d3c",
-    ".bkit/providers.md": "05496ec6304c579258a4f0f9c430dc78287754644e571fc0dc0bde6cdab47058",
+    ".bkit/providers.md": "cd813cfaad30820555165a9b8cce07232c7b6e3b1599522e1677a10253d14c9a",
     ".bkit/prompts.md": "204abf40c98d9717a7ce6d75affe6bc6dda372d409d575aa272f4d50270ac6c3",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
     ".bkit/workflows.md": "ff39c836ab6477e83c87dab94d81702692f080767f4e8243ad3c488cc4245b37",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "ef7b8598e4c3c2fb365fbb7e32a8a308fb5108d8a8bbd079a2acb46ac6a1a515",
+    ".bkit/cli.md": "e234f4e5ad4ba94db98b1ae8b53f8d4a1c627f53c68c4720d418e8e59b27fe12",
     ".claude/agents/bkit-build-plan-tests.md": "05e5bc19fbe25f4669cf21a7a6afb8519c5f4d6219cfab36d4a7fa337c7abd5c",
     ".cursor/agents/bkit-build-plan-tests.md": "0360521bba854776e98d811c9f0b2120f5ec1aa4e4357cf262215cbba435e900",
     ".opencode/agents/bkit-build-plan-tests.md": "2d85550805e6736b0f7fa80b49a2d8a1ab701589873141fb38353153c84ec325",
diff --git a/dist/checks/tips/catalogue.js b/dist/checks/tips/catalogue.js
index f87c84276..107c3359f 100644
--- a/dist/checks/tips/catalogue.js
+++ b/dist/checks/tips/catalogue.js
@@ -499,7 +499,8 @@ export const SETUP_TIPS = [
             if (process.platform !== "darwin" || isCloudOrCi())
                 return false;
             const h = hosts(cwd);
-            return (h.has("cursor") || h.has("opencode")) && !exists(cwd, "scripts/launchd");
+            return ((h.has("cursor") || h.has("opencode") || h.has("antigravity")) &&
+                !exists(cwd, "scripts/launchd"));
         },
     },
 ];
diff --git a/dist/cli.js b/dist/cli.js
index df8ba7856..d68282e4f 100755
--- a/dist/cli.js
+++ b/dist/cli.js
@@ -43,6 +43,7 @@ export const CLASSIC_VERBS = new Set([
     "tips",
     "cursor",
     "opencode",
+    "antigravity",
     "help",
 ]);
 // ---------------------------------------------------------------------------
@@ -164,7 +165,7 @@ export function parseArgs(argv) {
         verb = "tips";
         args.shift();
     }
-    else if (firstArg === "cursor" || firstArg === "opencode") {
+    else if (firstArg === "cursor" || firstArg === "opencode" || firstArg === "antigravity") {
         verb = firstArg;
         args.shift();
         // Launcher verbs take no flags — reject any remaining args up-front.
@@ -563,6 +564,16 @@ export const CLASSIC_VERB_HELP = [
             "Override binary path via BKIT_OPENCODE_BIN=<path>.",
         ],
     },
+    {
+        verb: "antigravity",
+        args: "",
+        summary: "Launch Google Antigravity with .bkit/.env loaded.",
+        flags: [],
+        detail: [
+            "Same as `bkit cursor` but for the Google Antigravity app.",
+            "Override binary path via BKIT_ANTIGRAVITY_BIN=<path>.",
+        ],
+    },
     {
         verb: "comply",
         args: "--phase=<phase>",
@@ -671,9 +682,9 @@ Module flags (composable; symmetric install ↔ uninstall):
                   on one gateway (google). Installs as a workspace PLUGIN at
                   .agents/plugins/bkit/ — plugin.json + skills/bkit-*/SKILL.md (workflow
                   skills) + agents/bkit-*.md (subagent prompts) + hooks.json + hooks/*.cjs,
-                  keeping .agents/ root Codex's. Plus root GEMINI.md. There is no native
-                  subagent tool: the orchestrator loads each prompt with view_file and runs
-                  it in-session.
+                  keeping .agents/ root Codex's. Plus root GEMINI.md. Workflow skills
+                  delegate over .agents/plugins/bkit/agents/bkit-*.md via native
+                  invoke_subagent (TypeName: "self", Workspace: "inherit") and swarm.
 
 Dependency updaters (copy an example and own it):
   .bkit/templates/.github/renovate.json5
@@ -738,16 +749,18 @@ Examples:
   bkit uninstall --claude                     Remove the claude host only (core kept).
   bkit cursor                                 Launch Cursor with .bkit/.env (MCP tokens).
   bkit opencode                               Launch opencode with .bkit/.env (API key).
+  bkit antigravity                            Launch Antigravity with .bkit/.env (MCP/CLI tokens).
 
 macOS GUI-isolation note (launchctl fallback):
-  If you prefer launching via the Dock/Spotlight instead of \`bkit cursor\` / \`bkit opencode\`,
-  make the tokens visible to launchd-launched GUI apps with a one-shot setenv (does NOT
-  survive reboot — must re-run after each restart):
+  If you prefer launching via the Dock/Spotlight instead of \`bkit cursor\` / \`bkit opencode\` /
+  \`bkit antigravity\`, make the tokens visible to launchd-launched GUI apps with a one-shot
+  setenv (does NOT survive reboot — must re-run after each restart):
     launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"
     launchctl setenv BKIT_OPENCODE_API_KEY "$BKIT_OPENCODE_API_KEY"   # etc.
   For a persistent approach that re-reads the tokens file on every change, copy the
   launchd template set (see \`.bkit/templates.md\` § Launchd GUI environment). Rotation
-  then needs no re-bootstrap — prefer \`bkit cursor\` / \`bkit opencode\` for the dynamic model.
+  then needs no re-bootstrap — prefer \`bkit cursor\` / \`bkit opencode\` / \`bkit antigravity\`
+  for the dynamic model.
 
 Docs: https://github.com/cbartens/bkit/blob/main/README.md` + commandsUsage());
 }
@@ -828,7 +841,7 @@ export async function main() {
     // Launcher verbs — exec the GUI app binary with .bkit/.env merged into the env
     // so that MCP token placeholders (BKIT_GH_TOKEN, BKIT_OPENCODE_API_KEY, …) resolve correctly
     // even when launched from the Dock/Finder (macOS GUI-isolation).
-    if (verb === "cursor" || verb === "opencode") {
+    if (verb === "cursor" || verb === "opencode" || verb === "antigravity") {
         await launchApp(verb, process.cwd());
         return;
     }
diff --git a/dist/commands/install/doctor.js b/dist/commands/install/doctor.js
index d2de548a2..2e9f68474 100644
--- a/dist/commands/install/doctor.js
+++ b/dist/commands/install/doctor.js
@@ -218,7 +218,7 @@ export async function runDoctor(modules, opencodeProvider) {
     // file but absent or empty in process.env. This happens when the app was launched
     // via Dock/Finder (launchd) rather than from a direnv-active terminal — the env
     // vars never make it into the process. The finding points at `bkit cursor` /
-    // `bkit opencode`.
+    // `bkit opencode` / `bkit antigravity`.
     const bkitEnvPath = path.join(process.cwd(), ".bkit", ".env");
     if (fs.existsSync(bkitEnvPath)) {
         const fileVars = new Map(parseDotenv(fs.readFileSync(bkitEnvPath, "utf-8")));
@@ -237,7 +237,7 @@ export async function runDoctor(modules, opencodeProvider) {
                 `${LOG_PREFIX} inherit the login shell / direnv env):\n` +
                 guiMissing.map((k) => `${LOG_PREFIX}   ${k}`).join("\n") +
                 "\n" +
-                `${LOG_PREFIX} Fix: launch the app via \`bkit cursor\` or \`bkit opencode\` — these\n` +
+                `${LOG_PREFIX} Fix: launch the app via \`bkit cursor\`, \`bkit opencode\` or \`bkit antigravity\` — these\n` +
                 `${LOG_PREFIX} verbs exec the binary directly with .bkit/.env merged in.`);
         }
         else {
diff --git a/dist/commands/launch.js b/dist/commands/launch.js
index 143bf3e99..f19067639 100644
--- a/dist/commands/launch.js
+++ b/dist/commands/launch.js
@@ -1,4 +1,4 @@
-// commands/launch.ts — `bkit cursor` / `bkit opencode` launcher verbs.
+// commands/launch.ts — `bkit cursor` / `bkit opencode` / `bkit antigravity` launcher verbs.
 //
 // Resolves .bkit/.env in the current repo root, merges it over process.env,
 // and exec's the GUI app binary directly so it inherits the per-repo token set.
@@ -9,15 +9,17 @@ import * as path from "node:path";
 import { spawnSync, spawn } from "node:child_process";
 import { parseDotenv } from "../install/cloud-env.js";
 /**
- * Default binary paths. Override via BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN env vars.
+ * Default binary paths. Override via BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN / BKIT_ANTIGRAVITY_BIN env vars.
  */
 const DEFAULT_BINARY = {
     cursor: "/Applications/Cursor.app/Contents/MacOS/Cursor",
     opencode: "/Applications/opencode.app/Contents/MacOS/opencode",
+    antigravity: "/Applications/Antigravity.app/Contents/MacOS/Antigravity",
 };
 const BINARY_OVERRIDE_ENV = {
     cursor: "BKIT_CURSOR_BIN",
     opencode: "BKIT_OPENCODE_BIN",
+    antigravity: "BKIT_ANTIGRAVITY_BIN",
 };
 /**
  * Load .bkit/.env from `repoRoot`, merge into `baseEnv`, return merged env.
@@ -42,7 +44,7 @@ export function loadBkitEnv(repoRoot, baseEnv) {
 }
 /**
  * Resolve the binary path for `app`:
- *   1. Override env var (BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN)
+ *   1. Override env var (BKIT_CURSOR_BIN / BKIT_OPENCODE_BIN / BKIT_ANTIGRAVITY_BIN)
  *   2. Default path
  * Returns the path string if found, or null with a user-visible error message.
  */
@@ -120,8 +122,8 @@ export async function launchApp(app, cwd) {
             `environment from .bkit/.env will NOT take effect (the server keeps the env it\n` +
             `started with, even though the desktop app itself is not open).\n\n${OPENCODE_SERVER_ADVICE}`);
     }
-    // Cursor: pass repo dir so it opens the folder. opencode: no positional needed
-    // (it reads opencode.json from cwd, and cwd is inherited via { cwd } spawn option).
+    // Cursor: pass repo dir so it opens the folder. opencode / antigravity: no positional needed
+    // (cwd is inherited via { cwd } spawn option).
     const args = app === "cursor" ? [cwd] : [];
     const child = spawn(binPath, args, {
         env,
