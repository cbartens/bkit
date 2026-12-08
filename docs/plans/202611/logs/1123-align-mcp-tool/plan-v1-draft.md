# Align MCP and Tool Templates Across Four Hosts Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

bkit's copy-and-own tool templates, setup-tip detectors, reference docs and repository-level host configurations currently diverge across the four primary agent hosts (Claude Code, Codex, Antigravity and OpenCode, plus Cursor where already installed):

1. `.bkit/templates/scripts/serena/` ships only `bkit-serena.mcp.json` (Claude `.mcp.json` syntax), leaving Codex (`.codex/config.toml`), OpenCode (`.opencode/opencode.json`) and Antigravity (`~/.gemini/config/mcp_config.json` via `agy mcp add` or workspace plugin `.agents/plugins/<name>/mcp_config.json`) without verified, `PATH`-independent snippets.
2. `.bkit/core/engine/checks/tips/detect.ts` and `.bkit/core/engine/checks/tips/catalogue.ts` silence the `serena` tip as soon as any single host config declares `serena`, do not read Antigravity's verified MCP config locations (`~/.gemini/config/mcp_config.json` and enabled `.agents/plugins/<name>/mcp_config.json`), misparse Codex `[mcp_servers.<name>.tools.<tool>]` subtables as server names, lack a Codex `default_tools_approval_mode = "approve"` tip, and restrict the macOS `launchd` tip to Cursor, OpenCode and Antigravity.
3. Open [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) predates the Antigravity 2.0 customization check in [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) and points at `.agents/mcp_config.json`, a path Antigravity 2.0 does not load. This plan absorbs and supersedes [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) using the verified Antigravity 2.0 paths (`~/.gemini/config/mcp_config.json` and `.agents/plugins/<name>/mcp_config.json`) while keeping template files consumer-owned (`bkit install` advises and documents rather than overwriting consumer MCP configs).
4. Remaining tool templates (`.serena/project.yml`, `.graphifyignore`, `bkit-launchd.env.example`, `bkit-serena.md`, `bkit-tavily.md`) and this repository's own host configs (`.codex/config.toml`, `.opencode/opencode.json`, `scripts/serena/`, `.serena/project.yml`, `.graphifyignore`, `.agents/context.md`) have per-host ignore, fallback or approval gaps.

**Related Issues:**

- #1123 — Align MCP tool templates and host configs across all four hosts (OPEN) — https://github.com/cbartens/bkit/issues/1123
- #1116 — Feature: Antigravity parity for hooks, skills, and CLI (OPEN) — https://github.com/cbartens/bkit/issues/1116
- #1045 — Close per-host gaps in MCP template tips and docs (OPEN) — https://github.com/cbartens/bkit/issues/1045
- #1120 — Add bkit antigravity GUI launcher and document MCP config path (CLOSED) — https://github.com/cbartens/bkit/issues/1120
- #752 — Area: Agent hosts and model providers (OPEN) — https://github.com/cbartens/bkit/issues/752

---

## 👤 ⚠️ Acceptance Scenario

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

- **WHEN** a developer installs multiple hosts (for example Claude, Codex, Antigravity and OpenCode) and wires Serena only in `.mcp.json` **→ THEN** `bkit tips` still fires `serena` and its `ask` names only the installed hosts still missing `serena`, pointing each at its host snippet under `scripts/serena/`.
- **WHEN** the developer wires `serena` in `.codex/config.toml`, `.opencode/opencode.json`, and either `~/.gemini/config/mcp_config.json` or an enabled `.agents/plugins/<name>/mcp_config.json` **→ THEN** `missingMcpHosts(cwd, "serena")` returns `[]` and the `serena` tip goes quiet.
- **WHEN** `.codex/config.toml` declares an enabled `[mcp_servers.<name>]` table without `default_tools_approval_mode = "approve"` on a Codex install **→ THEN** `bkit tips` fires `codex-mcp-approval` naming the unapproved servers, and goes quiet once every enabled server sets `default_tools_approval_mode = "approve"`.
- **WHEN** any host MCP config (including `.codex/config.toml`, enabled `.agents/plugins/<name>/mcp_config.json` or `~/.gemini/config/mcp_config.json`) declares an account-wide Sentry, Supabase or Vercel MCP URL **→ THEN** `unlockedMcpServers` flags it and the `mcp-scope` tip fires.
- **IF** an MCP entry is disabled (`disabled: true` in Antigravity JSON or `enabled: false` in OpenCode / Codex), or an Antigravity workspace plugin is disabled (`plugin.json` `enabled: false`) or symlinked **→ THEN** `listMcpServers` ignores that entry instead of counting it as active or following the link outside the checkout.
- **IF** `uv` is absent when the cloud `context-fetch:provision serena` block runs **→ THEN** the block prints `serena unavailable: uv not installed` to stderr and exits 1 so cloud setup records it in `.bkit/.unavailable` without aborting the session.

### Concrete Example

**Setup:** A developer on macOS maintains a multi-host repository with Claude, Codex, Antigravity and OpenCode installed (`detectInstalledHostModules` returns `claude`, `codex`, `antigravity`, `opencode`). `.serena/project.yml` and `.mcp.json` already configure `serena`, `.codex/config.toml` configures `[mcp_servers.github]` without `default_tools_approval_mode`, and neither `.codex/config.toml`, `.opencode/opencode.json` nor Antigravity (`~/.gemini/config/mcp_config.json` or `.agents/plugins/*/mcp_config.json`) configures `serena`.

**Steps:**

1. User runs `pnpm bkit tips` → System fires `serena` (its resolved `ask` names Codex, Antigravity and OpenCode with their `scripts/serena/bkit-serena.*` snippets and `agy mcp add` command, omitting Claude because `.mcp.json` already has `serena`) and fires `codex-mcp-approval` (its resolved `ask` names `github` in `.codex/config.toml`).
2. User copies `.bkit/templates/scripts/serena/` to `scripts/serena/`, merges `scripts/serena/bkit-serena.codex.toml` (which includes `default_tools_approval_mode = "approve"`) and `default_tools_approval_mode = "approve"` on `[mcp_servers.github]` into `.codex/config.toml`, merges `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json`, and registers `serena` in `~/.gemini/config/mcp_config.json` via `agy mcp add` → System sees `serena` on every installed host and `default_tools_approval_mode = "approve"` on every Codex MCP server.
3. User runs `pnpm bkit tips` and `pnpm bkit check` → System suppresses both `serena` and `codex-mcp-approval`, and reports `0 write(s) would occur`.

