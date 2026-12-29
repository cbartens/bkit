Verdict: FAIL
Failures: 5
Fixable: true
Tasks: 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 7 new `TEST FIRST` tests ran red and then passed).
- Decisions checked: `build-decision-1-3.md` (owner `1B-a` for Task 15) and `build-decision-1-5.md` (`Fix now` applied for Tasks 12–16; no gap accepted).
- Satisfied: **TASK 14** — `.bkit/core/.bkit/templates.md:634,661` and rendered `.bkit/templates.md` warn against an unrestricted `--context ide` global `serena`, direct `agy mcp remove serena` (or locking global to lookup-only alongside `serena_ws`), and drop "Keep global registrations unchanged."; `.bkit/templates/.serena/project.yml` and `.serena/project.yml` both exclude `get_current_config`; `templates-content.test.ts` Task 14 tests and `dogfood-templates.test.ts` (90/90) pass; `bkit check` reports 0 writes.
- Unsatisfied:
  - **TASK 12** & **TASK 13**: `bkit-serena.locked.context.yml` (template & copy) and `.bkit/core/.bkit/templates.md:661` are updated, but the planned takeover of `templates-content.test.ts:1180` was omitted (`templates-content.test.ts` fails 1/148 on `expect(selectedPolicy.single_project).toBe(!isolated)`). In addition, Task 13's `check_project_yaml` in `bkit-serena-mcp.sh` fails open on valid 0-indent YAML sequences (`fixed_tools:`, `default_modes:`, etc.), multi-line `language_backend`, and quoted top-level keys (verified by live probe against `bkit-serena-mcp.sh`).
  - **TASK 15**: `worktrees.test.ts` (135/135) and `templates.md:625` checks pass, and `dist/commands/workflow/worktrees.js` matches source, but `serenaWorktreeCheck` misses indentless YAML block sequences at `nextIndent === keyIndent` under `ls_specific_settings` (`ls_base_cmd`, `ls_args`, `ls_extra_args`; verified returning `canSwitch: true` on live probe).
  - **TASK 16**: All 4 workflow handover/stop exits in `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` invoke the restore clause, all host mirrors (`bkit check` 0 writes) and `.bkit/instructions.md` (`instructions.ts` 0 diffs) are in sync, and `language-server-switch.test.ts` passes (3/3). However, (1) `language-server-switch.test.ts` does not verify `Failure Path` restoration despite `DONE WHEN` naming every close, failure, handover and early-exit stop, and (2) `pnpm bkit:text:ceiling check` fails (`workflows`: 59357 vs ceiling 59325, +32 words from Task 16's 4 verbatim clauses) with `scripts/gate/bkit-text-ceiling.json` unchanged (owner-only raise).
- Generated-output check: `build-diff-4-1.md` includes a `.bkit/friction.jsonl` row noting `bkit:generate` exited 1 at `build-plan-tasks` finish; independent checks confirm `dist/commands/workflow/worktrees.js`, `.bkit/instructions.md`, and all rendered host mirrors are up to date for Group 4's edits.

## Identified Gaps Log

TASK 12: `.bkit/core/engine/audits/templates/templates-content.test.ts:1180` — planned takeover of `single_project` expectation in `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` was not performed; line 1180 still asserts `expect(selectedPolicy.single_project).toBe(!isolated)` and fails (`expected false to be true`) — Fixable: true
TASK 13: `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` and `scripts/serena/bkit-serena-mcp.sh` — `check_project_yaml` fails open on valid YAML overrides in `project.yml`/`project.local.yml` (0-indent block sequences under `fixed_tools`/`included_optional_tools`/`default_modes`/`added_modes`, multi-line `language_backend` with `JetBrains` on the next line, and quoted top-level keys such as `"fixed_tools"`), exiting 0 and launching Serena; Task 13 also requires the missing `single_project` test takeover at `templates-content.test.ts:1180` — Fixable: true
TASK 15: `.bkit/core/engine/commands/workflow/worktrees.ts:192-197` and `dist/commands/workflow/worktrees.js` — `serenaWorktreeCheck` checks only `nextIndent > keyIndent` under `ls_specific_settings`, so indentless YAML block sequences at the same indent as `ls_base_cmd` / `ls_args` / `ls_extra_args` (e.g. `- "/bin/sh"` aligned with the key) return `canSwitch: true` instead of `false` — Fixable: true
TASK 16: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` — `DONE WHEN` requires verifying restoration on every close, failure, handover and early-exit stop, but no test verifies `Failure Path` restoration in `bkit-build.md`, `bkit-debug.md` or `bkit-ship.md` — Fixable: true
TASK 16: `scripts/gate/bkit-text-ceiling.json` — Task 16 adds 32 required workflow words (`bkit-debug.md` +16, `bkit-build.md` +8, `bkit-ship.md` +8), pushing `workflows` to 59357 vs ceiling 59325 (`pnpm bkit:text:ceiling check` exits 1) with `bkit-text-ceiling.json` unchanged; raising the ceiling is owner-only (`pnpm bkit:text:ceiling update --reason`) and whether to raise the ceiling vs compress 32 words of unrelated workflow prose is an unmade choice — Fixable: false
