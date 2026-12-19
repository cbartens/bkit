# Enable Antigravity Tracker Advisories, Diagnostics, and Session Setup Docs Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Gate `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts` on `detectInstalledHostModules(cwd).size > 0` instead of `.claude`/`.cursor` directory presence alone, summarize `.agents/plugins/bkit/agents/*.md` Google model pins in `bkit status` and add `agy` binary + `hooks.json` diagnostics to `bkit doctor` in `.bkit/core/engine/commands/install/doctor.ts`, and document `Antigravity session setup` in `.bkit/core/.bkit/prompts.md` while refreshing stale `SessionStart`, IDE + App 2.0 matcher, and hybrid `invoke_subagent` / `swarm` text in `manifest.ts`, `antigravity.ts`, `dist/`, and rendered mirrors.

**Five-host parity follow-up (run 2, issue reopened 2026-12-18 under #1283):** Groups 1-2 above are completed history. Group 3 closes the three gaps that remain in `.bkit/core/engine/commands/install/doctor.ts` and `.bkit/core/.bkit/prompts.md`: (1) `runStatus` shows model pins for Claude Code (`.claude/agents/*.md`), Codex (`.codex/agents/*.toml`) and Cursor (`.cursor/agents/*.md`), matching what it already shows for OpenCode and Antigravity; (2) `runDoctor` runs host diagnostics for Claude Code, Codex and Cursor, matching OpenCode and Antigravity; (3) `.bkit/core/.bkit/prompts.md` gets `Cursor session setup` and `OpenCode session setup` tables beside the Claude, Codex and Antigravity ones. The `bkit claude` / `bkit codex` launchers in `launch.ts` are excluded (the owner declined them). Nothing is pushed or opened as a PR.

**Cursor CLI binary name (settled as far as the docs allow):** the official pages `https://cursor.com/docs/cli/overview` and `https://cursor.com/docs/cli/installation` were fetched on 2026-12-18. Both now answer with a permanent redirect to `https://docs.grok.com/build/...` ("Terminal UI overview | SpaceXSI Docs", the `grok` command), so they name no Cursor binary. The Cursor CLI product page `https://cursor.com/cli` (fetched the same day, title "Cursor CLI — Run Agents in Terminal, GitHub Actions and Automations & Scripts") shows a terminal demo that runs `agent`, and its install line is `curl -fsSL https://x.ai/cli/unified/install.sh | bash`, which does not name a binary either. In-repo, `.bkit/core/.bkit/providers.md` § Live checks writes `cursor-agent` and quotes the CLI's own message "Please run 'agent login' first". On this machine `cursor-agent` and `agent` are both symlinks to `~/.grok/bin/agent-host`. The docs therefore do not settle the name, so per Decision order step 3 the diagnostics check both names. [check this first] The owner confirms which name Cursor ships today; until then `bkit doctor` reports each of `cursor-agent` and `agent` on its own line.

**Related Issues:**

- [#1121 — Enable Antigravity tracker advisories, diagnostics, and session setup docs](https://github.com/cbartens/bkit/issues/1121)
- [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041)
- [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119)
- [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120)

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Repo has no host installed at all (`detectInstalledHostModules(cwd).size === 0`, including bare `.claude/` or `.cursor/` dirs without `agents/`) | `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` return `null` |
| Antigravity-only repo (`.agents/plugins/bkit/` sentinel present) with `--tracker=github` and no `bkit.tracker.github.project` | Both `tracker-setup-github` and `github-project-board-sync-unconfigured` fire |
| Antigravity-only repo with unknown `bkit.tracker.default` | `tracker-setup-unknown` blocker fires |
| `agy` CLI is not on `PATH` when `bkit doctor` runs on an Antigravity repo | `bkit doctor` prints `agy binary: NOT FOUND` cleanly without crashing or exiting non-zero |
| `.claude/` exists but `.claude/agents/` does not (Run 2) | `bkit status` still reports `claude:  INSTALLED` and its settings model, and the pin summary reads `model: none pinned in .claude/agents/` |
| A `.codex/agents/*.toml` carries a `model = "..."` line inside its `developer_instructions` text (Run 2) | Only the top-level `model` key before `developer_instructions` counts as a pin |
| Neither `cursor-agent` nor `agent` is on `PATH` when `bkit doctor` runs on a Cursor repo (Run 2) | Each name prints `NOT FOUND` on its own line; `bkit doctor` does not crash or exit non-zero |
| `claude`, `codex` or a host config file is missing when `bkit doctor` runs (Run 2) | The line says `NOT FOUND` or `ABSENT`; `bkit doctor` still exits 0 |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` fire on Antigravity-only installs (including `tracker-setup-github`, `tracker-setup-unknown`, and `github-project-board-sync-unconfigured`) and return `null` when no host is installed | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 1 |
| `bkit status` prints pinned Google models from `.agents/plugins/bkit/agents/*.md` and `bkit doctor` prints Antigravity diagnostics (`which agy` found / `NOT FOUND` and `.agents/plugins/bkit/hooks.json` presence) | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 2 |
| `antigravity-setup` advisory names `SessionStart`, IDE + App 2.0 matchers, and hybrid `invoke_subagent` / `swarm` delegation | Unit | `.bkit/core/engine/install/modules/antigravity.test.ts` | 3 |
| buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 4 |
| runStatus skips non-file md entries and non-directory agents path without crashing | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 5 |
| `bkit status` prints the pinned models from `.claude/agents/*.md` on the `claude:` line, keeping the settings model, and `model: none pinned in .claude/agents/` when the directory is absent | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 6 |
| `bkit status` prints the pinned models from `.cursor/agents/*.md` on the `cursor:` line | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 6 |
| `bkit status` prints the pinned models from the top-level `model` key of `.codex/agents/*.toml` on the `codex:` line and ignores a `model = ` line inside `developer_instructions` | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 6 |
| `bkit doctor` prints Claude diagnostics (`claude` found / `NOT FOUND`, `.claude/settings.json` presence) only when Claude is installed or `--claude` is passed | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 7 |
| `bkit doctor` prints Codex diagnostics (`codex` found / `NOT FOUND`, `.codex/hooks.json` and `.codex/config.toml` presence) only when Codex is installed or `--codex` is passed | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 7 |
| `bkit doctor` prints Cursor diagnostics (`cursor-agent` and `agent` each found / `NOT FOUND`, `.cursor/hooks.json` presence) only when Cursor is installed or `--cursor` is passed | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 7 |
| runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 10 |
| runDoctor prints codex host diagnostics when codex is installed | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 10 |

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| `bkit antigravity` GUI launcher and tracker-MCP setup in `.bkit/core/.bkit/providers.md` | Already delivered in sibling issue and outside this issue's allowed file boundary | [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) |
| Antigravity 2.0 JSONL telemetry in `run-facts.ts`, `workflows.ts`, `telemetry.ts`, and `jsonl.md` | Separate telemetry surface handled in sibling Wave 2 work under the parent feature | [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |
| `bkit claude` and `bkit codex` launchers in `.bkit/core/engine/commands/launch.ts` (Run 2) | The owner declined them for this issue | [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — post-install checks, CLI doctor/status commands, host plugin layout, and `dist/` mirror boundaries | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § Install Lifecycle (Three Phases), and § File placement | covered | None. |
| technology | `docs/technology.md` | yes — TypeScript engine compilation (`dist/`), Vitest unit conventions, Prettier table formatting, and Vale prose checks | `docs/technology.md` § Stack, § Build & Output, and § Conventions | covered | None. |
| security | `docs/security.md` | yes — subprocess execution without shell metacharacter interpolation (`spawnSync`) and secret-redaction rules in `doctor.ts` and advisories | `docs/security.md` § Secrets and § Shell Injection | covered | None. |
| testing | `docs/testing.md` | yes — Unit tier (`*.test.ts`), mocked `node:child_process` boundaries, and `pnpm bkit:test:file` | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, and § Running locally | covered | None. |
| observability | `docs/observability.md` | yes — `[bkit-doctor]` and `[bkit-status]` bracketed log-prefix contract and Phase 3 advisory output | `docs/observability.md` § Log Format and § Advisory Checklist Output | covered | None. |
| capabilities | `docs/capabilities.md` | yes — check single-owner register and module dependency graph before wiring `detectInstalledHostModules` into `github.ts` | `docs/capabilities.md` § Register and § Architecture — modules | covered | Refresh `docs/capabilities.md` via `pnpm bkit:graph:refresh` when `graphify` is installed in `TASK 3`. |
| prompts | `.bkit/prompts.md` | yes — orchestrator session model and effort setup tables per tier-1 host | `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands) | partial | Add `Antigravity session setup` table in `.bkit/core/.bkit/prompts.md` and mirror to `.bkit/prompts.md` via `bkit upgrade` in `TASK 3`. |
| authoring | `.bkit/authoring.md` | yes — authoring, notation, `prettier-ignore` table rules, and no internal labels in consumer-shipped docs | `.bkit/authoring.md` § All Agent-Read Files, § Docs, and § Before You Save | covered | None. |
| data-schema | `docs/data-schema.md` | no — no database, ledger, or outbox schema change | `docs/data-schema.md` § Overview | covered | Not applicable — no schema change. |
| design | `docs/design.md` | no — CLI, post-install check, and markdown doc change with no UI surface | `none` | none | Not applicable — no UI. |
| deployments | `docs/deployments.md` | no — no CI workflow, branch protection, or release pipeline change | `none` | none | Not applicable — no CI or release change. |
| setup | `docs/setup.md` | no — contributor local prerequisites and `.bkit/.env` keys do not change | `none` | none | Not applicable — no local setup prerequisite change. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Installed-host gating for tracker setup and GitHub Projects v2 board-sync advisories | `.bkit/core/engine/checks/after/github.ts` | `git grep -n "detectInstalledHostModules\|buildTrackerSetupAdvisory\|buildGithubProjectAdvisory" .bkit/core/engine/`, `docs/capabilities.md` § Architecture — modules | `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts` and `buildTrackerSetupAdvisory` / `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts` — `hosts.ts` already detects all five hosts including Antigravity plugin sentinels | EXTEND | Replace the `.claude`/`.cursor` existence guards in `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` with `detectInstalledHostModules(cwd).size === 0`, and update bare `.claude`/`.cursor` fixtures in `github.test.ts` to create `agents/`. |
| Antigravity Google model pin summary in `bkit status` and Antigravity host diagnostics in `bkit doctor` | `.bkit/core/engine/commands/install/doctor.ts` | `git grep -n "readOpencodeModelPins\|formatOpencodeModelPins\|runStatus\|runDoctor" .bkit/core/engine/` | `readOpencodeModelPins`, `formatOpencodeModelPins`, `runStatus`, and `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts` — already parse frontmatter `model:` pins from an agents directory and probe host binaries via `spawnSync("which", ...)` | EXTEND | Generalize the agent-directory frontmatter `model:` pin reader/formatter in `doctor.ts` to summarize `.agents/plugins/bkit/agents/*.md` in `runStatus`, and add an `antigravity host diagnostics` block (`which agy` and `.agents/plugins/bkit/hooks.json`) in `runDoctor`. |
| Antigravity session setup documentation and accurate `ANTIGRAVITY_MANIFEST` / `antigravity-setup` advisory descriptions | `.bkit/core/.bkit/prompts.md` | `git grep -n "session setup\|ANTIGRAVITY_MANIFEST\|antigravity-setup" .bkit/core/` | `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands), `ANTIGRAVITY_MANIFEST` in `.bkit/core/engine/install/manifest.ts`, and `runAntigravityModule` in `.bkit/core/engine/install/modules/antigravity.ts` | EXTEND | Add the `Antigravity session setup` table beside `Claude session setup` and `Codex session setup` in `.bkit/core/.bkit/prompts.md`, refresh stale comments and advisory prose in `manifest.ts` and `antigravity.ts`, and rebuild `dist/` and mirrors. |
| Pinned-model summary in `bkit status` for Claude Code, Codex and Cursor (Run 2) | `.bkit/core/engine/commands/install/doctor.ts` | `git grep -n "readAgentModelPins\|formatAgentModelPins" .bkit/core/engine/`; read `.claude/agents`, `.codex/agents`, `.cursor/agents` file heads; `docs/capabilities.md` | `readAgentModelPins` and `formatAgentModelPins` in `.bkit/core/engine/commands/install/doctor.ts` — already read `model:` from `.md` frontmatter and serve OpenCode and Antigravity; Claude and Cursor agent files use the same `model:` frontmatter key; Codex agent files are `.toml` with a top-level `model = "..."` line | EXTEND | Reuse `readAgentModelPins` / `formatAgentModelPins` for `.claude/agents` and `.cursor/agents`, and add a `.toml` branch to `readAgentModelPins` for `.codex/agents`. No new file. |
| Host diagnostics in `bkit doctor` for Claude Code, Codex and Cursor (Run 2) | `.bkit/core/engine/commands/install/doctor.ts` | `git grep -n "which\|host diagnostics" .bkit/core/engine/commands/install/doctor.ts`; `git grep -n "host diagnostics\|agy binary" -- .bkit/core/.bkit docs` | The `opencode host diagnostics` and `antigravity host diagnostics` blocks in `runDoctor` — both probe a binary with `spawnSync("which", ...)` and report config-file presence; `.bkit/core/.bkit/install.md` § `bkit doctor` bullet list names the Antigravity check | EXTEND | Add three sibling blocks in `runDoctor`, extracting one small binary-probe helper in the same file if it keeps the blocks short; update the `install.md` bullet to name all hosts. No new file. |
| Cursor and OpenCode session-setup tables | `.bkit/core/.bkit/prompts.md` | `git grep -ln "session setup"`; read `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands); `opencode --help`, `opencode run --help`, `agent --help` | `Claude session setup`, `Codex session setup` and `Antigravity session setup` blocks in `.bkit/core/.bkit/prompts.md` § Orchestrators (slash commands) | EXTEND | Add two sibling blocks after the Antigravity one, using the existing orchestrator model table's `Cursor` and `OpenCode Zen` / `OpenCode Go` / `OpenRouter` / `Ollama` cells. No new file. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Enable Antigravity tracker advisories, diagnostics, and session setup docs

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Gate tracker and board-sync advisories on any installed host instead of Claude/Cursor only
  - **READ:** `buildTrackerSetupAdvisory` in `.bkit/core/engine/checks/after/github.ts`: current `.claude` and `.cursor` existence guard and tracker setup branches
  - **READ:** `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts`: current `.claude` and `.cursor` existence guard and Projects v2 board-sync checks
  - **READ:** `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts`: canonical installed-host detection across Claude, Cursor, OpenCode, Codex, and Antigravity
  - **READ:** `.bkit/core/engine/checks/after/github.test.ts`: existing bare `.claude` and `.cursor` directory fixtures in `buildGithubProjectAdvisory` and `buildTrackerSetupAdvisory` suites
  - **READ:** § Package boundaries in `docs/architecture.md`: ownership boundaries between `checks/after/` and `install/`
  - **READ:** § Running locally in `docs/testing.md`: unit test conventions and `pnpm bkit:test:file` runner
  - **UPDATE:** `buildTrackerSetupAdvisory` in `.bkit/core/engine/checks/after/github.ts`: import `detectInstalledHostModules` from `../../install/hosts.js`, replace the `.claude` / `.cursor` guard with `if (detectInstalledHostModules(cwd).size === 0) return null;`, and update its docstring
  - **UPDATE:** `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts`: replace the `.claude` / `.cursor` guard with `if (detectInstalledHostModules(cwd).size === 0) return null;` and update its docstring
  - **UPDATE:** `.bkit/core/engine/checks/after/github.test.ts`: update existing bare `.claude` and `.cursor` fixtures (`lines 240, 526, 594`) to create `.claude/agents` and `.cursor/agents` without modifying planned `TEST FIRST` cases
  - **DONE WHEN:** `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` fire whenever `detectInstalledHostModules(cwd).size > 0` (including Antigravity-only installs for `tracker-setup-github`, `tracker-setup-unknown` blocker, and `github-project-board-sync-unconfigured`, as well as Codex-only and OpenCode-only installs), return `null` when `detectInstalledHostModules(cwd).size === 0`, and `pnpm bkit:test:file .bkit/core/engine/checks/after/github.test.ts` exits 0 with zero regressions
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory fires for antigravity-only install` fails on returning `null` when only `.agents/plugins/bkit/` is present
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory fires for antigravity-only install` fails on returning `null` when only `.agents/plugins/bkit/` is present

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Add Google model pin summary to `bkit status` and Antigravity diagnostics to `bkit doctor`
  - **READ:** `readOpencodeModelPins` in `.bkit/core/engine/commands/install/doctor.ts`: frontmatter `model:` pin aggregation and sorting
  - **READ:** `formatOpencodeModelPins` in `.bkit/core/engine/commands/install/doctor.ts`: single-pin, multi-pin, and empty-directory formatting
  - **READ:** `runStatus` in `.bkit/core/engine/commands/install/doctor.ts`: read-only host status reporting for OpenCode and Antigravity
  - **READ:** `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts`: existing `opencode host diagnostics` binary check pattern
  - **READ:** `ANTIGRAVITY_AGENTS_DIR` in `.bkit/core/engine/install/modules/antigravity.ts`: canonical `.agents/plugins/bkit/agents` path
  - **READ:** `ANTIGRAVITY_PLUGIN_DIR` in `.bkit/core/engine/install/modules/antigravity.ts`: canonical `.agents/plugins/bkit` plugin root
  - **READ:** `.bkit/core/engine/commands/install/doctor.test.ts`: existing `runStatus` and `readOpencodeModelPins` unit test suites
  - **READ:** § Shell Injection in `docs/security.md`: non-throwing `spawnSync` subprocess guidance
  - **READ:** § Log Format in `docs/observability.md`: `[bkit-doctor]` and `[bkit-status]` bracketed prefix contract
  - **UPDATE:** `runStatus` in `.bkit/core/engine/commands/install/doctor.ts`: generalize agent-directory frontmatter `model:` pin reading and formatting (keeping `readOpencodeModelPins` and `formatOpencodeModelPins` exported intact) so `bkit status` summarizes `.agents/plugins/bkit/agents/*.md` Google model pins as `INSTALLED  (provider: google / models: ...)` (or `model: ...` / `model: none pinned in .agents/plugins/bkit/agents/`)
  - **UPDATE:** `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts`: add an `--- antigravity host diagnostics ---` block when `antigravityPresent || modules.has("antigravity")` that probes `which agy` via `spawnSync` (printing `agy binary: FOUND (<path>)` when found and `agy binary: NOT FOUND (install Antigravity CLI or add agy to PATH)` cleanly without throwing or failing when absent) and reports `.agents/plugins/bkit/hooks.json` presence (`PRESENT` vs `ABSENT`)
  - **UPDATE:** `.bkit/core/engine/commands/install/doctor.test.ts`: support `runDoctor` unit tests with mocked `node:child_process` alongside `runStatus` tests
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit status` summarizes `.agents/plugins/bkit/agents/*.md` Google model pins under `provider: google / ...`, `bkit doctor` prints `--- antigravity host diagnostics ---` reporting `which agy` (`FOUND` or `agy binary: NOT FOUND` without crashing or exiting non-zero) and `.agents/plugins/bkit/hooks.json` presence, and `pnpm bkit:test:file .bkit/core/engine/commands/install/doctor.test.ts` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus summarizes antigravity google model pins` fails on missing model pin summary in `antigravity:` line
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints antigravity host diagnostics when antigravity is installed` fails on missing antigravity diagnostics output

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Add Antigravity session setup table in `prompts.md`, refresh stale `manifest.ts` / `antigravity.ts` text, and re-render mirrors
  - **READ:** § Orchestrators (slash commands) in `.bkit/core/.bkit/prompts.md`: `Claude session setup` and `Codex session setup` tables and orchestrator model table
  - **READ:** `ANTIGRAVITY_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: current comments on `hooks.json`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`, `bkit-guardrails.cjs`, and `bkit-rules.cjs`
  - **READ:** `runAntigravityModule` in `.bkit/core/engine/install/modules/antigravity.ts`: module header comments, `antigravity-setup` advisory, and `antigravity-codex-skill-overlap` advisory
  - **READ:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts`: canonical hybrid `invoke_subagent` and `swarm` delegation rules (read-only)
  - **READ:** `.bkit/shared/.agents/plugins/bkit/hooks.json`: canonical `SessionStart` and `PreToolUse` IDE + App 2.0 tool matchers (read-only)
  - **READ:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs`: `SessionStart` `injectSteps` advisory behaviour and `PreToolUse` fallback (read-only)
  - **READ:** § All Agent-Read Files in `.bkit/authoring.md`: concise prose, table formatting, and zero internal issue or ledger labels in consumer-shipped docs
  - **READ:** § Build & Output in `docs/technology.md`: `dist/` compilation and mirror regeneration rules
  - **READ:** `docs/capabilities.md`: generated module dependency graph refreshed when `graphify` is installed
  - **UPDATE:** § Orchestrators (slash commands) in `.bkit/core/.bkit/prompts.md`: add concise, Vale-clean `**Antigravity session setup:**` lead-in and `<!-- prettier-ignore -->` table covering `agy --model gemini-4-neon-medium` (`bkit-design`, `bkit-plan`, `bkit-debug`), `agy --model gemini-4-carbon-medium` (`bkit-build`, `bkit-ship`), Antigravity App 2.0 chat model selector at `medium` thinking, and hybrid `invoke_subagent` (`Model: "inherit"`) / `swarm` (`model: "<model>-<effort>"`, never `Model: "pro"`) delegation, with zero issue numbers or ledger keys
  - **UPDATE:** `ANTIGRAVITY_MANIFEST` in `.bkit/core/engine/install/manifest.ts`: refresh comments on `hooks.json`, `bkit-gateguard.cjs`, `bkit-readguard.cjs`, `bkit-guardrails.cjs`, and `bkit-rules.cjs` to describe `SessionStart` (`injectSteps` rules injection with `PreToolUse` fallback) and IDE + App 2.0 `PreToolUse` matchers (`write_to_file|replace_file_content|multi_replace_file_content|write_file|edit_file` and `view_file|read_file|run_command`)
  - **UPDATE:** `runAntigravityModule` in `.bkit/core/engine/install/modules/antigravity.ts`: update module comments and the `antigravity-setup` advisory (plus `antigravity-codex-skill-overlap` tool list) to describe hybrid `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) delegation alongside `SessionStart` and IDE + App 2.0 hook matchers
  - **UPDATE:** `.bkit/core/engine/install/modules/antigravity.test.ts`: assert that the `antigravity-setup` advisory describes `SessionStart`, IDE + App 2.0 tool matchers, and hybrid `invoke_subagent` / `swarm` delegation
  - **UPDATE:** `.bkit/prompts.md`: rebuild `dist/` via `pnpm build`, re-render mirrors (`.bkit/prompts.md`, `.bkit/version`) via `pnpm bkit upgrade`, and refresh `docs/capabilities.md` via `pnpm bkit:graph:refresh` when `graphify` is available
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `.bkit/core/.bkit/prompts.md` and `.bkit/prompts.md` carry the Vale-clean `Antigravity session setup` table with zero internal labels, `ANTIGRAVITY_MANIFEST` comments and the `antigravity-setup` advisory accurately describe `SessionStart`, IDE + App 2.0 matchers, and hybrid `invoke_subagent` / `swarm` delegation, `dist/` (and `docs/capabilities.md` when `graphify` is installed) are current, and `pnpm bkit:test:file .bkit/core/engine/install/modules/antigravity.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts`, `pnpm format:tables:check`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`, and `pnpm bkit check` exit 0
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/antigravity.test.ts` `antigravity-setup advisory describes SessionStart and hybrid swarm delegation` fails on advisory omitting `swarm`

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** `buildGithubProjectAdvisory` permanently false-positives on configured non-Claude installs without root `.mcp.json`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/github.ts:193` · **Round:** 1
  - **DONE WHEN:** `buildGithubProjectAdvisory` stores `const hosts = detectInstalledHostModules(cwd);` and treats `detectProjectsToolset(cwd) === "unknown"` as satisfied when `!hosts.has("claude")` (since only `--claude` creates root `.mcp.json`, per `.bkit/providers.md` § MCP server config), returning `null` for Antigravity-only, Codex-only, OpenCode-only, and Cursor-only installs that configure a valid `bkit.tracker.github.project` URL without root `.mcp.json`, while still firing on absent or invalid `bkit.tracker.github.project`, explicit stale `.mcp.json` files omitting `projects` (`toolset === "missing"`), and Claude installs without `.mcp.json`, with `dist/checks/after/github.js` rebuilt in sync.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json` fails on returning `github-project-board-sync-unconfigured` with an empty missing list when `.agents/plugins/bkit/agents/`, `.codex/agents/`, or `.opencode/agents/` is installed with a valid `bkit.tracker.github.project` URL and no root `.mcp.json`

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** `readAgentModelPins` crashes `bkit status` with unhandled `EISDIR`/`ENOENT`/`ENOTDIR` on non-file `.md` entries or non-directory `agents` path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/doctor.ts:36` · **Round:** 1
  - **DONE WHEN:** `readAgentModelPins` checks that `agentsDir` is an existing directory before calling `fs.readdirSync` (returning `[]` otherwise), skips non-file entries (such as `.md` subdirectories) and dangling or unreadable `.md` symlinks/files without throwing, and still summarizes all readable regular `.md` model pins (matching `runStatus`'s best-effort read-only contract in `docs/observability.md`), with `dist/commands/install/doctor.js` rebuilt in sync.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus skips non-file md entries and non-directory agents path without crashing` fails on throwing unhandled `EISDIR`, `ENOENT`, or `ENOTDIR` when `.agents/plugins/bkit/agents/` contains a `.md` subdirectory or dangling `.md` symlink, or when `.agents/plugins/bkit/agents` is a regular file

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Five-host parity for `bkit status`, `bkit doctor` and session setup docs (run 2)

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Show agent model pins for Claude Code, Codex and Cursor in `bkit status`
  - **READ:** `readAgentModelPins` in `.bkit/core/engine/commands/install/doctor.ts`: the shared `.md` frontmatter pin reader, with `formatAgentModelPins` as its formatter (the `.md`-only filter is on `name.endsWith(".md")`)
  - **READ:** `runStatus` in `.bkit/core/engine/commands/install/doctor.ts`: the `claude`, `cursor` and `codex` status lines (Claude reads `settings.model` only, Cursor prints no model, Codex prints `provider: openai` with no pins)
  - **READ:** `parseFrontmatter` in `.bkit/core/engine/render/hosts.ts`: the frontmatter parser `readAgentModelPins` already uses
  - **READ:** `.claude/agents/bkit-audit-generate.md`: a frontmatter `model:` line (`claude-opus-5-5`)
  - **READ:** `.cursor/agents/bkit-audit-generate.md`: a frontmatter `model:` line (`cursor-grok-4.5-high`)
  - **READ:** `.codex/agents/bkit-audit-generate.toml`: a top-level `model = "gpt-6.1-sol"` line before `developer_instructions = """`
  - **READ:** `.bkit/core/engine/commands/install/doctor.test.ts`: the `runStatus` suites, `writeAntigravityAgent` helper and the existing claude and codex assertions that must keep passing (`claude:  absent`, `claude-opus-4-8`, `codex:   absent`)
  - **READ:** § Log Format in `docs/observability.md`: the `[bkit-status]` prefix contract
  - **UPDATE:** `readAgentModelPins` in `.bkit/core/engine/commands/install/doctor.ts`: accept a file kind (`.md` frontmatter, the default, or `.toml`); for `.toml` read the top-level `model = "<id>"` line from the text before the first `developer_instructions` line, so a `model = ` line inside the `developer_instructions` text is ignored; keep the directory, non-file and unreadable-file guards from TASK 5
  - **UPDATE:** `runStatus` in `.bkit/core/engine/commands/install/doctor.ts`: print `claude:  INSTALLED  (provider: anthropic / <settings model or "claude (default)">; <pins from .claude/agents>)`, `cursor:  INSTALLED  (provider: cursor / <pins from .cursor/agents>)` and `codex:   INSTALLED  (provider: openai / <pins from .codex/agents>)`, each pin text from `formatAgentModelPins` (`model: <id>`, `models: <id> (N agents), ...` or `model: none pinned in <dir>/`); keep each `absent` line and the `Installed hosts:` summary unchanged
  - **UPDATE:** `.bkit/core/engine/commands/install/doctor.test.ts`: add the three tests below with `.claude/agents/*.md`, `.cursor/agents/*.md` and `.codex/agents/*.toml` fixtures; leave existing assertions as they are
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `runStatus` prints the pinned models on the `claude:`, `cursor:` and `codex:` lines, reads Codex pins only from the top-level `model` key, keeps `claude-opus-4-8` from `.claude/settings.json` on the claude line, and `pnpm bkit:test:file .bkit/core/engine/commands/install/doctor.test.ts` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus summarizes claude agent model pins` fails on the claude line showing only "claude-opus-4-8" with no "claude-opus-5-5 (2 agents)" pin list, and on no "model: none pinned in .claude/agents/" when `.claude/agents/` is absent
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus summarizes cursor agent model pins` fails on the cursor line ending at "INSTALLED" with no "provider: cursor / models:" pin list
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus summarizes codex agent model pins from toml` fails on the codex line printing only "provider: openai" with no pin list, and on a counted pin for the `model = "ignored-model"` line inside `developer_instructions`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Add Claude Code, Codex and Cursor host diagnostics to `bkit doctor`
  - **READ:** `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts`: the `opencode host diagnostics` and `antigravity host diagnostics` blocks, the `installedModules` set and the dynamic `import("node:child_process")` with `spawnSync("which", ...)`
  - **READ:** `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts`: `claude`, `cursor` and `codex` are detected by `.claude/agents`, `.cursor/agents` and `.codex/agents`
  - **READ:** `.bkit/core/engine/commands/install/doctor.test.ts`: the `runDoctor — antigravity host diagnostics` suite, its `spawnSync` mock and `mockWhichAgy` helper
  - **READ:** `.codex/hooks.json`: one of the config files the new Codex block checks for presence (as are `.claude/settings.json`, `.codex/config.toml` and `.cursor/hooks.json`)
  - **READ:** § Shell Injection in `docs/security.md`: non-throwing `spawnSync` with an argument array, never a shell string
  - **READ:** § Diagnose drift without running install in `.bkit/core/.bkit/install.md`: the `bkit doctor` bullet list that names the Antigravity check
  - **READ:** § All Agent-Read Files in `.bkit/core/.bkit/authoring.md`: the first of the two sections `.bkit/*.md` takes under § Which Sections Apply (the other is § Docs)
  - **UPDATE:** `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts`: add `--- claude host diagnostics ---` (when `installedModules.has("claude") || modules.has("claude")`; `claude binary: FOUND (<path>)` or `NOT FOUND (install Claude Code or add claude to PATH)`; `.claude/settings.json: PRESENT` or `ABSENT (run: bkit install --claude)`), `--- codex host diagnostics ---` (same gate for `codex`; `codex binary: ...`; `.codex/hooks.json` and `.codex/config.toml` each `PRESENT` or `ABSENT (run: bkit install --codex)`) and `--- cursor host diagnostics ---` (same gate for `cursor`; one line each for `cursor-agent binary: ...` and `agent binary: ...`, because the docs do not settle the name; `.cursor/hooks.json: PRESENT` or `ABSENT (run: bkit install --cursor)`); probe through `spawnSync("which", [name])`, extracting one small helper in the same file when it keeps the five blocks short, and never throw or change the exit code when a binary or file is absent; leave the OpenCode and Antigravity output lines unchanged
  - **UPDATE:** `.bkit/core/.bkit/install.md`: replace the single Antigravity diagnostics bullet under the line "Use `bkit doctor` to:" with one bullet naming the host diagnostics for every installed host (binary on `PATH` plus config or hook file presence), with no issue numbers or ledger keys
  - **UPDATE:** `.bkit/core/engine/commands/install/doctor.test.ts`: add a sibling `which` mock helper that takes a map of binary name to path, and the three tests below; leave `runDoctor prints antigravity host diagnostics when antigravity is installed` and `mockWhichAgy` as they are
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `bkit doctor` prints a diagnostics block for each of Claude Code, Codex and Cursor only when that host is installed or its module flag is passed, reports `FOUND` or `NOT FOUND` and `PRESENT` or `ABSENT` without throwing, `.bkit/core/.bkit/install.md` names all hosts' diagnostics, and `pnpm bkit:test:file .bkit/core/engine/commands/install/doctor.test.ts` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints claude host diagnostics when claude is installed` fails on no "--- claude host diagnostics ---" block, no "claude binary: FOUND (/usr/local/bin/claude)" line and no `.claude/settings.json` presence line, and on the block appearing in an empty repo
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints codex host diagnostics when codex is installed` fails on no "--- codex host diagnostics ---" block, and on no separate `PRESENT` / `ABSENT` line for each of `.codex/hooks.json` and `.codex/config.toml`
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints cursor host diagnostics when cursor is installed` fails on no "--- cursor host diagnostics ---" block, and on "cursor-agent binary: NOT FOUND" and "agent binary: FOUND (/usr/local/bin/agent)" not printing as two separate lines when only `agent` is on `PATH`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Add `Cursor session setup` and `OpenCode session setup` tables to `prompts.md`
  - **READ:** § Orchestrators (slash commands) in `.bkit/core/.bkit/prompts.md`: the orchestrator model table (`Cursor`, `OpenRouter`, `Ollama`, `OpenCode Zen`, `OpenCode Go` columns), the Rule bullets on Cursor effort suffixes, and the `Claude`, `Codex` and `Antigravity session setup` blocks as the shape to copy
  - **READ:** `.bkit/core/.bkit/providers.md`: the live-checks table with the verified `opencode run --standalone --auto -m opencode/big-pickle` command and the `cursor-agent` row
  - **READ:** `.cursor/agents/bkit-audit-generate.md`: the frontmatter `model:` and `effort:` pins that win over the session level for subagents
  - **READ:** § Docs in `.bkit/core/.bkit/authoring.md`: the second of the two sections `.bkit/*.md` takes, plus § All Agent-Read Files for the notation, no-internal-labels and plain-sentence rules
  - **UPDATE:** § Orchestrators (slash commands) in `.bkit/core/.bkit/prompts.md`: after the `Antigravity session setup` table and before `## Design Phase`, add `**Cursor session setup:**` (a lead-in saying the orchestrator runs on the session model and each `.cursor/agents/*.md` `model:` and `effort:` pin wins for subagents, then a `<!-- prettier-ignore -->` `Goal | How` table: select `cursor-grok-4.5-high` in the Cursor chat model picker before the first prompt then run `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, `/bkit-ship`; the manager uses the same ID because effort sits in the ID suffix; a CLI row naming `--model` only if `agent --help` prints it, using the binary name the owner confirms, else both `cursor-agent` and `agent`) and `**OpenCode session setup:**` (a lead-in saying the orchestrator runs on the session model and each `.opencode/agents/*.md` `model:` pin wins for subagents, then a table: the model per installed provider taken from the `OpenRouter`, `Ollama`, `OpenCode Zen` and `OpenCode Go` cells, set in the OpenCode TUI model picker or `opencode.json` top-level `model`; a CLI row for `-m provider/model` only as far as the output of `opencode --help` and `opencode run --help` prints it (run those two, and `agent --help`, before writing; run no command that needs a login); no manager raise, as the model table already says)
  - **DONE WHEN:** `.bkit/core/.bkit/prompts.md` carries `**Cursor session setup:**` and `**OpenCode session setup:**` tables beside the three existing ones, every flag, model ID and path in them appears in the command output or file the task read, there are zero issue numbers or ledger keys, and `pnpm format:tables:check`, `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` exit 0 [check this first] — if the ceiling check fails on the added words, the build stops and reports it, because only the owner runs `pnpm bkit:text:ceiling update`
  - **TEST FIRST:** n/a — a docs-only change to `.bkit/core/.bkit/prompts.md`, checked by the format, prose and ceiling commands in DONE WHEN

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Rebuild `dist/` and re-render the mirrors
  - **READ:** § Build & Output in `docs/technology.md`: `dist/` compilation and mirror regeneration rules
  - **READ:** `docs/capabilities.md`: the generated module graph, refreshed only when `graphify` is installed
  - **UPDATE:** `dist/commands/install/doctor.js`: rebuild with `pnpm build` so it matches `.bkit/core/engine/commands/install/doctor.ts`
  - **UPDATE:** `.bkit/prompts.md`: re-render from `.bkit/core/.bkit/prompts.md` with `pnpm bkit upgrade`
  - **UPDATE:** `.bkit/install.md`: re-render from `.bkit/core/.bkit/install.md` with `pnpm bkit upgrade`
  - **UPDATE:** `docs/capabilities.md`: run `pnpm bkit:graph:refresh` only when `graphify` is available
  - **DEPENDS ON:** 6, 7, 8
  - **DONE WHEN:** `dist/commands/install/doctor.js` contains `cursor-agent`, `.bkit/prompts.md` contains `Cursor session setup` and `OpenCode session setup`, `.bkit/install.md` carries the all-hosts doctor bullet, and `pnpm bkit:test:file .bkit/core/engine/commands/install/doctor.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` and `pnpm bkit check` exit 0
  - **TEST FIRST:** n/a — a build and mirror re-render with no behaviour change of its own; the behaviour is covered by the TASK 6 and TASK 7 tests

<!-- bkit:task 9 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** On every correct Codex install, `bkit doctor` prints `.codex/config.toml: ABSENT (run: bkit install --codex)`, and running that command never creates the file, so an install agent re-runs install in a loop
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/doctor.ts:366` · **Round:** 1
  - **DONE WHEN:** no `runDoctor` line tells the user to run `bkit install --codex` for `.codex/config.toml`, every file the Codex block checks is one that `bkit install --codex` writes (`.codex/hooks.json` keeps `ABSENT (run: bkit install --codex)`), the planned test `runDoctor prints codex host diagnostics when codex is installed` is taken over to match, `.bkit/core/.bkit/install.md` stays true, and `dist/commands/install/doctor.js` is rebuilt in sync
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml` fails on printing `.codex/config.toml: ABSENT (run: bkit install --codex)` when `.codex/agents/` and `.codex/hooks.json` exist and `.codex/config.toml` does not
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints codex host diagnostics when codex is installed` fails on expecting `.codex/config.toml: ABSENT (run: bkit install --codex)` when `.codex/config.toml` is absent

<!-- bkit:task 10 end -->
<!-- bkit:group 4 end -->
