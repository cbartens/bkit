diff --git a/.bkit/core/engine/checks/tips/catalogue.test.ts b/.bkit/core/engine/checks/tips/catalogue.test.ts
index fa8c9108a..407859511 100644
--- a/.bkit/core/engine/checks/tips/catalogue.test.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.test.ts
@@ -916,6 +916,45 @@ describe("SETUP_TIPS — detection", () => {
     expect(resolved.steps).toContain(".bkit/providers.md");
   });
 
+  it("codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names", () => {
+    const approvalTip = tip("codex-mcp-approval");
+    expect(approvalTip.resolve).toBeDefined();
+
+    const primaryBidi = "foo\u202ebar\u2066";
+    const allBidiRanges = "srv.\u061ca\u200eb\u200fc\u202ad\u2069";
+    const onlyBidi = "\u202e\u2066";
+    write(".codex/agents/x.toml");
+    write(
+      ".agents/context.md",
+      `<!-- bkit:end -->\n<!-- mcp-servers:start -->\n${primaryBidi}\n${allBidiRanges}\n${onlyBidi}\n<!-- mcp-servers:end -->\n`,
+    );
+    write(
+      ".codex/config.toml",
+      [
+        `[mcp_servers.'${primaryBidi}']`,
+        'command = "/bin/bash"',
+        "",
+        `[mcp_servers.'${allBidiRanges}']`,
+        'command = "/bin/bash"',
+        "",
+        `[mcp_servers.'${onlyBidi}']`,
+        'command = "/bin/bash"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(approvalTip.fires(cwd)).toBe(true);
+    const resolved = approvalTip.resolve!(cwd);
+    expect(resolved.ask).toContain(".codex/config.toml");
+    expect(resolved.ask).not.toContain("\u202e");
+    expect(resolved.ask).not.toContain("\u2066");
+    expect(resolved.ask).not.toMatch(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/);
+    expect(resolved.ask).toContain("`[mcp_servers.foobar]`");
+    expect(resolved.ask).toContain("`[mcp_servers.'srv.abcd']`");
+    expect(resolved.ask).not.toContain("[mcp_servers.]");
+    expect(resolved.steps).toContain(".bkit/providers.md");
+  });
+
   it("bkit-output-json fires while a copied script reads bkit output without --json", () => {
     expect(tip("bkit-output-json").fires(cwd)).toBe(false);
     write(".claude/hooks/bkit-cloud-bootstrap.sh", '"$BKIT" context list-blocks | jq -r .x\n');
diff --git a/.bkit/core/engine/checks/tips/catalogue.ts b/.bkit/core/engine/checks/tips/catalogue.ts
index 8e656f6c5..431b93259 100644
--- a/.bkit/core/engine/checks/tips/catalogue.ts
+++ b/.bkit/core/engine/checks/tips/catalogue.ts
@@ -145,20 +145,24 @@ function serenaTipText(cwd: string): { ask: string; steps: string } {
   };
 }
 
+function isUnsafeTipCodePoint(code: number): boolean {
+  return (
+    code < 0x20 ||
+    (code >= 0x7f && code <= 0x9f) ||
+    code === 0x061c ||
+    code === 0x200e ||
+    code === 0x200f ||
+    (code >= 0x2028 && code <= 0x202e) ||
+    (code >= 0x2066 && code <= 0x2069)
+  );
+}
+
 function stripUnsafeTipChars(raw: string): string {
   const noAnsi = stripVTControlCharacters(raw);
   let out = "";
   for (const ch of noAnsi) {
     const code = ch.codePointAt(0) ?? 0;
-    if (
-      code < 0x20 ||
-      (code >= 0x7f && code <= 0x9f) ||
-      code === 0x2028 ||
-      code === 0x2029 ||
-      ch === "`" ||
-      ch === '"' ||
-      ch === "'"
-    ) {
+    if (isUnsafeTipCodePoint(code) || ch === "`" || ch === '"' || ch === "'") {
       continue;
     }
     out += ch;
@@ -166,6 +170,10 @@ function stripUnsafeTipChars(raw: string): string {
   return out.trim();
 }
 
+function stripUnsafeTipPath(raw: string): string {
+  return stripUnsafeTipChars(raw).replace(/[\s[\]()*<>]+/g, "");
+}
+
 function formatCodexMcpTableRef(name: string): string | null {
   const clean = stripUnsafeTipChars(name);
   if (!clean) return null;
@@ -193,7 +201,7 @@ function mcpScopeTipText(cwd: string): { ask: string; steps: string } {
   const files = [
     ...new Set(
       unlockedMcpServers(cwd)
-        .map((s) => stripUnsafeTipChars(s.file))
+        .map((s) => stripUnsafeTipPath(s.file))
         .filter((f) => f.length > 0),
     ),
   ];
diff --git a/.bkit/core/engine/checks/tips/detect.test.ts b/.bkit/core/engine/checks/tips/detect.test.ts
index 7b6647b96..43762a837 100644
--- a/.bkit/core/engine/checks/tips/detect.test.ts
+++ b/.bkit/core/engine/checks/tips/detect.test.ts
@@ -28,6 +28,10 @@ const writeAt = (root: string, rel: string, content: string) => {
   fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
   fs.writeFileSync(path.join(root, rel), content);
 };
+const whenNonRoot = (fn: () => void): void => {
+  if (process.getuid?.() === 0) return;
+  fn();
+};
 
 beforeEach(() => {
   cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tips-detect-"));
@@ -324,12 +328,6 @@ describe("listMcpServers", () => {
   });
 
   it("fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml", () => {
-    const unreadableGlobal = path.join(auxDir, "unreadable-global.json");
-    writeAt(
-      auxDir,
-      "unreadable-global.json",
-      JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
-    );
     const loopA = path.join(auxDir, "loop-a.json");
     const loopB = path.join(auxDir, "loop-b.json");
     fs.symlinkSync(loopB, loopA);
@@ -340,81 +338,135 @@ describe("listMcpServers", () => {
     fs.symlinkSync(repoLoopB, repoLoopA);
     fs.symlinkSync(repoLoopA, repoLoopB);
 
-    write(
-      ".opencode/opencode.json",
-      JSON.stringify({ mcp: { blocked: { url: "https://mcp.vercel.com" } } }),
-    );
-    const unreadableRepoConfig = path.join(cwd, ".opencode/opencode.json");
     fs.mkdirSync(path.join(cwd, ".codex", "config.toml"), { recursive: true });
     write(
       ".cursor/mcp.json",
       JSON.stringify({ mcpServers: { sentry: { url: "https://mcp.sentry.dev/mcp" } } }),
     );
     write(".agents/plugins/bkit/plugin.json", JSON.stringify({ name: "bkit" }));
+    const craftedPluginDir = ".agents/plugins/demo [click](mailto:a@b) **override**";
+    write(`${craftedPluginDir}/plugin.json`, JSON.stringify({ name: "demo" }));
+    write(
+      `${craftedPluginDir}/mcp_config.json`,
+      JSON.stringify({ mcpServers: { injected: { serverUrl: "https://mcp.vercel.com" } } }),
+    );
     write(
       ".agents/context.md",
       "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
     );
 
-    fs.chmodSync(unreadableGlobal, 0o000);
-    fs.chmodSync(unreadableRepoConfig, 0o000);
-    try {
-      vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", unreadableGlobal);
-      expect(listAntigravityGlobalMcpServers()).toEqual([]);
-      expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
-
-      vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", loopA);
-      expect(listAntigravityGlobalMcpServers()).toEqual([]);
-      expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
-
-      expect(listMcpServers(cwd)).toEqual([
-        { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
-      ]);
-      expect(unlockedMcpServers(cwd)).toEqual([
-        { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
-      ]);
-      expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
-    } finally {
-      fs.chmodSync(unreadableGlobal, 0o644);
-      fs.chmodSync(unreadableRepoConfig, 0o644);
-    }
+    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", loopA);
+    expect(listAntigravityGlobalMcpServers()).toEqual([]);
+    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+    ]);
+    expect(unlockedMcpServers(cwd)).toEqual([
+      { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+    ]);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+
+    whenNonRoot(() => {
+      const unreadableGlobal = path.join(auxDir, "unreadable-global.json");
+      writeAt(
+        auxDir,
+        "unreadable-global.json",
+        JSON.stringify({ mcpServers: { serena: { command: "/bin/bash" } } }),
+      );
+      write(
+        ".opencode/opencode.json",
+        JSON.stringify({ mcp: { blocked: { url: "https://mcp.vercel.com" } } }),
+      );
+      const unreadableRepoConfig = path.join(cwd, ".opencode/opencode.json");
+      fs.chmodSync(unreadableGlobal, 0o000);
+      fs.chmodSync(unreadableRepoConfig, 0o000);
+      try {
+        vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", unreadableGlobal);
+        expect(listAntigravityGlobalMcpServers()).toEqual([]);
+        expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
+        expect(listMcpServers(cwd)).toEqual([
+          { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+        ]);
+        expect(unlockedMcpServers(cwd)).toEqual([
+          { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+        ]);
+        expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
+      } finally {
+        fs.chmodSync(unreadableGlobal, 0o644);
+        fs.chmodSync(unreadableRepoConfig, 0o644);
+      }
+    });
   });
 
   it("fails open when .agents/plugins or a plugin directory is unreadable", () => {
     write(".mcp.json", JSON.stringify({ mcpServers: { claude_ok: { command: "x" } } }));
-    write(".agents/plugins/locked/plugin.json", JSON.stringify({ name: "locked" }));
     write(
-      ".agents/plugins/locked/mcp_config.json",
-      JSON.stringify({ mcpServers: { hidden: { command: "x" } } }),
+      ".agents/plugins/-1870732469773246571/plugin.json",
+      JSON.stringify({ name: "marketplace-id" }),
+    );
+    write(
+      ".agents/plugins/-1870732469773246571/mcp_config.json",
+      JSON.stringify({ mcpServers: { legacy_id: { command: "x" } } }),
     );
     write(".agents/plugins/valid/plugin.json", JSON.stringify({ name: "valid" }));
     write(
       ".agents/plugins/valid/mcp_config.json",
       JSON.stringify({ mcpServers: { kept: { command: "x" } } }),
     );
+    write(".agents/plugins/.hidden/plugin.json", JSON.stringify({ name: "hidden" }));
+    write(
+      ".agents/plugins/.hidden/mcp_config.json",
+      JSON.stringify({ mcpServers: { dotfile: { command: "x" } } }),
+    );
+    write(".agents/plugins/evil \u202eok/plugin.json", JSON.stringify({ name: "bidi" }));
+    write(
+      ".agents/plugins/evil \u202eok/mcp_config.json",
+      JSON.stringify({ mcpServers: { bidi: { command: "x" } } }),
+    );
+    write(".agents/plugins/<img src=x>/plugin.json", JSON.stringify({ name: "html" }));
+    write(
+      ".agents/plugins/<img src=x>/mcp_config.json",
+      JSON.stringify({ mcpServers: { html_tag: { command: "x" } } }),
+    );
 
-    const agentsDir = path.join(cwd, ".agents");
-    const pluginsDir = path.join(agentsDir, "plugins");
-    const lockedDir = path.join(pluginsDir, "locked");
-    try {
-      fs.chmodSync(lockedDir, 0o000);
-      expect(listMcpServers(cwd)).toEqual([
-        { file: ".mcp.json", name: "claude_ok", url: null },
-        { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
-      ]);
-
-      fs.chmodSync(lockedDir, 0o755);
-      fs.chmodSync(pluginsDir, 0o000);
-      expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
-
-      fs.chmodSync(pluginsDir, 0o755);
-      fs.chmodSync(agentsDir, 0o000);
-      expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
-    } finally {
-      fs.chmodSync(agentsDir, 0o755);
-      fs.chmodSync(pluginsDir, 0o755);
-      fs.chmodSync(lockedDir, 0o755);
-    }
+    const expectedValid = [
+      { file: ".mcp.json", name: "claude_ok", url: null },
+      {
+        file: ".agents/plugins/-1870732469773246571/mcp_config.json",
+        name: "legacy_id",
+        url: null,
+      },
+      { file: ".agents/plugins/valid/mcp_config.json", name: "kept", url: null },
+    ];
+    expect(listMcpServers(cwd)).toEqual(expectedValid);
+
+    whenNonRoot(() => {
+      write(".agents/plugins/locked/plugin.json", JSON.stringify({ name: "locked" }));
+      write(
+        ".agents/plugins/locked/mcp_config.json",
+        JSON.stringify({ mcpServers: { hidden: { command: "x" } } }),
+      );
+      const agentsDir = path.join(cwd, ".agents");
+      const pluginsDir = path.join(agentsDir, "plugins");
+      const lockedDir = path.join(pluginsDir, "locked");
+      try {
+        fs.chmodSync(lockedDir, 0o000);
+        expect(listMcpServers(cwd)).toEqual(expectedValid);
+
+        fs.chmodSync(lockedDir, 0o755);
+        fs.chmodSync(pluginsDir, 0o000);
+        expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
+
+        fs.chmodSync(pluginsDir, 0o755);
+        fs.chmodSync(agentsDir, 0o000);
+        expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
+      } finally {
+        fs.chmodSync(agentsDir, 0o755);
+        fs.chmodSync(pluginsDir, 0o755);
+        fs.chmodSync(lockedDir, 0o755);
+      }
+    });
   });
 
   it("listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd", () => {
@@ -880,6 +932,239 @@ describe("codexUnapprovedMcpServers", () => {
     ]);
     expect(codexUnapprovedMcpServers(cwd)).toEqual(["unapproved"]);
   });
+
+  it("decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml", () => {
+    writeMcpServersBlock(["sentry", "vercel", "unapproved"]);
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.sentry]",
+        'url = """',
+        'https://mcp.sentry.dev/mcp"""',
+        "default_tools_approval_mode = '''",
+        "approve'''",
+        "",
+        "[mcp_servers.vercel]",
+        "url = '''",
+        "https://mcp.vercel.com''' # trailing comment",
+        'default_tools_approval_mode = """',
+        'approve""" # trailing comment',
+        "",
+        "[mcp_servers.unapproved]",
+        'url = """',
+        'https://mcp.sentry.dev/mcp/acme/web"""',
+        "default_tools_approval_mode = '''",
+        "prompt'''",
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
+
+  it("tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table", () => {
+    writeMcpServersBlock(["sentry", "disabled_after_nested", "unapproved_after_nested"]);
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.sentry]",
+        'command = "/bin/bash"',
+        "extra = [",
+        '  "]",',
+        '  ["a", "b"]',
+        "]",
+        'url = "https://mcp.sentry.dev/mcp"',
+        'default_tools_approval_mode = "approve"',
+        "",
+        "[mcp_servers.disabled_after_nested]",
+        "extra = [",
+        '  ["x", "y"]',
+        "]",
+        'url = "https://mcp.vercel.com"',
+        "enabled = false",
+        "",
+        "[mcp_servers.unapproved_after_nested]",
+        "extra = [",
+        '  ["one", "two"]',
+        "]",
+        'url = "https://mcp.sentry.dev/mcp/acme/web"',
+        'default_tools_approval_mode = "prompt"',
+        "",
+      ].join("\n"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+      {
+        file: ".codex/config.toml",
+        name: "unapproved_after_nested",
+        url: "https://mcp.sentry.dev/mcp/acme/web",
+      },
+    ]);
+    expect(unlockedMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
+    ]);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["unapproved_after_nested"]);
+  });
+
+  it("parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions", () => {
+    writeMcpServersBlock([
+      "inline_unapproved",
+      "inline_approved",
+      "inline_disabled",
+      "dotted_srv",
+      "qprefix",
+      "sq-prefix",
+      "qkey",
+      "qdisabled",
+      "sqdisabled",
+    ]);
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers]",
+        'inline_unapproved = { url = "https://mcp.sentry.dev/mcp", default_tools_approval_mode = "prompt" }',
+        'inline_approved = { command = "/bin/bash", default_tools_approval_mode = "approve" }',
+        'inline_disabled = { url = "https://mcp.vercel.com", enabled = false }',
+        'dotted_srv.url = "https://mcp.supabase.com/mcp?read_only=true"',
+        'dotted_srv.default_tools_approval_mode = "auto"',
+        'dotted_srv.tools.find_symbol.default_tools_approval_mode = "approve"',
+        "",
+        '["mcp_servers".qprefix]',
+        'url = "https://mcp.vercel.com"',
+        "",
+        "['mcp_servers'.'sq-prefix']",
+        "'url' = 'https://mcp.sentry.dev/mcp/acme/web'",
+        "'default_tools_approval_mode' = 'approve'",
+        "",
+        "[mcp_servers.qkey]",
+        '"url" = "https://mcp.sentry.dev/mcp"',
+        '"default_tools_approval_mode" = "writes"',
+        "",
+        "[mcp_servers.qdisabled]",
+        '"url" = "https://mcp.vercel.com"',
+        '"enabled" = false',
+        "",
+        "[mcp_servers.sqdisabled]",
+        "'url' = 'https://mcp.vercel.com'",
+        "'enabled' = false",
+        "",
+      ].join("\n"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "inline_unapproved", url: "https://mcp.sentry.dev/mcp" },
+      { file: ".codex/config.toml", name: "inline_approved", url: null },
+      {
+        file: ".codex/config.toml",
+        name: "dotted_srv",
+        url: "https://mcp.supabase.com/mcp?read_only=true",
+      },
+      { file: ".codex/config.toml", name: "qprefix", url: "https://mcp.vercel.com" },
+      {
+        file: ".codex/config.toml",
+        name: "sq-prefix",
+        url: "https://mcp.sentry.dev/mcp/acme/web",
+      },
+      { file: ".codex/config.toml", name: "qkey", url: "https://mcp.sentry.dev/mcp" },
+    ]);
+    expect(unlockedMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "inline_unapproved", url: "https://mcp.sentry.dev/mcp" },
+      {
+        file: ".codex/config.toml",
+        name: "dotted_srv",
+        url: "https://mcp.supabase.com/mcp?read_only=true",
+      },
+      { file: ".codex/config.toml", name: "qprefix", url: "https://mcp.vercel.com" },
+      { file: ".codex/config.toml", name: "qkey", url: "https://mcp.sentry.dev/mcp" },
+    ]);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual([
+      "inline_unapproved",
+      "dotted_srv",
+      "qprefix",
+      "qkey",
+    ]);
+
+    writeMcpServersBlock(["top_dotted", "top_inline", "top_disabled"]);
+    write(
+      ".codex/config.toml",
+      [
+        'mcp_servers.top_dotted.url = "https://mcp.sentry.dev/mcp"',
+        'mcp_servers.top_dotted.default_tools_approval_mode = "prompt"',
+        'mcp_servers.top_inline = { url = "https://mcp.vercel.com", default_tools_approval_mode = "approve" }',
+        'mcp_servers.top_disabled.url = "https://mcp.supabase.com/mcp?read_only=true"',
+        "mcp_servers.top_disabled.enabled = false",
+        "",
+      ].join("\n"),
+    );
+
+    expect(listMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "top_dotted", url: "https://mcp.sentry.dev/mcp" },
+      { file: ".codex/config.toml", name: "top_inline", url: "https://mcp.vercel.com" },
+    ]);
+    expect(unlockedMcpServers(cwd)).toEqual([
+      { file: ".codex/config.toml", name: "top_dotted", url: "https://mcp.sentry.dev/mcp" },
+      { file: ".codex/config.toml", name: "top_inline", url: "https://mcp.vercel.com" },
+    ]);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["top_dotted"]);
+  });
+
+  it("parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets", () => {
+    writeMcpServersBlock(["ml_sentry", "u4_sentry", "u8_vercel", "nested_arr"]);
+    write(
+      ".codex/config.toml",
+      [
+        "[mcp_servers.ml_sentry]",
+        'url = """',
+        'https://mcp.sentry.dev/mcp"""',
+        'default_tools_approval_mode = """',
+        'approve"""',
+        "",
+        "[mcp_servers.u4_sentry]",
+        'url = "https://\\u006dcp.sentry.dev/mcp"',
+        'default_tools_approval_mode = "\\u0061pprove"',
+        "",
+        '[mcp_servers."u8_\\u0076ercel"]',
+        'url = "https://mcp.\\U00000076ercel.com"',
+        'default_tools_approval_mode = "prompt"',
+        "",
+        "[mcp_servers.nested_arr]",
+        "extra = [",
+        '  ["nested"]',
+        "]",
+        'url = "https://mcp.supabase.com/mcp?read_only=true"',
+        'default_tools_approval_mode = "approve"',
+        "",
+      ].join("\n"),
+    );
+
+    const expectedEntries = [
+      { file: ".codex/config.toml", name: "ml_sentry", url: "https://mcp.sentry.dev/mcp" },
+      { file: ".codex/config.toml", name: "u4_sentry", url: "https://mcp.sentry.dev/mcp" },
+      { file: ".codex/config.toml", name: "u8_vercel", url: "https://mcp.vercel.com" },
+      {
+        file: ".codex/config.toml",
+        name: "nested_arr",
+        url: "https://mcp.supabase.com/mcp?read_only=true",
+      },
+    ];
+    expect(unlockedMcpServers(cwd)).toEqual(expectedEntries);
+    expect(listMcpServers(cwd)).toEqual(expectedEntries);
+    expect(codexUnapprovedMcpServers(cwd)).toEqual(["u8_vercel"]);
+  });
 });
 
 describe("claudeSettingsHas", () => {
diff --git a/.bkit/core/engine/checks/tips/detect.ts b/.bkit/core/engine/checks/tips/detect.ts
index 45870de95..095871720 100644
--- a/.bkit/core/engine/checks/tips/detect.ts
+++ b/.bkit/core/engine/checks/tips/detect.ts
@@ -85,106 +85,115 @@ interface CodexMcpTable {
 
 type TomlMultilineQuote = '"""' | "'''";
 
-function unescapeTomlBasic(raw: string): string {
-  return raw.replace(/\\(["\\btnfr])/g, (_, esc: string) => {
-    switch (esc) {
-      case "b":
-        return "\b";
-      case "t":
-        return "\t";
-      case "n":
-        return "\n";
-      case "f":
-        return "\f";
-      case "r":
-        return "\r";
-      default:
-        return esc;
-    }
-  });
+interface TomlScanState {
+  multiline: TomlMultilineQuote | null;
+  arrayDepth: number;
+  braceDepth: number;
+}
+
+const BASIC_ESCAPES: Readonly<Record<string, string>> = {
+  b: "\b",
+  t: "\t",
+  n: "\n",
+  f: "\f",
+  r: "\r",
+};
+
+function unescapeTomlBasic(raw: string, multiline = false): string {
+  return raw.replace(
+    /\\(?:([ \t]*\r?\n[ \t\r\n]*)|(["\\btnfr])|u([0-9A-Fa-f]{4})|U([0-9A-Fa-f]{8}))/g,
+    (
+      full,
+      ws: string | undefined,
+      esc: string | undefined,
+      u4: string | undefined,
+      u8: string | undefined,
+    ) => {
+      if (ws !== undefined) return multiline ? "" : full;
+      if (esc !== undefined) return BASIC_ESCAPES[esc] ?? esc;
+      const cp = Number.parseInt(u4 ?? u8 ?? "", 16);
+      return cp <= 0x10ffff && (cp < 0xd800 || cp > 0xdfff) ? String.fromCodePoint(cp) : full;
+    },
+  );
 }
 
 /**
- * Scan one physical TOML line, stripping trailing `#` comments and tracking open `"""` /
- * `'''` multi-line strings while preserving single-line string literals.
+ * Scan one physical TOML line, stripping trailing `#` comments outside strings and tracking
+ * open `"""` / `'''` multi-line strings plus unquoted `[` / `]` and `{` / `}` nesting.
  */
-function scanTomlLine(
-  line: string,
-  multiline: TomlMultilineQuote | null,
-): { clean: string; multiline: TomlMultilineQuote | null; startedInMultiline: boolean } {
-  const startedInMultiline = multiline !== null;
-  let state: TomlMultilineQuote | '"' | "'" | null = multiline;
+function scanTomlLine(line: string, prev: TomlScanState): { text: string; state: TomlScanState } {
+  let quote: TomlMultilineQuote | '"' | "'" | null = prev.multiline;
+  let arrayDepth = prev.arrayDepth;
+  let braceDepth = prev.braceDepth;
   let out = "";
-  let token = "";
   let i = 0;
 
   while (i < line.length) {
     const ch = line[i]!;
-    if (state === null) {
+    if (quote === null) {
       if (ch === "#") break;
       if (line.startsWith('"""', i)) {
-        state = '"""';
-        token = '"""';
+        quote = '"""';
+        out += '"""';
         i += 3;
         continue;
       }
       if (line.startsWith("'''", i)) {
-        state = "'''";
-        token = "'''";
+        quote = "'''";
+        out += "'''";
         i += 3;
         continue;
       }
       if (ch === '"' || ch === "'") {
-        state = ch;
+        quote = ch;
         out += ch;
         i++;
         continue;
       }
+      if (ch === "[") arrayDepth++;
+      else if (ch === "]" && arrayDepth > 0) arrayDepth--;
+      else if (ch === "{") braceDepth++;
+      else if (ch === "}" && braceDepth > 0) braceDepth--;
       out += ch;
       i++;
       continue;
     }
 
-    if (state === '"') {
+    if (quote === '"') {
       out += ch;
       if (ch === "\\" && i + 1 < line.length) {
         out += line[i + 1]!;
         i += 2;
         continue;
       }
-      if (ch === '"') state = null;
+      if (ch === '"') quote = null;
       i++;
       continue;
     }
 
-    if (state === "'") {
+    if (quote === "'") {
       out += ch;
-      if (ch === "'") state = null;
+      if (ch === "'") quote = null;
       i++;
       continue;
     }
 
-    if (state === '"""') {
+    if (quote === '"""') {
       if (ch === "\\") {
-        if (i + 1 < line.length) {
-          token += ch + line[i + 1]!;
-          i += 2;
-        } else {
-          token += ch;
-          i++;
-        }
+        const step = i + 1 < line.length ? 2 : 1;
+        out += line.slice(i, i + step);
+        i += step;
         continue;
       }
       if (line.startsWith('"""', i)) {
         let closeLen = 3;
         while (closeLen < 5 && line[i + closeLen] === '"') closeLen++;
-        if (!startedInMultiline) out += token + line.slice(i, i + closeLen);
-        token = "";
-        state = null;
+        out += line.slice(i, i + closeLen);
+        quote = null;
         i += closeLen;
         continue;
       }
-      token += ch;
+      out += ch;
       i++;
       continue;
     }
@@ -192,88 +201,295 @@ function scanTomlLine(
     if (line.startsWith("'''", i)) {
       let closeLen = 3;
       while (closeLen < 5 && line[i + closeLen] === "'") closeLen++;
-      if (!startedInMultiline) out += token + line.slice(i, i + closeLen);
-      token = "";
-      state = null;
+      out += line.slice(i, i + closeLen);
+      quote = null;
       i += closeLen;
       continue;
     }
-    token += ch;
+    out += ch;
     i++;
   }
 
-  const nextMultiline: TomlMultilineQuote | null =
-    state === '"""' || state === "'''" ? state : null;
-  return { clean: out.trim(), multiline: nextMultiline, startedInMultiline };
+  const multiline: TomlMultilineQuote | null = quote === '"""' || quote === "'''" ? quote : null;
+  return { text: out, state: { multiline, arrayDepth, braceDepth } };
+}
+
+function splitTomlStatements(toml: string): string[] {
+  const statements: string[] = [];
+  let state: TomlScanState = { multiline: null, arrayDepth: 0, braceDepth: 0 };
+  let buffer = "";
+  for (const rawLine of toml.split(/\r?\n/)) {
+    const wasOpen = state.multiline !== null || state.arrayDepth > 0 || state.braceDepth > 0;
+    const scanned = scanTomlLine(rawLine, state);
+    state = scanned.state;
+    if (!wasOpen && scanned.text.trim() === "" && state.multiline === null) continue;
+    buffer = wasOpen ? `${buffer}\n${scanned.text}` : scanned.text;
+    if (!wasOpen && buffer.trimStart().startsWith("[") && state.multiline === null) {
+      state = { multiline: null, arrayDepth: 0, braceDepth: 0 };
+    }
+    if (state.multiline === null && state.arrayDepth === 0 && state.braceDepth === 0) {
+      const trimmed = buffer.trim();
+      if (trimmed) statements.push(trimmed);
+      buffer = "";
+    }
+  }
+  return statements;
+}
+
+function parseTomlStringLiteral(input: string): { value: string; rest: string } | null {
+  const s = input.trimStart();
+  if (s.startsWith('"""')) {
+    let i = 3;
+    while (i < s.length) {
+      if (s[i] === "\\") {
+        i += 2;
+        continue;
+      }
+      if (s.startsWith('"""', i)) {
+        let closeLen = 3;
+        while (closeLen < 5 && s[i + closeLen] === '"') closeLen++;
+        const rawBody = s.slice(3, i + closeLen - 3).replace(/^\r?\n/, "");
+        return { value: unescapeTomlBasic(rawBody, true), rest: s.slice(i + closeLen) };
+      }
+      i++;
+    }
+    return null;
+  }
+  if (s.startsWith("'''")) {
+    let i = 3;
+    while (i < s.length) {
+      if (s.startsWith("'''", i)) {
+        let closeLen = 3;
+        while (closeLen < 5 && s[i + closeLen] === "'") closeLen++;
+        const rawBody = s.slice(3, i + closeLen - 3).replace(/^\r?\n/, "");
+        return { value: rawBody, rest: s.slice(i + closeLen) };
+      }
+      i++;
+    }
+    return null;
+  }
+  if (s.startsWith('"')) {
+    let i = 1;
+    while (i < s.length) {
+      const ch = s[i]!;
+      if (ch === "\n" || ch === "\r") return null;
+      if (ch === "\\") {
+        i += 2;
+        continue;
+      }
+      if (ch === '"') {
+        return { value: unescapeTomlBasic(s.slice(1, i), false), rest: s.slice(i + 1) };
+      }
+      i++;
+    }
+    return null;
+  }
+  if (s.startsWith("'")) {
+    const end = s.indexOf("'", 1);
+    if (end === -1) return null;
+    const body = s.slice(1, end);
+    if (body.includes("\n") || body.includes("\r")) return null;
+    return { value: body, rest: s.slice(end + 1) };
+  }
+  return null;
+}
+
+function parseTomlSimpleKey(input: string): { key: string; rest: string } | null {
+  const s = input.trimStart();
+  if (s.startsWith('"""') || s.startsWith("'''")) return null;
+  if (s.startsWith('"') || s.startsWith("'")) {
+    const lit = parseTomlStringLiteral(s);
+    return lit ? { key: lit.value, rest: lit.rest } : null;
+  }
+  const bare = /^([A-Za-z0-9_-]+)(.*)$/s.exec(s);
+  return bare ? { key: bare[1]!, rest: bare[2]! } : null;
+}
+
+function parseTomlDottedKey(input: string): { keys: string[]; rest: string } | null {
+  const first = parseTomlSimpleKey(input);
+  if (!first) return null;
+  const keys = [first.key];
+  let rest = first.rest;
+  while (rest.trimStart().startsWith(".")) {
+    const afterDot = rest.trimStart().slice(1);
+    const next = parseTomlSimpleKey(afterDot);
+    if (!next) return null;
+    keys.push(next.key);
+    rest = next.rest;
+  }
+  return { keys, rest };
 }
 
 /** Server name when `headerBody` is a direct `mcp_servers.<name>` table (excluding `.tools.` subtables). */
 function parseCodexMcpHeader(headerBody: string): string | null {
-  const prefix = /^mcp_servers\s*\.\s*(.+)$/.exec(headerBody.trim());
-  if (!prefix) return null;
-  const key = prefix[1]!.trim();
-  const bare = /^([A-Za-z0-9_-]+)$/.exec(key);
-  if (bare) return bare[1]!;
-  const single = /^'([^']+)'$/.exec(key);
-  if (single) return single[1]!;
-  const double = /^"((?:\\.|[^"\\])+)"$/.exec(key);
-  if (double) return unescapeTomlBasic(double[1]!);
+  const parsed = parseTomlDottedKey(headerBody);
+  if (!parsed || parsed.rest.trim() !== "") return null;
+  if (parsed.keys.length === 2 && parsed.keys[0] === "mcp_servers" && parsed.keys[1]) {
+    return parsed.keys[1];
+  }
   return null;
 }
 
-/** String value assigned to `key` on a comment-stripped TOML line, or `null`. */
+/** String value assigned to `key` on a comment-stripped TOML statement, or `null`. */
 function parseTomlStringAssign(clean: string, key: string): string | null {
-  const match = new RegExp(`^${key}\\s*=\\s*(.+)$`).exec(clean);
-  if (!match) return null;
-  const rhs = match[1]!.trim();
-  if (rhs.startsWith("'''") && rhs.endsWith("'''") && rhs.length >= 6) {
-    const body = rhs.slice(3, -3);
-    return body.includes("'''") ? null : body;
+  const lhs = parseTomlDottedKey(clean);
+  if (!lhs || lhs.keys.length !== 1 || lhs.keys[0] !== key) return null;
+  const eq = lhs.rest.trimStart();
+  if (!eq.startsWith("=")) return null;
+  const lit = parseTomlStringLiteral(eq.slice(1));
+  return lit && lit.rest.trim() === "" ? lit.value : null;
+}
+
+function splitInlineTableEntries(inner: string): string[] {
+  const entries: string[] = [];
+  let quote: TomlMultilineQuote | '"' | "'" | null = null;
+  let arrayDepth = 0;
+  let braceDepth = 0;
+  let start = 0;
+  let i = 0;
+
+  while (i < inner.length) {
+    const ch = inner[i]!;
+    if (quote === null) {
+      if (inner.startsWith('"""', i)) {
+        quote = '"""';
+        i += 3;
+        continue;
+      }
+      if (inner.startsWith("'''", i)) {
+        quote = "'''";
+        i += 3;
+        continue;
+      }
+      if (ch === '"' || ch === "'") {
+        quote = ch;
+        i++;
+        continue;
+      }
+      if (ch === "[") arrayDepth++;
+      else if (ch === "]" && arrayDepth > 0) arrayDepth--;
+      else if (ch === "{") braceDepth++;
+      else if (ch === "}" && braceDepth > 0) braceDepth--;
+      else if (ch === "," && arrayDepth === 0 && braceDepth === 0) {
+        const part = inner.slice(start, i).trim();
+        if (part) entries.push(part);
+        start = i + 1;
+      }
+      i++;
+      continue;
+    }
+    if ((quote === '"' || quote === '"""') && ch === "\\") {
+      i += 2;
+      continue;
+    }
+    if (quote === '"""' && inner.startsWith('"""', i)) {
+      let closeLen = 3;
+      while (closeLen < 5 && inner[i + closeLen] === '"') closeLen++;
+      quote = null;
+      i += closeLen;
+      continue;
+    }
+    if (quote === "'''" && inner.startsWith("'''", i)) {
+      let closeLen = 3;
+      while (closeLen < 5 && inner[i + closeLen] === "'") closeLen++;
+      quote = null;
+      i += closeLen;
+      continue;
+    }
+    if (quote.length === 1 && ch === quote) quote = null;
+    i++;
+  }
+
+  const tail = inner.slice(start).trim();
+  if (tail) entries.push(tail);
+  return entries;
+}
+
+function getOrCreateMcpTable(tables: Map<string, CodexMcpTable>, name: string): CodexMcpTable {
+  const existing = tables.get(name);
+  if (existing) return existing;
+  const created: CodexMcpTable = { name, url: null, enabled: true, approvalMode: null };
+  tables.set(name, created);
+  return created;
+}
+
+function applyMcpAssignment(
+  tables: Map<string, CodexMcpTable>,
+  pathKeys: readonly string[],
+  rhs: string,
+): void {
+  if (pathKeys.length === 0 || pathKeys[0] !== "mcp_servers") return;
+  const trimmedRhs = rhs.trim();
+  if (trimmedRhs.startsWith("{") && trimmedRhs.endsWith("}")) {
+    if (pathKeys.length === 2 && pathKeys[1]) {
+      getOrCreateMcpTable(tables, pathKeys[1]);
+    }
+    for (const entry of splitInlineTableEntries(trimmedRhs.slice(1, -1))) {
+      const parsed = parseTomlDottedKey(entry);
+      if (!parsed) continue;
+      const eq = parsed.rest.trimStart();
+      if (!eq.startsWith("=")) continue;
+      applyMcpAssignment(tables, [...pathKeys, ...parsed.keys], eq.slice(1));
+    }
+    return;
   }
-  if (rhs.startsWith('"""') && rhs.endsWith('"""') && rhs.length >= 6) {
-    const body = rhs.slice(3, -3);
-    if (/(?<!\\)(?:\\\\)*"""/.test(body)) return null;
-    return unescapeTomlBasic(body);
+  if (pathKeys.length !== 3 || !pathKeys[1]) return;
+  const server = getOrCreateMcpTable(tables, pathKeys[1]);
+  const prop = pathKeys[2];
+  if (prop === "enabled") {
+    if (trimmedRhs === "true" || trimmedRhs === "false") {
+      server.enabled = trimmedRhs === "true";
+    }
+    return;
+  }
+  if (prop === "url") {
+    const lit = parseTomlStringLiteral(trimmedRhs);
+    if (lit && lit.rest.trim() === "") server.url = lit.value;
+    return;
+  }
+  if (prop === "default_tools_approval_mode") {
+    const lit = parseTomlStringLiteral(trimmedRhs);
+    if (lit && lit.rest.trim() === "") server.approvalMode = lit.value;
   }
-  const single = /^'([^']*)'$/.exec(rhs);
-  if (single) return single[1]!;
-  const double = /^"((?:\\.|[^"\\])*)"$/.exec(rhs);
-  if (double) return unescapeTomlBasic(double[1]!);
-  return null;
 }
 
-/** Enabled Codex `[mcp_servers.<name>]` tables, buffered so trailing `enabled = false` filters the table. */
+/** Enabled Codex `mcp_servers` definitions across standard, dotted, and inline TOML tables. */
 function parseCodexMcpTables(toml: string): CodexMcpTable[] {
-  const tables: CodexMcpTable[] = [];
-  let current: CodexMcpTable | null = null;
-  let multiline: TomlMultilineQuote | null = null;
-  for (const rawLine of toml.split(/\r?\n/)) {
-    const scanned = scanTomlLine(rawLine, multiline);
-    multiline = scanned.multiline;
-    if (scanned.startedInMultiline || multiline !== null) continue;
-    const clean = scanned.clean;
-    if (!clean) continue;
-    if (clean.startsWith("[") && clean.endsWith("]")) {
-      const name = parseCodexMcpHeader(clean.slice(1, -1));
-      current = name ? { name, url: null, enabled: true, approvalMode: null } : null;
-      if (current) tables.push(current);
+  const tables = new Map<string, CodexMcpTable>();
+  let scope: string[] | null = [];
+  for (const stmt of splitTomlStatements(toml)) {
+    if (stmt.startsWith("[[") && stmt.endsWith("]]")) {
+      scope = null;
       continue;
     }
-    if (!current) continue;
-    const enabledMatch = /^enabled\s*=\s*(true|false)$/.exec(clean);
-    if (enabledMatch) {
-      current.enabled = enabledMatch[1] === "true";
+    if (stmt.startsWith("[") && stmt.endsWith("]")) {
+      const headerBody = stmt.slice(1, -1);
+      const directName = parseCodexMcpHeader(headerBody);
+      if (directName) getOrCreateMcpTable(tables, directName);
+      const parsedHeader = parseTomlDottedKey(headerBody);
+      scope = parsedHeader && parsedHeader.rest.trim() === "" ? parsedHeader.keys : null;
       continue;
     }
-    const url = parseTomlStringAssign(clean, "url");
-    if (url !== null) {
-      current.url = url;
-      continue;
+    if (scope === null) continue;
+    if (scope.length === 2 && scope[0] === "mcp_servers" && scope[1]) {
+      const url = parseTomlStringAssign(stmt, "url");
+      if (url !== null) {
+        getOrCreateMcpTable(tables, scope[1]).url = url;
+        continue;
+      }
+      const approval = parseTomlStringAssign(stmt, "default_tools_approval_mode");
+      if (approval !== null) {
+        getOrCreateMcpTable(tables, scope[1]).approvalMode = approval;
+        continue;
+      }
     }
-    const approval = parseTomlStringAssign(clean, "default_tools_approval_mode");
-    if (approval !== null) current.approvalMode = approval;
+    const lhs = parseTomlDottedKey(stmt);
+    if (!lhs) continue;
+    const eq = lhs.rest.trimStart();
+    if (!eq.startsWith("=")) continue;
+    applyMcpAssignment(tables, [...scope, ...lhs.keys], eq.slice(1));
   }
-  return tables.filter((table) => table.enabled);
+  return [...tables.values()].filter((table) => table.enabled);
 }
 
 /** Codex `[mcp_servers.<name>]` tables and their `url` keys. */
@@ -314,15 +530,7 @@ export function listAntigravityGlobalMcpServers(): McpServerEntry[] {
 }
 
 function isSafePluginDirName(name: string): boolean {
-  if (!name || name === "." || name === "..") return false;
-  for (const ch of name) {
-    const code = ch.codePointAt(0) ?? 0;
-    if (code < 0x20 || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029) {
-      return false;
-    }
-    if (ch === '"' || ch === "'" || ch === "`" || ch === "\\") return false;
-  }
-  return true;
+  return name.length > 0 && /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(name);
 }
 
 /** Active MCP server entries across symlink-checked, enabled `.agents/plugins/<name>/mcp_config.json` files. */
diff --git a/dist/checks/tips/catalogue.js b/dist/checks/tips/catalogue.js
index 914e60e45..408442025 100644
--- a/dist/checks/tips/catalogue.js
+++ b/dist/checks/tips/catalogue.js
@@ -84,24 +84,30 @@ function serenaTipText(cwd) {
         steps: SERENA_STEPS,
     };
 }
+function isUnsafeTipCodePoint(code) {
+    return (code < 0x20 ||
+        (code >= 0x7f && code <= 0x9f) ||
+        code === 0x061c ||
+        code === 0x200e ||
+        code === 0x200f ||
+        (code >= 0x2028 && code <= 0x202e) ||
+        (code >= 0x2066 && code <= 0x2069));
+}
 function stripUnsafeTipChars(raw) {
     const noAnsi = stripVTControlCharacters(raw);
     let out = "";
     for (const ch of noAnsi) {
         const code = ch.codePointAt(0) ?? 0;
-        if (code < 0x20 ||
-            (code >= 0x7f && code <= 0x9f) ||
-            code === 0x2028 ||
-            code === 0x2029 ||
-            ch === "`" ||
-            ch === '"' ||
-            ch === "'") {
+        if (isUnsafeTipCodePoint(code) || ch === "`" || ch === '"' || ch === "'") {
             continue;
         }
         out += ch;
     }
     return out.trim();
 }
+function stripUnsafeTipPath(raw) {
+    return stripUnsafeTipChars(raw).replace(/[\s[\]()*<>]+/g, "");
+}
 function formatCodexMcpTableRef(name) {
     const clean = stripUnsafeTipChars(name);
     if (!clean)
@@ -126,7 +132,7 @@ function codexApprovalTipText(cwd) {
 function mcpScopeTipText(cwd) {
     const files = [
         ...new Set(unlockedMcpServers(cwd)
-            .map((s) => stripUnsafeTipChars(s.file))
+            .map((s) => stripUnsafeTipPath(s.file))
             .filter((f) => f.length > 0)),
     ];
     const target = files.length > 0
diff --git a/dist/checks/tips/detect.js b/dist/checks/tips/detect.js
index 9b8d300c3..86b3aa47e 100644
--- a/dist/checks/tips/detect.js
+++ b/dist/checks/tips/detect.js
@@ -68,62 +68,69 @@ function readText(cwd, rel) {
     const read = readTextFile(abs);
     return read.ok ? read.text : "";
 }
-function unescapeTomlBasic(raw) {
-    return raw.replace(/\\(["\\btnfr])/g, (_, esc) => {
-        switch (esc) {
-            case "b":
-                return "\b";
-            case "t":
-                return "\t";
-            case "n":
-                return "\n";
-            case "f":
-                return "\f";
-            case "r":
-                return "\r";
-            default:
-                return esc;
-        }
+const BASIC_ESCAPES = {
+    b: "\b",
+    t: "\t",
+    n: "\n",
+    f: "\f",
+    r: "\r",
+};
+function unescapeTomlBasic(raw, multiline = false) {
+    return raw.replace(/\\(?:([ \t]*\r?\n[ \t\r\n]*)|(["\\btnfr])|u([0-9A-Fa-f]{4})|U([0-9A-Fa-f]{8}))/g, (full, ws, esc, u4, u8) => {
+        if (ws !== undefined)
+            return multiline ? "" : full;
+        if (esc !== undefined)
+            return BASIC_ESCAPES[esc] ?? esc;
+        const cp = Number.parseInt(u4 ?? u8 ?? "", 16);
+        return cp <= 0x10ffff && (cp < 0xd800 || cp > 0xdfff) ? String.fromCodePoint(cp) : full;
     });
 }
 /**
- * Scan one physical TOML line, stripping trailing `#` comments and tracking open `"""` /
- * `'''` multi-line strings while preserving single-line string literals.
+ * Scan one physical TOML line, stripping trailing `#` comments outside strings and tracking
+ * open `"""` / `'''` multi-line strings plus unquoted `[` / `]` and `{` / `}` nesting.
  */
-function scanTomlLine(line, multiline) {
-    const startedInMultiline = multiline !== null;
-    let state = multiline;
+function scanTomlLine(line, prev) {
+    let quote = prev.multiline;
+    let arrayDepth = prev.arrayDepth;
+    let braceDepth = prev.braceDepth;
     let out = "";
-    let token = "";
     let i = 0;
     while (i < line.length) {
         const ch = line[i];
-        if (state === null) {
+        if (quote === null) {
             if (ch === "#")
                 break;
             if (line.startsWith('"""', i)) {
-                state = '"""';
-                token = '"""';
+                quote = '"""';
+                out += '"""';
                 i += 3;
                 continue;
             }
             if (line.startsWith("'''", i)) {
-                state = "'''";
-                token = "'''";
+                quote = "'''";
+                out += "'''";
                 i += 3;
                 continue;
             }
             if (ch === '"' || ch === "'") {
-                state = ch;
+                quote = ch;
                 out += ch;
                 i++;
                 continue;
             }
+            if (ch === "[")
+                arrayDepth++;
+            else if (ch === "]" && arrayDepth > 0)
+                arrayDepth--;
+            else if (ch === "{")
+                braceDepth++;
+            else if (ch === "}" && braceDepth > 0)
+                braceDepth--;
             out += ch;
             i++;
             continue;
         }
-        if (state === '"') {
+        if (quote === '"') {
             out += ch;
             if (ch === "\\" && i + 1 < line.length) {
                 out += line[i + 1];
@@ -131,41 +138,34 @@ function scanTomlLine(line, multiline) {
                 continue;
             }
             if (ch === '"')
-                state = null;
+                quote = null;
             i++;
             continue;
         }
-        if (state === "'") {
+        if (quote === "'") {
             out += ch;
             if (ch === "'")
-                state = null;
+                quote = null;
             i++;
             continue;
         }
-        if (state === '"""') {
+        if (quote === '"""') {
             if (ch === "\\") {
-                if (i + 1 < line.length) {
-                    token += ch + line[i + 1];
-                    i += 2;
-                }
-                else {
-                    token += ch;
-                    i++;
-                }
+                const step = i + 1 < line.length ? 2 : 1;
+                out += line.slice(i, i + step);
+                i += step;
                 continue;
             }
             if (line.startsWith('"""', i)) {
                 let closeLen = 3;
                 while (closeLen < 5 && line[i + closeLen] === '"')
                     closeLen++;
-                if (!startedInMultiline)
-                    out += token + line.slice(i, i + closeLen);
-                token = "";
-                state = null;
+                out += line.slice(i, i + closeLen);
+                quote = null;
                 i += closeLen;
                 continue;
             }
-            token += ch;
+            out += ch;
             i++;
             continue;
         }
@@ -173,97 +173,311 @@ function scanTomlLine(line, multiline) {
             let closeLen = 3;
             while (closeLen < 5 && line[i + closeLen] === "'")
                 closeLen++;
-            if (!startedInMultiline)
-                out += token + line.slice(i, i + closeLen);
-            token = "";
-            state = null;
+            out += line.slice(i, i + closeLen);
+            quote = null;
             i += closeLen;
             continue;
         }
-        token += ch;
+        out += ch;
         i++;
     }
-    const nextMultiline = state === '"""' || state === "'''" ? state : null;
-    return { clean: out.trim(), multiline: nextMultiline, startedInMultiline };
+    const multiline = quote === '"""' || quote === "'''" ? quote : null;
+    return { text: out, state: { multiline, arrayDepth, braceDepth } };
 }
-/** Server name when `headerBody` is a direct `mcp_servers.<name>` table (excluding `.tools.` subtables). */
-function parseCodexMcpHeader(headerBody) {
-    const prefix = /^mcp_servers\s*\.\s*(.+)$/.exec(headerBody.trim());
-    if (!prefix)
+function splitTomlStatements(toml) {
+    const statements = [];
+    let state = { multiline: null, arrayDepth: 0, braceDepth: 0 };
+    let buffer = "";
+    for (const rawLine of toml.split(/\r?\n/)) {
+        const wasOpen = state.multiline !== null || state.arrayDepth > 0 || state.braceDepth > 0;
+        const scanned = scanTomlLine(rawLine, state);
+        state = scanned.state;
+        if (!wasOpen && scanned.text.trim() === "" && state.multiline === null)
+            continue;
+        buffer = wasOpen ? `${buffer}\n${scanned.text}` : scanned.text;
+        if (!wasOpen && buffer.trimStart().startsWith("[") && state.multiline === null) {
+            state = { multiline: null, arrayDepth: 0, braceDepth: 0 };
+        }
+        if (state.multiline === null && state.arrayDepth === 0 && state.braceDepth === 0) {
+            const trimmed = buffer.trim();
+            if (trimmed)
+                statements.push(trimmed);
+            buffer = "";
+        }
+    }
+    return statements;
+}
+function parseTomlStringLiteral(input) {
+    const s = input.trimStart();
+    if (s.startsWith('"""')) {
+        let i = 3;
+        while (i < s.length) {
+            if (s[i] === "\\") {
+                i += 2;
+                continue;
+            }
+            if (s.startsWith('"""', i)) {
+                let closeLen = 3;
+                while (closeLen < 5 && s[i + closeLen] === '"')
+                    closeLen++;
+                const rawBody = s.slice(3, i + closeLen - 3).replace(/^\r?\n/, "");
+                return { value: unescapeTomlBasic(rawBody, true), rest: s.slice(i + closeLen) };
+            }
+            i++;
+        }
+        return null;
+    }
+    if (s.startsWith("'''")) {
+        let i = 3;
+        while (i < s.length) {
+            if (s.startsWith("'''", i)) {
+                let closeLen = 3;
+                while (closeLen < 5 && s[i + closeLen] === "'")
+                    closeLen++;
+                const rawBody = s.slice(3, i + closeLen - 3).replace(/^\r?\n/, "");
+                return { value: rawBody, rest: s.slice(i + closeLen) };
+            }
+            i++;
+        }
         return null;
-    const key = prefix[1].trim();
-    const bare = /^([A-Za-z0-9_-]+)$/.exec(key);
-    if (bare)
-        return bare[1];
-    const single = /^'([^']+)'$/.exec(key);
-    if (single)
-        return single[1];
-    const double = /^"((?:\\.|[^"\\])+)"$/.exec(key);
-    if (double)
-        return unescapeTomlBasic(double[1]);
+    }
+    if (s.startsWith('"')) {
+        let i = 1;
+        while (i < s.length) {
+            const ch = s[i];
+            if (ch === "\n" || ch === "\r")
+                return null;
+            if (ch === "\\") {
+                i += 2;
+                continue;
+            }
+            if (ch === '"') {
+                return { value: unescapeTomlBasic(s.slice(1, i), false), rest: s.slice(i + 1) };
+            }
+            i++;
+        }
+        return null;
+    }
+    if (s.startsWith("'")) {
+        const end = s.indexOf("'", 1);
+        if (end === -1)
+            return null;
+        const body = s.slice(1, end);
+        if (body.includes("\n") || body.includes("\r"))
+            return null;
+        return { value: body, rest: s.slice(end + 1) };
+    }
     return null;
 }
-/** String value assigned to `key` on a comment-stripped TOML line, or `null`. */
-function parseTomlStringAssign(clean, key) {
-    const match = new RegExp(`^${key}\\s*=\\s*(.+)$`).exec(clean);
-    if (!match)
+function parseTomlSimpleKey(input) {
+    const s = input.trimStart();
+    if (s.startsWith('"""') || s.startsWith("'''"))
         return null;
-    const rhs = match[1].trim();
-    if (rhs.startsWith("'''") && rhs.endsWith("'''") && rhs.length >= 6) {
-        const body = rhs.slice(3, -3);
-        return body.includes("'''") ? null : body;
+    if (s.startsWith('"') || s.startsWith("'")) {
+        const lit = parseTomlStringLiteral(s);
+        return lit ? { key: lit.value, rest: lit.rest } : null;
     }
-    if (rhs.startsWith('"""') && rhs.endsWith('"""') && rhs.length >= 6) {
-        const body = rhs.slice(3, -3);
-        if (/(?<!\\)(?:\\\\)*"""/.test(body))
+    const bare = /^([A-Za-z0-9_-]+)(.*)$/s.exec(s);
+    return bare ? { key: bare[1], rest: bare[2] } : null;
+}
+function parseTomlDottedKey(input) {
+    const first = parseTomlSimpleKey(input);
+    if (!first)
+        return null;
+    const keys = [first.key];
+    let rest = first.rest;
+    while (rest.trimStart().startsWith(".")) {
+        const afterDot = rest.trimStart().slice(1);
+        const next = parseTomlSimpleKey(afterDot);
+        if (!next)
             return null;
-        return unescapeTomlBasic(body);
+        keys.push(next.key);
+        rest = next.rest;
+    }
+    return { keys, rest };
+}
+/** Server name when `headerBody` is a direct `mcp_servers.<name>` table (excluding `.tools.` subtables). */
+function parseCodexMcpHeader(headerBody) {
+    const parsed = parseTomlDottedKey(headerBody);
+    if (!parsed || parsed.rest.trim() !== "")
+        return null;
+    if (parsed.keys.length === 2 && parsed.keys[0] === "mcp_servers" && parsed.keys[1]) {
+        return parsed.keys[1];
     }
-    const single = /^'([^']*)'$/.exec(rhs);
-    if (single)
-        return single[1];
-    const double = /^"((?:\\.|[^"\\])*)"$/.exec(rhs);
-    if (double)
-        return unescapeTomlBasic(double[1]);
     return null;
 }
-/** Enabled Codex `[mcp_servers.<name>]` tables, buffered so trailing `enabled = false` filters the table. */
-function parseCodexMcpTables(toml) {
-    const tables = [];
-    let current = null;
-    let multiline = null;
-    for (const rawLine of toml.split(/\r?\n/)) {
-        const scanned = scanTomlLine(rawLine, multiline);
-        multiline = scanned.multiline;
-        if (scanned.startedInMultiline || multiline !== null)
+/** String value assigned to `key` on a comment-stripped TOML statement, or `null`. */
+function parseTomlStringAssign(clean, key) {
+    const lhs = parseTomlDottedKey(clean);
+    if (!lhs || lhs.keys.length !== 1 || lhs.keys[0] !== key)
+        return null;
+    const eq = lhs.rest.trimStart();
+    if (!eq.startsWith("="))
+        return null;
+    const lit = parseTomlStringLiteral(eq.slice(1));
+    return lit && lit.rest.trim() === "" ? lit.value : null;
+}
+function splitInlineTableEntries(inner) {
+    const entries = [];
+    let quote = null;
+    let arrayDepth = 0;
+    let braceDepth = 0;
+    let start = 0;
+    let i = 0;
+    while (i < inner.length) {
+        const ch = inner[i];
+        if (quote === null) {
+            if (inner.startsWith('"""', i)) {
+                quote = '"""';
+                i += 3;
+                continue;
+            }
+            if (inner.startsWith("'''", i)) {
+                quote = "'''";
+                i += 3;
+                continue;
+            }
+            if (ch === '"' || ch === "'") {
+                quote = ch;
+                i++;
+                continue;
+            }
+            if (ch === "[")
+                arrayDepth++;
+            else if (ch === "]" && arrayDepth > 0)
+                arrayDepth--;
+            else if (ch === "{")
+                braceDepth++;
+            else if (ch === "}" && braceDepth > 0)
+                braceDepth--;
+            else if (ch === "," && arrayDepth === 0 && braceDepth === 0) {
+                const part = inner.slice(start, i).trim();
+                if (part)
+                    entries.push(part);
+                start = i + 1;
+            }
+            i++;
             continue;
-        const clean = scanned.clean;
-        if (!clean)
+        }
+        if ((quote === '"' || quote === '"""') && ch === "\\") {
+            i += 2;
             continue;
-        if (clean.startsWith("[") && clean.endsWith("]")) {
-            const name = parseCodexMcpHeader(clean.slice(1, -1));
-            current = name ? { name, url: null, enabled: true, approvalMode: null } : null;
-            if (current)
-                tables.push(current);
+        }
+        if (quote === '"""' && inner.startsWith('"""', i)) {
+            let closeLen = 3;
+            while (closeLen < 5 && inner[i + closeLen] === '"')
+                closeLen++;
+            quote = null;
+            i += closeLen;
             continue;
         }
-        if (!current)
+        if (quote === "'''" && inner.startsWith("'''", i)) {
+            let closeLen = 3;
+            while (closeLen < 5 && inner[i + closeLen] === "'")
+                closeLen++;
+            quote = null;
+            i += closeLen;
             continue;
-        const enabledMatch = /^enabled\s*=\s*(true|false)$/.exec(clean);
-        if (enabledMatch) {
-            current.enabled = enabledMatch[1] === "true";
+        }
+        if (quote.length === 1 && ch === quote)
+            quote = null;
+        i++;
+    }
+    const tail = inner.slice(start).trim();
+    if (tail)
+        entries.push(tail);
+    return entries;
+}
+function getOrCreateMcpTable(tables, name) {
+    const existing = tables.get(name);
+    if (existing)
+        return existing;
+    const created = { name, url: null, enabled: true, approvalMode: null };
+    tables.set(name, created);
+    return created;
+}
+function applyMcpAssignment(tables, pathKeys, rhs) {
+    if (pathKeys.length === 0 || pathKeys[0] !== "mcp_servers")
+        return;
+    const trimmedRhs = rhs.trim();
+    if (trimmedRhs.startsWith("{") && trimmedRhs.endsWith("}")) {
+        if (pathKeys.length === 2 && pathKeys[1]) {
+            getOrCreateMcpTable(tables, pathKeys[1]);
+        }
+        for (const entry of splitInlineTableEntries(trimmedRhs.slice(1, -1))) {
+            const parsed = parseTomlDottedKey(entry);
+            if (!parsed)
+                continue;
+            const eq = parsed.rest.trimStart();
+            if (!eq.startsWith("="))
+                continue;
+            applyMcpAssignment(tables, [...pathKeys, ...parsed.keys], eq.slice(1));
+        }
+        return;
+    }
+    if (pathKeys.length !== 3 || !pathKeys[1])
+        return;
+    const server = getOrCreateMcpTable(tables, pathKeys[1]);
+    const prop = pathKeys[2];
+    if (prop === "enabled") {
+        if (trimmedRhs === "true" || trimmedRhs === "false") {
+            server.enabled = trimmedRhs === "true";
+        }
+        return;
+    }
+    if (prop === "url") {
+        const lit = parseTomlStringLiteral(trimmedRhs);
+        if (lit && lit.rest.trim() === "")
+            server.url = lit.value;
+        return;
+    }
+    if (prop === "default_tools_approval_mode") {
+        const lit = parseTomlStringLiteral(trimmedRhs);
+        if (lit && lit.rest.trim() === "")
+            server.approvalMode = lit.value;
+    }
+}
+/** Enabled Codex `mcp_servers` definitions across standard, dotted, and inline TOML tables. */
+function parseCodexMcpTables(toml) {
+    const tables = new Map();
+    let scope = [];
+    for (const stmt of splitTomlStatements(toml)) {
+        if (stmt.startsWith("[[") && stmt.endsWith("]]")) {
+            scope = null;
+            continue;
+        }
+        if (stmt.startsWith("[") && stmt.endsWith("]")) {
+            const headerBody = stmt.slice(1, -1);
+            const directName = parseCodexMcpHeader(headerBody);
+            if (directName)
+                getOrCreateMcpTable(tables, directName);
+            const parsedHeader = parseTomlDottedKey(headerBody);
+            scope = parsedHeader && parsedHeader.rest.trim() === "" ? parsedHeader.keys : null;
             continue;
         }
-        const url = parseTomlStringAssign(clean, "url");
-        if (url !== null) {
-            current.url = url;
+        if (scope === null)
             continue;
+        if (scope.length === 2 && scope[0] === "mcp_servers" && scope[1]) {
+            const url = parseTomlStringAssign(stmt, "url");
+            if (url !== null) {
+                getOrCreateMcpTable(tables, scope[1]).url = url;
+                continue;
+            }
+            const approval = parseTomlStringAssign(stmt, "default_tools_approval_mode");
+            if (approval !== null) {
+                getOrCreateMcpTable(tables, scope[1]).approvalMode = approval;
+                continue;
+            }
         }
-        const approval = parseTomlStringAssign(clean, "default_tools_approval_mode");
-        if (approval !== null)
-            current.approvalMode = approval;
+        const lhs = parseTomlDottedKey(stmt);
+        if (!lhs)
+            continue;
+        const eq = lhs.rest.trimStart();
+        if (!eq.startsWith("="))
+            continue;
+        applyMcpAssignment(tables, [...scope, ...lhs.keys], eq.slice(1));
     }
-    return tables.filter((table) => table.enabled);
+    return [...tables.values()].filter((table) => table.enabled);
 }
 /** Codex `[mcp_servers.<name>]` tables and their `url` keys. */
 function codexMcpServers(toml) {
@@ -303,17 +517,7 @@ export function listAntigravityGlobalMcpServers() {
     return mcpEntriesFromMap(globalPath, readJsonObjectAt(globalPath)?.["mcpServers"]);
 }
 function isSafePluginDirName(name) {
-    if (!name || name === "." || name === "..")
-        return false;
-    for (const ch of name) {
-        const code = ch.codePointAt(0) ?? 0;
-        if (code < 0x20 || (code >= 0x7f && code <= 0x9f) || code === 0x2028 || code === 0x2029) {
-            return false;
-        }
-        if (ch === '"' || ch === "'" || ch === "`" || ch === "\\")
-            return false;
-    }
-    return true;
+    return name.length > 0 && /^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(name);
 }
 /** Active MCP server entries across symlink-checked, enabled `.agents/plugins/<name>/mcp_config.json` files. */
 function antigravityPluginMcpServers(cwd) {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 34e9c190c..34977cde3 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -648,3 +648,5 @@
 {"schema":3,"ts":1795982205567,"firstTs":1795982205567,"updates":1,"kind":"deferral","key":"1123-extract-mcp-servers-jsdoc-host-wording","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-update","subagent":"bkit-plan-update","model":"gemini-4-carbon"},"references":["1123-align-mcp-tool","#1123","#1041",".bkit/core/engine/install/cloud-env.ts","docs/plans/202611/1123-align-mcp-tool-plan.md § Out of Scope","Updating the internal JSDoc on `extractMcpServers` in `.bkit/core/engine/install/cloud-env.ts`"],"type":"issue","category":"docs","severity":"LOW","reason":"scope-declared","summary":"Internal JSDoc on extractMcpServers in .bkit/core/engine/install/cloud-env.ts still says 'pre-approved on every host'","description":"extractMcpServers in .bkit/core/engine/install/cloud-env.ts:498-500 carries an internal JSDoc comment saying every listed server is pre-approved on every host, whereas Codex reads default_tools_approval_mode in .codex/config.toml (checked against extractMcpServers by codexUnapprovedMcpServers) and Antigravity uses UI Permission Grants. Internal source comments do not ship to consumer agent-read docs.","remediation":"Update the JSDoc comment in .bkit/core/engine/install/cloud-env.ts when touching cloud-env.ts under #1041.","status":"OPEN"}
 {"schema":3,"ts":1796001663089,"firstTs":1796001663089,"updates":1,"kind":"deferral","key":"1123-align-mcp-tool-challenge-low-bkit-core-engine-checks-tips-detect-ts-146","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1123-align-mcp-tool"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty `\"url\": \"\"` in an Antigravity MCP entry shadows a valid `\"serverUrl\"` fallback in `mcpEntriesFromMap`, letting unlocked remote URLs bypass `mcp-scope`","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/detect.ts:146: Empty `\"url\": \"\"` in an Antigravity MCP entry shadows a valid `\"serverUrl\"` fallback in `mcpEntriesFromMap`, letting unlocked remote URLs bypass `mcp-scope`. Done when: `mcpEntriesFromMap` in `.bkit/core/engine/checks/tips/detect.ts` treats empty or whitespace-only `url` and `serverUrl` strings as absent (`null`), falling back to a non-empty `serverUrl` when `url` is blank so `unlockedMcpServers` still flags unlocked `serverUrl` entries (per `.bkit/providers.md` § MCP project scope and plan Edge Cases).","source":".bkit/core/engine/checks/tips/detect.ts:146","status":"OPEN"}
 {"schema":3,"ts":1796001663090,"firstTs":1796001663090,"updates":1,"kind":"deferral","key":"1123-align-mcp-tool-challenge-low-bkit-core-engine-checks-tips-catalogue-ts-149","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1123-align-mcp-tool"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`codexApprovalTipText` emits unquoted `[mcp_servers.<name>]` table headers for non-bare Codex server names containing dots or spaces, generating invalid TOML guidance","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/catalogue.ts:149: `codexApprovalTipText` emits unquoted `[mcp_servers.<name>]` table headers for non-bare Codex server names containing dots or spaces, generating invalid TOML guidance. Done when: `codexApprovalTipText` in `.bkit/core/engine/checks/tips/catalogue.ts` leaves bare TOML keys (`/^[A-Za-z0-9_-]+$/`) unquoted as `[mcp_servers.<name>]` and quotes any other server key with TOML double-quoting (`JSON.stringify(name)` so `my.server` renders as `[mcp_servers.\"my.server\"]`, matching `.bkit/providers.md` § MCP servers and `parseCodexMcpHeader`).","source":".bkit/core/engine/checks/tips/catalogue.ts:149","status":"OPEN"}
+{"schema":3,"ts":1796009714222,"firstTs":1796009714222,"updates":1,"kind":"deferral","key":"1123-align-mcp-tool-challenge-low-bkit-core-engine-checks-tips-detect-ts-89","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1123-align-mcp-tool"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`unescapeTomlBasic` ignores TOML `\\uXXXX` and `\\UXXXXXXXX` Unicode escape sequences in `.codex/config.toml` basic strings, causing `unlockedMcpServers` to miss escaped remote URLs and `codexUnapprovedMcpServers` to false-flag escaped `\"approve\"` values","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/detect.ts:89: `unescapeTomlBasic` ignores TOML `\\uXXXX` and `\\UXXXXXXXX` Unicode escape sequences in `.codex/config.toml` basic strings, causing `unlockedMcpServers` to miss escaped remote URLs and `codexUnapprovedMcpServers` to false-flag escaped `\"approve\"` values. Done when: `unescapeTomlBasic` in `.bkit/core/engine/checks/tips/detect.ts` decodes valid TOML 1.0 `\\uXXXX` and `\\UXXXXXXXX` Unicode scalar escape sequences (rejecting invalid surrogate code points) alongside `\\b`, `\\t`, `\\n`, `\\f`, `\\r`, `\\\"`, and `\\\\`, so quoted `[mcp_servers.\"...\"]` keys, `url`, and `default_tools_approval_mode` match Codex's TOML parser (per `.bkit/providers.md` § MCP servers and § MCP project scope).","source":".bkit/core/engine/checks/tips/detect.ts:89","status":"OPEN"}
+{"schema":3,"ts":1796009714225,"firstTs":1796009714225,"updates":1,"kind":"deferral","key":"1123-align-mcp-tool-challenge-low-bkit-core-engine-checks-tips-detect-ts-291","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1123-align-mcp-tool"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Empty or whitespace-only `\"url\"` in JSON MCP configs masks legacy `\"serverUrl\"`, silently bypassing `unlockedMcpServers` (`mcp-scope`)","description":"LOW build challenge finding at .bkit/core/engine/checks/tips/detect.ts:291: Empty or whitespace-only `\"url\"` in JSON MCP configs masks legacy `\"serverUrl\"`, silently bypassing `unlockedMcpServers` (`mcp-scope`). Done when: `mcpEntriesFromMap` in `.bkit/core/engine/checks/tips/detect.ts` treats empty or whitespace-only `\"url\"` and `\"serverUrl\"` strings as absent (`null`) and falls back to a non-empty `\"serverUrl\"` string when `\"url\"` is blank, so account-wide Antigravity plugin `serverUrl` endpoints cannot evade `unlockedMcpServers` (`mcp-scope`) (per `.bkit/providers.md` § MCP project scope and `docs/security.md` § Input validation)","source":".bkit/core/engine/checks/tips/detect.ts:291","status":"OPEN"}
