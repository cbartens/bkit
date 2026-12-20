Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Count a github MCP server from Claude, Cursor, OpenCode and Codex configs (item 3) — hasGithubMcpServer reads listMcpServers, skipping Antigravity plugin entries; gh-mcp tip and install.md row updated; tests pass (.bkit/core/engine/checks/after/auth.ts)
DONE — TASK 2: Read one named request header from every host MCP config — listMcpServerHeaders added, Codex http_headers parsed into CodexMcpTable.headers, source list shared via repoMcpSources; detect.test.ts and mcp-toolsets.test.ts pass (.bkit/core/engine/checks/tips/detect.ts)
DONE — TASK 3: Judge projects toolset across every host (item 4) and name each host config in tracker-setup-github — detectProjectsToolset reads listMcpServerHeaders, advisory names files at fault; github.test.ts and the integration cases pass (.bkit/core/engine/checks/after/github.ts)
DONE — TASK 4: Explain drift in Codex/Antigravity hook files, plugin.json and GEMINI.md (items 5,6) — JSON_DRIFT_PATHS exported, GEMINI.md added, runPreflight loops JSON_DRIFT_PATHS; added the guard, consumer-group and unmarked-GEMINI tests and the clean-install integration case named by DONE WHEN; typed the runCheckNoToken env helper as NodeJS.ProcessEnv to fix a typecheck error (.bkit/core/engine/checks/before/files.ts)
DONE — TASK 5: Rebuild dist, re-render mirror, dogfood — pnpm build and bkit:check:dist pass, upgrade re-rendered .bkit/install.md and .bkit/version, repo check exits 0 with no drift, packed tarball scratch installs show both findings and a clean --codex --antigravity install exits 0 (dist/, .bkit/install.md)
NOTE — bkit tests changed gate was still running related tests under machine load 16-31 at wrap-up (no result read); pnpm typecheck, oxlint on all changed files and every named test file passed directly.
