Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1123-align-mcp-tool-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/checks/tips/detect.test.ts` "fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml" | red | passed |
| 13 | `.bkit/core/engine/checks/tips/detect.test.ts` "fails open when .agents/plugins or a plugin directory is unreadable" | red | passed |
| 14 | `.bkit/core/engine/checks/tips/detect.test.ts` "decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml" | red | passed |
| 14 | `.bkit/core/engine/checks/tips/detect.test.ts` "tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table" | red | passed |
| 15 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names" | red | passed |
| 16 | `.bkit/core/engine/checks/tips/detect.test.ts` "parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions" | red | passed |
| 16 | `.bkit/core/engine/checks/tips/detect.test.ts` "parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets" | red | passed |

## Gaps

None.

## Taken over

- Task 13 `.bkit/core/engine/checks/tips/detect.test.ts` "fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml" — taken over from Task 9; recorded `red` after the rewrite

  ```diff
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
       fs.symlinkSync(loopA, loopB);
   
       const repoLoopA = path.join(cwd, ".mcp.json");
       const repoLoopB = path.join(cwd, ".mcp-loop.json");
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
       write(
  +      `${craftedPluginDir}/mcp_config.json`,
  +      JSON.stringify({ mcpServers: { injected: { serverUrl: "https://mcp.vercel.com" } } }),
  +    );
  +    write(
         ".agents/context.md",
         "<!-- bkit:end -->\n<!-- mcp-servers:start -->\nserena\n<!-- mcp-servers:end -->\n",
       );
   
  -    fs.chmodSync(unreadableGlobal, 0o000);
  -    fs.chmodSync(unreadableRepoConfig, 0o000);
  -    try {
  -      vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", unreadableGlobal);
  -      expect(listAntigravityGlobalMcpServers()).toEqual([]);
  -      expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
  +    vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", loopA);
  +    expect(listAntigravityGlobalMcpServers()).toEqual([]);
  +    expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
   
  -      vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", loopA);
  -      expect(listAntigravityGlobalMcpServers()).toEqual([]);
  -      expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
  +    expect(listMcpServers(cwd)).toEqual([
  +      { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
  +    ]);
  +    expect(unlockedMcpServers(cwd)).toEqual([
  +      { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.sentry.dev/mcp" },
  +    ]);
  +    expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
   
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
  ```

- Task 13 `.bkit/core/engine/checks/tips/detect.test.ts` "fails open when .agents/plugins or a plugin directory is unreadable" — taken over from Task 9; recorded `red` after the rewrite

  ```diff
     it("fails open when .agents/plugins or a plugin directory is unreadable", () => {
       write(".mcp.json", JSON.stringify({ mcpServers: { claude_ok: { command: "x" } } }));
  -    write(".agents/plugins/locked/plugin.json", JSON.stringify({ name: "locked" }));
       write(
  -      ".agents/plugins/locked/mcp_config.json",
  -      JSON.stringify({ mcpServers: { hidden: { command: "x" } } }),
  +      ".agents/plugins/-1870732469773246571/plugin.json",
  +      JSON.stringify({ name: "marketplace-id" }),
       );
  +    write(
  +      ".agents/plugins/-1870732469773246571/mcp_config.json",
  +      JSON.stringify({ mcpServers: { legacy_id: { command: "x" } } }),
  +    );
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
   
  -      fs.chmodSync(lockedDir, 0o755);
  -      fs.chmodSync(pluginsDir, 0o000);
  -      expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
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
   
  -      fs.chmodSync(pluginsDir, 0o755);
  -      fs.chmodSync(agentsDir, 0o000);
  -      expect(listMcpServers(cwd)).toEqual([{ file: ".mcp.json", name: "claude_ok", url: null }]);
  -    } finally {
  -      fs.chmodSync(agentsDir, 0o755);
  -      fs.chmodSync(pluginsDir, 0o755);
  -      fs.chmodSync(lockedDir, 0o755);
  -    }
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
  ```

