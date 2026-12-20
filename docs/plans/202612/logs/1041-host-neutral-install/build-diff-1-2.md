diff --git a/.bkit/core/.bkit/install.md b/.bkit/core/.bkit/install.md
index c2fdf66aa..24c9aff54 100644
--- a/.bkit/core/.bkit/install.md
+++ b/.bkit/core/.bkit/install.md
@@ -262,9 +262,9 @@ After the writes, bkit re-runs the credential and environment checks, because so

<!-- prettier-ignore -->
 | `id` | When |
 | --- | --- |
 | `bkit-managed-duplicate` | A managed markdown file holds an older unmarked copy of its block outside `bkit:start`/`bkit:end`: the block's `# ` title plus 10+ of its long lines verbatim, fenced code ignored. Install never updates that copy. Names each file and title line; delete the copy. |
-| `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` | `BKIT_GH_TOKEN` (GitHub MCP auth) unset / empty in shell while a `github` MCP server is configured — the whole tracker/PR/board MCP surface fails to connect. Suppressed in CI. |
+| `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` | `BKIT_GH_TOKEN` (GitHub MCP auth) unset / empty in shell while an enabled `github` MCP server is configured in `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` or `.codex/config.toml` (an Antigravity plugin server and a disabled entry do not count) — the whole tracker/PR/board MCP surface fails to connect. Suppressed in CI. |
 | `tracker-setup-none` / `-github` / `-linear` / `-jira` / `-unknown` | Optional post-install decision — which issue tracker is wired (`bkit.tracker.default`). `none` nudges `bkit install --tracker=…`. `-unknown` is a blocker: the value names no tracker bkit knows (for example `GitHub`), and the session-start tracker guard fails on it. See [§ Optional post-install decisions](#optional-post-install-decisions). |
-| `github-project-board-sync-unconfigured` | GitHub tracker active but Projects v2 board sync is half-configured (`bkit.tracker.github.project` empty, absent or not a board URL, and/or `.mcp.json` lacks the `projects` toolset when Claude is installed) — sync silently no-ops. Silence with `bkit.tracker.github.project: false`. |
+| `github-project-board-sync-unconfigured` | GitHub tracker active but Projects v2 board sync is half-configured (`bkit.tracker.github.project` empty, absent or not a board URL, and/or a host MCP config lacks the `projects` toolset: any repo-local config (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, Antigravity plugin `mcp_config.json`) whose `X-MCP-Toolsets` header omits it, named in the advisory, or, on a Claude install, a `.mcp.json` with no header at all; the check reads repo-local configs only, not `~/.gemini/config/mcp_config.json`) — sync silently no-ops. Silence with `bkit.tracker.github.project: false`. |
 | `github-project-token-scope` | A board is configured but `BKIT_GH_TOKEN` cannot reach it: a classic token lacks the `project` scope, or a fine-grained token's board query returns nothing. Board moves fall back to the MCP. Checked live via `gh`; skipped on cloud / CI. |
 | `dep-updater-absent` | No Renovate or Dependabot config. Copy one example and own it. `bkit.dependencies.updater: "none"` silences this. See [§ Optional post-install decisions](#optional-post-install-decisions). |
 | `dep-updater-both` | Both updater configs are present. Keep one. |
diff --git a/.bkit/core/engine/checks/after/auth.test.ts b/.bkit/core/engine/checks/after/auth.test.ts
index 16b7ef21c..f9fb296c1 100644
--- a/.bkit/core/engine/checks/after/auth.test.ts
+++ b/.bkit/core/engine/checks/after/auth.test.ts
@@ -122,6 +122,57 @@ describe("hasGithubMcpServer", () => {
     fs.writeFileSync(path.join(tmpDir, ".mcp.json"), "{ not json");
     expect(hasGithubMcpServer(tmpDir)).toBe(false);
   });
+
+  it("returns true for a github server only in .opencode/opencode.json", () => {
+    fs.mkdirSync(path.join(tmpDir, ".opencode"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, ".opencode", "opencode.json"),
+      JSON.stringify({ mcp: { github: { type: "remote", url: "https://example.test/mcp" } } }),
+    );
+    expect(hasGithubMcpServer(tmpDir)).toBe(true);
+  });
+
+  it("returns true for a github server only in .codex/config.toml", () => {
+    fs.mkdirSync(path.join(tmpDir, ".codex"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, ".codex", "config.toml"),
+      '[mcp_servers.github]\nurl = "https://example.test/mcp"\n',
+    );
+    expect(hasGithubMcpServer(tmpDir)).toBe(true);
+  });
+
+  it("returns false when the only github entry is disabled", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, ".mcp.json"),
+      JSON.stringify({ mcpServers: { github: { type: "http", disabled: true } } }),
+    );
+    expect(hasGithubMcpServer(tmpDir)).toBe(false);
+  });
+
+  it("returns false for a github server only in an Antigravity plugin", () => {
+    const pluginDir = path.join(tmpDir, ".agents", "plugins", "bkit");
+    fs.mkdirSync(pluginDir, { recursive: true });
+    fs.writeFileSync(path.join(pluginDir, "plugin.json"), JSON.stringify({ name: "bkit" }));
+    fs.writeFileSync(
+      path.join(pluginDir, "mcp_config.json"),
+      JSON.stringify({ mcpServers: { github: { serverUrl: "https://example.test/mcp" } } }),
+    );
+    expect(hasGithubMcpServer(tmpDir)).toBe(false);
+  });
+
+  it("returns false when github is only in the user-global Antigravity config", () => {
+    const globalConfig = path.join(tmpDir, "global-mcp_config.json");
+    fs.writeFileSync(
+      globalConfig,
+      JSON.stringify({ mcpServers: { github: { serverUrl: "https://example.test/mcp" } } }),
+    );
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+    try {
+      expect(hasGithubMcpServer(tmpDir)).toBe(false);
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/checks/after/auth.ts b/.bkit/core/engine/checks/after/auth.ts
index 41bcafe05..a1a24a294 100644
--- a/.bkit/core/engine/checks/after/auth.ts
+++ b/.bkit/core/engine/checks/after/auth.ts
@@ -5,7 +5,7 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { spawnSync } from "node:child_process";
 import type { PreflightFinding } from "../before/index.js";
-import { readJsonFile } from "../../shared/json.js";
+import { listMcpServers } from "../tips/detect.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { OPENCODE_PROVIDER_DEFAULTS } from "../../shared/egress.js";
 
@@ -29,23 +29,18 @@ export function detectShellGhMcpToken(): TokenPresence {
 }
 
 /**
- * True when a `github` MCP server is configured in `.mcp.json` or
- * `.cursor/mcp.json` — i.e. BKIT_GH_TOKEN is actually consumed for MCP auth. Used to
- * gate the BKIT_GH_TOKEN shell advisory so it never fires in repos that use bkit for
- * CI only (no agent workflows / MCP servers).
+ * True when an enabled `github` MCP server is configured in a Claude (`.mcp.json`),
+ * Cursor (`.cursor/mcp.json`), OpenCode (`.opencode/opencode.json`) or Codex
+ * (`.codex/config.toml`) repo-local config — i.e. BKIT_GH_TOKEN is actually consumed
+ * for MCP auth. A disabled entry does not count, and an Antigravity plugin server is
+ * skipped because plugin config does not expand `${BKIT_GH_TOKEN}`. Used to gate the
+ * BKIT_GH_TOKEN shell advisory so it never fires in repos that use bkit for CI only
+ * (no agent workflows / MCP servers).
  */
 export function hasGithubMcpServer(cwd: string): boolean {
-  for (const rel of [".mcp.json", path.join(".cursor", "mcp.json")]) {
-    const p = path.join(cwd, rel);
-    if (!fs.existsSync(p)) continue;
-    // Malformed config — ignore; a JSON-drift advisory covers that separately.
-    const cfg = readJsonFile(p);
-    if (!cfg.ok || typeof cfg.value !== "object" || cfg.value === null) continue;
-    const servers = (cfg.value as Record<string, unknown>).mcpServers as
-      Record<string, unknown> | undefined;
-    if (servers?.github) return true;
-  }
-  return false;
+  return listMcpServers(cwd).some(
+    (s) => s.name === "github" && !s.file.startsWith(".agents/plugins/"),
+  );
 }
 
 /**
diff --git a/.bkit/core/engine/checks/after/github.test.ts b/.bkit/core/engine/checks/after/github.test.ts
index 7ed3c01a8..fef752006 100644
--- a/.bkit/core/engine/checks/after/github.test.ts
+++ b/.bkit/core/engine/checks/after/github.test.ts
@@ -176,6 +176,42 @@ describe("detectProjectsToolset", () => {
     fs.writeFileSync(path.join(tmpDir, ".mcp.json"), "{ not json");
     expect(detectProjectsToolset(tmpDir)).toBe("unknown");
   });
+
+  const writeFile = (rel: string, content: string) => {
+    fs.mkdirSync(path.dirname(path.join(tmpDir, rel)), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, rel), content);
+  };
+  const cursorMcp = (toolsets: string) =>
+    JSON.stringify({ mcpServers: { github: { headers: { "X-MCP-Toolsets": toolsets } } } });
+
+  it("is missing when only .cursor/mcp.json omits projects", () => {
+    writeFile(".cursor/mcp.json", cursorMcp("context,issues,pull_requests"));
+    expect(detectProjectsToolset(tmpDir)).toBe("missing");
+  });
+
+  it("is present when only .opencode/opencode.json lists projects", () => {
+    writeFile(
+      ".opencode/opencode.json",
+      JSON.stringify({
+        mcp: { github: { headers: { "X-MCP-Toolsets": "context,issues,projects" } } },
+      }),
+    );
+    expect(detectProjectsToolset(tmpDir)).toBe("present");
+  });
+
+  it("is missing when .mcp.json lists projects and .cursor/mcp.json does not", () => {
+    writeFile(".mcp.json", cursorMcp("context,issues,projects"));
+    writeFile(".cursor/mcp.json", cursorMcp("context,issues"));
+    expect(detectProjectsToolset(tmpDir)).toBe("missing");
+  });
+
+  it("is missing when Codex http_headers omit projects", () => {
+    writeFile(
+      ".codex/config.toml",
+      '[mcp_servers.github]\nurl = "https://g"\nhttp_headers = { "X-MCP-Toolsets" = "context,issues" }\n',
+    );
+    expect(detectProjectsToolset(tmpDir)).toBe("missing");
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -316,6 +352,37 @@ describe("buildGithubProjectAdvisory", () => {
     );
   });
 
+  it("names .cursor/mcp.json on a cursor-only install whose header lacks projects", () => {
+    fs.rmSync(path.join(tmpDir, ".claude"), { recursive: true, force: true });
+    fs.mkdirSync(path.join(tmpDir, ".cursor", "agents"), { recursive: true });
+    pkg({ tracker: { default: "github", github: board } });
+    fs.writeFileSync(
+      path.join(tmpDir, ".cursor", "mcp.json"),
+      JSON.stringify({
+        mcpServers: { github: { headers: { "X-MCP-Toolsets": "context,issues,pull_requests" } } },
+      }),
+    );
+    const result = buildGithubProjectAdvisory(tmpDir);
+    expect(result).not.toBeNull();
+    expect(result!.detect).toContain("`projects` toolset is missing");
+    expect(result!.detect).toContain(".cursor/mcp.json");
+  });
+
+  it("action names every host's MCP config", () => {
+    pkg({ tracker: { default: "github" } });
+    writeToolset("context,issues,pull_requests");
+    const action = buildGithubProjectAdvisory(tmpDir)!.action;
+    for (const file of [
+      ".mcp.json",
+      ".cursor/mcp.json",
+      ".opencode/opencode.json",
+      ".codex/config.toml",
+    ]) {
+      expect(action).toContain(file);
+    }
+    expect(action).toContain("http_headers");
+  });
+
   it("shows the URL form for both owner kinds and the token each reaches", () => {
     pkg({ tracker: { default: "github" } });
     writeToolset("context,issues,pull_requests"); // force the advisory to fire
@@ -710,6 +777,27 @@ describe("buildGithubProjectTokenScopeAdvisory", () => {
   });
 });
 
+describe("buildTrackerSetupAdvisory", () => {
+  it("tracker-setup-github action names every host's MCP config", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "x", bkit: { tracker: { default: "github" } } }),
+    );
+    fs.mkdirSync(path.join(tmpDir, ".claude", "agents"), { recursive: true });
+    const action = buildTrackerSetupAdvisory(tmpDir)!.action;
+    for (const needle of [
+      ".mcp.json",
+      ".cursor/mcp.json",
+      ".opencode/opencode.json",
+      ".codex/config.toml",
+      "agy mcp add",
+      "~/.gemini/config/mcp_config.json",
+    ]) {
+      expect(action).toContain(needle);
+    }
+  });
+});
+
 describe("installed-host gating for Antigravity, Codex, and OpenCode", () => {
   it("buildTrackerSetupAdvisory fires for antigravity-only install", () => {
     fs.writeFileSync(
diff --git a/.bkit/core/engine/checks/after/github.ts b/.bkit/core/engine/checks/after/github.ts
index 37ab5a718..fa851263f 100644
--- a/.bkit/core/engine/checks/after/github.ts
+++ b/.bkit/core/engine/checks/after/github.ts
@@ -9,8 +9,9 @@ import type { PreflightFinding } from "../before/index.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 import { ISSUE_TRACKERS } from "../../install/manifest.js";
 import { MCP_TOOLSETS_HEADER, parseToolsets } from "../../install/write.js";
-import { parseJson, readJsonFile } from "../../shared/json.js";
+import { parseJson } from "../../shared/json.js";
 import { readBkitConfig } from "../../shared/settings.js";
+import { listMcpServerHeaders } from "../tips/detect.js";
 import { isCloudOrCi } from "../before/env.js";
 import type { TokenPresence } from "./auth.js";
 
@@ -100,7 +101,7 @@ export function buildTrackerSetupAdvisory(cwd: string): PreflightFinding | null
       detect:
         "bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.",
       action:
-        "GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`.",
+        "GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).",
     };
   }
 
@@ -153,28 +154,29 @@ function readGithubProjectConfig(cwd: string): "configured" | "opted-out" | "inv
   return projectUrl === null ? "absent" : "invalid";
 }
 
+/** Repo-local MCP configs whose `github` server lists, or omits, the `projects` toolset. */
+function projectsToolsetFiles(cwd: string): { listing: string[]; omitting: string[] } {
+  const listing: string[] = [];
+  const omitting: string[] = [];
+  for (const { file, value } of listMcpServerHeaders(cwd, "github", MCP_TOOLSETS_HEADER)) {
+    (parseToolsets(value).includes("projects") ? listing : omitting).push(file);
+  }
+  return { listing, omitting };
+}
+
 /**
- * Inspect the root `.mcp.json` github server's `X-MCP-Toolsets` header for the
- * `projects` toolset (required for Projects v2 board sync):
- *   - "present" → header lists `projects`
- *   - "missing" → github server has a toolset header that omits `projects`
- *                 (installs predating the toolset addition)
- *   - "unknown" → no `.mcp.json`, no github server, or no header (can't judge)
+ * Inspect the `X-MCP-Toolsets` header of the `github` server in every repo-local host
+ * MCP config for the `projects` toolset (required for Projects v2 board sync):
+ *   - "present" → at least one header found and every one lists `projects`
+ *   - "missing" → some header omits `projects`
+ *   - "unknown" → no config sets the header (can't judge)
  *
- * Scoped to root `.mcp.json` only.
+ * The user-global Antigravity config is not read.
  */
 export function detectProjectsToolset(cwd: string): TokenPresence {
-  const mcpPath = path.join(cwd, ".mcp.json");
-  if (!fs.existsSync(mcpPath)) return "unknown";
-  const cfg = readJsonFile(mcpPath);
-  if (!cfg.ok || typeof cfg.value !== "object" || cfg.value === null) return "unknown";
-  const servers = (cfg.value as Record<string, unknown>).mcpServers as
-    Record<string, unknown> | undefined;
-  const gh = servers?.github as Record<string, unknown> | undefined;
-  const headers = gh?.headers as Record<string, unknown> | undefined;
-  const toolsets = headers?.[MCP_TOOLSETS_HEADER];
-  if (typeof toolsets !== "string") return "unknown";
-  return parseToolsets(toolsets).includes("projects") ? "present" : "missing";
+  const { listing, omitting } = projectsToolsetFiles(cwd);
+  if (omitting.length > 0) return "missing";
+  return listing.length > 0 ? "present" : "unknown";
 }
 
 /**
@@ -187,9 +189,9 @@ export function detectProjectsToolset(cwd: string): TokenPresence {
  *
  * Gates: at least one host module installed (`detectInstalledHostModules(cwd).size > 0`) AND tracker === "github".
  * Stays quiet on explicit opt-out (`bkit.tracker.github.project: false`) or when both
- * detectable prerequisites are satisfied (only `--claude` writes root `.mcp.json`, so
- * `toolset === "unknown"` satisfies the toolset check when `claude` is not installed;
- * PAT scope can't be checked locally).
+ * detectable prerequisites are satisfied (`toolset === "unknown"`, no config sets the
+ * header, satisfies the toolset check unless `claude` is installed; PAT scope can't be
+ * checked locally).
  */
 export function buildGithubProjectAdvisory(cwd: string): PreflightFinding | null {
   const hosts = detectInstalledHostModules(cwd);
@@ -210,7 +212,11 @@ export function buildGithubProjectAdvisory(cwd: string): PreflightFinding | null
   if (configState === "invalid")
     missing.push("`bkit.tracker.github.project` is not a GitHub Projects board URL");
   if (toolset === "missing")
-    missing.push("the `projects` toolset is missing from `.mcp.json` `X-MCP-Toolsets`");
+    missing.push(
+      `the \`projects\` toolset is missing from \`X-MCP-Toolsets\` in ${projectsToolsetFiles(cwd)
+        .omitting.map((f) => `\`${f}\``)
+        .join(", ")}`,
+    );
   const missingPhrase = missing.length > 0 ? `: ${missing.join("; ")}` : "";
 
   return {
@@ -229,8 +235,9 @@ export function buildGithubProjectAdvisory(cwd: string): PreflightFinding | null
       "       }\n\n" +
       "   Workflows set the board's Status field by option name: `In progress` when a phase starts, `In review` at hand-off. " +
       'A board whose Status options are named differently sets `"progress"` and `"review"` beside `"project"` to its own names.\n\n' +
-      "2. Ensure the root `.mcp.json` github server enables the `projects` toolset:\n\n" +
+      "2. Ensure the `github` server in each host's MCP config enables the `projects` toolset (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, an Antigravity plugin `mcp_config.json`) by setting the header:\n\n" +
       '       "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions"\n\n' +
+      '   In `.codex/config.toml` set it inline: `http_headers = { "X-MCP-Toolsets" = "context,issues,pull_requests,repos,users,projects,actions" }`.\n\n' +
       "3. The `BKIT_GH_TOKEN` PAT needs Projects read & write (repo scope is not enough): a fine-grained PAT gets it as an " +
       "organization permission, so it reaches organization boards only; a classic PAT with the `project` scope reaches " +
       "organization and personal boards.\n\n" +
diff --git a/.bkit/core/engine/checks/before/files.test.ts b/.bkit/core/engine/checks/before/files.test.ts
index 1e71504ab..5d3ee1d3e 100644
--- a/.bkit/core/engine/checks/before/files.test.ts
+++ b/.bkit/core/engine/checks/before/files.test.ts
@@ -4,7 +4,12 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
-import { getSharedRoot, getTemplatesRoot, templateRelPath } from "../../shared/package-roots";
+import {
+  findTemplateSource,
+  getSharedRoot,
+  getTemplatesRoot,
+  templateRelPath,
+} from "../../shared/package-roots";
 import {
   stripBkitBlock,
   detectGitignoreBlockDuplicates,
@@ -13,6 +18,7 @@ import {
   detectCloudBootstrapFingerprintMissing,
   redactUrlParts,
   MARKERED_TEXT_DRIFT_PATHS,
+  JSON_DRIFT_PATHS,
   detectTier2TextDrift,
 } from "./files";
 import { runPreflight } from "./index";
@@ -73,6 +79,15 @@ describe("templates are never drift-checked", () => {
     ).toEqual([]);
   });
 
+  it("JSON_DRIFT_PATHS holds no template path and each entry resolves to a shipped source", () => {
+    expect(
+      JSON_DRIFT_PATHS.filter((p) =>
+        fs.existsSync(path.join(getTemplatesRoot(), templateRelPath(p))),
+      ),
+    ).toEqual([]);
+    expect(JSON_DRIFT_PATHS.filter((p) => findTemplateSource(p) === null)).toEqual([]);
+  });
+
   it("an adopted .prettierignore, .vale.ini or bkit-ci.yml raises no drift or marker advisory", () => {
     fs.writeFileSync(path.join(tmpDir, "package.json"), '{"name":"test"}', "utf-8");
     fs.writeFileSync(path.join(tmpDir, ".prettierignore"), "node_modules\n", "utf-8");
@@ -89,6 +104,83 @@ describe("templates are never drift-checked", () => {
   });
 });
 
+describe("runPreflight — host-neutral drift paths", () => {
+  const driftDetects = (id: string): string[] => {
+    fs.writeFileSync(path.join(tmpDir, "package.json"), '{"name":"test"}', "utf-8");
+    return runPreflight(makeModules("core"), tmpDir)
+      .advisories.filter((f) => f.id === id)
+      .map((f) => f.detect);
+  };
+  const writeDrifted = (rel: string) => {
+    fs.mkdirSync(path.dirname(path.join(tmpDir, rel)), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, rel), "{}\n");
+  };
+
+  it("runPreflight reports tier2-json-drift for .codex/hooks.json", () => {
+    writeDrifted(".codex/hooks.json");
+    expect(driftDetects("tier2-json-drift")).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining(".codex/hooks.json is missing bkit-owned content"),
+      ]),
+    );
+  });
+
+  it("runPreflight reports tier2-json-drift for the Antigravity plugin hooks.json", () => {
+    writeDrifted(".agents/plugins/bkit/hooks.json");
+    expect(driftDetects("tier2-json-drift")).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining(".agents/plugins/bkit/hooks.json is missing bkit-owned content"),
+      ]),
+    );
+  });
+
+  it("runPreflight reports tier2-json-drift for the Antigravity plugin.json", () => {
+    writeDrifted(".agents/plugins/bkit/plugin.json");
+    expect(driftDetects("tier2-json-drift")).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining(".agents/plugins/bkit/plugin.json is missing bkit-owned content"),
+      ]),
+    );
+  });
+
+  it("runPreflight reports no tier2-json-drift when the consumer adds their own group to .codex/hooks.json", () => {
+    const shipped = JSON.parse(
+      fs.readFileSync(findTemplateSource(".codex/hooks.json") as string, "utf-8"),
+    ) as { hooks: Record<string, unknown[]> };
+    const event = Object.keys(shipped.hooks)[0] as string;
+    shipped.hooks[event] = [
+      ...(shipped.hooks[event] as unknown[]),
+      { hooks: [{ type: "command", command: "echo mine" }] },
+    ];
+    fs.mkdirSync(path.join(tmpDir, ".codex"), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, ".codex/hooks.json"), JSON.stringify(shipped));
+    expect(driftDetects("tier2-json-drift")).toEqual([]);
+  });
+
+  it("runPreflight reports no tier2-text-drift for a GEMINI.md with no bkit markers", () => {
+    fs.writeFileSync(path.join(tmpDir, "GEMINI.md"), "# My own notes\n");
+    expect(driftDetects("tier2-text-drift")).toEqual([]);
+  });
+
+  it("runPreflight reports tier2-text-drift for GEMINI.md", () => {
+    const shipped = fs.readFileSync(path.join(getSharedRoot(), "GEMINI.md"), "utf-8");
+    const dropped = "- Never save a snapshot of an issue's state here.";
+    expect(shipped).toContain(dropped);
+    fs.writeFileSync(
+      path.join(tmpDir, "GEMINI.md"),
+      shipped
+        .split("\n")
+        .filter((l) => l.trim() !== dropped)
+        .join("\n"),
+    );
+    expect(driftDetects("tier2-text-drift")).toEqual(
+      expect.arrayContaining([
+        expect.stringContaining("GEMINI.md has a bkit-managed block missing"),
+      ]),
+    );
+  });
+});
+
 // ---------------------------------------------------------------------------
 // detectGitignoreBlockDuplicates — Detector C (BAR-141 iter 2)
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/checks/before/files.ts b/.bkit/core/engine/checks/before/files.ts
index 47b690e2b..e6c7b5e50 100644
--- a/.bkit/core/engine/checks/before/files.ts
+++ b/.bkit/core/engine/checks/before/files.ts
@@ -268,5 +268,18 @@ export function detectTier2TextDrift(cwd: string, relPath: string): PreflightFin
 export const MARKERED_TEXT_DRIFT_PATHS: readonly string[] = [
   "AGENTS.md",
   "CLAUDE.md",
+  "GEMINI.md",
   ".gitignore",
 ];
+
+/**
+ * Consumer JSON files `detectTier2JsonDrift` checks by deep containment against the raw
+ * shipped template. Per-tracker or per-provider renders are not on it.
+ */
+export const JSON_DRIFT_PATHS: readonly string[] = [
+  ".claude/settings.json",
+  ".cursor/hooks.json",
+  ".codex/hooks.json",
+  ".agents/plugins/bkit/hooks.json",
+  ".agents/plugins/bkit/plugin.json",
+];
diff --git a/.bkit/core/engine/checks/before/index.ts b/.bkit/core/engine/checks/before/index.ts
index a6ff71ea6..76a7f67f0 100644
--- a/.bkit/core/engine/checks/before/index.ts
+++ b/.bkit/core/engine/checks/before/index.ts
@@ -38,6 +38,7 @@ import {
   detectCloudBootstrapFingerprintMissing,
   detectTier2JsonDrift,
   detectTier2TextDrift,
+  JSON_DRIFT_PATHS,
 } from "./files.js";
 import { detectBkitVersionMajorDowngrade, detectBkitVersionPinStale } from "./version.js";
 import {
@@ -120,7 +121,7 @@ export function runPreflight(
 
   // --- Advisory detectors ---
   // Phase 1: JSON containment drift advisory
-  for (const relPath of [".claude/settings.json", ".cursor/hooks.json"]) {
+  for (const relPath of JSON_DRIFT_PATHS) {
     const driftAdvisory = detectTier2JsonDrift(cwd, relPath);
     if (driftAdvisory) advisories.push(driftAdvisory);
   }
diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index 0bec33362..81a4a87c9 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -216,6 +216,19 @@ describe("SETUP_TIPS — detection", () => {
     expect(tip("gh-mcp").fires(cwd)).toBe(false);
   });
 
+  it("gh-mcp tip stays quiet for an OpenCode-only github server with the token set", () => {
+    pkg({ tracker: { default: "github" } });
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({ mcp: { github: { type: "remote", url: "https://x" } } }),
+    );
+    vi.stubEnv("CI", "");
+    vi.stubEnv("BKIT_GH_TOKEN", "tok");
+    expect(tip("gh-mcp").fires(cwd)).toBe(false);
+    expect(tip("gh-mcp").steps).toContain(".opencode/opencode.json");
+    expect(tip("gh-mcp").steps).toContain(".codex/config.toml");
+  });
+
   it("gh-mcp stays quiet about the token inside the pre-push hook's inner run", () => {
     pkg({ tracker: { default: "github" } });
     write(".mcp.json", JSON.stringify({ mcpServers: { github: { url: "https://x" } } }));
diff --git a/.bkit/core/engine/checks/tips/catalogue.ts b/.bkit/core/engine/checks/tips/catalogue.ts
index 4b554ffb4..0ff99afc0 100644
--- a/.bkit/core/engine/checks/tips/catalogue.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.ts
@@ -379,9 +379,9 @@ export const SETUP_TIPS: readonly SetupTip[] = [
     title: "Give bkit its GitHub token",
     line: "You chose GitHub as your tracker, but bkit has no GitHub token, so every attempt to read an issue or open a pull request will fail. Add the token.",
     why: "Choosing GitHub only tells bkit where your issues live. The token is what lets it actually sign in. Without it the setting looks right but nothing works, which is confusing to track down.",
-    ask: "Add my GitHub token as `BKIT_GH_TOKEN` in .bkit/.env, check .mcp.json has the `github` server, then run `direnv allow` and tell me to restart the editor.",
+    ask: "Add my GitHub token as `BKIT_GH_TOKEN` in .bkit/.env, check your host's MCP config has the `github` server (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` or `.codex/config.toml`), then run `direnv allow` and tell me to restart the editor.",
     steps:
-      "`.bkit/install.md` § Local env setup. The `github` server entry belongs in `.mcp.json` / `.cursor/mcp.json` (`.bkit/cloud.md` § MCP issue-tracker integration).",
+      "`.bkit/install.md` § Local env setup. The `github` server entry belongs in `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode) or `.codex/config.toml` (Codex) (`.bkit/cloud.md` § MCP issue-tracker integration).",
     advisories: ["gh-mcp-token-unset-shell", "gh-mcp-token-empty-shell"],
     fires: (cwd) =>
       readBkitConfig(cwd).issueTracker === "github" &&
diff --git a/.bkit/core/engine/checks/tips/detect.test.ts b/.bkit/core/engine/checks/tips/detect.test.ts
index 472461f36..71e9bdbbc 100644
--- a/.bkit/core/engine/checks/tips/detect.test.ts
+++ b/.bkit/core/engine/checks/tips/detect.test.ts
@@ -13,6 +13,7 @@ import {
   hasTestLinter,
   hasUnsharedFriction,
   listAntigravityGlobalMcpServers,
+  listMcpServerHeaders,
   listMcpServers,
   missingMcpHosts,
   readsBkitText,
@@ -1355,3 +1356,136 @@ describe("hasUnsharedFriction", () => {
     expect(hasUnsharedFriction(cwd)).toBe(false);
   });
 });
+
+describe("listMcpServerHeaders", () => {
+  const HEADER = "X-MCP-Toolsets";
+
+  it("reads the header from .cursor/mcp.json", () => {
+    write(
+      ".cursor/mcp.json",
+      JSON.stringify({
+        mcpServers: { github: { url: "https://g", headers: { [HEADER]: "issues,projects" } } },
+      }),
+    );
+    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
+      { file: ".cursor/mcp.json", value: "issues,projects" },
+    ]);
+  });
+
+  it("reads the header from .opencode/opencode.json", () => {
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({
+        mcp: { github: { type: "remote", url: "https://g", headers: { [HEADER]: "issues" } } },
+      }),
+    );
+    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
+      { file: ".opencode/opencode.json", value: "issues" },
+    ]);
+  });
+
+  it("reads an inline Codex http_headers table", () => {
+    write(
+      ".codex/config.toml",
+      `[mcp_servers.github]\nurl = "https://g"\nhttp_headers = { "${HEADER}" = "issues,projects" }\n`,
+    );
+    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
+      { file: ".codex/config.toml", value: "issues,projects" },
+    ]);
+  });
+
+  it("reads a Codex http_headers sub-table", () => {
+    write(
+      ".codex/config.toml",
+      `[mcp_servers.github]\nurl = "https://g"\n\n[mcp_servers.github.http_headers]\n"${HEADER}" = "issues,projects"\n`,
+    );
+    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
+      { file: ".codex/config.toml", value: "issues,projects" },
+    ]);
+  });
+
+  it("reads an enabled Antigravity plugin and skips a disabled one", () => {
+    const mcp = (value: string) =>
+      JSON.stringify({
+        mcpServers: { github: { serverUrl: "https://g", headers: { [HEADER]: value } } },
+      });
+    write(".agents/plugins/on/plugin.json", JSON.stringify({ name: "on" }));
+    write(".agents/plugins/on/mcp_config.json", mcp("issues,projects"));
+    write(".agents/plugins/off/plugin.json", JSON.stringify({ name: "off", disabled: true }));
+    write(".agents/plugins/off/mcp_config.json", mcp("hidden"));
+    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
+      { file: ".agents/plugins/on/mcp_config.json", value: "issues,projects" },
+    ]);
+  });
+
+  it("skips disabled JSON and TOML entries", () => {
+    write(
+      ".mcp.json",
+      JSON.stringify({
+        mcpServers: { github: { url: "https://g", disabled: true, headers: { [HEADER]: "a" } } },
+      }),
+    );
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({
+        mcp: { github: { url: "https://g", enabled: false, headers: { [HEADER]: "b" } } },
+      }),
+    );
+    write(
+      ".codex/config.toml",
+      `[mcp_servers.github]\nurl = "https://g"\nenabled = false\nhttp_headers = { "${HEADER}" = "c" }\n`,
+    );
+    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([]);
+  });
+
+  it("returns only the named header, never an Authorization value", () => {
+    write(
+      ".cursor/mcp.json",
+      JSON.stringify({
+        mcpServers: {
+          github: {
+            url: "https://g",
+            headers: { Authorization: "Bearer secret-token", [HEADER]: "issues" },
+          },
+        },
+      }),
+    );
+    const result = listMcpServerHeaders(cwd, "github", HEADER);
+    expect(result).toEqual([{ file: ".cursor/mcp.json", value: "issues" }]);
+    expect(JSON.stringify(result)).not.toContain("secret-token");
+    expect(listMcpServerHeaders(cwd, "github", "Missing-Header")).toEqual([]);
+  });
+
+  it("skips a malformed JSON or TOML config without throwing", () => {
+    write(".mcp.json", "{ not json");
+    write(".cursor/mcp.json", "[1, 2");
+    write(".codex/config.toml", "[mcp_servers.github\nhttp_headers = {");
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({ mcp: { github: { url: "https://g", headers: { [HEADER]: "ok" } } } }),
+    );
+    expect(() => listMcpServerHeaders(cwd, "github", HEADER)).not.toThrow();
+    expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
+      { file: ".opencode/opencode.json", value: "ok" },
+    ]);
+  });
+
+  it("a Codex http_headers table adds no server and leaves codexUnapprovedMcpServers and missingMcpHosts unchanged", () => {
+    const base = `[mcp_servers.github]\nurl = "https://g"\n`;
+    write(".codex/config.toml", base);
+    const servers = listMcpServers(cwd);
+    const unapproved = codexUnapprovedMcpServers(cwd);
+    const missing = missingMcpHosts(cwd, "github");
+
+    write(".codex/config.toml", `${base}http_headers = { "${HEADER}" = "issues" }\n`);
+    expect(listMcpServers(cwd)).toEqual(servers);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(unapproved);
+    expect(missingMcpHosts(cwd, "github")).toEqual(missing);
+
+    write(".codex/config.toml", `${base}\n[mcp_servers.x.http_headers]\n"${HEADER}" = "issues"\n`);
+    expect(listMcpServers(cwd)).toEqual(servers);
+    expect(listMcpServers(cwd).some((s) => s.name === "x")).toBe(false);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(unapproved);
+    expect(missingMcpHosts(cwd, "github")).toEqual(missing);
+  });
+});
diff --git a/.bkit/core/engine/checks/tips/detect.ts b/.bkit/core/engine/checks/tips/detect.ts
index 8b97bb662..d2bf2ccf3 100644
--- a/.bkit/core/engine/checks/tips/detect.ts
+++ b/.bkit/core/engine/checks/tips/detect.ts
@@ -60,6 +60,7 @@ interface CodexMcpTable {
   url: string | null;
   enabled: boolean;
   approvalMode: string | null;
+  headers: Record<string, string>;
 }
 
 type TomlMultilineQuote = '"""' | "'''";
