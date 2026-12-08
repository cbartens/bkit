Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5 (the plan has 5 groups: Tasks 1-5, 6-10, 11, 12 and 13).

## Integration Gaps

0. The groups fit together: `publishTargetProblem` lives once in `junit.ts` and both `tests.ts` and `tests-base.ts` (Task 3, then Task 9) call it; `steps.ts` keeps writing `loosened`, which `bkit-build.md:838` and `:921` read; no workflow or prompt reads the removed `tests green` `changed` field; `sentinelError` is an additive field no route reads (Q3 A); the shell guard sources (Tasks 6, 7) and every host render match (`bkit check` reports no drift); `docs/capabilities.md` matches a rebuild at `7a99a6f7e`.

## Previously Attempted

None for holistic. Group verify reports read: `build-plan-verify-1-1.md` (CONCERNS, CHANGELOG #914 line, fixed by `build-plan-gaps-remediate-1-1-log.md`), `build-plan-verify-1-2.md` (PASS, Tasks 1-5), `build-plan-verify-2-1.md` (CONCERNS, 3 gaps; `build-plan-gaps-remediate-2-1-log.md` fixed 2, the third closed by the owner-directed TASK 9 takeover `7065c4e25`), `build-plan-verify-2-2.md` (PASS, Tasks 6-10), `build-plan-verify-3-1.md` (PASS, Task 11), `build-plan-verify-4-1.md` (PASS, Task 12), `build-plan-verify-5-1.md` (PASS, Task 13).

## Notes

- Judged against the codebase at `7a99a6f7e` and `tmp/bkit-diff-1169-cut-hardening-stops.md`, which has partial diff coverage (`def5dc777..HEAD`, 84 files, only the 20 largest shown at 500 lines each); files outside the shown part were read directly from the tree.
- Tests run in this verify (2026-12-08), all passing, nothing skipped:
  - Batch 1, 16 files, 1733 passed: `cli.test.ts`, `launch.test.ts`, `detect.test.ts`, `catalogue.test.ts`, `junit.test.ts`, `branches.test.ts`, `ship-invariants.test.ts`, `workflows.test.ts`, `workflow-fence-syntax.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, `status.test.ts`, `runs.test.ts`, `guardrails-tiers.test.ts`.
  - Batch 2, 10 files, 1302 passed: `tests.test.ts`, `tests-base.test.ts`, `steps.test.ts`, `tests-base.integration.test.ts`, `planned-test-lock.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-tiers.integration.test.ts`, `readguard-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `index.integration.test.ts`. The three takeover tests (Tasks 11, 12, 13) and the remediated nested-worktree test are in these files.
  - `pnpm bkit:text:ceiling check`: "ok — prompts 79385, workflows 56697". `pnpm tsx .bkit/core/engine/cli.ts check`: exit 0, no drift line. `pnpm bkit:graph:check` (graphify installed): exit 0, "docs/capabilities.md matches a rebuild at 7a99a6f7e".
  - Not run: `pnpm build`, the upgrade (this verify builds nothing) and `pnpm bkit:gate:static` (the `Local tests` rule forbids naming a `bkit:gate:*` script here). Since the last code gate (`build-group-gate-2` attempt 3, PASS at `ef5204d3c`) the only change outside `docs/plans/**` is three `.bkit/friction.jsonl` rows, and `dist/` changes cover the same 11 engine files the source changes do, with none of the deleted names.
- Every `DONE WHEN` search for Tasks 1, 2, 4 to 10 prints nothing, re-run with `git grep` because `rg` skips hidden folders such as `.bkit/core/.bkit/` (known-hit controls: `lexShell` in `shell-lex.js` and `.claude/hooks/bkit-guardrails.cjs`, `requirePlanFile` in `steps.ts` and `dist/commands/workflow/steps.js`, `verifyBoundCapture` in `tests-base.ts`). Task 3's search prints the same three `not.toContain("refusing to traverse symlinked")` assertions of its own `TEST FIRST` tests that the group 1 verify judged satisfied; the refusal text is in no engine source.
- Task 5 is left off `Tasks` for the one gap below: its code and tests hold, but its `.bkit/core/.bkit/workflows.md` line 1833 update is only half done. `docs/testing.md:514` already carries the new wording. No workflow reads the removed field, so the stale text misleads a reader, not a route.
- Plan checkboxes: Tasks 1-5 and 9 are `[ ]` in the plan although the group verifies named them satisfied; the workflow ticks from this header's `Tasks` line.
- `Documentation Updates` rows checked: `CHANGELOG.md` (launchers, linked configs, linked report paths, `.rebase-failed`, #1002 / #914, shell guard, linked status file, MCP facts, gate capture; the line 55 upgrade note is gone), `docs/security.md:152` and `:276`, `.bkit/core/.bkit/providers.md:105`, `docs/data-schema.md:43` and `:62`, `docs/observability.md:57`, `docs/testing.md` (line 68 and 514), `.bkit/core/.bkit/workflows.md` lines 45, 857 and the ship row, `.bkit/instructions.md` (ship entry), `docs/capabilities.md`. All done except line 1833 (gap below). The `docs/knowledge.jsonl` and `docs/deferrals.jsonl` rows are Gate 4 ledger follow-ups, not runbook tasks.
- `Derived Test Matrix`: each row's test is named in its task's `DONE WHEN` or `TEST FIRST` and exists in the named file; the nested-worktree half of the Task 8 status row is covered by "refuses a status file inside a worktree nested under the issuing checkout" (`status.test.ts`), added in remediation.
- No test-first audit report and no `build-decision-*.md` record were supplied, so step 8 and decision acceptances do not apply. The group verifies' `Unproven` note (Task 9 / Task 13 gate-capture test, changed after its red by the owner-directed takeover `7065c4e25`) stands for the owner's end-of-build answer.
- The new `sentinelError` log line follows the `ctx.log` / `ctx.emit` convention (`branches.ts:2699`, `:2944`, `:3808`).

## Identified Gaps Log

TASK 5: `.bkit/core/.bkit/workflows.md` line 1833 (the `tests green` row, a Task 5 UPDATE and a `Documentation Updates` row) still ends "prints `alreadyLanded`, `updated`, `changed` and `unproven`. Persisted `changedTests` records apply only when approved by an answered `CHANGED_TESTS` decision or an honoured `TEST EXCEPTION`.", but Task 5 removed the `changed` output field (`tests green` now emits `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver`, `log`, `tests.ts:4247-4257`) and made every `changedTests` record unapproved (`lockBaselines`, `tests.ts:745-751`; `docs/testing.md:514` already says "never approved"); drop `changed` from the printed list and reword the last sentence to match, then re-render `.bkit/workflows.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade` — Fixable: true
