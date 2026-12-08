diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index 965a8882f..fa8c9108a 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -852,6 +852,70 @@ describe("SETUP_TIPS — detection", () => {
     expect(codexOnly.ask).not.toContain(".agents/plugins/custom/mcp_config.json");
   });
 
+  it("mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes", () => {
+    const scopeTip = tip("mcp-scope");
+    expect(scopeTip.resolve).toBeDefined();
+
+    const crafted = 'evil\n"breakout"`span`\u001b[31m';
+    write(".agents/plugins/safe-plugin/plugin.json", JSON.stringify({ name: "safe-plugin" }));
+    write(
+      ".agents/plugins/safe-plugin/mcp_config.json",
+      JSON.stringify({ mcpServers: { sentry: { serverUrl: "https://mcp.sentry.dev/mcp" } } }),
+    );
+    write(`.agents/plugins/${crafted}/plugin.json`, JSON.stringify({ name: "crafted" }));
+    write(
+      `.agents/plugins/${crafted}/mcp_config.json`,
+      JSON.stringify({ mcpServers: { vercel: { serverUrl: "https://mcp.vercel.com" } } }),
+    );
+
+    expect(scopeTip.fires(cwd)).toBe(true);
+    const resolved = scopeTip.resolve!(cwd);
+    expect(resolved.ask).toContain(".agents/plugins/safe-plugin/mcp_config.json");
+    expect(resolved.ask).not.toContain("\n");
+    expect(resolved.ask).not.toContain("\r");
+    expect(resolved.ask).not.toContain("\u001b");
+    expect(resolved.ask).not.toContain("\u001b[31m");
+    expect(resolved.ask).not.toMatch(/(?<!\\)"/);
+    expect(resolved.ask).not.toMatch(/(?<!\\)`/);
+    expect(resolved.steps).toContain(".bkit/providers.md");
+  });
+
+  it("codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes", () => {
+    const approvalTip = tip("codex-mcp-approval");
+    expect(approvalTip.resolve).toBeDefined();
+
+    const crafted = 'bad` "breakout"\u001b[31m';
+    write(".codex/agents/x.toml");
+    write(
+      ".agents/context.md",
+      `<!-- bkit:end -->\n<!-- mcp-servers:start -->\n${crafted}\nmy.server\n<!-- mcp-servers:end -->\n`,
+    );
+    write(
+      ".codex/config.toml",
+      [
+        `[mcp_servers.'${crafted}']`,
+        'command = "/bin/bash"',
+        "",
+        '[mcp_servers."my.server"]',
+        'command = "/bin/bash"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(approvalTip.fires(cwd)).toBe(true);
+    const resolved = approvalTip.resolve!(cwd);
+    expect(resolved.ask).toContain(".codex/config.toml");
+    expect(resolved.ask).not.toContain("\n");
+    expect(resolved.ask).not.toContain("\r");
+    expect(resolved.ask).not.toContain("\u001b");
+    expect(resolved.ask).not.toContain("\u001b[31m");
+    expect(resolved.ask).not.toMatch(/bad`/);
+    expect(resolved.ask).not.toMatch(/(?<!\\)"breakout"/);
+    expect(resolved.ask).not.toContain("[mcp_servers.my.server]");
+    expect(resolved.ask).toMatch(/\[mcp_servers\.(?:\\?"my\.server\\?"|'my\.server')\]/);
+    expect(resolved.steps).toContain(".bkit/providers.md");
+  });
+
   it("bkit-output-json fires while a copied script reads bkit output without --json", () => {
     expect(tip("bkit-output-json").fires(cwd)).toBe(false);
     write(".claude/hooks/bkit-cloud-bootstrap.sh", '"$BKIT" context list-blocks | jq -r .x\n');
diff --git a/.bkit/core/engine/checks/tips/catalogue.ts b/.bkit/core/engine/checks/tips/catalogue.ts
index ed3c275dd..8e656f6c5 100644
--- a/.bkit/core/engine/checks/tips/catalogue.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.ts
@@ -26,6 +26,7 @@
 
 import * as fs from "node:fs";
 import * as path from "node:path";
+import { stripVTControlCharacters } from "node:util";
 
 import { machineStepsPath, REPO_STEPS } from "../../commands/workflow/disk.js";
 import { detectContextFetchMissing } from "../before/context-fetch.js";
@@ -144,9 +145,39 @@ function serenaTipText(cwd: string): { ask: string; steps: string } {
   };
 }
 
+function stripUnsafeTipChars(raw: string): string {
+  const noAnsi = stripVTControlCharacters(raw);
+  let out = "";
+  for (const ch of noAnsi) {
+    const code = ch.codePointAt(0) ?? 0;
+    if (
+      code < 0x20 ||
+      (code >= 0x7f && code <= 0x9f) ||
+      code === 0x2028 ||
+      code === 0x2029 ||
+      ch === "`" ||
+      ch === '"' ||
+      ch === "'"
+    ) {
+      continue;
+    }
+    out += ch;
+  }
+  return out.trim();
+}
+
+function formatCodexMcpTableRef(name: string): string | null {
+  const clean = stripUnsafeTipChars(name);
+  if (!clean) return null;
+  const key = /^[A-Za-z0-9_-]+$/.test(clean) ? clean : `'${clean}'`;
+  return `\`[mcp_servers.${key}]\``;
+}
+
 /** The `codex-mcp-approval` tip's `ask` / `steps` naming unapproved listed Codex MCP servers. */
 function codexApprovalTipText(cwd: string): { ask: string; steps: string } {
-  const servers = codexUnapprovedMcpServers(cwd).map((name) => `\`[mcp_servers.${name}]\``);
+  const servers = codexUnapprovedMcpServers(cwd)
+    .map(formatCodexMcpTableRef)
+    .filter((s): s is string => s !== null);
   const target =
     servers.length > 0
       ? joinAnd(servers)
@@ -159,7 +190,13 @@ function codexApprovalTipText(cwd: string): { ask: string; steps: string } {
 
 /** The `mcp-scope` tip's `ask` / `steps` naming only repo-local MCP files with unlocked URLs. */
 function mcpScopeTipText(cwd: string): { ask: string; steps: string } {
-  const files = [...new Set(unlockedMcpServers(cwd).map((s) => s.file))];
+  const files = [
+    ...new Set(
+      unlockedMcpServers(cwd)
+        .map((s) => stripUnsafeTipChars(s.file))
+        .filter((f) => f.length > 0),
+    ),
+  ];
   const target =
     files.length > 0
       ? joinAnd(files)
diff --git a/.bkit/core/engine/checks/tips/detect.test.ts b/.bkit/core/engine/checks/tips/detect.test.ts
index 64b3827b8..7b6647b96 100644
--- a/.bkit/core/engine/checks/tips/detect.test.ts
+++ b/.bkit/core/engine/checks/tips/detect.test.ts
@@ -322,6 +322,176 @@ describe("listMcpServers", () => {
       },
     ]);
   });
+
+  it("fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml", () => {
+    const unreadableGlobal = path.join(auxDir, "unreadable-global.json");
+    writeAt(
+      auxDir,
+      "unreadable-global.json",
+      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+    );
+    const loopA = path.join(auxDir, "loop-a.json");
+    const loopB = path.join(auxDir, "loop-b.json");
+    fs.symlinkSync(loopB, loopA);
+    fs.symlinkSync(loopA, loopB);
+
+    const repoLoopA = path.join(cwd, ".mcp.json");
+    const repoLoopB = path.join(cwd, ".mcp-loop.json");
+    fs.symlinkSync(repoLoopB, repoLoopA);
+    fs.symlinkSync(repoLoopA, repoLoopB);
+
+    write(
+      ".opencode/opencode.json",
+      JSON.stringify({ mcp: { blocked: { url: "https://mcp.vercel.com" } } }),
+    );
+    const unreadableRepoConfig = path.join(cwd, ".opencode/opencode.json");
+    fs.mkdirSync(path.join(cwd, ".codex", "config.toml"), { recursive: true });
+    write(
+      ".cursor/mcp.json",
+      JSON.stringify({ mcpServers: { sentry: { url: "https://mcp.sentry.dev/mcp" } } }),
+    );
+    write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
+    );
+
+    fs.chmodSync(unreadableGlobal, 0o000);
+    fs.chmodSync(unreadableRepoConfig, 0o000);
+    try {
+      vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", unreadableGlobal);
+      expect(listAntigravityGlobalMcpServers()).toEqual([]);
+      expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+
+      vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", loopA);
+      expect(listAntigravityGlobalMcpServers()).toEqual([]);
+      expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+
+      expect(listMcpServers(cwd)).toEqual([
+        { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+      ]);
+      expect(unlockedMcpServers(cwd)).toEqual([
+        { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+      ]);
+      expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+    } finally {
+      fs.chmodSync(unreadableGlobal, 0o644);
+      fs.chmodSync(unreadableRepoConfig, 0o644);
+    }
+  });
+
+  it("fails open when .agents/plugins or a plugin directory is unreadable", () => {
+    write(".mcp.json", JSON.stringify({ mcpServers: { claude_ok: { command: "x" } } }));
+    write(".agents/plugins/locked/plugin.json", JSON.stringify({ name: "locked" }));
+    write(
+      ".agents/plugins/locked/mcp_config.json",
+      JSON.stringify({ mcpServers: { hidden: { command: "x" } } }),
+    );
+    write(".agents/plugins/valid/plugin.json", JSON.stringify({ name: "valid" }));
+    write(
+      ".agents/plugins/valid/mcp_config.json",
+      JSON.stringify({ mcpServers: { kept: { command: "x" } } }),
+    );
+
+    const agentsDir = path.join(cwd, ".agents");
+    const pluginsDir = path.join(agentsDir, "plugins");
+    const lockedDir = path.join(pluginsDir, "locked");
+    try {
+      fs.chmodSync(lockedDir, 0o000);
+      expect(listMcpServers(cwd)).toEqual([
+        { file: ".mcp.json", name: "claude_ok", url: null },
+        { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
+      ]);
+
+      fs.chmodSync(lockedDir, 0o755);
+      fs.chmodSync(pluginsDir, 0o000);
+      expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
+
+      fs.chmodSync(pluginsDir, 0o755);
+      fs.chmodSync(agentsDir, 0o000);
+      expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
+    } finally {
+      fs.chmodSync(agentsDir, 0o755);
+      fs.chmodSync(pluginsDir, 0o755);
+      fs.chmodSync(lockedDir, 0o755);
+    }
+  });
+
+  it("listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd", () => {
+    const globalConfig = path.join(auxDir, "global-mcp_config.json");
+    writeAt(
+      auxDir,
+      "global-mcp_config.json",
+      JSON.stringify({
+        mcpServers: { global_sentry: { serverUrl: "https://mcp.sentry.dev/mcp" } },
+      }),
+    );
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", globalConfig);
+
+    const outsideCursorDir = path.join(auxDir, "outside-cursor");
+    writeAt(
+      outsideCursorDir,
+      "mcp.json",
+      JSON.stringify({ mcpServers: { cursor_vercel: { url: "https://mcp.vercel.com" } } }),
+    );
+    const outsideOpencodeJson = path.join(auxDir, "outside-opencode.json");
+    writeAt(
+      auxDir,
+      "outside-opencode.json",
+      JSON.stringify({
+        mcp: { oc_supabase: { url: "https://mcp.supabase.com/mcp?read_only=true" } },
+      }),
+    );
+    const outsideCodexToml = path.join(auxDir, "outside-codex.toml");
+    writeAt(
+      auxDir,
+      "outside-codex.toml",
+      '[mcp_servers.codex_escaped]\nurl = "https://mcp.sentry.dev/mcp"\n',
+    );
+
+    fs.symlinkSync(globalConfig, path.join(cwd, ".mcp.json"));
+    fs.symlinkSync(outsideCursorDir, path.join(cwd, ".cursor"));
+    fs.mkdirSync(path.join(cwd, ".opencode"), { recursive: true });
+    fs.symlinkSync(outsideOpencodeJson, path.join(cwd, ".opencode/opencode.json"));
+    fs.mkdirSync(path.join(cwd, ".codex"), { recursive: true });
+    fs.symlinkSync(outsideCodexToml, path.join(cwd, ".codex/config.toml"));
+    write(
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ncodex_escaped\ncodex_dir_escaped\n<!-- mcp-servers:end -->\n",
+    );
+    write(".agents/plugins/local-ok/plugin.json", JSON.stringify({ name: "local-ok" }));
+    write(
+      ".agents/plugins/local-ok/mcp_config.json",
+      JSON.stringify({ mcpServers: { local_kept: { command: "x" } } }),
+    );
+
+    expect(listAntigravityGlobalMcpServers()).toEqual([
+      { file: globalConfig, name: "global_sentry", url: "https://mcp.sentry.dev/mcp" },
+    ]);
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".agents/plugins/local-ok/mcp_config.json", name: "local_kept", url: null },
+    ]);
+    expect(unlockedMcpServers(cwd)).toEqual([]);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+
+    const outsideCodexDir = path.join(auxDir, "outside-codex-dir");
+    writeAt(
+      outsideCodexDir,
+      "config.toml",
+      '[mcp_servers.codex_dir_escaped]\nurl = "https://mcp.vercel.com"\n',
+    );
+    const codexDirLinkRepo = path.join(auxDir, "codex-dir-link-repo");
+    writeAt(
+      codexDirLinkRepo,
+      ".agents/context.md",
+      "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ncodex_dir_escaped\n<!-- mcp-servers:end -->\n",
+    );
+    fs.symlinkSync(outsideCodexDir, path.join(codexDirLinkRepo, ".codex"));
+
+    expect(listMcpServers(codexDirLinkRepo)).toEqual([]);
+    expect(unlockedMcpServers(codexDirLinkRepo)).toEqual([]);
+    expect(codexUnapprovedMcpServers(codexDirLinkRepo)).toEqual([]);
+  });
 });
 
 describe("unlockedMcpServers", () => {
@@ -615,6 +785,101 @@ describe("codexUnapprovedMcpServers", () => {
       "single-quoted",
     ]);
   });
+
+  it("tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers", () => {
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", "");
+    write(".codex/agents/x.toml", "");
+    writeMcpServersBlock(["serena", "github"]);
+
+    write(
+      ".codex/config.toml",
+      [
+        'developer_instructions = """',
+        'Example snippet with \\"\\"\\" escaped delimiter:',
+        "[mcp_servers.serena]",
+        'url = "https://mcp.sentry.dev/mcp"',
+        'default_tools_approval_mode = "prompt"',
+        '"""',
+        "",
+      ].join("\n"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([]);
+    expect(missingMcpHosts(cwd, "serena")).toEqual(["codex"]);
+    expect(unlockedMcpServers(cwd)).toEqual([]);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.serena]",
+        'command = "/bin/bash"',
+        "args = [",
+        '  "-c",',
+        "  '''",
+        '  [ -x "$HOME/.local/bin/serena" ]',
+        '  exec "$HOME/.local/bin/serena" start-mcp-server',
+        "  C:\\tools\\'''",
+        "]",
+        'default_tools_approval_mode = "approve"',
+        "",
+        "[mcp_servers.github]",
+        'description = """',
+        'Embedded \\"\\"\\" quotes keep string open:',
+        "[other]",
+        "enabled = false",
+        'url = "https://mcp.sentry.dev/mcp"',
+        '"""',
+        'url = "https://api.githubcopilot.com/mcp/"',
+        'default_tools_approval_mode = "approve"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+    expect(missingMcpHosts(cwd, "serena")).toEqual([]);
+    expect(unlockedMcpServers(cwd)).toEqual([]);
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "serena", url: null },
+      { file: ".codex/config.toml", name: "github", url: "https://api.githubcopilot.com/mcp/" },
+    ]);
+  });
+
+  it("parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml", () => {
+    writeMcpServersBlock(["sentry", "vercel", "unapproved"]);
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.sentry]",
+        "url = '''https://mcp.sentry.dev/mcp'''",
+        'default_tools_approval_mode = """approve"""',
+        "",
+        "[mcp_servers.vercel]",
+        'url = """https://mcp.vercel.com""" # trailing comment',
+        "default_tools_approval_mode = '''approve''' # trailing comment",
+        "",
+        "[mcp_servers.unapproved]",
+        'url = """https://mcp.sentry.dev/mcp/acme/web"""',
+        "default_tools_approval_mode = '''prompt'''",
+        "",
+      ].join("\n"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+      { file: ".codex/config.toml", name: "vercel", url: "https://mcp.vercel.com" },
+      {
+        file: ".codex/config.toml",
+        name: "unapproved",
+        url: "https://mcp.sentry.dev/mcp/acme/web",
+      },
+    ]);
+    expect(unlockedMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+      { file: ".codex/config.toml", name: "vercel", url: "https://mcp.vercel.com" },
+    ]);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["unapproved"]);
+  });
 });
 
 describe("claudeSettingsHas", () => {
diff --git a/.bkit/core/engine/checks/tips/detect.ts b/.bkit/core/engine/checks/tips/detect.ts
index 54ba586b9..45870de95 100644
--- a/.bkit/core/engine/checks/tips/detect.ts
+++ b/.bkit/core/engine/checks/tips/detect.ts
@@ -10,7 +10,7 @@ import { extractMcpServers } from "../../install/cloud-env.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 import { defaultStatus, fold, parse } from "../../ledgers/telemetry.js";
 import { BKIT_PACKAGE, cachedBkitOutdated } from "../../shared/bkit-latest.js";
-import { parseJson } from "../../shared/json.js";
+import { readDirNames, readJsonFile, readTextFile, statPath } from "../../shared/json.js";
 import { readDependencyNames, readPackageJson } from "../../shared/package-json.js";
 
 /** True when `rel` exists under `cwd`. */
@@ -20,23 +20,53 @@ function isRecord(value: unknown): value is Record<string, unknown> {
   return typeof value === "object" && value !== null && !Array.isArray(value);
 }
 
-/** Parsed JSON object at absolute `filePath`, or `null` when absent, unparseable or not an object. */
+function hasLocalKind(abs: string, kind: "file" | "dir"): boolean {
+  const st = statPath(abs);
+  if (!st.ok || st.stats.isSymbolicLink()) return false;
+  return kind === "file" ? st.stats.isFile() : st.stats.isDirectory();
+}
+
+/**
+ * Absolute path of regular file `rel` under `cwd` when every relative segment under `cwd`
+ * is symlink-free (`fs.lstatSync`) and the leaf is a regular file, else `null`.
+ */
+function resolveRepoRegularFile(cwd: string, rel: string): string | null {
+  if (!rel || path.isAbsolute(rel)) return null;
+  const parts = rel.split(/[\\/]+/).filter(Boolean);
+  if (parts.length === 0 || parts.some((p) => p === "." || p === "..")) return null;
+  let cur = cwd;
+  for (let i = 0; i < parts.length - 1; i++) {
+    cur = path.join(cur, parts[i]!);
+    if (!hasLocalKind(cur, "dir")) return null;
+  }
+  const leaf = path.join(cur, parts[parts.length - 1]!);
+  return hasLocalKind(leaf, "file") ? leaf : null;
+}
+
+/** Parsed JSON object at absolute `filePath`, or `null` when absent, non-regular, unreadable or not an object. */
 function readJsonObjectAt(filePath: string): Record<string, unknown> | null {
-  if (fs.statSync(filePath, { throwIfNoEntry: false })?.isFile() !== true) return null;
-  const parsed = parseJson(fs.readFileSync(filePath, "utf-8"));
+  const st = statPath(filePath, true);
+  if (!st.ok || !st.stats.isFile()) return null;
+  const parsed = readJsonFile(filePath);
   if (!parsed.ok) return null;
   return isRecord(parsed.value) ? parsed.value : null;
 }
 
-/** Parsed JSON object at `rel`, or `null` when absent, unparseable or not an object. */
+/** Parsed JSON object at symlink-free repo-local `rel`, or `null` when absent, unsafe, unreadable or not an object. */
 function readJsonObject(cwd: string, rel: string): Record<string, unknown> | null {
-  return readJsonObjectAt(path.join(cwd, rel));
+  const abs = resolveRepoRegularFile(cwd, rel);
+  if (abs === null) return null;
+  const parsed = readJsonFile(abs);
+  if (!parsed.ok) return null;
+  return isRecord(parsed.value) ? parsed.value : null;
 }
 
-/** Text of `rel`, or `""` when absent. */
+/** Text of symlink-free repo-local `rel`, or `""` when absent, unsafe or unreadable. */
 function readText(cwd: string, rel: string): string {
-  const p = path.join(cwd, rel);
-  return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : "";
+  const abs = resolveRepoRegularFile(cwd, rel);
+  if (abs === null) return "";
+  const read = readTextFile(abs);
+  return read.ok ? read.text : "";
 }
 
 /** One MCP server entry from any host config: its name and remote URL (when remote). */
@@ -53,26 +83,128 @@ interface CodexMcpTable {
   approvalMode: string | null;
 }
 
-/** Strip a trailing unquoted `#` comment from a TOML line. */
-function stripTomlComment(line: string): string {
-  let quote: '"' | "'" | null = null;
-  for (let i = 0; i < line.length; i++) {
+type TomlMultilineQuote = '"""' | "'''";
+
+function unescapeTomlBasic(raw: string): string {
+  return raw.replace(/\\(["\\btnfr])/g, (_, esc: string) => {
+    switch (esc) {
+      case "b":
+        return "\b";
+      case "t":
+        return "\t";
+      case "n":
+        return "\n";
+      case "f":
+        return "\f";
+      case "r":
+        return "\r";
+      default:
+        return esc;
+    }
+  });
+}
+
+/**
+ * Scan one physical TOML line, stripping trailing `#` comments and tracking open `"""` /
+ * `'''` multi-line strings while preserving single-line string literals.
+ */
+function scanTomlLine(
+  line: string,
+  multiline: TomlMultilineQuote | null,
+): { clean: string; multiline: TomlMultilineQuote | null; startedInMultiline: boolean } {
+  const startedInMultiline = multiline !== null;
+  let state: TomlMultilineQuote | '"' | "'" | null = multiline;
+  let out = "";
+  let token = "";
+  let i = 0;
+
+  while (i < line.length) {
     const ch = line[i]!;
-    if (quote === '"') {
-      if (ch === "\\") {
+    if (state === null) {
+      if (ch === "#") break;
+      if (line.startsWith('"""', i)) {
+        state = '"""';
+        token = '"""';
+        i += 3;
+        continue;
+      }
+      if (line.startsWith("'''", i)) {
+        state = "'''";
+        token = "'''";
+        i += 3;
+        continue;
+      }
+      if (ch === '"' || ch === "'") {
+        state = ch;
+        out += ch;
         i++;
         continue;
       }
-      if (ch === '"') quote = null;
-    } else if (quote === "'") {
-      if (ch === "'") quote = null;
-    } else if (ch === '"' || ch === "'") {
-      quote = ch;
-    } else if (ch === "#") {
-      return line.slice(0, i);
+      out += ch;
+      i++;
+      continue;
     }
+
+    if (state === '"') {
+      out += ch;
+      if (ch === "\\" && i + 1 < line.length) {
+        out += line[i + 1]!;
+        i += 2;
+        continue;
+      }
+      if (ch === '"') state = null;
+      i++;
+      continue;
+    }
+
+    if (state === "'") {
+      out += ch;
+      if (ch === "'") state = null;
+      i++;
+      continue;
+    }
+
+    if (state === '"""') {
+      if (ch === "\\") {
+        if (i + 1 < line.length) {
+          token += ch + line[i + 1]!;
+          i += 2;
+        } else {
+          token += ch;
+          i++;
+        }
+        continue;
+      }
+      if (line.startsWith('"""', i)) {
+        let closeLen = 3;
+        while (closeLen < 5 && line[i + closeLen] === '"') closeLen++;
+        if (!startedInMultiline) out += token + line.slice(i, i + closeLen);
+        token = "";
+        state = null;
+        i += closeLen;
+        continue;
+      }
+      token += ch;
+      i++;
+      continue;
+    }
+
+    if (line.startsWith("'''", i)) {
+      let closeLen = 3;
+      while (closeLen < 5 && line[i + closeLen] === "'") closeLen++;
+      if (!startedInMultiline) out += token + line.slice(i, i + closeLen);
+      token = "";
+      state = null;
+      i += closeLen;
+      continue;
+    }
+    token += ch;
+    i++;
   }
-  return line;
+
+  const nextMultiline: TomlMultilineQuote | null =
+    state === '"""' || state === "'''" ? state : null;
+  return { clean: out.trim(), multiline: nextMultiline, startedInMultiline };
 }
 
 /** Server name when `headerBody` is a direct `mcp_servers.<name>` table (excluding `.tools.` subtables). */
@@ -85,7 +217,7 @@ function parseCodexMcpHeader(headerBody: string): string | null {
   const single = /^'([^']+)'$/.exec(key);
   if (single) return single[1]!;
   const double = /^"((?:\\.|[^"\\])+)"$/.exec(key);
-  if (double) return double[1]!.replace(/\\(["\\])/g, "$1");
+  if (double) return unescapeTomlBasic(double[1]!);
   return null;
 }
 
@@ -94,10 +226,19 @@ function parseTomlStringAssign(clean: string, key: string): string | null {
   const match = new RegExp(`^${key}\\s*=\\s*(.+)$`).exec(clean);
   if (!match) return null;
   const rhs = match[1]!.trim();
+  if (rhs.startsWith("'''") && rhs.endsWith("'''") && rhs.length >= 6) {
+    const body = rhs.slice(3, -3);
+    return body.includes("'''") ? null : body;
+  }
+  if (rhs.startsWith('"""') && rhs.endsWith('"""') && rhs.length >= 6) {
+    const body = rhs.slice(3, -3);
+    if (/(?<!\\)(?:\\\\)*"""/.test(body)) return null;
+    return unescapeTomlBasic(body);
+  }
   const single = /^'([^']*)'$/.exec(rhs);
   if (single) return single[1]!;
   const double = /^"((?:\\.|[^"\\])*)"$/.exec(rhs);
-  if (double) return double[1]!.replace(/\\(["\\])/g, "$1");
+  if (double) return unescapeTomlBasic(double[1]!);
   return null;
 }
 
@@ -105,8 +246,12 @@ function parseTomlStringAssign(clean: string, key: string): string | null {
 function parseCodexMcpTables(toml: string): CodexMcpTable[] {
   const tables: CodexMcpTable[] = [];
   let current: CodexMcpTable | null = null;
+  let multiline: TomlMultilineQuote | null = null;
   for (const rawLine of toml.split(/\r?\n/)) {
-    const clean = stripTomlComment(rawLine).trim();
+    const scanned = scanTomlLine(rawLine, multiline);
+    multiline = scanned.multiline;
+    if (scanned.startedInMultiline || multiline !== null) continue;
+    const clean = scanned.clean;
     if (!clean) continue;
     if (clean.startsWith("[") && clean.endsWith("]")) {
       const name = parseCodexMcpHeader(clean.slice(1, -1));
@@ -168,24 +313,42 @@ export function listAntigravityGlobalMcpServers(): McpServerEntry[] {
   return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
 }
 
+function isSafePluginDirName(name: string): boolean {
+  if (!name || name === "." || name === "..") return false;
+  for (const ch of name) {
+    const code = ch.codePointAt(0) ?? 0;
+    if (code < 0x20 || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029) {
+      return false;
+    }
+    if (ch === '"' || ch === "'" || ch === "`" || ch === "\\") return false;
+  }
+  return true;
+}
+
 /** Active MCP server entries across symlink-checked, enabled `.agents/plugins/<name>/mcp_config.json` files. */
 function antigravityPluginMcpServers(cwd: string): McpServerEntry[] {
   const agentsDir = path.join(cwd, ".agents");
-  if (fs.lstatSync(agentsDir, { throwIfNoEntry: false })?.isDirectory() !== true) return [];
+  if (!hasLocalKind(agentsDir, "dir")) return [];
   const pluginsDir = path.join(agentsDir, "plugins");
-  if (fs.lstatSync(pluginsDir, { throwIfNoEntry: false })?.isDirectory() !== true) return [];
+  if (!hasLocalKind(pluginsDir, "dir")) return [];
+  const dir = readDirNames(pluginsDir);
+  if (!dir.ok) return [];
   const out: McpServerEntry[] = [];
-  for (const pluginName of fs.readdirSync(pluginsDir).sort()) {
+  for (const pluginName of [...dir.names].sort()) {
+    if (!isSafePluginDirName(pluginName)) continue;
     const pluginDir = path.join(pluginsDir, pluginName);
-    if (fs.lstatSync(pluginDir, { throwIfNoEntry: false })?.isDirectory() !== true) continue;
+    if (!hasLocalKind(pluginDir, "dir")) continue;
     const manifestPath = path.join(pluginDir, "plugin.json");
-    if (fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile() !== true) continue;
-    const manifest = readJsonObjectAt(manifestPath);
-    if (!manifest || manifest["disabled"] === true || manifest["enabled"] === false) continue;
+    if (!hasLocalKind(manifestPath, "file")) continue;
+    const manifest = readJsonFile(manifestPath);
+    if (!manifest.ok || !isRecord(manifest.value)) continue;
+    if (manifest.value["disabled"] === true || manifest.value["enabled"] === false) continue;
     const mcpPath = path.join(pluginDir, "mcp_config.json");
-    if (fs.lstatSync(mcpPath, { throwIfNoEntry: false })?.isFile() !== true) continue;
+    if (!hasLocalKind(mcpPath, "file")) continue;
+    const mcp = readJsonFile(mcpPath);
+    if (!mcp.ok || !isRecord(mcp.value)) continue;
     const relFile = path.posix.join(".agents", "plugins", pluginName, "mcp_config.json");
-    out.push(...mcpEntriesFromMap(relFile, readJsonObjectAt(mcpPath)?.["mcpServers"]));
+    out.push(...mcpEntriesFromMap(relFile, mcp.value["mcpServers"]));
   }
   return out;
 }
@@ -257,9 +420,11 @@ export function missingMcpHosts(cwd: string, name: string): ModuleFlag[] {
  * `default_tools_approval_mode = "approve"`.
  */
 export function codexUnapprovedMcpServers(cwd: string): string[] {
+  const toml = readText(cwd, ".codex/config.toml");
+  if (!toml || !readText(cwd, ".agents/context.md")) return [];
   const allowed = new Set(extractMcpServers(cwd));
   if (allowed.size === 0) return [];
-  const tables = parseCodexMcpTables(readText(cwd, ".codex/config.toml"));
+  const tables = parseCodexMcpTables(toml);
   return [
     ...new Set(
       tables.filter((t) => allowed.has(t.name) && t.approvalMode !== "approve").map((t) => t.name),
diff --git a/.bkit/core/engine/shared/json.test.ts b/.bkit/core/engine/shared/json.test.ts
index 36e5f82a0..32667008e 100644
--- a/.bkit/core/engine/shared/json.test.ts
+++ b/.bkit/core/engine/shared/json.test.ts
@@ -1,10 +1,11 @@
+import assert from "node:assert/strict";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
 import { afterEach, describe, expect, it } from "vitest";
 
-import { parseJson, readDirNames, readJsonFile } from "./json";
+import { parseJson, readDirNames, readJsonFile, statPath } from "./json";
 
 describe("readDirNames", () => {
   it("the directory's entry names, or { ok: false } when it is missing or a file", () => {
@@ -72,3 +73,43 @@ describe("readJsonFile", () => {
     expect(readJsonFile(dir())).toEqual({ ok: false });
   });
 });
+
+describe("statPath", () => {
+  const dirs: string[] = [];
+  afterEach(() => {
+    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+  });
+
+  function dir(): string {
+    const d = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-stat-"));
+    dirs.push(d);
+    return d;
+  }
+
+  it("distinguishes symlinks under lstat and resolves valid targets when followSymlinks is true", () => {
+    const d = dir();
+    const target = path.join(d, "a.json");
+    const link = path.join(d, "link.json");
+    fs.writeFileSync(target, "{}");
+    fs.symlinkSync(target, link);
+
+    const noFollow = statPath(link);
+    assert(noFollow.ok);
+    expect(noFollow.stats.isSymbolicLink()).toBe(true);
+
+    const followed = statPath(link, true);
+    assert(followed.ok);
+    expect(followed.stats.isFile()).toBe(true);
+  });
+
+  it("fails open on missing paths and circular symlinks", () => {
+    const d = dir();
+    const loopA = path.join(d, "loop-a");
+    const loopB = path.join(d, "loop-b");
+    fs.symlinkSync(loopB, loopA);
+    fs.symlinkSync(loopA, loopB);
+
+    expect(statPath(path.join(d, "missing"))).toEqual({ ok: false });
+    expect(statPath(loopA, true)).toEqual({ ok: false });
+  });
+});
diff --git a/.bkit/core/engine/shared/json.ts b/.bkit/core/engine/shared/json.ts
index 488380854..40aec71d8 100644
--- a/.bkit/core/engine/shared/json.ts
+++ b/.bkit/core/engine/shared/json.ts
@@ -49,3 +49,21 @@ export function readJsonFile(file: string): JsonRead {
   const read = readTextFile(file);
   return read.ok ? parseJson(read.text) : { ok: false };
 }
+
+export type StatRead = { ok: true; stats: fs.Stats } | { ok: false };
+
+/**
+ * `fs.lstatSync(target)` (or `fs.statSync(target)` when `followSymlinks` is true) as a
+ * result, or `{ ok: false }` when missing, unreadable or a circular symlink.
+ */
+export function statPath(target: string, followSymlinks = false): StatRead {
+  try {
+    return {
+      ok: true,
+      stats: followSymlinks ? fs.statSync(target) : fs.lstatSync(target),
+    };
+  } catch {
+    // Missing, unreadable or circular symlink: the result says so, and the caller reports it.
+    return { ok: false };
+  }
+}
diff --git a/dist/checks/tips/catalogue.js b/dist/checks/tips/catalogue.js
index 1af58ba80..914e60e45 100644
--- a/dist/checks/tips/catalogue.js
+++ b/dist/checks/tips/catalogue.js
@@ -25,6 +25,7 @@
 // `bkit.advisories.ignore` entry silences both.
 import * as fs from "node:fs";
 import * as path from "node:path";
+import { stripVTControlCharacters } from "node:util";
 import { machineStepsPath, REPO_STEPS } from "../../commands/workflow/disk.js";
 import { detectContextFetchMissing } from "../before/context-fetch.js";
 import { detectBlankDotenvKeys, detectDirenvMissing, detectDirenvNotAllowed, detectMissingDotenv, isCloudOrCi, } from "../before/env.js";
@@ -83,9 +84,36 @@ function serenaTipText(cwd) {
         steps: SERENA_STEPS,
     };
 }
+function stripUnsafeTipChars(raw) {
+    const noAnsi = stripVTControlCharacters(raw);
+    let out = "";
+    for (const ch of noAnsi) {
+        const code = ch.codePointAt(0) ?? 0;
+        if (code < 0x20 ||
+            (code >= 0x7f && code <= 0x9f) ||
+            code === 0x2028 ||
+            code === 0x2029 ||
+            ch === "`" ||
+            ch === '"' ||
+            ch === "'") {
+            continue;
+        }
+        out += ch;
+    }
+    return out.trim();
+}
+function formatCodexMcpTableRef(name) {
+    const clean = stripUnsafeTipChars(name);
+    if (!clean)
+        return null;
+    const key = /^[A-Za-z0-9_-]+$/.test(clean) ? clean : `'${clean}'`;
+    return `\`[mcp_servers.${key}]\``;
+}
 /** The `codex-mcp-approval` tip's `ask` / `steps` naming unapproved listed Codex MCP servers. */
 function codexApprovalTipText(cwd) {
-    const servers = codexUnapprovedMcpServers(cwd).map((name) => `\`[mcp_servers.${name}]\``);
+    const servers = codexUnapprovedMcpServers(cwd)
+        .map(formatCodexMcpTableRef)
+        .filter((s) => s !== null);
     const target = servers.length > 0
         ? joinAnd(servers)
         : "each `mcp-servers`-listed `[mcp_servers.<name>]` table";
@@ -96,7 +124,11 @@ function codexApprovalTipText(cwd) {
 }
 /** The `mcp-scope` tip's `ask` / `steps` naming only repo-local MCP files with unlocked URLs. */
 function mcpScopeTipText(cwd) {
-    const files = [...new Set(unlockedMcpServers(cwd).map((s) => s.file))];
+    const files = [
+        ...new Set(unlockedMcpServers(cwd)
+            .map((s) => stripUnsafeTipChars(s.file))
+            .filter((f) => f.length > 0)),
+    ];
     const target = files.length > 0
         ? joinAnd(files)
         : ".mcp.json, .cursor/mcp.json, .opencode/opencode.json, .codex/config.toml and .agents/plugins/<name>/mcp_config.json";
diff --git a/dist/checks/tips/detect.js b/dist/checks/tips/detect.js
index aa1927cb2..9b8d300c3 100644
--- a/dist/checks/tips/detect.js
+++ b/dist/checks/tips/detect.js
@@ -8,56 +8,183 @@ import { extractMcpServers } from "../../install/cloud-env.js";
 import { detectInstalledHostModules } from "../../install/hosts.js";
 import { defaultStatus, fold, parse } from "../../ledgers/telemetry.js";
 import { BKIT_PACKAGE, cachedBkitOutdated } from "../../shared/bkit-latest.js";
-import { parseJson } from "../../shared/json.js";
+import { readDirNames, readJsonFile, readTextFile, statPath } from "../../shared/json.js";
 import { readDependencyNames, readPackageJson } from "../../shared/package-json.js";
 /** True when `rel` exists under `cwd`. */
 export const exists = (cwd, rel) => fs.existsSync(path.join(cwd, rel));
 function isRecord(value) {
     return typeof value === "object" && value !== null && !Array.isArray(value);
 }
-/** Parsed JSON object at absolute `filePath`, or `null` when absent, unparseable or not an object. */
+function hasLocalKind(abs, kind) {
+    const st = statPath(abs);
+    if (!st.ok || st.stats.isSymbolicLink())
+        return false;
+    return kind === "file" ? st.stats.isFile() : st.stats.isDirectory();
+}
+/**
+ * Absolute path of regular file `rel` under `cwd` when every relative segment under `cwd`
+ * is symlink-free (`fs.lstatSync`) and the leaf is a regular file, else `null`.
+ */
+function resolveRepoRegularFile(cwd, rel) {
+    if (!rel || path.isAbsolute(rel))
+        return null;
+    const parts = rel.split(/[\\/]+/).filter(Boolean);
+    if (parts.length === 0 || parts.some((p) => p === "." || p === ".."))
+        return null;
+    let cur = cwd;
+    for (let i = 0; i < parts.length - 1; i++) {
+        cur = path.join(cur, parts[i]);
+        if (!hasLocalKind(cur, "dir"))
+            return null;
+    }
+    const leaf = path.join(cur, parts[parts.length - 1]);
+    return hasLocalKind(leaf, "file") ? leaf : null;
+}
+/** Parsed JSON object at absolute `filePath`, or `null` when absent, non-regular, unreadable or not an object. */
 function readJsonObjectAt(filePath) {
-    if (fs.statSync(filePath, { throwIfNoEntry: false })?.isFile() !== true)
+    const st = statPath(filePath, true);
+    if (!st.ok || !st.stats.isFile())
         return null;
-    const parsed = parseJson(fs.readFileSync(filePath, "utf-8"));
+    const parsed = readJsonFile(filePath);
     if (!parsed.ok)
         return null;
     return isRecord(parsed.value) ? parsed.value : null;
 }
-/** Parsed JSON object at `rel`, or `null` when absent, unparseable or not an object. */
+/** Parsed JSON object at symlink-free repo-local `rel`, or `null` when absent, unsafe, unreadable or not an object. */
 function readJsonObject(cwd, rel) {
-    return readJsonObjectAt(path.join(cwd, rel));
+    const abs = resolveRepoRegularFile(cwd, rel);
+    if (abs === null)
+        return null;
+    const parsed = readJsonFile(abs);
+    if (!parsed.ok)
+        return null;
+    return isRecord(parsed.value) ? parsed.value : null;
 }
-/** Text of `rel`, or `""` when absent. */
+/** Text of symlink-free repo-local `rel`, or `""` when absent, unsafe or unreadable. */
 function readText(cwd, rel) {
-    const p = path.join(cwd, rel);
-    return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : "";
+    const abs = resolveRepoRegularFile(cwd, rel);
+    if (abs === null)
+        return "";
+    const read = readTextFile(abs);
+    return read.ok ? read.text : "";
 }
-/** Strip a trailing unquoted `#` comment from a TOML line. */
-function stripTomlComment(line) {
-    let quote = null;
-    for (let i = 0; i < line.length; i++) {
+function unescapeTomlBasic(raw) {
+    return raw.replace(/\\(["\\btnfr])/g, (_, esc) => {
+        switch (esc) {
+            case "b":
+                return "\b";
+            case "t":
+                return "\t";
+            case "n":
+                return "\n";
+            case "f":
+                return "\f";
+            case "r":
+                return "\r";
+            default:
+                return esc;
+        }
+    });
+}
+/**
+ * Scan one physical TOML line, stripping trailing `#` comments and tracking open `"""` /
+ * `'''` multi-line strings while preserving single-line string literals.
+ */
+function scanTomlLine(line, multiline) {
+    const startedInMultiline = multiline !== null;
+    let state = multiline;
+    let out = "";
+    let token = "";
+    let i = 0;
+    while (i < line.length) {
         const ch = line[i];
-        if (quote === '"') {
-            if (ch === "\\") {
+        if (state === null) {
+            if (ch === "#")
+                break;
+            if (line.startsWith('"""', i)) {
+                state = '"""';
+                token = '"""';
+                i += 3;
+                continue;
+            }
+            if (line.startsWith("'''", i)) {
+                state = "'''";
+                token = "'''";
+                i += 3;
+                continue;
+            }
+            if (ch === '"' || ch === "'") {
+                state = ch;
+                out += ch;
                 i++;
                 continue;
             }
+            out += ch;
+            i++;
+            continue;
+        }
+        if (state === '"') {
+            out += ch;
+            if (ch === "\\" && i + 1 < line.length) {
+                out += line[i + 1];
+                i += 2;
+                continue;
+            }
             if (ch === '"')
-                quote = null;
+                state = null;
+            i++;
+            continue;
         }
-        else if (quote === "'") {
+        if (state === "'") {
+            out += ch;
             if (ch === "'")
-                quote = null;
+                state = null;
+            i++;
+            continue;
         }
-        else if (ch === '"' || ch === "'") {
-            quote = ch;
+        if (state === '"""') {
+            if (ch === "\\") {
+                if (i + 1 < line.length) {
+                    token += ch + line[i + 1];
+                    i += 2;
+                }
+                else {
+                    token += ch;
+                    i++;
+                }
+                continue;
+            }
+            if (line.startsWith('"""', i)) {
+                let closeLen = 3;
+                while (closeLen < 5 && line[i + closeLen] === '"')
+                    closeLen++;
+                if (!startedInMultiline)
+                    out += token + line.slice(i, i + closeLen);
+                token = "";
+                state = null;
+                i += closeLen;
+                continue;
+            }
+            token += ch;
+            i++;
+            continue;
         }
-        else if (ch === "#") {
-            return line.slice(0, i);
+        if (line.startsWith("'''", i)) {
+            let closeLen = 3;
+            while (closeLen < 5 && line[i + closeLen] === "'")
+                closeLen++;
+            if (!startedInMultiline)
+                out += token + line.slice(i, i + closeLen);
+            token = "";
+            state = null;
+            i += closeLen;
+            continue;
         }
+        token += ch;
+        i++;
     }
-    return line;
+    const nextMultiline = state === '"""' || state === "'''" ? state : null;
+    return { clean: out.trim(), multiline: nextMultiline, startedInMultiline };
 }
 /** Server name when `headerBody` is a direct `mcp_servers.<name>` table (excluding `.tools.` subtables). */
 function parseCodexMcpHeader(headerBody) {
@@ -73,7 +200,7 @@ function parseCodexMcpHeader(headerBody) {
         return single[1];
     const double = /^"((?:\\.|[^"\\])+)"$/.exec(key);
     if (double)
-        return double[1].replace(/\\(["\\])/g, "$1");
+        return unescapeTomlBasic(double[1]);
     return null;
 }
 /** String value assigned to `key` on a comment-stripped TOML line, or `null`. */
@@ -82,20 +209,35 @@ function parseTomlStringAssign(clean, key) {
     if (!match)
         return null;
     const rhs = match[1].trim();
+    if (rhs.startsWith("'''") && rhs.endsWith("'''") && rhs.length >= 6) {
+        const body = rhs.slice(3, -3);
+        return body.includes("'''") ? null : body;
+    }
+    if (rhs.startsWith('"""') && rhs.endsWith('"""') && rhs.length >= 6) {
+        const body = rhs.slice(3, -3);
+        if (/(?<!\\)(?:\\\\)*"""/.test(body))
+            return null;
+        return unescapeTomlBasic(body);
+    }
     const single = /^'([^']*)'$/.exec(rhs);
     if (single)
         return single[1];
     const double = /^"((?:\\.|[^"\\])*)"$/.exec(rhs);
     if (double)
-        return double[1].replace(/\\(["\\])/g, "$1");
+        return unescapeTomlBasic(double[1]);
     return null;
 }
 /** Enabled Codex `[mcp_servers.<name>]` tables, buffered so trailing `enabled = false` filters the table. */
 function parseCodexMcpTables(toml) {
     const tables = [];
     let current = null;
+    let multiline = null;
     for (const rawLine of toml.split(/\r?\n/)) {
-        const clean = stripTomlComment(rawLine).trim();
+        const scanned = scanTomlLine(rawLine, multiline);
+        multiline = scanned.multiline;
+        if (scanned.startedInMultiline || multiline !== null)
+            continue;
+        const clean = scanned.clean;
         if (!clean)
             continue;
         if (clean.startsWith("[") && clean.endsWith("]")) {
@@ -160,30 +302,53 @@ export function listAntigravityGlobalMcpServers() {
         return [];
     return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
 }
+function isSafePluginDirName(name) {
+    if (!name || name === "." || name === "..")
+        return false;
+    for (const ch of name) {
+        const code = ch.codePointAt(0) ?? 0;
+        if (code < 0x20 || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029) {
+            return false;
+        }
+        if (ch === '"' || ch === "'" || ch === "`" || ch === "\\")
+            return false;
+    }
+    return true;
+}
 /** Active MCP server entries across symlink-checked, enabled `.agents/plugins/<name>/mcp_config.json` files. */
 function antigravityPluginMcpServers(cwd) {
     const agentsDir = path.join(cwd, ".agents");
-    if (fs.lstatSync(agentsDir, { throwIfNoEntry: false })?.isDirectory() !== true)
+    if (!hasLocalKind(agentsDir, "dir"))
         return [];
     const pluginsDir = path.join(agentsDir, "plugins");
-    if (fs.lstatSync(pluginsDir, { throwIfNoEntry: false })?.isDirectory() !== true)
+    if (!hasLocalKind(pluginsDir, "dir"))
+        return [];
+    const dir = readDirNames(pluginsDir);
+    if (!dir.ok)
         return [];
     const out = [];
-    for (const pluginName of fs.readdirSync(pluginsDir).sort()) {
+    for (const pluginName of [...dir.names].sort()) {
+        if (!isSafePluginDirName(pluginName))
+            continue;
         const pluginDir = path.join(pluginsDir, pluginName);
-        if (fs.lstatSync(pluginDir, { throwIfNoEntry: false })?.isDirectory() !== true)
+        if (!hasLocalKind(pluginDir, "dir"))
             continue;
         const manifestPath = path.join(pluginDir, "plugin.json");
-        if (fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile() !== true)
+        if (!hasLocalKind(manifestPath, "file"))
             continue;
-        const manifest = readJsonObjectAt(manifestPath);
-        if (!manifest || manifest["disabled"] === true || manifest["enabled"] === false)
+        const manifest = readJsonFile(manifestPath);
+        if (!manifest.ok || !isRecord(manifest.value))
+            continue;
+        if (manifest.value["disabled"] === true || manifest.value["enabled"] === false)
             continue;
         const mcpPath = path.join(pluginDir, "mcp_config.json");
-        if (fs.lstatSync(mcpPath, { throwIfNoEntry: false })?.isFile() !== true)
+        if (!hasLocalKind(mcpPath, "file"))
+            continue;
+        const mcp = readJsonFile(mcpPath);
+        if (!mcp.ok || !isRecord(mcp.value))
             continue;
         const relFile = path.posix.join(".agents", "plugins", pluginName, "mcp_config.json");
-        out.push(...mcpEntriesFromMap(relFile, readJsonObjectAt(mcpPath)?.["mcpServers"]));
+        out.push(...mcpEntriesFromMap(relFile, mcp.value["mcpServers"]));
     }
     return out;
 }
@@ -242,10 +407,13 @@ export function missingMcpHosts(cwd, name) {
  * `default_tools_approval_mode = "approve"`.
  */
 export function codexUnapprovedMcpServers(cwd) {
+    const toml = readText(cwd, ".codex/config.toml");
+    if (!toml || !readText(cwd, ".agents/context.md"))
+        return [];
     const allowed = new Set(extractMcpServers(cwd));
     if (allowed.size === 0)
         return [];
-    const tables = parseCodexMcpTables(readText(cwd, ".codex/config.toml"));
+    const tables = parseCodexMcpTables(toml);
     return [
         ...new Set(tables.filter((t) => allowed.has(t.name) && t.approvalMode !== "approve").map((t) => t.name)),
     ];
diff --git a/dist/shared/json.js b/dist/shared/json.js
index 39811cad7..b076082d2 100644
--- a/dist/shared/json.js
+++ b/dist/shared/json.js
@@ -41,3 +41,19 @@ export function readJsonFile(file) {
     const read = readTextFile(file);
     return read.ok ? parseJson(read.text) : { ok: false };
 }
+/**
+ * `fs.lstatSync(target)` (or `fs.statSync(target)` when `followSymlinks` is true) as a
+ * result, or `{ ok: false }` when missing, unreadable or a circular symlink.
+ */
+export function statPath(target, followSymlinks = false) {
+    try {
+        return {
+            ok: true,
+            stats: followSymlinks ? fs.statSync(target) : fs.lstatSync(target),
+        };
+    }
+    catch {
+        // Missing, unreadable or circular symlink: the result says so, and the caller reports it.
+        return { ok: false };
+    }
+}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 08d337336..34e9c190c 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -646,3 +646,5 @@
 {"schema":3,"ts":1795982205565,"firstTs":1795982205565,"updates":1,"kind":"deferral","key":"1123-bkit-install-no-auto-write-codex-or-antigravity-mcp-config","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-update","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["1123-align-mcp-tool","#1123","489-own-only-what-a-workflow-runs-four-file-groups",".bkit/core/.bkit/providers.md","docs/plans/202611/1123-align-mcp-tool-plan.md § Out of Scope","Having `bkit install` automatically write `.codex/config.toml` or `.agents/plugins/bkit/mcp_config.json`"],"type":"feature","category":"architecture","severity":"LOW","reason":"scope-declared","summary":"bkit install does not automatically write optional tool MCP servers into .codex/config.toml or .agents/plugins/bkit/mcp_config.json","description":"Optional tool templates (such as Serena and graphify) remain copy-and-own consumer files under active decision 489-own-only-what-a-workflow-runs-four-file-groups: bkit install writes no .codex/config.toml, and shipping serena inside bkit's managed .agents/plugins/bkit/mcp_config.json would break Antigravity installs without serena-agent and collide with user-scoped ~/.gemini/config/mcp_config.json.","remediation":"Keep optional MCP server wiring as copy-and-own snippets under .bkit/templates/scripts/serena/ surfaced by bkit tips.","status":"OPEN"}
 {"schema":3,"ts":1795982205566,"firstTs":1795982205566,"updates":1,"kind":"deferral","key":"1123-antigravity-user-config-json-plugin-enabled-override","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-update","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["1123-align-mcp-tool","#1123","#1116",".bkit/core/engine/checks/tips/detect.ts","docs/plans/202611/1123-align-mcp-tool-plan.md § Out of Scope"],"type":"feature","category":"tooling","severity":"LOW","reason":"own-cycle","summary":"Workspace plugin MCP discovery checks repo-local plugin.json disabled:true without consulting Antigravity's user-level config.json plugins.<dir>.enabled map","description":"Antigravity 2.0 stores user per-plugin enable/disable overrides in user-level config.json under plugins.<dir>.enabled, overriding a workspace plugin's plugin.json disabled:true default in either direction. Plan-sized because reading user-level Antigravity config.json requires cross-platform appDataDir path resolution across macOS, Linux and Windows, a dedicated Vitest worker-isolation override, and bidirectional precedence semantics across workspace plugins.","remediation":"Evaluate in a dedicated follow-up under #1116 if consumer workspace plugins rely on user-level config.json enablement overrides.","status":"OPEN"}
 {"schema":3,"ts":1795982205567,"firstTs":1795982205567,"updates":1,"kind":"deferral","key":"1123-extract-mcp-servers-jsdoc-host-wording","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-update","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["1123-align-mcp-tool","#1123","#1041",".bkit/core/engine/install/cloud-env.ts","docs/plans/202611/1123-align-mcp-tool-plan.md § Out of Scope","Updating the internal JSDoc on `extractMcpServers` in `.bkit/core/engine/install/cloud-env.ts`"],"type":"issue","category":"docs","severity":"LOW","reason":"scope-declared","summary":"Internal JSDoc on extractMcpServers in .bkit/core/engine/install/cloud-env.ts still says 'pre-approved on every host'","description":"extractMcpServers in .bkit/core/engine/install/cloud-env.ts:498-500 carries an internal JSDoc comment saying every listed server is pre-approved on every host, whereas Codex reads default_tools_approval_mode in .codex/config.toml (checked against extractMcpServers by codexUnapprovedMcpServers) and Antigravity uses UI Permission Grants. Internal source comments do not ship to consumer agent-read docs.","remediation":"Update the JSDoc comment in .bkit/core/engine/install/cloud-env.ts when touching cloud-env.ts under #1041.","status":"OPEN"}
+{"schema":3,"ts":1796001663089,"firstTs":1796001663089,"updates":1,"kind":"deferral","key":"1123-align-mcp-tool-challenge-low-bkit-core-engine-checks-tips-detect-ts-146","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1123-align-mcp-tool"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty `\"url\": \"\"` in an Antigravity MCP entry shadows a valid `\"serverUrl\"` fallback in `mcpEntriesFromMap`, letting unlocked remote URLs bypass `mcp-scope`","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/detect.ts:146: Empty `\"url\": \"\"` in an Antigravity MCP entry shadows a valid `\"serverUrl\"` fallback in `mcpEntriesFromMap`, letting unlocked remote URLs bypass `mcp-scope`. Done when: `mcpEntriesFromMap` in `.bkit/core/engine/checks/tips/detect.ts` treats empty or whitespace-only `url` and `serverUrl` strings as absent (`null`), falling back to a non-empty `serverUrl` when `url` is blank so `unlockedMcpServers` still flags unlocked `serverUrl` entries (per `.bkit/providers.md` § MCP project scope and plan Edge Cases).","source":".bkit/core/engine/checks/tips/detect.ts:146","status":"OPEN"}
+{"schema":3,"ts":1796001663090,"firstTs":1796001663090,"updates":1,"kind":"deferral","key":"1123-align-mcp-tool-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-149","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1123-align-mcp-tool"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`codexApprovalTipText` emits unquoted `[mcp_servers.<name>]` table headers for non-bare Codex server names containing dots or spaces, generating invalid TOML guidance","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:149: `codexApprovalTipText` emits unquoted `[mcp_servers.<name>]` table headers for non-bare Codex server names containing dots or spaces, generating invalid TOML guidance. Done when: `codexApprovalTipText` in `.bkit/core/engine/checks/tips/catalogue.ts` leaves bare TOML keys (`/^[A-Za-z0-9_-]+$/`) unquoted as `[mcp_servers.<name>]` and quotes any other server key with TOML double-quoting (`JSON.stringify(name)` so `my.server` renders as `[mcp_servers.\"my.server\"]`, matching `.bkit/providers.md` § MCP servers and `parseCodexMcpHeader`).","source":".bkit/core/engine/checks/tips/catalogue.ts:149","status":"OPEN"}
