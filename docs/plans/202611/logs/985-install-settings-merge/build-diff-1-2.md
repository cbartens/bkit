diff --git a/.bkit/core/.bkit/install.md b/.bkit/core/.bkit/install.md
index c2fdf66aa..9e169ce80 100644
--- a/.bkit/core/.bkit/install.md
+++ b/.bkit/core/.bkit/install.md
@@ -230,7 +230,7 @@ In this example, `hooks.SessionStart` is bkit-declared scope (from the template)
 
 - Consumer keys outside the template tree survive every `bkit install` byte-identically.
 - `bkit install` uses `deepContains(template, consumer)`, which checks that every template leaf is present. On drift, it deep-merges with the template winning, and consumer-only siblings are preserved.
-- Lists merge too. A list of plain values (such as `permissions.allow`) keeps the template's entries in template order, then appends consumer-only entries. Before the merge, bkit removes each exact entry on its retired list (`RETIRED_SETTINGS_ENTRIES`, registered in `docs/migrations.md`), and the install or upgrade output names each entry it removed, then says once per file how to keep a removed grant: in your personal `.claude/settings.local.json`, or, for an MCP connector grant (`mcp__claude_ai_<server>__…`), for the whole team, by listing its server in the `mcp-servers` block of `.agents/context.md`. bkit then derives `mcp__claude_ai_<server>__*` for Claude, which pre-approves every tool on that server, reads and writes (§ MCP servers in `.bkit/providers.md`). A removed grant that the server wildcard derived from that block covers is named as covered by it instead. `bkit check` reports a retired entry still held as a `retired-settings-entry` advisory. When the file already holds the whole template, bkit removes those entries without a merge, so key and entry order stay as they are. An entry that only starts like a retired entry is kept, and only `bkit upgrade` warns about it, once per run. A retired value that the `mcp-servers` block derives is kept and not reported. Only `permissions.allow` entries may be listed; any other path throws. A list of objects (hook groups) replaces a consumer group that holds a hook `command` the template group also holds, and keeps every other consumer group after the template's groups. Before `deepContains` and during merge, bkit also strips any `bkit-*` hook entry whose template moved it to another event (such as `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json`), dropping emptied groups while keeping consumer hooks. A second install is a no-op.
+- Lists merge too. A list of plain values (such as `permissions.allow`) keeps the template's entries in template order, then appends consumer-only entries. Before the merge, bkit removes each exact entry on one retired list (`RETIRED_SETTINGS_ENTRIES`, registered in `docs/migrations.md`) from every merged JSON file: a string in an array (`permissions.allow`, `permissions.ask`, `permissions.deny` of `.claude/settings.json`), a key of a map held with the retired value (`permission.bash`, `permission.read`, `permission.webfetch` of `.opencode/opencode.json`), or a `bkit-*` hook command under `hooks.<event>`. A member, key or hook command the rendered template still ships at that path stays. The install or upgrade output names each entry it removed, then says once per `.claude/settings.json` how to keep a removed grant: in your personal `.claude/settings.local.json`, or, for an MCP connector grant (`mcp__claude_ai_<server>__…`), for the whole team, by listing its server in the `mcp-servers` block of `.agents/context.md`. bkit then derives `mcp__claude_ai_<server>__*` for Claude, which pre-approves every tool on that server, reads and writes (§ MCP servers in `.bkit/providers.md`). A removed grant that the server wildcard derived from that block covers is named as covered by it instead. `bkit check` reports a retired entry still held, on any host file, in one `retired-settings-entry` advisory naming each file. When the file already holds the whole template, bkit removes those entries without a merge, so key and entry order stay as they are. An entry that only starts like a retired entry, or a retired key held with another value, is kept, and only `bkit upgrade` warns about it, once per run. A retired value that the `mcp-servers` block derives is kept and not reported. A caller-supplied list may retire `permissions.allow` members only, and a caller-supplied hook-command row must name a `bkit-*` hook file; any other row must be registered in `RETIRED_SETTINGS_ENTRIES`, or it throws. A list of objects (hook groups) replaces a consumer group that holds a hook `command` the template group also holds, and keeps every other consumer group after the template's groups. Before `deepContains` and during merge, bkit also strips any `bkit-*` hook entry whose template moved it to another event (such as `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json`), dropping emptied groups while keeping consumer hooks; a moved hook is reported like a retired entry. A second install is a no-op.
 - `bkit check` surfaces the `tier2-json-drift` advisory when `deepContains` fails, and exits 1 (CI drift gate). It writes nothing. The consumer reviews and re-runs `bkit install` to reconverge.
 - `.cursor/hooks.json` uses Cursor v1 keyed-object schema: `{"version": 1, "hooks": {"sessionStart": [...], "sessionStop": [...]}}`.
 
diff --git a/.bkit/core/engine/commands/install/upgrade.integration.test.ts b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
index 9ab1e546f..9882b7c33 100644
--- a/.bkit/core/engine/commands/install/upgrade.integration.test.ts
+++ b/.bkit/core/engine/commands/install/upgrade.integration.test.ts
@@ -4,12 +4,13 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 import { spawnSync } from "node:child_process";
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import { runUpgrade, updateCanonicalHashesAfterUpgrade, type UpgradeCandidate } from "./upgrade";
 import { listFilesRecursive, remapTemplateDest } from "../../install/template-copies";
 import { listStampedFiles } from "../../install/modules/index";
 import { readInstallingVersion } from "../../shared/package-json";
