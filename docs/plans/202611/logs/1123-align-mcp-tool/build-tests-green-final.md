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
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments" | red | passed |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts reports only installed hosts that lack the server" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve"" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it" | red | passed |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh" | red | passed |
| 3 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/context-templates.test.ts` "bkit-serena.md provision block fails cleanly with an unavailable message when uv is absent" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/context-templates.test.ts` "bkit-tavily.md fallback names every host family's web tools" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/context-templates.test.ts` "live .agents/context.md serena and tavily blocks stay synced with the updated templates" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers" | red | passed |
| 4 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command" | red | passed |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena" | red | passed |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity" | red | passed |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena" | red | passed |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena resolve prompts only for .serena/project.yml when every installed host already configures serena" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval resolve names the unapproved Codex servers" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "launchd tip fires on claude-only and codex-only macOS installs" | red | passed |
| 9 | `.bkit/core/engine/checks/tips/detect.test.ts` "fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml" | red | passed |
| 9 | `.bkit/core/engine/checks/tips/detect.test.ts` "fails open when .agents/plugins or a plugin directory is unreadable" | red | passed |
| 10 | `.bkit/core/engine/checks/tips/detect.test.ts` "tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers" | red | passed |
| 10 | `.bkit/core/engine/checks/tips/detect.test.ts` "parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml" | red | passed |
| 11 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes" | red | passed |
| 11 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes" | red | passed |
| 12 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd" | red | passed |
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

