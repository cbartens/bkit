Verdict: PASS
Failures: 0
Fixable: false
Tasks: 18, 19, 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Group diff (`build-diff-5-1.md`): no changes in cb70d8388...HEAD outside `docs/plans/**`. Group 5 is three take-over tasks whose tests were rewritten in group 4 by TASK 17; no source change was needed, as `build-plan-tests-5-log.md` and `build-plan-tasks-5-log.md` record.
- TASK 18, 19, 20 `DONE WHEN`: `pnpm exec vitest run .bkit/core/engine/commands/workflow/ledgers.test.ts -t "<the three names>"` gave 3 passed, 162 skipped. The whole file `.bkit/core/engine/commands/workflow/ledgers.test.ts` gave 165 passed, so no test in it is broken.
- Test-first audit (`build-tests-green-5-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. No `Updated tests` or `Already landed` sections.
- Taken over, judged against TASK 5's `TEST FIRST` intent and the Derived Test Matrix rows for TASK 18-20 (plan lines 130-132):
  - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `append records step and goal in decided` (TASK 18): keeps the step/goal recording, query visibility and out-of-range-step refusal with unchanged bytes. It now appends under a verified invocation (`appendOwned`) and adds an assertion that an append without one is refused. All TASK 5 expectations are kept.
  - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real ledger append refuses supplied attribution without changing bytes` (TASK 19): keeps the three forged `decided` refusals at `EXIT_ROW_REFUSED` with unchanged bytes and canonical provenance on query. It adds an unbound forged-row refusal. All TASK 5 expectations are kept.
  - `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real appended decision revisions reach only their run summary after resume` (TASK 20): the unlinked legacy row is now seeded on disk instead of appended, because TASK 17 refuses invocation-less appends. It still proves no guessed ownership, together with the later other-run `shared-key` revision. Run exclusion, resume deduplication, reads without private receipts and journal-failure replay are unchanged. It adds an assertion that an unbound agent row is refused. It matches TASK 5's intent.
- Decision records `build-decision-1-1.md` to `build-decision-1-4.md` were read; none concerns group 5.
- No earlier verify or gaps-remediate reports exist for group 5; `build-plan-current.md` is absent.

## Identified Gaps Log

None
