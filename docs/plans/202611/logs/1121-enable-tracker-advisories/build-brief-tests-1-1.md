# Brief: group 1 — Enable Antigravity tracker advisories, diagnostics, and session setup docs (tests)

Plan: Enable Antigravity Tracker Advisories, Diagnostics, and Session Setup Docs Implementation Plan

## Why and what

### Context & Goals

Gate `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts` on `detectInstalledHostModules(cwd).size > 0` instead of `.claude`/`.cursor` directory presence alone, summarize `.agents/plugins/bkit/agents/*.md` Google model pins in `bkit status` and add `agy` binary + `hooks.json` diagnostics to `bkit doctor` in `.bkit/core/engine/commands/install/doctor.ts`, and document `Antigravity session setup` in `.bkit/core/.bkit/prompts.md` while refreshing stale `SessionStart`, IDE + App 2.0 matcher, and hybrid `invoke_subagent` / `swarm` text in `manifest.ts`, `antigravity.ts`, `dist/`, and rendered mirrors.

**Related Issues:**

- [#1121 — Enable Antigravity tracker advisories, diagnostics, and session setup docs](https://github.com/cbartens/bkit/issues/1121)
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

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` fire on Antigravity-only installs (including `tracker-setup-github`, `tracker-setup-unknown`, and `github-project-board-sync-unconfigured`) and return `null` when no host is installed | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 1 |
| `bkit status` prints pinned Google models from `.agents/plugins/bkit/agents/*.md` and `bkit doctor` prints Antigravity diagnostics (`which agy` found / `NOT FOUND` and `.agents/plugins/bkit/hooks.json` presence) | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 2 |
| `antigravity-setup` advisory names `SessionStart`, IDE + App 2.0 matchers, and hybrid `invoke_subagent` / `swarm` delegation | Unit | `.bkit/core/engine/install/modules/antigravity.test.ts` | 3 |

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| `bkit antigravity` GUI launcher and tracker-MCP setup in `.bkit/core/.bkit/providers.md` | Already delivered in sibling issue and outside this issue's allowed file boundary | [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) |
| Antigravity 2.0 JSONL telemetry in `run-facts.ts`, `workflows.ts`, `telemetry.ts`, and `jsonl.md` | Separate telemetry surface handled in sibling Wave 2 work under the parent feature | [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |

## Where it fits

- Group 1: Enable Antigravity tracker advisories, diagnostics, and session setup docs — this group
  - TASK 1: Gate tracker and board-sync advisories on any installed host instead of Claude/Cursor only — open
  - TASK 2: Add Google model pin summary to `bkit status` and Antigravity diagnostics to `bkit doctor` — open
  - TASK 3: Add Antigravity session setup table in `prompts.md`, refresh stale `manifest.ts` / `antigravity.ts` text, and re-render mirrors — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Gate tracker and board-sync advisories on any installed host instead of Claude/Cursor only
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

- [ ] **TASK 2:** Add Google model pin summary to `bkit status` and Antigravity diagnostics to `bkit doctor`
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

- [ ] **TASK 3:** Add Antigravity session setup table in `prompts.md`, refresh stale `manifest.ts` / `antigravity.ts` text, and re-render mirrors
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

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` fire on Antigravity-only installs (including `tracker-setup-github`, `tracker-setup-unknown`, and `github-project-board-sync-unconfigured`) and return `null` when no host is installed | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 1 |
| `bkit status` prints pinned Google models from `.agents/plugins/bkit/agents/*.md` and `bkit doctor` prints Antigravity diagnostics (`which agy` found / `NOT FOUND` and `.agents/plugins/bkit/hooks.json` presence) | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 2 |
| `antigravity-setup` advisory names `SessionStart`, IDE + App 2.0 matchers, and hybrid `invoke_subagent` / `swarm` delegation | Unit | `.bkit/core/engine/install/modules/antigravity.test.ts` | 3 |

## Deviations

Allowed files: `.bkit/core/engine/checks/after/github.ts`, `.bkit/core/engine/checks/after/github.test.ts`, `.bkit/core/engine/commands/install/doctor.ts`, `.bkit/core/engine/commands/install/doctor.test.ts`, `.bkit/core/.bkit/prompts.md`, `.bkit/prompts.md`, `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/install/modules/antigravity.ts`, `.bkit/core/engine/install/modules/antigravity.test.ts`, plus generated `dist/**`, `.bkit/version`, `DETAILS.md`, `docs/capabilities.md`, and standard workflow plan/log/ledger files.
Off-limits: `.bkit/core/engine/commands/workflow/run-facts.ts`, `run-facts.test.ts`, `workflows.ts`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md`.
Verified sweep notes:
1. In `github.test.ts`, inspect existing fixtures that create a bare `.claude/` folder without `.claude/agents/` — update those fixtures (or verify `detectInstalledHostModules` markers) so `detectInstalledHostModules(cwd).size === 0` works cleanly with zero regressions.
2. In `doctor.ts` Task 2, focus `runDoctor` Antigravity diagnostics on `which agy` (printing `agy binary: NOT FOUND` cleanly without failing when absent) and `.agents/plugins/bkit/hooks.json` presence, and `runStatus` on reading `.agents/plugins/bkit/agents/*.md` Google model pins.
3. In `.bkit/core/.bkit/prompts.md`, keep prose concise (`pnpm bkit:text:ceiling check` and `vale`), with zero issue numbers or ledger keys in consumer docs.
