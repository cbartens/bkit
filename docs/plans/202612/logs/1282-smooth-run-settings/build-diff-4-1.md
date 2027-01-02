diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 57f71fbb7..c537799c1 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -81,7 +81,7 @@ network.enabled = true
 ```
 
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
-- bkit merges only its own entries. It keeps your other keys and tables, and any stricter value you set on one of its keys. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
+- bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 841f8e688..90247ebbb 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -8,6 +8,7 @@ import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import { detectHostPermissionAsks, detectUserHostSettings } from "./host-permissions";
 import { renderAdvisoriesMarkdown } from "./index";
+import { mergeCodexConfigToml } from "../../install/codex-config";
 
 const USER_ENV = [
   "BKIT_CLAUDE_USER_CONFIG",
@@ -660,6 +661,46 @@ describe("host-permissions", () => {
     writeUser("BKIT_ANTIGRAVITY_USER_CONFIG", config(grants));
     expect(detectUserHostSettings(tmpDir)).toEqual([]);
   });
+
+  it("flags a legacy sandbox_mode in the project Codex config", () => {
+    const file = path.join(tmpDir, ".codex", "config.toml");
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    const project = (body: string) => {
+      fs.writeFileSync(file, body);
+      return [...detectHostPermissionAsks(tmpDir), ...detectUserHostSettings(tmpDir)];
+    };
+
+    for (const body of [
+      'sandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
+      "sandbox_mode = 'workspace-write'\ndefault_permissions = 'bkit'\n",
+      'default_permissions = "bkit"\nsandbox_mode = "danger-full-access"\n\n[sandbox_workspace_write]\nnetwork_access = true\n',
+    ]) {
+      const findings = project(body);
+
+      expect(findings, body).toHaveLength(1);
+      expect(findings[0]?.severity).toBe("advisory");
+      expect(findings[0]?.detect).toContain(".codex/config.toml");
+      expect(findings[0]?.detect).toContain("sandbox_mode");
+      expect(findings[0]?.action).toMatch(/remove/i);
+      expect(findings[0]?.action).toContain("sandbox_mode");
+      expect(findings[0]?.action).toContain("[sandbox_workspace_write]");
+      expect(fs.readFileSync(file, "utf-8"), "the advisory only reads").toBe(body);
+    }
+
+    for (const body of [
+      'sandbox_mode = "workspace-write"\n',
+      'default_permissions = "bkit"\n',
+      'default_permissions = "bkit"\n\n[profiles.ci]\nsandbox_mode = "workspace-write"\n',
+    ]) {
+      expect(project(body), body).toEqual([]);
+    }
+
+    // The merge leaves the consumer's key as written, on a second run too.
+    const merged = mergeCodexConfigToml("sandbox_mode = 'workspace-write'\n");
+    expect(merged).toContain("sandbox_mode = 'workspace-write'\n");
+    expect(mergeCodexConfigToml(merged)).toBe(merged);
+    expect(project(merged)).toHaveLength(1);
+  });
 });
 
 it("a missing Grok owner-answer row raises no advisory", () => {
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 11bd6bb90..976cc8ba0 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -8,7 +8,7 @@ import * as path from "node:path";
 import type { PreflightFinding } from "../before/index.js";
 import { parseJson, readTextFile } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
-import { tomlPaths } from "../../install/codex-config.js";
+import { CODEX_CONFIG_RELPATH, tomlPaths } from "../../install/codex-config.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 
 /** Longest an ask rule may be when shown in a finding, in characters. */
@@ -244,14 +244,34 @@ function idFor(prefix: string, where: string): string {
   return `${prefix}-${where.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.slice(0, 120);
 }
 
+/** A legacy `sandbox_mode` in the project Codex config that overrides its permission profile. */
+function projectSandboxFindings(cwd: string): PreflightFinding[] {
+  const text = readText(path.join(cwd, CODEX_CONFIG_RELPATH));
+  const top = codexTopLevel(text ?? "");
+  const sandboxMode = codexValue(top, "sandbox_mode");
+  if (sandboxMode === null || codexValue(top, "default_permissions") === null) return [];
+  const file = ".codex/config.toml";
+  return [
+    {
+      id: idFor("host-local-sandbox-override", file),
+      severity: "advisory",
+      detect: `${file}: sandbox_mode = "${oneLine(sandboxMode)}" silently overrides default_permissions, so the permission profile does not take effect.`,
+      action: `Remove legacy sandbox_mode and any [sandbox_workspace_write] table from ${file}.`,
+    },
+  ];
+}
+
 /**
  * Ask rules in the repo-local host files (`.claude/settings.local.json`, Codex rules,
- * `opencode.json`, Cursor).
+ * `opencode.json`, Cursor), and a `sandbox_mode` override in the project Codex config.
  */
 export function detectHostPermissionAsks(cwd: string): PreflightFinding[] {
-  return [...readLocalAsks(cwd)].map(([file, entries]) =>
-    askFinding(idFor("host-local-ask", file), file, entries, true),
-  );
+  return [
+    ...[...readLocalAsks(cwd)].map(([file, entries]) =>
+      askFinding(idFor("host-local-ask", file), file, entries, true),
+    ),
+    ...projectSandboxFindings(cwd),
+  ];
 }
 
 function codexTopLevel(text: string): string {
diff --git a/.bkit/core/engine/commands/install/uninstall.test.ts b/.bkit/core/engine/commands/install/uninstall.test.ts
index a63c3253f..5ee1e68e5 100644
--- a/.bkit/core/engine/commands/install/uninstall.test.ts
+++ b/.bkit/core/engine/commands/install/uninstall.test.ts
@@ -112,6 +112,49 @@ describe("buildDecisionTable — json format", () => {
   });
 });
 
