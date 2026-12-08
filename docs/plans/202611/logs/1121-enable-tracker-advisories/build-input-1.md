## Session Prompt — this run's, newer than everything below

/bkit-build #1121 publish=false

Allowed files: `.bkit/core/engine/checks/after/github.ts`, `.bkit/core/engine/checks/after/github.test.ts`, `.bkit/core/engine/commands/install/doctor.ts`, `.bkit/core/engine/commands/install/doctor.test.ts`, `.bkit/core/.bkit/prompts.md`, `.bkit/prompts.md`, `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/install/modules/antigravity.ts`, `.bkit/core/engine/install/modules/antigravity.test.ts`, plus generated `dist/**`, `.bkit/version`, `DETAILS.md`, `docs/capabilities.md`, and standard workflow plan/log/ledger files.
Off-limits: `.bkit/core/engine/commands/workflow/run-facts.ts`, `run-facts.test.ts`, `workflows.ts`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md`.
Verified sweep notes:
1. In `github.test.ts`, inspect existing fixtures that create a bare `.claude/` folder without `.claude/agents/` — update those fixtures (or verify `detectInstalledHostModules` markers) so `detectInstalledHostModules(cwd).size === 0` works cleanly with zero regressions.
2. In `doctor.ts` Task 2, focus `runDoctor` Antigravity diagnostics on `which agy` (printing `agy binary: NOT FOUND` cleanly without failing when absent) and `.agents/plugins/bkit/hooks.json` presence, and `runStatus` on reading `.agents/plugins/bkit/agents/*.md` Google model pins.
3. In `.bkit/core/.bkit/prompts.md`, keep prose concise (`pnpm bkit:text:ceiling check` and `vale`), with zero issue numbers or ledger keys in consumer docs.

## Issue description — oldest

### Narrative

Several post-install checks, diagnostics, and session setup docs skip or misdescribe Antigravity installs:

1. `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts` return `null` whenever neither `.claude/` nor `.cursor/` exists (`if (!hasClaude && !hasCursor) return null`). An Antigravity-only (or Codex-only / OpenCode-only) install silently misses tracker setup advisories, misspelled `bkit.tracker.default` blockers, and GitHub Projects v2 board-sync advisories.
2. `bkit status` in `.bkit/core/engine/commands/install/doctor.ts` prints `antigravity: INSTALLED (provider: google)` with no pinned-model summary (unlike OpenCode), and `bkit doctor` runs no Antigravity diagnostics (such as `which agy` or flagging stale hook outer drivers in `.agents/plugins/bkit/hooks/`).
3. `.bkit/core/.bkit/prompts.md` § Orchestrators has `Claude session setup` and `Codex session setup` tables explaining how to launch each workflow with the right session model and effort, but has no `Antigravity session setup` table.
4. Comments in `.bkit/core/engine/install/manifest.ts` (`ANTIGRAVITY_MANIFEST`) and the `antigravity-setup` advisory in `.bkit/core/engine/install/modules/antigravity.ts` are stale (referencing old `view_file|run_command` / PreToolUse rules and omitting the hybrid `swarm` delegation rule).

### Success Criteria

- `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` run whenever any bkit host module is installed (`detectInstalledHostModules(cwd).size > 0`), so Antigravity-only installs receive tracker and board-sync advisories.
- `bkit status` summarizes the pinned Google models read from `.agents/plugins/bkit/agents/*.md`, and `bkit doctor` prints an Antigravity diagnostics section (`agy` binary presence and plugin hook presence).
- `.bkit/core/.bkit/prompts.md` § Orchestrators includes an `Antigravity session setup` table covering `agy --model gemini-4-neon-medium` (design/plan/debug), `agy --model gemini-4-carbon-medium` (build/ship), and App 2.0 model selection.
- `ANTIGRAVITY_MANIFEST` comments and `antigravity-setup` advisory accurately describe `SessionStart`, App 2.0 + IDE tool matchers, and hybrid `invoke_subagent` / `swarm` delegation.
- `dist/` and mirrors re-render cleanly and `bkit check` exits 0.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Repo has no host installed at all (`detectInstalledHostModules(cwd).size === 0`) | `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` still return `null` |
| Antigravity-only repo with `--tracker=github` and no `bkit.tracker.github.project` | Both `tracker-setup-github` and `github-project-board-sync-unconfigured` fire |
| Antigravity-only repo with unknown `bkit.tracker.default` | `tracker-setup-unknown` blocker fires |
| `agy` CLI is not on `PATH` when `bkit doctor` runs on an Antigravity repo | `bkit doctor` prints `agy binary: NOT FOUND` cleanly without crashing or exiting non-zero |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` fire on Antigravity-only installs and still return `null` when no host is installed | Unit | `.bkit/core/engine/checks/after/github.test.ts` |
| `bkit status` prints pinned Google models from `.agents/plugins/bkit/agents/*.md` and `bkit doctor` prints Antigravity diagnostics | Unit | `.bkit/core/engine/commands/install/doctor.test.ts` |
| `antigravity-setup` advisory names `SessionStart` and hybrid `invoke_subagent`/`swarm` delegation | Unit | `.bkit/core/engine/install/modules/antigravity.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Enable Antigravity tracker advisories, diagnostics, and session setup docs
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Gate tracker and board-sync advisories on any installed host instead of Claude/Cursor only
  - **READ:** `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts`: current `.claude`/`.cursor` existence guards
  - **READ:** `detectInstalledHostModules` in `.bkit/core/engine/install/hosts.ts`: canonical installed-host detection
  - **UPDATE:** `buildTrackerSetupAdvisory` and `buildGithubProjectAdvisory` in `.bkit/core/engine/checks/after/github.ts`: replace the `.claude`/`.cursor` guard with `if (detectInstalledHostModules(cwd).size === 0) return null;`
  - **DONE WHEN:** Antigravity-only (and Codex/OpenCode-only) installs trigger tracker setup and board-sync advisories, and host-less repos stay silent
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildTrackerSetupAdvisory fires for antigravity-only install` fails on returning `null` when only `.agents/plugins/bkit/` is present
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory fires for antigravity-only install` fails on returning `null` when only `.agents/plugins/bkit/` is present
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Add Google model pin summary to `bkit status` and Antigravity diagnostics to `bkit doctor`
  - **READ:** `readOpencodeModelPins`, `runStatus`, and `runDoctor` in `.bkit/core/engine/commands/install/doctor.ts`: existing OpenCode pin-reading and binary diagnostics pattern
  - **UPDATE:** `.bkit/core/engine/commands/install/doctor.ts`: generalize agent-dir pin reading to summarize `.agents/plugins/bkit/agents/*.md` in `bkit status` (`provider: google / models: ...`), and add an `antigravity host diagnostics` block in `runDoctor` checking `which agy` and `.agents/plugins/bkit/hooks.json`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit status` lists Antigravity Google model pins and `bkit doctor` reports `agy` binary status without failing when absent
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus summarizes antigravity google model pins` fails on missing model pin summary in `antigravity:` line
    - `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints antigravity host diagnostics when antigravity is installed` fails on missing antigravity diagnostics output
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Add Antigravity session setup table in `prompts.md`, refresh stale `manifest.ts` / `antigravity.ts` text, and re-render mirrors
  - **READ:** `.bkit/core/.bkit/prompts.md` § Orchestrators (`Claude session setup` and `Codex session setup` tables)
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: add `**Antigravity session setup:**` table (`agy --model gemini-4-neon-medium` for design/plan/debug, `agy --model gemini-4-carbon-medium` for build/ship, plus App 2.0 model selector note and hybrid `swarm` explanation)
  - **UPDATE:** `.bkit/core/engine/install/manifest.ts` (`ANTIGRAVITY_MANIFEST` comments) and `.bkit/core/engine/install/modules/antigravity.ts` (`antigravity-setup` advisory): reflect `SessionStart`, App 2.0 + IDE matchers, and hybrid `invoke_subagent` / `swarm` delegation
  - **UPDATE:** `dist/` and mirrors via `pnpm build && pnpm bkit upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `prompts.md` carries the Antigravity session setup table, `antigravity-setup` advisory names hybrid `swarm` delegation, `dist/` is built, and `pnpm bkit check` exits 0
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/antigravity.test.ts` `antigravity-setup advisory describes SessionStart and hybrid swarm delegation` fails on advisory omitting `swarm`
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption:** Using `detectInstalledHostModules(cwd).size === 0` in `github.ts` requires checking existing `github.test.ts` fixtures that only create an empty `.claude/` folder without `.claude/agents/` — verify whether `github.test.ts` creates `.claude/agents/` or needs the guard to check `detectInstalledHostModules(cwd).size > 0 || hasClaude || hasCursor` for fixture backwards compatibility.

### Breaking Changes & Naming

- None.

### Out of Scope

- `bkit antigravity` GUI launcher (handled in #1120).
- Antigravity 2.0 JSONL telemetry in `run-facts.ts` (handled in sibling Wave 2 issue).

### References

- Parent feature: [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1041 — Host-neutral install and checks sit in the Claude and Cursor parts](https://github.com/cbartens/bkit/issues/1041)
- [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119)
- [#1120 — Add bkit antigravity GUI launcher and document MCP config path](https://github.com/cbartens/bkit/issues/1120)

###### bkit:blocked-by start
- #1119
- #1120
###### bkit:blocked-by end