-import { getTemplatesRoot } from "../../shared/package-roots";
+import { getSharedRoot, getTemplatesRoot } from "../../shared/package-roots";
+import { RETIRED_SETTINGS_ENTRIES } from "../../install/write";
 import { PACKAGE_RUNNER } from "../../shared/package-manager";
 import {
   detectMarkerStyle,
@@ -2992,6 +2993,209 @@ describe("#985 — upgrade takes back a retired settings grant", () => {
     expect(fs.readFileSync(file, "utf-8")).toBe(before);
     expect(before).toContain(RETIRED);
   });
+
+  it("upgrade dry run with two OpenCode providers names each retired key once", () => {
+    fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+      "utf-8",
+    );
+    expect(runCli(["install", "--opencode=openrouter", "--tracker=github"]).status).toBe(0);
+    expect(runCli(["install", "--opencode=ollama", "--tracker=github"]).status).toBe(0);
+    const ocPath = path.join(tmpDir, ".opencode", "opencode.json");
+    const doc = JSON.parse(fs.readFileSync(ocPath, "utf-8")) as {
+      permission: { bash: Record<string, string> };
+    };
+    doc.permission.bash["curl *"] = "ask";
+    fs.writeFileSync(ocPath, JSON.stringify(doc, null, 2) + "\n", "utf-8");
+
+    const dry = runCli(["upgrade", "--dry-run"]);
+    expect(dry.status, combinedOutput(dry)).toBe(0);
+    const named = combinedOutput(dry)
+      .split("\n")
+      .filter((l) => l.includes("curl *"))
+      .filter((l) => l.includes("would remove"));
+    expect(named).toHaveLength(1);
+  });
+
+  describe("five installed hosts", () => {
+    const OWN_HOOK = "node scripts/consumer-audit.cjs";
+    const MOVED_RULES = `f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true`;
+    const HOOKS = {
+      claude: path.join(".claude", "settings.json"),
+      opencode: path.join(".opencode", "opencode.json"),
+      antigravity: path.join(".agents", "plugins", "bkit", "hooks.json"),
+      cursor: path.join(".cursor", "hooks.json"),
+      codex: path.join(".codex", "hooks.json"),
+    };
+
+    function readJson(rel: string): Record<string, any> {
+      return JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8")) as Record<string, any>;
+    }
+    function writeJson(rel: string, doc: unknown): void {
+      fs.writeFileSync(path.join(tmpDir, rel), JSON.stringify(doc, null, 2) + "\n", "utf-8");
+    }
+
+    /** Every host installed, then one retired entry per host that has a retired list plus the person's own entries. */
+    function seedFiveHosts(): void {
+      fs.mkdirSync(path.join(tmpDir, ".git"), { recursive: true });
+      fs.writeFileSync(
+        path.join(tmpDir, "package.json"),
+        JSON.stringify({ name: "consumer", version: "0.0.0" }, null, 2) + "\n",
+        "utf-8",
+      );
+      const install = runCli([
+        "install",
+        "--claude",
+        "--cursor",
+        "--codex",
+        "--antigravity",
+        "--opencode=openrouter",
+        "--tracker=github",
+      ]);
+      expect(install.status, combinedOutput(install)).toBe(0);
+
+      const claude = readJson(HOOKS.claude);
+      claude.permissions.allow.push(RETIRED, "mcp__person__*");
+      writeJson(HOOKS.claude, claude);
+
+      const opencode = readJson(HOOKS.opencode);
+      opencode.permission.bash["curl *"] = "ask";
+      opencode.permission.bash["my-custom-tool *"] = "ask";
+      writeJson(HOOKS.opencode, opencode);
+
+      const antigravity = readJson(HOOKS.antigravity);
+      antigravity.hooks.PreToolUse.push({
+        matcher: "write_to_file|replace_file_content|view_file|run_command",
+        hooks: [{ type: "command", command: MOVED_RULES, statusMessage: "bkit rules" }],
+      });
+      writeJson(HOOKS.antigravity, antigravity);
+
+      const cursor = readJson(HOOKS.cursor);
+      const cursorEvent = Object.keys(cursor.hooks)[0]!;
+      cursor.hooks[cursorEvent].push({ command: OWN_HOOK });
+      writeJson(HOOKS.cursor, cursor);
+
+      const codex = readJson(HOOKS.codex);
+      const codexEvent = Object.keys(codex.hooks)[0]!;
+      codex.hooks[codexEvent].push({
+        matcher: "Bash",
+        hooks: [{ type: "command", command: OWN_HOOK }],
+      });
+      writeJson(HOOKS.codex, codex);
+    }
+
+    it("check over five installed hosts names each file holding a retired entry and exits 1", () => {
+      seedFiveHosts();
+      const check = runCli(["check"]);
+      expect(check.status, combinedOutput(check)).toBe(1);
+      const checklist = fs.readFileSync(path.join(tmpDir, ".bkit", "advisories.md"), "utf-8");
+      const retired = checklist
+        .split(/^## /m)
+        .filter((block) => /^\d+\/\d+ \[advisory\] retired-settings-entry\n/.test(block));
+      expect(retired).toHaveLength(1);
+      const detect = retired[0]!;
+      expect(detect).toContain(".claude/settings.json");
+      expect(detect).toContain(".opencode/opencode.json");
+      expect(detect).toContain(".agents/plugins/bkit/hooks.json");
+      expect(detect).not.toContain(".cursor/hooks.json");
+      expect(detect).not.toContain(".codex/hooks.json");
+    });
+
+    it("upgrade over five installed hosts removes and names each retired entry and a second check is clean", () => {
+      seedFiveHosts();
+      const upgrade = runCli(["upgrade", "--auto-apply"]);
+      expect(upgrade.status, combinedOutput(upgrade)).toBe(0);
+      const out = combinedOutput(upgrade);
+      expect(out).toContain(`removed "${RETIRED}" from permissions.allow`);
+      expect(
+        out
+          .split("\n")
+          .filter((l) => l.includes("curl *"))
+          .filter((l) => l.includes("removed")),
+      ).toHaveLength(1);
+      const movedLines = out
+        .split("\n")
+        .filter((l) => l.includes("bkit-rules.cjs"))
+        .filter((l) => l.includes("removed"));
+      expect(movedLines).toHaveLength(1);
+      expect(movedLines[0]).toContain("hooks.PreToolUse");
+
+      expect(readJson(HOOKS.claude).permissions.allow).not.toContain(RETIRED);
+      expect(readJson(HOOKS.claude).permissions.allow).toContain("mcp__person__*");
+      const bash = readJson(HOOKS.opencode).permission.bash as Record<string, string>;
+      expect(bash["curl *"]).toBeUndefined();
+      expect(bash["my-custom-tool *"]).toBe("ask");
+      const ag = readJson(HOOKS.antigravity);
+      expect(JSON.stringify(ag.hooks.PreToolUse)).not.toContain("bkit-rules.cjs");
+      expect(JSON.stringify(ag.hooks.SessionStart)).toContain("bkit-rules.cjs");
+      expect(JSON.stringify(readJson(HOOKS.cursor))).toContain(OWN_HOOK);
+      expect(JSON.stringify(readJson(HOOKS.codex))).toContain(OWN_HOOK);
+
+      const check = runCli(["check"]);
+      expect(check.status, combinedOutput(check)).toBe(0);
+      expect(combinedOutput(check)).not.toContain("retired-settings-entry");
+    });
+  });
+
+  it("upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook", () => {
+    const STAND_IN = "node .claude/hooks/bkit-retired-stand-in.cjs";
+    const OWN = "node scripts/consumer-audit.cjs";
+    const file = seedOldShapeSettings();
+    const doc = JSON.parse(fs.readFileSync(file, "utf-8")) as {
+      hooks: { PreToolUse: { matcher?: string; hooks: { type: string; command: string }[] }[] };
+    };
+    const shippedGroups = doc.hooks.PreToolUse.length;
+    doc.hooks.PreToolUse.push(
+      {
+        matcher: "Bash",
+        hooks: [
+          { type: "command", command: STAND_IN },
+          { type: "command", command: OWN },
+        ],
+      },
+      { matcher: "Read", hooks: [{ type: "command", command: STAND_IN }] },
+    );
+    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + "\n", "utf-8");
+
+    const row = {
+      file: ".claude/settings.json",
+      path: "hooks.PreToolUse",
+      value: STAND_IN,
+      hook: true,
+    };
+    Array.prototype.push.call(RETIRED_SETTINGS_ENTRIES, row);
+    const log = vi.spyOn(console, "log").mockImplementation(() => {});
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    try {
+      runUpgrade(
+        [
+          {
+            relPath: ".claude/settings.json",
+            templatePath: path.join(getSharedRoot(), ".claude", "settings.json"),
+            format: "json",
+          },
+        ],
+        { nonInteractive: true, dryRun: false, cwd: tmpDir },
+      );
+      const out = [...log.mock.calls, ...warn.mock.calls].map((c) => c.join(" "));
+      const removed = out.filter((l) => l.includes(STAND_IN)).filter((l) => l.includes("removed"));
+      expect(removed).toHaveLength(1);
+      expect(removed[0]).toContain("hooks.PreToolUse");
+    } finally {
+      log.mockRestore();
+      warn.mockRestore();
+      const at = RETIRED_SETTINGS_ENTRIES.indexOf(row);
+      Array.prototype.splice.call(RETIRED_SETTINGS_ENTRIES, at, 1);
+    }
+
+    const after = JSON.parse(fs.readFileSync(file, "utf-8")) as typeof doc;
+    expect(JSON.stringify(after.hooks.PreToolUse)).not.toContain(STAND_IN);
+    expect(JSON.stringify(after.hooks.PreToolUse)).toContain(OWN);
+    expect(after.hooks.PreToolUse.every((g) => g.hooks.length > 0)).toBe(true);
+    expect(after.hooks.PreToolUse).toHaveLength(shippedGroups + 1);
+  });
 });
 
 describe("#1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group", () => {
diff --git a/.bkit/core/engine/commands/install/upgrade.ts b/.bkit/core/engine/commands/install/upgrade.ts
index cf83bbbea..e5ff1fb8b 100644
--- a/.bkit/core/engine/commands/install/upgrade.ts
+++ b/.bkit/core/engine/commands/install/upgrade.ts
@@ -824,7 +824,9 @@ export async function runUpgradeCommand(upgradeFlags: UpgradeFlags): Promise<voi
         const upgradeWs: WriteSet = { writes: [] };
         for (const provider of otherProviders) {
           const rendered = renderOpencodeJson(jsonSrc, upgradeTracker, provider, process.cwd());
-          reconcileOpencodeJson(rendered, OPENCODE_JSON_DST, upgradeFlags.dryRun, upgradeWs);
+          reconcileOpencodeJson(rendered, OPENCODE_JSON_DST, upgradeFlags.dryRun, upgradeWs, {
+            reportRetired: false,
+          });
         }
         for (const w of upgradeWs.writes) {
           console.log(
diff --git a/.bkit/core/engine/install/modules/opencode.integration.test.ts b/.bkit/core/engine/install/modules/opencode.integration.test.ts
index e741b460f..d217186ec 100644
--- a/.bkit/core/engine/install/modules/opencode.integration.test.ts
+++ b/.bkit/core/engine/install/modules/opencode.integration.test.ts
@@ -997,6 +997,29 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
     expect(merged.permission.bash["git push --force-with-lease*"]).toBe("deny");
   });
 
+  it("a contained opencode.json still loses its retired key and keeps key order", () => {
+    const rendered = renderOpencodeJson(TEMPLATE, "github", "openrouter");
+    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
+    const first = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
+      permission: { bash: Record<string, string> };
+    };
+    const keys = Object.keys(first.permission.bash);
+    const mid = Math.floor(keys.length / 2);
+    first.permission.bash = Object.fromEntries([
+      ...keys.slice(0, mid).map((k) => [k, first.permission.bash[k]!]),
+      ["curl *", "ask"],
+      ...keys.slice(mid).map((k) => [k, first.permission.bash[k]!]),
+    ]) as Record<string, string>;
+    fs.writeFileSync(DST, JSON.stringify(first, null, 2) + "\n", "utf-8");
+
+    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
+    const after = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
+      permission: { bash: Record<string, string> };
+    };
+    expect(after.permission.bash["curl *"]).toBeUndefined();
+    expect(Object.keys(after.permission.bash)).toEqual(keys);
+  });
+
   it("reconcileOpencodeJson — retired permission.bash keys › prunes the retired OpenCode ask entries", () => {
     fs.mkdirSync(".opencode", { recursive: true });
     fs.writeFileSync(
@@ -1221,6 +1244,88 @@ describe("reconcileOpencodeJson — retired permission.bash keys", () => {
   });
 });
 
+describe("reconcileOpencodeJson — retired entries reporting", () => {
+  const DST = path.join(".opencode", "opencode.json");
+  const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");
+
+  function seedRetired(bash: Record<string, string>): void {
+    fs.mkdirSync(".opencode", { recursive: true });
+    fs.writeFileSync(
+      DST,
+      JSON.stringify({ permission: { bash: { "*": "allow", ...bash } } }, null, 2) + "\n",
+      "utf-8",
+    );
+  }
+
+  it("a dry run with an advisory list reports a retired key as a retired-settings-entry advisory", () => {
+    seedRetired({ "curl *": "ask", "wget *": "ask" });
+    const advisories: PreflightFinding[] = [];
+    const ws = makeWriteSet();
+    reconcileOpencodeJson(renderOpencodeJson(TEMPLATE, "github", "openrouter"), DST, true, ws, {
+      advisories,
+    });
+    const retired = advisories.filter((a) => a.id === "retired-settings-entry");
+    expect(retired).toHaveLength(1);
+    expect(retired[0]!.detect).toContain(".opencode/opencode.json");
+    expect(retired[0]!.detect).toContain("curl *");
+    expect(retired[0]!.detect).toContain("wget *");
+    expect(ws.writes).toEqual([{ path: DST, action: "update" }]);
+  });
+
+  it("a real run names each key it removed", () => {
+    seedRetired({ "curl *": "ask", "wget *": "ask" });
+    const log = vi.spyOn(console, "log").mockImplementation(() => {});
+    try {
+      reconcileOpencodeJson(
+        renderOpencodeJson(TEMPLATE, "github", "openrouter"),
+        DST,
+        false,
+        makeWriteSet(),
+      );
+      const lines = log.mock.calls.map((c) => c.join(" "));
+      const curl = lines.filter((l) => l.includes("curl *")).filter((l) => l.includes("removed"));
+      const wget = lines.filter((l) => l.includes("wget *")).filter((l) => l.includes("removed"));
+      expect(curl).toHaveLength(1);
+      expect(wget).toHaveLength(1);
+      expect(curl[0]).toContain("permission.bash");
+      expect(curl[0]).toContain(".opencode/opencode.json");
+    } finally {
+      log.mockRestore();
+    }
+  });
+
+  it("a clean opencode.json records no retired-settings-entry advisory", () => {
+    const rendered = renderOpencodeJson(TEMPLATE, "github", "openrouter");
+    reconcileOpencodeJson(rendered, DST, false, makeWriteSet());
+    const advisories: PreflightFinding[] = [];
+    reconcileOpencodeJson(rendered, DST, true, makeWriteSet(), { advisories });
+    expect(advisories.filter((a) => a.id === "retired-settings-entry")).toEqual([]);
+  });
+
+  it("a run without an advisory list warns once that a retired key with another value is kept", () => {
+    seedRetired({ "curl *": "allow" });
+    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
+    try {
+      reconcileOpencodeJson(
+        renderOpencodeJson(TEMPLATE, "github", "openrouter"),
+        DST,
+        false,
+        makeWriteSet(),
+      );
+      expect(warn).toHaveBeenCalledTimes(1);
+      const text = String(warn.mock.calls[0]![0]);
+      expect(text).toContain("curl *");
+      expect(text).toMatch(/another value/);
+      const merged = JSON.parse(fs.readFileSync(DST, "utf-8")) as {
+        permission: { bash: Record<string, string> };
+      };
+      expect(merged.permission.bash["curl *"]).toBe("allow");
+    } finally {
+      warn.mockRestore();
+    }
+  });
+});
+
 describe("renderOpencodeJson — fail closed on shell permission or JSON failure", () => {
   const TEMPLATE = path.resolve(".bkit/shared/.opencode/opencode.json");
 
diff --git a/.bkit/core/engine/install/modules/opencode.ts b/.bkit/core/engine/install/modules/opencode.ts
index 75121a9d2..14d944b5d 100644
--- a/.bkit/core/engine/install/modules/opencode.ts
+++ b/.bkit/core/engine/install/modules/opencode.ts
@@ -9,8 +9,10 @@ import {
   ensureDir,
   isJsonObject,
   mergeTrackerEntry,
-  RETIRED_OPENCODE_BASH_ENTRIES,
-  RETIRED_OPENCODE_PERMISSION_ENTRIES,
+  RETIRED_SETTINGS_ENTRIES,
+  findRetiredSettingsEntries,
+  pruneRetiredSettingsEntries,
+  reportRetiredSettingsEntries,
   type WriteSet,
   type JsonValue,
 } from "../write.js";
@@ -377,6 +379,12 @@ export function reconcileOpencodeJson(
   relDst: string,
   dryRun: boolean,
   ws: WriteSet,
+  options?: {
+    /** A `bkit check` run's advisory list: a dry run adds one `retired-settings-entry` advisory. */
+    advisories?: PreflightFinding[];
+    /** `false` for a repeat call over the same file, which another call already reported. */
+    reportRetired?: boolean;
+  },
 ): void {
   const template = JSON.parse(renderedTemplate) as Record<string, JsonValue>;
 
@@ -399,7 +407,21 @@ export function reconcileOpencodeJson(
     );
   }
 
-  const prunedExisting = pruneRetiredOpencodeBashEntries(existing, template);
+  const prunedExisting = pruneRetiredSettingsEntries(
+    relDst,
+    existing as JsonValue,
+    RETIRED_SETTINGS_ENTRIES,
+    template as JsonValue,
+  ) as Record<string, JsonValue>;
+  if (options?.reportRetired !== false) {
+    const found = findRetiredSettingsEntries(
+      relDst,
+      existing as JsonValue,
+      template as JsonValue,
+      RETIRED_SETTINGS_ENTRIES,
+    );
+    reportRetiredSettingsEntries(relDst, found, dryRun, options?.advisories, []);
+  }
   const merged = deepMergeJson(prunedExisting as JsonValue, template as JsonValue) as Record<
     string,
     JsonValue
@@ -469,45 +491,6 @@ export function reconcileOpencodeJson(
   ws.writes.push({ path: relDst, action: "update" });
 }
 
-/** Drop the retired `retired[key] === value` entries of one `permission` map the template no longer ships. */
-function pruneRetiredPermissionMap(
-  held: Record<string, JsonValue>,
-  shipped: Record<string, JsonValue>,
-  retired: Readonly<Record<string, string>>,
-): Record<string, JsonValue> | undefined {
-  let changed = false;
-  const next: Record<string, JsonValue> = {};
-  for (const [k, v] of Object.entries(held)) {
-    if (!(k in shipped) && retired[k] === v) {
-      changed = true;
-      continue;
-    }
-    next[k] = v;
-  }
-  return changed ? next : undefined;
-}
-
-function pruneRetiredOpencodeBashEntries(
-  existing: Record<string, JsonValue>,
-  template: Record<string, JsonValue>,
-): Record<string, JsonValue> {
-  if (!isJsonObject(existing.permission)) return existing;
-  const tmplPermission = isJsonObject(template.permission) ? template.permission : {};
-  const retiredByMap: Record<string, Readonly<Record<string, string>>> = {
-    bash: RETIRED_OPENCODE_BASH_ENTRIES,
-    ...RETIRED_OPENCODE_PERMISSION_ENTRIES,
-  };
-  let permission = existing.permission;
-  for (const [name, retired] of Object.entries(retiredByMap)) {
-    const held = permission[name];
-    if (!isJsonObject(held)) continue;
-    const shipped = isJsonObject(tmplPermission[name]) ? tmplPermission[name] : {};
-    const next = pruneRetiredPermissionMap(held, shipped, retired);
-    if (next) permission = { ...permission, [name]: next };
-  }
-  return permission === existing.permission ? existing : { ...existing, permission };
-}
-
 /**
  * Remove exactly one bkit-seeded provider block from the consumer's opencode.json.
  * `dst` may be an absolute or relative path (fs.* accepts both).
@@ -571,7 +554,7 @@ export function runOpencodeModule(ctx: ModuleContext): void {
       // `.bkit-staging` scratch file.
       const rendered = renderOpencodeJson(jsonSrc, issueTracker, provider, process.cwd());
       const prevLen = ws.writes.length;
-      reconcileOpencodeJson(rendered, jsonDst, dryRun, ws);
+      reconcileOpencodeJson(rendered, jsonDst, dryRun, ws, { advisories });
       if (ws.writes.length > prevLen) {
         console.log(`${logPrefix} ${tag}opencode: ${jsonDst}`);
       }
diff --git a/.bkit/core/engine/install/write.test.ts b/.bkit/core/engine/install/write.test.ts
index 1bd20d5a6..27cd810f0 100644
--- a/.bkit/core/engine/install/write.test.ts
+++ b/.bkit/core/engine/install/write.test.ts
@@ -8,6 +8,7 @@ import {
   RETIRED_SETTINGS_ENTRIES,
   findRetiredSettingsEntries,
   pruneRetiredSettingsEntries,
+  reportRetiredSettingsEntries,
   driverText,
   writeTier1,
   writeTier2,
@@ -20,6 +21,7 @@ import {
   type JsonValue,
 } from "./write";
 import { stripManagedBlock, detectMarkerStyle } from "./managed-block";
+import { renderOpencodeJson } from "./modules/opencode";
 import type { PreflightFinding } from "../checks/before/index";
 
 // ---------------------------------------------------------------------------
@@ -1611,16 +1613,17 @@ it("retired settings entries — find and prune › upgrade prunes the over-broa
 });
 
 it("retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row", () => {
-  expect(RETIRED_SETTINGS_ENTRIES).toHaveLength(
+  const claudeRows = RETIRED_SETTINGS_ENTRIES.filter((e) => e.file === ".claude/settings.json");
+  expect(claudeRows).toHaveLength(
     12 + V620_CLAUDE_ASKS.length + OVER_BROAD_CLAUDE_ROOT_ROWS.length,
   );
-  const keys = RETIRED_SETTINGS_ENTRIES.map((e) => `${e.file}|${e.path}|${e.value}`);
+  const keys = claudeRows.map((e) => `${e.file}|${e.path}|${e.value}`);
   expect(keys).toEqual(
     expect.arrayContaining(
       V620_CLAUDE_ASKS.map((value) => `.claude/settings.json|permissions.ask|${value}`),
     ),
   );
-  const earlier = RETIRED_SETTINGS_ENTRIES.filter((e) => e.path === "permissions.allow");
+  const earlier = claudeRows.filter((e) => e.path === "permissions.allow");
   expect(earlier).toHaveLength(12);
 });
 
@@ -1768,6 +1771,183 @@ describe("retired settings entries — find and prune", () => {
     const out = pruneRetiredSettingsEntries(".codex/hooks.json", doc as JsonValue, CODEX_LIST);
     expect(allowOf(out)).toEqual(["keep"]);
   });
+
+  const OC = ".opencode/opencode.json";
+  const STAND_IN = "node .claude/hooks/bkit-retired-stand-in.cjs";
+  const CONSUMER_HOOK = "node scripts/consumer-audit.cjs";
+  const standInRow = {
+    file: ".claude/settings.json",
+    path: "hooks.PreToolUse",
+    value: STAND_IN,
+    hook: true,
+  };
+  const hookTemplate = {
+    hooks: {
+      PreToolUse: [
+        {
+          matcher: "Bash",
+          hooks: [{ type: "command", command: "node .claude/hooks/bkit-gateguard.cjs" }],
+        },
+      ],
+    },
+  };
+  const cmd = (command: string) => ({ type: "command", command });
+
+  it("prunes a retired map key whose value matches and keeps the person's keys", () => {
+    const doc = {
+      permission: {
+        bash: { "*": "allow", "curl *": "ask", "my-tool *": "ask" },
+        read: { "*.env": "ask", "*.pem": "deny" },
+      },
+    };
+    const out = pruneRetiredSettingsEntries(OC, doc as JsonValue) as typeof doc;
+    expect(out.permission.bash).toEqual({ "*": "allow", "my-tool *": "ask" });
+    expect(out.permission.read).toEqual({ "*.pem": "deny" });
+    expect(pruneRetiredSettingsEntries(OC, out as JsonValue)).toEqual(out);
+  });
+
+  it("keeps a retired member or key the rendered template still ships", () => {
+    const mapDoc = { permission: { bash: { "curl *": "ask", "wget *": "ask" } } };
+    const mapTemplate = { permission: { bash: { "curl *": "ask" } } };
+    const mapOut = pruneRetiredSettingsEntries(
+      OC,
+      mapDoc as JsonValue,
+      RETIRED_SETTINGS_ENTRIES,
+      mapTemplate as JsonValue,
+    ) as typeof mapDoc;
+    expect(mapOut.permission.bash).toEqual({ "curl *": "ask" });
+    const mapFound = findRetiredSettingsEntries(OC, mapDoc as JsonValue, mapTemplate as JsonValue);
+    expect(mapFound.retired.map((f) => f.key)).toEqual(["wget *"]);
+
+    const arrDoc = { permissions: { allow: [RETIRED_LINEAR, "mine"] } };
+    const arrTemplate = { permissions: { allow: [RETIRED_LINEAR] } };
+    const arrOut = pruneRetiredSettingsEntries(
+      ".claude/settings.json",
+      arrDoc as JsonValue,
+      RETIRED_SETTINGS_ENTRIES,
+      arrTemplate as JsonValue,
+    );
+    expect(allowOf(arrOut)).toEqual([RETIRED_LINEAR, "mine"]);
+  });
+
+  it("finds a retired curl key and gives no finding for sudo, which the rendered OpenCode template ships as deny", () => {
+    const templatePath = path.join(
+      __dirname,
+      "..",
+      "..",
+      "..",
+      "shared",
+      ".opencode",
+      "opencode.json",
+    );
+    const rendered = JSON.parse(
+      renderOpencodeJson(templatePath, "github", "openrouter", tmpDir),
+    ) as JsonValue;
+    const doc = { permission: { bash: { "curl *": "ask", "sudo *": "deny" } } };
+    const found = findRetiredSettingsEntries(OC, doc as JsonValue, rendered);
+    expect(found.retired.map((f) => f.key)).toEqual(["curl *"]);
+    expect(found.edited).toEqual([]);
+  });
+
+  it("reports a retired map key held with another value as edited and keeps it", () => {
+    const doc = { permission: { bash: { "curl *": "allow", "my-tool *": "ask" } } };
+    const found = findRetiredSettingsEntries(OC, doc as JsonValue);
+    expect(found.retired).toEqual([]);
+    expect(found.edited.map((f) => f.key)).toEqual(["curl *"]);
+    expect(pruneRetiredSettingsEntries(OC, doc as JsonValue)).toEqual(doc);
+  });
+
+  it("keeps a retired map key holding an object or another non-matching value", () => {
+    const doc = { permission: { bash: { "curl *": { nested: "ask" }, "wget *": "allow" } } };
+    expect(pruneRetiredSettingsEntries(OC, doc as JsonValue)).toEqual(doc);
+  });
+
+  it("throws on an injected map-key row the list does not register", () => {
+    const doc = { permission: { bash: { "curl *": "ask" } } };
+    const list = [{ file: OC, path: "permission.bash", key: "curl *", value: "ask" }];
+    expect(() => pruneRetiredSettingsEntries(OC, doc as JsonValue, list)).toThrow(
+      /permission\.bash/,
+    );
+    const inPath = [{ file: OC, path: "permissions.allow", key: "curl *", value: "ask" }];
+    expect(() => findRetiredSettingsEntries(OC, doc as JsonValue, undefined, inPath)).toThrow();
+  });
+
+  it("throws on an injected hook-command row whose command names no bkit hook file", () => {
+    const row = { ...standInRow, value: "node scripts/consumer-audit.cjs" };
+    expect(() =>
+      pruneRetiredSettingsEntries(".claude/settings.json", {} as JsonValue, [row]),
+    ).toThrow(/bkit-\* hook file/);
+  });
+
+  it("prunes a retired hook command from its group and keeps the person's hook beside it", () => {
+    const doc = {
+      hooks: {
+        PreToolUse: [{ matcher: "Bash", hooks: [cmd(STAND_IN), cmd(CONSUMER_HOOK)] }],
+      },
+    };
+    const out = pruneRetiredSettingsEntries(
+      ".claude/settings.json",
+      doc as JsonValue,
+      [standInRow],
+      hookTemplate as JsonValue,
+    ) as typeof doc;
+    expect(out.hooks.PreToolUse).toEqual([{ matcher: "Bash", hooks: [cmd(CONSUMER_HOOK)] }]);
+  });
+
+  it("drops a hook group the retired hook command emptied", () => {
+    const sibling = { matcher: "Bash", hooks: [cmd(CONSUMER_HOOK)] };
+    const doc = { hooks: { PreToolUse: [{ matcher: "Read", hooks: [cmd(STAND_IN)] }, sibling] } };
+    const out = pruneRetiredSettingsEntries(
+      ".claude/settings.json",
+      doc as JsonValue,
+      [standInRow],
+      hookTemplate as JsonValue,
+    ) as typeof doc;
+    expect(out.hooks.PreToolUse).toEqual([sibling]);
+  });
+
+  it("keeps a retired hook command the rendered template still runs under that event", () => {
+    const doc = { hooks: { PreToolUse: [{ matcher: "Bash", hooks: [cmd(STAND_IN)] }] } };
+    const template = { hooks: { PreToolUse: [{ matcher: "Bash", hooks: [cmd(STAND_IN)] }] } };
+    const out = pruneRetiredSettingsEntries(
+      ".claude/settings.json",
+      doc as JsonValue,
+      [standInRow],
+      template as JsonValue,
+    );
+    expect(out).toEqual(doc);
+    const found = findRetiredSettingsEntries(
+      ".claude/settings.json",
+      doc as JsonValue,
+      template as JsonValue,
+      [standInRow],
+    );
+    expect(found.retired).toEqual([]);
+  });
+
+  it("finds a retired hook command under its event and gives no finding for a command that only starts like it", () => {
+    const doc = {
+      hooks: {
+        PreToolUse: [
+          { matcher: "Bash", hooks: [cmd(STAND_IN)] },
+          { matcher: "Read", hooks: [cmd(`${STAND_IN} --extra`)] },
+        ],
+      },
+    };
+    const found = findRetiredSettingsEntries(
+      ".claude/settings.json",
+      doc as JsonValue,
+      hookTemplate as JsonValue,
+      [standInRow],
+    );
+    expect(found.retired).toHaveLength(1);
+    expect(found.retired[0]).toMatchObject({
+      path: "hooks.PreToolUse",
+      value: STAND_IN,
+      hook: true,
+    });
+    expect(found.edited).toEqual([]);
+  });
 });
 
 describe("writeTier2JsonContained — retired settings entries", () => {
@@ -1978,6 +2158,162 @@ describe("writeTier2JsonContained — retired settings entries", () => {
     },
   );
 
+  it("a second file's retired entries join the retired-settings-entry advisory already in the list", () => {
+    const { src, dst } = seed(["Bash(*)", RETIRED_LINEAR]);
+    const ocSrc = path.join(tmpDir, "oc-template.json");
+    const ocDst = path.join(tmpDir, ".opencode", "opencode.json");
+    fs.mkdirSync(path.dirname(ocDst), { recursive: true });
+    fs.writeFileSync(
+      ocSrc,
+      JSON.stringify({ permission: { bash: { "*": "allow" } } }) + "\n",
+      "utf-8",
+    );
+    fs.writeFileSync(
+      ocDst,
+      JSON.stringify({ permission: { bash: { "*": "allow", "curl *": "ask" } } }, null, 2) + "\n",
+      "utf-8",
+    );
+    const advisories: PreflightFinding[] = [];
+    writeTier2JsonContained(src, dst, true, makeWriteSet(), advisories);
+    writeTier2JsonContained(ocSrc, ocDst, true, makeWriteSet(), advisories);
+    const retired = advisories.filter((a) => a.id === "retired-settings-entry");
+    expect(retired).toHaveLength(1);
+    expect(retired[0]!.detect).toContain(".claude/settings.json");
+    expect(retired[0]!.detect).toContain(RETIRED_LINEAR);
+    expect(retired[0]!.detect).toContain(".opencode/opencode.json");
+    expect(retired[0]!.detect).toContain("curl *");
+  });
+
+  describe("a bkit hook the template moved to another event", () => {
+    const MOVED = "node .agents/plugins/bkit/hooks/bkit-rules.cjs";
+    const GATE = "node .agents/plugins/bkit/hooks/bkit-gateguard.cjs";
+    const movedTemplate = {
+      hooks: {
+        SessionStart: [{ hooks: [{ type: "command", command: MOVED }] }],
+        PreToolUse: [{ matcher: "Bash", hooks: [{ type: "command", command: GATE }] }],
+      },
+    };
+    const movedGroup = { matcher: "Bash", hooks: [{ type: "command", command: MOVED }] };
+
+    const partialDoc = { hooks: { PreToolUse: [movedGroup] } };
+    const containedDoc = {
+      hooks: {
+        ...movedTemplate.hooks,
+        PreToolUse: [...movedTemplate.hooks.PreToolUse, movedGroup],
+      },
+    };
+
+    function seedHooks(rel: string, doc: object): { src: string; dst: string } {
+      const src = path.join(tmpDir, "hooks-template.json");
+      const dst = path.join(tmpDir, rel);
+      fs.mkdirSync(path.dirname(dst), { recursive: true });
+      fs.writeFileSync(src, JSON.stringify(movedTemplate) + "\n", "utf-8");
+      fs.writeFileSync(dst, JSON.stringify(doc, null, 2) + "\n", "utf-8");
+      return { src, dst };
+    }
+
+    it("a dry run reports a moved bkit hook as a retired-settings-entry advisory", () => {
+      const { src, dst } = seedHooks(".agents/plugins/bkit/hooks.json", partialDoc);
+      const advisories: PreflightFinding[] = [];
+      writeTier2JsonContained(src, dst, true, makeWriteSet(), advisories);
+      const retired = advisories.filter((a) => a.id === "retired-settings-entry");
+      expect(retired).toHaveLength(1);
+      expect(retired[0]!.detect).toContain(MOVED);
+    });
+
+    it("a real run names the moved bkit hook, its old event and every event the template runs it under", () => {
+      const { src, dst } = seedHooks(".agents/plugins/bkit/hooks.json", partialDoc);
+      const log = vi.spyOn(console, "log").mockImplementation(() => {});
+      try {
+        writeTier2JsonContained(src, dst, false, makeWriteSet());
+        const lines = log.mock.calls.map((c) => c.join(" "));
+        const named = lines.filter((l) => l.includes(MOVED));
+        expect(named).toHaveLength(1);
+        expect(named[0]).toContain("removed");
+        expect(named[0]).toContain("hooks.PreToolUse");
+        expect(named[0]).toContain("SessionStart");
+      } finally {
+        log.mockRestore();
+      }
+    });
+
+    it("a moved bkit hook in .claude/settings.json is named without the grant-keeping advice", () => {
+      const { src, dst } = seedHooks(".claude/settings.json", partialDoc);
+      const log = vi.spyOn(console, "log").mockImplementation(() => {});
+      try {
+        writeTier2JsonContained(src, dst, false, makeWriteSet());
+        const lines = log.mock.calls.map((c) => c.join(" "));
+        expect(
+          lines.filter((l) => l.includes(MOVED)).filter((l) => l.includes("removed")),
+        ).toHaveLength(1);
+        expect(lines.filter((l) => l.includes("settings.local.json"))).toEqual([]);
+      } finally {
+        log.mockRestore();
+      }
+    });
+
+    it("a contained hooks file still loses and reports a moved bkit hook", () => {
+      const { src, dst } = seedHooks(".agents/plugins/bkit/hooks.json", containedDoc);
+      const advisories: PreflightFinding[] = [];
+      writeTier2JsonContained(src, dst, true, makeWriteSet(), advisories);
+      const retired = advisories.filter((a) => a.id === "retired-settings-entry");
+      expect(retired).toHaveLength(1);
+      expect(retired[0]!.detect).toContain(MOVED);
+    });
+  });
+
+  it("a consumer hook beside a moved bkit hook is kept and not reported", () => {
+    const moved = "node .agents/plugins/bkit/hooks/bkit-rules.cjs";
+    const gate = "node .agents/plugins/bkit/hooks/bkit-gateguard.cjs";
+    const mine = "node scripts/my-own-hook.cjs";
+    const src = path.join(tmpDir, "hooks-template.json");
+    const dst = path.join(tmpDir, ".agents", "plugins", "bkit", "hooks.json");
+    fs.mkdirSync(path.dirname(dst), { recursive: true });
+    fs.writeFileSync(
+      src,
+      JSON.stringify({
+        hooks: {
+          SessionStart: [{ hooks: [{ type: "command", command: moved }] }],
+          PreToolUse: [{ matcher: "Bash", hooks: [{ type: "command", command: gate }] }],
+        },
+      }) + "\n",
+      "utf-8",
+    );
+    fs.writeFileSync(
+      dst,
+      JSON.stringify(
+        {
+          hooks: {
+            PreToolUse: [
+              {
+                matcher: "Bash",
+                hooks: [
+                  { type: "command", command: moved },
+                  { type: "command", command: mine },
+                ],
+              },
+            ],
+          },
+        },
+        null,
+        2,
+      ) + "\n",
+      "utf-8",
+    );
+    const advisories: PreflightFinding[] = [];
+    writeTier2JsonContained(src, dst, true, makeWriteSet(), advisories);
+    const retired = advisories.filter((a) => a.id === "retired-settings-entry");
+    expect(retired).toHaveLength(1);
+    expect(retired[0]!.detect).toContain(moved);
+    expect(retired[0]!.detect).not.toContain(mine);
+
+    writeTier2JsonContained(src, dst, false, makeWriteSet());
+    const after = fs.readFileSync(dst, "utf-8");
+    expect(after).toContain(mine);
+    const pre = (JSON.parse(after) as { hooks: Record<string, unknown> }).hooks.PreToolUse;
+    expect(JSON.stringify(pre)).not.toContain(moved);
+  });
+
   it("a retired value held twice is named once, in the printed lines and in the advisory", () => {
     const { src, dst } = seed(["Bash(*)", RETIRED_LINEAR, RETIRED_LINEAR]);
     const advisories: PreflightFinding[] = [];
@@ -1994,12 +2330,78 @@ describe("writeTier2JsonContained — retired settings entries", () => {
   });
 });
 
+describe("reportRetiredSettingsEntries — hook-command rows", () => {
+  const STAND_IN = "node .claude/hooks/bkit-retired-stand-in.cjs";
+  const finding = {
+    file: ".claude/settings.json",
+    path: "hooks.PreToolUse",
+    value: STAND_IN,
+    retired: STAND_IN,
+    hook: true,
+  };
+
+  it("names a retired hook command by its event in the advisory and the removed line, with no grant-keeping advice", () => {
+    const advisories: PreflightFinding[] = [];
+    reportRetiredSettingsEntries(
+      ".claude/settings.json",
+      { retired: [finding], edited: [] },
+      true,
+      advisories,
+      [],
+    );
+    expect(advisories).toHaveLength(1);
+    expect(advisories[0]!.id).toBe("retired-settings-entry");
+    expect(advisories[0]!.detect).toContain(STAND_IN);
+    expect(advisories[0]!.detect).toContain("hooks.PreToolUse");
+
+    const log = vi.spyOn(console, "log").mockImplementation(() => {});
+    try {
+      reportRetiredSettingsEntries(
+        ".claude/settings.json",
+        { retired: [finding], edited: [] },
+        false,
+        undefined,
+        [],
+      );
+      const lines = log.mock.calls.map((c) => c.join(" "));
+      const removed = lines
+        .filter((l) => l.includes(STAND_IN))
+        .filter((l) => l.includes("removed"));
+      expect(removed).toHaveLength(1);
+      expect(removed[0]).toContain("hooks.PreToolUse");
+      expect(lines.filter((l) => l.includes("settings.local.json"))).toEqual([]);
+    } finally {
+      log.mockRestore();
+    }
+  });
+});
+
 describe("retired settings list — shipped settings", () => {
+  it("retired settings list holds the 55 OpenCode bash keys, 2 read keys and the webfetch wildcard", () => {
+    const oc = RETIRED_SETTINGS_ENTRIES.filter((e) => e.file === ".opencode/opencode.json");
+    const bash = oc.filter((e) => e.path === "permission.bash");
+    expect(bash.filter((e) => e.value === "ask")).toHaveLength(46);
+    expect(bash.filter((e) => e.value === "deny")).toHaveLength(9);
+    expect(bash).toHaveLength(55);
+    expect(bash.map((e) => e.key)).toContain("curl *");
+    expect(oc.filter((e) => e.path === "permission.read").map((e) => [e.key, e.value])).toEqual([
+      ["*.env", "ask"],
+      ["*.env.*", "ask"],
+    ]);
+    expect(oc.filter((e) => e.path === "permission.webfetch").map((e) => [e.key, e.value])).toEqual(
+      [["*", "ask"]],
+    );
+  });
+
+  const CLAUDE_NON_ASK_ENTRIES = RETIRED_SETTINGS_ENTRIES.filter(
+    (e) => e.file === ".claude/settings.json" && e.path !== "permissions.ask",
+  );
+
   it("no retired value is in the shipped .bkit/shared/.claude/settings.json at its path", () => {
     const sharedRoot = path.join(__dirname, "..", "..", "..", "shared");
     // A retired `permissions.ask` row counts as absent once the shipped file has no ask key;
     // the ask key itself is checked below.
-    for (const entry of RETIRED_SETTINGS_ENTRIES.filter((e) => e.path !== "permissions.ask")) {
+    for (const entry of CLAUDE_NON_ASK_ENTRIES) {
       const shippedPath = path.join(sharedRoot, entry.file);
       expect(fs.existsSync(shippedPath), `${shippedPath} is not shipped`).toBe(true);
       let node: unknown = JSON.parse(fs.readFileSync(shippedPath, "utf-8"));
@@ -2020,6 +2422,19 @@ describe("retired settings list — shipped settings", () => {
 });
 
 describe("retired settings list — docs/migrations.md", () => {
+  type RetiredEntry = (typeof RETIRED_SETTINGS_ENTRIES)[number];
+
+  function retiredEntryName(entry: RetiredEntry): string {
+    return entry.key ?? entry.value;
+  }
+
+  function migrationsRowFor(migrations: string, entry: RetiredEntry): string | undefined {
+    const named = retiredEntryName(entry);
+    return migrations
+      .split("\n")
+      .find((l) => l.includes(named) && (entry.key === undefined || l.includes(entry.file)));
+  }
+
   it("every entry on the retired settings list has a docs/migrations.md row naming its source tags", () => {
     const migrations = fs.readFileSync(
       path.join(__dirname, "..", "..", "..", "..", "docs", "migrations.md"),
@@ -2027,8 +2442,9 @@ describe("retired settings list — docs/migrations.md", () => {
     );
     expect(RETIRED_SETTINGS_ENTRIES.length).toBeGreaterThan(0);
     for (const entry of RETIRED_SETTINGS_ENTRIES) {
-      const row = migrations.split("\n").find((l) => l.includes(entry.value));
-      expect(row, `no docs/migrations.md row names ${entry.value}`).toBeDefined();
+      const named = retiredEntryName(entry);
+      const row = migrationsRowFor(migrations, entry);
+      expect(row, `no docs/migrations.md row names ${named}`).toBeDefined();
       expect(row).toContain(entry.file);
       expect(row).toMatch(/v\d+\.\d+\.\d+/);
     }
diff --git a/.bkit/core/engine/install/write.ts b/.bkit/core/engine/install/write.ts
index 292277789..8ef7adebc 100644
--- a/.bkit/core/engine/install/write.ts
+++ b/.bkit/core/engine/install/write.ts
@@ -301,12 +301,74 @@ function mergeManagedList(base: JsonValue[], override: JsonValue[]): JsonValue[]
   return [...override, ...extras];
 }
 
+/** A `bkit-*` hook command stripped from `event` because the template runs its file under `targets`. */
+interface MovedBkitHook {
+  event: string;
+  command: string;
+  targets: string[];
+}
+
+/**
+ * Strip the commands `isStripped` accepts from the hook groups of one event (`hooks[]` entries
+ * and a top-level `command`). A group left with no command is dropped; every other hook stays.
+ */
+function stripHookCommands(
+  entries: readonly JsonValue[],
+  isStripped: (command: string) => boolean,
+  onStrip?: (command: string) => void,
+): { entries: JsonValue[]; changed: boolean } {
+  let changed = false;
+  const next: JsonValue[] = [];
+  const hit = (command: string): boolean => {
+    const stripped = isStripped(command);
+    if (stripped) onStrip?.(command);
+    return stripped;
+  };
+  for (const entry of entries) {
+    if (!isPlainObject(entry)) {
+      next.push(entry);
+      continue;
+    }
+    if (Array.isArray(entry.hooks)) {
+      const keptHooks = entry.hooks.filter(
+        (h) => !(isPlainObject(h) && typeof h.command === "string" && hit(h.command)),
+      );
+      const topStripped = typeof entry.command === "string" && hit(entry.command);
+      if (keptHooks.length !== entry.hooks.length || topStripped) {
+        changed = true;
+        if (keptHooks.length > 0) {
+          const updated: { [k: string]: JsonValue } = { ...entry, hooks: keptHooks };
+          if (topStripped) delete updated.command;
+          next.push(updated);
+        } else if (!topStripped && typeof entry.command === "string") {
+          const updated: { [k: string]: JsonValue } = { ...entry };
+          delete updated.hooks;
+          next.push(updated);
+        }
+        continue;
+      }
+      next.push(entry);
+      continue;
+    }
+    if (typeof entry.command === "string" && hit(entry.command)) {
+      changed = true;
+      continue;
+    }
+    next.push(entry);
+  }
+  return { entries: next, changed };
+}
+
 /**
  * Strip `bkit-*` hook commands from `doc.hooks.<event>` when `template.hooks` places that
  * exact `bkit-*` hook file under another event and no longer under `<event>`. Emptied groups
  * are dropped; consumer-added hooks in the same or sibling groups stay intact.
  */
-function pruneMovedBkitHooks(doc: JsonValue, template: JsonValue): JsonValue {
+function pruneMovedBkitHooks(
+  doc: JsonValue,
+  template: JsonValue,
+  moved?: MovedBkitHook[],
+): JsonValue {
   if (!isPlainObject(doc) || !isPlainObject(template)) return doc;
   if (!isPlainObject(doc.hooks) || !isPlainObject(template.hooks)) return doc;
 
@@ -343,40 +405,17 @@ function pruneMovedBkitHooks(doc: JsonValue, template: JsonValue): JsonValue {
         file !== undefined && allTemplateHookFiles.has(file) && !(keepInEvent?.has(file) ?? false)
       );
     };
-    let eventChanged = false;
-    const nextEntries: JsonValue[] = [];
-    for (const entry of existingEntries) {
-      if (!isPlainObject(entry)) {
-        nextEntries.push(entry);
-        continue;
-      }
-      if (Array.isArray(entry.hooks)) {
-        const filteredHooks = entry.hooks.filter(
-          (h) => !(isPlainObject(h) && typeof h.command === "string" && isMovedCommand(h.command)),
-        );
-        const topMoved = typeof entry.command === "string" && isMovedCommand(entry.command);
-        if (filteredHooks.length !== entry.hooks.length || topMoved) {
-          eventChanged = true;
-          if (filteredHooks.length > 0) {
-            const updated: { [k: string]: JsonValue } = { ...entry, hooks: filteredHooks };
-            if (topMoved) delete updated.command;
-            nextEntries.push(updated);
-          } else if (!topMoved && typeof entry.command === "string") {
-            const updated: { [k: string]: JsonValue } = { ...entry };
-            delete updated.hooks;
-            nextEntries.push(updated);
-          }
-          continue;
-        }
-        nextEntries.push(entry);
-        continue;
-      }
-      if (typeof entry.command === "string" && isMovedCommand(entry.command)) {
-        eventChanged = true;
-        continue;
-      }
-      nextEntries.push(entry);
-    }
+    const stripped = stripHookCommands(existingEntries, isMovedCommand, (command) =>
+      moved?.push({
+        event,
+        command,
+        targets: [...templateFilesByEvent]
+          .filter(([, files]) => files.has(bkitHookFile(command) ?? ""))
+          .map(([e]) => e),
+      }),
+    );
+    const eventChanged = stripped.changed;
+    const nextEntries = stripped.entries;
     if (!eventChanged) {
       setOwnProperty(nextHooksMap, event, existingEntries);
       continue;
@@ -466,10 +505,14 @@ export function trackerEntryInSync(existing: JsonValue | undefined, owned: JsonV
 export interface RetiredSettingsEntry {
   /** Repo-relative path of the JSON file. */
   file: string;
-  /** Dotted path to the array that held the entry. */
+  /** Dotted path to the array (member row, hook-command row) or object (map-key row) that held the entry. */
   path: string;
-  /** The exact string the release shipped. */
+  /** Map-key row: the key the release shipped in the object at `path`. */
+  key?: string;
+  /** The exact string the release shipped: an array member, the value held under `key`, or a hook command. */
   value: string;
+  /** Hook-command row: `path` is `hooks.<event>` and `value` the exact hook command. */
+  hook?: boolean;
 }
 
 /** The `rm` root-delete commands with a `/*` root that v6.2.0 shipped as host deny rows. */
@@ -477,79 +520,57 @@ const OVER_BROAD_ROOT_RM_ARGS: readonly string[] = ["rm -rf", "rm -fr"].flatMap(
   ["/*", "~/*", "$HOME/*", "${HOME}/*"].map((root) => `${rm} ${root}`),
 );
 
-/**
- * Exact `"deny"` and `"ask"` keys a release shipped in `.opencode/opencode.json`
- * `permission.bash` and a later one dropped, pruned by `reconcileOpencodeJson` unless the
- * template still ships the key. Register: docs/migrations.md.
- */
-export const RETIRED_OPENCODE_BASH_ENTRIES: Readonly<Record<string, "deny" | "ask">> = {
-  ...Object.fromEntries(
-    [
-      "sudo *",
-      "doas *",
-      "brew install*",
-      "pnpm publish*",
-      "npm publish*",
-      "bun publish*",
-      "curl *",
-      "wget *",
-      "git push*",
-      "git -* push*",
-      "git push * --force-with-lease*",
-      "git reset*",
-      "git -* reset*",
-      "git reset --hard*",
-      "git clean -fd*",
-      "git clean -fdx*",
-      "git filter-branch*",
-      "git checkout -- .*",
-      "git restore .*",
-      "git stash*",
-      "git -* stash*",
-      "git stash drop*",
-      "git stash clear*",
-      "git rebase -i*",
-      "gh repo delete*",
-      "gh pr close*",
-      "gh pr merge*",
-      "gh release delete*",
-      "git reset *--hard*",
-      "git -* reset *--hard*",
-      "git clean -*f*",
-      "git checkout *.",
-      "git checkout * . *",
-      "git restore *.",
-      "git restore * . *",
-      "git rebase * -i",
-      "git rebase * -i *",
-      "git rebase *--interactive*",
-      "git * --no-verify",
-      "git * --no-verify *",
-      "git commit -n*",
-      "git commit * -n",
-      "git commit * -n *",
-      "*bkit*tests jump*",
-      "*cli.js tests jump*",
-      "*cli.ts tests jump*",
-    ].map((key) => [key, "ask" as const]),
-  ),
-  // v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
-  ...Object.fromEntries(
-    ["chmod -R 777 /*", ...OVER_BROAD_ROOT_RM_ARGS].map((key) => [key, "deny" as const]),
-  ),
-};
-
-/**
- * Exact `"ask"` keys a release shipped in `.opencode/opencode.json` `permission.read` and
- * `permission.webfetch` and a later one dropped, pruned by `reconcileOpencodeJson` unless the
- * template still ships the key. Register: docs/migrations.md.
- */
-export const RETIRED_OPENCODE_PERMISSION_ENTRIES: Readonly<
-  Record<"read" | "webfetch", Readonly<Record<string, "ask">>>
-> = {
-  read: { "*.env": "ask", "*.env.*": "ask" },
-  webfetch: { "*": "ask" },
-};
+const OPENCODE_FILE = ".opencode/opencode.json";
+
+/** The `permission.bash` keys v6.2.0 and earlier shipped as `"ask"` rows. */
+const OPENCODE_ASK_BASH_KEYS: readonly string[] = [
+  "sudo *",
+  "doas *",
+  "brew install*",
+  "pnpm publish*",
+  "npm publish*",
+  "bun publish*",
+  "curl *",
+  "wget *",
+  "git push*",
+  "git -* push*",
+  "git push * --force-with-lease*",
+  "git reset*",
+  "git -* reset*",
+  "git reset --hard*",
+  "git clean -fd*",
+  "git clean -fdx*",
+  "git filter-branch*",
+  "git checkout -- .*",
+  "git restore .*",
+  "git stash*",
+  "git -* stash*",
+  "git stash drop*",
+  "git stash clear*",
+  "git rebase -i*",
+  "gh repo delete*",
+  "gh pr close*",
+  "gh pr merge*",
+  "gh release delete*",
+  "git reset *--hard*",
+  "git -* reset *--hard*",
+  "git clean -*f*",
+  "git checkout *.",
+  "git checkout * . *",
+  "git restore *.",
+  "git restore * . *",
+  "git rebase * -i",
+  "git rebase * -i *",
+  "git rebase *--interactive*",
+  "git * --no-verify",
+  "git * --no-verify *",
+  "git commit -n*",
+  "git commit * -n",
+  "git commit * -n *",
+  "*bkit*tests jump*",
+  "*cli.js tests jump*",
+  "*cli.ts tests jump*",
+];
 
 /** Every `permissions.ask` row the v6.2.0 release shipped in `.claude/settings.json`. */
 const V620_CLAUDE_ASK_ROWS: readonly string[] = [
@@ -597,6 +618,27 @@ const V620_CLAUDE_ASK_ROWS: readonly string[] = [
 ];
 
 export const RETIRED_SETTINGS_ENTRIES: readonly RetiredSettingsEntry[] = [
+  // OpenCode, shipped through v6.2.0, dropped in v6.3.0: the template ships no ask row.
+  ...OPENCODE_ASK_BASH_KEYS.map((key) => ({
+    file: OPENCODE_FILE,
+    path: "permission.bash",
+    key,
+    value: "ask",
+  })),
+  // OpenCode, v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
+  ...["chmod -R 777 /*", ...OVER_BROAD_ROOT_RM_ARGS].map((key) => ({
+    file: OPENCODE_FILE,
+    path: "permission.bash",
+    key,
+    value: "deny",
+  })),
+  ...["*.env", "*.env.*"].map((key) => ({
+    file: OPENCODE_FILE,
+    path: "permission.read",
+    key,
+    value: "ask",
+  })),
+  { file: OPENCODE_FILE, path: "permission.webfetch", key: "*", value: "ask" },
   // v6.2.0, dropped in v6.3.0: the shipped permission files carry no ask rule.
   ...V620_CLAUDE_ASK_ROWS.map((value) => ({
     file: ".claude/settings.json",
@@ -642,14 +684,21 @@ const REGISTERED_RETIRED_ENTRIES: ReadonlySet<RetiredSettingsEntry> = new Set(
 );
 
 /**
- * Arbitrary caller-supplied entries may retire `permissions.allow` only; an exact bkit-shipped
- * entry registered in `RETIRED_SETTINGS_ENTRIES` may also retire a superseded `permissions.deny`
- * or `permissions.ask` row.
+ * A caller-supplied member row may retire `permissions.allow` only, and a caller-supplied
+ * hook-command row only a `bkit-*` hook file under `hooks.<event>`; a row registered in
+ * `RETIRED_SETTINGS_ENTRIES` may also retire a superseded deny, ask or map-key entry.
  */
 function assertRetirableEntry(entry: RetiredSettingsEntry): void {
-  if (entry.path !== "permissions.allow" && !REGISTERED_RETIRED_ENTRIES.has(entry)) {
+  if (REGISTERED_RETIRED_ENTRIES.has(entry)) return;
+  if (entry.hook === true) {
+    if (/^hooks\.[^.]+$/.test(entry.path) && bkitHookFile(entry.value) !== undefined) return;
+    throw new Error(
+      `[bkit] retired hook command "${entry.value}" names ${entry.path}; only a bkit-* hook file under hooks.<event> can be retired`,
+    );
+  }
+  if (entry.key !== undefined || entry.path !== "permissions.allow") {
     throw new Error(
-      `[bkit] retired settings entry "${entry.value}" names ${entry.path}; only permissions.allow entries can be retired`,
+      `[bkit] retired settings entry "${entry.key ?? entry.value}" names ${entry.path}; only permissions.allow entries can be retired`,
     );
   }
 }
@@ -659,27 +708,65 @@ function matchesRetiredFile(rel: string, file: string): boolean {
   return norm === file || norm.endsWith("/" + file);
 }
 
-function arrayAt(doc: JsonValue | undefined, dotted: string): JsonValue[] | undefined {
+function valueAt(doc: JsonValue | undefined, dotted: string): JsonValue | undefined {
   let cur: JsonValue | undefined = doc;
   for (const key of dotted.split(".")) {
-    if (cur === null || typeof cur !== "object" || Array.isArray(cur)) return undefined;
-    cur = (cur as { [k: string]: JsonValue })[key];
+    if (!isPlainObject(cur)) return undefined;
+    cur = Object.hasOwn(cur, key) ? cur[key] : undefined;
   }
+  return cur;
+}
+
+function arrayAt(doc: JsonValue | undefined, dotted: string): JsonValue[] | undefined {
+  const cur = valueAt(doc, dotted);
   return Array.isArray(cur) ? cur : undefined;
 }
 
+function objectAt(
+  doc: JsonValue | undefined,
+  dotted: string,
+): { [k: string]: JsonValue } | undefined {
+  const cur = valueAt(doc, dotted);
+  return isPlainObject(cur) ? cur : undefined;
+}
+
+/** True when the rendered template ships the row's member, key or hook command at its path. */
+function templateShips(template: JsonValue | undefined, entry: RetiredSettingsEntry): boolean {
+  if (template === undefined) return false;
+  if (entry.key !== undefined) {
+    const map = objectAt(template, entry.path);
+    return map !== undefined && Object.hasOwn(map, entry.key);
+  }
+  const held = arrayAt(template, entry.path);
+  if (held === undefined) return false;
+  if (entry.hook === true) {
+    return held.some((g) => isPlainObject(g) && groupCommands(g).includes(entry.value));
+  }
+  return held.includes(entry.value);
+}
+
 export interface RetiredSettingsFinding {
   file: string;
   path: string;
+  /** Map-key finding: the retired key. */
+  key?: string;
+  /** The member, the value held under `key`, or the hook command. */
   value: string;
+  /** The value the retired row names. */
   retired: string;
+  /** Hook-command finding (a retired row or a moved bkit hook). */
+  hook?: boolean;
+  /** A moved bkit hook: the events the template runs its file under. */
+  movedTo?: string[];
 }
 
 const retiredStem = (entry: RetiredSettingsEntry): string => entry.value.replace(/\*$/, "");
 
 /**
- * Retired entries still present (`retired`), and entries that only start like one
- * (`edited`: kept, each reported once against the retired entry with the longest stem).
+ * Retired entries still present (`retired`), and entries that only start like one or hold a
+ * retired key under another value (`edited`: kept, each reported once against the retired
+ * entry with the longest stem). A member, key or hook command the rendered `template` ships
+ * at the path gives no finding.
  */
 export function findRetiredSettingsEntries(
   rel: string,
@@ -691,11 +778,11 @@ export function findRetiredSettingsEntries(
   const edited: RetiredSettingsFinding[] = [];
   for (const entry of list) assertRetirableEntry(entry);
   const forFile = list.filter((e) => matchesRetiredFile(rel, e.file));
-  for (const dotted of new Set(forFile.map((e) => e.path))) {
+  const members = forFile.filter((e) => e.key === undefined && e.hook !== true);
+  for (const dotted of new Set(members.map((e) => e.path))) {
     const held = arrayAt(doc, dotted);
     if (!held) continue;
-    const onPath = forFile.filter((e) => e.path === dotted);
-    const shipped = template === undefined ? [] : (arrayAt(template, dotted) ?? []);
+    const onPath = members.filter((e) => e.path === dotted);
     for (const item of held) {
       if (typeof item !== "string") continue;
       const finding = (e: RetiredSettingsEntry) => ({
@@ -706,56 +793,109 @@ export function findRetiredSettingsEntries(
       });
       const exact = onPath.find((e) => e.value === item);
       if (exact) {
-        retired.push(finding(exact));
+        if (!templateShips(template, exact)) retired.push(finding(exact));
         continue;
       }
-      if (shipped.includes(item)) continue;
+      if (template !== undefined && (arrayAt(template, dotted) ?? []).includes(item)) continue;
       const like = onPath
         .filter((e) => item.startsWith(retiredStem(e)))
         .sort((a, b) => retiredStem(b).length - retiredStem(a).length)[0];
       if (like) edited.push(finding(like));
     }
   }
+  for (const entry of forFile) {
+    if (entry.key !== undefined) {
+      const map = objectAt(doc, entry.path);
+      if (!map || !Object.hasOwn(map, entry.key) || templateShips(template, entry)) continue;
+      const held = map[entry.key]!;
+      const finding = {
+        file: entry.file,
+        path: entry.path,
+        key: entry.key,
+        value: typeof held === "string" ? held : JSON.stringify(held),
+        retired: entry.value,
+      };
+      (held === entry.value ? retired : edited).push(finding);
+    } else if (entry.hook === true) {
+      const groups = arrayAt(doc, entry.path) ?? [];
+      const present = groups.some(
+        (g) => isPlainObject(g) && groupCommands(g).includes(entry.value),
+      );
+      if (!present || templateShips(template, entry)) continue;
+      retired.push({
+        file: entry.file,
+        path: entry.path,
+        value: entry.value,
+        retired: entry.value,
+        hook: true,
+      });
+    }
+  }
   return { retired, edited };
 }
 
+const findingLabel = (e: RetiredSettingsFinding): string =>
+  e.key === undefined ? `"${e.value}"` : `"${e.key}": "${e.value}"`;
+
 /**
- * Report what {@link writeTier2JsonContained} found, naming each retired value once. A
- * `bkit check` dry run gets one advisory; any other run prints one line per removed entry
- * and then, once for the file, how to keep a removed grant. A look-alike is printed only
- * when no advisory list is passed (`bkit upgrade`), so one upgrade run names it once and
- * `bkit check` / `bkit install` never report it.
+ * Report what {@link writeTier2JsonContained} or `reconcileOpencodeJson` found, naming each
+ * retired entry once. A `bkit check` dry run adds the file's entries to the one
+ * `retired-settings-entry` advisory; any other run prints one line per removed entry and
+ * then, once for the file, how to keep a removed `.claude/settings.json` grant. A look-alike
+ * or a retired key held with another value is printed only when no advisory list is passed
+ * (`bkit upgrade`), so one upgrade run names it once and `bkit check` / `bkit install` never
+ * report it.
  */
-function reportRetiredSettingsEntries(
+export function reportRetiredSettingsEntries(
   dstPath: string,
   found: { retired: RetiredSettingsFinding[]; edited: RetiredSettingsFinding[] },
   dryRun: boolean,
   advisories: PreflightFinding[] | undefined,
   derivedKeep: readonly string[],
 ): void {
-  const retired = [...new Map(found.retired.map((e) => [e.value, e])).values()];
+  const retired = [
+    ...new Map(
+      found.retired.map((e) => [[e.file, e.path, e.key ?? "", e.value].join("\0"), e]),
+    ).values(),
+  ];
+  const named = (e: RetiredSettingsFinding): string =>
+    e.movedTo
+      ? `${findingLabel(e)} (${e.path}, now ${e.movedTo.join(", ")})`
+      : `${findingLabel(e)} (${e.path})`;
   if (dryRun && advisories) {
     if (retired.length === 0) return;
+    const detect = `${dstPath}: retired entries bkit removes: ${retired.map(named).join(", ")}.`;
+    const held = advisories.find((a) => a.id === "retired-settings-entry");
+    if (held) {
+      held.detect = `${held.detect} ${detect}`;
+      return;
+    }
     advisories.push({
       id: "retired-settings-entry",
       severity: "advisory",
-      detect: `${dstPath}: retired entries bkit removes: ${retired.map((e) => `"${e.value}" (${e.path})`).join(", ")}.`,
+      detect,
       action: "Run bkit upgrade to remove a retired entry.",
     });
     return;
   }
   for (const e of retired) {
+    const what = e.movedTo
+      ? `a hook bkit now runs under ${e.movedTo.join(", ")}`
+      : "an entry bkit retired";
     console.log(
-      dryRun
-        ? `[bkit] ${e.file}: would remove "${e.value}" from ${e.path}, an entry bkit retired.`
-        : `[bkit] ${e.file}: removed "${e.value}" from ${e.path}, an entry bkit retired.`,
+      `[bkit] ${e.file}: ${dryRun ? "would remove" : "removed"} ${findingLabel(e)} from ${e.path}, ${what}.`,
     );
   }
-  if (retired.length > 0) console.log(keepRemovedGrantAdvice(retired, derivedKeep, dryRun));
+  const grants = retired.filter(
+    (e) => e.key === undefined && e.hook !== true && e.file === ".claude/settings.json",
+  );
+  if (grants.length > 0) console.log(keepRemovedGrantAdvice(grants, derivedKeep, dryRun));
   if (advisories) return;
   for (const e of found.edited) {
     console.warn(
-      `[bkit] ${e.file}: ${e.path} holds "${e.value}", which starts like the retired entry "${e.retired}"; bkit removes exact matches only, so it is kept.`,
+      e.key === undefined
+        ? `[bkit] ${e.file}: ${e.path} holds "${e.value}", which starts like the retired entry "${e.retired}"; bkit removes exact matches only, so it is kept.`
+        : `[bkit] ${e.file}: ${e.path} holds ${findingLabel(e)}, another value than the retired "${e.key}": "${e.retired}"; bkit removes exact matches only, so it is kept.`,
     );
   }
 }
@@ -803,28 +943,46 @@ function keepRemovedGrantAdvice(
   return `[bkit] ${retired[0]!.file}: ${parts.join(" ")}`;
 }
 
-/** The document without the exact retired strings; a document holding none comes back as is. */
+/**
+ * The document without the exact retired entries (members, map keys holding the retired value,
+ * hook commands); a document holding none comes back as is. With a rendered `template`, a
+ * member, key or hook command it ships at the row's path stays, and a hook-command row only
+ * acts when a template is passed.
+ */
 export function pruneRetiredSettingsEntries(
   rel: string,
   doc: JsonValue,
   list: readonly RetiredSettingsEntry[] = RETIRED_SETTINGS_ENTRIES,
+  template?: JsonValue,
 ): JsonValue {
   let out = doc;
   for (const entry of list) {
     assertRetirableEntry(entry);
     if (!matchesRetiredFile(rel, entry.file)) continue;
+    if (entry.hook === true && template === undefined) continue;
+    if (templateShips(template, entry)) continue;
     const keys = entry.path.split(".");
     const walk = (node: JsonValue, i: number): JsonValue => {
-      if (node === null || typeof node !== "object" || Array.isArray(node)) return node;
-      const obj = node as { [k: string]: JsonValue };
-      const child = obj[keys[i]!];
+      if (!isPlainObject(node)) return node;
+      const child = Object.hasOwn(node, keys[i]!) ? node[keys[i]!] : undefined;
       if (child === undefined) return node;
       if (i === keys.length - 1) {
-        if (!Array.isArray(child) || !child.includes(entry.value)) return node;
-        return { ...obj, [keys[i]!]: child.filter((x) => x !== entry.value) };
+        if (entry.key !== undefined) {
+          if (!isPlainObject(child) || !Object.hasOwn(child, entry.key)) return node;
+          if (child[entry.key] !== entry.value) return node;
+          const rest = Object.entries(child).filter(([k]) => k !== entry.key);
+          return { ...node, [keys[i]!]: Object.fromEntries(rest) };
+        }
+        if (!Array.isArray(child)) return node;
+        if (entry.hook === true) {
+          const stripped = stripHookCommands(child, (c) => c === entry.value);
+          return stripped.changed ? { ...node, [keys[i]!]: stripped.entries } : node;
+        }
+        if (!child.includes(entry.value)) return node;
+        return { ...node, [keys[i]!]: child.filter((x) => x !== entry.value) };
       }
       const next = walk(child, i + 1);
-      return next === child ? node : { ...obj, [keys[i]!]: next };
+      return next === child ? node : { ...node, [keys[i]!]: next };
     };
     out = walk(out, 0);
   }
@@ -889,9 +1047,17 @@ export function writeTier2JsonContained(
   const existing = existingRead.value as Record<string, JsonValue>;
 
   // Take back entries a release retired and strip bkit hooks moved to another event.
-  const liveList = RETIRED_SETTINGS_ENTRIES.filter((e) => !derivedKeep.includes(e.value));
-  const settingsPruned = pruneRetiredSettingsEntries(dstPath, existing as JsonValue, liveList);
-  const pruned = pruneMovedBkitHooks(settingsPruned, template as JsonValue);
+  const liveList = RETIRED_SETTINGS_ENTRIES.filter(
+    (e) => matchesRetiredFile(dstPath, e.file) && !derivedKeep.includes(e.value),
+  );
+  const settingsPruned = pruneRetiredSettingsEntries(
+    dstPath,
+    existing as JsonValue,
+    liveList,
+    template as JsonValue,
+  );
+  const moved: MovedBkitHook[] = [];
+  const pruned = pruneMovedBkitHooks(settingsPruned, template as JsonValue, moved);
   const prunedChanged = JSON.stringify(pruned) !== JSON.stringify(existing);
   const found = findRetiredSettingsEntries(
     dstPath,
@@ -899,6 +1065,16 @@ export function writeTier2JsonContained(
     template as JsonValue,
     liveList,
   );
+  for (const m of moved) {
+    found.retired.push({
+      file: dstPath,
+      path: `hooks.${m.event}`,
+      value: m.command,
+      retired: m.command,
+      hook: true,
+      movedTo: m.targets,
+    });
+  }
 
   // A contained template needs no merge: the pruned document keeps the file's own order.
   // Otherwise deep-merge with the existing file as base and the template winning conflicts.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 06de7cbaa..0b13e4617 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -232,3 +232,5 @@
 {"schema":3,"ts":1797681487333,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":23,"lastConfirmed":1797681487333}
 {"schema":3,"ts":1797721090771,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":24,"lastConfirmed":1797721090771}
 {"schema":3,"ts":1797721494834,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":27,"lastConfirmed":1797721494834}
+{"schema":3,"ts":1797725018220,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":24,"lastConfirmed":1797725018220}
+{"schema":3,"ts":1797731326212,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":14,"lastConfirmed":1797731326212}
diff --git a/.bkit/install.md b/.bkit/install.md
index d5b6e7e70..3ba430c57 100644
--- a/.bkit/install.md
+++ b/.bkit/install.md
@@ -230,7 +230,7 @@ In this example, `hooks.SessionStart` is bkit-declared scope (from the template)
 
 - Consumer keys outside the template tree survive every `bkit install` byte-identically.
 - `bkit install` uses `deepContains(template, consumer)`, which checks that every template leaf is present. On drift, it deep-merges with the template winning, and consumer-only siblings are preserved.
-- Lists merge too. A list of plain values (such as `permissions.allow`) keeps the template's entries in template order, then appends consumer-only entries. Before the merge, bkit removes each exact entry on its retired list (`RETIRED_SETTINGS_ENTRIES`, registered in `docs/migrations.md`), and the install or upgrade output names each entry it removed, then says once per file how to keep a removed grant: in your personal `.claude/settings.local.json`, or, for an MCP connector grant (`mcp__claude_ai_<server>__…`), for the whole team, by listing its server in the `mcp-servers` block of `.agents/context.md`. bkit then derives `mcp__claude_ai_<server>__*` for Claude, which pre-approves every tool on that server, reads and writes (§ MCP servers in `.bkit/providers.md`). A removed grant that the server wildcard derived from that block covers is named as covered by it instead. `bkit check` reports a retired entry still held as a `retired-settings-entry` advisory. When the file already holds the whole template, bkit removes those entries without a merge, so key and entry order stay as they are. An entry that only starts like a retired entry is kept, and only `bkit upgrade` warns about it, once per run. A retired value that the `mcp-servers` block derives is kept and not reported. Only `permissions.allow` entries may be listed; any other path throws. A list of objects (hook groups) replaces a consumer group that holds a hook `command` the template group also holds, and keeps every other consumer group after the template's groups. Before `deepContains` and during merge, bkit also strips any `bkit-*` hook entry whose template moved it to another event (such as `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json`), dropping emptied groups while keeping consumer hooks. A second install is a no-op.
+- Lists merge too. A list of plain values (such as `permissions.allow`) keeps the template's entries in template order, then appends consumer-only entries. Before the merge, bkit removes each exact entry on one retired list (`RETIRED_SETTINGS_ENTRIES`, registered in `docs/migrations.md`) from every merged JSON file: a string in an array (`permissions.allow`, `permissions.ask`, `permissions.deny` of `.claude/settings.json`), a key of a map held with the retired value (`permission.bash`, `permission.read`, `permission.webfetch` of `.opencode/opencode.json`), or a `bkit-*` hook command under `hooks.<event>`. A member, key or hook command the rendered template still ships at that path stays. The install or upgrade output names each entry it removed, then says once per `.claude/settings.json` how to keep a removed grant: in your personal `.claude/settings.local.json`, or, for an MCP connector grant (`mcp__claude_ai_<server>__…`), for the whole team, by listing its server in the `mcp-servers` block of `.agents/context.md`. bkit then derives `mcp__claude_ai_<server>__*` for Claude, which pre-approves every tool on that server, reads and writes (§ MCP servers in `.bkit/providers.md`). A removed grant that the server wildcard derived from that block covers is named as covered by it instead. `bkit check` reports a retired entry still held, on any host file, in one `retired-settings-entry` advisory naming each file. When the file already holds the whole template, bkit removes those entries without a merge, so key and entry order stay as they are. An entry that only starts like a retired entry, or a retired key held with another value, is kept, and only `bkit upgrade` warns about it, once per run. A retired value that the `mcp-servers` block derives is kept and not reported. A caller-supplied list may retire `permissions.allow` members only, and a caller-supplied hook-command row must name a `bkit-*` hook file; any other row must be registered in `RETIRED_SETTINGS_ENTRIES`, or it throws. A list of objects (hook groups) replaces a consumer group that holds a hook `command` the template group also holds, and keeps every other consumer group after the template's groups. Before `deepContains` and during merge, bkit also strips any `bkit-*` hook entry whose template moved it to another event (such as `bkit-rules.cjs` moving from `PreToolUse` to `SessionStart` in `.agents/plugins/bkit/hooks.json`), dropping emptied groups while keeping consumer hooks; a moved hook is reported like a retired entry. A second install is a no-op.
 - `bkit check` surfaces the `tier2-json-drift` advisory when `deepContains` fails, and exits 1 (CI drift gate). It writes nothing. The consumer reviews and re-runs `bkit install` to reconverge.
 - `.cursor/hooks.json` uses Cursor v1 keyed-object schema: `{"version": 1, "hooks": {"sessionStart": [...], "sessionStop": [...]}}`.
 
diff --git a/.bkit/version b/.bkit/version
index ff8e3310c..7a6f76e1a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -206,7 +206,7 @@
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
     ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
-    ".bkit/install.md": "40e27ea41e0847f0e3f8e4725e76f7b15a0d83c51ce3911846c85b12b306000e",
+    ".bkit/install.md": "55bb97d0c42554e55fd5943532b181f552bfd03296bb30e4b924edee3815cdfc",
     ".bkit/jsonl.md": "60052792d849cfd4731714c21e04012dcd6d6d5b3fe8c3a2bb66302d9ee983ab",
     ".bkit/providers.md": "57a52180cc5faf0fa46e4a384af6e954937b5b8b07b10bd422f03ebf7fb753a8",
     ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
diff --git a/DETAILS.md b/DETAILS.md
index dfc6be7e5..6a1d6cbc3 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -350,7 +350,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2763 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>527 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>316 symbols · 14 files<br/>1 open finding"]
diff --git a/dist/commands/install/upgrade.js b/dist/commands/install/upgrade.js
index ac5309f62..c41d04c88 100644
--- a/dist/commands/install/upgrade.js
+++ b/dist/commands/install/upgrade.js
@@ -574,7 +574,9 @@ export async function runUpgradeCommand(upgradeFlags) {
                 const upgradeWs = { writes: [] };
                 for (const provider of otherProviders) {
                     const rendered = renderOpencodeJson(jsonSrc, upgradeTracker, provider, process.cwd());
-                    reconcileOpencodeJson(rendered, OPENCODE_JSON_DST, upgradeFlags.dryRun, upgradeWs);
+                    reconcileOpencodeJson(rendered, OPENCODE_JSON_DST, upgradeFlags.dryRun, upgradeWs, {
+                        reportRetired: false,
+                    });
                 }
                 for (const w of upgradeWs.writes) {
                     console.log(`${LOG_PREFIX}${upgradeFlags.dryRun ? " [dry-run]" : ""} upgrade: additional provider ${w.path}`);
diff --git a/dist/install/modules/opencode.js b/dist/install/modules/opencode.js
index d2b8d028a..56f305137 100644
--- a/dist/install/modules/opencode.js
+++ b/dist/install/modules/opencode.js
@@ -2,7 +2,7 @@
 // the provider-templated `opencode.json`.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { writeTier2, deepMergeJson, ensureDir, isJsonObject, mergeTrackerEntry, RETIRED_OPENCODE_BASH_ENTRIES, RETIRED_OPENCODE_PERMISSION_ENTRIES, } from "../write.js";
+import { writeTier2, deepMergeJson, ensureDir, isJsonObject, mergeTrackerEntry, RETIRED_SETTINGS_ENTRIES, findRetiredSettingsEntries, pruneRetiredSettingsEntries, reportRetiredSettingsEntries, } from "../write.js";
 import { buildOpencodeShellPermissions } from "../shell-permissions.js";
 import { stampManagedVersion } from "../version-file.js";
 import { applyOpencodeAgent, applyOpencodeCommand } from "../../render/hosts.js";
@@ -308,7 +308,7 @@ function injectOpencodeDerivedAllows(parsed, cwd) {
  * Mirrors writeTier2JsonContained's contract (first-install write, idempotent no-op via
  * final equality, else merge), so dry-run and real runs compute the identical writeset.
  */
-export function reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws) {
+export function reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws, options) {
     const template = JSON.parse(renderedTemplate);
     if (!fs.existsSync(relDst)) {
         // First install — write template as-is.
@@ -325,7 +325,11 @@ export function reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws) {
     if (existing === null) {
         throw new Error(`[bkit] ${relDst} is malformed JSON — fix manually before running bkit install`);
     }
-    const prunedExisting = pruneRetiredOpencodeBashEntries(existing, template);
+    const prunedExisting = pruneRetiredSettingsEntries(relDst, existing, RETIRED_SETTINGS_ENTRIES, template);
+    if (options?.reportRetired !== false) {
+        const found = findRetiredSettingsEntries(relDst, existing, template, RETIRED_SETTINGS_ENTRIES);
+        reportRetiredSettingsEntries(relDst, found, dryRun, options?.advisories, []);
+    }
     const merged = deepMergeJson(prunedExisting, template);
     // A permission the template ships as a plain string (`"webfetch": "allow"`) must not replace
     // a per-pattern map holding a choice of the consumer's: the merge above lets the plain value
@@ -389,39 +393,6 @@ export function reconcileOpencodeJson(renderedTemplate, relDst, dryRun, ws) {
     }
     ws.writes.push({ path: relDst, action: "update" });
 }
-/** Drop the retired `retired[key] === value` entries of one `permission` map the template no longer ships. */
-function pruneRetiredPermissionMap(held, shipped, retired) {
-    let changed = false;
-    const next = {};
-    for (const [k, v] of Object.entries(held)) {
-        if (!(k in shipped) && retired[k] === v) {
-            changed = true;
-            continue;
-        }
-        next[k] = v;
-    }
-    return changed ? next : undefined;
-}
-function pruneRetiredOpencodeBashEntries(existing, template) {
-    if (!isJsonObject(existing.permission))
-        return existing;
-    const tmplPermission = isJsonObject(template.permission) ? template.permission : {};
-    const retiredByMap = {
-        bash: RETIRED_OPENCODE_BASH_ENTRIES,
-        ...RETIRED_OPENCODE_PERMISSION_ENTRIES,
-    };
-    let permission = existing.permission;
-    for (const [name, retired] of Object.entries(retiredByMap)) {
-        const held = permission[name];
-        if (!isJsonObject(held))
-            continue;
-        const shipped = isJsonObject(tmplPermission[name]) ? tmplPermission[name] : {};
-        const next = pruneRetiredPermissionMap(held, shipped, retired);
-        if (next)
-            permission = { ...permission, [name]: next };
-    }
-    return permission === existing.permission ? existing : { ...existing, permission };
-}
 /**
  * Remove exactly one bkit-seeded provider block from the consumer's opencode.json.
  * `dst` may be an absolute or relative path (fs.* accepts both).
@@ -480,7 +451,7 @@ export function runOpencodeModule(ctx) {
             // `.bkit-staging` scratch file.
             const rendered = renderOpencodeJson(jsonSrc, issueTracker, provider, process.cwd());
             const prevLen = ws.writes.length;
-            reconcileOpencodeJson(rendered, jsonDst, dryRun, ws);
+            reconcileOpencodeJson(rendered, jsonDst, dryRun, ws, { advisories });
             if (ws.writes.length > prevLen) {
                 console.log(`${logPrefix} ${tag}opencode: ${jsonDst}`);
             }
diff --git a/dist/install/write.js b/dist/install/write.js
index b3e696949..aaaee7fea 100644
--- a/dist/install/write.js
+++ b/dist/install/write.js
@@ -227,12 +227,59 @@ function mergeManagedList(base, override) {
     const extras = base.filter((e) => !seen.has(JSON.stringify(e)));
     return [...override, ...extras];
 }
+/**
+ * Strip the commands `isStripped` accepts from the hook groups of one event (`hooks[]` entries
+ * and a top-level `command`). A group left with no command is dropped; every other hook stays.
+ */
+function stripHookCommands(entries, isStripped, onStrip) {
+    let changed = false;
+    const next = [];
+    const hit = (command) => {
+        const stripped = isStripped(command);
+        if (stripped)
+            onStrip?.(command);
+        return stripped;
+    };
+    for (const entry of entries) {
+        if (!isPlainObject(entry)) {
+            next.push(entry);
+            continue;
+        }
+        if (Array.isArray(entry.hooks)) {
+            const keptHooks = entry.hooks.filter((h) => !(isPlainObject(h) && typeof h.command === "string" && hit(h.command)));
+            const topStripped = typeof entry.command === "string" && hit(entry.command);
+            if (keptHooks.length !== entry.hooks.length || topStripped) {
+                changed = true;
+                if (keptHooks.length > 0) {
+                    const updated = { ...entry, hooks: keptHooks };
+                    if (topStripped)
+                        delete updated.command;
+                    next.push(updated);
+                }
+                else if (!topStripped && typeof entry.command === "string") {
+                    const updated = { ...entry };
+                    delete updated.hooks;
+                    next.push(updated);
+                }
+                continue;
+            }
+            next.push(entry);
+            continue;
+        }
+        if (typeof entry.command === "string" && hit(entry.command)) {
+            changed = true;
+            continue;
+        }
+        next.push(entry);
+    }
+    return { entries: next, changed };
+}
 /**
  * Strip `bkit-*` hook commands from `doc.hooks.<event>` when `template.hooks` places that
  * exact `bkit-*` hook file under another event and no longer under `<event>`. Emptied groups
  * are dropped; consumer-added hooks in the same or sibling groups stay intact.
  */
-function pruneMovedBkitHooks(doc, template) {
+function pruneMovedBkitHooks(doc, template, moved) {
     if (!isPlainObject(doc) || !isPlainObject(template))
         return doc;
     if (!isPlainObject(doc.hooks) || !isPlainObject(template.hooks))
@@ -270,40 +317,15 @@ function pruneMovedBkitHooks(doc, template) {
             const file = bkitHookFile(cmd);
             return (file !== undefined && allTemplateHookFiles.has(file) && !(keepInEvent?.has(file) ?? false));
         };
-        let eventChanged = false;
-        const nextEntries = [];
-        for (const entry of existingEntries) {
-            if (!isPlainObject(entry)) {
-                nextEntries.push(entry);
-                continue;
-            }
-            if (Array.isArray(entry.hooks)) {
-                const filteredHooks = entry.hooks.filter((h) => !(isPlainObject(h) && typeof h.command === "string" && isMovedCommand(h.command)));
-                const topMoved = typeof entry.command === "string" && isMovedCommand(entry.command);
-                if (filteredHooks.length !== entry.hooks.length || topMoved) {
-                    eventChanged = true;
-                    if (filteredHooks.length > 0) {
-                        const updated = { ...entry, hooks: filteredHooks };
-                        if (topMoved)
-                            delete updated.command;
-                        nextEntries.push(updated);
-                    }
-                    else if (!topMoved && typeof entry.command === "string") {
-                        const updated = { ...entry };
-                        delete updated.hooks;
-                        nextEntries.push(updated);
-                    }
-                    continue;
-                }
-                nextEntries.push(entry);
-                continue;
-            }
-            if (typeof entry.command === "string" && isMovedCommand(entry.command)) {
-                eventChanged = true;
-                continue;
-            }
-            nextEntries.push(entry);
-        }
+        const stripped = stripHookCommands(existingEntries, isMovedCommand, (command) => moved?.push({
+            event,
+            command,
+            targets: [...templateFilesByEvent]
+                .filter(([, files]) => files.has(bkitHookFile(command) ?? ""))
+                .map(([e]) => e),
+        }));
+        const eventChanged = stripped.changed;
+        const nextEntries = stripped.entries;
         if (!eventChanged) {
             setOwnProperty(nextHooksMap, event, existingEntries);
             continue;
@@ -379,72 +401,56 @@ export function trackerEntryInSync(existing, owned) {
 }
 /** The `rm` root-delete commands with a `/*` root that v6.2.0 shipped as host deny rows. */
 const OVER_BROAD_ROOT_RM_ARGS = ["rm -rf", "rm -fr"].flatMap((rm) => ["/*", "~/*", "$HOME/*", "${HOME}/*"].map((root) => `${rm} ${root}`));
-/**
- * Exact `"deny"` and `"ask"` keys a release shipped in `.opencode/opencode.json`
- * `permission.bash` and a later one dropped, pruned by `reconcileOpencodeJson` unless the
- * template still ships the key. Register: docs/migrations.md.
- */
-export const RETIRED_OPENCODE_BASH_ENTRIES = {
-    ...Object.fromEntries([
-        "sudo *",
-        "doas *",
-        "brew install*",
-        "pnpm publish*",
-        "npm publish*",
-        "bun publish*",
-        "curl *",
-        "wget *",
-        "git push*",
-        "git -* push*",
-        "git push * --force-with-lease*",
-        "git reset*",
-        "git -* reset*",
-        "git reset --hard*",
-        "git clean -fd*",
-        "git clean -fdx*",
-        "git filter-branch*",
-        "git checkout -- .*",
-        "git restore .*",
-        "git stash*",
-        "git -* stash*",
-        "git stash drop*",
-        "git stash clear*",
-        "git rebase -i*",
-        "gh repo delete*",
-        "gh pr close*",
-        "gh pr merge*",
-        "gh release delete*",
-        "git reset *--hard*",
-        "git -* reset *--hard*",
-        "git clean -*f*",
-        "git checkout *.",
-        "git checkout * . *",
-        "git restore *.",
-        "git restore * . *",
-        "git rebase * -i",
-        "git rebase * -i *",
-        "git rebase *--interactive*",
-        "git * --no-verify",
-        "git * --no-verify *",
-        "git commit -n*",
-        "git commit * -n",
-        "git commit * -n *",
-        "*bkit*tests jump*",
-        "*cli.js tests jump*",
-        "*cli.ts tests jump*",
-    ].map((key) => [key, "ask"])),
-    // v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
-    ...Object.fromEntries(["chmod -R 777 /*", ...OVER_BROAD_ROOT_RM_ARGS].map((key) => [key, "deny"])),
-};
-/**
- * Exact `"ask"` keys a release shipped in `.opencode/opencode.json` `permission.read` and
- * `permission.webfetch` and a later one dropped, pruned by `reconcileOpencodeJson` unless the
- * template still ships the key. Register: docs/migrations.md.
- */
-export const RETIRED_OPENCODE_PERMISSION_ENTRIES = {
-    read: { "*.env": "ask", "*.env.*": "ask" },
-    webfetch: { "*": "ask" },
-};
+const OPENCODE_FILE = ".opencode/opencode.json";
+/** The `permission.bash` keys v6.2.0 and earlier shipped as `"ask"` rows. */
+const OPENCODE_ASK_BASH_KEYS = [
+    "sudo *",
+    "doas *",
+    "brew install*",
+    "pnpm publish*",
+    "npm publish*",
+    "bun publish*",
+    "curl *",
+    "wget *",
+    "git push*",
+    "git -* push*",
+    "git push * --force-with-lease*",
+    "git reset*",
+    "git -* reset*",
+    "git reset --hard*",
+    "git clean -fd*",
+    "git clean -fdx*",
+    "git filter-branch*",
+    "git checkout -- .*",
+    "git restore .*",
+    "git stash*",
+    "git -* stash*",
+    "git stash drop*",
+    "git stash clear*",
+    "git rebase -i*",
+    "gh repo delete*",
+    "gh pr close*",
+    "gh pr merge*",
+    "gh release delete*",
+    "git reset *--hard*",
+    "git -* reset *--hard*",
+    "git clean -*f*",
+    "git checkout *.",
+    "git checkout * . *",
+    "git restore *.",
+    "git restore * . *",
+    "git rebase * -i",
+    "git rebase * -i *",
+    "git rebase *--interactive*",
+    "git * --no-verify",
+    "git * --no-verify *",
+    "git commit -n*",
+    "git commit * -n",
+    "git commit * -n *",
+    "*bkit*tests jump*",
+    "*cli.js tests jump*",
+    "*cli.ts tests jump*",
+];
 /** Every `permissions.ask` row the v6.2.0 release shipped in `.claude/settings.json`. */
 const V620_CLAUDE_ASK_ROWS = [
     "Bash(sudo:*)",
@@ -490,6 +496,27 @@ const V620_CLAUDE_ASK_ROWS = [
     "Read(./.bkit/.env)",
 ];
 export const RETIRED_SETTINGS_ENTRIES = [
+    // OpenCode, shipped through v6.2.0, dropped in v6.3.0: the template ships no ask row.
+    ...OPENCODE_ASK_BASH_KEYS.map((key) => ({
+        file: OPENCODE_FILE,
+        path: "permission.bash",
+        key,
+        value: "ask",
+    })),
+    // OpenCode, v6.2.0, dropped in v6.3.0: `*` matches any text, so these denied more than the hook.
+    ...["chmod -R 777 /*", ...OVER_BROAD_ROOT_RM_ARGS].map((key) => ({
+        file: OPENCODE_FILE,
+        path: "permission.bash",
+        key,
+        value: "deny",
+    })),
+    ...["*.env", "*.env.*"].map((key) => ({
+        file: OPENCODE_FILE,
+        path: "permission.read",
+        key,
+        value: "ask",
+    })),
+    { file: OPENCODE_FILE, path: "permission.webfetch", key: "*", value: "ask" },
     // v6.2.0, dropped in v6.3.0: the shipped permission files carry no ask rule.
     ...V620_CLAUDE_ASK_ROWS.map((value) => ({
         file: ".claude/settings.json",
@@ -531,32 +558,65 @@ export const RETIRED_SETTINGS_ENTRIES = [
 ];
 const REGISTERED_RETIRED_ENTRIES = new Set(RETIRED_SETTINGS_ENTRIES);
 /**
- * Arbitrary caller-supplied entries may retire `permissions.allow` only; an exact bkit-shipped
- * entry registered in `RETIRED_SETTINGS_ENTRIES` may also retire a superseded `permissions.deny`
- * or `permissions.ask` row.
+ * A caller-supplied member row may retire `permissions.allow` only, and a caller-supplied
+ * hook-command row only a `bkit-*` hook file under `hooks.<event>`; a row registered in
+ * `RETIRED_SETTINGS_ENTRIES` may also retire a superseded deny, ask or map-key entry.
  */
 function assertRetirableEntry(entry) {
-    if (entry.path !== "permissions.allow" && !REGISTERED_RETIRED_ENTRIES.has(entry)) {
-        throw new Error(`[bkit] retired settings entry "${entry.value}" names ${entry.path}; only permissions.allow entries can be retired`);
+    if (REGISTERED_RETIRED_ENTRIES.has(entry))
+        return;
+    if (entry.hook === true) {
+        if (/^hooks\.[^.]+$/.test(entry.path) && bkitHookFile(entry.value) !== undefined)
+            return;
+        throw new Error(`[bkit] retired hook command "${entry.value}" names ${entry.path}; only a bkit-* hook file under hooks.<event> can be retired`);
+    }
+    if (entry.key !== undefined || entry.path !== "permissions.allow") {
+        throw new Error(`[bkit] retired settings entry "${entry.key ?? entry.value}" names ${entry.path}; only permissions.allow entries can be retired`);
     }
 }
 function matchesRetiredFile(rel, file) {
     const norm = rel.replace(/\\/g, "/");
     return norm === file || norm.endsWith("/" + file);
 }
-function arrayAt(doc, dotted) {
+function valueAt(doc, dotted) {
     let cur = doc;
     for (const key of dotted.split(".")) {
-        if (cur === null || typeof cur !== "object" || Array.isArray(cur))
+        if (!isPlainObject(cur))
             return undefined;
-        cur = cur[key];
+        cur = Object.hasOwn(cur, key) ? cur[key] : undefined;
     }
+    return cur;
+}
+function arrayAt(doc, dotted) {
+    const cur = valueAt(doc, dotted);
     return Array.isArray(cur) ? cur : undefined;
 }
+function objectAt(doc, dotted) {
+    const cur = valueAt(doc, dotted);
+    return isPlainObject(cur) ? cur : undefined;
+}
+/** True when the rendered template ships the row's member, key or hook command at its path. */
+function templateShips(template, entry) {
+    if (template === undefined)
+        return false;
+    if (entry.key !== undefined) {
+        const map = objectAt(template, entry.path);
+        return map !== undefined && Object.hasOwn(map, entry.key);
+    }
+    const held = arrayAt(template, entry.path);
+    if (held === undefined)
+        return false;
+    if (entry.hook === true) {
+        return held.some((g) => isPlainObject(g) && groupCommands(g).includes(entry.value));
+    }
+    return held.includes(entry.value);
+}
 const retiredStem = (entry) => entry.value.replace(/\*$/, "");
 /**
- * Retired entries still present (`retired`), and entries that only start like one
- * (`edited`: kept, each reported once against the retired entry with the longest stem).
+ * Retired entries still present (`retired`), and entries that only start like one or hold a
+ * retired key under another value (`edited`: kept, each reported once against the retired
+ * entry with the longest stem). A member, key or hook command the rendered `template` ships
+ * at the path gives no finding.
  */
 export function findRetiredSettingsEntries(rel, doc, template, list = RETIRED_SETTINGS_ENTRIES) {
     const retired = [];
@@ -564,12 +624,12 @@ export function findRetiredSettingsEntries(rel, doc, template, list = RETIRED_SE
     for (const entry of list)
         assertRetirableEntry(entry);
     const forFile = list.filter((e) => matchesRetiredFile(rel, e.file));
-    for (const dotted of new Set(forFile.map((e) => e.path))) {
+    const members = forFile.filter((e) => e.key === undefined && e.hook !== true);
+    for (const dotted of new Set(members.map((e) => e.path))) {
         const held = arrayAt(doc, dotted);
         if (!held)
             continue;
-        const onPath = forFile.filter((e) => e.path === dotted);
-        const shipped = template === undefined ? [] : (arrayAt(template, dotted) ?? []);
+        const onPath = members.filter((e) => e.path === dotted);
         for (const item of held) {
             if (typeof item !== "string")
                 continue;
@@ -581,10 +641,11 @@ export function findRetiredSettingsEntries(rel, doc, template, list = RETIRED_SE
             });
             const exact = onPath.find((e) => e.value === item);
             if (exact) {
-                retired.push(finding(exact));
+                if (!templateShips(template, exact))
+                    retired.push(finding(exact));
                 continue;
             }
-            if (shipped.includes(item))
+            if (template !== undefined && (arrayAt(template, dotted) ?? []).includes(item))
                 continue;
             const like = onPath
                 .filter((e) => item.startsWith(retiredStem(e)))
@@ -593,39 +654,86 @@ export function findRetiredSettingsEntries(rel, doc, template, list = RETIRED_SE
                 edited.push(finding(like));
         }
     }
+    for (const entry of forFile) {
+        if (entry.key !== undefined) {
+            const map = objectAt(doc, entry.path);
+            if (!map || !Object.hasOwn(map, entry.key) || templateShips(template, entry))
+                continue;
+            const held = map[entry.key];
+            const finding = {
+                file: entry.file,
+                path: entry.path,
+                key: entry.key,
+                value: typeof held === "string" ? held : JSON.stringify(held),
+                retired: entry.value,
+            };
+            (held === entry.value ? retired : edited).push(finding);
+        }
+        else if (entry.hook === true) {
+            const groups = arrayAt(doc, entry.path) ?? [];
+            const present = groups.some((g) => isPlainObject(g) && groupCommands(g).includes(entry.value));
+            if (!present || templateShips(template, entry))
+                continue;
+            retired.push({
+                file: entry.file,
+                path: entry.path,
+                value: entry.value,
+                retired: entry.value,
+                hook: true,
+            });
+        }
+    }
     return { retired, edited };
 }
+const findingLabel = (e) => e.key === undefined ? `"${e.value}"` : `"${e.key}": "${e.value}"`;
 /**
- * Report what {@link writeTier2JsonContained} found, naming each retired value once. A
- * `bkit check` dry run gets one advisory; any other run prints one line per removed entry
- * and then, once for the file, how to keep a removed grant. A look-alike is printed only
- * when no advisory list is passed (`bkit upgrade`), so one upgrade run names it once and
- * `bkit check` / `bkit install` never report it.
+ * Report what {@link writeTier2JsonContained} or `reconcileOpencodeJson` found, naming each
+ * retired entry once. A `bkit check` dry run adds the file's entries to the one
+ * `retired-settings-entry` advisory; any other run prints one line per removed entry and
+ * then, once for the file, how to keep a removed `.claude/settings.json` grant. A look-alike
+ * or a retired key held with another value is printed only when no advisory list is passed
+ * (`bkit upgrade`), so one upgrade run names it once and `bkit check` / `bkit install` never
+ * report it.
  */
-function reportRetiredSettingsEntries(dstPath, found, dryRun, advisories, derivedKeep) {
-    const retired = [...new Map(found.retired.map((e) => [e.value, e])).values()];
+export function reportRetiredSettingsEntries(dstPath, found, dryRun, advisories, derivedKeep) {
+    const retired = [
+        ...new Map(found.retired.map((e) => [[e.file, e.path, e.key ?? "", e.value].join("\0"), e])).values(),
+    ];
+    const named = (e) => e.movedTo
+        ? `${findingLabel(e)} (${e.path}, now ${e.movedTo.join(", ")})`
+        : `${findingLabel(e)} (${e.path})`;
     if (dryRun && advisories) {
         if (retired.length === 0)
             return;
+        const detect = `${dstPath}: retired entries bkit removes: ${retired.map(named).join(", ")}.`;
+        const held = advisories.find((a) => a.id === "retired-settings-entry");
+        if (held) {
+            held.detect = `${held.detect} ${detect}`;
+            return;
+        }
         advisories.push({
             id: "retired-settings-entry",
             severity: "advisory",
-            detect: `${dstPath}: retired entries bkit removes: ${retired.map((e) => `"${e.value}" (${e.path})`).join(", ")}.`,
+            detect,
             action: "Run bkit upgrade to remove a retired entry.",
         });
         return;
     }
     for (const e of retired) {
-        console.log(dryRun
-            ? `[bkit] ${e.file}: would remove "${e.value}" from ${e.path}, an entry bkit retired.`
-            : `[bkit] ${e.file}: removed "${e.value}" from ${e.path}, an entry bkit retired.`);
+        const what = e.movedTo
+            ? `a hook bkit now runs under ${e.movedTo.join(", ")}`
+            : "an entry bkit retired";
+        console.log(`[bkit] ${e.file}: ${dryRun ? "would remove" : "removed"} ${findingLabel(e)} from ${e.path}, ${what}.`);
     }
-    if (retired.length > 0)
-        console.log(keepRemovedGrantAdvice(retired, derivedKeep, dryRun));
+    const grants = retired.filter((e) => e.key === undefined && e.hook !== true && e.file === ".claude/settings.json");
+    if (grants.length > 0)
+        console.log(keepRemovedGrantAdvice(grants, derivedKeep, dryRun));
     if (advisories)
         return;
     for (const e of found.edited) {
-        console.warn(`[bkit] ${e.file}: ${e.path} holds "${e.value}", which starts like the retired entry "${e.retired}"; bkit removes exact matches only, so it is kept.`);
+        console.warn(e.key === undefined
+            ? `[bkit] ${e.file}: ${e.path} holds "${e.value}", which starts like the retired entry "${e.retired}"; bkit removes exact matches only, so it is kept.`
+            : `[bkit] ${e.file}: ${e.path} holds ${findingLabel(e)}, another value than the retired "${e.key}": "${e.retired}"; bkit removes exact matches only, so it is kept.`);
     }
 }
 /**
@@ -661,28 +769,50 @@ function keepRemovedGrantAdvice(retired, derivedKeep, dryRun) {
     }
     return `[bkit] ${retired[0].file}: ${parts.join(" ")}`;
 }
-/** The document without the exact retired strings; a document holding none comes back as is. */
-export function pruneRetiredSettingsEntries(rel, doc, list = RETIRED_SETTINGS_ENTRIES) {
+/**
+ * The document without the exact retired entries (members, map keys holding the retired value,
+ * hook commands); a document holding none comes back as is. With a rendered `template`, a
+ * member, key or hook command it ships at the row's path stays, and a hook-command row only
+ * acts when a template is passed.
+ */
+export function pruneRetiredSettingsEntries(rel, doc, list = RETIRED_SETTINGS_ENTRIES, template) {
     let out = doc;
     for (const entry of list) {
         assertRetirableEntry(entry);
         if (!matchesRetiredFile(rel, entry.file))
             continue;
+        if (entry.hook === true && template === undefined)
+            continue;
+        if (templateShips(template, entry))
+            continue;
         const keys = entry.path.split(".");
         const walk = (node, i) => {
-            if (node === null || typeof node !== "object" || Array.isArray(node))
+            if (!isPlainObject(node))
                 return node;
-            const obj = node;
-            const child = obj[keys[i]];
+            const child = Object.hasOwn(node, keys[i]) ? node[keys[i]] : undefined;
             if (child === undefined)
                 return node;
             if (i === keys.length - 1) {
-                if (!Array.isArray(child) || !child.includes(entry.value))
+                if (entry.key !== undefined) {
+                    if (!isPlainObject(child) || !Object.hasOwn(child, entry.key))
+                        return node;
+                    if (child[entry.key] !== entry.value)
+                        return node;
+                    const rest = Object.entries(child).filter(([k]) => k !== entry.key);
+                    return { ...node, [keys[i]]: Object.fromEntries(rest) };
+                }
+                if (!Array.isArray(child))
                     return node;
-                return { ...obj, [keys[i]]: child.filter((x) => x !== entry.value) };
+                if (entry.hook === true) {
+                    const stripped = stripHookCommands(child, (c) => c === entry.value);
+                    return stripped.changed ? { ...node, [keys[i]]: stripped.entries } : node;
+                }
+                if (!child.includes(entry.value))
+                    return node;
+                return { ...node, [keys[i]]: child.filter((x) => x !== entry.value) };
             }
             const next = walk(child, i + 1);
-            return next === child ? node : { ...obj, [keys[i]]: next };
+            return next === child ? node : { ...node, [keys[i]]: next };
         };
         out = walk(out, 0);
     }
@@ -734,11 +864,22 @@ contentOverride) {
     }
     const existing = existingRead.value;
     // Take back entries a release retired and strip bkit hooks moved to another event.
-    const liveList = RETIRED_SETTINGS_ENTRIES.filter((e) => !derivedKeep.includes(e.value));
-    const settingsPruned = pruneRetiredSettingsEntries(dstPath, existing, liveList);
-    const pruned = pruneMovedBkitHooks(settingsPruned, template);
+    const liveList = RETIRED_SETTINGS_ENTRIES.filter((e) => matchesRetiredFile(dstPath, e.file) && !derivedKeep.includes(e.value));
+    const settingsPruned = pruneRetiredSettingsEntries(dstPath, existing, liveList, template);
+    const moved = [];
+    const pruned = pruneMovedBkitHooks(settingsPruned, template, moved);
     const prunedChanged = JSON.stringify(pruned) !== JSON.stringify(existing);
     const found = findRetiredSettingsEntries(dstPath, existing, template, liveList);
+    for (const m of moved) {
+        found.retired.push({
+            file: dstPath,
+            path: `hooks.${m.event}`,
+            value: m.command,
+            retired: m.command,
+            hook: true,
+            movedTo: m.targets,
+        });
+    }
     // A contained template needs no merge: the pruned document keeps the file's own order.
     // Otherwise deep-merge with the existing file as base and the template winning conflicts.
     const containsResult = deepContains(template, pruned);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index bea4f8929..e5d7dd524 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2763 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>527 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>316 symbols · 14 files<br/>1 open finding"]
@@ -234,7 +234,7 @@ flowchart LR
     n_bkit_core_engine_install_manifest[".bkit/core/engine/install/manifest<br/>34 symbols · 1 files"]
     n_bkit_core_engine_install_modules_index[".bkit/core/engine/install/modules/index<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_version_file[".bkit/core/engine/install/version-file<br/>19 symbols · 1 files"]
-    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>50 symbols · 1 files"]
+    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>57 symbols · 1 files"]
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
@@ -330,7 +330,7 @@ flowchart LR
         n_bkit_core_engine_install_modules_codex["codex<br/>5 symbols · 1 files"]
         n_bkit_core_engine_install_modules_core["core<br/>91 symbols · 1 files"]
         n_bkit_core_engine_install_modules_cursor["cursor<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_install_modules_opencode["opencode<br/>12 symbols · 1 files"]
+        n_bkit_core_engine_install_modules_opencode["opencode<br/>10 symbols · 1 files"]
       end
       n_bkit_core_engine_install_network_allowlist["network-allowlist<br/>6 symbols · 1 files"]
       n_bkit_core_engine_install_project_docs["project-docs<br/>68 symbols · 1 files"]
@@ -403,6 +403,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_junit -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_locks -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_ledgers_telemetry
+  n_bkit_core_engine_install_modules_opencode -->|22| n_bkit_core_engine_install_write
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_commands_workflow_counters -->|21| n_bkit_core_engine_commands_lib
@@ -426,7 +427,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 94fbedab3..91d3fe30e 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -442,3 +442,6 @@
 {"schema":3,"ts":1797641931235,"firstTs":1797641931235,"updates":1,"kind":"failure","key":"tests-base-one-proven-observation-spawnsync-git-etimedout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manage-1094"},"references":[".bkit/core/engine/commands/workflow/tests-base.test.ts","1121-enable-tracker-advisories","1094"],"category":"testing","severity":"LOW","status":"OPEN","summary":"tests-base.test.ts > diagnostic case matching > requires one proven observation for each original occurrence failed in the pre-push gate at about 30 s with spawnSync git ETIMEDOUT (git worktree unlock) while 1-minute load was about 19 from three parallel builds; the pushed change (#1121) does not touch it, and it is the same machine-load timeout class as the other spawnSync ETIMEDOUT rows"}
 {"schema":3,"ts":1797678910492,"firstTs":1797678910492,"updates":1,"kind":"failure","key":"awake-hard-timeout-escalation-term-ignoring-command-survives-ci","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"manage","step":"landing"},"references":["787","6b1598244","https://github.com/cbartens/bkit/actions/runs/50476871148",".bkit/templates/scripts/ci/bkit-test-awake.test.mjs",".bkit/core/engine/audits/templates/ci-scripts.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"bkit-test-awake.test.mjs 'hard timeout escalation reaches a command that ignores TERM' failed once in CI with the test command still alive","description":"CI run 50476871148 (bkit-ci, job bkit-tests-unit) on 6b1598244 failed in .bkit/core/engine/audits/templates/ci-scripts.test.ts > shipped copy-and-own test files > ci/bkit-test-awake.test.mjs passes when run on its own. The sub-test failed at .bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2308 with 'a hard timeout must kill the test command too' (alive: true) after 188 ms. The test sends SIGTERM then SIGKILL to the child's process group and polls isRunning(pid) for 40 x 25 ms. The commit under test changed no file near the awake script. Re-running only the failed jobs passed (attempt 2). The cause is unconfirmed; one candidate is that the 1-second poll window is too short on a loaded CI runner for the killed process to be reaped."}
 {"schema":3,"ts":1797678910494,"firstTs":1795578966322,"updates":2,"kind":"failure","key":"workflows-second-refused-close-reuses-pr-timeout","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"manage","step":"landing"},"references":["787","6b1598244","tmp/manage-1094/push-787.log"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The existing ship-close PR reuse test timed out in the changed-files gate.","description":"Recurred on 2026-12-19 in the pre-push suite for 6b1598244: 'a second refused close for one FID reuses the open ship-close PR' failed when git rev-parse ship-close/12-export-csv hit spawnSync ETIMEDOUT while the 1-minute load rose from 32 to 76. 10377 other tests passed. The identical push retried after the load fell passed. Earlier: the named pass timed out after 30 seconds and an isolated rerun of the unchanged case passed in 27.80 seconds. The cause is unconfirmed; both occurrences were under high machine load."}
+{"schema":3,"ts":1797721917366,"firstTs":1797721917366,"updates":1,"kind":"failure","key":"build-logged-done-tasks-not-scoped-to-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["985","985-install-settings-merge",".bkit/core/engine/commands/workflow/context.ts:1078","dd0261c75"],"category":"workflow","severity":"HIGH","status":"OPEN","summary":"A rebuilt issue skips all its coding: done-markers in build-plan-tasks logs are not tied to the run that wrote them.","description":"loggedDone() in .bkit/core/engine/commands/workflow/context.ts reads every build-plan-tasks-*-log.md (and build-plan-execute-*) in the FID's log folder, whichever build run wrote it. When an issue is re-planned and built again, the new plan reuses task numbers 1..N, so the earlier run's 'DONE — TASK N' lines mark the new tasks done: context brief --next prints group null and the workflow routes to Step 10 with no code written. tasks open reads the same logs. Seen on the 985 rebuild (build run 2, 2026-12-19); worked around by git mv of the earlier run's step artifacts into build-run-1/ (dd0261c75). Every re-opened issue that is rebuilt hits it; the run-1 file numbers (brief, red, green, verify -1-1) also collide with the new run's."}
+{"schema":3,"ts":1797723457204,"firstTs":1797723457204,"updates":1,"kind":"failure","key":"plan-check-accepts-unmatchable-suite-separator","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-tests-red"},"references":["985","985-install-settings-merge",".bkit/core/engine/commands/workflow/tests.ts:1536","433d5c316"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"tests plan-check accepts TEST FIRST names that use '›' as the suite separator, which tests red can never match.","description":"tests red matches a planned test to the written test by splitting the name on ' > ' only (lastSegment / sameTestName in .bkit/core/engine/commands/workflow/tests.ts). A plan whose TEST FIRST lines write 'suite › test' passes tests plan-check with 0 problems, but tests red then reports every such test as 'missing' (did not run) even though the test exists and fails as planned. Seen on the 985 rebuild (2026-12-19): all 22 planned tests came back missing; fixed by swapping the separator in the plan (433d5c316). The workflow's own route (re-dispatch the tests writer) cannot fix it, because the tests are already written."}
+{"schema":3,"ts":1797724221235,"firstTs":1797724221235,"updates":1,"kind":"failure","key":"tests-red-nested-describe-never-matches-planned-name","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-tests-red"},"references":["985","985-install-settings-merge",".bkit/core/engine/commands/workflow/tests.ts:1544",".bkit/core/engine/install/write.test.ts:2164",".bkit/core/engine/commands/install/upgrade.integration.test.ts:3022"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"A planned test wrapped in an extra nested describe never matches its TEST FIRST name, and the tests writer's self-check does not catch it.","description":"sameTestName in .bkit/core/engine/commands/workflow/tests.ts requires the full suite path to be equal when both the planned name and the reported name contain ' > ', so a test the writer put under an extra inner describe ('outer > inner > test' against the plan's 'outer > test') is reported missing by tests red. The bkit-build-plan-tests writer's self-check confirmed each test sat inside its named describe but did not compare full suite paths, so it reported all names matching. Seen on the 985 rebuild (2026-12-20): 6 Task 3 tests stayed missing after the writer's retry and go to the owner as unproven at Step 15."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 71e13b90b..666d8f503 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -203,3 +203,4 @@
 {"schema":3,"ts":1797062076241,"firstTs":1797062076241,"updates":1,"kind":"knowledge","key":"close-reads-every-host-chat-under-home-isolate-home-in-tests","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1208",".bkit/core/engine/commands/workflow/run-facts.ts (modelsBlock)",".bkit/core/engine/commands/workflow/workflows.test.ts",".bkit/core/engine/commands/workflow/progress.integration.test.ts"],"summary":"`bkit workflows close` reads every host's chats under HOME to fill `outcome.models`; a test that closes a run must give it an empty HOME","description":"The close lists Claude, Codex, OpenCode, Cursor and Antigravity chats under HOME to find the run's chats and to match chats by repo, issue and time. A test fixture repo with a real-looking origin and a numeric issue makes every developer chat newer than the run start a match candidate, so a close test opened every file under ~/.codex/archived_sessions and ran for minutes.","rootCause":"Test fixtures dated in the past and the developer's real HOME: the matching pass reads every chat changed after the run start.","remediation":"In a test file that runs `bkit workflows close`, stub HOME to a fresh empty temp dir in `beforeEach` (`vi.stubEnv(\"HOME\", dir)`) and restore it with `vi.unstubAllEnvs()`.","status":"ACTIVE"}
 {"schema":3,"ts":1797062076242,"firstTs":1797062076242,"updates":1,"kind":"knowledge","key":"macos-first-exec-of-a-fresh-script-takes-about-300-ms","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1208",".bkit/core/engine/commands/lib.ts (readAncestry)",".bkit/core/engine/commands/lib.test.ts"],"summary":"On macOS a freshly written executable script takes about 300 ms to start the first time, so a spawn timeout under that fails against a test stub","description":"`readAncestry` spawns `ps`, and its tests replace `ps` with a shell script written to a temp dir just before the call. With a 250 ms spawn timeout the stub timed out on every run (ETIMEDOUT), while the real `ps` answers well within it.","rootCause":"macOS checks a newly written executable on its first run, which adds roughly 280 to 320 ms.","remediation":"Give spawned helpers that tests stub with fresh scripts a timeout of at least 1 s; `readAncestry` uses 1000 ms.","status":"ACTIVE"}
 {"schema":3,"ts":1797128627439,"firstTs":1797128627439,"updates":1,"kind":"knowledge","key":"harvest-script-imports-shared-chats-exports-outside-vitest","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1208",".bkit/core/engine/shared/chats.ts","scripts/harvest/bkit-harvest.mjs"],"summary":"The harvest script imports exports of `shared/chats.ts` (such as `chatRuns`) that no engine file calls, and its tests run under `pnpm test:harvest`, not vitest","description":"An export of `.bkit/core/engine/shared/chats.ts` that no engine file calls can still be live: `scripts/harvest/bkit-harvest.mjs` imports and re-exports it. A `.ts`-only search and the vitest run of the engine's tests both miss that caller, so deleting the export passes the engine's tests and only `pnpm test:harvest` fails.","rootCause":"The harvest is a `.mjs` script tested by `node:test` through `tsx`, outside vitest's include list.","remediation":"Before removing or changing an export of `shared/chats.ts`, run `git grep -l` on it across `scripts/harvest/`, and run `pnpm test:harvest` after the change.","status":"ACTIVE"}
+{"schema":3,"ts":1797726555990,"firstTs":1796207152747,"updates":2,"kind":"knowledge","key":"changed-generated-shell-permission-rows-linger-as-consumer-rows","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","model":"claude-sonnet-5-5","subagent":"bkit-build-plan-gaps-remediate"},"references":[".bkit/core/engine/install/write.ts",".bkit/core/engine/install/modules/opencode.ts",".bkit/core/engine/install/shell-permissions.ts"],"summary":"Changing a hook rule table leaves the old generated Bash(...) and permission.bash rows in an existing .claude/settings.json and .opencode/opencode.json unless the rows are registered in RETIRED_SETTINGS_ENTRIES","description":"After SHELL_DENY_TABLE rootGlobs moved from `~*` / `$HOME*` / `${HOME}*` back to delimited globs, `bkit upgrade` added the new rows but kept the six un-delimited rows in an existing .claude/settings.json and .opencode/opencode.json, so the over-deny the change fixed stayed in force.","rootCause":"Install merges with the existing file as base: a row the rendered template no longer carries is indistinguishable from a consumer-added row. Only exact values registered in the single RETIRED_SETTINGS_ENTRIES list (permissions.allow, map-key and hook-command rows) are taken back. Each removal is printed, and `bkit check` raises one `retired-settings-entry` advisory naming each file and entry.","remediation":"When a released generator output changes, add each dropped row to RETIRED_SETTINGS_ENTRIES as the matching row kind (list value, map key or hook command), with a docs/migrations.md row. The merge then removes it from Claude, OpenCode and hook files, reports it, and `bkit check` shows the `retired-settings-entry` advisory until `bkit upgrade` runs. For rows only an unreleased branch generated, remove them from the dogfood mirrors in the same change and confirm with `bkit check` (0 writes).","status":"ACTIVE"}
diff --git a/docs/migrations.md b/docs/migrations.md
index ed509cb15..d69a74a18 100644
--- a/docs/migrations.md
+++ b/docs/migrations.md
@@ -19,7 +19,7 @@

<!-- prettier-ignore -->
 | Migration | Where | What it rewrites | Releases | Test |
 | --- | --- | --- | --- | --- |
 | Retired Antigravity hook drivers | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.agents/plugins/bkit/hooks/bkit-gateguard.cjs`, `bkit-guardrails.cjs`, and `bkit-readguard.cjs` (`d85c627a…`) whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to 5.1.0's Claude-shaped `hookSpecificOutput` driver (`5.2.0-6.2.0` `bkit-readguard.cjs` `a8923b16…` already emits `{ decision, reason }` and stays unretired), and `bkit-rules.cjs` (`6956bda1…`) whose driver is byte-identical to the `6.1.0-6.2.0` `PreToolUse` deny-once driver → whole file replaced with the current template (`{ decision, reason }` or `SessionStart` `{ injectSteps }` driver). An edited stale driver is kept; install / upgrade prints the fix. | 5.1.0 (`bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs`); 6.1.0-6.2.0 (`bkit-rules.cjs`) | `.bkit/core/engine/install/write.test.ts` (fixtures `tests/fixtures/antigravity-5.1.0/`); `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
-| Moved `bkit-*` hook entries pruned across events | `.bkit/core/engine/install/write.ts` (`pruneMovedBkitHooks`, called by `mergeManagedJson` and `writeTier2JsonContained`) | A `bkit-*` hook command in `hooks.<event>` of a managed hooks file (such as `bkit-rules.cjs` under `PreToolUse` in `.agents/plugins/bkit/hooks.json`) when `template.hooks` places that `bkit-*` file under another event (`SessionStart`) and no longer under `<event>` → stripped before `deepContains` and during `mergeManagedJson`, dropping emptied groups while keeping consumer hooks in the same or sibling groups. Dry run records the same update. | 6.1.0-6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Moved `bkit-*` hook entries pruned across events | `.bkit/core/engine/install/write.ts` (`pruneMovedBkitHooks`, called by `mergeManagedJson` and `writeTier2JsonContained`) | A `bkit-*` hook command in `hooks.<event>` of a managed hooks file (such as `bkit-rules.cjs` under `PreToolUse` in `.agents/plugins/bkit/hooks.json`) when `template.hooks` places that `bkit-*` file under another event (`SessionStart`) and no longer under `<event>` → stripped before `deepContains` and during `mergeManagedJson`, dropping emptied groups while keeping consumer hooks in the same or sibling groups. Dry run records the same update. `bkit check` reports each stripped command through `retired-settings-entry`, and `bkit upgrade` names it with its old event and the events the template runs it under. | 6.1.0-6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired Claude Code guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.claude/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 5.0.0-6.1.x driver (`dae41b58…`, which emits only `additionalContext`) or the 6.2.0 driver (`e53df0b2…`, which emits `permissionDecision` only for `"deny"` and drops `{ verdict: "ask" }`) → whole file replaced with the current template (`permissionDecision: result.verdict` for `"deny"` and `"ask"`). An edited driver is kept; when it lacks `permissionDecision:` or `"ask"` handling, install / upgrade prints the emit to add. | 5.0.0-6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/claude-6.1.1/`); `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired Codex guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.codex/hooks/bkit-guardrails.cjs` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver, which turns every non-deny verdict into advisory context and so would run a `hold` verdict (the first call of an ask-tier command) → whole file replaced with the current template (`deny` and `hold` both emit `permissionDecision: "deny"`). An edited driver is kept; when it has no `"hold"` handling, install / upgrade prints the emit to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` (fixture `tests/fixtures/codex-6.2.0/`) |
 | Retired OpenCode guardrails driver | `.bkit/core/engine/install/write.ts` (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`, `writeTier2`) | `.opencode/plugin/bkit-guardrails.js` whose driver (text outside `// bkit:start` / `// bkit:end`) is byte-identical to the 6.2.0 driver (`1ce76d35…`, which calls `bkitGuardrails(tool, args)` without `sessionID` so held ask-tier and secret-read commands share one bucket across sessions) → whole file replaced with the current template (forwards `hookInput?.sessionID` and `event?.sessionID` to `bkitGuardrails(tool, args, sessionID)`). An edited driver is kept; when it has no `sessionID` forwarding, install / upgrade prints the argument to add. | 6.2.0 | `.bkit/core/engine/install/write.test.ts` |
@@ -50,9 +50,9 @@
 | Slop plugin ignores inert skip text | `.bkit/core/engine/install/modules/core.ts` (`migrateSlopTypeSuppression`, `RETIRED_SLOP_PLUGIN_HASH`, called by `runBkitDocs`) | `scripts/slop/bkit-slop-type-suppression.mjs` byte-identical to the shipped v6.0.0 template → replaced with the current template. An edited copy, a non-file or a symlinked path stays with a warning to merge `.bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs` by hand. An absent or current copy stays untouched. Dry run records the same update without writing; `unhashed` keeps the copy consumer-owned. | up to 6.0.x | `.bkit/core/engine/install/modules/core.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (fixture `tests/fixtures/slop-6.0.0/`) |
 | Project docs moved out of managed ownership | `.bkit/core/engine/install/project-docs.ts` (`syncProjectDocs`, `LEGACY_STARTER_DIGEST_HISTORY`), `.bkit/core/engine/install/managed-block.ts` (`stripManagedWrapper`); called by `runInstall` and `runUpgradeCommand` | `docs/{architecture,technology,security,data-schema,testing,deployments,observability,design,noise,setup}.md` carrying the `<!-- bkit:start -->` / `<!-- bkit:end -->` lines and the `bkit:managed` notice → those lines (and one padding blank line each) removed, every other byte kept, CRLF included. Ambiguous wrappers (missing partner, inverted, repeated, inside a code fence) and symlinked or non-file paths are kept and reported. Then `.agents/docs.md` `## Project Documents` gains a row per present default doc whose indexed equivalent row is absent, out of tree or unsafe (an equivalent is the same basename or a Scope naming "Equivalent to docs/x.md"; skipped equivalents are printed); an unreadable index is left byte-for-byte with a warning. Dry run reports the same writeset. | 5.0.0-6.1.x (every released starter, branch-agnostic normalization) | `.bkit/core/engine/install/project-docs.test.ts`; `.bkit/core/engine/install/managed-block.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Responsibility map moved to `docs/areas.md` | `.bkit/core/engine/install/project-docs.ts` (`syncAreaMap`); called by `runCoreModule` and `runUpgradeCommand` | Universal across tracker modes (`github`, `linear`, `jira`, `none`, or declined tracker adoption): an old-only `docs/components.md` moves to `docs/areas.md` only when it is a legacy bkit area map (first heading `# Components`, plus the purpose line `A purpose-based view of what the repository does` or all three `##` headings every shipped `docs/components.md` starter carried: `Repository purpose`, `Component map` and `Component breakdown`); any other `docs/components.md` stays untouched and unregistered, no link to it is rewritten, and install and upgrade print one `left alone` note naming it. A migrated map keeps authored text and heading/HTML anchors (`# Components` → `# Areas`), a new-only `docs/areas.md` stays byte-for-byte, neither present writes the `.bkit/templates/docs/areas.md` starter and registers its `docs/areas.md` row (a `docs/components.md` left alone because it is not a legacy bkit area map counts as not present), and both present deduplicate identical sections or combine compatible unique sections while keeping conflicting section boundaries or anchor collisions untouched on both files (`outcome: "conflict"`). Current-checkout Markdown links and branch URLs to `docs/components.md` outside code fences rewrite to `docs/areas.md`, while links pinned to any tag or commit of the repository stay untouched. `.agents/docs.md` `## Project Documents` rewrites `docs/components.md` or registers one canonical `docs/areas.md` row. A row in `.agents/docs.md` that bkit cannot parse is reported with a warning naming `.agents/docs.md` and the first unreadable row, only when bkit leaves the index unedited, the index has an unreadable row and no `docs/areas.md` row exists yet. Symlinks, non-regular files, concurrent mid-run edits and partial write failures leave `docs/components.md` intact (`outcome: "unsafe"` or `"incomplete"`), and a failed map, link or index write keeps the target's original bytes. Dry run computes the same report without writing, and completed reruns write nothing. | up to 6.2.x | `.bkit/core/engine/install/project-docs.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
-| Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push is a hard deny, and Claude evaluates deny before allow). The eight root-delete rows `Bash(rm -rf /*)`, `Bash(rm -rf ~/*)`, `Bash(rm -rf $HOME/*)`, `Bash(rm -rf ${HOME}/*)`, `Bash(rm -fr /*)`, `Bash(rm -fr ~/*)`, `Bash(rm -fr $HOME/*)` and `Bash(rm -fr ${HOME}/*)` in `permissions.deny` of `.claude/settings.json` → removed the same way; shipped in `v6.2.0`, dropped in `v6.3.0`, because Claude reads `*` as any text, so they denied a temp-folder delete the hook allows. The bare root rows (`Bash(rm -rf /)`, `Bash(rm -rf ~/)` and the rest) are still generated and stay. An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Arbitrary caller lists may retire `permissions.allow` entries only; superseded `permissions.deny` or `permissions.ask` rows must be registered in `RETIRED_SETTINGS_ENTRIES`. Add one list line and one row here per later retired entry. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired settings entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, called by `writeTier2JsonContained`) | `mcp__claude_ai_Linear__*` in `permissions.allow` of `.claude/settings.json` → removed; shipped `v3.0.0` through `v5.4.0`, dropped in `v5.5.0` (`f57bc5942`). The ten Linear connector tool grants `mcp__claude_ai_Linear__list_teams`, `mcp__claude_ai_Linear__list_projects`, `mcp__claude_ai_Linear__list_issues`, `mcp__claude_ai_Linear__list_issue_labels`, `mcp__claude_ai_Linear__list_issue_statuses`, `mcp__claude_ai_Linear__get_issue`, `mcp__claude_ai_Linear__get_issue_status`, `mcp__claude_ai_Linear__save_issue`, `mcp__claude_ai_Linear__list_comments`, `mcp__claude_ai_Linear__save_comment` → removed the same way; `get_issue`, `list_issues`, `save_issue`, `list_comments`, `save_comment` shipped from `v0.4.0`, the other five from `v2.0.5`, all last in `v2.2.3`. `Bash(git push --force-with-lease:*)` in `permissions.allow` of `.claude/settings.json` → removed the same way; shipped from `v4.12.0` through `v6.2.0`, dropped in `v6.3.0` (a lease push is a hard deny, and Claude evaluates deny before allow). The eight root-delete rows `Bash(rm -rf /*)`, `Bash(rm -rf ~/*)`, `Bash(rm -rf $HOME/*)`, `Bash(rm -rf ${HOME}/*)`, `Bash(rm -fr /*)`, `Bash(rm -fr ~/*)`, `Bash(rm -fr $HOME/*)` and `Bash(rm -fr ${HOME}/*)` in `permissions.deny` of `.claude/settings.json` → removed the same way; shipped in `v6.2.0`, dropped in `v6.3.0`, because Claude reads `*` as any text, so they denied a temp-folder delete the hook allows. The bare root rows (`Bash(rm -rf /)`, `Bash(rm -rf ~/)` and the rest) are still generated and stay. An exact match is removed even when a person added it, and the install / upgrade output names each removed entry so it can be added back: in that person's `.claude/settings.local.json`, or, for the whole team, by listing `Linear` in the `mcp-servers` block of `.agents/context.md`; bkit then derives `mcp__claude_ai_Linear__*` for Claude, which pre-approves every Linear connector tool, reads and writes (`.bkit/providers.md` § MCP servers). A removed grant that `mcp__claude_ai_Linear__*`, derived from that block, covers is named as covered by it. When the file already holds the whole template, key and entry order stay as they are. An entry that only starts like a retired one (for example `mcp__claude_ai_Linear__my_own_tool`) is kept, and only `bkit upgrade` warns about it, once per run; `bkit check` names a retired entry still held (`retired-settings-entry`). A value that `resolveClaudeDerivedAllows` derives (a `Linear` row in the `mcp-servers` block) is kept and not reported. Arbitrary caller lists may retire `permissions.allow` entries and `bkit-*` hook commands under `hooks.<event>` (a row with `hook: true`, which strips the command from its group, drops an emptied group and keeps the person's hooks) only; superseded `permissions.deny` or `permissions.ask` rows and map keys must be registered in `RETIRED_SETTINGS_ENTRIES`. `bkit check` reports every retired entry of any host file through `retired-settings-entry`, and `bkit upgrade` names each removal. Add one list line and one row here per later retired entry. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`, `writeTier2JsonContained`, list-versus-migrations test); `.bkit/core/engine/install/modules/claude.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 | Retired v6.2.0 shipped Claude asks removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `pruneRetiredSettingsEntries`) | The 41 `permissions.ask` rows `v6.2.0` shipped in `.claude/settings.json` → removed by exact match: `Bash(sudo:*)`, `Bash(doas:*)`, `Bash(brew install:*)`, `Bash(pnpm publish:*)`, `Bash(npm publish:*)`, `Bash(bun publish:*)`, `Bash(git reset --hard:*)`, `Bash(git clean -fd:*)`, `Bash(git clean -fdx:*)`, `Bash(git filter-branch:*)`, `Bash(git checkout -- .:*)`, `Bash(git restore .:*)`, `Bash(git stash drop:*)`, `Bash(git stash clear:*)`, `Bash(git rebase -i:*)`, `Bash(gh repo delete:*)`, `Bash(gh pr close:*)`, `Bash(gh release delete:*)`, `Bash(git reset *--hard*)`, `Bash(git -* reset *--hard*)`, `Bash(git clean -*f*)`, `Bash(git checkout *.)`, `Bash(git checkout * . *)`, `Bash(git restore *.)`, `Bash(git restore * . *)`, `Bash(git rebase * -i)`, `Bash(git rebase * -i *)`, `Bash(git rebase *--interactive*)`, `Bash(git * --no-verify)`, `Bash(git * --no-verify *)`, `Bash(git commit -n*)`, `Bash(git commit * -n)`, `Bash(git commit * -n *)`, `Bash(*bkit*tests jump*)`, `Bash(*cli.js tests jump*)`, `Bash(*cli.ts tests jump*)`, `Read(./.env)`, `Read(./.env.*)`, `Read(./**/.env)`, `Read(./**/.env.*)`, `Read(./.bkit/.env)`. Shipped through `v6.2.0`, dropped in `v6.3.0`: the shipped permission files carry no ask rule, and the shell guard refuses the commands once or denies them. A person's own ask rows stay. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
-| Retired OpenCode permission asks removed | `.bkit/core/engine/install/write.ts` (`RETIRED_OPENCODE_BASH_ENTRIES`, `RETIRED_OPENCODE_PERMISSION_ENTRIES`); `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson`) | An exact `"ask"` key listed in `RETIRED_OPENCODE_BASH_ENTRIES` in `permission.bash`, or in `RETIRED_OPENCODE_PERMISSION_ENTRIES` in `permission.read` (`*.env`, `*.env.*`) and `permission.webfetch` (`*`), of `.opencode/opencode.json` → removed before `deepMergeJson` unless the rendered template still ships the key; the template now ships `permission.webfetch` as `"allow"`. A `permission` map for a key the template ships as a plain string (`webfetch`) is kept only when it holds a row whose value is not `"allow"`; a map of `"allow"` rows, such as the `*<host>*` rows `v6.1.0` to `v6.2.0` wrote, is replaced by the shipped string. The `"ask"` keys cover the `curl *` / `wget *` rows and every generated shell ask through `v6.2.0`. The `"deny"` keys `rm -rf /*`, `rm -rf ~/*`, `rm -rf $HOME/*`, `rm -rf ${HOME}/*`, `rm -fr /*`, `rm -fr ~/*`, `rm -fr $HOME/*`, `rm -fr ${HOME}/*` and `chmod -R 777 /*`, shipped in `v6.2.0` and dropped in `v6.3.0`, are removed the same way, because OpenCode reads `*` as any text, so they denied a temp-folder delete or `chmod` the hook allows. The bare root keys (`rm -rf /`, `rm -rf ~/`, `chmod -R 777 /` and the rest) and every other `"deny"` key are still generated from `SHELL_DENY_TABLE`, so install and upgrade keep them. Consumer-owned keys and any key with another effect stay untouched. Add one list line and one release range here per later retired key. | up to 6.2.0 | `.bkit/core/engine/install/modules/opencode.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
+| Retired OpenCode permission entries removed | `.bkit/core/engine/install/write.ts` (`RETIRED_SETTINGS_ENTRIES`, `findRetiredSettingsEntries`, `pruneRetiredSettingsEntries`, `reportRetiredSettingsEntries`); `.bkit/core/engine/install/modules/opencode.ts` (`reconcileOpencodeJson`) | A map-key row of `RETIRED_SETTINGS_ENTRIES` for `.opencode/opencode.json`: the key held under its `permission.<map>` with exactly the retired value → removed before `deepMergeJson`, unless the rendered template still ships the key (any value). A retired key held with another value is kept, and `bkit upgrade` warns that it holds another value. `bkit check` names a retired key still held (`retired-settings-entry`), and `bkit upgrade` prints one line per removed key. The `"ask"` keys in `permission.bash` (shipped through `v6.2.0`, `curl *` / `wget *` and every generated shell ask): `sudo *`, `doas *`, `brew install*`, `pnpm publish*`, `npm publish*`, `bun publish*`, `curl *`, `wget *`, `git push*`, `git -* push*`, `git push * --force-with-lease*`, `git reset*`, `git -* reset*`, `git reset --hard*`, `git clean -fd*`, `git clean -fdx*`, `git filter-branch*`, `git checkout -- .*`, `git restore .*`, `git stash*`, `git -* stash*`, `git stash drop*`, `git stash clear*`, `git rebase -i*`, `gh repo delete*`, `gh pr close*`, `gh pr merge*`, `gh release delete*`, `git reset *--hard*`, `git -* reset *--hard*`, `git clean -*f*`, `git checkout *.`, `git checkout * . *`, `git restore *.`, `git restore * . *`, `git rebase * -i`, `git rebase * -i *`, `git rebase *--interactive*`, `git * --no-verify`, `git * --no-verify *`, `git commit -n*`, `git commit * -n`, `git commit * -n *`, `*bkit*tests jump*`, `*cli.js tests jump*`, `*cli.ts tests jump*`. The `"ask"` keys `*.env` and `*.env.*` in `permission.read` and `*` in `permission.webfetch` (shipped through `v6.2.0`); the template now ships `permission.webfetch` as `"allow"`. The `"deny"` keys `rm -rf /*`, `rm -rf ~/*`, `rm -rf $HOME/*`, `rm -rf ${HOME}/*`, `rm -fr /*`, `rm -fr ~/*`, `rm -fr $HOME/*`, `rm -fr ${HOME}/*` and `chmod -R 777 /*` in `permission.bash`, shipped in `v6.2.0` and dropped in `v6.3.0`, because OpenCode reads `*` as any text, so they denied a temp-folder delete or `chmod` the hook allows. A `permission` map for a key the template ships as a plain string (`webfetch`) is kept only when it holds a row whose value is not `"allow"`; a map of `"allow"` rows, such as the `*<host>*` rows `v6.1.0` to `v6.2.0` wrote, is replaced by the shipped string. The bare root keys (`rm -rf /`, `rm -rf ~/`, `chmod -R 777 /` and the rest) and every other `"deny"` key are still generated from `SHELL_DENY_TABLE`, so install and upgrade keep them. Consumer-owned keys and any key with another effect stay untouched. Add one list line and one release range here per later retired key. | up to 6.2.0 | `.bkit/core/engine/install/write.test.ts`; `.bkit/core/engine/install/modules/opencode.integration.test.ts`; `.bkit/core/engine/commands/install/upgrade.integration.test.ts` |
 
 ## Detect-only guards
 
diff --git a/docs/testing.md b/docs/testing.md
index 815103515..7ff0e59cd 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -924,9 +924,9 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | Integration | Round-trip byte-identity vs `tests/fixtures/heavy-customised-consumer/`; OpenCode uninstall zero-footprint (P4.T7); a real install, reinstall and uninstall keep a hand-added grant equal to a derived one and remove the grants bkit added. |
 | `.bkit/core/engine/install/manifest.test.ts` | Unit | Per-module install-write manifest assertions. |
 | `.bkit/core/engine/install/write.integration.test.ts` | Integration | Consumer key survival through `writeTier2JsonContained` (inline consumer settings, cursor v1 schema); OpenCode reconverge. |
-| `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`) | Unit | List merge in a drifted managed JSON file: plain-value lists keep the template's entries in template order then consumer-only entries; hook-group lists replace a consumer group that holds a hook `command` the template group holds and keep every other consumer group; a consumer hook inside a bkit group survives; a second merge is a no-op; `pruneMovedBkitHooks` strips moved `bkit-*` entries from old events before `deepContains` and during merge while preserving sibling consumer hooks. Retired Antigravity hook drivers (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`) replace unedited stale `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` and `bkit-rules.cjs` drivers and warn on edited copies. Retired settings entries (`RETIRED_SETTINGS_ENTRIES`): the exact entry is removed with the person's entries untouched; a look-alike is kept and reported once against the closest retired entry, warned about only without an advisory list, and the warning never calls it an edited copy; a contained template writes the pruned document in the file's own order; a real run prints each removed entry once, even when the file holds it twice, then the personal and the team route to keep it once per file, worded as a grant bkit would remove on a dry run, and a grant a derived wildcard covers is named as covered by it (would be covered, on a dry run) with no route; a dry run with an advisory list pushes one advisory to run `bkit upgrade`; every list entry has a `docs/migrations.md` row naming its source tags, and no list value is in the shipped `.bkit/shared/.claude/settings.json` at its path; a deny rule named by an injected retired list is not removed and throws (`does not remove a deny rule named by an injected retired list`). |
+| `.bkit/core/engine/install/write.test.ts` (`mergeManagedJson`) | Unit | List merge in a drifted managed JSON file: plain-value lists keep the template's entries in template order then consumer-only entries; hook-group lists replace a consumer group that holds a hook `command` the template group holds and keep every other consumer group; a consumer hook inside a bkit group survives; a second merge is a no-op; `pruneMovedBkitHooks` strips moved `bkit-*` entries from old events before `deepContains` and during merge while preserving sibling consumer hooks. Retired Antigravity hook drivers (`RETIRED_DRIVER_HASHES`, `EDITED_DRIVER_FIXES`) replace unedited stale `bkit-gateguard.cjs`, `bkit-guardrails.cjs`, `bkit-readguard.cjs` and `bkit-rules.cjs` drivers and warn on edited copies. Retired settings entries (`RETIRED_SETTINGS_ENTRIES`): the exact entry is removed with the person's entries untouched; a look-alike is kept and reported once against the closest retired entry, warned about only without an advisory list, and the warning never calls it an edited copy; a contained template writes the pruned document in the file's own order; a real run prints each removed entry once, even when the file holds it twice, then the personal and the team route to keep it once per file, worded as a grant bkit would remove on a dry run, and a grant a derived wildcard covers is named as covered by it (would be covered, on a dry run) with no route; a dry run with an advisory list pushes one advisory to run `bkit upgrade`; every list entry has a `docs/migrations.md` row naming its source tags, and no list value is in the shipped `.bkit/shared/.claude/settings.json` at its path; a deny rule named by an injected retired list is not removed and throws (`does not remove a deny rule named by an injected retired list`). OpenCode map-key rows: a retired key with the retired value is removed, a key holding an object or another value is kept (an `edited` finding for a string value), a member or key the rendered template ships is skipped, and an injected map-key or non-bkit hook-command row throws. Hook-command rows (an injected `hook: true` row): the command is stripped from its group beside the person's hook, an emptied group is dropped, a command the template still runs under that event stays, and the report names it by event with no grant-keeping advice. A second file's entries, or a moved `bkit-*` hook, join the one `retired-settings-entry` advisory, and a real run names a moved hook with its old and new events. |
 | `.bkit/core/engine/install/modules/claude.integration.test.ts` (retired settings entries) | Integration | A dry run over a `.claude/settings.json` holding a retired grant records the file as drift and pushes one `retired-settings-entry` advisory naming it; a clean file records neither; a look-alike gets no advisory; an exact retired tool grant a person added is removed while the derived allow equal to a retired value keeps its place in the list and is not reported as removed; a retired value the `mcp-servers` block derives is kept and records no drift on the next dry run (`keeps a retired value the mcp-servers block derives and records no drift on the next dry run`). |
-| `.bkit/core/engine/commands/install/upgrade.test.ts` and `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | Unit and Integration | Diff engine, drift detection, `--auto-apply` semantics. Managed-version marker guard: every non-JSON, non-template file a real full install writes carries the marker and equals `listStampedFiles`; a version bump restamps every marker with no conflict and `bkit check` is then clean. A 5.1.0 Antigravity `hooks.json` (fixture `tests/fixtures/antigravity-5.1.0/hooks.json`) upgrades onto the shipped matchers (guardrails on `view_file\|read_file\|run_command`), retires stale Antigravity hook drivers (`bkit-readguard.cjs`, `bkit-rules.cjs`) and prunes moved `PreToolUse` `bkit-rules.cjs` registrations. The self-bump starts `PACKAGE_RUNNER` (stub on `PATH`) for `add -D` and the re-exec. An upgrade from a 5.2.4 `.bkit/lite.md` retires the managed block and keeps the consumer section. An upgrade over a settings file holding a retired grant removes it, keeps the person's entries and names each removed entry; over a contained settings file it removes the retired entry and keeps key and entry order; a dry run names each entry it would remove and leaves the file as it was. An install over a retired grant says it removed it. A look-alike is printed once by one upgrade run, and never by `bkit check` (which exits 0), `bkit install` or `.bkit/advisories.md`. |
+| `.bkit/core/engine/commands/install/upgrade.test.ts` and `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | Unit and Integration | Diff engine, drift detection, `--auto-apply` semantics. Managed-version marker guard: every non-JSON, non-template file a real full install writes carries the marker and equals `listStampedFiles`; a version bump restamps every marker with no conflict and `bkit check` is then clean. A 5.1.0 Antigravity `hooks.json` (fixture `tests/fixtures/antigravity-5.1.0/hooks.json`) upgrades onto the shipped matchers (guardrails on `view_file\|read_file\|run_command`), retires stale Antigravity hook drivers (`bkit-readguard.cjs`, `bkit-rules.cjs`) and prunes moved `PreToolUse` `bkit-rules.cjs` registrations. The self-bump starts `PACKAGE_RUNNER` (stub on `PATH`) for `add -D` and the re-exec. An upgrade from a 5.2.4 `.bkit/lite.md` retires the managed block and keeps the consumer section. An upgrade over a settings file holding a retired grant removes it, keeps the person's entries and names each removed entry; over a contained settings file it removes the retired entry and keeps key and entry order; a dry run names each entry it would remove and leaves the file as it was. An install over a retired grant says it removed it. Two OpenCode providers name each retired key once on a dry run; five installed hosts (Claude, Cursor, Codex, Antigravity, OpenCode) give one `retired-settings-entry` advisory naming every file holding a retired entry, an upgrade removes and names each (the moved Antigravity hook included) and a second check is clean; an in-process upgrade strips a registered hook-command row, drops the emptied group and keeps the person's hook. A look-alike is printed once by one upgrade run, and never by `bkit check` (which exits 0), `bkit install` or `.bkit/advisories.md`. |
 | `.bkit/core/engine/install/network-allowlist.test.ts` | Unit | `writeNetworkAllowlist`: writes `.bkit/allowlist.json` from the egress registry plus consumer `allowed-domains`, records `fingerprint` (Claude list) and `widenedFingerprint` (Cursor and Codex list, moving when `allowed-domains` changes), idempotent, dry-run records the same writeset, regenerates a hand edit whole; removes a `.cursor/allowlist.json` only when `.bkit/version` records it. |
 | `.bkit/core/engine/install/template-notes.test.ts` | Unit | `migrateTemplateNotes`: removes bkit's old `<!-- Note: … -->` line above `<!-- bkit:start -->` in installed `docs/templates/bkit-*.md` only when its text matches one of the 7 shipped wordings, table-driven over the exact wordings from history, and the hash set must equal `RETIRED_TEMPLATE_NOTE_HASHES`. Also covers CRLF on the lines above the block only, a leading byte-order mark kept, and a file with CRLF throughout, two start markers, or the note below the block left unchanged. Keeps the consumer's own lines and own note silently; keeps an edited bkit note and prints one line naming the file, once across a dry run and a real run, with `…` only when the line is cut. Skips a symlinked template, leaves a migrated file and the consumer's own templates untouched, ignores a missing folder, idempotent, dry-run records the same writeset. |
 | `.bkit/core/engine/install/context-ci-workflow.test.ts` | Unit | `scopeCiRunLookups`: scopes the shipped `context=ci` and `context=e2e` CI-run lookups below `<!-- bkit:end -->` to the configured workflow file, keeps CR line endings, idempotent. Leaves a lookup inside the managed block, one that already names a workflow and a file without `bkit:end` unchanged; leaves an edited lookup, or every lookup when the workflow name is not a plain file name, and lists it as unscoped. |
@@ -1079,6 +1079,7 @@ const violations = runGrader({ parentSha, phase: "ship", gitAdapter: realGitAdap
 | install-flag selection and `bkit doctor` / `bkit status` | `.bkit/core/engine/cli.test.ts` (plan-v4-3 Task 4.1) | additive install; doctor / status verbs |
 | OpenCode manifest round-trip | `.bkit/core/engine/commands/install/uninstall.integration.test.ts` | install → zero drift → uninstall → zero `.opencode/` footprint |
 | OpenCode reconverge on upgrade | `.bkit/core/engine/install/write.integration.test.ts` | consumer keys in `opencode.json` survive; bkit keys reconverged |
+| OpenCode retired keys | `.bkit/core/engine/install/modules/opencode.integration.test.ts` (`reconcileOpencodeJson — retired entries reporting`) | a dry run with an advisory list records one `retired-settings-entry` advisory naming each retired key; a real run names each removed key; a key held with another value is kept with one warning |
 | GateGuard OpenCode plugin | `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | advisory fires, subagents included, dedup, docs density advisory, managed-block boundary |
 | Guardrails OpenCode plugin | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts` | throws for a deny-tier command, returns for a safe one and on its own error; holds a shell edit once with the shell-edit notice and the per-file checklist, then runs the identical retry; install writes, lists and removes `bkit-guardrails.js` |
 | GateGuard markered-text | `.bkit/core/engine/install/modules/claude.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts` | install and upgrade engines: fresh install writes the slash-comment block, a marker-less consumer file gets the block appended, upgrade round-trip refreshes the block while preserving consumer content outside it |
