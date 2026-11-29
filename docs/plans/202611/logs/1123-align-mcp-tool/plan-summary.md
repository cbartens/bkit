Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 4 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/plan-v1-draft.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/related-deferrals.md`, `docs/plans/202611/logs/1123-align-mcp-tool/related-failures.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-related-issues.md` |
| plan-review | CONCERNS | 15 | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/plan-review-1.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-review-2.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/plan-v2-reviewed.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202611/logs/1123-align-mcp-tool/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/plan-v1-draft.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/related-deferrals.md`, `docs/plans/202611/logs/1123-align-mcp-tool/related-failures.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/plan-review-1.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-review-2.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202611/logs/1123-align-mcp-tool/plan-v2-reviewed.md`, `docs/plans/202611/logs/1123-align-mcp-tool/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Close the tools/templates and MCP configuration disparity across Claude Code, Codex, Antigravity, and OpenCode so every supported host has verified, accurate template snippets, detection/advisory checks, and repo-level configuration for Serena, GitHub/tracker MCPs, and other host-wired bkit templates.

### Success Criteria

- `.bkit/templates/scripts/serena/` and `.bkit/core/.bkit/templates.md` cover all four hosts (Claude, Codex, Antigravity, OpenCode) with verified, PATH-independent MCP configuration snippets and approval guidance.
- Engine MCP detection (`listMcpServers` / `missingMcpHosts` / `serena` / `mcp-scope` tips in `.bkit/core/engine/checks/tips/`) checks Antigravity's verified MCP config locations (`~/.gemini/config/mcp_config.json` and `.agents/plugins/<name>/mcp_config.json`) alongside Claude, Cursor, Codex, and OpenCode — reconciling with [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045).
- Audit all remaining bkit tool templates (graphify, launchd, secrets, slop, vale, oxlint, context-fetch) for Claude / Codex / Antigravity / OpenCode parity and close any host-specific template or wiring gaps found.
- This repository's own host configs (`.mcp.json`, `.codex/config.toml`, `.opencode/opencode.json`, and Antigravity MCP config) have Serena and required tool MCPs configured consistently with zero `bkit check` drift.

### Process Sketch

- **WHEN** a developer installs multiple hosts (for example Claude, Codex, Antigravity and OpenCode) and wires Serena only in `.mcp.json` **→ THEN** `bkit tips` still fires `serena` and its `ask` names only the installed hosts still missing `serena`, pointing each at its host snippet under `scripts/serena/` (or prompting only to copy `.serena/project.yml` when every installed host already configures `serena`).
- **WHEN** the developer wires `serena` in `.codex/config.toml`, `.opencode/opencode.json`, and either `~/.gemini/config/mcp_config.json` or an enabled `.agents/plugins/<name>/mcp_config.json` **→ THEN** `missingMcpHosts(cwd, "serena")` returns `[]` and the `serena` tip goes quiet.
- **WHEN** `.codex/config.toml` declares an enabled `[mcp_servers.<name>]` table listed in `.agents/context.md`'s `mcp-servers` block without `default_tools_approval_mode = "approve"` on a Codex install **→ THEN** `bkit tips` fires `codex-mcp-approval` naming the unapproved listed servers (ignoring unlisted servers), and goes quiet once every listed enabled server sets `default_tools_approval_mode = "approve"`.
- **WHEN** any repo-local host MCP config (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` or an enabled `.agents/plugins/<name>/mcp_config.json`) declares an account-wide Sentry, Supabase or Vercel MCP URL **→ THEN** `unlockedMcpServers` flags it and the `mcp-scope` tip fires, resolving `ask` to the exact repo-local file(s) while leaving machine-wide `~/.gemini/config/mcp_config.json` entries untouched.
- **IF** an MCP entry is disabled (`disabled: true` in Antigravity JSON or `enabled: false` in OpenCode / Codex), or an Antigravity workspace plugin lacks `plugin.json`, declares `"disabled": true` in `plugin.json` (or `"enabled": false`) or traverses a symlink **→ THEN** `listMcpServers` and `listAntigravityGlobalMcpServers` ignore that entry instead of counting it as active or following the link outside the checkout.
- **IF** `uv` is absent when the cloud `context-fetch:provision serena` block runs **→ THEN** the block prints `serena unavailable: uv not installed` to stderr and exits 1 so cloud setup records it in `.bkit/.unavailable` without aborting the session.

### Concrete Example

