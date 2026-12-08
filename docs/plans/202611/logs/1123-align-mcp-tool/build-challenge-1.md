Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.
Coverage: partial diff coverage (`tmp/bkit-diff-1123-align-mcp-tool.md` hit the 10k-line guard due to `.agents/skills/`; full `#1123` diff outside `.agents/skills/` inspected via `git diff 5a637ff833c66a39feca7a71d8ccf6c164f3130f..HEAD -- . ':!.agents/skills/'`).

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Unconditional `chmodSync(..., 0o000)` assertions in `detect.test.ts` fail under `uid === 0` (`CAP_DAC_OVERRIDE` in root/cloud containers), while `isSafePluginDirName` accepts whitespace, Markdown links, HTML tags, dotfiles, and Unicode bidi overrides in `.agents/plugins/<name>`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:316`
  - **DONE WHEN:** `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts` enforces a strict slug allowlist (`/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/` — preserving standard plugin directory names and legacy negative numeric Marketplace IDs like `-1870732469773246571` while rejecting `.`, `..`, dotfiles, whitespace, Markdown/HTML syntax, quotes, backticks, backslashes, control characters, and Unicode bidi overrides per `docs/security.md` § Input validation and § Untrusted Content & Prompt Injection), and Task 9's two tests in `.bkit/core/engine/checks/tips/detect.test.ts` guard only their `chmodSync(..., 0o000)` blocks behind a top-level `process.getuid?.() === 0` helper (outside `it(...)` so `oxlint` `vitest/no-conditional-in-test` and `vitest/no-conditional-expect` pass, keeping `ELOOP`, `EISDIR`, and unsafe plugin-dir assertions unguarded so they execute under both root and non-root environments, matching `docs/testing.md` and `run-facts.test.ts:856`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml` fails on `listMcpServers(cwd)` and `unlockedMcpServers(cwd)` returning a crafted `.agents/plugins/demo [click](mailto:a@b) **override**/mcp_config.json` entry (red pre-fix on non-root macOS because `isSafePluginDirName` allows whitespace and Markdown syntax) while guarding `chmodSync(..., 0o000)` assertions via a top-level `process.getuid?.() === 0` helper and keeping `ELOOP` and `EISDIR` unguarded
    - `.bkit/core/engine/checks/tips/detect.test.ts` `fails open when .agents/plugins or a plugin directory is unreadable` fails on `listMcpServers(cwd)` returning entries from `.agents/plugins/.hidden/mcp_config.json` and `.agents/plugins/evil \u202eok/mcp_config.json` (red pre-fix on non-root macOS because `isSafePluginDirName` allows dotfiles, spaces, and Unicode bidi overrides) while guarding `chmodSync(..., 0o000)` assertions via the top-level `process.getuid?.() === 0` helper

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `parseCodexMcpTables` drops multi-line triple-quoted `url` / `default_tools_approval_mode` assignments and aborts `[mcp_servers.<name>]` parsing on nested `[...]` lines inside multi-line arrays
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:253`
  - **DONE WHEN:** `parseCodexMcpTables` in `.bkit/core/engine/checks/tips/detect.ts` accumulates and decodes multi-line `"""..."""` and `'''...'''` string assignments for `url` and `default_tools_approval_mode` (trimming the single immediate leading newline after the opening delimiter per TOML 1.0) and tracks unquoted array bracket depth (`[` / `]`) so nested `[...]` lines inside an open multi-line array never close the active `[mcp_servers.<name>]` table or drop subsequent `url`, `enabled = false`, and `default_tools_approval_mode` keys (consistent with `.bkit/providers.md` § MCP servers and § MCP project scope).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml` fails on `listMcpServers(cwd)` and `unlockedMcpServers(cwd)` dropping `url = """\nhttps://mcp.sentry.dev/mcp"""` to `null` and `codexUnapprovedMcpServers(cwd)` falsely flagging servers with `default_tools_approval_mode = '''\napprove'''`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table` fails on `parseCodexMcpTables` treating a nested `["a", "b"]` line inside a multi-line array as a table header and dropping the following `url` and `default_tools_approval_mode = "approve"` keys

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `stripUnsafeTipChars` passes Unicode bidirectional override and isolate characters from quoted Codex server names into unfenced `codex-mcp-approval` `.bkit/advisories.md` and `## bkit Tips` prompts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:153`
  - **DONE WHEN:** `stripUnsafeTipChars` in `.bkit/core/engine/checks/tips/catalogue.ts` strips Unicode bidirectional formatting characters (`U+061C`, `U+200E`–`U+200F`, `U+202A`–`U+202E`, `U+2066`–`U+2069`) alongside ANSI escapes, C0/C1 controls, U+2028/U+2029, backticks, and quotes, so `codex-mcp-approval` and `mcp-scope` cannot emit Trojan Source bidi overrides into `.bkit/advisories.md` or `## bkit Tips` (per `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names` fails on `tip("codex-mcp-approval").resolve!(cwd).ask` preserving raw `\u202e` and `\u2066` characters from `[mcp_servers.'foo\u202ebar\u2066']`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `unescapeTomlBasic` ignores TOML `\uXXXX` and `\UXXXXXXXX` Unicode escape sequences in `.codex/config.toml` basic strings, causing `unlockedMcpServers` to miss escaped remote URLs and `codexUnapprovedMcpServers` to false-flag escaped `"approve"` values
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:89`
  - **DONE WHEN:** `unescapeTomlBasic` in `.bkit/core/engine/checks/tips/detect.ts` decodes valid TOML 1.0 `\uXXXX` and `\UXXXXXXXX` Unicode scalar escape sequences (rejecting invalid surrogate code points) alongside `\b`, `\t`, `\n`, `\f`, `\r`, `\"`, and `\\`, so quoted `[mcp_servers."..."]` keys, `url`, and `default_tools_approval_mode` match Codex's TOML parser (per `.bkit/providers.md` § MCP servers and § MCP project scope).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `decodes TOML Unicode escape sequences in Codex MCP headers and string values` fails on `listMcpServers(cwd)` leaving `https://mcp.sentry.dev/\u006dcp` unescaped and `codexUnapprovedMcpServers(cwd)` falsely flagging `default_tools_approval_mode = "\u0061pprove"`

<!-- bkit:task 4 end -->