@@ -387,7 +388,13 @@ function splitInlineTableEntries(inner: string): string[] {
 function getOrCreateMcpTable(tables: Map<string, CodexMcpTable>, name: string): CodexMcpTable {
   const existing = tables.get(name);
   if (existing) return existing;
-  const created: CodexMcpTable = { name, url: null, enabled: true, approvalMode: null };
+  const created: CodexMcpTable = {
+    name,
+    url: null,
+    enabled: true,
+    approvalMode: null,
+    headers: {},
+  };
   tables.set(name, created);
   return created;
 }
@@ -412,6 +419,12 @@ function applyMcpAssignment(
     }
     return;
   }
+  if (pathKeys.length === 4 && pathKeys[2] === "http_headers" && pathKeys[1] && pathKeys[3]) {
+    const server = tables.get(pathKeys[1]);
+    const lit = parseTomlStringLiteral(trimmedRhs);
+    if (server && lit && lit.rest.trim() === "") server.headers[pathKeys[3]] = lit.value;
+    return;
+  }
   if (pathKeys.length !== 3 || !pathKeys[1]) return;
   const server = getOrCreateMcpTable(tables, pathKeys[1]);
   const prop = pathKeys[2];
@@ -471,11 +484,6 @@ function parseCodexMcpTables(toml: string): CodexMcpTable[] {
   return [...tables.values()].filter((table) => table.enabled);
 }
 
