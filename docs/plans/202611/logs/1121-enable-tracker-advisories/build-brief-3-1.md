# Brief: group 3 — Five-host parity for `bkit status`, `bkit doctor` and session setup docs (run 2)

Plan: Enable Antigravity Tracker Advisories, Diagnostics, and Session Setup Docs Implementation Plan

## Why and what

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| `bkit antigravity` GUI launcher and tracker-MCP setup in `.bkit/core/.bkit/providers.md` | Already delivered in sibling issue and outside this issue's allowed file boundary | [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) |
| Antigravity 2.0 JSONL telemetry in `run-facts.ts`, `workflows.ts`, `telemetry.ts`, and `jsonl.md` | Separate telemetry surface handled in sibling Wave 2 work under the parent feature | [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |
| `bkit claude` and `bkit codex` launchers in `.bkit/core/engine/commands/launch.ts` (Run 2) | The owner declined them for this issue | [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283) |

## Where it fits

- Group 1: Enable Antigravity tracker advisories, diagnostics, and session setup docs — done
  - TASK 1: Gate tracker and board-sync advisories on any installed host instead of Claude/Cursor only — done
  - TASK 2: Add Google model pin summary to `bkit status` and Antigravity diagnostics to `bkit doctor` — done
  - TASK 3: Add Antigravity session setup table in `prompts.md`, refresh stale `manifest.ts` / `antigravity.ts` text, and re-render mirrors — done
- Group 2: Challenge round 1 findings — done
  - TASK 4: `buildGithubProjectAdvisory` permanently false-positives on configured non-Claude installs without root `.mcp.json` — done
  - TASK 5: `readAgentModelPins` crashes `bkit status` with unhandled `EISDIR`/`ENOENT`/`ENOTDIR` on non-file `.md` entries or non-directory `agents` path — done
- Group 3: Five-host parity for `bkit status`, `bkit doctor` and session setup docs (run 2) — this group
  - TASK 6: Show agent model pins for Claude Code, Codex and Cursor in `bkit status` — open
  - TASK 7: Add Claude Code, Codex and Cursor host diagnostics to `bkit doctor` — open
  - TASK 8: Add `Cursor session setup` and `OpenCode session setup` tables to `prompts.md` — open
  - TASK 9: Rebuild `dist/` and re-render the mirrors — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Show agent model pins for Claude Code, Codex and Cursor in `bkit status`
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

- [ ] **TASK 7:** Add Claude Code, Codex and Cursor host diagnostics to `bkit doctor`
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

- [ ] **TASK 8:** Add `Cursor session setup` and `OpenCode session setup` tables to `prompts.md`
  - **READ:** § Orchestrators (slash commands) in `.bkit/core/.bkit/prompts.md`: the orchestrator model table (`Cursor`, `OpenRouter`, `Ollama`, `OpenCode Zen`, `OpenCode Go` columns), the Rule bullets on Cursor effort suffixes, and the `Claude`, `Codex` and `Antigravity session setup` blocks as the shape to copy
  - **READ:** `.bkit/core/.bkit/providers.md`: the live-checks table with the verified `opencode run --standalone --auto -m opencode/big-pickle` command and the `cursor-agent` row
  - **READ:** `.cursor/agents/bkit-audit-generate.md`: the frontmatter `model:` and `effort:` pins that win over the session level for subagents
  - **READ:** § Docs in `.bkit/core/.bkit/authoring.md`: the second of the two sections `.bkit/*.md` takes, plus § All Agent-Read Files for the notation, no-internal-labels and plain-sentence rules
  - **UPDATE:** § Orchestrators (slash commands) in `.bkit/core/.bkit/prompts.md`: after the `Antigravity session setup` table and before `## Design Phase`, add `**Cursor session setup:**` (a lead-in saying the orchestrator runs on the session model and each `.cursor/agents/*.md` `model:` and `effort:` pin wins for subagents, then a `<!-- prettier-ignore -->` `Goal | How` table: select `cursor-grok-4.5-high` in the Cursor chat model picker before the first prompt then run `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`, `/bkit-ship`; the manager uses the same ID because effort sits in the ID suffix; a CLI row naming `--model` only if `agent --help` prints it, using the binary name the owner confirms, else both `cursor-agent` and `agent`) and `**OpenCode session setup:**` (a lead-in saying the orchestrator runs on the session model and each `.opencode/agents/*.md` `model:` pin wins for subagents, then a table: the model per installed provider taken from the `OpenRouter`, `Ollama`, `OpenCode Zen` and `OpenCode Go` cells, set in the OpenCode TUI model picker or `opencode.json` top-level `model`; a CLI row for `-m provider/model` only as far as the output of `opencode --help` and `opencode run --help` prints it (run those two, and `agent --help`, before writing; run no command that needs a login); no manager raise, as the model table already says)
  - **DONE WHEN:** `.bkit/core/.bkit/prompts.md` carries `**Cursor session setup:**` and `**OpenCode session setup:**` tables beside the three existing ones, every flag, model ID and path in them appears in the command output or file the task read, there are zero issue numbers or ledger keys, and `pnpm format:tables:check`, `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` exit 0 [check this first] — if the ceiling check fails on the added words, the build stops and reports it, because only the owner runs `pnpm bkit:text:ceiling update`
  - **TEST FIRST:** n/a — a docs-only change to `.bkit/core/.bkit/prompts.md`, checked by the format, prose and ceiling commands in DONE WHEN

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Rebuild `dist/` and re-render the mirrors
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

### Earlier tasks this group depends on

- TASK 5 (group 2, done): `readAgentModelPins` crashes `bkit status` with unhandled `EISDIR`/`ENOENT`/`ENOTDIR` on non-file `.md` entries or non-directory `agents` path

Reuse Inventory rows left out: 5; Architecture entries left out: 0 — read them in docs/plans/202611/1121-enable-tracker-advisories-plan.md § Reuse Inventory and § Architecture & Component Changes.
