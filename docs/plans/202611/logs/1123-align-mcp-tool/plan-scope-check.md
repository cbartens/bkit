Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None.

## OPTIONAL

- **`codexUnapprovedMcpServers` flags all enabled Codex MCP servers rather than only `mcp-servers`-declared servers (TASK 2 / TASK 4):** Flagging every enabled `[mcp_servers.<name>]` in `.codex/config.toml` that lacks `default_tools_approval_mode = "approve"` will fire a false positive when a consumer deliberately leaves a sensitive or destructive server out of `.agents/context.md`'s `<!-- mcp-servers:start -->` block (or intentionally sets `"prompt"` / `"writes"`). Either scope `codexUnapprovedMcpServers` to servers listed in `mcp-servers` (aligning with `#1045` and Claude/Cursor/OpenCode) or record the all-servers choice and its trade-off in `Open Questions & Assumptions` / `Alternative Approaches & Recommendations`.
- **`serena` tip `resolve(cwd)` branch when only `.serena/project.yml` is missing (TASK 3):** `serena` fires when `!exists(cwd, ".serena/project.yml") || missingMcpHosts(cwd, "serena").length > 0`, but `Edge Cases`, `Derived Test Matrix`, and TASK 3 do not specify or test what `resolve(cwd)` produces when `missingMcpHosts(cwd, "serena")` is `[]` and only `.serena/project.yml` is absent. Adding that edge case prevents formatting an empty host list in `ask`.
- **`mcp-scope` tip `ask` and `steps` omit `~/.gemini/config/mcp_config.json` (TASK 4):** TASK 1 reads `~/.gemini/config/mcp_config.json` into `listMcpServers` / `unlockedMcpServers`, and `Process Sketch` explicitly states `mcp-scope` fires on unlocked URLs there, yet TASK 4's `ask` and `steps` name only `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, and `.agents/plugins/<name>/mcp_config.json`. Include `~/.gemini/config/mcp_config.json` in `ask` / `steps` (or derive the named files via `resolve(cwd)` from `unlockedMcpServers(cwd)`).
- **TASK 8 `node dist/cli.js tips` check assumes machine-global Antigravity Serena registration:** TASK 8's `DONE WHEN` asserts `node dist/cli.js tips` does not fire `serena` in this repository. Because Antigravity's Serena registration lives in user-scoped `~/.gemini/config/mcp_config.json` (`Open Questions & Assumptions` assumption 1), that check holds on machines where `agy mcp add serena` was run, but will fire on a fresh checkout or CI runner; noting that precondition avoids confusion during verification.

## OUT OF SCOPE

None.
