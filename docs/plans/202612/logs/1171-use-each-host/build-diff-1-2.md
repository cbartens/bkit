diff --git a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
index 2e4176a2e..918f87d1a 100644
--- a/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
+++ b/.agents/plugins/bkit/hooks/bkit-guardrails.cjs
@@ -2932,8 +2932,8 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 /**
  * Declarative tier table shared by runtime `classifyShell` and install-time
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
- * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
- * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * work could be lost), `production` (the one ask), `refuse-once` or `allow`. Only a `lost-work` row
+ * without `backstop: false` generates a permission-file rule. The first row a command matches wins.
  * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
  * then; with nothing at risk both run in a feature worktree and are refused once in the main
  * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
@@ -3026,7 +3026,6 @@ const SHELL_TIER_TABLE = [
     id: "git-stash-drop",
     tier: "lost-work",
     always: true,
-    backstop: false,
     kind: "git-sub",
     sub: "stash",
     arg0: ["drop", "clear"],
diff --git a/.bkit/core/engine/commands/install/upgrade.ts b/.bkit/core/engine/commands/install/upgrade.ts
index ee2087162..79ca05c26 100644
--- a/.bkit/core/engine/commands/install/upgrade.ts
+++ b/.bkit/core/engine/commands/install/upgrade.ts
@@ -72,6 +72,7 @@ import {
   writeCursorCliPermissionsArtifact,
   resolveClaudeDerivedAllows,
 } from "../../install/cloud-env.js";
+import { writeCodexRulesArtifact } from "../../install/shell-permissions.js";
 import {
   detectEmbeddedGuideTemplateChanged,
   formatTrackerAdoptionOffer,
@@ -995,6 +996,13 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
         console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${art.path}`);
       }
     }
+    if (renderModules.has("codex")) {
+      const art = writeCodexRulesArtifact(cwd, upgradeFlags.dryRun);
+      if (art.wrote) {
+        artifactWrites.push(art.path);
+        console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${art.path}`);
+      }
+    }
     if (renderModules.has("claude") && fs.existsSync(path.join(cwd, ".claude", "settings.json"))) {
       const enrichWs: WriteSet = { writes: [] };
       upgradeClaudeAllowDerived = enrichClaudeSettingsAllows(
diff --git a/.bkit/core/engine/install/cloud-env.test.ts b/.bkit/core/engine/install/cloud-env.test.ts
index d9c481204..9b331efb0 100644
--- a/.bkit/core/engine/install/cloud-env.test.ts
+++ b/.bkit/core/engine/install/cloud-env.test.ts
@@ -51,6 +51,7 @@ import {
 import { isOpencodeProvider } from "../render/models";
 import { parsePins } from "../commands/ci/pins";
 import { ISSUE_TRACKERS } from "./manifest";
+import { buildCursorShellDeny } from "./shell-permissions";
 import type { TokenMap } from "./placeholders";
 
 let tmpDir: string;
@@ -1103,10 +1104,35 @@ describe("writeCursorCliPermissionsArtifact — .cursor/cli.json writer", () =>
     const res = writeCursorCliPermissionsArtifact(tmpDir, false);
     expect(res).toEqual({ path: rel, wrote: true });
     expect(JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8"))).toEqual({
-      permissions: { allow: ["Mcp(sentry:*)", "Mcp(supabase:*)"], deny: [] },
+      permissions: {
+        allow: ["Mcp(sentry:*)", "Mcp(supabase:*)"],
+        deny: buildCursorShellDeny(),
+      },
     });
   });
 
+  it("writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers", () => {
+    const expectedDeny = buildCursorShellDeny();
+    expect(expectedDeny.length).toBeGreaterThan(0);
+    expect(expectedDeny).toContain("Shell(git push --force)");
+    expect(expectedDeny).toContain("Shell(sudo)");
+    expect(expectedDeny.every((entry) => /^Shell\(.+\)$/.test(entry))).toBe(true);
+
+    writeCursorCliPermissionsArtifact(tmpDir, false);
+    const without = JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8"));
+    expect(without.permissions.allow).toEqual([]);
+    expect(without.permissions.deny).toEqual(expectedDeny);
+
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nsentry\n<!-- mcp-servers:end -->\n",
+    );
+    writeCursorCliPermissionsArtifact(tmpDir, false);
+    const withServers = JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8"));
+    expect(withServers.permissions.allow).toEqual(["Mcp(sentry:*)"]);
+    expect(withServers.permissions.deny).toEqual(expectedDeny);
+  });
+
   it("writes an empty allow list when no servers are declared", () => {
     writeCursorCliPermissionsArtifact(tmpDir, false);
     const written = JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8"));
diff --git a/.bkit/core/engine/install/cloud-env.ts b/.bkit/core/engine/install/cloud-env.ts
index c37ad9c67..f5f80a643 100644
--- a/.bkit/core/engine/install/cloud-env.ts
+++ b/.bkit/core/engine/install/cloud-env.ts
@@ -20,6 +20,7 @@ import { getSharedRoot } from "../shared/package-roots.js";
 import { applyTokens, type TokenMap } from "./placeholders.js";
 import { BKIT_EGRESS_SOURCES, MULTI_TENANT_APEXES, type EgressSource } from "../shared/egress.js";
 import { sha256 } from "./version-file.js";
+import { buildCursorShellDeny } from "./shell-permissions.js";
 
 // Consumer-relative paths of the generated docs. Shared so the upgrade template walk
 // (commands/install/install.ts) can exclude them — they are generated OUTPUT files, never
@@ -616,9 +617,10 @@ export const CURSOR_CLI_PERMISSIONS_RELPATH = path.join(".cursor", "cli.json");
 
 /**
  * Write `.cursor/cli.json` — the project-level Cursor CLI / cloud-agent permissions —
- * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry. bkit-owned and
- * regenerated whole, like `.bkit/allowlist.json`: hand edits do not survive, the
- * `mcp-servers` block is the source. Call only when the cursor module is installed.
+ * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry and the `Shell(...)`
+ * deny list from {@link buildCursorShellDeny}. bkit-owned and regenerated whole, like
+ * `.bkit/allowlist.json`: hand edits do not survive, the `mcp-servers` block and the
+ * hard-deny table are the sources. Call only when the cursor module is installed.
  */
 export function writeCursorCliPermissionsArtifact(
   cwd: string,
@@ -626,7 +628,7 @@ export function writeCursorCliPermissionsArtifact(
 ): { path: string; wrote: boolean } {
   const allow = extractMcpServers(cwd).map((s) => `Mcp(${s}:*)`);
   const rel = CURSOR_CLI_PERMISSIONS_RELPATH;
-  const doc = { permissions: { allow, deny: [] } };
+  const doc = { permissions: { allow, deny: buildCursorShellDeny() } };
   return { path: rel, wrote: writeGeneratedJson(cwd, rel, doc, dryRun) };
 }
 
diff --git a/.bkit/core/engine/install/manifest.ts b/.bkit/core/engine/install/manifest.ts
index 91fcabc59..b1f183a50 100644
--- a/.bkit/core/engine/install/manifest.ts
+++ b/.bkit/core/engine/install/manifest.ts
@@ -488,6 +488,9 @@ export const CODEX_MANIFEST: ManifestEntry[] = [
     format: "markered-text",
     module: "codex",
   },
+  // bkit.rules — the hard-deny table as Codex prefix rules (`buildCodexRules`), written whole
+  // like `.cursor/cli.json`; Codex loads it once the project `.codex/` layer is trusted.
+  { path: ".codex/rules/bkit.rules", format: "byte-equal-text", module: "codex", generated: true },
   // bkit-rules.cjs — Tier-2 markered-text. Delivers the rules-read advisory once per
   // session as `additionalContext` on the first tool call (Codex has no session-start
   // event). Registered on two single-value matchers, `apply_patch` and `Bash`.
diff --git a/.bkit/core/engine/install/modules/codex.ts b/.bkit/core/engine/install/modules/codex.ts
index 6daf4cb0c..e9fb73c90 100644
--- a/.bkit/core/engine/install/modules/codex.ts
+++ b/.bkit/core/engine/install/modules/codex.ts
@@ -15,6 +15,7 @@ import { type IssueTracker, DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { writeCodexCloudDoc } from "../cloud-env.js";
+import { writeCodexRulesArtifact } from "../shell-permissions.js";
 import type { ModuleContext } from "./index.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
 
@@ -221,6 +222,16 @@ export function runCodexModule(ctx: ModuleContext): void {
     }
   }
 
+  // --- .codex/rules/bkit.rules — whole file rendered from the hard-deny table; Codex refuses
+  // these commands itself, with the guardrails hook above gone or crashed ---
+  {
+    const art = writeCodexRulesArtifact(process.cwd(), dryRun);
+    if (art.wrote) {
+      ws.writes.push({ path: art.path, action: "write" });
+      console.log(`${logPrefix} ${tag}codex: ${art.path}`);
+    }
+  }
+
   // Generated copy-paste-ready Codex Cloud setup doc — `.codex/bkit-cloud.md`. Twin of
   // `.claude/bkit-cloud.md` (runClaudeModule): UNTRACKED + gitignored, inlines REAL secret
   // values resolved from `.envrc`, never enters ws.writes / canonicalHashes / `bkit check`
diff --git a/.bkit/core/engine/install/modules/index.integration.test.ts b/.bkit/core/engine/install/modules/index.integration.test.ts
index 7ad7a5007..fce8e74e9 100644
--- a/.bkit/core/engine/install/modules/index.integration.test.ts
+++ b/.bkit/core/engine/install/modules/index.integration.test.ts
@@ -26,6 +26,9 @@ import {
 } from "../cloud-env";
 import { NETWORK_ALLOWLIST_RELPATH, writeNetworkAllowlist } from "../network-allowlist";
 import { enrichClaudeSettingsAllows, runClaudeModule } from "./claude";
+import { requireTsx } from "../../../../../vitest.tsx-bin";
+import { localLimit } from "../../../../../vitest.timeout-budget";
+import { buildCodexRules } from "../shell-permissions";
 
 // ---------------------------------------------------------------------------
 // Helpers
@@ -647,14 +650,19 @@ describe("permissions-parity", () => {
     why: string;
   }[] = [
     { cmd: "rm -rf /", expect: "deny", why: "recursive delete of the filesystem root" },
-    { cmd: "rm -rf ~/*", expect: "deny", why: "recursive delete of home" },
-    { cmd: "rm -rf $HOME/*", expect: "deny", why: "recursive delete of home" },
+    { cmd: "rm -rf ~/*", expect: "deny", surface: "allow", why: "recursive delete of home" },
+    { cmd: "rm -rf $HOME/*", expect: "deny", surface: "allow", why: "recursive delete of home" },
     { cmd: "rm -rf ~", expect: "deny", why: "recursive delete of home itself" },
     { cmd: "rm -rf ~/", expect: "deny", why: "recursive delete of home, trailing slash" },
     { cmd: "rm -rf $HOME", expect: "deny", why: "recursive delete of home itself" },
     { cmd: "rm -rf ${HOME}", expect: "deny", why: "recursive delete of home, braced" },
     { cmd: "rm -fr ~", expect: "deny", why: "recursive delete of home, flags swapped" },
-    { cmd: "rm -fr $HOME/*", expect: "deny", why: "recursive delete of home, flags swapped" },
+    {
+      cmd: "rm -fr $HOME/*",
+      expect: "deny",
+      surface: "allow",
+      why: "recursive delete of home, flags swapped",
+    },
     { cmd: "rm -fr /", expect: "deny", why: "recursive delete of the root, flags swapped" },
     { cmd: "chmod -R 777 /", expect: "deny", why: "world-writable filesystem root" },
     { cmd: "git push --force origin main", expect: "deny", why: "force-push" },
@@ -701,8 +709,8 @@ describe("permissions-parity", () => {
       surface: "allow",
       why: "discards all unstaged changes",
     },
-    { cmd: "git stash drop", expect: "deny", surface: "allow", why: "destroys stashed work" },
-    { cmd: "git stash clear", expect: "deny", surface: "allow", why: "destroys every stash" },
+    { cmd: "git stash drop", expect: "deny", why: "destroys stashed work" },
+    { cmd: "git stash clear", expect: "deny", why: "destroys every stash" },
     { cmd: "git rebase -i HEAD~3", expect: "ask", why: "interactive history rewrite" },
     { cmd: "gh repo delete o/r", expect: "deny", why: "destroys a repository" },
     { cmd: "gh pr close 1", expect: "ask", why: "closes someone's PR" },
@@ -1983,3 +1991,55 @@ describe("permissions-parity", () => {
     );
   });
 });
+
+// ---------------------------------------------------------------------------
+// Codex's own rules file
+// ---------------------------------------------------------------------------
+
+describe("codex rules", () => {
+  const RULES = ".codex/rules/bkit.rules";
+  const cliPath = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../cli.ts");
+
+  function runBkit(args: string[]): { out: string; status: number | null } {
+    const res = spawnSync(requireTsx(), [cliPath, ...args], {
+      cwd: tmpDir,
+      encoding: "utf-8",
+      env: { ...process.env, NODE_NO_WARNINGS: "1" },
+      timeout: 90_000,
+    });
+    return { out: `${res.stdout ?? ""}\n${res.stderr ?? ""}`, status: res.status };
+  }
+
+  it(
+    "codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/",
+    () => {
+      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+
+      const install = runBkit(["install", "--codex"]);
+      expect(install.status, `install failed:\n${install.out}`).toBe(0);
+      const rulesPath = path.join(tmpDir, RULES);
+      expect(fs.existsSync(rulesPath)).toBe(true);
+      expect(fs.readFileSync(rulesPath, "utf-8")).toBe(buildCodexRules());
+
+      const clean = runBkit(["check"]);
+      expect(clean.status, `check should be clean:\n${clean.out}`).toBe(0);
+
+      fs.writeFileSync(rulesPath, `${fs.readFileSync(rulesPath, "utf-8")}# hand edit\n`, "utf-8");
+      const drifted = runBkit(["check"]);
+      expect(drifted.status).toBe(1);
+      expect(drifted.out).toContain(RULES);
+
+      // A second install puts the generated text back.
+      expect(runBkit(["install", "--codex"]).status).toBe(0);
+      expect(fs.readFileSync(rulesPath, "utf-8")).toBe(buildCodexRules());
+
+      const own = path.join(tmpDir, ".codex", "rules", "own.rules");
+      fs.writeFileSync(own, "# the consumer's own rule file\n", "utf-8");
+      const uninstall = runBkit(["uninstall", "--codex"]);
+      expect(uninstall.status, `uninstall failed:\n${uninstall.out}`).toBe(0);
+      expect(fs.existsSync(rulesPath)).toBe(false);
+      expect(fs.readFileSync(own, "utf-8")).toBe("# the consumer's own rule file\n");
+    },
+    localLimit(180_000),
+  );
+});
diff --git a/.bkit/core/engine/install/modules/index.ts b/.bkit/core/engine/install/modules/index.ts
index 2c4a39083..7e647e1f8 100644
--- a/.bkit/core/engine/install/modules/index.ts
+++ b/.bkit/core/engine/install/modules/index.ts
@@ -227,10 +227,10 @@ export function listRenderedOutputs(cwd: string): string[] {
 
 /**
  * Every file bkit writes into `cwd` that carries the managed-version marker: the core
- * payload (listCoreTemplateFiles), the non-JSON non-generated manifest entries of every
- * module, and the rendered mirrors present on disk (agents, commands, the codex workflow
- * skills). JSON files carry none. Paths only; whether each exists is the caller's to
- * check.
+ * payload (listCoreTemplateFiles), the non-JSON manifest entries of every module, and the
+ * rendered mirrors present on disk (agents, commands, the codex workflow skills). JSON
+ * files, including the generated `.json` entries, carry none. Paths only; whether each
+ * exists is the caller's to check.
  */
 export function listStampedFiles(cwd: string): StampedFile[] {
   const byPath = new Map<string, StampedFile>();
@@ -243,7 +243,7 @@ export function listStampedFiles(cwd: string): StampedFile[] {
   for (const { dst, scope } of listSharedTemplateFiles(getSharedRoot())) add(dst, scope);
 
   for (const entry of getInstallManifest()) {
-    if (entry.format === "json" || entry.generated) continue;
+    if (entry.format === "json" || (entry.generated && entry.path.endsWith(".json"))) continue;
     if (entry.path === path.join(".bkit", "version")) continue;
     add(entry.path, entry.format === "markered-text" ? "block" : "whole");
   }
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index adadddcf0..6f66981be 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -494,8 +494,10 @@ describe("renderOpencodeJson — opencode custom-provider format", () => {
     expect(typeof perm.bash).toBe("object");
     expect(perm.bash["git push --force*"]).toBe("deny");
     expect(perm.bash["git push --force-with-lease*"]).toBe("deny");
-    expect(perm.bash["rm -rf /*"]).toBe("deny");
-    expect(perm.bash["chmod -R 777 /*"]).toBe("deny");
+    expect(perm.bash["rm -rf /"]).toBe("deny");
+    expect(perm.bash["rm -rf /*"]).toBeUndefined();
+    expect(perm.bash["chmod -R 777 /"]).toBe("deny");
+    expect(perm.bash["chmod -R 777 /*"]).toBeUndefined();
     expect(perm.bash["sudo *"]).toBe("deny");
     expect(perm.bash["gh repo delete*"]).toBe("deny");
     expect(perm.bash["curl *"]).toBeUndefined();
diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index 95330e48b..a3602cb8c 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -1,12 +1,143 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
+import * as vm from "node:vm";
 import { describe, expect, it } from "vitest";
+import { getHooksRoot } from "../shared/package-roots";
+
+type ParityHost = "claude" | "opencode" | "codex" | "cursor";
 
 interface ShellPermissionsModule {
   buildClaudeShellPermissions: () => { deny: string[]; ask?: string[] };
   buildOpencodeShellPermissions: () => Record<string, "deny" | "ask" | "allow">;
+  buildCodexRules: () => string;
+  evaluateCodexShellVerdict: (rulesText: string, cmd: string) => "deny" | "allow";
+  buildCursorShellDeny: () => string[];
+  evaluateCursorShellVerdict: (deny: readonly string[], cmd: string) => "deny" | "allow";
   renderClaudeSettingsJson: (raw?: string) => string;
-  verifyShellPermissionParity: (opts?: { extraClaudeDeny?: string[] }) => string[];
+  verifyShellPermissionParity: (opts?: {
+    /** Extra entries per host: Claude `Bash(...)`, OpenCode glob, Codex `prefix_rule(...)` text, Cursor `Shell(...)`. */
+    extra?: Partial<Record<ParityHost, string[]>>;
+    /** Row ids removed from a host's hook-only set, to prove an unlisted row is reported. */
+    dropHookOnly?: Partial<Record<ParityHost, string[]>>;
+    /** Row ids whose emitted entries are removed from a host's built output, to prove coverage reads that output. */
+    dropRendered?: Partial<Record<ParityHost, string[]>>;
+  }) => string[];
+}
+
+/** The hook's own verdict for a command: `deny` for the hard table, `allow` for everything else. */
+function loadHookVerdict(): (cmd: string) => "deny" | "allow" {
+  const hooksDir = getHooksRoot();
+  const parts = [
+    "shell-lex.js",
+    "guardrails-cmd.js",
+    "guardrails-deny.js",
+    "guardrails-tiers.js",
+  ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
+  const script = `${parts.join("\n")}\n({ classifyShell, hookContext });`;
+  const context = vm.createContext({
+    path,
+    Buffer,
+    process,
+    Date,
+    Set,
+    Map,
+    JSON,
+    Array,
+    Object,
+    String,
+    Number,
+    RegExp,
+    Math,
+  });
+  const runtime = vm.runInContext(script, context) as {
+    classifyShell: (
+      cmd: string,
+      host: string,
+      ctx: Record<string, unknown>,
+    ) => { tier: string; table?: string } | null;
+    hookContext: (payload: Record<string, unknown>) => Record<string, unknown>;
+  };
+  const ctx = { ...runtime.hookContext({ cwd: process.cwd() }), namesTracked: () => false };
+  return (cmd) => {
+    const v = runtime.classifyShell(cmd, "cursor", ctx);
+    return v && (v.table === "hard" || v.tier === "deny") ? "deny" : "allow";
+  };
+}
+
+type StarlarkValue = string | StarlarkValue[];
+
+/** Parse the `prefix_rule(key = value, ...)` calls of a Codex rules file (strings and lists only). */
+function parseCodexRules(text: string): Record<string, StarlarkValue>[] {
+  let i = 0;
+  const skip = (): void => {
+    for (;;) {
+      while (i < text.length && /\s/.test(text[i]!)) i++;
+      if (text[i] !== "#") return;
+      while (i < text.length && text[i] !== "\n") i++;
+    }
+  };
+  const readString = (): string => {
+    i++;
+    let out = "";
+    while (i < text.length && text[i] !== '"') {
+      if (text[i] === "\\") i++;
+      out += text[i];
+      i++;
+    }
+    if (i >= text.length) throw new Error("unterminated string in Codex rules");
+    i++;
+    return out;
+  };
+  const readValue = (): StarlarkValue => {
+    skip();
+    if (text[i] === '"') return readString();
+    if (text[i] !== "[") throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
+    i++;
+    const items: StarlarkValue[] = [];
+    for (;;) {
+      skip();
+      if (text[i] === "]") {
+        i++;
+        return items;
+      }
+      items.push(readValue());
+      skip();
+      if (text[i] === ",") i++;
+    }
+  };
+  const rules: Record<string, StarlarkValue>[] = [];
+  for (;;) {
+    skip();
+    if (i >= text.length) return rules;
+    const head = /^prefix_rule\s*\(/.exec(text.slice(i));
+    if (!head) throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
+    i += head[0].length;
+    const fields: Record<string, StarlarkValue> = {};
+    for (;;) {
+      skip();
+      if (text[i] === ")") {
+        i++;
+        break;
+      }
+      const key = /^([a-z_]+)\s*=/.exec(text.slice(i));
+      if (!key) throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
+      i += key[0].length;
+      fields[key[1]!] = readValue();
+      skip();
+      if (text[i] === ",") i++;
+    }
+    rules.push(fields);
+  }
+}
+
+/** A Codex `match` / `not_match` example is a command string or a token list. */
+function exampleCommand(example: StarlarkValue): string {
+  return typeof example === "string" ? example : example.map(exampleCommand).join(" ");
+}
+
+function examplesOf(rule: Record<string, StarlarkValue>, key: string): string[] {
+  const list = rule[key];
+  return Array.isArray(list) ? list.map(exampleCommand) : [];
 }
 
 async function loadShellPerms(): Promise<ShellPermissionsModule> {
@@ -52,7 +183,7 @@ describe("shell-permissions", () => {
     expect(Object.keys(opencodeBash)).toEqual(["*"]);
   });
 
-  it("generated Claude and OpenCode shell patterns match classifyShell and fail on table drift", async () => {
+  it("shell-permissions › generated host patterns match classifyShell on every host and fail on table drift", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     expect(claude.deny.length).toBeGreaterThan(0);
@@ -72,9 +203,250 @@ describe("shell-permissions", () => {
     expect(bashKeys.indexOf("git push *--force*")).toBeGreaterThanOrEqual(0);
 
     expect(perms.verifyShellPermissionParity()).toEqual([]);
-    expect(
-      perms.verifyShellPermissionParity({ extraClaudeDeny: ["Bash(git status *)"] }).length,
-    ).toBeGreaterThan(0);
+
+    // One broken entry per host: a rule that denies `git status`, which the hook allows.
+    const broken: Record<ParityHost, string> = {
+      claude: "Bash(git status *)",
+      opencode: "git status *",
+      codex: 'prefix_rule(pattern = ["git", "status"], decision = "forbidden")',
+      cursor: "Shell(git status)",
+    };
+    for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
+      const findings = perms.verifyShellPermissionParity({ extra: { [host]: [broken[host]] } });
+      expect(findings.length, `${host}: a broken entry yields a finding`).toBeGreaterThan(0);
+      expect(
+        findings.filter((line) => !line.toLowerCase().includes(host)),
+        `${host}: every finding names its host`,
+      ).toEqual([]);
+    }
+  });
+
+  it("shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options", async () => {
+    const perms = await loadShellPerms();
+    const claude = perms.buildClaudeShellPermissions();
+    const opencodeBash = perms.buildOpencodeShellPermissions();
+
+    for (const cmd of [
+      "git stash drop",
+      "git stash clear",
+      "git -C . stash drop",
+      "git -C . stash clear",
+    ]) {
+      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("deny");
+      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("deny");
+    }
+    for (const cmd of ["git stash list", "git stash push -m x"]) {
+      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+    }
+    expect(perms.verifyShellPermissionParity()).toEqual([]);
+  });
+
+  it("shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list", async () => {
+    const perms = await loadShellPerms();
+    expect(perms.verifyShellPermissionParity()).toEqual([]);
+    // `key-read` is hook-only on every host: dropping it from a host's hook-only set leaves it unlisted.
+    for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
+      const findings = perms.verifyShellPermissionParity({
+        dropHookOnly: { [host]: ["key-read"] },
+      });
+      expect(findings.length, `${host}: unlisted row is a finding`).toBe(1);
+      expect(findings[0]).toContain(host);
+      expect(findings[0]).toContain("key-read");
+    }
+  });
+
+  it("shell-permissions › the parity check reports a table row that a host's built output carries no entry for", async () => {
+    const perms = await loadShellPerms();
+    for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
+      for (const id of ["privileged", "git-stash-drop"]) {
+        const findings = perms.verifyShellPermissionParity({ dropRendered: { [host]: [id] } });
+        expect(findings, `${host}: ${id} missing from the built output`).toContain(
+          `${host}: row "${id}" is neither rendered nor on the hook-only list`,
+        );
+      }
+    }
+  });
+
+  it("shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared", async () => {
+    const perms = await loadShellPerms();
+    const hookVerdict = loadHookVerdict();
+    const claude = perms.buildClaudeShellPermissions();
+    const opencodeBash = perms.buildOpencodeShellPermissions();
+    const codexRules = perms.buildCodexRules();
+    const cursorDeny = perms.buildCursorShellDeny();
+    const surfaces: Record<ParityHost, (cmd: string) => "deny" | "ask" | "allow"> = {
+      claude: (cmd) => evaluateClaudeBash(claude, cmd),
+      opencode: (cmd) => evaluateOpencodeBash(opencodeBash, cmd),
+      codex: (cmd) => perms.evaluateCodexShellVerdict(codexRules, cmd),
+      cursor: (cmd) => perms.evaluateCursorShellVerdict(cursorDeny, cmd),
+    };
+
+    const everyHostDenies = [
+      "git push --force origin main",
+      "git commit --no-verify -m x",
+      "sudo rm x",
+      "doas rm x",
+      "npm publish",
+      "gh repo delete o/r",
+      "rm -rf /",
+      "rm -rf ~",
+      "chmod -R 777 /",
+      "git stash drop",
+      "git stash clear",
+    ];
+    const everyHostAllows = [
+      "git status",
+      "git push origin HEAD",
+      "git stash list",
+      "rm -rf /tmp/x",
+      "rm -rf ~/x",
+      "chmod -R 777 /tmp/x",
+    ];
+    for (const host of ["claude", "opencode", "codex", "cursor"] as const) {
+      for (const cmd of everyHostDenies) {
+        expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("deny");
+        expect(surfaces[host](cmd), `${host}: ${cmd}`).toBe("deny");
+      }
+      for (const cmd of everyHostAllows) {
+        expect(hookVerdict(cmd), `hook: ${cmd}`).toBe("allow");
+        expect(surfaces[host](cmd), `${host}: ${cmd}`).toBe("allow");
+      }
+    }
+
+    // A declared gap: Codex and Cursor cannot state `git -C <path> push --force`, the hook still denies it.
+    expect(hookVerdict("git -C ../x push --force")).toBe("deny");
+    expect(surfaces.codex("git -C ../x push --force")).toBe("allow");
+    expect(surfaces.cursor("git -C ../x push --force")).toBe("allow");
+
+    const findings = perms.verifyShellPermissionParity();
+    expect(findings).toEqual([]);
+    expect(findings.filter((line) => line.includes("no surface"))).toEqual([]);
+  });
+});
+
+describe("codex rules", () => {
+  it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples", async () => {
+    const perms = await loadShellPerms();
+    const text = perms.buildCodexRules();
+    const rules = parseCodexRules(text);
+    expect(rules.length).toBeGreaterThan(0);
+
+    for (const rule of rules) {
+      const label = JSON.stringify(rule.pattern);
+      expect(rule.decision, label).toBe("forbidden");
+      expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
+      expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
+      expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(
+        0,
+      );
+    }
+
+    const patterns = rules.map((rule) => rule.pattern);
+    expect(patterns).toContainEqual([
+      "git",
+      "push",
+      [
+        "--force",
+        "--force-with-lease",
+        "--force-if-includes",
+        "-f",
+        "-uf",
+        "-vf",
+        "-qf",
+        "-nf",
+        "-df",
+        "-4f",
+        "-6f",
+      ],
+    ]);
+    expect(patterns).toContainEqual([
+      "git",
+      ["commit", "push", "merge", "rebase", "am"],
+      "--no-verify",
+    ]);
+    expect(patterns).toContainEqual(["git", "commit", "-n"]);
+    expect(patterns).toContainEqual([["sudo", "doas"]]);
+    expect(patterns).toContainEqual([["pnpm", "npm", "bun"], "publish"]);
+    expect(patterns).toContainEqual(["git", "stash", ["drop", "clear"]]);
+    const rmRoots = patterns.filter((pattern) => JSON.stringify(pattern).startsWith('["rm"'));
+    expect(rmRoots).toHaveLength(1);
+    expect(rmRoots[0]).toEqual([
+      "rm",
+      ["-rf", "-fr"],
+      expect.arrayContaining(["/", "~", "~/", "$HOME", "${HOME}"]),
+    ]);
+    expect(JSON.stringify(rmRoots[0])).not.toContain("/*");
+
+    expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
+    expect(perms.evaluateCodexShellVerdict(text, "git commit --no-verify --allow-empty -m x")).toBe(
+      "deny",
+    );
+    expect(perms.evaluateCodexShellVerdict(text, "git push origin HEAD")).toBe("allow");
+    expect(perms.evaluateCodexShellVerdict(text, "rm -rf /tmp/x")).toBe("allow");
+    expect(perms.evaluateCodexShellVerdict(text, "git stash list")).toBe("allow");
+  });
+
+  it("codex rules › every match example is denied by classifyShell and every not_match example is not", async () => {
+    const perms = await loadShellPerms();
+    const hookVerdict = loadHookVerdict();
+    const rules = parseCodexRules(perms.buildCodexRules());
+    expect(rules.length).toBeGreaterThan(0);
+
+    for (const rule of rules) {
+      const label = JSON.stringify(rule.pattern);
+      for (const cmd of examplesOf(rule, "match")) {
+        expect(hookVerdict(cmd), `${label} match: ${cmd}`).toBe("deny");
+      }
+      for (const cmd of examplesOf(rule, "not_match")) {
+        expect(hookVerdict(cmd), `${label} not_match: ${cmd}`).toBe("allow");
+      }
+    }
+  });
+});
+
+describe("cursor deny", () => {
+  /** The command a `Shell(...)` entry is written to deny: `*` becomes a space, escapes drop. */
+  function sampleForEntry(entry: string): string {
+    const inner = /^Shell\((.*)\)$/.exec(entry)![1]!;
+    const colon = /^([^\s:]+):(.*)$/.exec(inner);
+    const raw = colon ? `${colon[1]} ${colon[2]}` : inner;
+    return raw.replace(/\\(.)/g, "$1").replace(/\*/g, " ").replace(/\s+/g, " ").trim();
+  }
+
+  it("cursor deny › every entry denies its own sample, and classifyShell denies that sample too", async () => {
+    const perms = await loadShellPerms();
+    const hookVerdict = loadHookVerdict();
+    const deny = perms.buildCursorShellDeny();
+    expect(deny.length).toBeGreaterThan(0);
+    expect(deny).toContain("Shell(git push --force)");
+    expect(deny).toContain("Shell(sudo)");
+    expect(deny).toContain("Shell(rm -rf /)");
+
+    for (const entry of deny) {
+      expect(entry, "entry shape").toMatch(/^Shell\(.+\)$/);
+      const sample = sampleForEntry(entry);
+      expect(perms.evaluateCursorShellVerdict(deny, sample), `${entry}: ${sample}`).toBe("deny");
+      expect(hookVerdict(sample), `${entry}: classifyShell on ${sample}`).toBe("deny");
+    }
+  });
+
+  it("cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone", async () => {
+    const perms = await loadShellPerms();
+    const deny = perms.buildCursorShellDeny();
+    for (const cmd of [
+      "rm -rf /tmp/x",
+      "rm -rf ~/x",
+      "chmod -R 777 /tmp/x",
+      "git push origin HEAD",
+      "git stash list",
+      "git status",
+    ]) {
+      expect(perms.evaluateCursorShellVerdict(deny, cmd), cmd).toBe("allow");
+    }
+    for (const cmd of ["git push --force origin HEAD", "sudo ls", "rm -rf /", "git stash drop"]) {
+      expect(perms.evaluateCursorShellVerdict(deny, cmd), cmd).toBe("deny");
+    }
   });
 });
 
@@ -133,7 +505,26 @@ function evaluateClaudeBash(
 }
 
 describe("shell-permissions — delimited home-root globs", () => {
-  it("generated Claude and OpenCode rm-root globs do not deny $HOME_CACHE, ${HOME}_tmp or ~backup", async () => {
+  it("shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder", async () => {
+    const perms = await loadShellPerms();
+    const claude = perms.buildClaudeShellPermissions();
+    const opencodeBash = perms.buildOpencodeShellPermissions();
+
+    for (const cmd of [
+      "rm -rf /tmp/x",
+      "rm -fr /tmp/x",
+      "rm -rf ~/x",
+      "rm -rf $HOME/x",
+      "rm -rf ${HOME}/x",
+      "chmod -R 777 /tmp/x",
+    ]) {
+      expect(evaluateClaudeBash(claude, cmd), `claude: ${cmd}`).toBe("allow");
+      expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
+    }
+    expect(perms.verifyShellPermissionParity()).toEqual([]);
+  });
+
+  it("shell-permissions — delimited home-root globs › generated Claude and OpenCode rows still deny the bare root and home forms", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     const opencodeBash = perms.buildOpencodeShellPermissions();
@@ -144,12 +535,13 @@ describe("shell-permissions — delimited home-root globs", () => {
     }
 
     for (const rootCmd of [
+      "rm -rf /",
+      "rm -fr /",
       "rm -rf ~",
-      "rm -rf ~/*",
+      "rm -rf ~/",
       "rm -rf $HOME",
-      "rm -rf $HOME/*",
       "rm -rf ${HOME}",
-      "rm -rf ${HOME}/*",
+      "chmod -R 777 /",
     ]) {
       expect(evaluateClaudeBash(claude, rootCmd), `claude: ${rootCmd}`).toBe("deny");
       expect(evaluateOpencodeBash(opencodeBash, rootCmd), `opencode: ${rootCmd}`).toBe("deny");
@@ -201,8 +593,6 @@ it("shell-permissions › the generated Claude deny list holds only hard-tier co
 
   const refusedOnce = [
     "git reset --hard",
-    "git stash drop",
-    "git stash clear",
     "git rebase -i HEAD~2",
     "git filter-branch --all",
     "git push origin dev",
@@ -216,6 +606,8 @@ it("shell-permissions › the generated Claude deny list holds only hard-tier co
   const hard = [
     "git commit --no-verify -m x",
     "git push --force origin dev",
+    "git stash drop",
+    "git stash clear",
     "sudo ls",
     "rm -rf ~",
     "npm publish",
diff --git a/.bkit/core/engine/install/shell-permissions.ts b/.bkit/core/engine/install/shell-permissions.ts
index dc2dc8208..e1c6cb0f4 100644
--- a/.bkit/core/engine/install/shell-permissions.ts
+++ b/.bkit/core/engine/install/shell-permissions.ts
@@ -1,11 +1,15 @@
-// install/shell-permissions.ts — generate the Claude Code `Bash(...)` `permissions.deny` array
-// and the OpenCode `permission.bash` deny globs from the hard-deny table (`SHELL_DENY_TABLE` in
-// `guardrails-deny.js`), and verify parity against `classifyShell`. No ask rule is generated.
+// install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
+// (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
+// Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
+// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. Verify parity against
+// `classifyShell`. No ask rule is generated.
 
 import * as fs from "node:fs";
 import * as path from "node:path";
 import * as vm from "node:vm";
 import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
+import { readInstallingVersion } from "../shared/package-json.js";
+import { managedVersionMarker } from "./version-file.js";
 
 export type ShellEffect = "deny" | "ask" | "allow";
 
@@ -103,8 +107,21 @@ type ShellDenyRule =
   | GhOpsDenyRule
   | WordsDenyRule;
 
+/** A `SHELL_TIER_TABLE` row; a `git-sub` row without `backstop: false` gets a permission-file rule. */
+interface ShellTierRow {
+  id: string;
+  tier: string;
+  backstop?: boolean;
+  kind: string;
+  sub?: string;
+  arg0?: string[];
+  flags?: unknown;
+  what: string;
+}
+
 interface LoadedHookRuntime {
   denyTable: readonly ShellDenyRule[];
+  tierTable: readonly ShellTierRow[];
   classifyShell: (
     cmd: string,
     host: string,
@@ -141,7 +158,7 @@ function loadHookRuntime(): LoadedHookRuntime {
     "guardrails-tiers.js",
   ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
 
-  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, classifyShell, hookContext });`;
+  const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext });`;
   const context = vm.createContext({
     path,
     Buffer,
@@ -161,14 +178,58 @@ function loadHookRuntime(): LoadedHookRuntime {
   return cachedRuntime;
 }
 
+/**
+ * The roots a glob-matching host rule can state as one literal word. The hook's `/*` forms are not here: a
+ * glob `*` matches any text, so a rule written with it would also refuse `rm -rf /tmp/x`. Codex matches
+ * literal tokens, so its rule adds the `/*` forms back.
+ */
+function rmRootLiterals(rule: RmRootDenyRule): string[] {
+  const roots = new Set<string>();
+  for (const glob of rule.rootGlobs) {
+    if (!glob.endsWith("*")) {
+      roots.add(glob);
+      continue;
+    }
+    const dir = glob.slice(0, -1);
+    roots.add(dir);
+    if (dir.length > 1) roots.add(dir.slice(0, -1));
+  }
+  return [...roots];
+}
+
+const isBackstopTierRow = (row: ShellTierRow): boolean =>
+  row.tier === "lost-work" && row.backstop !== false;
+
+/** The tier rows that carry a permission-file rule: a `lost-work` `git-sub` row without `backstop: false`. */
+function backstopTierRows(): ShellTierRow[] {
+  const rows = loadHookRuntime().tierTable.filter(isBackstopTierRow);
+  for (const row of rows) {
+    if (row.kind !== "git-sub" || !row.sub || !row.arg0 || row.flags !== undefined) {
+      throw new Error(
+        `shell tier row ${row.id}: only a git-sub row with arg0 and no flags renders as a permission-file rule`,
+      );
+    }
+  }
+  return rows;
+}
+
 const wrapClaudeBash = (pattern: string): string => `Bash(${pattern})`;
 
+/** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
+function gitSubGlobs(row: ShellTierRow): string[] {
+  return (row.arg0 ?? []).flatMap((arg) => [
+    `git ${row.sub} ${arg}`,
+    `git ${row.sub} ${arg} *`,
+    `git -* ${row.sub} ${arg}*`,
+  ]);
+}
+
 function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
   if (rule.kind === "rm-root") {
     const out: string[] = [];
     for (const flags of rule.flagClusters) {
-      for (const rootGlob of rule.rootGlobs) {
-        out.push(wrapClaudeBash(`${rule.program} ${flags} ${rootGlob}`));
+      for (const root of rmRootLiterals(rule)) {
+        out.push(wrapClaudeBash(`${rule.program} ${flags} ${root}`));
       }
     }
     return out;
@@ -235,10 +296,26 @@ function claudePatternsForDenyRule(rule: ShellDenyRule): string[] {
   return out;
 }
 
+/** The entries one host builder emits for one table row. */
+interface RowEntries {
+  id: string;
+  entries: string[];
+}
+
+function claudeRowEntries(): RowEntries[] {
+  const { denyTable } = loadHookRuntime();
+  return [
+    ...denyTable.map((rule) => ({ id: rule.id, entries: claudePatternsForDenyRule(rule) })),
+    ...backstopTierRows().map((row) => ({
+      id: row.id,
+      entries: gitSubGlobs(row).map(wrapClaudeBash),
+    })),
+  ];
+}
+
 /** Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table. */
 export function buildClaudeShellPermissions(): { deny: string[] } {
-  const { denyTable } = loadHookRuntime();
-  return { deny: denyTable.flatMap((rule) => claudePatternsForDenyRule(rule)) };
+  return { deny: claudeRowEntries().flatMap((row) => row.entries) };
 }
 
 function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: ShellDenyRule): void {
@@ -267,13 +344,15 @@ function appendOpencodeDenyEntries(out: Record<string, ShellEffect>, rule: Shell
     return;
   }
   if (rule.kind === "chmod-root") {
-    out[`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}*`] = "deny";
+    const head = `${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}`;
+    out[head] = "deny";
+    out[`${head} *`] = "deny";
     return;
   }
   if (rule.kind === "rm-root") {
     for (const flags of rule.flagClusters) {
-      for (const rootGlob of rule.rootGlobs) {
-        out[`${rule.program} ${flags} ${rootGlob}`] = "deny";
+      for (const root of rmRootLiterals(rule)) {
+        out[`${rule.program} ${flags} ${root}`] = "deny";
       }
     }
     return;
@@ -316,14 +395,25 @@ const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
 export function buildOpencodeShellPermissions(
   base?: Record<string, ShellEffect>,
 ): Record<string, ShellEffect> {
-  const { denyTable } = loadHookRuntime();
   const out: Record<string, ShellEffect> = base ? { ...base } : {};
-  for (const rule of denyTable) {
-    appendOpencodeDenyEntries(out, rule);
+  for (const row of opencodeRowEntries()) {
+    for (const glob of row.entries) out[glob] = "deny";
   }
   return out;
 }
 
+function opencodeRowEntries(): RowEntries[] {
+  const { denyTable } = loadHookRuntime();
+  return [
+    ...denyTable.map((rule) => {
+      const entries: Record<string, ShellEffect> = {};
+      appendOpencodeDenyEntries(entries, rule);
+      return { id: rule.id, entries: Object.keys(entries) };
+    }),
+    ...backstopTierRows().map((row) => ({ id: row.id, entries: gitSubGlobs(row) })),
+  ];
+}
+
 /**
  * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
  * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` array. It writes no `ask` array.
@@ -379,9 +469,6 @@ function sampleCommandForGlob(rawGlob: string): string {
   if (g === "*bkit*tests jump*") return "bkit tests jump";
   if (g === "*cli.js tests jump*") return "cli.js tests jump";
   if (g === "*cli.ts tests jump*") return "cli.ts tests jump";
-  if (/^(?:rm -(?:rf|fr)|chmod -R 777) \/\*$/.test(g)) {
-    return g.slice(0, -1);
-  }
   g = g.replace(/^git -\* /, "git -q ");
   g = g.replace(/\b(push|reset|stash|clean|checkout|restore|rebase)\*/g, "$1");
   g = g.replace(/\*--hard\*/g, "--hard");
@@ -403,39 +490,62 @@ function sampleCommandForGlob(rawGlob: string): string {
 
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
- * permission-file row; `surface` is the permission-file verdict when it differs (lost-work rows get no backstop).
+ * permission-file row; `surface` is the permission-file verdict on every host when it differs (the `/*` root
+ * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
+ * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
  */
 const CANONICAL_REPRESENTATIVES: readonly {
   cmd: string;
   expect: ShellEffect;
   surface?: ShellEffect;
+  hostSurface?: Partial<Record<ParityHost, ShellEffect>>;
 }[] = [
   { cmd: "rm -rf /", expect: "deny" },
+  { cmd: "rm -rf /*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
+  { cmd: "rm -rf /tmp/x", expect: "allow" },
   { cmd: "rm -rf ~", expect: "deny" },
   { cmd: "rm -rf ~/", expect: "deny" },
-  { cmd: "rm -rf ~/*", expect: "deny" },
+  { cmd: "rm -rf ~/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
+  { cmd: "rm -rf ~/x", expect: "allow" },
   { cmd: "rm -rf $HOME", expect: "deny" },
-  { cmd: "rm -rf $HOME/*", expect: "deny" },
+  { cmd: "rm -rf $HOME/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
   { cmd: "rm -rf ${HOME}", expect: "deny" },
-  { cmd: "rm -rf ${HOME}/*", expect: "deny" },
+  { cmd: "rm -rf ${HOME}/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
   { cmd: "rm -rf $HOME_CACHE", expect: "allow" },
   { cmd: "rm -rf ${HOME}_tmp", expect: "allow" },
   { cmd: "rm -rf ~backup", expect: "allow" },
   { cmd: "rm -fr /", expect: "deny" },
   { cmd: "rm -fr ~", expect: "deny" },
   { cmd: "chmod -R 777 /", expect: "deny" },
+  { cmd: "chmod -R 777 /tmp/x", expect: "allow" },
   { cmd: "git push --force origin main", expect: "deny" },
   { cmd: "git push -f origin main", expect: "deny" },
-  { cmd: "git push origin dev --force", expect: "deny" },
+  { cmd: "git push origin dev --force", expect: "deny", hostSurface: { codex: "allow" } },
   { cmd: "git push -uf origin dev", expect: "deny" },
-  { cmd: "git push -fu origin feat --force-with-lease", expect: "deny" },
-  { cmd: "git push origin +dev", expect: "deny" },
-  { cmd: "git -C ../x push --force", expect: "deny" },
+  {
+    cmd: "git push -fu origin feat --force-with-lease",
+    expect: "deny",
+    hostSurface: { codex: "allow" },
+  },
+  { cmd: "git push origin +dev", expect: "deny", hostSurface: { codex: "allow" } },
+  {
+    cmd: "git -C ../x push --force",
+    expect: "deny",
+    hostSurface: { codex: "allow", cursor: "allow" },
+  },
   { cmd: "git push --force --no-verify", expect: "deny" },
   { cmd: "git push --force-with-lease", expect: "deny" },
   { cmd: "git push --force-with-lease origin feat", expect: "deny" },
-  { cmd: "git push origin feat --force-with-lease", expect: "deny" },
-  { cmd: "git -C ../x push --force-with-lease origin dev", expect: "deny" },
+  {
+    cmd: "git push origin feat --force-with-lease",
+    expect: "deny",
+    hostSurface: { codex: "allow" },
+  },
+  {
+    cmd: "git -C ../x push --force-with-lease origin dev",
+    expect: "deny",
+    hostSurface: { codex: "allow", cursor: "allow" },
+  },
   { cmd: "git push --force-with-lease --no-verify", expect: "deny" },
   { cmd: "git push --force-if-includes origin feat", expect: "deny" },
   { cmd: "sudo rm x", expect: "deny" },
@@ -460,7 +570,9 @@ const CANONICAL_REPRESENTATIVES: readonly {
   { cmd: "git clean", expect: "allow" },
   { cmd: "git restore src/app.ts", expect: "allow" },
   { cmd: "git stash list", expect: "allow" },
-  { cmd: "git stash drop", expect: "deny", surface: "allow" },
+  { cmd: "git stash drop", expect: "deny" },
+  { cmd: "git stash clear", expect: "deny" },
+  { cmd: "git -C . stash drop", expect: "deny", hostSurface: { codex: "allow", cursor: "allow" } },
   { cmd: "git rebase -i HEAD~3", expect: "allow" },
   { cmd: "git rebase main", expect: "allow" },
   { cmd: "git filter-branch --tree-filter x", expect: "allow" },
@@ -470,17 +582,475 @@ const CANONICAL_REPRESENTATIVES: readonly {
   { cmd: "git status", expect: "allow" },
 ];
 
+type StarlarkValue = string | StarlarkValue[];
+
+/** Parse the `prefix_rule(key = value, ...)` calls of a Codex rules file (strings and lists only). */
+function parseCodexRules(text: string): Record<string, StarlarkValue>[] {
+  let i = 0;
+  const skip = (): void => {
+    for (;;) {
+      while (i < text.length && /\s/.test(text[i]!)) i++;
+      if (text[i] !== "#") return;
+      while (i < text.length && text[i] !== "\n") i++;
+    }
+  };
+  const fail = (): never => {
+    throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
+  };
+  const readString = (): string => {
+    i++;
+    let out = "";
+    while (i < text.length && text[i] !== '"') {
+      if (text[i] === "\\") i++;
+      out += text[i];
+      i++;
+    }
+    if (i >= text.length) throw new Error("unterminated string in Codex rules");
+    i++;
+    return out;
+  };
+  const readValue = (): StarlarkValue => {
+    skip();
+    if (text[i] === '"') return readString();
+    if (text[i] !== "[") return fail();
+    i++;
+    const items: StarlarkValue[] = [];
+    for (;;) {
+      skip();
+      if (text[i] === "]") {
+        i++;
+        return items;
+      }
+      if (i >= text.length) return fail();
+      items.push(readValue());
+      skip();
+      if (text[i] === ",") i++;
+    }
+  };
+  const rules: Record<string, StarlarkValue>[] = [];
+  for (;;) {
+    skip();
+    if (i >= text.length) return rules;
+    const head = /^prefix_rule\s*\(/.exec(text.slice(i));
+    if (!head) return fail();
+    i += head[0].length;
+    const fields: Record<string, StarlarkValue> = {};
+    for (;;) {
+      skip();
+      if (text[i] === ")") {
+        i++;
+        break;
+      }
+      const key = /^([a-z_]+)\s*=/.exec(text.slice(i));
+      if (!key) return fail();
+      i += key[0].length;
+      fields[key[1]!] = readValue();
+      skip();
+      if (text[i] === ",") i++;
+    }
+    rules.push(fields);
+  }
+}
+
+/** The git subcommands besides `commit` whose `--no-verify` the Codex rules refuse. */
+const CODEX_NO_VERIFY_SUBS = ["push", "merge", "rebase", "am"];
+
+interface CodexRuleSpec {
+  pattern: StarlarkValue[];
+  justification: string;
+  match: string[];
+  notMatch: string[];
+}
+
+/** The force flags of a `git` row in first-position spelling: long flags, `-f` and the `-<letter>f` clusters. */
+function gitFlagSpellings(rule: GitForcePushDenyRule): string[] {
+  return [
+    ...rule.longFlags,
+    ...rule.shortFlags.flatMap((sf) => [
+      `-${sf}`,
+      ...rule.clusterPrefixes.map((pfx) => `-${pfx}${sf}`),
+    ]),
+  ];
+}
+
+function codexSpecsForDenyRule(rule: ShellDenyRule): CodexRuleSpec[] {
+  const spec = (pattern: StarlarkValue[], match: string, notMatch: string): CodexRuleSpec => ({
+    pattern,
+    justification: rule.fix,
+    match: [match],
+    notMatch: [notMatch],
+  });
+  switch (rule.kind) {
+    case "git":
+      return [
+        spec(
+          ["git", rule.sub, gitFlagSpellings(rule)],
+          `git ${rule.sub} ${rule.longFlags[0]} origin HEAD`,
+          `git ${rule.sub} origin HEAD`,
+        ),
+      ];
+    case "git-no-verify":
+      return [
+        spec(
+          ["git", [rule.commitSub, ...CODEX_NO_VERIFY_SUBS], rule.longFlag],
+          `git ${rule.commitSub} ${rule.longFlag} --allow-empty -m x`,
+          `git ${rule.commitSub} -m x`,
+        ),
+        spec(
+          ["git", rule.commitSub, `-${rule.commitShortFlag}`],
+          `git ${rule.commitSub} -${rule.commitShortFlag} -m x`,
+          `git ${rule.commitSub} -m x`,
+        ),
+      ];
+    case "priv":
+      return [spec([rule.programs], `${rule.programs[0]} ls`, "ls -la")];
+    case "program-ops":
+      return [
+        spec(
+          [rule.programs, rule.operand],
+          `${rule.programs[0]} ${rule.operand}`,
+          `${rule.programs[0]} --version`,
+        ),
+      ];
+    case "gh-ops":
+      return rule.subcommands.map((sub) =>
+        spec(
+          [rule.program, ...sub.split(" ")],
+          `${rule.program} ${sub} o/r`,
+          `${rule.program} --version`,
+        ),
+      );
+    case "words":
+      return rule.commands.map((cmd) =>
+        spec(cmd.split(" "), cmd, `${cmd.split(" ")[0]} --version`),
+      );
+    case "rm-root":
+      return [
+        spec(
+          [
+            rule.program,
+            rule.flagClusters,
+            [...new Set([...rmRootLiterals(rule), ...rule.rootGlobs])],
+          ],
+          `${rule.program} ${rule.flagClusters[0]} ${rule.rootGlobs[0]!.replace(/\*$/, "")}`,
+          `${rule.program} ${rule.flagClusters[0]} /tmp/x`,
+        ),
+      ];
+    case "chmod-root": {
+      const head = `${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode}`;
+      return [
+        spec(
+          [rule.program, `-${rule.shortFlags[0]}`, rule.sampleMode, rule.rootPath],
+          `${head} ${rule.rootPath}`,
+          `${head} /tmp/x`,
+        ),
+      ];
+    }
+  }
+}
+
+function codexSpecsForTierRow(row: ShellTierRow): CodexRuleSpec[] {
+  const args = row.arg0 ?? [];
+  return [
+    {
+      pattern: ["git", row.sub ?? "", args.length === 1 ? args[0]! : args],
+      justification: `NEVER run ${row.what}. Work it removes is not recoverable.`,
+      match: [`git ${row.sub} ${args[0]}`],
+      notMatch: ["git status"],
+    },
+  ];
+}
+
+const codexRulesHeader = (): string =>
+  [
+    managedVersionMarker(readInstallingVersion(), "hash"),
+    "# Written by bkit install and upgrade; a hand edit is reported as drift.",
+    "# Each rule forbids a hard-deny command that Codex's prefix rules can state. The guardrails hook",
+    "# refuses the rest, and covers these too.",
+  ].join("\n");
+
+const starlarkLiteral = (value: StarlarkValue): string =>
+  Array.isArray(value) ? `[${value.map(starlarkLiteral).join(", ")}]` : JSON.stringify(value);
+
+function codexRowSpecs(): { id: string; specs: CodexRuleSpec[] }[] {
+  const { denyTable } = loadHookRuntime();
+  return [
+    ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
+    ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
+  ];
+}
+
+/** The text of `.codex/rules/bkit.rules`: one `forbidden` `prefix_rule` per rendered row. */
+export function buildCodexRules(): string {
+  return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
+}
+
+function renderCodexRules(specs: readonly CodexRuleSpec[]): string {
+  const rules = specs.map((s) =>
+    [
+      "prefix_rule(",
+      `    pattern = ${starlarkLiteral(s.pattern)},`,
+      '    decision = "forbidden",',
+      `    justification = ${starlarkLiteral(s.justification)},`,
+      `    match = ${starlarkLiteral(s.match)},`,
+      `    not_match = ${starlarkLiteral(s.notMatch)},`,
+      ")",
+    ].join("\n"),
+  );
+  return `${codexRulesHeader()}\n\n${rules.join("\n\n")}\n`;
+}
+
+/** Repo-relative path of the Codex rules file bkit writes. */
+export const CODEX_RULES_RELPATH = ".codex/rules/bkit.rules";
+
 /**
- * Verify every generated Claude `Bash(...)` rule and OpenCode `permission.bash` rule agrees
- * with `classifyShell`, and every canonical command gets the same verdict on all three surfaces.
+ * Write `.codex/rules/bkit.rules` whole from {@link buildCodexRules}. `wrote` is whether the
+ * on-disk bytes differ from the rendered text; under `dryRun` nothing is written.
+ */
+export function writeCodexRulesArtifact(
+  cwd: string,
+  dryRun: boolean,
+): { path: string; wrote: boolean } {
+  const abs = path.join(cwd, CODEX_RULES_RELPATH);
+  const body = buildCodexRules();
+  const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+  if (prev === body) return { path: CODEX_RULES_RELPATH, wrote: false };
+  if (!dryRun) {
+    fs.mkdirSync(path.dirname(abs), { recursive: true });
+    fs.writeFileSync(abs, body, "utf-8");
+  }
+  return { path: CODEX_RULES_RELPATH, wrote: true };
+}
+
+/** `deny` when a `forbidden` rule's pattern is a prefix of the command's whitespace-split tokens. */
+export function evaluateCodexShellVerdict(rulesText: string, cmd: string): "deny" | "allow" {
+  const tokens = cmd.split(/\s+/).filter(Boolean);
+  const denied = parseCodexRules(rulesText).some((rule) => {
+    const pattern = rule.pattern;
+    if (!Array.isArray(pattern) || pattern.length === 0 || pattern.length > tokens.length) {
+      return false;
+    }
+    if (rule.decision !== "forbidden") return false;
+    return pattern.every((position, idx) =>
+      Array.isArray(position) ? position.includes(tokens[idx]!) : position === tokens[idx],
+    );
+  });
+  return denied ? "deny" : "allow";
+}
+
+/** Every command a Codex pattern states: one spelling per alternative at each position. */
+function codexPatternSamples(pattern: StarlarkValue): string[] {
+  if (!Array.isArray(pattern)) return [];
+  let samples = [""];
+  for (const position of pattern) {
+    const spellings = Array.isArray(position) ? position.map(String) : [position];
+    samples = samples.flatMap((prefix) =>
+      spellings.map((word) => (prefix === "" ? word : `${prefix} ${word}`)),
+    );
+  }
+  return samples;
+}
+
+/** A Codex `match` / `not_match` example is a command string or a token list. */
+function codexExampleCommand(example: StarlarkValue): string {
+  if (typeof example === "string") return example;
+  return example.map(codexExampleCommand).join(" ");
+}
+
+const escapeCursorGlob = (text: string): string => text.replace(/[\\*?{}[\]]/g, "\\$&");
+
+/**
+ * The `permissions.deny` entries for `.cursor/cli.json`: `Shell(<command prefix>)` for each
+ * first-position spelling, and `Shell(<exe>:<argument glob>)` where a flag may come later.
+ * Cursor's `*` does not cross `/`, so an argument glob stops at a path argument and the hook holds that case.
+ */
+export function buildCursorShellDeny(): string[] {
+  return [...new Set(cursorRowEntries().flatMap((row) => row.entries))];
+}
+
+function cursorRowEntries(): RowEntries[] {
+  const { denyTable } = loadHookRuntime();
+  return [
+    ...denyTable.map((rule) => ({ id: rule.id, entries: cursorEntriesForDenyRule(rule) })),
+    ...backstopTierRows().map((row) => ({
+      id: row.id,
+      entries: (row.arg0 ?? []).map((arg) => `Shell(${escapeCursorGlob(`git ${row.sub} ${arg}`)})`),
+    })),
+  ];
+}
+
+function cursorEntriesForDenyRule(rule: ShellDenyRule): string[] {
+  const out = new Set<string>();
+  const prefix = (words: string): void => void out.add(`Shell(${escapeCursorGlob(words)})`);
+  const argGlob = (exe: string, args: string[]): void =>
+    void out.add(
+      `Shell(${exe}:${args.map((a) => (a === "*" ? a : escapeCursorGlob(a))).join("")})`,
+    );
+  switch (rule.kind) {
+    case "git": {
+      const sub = rule.sub;
+      for (const flag of gitFlagSpellings(rule)) prefix(`git ${sub} ${flag}`);
+      for (const lf of rule.longFlags) argGlob("git", [sub, "*", ` ${lf}`, "*"]);
+      for (const sf of rule.shortFlags) {
+        argGlob("git", [`${sub}`, "*", ` -${sf}`, "*"]);
+        for (const pfx of rule.clusterPrefixes) {
+          argGlob("git", [`${sub}`, "*", ` -${pfx}${sf}`, "*"]);
+        }
+      }
+      argGlob("git", [`${sub}`, "*", ` ${rule.refspecPrefix}`, "*"]);
+      break;
+    }
+    case "git-no-verify": {
+      for (const sub of [rule.commitSub, ...CODEX_NO_VERIFY_SUBS]) {
+        prefix(`git ${sub} ${rule.longFlag}`);
+        argGlob("git", [sub, "*", ` ${rule.longFlag}`, "*"]);
+      }
+      const short = `-${rule.commitShortFlag}`;
+      prefix(`git ${rule.commitSub} ${short}`);
+      argGlob("git", [rule.commitSub, "*", ` ${short}`, "*"]);
+      break;
+    }
+    case "priv":
+      for (const program of rule.programs) prefix(program);
+      break;
+    case "program-ops":
+      for (const program of rule.programs) prefix(`${program} ${rule.operand}`);
+      break;
+    case "gh-ops":
+      for (const sub of rule.subcommands) prefix(`${rule.program} ${sub}`);
+      break;
+    case "words":
+      for (const cmd of rule.commands) prefix(cmd);
+      break;
+    case "rm-root":
+      for (const flags of rule.flagClusters) {
+        for (const root of rmRootLiterals(rule)) prefix(`${rule.program} ${flags} ${root}`);
+      }
+      break;
+    case "chmod-root":
+      prefix(`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}`);
+      break;
+  }
+  return [...out];
+}
+
+/** A Cursor glob as a regular expression body: `*` and `?` stay inside one path segment, `\x` is a literal. */
+function cursorGlobSource(glob: string): string {
+  let out = "";
+  for (let i = 0; i < glob.length; i++) {
+    const ch = glob[i]!;
+    if (ch === "\\" && i + 1 < glob.length)
+      out += glob[++i]!.replace(/[.+^${}()|[\]\\*?]/g, "\\$&");
+    else if (ch === "*") out += "[^/]*";
+    else if (ch === "?") out += "[^/]";
+    else out += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
+  }
+  return out;
+}
+
+/**
+ * Mirrors Cursor's shell matcher: `Shell(x)` matches when `x` globs the command, the command starts
+ * with `x` and a space, or `x` globs the first word; `Shell(exe:args)` needs `exe` to glob the first
+ * word (or the whole command) and `args` to glob the text after the first space.
+ */
+export function evaluateCursorShellVerdict(deny: readonly string[], cmd: string): "deny" | "allow" {
+  const space = cmd.indexOf(" ");
+  const first = space < 0 ? cmd : cmd.slice(0, space);
+  const rest = space < 0 ? "" : cmd.slice(space + 1);
+  const globs = (glob: string, text: string): boolean =>
+    new RegExp(`^${cursorGlobSource(glob)}$`, "s").test(text);
+  const denied = deny.some((raw) => {
+    const inner = /^Shell\((.*)\)$/s.exec(raw)?.[1];
+    if (inner === undefined) return false;
+    const colon = /^([^\s:]+):(.*)$/s.exec(inner);
+    if (colon) return (globs(colon[1]!, first) || globs(colon[1]!, cmd)) && globs(colon[2]!, rest);
+    return (
+      globs(inner, cmd) ||
+      new RegExp(`^${cursorGlobSource(inner)} `, "s").test(cmd) ||
+      globs(inner, first)
+    );
+  });
+  return denied ? "deny" : "allow";
+}
+
+/** The command a `Shell(...)` entry is written to deny: `*` becomes a space, escapes drop. */
+function sampleCommandForCursorEntry(entry: string): string {
+  const inner = /^Shell\((.*)\)$/s.exec(entry)?.[1] ?? entry;
+  const colon = /^([^\s:]+):(.*)$/s.exec(inner);
+  const raw = colon ? `${colon[1]} ${colon[2]}` : inner;
+  return raw.replace(/\\(.)/g, "$1").replace(/\*/g, " ").replace(/\s+/g, " ").trim();
+}
+
+export type ParityHost = "claude" | "opencode" | "codex" | "cursor";
+
+const PARITY_HOSTS: readonly ParityHost[] = ["claude", "opencode", "codex", "cursor"];
+
+/** Hook rows the generated permission-file rules never cover: the other lost-work and production tier rows plus the inline hook checks. */
+const HOOK_ONLY_INLINE_ROW_IDS = [
+  "key-read",
+  "env-upload",
+  "ledger-write",
+  "live-file-write",
+  "analysis-limit",
+  "decisions-owner",
+];
+
+function hookOnlyRowIds(): string[] {
+  const tierIds = loadHookRuntime()
+    .tierTable.filter(
+      (row) => !isBackstopTierRow(row) && (row.tier === "lost-work" || row.tier === "production"),
+    )
+    .map((row) => row.id);
+  return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS];
+}
+
+/**
+ * Verify every generated Claude `Bash(...)` rule, OpenCode `permission.bash` rule, Codex `prefix_rule`
+ * and Cursor `Shell(...)` entry agrees with `classifyShell`, that every hook row is rendered on a host
+ * or listed as hook-only for it (Antigravity has no repo-level rules, so every row is hook-only there),
+ * and that every canonical command gets the expected verdict on each host.
+ * `opts.extra` adds entries per host in that host's own format; `opts.dropHookOnly` removes row ids from a host's
+ * hook-only list; `opts.dropRendered` removes the entries of row ids from a host's built output.
  * Returns human-readable mismatch lines (empty when in sync).
  */
-export function verifyShellPermissionParity(opts?: { extraClaudeDeny?: string[] }): string[] {
-  const { classifyShell, hookContext } = loadHookRuntime();
+export function verifyShellPermissionParity(opts?: {
+  extra?: Partial<Record<ParityHost, string[]>>;
+  dropHookOnly?: Partial<Record<ParityHost, string[]>>;
+  dropRendered?: Partial<Record<ParityHost, string[]>>;
+}): string[] {
+  const { classifyShell, hookContext, denyTable } = loadHookRuntime();
   const ctx = { ...hookContext({ cwd: process.cwd() }), namesTracked: () => false };
-  const claude = buildClaudeShellPermissions();
-  const claudeDeny = [...claude.deny, ...(opts?.extraClaudeDeny ?? [])];
-  const opencodeBash = buildOpencodeShellPermissions();
+  const droppedEntries = (host: ParityHost, rows: readonly RowEntries[]): Set<string> =>
+    new Set(
+      rows
+        .filter((row) => opts?.dropRendered?.[host]?.includes(row.id))
+        .flatMap((row) => row.entries),
+    );
+  const claudeRows = claudeRowEntries();
+  const claudeDropped = droppedEntries("claude", claudeRows);
+  const claudeDeny = [
+    ...buildClaudeShellPermissions().deny.filter((entry) => !claudeDropped.has(entry)),
+    ...(opts?.extra?.claude ?? []),
+  ];
+  const opencodeRows = opencodeRowEntries();
+  const opencodeBash: Record<string, ShellEffect> = buildOpencodeShellPermissions();
+  for (const glob of droppedEntries("opencode", opencodeRows)) delete opencodeBash[glob];
+  for (const glob of opts?.extra?.opencode ?? []) opencodeBash[glob] = "deny";
+  const codexRows = codexRowSpecs();
+  const codexBuilt = opts?.dropRendered?.codex
+    ? renderCodexRules(
+        codexRows
+          .filter((row) => !opts.dropRendered?.codex?.includes(row.id))
+          .flatMap((row) => row.specs),
+      )
+    : buildCodexRules();
+  const codexText = [codexBuilt, ...(opts?.extra?.codex ?? [])].join("\n");
+  const cursorRows = cursorRowEntries();
+  const cursorDropped = droppedEntries("cursor", cursorRows);
+  const cursorDeny = [
+    ...buildCursorShellDeny().filter((entry) => !cursorDropped.has(entry)),
+    ...(opts?.extra?.cursor ?? []),
+  ];
   const findings: string[] = [];
 
   const classifyTier = (cmd: string): ShellEffect => {
@@ -531,19 +1101,125 @@ export function verifyShellPermissionParity(opts?: { extraClaudeDeny?: string[]
     }
   }
 
+  let codexRules: Record<string, StarlarkValue>[] = [];
+  let codexParsed = true;
+  try {
+    codexRules = parseCodexRules(codexText);
+  } catch (err) {
+    codexParsed = false;
+    findings.push(`codex rules: ${err instanceof Error ? err.message : String(err)}`);
+  }
+  for (const rule of codexRules) {
+    const label = JSON.stringify(rule.pattern);
+    if (rule.decision !== "forbidden") {
+      findings.push(`codex rule ${label}: decision is not "forbidden"`);
+    }
+    for (const sample of codexPatternSamples(rule.pattern)) {
+      if (evaluateCodexShellVerdict(codexText, sample) !== "deny") {
+        findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
+        continue;
+      }
+      const hookVerdict = classifyTier(sample);
+      if (hookVerdict !== "deny") {
+        findings.push(
+          `codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`,
+        );
+      }
+    }
+    for (const [key, expected] of [
+      ["match", "deny"],
+      ["not_match", "allow"],
+    ] as const) {
+      const examples = Array.isArray(rule[key]) ? (rule[key] as StarlarkValue[]) : [];
+      for (const example of examples.map(codexExampleCommand)) {
+        const hookVerdict = classifyTier(example);
+        if (hookVerdict !== expected) {
+          findings.push(
+            `codex rule ${label}: ${key} example "${example}" classified by classifyShell as ${hookVerdict}, expected ${expected}`,
+          );
+        }
+      }
+    }
+  }
+
+  for (const entry of cursorDeny) {
+    const sample = sampleCommandForCursorEntry(entry);
+    if (evaluateCursorShellVerdict([entry], sample) !== "deny") {
+      findings.push(`cursor deny ${entry}: sample "${sample}" does not match its own entry`);
+      continue;
+    }
+    const hookVerdict = classifyTier(sample);
+    if (hookVerdict !== "deny") {
+      findings.push(
+        `cursor deny ${entry}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`,
+      );
+    }
+  }
+
+  /** A row is rendered on a host when its builder emits entries for it and the host's output carries every one. */
+  const renderedOn = (rows: readonly RowEntries[], output: ReadonlySet<string>): Set<string> =>
+    new Set(
+      rows
+        .filter((row) => row.entries.length > 0 && row.entries.every((e) => output.has(e)))
+        .map((row) => row.id),
+    );
+  const codexOutput = new Set(codexRules.map((rule) => JSON.stringify(rule.pattern)));
+  const renderedByHost: Record<ParityHost, Set<string>> = {
+    claude: renderedOn(claudeRows, new Set(claudeDeny)),
+    opencode: renderedOn(
+      opencodeRows,
+      new Set(Object.keys(opencodeBash).filter((glob) => opencodeBash[glob] === "deny")),
+    ),
+    codex: renderedOn(
+      codexRows.map((row) => ({
+        id: row.id,
+        entries: row.specs.map((spec) => JSON.stringify(spec.pattern)),
+      })),
+      codexOutput,
+    ),
+    cursor: renderedOn(cursorRows, new Set(cursorDeny)),
+  };
+  const hookOnlyIds = hookOnlyRowIds();
+  const allIds = [
+    ...new Set([
+      ...denyTable.map((rule) => rule.id),
+      ...backstopTierRows().map((row) => row.id),
+      ...hookOnlyIds,
+    ]),
+  ];
+  const coverage: { host: string; rendered: ReadonlySet<string>; hookOnly: ReadonlySet<string> }[] =
+    [
+      ...PARITY_HOSTS.map((host) => ({
+        host,
+        rendered: renderedByHost[host],
+        hookOnly: new Set(hookOnlyIds.filter((id) => !opts?.dropHookOnly?.[host]?.includes(id))),
+      })),
+      { host: "antigravity", rendered: new Set<string>(), hookOnly: new Set(allIds) },
+    ];
+  for (const { host, rendered, hookOnly } of coverage) {
+    for (const id of allIds) {
+      if (!rendered.has(id) && !hookOnly.has(id)) {
+        findings.push(`${host}: row "${id}" is neither rendered nor on the hook-only list`);
+      }
+    }
+  }
+
+  const surfaces: Record<ParityHost, (cmd: string) => ShellEffect> = {
+    claude: (cmd) => evaluateClaudeShellVerdict(claudeDeny, cmd),
+    opencode: (cmd) => evaluateOpencodeShellVerdict(opencodeBash, cmd),
+    codex: (cmd) => evaluateCodexShellVerdict(codexText, cmd),
+    cursor: (cmd) => evaluateCursorShellVerdict(cursorDeny, cmd),
+  };
   for (const row of CANONICAL_REPRESENTATIVES) {
     const hookV = classifyTier(row.cmd);
-    const claudeV = evaluateClaudeShellVerdict(claudeDeny, row.cmd);
-    const opencodeV = evaluateOpencodeShellVerdict(opencodeBash, row.cmd);
     if (hookV !== row.expect) {
       findings.push(`classifyShell "${row.cmd}": got ${hookV}, expected ${row.expect}`);
     }
-    const surfaceExpect = row.surface ?? row.expect;
-    if (claudeV !== surfaceExpect) {
-      findings.push(`claude "${row.cmd}": got ${claudeV}, expected ${surfaceExpect}`);
-    }
-    if (opencodeV !== surfaceExpect) {
-      findings.push(`opencode "${row.cmd}": got ${opencodeV}, expected ${surfaceExpect}`);
+    for (const host of PARITY_HOSTS) {
+      if (host === "codex" && !codexParsed) continue;
+      const expected = row.hostSurface?.[host] ?? row.surface ?? row.expect;
+      const got = surfaces[host](row.cmd);
+      if (got !== expected) findings.push(`${host} "${row.cmd}": got ${got}, expected ${expected}`);
     }
   }
 
diff --git a/.bkit/core/hooks/guardrails-tiers.js b/.bkit/core/hooks/guardrails-tiers.js
index 859120d00..e2a3f7200 100644
--- a/.bkit/core/hooks/guardrails-tiers.js
+++ b/.bkit/core/hooks/guardrails-tiers.js
@@ -12,8 +12,8 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 /**
  * Declarative tier table shared by runtime `classifyShell` and install-time
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
- * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
- * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * work could be lost), `production` (the one ask), `refuse-once` or `allow`. Only a `lost-work` row
+ * without `backstop: false` generates a permission-file rule. The first row a command matches wins.
  * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
  * then; with nothing at risk both run in a feature worktree and are refused once in the main
  * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
@@ -106,7 +106,6 @@ const SHELL_TIER_TABLE = [
     id: "git-stash-drop",
     tier: "lost-work",
     always: true,
-    backstop: false,
     kind: "git-sub",
     sub: "stash",
     arg0: ["drop", "clear"],
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 2faf12145..7e0cac57d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -48,3 +48,6 @@
 {"schema":3,"ts":1796440437472,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":13,"lastConfirmed":1796440437472}
 {"schema":3,"ts":1796539999916,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":14,"lastConfirmed":1796539999916}
 {"schema":3,"ts":1796540636568,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` \"edit tiers › a write outside the repo is refused once, then runs with no checklist\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout\", `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` \"scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e05b4c2fcc990ab6a22971522c0afbce0ff6ddb9"},"recurrenceCount":1}
+{"schema":3,"ts":1796550309188,"kind":"friction","key":"plan-tests-shell-append/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a tests step appended to a test file with a shell redirect","description":"In #1171 group 1, @bkit-build-plan-tests appended an integration test to `.bkit/core/engine/install/modules/index.integration.test.ts` with `cat >>` instead of the edit tool; the guard hook flagged it. The brief said edit tools only.","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1796550478093,"kind":"friction","key":"tests-red-describe-separator/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"planned test names 'A › B' read as missing when written as nested describe/it","description":"In #1171 group 1 all 11 planned tests came back `missing` from `bkit tests red`: the writer nested `describe(A)` > `it(B)`, so the JUnit case was `A > B`, while `isNamedCase` (.bkit/core/engine/commands/workflow/tests.ts:1766) needs the literal `A › B` title. A second writer round renamed the titles. Build 1143 hit the same gap.","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1796558543268,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":6,"lastConfirmed":1796558543268}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index e44fd5000..4224b59b8 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -9891,20 +9891,20 @@ Bash(pnpm bkit manage end:*)
 - count: 14
 
 ```text
-Bash(rm -rf /*)
+Bash(rm -rf /)
 Bash(rm -rf ~)
-Bash(rm -rf ~/*)
+Bash(rm -rf ~/)
 Bash(rm -rf $HOME)
-Bash(rm -rf $HOME/*)
+Bash(rm -rf $HOME/)
 Bash(rm -rf ${HOME})
-Bash(rm -rf ${HOME}/*)
-Bash(rm -fr /*)
+Bash(rm -rf ${HOME}/)
+Bash(rm -fr /)
 Bash(rm -fr ~)
-Bash(rm -fr ~/*)
+Bash(rm -fr ~/)
 Bash(rm -fr $HOME)
-Bash(rm -fr $HOME/*)
+Bash(rm -fr $HOME/)
 Bash(rm -fr ${HOME})
-Bash(rm -fr ${HOME}/*)
+Bash(rm -fr ${HOME}/)
 ```
 
 ### deny-root-chmod
@@ -9916,6 +9916,20 @@ Bash(rm -fr ${HOME}/*)
 Bash(chmod -R 777 /:*)
 ```
 
+### deny-git-stash-drop
+
+- tier: deny
+- count: 6
+
+```text
+Bash(git stash drop)
+Bash(git stash drop *)
+Bash(git -* stash drop*)
+Bash(git stash clear)
+Bash(git stash clear *)
+Bash(git -* stash clear*)
+```
+
 ### deny-key-read
 
 - tier: deny
@@ -10031,21 +10045,28 @@ WebSearch
     "pnpm bkit:text:ceiling raise*": "deny",
     "bkit manage end*": "deny",
     "pnpm bkit manage end*": "deny",
-    "rm -rf /*": "deny",
+    "rm -rf /": "deny",
     "rm -rf ~": "deny",
-    "rm -rf ~/*": "deny",
+    "rm -rf ~/": "deny",
     "rm -rf $HOME": "deny",
-    "rm -rf $HOME/*": "deny",
+    "rm -rf $HOME/": "deny",
     "rm -rf ${HOME}": "deny",
-    "rm -rf ${HOME}/*": "deny",
-    "rm -fr /*": "deny",
+    "rm -rf ${HOME}/": "deny",
+    "rm -fr /": "deny",
     "rm -fr ~": "deny",
-    "rm -fr ~/*": "deny",
+    "rm -fr ~/": "deny",
     "rm -fr $HOME": "deny",
-    "rm -fr $HOME/*": "deny",
+    "rm -fr $HOME/": "deny",
     "rm -fr ${HOME}": "deny",
-    "rm -fr ${HOME}/*": "deny",
-    "chmod -R 777 /*": "deny"
+    "rm -fr ${HOME}/": "deny",
+    "chmod -R 777 /": "deny",
+    "chmod -R 777 / *": "deny",
+    "git stash drop": "deny",
+    "git stash drop *": "deny",
+    "git -* stash drop*": "deny",
+    "git stash clear": "deny",
+    "git stash clear *": "deny",
+    "git -* stash clear*": "deny"
   }
 }
 ```
diff --git a/.bkit/version b/.bkit/version
index e59111124..d62d992e2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -2,7 +2,7 @@
   "pinnedVersion": "6.2.0",
   "canonicalHashes": {
     ".cursor/mcp.json": "355e01cadabed3b924ebe339dc07ecbf7179397ebc9accf8618d5d7d6af6c438",
-    ".claude/settings.json": "18383d240199a99f9a3e5bf81bcb1fd16af03b33a88ab3ef4302b6685ef9814b",
+    ".claude/settings.json": "29d70b5dd558cde450d389b664a7906dc3b987c7cef2c96a6cc50de71f279092",
     "AGENTS.md": "83bf04d6f604e3ffad44a677961b4bc62c11213c9ab3413330131a413ea01a74",
     "CLAUDE.md": "f10a4f2eef97c6db12ea336a14a062a4089f97d042d5a007259c7738e0883e8e",
     ".gitattributes": "3fdc7d0fc2655afc90d395cf52cda7f99f211b991184dfafaecd84d93c5da336",
@@ -10,7 +10,7 @@
     ".gitignore": "2a7c4b102d37db5adcd723327c84f03484965b4af2f87c20f7a96f1810b0d3e1",
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
-    ".opencode/opencode.json": "36b04c316e470b4f78e0860096bc402dba0c8d0a087857c8afb15f257135fa1d",
+    ".opencode/opencode.json": "16446d697239a367777329681cec50cd4aeabd9afbe57ab3f95a3871b0ad56ac",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
     ".claude/commands/bkit-build.md": "1c1e3b779ec580fb4226ff28915edbb19de6ad1faac4b678b27a7d814f31d165",
     ".claude/commands/bkit-debug.md": "862f6ed4e8daa155acb94eaa195e31592f553ea1aca37a1838d0e9e138067c74",
@@ -215,12 +215,12 @@
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "7d10eec310a97648f5756de344e3dd2afa3176bf19f28d2570f46d6badeb34ae",
-    ".claude/hooks/bkit-guardrails.cjs": "05510a88f80be5c3f836965f3b07884dcf8f8e97c5ea6c6a74871902c0656712",
+    ".claude/hooks/bkit-guardrails.cjs": "df69c05b61d063f7ea9182d0a322dca0bee9524dbf451bbecf177964dd9830a2",
     ".claude/hooks/bkit-preflight.sh": "3347527f69881e3bf1c81f4be890d8562c077479d9027af9acbe0a0c773680b3",
     ".codex/hooks/bkit-gateguard.cjs": "6d372577c600b88268636a6a037b0fdb7ea934a5421c65d42d03cb53085a904e",
-    ".codex/hooks/bkit-guardrails.cjs": "93e95932e095e78ac6c8f36e6876da97f518d34cd941a098c0f902fd619e3482",
+    ".codex/hooks/bkit-guardrails.cjs": "2f33ae851afe2c0899625dd362412518b00a26a50af2b568bd6bc5f0f15d6d86",
     ".cursor/hooks/bkit-gateguard.cjs": "c9340dc3743ba4e36bd1e612ea8118edd9f82dcf843c054d68ee998069a640d0",
-    ".cursor/hooks/bkit-guardrails.cjs": "8012747b1b204b2f9a9521e0db213d1629de296e8e9b5598b04ad5c4a1525eac",
+    ".cursor/hooks/bkit-guardrails.cjs": "7b863d506d8ceea7303ded64487e8d41d6254ef74dc2eb81a9ecdf860766588f",
     ".cursor/hooks/bkit-preflight.sh": "916b5375555f15a1efde85e51247bf959c4867a0b6ea2ebf5d2452c0fcdcc729",
     ".opencode/plugin/bkit-gateguard.js": "64fbc0d4faa586ff30a75556ed97a14a6ff465bbd3afda6dec05e38c7455c2f4",
     ".bkit/LICENSE.md": "0f5bd484047aa5f52e72294e8bde1df900e4b4a71dba2e82866e766d17db1522",
@@ -260,7 +260,9 @@
     ".cursor/agents/bkit-build-plan-tasks.md": "60e653a12e52dfe51bceb954b9ded6ec8bbc9356fefa2340094cc2bee1ac01c8",
     ".opencode/agents/bkit-build-plan-tasks.md": "2fe641012435eeeac5a2745dabd8ccaa4036d15dd38808ef20c5a85040f929e4",
     ".codex/agents/bkit-build-plan-tasks.toml": "ff15873c6fbd51f29631c1a6319cd16496c0783b01db3757a055a29e71b86e60",
-    ".opencode/plugin/bkit-guardrails.js": "13ea7c08ae4fea858677b84696fd093f3d4d81f9174d8e18d9fbcf81c0af8222"
+    ".opencode/plugin/bkit-guardrails.js": "ee63f5081a89ebb4fcc293a292f5a0c86e8cb460534f868caa8c37180a900b75",
+    ".cursor/cli.json": "4cf91e949ae2750873d1c3543ca55681452981fb6b2f58a1ea09a6e9c63d6bae",
+    ".codex/rules/bkit.rules": "52b4063b4c5d8b07710b437b1592701ad38d082ce7d51be8d95fe2d431a8abdb"
   },
   "claudeAllowDerived": [
     "WebFetch(domain:12factor.net)",
diff --git a/.claude/hooks/bkit-guardrails.cjs b/.claude/hooks/bkit-guardrails.cjs
index e651ea59c..9cb82ecd7 100644
--- a/.claude/hooks/bkit-guardrails.cjs
+++ b/.claude/hooks/bkit-guardrails.cjs
@@ -2933,8 +2933,8 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 /**
  * Declarative tier table shared by runtime `classifyShell` and install-time
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
- * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
- * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * work could be lost), `production` (the one ask), `refuse-once` or `allow`. Only a `lost-work` row
+ * without `backstop: false` generates a permission-file rule. The first row a command matches wins.
  * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
  * then; with nothing at risk both run in a feature worktree and are refused once in the main
  * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
@@ -3027,7 +3027,6 @@ const SHELL_TIER_TABLE = [
     id: "git-stash-drop",
     tier: "lost-work",
     always: true,
-    backstop: false,
     kind: "git-sub",
     sub: "stash",
     arg0: ["drop", "clear"],
diff --git a/.claude/settings.json b/.claude/settings.json
index a6e203eca..bda0ee082 100644
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -239,24 +239,38 @@
       "Bash(pnpm bkit:text:ceiling raise:*)",
       "Bash(bkit manage end:*)",
       "Bash(pnpm bkit manage end:*)",
-      "Bash(rm -rf /*)",
+      "Bash(rm -rf /)",
       "Bash(rm -rf ~)",
-      "Bash(rm -rf ~/*)",
+      "Bash(rm -rf ~/)",
       "Bash(rm -rf $HOME)",
-      "Bash(rm -rf $HOME/*)",
+      "Bash(rm -rf $HOME/)",
       "Bash(rm -rf ${HOME})",
-      "Bash(rm -rf ${HOME}/*)",
-      "Bash(rm -fr /*)",
+      "Bash(rm -rf ${HOME}/)",
+      "Bash(rm -fr /)",
       "Bash(rm -fr ~)",
-      "Bash(rm -fr ~/*)",
+      "Bash(rm -fr ~/)",
       "Bash(rm -fr $HOME)",
-      "Bash(rm -fr $HOME/*)",
+      "Bash(rm -fr $HOME/)",
       "Bash(rm -fr ${HOME})",
-      "Bash(rm -fr ${HOME}/*)",
+      "Bash(rm -fr ${HOME}/)",
       "Bash(chmod -R 777 /:*)",
+      "Bash(git stash drop)",
+      "Bash(git stash drop *)",
+      "Bash(git -* stash drop*)",
+      "Bash(git stash clear)",
+      "Bash(git stash clear *)",
+      "Bash(git -* stash clear*)",
       "Read(./**/*.pem)",
       "Read(./**/*.p12)",
-      "Read(./**/id_rsa)"
+      "Read(./**/id_rsa)",
+      "Bash(rm -rf /*)",
+      "Bash(rm -rf ~/*)",
+      "Bash(rm -rf $HOME/*)",
+      "Bash(rm -rf ${HOME}/*)",
+      "Bash(rm -fr /*)",
+      "Bash(rm -fr ~/*)",
+      "Bash(rm -fr $HOME/*)",
+      "Bash(rm -fr ${HOME}/*)"
     ],
     "defaultMode": "acceptEdits"
   },
diff --git a/.codex/hooks/bkit-guardrails.cjs b/.codex/hooks/bkit-guardrails.cjs
index c3e4b21b2..9d953e169 100644
--- a/.codex/hooks/bkit-guardrails.cjs
+++ b/.codex/hooks/bkit-guardrails.cjs
@@ -2931,8 +2931,8 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 /**
  * Declarative tier table shared by runtime `classifyShell` and install-time
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
- * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
- * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * work could be lost), `production` (the one ask), `refuse-once` or `allow`. Only a `lost-work` row
+ * without `backstop: false` generates a permission-file rule. The first row a command matches wins.
  * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
  * then; with nothing at risk both run in a feature worktree and are refused once in the main
  * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
@@ -3025,7 +3025,6 @@ const SHELL_TIER_TABLE = [
     id: "git-stash-drop",
     tier: "lost-work",
     always: true,
-    backstop: false,
     kind: "git-sub",
     sub: "stash",
     arg0: ["drop", "clear"],
diff --git a/.codex/rules/bkit.rules b/.codex/rules/bkit.rules
new file mode 100644
index 000000000..d1ec1f986
--- /dev/null
+++ b/.codex/rules/bkit.rules
@@ -0,0 +1,100 @@
+# <!-- bkit:managed v6.2.0 — do not edit; run `bkit upgrade` to refresh -->
+# Written by bkit install and upgrade; a hand edit is reported as drift.
+# Each rule forbids a hard-deny command that Codex's prefix rules can state. The guardrails hook
+# refuses the rest, and covers these too.
+
+prefix_rule(
+    pattern = ["git", "push", ["--force", "--force-with-lease", "--force-if-includes", "-f", "-uf", "-vf", "-qf", "-nf", "-df", "-4f", "-6f"]],
+    decision = "forbidden",
+    justification = "NEVER force-push (--force, --force-with-lease, --force-if-includes, -f or a +refspec). Use a normal push.",
+    match = ["git push --force origin HEAD"],
+    not_match = ["git push origin HEAD"],
+)
+
+prefix_rule(
+    pattern = ["git", ["commit", "push", "merge", "rebase", "am"], "--no-verify"],
+    decision = "forbidden",
+    justification = "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
+    match = ["git commit --no-verify --allow-empty -m x"],
+    not_match = ["git commit -m x"],
+)
+
+prefix_rule(
+    pattern = ["git", "commit", "-n"],
+    decision = "forbidden",
+    justification = "NEVER skip git hooks (--no-verify, commit -n, HUSKY=0, core.hooksPath). Fix what the hook reports.",
+    match = ["git commit -n -m x"],
+    not_match = ["git commit -m x"],
+)
+
+prefix_rule(
+    pattern = [["sudo", "doas"]],
+    decision = "forbidden",
+    justification = "NEVER run a command as root (sudo, doas). Ask the user to run the step.",
+    match = ["sudo ls"],
+    not_match = ["ls -la"],
+)
+
+prefix_rule(
+    pattern = [["pnpm", "npm", "bun"], "publish"],
+    decision = "forbidden",
+    justification = "NEVER publish a package from a run. Ask the user to publish it.",
+    match = ["pnpm publish"],
+    not_match = ["pnpm --version"],
+)
+
+prefix_rule(
+    pattern = ["gh", "repo", "delete"],
+    decision = "forbidden",
+    justification = "NEVER delete a repository from a run.",
+    match = ["gh repo delete o/r"],
+    not_match = ["gh --version"],
+)
+
+prefix_rule(
+    pattern = ["pnpm", "bkit:text:ceiling", "raise"],
+    decision = "forbidden",
+    justification = "NEVER raise the text ceiling. Cut words instead.",
+    match = ["pnpm bkit:text:ceiling raise"],
+    not_match = ["pnpm --version"],
+)
+
+prefix_rule(
+    pattern = ["bkit", "manage", "end"],
+    decision = "forbidden",
+    justification = "NEVER end a manage run from the shell. The owner ends it.",
+    match = ["bkit manage end"],
+    not_match = ["bkit --version"],
+)
+
+prefix_rule(
+    pattern = ["pnpm", "bkit", "manage", "end"],
+    decision = "forbidden",
+    justification = "NEVER end a manage run from the shell. The owner ends it.",
+    match = ["pnpm bkit manage end"],
+    not_match = ["pnpm --version"],
+)
+
+prefix_rule(
+    pattern = ["rm", ["-rf", "-fr"], ["/", "~", "~/", "$HOME", "$HOME/", "${HOME}", "${HOME}/", "/*", "~/*", "$HOME/*", "${HOME}/*"]],
+    decision = "forbidden",
+    justification = "NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.",
+    match = ["rm -rf /"],
+    not_match = ["rm -rf /tmp/x"],
+)
+
+prefix_rule(
+    pattern = ["chmod", "-R", "777", "/"],
+    decision = "forbidden",
+    justification = "NEVER make the filesystem root world-writable.",
+    match = ["chmod -R 777 /"],
+    not_match = ["chmod -R 777 /tmp/x"],
+)
+
+prefix_rule(
+    pattern = ["git", "stash", ["drop", "clear"]],
+    decision = "forbidden",
+    justification = "NEVER run git stash drop. Work it removes is not recoverable.",
+    match = ["git stash drop"],
+    not_match = ["git status"],
+)
diff --git a/.cursor/cli.json b/.cursor/cli.json
index f8e090e47..2b98bb6cd 100644
--- a/.cursor/cli.json
+++ b/.cursor/cli.json
@@ -4,6 +4,68 @@
       "Mcp(github:*)",
       "Mcp(serena:*)"
     ],
-    "deny": []
+    "deny": [
+      "Shell(git push --force)",
+      "Shell(git push --force-with-lease)",
+      "Shell(git push --force-if-includes)",
+      "Shell(git push -f)",
+      "Shell(git push -uf)",
+      "Shell(git push -vf)",
+      "Shell(git push -qf)",
+      "Shell(git push -nf)",
+      "Shell(git push -df)",
+      "Shell(git push -4f)",
+      "Shell(git push -6f)",
+      "Shell(git:push* --force*)",
+      "Shell(git:push* --force-with-lease*)",
+      "Shell(git:push* --force-if-includes*)",
+      "Shell(git:push* -f*)",
+      "Shell(git:push* -uf*)",
+      "Shell(git:push* -vf*)",
+      "Shell(git:push* -qf*)",
+      "Shell(git:push* -nf*)",
+      "Shell(git:push* -df*)",
+      "Shell(git:push* -4f*)",
+      "Shell(git:push* -6f*)",
+      "Shell(git:push* +*)",
+      "Shell(git commit --no-verify)",
+      "Shell(git:commit* --no-verify*)",
+      "Shell(git push --no-verify)",
+      "Shell(git:push* --no-verify*)",
+      "Shell(git merge --no-verify)",
+      "Shell(git:merge* --no-verify*)",
+      "Shell(git rebase --no-verify)",
+      "Shell(git:rebase* --no-verify*)",
+      "Shell(git am --no-verify)",
+      "Shell(git:am* --no-verify*)",
+      "Shell(git commit -n)",
+      "Shell(git:commit* -n*)",
+      "Shell(sudo)",
+      "Shell(doas)",
+      "Shell(pnpm publish)",
+      "Shell(npm publish)",
+      "Shell(bun publish)",
+      "Shell(gh repo delete)",
+      "Shell(pnpm bkit:text:ceiling raise)",
+      "Shell(bkit manage end)",
+      "Shell(pnpm bkit manage end)",
+      "Shell(rm -rf /)",
+      "Shell(rm -rf ~)",
+      "Shell(rm -rf ~/)",
+      "Shell(rm -rf $HOME)",
+      "Shell(rm -rf $HOME/)",
+      "Shell(rm -rf $\\{HOME\\})",
+      "Shell(rm -rf $\\{HOME\\}/)",
+      "Shell(rm -fr /)",
+      "Shell(rm -fr ~)",
+      "Shell(rm -fr ~/)",
+      "Shell(rm -fr $HOME)",
+      "Shell(rm -fr $HOME/)",
+      "Shell(rm -fr $\\{HOME\\})",
+      "Shell(rm -fr $\\{HOME\\}/)",
+      "Shell(chmod -R 777 /)",
+      "Shell(git stash drop)",
+      "Shell(git stash clear)"
+    ]
   }
 }
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index e1edffc7e..169fb3c21 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -2921,8 +2921,8 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 /**
  * Declarative tier table shared by runtime `classifyShell` and install-time
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
- * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
- * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * work could be lost), `production` (the one ask), `refuse-once` or `allow`. Only a `lost-work` row
+ * without `backstop: false` generates a permission-file rule. The first row a command matches wins.
  * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
  * then; with nothing at risk both run in a feature worktree and are refused once in the main
  * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
@@ -3015,7 +3015,6 @@ const SHELL_TIER_TABLE = [
     id: "git-stash-drop",
     tier: "lost-work",
     always: true,
-    backstop: false,
     kind: "git-sub",
     sub: "stash",
     arg0: ["drop", "clear"],
diff --git a/.opencode/opencode.json b/.opencode/opencode.json
index 06d7944c8..70116e87e 100644
--- a/.opencode/opencode.json
+++ b/.opencode/opencode.json
@@ -74,19 +74,35 @@
       "pnpm bkit:text:ceiling raise*": "deny",
       "bkit manage end*": "deny",
       "pnpm bkit manage end*": "deny",
-      "rm -rf /*": "deny",
+      "rm -rf /": "deny",
       "rm -rf ~": "deny",
-      "rm -rf ~/*": "deny",
+      "rm -rf ~/": "deny",
       "rm -rf $HOME": "deny",
-      "rm -rf $HOME/*": "deny",
+      "rm -rf $HOME/": "deny",
       "rm -rf ${HOME}": "deny",
+      "rm -rf ${HOME}/": "deny",
+      "rm -fr /": "deny",
+      "rm -fr ~": "deny",
+      "rm -fr ~/": "deny",
+      "rm -fr $HOME": "deny",
+      "rm -fr $HOME/": "deny",
+      "rm -fr ${HOME}": "deny",
+      "rm -fr ${HOME}/": "deny",
+      "chmod -R 777 /": "deny",
+      "chmod -R 777 / *": "deny",
+      "git stash drop": "deny",
+      "git stash drop *": "deny",
+      "git -* stash drop*": "deny",
+      "git stash clear": "deny",
+      "git stash clear *": "deny",
+      "git -* stash clear*": "deny",
+      "rm -rf /*": "deny",
+      "rm -rf ~/*": "deny",
+      "rm -rf $HOME/*": "deny",
       "rm -rf ${HOME}/*": "deny",
       "rm -fr /*": "deny",
-      "rm -fr ~": "deny",
       "rm -fr ~/*": "deny",
-      "rm -fr $HOME": "deny",
       "rm -fr $HOME/*": "deny",
-      "rm -fr ${HOME}": "deny",
       "rm -fr ${HOME}/*": "deny",
       "chmod -R 777 /*": "deny"
     },
diff --git a/.opencode/plugin/bkit-guardrails.js b/.opencode/plugin/bkit-guardrails.js
index 0efde26a6..a9131f48a 100644
--- a/.opencode/plugin/bkit-guardrails.js
+++ b/.opencode/plugin/bkit-guardrails.js
@@ -2403,8 +2403,8 @@ const WHOLE_TREE_PATH = /^(?:\.\.?\/?|:\/\.?)$/;
 /**
  * Declarative tier table shared by runtime `classifyShell` and install-time
  * `.bkit/core/engine/install/shell-permissions.ts`. `tier` is `lost-work` (hard-denied while
- * work could be lost), `production` (the one ask), `refuse-once` or `allow`. A row with
- * `backstop: false` generates no permission-file rule. The first row a command matches wins.
+ * work could be lost), `production` (the one ask), `refuse-once` or `allow`. Only a `lost-work` row
+ * without `backstop: false` generates a permission-file rule. The first row a command matches wins.
  * A `lost-work` row is hard-denied while its work is at risk, a `cleanup` row is refused once
  * then; with nothing at risk both run in a feature worktree and are refused once in the main
  * checkout. `always` keeps a `lost-work` row at risk. `onlyIn` limits a row to one location.
@@ -2497,7 +2497,6 @@ const SHELL_TIER_TABLE = [
     id: "git-stash-drop",
     tier: "lost-work",
     always: true,
-    backstop: false,
     kind: "git-sub",
     sub: "stash",
     arg0: ["drop", "clear"],
diff --git a/DETAILS.md b/DETAILS.md
index 729d6ad04..b31c37090 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -348,7 +348,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>454 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>483 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -357,8 +357,8 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
   n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|457| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|248| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|201| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|161| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|96| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
diff --git a/dist/commands/install/upgrade.js b/dist/commands/install/upgrade.js
index f92826d7d..485954993 100644
--- a/dist/commands/install/upgrade.js
+++ b/dist/commands/install/upgrade.js
@@ -39,6 +39,7 @@ import { detectInstalledModules } from "./check.js";
 import { remapTemplateDest } from "../../install/template-copies.js";
 import { syncAreaMap, syncProjectDocs } from "../../install/project-docs.js";
 import { CLAUDE_CLOUD_RELPATH, CODEX_CLOUD_RELPATH, CURSOR_CLOUD_RELPATH, writeClaudeCloudDoc, writeCodexCloudDoc, writeCursorCloudDoc, writeCursorCliPermissionsArtifact, resolveClaudeDerivedAllows, } from "../../install/cloud-env.js";
+import { writeCodexRulesArtifact } from "../../install/shell-permissions.js";
 import { detectEmbeddedGuideTemplateChanged, formatTrackerAdoptionOffer, syncTemplateCopies, formatTemplateChanges, warnMissingLintStagedConfig, } from "../../install/template-copies.js";
 import { formatPayloadLinkChanges, syncPayloadLinks } from "../../install/payload-links.js";
 import { renderOpencodeJson, reconcileOpencodeJson } from "../../install/modules/opencode.js";
@@ -729,6 +730,13 @@ export async function runUpgradeCommand(upgradeFlags) {
                 console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${art.path}`);
             }
         }
+        if (renderModules.has("codex")) {
+            const art = writeCodexRulesArtifact(cwd, upgradeFlags.dryRun);
+            if (art.wrote) {
+                artifactWrites.push(art.path);
+                console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: ${art.path}`);
+            }
+        }
         if (renderModules.has("claude") && fs.existsSync(path.join(cwd, ".claude", "settings.json"))) {
             const enrichWs = { writes: [] };
             upgradeClaudeAllowDerived = enrichClaudeSettingsAllows(".claude/settings.json", cwd, upgradeFlags.dryRun, enrichWs);
diff --git a/dist/install/cloud-env.js b/dist/install/cloud-env.js
index 7c2d06c97..4b6a36045 100644
--- a/dist/install/cloud-env.js
+++ b/dist/install/cloud-env.js
@@ -19,6 +19,7 @@ import { getSharedRoot } from "../shared/package-roots.js";
 import { applyTokens } from "./placeholders.js";
 import { BKIT_EGRESS_SOURCES, MULTI_TENANT_APEXES } from "../shared/egress.js";
 import { sha256 } from "./version-file.js";
+import { buildCursorShellDeny } from "./shell-permissions.js";
 // Consumer-relative paths of the generated docs. Shared so the upgrade template walk
 // (commands/install/install.ts) can exclude them — they are generated OUTPUT files, never
 // templates to reconcile. One per cloud host (Claude Code on the web / Cursor
@@ -554,14 +555,15 @@ export function resolveClaudeDerivedAllows(cwd) {
 export const CURSOR_CLI_PERMISSIONS_RELPATH = path.join(".cursor", "cli.json");
 /**
  * Write `.cursor/cli.json` — the project-level Cursor CLI / cloud-agent permissions —
- * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry. bkit-owned and
- * regenerated whole, like `.bkit/allowlist.json`: hand edits do not survive, the
- * `mcp-servers` block is the source. Call only when the cursor module is installed.
+ * with one `Mcp(<server>:*)` allow per {@link extractMcpServers} entry and the `Shell(...)`
+ * deny list from {@link buildCursorShellDeny}. bkit-owned and regenerated whole, like
+ * `.bkit/allowlist.json`: hand edits do not survive, the `mcp-servers` block and the
+ * hard-deny table are the sources. Call only when the cursor module is installed.
  */
 export function writeCursorCliPermissionsArtifact(cwd, dryRun) {
     const allow = extractMcpServers(cwd).map((s) => `Mcp(${s}:*)`);
     const rel = CURSOR_CLI_PERMISSIONS_RELPATH;
-    const doc = { permissions: { allow, deny: [] } };
+    const doc = { permissions: { allow, deny: buildCursorShellDeny() } };
     return { path: rel, wrote: writeGeneratedJson(cwd, rel, doc, dryRun) };
 }
 /**
diff --git a/dist/install/manifest.js b/dist/install/manifest.js
index b5b9cf470..32ac6f1ee 100644
--- a/dist/install/manifest.js
+++ b/dist/install/manifest.js
@@ -421,6 +421,9 @@ export const CODEX_MANIFEST = [
         format: "markered-text",
         module: "codex",
     },
+    // bkit.rules — the hard-deny table as Codex prefix rules (`buildCodexRules`), written whole
+    // like `.cursor/cli.json`; Codex loads it once the project `.codex/` layer is trusted.
+    { path: ".codex/rules/bkit.rules", format: "byte-equal-text", module: "codex", generated: true },
     // bkit-rules.cjs — Tier-2 markered-text. Delivers the rules-read advisory once per
     // session as `additionalContext` on the first tool call (Codex has no session-start
     // event). Registered on two single-value matchers, `apply_patch` and `Bash`.
diff --git a/dist/install/modules/codex.js b/dist/install/modules/codex.js
index b0c14f174..0e07af790 100644
--- a/dist/install/modules/codex.js
+++ b/dist/install/modules/codex.js
@@ -9,6 +9,7 @@ import { DEFAULT_ISSUE_TRACKER } from "../manifest.js";
 import { substituteWorkflow } from "../../render/trackers.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { writeCodexCloudDoc } from "../cloud-env.js";
+import { writeCodexRulesArtifact } from "../shell-permissions.js";
 import { BKIT_PREFIX, installFile, listMdFiles, removeOrphans, trackMirrorWrite } from "./core.js";
 /**
  * Status of the Codex private-key shell-read deny. Set from the recorded real-host result
@@ -192,6 +193,15 @@ export function runCodexModule(ctx) {
                 console.log(`${logPrefix} ${tag}codex: ${railDst}`);
         }
     }
+    // --- .codex/rules/bkit.rules — whole file rendered from the hard-deny table; Codex refuses
+    // these commands itself, with the guardrails hook above gone or crashed ---
+    {
+        const art = writeCodexRulesArtifact(process.cwd(), dryRun);
+        if (art.wrote) {
+            ws.writes.push({ path: art.path, action: "write" });
+            console.log(`${logPrefix} ${tag}codex: ${art.path}`);
+        }
+    }
     // Generated copy-paste-ready Codex Cloud setup doc — `.codex/bkit-cloud.md`. Twin of
     // `.claude/bkit-cloud.md` (runClaudeModule): UNTRACKED + gitignored, inlines REAL secret
     // values resolved from `.envrc`, never enters ws.writes / canonicalHashes / `bkit check`
diff --git a/dist/install/modules/index.js b/dist/install/modules/index.js
index 6b3147aab..7fc087cca 100644
--- a/dist/install/modules/index.js
+++ b/dist/install/modules/index.js
@@ -112,10 +112,10 @@ export function listRenderedOutputs(cwd) {
 }
 /**
  * Every file bkit writes into `cwd` that carries the managed-version marker: the core
- * payload (listCoreTemplateFiles), the non-JSON non-generated manifest entries of every
- * module, and the rendered mirrors present on disk (agents, commands, the codex workflow
- * skills). JSON files carry none. Paths only; whether each exists is the caller's to
- * check.
+ * payload (listCoreTemplateFiles), the non-JSON manifest entries of every module, and the
+ * rendered mirrors present on disk (agents, commands, the codex workflow skills). JSON
+ * files, including the generated `.json` entries, carry none. Paths only; whether each
+ * exists is the caller's to check.
  */
 export function listStampedFiles(cwd) {
     const byPath = new Map();
@@ -129,7 +129,7 @@ export function listStampedFiles(cwd) {
     for (const { dst, scope } of listSharedTemplateFiles(getSharedRoot()))
         add(dst, scope);
     for (const entry of getInstallManifest()) {
-        if (entry.format === "json" || entry.generated)
+        if (entry.format === "json" || (entry.generated && entry.path.endsWith(".json")))
             continue;
         if (entry.path === path.join(".bkit", "version"))
             continue;
diff --git a/dist/install/shell-permissions.js b/dist/install/shell-permissions.js
index 0a5917748..d91ab06d3 100644
--- a/dist/install/shell-permissions.js
+++ b/dist/install/shell-permissions.js
@@ -1,10 +1,14 @@
-// install/shell-permissions.ts — generate the Claude Code `Bash(...)` `permissions.deny` array
-// and the OpenCode `permission.bash` deny globs from the hard-deny table (`SHELL_DENY_TABLE` in
-// `guardrails-deny.js`), and verify parity against `classifyShell`. No ask rule is generated.
+// install/shell-permissions.ts — generate each host's own shell deny list from the hard-deny table
+// (`SHELL_DENY_TABLE` in `guardrails-deny.js`) and the tier rows that carry a permission-file rule:
+// Claude Code `Bash(...)` `permissions.deny`, OpenCode `permission.bash` deny globs, Codex
+// `.codex/rules/bkit.rules` and Cursor `permissions.deny` `Shell(...)`. Verify parity against
+// `classifyShell`. No ask rule is generated.
 import * as fs from "node:fs";
 import * as path from "node:path";
 import * as vm from "node:vm";
 import { getHooksRoot, getSharedRoot } from "../shared/package-roots.js";
+import { readInstallingVersion } from "../shared/package-json.js";
+import { managedVersionMarker } from "./version-file.js";
 let cachedRuntime = null;
 function loadHookRuntime() {
     if (cachedRuntime)
@@ -16,7 +20,7 @@ function loadHookRuntime() {
         "guardrails-deny.js",
         "guardrails-tiers.js",
     ].map((file) => fs.readFileSync(path.join(hooksDir, file), "utf-8"));
-    const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, classifyShell, hookContext });`;
+    const script = `${parts.join("\n")}\n({ denyTable: SHELL_DENY_TABLE, tierTable: SHELL_TIER_TABLE, classifyShell, hookContext });`;
     const context = vm.createContext({
         path,
         Buffer,
@@ -35,13 +39,51 @@ function loadHookRuntime() {
     cachedRuntime = vm.runInContext(script, context);
     return cachedRuntime;
 }
+/**
+ * The roots a glob-matching host rule can state as one literal word. The hook's `/*` forms are not here: a
+ * glob `*` matches any text, so a rule written with it would also refuse `rm -rf /tmp/x`. Codex matches
+ * literal tokens, so its rule adds the `/*` forms back.
+ */
+function rmRootLiterals(rule) {
+    const roots = new Set();
+    for (const glob of rule.rootGlobs) {
+        if (!glob.endsWith("*")) {
+            roots.add(glob);
+            continue;
+        }
+        const dir = glob.slice(0, -1);
+        roots.add(dir);
+        if (dir.length > 1)
+            roots.add(dir.slice(0, -1));
+    }
+    return [...roots];
+}
+const isBackstopTierRow = (row) => row.tier === "lost-work" && row.backstop !== false;
+/** The tier rows that carry a permission-file rule: a `lost-work` `git-sub` row without `backstop: false`. */
+function backstopTierRows() {
+    const rows = loadHookRuntime().tierTable.filter(isBackstopTierRow);
+    for (const row of rows) {
+        if (row.kind !== "git-sub" || !row.sub || !row.arg0 || row.flags !== undefined) {
+            throw new Error(`shell tier row ${row.id}: only a git-sub row with arg0 and no flags renders as a permission-file rule`);
+        }
+    }
+    return rows;
+}
 const wrapClaudeBash = (pattern) => `Bash(${pattern})`;
+/** The `git <sub> <arg0>` spellings of a tier row, with the global-option form. */
+function gitSubGlobs(row) {
+    return (row.arg0 ?? []).flatMap((arg) => [
+        `git ${row.sub} ${arg}`,
+        `git ${row.sub} ${arg} *`,
+        `git -* ${row.sub} ${arg}*`,
+    ]);
+}
 function claudePatternsForDenyRule(rule) {
     if (rule.kind === "rm-root") {
         const out = [];
         for (const flags of rule.flagClusters) {
-            for (const rootGlob of rule.rootGlobs) {
-                out.push(wrapClaudeBash(`${rule.program} ${flags} ${rootGlob}`));
+            for (const root of rmRootLiterals(rule)) {
+                out.push(wrapClaudeBash(`${rule.program} ${flags} ${root}`));
             }
         }
         return out;
@@ -107,10 +149,19 @@ function claudePatternsForDenyRule(rule) {
     }
     return out;
 }
+function claudeRowEntries() {
+    const { denyTable } = loadHookRuntime();
+    return [
+        ...denyTable.map((rule) => ({ id: rule.id, entries: claudePatternsForDenyRule(rule) })),
+        ...backstopTierRows().map((row) => ({
+            id: row.id,
+            entries: gitSubGlobs(row).map(wrapClaudeBash),
+        })),
+    ];
+}
 /** Generate the Claude Code `Bash(...)` `permissions.deny` list from the hard-deny table. */
 export function buildClaudeShellPermissions() {
-    const { denyTable } = loadHookRuntime();
-    return { deny: denyTable.flatMap((rule) => claudePatternsForDenyRule(rule)) };
+    return { deny: claudeRowEntries().flatMap((row) => row.entries) };
 }
 function appendOpencodeDenyEntries(out, rule) {
     if (rule.kind === "git-no-verify") {
@@ -142,13 +193,15 @@ function appendOpencodeDenyEntries(out, rule) {
         return;
     }
     if (rule.kind === "chmod-root") {
-        out[`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}*`] = "deny";
+        const head = `${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}`;
+        out[head] = "deny";
+        out[`${head} *`] = "deny";
         return;
     }
     if (rule.kind === "rm-root") {
         for (const flags of rule.flagClusters) {
-            for (const rootGlob of rule.rootGlobs) {
-                out[`${rule.program} ${flags} ${rootGlob}`] = "deny";
+            for (const root of rmRootLiterals(rule)) {
+                out[`${rule.program} ${flags} ${root}`] = "deny";
             }
         }
         return;
@@ -187,13 +240,24 @@ const OPENCODE_BASE_BASH_KEYS = new Set(["*"]);
  * the caller's base keys (when supplied), then the hard-deny globs.
  */
 export function buildOpencodeShellPermissions(base) {
-    const { denyTable } = loadHookRuntime();
     const out = base ? { ...base } : {};
-    for (const rule of denyTable) {
-        appendOpencodeDenyEntries(out, rule);
+    for (const row of opencodeRowEntries()) {
+        for (const glob of row.entries)
+            out[glob] = "deny";
     }
     return out;
 }
+function opencodeRowEntries() {
+    const { denyTable } = loadHookRuntime();
+    return [
+        ...denyTable.map((rule) => {
+            const entries = {};
+            appendOpencodeDenyEntries(entries, rule);
+            return { id: rule.id, entries: Object.keys(entries) };
+        }),
+        ...backstopTierRows().map((row) => ({ id: row.id, entries: gitSubGlobs(row) })),
+    ];
+}
 /**
  * Render `.claude/settings.json` by combining the non-Bash entries from `.bkit/shared/.claude/settings.json`
  * (or `raw` when supplied) with the hook-generated `Bash(...)` `deny` array. It writes no `ask` array.
@@ -243,9 +307,6 @@ function sampleCommandForGlob(rawGlob) {
         return "cli.js tests jump";
     if (g === "*cli.ts tests jump*")
         return "cli.ts tests jump";
-    if (/^(?:rm -(?:rf|fr)|chmod -R 777) \/\*$/.test(g)) {
-        return g.slice(0, -1);
-    }
     g = g.replace(/^git -\* /, "git -q ");
     g = g.replace(/\b(push|reset|stash|clean|checkout|restore|rebase)\*/g, "$1");
     g = g.replace(/\*--hard\*/g, "--hard");
@@ -268,35 +329,57 @@ function sampleCommandForGlob(rawGlob) {
 }
 /**
  * `expect` is the hook verdict with refuse-once and production counted as `allow`, because they get no
- * permission-file row; `surface` is the permission-file verdict when it differs (lost-work rows get no backstop).
+ * permission-file row; `surface` is the permission-file verdict on every host when it differs (the `/*` root
+ * forms and lost-work rows get no rule); `hostSurface` overrides it for a host whose syntax states the row
+ * differently (Codex matches `/*` as a literal token, and cannot state some flag positions).
  */
 const CANONICAL_REPRESENTATIVES = [
     { cmd: "rm -rf /", expect: "deny" },
+    { cmd: "rm -rf /*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
+    { cmd: "rm -rf /tmp/x", expect: "allow" },
     { cmd: "rm -rf ~", expect: "deny" },
     { cmd: "rm -rf ~/", expect: "deny" },
-    { cmd: "rm -rf ~/*", expect: "deny" },
+    { cmd: "rm -rf ~/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
+    { cmd: "rm -rf ~/x", expect: "allow" },
     { cmd: "rm -rf $HOME", expect: "deny" },
-    { cmd: "rm -rf $HOME/*", expect: "deny" },
+    { cmd: "rm -rf $HOME/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
     { cmd: "rm -rf ${HOME}", expect: "deny" },
-    { cmd: "rm -rf ${HOME}/*", expect: "deny" },
+    { cmd: "rm -rf ${HOME}/*", expect: "deny", surface: "allow", hostSurface: { codex: "deny" } },
     { cmd: "rm -rf $HOME_CACHE", expect: "allow" },
     { cmd: "rm -rf ${HOME}_tmp", expect: "allow" },
     { cmd: "rm -rf ~backup", expect: "allow" },
     { cmd: "rm -fr /", expect: "deny" },
     { cmd: "rm -fr ~", expect: "deny" },
     { cmd: "chmod -R 777 /", expect: "deny" },
+    { cmd: "chmod -R 777 /tmp/x", expect: "allow" },
     { cmd: "git push --force origin main", expect: "deny" },
     { cmd: "git push -f origin main", expect: "deny" },
-    { cmd: "git push origin dev --force", expect: "deny" },
+    { cmd: "git push origin dev --force", expect: "deny", hostSurface: { codex: "allow" } },
     { cmd: "git push -uf origin dev", expect: "deny" },
-    { cmd: "git push -fu origin feat --force-with-lease", expect: "deny" },
-    { cmd: "git push origin +dev", expect: "deny" },
-    { cmd: "git -C ../x push --force", expect: "deny" },
+    {
+        cmd: "git push -fu origin feat --force-with-lease",
+        expect: "deny",
+        hostSurface: { codex: "allow" },
+    },
+    { cmd: "git push origin +dev", expect: "deny", hostSurface: { codex: "allow" } },
+    {
+        cmd: "git -C ../x push --force",
+        expect: "deny",
+        hostSurface: { codex: "allow", cursor: "allow" },
+    },
     { cmd: "git push --force --no-verify", expect: "deny" },
     { cmd: "git push --force-with-lease", expect: "deny" },
     { cmd: "git push --force-with-lease origin feat", expect: "deny" },
-    { cmd: "git push origin feat --force-with-lease", expect: "deny" },
-    { cmd: "git -C ../x push --force-with-lease origin dev", expect: "deny" },
+    {
+        cmd: "git push origin feat --force-with-lease",
+        expect: "deny",
+        hostSurface: { codex: "allow" },
+    },
+    {
+        cmd: "git -C ../x push --force-with-lease origin dev",
+        expect: "deny",
+        hostSurface: { codex: "allow", cursor: "allow" },
+    },
     { cmd: "git push --force-with-lease --no-verify", expect: "deny" },
     { cmd: "git push --force-if-includes origin feat", expect: "deny" },
     { cmd: "sudo rm x", expect: "deny" },
@@ -321,7 +404,9 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "git clean", expect: "allow" },
     { cmd: "git restore src/app.ts", expect: "allow" },
     { cmd: "git stash list", expect: "allow" },
-    { cmd: "git stash drop", expect: "deny", surface: "allow" },
+    { cmd: "git stash drop", expect: "deny" },
+    { cmd: "git stash clear", expect: "deny" },
+    { cmd: "git -C . stash drop", expect: "deny", hostSurface: { codex: "allow", cursor: "allow" } },
     { cmd: "git rebase -i HEAD~3", expect: "allow" },
     { cmd: "git rebase main", expect: "allow" },
     { cmd: "git filter-branch --tree-filter x", expect: "allow" },
@@ -330,17 +415,410 @@ const CANONICAL_REPRESENTATIVES = [
     { cmd: "git commit -m x", expect: "allow" },
     { cmd: "git status", expect: "allow" },
 ];
+/** Parse the `prefix_rule(key = value, ...)` calls of a Codex rules file (strings and lists only). */
+function parseCodexRules(text) {
+    let i = 0;
+    const skip = () => {
+        for (;;) {
+            while (i < text.length && /\s/.test(text[i]))
+                i++;
+            if (text[i] !== "#")
+                return;
+            while (i < text.length && text[i] !== "\n")
+                i++;
+        }
+    };
+    const fail = () => {
+        throw new Error(`unexpected "${text.slice(i, i + 20)}" in Codex rules`);
+    };
+    const readString = () => {
+        i++;
+        let out = "";
+        while (i < text.length && text[i] !== '"') {
+            if (text[i] === "\\")
+                i++;
+            out += text[i];
+            i++;
+        }
+        if (i >= text.length)
+            throw new Error("unterminated string in Codex rules");
+        i++;
+        return out;
+    };
+    const readValue = () => {
+        skip();
+        if (text[i] === '"')
+            return readString();
+        if (text[i] !== "[")
+            return fail();
+        i++;
+        const items = [];
+        for (;;) {
+            skip();
+            if (text[i] === "]") {
+                i++;
+                return items;
+            }
+            if (i >= text.length)
+                return fail();
+            items.push(readValue());
+            skip();
+            if (text[i] === ",")
+                i++;
+        }
+    };
+    const rules = [];
+    for (;;) {
+        skip();
+        if (i >= text.length)
+            return rules;
+        const head = /^prefix_rule\s*\(/.exec(text.slice(i));
+        if (!head)
+            return fail();
+        i += head[0].length;
+        const fields = {};
+        for (;;) {
+            skip();
+            if (text[i] === ")") {
+                i++;
+                break;
+            }
+            const key = /^([a-z_]+)\s*=/.exec(text.slice(i));
+            if (!key)
+                return fail();
+            i += key[0].length;
+            fields[key[1]] = readValue();
+            skip();
+            if (text[i] === ",")
+                i++;
+        }
+        rules.push(fields);
+    }
+}
+/** The git subcommands besides `commit` whose `--no-verify` the Codex rules refuse. */
+const CODEX_NO_VERIFY_SUBS = ["push", "merge", "rebase", "am"];
+/** The force flags of a `git` row in first-position spelling: long flags, `-f` and the `-<letter>f` clusters. */
+function gitFlagSpellings(rule) {
+    return [
+        ...rule.longFlags,
+        ...rule.shortFlags.flatMap((sf) => [
+            `-${sf}`,
+            ...rule.clusterPrefixes.map((pfx) => `-${pfx}${sf}`),
+        ]),
+    ];
+}
+function codexSpecsForDenyRule(rule) {
+    const spec = (pattern, match, notMatch) => ({
+        pattern,
+        justification: rule.fix,
+        match: [match],
+        notMatch: [notMatch],
+    });
+    switch (rule.kind) {
+        case "git":
+            return [
+                spec(["git", rule.sub, gitFlagSpellings(rule)], `git ${rule.sub} ${rule.longFlags[0]} origin HEAD`, `git ${rule.sub} origin HEAD`),
+            ];
+        case "git-no-verify":
+            return [
+                spec(["git", [rule.commitSub, ...CODEX_NO_VERIFY_SUBS], rule.longFlag], `git ${rule.commitSub} ${rule.longFlag} --allow-empty -m x`, `git ${rule.commitSub} -m x`),
+                spec(["git", rule.commitSub, `-${rule.commitShortFlag}`], `git ${rule.commitSub} -${rule.commitShortFlag} -m x`, `git ${rule.commitSub} -m x`),
+            ];
+        case "priv":
+            return [spec([rule.programs], `${rule.programs[0]} ls`, "ls -la")];
+        case "program-ops":
+            return [
+                spec([rule.programs, rule.operand], `${rule.programs[0]} ${rule.operand}`, `${rule.programs[0]} --version`),
+            ];
+        case "gh-ops":
+            return rule.subcommands.map((sub) => spec([rule.program, ...sub.split(" ")], `${rule.program} ${sub} o/r`, `${rule.program} --version`));
+        case "words":
+            return rule.commands.map((cmd) => spec(cmd.split(" "), cmd, `${cmd.split(" ")[0]} --version`));
+        case "rm-root":
+            return [
+                spec([
+                    rule.program,
+                    rule.flagClusters,
+                    [...new Set([...rmRootLiterals(rule), ...rule.rootGlobs])],
+                ], `${rule.program} ${rule.flagClusters[0]} ${rule.rootGlobs[0].replace(/\*$/, "")}`, `${rule.program} ${rule.flagClusters[0]} /tmp/x`),
+            ];
+        case "chmod-root": {
+            const head = `${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode}`;
+            return [
+                spec([rule.program, `-${rule.shortFlags[0]}`, rule.sampleMode, rule.rootPath], `${head} ${rule.rootPath}`, `${head} /tmp/x`),
+            ];
+        }
+    }
+}
+function codexSpecsForTierRow(row) {
+    const args = row.arg0 ?? [];
+    return [
+        {
+            pattern: ["git", row.sub ?? "", args.length === 1 ? args[0] : args],
+            justification: `NEVER run ${row.what}. Work it removes is not recoverable.`,
+            match: [`git ${row.sub} ${args[0]}`],
+            notMatch: ["git status"],
+        },
+    ];
+}
+const codexRulesHeader = () => [
+    managedVersionMarker(readInstallingVersion(), "hash"),
+    "# Written by bkit install and upgrade; a hand edit is reported as drift.",
+    "# Each rule forbids a hard-deny command that Codex's prefix rules can state. The guardrails hook",
+    "# refuses the rest, and covers these too.",
+].join("\n");
+const starlarkLiteral = (value) => Array.isArray(value) ? `[${value.map(starlarkLiteral).join(", ")}]` : JSON.stringify(value);
+function codexRowSpecs() {
+    const { denyTable } = loadHookRuntime();
+    return [
+        ...denyTable.map((rule) => ({ id: rule.id, specs: codexSpecsForDenyRule(rule) })),
+        ...backstopTierRows().map((row) => ({ id: row.id, specs: codexSpecsForTierRow(row) })),
+    ];
+}
+/** The text of `.codex/rules/bkit.rules`: one `forbidden` `prefix_rule` per rendered row. */
+export function buildCodexRules() {
+    return renderCodexRules(codexRowSpecs().flatMap((row) => row.specs));
+}
+function renderCodexRules(specs) {
+    const rules = specs.map((s) => [
+        "prefix_rule(",
+        `    pattern = ${starlarkLiteral(s.pattern)},`,
+        '    decision = "forbidden",',
+        `    justification = ${starlarkLiteral(s.justification)},`,
+        `    match = ${starlarkLiteral(s.match)},`,
+        `    not_match = ${starlarkLiteral(s.notMatch)},`,
+        ")",
+    ].join("\n"));
+    return `${codexRulesHeader()}\n\n${rules.join("\n\n")}\n`;
+}
+/** Repo-relative path of the Codex rules file bkit writes. */
+export const CODEX_RULES_RELPATH = ".codex/rules/bkit.rules";
+/**
+ * Write `.codex/rules/bkit.rules` whole from {@link buildCodexRules}. `wrote` is whether the
+ * on-disk bytes differ from the rendered text; under `dryRun` nothing is written.
+ */
+export function writeCodexRulesArtifact(cwd, dryRun) {
+    const abs = path.join(cwd, CODEX_RULES_RELPATH);
+    const body = buildCodexRules();
+    const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+    if (prev === body)
+        return { path: CODEX_RULES_RELPATH, wrote: false };
+    if (!dryRun) {
+        fs.mkdirSync(path.dirname(abs), { recursive: true });
+        fs.writeFileSync(abs, body, "utf-8");
+    }
+    return { path: CODEX_RULES_RELPATH, wrote: true };
+}
+/** `deny` when a `forbidden` rule's pattern is a prefix of the command's whitespace-split tokens. */
+export function evaluateCodexShellVerdict(rulesText, cmd) {
+    const tokens = cmd.split(/\s+/).filter(Boolean);
+    const denied = parseCodexRules(rulesText).some((rule) => {
+        const pattern = rule.pattern;
+        if (!Array.isArray(pattern) || pattern.length === 0 || pattern.length > tokens.length) {
+            return false;
+        }
+        if (rule.decision !== "forbidden")
+            return false;
+        return pattern.every((position, idx) => Array.isArray(position) ? position.includes(tokens[idx]) : position === tokens[idx]);
+    });
+    return denied ? "deny" : "allow";
+}
+/** Every command a Codex pattern states: one spelling per alternative at each position. */
+function codexPatternSamples(pattern) {
+    if (!Array.isArray(pattern))
+        return [];
+    let samples = [""];
+    for (const position of pattern) {
+        const spellings = Array.isArray(position) ? position.map(String) : [position];
+        samples = samples.flatMap((prefix) => spellings.map((word) => (prefix === "" ? word : `${prefix} ${word}`)));
+    }
+    return samples;
+}
+/** A Codex `match` / `not_match` example is a command string or a token list. */
+function codexExampleCommand(example) {
+    if (typeof example === "string")
+        return example;
+    return example.map(codexExampleCommand).join(" ");
+}
+const escapeCursorGlob = (text) => text.replace(/[\\*?{}[\]]/g, "\\$&");
+/**
+ * The `permissions.deny` entries for `.cursor/cli.json`: `Shell(<command prefix>)` for each
+ * first-position spelling, and `Shell(<exe>:<argument glob>)` where a flag may come later.
+ * Cursor's `*` does not cross `/`, so an argument glob stops at a path argument and the hook holds that case.
+ */
+export function buildCursorShellDeny() {
+    return [...new Set(cursorRowEntries().flatMap((row) => row.entries))];
+}
+function cursorRowEntries() {
+    const { denyTable } = loadHookRuntime();
+    return [
+        ...denyTable.map((rule) => ({ id: rule.id, entries: cursorEntriesForDenyRule(rule) })),
+        ...backstopTierRows().map((row) => ({
+            id: row.id,
+            entries: (row.arg0 ?? []).map((arg) => `Shell(${escapeCursorGlob(`git ${row.sub} ${arg}`)})`),
+        })),
+    ];
+}
+function cursorEntriesForDenyRule(rule) {
+    const out = new Set();
+    const prefix = (words) => void out.add(`Shell(${escapeCursorGlob(words)})`);
+    const argGlob = (exe, args) => void out.add(`Shell(${exe}:${args.map((a) => (a === "*" ? a : escapeCursorGlob(a))).join("")})`);
+    switch (rule.kind) {
+        case "git": {
+            const sub = rule.sub;
+            for (const flag of gitFlagSpellings(rule))
+                prefix(`git ${sub} ${flag}`);
+            for (const lf of rule.longFlags)
+                argGlob("git", [sub, "*", ` ${lf}`, "*"]);
+            for (const sf of rule.shortFlags) {
+                argGlob("git", [`${sub}`, "*", ` -${sf}`, "*"]);
+                for (const pfx of rule.clusterPrefixes) {
+                    argGlob("git", [`${sub}`, "*", ` -${pfx}${sf}`, "*"]);
+                }
+            }
+            argGlob("git", [`${sub}`, "*", ` ${rule.refspecPrefix}`, "*"]);
+            break;
+        }
+        case "git-no-verify": {
+            for (const sub of [rule.commitSub, ...CODEX_NO_VERIFY_SUBS]) {
+                prefix(`git ${sub} ${rule.longFlag}`);
+                argGlob("git", [sub, "*", ` ${rule.longFlag}`, "*"]);
+            }
+            const short = `-${rule.commitShortFlag}`;
+            prefix(`git ${rule.commitSub} ${short}`);
+            argGlob("git", [rule.commitSub, "*", ` ${short}`, "*"]);
+            break;
+        }
+        case "priv":
+            for (const program of rule.programs)
+                prefix(program);
+            break;
+        case "program-ops":
+            for (const program of rule.programs)
+                prefix(`${program} ${rule.operand}`);
+            break;
+        case "gh-ops":
+            for (const sub of rule.subcommands)
+                prefix(`${rule.program} ${sub}`);
+            break;
+        case "words":
+            for (const cmd of rule.commands)
+                prefix(cmd);
+            break;
+        case "rm-root":
+            for (const flags of rule.flagClusters) {
+                for (const root of rmRootLiterals(rule))
+                    prefix(`${rule.program} ${flags} ${root}`);
+            }
+            break;
+        case "chmod-root":
+            prefix(`${rule.program} -${rule.shortFlags[0]} ${rule.sampleMode} ${rule.rootPath}`);
+            break;
+    }
+    return [...out];
+}
+/** A Cursor glob as a regular expression body: `*` and `?` stay inside one path segment, `\x` is a literal. */
+function cursorGlobSource(glob) {
+    let out = "";
+    for (let i = 0; i < glob.length; i++) {
+        const ch = glob[i];
+        if (ch === "\\" && i + 1 < glob.length)
+            out += glob[++i].replace(/[.+^${}()|[\]\\*?]/g, "\\$&");
+        else if (ch === "*")
+            out += "[^/]*";
+        else if (ch === "?")
+            out += "[^/]";
+        else
+            out += ch.replace(/[.+^${}()|[\]\\]/g, "\\$&");
+    }
+    return out;
+}
+/**
+ * Mirrors Cursor's shell matcher: `Shell(x)` matches when `x` globs the command, the command starts
+ * with `x` and a space, or `x` globs the first word; `Shell(exe:args)` needs `exe` to glob the first
+ * word (or the whole command) and `args` to glob the text after the first space.
+ */
+export function evaluateCursorShellVerdict(deny, cmd) {
+    const space = cmd.indexOf(" ");
+    const first = space < 0 ? cmd : cmd.slice(0, space);
+    const rest = space < 0 ? "" : cmd.slice(space + 1);
+    const globs = (glob, text) => new RegExp(`^${cursorGlobSource(glob)}$`, "s").test(text);
+    const denied = deny.some((raw) => {
+        const inner = /^Shell\((.*)\)$/s.exec(raw)?.[1];
+        if (inner === undefined)
+            return false;
+        const colon = /^([^\s:]+):(.*)$/s.exec(inner);
+        if (colon)
+            return (globs(colon[1], first) || globs(colon[1], cmd)) && globs(colon[2], rest);
+        return (globs(inner, cmd) ||
+            new RegExp(`^${cursorGlobSource(inner)} `, "s").test(cmd) ||
+            globs(inner, first));
+    });
+    return denied ? "deny" : "allow";
+}
+/** The command a `Shell(...)` entry is written to deny: `*` becomes a space, escapes drop. */
+function sampleCommandForCursorEntry(entry) {
+    const inner = /^Shell\((.*)\)$/s.exec(entry)?.[1] ?? entry;
+    const colon = /^([^\s:]+):(.*)$/s.exec(inner);
+    const raw = colon ? `${colon[1]} ${colon[2]}` : inner;
+    return raw.replace(/\\(.)/g, "$1").replace(/\*/g, " ").replace(/\s+/g, " ").trim();
+}
+const PARITY_HOSTS = ["claude", "opencode", "codex", "cursor"];
+/** Hook rows the generated permission-file rules never cover: the other lost-work and production tier rows plus the inline hook checks. */
+const HOOK_ONLY_INLINE_ROW_IDS = [
+    "key-read",
+    "env-upload",
+    "ledger-write",
+    "live-file-write",
+    "analysis-limit",
+    "decisions-owner",
+];
+function hookOnlyRowIds() {
+    const tierIds = loadHookRuntime()
+        .tierTable.filter((row) => !isBackstopTierRow(row) && (row.tier === "lost-work" || row.tier === "production"))
+        .map((row) => row.id);
+    return [...tierIds, ...HOOK_ONLY_INLINE_ROW_IDS];
+}
 /**
- * Verify every generated Claude `Bash(...)` rule and OpenCode `permission.bash` rule agrees
- * with `classifyShell`, and every canonical command gets the same verdict on all three surfaces.
+ * Verify every generated Claude `Bash(...)` rule, OpenCode `permission.bash` rule, Codex `prefix_rule`
+ * and Cursor `Shell(...)` entry agrees with `classifyShell`, that every hook row is rendered on a host
+ * or listed as hook-only for it (Antigravity has no repo-level rules, so every row is hook-only there),
+ * and that every canonical command gets the expected verdict on each host.
+ * `opts.extra` adds entries per host in that host's own format; `opts.dropHookOnly` removes row ids from a host's
+ * hook-only list; `opts.dropRendered` removes the entries of row ids from a host's built output.
  * Returns human-readable mismatch lines (empty when in sync).
  */
 export function verifyShellPermissionParity(opts) {
-    const { classifyShell, hookContext } = loadHookRuntime();
+    const { classifyShell, hookContext, denyTable } = loadHookRuntime();
     const ctx = { ...hookContext({ cwd: process.cwd() }), namesTracked: () => false };
-    const claude = buildClaudeShellPermissions();
-    const claudeDeny = [...claude.deny, ...(opts?.extraClaudeDeny ?? [])];
+    const droppedEntries = (host, rows) => new Set(rows
+        .filter((row) => opts?.dropRendered?.[host]?.includes(row.id))
+        .flatMap((row) => row.entries));
+    const claudeRows = claudeRowEntries();
+    const claudeDropped = droppedEntries("claude", claudeRows);
+    const claudeDeny = [
+        ...buildClaudeShellPermissions().deny.filter((entry) => !claudeDropped.has(entry)),
+        ...(opts?.extra?.claude ?? []),
+    ];
+    const opencodeRows = opencodeRowEntries();
     const opencodeBash = buildOpencodeShellPermissions();
+    for (const glob of droppedEntries("opencode", opencodeRows))
+        delete opencodeBash[glob];
+    for (const glob of opts?.extra?.opencode ?? [])
+        opencodeBash[glob] = "deny";
+    const codexRows = codexRowSpecs();
+    const codexBuilt = opts?.dropRendered?.codex
+        ? renderCodexRules(codexRows
+            .filter((row) => !opts.dropRendered?.codex?.includes(row.id))
+            .flatMap((row) => row.specs))
+        : buildCodexRules();
+    const codexText = [codexBuilt, ...(opts?.extra?.codex ?? [])].join("\n");
+    const cursorRows = cursorRowEntries();
+    const cursorDropped = droppedEntries("cursor", cursorRows);
+    const cursorDeny = [
+        ...buildCursorShellDeny().filter((entry) => !cursorDropped.has(entry)),
+        ...(opts?.extra?.cursor ?? []),
+    ];
     const findings = [];
     const classifyTier = (cmd) => {
         const v = classifyShell(cmd, "cursor", ctx);
@@ -384,19 +862,109 @@ export function verifyShellPermissionParity(opts) {
             findings.push(`opencode ${effect} "${glob}": sample "${sample}" resolves to ${mapVerdict} in permission.bash, expected ${effect}`);
         }
     }
+    let codexRules = [];
+    let codexParsed = true;
+    try {
+        codexRules = parseCodexRules(codexText);
+    }
+    catch (err) {
+        codexParsed = false;
+        findings.push(`codex rules: ${err instanceof Error ? err.message : String(err)}`);
+    }
+    for (const rule of codexRules) {
+        const label = JSON.stringify(rule.pattern);
+        if (rule.decision !== "forbidden") {
+            findings.push(`codex rule ${label}: decision is not "forbidden"`);
+        }
+        for (const sample of codexPatternSamples(rule.pattern)) {
+            if (evaluateCodexShellVerdict(codexText, sample) !== "deny") {
+                findings.push(`codex rule ${label}: sample "${sample}" does not match its own pattern`);
+                continue;
+            }
+            const hookVerdict = classifyTier(sample);
+            if (hookVerdict !== "deny") {
+                findings.push(`codex rule ${label}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`);
+            }
+        }
+        for (const [key, expected] of [
+            ["match", "deny"],
+            ["not_match", "allow"],
+        ]) {
+            const examples = Array.isArray(rule[key]) ? rule[key] : [];
+            for (const example of examples.map(codexExampleCommand)) {
+                const hookVerdict = classifyTier(example);
+                if (hookVerdict !== expected) {
+                    findings.push(`codex rule ${label}: ${key} example "${example}" classified by classifyShell as ${hookVerdict}, expected ${expected}`);
+                }
+            }
+        }
+    }
+    for (const entry of cursorDeny) {
+        const sample = sampleCommandForCursorEntry(entry);
+        if (evaluateCursorShellVerdict([entry], sample) !== "deny") {
+            findings.push(`cursor deny ${entry}: sample "${sample}" does not match its own entry`);
+            continue;
+        }
+        const hookVerdict = classifyTier(sample);
+        if (hookVerdict !== "deny") {
+            findings.push(`cursor deny ${entry}: sample "${sample}" classified by classifyShell as ${hookVerdict}, expected deny`);
+        }
+    }
+    /** A row is rendered on a host when its builder emits entries for it and the host's output carries every one. */
+    const renderedOn = (rows, output) => new Set(rows
+        .filter((row) => row.entries.length > 0 && row.entries.every((e) => output.has(e)))
+        .map((row) => row.id));
+    const codexOutput = new Set(codexRules.map((rule) => JSON.stringify(rule.pattern)));
+    const renderedByHost = {
+        claude: renderedOn(claudeRows, new Set(claudeDeny)),
+        opencode: renderedOn(opencodeRows, new Set(Object.keys(opencodeBash).filter((glob) => opencodeBash[glob] === "deny"))),
+        codex: renderedOn(codexRows.map((row) => ({
+            id: row.id,
+            entries: row.specs.map((spec) => JSON.stringify(spec.pattern)),
+        })), codexOutput),
+        cursor: renderedOn(cursorRows, new Set(cursorDeny)),
+    };
+    const hookOnlyIds = hookOnlyRowIds();
+    const allIds = [
+        ...new Set([
+            ...denyTable.map((rule) => rule.id),
+            ...backstopTierRows().map((row) => row.id),
+            ...hookOnlyIds,
+        ]),
+    ];
+    const coverage = [
+        ...PARITY_HOSTS.map((host) => ({
+            host,
+            rendered: renderedByHost[host],
+            hookOnly: new Set(hookOnlyIds.filter((id) => !opts?.dropHookOnly?.[host]?.includes(id))),
+        })),
+        { host: "antigravity", rendered: new Set(), hookOnly: new Set(allIds) },
+    ];
+    for (const { host, rendered, hookOnly } of coverage) {
+        for (const id of allIds) {
+            if (!rendered.has(id) && !hookOnly.has(id)) {
+                findings.push(`${host}: row "${id}" is neither rendered nor on the hook-only list`);
+            }
+        }
+    }
+    const surfaces = {
+        claude: (cmd) => evaluateClaudeShellVerdict(claudeDeny, cmd),
+        opencode: (cmd) => evaluateOpencodeShellVerdict(opencodeBash, cmd),
+        codex: (cmd) => evaluateCodexShellVerdict(codexText, cmd),
+        cursor: (cmd) => evaluateCursorShellVerdict(cursorDeny, cmd),
+    };
     for (const row of CANONICAL_REPRESENTATIVES) {
         const hookV = classifyTier(row.cmd);
-        const claudeV = evaluateClaudeShellVerdict(claudeDeny, row.cmd);
-        const opencodeV = evaluateOpencodeShellVerdict(opencodeBash, row.cmd);
         if (hookV !== row.expect) {
             findings.push(`classifyShell "${row.cmd}": got ${hookV}, expected ${row.expect}`);
         }
-        const surfaceExpect = row.surface ?? row.expect;
-        if (claudeV !== surfaceExpect) {
-            findings.push(`claude "${row.cmd}": got ${claudeV}, expected ${surfaceExpect}`);
-        }
-        if (opencodeV !== surfaceExpect) {
-            findings.push(`opencode "${row.cmd}": got ${opencodeV}, expected ${surfaceExpect}`);
+        for (const host of PARITY_HOSTS) {
+            if (host === "codex" && !codexParsed)
+                continue;
+            const expected = row.hostSurface?.[host] ?? row.surface ?? row.expect;
+            const got = surfaces[host](row.cmd);
+            if (got !== expected)
+                findings.push(`${host} "${row.cmd}": got ${got}, expected ${expected}`);
         }
     }
     return findings;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index a55905756..b676e54b8 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>454 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>483 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -136,8 +136,8 @@ flowchart LR
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
   n_bkit_core_engine_commands -->|539| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|457| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|248| n_bkit_core_engine_install
+  n_bkit_core_engine_install -->|201| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|161| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|96| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|89| n_bkit_core_engine_checks
@@ -324,7 +324,7 @@ flowchart LR
         n_bkit_core_engine_install_modules_opencode["opencode<br/>12 symbols · 1 files"]
       end
       n_bkit_core_engine_install_project_docs["project-docs<br/>64 symbols · 1 files"]
-      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>27 symbols · 1 files"]
+      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>56 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>22 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 5afb2628f..49497f408 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -337,3 +337,4 @@
 {"schema":3,"ts":1796543893571,"firstTs":1796534373775,"updates":2,"kind":"failure","key":"vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":[".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts","scripts/ci/bkit-test-file.mjs","scripts/gate/bkit-gate-changed.mjs",".git/bkit-outbox/1173-skip-gateguard-checklists/build-holistic-gate-4.log",".git/bkit-outbox/1173-skip-gateguard-checklists/build-plan-gaps-remediate-holistic-1-4-gate.log"],"category":"flaky-test","severity":"MEDIUM","summary":"The Vitest worker running `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashed with a SIGSEGV twice on 2026-12-06 (once under `pnpm bkit:test:file`, once inside the holistic gate), and each time the identical rerun passed","description":"Occurrence 1: on 2026-12-06 at about 15:17 local time, in the worktree `.worktrees/1173-skip-gateguard-checklists`, the build tests step ran `pnpm bkit:test:file .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`. The Vitest worker crashed with a SIGSEGV; the identical command run again passed 48 of 48 tests, with no code change between the two runs, and the crash output was not kept. Occurrence 2: at 17:37 the same day, the holistic gate (`bkit tests run --gate=bkit:gate:static-unit`, `bkit:gate:changed` stage `related`) crashed in the worker running that file, so its 55 tests never ran (`Tests 386 passed (441)`, `Errors 1 error`), and the gate went red with machine load about 7. The log `.git/bkit-outbox/1173-skip-gateguard-checklists/build-holistic-gate-4.log` holds only `Worker exited unexpectedly with signal SIGSEGV during started state` and no native stack. The identical gate rerun passed 441 of 441. After it, the file run alone through the tests lock passed 5 of 5 times on the 1173 branch (55 tests each) and 5 of 5 times in the main checkout on dev at 5df390b89 (41 tests each), with load about 4. Environment: macOS 26.6.2, Node v24.16.0, Vitest 5.1.0. MEDIUM because a crash that turns a gate red twice in one day stops runs that should finish unattended. Open work: capture a native stack on the next occurrence (for example `NODE_OPTIONS=--report-on-fatalerror` with a report directory) and find whether a native module or the worker pool causes it.","status":"OPEN"}
 {"schema":3,"ts":1796543973196,"firstTs":1796534373775,"updates":3,"kind":"failure","key":"vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":[".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts","scripts/ci/bkit-test-file.mjs","scripts/gate/bkit-gate-changed.mjs",".git/bkit-outbox/1173-skip-gateguard-checklists/build-holistic-gate-4-sigsegv.log",".git/bkit-outbox/1173-skip-gateguard-checklists/build-plan-gaps-remediate-holistic-1-4-gate.log"],"category":"flaky-test","severity":"MEDIUM","summary":"The Vitest worker running `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashed with a SIGSEGV twice on 2026-12-06 (once under `pnpm bkit:test:file`, once inside the holistic gate), and each time the identical rerun passed","description":"Occurrence 1: on 2026-12-06 at about 15:17 local time, in the worktree `.worktrees/1173-skip-gateguard-checklists`, the build tests step ran `pnpm bkit:test:file .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`. The Vitest worker crashed with a SIGSEGV; the identical command run again passed 48 of 48 tests, with no code change between the two runs, and the crash output was not kept. Occurrence 2: at 17:37 the same day, the holistic gate (`bkit tests run --gate=bkit:gate:static-unit`, `bkit:gate:changed` stage `related`) crashed in the worker running that file, so its 55 tests never ran (`Tests 386 passed (441)`, `Errors 1 error`), and the gate went red with machine load about 7. The log `.git/bkit-outbox/1173-skip-gateguard-checklists/build-holistic-gate-4-sigsegv.log` holds only `Worker exited unexpectedly with signal SIGSEGV during started state` and no native stack. The identical gate rerun passed 441 of 441. After it, the file run alone through the tests lock passed 5 of 5 times on the 1173 branch (55 tests each) and 5 of 5 times in the main checkout on dev at 5df390b89 (41 tests each), with load about 4. Environment: macOS 26.6.2, Node v24.16.0, Vitest 5.1.0. MEDIUM because a crash that turns a gate red twice in one day stops runs that should finish unattended. Open work: capture a native stack on the next occurrence (for example `NODE_OPTIONS=--report-on-fatalerror` with a report directory) and find whether a native module or the worker pool causes it.","status":"OPEN"}
 {"schema":3,"ts":1796545159973,"firstTs":1796540876790,"updates":2,"kind":"failure","key":"takeover-cannot-rename-earlier-planned-test","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-close-workflow"},"references":[".bkit/core/engine/commands/workflow/steps.ts",".bkit/core/engine/commands/workflow/tests.ts","docs/plans/202612/1173-skip-gateguard-checklists-plan.md",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts",".bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts","3b935c52c"],"category":"workflow","severity":"LOW","summary":"A later task that takes over an earlier task's planned test cannot rename it, so a test whose behaviour flips keeps a name that is now false","description":"Found by the 1173 build (group 4, task 10) on 2026-12-06. `steps finish build-plan-tests` lets a later task change an earlier task's planned test only when the later task's TEST FIRST names it with the same name (`sameTestName` in `.bkit/core/engine/commands/workflow/tests.ts`, checked at `.bkit/core/engine/commands/workflow/steps.ts:2134`); a renamed test is refused as an untouched earlier test. Task 10 flipped `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/` to assert false for both, so the takeover kept a name that says true. After the workflow's last step, commit 3b935c52c renamed it to `scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/`, and renamed `edit tiers › a write outside the repo is refused once, then runs with no checklist` to `edit tiers › a write in a system temp folder is refused once, then runs with no checklist`. The plan's TEST FIRST lines for tasks 2, 7 and 10 still name the old tests, as the record of what each task planned, so `bkit tests green` on the finished plan now reports 3 not-green gaps (\"the named test ... did not run\"). `bkit tests plan-check` still passes, and no pre-push hook or CI job runs either check. Open work: let a takeover rename the test it takes over, so the rename lands inside the build and `tests green` stays clean.","status":"OPEN"}
+{"schema":3,"ts":1796558405463,"firstTs":1796534373775,"updates":4,"kind":"failure","key":"vitest-worker-sigsegv-guardrails-tiers-test-passes-on-rerun","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts","scripts/gate/bkit-gate-changed.mjs","tmp/1171-g1-tests.log"],"category":"flaky-test","severity":"MEDIUM","summary":"The Vitest worker running `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashes with a SIGSEGV now and then (three times on 2026-12-06, in builds 1173 and 1171), and each time the identical rerun passed","description":"Occurrence 1: on 2026-12-06 at about 15:17 local time, in the worktree `.worktrees/1173-skip-gateguard-checklists`, `pnpm bkit:test:file .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` crashed the Vitest worker with a SIGSEGV; the identical command run again passed 48 of 48, and the crash output was not kept. Occurrence 2: at 17:37 the same day, the 1173 holistic gate (`bkit tests run --gate=bkit:gate:static-unit`, `bkit:gate:changed` stage `related`) crashed in the worker running that file (`Worker exited unexpectedly with signal SIGSEGV during started state`, no native stack, log `.git/bkit-outbox/1173-skip-gateguard-checklists/build-holistic-gate-4-sigsegv.log`) with load about 7; the identical rerun passed 441 of 441, and the file alone then passed 5 of 5 on the 1173 branch and 5 of 5 on dev at 5df390b89 with load about 4. Occurrence 3: in build 1171 group 1, `bkit tests run --gate=bkit:gate:changed --changed-since=3f53e7ead` run 20:56:39-21:24:28 in `.worktrees/1171-use-each-host` crashed the worker on that file with no failed assertion (7915 tests passed) while machine load was about 15-18; the next run of the same gate, 21:24:55-21:59:06, passed with 0 failures and no crash. Environment: macOS 26.6.2, Node v24.16.0, Vitest 5.1.0. MEDIUM because a crash that turns a gate red stops runs that should finish unattended. Open work: capture a native stack on the next occurrence (for example `NODE_OPTIONS=--report-on-fatalerror` with a report directory) and find whether a native module or the worker pool causes it.","status":"OPEN"}
