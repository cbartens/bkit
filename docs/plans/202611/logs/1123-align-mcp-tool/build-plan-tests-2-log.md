Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 3: Claude Serena MCP snippet shape (mcpServers.serena, --context claude-code, --project-from-cwd) from .bkit/templates/scripts/serena/bkit-serena.mcp.json:2
SOURCE — TASK 3: Serena binary lookup order ($HOME/.local/bin/serena, /usr/local/bin/serena, PATH) and stale line-4 comment from .bkit/templates/scripts/serena/bkit-serena-mcp.sh:4
SOURCE — TASK 3: Codex [mcp_servers.serena] table and --context codex --project-from-cwd args from .codex/config.toml:14
SOURCE — TASK 3: OpenCode mcp.serena { type: "local", command } shape and --context ide --project-from-cwd args from .opencode/opencode.json:198
SOURCE — TASK 3: Template header comment contract (Example / does not write this file) from .bkit/core/engine/audits/templates/templates-content.test.ts:742
SOURCE — TASK 3: Serena ignored_paths list from .bkit/templates/.serena/project.yml:127
SOURCE — TASK 3: Repo Serena ignored_paths list from .serena/project.yml:127
SOURCE — TASK 3: Graphify Agent harness ignore section from .bkit/templates/.graphifyignore:68
SOURCE — TASK 3: Repo Graphify Agent harness ignore section from .graphifyignore:68
SOURCE — TASK 3: Vale vendored-skill scope blocks ([**/.agents/skills/**/*.md], Bkit.* = NO) from .bkit/templates/.vale.ini:12
SOURCE — TASK 3: Renovate ignorePaths list from .bkit/templates/.github/renovate.json5:103
SOURCE — TASK 3: Launchd GUI apps header comment from .bkit/templates/scripts/launchd/bkit-launchd.env.example:4
SOURCE — TASK 3: ADOPTED identical entry shape from .bkit/core/engine/audits/repo/dogfood-templates.test.ts:43
WROTE — TASK 3: `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary`
WROTE — TASK 3: `.bkit/core/engine/audits/templates/templates-content.test.ts` `excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates`
WROTE — TASK 3: `.bkit/core/engine/audits/templates/templates-content.test.ts` `names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh`
WROTE — TASK 3: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies`
SOURCE — TASK 4: Provision failure stderr format (<what> unavailable: <why> and exit 1) from .agents/context.md:106
SOURCE — TASK 4: Serena provision block body from .bkit/templates/context/bkit-serena.md:15
SOURCE — TASK 4: Tavily skip fallback message ([context-fetch:tavily] skipped — BKIT_TAVILY_API_KEY unset.) from .bkit/templates/context/bkit-tavily.md:30
SOURCE — TASK 4: Live consumer context-fetch blocks below <!-- bkit:end --> from .agents/context.md:151
SOURCE — TASK 4: listMcpServers, listAntigravityGlobalMcpServers, missingMcpHosts and codexUnapprovedMcpServers signatures from .bkit/core/engine/checks/tips/detect.ts:165
SOURCE — TASK 4: BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG env override from .bkit/core/engine/checks/tips/detect.ts:159
SOURCE — TASK 4: Live Codex [mcp_servers.serena] and [mcp_servers.github] tables from .codex/config.toml:14
SOURCE — TASK 4: Live OpenCode mcp.github and mcp.serena entries from .opencode/opencode.json:189
SOURCE — TASK 4: Live Claude .mcp.json github X-MCP-Toolsets and serena entries from .mcp.json:2
WROTE — TASK 4: `.bkit/core/engine/audits/templates/context-templates.test.ts` `bkit-serena.md provision block fails cleanly with an unavailable message when uv is absent`
WROTE — TASK 4: `.bkit/core/engine/audits/templates/context-templates.test.ts` `bkit-tavily.md fallback names every host family's web tools`
WROTE — TASK 4: `.bkit/core/engine/audits/templates/context-templates.test.ts` `live .agents/context.md serena and tavily blocks stay synced with the updated templates`
WROTE — TASK 4: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers`
WROTE — TASK 4: `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command`