**Setup:** A developer on macOS maintains a multi-host repository with Claude, Codex, Antigravity and OpenCode installed (`detectInstalledHostModules` returns `claude`, `codex`, `antigravity`, `opencode`). `.serena/project.yml` and `.mcp.json` already configure `serena`, `.agents/context.md` lists `github` and `serena` in its `mcp-servers` block, `.codex/config.toml` configures `[mcp_servers.github]` without `default_tools_approval_mode`, and neither `.codex/config.toml`, `.opencode/opencode.json` nor Antigravity (`~/.gemini/config/mcp_config.json` or `.agents/plugins/*/mcp_config.json`) configures `serena`.

**Steps:**

1. User runs `pnpm bkit tips` → System fires `serena` (its resolved `ask` names Codex, Antigravity and OpenCode with their `scripts/serena/bkit-serena.*` snippets and `agy mcp add` command, omitting Claude because `.mcp.json` already has `serena`) and fires `codex-mcp-approval` (its resolved `ask` names `github` in `.codex/config.toml`).
2. User copies `.bkit/templates/scripts/serena/` to `scripts/serena/`, merges `scripts/serena/bkit-serena.codex.toml` (which includes `default_tools_approval_mode = "approve"`) and `default_tools_approval_mode = "approve"` on `[mcp_servers.github]` into `.codex/config.toml`, merges `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json`, and registers `serena` in `~/.gemini/config/mcp_config.json` via `agy mcp add` → System sees `serena` on every installed host and `default_tools_approval_mode = "approve"` on every `mcp-servers`-listed Codex MCP server.
3. User runs `pnpm bkit tips` and `pnpm bkit check` → System suppresses both `serena` and `codex-mcp-approval`, and reports `0 write(s) would occur`.

**Outcome:** Every installed host launches Serena through a `PATH`-independent command that works from both login shells and macOS Dock-launched GUI apps, Codex runs listed MCP tools unattended without approval stalls, and `.serena/project.yml`, `.graphifyignore`, `.vale.ini` and `.github/renovate.json5` skip `.codex/` and `.agents/plugins/` harness trees across all hosts.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Developer's real `~/.gemini/config/mcp_config.json` has `serena` or an account-wide remote MCP URL while Vitest runs or while checking a non-Antigravity repo | `vitest.setup.ts` points `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` at an empty per-worker temp path (`""` disables global reads, unset falls back to `~/.gemini/config/mcp_config.json`), and `listMcpServers` / `hasMcpServer` / `unlockedMcpServers` read repo-local files only while `missingMcpHosts` consults `listAntigravityGlobalMcpServers` only when Antigravity is installed |
| Antigravity MCP entry uses `"serverUrl"` instead of `"url"`, or sets `"disabled": true` | `listMcpServers` and `listAntigravityGlobalMcpServers` read `"url"` first and fall back to `"serverUrl"` for remote URLs, and skip entries with `"disabled": true` |
| OpenCode `mcp.<name>` sets `"enabled": false`, or Codex `[mcp_servers.<name>]` sets `enabled = false` (including after `url` or `default_tools_approval_mode` or with a trailing `#` comment) | `listMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers` buffer each Codex table and skip disabled entries so a disabled server neither satisfies `serena` nor triggers `codex-mcp-approval` |
| Antigravity workspace plugin `.agents/plugins/<name>/` lacks `plugin.json`, sets `"disabled": true` (or `"enabled": false`) in `plugin.json`, or `.agents`, `.agents/plugins`, `<name>`, `plugin.json` or `mcp_config.json` is a symlink | `listMcpServers` checks `fs.lstatSync` on each segment, requires a valid `plugin.json`, and skips symlinked or disabled plugins without reading outside `cwd` |
| `.codex/config.toml` contains per-tool `[mcp_servers.serena.tools.find_symbol]` subtables, single-quoted strings (`'approve'`, `[mcp_servers.'my-server']`) or trailing `#` comments | `codexMcpServers` and `codexUnapprovedMcpServers` match only direct `[mcp_servers.<name>]` headers (bare, double-quoted or single-quoted), strip unquoted `#` comments, and ignore `.tools.` subtables |
| `.codex/config.toml` configures an enabled MCP server not listed in `.agents/context.md`'s `mcp-servers` block (for example a prompt-gated `stripe` server) | `codexUnapprovedMcpServers(cwd)` intersects with `extractMcpServers(cwd)` so unlisted servers keep Codex's default prompt behavior without firing `codex-mcp-approval` |
| No host module is installed yet (`detectInstalledHostModules(cwd)` is empty) | `missingMcpHosts(cwd, "serena")` returns `[]` when `hasMcpServer(cwd, "serena")` is already `true` in a repo-local MCP file, else `["claude"]` so the `serena` tip still fires on a bare checkout |
| Every installed host already declares `serena` (for example in `~/.gemini/config/mcp_config.json` via `agy mcp add`), while `.serena/project.yml` is still absent | `serena` tip fires and `resolve(cwd)` returns a copy-only `ask` for `.bkit/templates/.serena/project.yml` → `.serena/project.yml` instead of printing an empty missing-host list |
| GUI app launched from macOS Dock has no `~/.local/bin` on `PATH`, or cloud image installs `serena` in `/usr/local/bin/serena` | Every host's Serena snippet checks `$HOME/.local/bin/serena`, `/usr/local/bin/serena`, and `command -v serena` in order via `/bin/bash -c` (or `bkit-serena-mcp.sh` for Claude), succeeding in both environments |
| Cloud environment runs `context-fetch:provision serena` on an image without `uv` | The provision block checks `command -v uv` inside the `serena` guard, prints `serena unavailable: uv not installed` to stderr, and exits 1 so `.bkit/.unavailable` records the gap |
| Mac developer installs only Claude (`--claude`) or Codex (`--codex`) and opens the desktop app from the Dock | `launchd` tip fires on `darwin` whenever `hosts(cwd).size > 0` and `scripts/launchd` is absent, not only for Cursor, OpenCode or Antigravity |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Prose-linter exemption for vendored Antigravity plugin skills:** Should the prose-linter configuration skip third-party skill files bundled inside Antigravity workspace plugins, matching how it already skips vendored skills for the other hosts? → The owner confirms whether to add this targeted prose-linter rule exemption (`[.vale.ini]`, `[**/.agents/plugins/**/skills/**/*.md]`).
  - A) Exempt vendored skill markdown inside Antigravity plugin skill folders from the prose style rules — keeps third-party Antigravity plugin skills from failing prose checks while continuing to lint agent prompt files, and updates the prose-linter config template and repo copy (`[**/.agents/plugins/**/skills/**/*.md]` in `.bkit/templates/.vale.ini` and `.vale.ini`)
  - B) Leave the prose-linter configuration unchanged — touches no gate configuration file, but consumer repositories that vendor third-party Antigravity plugin skills will fail prose checks unless they add the exemption by hand
  - Recommended: A) Exempt vendored skill markdown inside Antigravity plugin skill folders — the prose template already exempts the matching skill folders for Claude, Cursor and shared agent skills, so adding the Antigravity plugin skill folder brings all hosts to the same rule without exempting agent prompts
  - Default if unanswered: the plan assumes A