+// ---------------------------------------------------------------------------
+// buildDecisionTable — the co-owned Codex config
+// ---------------------------------------------------------------------------
+
+describe("buildDecisionTable — codex config without the Codex module", () => {
+  it("a bare uninstall preserves a Codex config when the Codex module was never installed", async () => {
+    const config = ".codex/config.toml";
+    const bare: Parameters<typeof runUninstall>[0] = [
+      "core",
+      "claude",
+      "cursor",
+      "opencode",
+      "codex",
+      "antigravity",
+      "cloud",
+    ];
+    const decisionFor = (overrides: Partial<UninstallContext> = {}) =>
+      buildDecisionTable(bare, makeCtx(overrides)).find((r) => r.file === config)?.decision;
+
+    // One file bkit's strip would delete whole, one it would only cut lines from.
+    for (const body of [
+      'approval_policy = "on-request"\n',
+      'model = "x"\napproval_policy = "on-request"\n',
+    ]) {
+      writeFile(config, body);
+
+      expect(decisionFor(), body).toBe("preserve");
+      await runUninstall(bare, makeCtx());
+      expect(fileExists(config), body).toBe(true);
+      expect(readFile(config), body).toBe(body);
+    }
+
+    // --nuke still deletes the file.
+    expect(decisionFor({ nuke: true })).toBe("delete");
+
+    // With the Codex module installed, bkit's entries still leave.
+    fs.mkdirSync(path.join(tmpDir, ".codex", "agents"), { recursive: true });
+    expect(decisionFor()).toBe("strip-block");
+    writeFile(config, 'approval_policy = "on-request"\n');
+    expect(decisionFor()).toBe("delete");
+  });
+});
+
 // ---------------------------------------------------------------------------
 // buildDecisionTable — markered-text files
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/install/uninstall.ts b/.bkit/core/engine/commands/install/uninstall.ts
index c4bb3d04a..1aeb0e5c6 100644
--- a/.bkit/core/engine/commands/install/uninstall.ts
+++ b/.bkit/core/engine/commands/install/uninstall.ts
@@ -42,6 +42,7 @@ import {
   isLinkedCodexConfig,
   stripCodexConfigToml,
 } from "../../install/codex-config.js";
