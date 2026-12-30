diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 11a4a1719..57f71fbb7 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -81,7 +81,7 @@ network.enabled = true
 ```
 
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
-- bkit merges only its own entries. It keeps your other keys and tables, and any stricter value you set on one of its keys.
+- bkit merges only its own entries. It keeps your other keys and tables, and any stricter value you set on one of its keys. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
diff --git a/.bkit/core/engine/commands/install/uninstall.ts b/.bkit/core/engine/commands/install/uninstall.ts
index 02c9ea7e2..c4bb3d04a 100644
--- a/.bkit/core/engine/commands/install/uninstall.ts
+++ b/.bkit/core/engine/commands/install/uninstall.ts
@@ -37,7 +37,11 @@ import {
 } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
 import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
-import { CODEX_CONFIG_RELPATH, stripCodexConfigToml } from "../../install/codex-config.js";
+import {
+  CODEX_CONFIG_RELPATH,
+  isLinkedCodexConfig,
+  stripCodexConfigToml,
+} from "../../install/codex-config.js";
 import { parseJson } from "../../shared/json.js";
 import {
   hashFile,
@@ -428,6 +432,17 @@ export function buildDecisionTable(
     if (seen.has(key)) continue; // deduplicate (a path listed by more than one module)
     seen.add(key);
 
+    // A link leads to a file that is not this project's, so --nuke leaves it too.
+    if (entry.path === CODEX_CONFIG_RELPATH && isLinkedCodexConfig(ctx.cwd)) {
+      table.push({
+        file: entry.path,
+        decision: "preserve",
+        reason: "codex config — symbolic link, left unchanged",
+        format: entry.format,
+      });
+      continue;
+    }
+
     if (!fs.existsSync(absPath)) {
       table.push({
         file: entry.path,
diff --git a/.bkit/core/engine/install/codex-config.test.ts b/.bkit/core/engine/install/codex-config.test.ts
index 70c67e885..82087fe38 100644
--- a/.bkit/core/engine/install/codex-config.test.ts
+++ b/.bkit/core/engine/install/codex-config.test.ts
@@ -1,8 +1,16 @@
 // install/codex-config.test.ts — the non-destructive merge and strip of the project
 // `.codex/config.toml`.
 
-import { describe, expect, it } from "vitest";
-import { mergeCodexConfigToml, stripCodexConfigToml } from "./codex-config";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { describe, expect, it, vi } from "vitest";
+import {
+  CODEX_CONFIG_RELPATH,
+  mergeCodexConfigToml,
+  stripCodexConfigToml,
+  writeCodexConfigToml,
+} from "./codex-config";
 
 const PLUGIN = "codex-app-tools@openai-bundled";
 const PLUGIN_HEADER = `[plugins."${PLUGIN}".mcp_servers.codex_app.tools]`;
@@ -85,6 +93,9 @@ const entriesHeld = (toml: string | null): Record<string, string> => entries(tom
 
 const text = (...lines: string[]): string => `${lines.join("\n")}\n`;
 
+const readIfPresent = (file: string): string | null =>
+  fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
+
 const GITHUB_SERVER = [
   "[mcp_servers.github]",
   'url = "https://api.githubcopilot.com/mcp/"',
@@ -274,4 +285,165 @@ describe("codex config merge", () => {
       [npm]: "write",
     });
   });
+
+  it("merges beside root dotted keys and existing tables without defining a table twice", () => {
+    const newTables = [
+      '[permissions.bkit.filesystem.":workspace_roots"]',
+      '".git" = "write"',
+      '".git/hooks" = "read"',
+      "",
+      PLUGIN_HEADER,
+      ...TOOLS.map((tool) => `${tool}.approval_mode = "approve"`),
+    ];
+
+    const dottedBesideSubTable = text(
+      'permissions.bkit.extends = ":workspace"',
+      "",
+      "[permissions.bkit.filesystem]",
+      '"~/.npm" = "write"',
+    );
+    expect(mergeCodexConfigToml(dottedBesideSubTable)).toBe(
+      text(
+        'permissions.bkit.extends = ":workspace"',
+        'default_permissions = "bkit"',
+        'approval_policy = "on-request"',
+        "permissions.bkit.network.enabled = true",
+        "",
+        "[permissions.bkit.filesystem]",
+        '"~/.npm" = "write"',
+        '"~/.cache/bkit" = "write"',
+        '"~/.local/share/direnv/allow" = "write"',
+        "",
+        ...newTables,
+      ),
+    );
+
+    const dottedBesideProfileTable = text(
+      'permissions.mine.extends = ":workspace"',
+      "",
+      "[permissions.bkit]",
+    );
+    expect(mergeCodexConfigToml(dottedBesideProfileTable)).toBe(
+      text(
+        'permissions.mine.extends = ":workspace"',
+        'default_permissions = "bkit"',
+        'approval_policy = "on-request"',
+        "",
+        "[permissions.bkit]",
+        'extends = ":workspace"',
+        "network.enabled = true",
+        "",
+        "[permissions.bkit.filesystem]",
+        '"~/.cache/bkit" = "write"',
+        '"~/.local/share/direnv/allow" = "write"',
+        "",
+        ...newTables,
+      ),
+    );
+
+    // A table bkit needs that is already written as a value gets no second definition.
+    const inlineNetwork = text("[permissions.bkit]", "network = { enabled = false }");
+    const merged = mergeCodexConfigToml(inlineNetwork);
+    expect(merged).toContain("network = { enabled = false }");
+    expect(merged).not.toContain("network.enabled");
+    expect(merged).not.toContain("[permissions.bkit.network]");
+    expect(entries(merged)[at("permissions", "bkit", "extends")]).toBe(":workspace");
+  });
+
+  it("keeps a leading byte order mark at the start through merge, second merge and strip", () => {
+    const BOM = "\uFEFF";
+    const plain = text(GITHUB_SERVER);
+
+    const merged = mergeCodexConfigToml(`${BOM}${plain}`);
+    expect(merged).toBe(`${BOM}${mergeCodexConfigToml(plain)}`);
+    expect(mergeCodexConfigToml(merged)).toBe(merged);
+    expect(stripCodexConfigToml(merged)).toBe(`${BOM}${plain}`);
+    expect(stripCodexConfigToml(`${BOM}${mergeCodexConfigToml(null)}`)).toBeNull();
+  });
+
+  it("keeps a profile name the consumer chose in default_permissions and extends through merge and strip", () => {
+    const ownDefault = text(
+      'default_permissions = "locked"',
+      "",
+      "[permissions.locked]",
+      'extends = ":read-only"',
+    );
+    const ownExtends = text("[permissions.bkit]", 'extends = "locked"');
+    const cases = [
+      { consumer: ownDefault, key: at("default_permissions"), value: "locked" },
+      { consumer: ownExtends, key: at("permissions", "bkit", "extends"), value: "locked" },
+      // The stricter approval policy stays too.
+      {
+        consumer: text('approval_policy = "untrusted"'),
+        key: at("approval_policy"),
+        value: "untrusted",
+      },
+    ];
+
+    for (const { consumer, key, value } of cases) {
+      const merged = mergeCodexConfigToml(consumer);
+      expect(entries(merged)[key]).toBe(value);
+      expect(entries(String(stripCodexConfigToml(merged)))).toEqual(entries(consumer));
+    }
+
+    // A built-in name looser than bkit's is still replaced.
+    const builtIn = mergeCodexConfigToml(text('default_permissions = ":danger-full-access"'));
+    expect(entries(builtIn)[at("default_permissions")]).toBe("bkit");
+  });
+
+  it("leaves a linked config file or .codex folder unchanged with one warning", () => {
+    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-link-"));
+    const body = 'approval_policy = "never"\n';
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    try {
+      /** A project and a folder outside it to link into, both inside `tmp`. */
+      const setup = (name: string): { project: string; outside: string } => {
+        const project = path.join(tmp, name, "project");
+        const outside = path.join(tmp, name, "outside");
+        fs.mkdirSync(project, { recursive: true });
+        fs.mkdirSync(outside, { recursive: true });
+        return { project, outside };
+      };
+
+      const linkedFile = setup("file");
+      const fileTarget = path.join(linkedFile.outside, "config.toml");
+      fs.writeFileSync(fileTarget, body);
+      fs.mkdirSync(path.join(linkedFile.project, ".codex"));
+      const fileLink = path.join(linkedFile.project, CODEX_CONFIG_RELPATH);
+      fs.symlinkSync(fileTarget, fileLink);
+
+      const linkedFolder = setup("folder");
+      const folderTarget = path.join(linkedFolder.outside, "config.toml");
+      fs.writeFileSync(folderTarget, body);
+      const folderLink = path.join(linkedFolder.project, ".codex");
+      fs.symlinkSync(linkedFolder.outside, folderLink, "dir");
+
+      const dangling = setup("dangling");
+      const missingTarget = path.join(dangling.outside, "config.toml");
+      fs.mkdirSync(path.join(dangling.project, ".codex"));
+      const danglingLink = path.join(dangling.project, CODEX_CONFIG_RELPATH);
+      fs.symlinkSync(missingTarget, danglingLink);
+
+      const cases = [
+        { project: linkedFile.project, link: fileLink, target: fileTarget, held: body },
+        { project: linkedFolder.project, link: folderLink, target: folderTarget, held: body },
+        { project: dangling.project, link: danglingLink, target: missingTarget, held: null },
+      ];
+      for (const { project, link, target, held } of cases) {
+        warn.mockClear();
+
+        const result = writeCodexConfigToml(project, false);
+
+        expect(result, link).toEqual({ path: CODEX_CONFIG_RELPATH, wrote: false });
+        expect(readIfPresent(target), link).toBe(held);
+        expect(fs.lstatSync(link).isSymbolicLink(), link).toBe(true);
+        expect(warn, link).toHaveBeenCalledTimes(1);
+        expect(String(warn.mock.calls[0]?.[0]), link).toContain(CODEX_CONFIG_RELPATH);
+        expect(String(warn.mock.calls[0]?.[0]), link).toContain("left unchanged");
+      }
+    } finally {
+      warn.mockRestore();
+      fs.rmSync(tmp, { recursive: true, force: true });
+    }
+  });
 });
diff --git a/.bkit/core/engine/install/codex-config.ts b/.bkit/core/engine/install/codex-config.ts
index ee2353832..ae8ee17e5 100644
--- a/.bkit/core/engine/install/codex-config.ts
+++ b/.bkit/core/engine/install/codex-config.ts
@@ -22,6 +22,8 @@ interface ManagedEntry {
   value: string;
   /** Stricter consumer values, which stay. Any other value is replaced by `value`. */
   stricter: string[];
+  /** The value names a profile: a name of the consumer's own (no leading `:`) stays. */
+  keepsOwnName?: boolean;
 }
 
 const entry = (
@@ -44,9 +46,9 @@ const CODEX_APP_TOOLS = [
 const READ_ONLY = ["read", "deny", "none"];
 
 const MANAGED: readonly ManagedEntry[] = [
-  entry([], ["default_permissions"], '"bkit"', [":read-only"]),
+  { ...entry([], ["default_permissions"], '"bkit"', [":read-only"]), keepsOwnName: true },
   entry([], ["approval_policy"], '"on-request"', ["untrusted"]),
-  entry(PROFILE, ["extends"], '":workspace"', [":read-only"]),
+  { ...entry(PROFILE, ["extends"], '":workspace"', [":read-only"]), keepsOwnName: true },
   entry(PROFILE, ["network", "enabled"], "true", ["false"]),
   entry(FILESYSTEM, ["~/.cache/bkit"], '"write"', READ_ONLY),
   entry(FILESYSTEM, ["~/.local/share/direnv/allow"], '"write"', READ_ONLY),
@@ -166,6 +168,7 @@ function addEntry(lines: string[], doc: CodexDocument, managed: ManagedEntry): v
   // A table a dotted key already created takes more keys only from that same section.
   for (let depth = parent.length; depth > 0; depth -= 1) {
     const table = parent.slice(0, depth);
+    if (hasHeader(table)) break;
     const dotted = doc.assignments.find(
       (a) => a.section.length < depth && a.path.length > depth && startsWith(a.path, table),
     );
@@ -200,7 +203,10 @@ function applyEntry(lines: string[], managed: ManagedEntry): void {
   const found = doc.assignments.find((a) => samePath(a.path, full));
   if (found) {
     const value = plainValue(found.value);
-    const kept = value === plainValue(managed.value) || managed.stricter.includes(value);
+    const ownName =
+      managed.keepsOwnName === true &&
+      parseTomlStringLiteral(found.value)?.value.startsWith(":") === false;
+    const kept = value === plainValue(managed.value) || managed.stricter.includes(value) || ownName;
     // An inline table (a granular approval policy) is the consumer's own choice.
     if (!kept && !found.value.startsWith("{")) replaceValue(lines, found, managed.value);
     return;
@@ -215,11 +221,15 @@ function applyEntry(lines: string[], managed: ManagedEntry): void {
 
 const lineEnding = (text: string): string => (text.includes("\r\n") ? "\r\n" : "\n");
 
+/** A byte order mark: it stays at the very start, outside what the merge and strip edit. */
+const BOM = "\uFEFF";
+
 /**
  * `existing` with every managed entry present: root keys above the first `[table]`, missing
  * entries added, looser values replaced. A file that already holds them comes back unchanged.
  */
 export function mergeCodexConfigToml(existing: string | null): string {
+  if (existing?.startsWith(BOM)) return `${BOM}${mergeCodexConfigToml(existing.slice(1))}`;
   const text = existing ?? "";
   const lines = text.split(/\r?\n/);
   if (lines.at(-1) === "") lines.pop();
@@ -235,6 +245,10 @@ export function mergeCodexConfigToml(existing: string | null): string {
  * that leaves empty. Null when nothing else remains.
  */
 export function stripCodexConfigToml(existing: string): string | null {
+  if (existing.startsWith(BOM)) {
+    const stripped = stripCodexConfigToml(existing.slice(1));
+    return stripped === null ? null : `${BOM}${stripped}`;
+  }
   const lines = existing.split(/\r?\n/);
   const doc = parseDocument(lines);
   if (doc.open) return existing;
@@ -265,6 +279,17 @@ export function stripCodexConfigToml(existing: string): string | null {
   return `${left.join(eol)}${eol}`;
 }
 
+/** Whether `cwd`'s `.codex` or its `config.toml` is a symbolic link, which bkit leaves alone. */
+export function isLinkedCodexConfig(cwd: string): boolean {
+  return [path.dirname(CODEX_CONFIG_RELPATH), CODEX_CONFIG_RELPATH].some(
+    (rel) =>
+      fs.lstatSync(path.join(cwd, rel), { throwIfNoEntry: false })?.isSymbolicLink() === true,
+  );
+}
+
+/** Projects already warned about a link: one command reads the config more than once. */
+const warnedLinks = new Set<string>();
+
 /**
  * Merge the managed entries into `cwd`'s `.codex/config.toml`. `wrote` is whether the on-disk
  * bytes differ from the merged text; under `dryRun` nothing is written.
@@ -273,6 +298,15 @@ export function writeCodexConfigToml(
   cwd: string,
   dryRun: boolean,
 ): { path: string; wrote: boolean } {
+  if (isLinkedCodexConfig(cwd)) {
+    if (!warnedLinks.has(cwd)) {
+      console.warn(
+        `${CODEX_CONFIG_RELPATH}: the file or its folder is a symbolic link — left unchanged; replace the link with a real one, then run \`bkit upgrade\`.`,
+      );
+    }
+    warnedLinks.add(cwd);
+    return { path: CODEX_CONFIG_RELPATH, wrote: false };
+  }
   const abs = path.join(cwd, CODEX_CONFIG_RELPATH);
   const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
   if (prev !== null && parseDocument(prev.split(/\r?\n/)).open) {
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 3a32b5c19..2ca61779a 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -2818,4 +2818,75 @@ describe("smooth-run host settings", () => {
     },
     localLimit(400_000),
   );
+
+  it(
+    "install and uninstall leave a linked project Codex config and its target unchanged",
+    () => {
+      seedConsumer();
+      const home = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-linked-codex-home-"));
+      try {
+        // Install would change this file, and uninstall would strip it.
+        const body = 'default_permissions = "bkit"\napproval_policy = "never"\n';
+        const env = {
+          HOME: home,
+          CODEX_HOME: path.join(home, ".codex"),
+          XDG_CONFIG_HOME: path.join(home, ".config"),
+          BKIT_CODEX_USER_CONFIG: path.join(home, ".codex", "config.toml"),
+        };
+        const projectFolder = path.join(tmpDir, ".codex");
+        const projectConfig = path.join(tmpDir, CODEX_CONFIG);
+        const cases = [
+          {
+            link: projectConfig,
+            target: path.join(home, ".codex", "config.toml"),
+            make: (target: string): void => {
+              fs.mkdirSync(projectFolder, { recursive: true });
+              fs.symlinkSync(target, projectConfig);
+            },
+          },
+          {
+            link: projectFolder,
+            target: path.join(home, "linked-codex", "config.toml"),
+            make: (target: string): void => {
+              fs.symlinkSync(path.dirname(target), projectFolder, "dir");
+            },
+          },
+        ];
+
+        for (const { link, target, make } of cases) {
+          // Removes the previous case's link itself, never what it points at.
+          fs.rmSync(projectFolder, { recursive: true, force: true });
+          fs.mkdirSync(path.dirname(target), { recursive: true });
+          fs.writeFileSync(target, body);
+          make(target);
+          const unchanged = (after: string): void => {
+            expect(fs.readFileSync(target, "utf-8"), `${target} after ${after}`).toBe(body);
+            expect(fs.lstatSync(link).isSymbolicLink(), `${link} after ${after}`).toBe(true);
+          };
+
+          const install = runBkit(["install", "--codex"], env);
+          expect(install.status, install.out).toBe(0);
+          unchanged("install");
+          const warnings = install.out
+            .split("\n")
+            .filter((line) => line.includes(CODEX_CONFIG))
+            .filter((line) => line.includes("left unchanged"));
+          expect(warnings, install.out).toHaveLength(1);
+
+          for (const args of [
+            ["uninstall", "--codex"],
+            ["uninstall", "--codex", "--nuke", "--yes"],
+          ]) {
+            const run = runBkit(args, env);
+            expect(run.status, run.out).toBe(0);
+            unchanged(args.join(" "));
+            expect(run.out).toContain(`preserve: ${CODEX_CONFIG}`);
+          }
+        }
+      } finally {
+        fs.rmSync(home, { recursive: true, force: true });
+      }
+    },
+    localLimit(400_000),
+  );
 });
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 22d021669..01ed13a20 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -7,3 +7,5 @@
 {"schema":3,"ts":1798608632985,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":6,"lastConfirmed":1798608632985}
 {"schema":3,"ts":1798609333586,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":7,"lastConfirmed":1798609333586}
 {"schema":3,"ts":1798609395760,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":8,"lastConfirmed":1798609395760}
+{"schema":3,"ts":1798610051528,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":9,"lastConfirmed":1798610051528}
+{"schema":3,"ts":1798613872096,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":10,"lastConfirmed":1798613872096}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 5bfcb8d83..90d34a5e1 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -81,7 +81,7 @@ network.enabled = true
 ```
 
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
-- bkit merges only its own entries. It keeps your other keys and tables, and any stricter value you set on one of its keys.
+- bkit merges only its own entries. It keeps your other keys and tables, and any stricter value you set on one of its keys. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
diff --git a/.bkit/version b/.bkit/version
index 27b20794d..d7c277c94 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "27d6509a30f9ccb8d0005918497c436101297caf6b02fb33fbf2d27c50c66ccf",
     ".bkit/jsonl.md": "e2f92a6b1c207efa07ca8befed65a64b77553530a0f26e04a4f33fcc9ee341ed",
-    ".bkit/providers.md": "ed373c6aac3cfbb0028923782985e6ca6757946984f5b97c2f6a1fbfab849f3c",
+    ".bkit/providers.md": "d21b15e4879b385ec043503252b2a5bbaabfa801de1e6ce81c13100b47eaefaf",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "95621f4b3e208ab4a3f44e02c7f5920bf241eeeaa46713764da6ef4a0f04218d",
diff --git a/dist/commands/install/uninstall.js b/dist/commands/install/uninstall.js
index 17a0b5365..c1a74bf5b 100644
--- a/dist/commands/install/uninstall.js
+++ b/dist/commands/install/uninstall.js
@@ -30,7 +30,7 @@ import { readTemplate } from "../../render/parts.js";
 import { getInstallManifest, ISSUE_TRACKERS, } from "../../install/manifest.js";
 import { OPENCODE_PROVIDERS } from "../../shared/egress.js";
 import { renderClaudeSettingsJson } from "../../install/shell-permissions.js";
-import { CODEX_CONFIG_RELPATH, stripCodexConfigToml } from "../../install/codex-config.js";
+import { CODEX_CONFIG_RELPATH, isLinkedCodexConfig, stripCodexConfigToml, } from "../../install/codex-config.js";
 import { parseJson } from "../../shared/json.js";
 import { hashFile, isConsumerModified, mergeCanonicalHashes, readBkitVersion, writeBkitVersion, } from "../../install/version-file.js";
 import { getBkitDocsRoot, isBkitOwnRepo, findTemplateSource, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
@@ -294,6 +294,16 @@ export function buildDecisionTable(modules, ctx) {
         if (seen.has(key))
             continue; // deduplicate (a path listed by more than one module)
         seen.add(key);
+        // A link leads to a file that is not this project's, so --nuke leaves it too.
+        if (entry.path === CODEX_CONFIG_RELPATH && isLinkedCodexConfig(ctx.cwd)) {
+            table.push({
+                file: entry.path,
+                decision: "preserve",
+                reason: "codex config — symbolic link, left unchanged",
+                format: entry.format,
+            });
+            continue;
+        }
         if (!fs.existsSync(absPath)) {
             table.push({
                 file: entry.path,
diff --git a/dist/install/codex-config.js b/dist/install/codex-config.js
index 472bc2b74..99acbf06c 100644
--- a/dist/install/codex-config.js
+++ b/dist/install/codex-config.js
@@ -18,9 +18,9 @@ const CODEX_APP_TOOLS = [
 ];
 const READ_ONLY = ["read", "deny", "none"];
 const MANAGED = [
-    entry([], ["default_permissions"], '"bkit"', [":read-only"]),
+    { ...entry([], ["default_permissions"], '"bkit"', [":read-only"]), keepsOwnName: true },
     entry([], ["approval_policy"], '"on-request"', ["untrusted"]),
-    entry(PROFILE, ["extends"], '":workspace"', [":read-only"]),
+    { ...entry(PROFILE, ["extends"], '":workspace"', [":read-only"]), keepsOwnName: true },
     entry(PROFILE, ["network", "enabled"], "true", ["false"]),
     entry(FILESYSTEM, ["~/.cache/bkit"], '"write"', READ_ONLY),
     entry(FILESYSTEM, ["~/.local/share/direnv/allow"], '"write"', READ_ONLY),
@@ -93,6 +93,8 @@ function addEntry(lines, doc, managed) {
     // A table a dotted key already created takes more keys only from that same section.
     for (let depth = parent.length; depth > 0; depth -= 1) {
         const table = parent.slice(0, depth);
+        if (hasHeader(table))
+            break;
         const dotted = doc.assignments.find((a) => a.section.length < depth && a.path.length > depth && startsWith(a.path, table));
         if (dotted)
             return write(dotted.section);
@@ -127,7 +129,9 @@ function applyEntry(lines, managed) {
     const found = doc.assignments.find((a) => samePath(a.path, full));
     if (found) {
         const value = plainValue(found.value);
-        const kept = value === plainValue(managed.value) || managed.stricter.includes(value);
+        const ownName = managed.keepsOwnName === true &&
+            parseTomlStringLiteral(found.value)?.value.startsWith(":") === false;
+        const kept = value === plainValue(managed.value) || managed.stricter.includes(value) || ownName;
         // An inline table (a granular approval policy) is the consumer's own choice.
         if (!kept && !found.value.startsWith("{"))
             replaceValue(lines, found, managed.value);
@@ -141,11 +145,15 @@ function applyEntry(lines, managed) {
         addEntry(lines, doc, managed);
 }
 const lineEnding = (text) => (text.includes("\r\n") ? "\r\n" : "\n");
+/** A byte order mark: it stays at the very start, outside what the merge and strip edit. */
+const BOM = "\uFEFF";
 /**
  * `existing` with every managed entry present: root keys above the first `[table]`, missing
  * entries added, looser values replaced. A file that already holds them comes back unchanged.
  */
 export function mergeCodexConfigToml(existing) {
+    if (existing?.startsWith(BOM))
+        return `${BOM}${mergeCodexConfigToml(existing.slice(1))}`;
     const text = existing ?? "";
     const lines = text.split(/\r?\n/);
     if (lines.at(-1) === "")
@@ -163,6 +171,10 @@ export function mergeCodexConfigToml(existing) {
  * that leaves empty. Null when nothing else remains.
  */
 export function stripCodexConfigToml(existing) {
+    if (existing.startsWith(BOM)) {
+        const stripped = stripCodexConfigToml(existing.slice(1));
+        return stripped === null ? null : `${BOM}${stripped}`;
+    }
     const lines = existing.split(/\r?\n/);
     const doc = parseDocument(lines);
     if (doc.open)
@@ -194,11 +206,24 @@ export function stripCodexConfigToml(existing) {
     const eol = lineEnding(existing);
     return `${left.join(eol)}${eol}`;
 }
+/** Whether `cwd`'s `.codex` or its `config.toml` is a symbolic link, which bkit leaves alone. */
+export function isLinkedCodexConfig(cwd) {
+    return [path.dirname(CODEX_CONFIG_RELPATH), CODEX_CONFIG_RELPATH].some((rel) => fs.lstatSync(path.join(cwd, rel), { throwIfNoEntry: false })?.isSymbolicLink() === true);
+}
+/** Projects already warned about a link: one command reads the config more than once. */
+const warnedLinks = new Set();
 /**
  * Merge the managed entries into `cwd`'s `.codex/config.toml`. `wrote` is whether the on-disk
  * bytes differ from the merged text; under `dryRun` nothing is written.
  */
 export function writeCodexConfigToml(cwd, dryRun) {
+    if (isLinkedCodexConfig(cwd)) {
+        if (!warnedLinks.has(cwd)) {
+            console.warn(`${CODEX_CONFIG_RELPATH}: the file or its folder is a symbolic link — left unchanged; replace the link with a real one, then run \`bkit upgrade\`.`);
+        }
+        warnedLinks.add(cwd);
+        return { path: CODEX_CONFIG_RELPATH, wrote: false };
+    }
     const abs = path.join(cwd, CODEX_CONFIG_RELPATH);
     const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
     if (prev !== null && parseDocument(prev.split(/\r?\n/)).open) {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index c90ac56bd..5a3af1059 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1065,3 +1065,4 @@
 {"schema":3,"ts":1798588125908,"firstTs":1794710170710,"updates":2,"kind":"deferral","key":"803-close-codex-opencode-challenge-low-bkit-core-engine-install-cloud-env-ts-877","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["803-close-codex-opencode","1365-cloud-network-open-on-every-host"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching","description":"LOW build challenge finding at .bkit/core/engine/install/cloud-env.ts:877: An operator rotates `BKIT_GH_TOKEN` by re-pasting § 4 of `.claude/bkit-cloud.md` into the Environment variables field, the hand-added `BKIT_CLOUD_ALLOWLIST_FINGERPRINT` line is wiped, and the fingerprint compare silently stops matching. Done when: The owner decides whether the Claude § 4 environment-variables block (`writeClaudeCloudDoc`, `@@CLOUD_ENV_VARS@@`) carries `BKIT_CLOUD_ALLOWLIST_FINGERPRINT=<fingerprint>` so a re-paste keeps it, or whether the § 2 note and `cloud.md` § Network access tell the operator to re-add the line after every § 4 paste. No agent can settle it, because the plan decided `renderCloudEnvBlock` stays unchanged (it is shared with the Cursor and Codex docs), and changing that is a plan change. Today the variable lives only in the § 2 prose, while § 4 is the block bkit tells operators to paste whole.","source":".bkit/core/engine/install/cloud-env.ts:877","status":"CLOSED"}
 {"schema":3,"ts":1798603385806,"firstTs":1797687930463,"updates":3,"kind":"deferral","key":"1143-claude-default-mode-manual-not-flagged","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1143","1282","1279","docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md § Out of Scope","#1282 — Ship aligned smooth-run host settings across all five hosts","https://github.com/cbartens/bkit/issues/1282","1282-smooth-run-settings",".bkit/core/engine/checks/after/host-permissions.ts"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"scope-declared","summary":"The Claude branch of `alignmentFindings` flags `permissions.defaultMode` `default` and `plan` but not `manual`, the prompting mode name in Claude 2.1.353","description":"#1282's field test reports that Claude 2.1.353 calls its prompting mode `manual`. `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts:292` flags only `\"default\"` and `\"plan\"`, so a user-level `defaultMode = \"manual\"` gets no advisory. The #1143 plan, which extends the same function for Cursor, declares this Claude gap out of scope. Fixed by #1282 Task 3: `alignmentFindings` also flags a user-level `defaultMode = \"manual\"`, and `host-permissions.test.ts` covers it.","remediation":"Add `\"manual\"` to the flagged Claude `defaultMode` values in `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`, with a unit test in `host-permissions.test.ts`.","source":".bkit/core/engine/checks/after/host-permissions.ts:292","status":"CLOSED"}
 {"schema":3,"ts":1798603385810,"firstTs":1797397698949,"updates":3,"kind":"deferral","key":"1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1257-feature-unblock-bkit","#1282 — Ship aligned smooth-run host settings across all five hosts","https://github.com/cbartens/bkit/issues/1282","1282-smooth-run-settings",".bkit/core/engine/checks/after/host-permissions.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`codexValue` in `host-permissions.ts` matches only double-quoted TOML strings, silently missing valid single-quoted TOML literal strings (`sandbox_mode = 'workspace-write'` and `default_permissions = 'bkit'`) in `~/.codex/config.toml`","description":"LOW build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:240: `codexValue` in `host-permissions.ts` matches only double-quoted TOML strings, silently missing valid single-quoted TOML literal strings (`sandbox_mode = 'workspace-write'` and `default_permissions = 'bkit'`) in `~/.codex/config.toml`. Done when: `codexValue` in `.bkit/core/engine/checks/after/host-permissions.ts` accepts both double-quoted (`\"...\"`) and single-quoted (`'...'`) TOML string literals (matching `codexPromptCalls` in the same file), so `detectUserHostSettings` emits the `sandbox-mode` and `sandbox-override` advisories regardless of TOML quote style, and `dist/` is rebuilt. Fixed by #1282 Task 2: `codexValue` accepts both quote styles, and `host-permissions.test.ts` covers it.","source":".bkit/core/engine/checks/after/host-permissions.ts:240","status":"CLOSED"}
+{"schema":3,"ts":1798609966984,"firstTs":1798609966984,"updates":1,"kind":"deferral","key":"1282-codex-config-merge-low-review-findings","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-group-start"},"references":["#1282 — Ship aligned smooth-run host settings across all five hosts","https://github.com/cbartens/bkit/issues/1282","1282-smooth-run-settings",".bkit/core/engine/install/codex-config.ts",".bkit/core/engine/commands/workflow/worktrees.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Four LOW findings of the landing review of the project `.codex/config.toml` merge: `\"untrusted\"` kept although Codex refuses it, strip not byte-exact, a consumer line equal to bkit's value removed, and worktree guidance that still names the home file","description":"LOW findings of the manager's landing review of b5d60c59e..959e43661. (1) The merge keeps `approval_policy = \"untrusted\"` as a stricter value, although Codex 0.179.0 refuses to load it. (2) `bkit uninstall` does not restore mixed line endings and outer blank lines byte for byte. (3) `bkit uninstall` also removes a line the consumer wrote with exactly bkit's value. (4) `CODEX_WORKTREE_GUIDANCE` in worktrees.ts:619-631 still tells people to put the `bkit` profile into `~/.codex/config.toml`, against `.bkit/core/.bkit/providers.md:87`. Done when: each of the four is fixed with a test, or the owner accepts it as it is.","source":".bkit/core/engine/install/codex-config.ts:48","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index dd6e2bdc5..27c062aa6 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -564,3 +564,4 @@
 {"schema":3,"ts":1798586741692,"firstTs":1798550906993,"updates":2,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts","#1403"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798589620794,"firstTs":1798550778814,"updates":3,"kind":"failure","key":"agent-decision-recorded-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/ledgers/telemetry.ts","#1417"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A decision row that an orchestrator appends through a manual utility invocation is stored with `decided.by: owner`, and an agent then has no command to correct it","description":".bkit/core/engine/ledgers/telemetry.ts:936 (decidedByWriter) returns owner for any row that names no subagent, and :2022 enforces it. An orchestrator's own wording is therefore stored as the owner's decision, and the engine then refuses to let the agent correct it.","remediation":"Default to agent in decidedByWriter (.bkit/core/engine/ledgers/telemetry.ts), and record owner only when the owner's words are supplied."}
 {"schema":3,"ts":1798605418949,"firstTs":1798605418949,"updates":1,"kind":"failure","key":"cloud-env-toolchain-test-sha256sum-stub-sigpipe","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-6"},"references":[".bkit/core/engine/install/cloud-env.test.ts:1524-1556",".bkit/shared/.claude/bkit-cloud.md","1282-smooth-run-settings"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The cloud-env test `uses the system folder when it can be written` fails now and then under load with ENOENT on `tar.log`","description":"Seen once in a seven-file vitest run beside a type check; the file alone then passed 208 of 208. The test and the script it runs are not changed by #1282.","rootCause":"`runToolchain` stubs `sha256sum` with a script that exits 0 without reading its input. The toolchain script pipes `echo` into it under `set -o pipefail`, so when the stub exits first, `echo` gets SIGPIPE and the script stops with 141 before `tar` writes the log. The same pipe alone gave 141 in 333 of 9600 tries under load, and in 0 of 1500 on an idle machine.","remediation":"Make the `sha256sum` stub in `runToolchain` read its input before it exits (`cat >/dev/null`)."}
+{"schema":3,"ts":1798611598547,"firstTs":1798611598547,"updates":1,"kind":"failure","key":"uninstall-linked-codex-folder-enotdir-crash","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/install/uninstall.ts","1282-smooth-run-settings"],"category":"runtime","severity":"LOW","status":"OPEN","summary":"`bkit uninstall` crashes with ENOTDIR when `.codex` is a link to a folder it empties","description":"The empty-folder pruning in uninstall.ts follows a linked `.codex`, reads it as empty and calls rmdirSync on the link, which throws ENOTDIR and aborts uninstall with exit 1. Reproduced with `.codex` linked to an empty folder, `install --codex`, then `uninstall --codex`. A target holding config.toml is not affected."}