- **Assumption:** Antigravity's Serena registration for this repository remains in user-scoped `~/.gemini/config/mcp_config.json` (already registered on this machine via `agy mcp add`, while `scripts/serena/bkit-serena.antigravity.json` is shipped for consumers who prefer either `~/.gemini/config/mcp_config.json` or their own custom `.agents/plugins/<plugin>/mcp_config.json`), rather than adding `.agents/plugins/bkit/mcp_config.json` inside bkit's managed plugin folder → If `bkit` shipped `.agents/plugins/bkit/mcp_config.json` in its managed plugin, consumers without `serena` installed would inherit a failing MCP server on `bkit install --antigravity`, and machines with `serena` in `~/.gemini/config/mcp_config.json` would collide in Antigravity's shared MCP server namespace.
- **Assumption:** Antigravity's GitHub tracker integration keeps the security boundary in `.bkit/providers.md` § MCP config asymmetry — GitHub tracker (preferring Marketplace plugin account sign-in and `bkit` CLI via `gh` over persisting a plaintext `BKIT_GH_TOKEN` in `~/.gemini/config/mcp_config.json`), so per-host missing-server detection targets `serena` rather than requiring a `github` entry in `~/.gemini/config/mcp_config.json` → If `gh-mcp` required `github` in `~/.gemini/config/mcp_config.json`, Antigravity users relying on Marketplace sign-in or `gh` would receive a false-positive tip encouraging plaintext token storage across workspaces.
- **Assumption:** Codex CLI (`0.166.0+`) continues to accept `default_tools_approval_mode = "approve"` on `[mcp_servers.<name>]` in `.codex/config.toml` to run every tool on that server without interactive prompts → If a future Codex CLI release renames that key or changes its enum values, `.codex/config.toml` validation or `codex-mcp-approval` will fail or misclassify servers.
- **Assumption:** Antigravity 2.0 (`agy 1.5.19+`) discovers MCP servers only from `~/.gemini/config/mcp_config.json` and enabled `.agents/plugins/<name>/mcp_config.json` files (where shipped-disabled plugins declare `"disabled": true` in `plugin.json`) → If a later Antigravity release adds another workspace MCP file path, `listMcpServers` will miss servers configured only in that new path until updated.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1123
```

Or, to address the reasons first: `/bkit-plan #1123`
