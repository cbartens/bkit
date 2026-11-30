Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 13: Unconditional `chmodSync(..., 0o000)` assertions in `detect.test.ts` fail under `uid === 0` (`CAP_DAC_OVERRIDE` in root/cloud containers), while `isSafePluginDirName` accepts whitespace, Markdown links, HTML tags, dotfiles, and Unicode bidi overrides in `.agents/plugins/<name>` — enforced `/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/` slug allowlist in `isSafePluginDirName` (.bkit/core/engine/checks/tips/detect.ts)
DONE — TASK 14: `parseCodexMcpTables` drops multi-line triple-quoted `url` / `default_tools_approval_mode` assignments and aborts `[mcp_servers.<name>]` parsing on nested `[...]` lines inside multi-line arrays — decoded multi-line `"""..."""` and `'''...'''` values with leading-newline trim and tracked open `[` / `]` array depth (.bkit/core/engine/checks/tips/detect.ts)
DONE — TASK 15: `stripUnsafeTipChars` passes Unicode bidirectional override and isolate characters from quoted Codex server names into unfenced `codex-mcp-approval` `.bkit/advisories.md` and `## bkit Tips` prompts — stripped Unicode BiDi overrides/isolates in `stripUnsafeTipChars` and Markdown/HTML/whitespace metacharacters in `mcpScopeTipText` (.bkit/core/engine/checks/tips/catalogue.ts)
DONE — TASK 16: `parseCodexMcpTables` misses valid TOML 1.0 server definitions (quoted prefixes/keys, `[mcp_servers]` inline/dotted tables, multiline `url`, Unicode escapes, and nested array brackets), bypassing `unlockedMcpServers` (`mcp-scope`) and `codexUnapprovedMcpServers` — implemented TOML 1.0 dotted-key, inline-table, quoted-header/key, multiline string, Unicode escape, and nested-array parsing in `parseCodexMcpTables` (.bkit/core/engine/checks/tips/detect.ts)
