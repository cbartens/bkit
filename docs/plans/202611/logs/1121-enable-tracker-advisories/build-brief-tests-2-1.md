# Brief: group 2 — Challenge round 1 findings (tests)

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
| buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 4 |
| runStatus skips non-file md entries and non-directory agents path without crashing | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 5 |

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| `bkit antigravity` GUI launcher and tracker-MCP setup in `.bkit/core/.bkit/providers.md` | Already delivered in sibling issue and outside this issue's allowed file boundary | [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120) |
| Antigravity 2.0 JSONL telemetry in `run-facts.ts`, `workflows.ts`, `telemetry.ts`, and `jsonl.md` | Separate telemetry surface handled in sibling Wave 2 work under the parent feature | [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) |

## Where it fits

- Group 1: Enable Antigravity tracker advisories, diagnostics, and session setup docs — done
  - TASK 1: Gate tracker and board-sync advisories on any installed host instead of Claude/Cursor only — done
  - TASK 2: Add Google model pin summary to `bkit status` and Antigravity diagnostics to `bkit doctor` — done
  - TASK 3: Add Antigravity session setup table in `prompts.md`, refresh stale `manifest.ts` / `antigravity.ts` text, and re-render mirrors — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: `buildGithubProjectAdvisory` permanently false-positives on configured non-Claude installs without root `.mcp.json` — open
  - TASK 5: `readAgentModelPins` crashes `bkit status` with unhandled `EISDIR`/`ENOENT`/`ENOTDIR` on non-file `.md` entries or non-directory `agents` path — open

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** `buildGithubProjectAdvisory` permanently false-positives on configured non-Claude installs without root `.mcp.json`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/after/github.ts:193` · **Round:** 1
  - **DONE WHEN:** `buildGithubProjectAdvisory` stores `const hosts = detectInstalledHostModules(cwd);` and treats `detectProjectsToolset(cwd) === "unknown"` as satisfied when `!hosts.has("claude")` (since only `--claude` creates root `.mcp.json`, per `.bkit/providers.md` § MCP server config), returning `null` for Antigravity-only, Codex-only, OpenCode-only, and Cursor-only installs that configure a valid `bkit.tracker.github.project` URL without root `.mcp.json`, while still firing on absent or invalid `bkit.tracker.github.project`, explicit stale `.mcp.json` files omitting `projects` (`toolset === "missing"`), and Claude installs without `.mcp.json`, with `dist/checks/after/github.js` rebuilt in sync.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json` fails on returning `github-project-board-sync-unconfigured` with an empty missing list when `.agents/plugins/bkit/agents/`, `.codex/agents/`, or `.opencode/agents/` is installed with a valid `bkit.tracker.github.project` URL and no root `.mcp.json`
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** `readAgentModelPins` crashes `bkit status` with unhandled `EISDIR`/`ENOENT`/`ENOTDIR` on non-file `.md` entries or non-directory `agents` path
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/install/doctor.ts:36` · **Round:** 1
  - **DONE WHEN:** `readAgentModelPins` checks that `agentsDir` is an existing directory before calling `fs.readdirSync` (returning `[]` otherwise), skips non-file entries (such as `.md` subdirectories) and dangling or unreadable `.md` symlinks/files without throwing, and still summarizes all readable regular `.md` model pins (matching `runStatus`'s best-effort read-only contract in `docs/observability.md`), with `dist/commands/install/doctor.js` rebuilt in sync.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus skips non-file md entries and non-directory agents path without crashing` fails on throwing unhandled `EISDIR`, `ENOENT`, or `ENOTDIR` when `.agents/plugins/bkit/agents/` contains a `.md` subdirectory or dangling `.md` symlink, or when `.agents/plugins/bkit/agents` is a regular file
<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` fire on Antigravity-only installs (including `tracker-setup-github`, `tracker-setup-unknown`, and `github-project-board-sync-unconfigured`) and return `null` when no host is installed | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 1 |
| `bkit status` prints pinned Google models from `.agents/plugins/bkit/agents/*.md` and `bkit doctor` prints Antigravity diagnostics (`which agy` found / `NOT FOUND` and `.agents/plugins/bkit/hooks.json` presence) | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 2 |
| buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json | Unit | `.bkit/core/engine/checks/after/github.test.ts` | 4 |
| runStatus skips non-file md entries and non-directory agents path without crashing | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` | 5 |

## Deviations

Allowed files: `.bkit/core/engine/checks/after/github.ts`, `.bkit/core/engine/checks/after/github.test.ts`, `.bkit/core/engine/commands/install/doctor.ts`, `.bkit/core/engine/commands/install/doctor.test.ts`, `.bkit/core/.bkit/prompts.md`, `.bkit/prompts.md`, `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/install/modules/antigravity.ts`, `.bkit/core/engine/install/modules/antigravity.test.ts`, plus generated `dist/**`, `.bkit/version`, `DETAILS.md`, `docs/capabilities.md`, and standard workflow plan/log/ledger files.
Off-limits: `.bkit/core/engine/commands/workflow/run-facts.ts`, `run-facts.test.ts`, `workflows.ts`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md`.
Verified sweep notes:
1. In `github.test.ts`, inspect existing fixtures that create a bare `.claude/` folder without `.claude/agents/` — update those fixtures (or verify `detectInstalledHostModules` markers) so `detectInstalledHostModules(cwd).size === 0` works cleanly with zero regressions.
2. In `doctor.ts` Task 2, focus `runDoctor` Antigravity diagnostics on `which agy` (printing `agy binary: NOT FOUND` cleanly without failing when absent) and `.agents/plugins/bkit/hooks.json` presence, and `runStatus` on reading `.agents/plugins/bkit/agents/*.md` Google model pins.
3. In `.bkit/core/.bkit/prompts.md`, keep prose concise (`pnpm bkit:text:ceiling check` and `vale`), with zero issue numbers or ledger keys in consumer docs.
