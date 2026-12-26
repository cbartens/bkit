Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4. The plan has 4 groups.

## Integration Gaps

0. The groups fit together:

- Group 1 and Group 2: the upgrade migration (Tasks 1 and 11) rewrites old `headless` rows to `worker` and `rerun` rows to `owner` with `why: rerun`. Those are exactly the values the Task 2 readers match (`isAutomaticStop` on `worker`, `gateRerunPause` and `continuedByOwner` on `why: rerun`). Task 3's writers produce the same shapes. `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing, and 49 status logs hold the new values.
- Group 1 and Group 3: `managedRunFor` (Task 4) binds the `--by=manager` refusal (Task 6), the `route --rerun` writer (Task 4) and `answers` (Task 8) on the same FID, the decision file's folder name, read from `ctx.cwd`. `whoMayAnswer` (Tasks 5 and 12) is the only authority check used by both the refusal (Task 7) and the `Who may answer` block (Task 9).
- Group 3 and Group 4: the row `apply --by=manager` writes carries `point`, `question`, `chose`, `reason`, `step`, `why: managed-run` and `runtime`. That passes `choiceRowsOf` in `summary.ts`, so `choiceLine` prints `(manager, managed-run, {runtime})`, as the Task 3 summary fixtures expect. Folded items read `by` and `fixTask` from any writer, so `decisions route` treats a manager `Fix now` or `Try again` like the owner's (`a manager Try again at a used-up verify loop grants one more fix round` passes). The owner-only readers (`isOwnerAccepted`, `hasOwnerPlanReview`, the `UNSETTLED` and `CHECK_HARM` route checks) still match `by === "owner"` only.
- Workflow and CLI contract: `bkit-build.md` calls `decisions apply --by=worker`, and `ship-verdict.integration.test.ts` runs that workflow line against the built `dist/cli.js` and passes. `node scripts/gate/bkit-check-dist.mjs` exits 0, so `dist/` matches the source.

## Previously Attempted

None. This is the first holistic attempt. The group attempts were `build-plan-verify-1-1.md` (FAIL, 3), `build-plan-verify-1-2.md` (CONCERNS, 4, carried by Task 11), `build-plan-verify-2-1.md` (PASS), `build-plan-verify-3-1.md` (CONCERNS, 1, fixed by Task 12), `build-plan-verify-3-2.md` (PASS), `build-plan-verify-4-1.md` (CONCERNS, 4, fixed by remediation 4-1) and `build-plan-verify-4-2.md` (PASS).

## Notes

- Mode: Holistic. Judged against `tmp/bkit-diff-1300-manager-s-answer.md`, which reports partial diff coverage: most of its shown lines are the installed `nodejs-core` skill, and every engine, workflow and doc file is under `not shown whole`. To cover that, the engine, catalog and doc changes were read from `git diff d9257a72 HEAD`. `scripts/gate/bkit-text-ceiling.json` has no change in `d9257a72..HEAD`. Its `rules` raise since the plan base `36fd28bc` came from dev commit `53e495d82`, carries its own `reason`, and is not this build's.
- Tests run under the private TMPDIR. All passed, none failed:
  - `migrate.test.ts`, `version-file.test.ts`, `lib.test.ts`, `open-decision.test.ts`, `counters.test.ts`, `summary.test.ts`, `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `owner-wait-rows.test.ts`, `counter-prose-audit.test.ts`: 1031 passed.
  - `decisions.test.ts`, `plans.test.ts`, `tasks.test.ts`, `challenge.test.ts`, `checks/tips/index.test.ts`, `ledgers/status.test.ts`: 506 passed.
  - `workflows.test.ts`, `cli-doc.test.ts`, `instructions.test.ts`, `render/hosts.test.ts`: 601 passed.
  - `render/trackers.test.ts` (the render snapshot): 110 passed.
  - `core.integration.test.ts`, `ship-verdict.integration.test.ts`: 192 passed.
  - `workflows.integration.test.ts`, the three Task 3 plan-review cases: 3 passed, 12 skipped by the `-t` filter.
- A name search confirmed that every `TEST FIRST` and `DONE WHEN` test of all 12 tasks exists in its named file. The Derived Test Matrix row `a gate-only Try again by %s …` is written as three unrolled tests, by owner, by worker and by manager, which covers both Task 2 rows.
- `DONE WHEN` searches, each with a control search that does hit:
  - Task 1 status logs: no hit.
  - Task 3 non-test code: no hit (`by=worker` hits 4 files).
  - Task 3 and Task 11 test files: no hit (`migrate.test.ts` hits 3).
  - Task 11 `activeRoots` in `core.ts`: no hit.
  - Task 12 task-marker regex: no hit (`open-decision.test.ts` hits 3).
  - Task 10 catalogs: no hit (`by=worker` hits 5 catalog files).
  - A wider search of `scripts/`, `.bkit/core/hooks`, `.bkit/core/prompts`, the templates and `docs/*.md` for exact-value readers of the retired values found none.
- Other checks:
  - `node dist/cli.js check` exits 0 and logs no `decision-answer row(s) renamed` line.
  - `.bkit/version` holds no `status.jsonl` hash.
  - `pnpm bkit:text:ceiling check` prints ok.
  - The eight `1300-*` decision rows and the four `1300-oos-*` deferral rows exist.
  - Every `Documentation Updates` row is done. Group 4's report confirmed them, and the catalog diff shows the host-file, exit 7 and stale-marker bullets.
  - The new error paths are `CommandError` exits and one migration throw. They report to the caller, as `docs/observability.md` § Error tracking says. The migration log line follows the existing `core:` pattern.
- Test-first audits: no audit report was supplied as input. The test-first audit reports on disk were still read for Task 5:
  - `build-tests-green-3-2.md` lists one `Fixable: null` gap, Task 5 `delete-still-referenced` for `SEVERITY`. Every hit is the moved export (`plan-blocks.ts:35`) or an import of it, and `summary.ts` no longer declares it. That is the move the task asks for, so it is no gap.
  - `build-tests-green-1-2.md` listed `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` as unproven. `build-tests-green-2-1.md` reports `Unproven: 0` after Task 11 took the test over.
- Task 5's plan box is still `[ ]`, even though `build-plan-verify-3-2.md` named it on a PASS `Tasks` line. The group verify finish passes `--green`, and `tasks tick` skips any task the green report lists as gapped, including a `Fixable: null` gap the verify cleared. The holistic finish passes no `--green`, so naming Task 5 here ticks it. Recorded in `docs/failures.jsonl` as `verify-finish-green-skips-task-verify-cleared` (LOW).
- Decision records `build-decision-1-1.md` to `build-decision-1-4.md` accept no gap: Q1 of 1-1 is the owner's plan acceptance, and every other answer is `Fix now`, `Decide` or `Try again`. Tasks 1 and 3 are ticked ` — gaps carried by TASK 11`. Task 11 closes those gaps, so all three are satisfied.
- Out-of-scope observation, carried from `build-plan-verify-3-2.md`: in `a challenge finding with no readable severity is the owner's to accept`, the `noSeverity` plan has no group wrapper. That case now takes the "task not found" branch, so nothing tests a counted task block that has no `**Severity:**` line. Proposed separately.

## Identified Gaps Log

None