**Outcome:** Every installed host launches Serena through a `PATH`-independent command that works from both login shells and macOS Dock-launched GUI apps, Codex runs MCP tools unattended without approval stalls, and `.serena/project.yml` and `.graphifyignore` skip `.codex/` and `.agents/plugins/` harness trees across all hosts.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Developer's real `~/.gemini/config/mcp_config.json` has `serena` while Vitest runs unit or integration suites | `vitest.setup.ts` points `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` at an empty per-worker temp path so tests never read the host machine's `~/.gemini/config/mcp_config.json` unless a test sets the path explicitly |
| Antigravity MCP entry uses `"serverUrl"` instead of `"url"`, or sets `"disabled": true` | `listMcpServers` reads `"url"` first and falls back to `"serverUrl"` for remote URLs, and skips entries with `"disabled": true` |
| OpenCode `mcp.<name>` or Codex `[mcp_servers.<name>]` sets `enabled: false` | `listMcpServers`, `missingMcpHosts` and `codexUnapprovedMcpServers` skip disabled entries so a disabled server neither satisfies `serena` nor triggers `codex-mcp-approval` |
| Antigravity workspace plugin `.agents/plugins/<name>/plugin.json` sets `"enabled": false`, or `.agents`, `.agents/plugins`, `<name>` or `mcp_config.json` is a symlink | `listMcpServers` checks `fs.lstatSync` on each segment and skips symlinked or disabled plugins without reading outside `cwd` |
| `.codex/config.toml` contains per-tool `[mcp_servers.serena.tools.find_symbol]` subtables | `codexMcpServers` and `codexUnapprovedMcpServers` match only direct `[mcp_servers.<name>]` headers (quoted or bare single key) and ignore `.tools.` subtables so tool overrides neither create fake server names nor overwrite server-level keys |
| No host module is installed yet (`detectInstalledHostModules(cwd)` is empty) and `.mcp.json` lacks `serena` | `missingMcpHosts(cwd, "serena")` returns `["claude"]` so the `serena` tip still fires on a bare checkout before host modules are added |
| GUI app launched from macOS Dock has no `~/.local/bin` on `PATH`, or cloud image installs `serena` in `/usr/local/bin/serena` | Every host's Serena snippet checks `$HOME/.local/bin/serena`, `/usr/local/bin/serena`, and `command -v serena` in order via `/bin/bash -c` (or `bkit-serena-mcp.sh` for Claude), succeeding in both environments |
| Cloud environment runs `context-fetch:provision serena` on an image without `uv` | The provision block checks `command -v uv` inside the `serena` guard, prints `serena unavailable: uv not installed` to stderr, and exits 1 so `.bkit/.unavailable` records the gap |
| Mac developer installs only Claude (`--claude`) or Codex (`--codex`) and opens the desktop app from the Dock | `launchd` tip fires on `darwin` whenever `hosts(cwd).size > 0` and `scripts/launchd` is absent, not only for Cursor, OpenCode or Antigravity |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `listMcpServers` reads Antigravity global `mcp_config.json` (via `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`) and enabled `.agents/plugins/<name>/mcp_config.json` entries, supporting both `url` and `serverUrl` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `listMcpServers` skips disabled MCP entries across Antigravity (`disabled: true`), OpenCode (`enabled: false`) and Codex (`enabled = false`) | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `listMcpServers` skips Antigravity workspace plugins whose `plugin.json` sets `enabled: false` or whose `.agents/plugins/<name>/mcp_config.json` path traverses a symlink | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `listMcpServers` ignores Codex `[mcp_servers.<name>.tools.<tool>]` subtables instead of recording fake server names or overwriting server URLs | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `unlockedMcpServers` flags account-wide Sentry, Supabase and Vercel URLs declared in `.codex/config.toml` and Antigravity `mcp_config.json` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 1 |
| `missingMcpHosts` returns only the installed hosts whose own MCP config lacks the named server | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `missingMcpHosts` treats Antigravity as satisfied when either global `mcp_config.json` or an enabled `.agents/plugins/<name>/mcp_config.json` declares the server | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `missingMcpHosts` falls back to `["claude"]` when no host module is installed and `.mcp.json` lacks the server | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `codexUnapprovedMcpServers` flags enabled Codex MCP servers that omit `default_tools_approval_mode` or set another mode (`"auto"`, `"prompt"`, `"writes"`) | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `codexUnapprovedMcpServers` returns `[]` once every enabled Codex MCP server sets `default_tools_approval_mode = "approve"` | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `codexUnapprovedMcpServers` ignores `[mcp_servers.<name>.tools.<tool>]` subtable keys and `enabled = false` servers | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 2 |
| `serena` tip fires when an installed secondary host (Codex, Antigravity, Cursor or OpenCode) lacks `serena` even when `.mcp.json` declares it | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 3 |
| `serena` tip stays quiet once every installed host configures `serena` and `.serena/project.yml` exists | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 3 |
| `serena` tip `resolve` names only the installed hosts still missing `serena` and their host-specific config targets | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 3 |
| `serena` tip fires on an Antigravity-only install until global or workspace-plugin `mcp_config.json` declares `serena` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 3 |
| `codex-mcp-approval` tip fires on a Codex install with unapproved MCP servers and stays quiet when Codex is not installed | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `codex-mcp-approval` tip stays quiet when every enabled Codex MCP server sets `default_tools_approval_mode = "approve"` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `codex-mcp-approval` tip `resolve` names the unapproved server names in `.codex/config.toml` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `mcp-scope` tip fires on an unlocked remote URL in Antigravity workspace-plugin `mcp_config.json` and its `ask` names all host MCP config locations | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `launchd` tip fires on `claude`-only and `codex`-only macOS installs when `scripts/launchd` is absent | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `.bkit/templates/scripts/serena/` ships `PATH`-independent Serena snippets for Claude, Codex, OpenCode and Antigravity, with `default_tools_approval_mode = "approve"` on Codex | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 5 |
| `.bkit/templates/.serena/project.yml` and `.bkit/templates/.graphifyignore` exclude `.codex` and `.agents/plugins` harness paths | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 5 |
| `bkit-serena.md` provision block exits 1 with `serena unavailable: uv not installed` on stderr when `serena` and `uv` are both absent from `PATH` | Unit | `.bkit/core/engine/audits/templates/context-templates.test.ts` | 6 |
| `bkit-tavily.md` skip fallback names Claude, Codex, Antigravity, Cursor and OpenCode web tools | Unit | `.bkit/core/engine/audits/templates/context-templates.test.ts` | 6 |
| Repository `.codex/config.toml` declares `serena` (with `$HOME/.local/bin/serena` and `/usr/local/bin/serena` fallback) and `github`, both with `default_tools_approval_mode = "approve"` | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 6 |
| Repository `.opencode/opencode.json` `mcp.serena` uses the `PATH`-independent `/bin/bash -c` fallback matching `bkit-serena.opencode.json` | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Breaking changes:** None. `listMcpServers(cwd)` and `hasMcpServer(cwd, name)` keep their signatures and `McpServerEntry` shape, and `bkit-serena.mcp.json` and `bkit-serena-mcp.sh` remain unchanged for existing Claude adopters.
- **Proposed names:**
  - `.bkit/templates/scripts/serena/bkit-serena.codex.toml` and `scripts/serena/bkit-serena.codex.toml` — copy-and-own Codex `.codex/config.toml` Serena snippet (`bkit-` prefixed per `branding.test.ts`).
  - `.bkit/templates/scripts/serena/bkit-serena.opencode.json` and `scripts/serena/bkit-serena.opencode.json` — copy-and-own OpenCode `.opencode/opencode.json` Serena snippet.
  - `.bkit/templates/scripts/serena/bkit-serena.antigravity.json` and `scripts/serena/bkit-serena.antigravity.json` — copy-and-own Antigravity `mcp_config.json` Serena snippet.
  - `codex-mcp-approval` — `SetupTip.id` (and `bkit.advisories.ignore` key) in `.bkit/core/engine/checks/tips/catalogue.ts` for Codex `[mcp_servers.<name>]` entries missing `default_tools_approval_mode = "approve"`.
  - `missingMcpHosts(cwd, name)` and `codexUnapprovedMcpServers(cwd)` — exported helpers in `.bkit/core/engine/checks/tips/detect.ts`.
  - `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` — optional local environment variable overriding the `~/.gemini/config/mcp_config.json` read path (isolated per worker in `vitest.setup.ts`; `""` disables the global read).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Antigravity's Serena registration for this repository remains in user-scoped `~/.gemini/config/mcp_config.json` (already registered on this machine via `agy mcp add`, while `scripts/serena/bkit-serena.antigravity.json` is shipped for consumers who prefer either `~/.gemini/config/mcp_config.json` or their own custom `.agents/plugins/<plugin>/mcp_config.json`), rather than adding `.agents/plugins/bkit/mcp_config.json` inside bkit's managed plugin folder → If `bkit` shipped `.agents/plugins/bkit/mcp_config.json` in its managed plugin, consumers without `serena` installed would inherit a failing MCP server on `bkit install --antigravity`, and machines with `serena` in `~/.gemini/config/mcp_config.json` would collide in Antigravity's shared MCP server namespace.
- **Assumption:** Antigravity's GitHub tracker integration keeps the security boundary in `.bkit/providers.md` § MCP config asymmetry — GitHub tracker (preferring Marketplace plugin account sign-in and `bkit` CLI via `gh` over persisting a plaintext `BKIT_GH_TOKEN` in `~/.gemini/config/mcp_config.json`), so per-host missing-server detection targets `serena` rather than requiring a `github` entry in `~/.gemini/config/mcp_config.json` → If `gh-mcp` required `github` in `~/.gemini/config/mcp_config.json`, Antigravity users relying on Marketplace sign-in or `gh` would receive a false-positive tip encouraging plaintext token storage across workspaces.
- **Assumption:** Codex CLI (`0.166.0+`) continues to accept `default_tools_approval_mode = "approve"` on `[mcp_servers.<name>]` in `.codex/config.toml` to run every tool on that server without interactive prompts → If a future Codex CLI release renames that key or changes its enum values, `.codex/config.toml` validation or `codex-mcp-approval` will fail or misclassify servers.
- **Assumption:** Antigravity 2.0 (`agy 1.5.19+`) discovers MCP servers only from `~/.gemini/config/mcp_config.json` and enabled `.agents/plugins/<name>/mcp_config.json` files → If a later Antigravity release adds another workspace MCP file path, `listMcpServers` will miss servers configured only in that new path until updated.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Read `.agents/mcp_config.json` for Antigravity (rejected):** [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) proposed checking `.agents/mcp_config.json`. Verified against `agy 1.5.19` and Antigravity 2.0's built-in `agy-customizations` docs (`mcp_servers.md` and `plugins.md`), Antigravity ignores `.agents/mcp_config.json` and loads MCP servers only from `~/.gemini/config/mcp_config.json` and `.agents/plugins/<plugin_name>/mcp_config.json`. Checking a non-existent host path would silence `serena` on a file Antigravity never reads while missing real registrations via `agy mcp add`.
- **Read `os.homedir()` unconditionally in `listMcpServers` (rejected):** `vitest.setup.ts` isolates `XDG_CONFIG_HOME` and `XDG_CACHE_HOME`, not `HOME`. Reading `path.join(os.homedir(), ".gemini", "config", "mcp_config.json")` with no env override leaks the developer's machine-wide `serena` registration into unit and integration tests. Introducing `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` (defaulting to `~/.gemini/config/mcp_config.json` when unset, disabled when `""`, and pointed at an isolated temp path in `vitest.setup.ts`) keeps CLI checks accurate and tests deterministic.
- **Have `bkit install` write `serena` into consumer MCP configs or `.agents/plugins/bkit/mcp_config.json` (rejected):** Active decision `489-own-only-what-a-workflow-runs-four-file-groups` keeps optional tool templates consumer-owned, `bkit install` writes no `.codex/config.toml`, and shipping `serena` inside bkit's managed Antigravity plugin would break consumers who have not installed `serena-agent`. Separate copy-and-own host snippets under `.bkit/templates/scripts/serena/` plus per-host `serena` tip instructions preserve ownership while closing the setup gap.
- **Persist a static `BKIT_GH_TOKEN` header in Antigravity `mcp_config.json` (rejected):** Plugin `mcp_config.json` sends `${BKIT_GH_TOKEN}` literally unless declared in `variables` (which starts the plugin disabled), and `agy mcp add --header` writes plaintext tokens into `~/.gemini/config/mcp_config.json` across every workspace on the machine. Keeping Marketplace account sign-in and `bkit` CLI via `gh` as the default for Antigravity preserves `.bkit/providers.md` § MCP config asymmetry — GitHub tracker.

