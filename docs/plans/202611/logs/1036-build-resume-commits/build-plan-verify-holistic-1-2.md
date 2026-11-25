Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2: the plan has two groups (TASK GROUP 1, TASKS 1-2; TASK GROUP 2, TASKS 3-7), and both were verified.

## Integration Gaps

1. TASK 2's docs (group 1) were written before group 2 and no group 2 task updates them, so they now describe less than the code does:
   - The `resumed` row in `.bkit/core/.bkit/workflows.md` (rendered identically in `.bkit/workflows.md`) says every leftover outside the record goes into the patch "and out of the tree". TASK 5 now leaves a nested git repository folder (`vendor/lib/`) in place and only logs it, so an agent reading the row expects a clean tree that it will not get.
   - The `docs/testing.md` row for `worktrees.test.ts` / `worktrees.integration.test.ts` names the group 1 set-aside cases only. It names none of the seven group 2 cases: diff config and textconv ignored, a staged index-only leftover set aside and kept out of the carry commit, a nested git repository left in place, and a failed HEAD listing exiting 9 with the tree untouched. TASK 2's `DONE WHEN` requires "the `docs/testing.md` row matches the tests".
   - Fix: reword both rows. The workflows.md row must not grow in net words, so `pnpm bkit:text:ceiling check` (currently exactly at prompts 83837, workflows 57977) still passes. Then re-render with `pnpm tsx .bkit/core/engine/cli.ts upgrade`. `Fixable: true`: the plan already decided the behaviour, so only the wording is missing.

Checked and consistent:
- Code across groups: group 2's changes to `setAside` and `carryLeftovers` keep group 1's contract. All 10 group 1 planned tests and the re-pointed older resume cases still pass beside the 7 group 2 tests (194 tests in the three `DONE WHEN` files).
- Output: the `carriedAside` / `asidePatch` keys are unchanged in the `output` spec, `ctx.emit` and `worktrees.test.ts`. No workflow or prompt reads them.
- Shared code: `addAllButCopied` is still exported with an unchanged body and is still imported by `steps.ts` (lines 96, 777, 1006, 1657). The resume branch still skips `carryLeftovers` for `ship` and `debug`.
- Build output: `dist/commands/workflow/worktrees.js` holds the group 2 code (`--no-textconv`, `could not list HEAD`, the nested-repository log line, `rm --cached -q -f`) and was committed with the source in `cc2a9a0fb`.

## Previously Attempted

- `build-plan-verify-1-1.md` (Group 1, attempt 1): `PASS`, 0 gaps, Tasks 1, 2.
- `build-plan-verify-holistic-1-1.md` (Holistic, attempt 1, run when the plan had one group): `PASS`, 0 gaps, Tasks 1, 2.
- `build-plan-verify-2-1.md` (Group 2, attempt 1): `PASS`, 0 gaps, Tasks 3, 4, 5, 6, 7.

## Notes

- Tests re-run here: `pnpm exec vitest run` of `worktrees.integration.test.ts`, `worktrees.test.ts` and `.bkit/core/engine/tools/cli-doc.test.ts` gives 3 files and 194 tests passed (load average about 40, 394 s). The full suite was not run here; it runs in the pre-push hook.
- Constraints: `git diff --stat ce7e5b5c8..HEAD` (outside `docs/plans`) lists `.bkit/core/.bkit/workflows.md`, the three `worktrees` files, `dist/commands/workflow/worktrees.js`, `.bkit/workflows.md`, `.bkit/version`, `docs/testing.md`, `docs/deferrals.jsonl` and `.bkit/friction.jsonl`. None of them is on the constraints list. `pnpm bkit:text:ceiling check` prints `ok — prompts 83837, workflows 57977`.
- TASK 1: satisfied. Every part of its `DONE WHEN` holds, as group 1 and holistic attempt 1 found, and the tests pass again after group 2.
- TASK 2: left off the `Tasks` line. "The `docs/testing.md` row matches the tests" no longer holds after group 2, and the `resumed` row's "out of the tree" is wrong for nested repositories (Integration Gap 1, which is TASK 2's log entry). Its other `DONE WHEN` parts hold: no line says the whole uncommitted tree is committed, the render matches its source, and the ceiling passes.
- TASKS 3-7: satisfied, with the code as `build-plan-verify-2-1.md` describes. Test-first audit `build-tests-green-2-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`. Each group 2 test went red and then passed. The report has no `Taken over`, `Unproven`, `Changed by a code step`, `Updated tests` or `Already landed` section. `build-tests-green-1-1.md` is the same for group 1.
- TASKS 5 and 6, an edge that is not a gap: when a set-aside fails, setup exits 9 only because a dirty tracked record file (normally the failed run's `status.jsonl`, which `journalRowsAppended` will not cut while another leftover remains) makes the rebase refuse. When every leftover is untracked, the rebase starts and setup exits 0. The `DONE WHEN` scenarios (a tracked edit beside the record) do exit 9. The open LOW deferral `1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-815` covers this edge. That deferral was not used to satisfy either task.
- Derived Test Matrix: all 17 rows map to one task's `TEST FIRST` test in the file its `DONE WHEN` runs, and all of them pass.
- Observability: every new failure and set-aside line goes to stderr through `ctx.log` under `[bkit-worktrees]`, per `docs/observability.md`.
- Documentation Updates: the `.bkit/core/.bkit/workflows.md` and `docs/testing.md` rows were done for group 1 but have gone stale since group 2 (Integration Gap 1). The `docs/decisions.jsonl` row needed no change.
- Plan file: the uncommitted change in the working tree ticks TASKS 3-7 `[x]`. That is the workflow's tick from `build-plan-verify-2-1.md`. This report does not edit the plan.
- Inputs: no decision records (`build-decision-*.md`) and no remediation logs (`build-plan-gaps-remediate-*-log.md`) exist. No brief has a `Deviations` section. No test-first audit report was in the supplied globs; the two `build-tests-green-*` reports above were read only to support the `DONE WHEN` check. The code logs' `BLOCKED` lines in `build-plan-tasks-1-log.md` were resolved by later `DONE` lines and satisfy nothing on their own.
- Untrusted data: commit `ce7e5b5c8`'s subject holds a skip-CI token. It is reported here and was not acted on.

## Identified Gaps Log

INTEGRATION: TASK 2 (group 1) docs no longer match TASKS 4-6 (group 2) code: the `resumed` row in `.bkit/core/.bkit/workflows.md` (and its render `.bkit/workflows.md`) says every leftover outside the record goes into the patch "and out of the tree", but TASK 5 leaves a nested git repository folder in place and logs it; the `docs/testing.md` `worktrees.test.ts` / `worktrees.integration.test.ts` row names only the group 1 set-aside cases and none of group 2's (diff config and textconv ignored, staged index-only leftovers set aside and never in the carry commit, a nested git repository left in place, a failed HEAD listing exits 9 with the tree untouched), against TASK 2's DONE WHEN "the docs/testing.md row matches the tests"; fix both rows, keeping the workflows.md row's net word count from growing so `pnpm bkit:text:ceiling check` still passes, then re-render with `pnpm tsx .bkit/core/engine/cli.ts upgrade` — Fixable: true
