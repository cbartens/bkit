Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 15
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

- `build-plan-verify-4-1.md`: `CONCERNS`, 2 gaps (Task 15 foreign-attempt coverage, Task 16 full validation). `build-plan-gaps-remediate-4-1-log.md` reports both `DONE`. Both are closed in this attempt (see Notes).

## Notes

- Group diff: `build-diff-4-2.md` (`699fe0820..7c8ce39c0`). No engine source changed in this group. The diff holds the two Task 15 tests from the tests step, the new loops case from remediation, and the Task 16 doc rows in `.bkit/core/.bkit/workflows.md`, `.bkit/workflows.md`, `docs/testing.md` and `.bkit/version`.
- Task 15 is satisfied. The new case `a rerun decided in an earlier attempt does not decide the current round` covers verify and holistic, rerun and owner, and leaves the locked case unchanged. Re-run here: `pnpm bkit:test:file` on `loops`, `workflow-shape`, `local-gate-audit`, `counter-prose-audit`, `sensitive-files` and `status-holes` gives `Test Files 6 passed (6)`, `Tests 697 passed | 3 skipped (700)`. Limits names `bkit decisions route` (`bkit-build.md:112`), and `bkit-build.md` has no strategy reads.
- Task 16 `DONE WHEN` checks pass. Re-run here: `node dist/cli.js help` and `loops next --help` exit 0. `pnpm bkit:text:ceiling check` prints `ok — rules 5751, prompts 86042, workflows 57432`. `node dist/cli.js check` exits 0 with 0 `DRIFT DETECTED`. `cli-doc.ts` (check mode) exits 0. The `instructions.ts` dry run reports no change. `pnpm bkit:graph:check` prints `docs/capabilities.md matches a rebuild at 7c8ce39c0`. The five named Task 5 test files pass (`Tests 333 passed`), and `git status` stays clean outside `docs/plans/`. I did not re-run the full gate. Its log `/private/tmp/claude-501/s/146131903725/scratchpad/full.log` is from this worktree and shows unit `Test Files 205 passed (205)`, `Tests 10598 passed | 3 skipped` and integration `Test Files 74 passed (74)`, `Tests 2890 passed`. `gen.log` and `final-tests.log` in that scratchpad are from the `1289-cursor-ignores-bkit` worktree, so they are not evidence for this run, and I found no saved `bkit tests changed` output.
- Task 16 stays unticked. Two of its fields are not done (gaps 1 and 2). The `.bkit/core/.bkit/cli.md` flag surface for `loops next` (`--file --workflow --loop --group --outbox --bkit`) matches. `openDecision.holisticAttempt` is not in `cli.md`, but `cli-doc.ts` reports the generated region in sync, so the generator decides that and it is not a gap.
- Test-first audit (`build-tests-green-4-2.md`): `Enforced: true`, `Verdict: PASS`, 0 gaps, 0 unproven. The `Already landed` section lists all nine Task 15 tests. They passed at the group's red and the tests step accepted them: seven were turned green by the Q78 manual repair, and the TEST EXCEPTION is honoured; `gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests` and `holistic Step 9 replay accounts for both remediation branches` were already met by the existing Step 9 and Step 14 text. There are no `Taken over`, `Unproven` or `Updated tests` sections.
- Each `Derived Test Matrix` row for Task 15 is in Task 15's `TEST FIRST`. The other `Documentation Updates` rows are done: both `docs/decisions.jsonl` keys exist, `1000-exit-81-dedup-outside-build-scope` exists, and `**Tests-lock wait**` no longer repeats the re-run prose. `scripts/gate/bkit-text-ceiling.json` is not in the group diff. `docs/observability.md` does not apply because no error logging was added.
- The plan-currency report (`CONCERNS`, Tasks 1 and 4 Reword) covers ticked Group 1 tasks outside this group. Decision records `build-decision-2-1` to `2-5` settle nothing in these gaps.

## Identified Gaps Log

TASK 16: the four `1001-build-engine-routes-challenge-low-*` keys in `docs/deferrals.jsonl` (`...-decisions-ts-1316-60e22347`, `...-status-ts-977-461d23d3`, `...-bkit-build-md-75-347c4673`, `...-open-decision-ts-898-7baf98a1`) still read `"status":"TRIAGED"`, although their regression tests pass in the full gate; Task 16 must "close the four deferred cases only with passing evidence" (carrying Task 5's `docs/deferrals.jsonl` UPDATE); close each key with `bkit ledgers append` and its test evidence — Fixable: true
TASK 16: `docs/testing.md` misses part of the `Documentation Updates` row Task 16 finishes for Task 5: the `commands/workflow/workflows.test.ts` row does not add `holisticAttempt` to its `openDecision` description (0 hits for `holisticAttempt` in `docs/testing.md`), and the `commands/workflow/open-decision.test.ts` row documents neither `holisticAttempt` extraction nor the fourth resume regression `openDecision preserves same-attempt holistic pauses and same-second headerless pauses`; add both to those two rows — Fixable: true