## Out of Scope

None.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Close [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) as superseded/completed once [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123) ships | [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) | `.bkit/core/engine/checks/tips/detect.ts`, `catalogue.ts`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.agents/context.md` | Close [#1045 — Close per-host gaps in MCP template tips and docs](https://github.com/cbartens/bkit/issues/1045) at `/bkit-ship` time; this plan delivers all of its engine, tip and doc items with the verified Antigravity 2.0 MCP config paths |
| Add `.bkit/core/.agents/plugins/bkit/hooks/bkit-gateguard.cjs` to the repo-only `structure.duplicate-function-signatures` override in `slop-scan.config.json` | Repo `slop-scan.config.json` audit (`slop-scan.config.json:113`) | `slop-scan.config.json` and `dogfood-templates.test.ts` | Keep separate unless the owner explicitly approves a gate-config edit per `.agents/rules.md` (`Fix code not gates`); `.bkit/templates/slop-scan.config.json` already covers all 5 hosts and `pnpm bkit:slop:delta` passes as-is |
| Mark `1125-dogfood-templates-missing-bkit-gate-changed-entry` `CLOSED` in `docs/failures.jsonl` | `docs/failures.jsonl` (`1125-dogfood-templates-missing-bkit-gate-changed-entry`) | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | Keep separate for `@bkit-utility-update-failures`; the missing entry is already present at `dogfood-templates.test.ts:395` on `dev` |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new routes, DB writes, secrets, or user input. Local MCP config inspection uses `parseJson` without logging header values, rejects symlinks under `.agents/plugins/` via `fs.lstatSync` so no committed symlink reads outside `cwd`, and preserves the non-plaintext token posture for Antigravity `~/.gemini/config/mcp_config.json`.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** the packages are declared, and the manifest and lockfile are in sync (`package.json` and `pnpm-lock.yaml` verified; no new npm dependencies added).
- [x] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked (`node v24.16.0`, `pnpm 10.34.9`, `agy 1.5.19`, `codex-cli 0.166.0`, `opencode v2.1.4`, `vale 3.24.0`, `graphify 0.9.111`; `pnpm bkit:deps:outdated` reports routine devDependency patch/minor updates plus `@types/node` and `vite` majors, none blocking this plan).
- [x] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [x] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`.
- [x] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read (`489-own-only-what-a-workflow-runs-four-file-groups`, `1077-cut-plan-from-local-dev-without-pushing`).
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index (a missing or starter-only document never stops the plan), and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None — [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) is closed and already merged into local `dev`.

### Conditional

- [x] **Secrets & Env Vars:** the secret store and the service-account roles are checked (`docs/security.md` § Secrets; no new secret or service-account role; `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` is a local test-isolation path override, not a secret).
- [x] **Schema State:** the database state is confirmed against `docs/data-schema.md` (not applicable — bkit has no database and no JSONL ledger schema changes).
- [x] **Architecture & UI:** the topology is checked against `docs/architecture.md`, and any UI against `docs/design.md` (file placement verified in `docs/architecture.md` § File placement; no UI or SVG artwork changes).
- [x] **Observability:** logs, audit tables and traces follow `docs/observability.md` (setup tips surface through `bkit tips` and `.bkit/advisories.md`; no new telemetry pipeline or log format).
- [x] **Deployments & Setup:** release, CI and branch behaviour follows `docs/deployments.md`, and local-setup changes follow `docs/setup.md` (`docs/setup.md` § Troubleshooting updated to name `pnpm bkit opencode` and `pnpm bkit antigravity` alongside `pnpm bkit cursor`).
- [x] **Notifications:** the alert or toast tier follows the notifications doc (not applicable — CLI and markdown templates have no UI notifications).

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine check, template and host config placement | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None — new starter snippets go in `.bkit/templates/scripts/serena/` and adopted copies in `scripts/serena/`; detectors stay in `.bkit/core/engine/checks/tips/`. |
| technology | `docs/technology.md` | yes — host adaptation, test runners and naming conventions | `docs/technology.md` § Stack, § Execution Hosts, § Conventions | covered | None — consumer-facing template files start with `bkit-` (`branding.test.ts`). |
| security | `docs/security.md` | yes — MCP token handling, filesystem reads and PII | `docs/security.md` § Secrets, § Public repo content, § PII | covered | None — read `mcp_config.json` via `parseJson` without logging secret headers, skip symlinks under `.agents/plugins/`, and keep plaintext PATs out of committed or global Antigravity configs. |
| testing | `docs/testing.md` | yes — unit tier rules, `parseJson` invariant and test file tables | `docs/testing.md` § Tiers this project has, § Where tests live, § Key test files | partial | Update `catalogue.test.ts`, `templates-content.test.ts` and `mcp-toolsets.test.ts` scope rows and add `detect.test.ts` in `docs/testing.md` (TASK 7). |
| components | `docs/components.md` | yes — Core, Shared and Templates ownership split across five hosts | `docs/components.md` § Delivery and ownership, § Multiple hosts and model providers | covered | None — responsibilities do not change. |
| capabilities | `docs/capabilities.md` | yes — generated symbol and edge counts for `.bkit/core/engine/checks/tips/` | `docs/capabilities.md` § Reading the register, § Architecture — modules | partial | Adding exported helpers in `detect.ts` and changing `.graphifyignore` requires refreshing `docs/capabilities.md` and `DETAILS.md` via `pnpm bkit:generate` (`pnpm bkit:graph:refresh`) in TASK 8. |
| setup | `docs/setup.md` | yes — local macOS Dock GUI troubleshooting across hosts | `docs/setup.md` § Environment variables, § Everyday commands, § Troubleshooting | partial | `docs/setup.md` § Troubleshooting names only `pnpm bkit cursor`; update it in TASK 7 to name `pnpm bkit opencode` and `pnpm bkit antigravity` as well. |
| deployments | `docs/deployments.md` | no — no CI workflow, branch protection or release trigger changes | `docs/deployments.md` § Environments, § Secrets and env config | covered | None. |
| observability | `docs/observability.md` | no — no new log signals, correlation keys or alerts | `docs/observability.md` § Signals | covered | None. |
| data-schema | `docs/data-schema.md` | no — no persistent store or JSONL record schema changes | `docs/data-schema.md` § Overview, § Checkout records | covered | None. |
| design | `docs/design.md` | no — CLI, templates and docs only; no artwork or UI | `docs/design.md` § Purpose | covered | None. |
| noise | `docs/noise.md` | no — no signal downgrades or scan exceptions | `docs/noise.md` § Downgrades | covered | None. |
| host providers | `.bkit/providers.md` | yes — canonical five-host MCP config, approval and project-scope tables | `.bkit/core/.bkit/providers.md` § macOS GUI-isolation, § Permissions / auto-approve, § MCP servers — one source, three encodings, § MCP config asymmetry — GitHub tracker, § MCP project scope | partial | Update `.bkit/core/.bkit/providers.md` in TASK 7 to cover Codex `default_tools_approval_mode = "approve"` and Antigravity global/plugin `mcp_config.json` + UI Permission Grants. |
| template catalog | `.bkit/templates.md` | yes — canonical setup instructions for Serena, graphify, secrets and launchd | `.bkit/core/.bkit/templates.md` § Launchd GUI environment, § Serena — symbol lookup, § graphify — map, § Secrets sync | partial | Update `.bkit/core/.bkit/templates.md` in TASK 7 with 4-host `PATH`-independent Serena snippets, Antigravity `agy mcp add` setup, `graphify-mcp` 5-host opt-in notes and `launchd` host coverage. |
| prompt & context catalogs | `.bkit/prompts.md`, `.agents/context.md` | yes — subagent Serena lookup behavior and `mcp-servers` auto-approval scope | `.bkit/core/.bkit/prompts.md` § Subagent Tool Patterns (`Language-server lookups`); `.bkit/core/.agents/context.md` § Provision blocks, § Allowed MCP servers | partial | Add Antigravity subagent MCP inheritance bullet to `.bkit/core/.bkit/prompts.md` and align `.bkit/core/.agents/context.md` § Allowed MCP servers with Codex and Antigravity in TASK 7. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

