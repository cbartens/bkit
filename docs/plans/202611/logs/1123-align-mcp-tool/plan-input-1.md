## Session Prompt — this run's, newer than everything below

/bkit-plan #1123 publish=false

Context for planning:
- Baseline & publish policy (active decision `1077-cut-plan-from-local-dev-without-pushing` in `docs/decisions.jsonl`): Cut the plan worktree from committed local `dev` (`883b307cb`, clean main checkout — do NOT push `dev`). Local `dev` carries all 6 landed Antigravity parity commits (including `providers.md` Antigravity MCP section and `antigravity.ts`/`doctor.ts` updates).
- Reconcile cleanly with open issue 1045 (which is `OPEN`, `next:build`) and its latest comment: Antigravity 2.0 loads MCP servers from `~/.gemini/config/mcp_config.json` (global, managed via `agy mcp add`) and `.agents/plugins/<plugin_name>/mcp_config.json` (plugin-scoped) — NOT `.agents/mcp_config.json`. Keep clear, non-overlapping or cleanly reconciled boundaries with issue 1045.
- Respect `docs/decisions.jsonl` key `489-own-only-what-a-workflow-runs-four-file-groups`: template files stay consumer-owned (`bkit install` advises and documents rather than silently overwriting consumer MCP configs).
- Cover all four primary hosts (Claude Code, Codex, Antigravity, OpenCode): Serena templates & `.bkit/core/.bkit/templates.md`, engine MCP detection / tips (`detect.ts` / `catalogue.ts`), audit of remaining bkit tool templates (graphify, launchd, secrets, slop, vale, oxlint, context-fetch) for 4-host parity, and this repo's own host configs (note: `agy mcp add serena` was already run globally for this machine; inspect `.mcp.json`, `.codex/config.toml`, `.opencode/opencode.json`, etc.).

## Issue description — oldest

### Problem

bkit's tool templates, setup guidance, and own repo configuration currently diverge across the four primary hosts (Claude Code, Codex, Antigravity, and OpenCode):

1. **Template snippets cover Claude only:** `.bkit/templates/scripts/serena/` ships only `bkit-serena.mcp.json` (Claude `.mcp.json` format), with no ready-to-use snippets or verification steps for Codex (`.codex/config.toml`), OpenCode (`.opencode/opencode.json`), or Antigravity (`~/.gemini/config/mcp_config.json` via `agy mcp add` or `.agents/plugins/<name>/mcp_config.json`).
2. **Antigravity MCP path discrepancy:** [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) assumes Antigravity reads `.agents/mcp_config.json`, whereas Antigravity 2.0's built-in customization specification (`agy-customizations/docs/mcp_servers.md` and `docs/plugins.md`) loads MCP servers strictly from `~/.gemini/config/mcp_config.json` (global, managed by `agy mcp add`) and `.agents/plugins/<plugin_name>/mcp_config.json` (plugin-scoped).
3. **Repo & consumer host-config disparity:** In this repository, Claude (`.mcp.json`), Cursor (`.cursor/mcp.json`), Codex (`.codex/config.toml`), and OpenCode (`.opencode/opencode.json`) all wire `serena` and `github`, while Antigravity had neither configured (and Codex lacks `default_tools_approval_mode`). Consumers installing multiple hosts silently miss Serena and other tool MCPs on non-Claude hosts.

### Outcome

Close the tools/templates and MCP configuration disparity across Claude Code, Codex, Antigravity, and OpenCode so every supported host has verified, accurate template snippets, detection/advisory checks, and repo-level configuration for Serena, GitHub/tracker MCPs, and other host-wired bkit templates.

### Success Criteria

- `.bkit/templates/scripts/serena/` and `.bkit/core/.bkit/templates.md` cover all four hosts (Claude, Codex, Antigravity, OpenCode) with verified, PATH-independent MCP configuration snippets and approval guidance.
- Engine MCP detection (`listMcpServers` / `missingMcpHosts` / `serena` / `mcp-scope` tips in `.bkit/core/engine/checks/tips/`) checks Antigravity's verified MCP config locations (`~/.gemini/config/mcp_config.json` and `.agents/plugins/<name>/mcp_config.json`) alongside Claude, Cursor, Codex, and OpenCode — reconciling with [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045).
- Audit all remaining bkit tool templates (graphify, launchd, secrets, slop, vale, oxlint, context-fetch) for Claude / Codex / Antigravity / OpenCode parity and close any host-specific template or wiring gaps found.
- This repository's own host configs (`.mcp.json`, `.codex/config.toml`, `.opencode/opencode.json`, and Antigravity MCP config) have Serena and required tool MCPs configured consistently with zero `bkit check` drift.

### Constraints and Non-Goals

- Keep template files consumer-owned per `docs/decisions.jsonl` key `489-own-only-what-a-workflow-runs-four-file-groups` (`bkit install` advises and documents rather than silently overwriting consumer MCP configs).
- Coordinate cleanly with [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) (which verifies Antigravity `mcp_config.json` header env-var interpolation) and [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) to avoid duplicate work.

### References

- Parent feature: [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045)
- [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120)
- [#752 — Area: Agent hosts and model providers](https://github.com/cbartens/bkit/issues/752)
- `.bkit/core/.bkit/templates.md` § Serena — symbol lookup
- `.bkit/core/.bkit/providers.md` § MCP servers — one source, three encodings
- `.bkit/core/engine/checks/tips/detect.ts` and `.bkit/core/engine/checks/tips/catalogue.ts`
- `docs/decisions.jsonl` key `489-own-only-what-a-workflow-runs-four-file-groups`

###### bkit:blocked-by start
- #1120
###### bkit:blocked-by end
