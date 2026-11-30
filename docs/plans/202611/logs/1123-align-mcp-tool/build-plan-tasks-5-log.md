Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 9: Unreadable or symlink-looped MCP configs and `.agents/plugins/` directories throw uncaught `EACCES`/`ELOOP`/`EISDIR` in `detect.ts`, aborting `bkit tips`, `bkit check`, `bkit install` and `bkit upgrade` — routed MCP file, directory and stat/lstat reads through fail-open helpers in shared/json.ts (.bkit/core/engine/shared/json.ts, .bkit/core/engine/checks/tips/detect.ts)
DONE — TASK 10: TOML multi-line and triple-quoted strings in `.codex/config.toml` corrupt `parseCodexMcpTables`, fabricating servers from `developer_instructions` and dropping `default_tools_approval_mode`, `url` and `enabled = false` after `[ ... ]` lines — tracked open TOML `"""` and `'''` multi-line strings in `parseCodexMcpTables` and decoded single-line triple-quoted string values in `parseTomlStringAssign` (.bkit/core/engine/checks/tips/detect.ts)
DONE — TASK 11: Unsanitized Antigravity plugin directory names and quoted Codex server keys inject Markdown, quote breakouts, and ANSI control escapes into `.bkit/advisories.md` and `## bkit Tips` prompts — rejected unsafe `.agents/plugins/<name>` directory names in `detect.ts` and sanitized/TOML-quoted interpolated `ask` tokens in `catalogue.ts` (.bkit/core/engine/checks/tips/detect.ts, .bkit/core/engine/checks/tips/catalogue.ts)
DONE — TASK 12: Repo-local MCP config probes follow committed symlinks outside `cwd` for `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, and `.codex/config.toml` — verified every relative path segment under `cwd` via `fs.lstatSync` while keeping `listAntigravityGlobalMcpServers` on `readJsonObjectAt` (.bkit/core/engine/checks/tips/detect.ts)