None — this plan reads local host configuration files on disk and introduces no database tables, columns or JSONL ledger schema changes.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Multi-host MCP server discovery, per-host missing-server check and Codex approval-mode check | `.bkit/core/engine/checks/tips/detect.ts` | `git grep -n "listMcpServers\|hasMcpServer\|codexMcpServers"` across `.bkit/core/engine/`, read `docs/capabilities.md` § Register and `.bkit/core/engine/checks/after/auth.ts` + `checks/before/mcp.ts` | `.bkit/core/engine/checks/tips/detect.ts` (`listMcpServers`, `codexMcpServers`, `unlockedMcpServers`) — covers `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json` and basic `.codex/config.toml`, missing Antigravity paths, disabled-entry filtering, `.tools.` subtable filtering, `missingMcpHosts` and `codexUnapprovedMcpServers` | EXTEND | Extend `detect.ts` in place using existing `parseJson`, `readJsonObject` and `detectInstalledHostModules` so every tip and check shares one local MCP parser |
| Vitest isolation for user-global Antigravity MCP config | `vitest.setup.ts` | `git grep -n "ANTIGRAVITY_\|XDG_CONFIG_HOME"` in `vitest.setup.ts` and `.bkit/core/engine/` | `vitest.setup.ts` (lines 69-90) — already isolates `XDG_CONFIG_HOME`, `XDG_CACHE_HOME` and `ANTIGRAVITY_*` transcript env vars per worker | EXTEND | Set `process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` to `path.join(xdg, "gemini-mcp_config.json")` alongside `XDG_CONFIG_HOME` so tests never read the host machine's `~/.gemini/config/mcp_config.json` |
| Per-host `serena`, `codex-mcp-approval`, `mcp-scope` and `launchd` setup tips | `.bkit/core/engine/checks/tips/catalogue.ts` | `git grep -n "id: \"serena\"\|id: \"mcp-scope\"\|id: \"launchd\""` in `.bkit/core/engine/checks/tips/` | `.bkit/core/engine/checks/tips/catalogue.ts` (`SETUP_TIPS`) — owns every consumer setup tip and `resolve(cwd)` dynamic `ask` builder | EXTEND | Update `serena`, `mcp-scope` and `launchd` entries and add `codex-mcp-approval` in `SETUP_TIPS` |
| Codex Serena MCP starter snippet (`.codex/config.toml` format) | `.bkit/templates/scripts/serena/bkit-serena.codex.toml` | `ls .bkit/templates/scripts/serena/`, `git grep -l "mcp_servers.serena"` across `.bkit/templates/` and `.bkit/shared/` | None — `.bkit/templates/scripts/serena/` holds only `bkit-serena-mcp.sh` and Claude's JSON `bkit-serena.mcp.json`; JSON cannot express TOML `[mcp_servers.serena]` | NEW | Reason (a): searches across `.bkit/templates/` and `.bkit/shared/` found no TOML Serena snippet for Codex |
| OpenCode Serena MCP starter snippet (`.opencode/opencode.json` format) | `.bkit/templates/scripts/serena/bkit-serena.opencode.json` | `ls .bkit/templates/scripts/serena/`, `git grep -l "\"serena\""` across `.bkit/templates/` and `.bkit/shared/` | None — `bkit-serena.mcp.json` uses Claude's `mcpServers` + `type: "stdio"` + `${CLAUDE_PROJECT_DIR}` schema, whereas OpenCode requires `mcp.serena` with `type: "local"` and a `command` array | NEW | Reason (a): searches across `.bkit/templates/` and `.bkit/shared/` found no OpenCode `mcp.serena` starter snippet |
| Antigravity Serena MCP starter snippet (`mcp_config.json` format) | `.bkit/templates/scripts/serena/bkit-serena.antigravity.json` | `ls .bkit/templates/scripts/serena/`, `git grep -l "mcp_config.json"` across `.bkit/templates/` and `.bkit/shared/` | None — `bkit-serena.mcp.json` uses `${CLAUDE_PROJECT_DIR:-.}` and `--context claude-code`, whereas Antigravity `mcp_config.json` does not expand `${CLAUDE_PROJECT_DIR:-.}` and uses `--context ide` | NEW | Reason (a): searches across `.bkit/templates/` and `.bkit/shared/` found no Antigravity `mcp_config.json` Serena starter snippet |
| Repo-adopted copy of Codex Serena snippet | `scripts/serena/bkit-serena.codex.toml` | `ls scripts/serena/`, read `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lines 883-885 | None — `scripts/serena/` mirrors `.bkit/templates/scripts/serena/` (`bkit-serena-mcp.sh` and `bkit-serena.mcp.json` only) | NEW | Reason (a): `scripts/serena/` adopts every file in `.bkit/templates/scripts/serena/` (`dogfood-templates.test.ts`), and no Codex copy exists yet |
| Repo-adopted copy of OpenCode Serena snippet | `scripts/serena/bkit-serena.opencode.json` | `ls scripts/serena/`, read `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lines 883-885 | None — `scripts/serena/` holds only `bkit-serena-mcp.sh` and `bkit-serena.mcp.json` | NEW | Reason (a): `scripts/serena/` adopts every file in `.bkit/templates/scripts/serena/` (`dogfood-templates.test.ts`), and no OpenCode copy exists yet |
| Repo-adopted copy of Antigravity Serena snippet | `scripts/serena/bkit-serena.antigravity.json` | `ls scripts/serena/`, read `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` lines 883-885 | None — `scripts/serena/` holds only `bkit-serena-mcp.sh` and `bkit-serena.mcp.json` | NEW | Reason (a): `scripts/serena/` adopts every file in `.bkit/templates/scripts/serena/` (`dogfood-templates.test.ts`), and no Antigravity copy exists yet |
| Tool-template parity across `.serena/project.yml`, `.graphifyignore`, `bkit-launchd.env.example` and context templates | `.bkit/templates/.serena/project.yml`, `.bkit/templates/.graphifyignore`, `.bkit/templates/scripts/launchd/bkit-launchd.env.example`, `.bkit/templates/context/bkit-serena.md`, `.bkit/templates/context/bkit-tavily.md` | Read all files under `.bkit/templates/` (`slop-scan.config.json`, `.oxlintrc.json`, `.vale.ini`, `bkit-secrets.config.mjs`, `.graphifyignore`, `.serena/project.yml`, `scripts/launchd/*`, `context/*`) | Existing template files — `slop-scan.config.json`, `.oxlintrc.json` and `.vale.ini` already cover all 5 hosts; `.serena/project.yml`, `.graphifyignore`, `bkit-launchd.env.example`, `bkit-serena.md` and `bkit-tavily.md` have host-list or ignore-path gaps | EXTEND | Extend the 5 existing templates in place and sync their adopted copies (`.serena/project.yml`, `.graphifyignore`, `.agents/context.md`) and `dogfood-templates.test.ts` |
| Repository host MCP configs and five-host documentation | `.codex/config.toml`, `.opencode/opencode.json`, `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.agents/context.md`, `docs/setup.md`, `docs/testing.md` | Read `.mcp.json`, `.cursor/mcp.json`, `.codex/config.toml`, `.opencode/opencode.json` and `.bkit/core/.bkit/{templates,providers,prompts}.md` | Existing repo host configs and canonical doc sources | EXTEND | Update `.codex/config.toml` and `.opencode/opencode.json` in place, update canonical doc sources under `.bkit/core/` and `docs/`, and run `pnpm bkit:generate` to refresh `dist/`, mirrors and `docs/capabilities.md` |

## Architecture & Component Changes

**Ledger rows:** `1123-antigravity-mcp-detection-and-env-isolated-global-path`

### Database Migrations

None.

### Engine MCP Detection & Test Isolation (`.bkit/core/engine/checks/tips/`, `vitest.setup.ts`)

Extend local MCP config discovery and setup tips to cover all five hosts (`claude`, `codex`, `antigravity`, `cursor`, `opencode`) without network calls or host-machine test leakage.

#### [MODIFY] `vitest.setup.ts`

- **Existence Check:** exists (`vitest.setup.ts`).
- Point `process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` at `path.join(xdg, "gemini-mcp_config.json")` beside `XDG_CONFIG_HOME` so no test reads the developer's real `~/.gemini/config/mcp_config.json` unless the test stubs `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` itself.

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.ts`

- **Existence Check:** exists (`.bkit/core/engine/checks/tips/detect.ts`).
- Add `antigravityGlobalMcpPath()` reading `process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` when defined (`""` disables the read) and defaulting to `path.join(os.homedir(), ".gemini", "config", "mcp_config.json")`.
- Add symlink-safe scanning of `.agents/plugins/<name>/mcp_config.json`: verify `.agents`, `.agents/plugins`, `<name>` and `mcp_config.json` with `fs.lstatSync` (skipping any symbolic link), and skip plugins whose `plugin.json` parses with `enabled === false`.
- Parse JSON strictly via `parseJson` (`shared/json.ts`, never raw `JSON.parse` inside `try`). Skip MCP entries with `disabled === true` (Antigravity) or `enabled === false` (OpenCode, Codex). Read remote URLs from `url` or `serverUrl` (Antigravity HTTP MCP key).
- Harden `codexMcpServers` to match only single-segment `[mcp_servers.<name>]` headers (`mcp_servers.foo` or `mcp_servers."foo"`), setting `current = null` on `[mcp_servers.<name>.tools.<tool>]` subtables and skipping `enabled = false` tables.
- Export `missingMcpHosts(cwd: string, name: string): ModuleFlag[]`: inspect `detectInstalledHostModules(cwd)` (falling back to `["claude"]` when no host module is installed), mapping `claude` → `.mcp.json`, `cursor` → `.cursor/mcp.json`, `opencode` → `.opencode/opencode.json`, `codex` → `.codex/config.toml`, and `antigravity` → global `mcp_config.json` or any enabled `.agents/plugins/<plugin>/mcp_config.json`.
- Export `codexUnapprovedMcpServers(cwd: string): string[]`: return enabled `[mcp_servers.<name>]` server names in `.codex/config.toml` whose table lacks `default_tools_approval_mode = "approve"`.

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.ts`