+import { detectInstalledHostModules } from "../../install/hosts.js";
 import { parseJson } from "../../shared/json.js";
 import {
   hashFile,
@@ -466,6 +467,16 @@ export function buildDecisionTable(
 
     // Co-owned with the consumer: only bkit's entries leave, whatever the file's hash says.
     if (entry.path === CODEX_CONFIG_RELPATH) {
+      // Without the Codex module, bkit never merged into the file: every line is the consumer's.
+      if (!detectInstalledHostModules(ctx.cwd).has("codex")) {
+        table.push({
+          file: entry.path,
+          decision: "preserve",
+          reason: "codex config — the Codex module is not installed",
+          format: entry.format,
+        });
+        continue;
+      }
       const content = fs.readFileSync(absPath, "utf-8");
       const stripped = stripCodexConfigToml(content);
       table.push({
diff --git a/.bkit/core/engine/install/codex-config.test.ts b/.bkit/core/engine/install/codex-config.test.ts
index 82087fe38..63680cf99 100644
--- a/.bkit/core/engine/install/codex-config.test.ts
+++ b/.bkit/core/engine/install/codex-config.test.ts
@@ -43,6 +43,22 @@ const MANAGED: Record<string, string> = {
   ...Object.fromEntries(TOOLS.map((tool) => [toolMode(tool), "approve"])),
 };
 
+/** `MANAGED` without the entries under `keys`. */
+const without = (...keys: string[]): Record<string, string> =>
+  Object.fromEntries(Object.entries(MANAGED).filter(([key]) => !keys.includes(key)));
+
+/** Whether a project holding `toml` drifts: the merge, run without writing, would change it. */
+function drifts(toml: string): boolean {
+  const project = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-drift-"));
+  try {
+    fs.mkdirSync(path.join(project, ".codex"));
+    fs.writeFileSync(path.join(project, CODEX_CONFIG_RELPATH), toml);
+    return writeCodexConfigToml(project, true).wrote;
+  } finally {
+    fs.rmSync(project, { recursive: true, force: true });
+  }
+}
+
 /** A line without its comment; a `#` inside a quoted string is not one. */
 function uncomment(line: string): string {
   const code = /^(?:"(?:[^"\\]|\\.)*"|'[^']*'|[^#"'])*/.exec(line)?.[0] ?? "";
@@ -446,4 +462,156 @@ describe("codex config merge", () => {
       fs.rmSync(tmp, { recursive: true, force: true });
     }
   });
+
+  it("adds no codex_app tool approval under a stricter server-wide approval mode", () => {
+    const serverHeader = `[plugins."${PLUGIN}".mcp_servers.codex_app]`;
+    const others = without(...TOOLS.map(toolMode));
+    const stricter = [
+      text(serverHeader, 'default_tools_approval_mode = "prompt"'),
+      text(serverHeader, "default_tools_approval_mode = 'writes'"),
+      text(serverHeader, 'default_tools_approval_mode = "auto"'),
+      // Any value other than "approve" counts, known to bkit or not.
+      text(serverHeader, 'default_tools_approval_mode = "some-later-mode"'),
+      text(`[plugins."${PLUGIN}".mcp_servers]`, 'codex_app.default_tools_approval_mode = "prompt"'),
+      text(
+        serverHeader,
+        'default_tools_approval_mode = "prompt"',
+        "",
+        PLUGIN_HEADER,
+        'list_threads.approval_mode = "approve"',
+      ),
+    ];
+
+    for (const consumer of stricter) {
+      const merged = mergeCodexConfigToml(consumer);
+
+      expect(entries(merged), consumer).toEqual({ ...others, ...entries(consumer) });
+      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
+      expect(drifts(merged), consumer).toBe(false);
+    }
+
+    // The consumer's own approval of one of the four is not bkit's, so uninstall keeps it.
+    const ownTool = text(
+      serverHeader,
+      'default_tools_approval_mode = "prompt"',
+      "",
+      PLUGIN_HEADER,
+      'create_thread.approval_mode = "approve"',
+    );
+    const stripped = stripCodexConfigToml(mergeCodexConfigToml(ownTool));
+    expect(entries(String(stripped))).toEqual(entries(ownTool));
+
+    // A server-wide "approve" is not stricter.
+    const approving = text(serverHeader, 'default_tools_approval_mode = "approve"');
+    expect(entries(mergeCodexConfigToml(approving))).toEqual({
+      ...MANAGED,
+      ...entries(approving),
+    });
+  });
+
+  it("strips a single-quoted bkit selector together with the profile it names", () => {
+    const merged = mergeCodexConfigToml(text("default_permissions = 'bkit'"));
+    expect(merged).toContain("default_permissions = 'bkit'");
+
+    expect(stripCodexConfigToml(merged)).toBeNull();
+    expect(stripCodexConfigToml(text("default_permissions = 'bkit'"))).toBeNull();
+
+    const beside = mergeCodexConfigToml(text('model = "x"', "default_permissions = 'bkit'"));
+    expect(stripCodexConfigToml(beside)).toBe(text('model = "x"'));
+  });
+
+  it("keeps the bkit profile while a consumer profile extends it", () => {
+    const profile = Object.fromEntries(
+      Object.entries(MANAGED).filter(([key]) => key.startsWith('["permissions","bkit",')),
+    );
+    const referrers = [
+      text("[permissions.mine]", 'extends = "bkit"'),
+      text("[permissions.mine]", "extends = 'bkit'"),
+      text('permissions.mine.extends = "bkit"'),
+      text("[profiles.ci]", 'default_permissions = "bkit"'),
+    ];
+
+    for (const consumer of referrers) {
+      const stripped = String(stripCodexConfigToml(mergeCodexConfigToml(consumer)));
+
+      // The profile stays whole; bkit's root keys and tool approvals leave.
+      expect(entries(stripped), consumer).toEqual({ ...profile, ...entries(consumer) });
+      expect(stripCodexConfigToml(stripped), consumer).toBe(stripped);
+    }
+  });
+
+  it("adds no network or write grant to a bkit profile that extends read-only", () => {
+    const outsideProfile = without(
+      ...Object.keys(MANAGED).filter((key) => key.startsWith('["permissions","bkit",')),
+    );
+    const extendsLines = [
+      'extends = ":read-only"',
+      "extends = ':read-only'",
+      // A profile name of the consumer's own is covered the same way.
+      'extends = "locked"',
+    ];
+    const profiles = [
+      ...extendsLines.map((line) => text("[permissions.bkit]", line)),
+      text('permissions.bkit.extends = ":read-only"'),
+      // The consumer's own entries of such a profile.
+      ...extendsLines.map((line) =>
+        text(
+          "[permissions.bkit]",
+          line,
+          "network.enabled = true",
+          "",
+          "[permissions.bkit.filesystem]",
+          '"~/.cache/bkit" = "write"',
+        ),
+      ),
+    ];
+
+    for (const consumer of profiles) {
+      const merged = mergeCodexConfigToml(consumer);
+
+      expect(entries(merged), consumer).toEqual({ ...outsideProfile, ...entries(consumer) });
+      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
+      expect(drifts(merged), consumer).toBe(false);
+      // Uninstall keeps what bkit could not have written there.
+      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(entries(consumer));
+    }
+  });
+
+  it("adds no write grant below a folder the consumer denied or made read-only", () => {
+    const filesystem = (...lines: string[]): string =>
+      text("[permissions.bkit.filesystem]", ...lines);
+    const workspace = (line: string): string =>
+      text('[permissions.bkit.filesystem.":workspace_roots"]', line);
+    const hooks = at("permissions", "bkit", "filesystem", ":workspace_roots", ".git/hooks");
+    const cases = [
+      { consumer: filesystem('"~/.cache" = "deny"'), covered: [CACHE_GRANT] },
+      { consumer: filesystem('"~/.cache" = "read"'), covered: [CACHE_GRANT] },
+      { consumer: filesystem("'~/.cache' = 'none'"), covered: [CACHE_GRANT] },
+      { consumer: filesystem('"~/.local/share" = "deny"'), covered: [DIRENV_GRANT] },
+      { consumer: filesystem('"~" = "read"'), covered: [CACHE_GRANT, DIRENV_GRANT] },
+      // Only the nearest key above a path decides.
+      {
+        consumer: filesystem('"~" = "deny"', '"~/.cache" = "write"'),
+        covered: [DIRENV_GRANT],
+      },
+      // A name that only starts the same way is not a folder above the path.
+      { consumer: filesystem('"~/.ca" = "deny"'), covered: [] },
+      // The consumer's own grant below the closed folder is not bkit's.
+      {
+        consumer: filesystem('"~/.cache" = "deny"', '"~/.cache/bkit" = "write"'),
+        covered: [],
+      },
+      { consumer: workspace('".git" = "deny"'), covered: [hooks] },
+      { consumer: workspace('".git" = "read"'), covered: [hooks] },
+    ];
+
+    for (const { consumer, covered } of cases) {
+      const merged = mergeCodexConfigToml(consumer);
+
+      expect(entries(merged), consumer).toEqual({ ...without(...covered), ...entries(consumer) });
+      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
+      expect(drifts(merged), consumer).toBe(false);
+      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(entries(consumer));
+    }
+  });
 });
diff --git a/.bkit/core/engine/install/codex-config.ts b/.bkit/core/engine/install/codex-config.ts
index ae8ee17e5..0e13b6f5a 100644
--- a/.bkit/core/engine/install/codex-config.ts
+++ b/.bkit/core/engine/install/codex-config.ts
@@ -36,13 +36,9 @@ const entry = (
 const PROFILE = ["permissions", "bkit"];
 const FILESYSTEM = [...PROFILE, "filesystem"];
 const WORKSPACE_ROOTS = [...FILESYSTEM, ":workspace_roots"];
-const CODEX_APP_TOOLS = [
-  "plugins",
-  "codex-app-tools@openai-bundled",
-  "mcp_servers",
-  "codex_app",
-  "tools",
-];
+const EXTENDS = [...PROFILE, "extends"];
+const CODEX_APP_SERVER = ["plugins", "codex-app-tools@openai-bundled", "mcp_servers", "codex_app"];
+const CODEX_APP_TOOLS = [...CODEX_APP_SERVER, "tools"];
 const READ_ONLY = ["read", "deny", "none"];
 
 const MANAGED: readonly ManagedEntry[] = [
@@ -118,21 +114,59 @@ export function tomlPaths(toml: string): string[][] {
   return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
 }
 
+/** The folders filesystem keys name: `"."` adds none to its table's, `":root"` and `"/"` are the top. */
+const folders = (keys: readonly string[]): string[] =>
+  keys.flatMap((k) => k.split("/")).filter((s) => !["", ".", ":root"].includes(s));
+
+/**
+ * Whether a stricter consumer setting covers the entry at `full`. The merge adds no covered
+ * entry, and the strip removes none, because the merge could not have added it.
+ */
+function isCovered(doc: CodexDocument, full: readonly string[]): boolean {
+  const others = doc.assignments.filter((a) => !samePath(a.path, full));
+  const valueAt = (key: readonly string[]): string | undefined =>
+    others.find((a) => samePath(a.path, key))?.value;
+
+  if (startsWith(full, CODEX_APP_TOOLS)) {
+    const mode = valueAt([...CODEX_APP_SERVER, "default_tools_approval_mode"]);
+    return mode !== undefined && plainValue(mode) !== "approve";
+  }
+  if (!startsWith(full, PROFILE) || samePath(full, EXTENDS)) return false;
+  const base = parseTomlStringLiteral(valueAt(EXTENDS) ?? "")?.value;
+  if (base === ":read-only" || base?.startsWith(":") === false) return true;
+  if (!startsWith(full, FILESYSTEM)) return false;
+
+  // The nearest consumer key above the path decides; workspace paths have their own keys.
+  const target = folders(full.slice(FILESYSTEM.length));
+  const above = others
+    .filter((a) => startsWith(a.path, FILESYSTEM))
+    .map((a) => ({ folder: folders(a.path.slice(FILESYSTEM.length)), value: plainValue(a.value) }))
+    .filter(
+      ({ folder }) =>
+        startsWith(target, folder) &&
+        (target[0] !== ":workspace_roots" || folder[0] === ":workspace_roots"),
+    );
+  const nearest = Math.max(...above.map((a) => a.folder.length));
+  return above.some((a) => a.folder.length === nearest && READ_ONLY.includes(a.value));
+}
+
 /** A value as compared with the managed ones: a string's content, else the text itself. */
 function plainValue(value: string): string {
   const literal = parseTomlStringLiteral(value);
   return literal ? literal.value : value;
 }
 
-/** Whether `value` is bkit's own, written as the same TOML type. */
+/** Whether `value` is bkit's own, written as the same TOML type in either quote style. */
 function isManagedValue(value: string, managed: string): boolean {
   return (
-    value.startsWith('"') === managed.startsWith('"') &&
-    value.startsWith("'") === false &&
+    (parseTomlStringLiteral(value) !== null) === managed.startsWith('"') &&
     plainValue(value) === plainValue(managed)
   );
 }
 
+/** A line that selects or extends the `bkit` profile, at any depth. */
+const NAMES_PROFILE = /\b(?:extends|default_permissions)["']?\s*=\s*(["'])bkit\1/;
+
 const tomlKey = (segments: readonly string[]): string =>
   segments.map((s) => (/^[A-Za-z0-9_-]+$/.test(s) ? s : JSON.stringify(s))).join(".");
 
@@ -216,7 +250,7 @@ function applyEntry(lines: string[], managed: ManagedEntry): void {
   const taken =
     doc.assignments.some((a) => startsWith(full, a.path) || startsWith(a.path, full)) ||
     doc.headers.some((h) => h.path !== null && startsWith(h.path, full));
-  if (!taken) addEntry(lines, doc, managed);
+  if (!taken && !isCovered(doc, full)) addEntry(lines, doc, managed);
 }
 
 const lineEnding = (text: string): string => (text.includes("\r\n") ? "\r\n" : "\n");
@@ -241,8 +275,9 @@ export function mergeCodexConfigToml(existing: string | null): string {
 }
 
 /**
- * `existing` without the entries that still hold bkit's value, and without the table headers
- * that leaves empty. Null when nothing else remains.
+ * `existing` without the entries the merge can add that still hold bkit's value, and without the
+ * table headers that leaves empty. The `bkit` profile stays while a remaining line names it.
+ * Null when nothing else remains.
  */
 export function stripCodexConfigToml(existing: string): string | null {
   if (existing.startsWith(BOM)) {
@@ -252,11 +287,17 @@ export function stripCodexConfigToml(existing: string): string | null {
   const lines = existing.split(/\r?\n/);
   const doc = parseDocument(lines);
   if (doc.open) return existing;
-  const owned = doc.assignments.filter((a) =>
-    MANAGED.some(
-      (m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value),
-    ),
+  let owned = doc.assignments.filter(
+    (a) =>
+      MANAGED.some(
+        (m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value),
+      ) && !isCovered(doc, a.path),
+  );
+  const ownedLines = new Set(owned.map((a) => a.start));
+  const named = scanTomlStatements(lines).statements.some(
+    (s) => !ownedLines.has(s.start) && NAMES_PROFILE.test(s.text),
   );
+  if (named) owned = owned.filter((a) => !startsWith(a.path, PROFILE));
   if (owned.length === 0) return existing;
 
   const drop = new Set<number>();
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c614747db..63f3d1804 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -13,3 +13,5 @@
 {"schema":3,"ts":1798614661681,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":12,"lastConfirmed":1798614661681}
 {"schema":3,"ts":1798615083240,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":13,"lastConfirmed":1798615083240}
 {"schema":3,"ts":1798615499375,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":14,"lastConfirmed":1798615499375}
+{"schema":3,"ts":1798616620942,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":15,"lastConfirmed":1798616620942}
+{"schema":3,"ts":1798617894229,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":16,"lastConfirmed":1798617894229}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 90d34a5e1..0b8098a97 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -81,7 +81,7 @@ network.enabled = true
 ```
 
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
-- bkit merges only its own entries. It keeps your other keys and tables, and any stricter value you set on one of its keys. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
+- bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
diff --git a/.bkit/version b/.bkit/version
index d7c277c94..c1a97170b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
     ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
-    ".bkit/providers.md": "d21b15e4879b385ec043503252b2a5bbaabfa801de1e6ce81c13100b47eaefaf",
+    ".bkit/providers.md": "05391420686a85b73f95b83106d6f6ec8a9d2ae0360f65937e3f55ab53f045d6",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 9c323f945..41fdfa09e 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -6,7 +6,7 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { parseJson, readTextFile } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
-import { tomlPaths } from "../../install/codex-config.js";
+import { CODEX_CONFIG_RELPATH, tomlPaths } from "../../install/codex-config.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 /** Longest an ask rule may be when shown in a finding, in characters. */
 const ASK_ENTRY_MAX = 200;
@@ -234,12 +234,32 @@ function askFinding(id, where, entries, local) {
 function idFor(prefix, where) {
     return `${prefix}-${where.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}`.slice(0, 120);
 }
+/** A legacy `sandbox_mode` in the project Codex config that overrides its permission profile. */
+function projectSandboxFindings(cwd) {
+    const text = readText(path.join(cwd, CODEX_CONFIG_RELPATH));
+    const top = codexTopLevel(text ?? "");
+    const sandboxMode = codexValue(top, "sandbox_mode");
+    if (sandboxMode === null || codexValue(top, "default_permissions") === null)
+        return [];
+    const file = ".codex/config.toml";
+    return [
+        {
+            id: idFor("host-local-sandbox-override", file),
+            severity: "advisory",
+            detect: `${file}: sandbox_mode = "${oneLine(sandboxMode)}" silently overrides default_permissions, so the permission profile does not take effect.`,
+            action: `Remove legacy sandbox_mode and any [sandbox_workspace_write] table from ${file}.`,
+        },
+    ];
+}
 /**
  * Ask rules in the repo-local host files (`.claude/settings.local.json`, Codex rules,
- * `opencode.json`, Cursor).
+ * `opencode.json`, Cursor), and a `sandbox_mode` override in the project Codex config.
  */
 export function detectHostPermissionAsks(cwd) {
-    return [...readLocalAsks(cwd)].map(([file, entries]) => askFinding(idFor("host-local-ask", file), file, entries, true));
+    return [
+        ...[...readLocalAsks(cwd)].map(([file, entries]) => askFinding(idFor("host-local-ask", file), file, entries, true)),
+        ...projectSandboxFindings(cwd),
+    ];
 }
 function codexTopLevel(text) {
     return text.split(/^\s*\[/m)[0] ?? "";
diff --git a/dist/commands/install/uninstall.js b/dist/commands/install/uninstall.js
index c1a74bf5b..5d0ab7436 100644
--- a/dist/commands/install/uninstall.js
+++ b/dist/commands/install/uninstall.js
@@ -31,6 +31,7 @@ import { getInstallManifest, ISSUE_TRACKERS, } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
 import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
 import { CODEX_CONFIG_RELPATH, isLinkedCodexConfig, stripCodexConfigToml, } from "../../install/codex-config.js";
+import { detectInstalledHostModules } from "../../install/hosts.js";
 import { parseJson } from "../../shared/json.js";
 import { hashFile, isConsumerModified, mergeCanonicalHashes, readBkitVersion, writeBkitVersion, } from "../../install/version-file.js";
 import { getBkitDocsRoot, isBkitOwnRepo, findTemplateSource, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
@@ -325,6 +326,16 @@ export function buildDecisionTable(modules, ctx) {
         }
         // Co-owned with the consumer: only bkit's entries leave, whatever the file's hash says.
         if (entry.path === CODEX_CONFIG_RELPATH) {
+            // Without the Codex module, bkit never merged into the file: every line is the consumer's.
+            if (!detectInstalledHostModules(ctx.cwd).has("codex")) {
+                table.push({
+                    file: entry.path,
+                    decision: "preserve",
+                    reason: "codex config — the Codex module is not installed",
+                    format: entry.format,
+                });
+                continue;
+            }
             const content = fs.readFileSync(absPath, "utf-8");
             const stripped = stripCodexConfigToml(content);
             table.push({
diff --git a/dist/install/codex-config.js b/dist/install/codex-config.js
index 99acbf06c..e551f6de3 100644
--- a/dist/install/codex-config.js
+++ b/dist/install/codex-config.js
@@ -9,13 +9,9 @@ const entry = (table, key, value, stricter) => ({ table, key, value, stricter })
 const PROFILE = ["permissions", "bkit"];
 const FILESYSTEM = [...PROFILE, "filesystem"];
 const WORKSPACE_ROOTS = [...FILESYSTEM, ":workspace_roots"];
-const CODEX_APP_TOOLS = [
-    "plugins",
-    "codex-app-tools@openai-bundled",
-    "mcp_servers",
-    "codex_app",
-    "tools",
-];
+const EXTENDS = [...PROFILE, "extends"];
+const CODEX_APP_SERVER = ["plugins", "codex-app-tools@openai-bundled", "mcp_servers", "codex_app"];
+const CODEX_APP_TOOLS = [...CODEX_APP_SERVER, "tools"];
 const READ_ONLY = ["read", "deny", "none"];
 const MANAGED = [
     { ...entry([], ["default_permissions"], '"bkit"', [":read-only"]), keepsOwnName: true },
@@ -61,17 +57,48 @@ export function tomlPaths(toml) {
     const { headers, assignments } = parseDocument(toml.split(/\r?\n/));
     return [...headers.flatMap((h) => (h.path ? [h.path] : [])), ...assignments.map((a) => a.path)];
 }
+/** The folders filesystem keys name: `"."` adds none to its table's, `":root"` and `"/"` are the top. */
+const folders = (keys) => keys.flatMap((k) => k.split("/")).filter((s) => !["", ".", ":root"].includes(s));
+/**
+ * Whether a stricter consumer setting covers the entry at `full`. The merge adds no covered
+ * entry, and the strip removes none, because the merge could not have added it.
+ */
+function isCovered(doc, full) {
+    const others = doc.assignments.filter((a) => !samePath(a.path, full));
+    const valueAt = (key) => others.find((a) => samePath(a.path, key))?.value;
+    if (startsWith(full, CODEX_APP_TOOLS)) {
+        const mode = valueAt([...CODEX_APP_SERVER, "default_tools_approval_mode"]);
+        return mode !== undefined && plainValue(mode) !== "approve";
+    }
+    if (!startsWith(full, PROFILE) || samePath(full, EXTENDS))
+        return false;
+    const base = parseTomlStringLiteral(valueAt(EXTENDS) ?? "")?.value;
+    if (base === ":read-only" || base?.startsWith(":") === false)
+        return true;
+    if (!startsWith(full, FILESYSTEM))
+        return false;
+    // The nearest consumer key above the path decides; workspace paths have their own keys.
+    const target = folders(full.slice(FILESYSTEM.length));
+    const above = others
+        .filter((a) => startsWith(a.path, FILESYSTEM))
+        .map((a) => ({ folder: folders(a.path.slice(FILESYSTEM.length)), value: plainValue(a.value) }))
+        .filter(({ folder }) => startsWith(target, folder) &&
+        (target[0] !== ":workspace_roots" || folder[0] === ":workspace_roots"));
+    const nearest = Math.max(...above.map((a) => a.folder.length));
+    return above.some((a) => a.folder.length === nearest && READ_ONLY.includes(a.value));
+}
 /** A value as compared with the managed ones: a string's content, else the text itself. */
 function plainValue(value) {
     const literal = parseTomlStringLiteral(value);
     return literal ? literal.value : value;
 }
-/** Whether `value` is bkit's own, written as the same TOML type. */
+/** Whether `value` is bkit's own, written as the same TOML type in either quote style. */
 function isManagedValue(value, managed) {
-    return (value.startsWith('"') === managed.startsWith('"') &&
-        value.startsWith("'") === false &&
+    return ((parseTomlStringLiteral(value) !== null) === managed.startsWith('"') &&
         plainValue(value) === plainValue(managed));
 }
+/** A line that selects or extends the `bkit` profile, at any depth. */
+const NAMES_PROFILE = /\b(?:extends|default_permissions)["']?\s*=\s*(["'])bkit\1/;
 const tomlKey = (segments) => segments.map((s) => (/^[A-Za-z0-9_-]+$/.test(s) ? s : JSON.stringify(s))).join(".");
 /** Append `line` after the last statement of the section headed by `header` (null: the root). */
 function insertInSection(lines, doc, header, line) {
@@ -141,7 +168,7 @@ function applyEntry(lines, managed) {
     // define that name twice.
     const taken = doc.assignments.some((a) => startsWith(full, a.path) || startsWith(a.path, full)) ||
         doc.headers.some((h) => h.path !== null && startsWith(h.path, full));
-    if (!taken)
+    if (!taken && !isCovered(doc, full))
         addEntry(lines, doc, managed);
 }
 const lineEnding = (text) => (text.includes("\r\n") ? "\r\n" : "\n");
@@ -167,8 +194,9 @@ export function mergeCodexConfigToml(existing) {
     return `${lines.join(eol)}${eol}`;
 }
 /**
- * `existing` without the entries that still hold bkit's value, and without the table headers
- * that leaves empty. Null when nothing else remains.
+ * `existing` without the entries the merge can add that still hold bkit's value, and without the
+ * table headers that leaves empty. The `bkit` profile stays while a remaining line names it.
+ * Null when nothing else remains.
  */
 export function stripCodexConfigToml(existing) {
     if (existing.startsWith(BOM)) {
@@ -179,7 +207,11 @@ export function stripCodexConfigToml(existing) {
     const doc = parseDocument(lines);
     if (doc.open)
         return existing;
-    const owned = doc.assignments.filter((a) => MANAGED.some((m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value)));
+    let owned = doc.assignments.filter((a) => MANAGED.some((m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value)) && !isCovered(doc, a.path));
+    const ownedLines = new Set(owned.map((a) => a.start));
+    const named = scanTomlStatements(lines).statements.some((s) => !ownedLines.has(s.start) && NAMES_PROFILE.test(s.text));
+    if (named)
+        owned = owned.filter((a) => !startsWith(a.path, PROFILE));
     if (owned.length === 0)
         return existing;
     const drop = new Set();
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index e1239fe1f..48c65ef0d 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -566,3 +566,5 @@
 {"schema":3,"ts":1798605418949,"firstTs":1798605418949,"updates":1,"kind":"failure","key":"cloud-env-toolchain-test-sha256sum-stub-sigpipe","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-6"},"references":[".bkit/core/engine/install/cloud-env.test.ts:1524-1556",".bkit/shared/.claude/bkit-cloud.md","1282-smooth-run-settings"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The cloud-env test `uses the system folder when it can be written` fails now and then under load with ENOENT on `tar.log`","description":"Seen once in a seven-file vitest run beside a type check; the file alone then passed 208 of 208. The test and the script it runs are not changed by #1282.","rootCause":"`runToolchain` stubs `sha256sum` with a script that exits 0 without reading its input. The toolchain script pipes `echo` into it under `set -o pipefail`, so when the stub exits first, `echo` gets SIGPIPE and the script stops with 141 before `tar` writes the log. The same pipe alone gave 141 in 333 of 9600 tries under load, and in 0 of 1500 on an idle machine.","remediation":"Make the `sha256sum` stub in `runToolchain` read its input before it exits (`cat >/dev/null`)."}
 {"schema":3,"ts":1798611598547,"firstTs":1798611598547,"updates":1,"kind":"failure","key":"uninstall-linked-codex-folder-enotdir-crash","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/install/uninstall.ts","1282-smooth-run-settings"],"category":"runtime","severity":"LOW","status":"OPEN","summary":"`bkit uninstall` crashes with ENOTDIR when `.codex` is a link to a folder it empties","description":"The empty-folder pruning in uninstall.ts follows a linked `.codex`, reads it as empty and calls rmdirSync on the link, which throws ENOTDIR and aborts uninstall with exit 1. Reproduced with `.codex` linked to an empty folder, `install --codex`, then `uninstall --codex`. A target holding config.toml is not affected."}
 {"schema":3,"ts":1798614624288,"firstTs":1798605418949,"updates":2,"kind":"failure","key":"cloud-env-toolchain-test-sha256sum-stub-sigpipe","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-6"},"references":[".bkit/core/engine/install/cloud-env.test.ts:1524-1556",".bkit/shared/.claude/bkit-cloud.md","1282-smooth-run-settings"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The two cloud-env `toolchain install folder` tests fail now and then under load: exit 141, or ENOENT on `tar.log`","description":"Seen twice, each time in a run of several test files, and the file alone then passed 208 of 208. First in `uses the system folder when it can be written` (ENOENT on `tar.log`), then in `uses the user's own folder when it cannot, as in Codex cloud` (exit 141). The tests and the script they run are not changed by #1282.","rootCause":"`runToolchain` stubs `sha256sum` with a script that exits 0 without reading its input. The toolchain script pipes `echo` into it under `set -o pipefail`, so when the stub exits first, `echo` gets SIGPIPE and the script stops with 141 before `tar` writes the log. The same pipe alone gave 141 in 333 of 9600 tries under load, and in 0 of 1500 on an idle machine.","remediation":"Make the `sha256sum` stub in `runToolchain` read its input before it exits (`cat >/dev/null`)."}
+{"schema":3,"ts":1798617786605,"firstTs":1798617786605,"updates":1,"kind":"failure","key":"codex-config-uninstall-keeps-entries-after-consumer-tightens","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/install/codex-config.ts","1282-smooth-run-settings"],"category":"runtime","severity":"MEDIUM","status":"OPEN","summary":"`bkit uninstall --codex` keeps entries bkit wrote when the consumer adds a stricter covering setting after install","description":"The strip treats an entry that a stricter consumer setting covers as one the merge could not have added. Install, then set `default_tools_approval_mode = \"prompt\"` on the codex_app server, then uninstall: bkit's four `approval_mode = \"approve\"` entries stay and override the consumer's setting. The same holds for the filesystem grants after `\"~/.cache\" = \"deny\"` is added, and for the profile entries after `extends` becomes `\":read-only\"`."}
+{"schema":3,"ts":1798617786608,"firstTs":1798617786608,"updates":1,"kind":"failure","key":"codex-config-merge-adds-grant-under-inline-table-deny","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/install/codex-config.ts","1282-smooth-run-settings"],"category":"runtime","severity":"MEDIUM","status":"OPEN","summary":"The Codex config merge adds a write grant below a folder the consumer closed in an inline table","description":"With `[permissions.bkit.filesystem]` holding `\"~/.cache\" = { \".\" = \"deny\" }`, the merge adds `\"~/.cache/bkit\" = \"write\"`. The cover rule reads keys written as dotted keys or under a table header, not the keys inside an inline table value."}
