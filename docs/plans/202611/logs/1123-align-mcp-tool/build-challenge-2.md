Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Unquoted Antigravity plugin paths and unsanitized Unicode BiDi overrides still inject Markdown, HTML comments, multi-word prose, and visual spoofing into `.bkit/advisories.md` and `## bkit Tips`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:316`
  - **DONE WHEN:** `isSafePluginDirName` in `.bkit/core/engine/checks/tips/detect.ts` is tightened to `/^[A-Za-z0-9][A-Za-z0-9._-]*$/` (rejecting spaces, Markdown syntax, HTML comment/tag delimiters, Unicode BiDi controls, control characters, quotes, backticks, backslashes, and leading dots while keeping benign plugin names passing), `stripUnsafeTipChars` in `.bkit/core/engine/checks/tips/catalogue.ts` strips Unicode BiDi control characters (`\u061C`, `\u200E`, `\u200F`, `\u202A`–`\u202E`, `\u2066`–`\u2069`) for both `mcpScopeTipText` and `formatCodexMcpTableRef`, and `mcpScopeTipText` applies defense-in-depth path sanitization restricting interpolated paths to safe characters (`[A-Za-z0-9._/-]`, without introducing backticks that would break existing `catalogue.test.ts` assertions) so crafted `.agents/plugins/<name>` paths and Codex server keys cannot inject Markdown links/emphasis, HTML comments, multi-word prose, or BiDi visual spoofing into unfenced `.bkit/advisories.md` or `## bkit Tips` (per `docs/security.md` § Trust boundaries and § Untrusted Content & Prompt Injection)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `antigravityPluginMcpServers rejects plugin directory names with spaces, Markdown syntax, HTML comments or BiDi overrides while keeping benign names` fails on `listMcpServers(cwd)` and `unlockedMcpServers(cwd)` accepting `.agents/plugins/p [click](mailto:x) **BOLD** <!--/mcp_config.json` and `.agents/plugins/safe\u202Eplugin\u2066/mcp_config.json`
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `mcp-scope and codex-mcp-approval resolve block Markdown links, emphasis, HTML comments, multi-word prose and Unicode BiDi overrides` fails on `tip("mcp-scope").resolve!(cwd).ask` interpolating `[click](mailto:x)`, `**BOLD**`, `<!--`, and `\u202E`/`\u2066` unquoted from `.agents/plugins/<crafted>/mcp_config.json` and on `tip("codex-mcp-approval").resolve!(cwd).ask` interpolating `\u202E`/`\u2066` from `[mcp_servers.'serena\u202Eevil\u2066']`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `parseCodexMcpTables` misses valid TOML 1.0 server definitions (quoted prefixes/keys, `[mcp_servers]` inline/dotted tables, multiline `url`, Unicode escapes, and nested array brackets), bypassing `unlockedMcpServers` (`mcp-scope`) and `codexUnapprovedMcpServers`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:211`
  - **DONE WHEN:** `parseCodexMcpTables` and its TOML helpers (`unescapeTomlBasic`, `parseCodexMcpHeader`, `parseTomlStringAssign`, `scanTomlLine`) in `.bkit/core/engine/checks/tips/detect.ts` recognize quoted `mcp_servers` table prefixes (`["mcp_servers".<name>]` / `['mcp_servers'.<name>]`), quoted property keys (`"url"`, `'url'`, `"enabled"`, `'enabled'`, `"default_tools_approval_mode"`, `'default_tools_approval_mode'`), `[mcp_servers]` inline-table and dotted-key server declarations (including top-level `mcp_servers.<name>.<key>`), multi-line triple-quoted `url` and `default_tools_approval_mode` values (trimming the TOML-spec immediate newline after opening `"""` / `'''`), `\uXXXX` / `\UXXXXXXXX` Unicode escapes in basic strings, and multi-line array nesting so bracketed elements like `["nested"]` inside an array do not clear `current`, matching Codex TOML 1.0 parsing for `listMcpServers`, `unlockedMcpServers`, and `codexUnapprovedMcpServers` (per `docs/security.md` § Input validation and `.bkit/providers.md` § MCP project scope and § MCP servers)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions` fails on `unlockedMcpServers(cwd)` and `codexUnapprovedMcpServers(cwd)` missing account-wide URLs and unapproved servers declared via `["mcp_servers".qprefix]`, `[mcp_servers.qkey]` with `"url" = "..."`, and `[mcp_servers]` inline-table or dotted-key syntax
    - `.bkit/core/engine/checks/tips/detect.test.ts` `parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets` fails on `unlockedMcpServers(cwd)` returning `[]` for `url = """\nhttps://mcp.sentry.dev/mcp"""`, `url = "https://\u006dcp.sentry.dev/mcp"`, and a `url` or `default_tools_approval_mode = "approve"` following a multi-line `extra = [\n  ["nested"]\n]` array

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Empty or whitespace-only `"url"` in JSON MCP configs masks legacy `"serverUrl"`, silently bypassing `unlockedMcpServers` (`mcp-scope`)
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:291`
  - **DONE WHEN:** `mcpEntriesFromMap` in `.bkit/core/engine/checks/tips/detect.ts` treats empty or whitespace-only `"url"` and `"serverUrl"` strings as absent (`null`) and falls back to a non-empty `"serverUrl"` string when `"url"` is blank, so account-wide Antigravity plugin `serverUrl` endpoints cannot evade `unlockedMcpServers` (`mcp-scope`) (per `.bkit/providers.md` § MCP project scope and `docs/security.md` § Input validation)
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `mcpEntriesFromMap falls back to serverUrl when url is empty or whitespace so unlockedMcpServers still flags it` fails on `unlockedMcpServers(cwd)` returning `[]` when `.agents/plugins/custom/mcp_config.json` sets `"url": ""` or `"url": "   "` alongside `"serverUrl": "https://mcp.sentry.dev/mcp"`

<!-- bkit:task 3 end -->