- **Existence Check:** exists (`.bkit/core/engine/checks/tips/catalogue.ts`).
- Update `serena` (`fires` and `resolve`): fire when `!exists(cwd, ".serena/project.yml") || missingMcpHosts(cwd, "serena").length > 0`, and resolve `ask` to name only the missing hosts and their copy-and-own snippets under `scripts/serena/` (plus `agy mcp add` for Antigravity). Keep `line` unchanged so `.bkit/templates.md` and `DETAILS.md` stay aligned.
- Add `codex-mcp-approval` (`workflows: ALL_WORKFLOWS`, keeping `audit` tip list unchanged): fire when `hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0`, with `resolve` naming the unapproved servers in `.codex/config.toml` and `steps` pointing to `` `.bkit/providers.md` § MCP servers. ``
- Update `mcp-scope` `ask` and `steps` to name `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and Antigravity plugin `.agents/plugins/<name>/mcp_config.json`.
- Update `launchd` `fires` on `darwin` (outside Cloud/CI) from `cursor || opencode || antigravity` to `hosts(cwd).size > 0 && !exists(cwd, "scripts/launchd")` so Claude desktop and Codex app users on macOS also receive the tip.

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.test.ts` and `.bkit/core/engine/checks/tips/catalogue.test.ts`

- **Existence Check:** both exist.
- Add unit coverage for Antigravity global/plugin discovery, symlink and disabled-entry filtering, Codex `.tools.` subtables, `unlockedMcpServers` on Codex/Antigravity, `missingMcpHosts`, `codexUnapprovedMcpServers`, `serena` multi-host firing/resolution, `codex-mcp-approval`, `mcp-scope` and `launchd`.

### Copy-and-Own Templates (`.bkit/templates/`)

Close Serena and tool-template parity gaps across Claude, Codex, Antigravity, Cursor and OpenCode.

#### [new] `.bkit/templates/scripts/serena/bkit-serena.codex.toml`

- **Reuse Check:** `Reuse Inventory` row 4, reason (a) — no TOML Serena snippet exists under `.bkit/templates/` or `.bkit/shared/`.
- Carries the required `# Example. ... bkit install does not write this file and does not overwrite a copy.` comment header (`templates-content.test.ts`), `[mcp_servers.serena]` with `command = "/bin/bash"`, `args` checking `$HOME/.local/bin/serena`, `/usr/local/bin/serena`, then `serena` on `PATH` with `start-mcp-server --context codex --project-from-cwd`, and `default_tools_approval_mode = "approve"`. Prefixed `bkit-` per `branding.test.ts`.

#### [new] `.bkit/templates/scripts/serena/bkit-serena.opencode.json`

- **Reuse Check:** `Reuse Inventory` row 5, reason (a) — no OpenCode `mcp.serena` snippet exists under `.bkit/templates/` or `.bkit/shared/`.
- Provides `{ "mcp": { "serena": { "type": "local", "command": ["/bin/bash", "-c", "..."] } } }` with the same three-step `$HOME/.local/bin/serena` → `/usr/local/bin/serena` → `PATH` lookup and `start-mcp-server --context ide --project-from-cwd`.

#### [new] `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`

- **Reuse Check:** `Reuse Inventory` row 6, reason (a) — no Antigravity `mcp_config.json` Serena snippet exists under `.bkit/templates/` or `.bkit/shared/`.
- Provides `{ "mcpServers": { "serena": { "command": "/bin/bash", "args": ["-c", "..."] } } }` with the same three-step `$HOME/.local/bin/serena` → `/usr/local/bin/serena` → `PATH` lookup and `start-mcp-server --context ide --project-from-cwd` for `~/.gemini/config/mcp_config.json` or `.agents/plugins/<name>/mcp_config.json`.

#### [MODIFY] `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`

- **Existence Check:** exists (`.bkit/templates/scripts/serena/bkit-serena-mcp.sh`).
- Update header comments to note that Claude `.mcp.json` calls this wrapper while Codex, OpenCode and Antigravity use the sibling `bkit-serena.{codex.toml,opencode.json,antigravity.json}` snippets with the same lookup order.

#### [MODIFY] `.bkit/templates/.serena/project.yml` and `.bkit/templates/.graphifyignore`

- **Existence Check:** both exist.
- Add `".codex/**"` and `".agents/plugins/**"` to `ignored_paths` in `.bkit/templates/.serena/project.yml` (so Serena does not index Codex or Antigravity hook scripts in consumer repos) and add `.agents/plugins/` to `.bkit/templates/.graphifyignore` (so graphify does not parse Antigravity plugin JSON and hook CJS files as application code nodes).

#### [MODIFY] `.bkit/templates/scripts/launchd/bkit-launchd.env.example`, `.bkit/templates/context/bkit-serena.md` and `.bkit/templates/context/bkit-tavily.md`

- **Existence Check:** all three exist.
- `bkit-launchd.env.example`: name Claude desktop, Codex, Antigravity, OpenCode desktop and Cursor in the GUI-apps header comment.
- `bkit-serena.md`: clarify cloud provisioning scope across hosts, note Codex's separate `default_tools_approval_mode = "approve"` and Antigravity's UI Permission Grants alongside `mcp-servers`, and check `command -v uv >/dev/null 2>&1` inside the `command -v serena >/dev/null 2>&1 || { ... }` block so missing `uv` prints `serena unavailable: uv not installed` to stderr and exits 1.
- `bkit-tavily.md`: name Claude, Codex, Antigravity, Cursor and OpenCode web tools in the `BKIT_TAVILY_API_KEY` self-skip fallback message and prose.

#### [MODIFY] `.bkit/core/engine/audits/templates/templates-content.test.ts` and `.bkit/core/engine/audits/templates/context-templates.test.ts`

- **Existence Check:** both exist.
- Add unit tests asserting the 4 Serena host snippets, the `.codex` / `.agents/plugins` ignore rules, the `bkit-serena.md` missing-`uv` exit-1 path, and the `bkit-tavily.md` 5-host fallback wording.

### Repository Host Configs & Dogfood Parity (`scripts/serena/`, `.codex/`, `.opencode/`, `.serena/`, `.graphifyignore`, `.agents/context.md`)

Align bkit's own checkout with the updated templates and host MCP conventions.

#### [new] `scripts/serena/bkit-serena.codex.toml`, `scripts/serena/bkit-serena.opencode.json` and `scripts/serena/bkit-serena.antigravity.json`

- **Reuse Check:** `Reuse Inventory` rows 7-9, reason (a) — adopted repo copies matching `.bkit/templates/scripts/serena/*` (`identical` in `dogfood-templates.test.ts`).

#### [MODIFY] `scripts/serena/bkit-serena-mcp.sh`, `.serena/project.yml`, `.graphifyignore`, `.agents/context.md` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

- **Existence Check:** all five exist.
- Sync `scripts/serena/bkit-serena-mcp.sh` byte-for-byte with `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`.
- Add `".codex/**"`, `".agents/plugins/**"` and `".bkit/core/.agents/**"` to `.serena/project.yml` `ignored_paths`, and `.agents/plugins/` and `.bkit/core/.agents/` to `.graphifyignore`; update `ADOPTED` entries in `dogfood-templates.test.ts` (including `identical` entries for the three new `scripts/serena/bkit-serena.*` files).
- Sync the enabled `tavily` and `serena` blocks below `<!-- bkit:end -->` in `.agents/context.md` with `bkit-tavily.md` and `bkit-serena.md`.

#### [MODIFY] `.codex/config.toml`, `.opencode/opencode.json` and `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`

- **Existence Check:** all three exist.
- `.codex/config.toml`: update `[mcp_servers.serena]` `args` to check `$HOME/.local/bin/serena`, `/usr/local/bin/serena` and `PATH`, and add `default_tools_approval_mode = "approve"` to both `[mcp_servers.serena]` and `[mcp_servers.github]`.
- `.opencode/opencode.json`: update `mcp.serena.command` to the `/bin/bash -c` three-step lookup matching `bkit-serena.opencode.json` (`bkit check` preserves consumer `mcp.serena` entries).
- `mcp-toolsets.test.ts`: add unit assertions locking `.codex/config.toml` and `.opencode/opencode.json` MCP parity.

