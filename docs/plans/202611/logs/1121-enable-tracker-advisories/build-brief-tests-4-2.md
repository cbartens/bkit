# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 3: Five-host parity for `bkit status`, `bkit doctor` and session setup docs (run 2) — done
  - TASK 6: Show agent model pins for Claude Code, Codex and Cursor in `bkit status` — done
  - TASK 7: Add Claude Code, Codex and Cursor host diagnostics to `bkit doctor` — done
  - TASK 8: Add `Cursor session setup` and `OpenCode session setup` tables to `prompts.md` — done
  - TASK 9: Rebuild `dist/` and re-render the mirrors — done
- Group 4: Challenge round 1 findings — this group
  - TASK 10: On every correct Codex install, `bkit doctor` prints `.codex/config.toml: ABSENT (run: bkit install --codex)`, and running that command never creates the file, so an install agent re-runs install in a loop — open

## The work

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** On every correct Codex install, `bkit doctor` prints `.codex/config.toml: ABSENT (run: bkit install --codex)`, and running that command never creates the file, so an install agent re-runs install in a loop
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/doctor.ts:366` · **Round:** 1
  - **DONE WHEN:** no `runDoctor` line tells the user to run `bkit install --codex` for `.codex/config.toml`, every file the Codex block checks is one that `bkit install --codex` writes (`.codex/hooks.json` keeps `ABSENT (run: bkit install --codex)`), the planned test `runDoctor prints codex host diagnostics when codex is installed` is taken over to match, `.bkit/core/.bkit/install.md` stays true, and `dist/commands/install/doctor.js` is rebuilt in sync
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml` fails on printing `.codex/config.toml: ABSENT (run: bkit install --codex)` when `.codex/agents/` and `.codex/hooks.json` exist and `.codex/config.toml` does not
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints codex host diagnostics when codex is installed` fails on expecting `.codex/config.toml: ABSENT (run: bkit install --codex)` when `.codex/config.toml` is absent
<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit status` prints pinned Google models from `.agents/plugins/bkit/agents/*.md` and `bkit doctor` prints Antigravity diagnostics (`which agy` found / `NOT FOUND` and `.agents/plugins/bkit/hooks.json` presence) | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 2 |
| runStatus skips non-file md entries and non-directory agents path without crashing | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 5 |
| `bkit status` prints the pinned models from `.claude/agents/*.md` on the `claude:` line, keeping the settings model, and `model: none pinned in .claude/agents/` when the directory is absent | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 6 |
| `bkit status` prints the pinned models from `.cursor/agents/*.md` on the `cursor:` line | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 6 |
| `bkit status` prints the pinned models from the top-level `model` key of `.codex/agents/*.toml` on the `codex:` line and ignores a `model = ` line inside `developer_instructions` | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 6 |
| `bkit doctor` prints Claude diagnostics (`claude` found / `NOT FOUND`, `.claude/settings.json` presence) only when Claude is installed or `--claude` is passed | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 7 |
| `bkit doctor` prints Codex diagnostics (`codex` found / `NOT FOUND`, `.codex/hooks.json` and `.codex/config.toml` presence) only when Codex is installed or `--codex` is passed | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 7 |
| `bkit doctor` prints Cursor diagnostics (`cursor-agent` and `agent` each found / `NOT FOUND`, `.cursor/hooks.json` presence) only when Cursor is installed or `--cursor` is passed | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 7 |
| runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 10 |
| runDoctor prints codex host diagnostics when codex is installed | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 10 |

### Planned tests that already exist

- TASK 10 `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml` — exists at `.bkit/core/engine/commands/install/doctor.test.ts:486`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 10 `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints codex host diagnostics when codex is installed` — taken over from TASK 7; rewrite that test case so it fails until this task's code exists