-/** Codex `[mcp_servers.<name>]` tables and their `url` keys. */
-function codexMcpServers(toml: string): Array<{ name: string; url: string | null }> {
-  return parseCodexMcpTables(toml).map(({ name, url }) => ({ name, url }));
-}
-
 /** Active MCP server entries from a host JSON map (`mcpServers` or `mcp`). */
 function mcpEntriesFromMap(file: string, map: unknown): McpServerEntry[] {
   if (!isRecord(map)) return [];
@@ -508,15 +516,15 @@ export function listAntigravityGlobalMcpServers(): McpServerEntry[] {
   return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
 }
 
-/** Active MCP server entries across enabled `.agents/plugins/<name>/mcp_config.json` files. */
-function antigravityPluginMcpServers(cwd: string): McpServerEntry[] {
+/** `mcpServers` maps of enabled `.agents/plugins/<name>/mcp_config.json` files, with each file's path. */
+function antigravityPluginMcpMaps(cwd: string): Array<{ file: string; map: unknown }> {
   const agentsDir = path.join(cwd, ".agents");
   if (!hasLocalKind(agentsDir, "dir")) return [];
   const pluginsDir = path.join(agentsDir, "plugins");
   if (!hasLocalKind(pluginsDir, "dir")) return [];
   const dir = readDirNames(pluginsDir);
   if (!dir.ok) return [];
-  const out: McpServerEntry[] = [];
+  const out: Array<{ file: string; map: unknown }> = [];
   for (const pluginName of [...dir.names].sort()) {
     const pluginDir = path.join(pluginsDir, pluginName);
     if (!hasLocalKind(pluginDir, "dir")) continue;
@@ -530,11 +538,36 @@ function antigravityPluginMcpServers(cwd: string): McpServerEntry[] {
     const mcp = readJsonFile(mcpPath);
     if (!mcp.ok || !isRecord(mcp.value)) continue;
     const relFile = path.posix.join(".agents", "plugins", pluginName, "mcp_config.json");
-    out.push(...mcpEntriesFromMap(relFile, mcp.value["mcpServers"]));
+    out.push({ file: relFile, map: mcp.value["mcpServers"] });
   }
   return out;
 }
 
+/** One repo-local MCP config: a JSON server map or the parsed Codex TOML tables. */
+type McpSource =
+  | { file: string; kind: "json"; map: unknown }
+  | { file: string; kind: "codex"; tables: CodexMcpTable[] };
+
+/** Repo-local MCP configs of every host, in the order `listMcpServers` reports them. */
+function repoMcpSources(cwd: string): McpSource[] {
+  const json = (file: string, key: string): McpSource => ({
+    file,
+    kind: "json",
+    map: readJsonObject(cwd, file)?.[key],
+  });
+  return [
+    json(".mcp.json", "mcpServers"),
+    json(".cursor/mcp.json", "mcpServers"),
+    json(".opencode/opencode.json", "mcp"),
+    {
+      file: ".codex/config.toml",
+      kind: "codex",
+      tables: parseCodexMcpTables(readText(cwd, ".codex/config.toml")),
+    },
+    ...antigravityPluginMcpMaps(cwd).map((m): McpSource => ({ ...m, kind: "json" })),
+  ];
+}
+
 /**
  * Every active repo-local MCP server configured for any host: `.mcp.json` and
  * `.cursor/mcp.json` (`mcpServers`), `.opencode/opencode.json` (`mcp`),
@@ -542,21 +575,38 @@ function antigravityPluginMcpServers(cwd: string): McpServerEntry[] {
  * plugins (`.agents/plugins/<name>/mcp_config.json`).
  */
 export function listMcpServers(cwd: string): McpServerEntry[] {
-  const out: McpServerEntry[] = [
-    ...mcpEntriesFromMap(".mcp.json", readJsonObject(cwd, ".mcp.json")?.["mcpServers"]),
-    ...mcpEntriesFromMap(
-      ".cursor/mcp.json",
-      readJsonObject(cwd, ".cursor/mcp.json")?.["mcpServers"],
-    ),
-    ...mcpEntriesFromMap(
-      ".opencode/opencode.json",
-      readJsonObject(cwd, ".opencode/opencode.json")?.["mcp"],
-    ),
-  ];
-  for (const s of codexMcpServers(readText(cwd, ".codex/config.toml"))) {
-    out.push({ file: ".codex/config.toml", ...s });
+  const out: McpServerEntry[] = [];
+  for (const src of repoMcpSources(cwd)) {
+    if (src.kind === "json") out.push(...mcpEntriesFromMap(src.file, src.map));
+    else for (const { name, url } of src.tables) out.push({ file: src.file, name, url });
+  }
+  return out;
+}
+
+/**
+ * Value of request header `header` on the active MCP server `name`, one entry per
+ * repo-local host config that sets it to a string. Reads the same sources as
+ * `listMcpServers`; skips disabled entries and the user-global Antigravity config.
+ */
+export function listMcpServerHeaders(
+  cwd: string,
+  name: string,
+  header: string,
+): Array<{ file: string; value: string }> {
+  const out: Array<{ file: string; value: string }> = [];
+  for (const src of repoMcpSources(cwd)) {
+    if (src.kind === "codex") {
+      const value = src.tables.find((t) => t.name === name)?.headers[header];
+      if (typeof value === "string") out.push({ file: src.file, value });
+      continue;
+    }
+    if (!isRecord(src.map)) continue;
+    const entry = src.map[name];
+    if (!isRecord(entry) || entry["disabled"] === true || entry["enabled"] === false) continue;
+    const headers = entry["headers"];
+    const value = isRecord(headers) ? headers[header] : undefined;
+    if (typeof value === "string") out.push({ file: src.file, value });
   }
-  out.push(...antigravityPluginMcpServers(cwd));
   return out;
 }
 
diff --git a/.bkit/core/engine/commands/install/check.integration.test.ts b/.bkit/core/engine/commands/install/check.integration.test.ts
index 03149b018..8e3b08cbb 100644
--- a/.bkit/core/engine/commands/install/check.integration.test.ts
+++ b/.bkit/core/engine/commands/install/check.integration.test.ts
@@ -304,6 +304,119 @@ describe("bkit check — antigravity detected from any plugin file", () => {
   );
 });
 
+describe("#1041 — host-neutral MCP and drift checks", () => {
+  /** `bkit check` with `CI` and `BKIT_GH_TOKEN` removed: the token advisory stays silent when `CI` is set. */
+  function runCheckNoToken(): string {
+    const env: NodeJS.ProcessEnv = { ...process.env, NODE_NO_WARNINGS: "1" };
+    delete env["CI"];
+    delete env["BKIT_GH_TOKEN"];
+    const r = spawnSync(requireTsx(), [getInstallPath(), "check"], {
+      cwd: tmpDir,
+      encoding: "utf-8",
+      env,
+      timeout: 90_000,
+    });
+    return combinedOutput(r);
+  }
+
+  const readJson = (rel: string): Record<string, unknown> =>
+    JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8")) as Record<string, unknown>;
+  const writeJson = (rel: string, doc: unknown) =>
+    fs.writeFileSync(path.join(tmpDir, rel), JSON.stringify(doc, null, 2) + "\n");
+
+  it(
+    "opencode-only github install with BKIT_GH_TOKEN unset reports gh-mcp-token-unset-shell",
+    () => {
+      expect(runBkit(["install", "--opencode=openrouter", "--tracker=github"]).status).toBe(0);
+      expect(runCheckNoToken()).toContain("gh-mcp-token-unset-shell");
+    },
+    localLimit(180_000),
+  );
+
+  it(
+    "cursor-only board install without the projects toolset names .cursor/mcp.json",
+    () => {
+      expect(runBkit(["install", "--cursor", "--tracker=github"]).status).toBe(0);
+      const pkgPath = path.join(tmpDir, "package.json");
+      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8")) as {
+        bkit: { tracker: Record<string, unknown> };
+      };
+      pkg.bkit.tracker["github"] = { project: "https://github.com/orgs/acme/projects/7" };
+      fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
+
+      const clean = combinedOutput(runBkit(["check"]));
+      expect(clean).not.toContain("github-project-board-sync-unconfigured");
+
+      const mcp = readJson(".cursor/mcp.json") as {
+        mcpServers: { github: { headers: Record<string, string> } };
+      };
+      mcp.mcpServers.github.headers["X-MCP-Toolsets"] = "context,issues,pull_requests";
+      writeJson(".cursor/mcp.json", mcp);
+      const out = combinedOutput(runBkit(["check"]));
+      expect(out).toContain("github-project-board-sync-unconfigured");
+      expect(out).toContain(".cursor/mcp.json");
+    },
+    localLimit(180_000),
+  );
+
+  it(
+    "codex hooks.json drift names the file and missing keys",
+    () => {
+      expect(runBkit(["install", "--codex"]).status).toBe(0);
+      expect(runBkit(["check"]).status).toBe(0);
+      const doc = readJson(".codex/hooks.json") as { hooks: Record<string, unknown> };
+      delete doc.hooks["SessionStart"];
+      writeJson(".codex/hooks.json", doc);
+      const check = runBkit(["check"]);
+      expect(check.status).toBe(1);
+      const out = combinedOutput(check);
+      expect(out).toContain(".codex/hooks.json is missing bkit-owned content");
+      expect(out).toContain("SessionStart");
+    },
+    localLimit(180_000),
+  );
+
+  it(
+    "clean --codex --antigravity install checks with exit 0 and no drift explanation",
+    () => {
+      expect(runBkit(["install", "--codex", "--antigravity"]).status).toBe(0);
+      const check = runBkit(["check"]);
+      expect(check.status).toBe(0);
+      const out = combinedOutput(check);
+      expect(out).not.toContain("is missing bkit-owned content");
+      expect(out).not.toContain("has a bkit-managed block missing");
+    },
+    localLimit(180_000),
+  );
+
+  it(
+    "antigravity hooks.json and GEMINI.md drift are both explained",
+    () => {
+      expect(runBkit(["install", "--antigravity"]).status).toBe(0);
+      expect(runBkit(["check"]).status).toBe(0);
+      const doc = readJson(".agents/plugins/bkit/hooks.json") as { hooks: Record<string, unknown> };
+      const firstEvent = Object.keys(doc.hooks)[0]!;
+      delete doc.hooks[firstEvent];
+      writeJson(".agents/plugins/bkit/hooks.json", doc);
+      const gemini = path.join(tmpDir, "GEMINI.md");
+      fs.writeFileSync(
+        gemini,
+        fs
+          .readFileSync(gemini, "utf-8")
+          .split("\n")
+          .filter((l) => l.trim() !== "- Never save a snapshot of an issue's state here.")
+          .join("\n"),
+      );
+      const check = runBkit(["check"]);
+      expect(check.status).toBe(1);
+      const out = combinedOutput(check);
+      expect(out).toContain(".agents/plugins/bkit/hooks.json is missing bkit-owned content");
+      expect(out).toContain("GEMINI.md has a bkit-managed block missing");
+    },
+    localLimit(180_000),
+  );
+});
+
 // ---------------------------------------------------------------------------
 // check-owned-hooks
 // ---------------------------------------------------------------------------
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7f6fbad25..eeb04e3b5 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -205,3 +205,6 @@
 {"schema":3,"ts":1797593208562,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/install/project-docs.test.ts` \"keeps conflicting boundaries and anchor collisions for owner resolution\", `.bkit/core/engine/install/project-docs.test.ts` \"area migration dry run and completed rerun write nothing\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"77dc390db816f8539a6fbfd028801057b45d2491"},"recurrenceCount":9,"lastConfirmed":1797593208562}
 {"schema":3,"ts":1797593366178,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":22,"lastConfirmed":1797593366178}
 {"schema":3,"ts":1797677038043,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":27,"lastConfirmed":1797677038043}
+{"schema":3,"ts":1797725662135,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":23,"lastConfirmed":1797725662135}
+{"schema":3,"ts":1797725819400,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":24,"lastConfirmed":1797725819400}
+{"schema":3,"ts":1797730178275,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":13,"lastConfirmed":1797730178275}
diff --git a/.bkit/install.md b/.bkit/install.md
index d5b6e7e70..f96b7fd57 100644
--- a/.bkit/install.md
+++ b/.bkit/install.md
@@ -262,9 +262,9 @@ After the writes, bkit re-runs the credential and environment checks, because so

<!-- prettier-ignore -->
 | `id` | When |
 | --- | --- |
 | `bkit-managed-duplicate` | A managed markdown file holds an older unmarked copy of its block outside `bkit:start`/`bkit:end`: the block's `# ` title plus 10+ of its long lines verbatim, fenced code ignored. Install never updates that copy. Names each file and title line; delete the copy. |
-| `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` | `BKIT_GH_TOKEN` (GitHub MCP auth) unset / empty in shell while a `github` MCP server is configured — the whole tracker/PR/board MCP surface fails to connect. Suppressed in CI. |
+| `gh-mcp-token-unset-shell` / `gh-mcp-token-empty-shell` | `BKIT_GH_TOKEN` (GitHub MCP auth) unset / empty in shell while an enabled `github` MCP server is configured in `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` or `.codex/config.toml` (an Antigravity plugin server and a disabled entry do not count) — the whole tracker/PR/board MCP surface fails to connect. Suppressed in CI. |
 | `tracker-setup-none` / `-github` / `-linear` / `-jira` / `-unknown` | Optional post-install decision — which issue tracker is wired (`bkit.tracker.default`). `none` nudges `bkit install --tracker=…`. `-unknown` is a blocker: the value names no tracker bkit knows (for example `GitHub`), and the session-start tracker guard fails on it. See [§ Optional post-install decisions](#optional-post-install-decisions). |
-| `github-project-board-sync-unconfigured` | GitHub tracker active but Projects v2 board sync is half-configured (`bkit.tracker.github.project` empty, absent or not a board URL, and/or `.mcp.json` lacks the `projects` toolset when Claude is installed) — sync silently no-ops. Silence with `bkit.tracker.github.project: false`. |
+| `github-project-board-sync-unconfigured` | GitHub tracker active but Projects v2 board sync is half-configured (`bkit.tracker.github.project` empty, absent or not a board URL, and/or a host MCP config lacks the `projects` toolset: any repo-local config (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, Antigravity plugin `mcp_config.json`) whose `X-MCP-Toolsets` header omits it, named in the advisory, or, on a Claude install, a `.mcp.json` with no header at all; the check reads repo-local configs only, not `~/.gemini/config/mcp_config.json`) — sync silently no-ops. Silence with `bkit.tracker.github.project: false`. |
 | `github-project-token-scope` | A board is configured but `BKIT_GH_TOKEN` cannot reach it: a classic token lacks the `project` scope, or a fine-grained token's board query returns nothing. Board moves fall back to the MCP. Checked live via `gh`; skipped on cloud / CI. |
 | `dep-updater-absent` | No Renovate or Dependabot config. Copy one example and own it. `bkit.dependencies.updater: "none"` silences this. See [§ Optional post-install decisions](#optional-post-install-decisions). |
 | `dep-updater-both` | Both updater configs are present. Keep one. |
diff --git a/.bkit/version b/.bkit/version
index 1f22a39d8..9d1e38d5a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -206,7 +206,7 @@
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
-    ".bkit/install.md": "40e27ea41e0847f0e3f8e4725e76f7b15a0d83c51ce3911846c85b12b306000e",
+    ".bkit/install.md": "2c359a90ffa01ab35faf12f868581f2f2898b04eb3f8261a3bf4e95f9411af50",
     ".bkit/jsonl.md": "8237330748c04c0b5398c4adb64970cd5e61f62dacd2b934561ba8ea61e43520",
     ".bkit/providers.md": "6e6812bb0a6191bec77d89fd55019563e8e0c9d50515d5acad109afda80b360a",
     ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
diff --git a/dist/checks/after/auth.js b/dist/checks/after/auth.js
index 43c669384..ba0118cb9 100644
--- a/dist/checks/after/auth.js
+++ b/dist/checks/after/auth.js
@@ -3,7 +3,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { spawnSync } from "node:child_process";
-import { readJsonFile } from "../../shared/json.js";
+import { listMcpServers } from "../tips/detect.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { OPENCODE_PROVIDER_DEFAULTS } from "../../shared/egress.js";
 /**
@@ -21,25 +21,16 @@ export function detectShellGhMcpToken() {
     return "present";
 }
 /**
- * True when a `github` MCP server is configured in `.mcp.json` or
- * `.cursor/mcp.json` — i.e. BKIT_GH_TOKEN is actually consumed for MCP auth. Used to
- * gate the BKIT_GH_TOKEN shell advisory so it never fires in repos that use bkit for
- * CI only (no agent workflows / MCP servers).
+ * True when an enabled `github` MCP server is configured in a Claude (`.mcp.json`),
+ * Cursor (`.cursor/mcp.json`), OpenCode (`.opencode/opencode.json`) or Codex
+ * (`.codex/config.toml`) repo-local config — i.e. BKIT_GH_TOKEN is actually consumed
+ * for MCP auth. A disabled entry does not count, and an Antigravity plugin server is
+ * skipped because plugin config does not expand `${BKIT_GH_TOKEN}`. Used to gate the
+ * BKIT_GH_TOKEN shell advisory so it never fires in repos that use bkit for CI only
+ * (no agent workflows / MCP servers).
  */
 export function hasGithubMcpServer(cwd) {
-    for (const rel of [".mcp.json", path.join(".cursor", "mcp.json")]) {
-        const p = path.join(cwd, rel);
-        if (!fs.existsSync(p))
-            continue;
-        // Malformed config — ignore; a JSON-drift advisory covers that separately.
-        const cfg = readJsonFile(p);
-        if (!cfg.ok || typeof cfg.value !== "object" || cfg.value === null)
-            continue;
-        const servers = cfg.value.mcpServers;
-        if (servers?.github)
-            return true;
-    }
-    return false;
+    return listMcpServers(cwd).some((s) => s.name === "github" && !s.file.startsWith(".agents/plugins/"));
 }
 /**
  * BKIT_GH_TOKEN unset or empty in the shell while a `github` MCP server is configured.
diff --git a/dist/checks/after/github.js b/dist/checks/after/github.js
index 4228feaff..87caa37b9 100644
--- a/dist/checks/after/github.js
+++ b/dist/checks/after/github.js
@@ -7,8 +7,9 @@ import { execFileSync } from "node:child_process";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 import { ISSUE_TRACKERS } from "../../install/manifest.js";
 import { MCP_TOOLSETS_HEADER, parseToolsets } from "../../install/write.js";
-import { parseJson, readJsonFile } from "../../shared/json.js";
+import { parseJson } from "../../shared/json.js";
 import { readBkitConfig } from "../../shared/settings.js";
+import { listMcpServerHeaders } from "../tips/detect.js";
 import { isCloudOrCi } from "../before/env.js";
 /**
  * Detect whether branch protection is configured on `main`.
@@ -90,7 +91,7 @@ export function buildTrackerSetupAdvisory(cwd) {
             id: "tracker-setup-github",
             severity: "advisory",
             detect: "bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.",
-            action: "GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`.",
+            action: "GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).",
         };
     }
     if (tracker === "linear") {
@@ -136,30 +137,29 @@ function readGithubProjectConfig(cwd) {
         return "configured";
     return projectUrl === null ? "absent" : "invalid";
 }
+/** Repo-local MCP configs whose `github` server lists, or omits, the `projects` toolset. */
+function projectsToolsetFiles(cwd) {
+    const listing = [];
+    const omitting = [];
+    for (const { file, value } of listMcpServerHeaders(cwd, "github", MCP_TOOLSETS_HEADER)) {
+        (parseToolsets(value).includes("projects") ? listing : omitting).push(file);
+    }
+    return { listing, omitting };
+}
 /**
- * Inspect the root `.mcp.json` github server's `X-MCP-Toolsets` header for the
- * `projects` toolset (required for Projects v2 board sync):
- *   - "present" → header lists `projects`
- *   - "missing" → github server has a toolset header that omits `projects`
- *                 (installs predating the toolset addition)
- *   - "unknown" → no `.mcp.json`, no github server, or no header (can't judge)
+ * Inspect the `X-MCP-Toolsets` header of the `github` server in every repo-local host
+ * MCP config for the `projects` toolset (required for Projects v2 board sync):
+ *   - "present" → at least one header found and every one lists `projects`
+ *   - "missing" → some header omits `projects`
+ *   - "unknown" → no config sets the header (can't judge)
  *
- * Scoped to root `.mcp.json` only.
+ * The user-global Antigravity config is not read.
  */
 export function detectProjectsToolset(cwd) {
-    const mcpPath = path.join(cwd, ".mcp.json");
-    if (!fs.existsSync(mcpPath))
-        return "unknown";
-    const cfg = readJsonFile(mcpPath);
-    if (!cfg.ok || typeof cfg.value !== "object" || cfg.value === null)
-        return "unknown";
-    const servers = cfg.value.mcpServers;
-    const gh = servers?.github;
-    const headers = gh?.headers;
-    const toolsets = headers?.[MCP_TOOLSETS_HEADER];
-    if (typeof toolsets !== "string")
-        return "unknown";
-    return parseToolsets(toolsets).includes("projects") ? "present" : "missing";
+    const { listing, omitting } = projectsToolsetFiles(cwd);
+    if (omitting.length > 0)
+        return "missing";
+    return listing.length > 0 ? "present" : "unknown";
 }
 /**
  * GitHub Projects v2 board-sync prerequisite advisory. Board status sync needs
@@ -171,9 +171,9 @@ export function detectProjectsToolset(cwd) {
  *
  * Gates: at least one host module installed (`detectInstalledHostModules(cwd).size > 0`) AND tracker === "github".
  * Stays quiet on explicit opt-out (`bkit.tracker.github.project: false`) or when both
- * detectable prerequisites are satisfied (only `--claude` writes root `.mcp.json`, so
- * `toolset === "unknown"` satisfies the toolset check when `claude` is not installed;
- * PAT scope can't be checked locally).
+ * detectable prerequisites are satisfied (`toolset === "unknown"`, no config sets the
+ * header, satisfies the toolset check unless `claude` is installed; PAT scope can't be
+ * checked locally).
  */
 export function buildGithubProjectAdvisory(cwd) {
     const hosts = detectInstalledHostModules(cwd);
@@ -195,7 +195,9 @@ export function buildGithubProjectAdvisory(cwd) {
     if (configState === "invalid")
         missing.push("`bkit.tracker.github.project` is not a GitHub Projects board URL");
     if (toolset === "missing")
-        missing.push("the `projects` toolset is missing from `.mcp.json` `X-MCP-Toolsets`");
+        missing.push(`the \`projects\` toolset is missing from \`X-MCP-Toolsets\` in ${projectsToolsetFiles(cwd)
+            .omitting.map((f) => `\`${f}\``)
+            .join(", ")}`);
     const missingPhrase = missing.length > 0 ? `: ${missing.join("; ")}` : "";
     return {
         id: "github-project-board-sync-unconfigured",
@@ -211,8 +213,9 @@ export function buildGithubProjectAdvisory(cwd) {
             "       }\n\n" +
             "   Workflows set the board's Status field by option name: `In progress` when a phase starts, `In review` at hand-off. " +
             'A board whose Status options are named differently sets `"progress"` and `"review"` beside `"project"` to its own names.\n\n' +
-            "2. Ensure the root `.mcp.json` github server enables the `projects` toolset:\n\n" +
+            "2. Ensure the `github` server in each host's MCP config enables the `projects` toolset (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, an Antigravity plugin `mcp_config.json`) by setting the header:\n\n" +
             '       "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions"\n\n' +
+            '   In `.codex/config.toml` set it inline: `http_headers = { "X-MCP-Toolsets" = "context,issues,pull_requests,repos,users,projects,actions" }`.\n\n' +
             "3. The `BKIT_GH_TOKEN` PAT needs Projects read & write (repo scope is not enough): a fine-grained PAT gets it as an " +
             "organization permission, so it reaches organization boards only; a classic PAT with the `project` scope reaches " +
             "organization and personal boards.\n\n" +
diff --git a/dist/checks/before/files.js b/dist/checks/before/files.js
index a3fbf66f0..54b8eaae7 100644
--- a/dist/checks/before/files.js
+++ b/dist/checks/before/files.js
@@ -249,5 +249,17 @@ export function detectTier2TextDrift(cwd, relPath) {
 export const MARKERED_TEXT_DRIFT_PATHS = [
     "AGENTS.md",
     "CLAUDE.md",
+    "GEMINI.md",
     ".gitignore",
 ];
+/**
+ * Consumer JSON files `detectTier2JsonDrift` checks by deep containment against the raw
+ * shipped template. Per-tracker or per-provider renders are not on it.
+ */
+export const JSON_DRIFT_PATHS = [
+    ".claude/settings.json",
+    ".cursor/hooks.json",
+    ".codex/hooks.json",
+    ".agents/plugins/bkit/hooks.json",
+    ".agents/plugins/bkit/plugin.json",
+];
diff --git a/dist/checks/before/index.js b/dist/checks/before/index.js
index ea7b20cdb..b6d1a2838 100644
--- a/dist/checks/before/index.js
+++ b/dist/checks/before/index.js
@@ -15,7 +15,7 @@
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { detectBkitNotOnPath, detectMalformedPackageJson, detectNoPackageJson, detectNotGitRepo, detectInvalidAskSettings, detectInvalidAutoCompactWindow, detectInvalidEscalateSettings, detectBuildPublish, detectInvalidTaskCaps, detectTaskCapFormStale, detectUnmarkedPlans, } from "./repo.js";
-import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCloudBootstrapFingerprintMissing, detectTier2JsonDrift, detectTier2TextDrift, } from "./files.js";
+import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCloudBootstrapFingerprintMissing, detectTier2JsonDrift, detectTier2TextDrift, JSON_DRIFT_PATHS, } from "./files.js";
 import { detectBkitVersionMajorDowngrade, detectBkitVersionPinStale } from "./version.js";
 import { detectContextFetchContextMissing, detectContextFetchMissing, detectContextFetchProvisionMissing, detectContextFetchSourceNotEnabled, detectContextFetchUnbounded, } from "./context-fetch.js";
 import { detectExtraMcpServers, detectMissingMcpServers } from "./mcp.js";
@@ -69,7 +69,7 @@ export function runPreflight(modules, cwd = process.cwd(), installingVersion, is
         blockers.push(notGitRepo);
     // --- Advisory detectors ---
     // Phase 1: JSON containment drift advisory
-    for (const relPath of [".claude/settings.json", ".cursor/hooks.json"]) {
+    for (const relPath of JSON_DRIFT_PATHS) {
         const driftAdvisory = detectTier2JsonDrift(cwd, relPath);
         if (driftAdvisory)
             advisories.push(driftAdvisory);
diff --git a/dist/checks/tips/catalogue.js b/dist/checks/tips/catalogue.js
index 1d6eec968..c6e1b7e85 100644
--- a/dist/checks/tips/catalogue.js
+++ b/dist/checks/tips/catalogue.js
@@ -272,8 +272,8 @@ export const SETUP_TIPS = [
         title: "Give bkit its GitHub token",
         line: "You chose GitHub as your tracker, but bkit has no GitHub token, so every attempt to read an issue or open a pull request will fail. Add the token.",
         why: "Choosing GitHub only tells bkit where your issues live. The token is what lets it actually sign in. Without it the setting looks right but nothing works, which is confusing to track down.",
-        ask: "Add my GitHub token as `BKIT_GH_TOKEN` in .bkit/.env, check .mcp.json has the `github` server, then run `direnv allow` and tell me to restart the editor.",
-        steps: "`.bkit/install.md` § Local env setup. The `github` server entry belongs in `.mcp.json` / `.cursor/mcp.json` (`.bkit/cloud.md` § MCP issue-tracker integration).",
+        ask: "Add my GitHub token as `BKIT_GH_TOKEN` in .bkit/.env, check your host's MCP config has the `github` server (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` or `.codex/config.toml`), then run `direnv allow` and tell me to restart the editor.",
+        steps: "`.bkit/install.md` § Local env setup. The `github` server entry belongs in `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode) or `.codex/config.toml` (Codex) (`.bkit/cloud.md` § MCP issue-tracker integration).",
         advisories: ["gh-mcp-token-unset-shell", "gh-mcp-token-empty-shell"],
         fires: (cwd) => readBkitConfig(cwd).issueTracker === "github" &&
             (!hasGithubMcpServer(cwd) ||
diff --git a/dist/checks/tips/detect.js b/dist/checks/tips/detect.js
index 07fb60abf..aca29e01b 100644
--- a/dist/checks/tips/detect.js
+++ b/dist/checks/tips/detect.js
@@ -367,7 +367,13 @@ function getOrCreateMcpTable(tables, name) {
     const existing = tables.get(name);
     if (existing)
         return existing;
-    const created = { name, url: null, enabled: true, approvalMode: null };
+    const created = {
+        name,
+        url: null,
+        enabled: true,
+        approvalMode: null,
+        headers: {},
+    };
     tables.set(name, created);
     return created;
 }
@@ -390,6 +396,13 @@ function applyMcpAssignment(tables, pathKeys, rhs) {
         }
         return;
     }
+    if (pathKeys.length === 4 && pathKeys[2] === "http_headers" && pathKeys[1] && pathKeys[3]) {
+        const server = tables.get(pathKeys[1]);
+        const lit = parseTomlStringLiteral(trimmedRhs);
+        if (server && lit && lit.rest.trim() === "")
+            server.headers[pathKeys[3]] = lit.value;
+        return;
+    }
     if (pathKeys.length !== 3 || !pathKeys[1])
         return;
     const server = getOrCreateMcpTable(tables, pathKeys[1]);
@@ -454,10 +467,6 @@ function parseCodexMcpTables(toml) {
     }
     return [...tables.values()].filter((table) => table.enabled);
 }
-/** Codex `[mcp_servers.<name>]` tables and their `url` keys. */
-function codexMcpServers(toml) {
-    return parseCodexMcpTables(toml).map(({ name, url }) => ({ name, url }));
-}
 /** Active MCP server entries from a host JSON map (`mcpServers` or `mcp`). */
 function mcpEntriesFromMap(file, map) {
     if (!isRecord(map))
@@ -491,8 +500,8 @@ export function listAntigravityGlobalMcpServers() {
         return [];
     return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
 }
-/** Active MCP server entries across enabled `.agents/plugins/<name>/mcp_config.json` files. */
-function antigravityPluginMcpServers(cwd) {
+/** `mcpServers` maps of enabled `.agents/plugins/<name>/mcp_config.json` files, with each file's path. */
+function antigravityPluginMcpMaps(cwd) {
     const agentsDir = path.join(cwd, ".agents");
     if (!hasLocalKind(agentsDir, "dir"))
         return [];
@@ -522,10 +531,29 @@ function antigravityPluginMcpServers(cwd) {
         if (!mcp.ok || !isRecord(mcp.value))
             continue;
         const relFile = path.posix.join(".agents", "plugins", pluginName, "mcp_config.json");
-        out.push(...mcpEntriesFromMap(relFile, mcp.value["mcpServers"]));
+        out.push({ file: relFile, map: mcp.value["mcpServers"] });
     }
     return out;
 }
+/** Repo-local MCP configs of every host, in the order `listMcpServers` reports them. */
+function repoMcpSources(cwd) {
+    const json = (file, key) => ({
+        file,
+        kind: "json",
+        map: readJsonObject(cwd, file)?.[key],
+    });
+    return [
+        json(".mcp.json", "mcpServers"),
+        json(".cursor/mcp.json", "mcpServers"),
+        json(".opencode/opencode.json", "mcp"),
+        {
+            file: ".codex/config.toml",
+            kind: "codex",
+            tables: parseCodexMcpTables(readText(cwd, ".codex/config.toml")),
+        },
+        ...antigravityPluginMcpMaps(cwd).map((m) => ({ ...m, kind: "json" })),
+    ];
+}
 /**
  * Every active repo-local MCP server configured for any host: `.mcp.json` and
  * `.cursor/mcp.json` (`mcpServers`), `.opencode/opencode.json` (`mcp`),
@@ -533,15 +561,40 @@ function antigravityPluginMcpServers(cwd) {
  * plugins (`.agents/plugins/<name>/mcp_config.json`).
  */
 export function listMcpServers(cwd) {
-    const out = [
-        ...mcpEntriesFromMap(".mcp.json", readJsonObject(cwd, ".mcp.json")?.["mcpServers"]),
-        ...mcpEntriesFromMap(".cursor/mcp.json", readJsonObject(cwd, ".cursor/mcp.json")?.["mcpServers"]),
-        ...mcpEntriesFromMap(".opencode/opencode.json", readJsonObject(cwd, ".opencode/opencode.json")?.["mcp"]),
-    ];
-    for (const s of codexMcpServers(readText(cwd, ".codex/config.toml"))) {
-        out.push({ file: ".codex/config.toml", ...s });
+    const out = [];
+    for (const src of repoMcpSources(cwd)) {
+        if (src.kind === "json")
+            out.push(...mcpEntriesFromMap(src.file, src.map));
+        else
+            for (const { name, url } of src.tables)
+                out.push({ file: src.file, name, url });
+    }
+    return out;
+}
+/**
+ * Value of request header `header` on the active MCP server `name`, one entry per
+ * repo-local host config that sets it to a string. Reads the same sources as
+ * `listMcpServers`; skips disabled entries and the user-global Antigravity config.
+ */
+export function listMcpServerHeaders(cwd, name, header) {
+    const out = [];
+    for (const src of repoMcpSources(cwd)) {
+        if (src.kind === "codex") {
+            const value = src.tables.find((t) => t.name === name)?.headers[header];
+            if (typeof value === "string")
+                out.push({ file: src.file, value });
+            continue;
+        }
+        if (!isRecord(src.map))
+            continue;
+        const entry = src.map[name];
+        if (!isRecord(entry) || entry["disabled"] === true || entry["enabled"] === false)
+            continue;
+        const headers = entry["headers"];
+        const value = isRecord(headers) ? headers[header] : undefined;
+        if (typeof value === "string")
+            out.push({ file: src.file, value });
     }
-    out.push(...antigravityPluginMcpServers(cwd));
     return out;
 }
 /** True when any host config declares an MCP server named `name`. */