### Core Catalogs, Project Docs & Generated Outputs (`.bkit/core/`, `docs/`, `dist/`)

#### [MODIFY] `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.agents/context.md`, `docs/setup.md` and `docs/testing.md`

- **Existence Check:** all six exist.
- `.bkit/core/.bkit/templates.md`: update `§ Serena — symbol lookup` with all 5 hosts' `PATH`-independent snippets, approval setup and `agy mcp add` command; add 5-host opt-in `graphify-mcp` wiring note to `§ graphify — map`; note remote-only scope in `§ Secrets sync — one source, every store`; update `§ Launchd GUI environment` to name all macOS GUI hosts and `bkit cursor` / `bkit opencode` / `bkit antigravity`.
- `.bkit/core/.bkit/providers.md`: update `§ Permissions / auto-approve` MCP rows, `§ MCP servers — one source, three encodings` (keep `### MCP servers` prefix for `catalogue.test.ts` heading resolution while adding Codex `default_tools_approval_mode = "approve"` and Antigravity UI Permission Grants rows), and `§ MCP project scope` (add `.agents/plugins/<name>/mcp_config.json` and global `~/.gemini/config/mcp_config.json` multi-project caveat). Keep `### MCP config asymmetry — GitHub tracker` guards intact (`mcp-toolsets.test.ts`).
- `.bkit/core/.bkit/prompts.md`: add Antigravity subagent MCP inheritance bullet under `Language-server lookups`.
- `.bkit/core/.agents/context.md`: align `§ Allowed MCP servers` with Codex (`default_tools_approval_mode = "approve"`) and Antigravity (UI Permission Grants) instead of claiming `mcp-servers` auto-approves on every host.
- `docs/setup.md` and `docs/testing.md`: add `pnpm bkit opencode` and `pnpm bkit antigravity` to `docs/setup.md` § Troubleshooting, and update test-file scope rows in `docs/testing.md`.
- Run `pnpm bkit:generate` and `pnpm format:tables` in TASK 8 to recompile `dist/`, re-render `.bkit/*.md` and `.agents/context.md` mirrors, and refresh `docs/capabilities.md` and `DETAILS.md`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Appended `1123-antigravity-mcp-detection-and-env-isolated-global-path` recording Antigravity global/plugin MCP config discovery, `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` test isolation and copy-and-own Serena host snippets |
| `.bkit/core/.bkit/templates.md` (and rendered `.bkit/templates.md`) | Update `§ Serena — symbol lookup` with 5-host `PATH`-independent setup and `agy mcp add`, `§ graphify — map` with 5-host opt-in `graphify-mcp` notes, `§ Secrets sync — one source, every store` with host cloud/local scope note, and `§ Launchd GUI environment` with all macOS GUI hosts and `bkit antigravity` |
| `.bkit/core/.bkit/providers.md` (and rendered `.bkit/providers.md`) | Update `§ Permissions / auto-approve` MCP rows, `§ MCP servers — one source, three encodings` (adding Codex `default_tools_approval_mode = "approve"` + `codex-mcp-approval` tip and Antigravity UI Permission Grants while keeping `### MCP servers` prefix), and `§ MCP project scope` (adding `.agents/plugins/<name>/mcp_config.json` and global `~/.gemini/config/mcp_config.json` caveat) |
| `.bkit/core/.bkit/prompts.md` (and rendered `.bkit/prompts.md`) | Add Antigravity subagent MCP tool inheritance bullet under `§ Subagent Tool Patterns` (`Language-server lookups`) |
| `.bkit/core/.agents/context.md` and `.agents/context.md` | Align `§ Allowed MCP servers` with Codex and Antigravity approval mechanics, and sync enabled `tavily` and `serena` blocks below `<!-- bkit:end -->` in `.agents/context.md` |
| `docs/setup.md` | Update `§ Troubleshooting` macOS Dock token row to name `pnpm bkit opencode` and `pnpm bkit antigravity` alongside `pnpm bkit cursor` |
| `docs/testing.md` | Add `detect.test.ts` row and update `catalogue.test.ts`, `templates-content.test.ts` and `mcp-toolsets.test.ts` scope rows |
| `docs/capabilities.md` and `DETAILS.md` | Refresh generated symbol/edge diagrams via `pnpm bkit:generate` (`pnpm bkit:graph:refresh`) |

## Rollback Strategy

Code-only — `git revert` sufficient. Reverting the feature merge commit restores `.bkit/core/`, `dist/`, `.bkit/templates/`, `scripts/serena/`, host configs and rendered mirrors together with no data migration.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Multi-host MCP and approval detection in `detect.ts`

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Read Antigravity global and workspace-plugin MCP configs and harden Codex table parsing in `detect.ts`, with Vitest global-config isolation
  - **UPDATE:** `vitest.setup.ts`: sets `process.env.BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` to `path.join(xdg, "gemini-mcp_config.json")` beside `XDG_CONFIG_HOME` so tests never read the host machine's `~/.gemini/config/mcp_config.json`
  - **UPDATE:** `codexMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: matches only single-segment `[mcp_servers.<name>]` headers (bare or double-quoted), clears `current` on `[mcp_servers.<name>.tools.<tool>]` subtables, and skips `enabled = false` tables
  - **UPDATE:** `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: reads Antigravity global `mcp_config.json` (`BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` when set, `""` to disable, else `~/.gemini/config/mcp_config.json`) and symlink-checked (`fs.lstatSync`) enabled `.agents/plugins/<name>/mcp_config.json` via `parseJson`, extracts remote URLs from `url` or `serverUrl`, and skips `disabled: true` (Antigravity) and `enabled: false` (OpenCode)
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: adds unit cases for Antigravity global/plugin discovery, disabled entries, disabled or symlinked workspace plugins, Codex `.tools.` subtables and `unlockedMcpServers`
  - **READ:** `docs/architecture.md`: package boundaries and `.bkit/core/engine/checks/` file placement
  - **READ:** `docs/security.md`: non-logging `parseJson` reads and symlink rejection
  - **READ:** `docs/testing.md`: unit tier isolation and `parseJson` invariant (`json-parse-owner.test.ts`)
  - **DONE WHEN:** `listMcpServers(cwd)` returns active entries across `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, enabled `.agents/plugins/<name>/mcp_config.json` and `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`, skips disabled entries, symlinked plugin paths and Codex `.tools.` subtables, `unlockedMcpServers(cwd)` flags account-wide remote URLs in Codex and Antigravity configs, `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG`, and all `detect.test.ts` cases pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `reads Antigravity global and enabled workspace-plugin mcp_config.json entries` fails on `listMcpServers` returning `[]` because neither Antigravity global nor `.agents/plugins/<name>/mcp_config.json` is read
    - `.bkit/core/engine/checks/tips/detect.test.ts` `skips disabled MCP entries across Antigravity, OpenCode and Codex` fails on `listMcpServers` including entries marked `disabled: true` or `enabled: false`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `skips disabled or symlinked Antigravity workspace plugins` fails on `listMcpServers` reading a plugin with `enabled: false` or not reading enabled plugins at all
    - `.bkit/core/engine/checks/tips/detect.test.ts` `ignores Codex [mcp_servers.<name>.tools.<tool>] subtables as server names` fails on `listMcpServers` returning a fake server name containing `.tools.`
    - `.bkit/core/engine/checks/tips/detect.test.ts` `flags unlocked remote MCP URLs in Codex and Antigravity configs` fails on `unlockedMcpServers` missing the Antigravity `serverUrl` / `url` entry

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Export `missingMcpHosts` and `codexUnapprovedMcpServers` in `detect.ts`
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.ts`: exports `missingMcpHosts(cwd, name)` (checking `detectInstalledHostModules(cwd)`, or `["claude"]` when empty, against `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`, and Antigravity global or enabled plugin `mcp_config.json`) and `codexUnapprovedMcpServers(cwd)` (returning enabled `[mcp_servers.<name>]` names in `.codex/config.toml` lacking `default_tools_approval_mode = "approve"`)
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.test.ts`: adds `missingMcpHosts` and `codexUnapprovedMcpServers` describe blocks
  - **READ:** `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts`: host sentinel detection for `claude`, `cursor`, `opencode`, `codex` and `antigravity`
  - **READ:** `docs/testing.md`: unit test conventions
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `missingMcpHosts(cwd, "serena")` returns only installed hosts missing `serena` (satisfying Antigravity from either global or enabled plugin `mcp_config.json`, and falling back to `["claude"]` when no host module is installed), `codexUnapprovedMcpServers(cwd)` returns enabled Codex servers without `default_tools_approval_mode = "approve"` while ignoring `.tools.` subtables and `enabled = false` servers, and all 6 new unit tests in `detect.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts reports only installed hosts that lack the server` fails on `missingMcpHosts` not being exported or not returning the missing installed hosts
    - `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json` fails on `missingMcpHosts` failing to clear `"antigravity"` when global or plugin `mcp_config.json` has the server
    - `.bkit/core/engine/checks/tips/detect.test.ts` `missingMcpHosts falls back to ["claude"] when no host module is installed and .mcp.json lacks the server` fails on `missingMcpHosts` not returning `["claude"]` for a hostless directory
    - `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers flags servers missing default_tools_approval_mode = "approve"` fails on `codexUnapprovedMcpServers` not returning servers that omit or set another approval mode
    - `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers passes servers with default_tools_approval_mode = "approve"` fails on `codexUnapprovedMcpServers` not returning `[]` for approved servers
    - `.bkit/core/engine/checks/tips/detect.test.ts` `codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys and disabled servers` fails on `codexUnapprovedMcpServers` misreading tool subtables or disabled servers

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Per-host MCP and launchd setup tips in `catalogue.ts`

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Check every installed host in the `serena` setup tip and resolve missing-host `ask` instructions
  - **UPDATE:** `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts`: updates `serena`'s `fires` to `!exists(cwd, ".serena/project.yml") || missingMcpHosts(cwd, "serena").length > 0` and adds `resolve(cwd)` naming only the hosts returned by `missingMcpHosts(cwd, "serena")` with their `scripts/serena/bkit-serena.*` targets (and `agy mcp add` for Antigravity), keeping `line` unchanged
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: adds multi-host `serena` firing, quiet and `resolve` unit cases
  - **READ:** `collectTips` in `.bkit/core/engine/checks/tips/index.ts`: how `resolve(cwd)` overrides `ask` and `steps`
  - **READ:** `docs/testing.md`: unit tier rules for `catalogue.test.ts`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `tip("serena").fires(cwd)` fires whenever any installed host lacks `serena` even if `.mcp.json` has it, goes quiet once `.serena/project.yml` and every installed host configure `serena`, `resolve(cwd).ask` names only the missing hosts, and all 4 new tests plus existing `catalogue.test.ts` cases pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena fires when an installed secondary host lacks serena even though .mcp.json has it` fails on `tip("serena").fires(cwd)` returning `false` as soon as `.mcp.json` declares `serena`
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena stays quiet when every installed host configures serena` fails on `tip("serena").fires(cwd)` returning `true` when Antigravity or Codex is the only host with `serena`
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena resolve names only the installed hosts still missing serena` fails on `tip("serena").resolve` being undefined and the static `ask` naming `.mcp.json` instead of the missing secondary hosts
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena fires on an Antigravity-only install until global or plugin mcp_config.json has serena` fails on `tip("serena").fires(cwd)` staying `true` after `serena` is added to Antigravity `mcp_config.json`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Add `codex-mcp-approval` and widen `mcp-scope` and `launchd` tips across hosts in `catalogue.ts`
  - **UPDATE:** `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts`: adds `codex-mcp-approval` (`workflows: ALL_WORKFLOWS`, `steps: "\`.bkit/providers.md\` § MCP servers."`, firing when `hosts(cwd).has("codex") && codexUnapprovedMcpServers(cwd).length > 0` with `resolve` naming the unapproved server names), updates `mcp-scope` `ask` and `steps` to name `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and `.agents/plugins/<name>/mcp_config.json`, and widens `launchd` `fires` on `darwin` (outside Cloud/CI) to `hosts(cwd).size > 0 && !exists(cwd, "scripts/launchd")`
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: adds unit cases for `codex-mcp-approval`, `mcp-scope` and `launchd`
  - **READ:** `.bkit/core/.bkit/providers.md`: `§ MCP servers — one source, three encodings` and `§ MCP project scope` headings verified by `catalogue.test.ts`
  - **READ:** `docs/testing.md`: `catalogue.test.ts` invariant checks
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `codex-mcp-approval` fires on Codex installs with unapproved MCP servers and stays quiet otherwise, `resolve` names the unapproved servers, `mcp-scope` fires on unlocked Antigravity plugin MCP URLs and names every host MCP config file in `ask`, `launchd` fires on `claude`-only and `codex`-only macOS installs without `scripts/launchd`, and all 5 new tests plus existing `catalogue.test.ts` invariant checks pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires on a Codex install with unapproved MCP servers and stays quiet without Codex` fails on `SETUP_TIPS` having no `codex-mcp-approval` entry
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval stays quiet once every Codex MCP server sets default_tools_approval_mode = "approve"` fails on `SETUP_TIPS` having no `codex-mcp-approval` entry
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval resolve names the unapproved Codex servers` fails on `SETUP_TIPS` having no `codex-mcp-approval` entry
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json and ask names every host MCP file` fails on `tip("mcp-scope").ask` omitting `.codex/config.toml` and `.agents/plugins/`
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `launchd tip fires on claude-only and codex-only macOS installs` fails on `tip("launchd").fires(cwd)` returning `false` when only `.claude/agents` or `.codex/agents` is installed

