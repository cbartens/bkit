Verdict: FAIL
Failures: 4
Fixable: true
Tasks: 14, 15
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

- `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-verify-4-1.md` (Attempt 1: `Verdict: FAIL`, `Failures: 5`, `Tasks: 14`)
- `docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-gaps-remediate-4-1-log.md` (Remediated Gap 2 `bkit-serena-mcp.sh` YAML parser and Gap 3 `serenaWorktreeCheck` indentless block sequence; logged `BLOCKED` on Gaps 1, 4, and 5)

## Notes

- Test-first audit (`build-tests-green-4-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 7 Group 4 `TEST FIRST` tests ran red and passed).
- Decisions checked: `build-decision-1-3.md` (owner `1B-a` for Task 15) and `build-decision-1-5.md` (`Fix now` applied for Tasks 12–16; no gap accepted).
- Satisfied:
  - **TASK 14** — `.bkit/core/.bkit/templates.md:634,661` and rendered `.bkit/templates.md` warn against an unrestricted `--context ide` global `serena`, direct `agy mcp remove serena` (or locking global to lookup-only alongside `serena_ws`), and drop "Keep global registrations unchanged."; `.bkit/templates/.serena/project.yml` and `.serena/project.yml` both exclude `get_current_config`; Task 14 tests in `templates-content.test.ts` and `dogfood-templates.test.ts` (90/90) pass; `node dist/cli.js check` reports 0 writes.
  - **TASK 15** — Gap 3 from Attempt 1 is resolved: `serenaWorktreeCheck` in `.bkit/core/engine/commands/workflow/worktrees.ts:192-199` and rebuilt `dist/commands/workflow/worktrees.js:154-160` now reject indentless YAML block sequences (`nextIndent === keyIndent` starting with `-`) under `ls_specific_settings` (`ls_base_cmd`, `ls_args`, `ls_extra_args`) as well as indented/inline command keys and `activation_command` while allowing benign settings (`typescript_version`, `indexing_timeout`); verified by 9 live probes against `dist/commands/workflow/worktrees.js`, `worktrees.test.ts` (135/135 passed), and `templates-content.test.ts` Task 15 test (`templates.md:625` and `.bkit/templates.md` warn about `["**"]`, `/**`, and `ls_base_cmd`).
- Unsatisfied:
  - **TASK 12** & **TASK 13** — `bkit-serena.locked.context.yml` (template & copy) sets `single_project: false` with `activate_project` and `get_current_config` excluded, `.bkit/core/.bkit/templates.md:661` matches, and Gap 2 from Attempt 1 (`bkit-serena-mcp.sh` `check_project_yaml`) is now resolved and verified by 12 live probes (covering 0-indent sequences, multi-line/block-scalar `language_backend: JetBrains`, and quoted top-level keys) plus `dogfood-templates.test.ts` (90/90) and Task 13's `templates-content.test.ts` test. However, the planned takeover of `templates-content.test.ts:1180` (required by both Task 12 and Task 13 `DONE WHEN`) remains unperformed (`templates-content.test.ts` fails 1/148 on `expect(selectedPolicy.single_project).toBe(!isolated)`).
  - **TASK 16** — All 4 workflow handover/stop exits (`bkit-build.md:391`, `bkit-debug.md:216,433`, `bkit-ship.md:908`) invoke `**If** this chat switched projects → **Restore `{REPO_ROOT}`**.`, all host mirrors (`node dist/cli.js check` 0 writes) and `.bkit/instructions.md` (`instructions.ts` exit 0, 0 diffs) are in sync, and `language-server-switch.test.ts` passes (3/3). However, (1) `language-server-switch.test.ts` still has no test asserting `Failure Path` restoration despite `DONE WHEN` naming every close, failure, handover and early-exit stop, and (2) `pnpm bkit:text:ceiling check` exits 1 (`workflows`: 59357 vs ceiling 59325, +32 words from Task 16) with `scripts/gate/bkit-text-ceiling.json` unchanged (owner-only raise).
- Generated-output check: `build-diff-4-2.md` includes `.bkit/friction.jsonl` rows noting `bkit:generate` exited 1 at `build-plan-tasks` and `build-plan-gaps-remediate` finish; independent checks confirm `dist/commands/workflow/worktrees.js`, `.bkit/instructions.md`, and all rendered host mirrors are up to date for Group 4's edits.

## Identified Gaps Log

TASK 12: `.bkit/core/engine/audits/templates/templates-content.test.ts:1180` — planned takeover of `single_project` expectation in `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` was not performed; line 1180 still asserts `expect(selectedPolicy.single_project).toBe(!isolated)` and fails (`expected false to be true`) — Fixable: true
TASK 13: `.bkit/core/engine/audits/templates/templates-content.test.ts:1180` — `DONE WHEN` requires taking over the `single_project` expectation in `templates-content.test.ts`, which was not performed (line 1180 still asserts `expect(selectedPolicy.single_project).toBe(!isolated)` and fails `expected false to be true`); `bkit-serena-mcp.sh` `check_project_yaml` hardening is now satisfied — Fixable: true
TASK 16: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` — `DONE WHEN` requires verifying restoration on every close, failure, handover and early-exit stop, but no test verifies `Failure Path` restoration in `bkit-build.md`, `bkit-debug.md` or `bkit-ship.md` — Fixable: true
TASK 16: `scripts/gate/bkit-text-ceiling.json` — Task 16 adds 32 required workflow words (`bkit-debug.md` +16, `bkit-build.md` +8, `bkit-ship.md` +8), pushing `workflows` to 59357 vs ceiling 59325 (`pnpm bkit:text:ceiling check` exits 1) with `bkit-text-ceiling.json` unchanged; raising the ceiling is owner-only (`pnpm bkit:text:ceiling update --reason`) and whether to raise the ceiling vs compress 32 words of unrelated workflow prose is an unmade choice — Fixable: false