<!-- bkit:task 4 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Multi-host Serena snippets, tool templates and repository host configs

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Ship Codex, OpenCode and Antigravity Serena snippets, adopt them in `scripts/serena/`, and align `.serena/project.yml`, `.graphifyignore` and `bkit-launchd.env.example`
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.codex.toml`: copy-and-own Codex `[mcp_servers.serena]` snippet with `# Example. ... bkit install does not write this file` header, `/bin/bash -c` `$HOME/.local/bin/serena` → `/usr/local/bin/serena` → `PATH` fallback, `--context codex --project-from-cwd`, and `default_tools_approval_mode = "approve"`
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.opencode.json`: copy-and-own OpenCode `mcp.serena` (`type: "local"`) snippet with `/bin/bash -c` fallback and `--context ide --project-from-cwd`
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`: copy-and-own Antigravity `mcpServers.serena` snippet with `/bin/bash -c` fallback and `--context ide --project-from-cwd`
  - **CREATE:** `scripts/serena/bkit-serena.codex.toml`: byte-identical repo copy of `.bkit/templates/scripts/serena/bkit-serena.codex.toml`
  - **CREATE:** `scripts/serena/bkit-serena.opencode.json`: byte-identical repo copy of `.bkit/templates/scripts/serena/bkit-serena.opencode.json`
  - **CREATE:** `scripts/serena/bkit-serena.antigravity.json`: byte-identical repo copy of `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`: updates header comments to name all hosts and the sibling snippets
  - **UPDATE:** `scripts/serena/bkit-serena-mcp.sh`: byte-identical sync with `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`
  - **UPDATE:** `.bkit/templates/.serena/project.yml`: adds `".codex/**"` and `".agents/plugins/**"` to `ignored_paths`
  - **UPDATE:** `.serena/project.yml`: adds `".codex/**"`, `".agents/plugins/**"` and `".bkit/core/.agents/**"` to `ignored_paths`
  - **UPDATE:** `.bkit/templates/.graphifyignore`: adds `.agents/plugins/` under section 2 (`Agent harness`)
  - **UPDATE:** `.graphifyignore`: adds `.agents/plugins/` and `.bkit/core/.agents/`
  - **UPDATE:** `.bkit/templates/scripts/launchd/bkit-launchd.env.example`: names Claude desktop, Codex, Antigravity, OpenCode desktop and Cursor in the GUI-apps header comment
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: adds `identical` entries for `scripts/serena/bkit-serena.{codex.toml,opencode.json,antigravity.json}` and updates `.graphifyignore` and `.serena/project.yml` `bkit-only` `fill` / `with` anchors
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: adds unit assertions for the 4 Serena host snippets and the `.codex` / `.agents/plugins` ignore rules
  - **READ:** `.bkit/templates/scripts/serena/bkit-serena.mcp.json`: Claude snippet shape
  - **READ:** `docs/architecture.md`: `.bkit/templates/` and `scripts/` placement rules
  - **READ:** `docs/technology.md`: `bkit-` consumer naming convention (`branding.test.ts`)
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena.{codex.toml,opencode.json,antigravity.json}` and their `scripts/serena/` copies exist, `.serena/project.yml` and `.graphifyignore` (template and repo copy) exclude `.codex` and `.agents/plugins`, and `templates-content.test.ts`, `branding.test.ts` and `dogfood-templates.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity with PATH-independent lookup` fails on `bkit-serena.codex.toml`, `bkit-serena.opencode.json` and `bkit-serena.antigravity.json` being absent from `.bkit/templates/scripts/serena/`
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `excludes .codex and .agents/plugins from Serena and graphify ignore templates` fails on `.bkit/templates/.serena/project.yml` missing `".codex/**"` and `".agents/plugins/**"` and `.bkit/templates/.graphifyignore` missing `.agents/plugins/`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Align `bkit-serena.md` and `bkit-tavily.md` context templates, `.agents/context.md`, `.codex/config.toml` and `.opencode/opencode.json`
  - **UPDATE:** `.bkit/templates/context/bkit-serena.md`: checks `command -v uv >/dev/null 2>&1` inside the `command -v serena >/dev/null 2>&1 || { ... }` guard (printing `serena unavailable: uv not installed` to stderr and exiting 1 when `uv` is missing) and clarifies multi-host cloud and approval behavior
  - **UPDATE:** `.bkit/templates/context/bkit-tavily.md`: names Claude, Codex, Antigravity, Cursor and OpenCode web tools in the skip fallback message and prose
  - **UPDATE:** `.agents/context.md`: syncs the enabled `tavily` and `serena` blocks below `<!-- bkit:end -->` with the updated templates
  - **UPDATE:** `.codex/config.toml`: updates `[mcp_servers.serena]` `args` to check `$HOME/.local/bin/serena`, `/usr/local/bin/serena` and `PATH`, and sets `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` and `[mcp_servers.github]`
  - **UPDATE:** `.opencode/opencode.json`: updates `mcp.serena.command` to the `/bin/bash -c` three-step lookup matching `bkit-serena.opencode.json`
  - **UPDATE:** `.bkit/core/engine/audits/templates/context-templates.test.ts`: adds unit cases for `bkit-serena.md` missing-`uv` exit-1 diagnostic and `bkit-tavily.md` 5-host fallback wording
  - **UPDATE:** `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`: adds unit cases asserting `.codex/config.toml` and `.opencode/opencode.json` MCP parity
  - **READ:** `.mcp.json`: canonical `github` toolsets and `serena` server parity
  - **READ:** `docs/security.md`: no secret values in tracked host config files
  - **READ:** `docs/testing.md`: unit assertions for template and repo config parity
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `bkit-serena.md` exits 1 with `serena unavailable: uv not installed` on stderr when `serena` and `uv` are absent, `bkit-tavily.md` and `.agents/context.md` name all 5 host families in the web fallback, `.codex/config.toml` sets `default_tools_approval_mode = "approve"` on `serena` and `github` with `PATH`-independent `serena` lookup, `.opencode/opencode.json` matches `bkit-serena.opencode.json`, and `context-templates.test.ts` and `mcp-toolsets.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/context-templates.test.ts` `bkit-serena.md provision block fails cleanly with an unavailable message when uv is absent` fails on the `serena` provision block failing with raw shell exit 127 instead of printing `serena unavailable: uv not installed` and exiting 1
    - `.bkit/core/engine/audits/templates/context-templates.test.ts` `bkit-tavily.md fallback names every host family's web tools` fails on the `tavily` skip fallback omitting Codex and Antigravity
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .codex/config.toml sets default_tools_approval_mode = "approve" and PATH-independent serena lookup` fails on `.codex/config.toml` lacking `default_tools_approval_mode = "approve"` and `/usr/local/bin/serena` fallback
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command` fails on `.opencode/opencode.json` hardcoding `{env:HOME}/.local/bin/serena` without `/bin/bash -c` fallback

<!-- bkit:task 6 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Five-host documentation, compiled `dist/` and rendered mirrors

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Update canonical documentation in `.bkit/core/.bkit/`, `.bkit/core/.agents/`, `docs/setup.md` and `docs/testing.md`
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: updates `§ Serena — symbol lookup` (5-host `PATH`-independent setup, snippet paths, approval guidance, `agy mcp add`), `§ graphify — map` (5-host opt-in `graphify-mcp`), `§ Secrets sync — one source, every store` (remote-store scope across hosts) and `§ Launchd GUI environment` (all macOS GUI hosts and `bkit cursor` / `bkit opencode` / `bkit antigravity`)
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: updates `§ Permissions / auto-approve` MCP rows, `§ MCP servers — one source, three encodings` (keeps `### MCP servers` prefix while adding Codex `default_tools_approval_mode = "approve"` + `codex-mcp-approval` tip and Antigravity UI Permission Grants rows), and `§ MCP project scope` (adds `.codex/config.toml`, `.agents/plugins/<name>/mcp_config.json`, and global `~/.gemini/config/mcp_config.json` multi-project caveat), preserving `§ MCP config asymmetry — GitHub tracker`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: adds Antigravity subagent MCP inheritance bullet under `Language-server lookups`
  - **UPDATE:** `.bkit/core/.agents/context.md`: updates `§ Allowed MCP servers` to state that `mcp-servers` renders Claude, Cursor CLI and OpenCode rules while Codex uses `default_tools_approval_mode = "approve"` and Antigravity uses UI Permission Grants
  - **UPDATE:** `docs/setup.md`: updates `§ Troubleshooting` Dock token row to name `pnpm bkit cursor`, `pnpm bkit opencode` and `pnpm bkit antigravity`
  - **UPDATE:** `docs/testing.md`: adds `detect.test.ts` row and updates `catalogue.test.ts`, `templates-content.test.ts` and `mcp-toolsets.test.ts` scope rows
  - **READ:** `.bkit/authoring.md`: `§ All Agent-Read Files` and `§ Docs` authoring, notation and capital-word invariants
  - **DEPENDS ON:** 4, 6
  - **DONE WHEN:** every canonical doc update in `Documentation Updates` is written, `pnpm format:tables:check` and `pnpm bkit:lint:prose` pass on the edited docs, and `catalogue.test.ts` (`every docs pointer in steps resolves to a heading`) and `mcp-toolsets.test.ts` (`antigravity github MCP setup docs...`) pass
  - **TEST FIRST:** n/a — documentation updates only

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Rebuild `dist/`, re-render installed mirrors and refresh the capability register
  - **UPDATE:** `dist/cli.js`: rebuilt with the rest of `dist/` by `pnpm bkit:generate` (`pnpm build`)
  - **UPDATE:** `.bkit/templates.md`: re-rendered from `.bkit/core/.bkit/templates.md` by `pnpm bkit:generate` (`pnpm bkit upgrade`)
  - **UPDATE:** `.bkit/providers.md`: re-rendered from `.bkit/core/.bkit/providers.md` by `pnpm bkit:generate`
  - **UPDATE:** `.bkit/prompts.md`: re-rendered from `.bkit/core/.bkit/prompts.md` by `pnpm bkit:generate`
  - **UPDATE:** `.agents/context.md`: managed block re-rendered from `.bkit/core/.agents/context.md` while keeping the consumer section below `<!-- bkit:end -->`
  - **UPDATE:** `docs/capabilities.md`: generated symbol and module-edge region refreshed by `pnpm bkit:generate` (`pnpm bkit:graph:refresh`)
  - **UPDATE:** `DETAILS.md`: embedded packages diagram refreshed by `pnpm bkit:generate` (`pnpm bkit:graph:refresh`)
  - **READ:** `docs/capabilities.md`: generated `graphify:start` / `graphify:end` contract
  - **DEPENDS ON:** 2, 4, 6, 7
  - **DONE WHEN:** `pnpm bkit:generate` and `pnpm format:tables` exit 0, `node dist/cli.js check` prints `0 write(s) would occur`, `pnpm bkit:check:dist` and `pnpm bkit:graph:check` exit 0, and `node dist/cli.js tips` in this repository does not fire `serena` or `codex-mcp-approval`
  - **TEST FIRST:** n/a — build output, rendered mirrors and generated capability register from existing sources, no behaviour change

<!-- bkit:task 8 end -->

<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `pnpm bkit check` pass (`0 write(s) would occur`).
- [ ] **Test Synchronization:** no automated E2E suite exists in this repository (`docs/testing.md` § Tiers this project has); existing unit and template-audit suites (`dogfood-templates.test.ts`, `branding.test.ts`, `templates.test.ts`, `template-no-userpath.test.ts`) are updated alongside the templates.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts` from `dist/`, `vitest.setup.ts` isolates `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` per worker, and `pnpm bkit:check:dist` and `pnpm bkit:graph:check` exit 0.
- [ ] **Unit (`.bkit/core/engine/checks/tips/detect.test.ts`, `catalogue.test.ts`):** Antigravity global/plugin discovery, symlink and disabled-entry filtering, Codex `.tools.` subtables, `missingMcpHosts`, `codexUnapprovedMcpServers`, `serena`, `codex-mcp-approval`, `mcp-scope` and `launchd` unit cases pass in isolated `os.tmpdir()` directories.
- [ ] **Unit (`.bkit/core/engine/audits/templates/templates-content.test.ts`, `context-templates.test.ts`, `mcp-toolsets.test.ts`, `audits/repo/dogfood-templates.test.ts`):** 4-host Serena snippet guards, `.serena/project.yml` and `.graphifyignore` ignore rules, `bkit-serena.md` missing-`uv` diagnostic, `bkit-tavily.md` 5-host fallback, and live `.codex/config.toml` / `.opencode/opencode.json` parity checks pass.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a fresh temporary directory with `package.json`, run `node dist/cli.js install --claude --codex --antigravity --opencode=openrouter --tracker=github`, add `.serena/project.yml` and `serena` only to `.mcp.json`, run `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG="" node dist/cli.js tips --all`, and confirm `serena` fires naming Codex, Antigravity and OpenCode (omitting Claude).
- [ ] **Step 2:** Merge `scripts/serena/bkit-serena.codex.toml` (leaving off `default_tools_approval_mode` initially) into `.codex/config.toml`, run `node dist/cli.js tips --all`, and confirm `codex-mcp-approval` fires naming `serena`; restore `default_tools_approval_mode = "approve"` and confirm `codex-mcp-approval` disappears.
- [ ] **Step 3:** In this repository, run `node dist/cli.js check`, `node dist/cli.js doctor`, and `agy mcp list` to confirm zero drift and active Serena MCP registration on Antigravity alongside Claude, Codex and OpenCode.
