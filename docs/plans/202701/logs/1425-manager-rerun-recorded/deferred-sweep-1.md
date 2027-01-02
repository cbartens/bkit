Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan is `docs/plans/202701/1425-manager-rerun-recorded-plan.md`, with one task. The deliverables come from its Success Criteria (lines 13 and 14) and the `DONE WHEN` line of Task 1 (line 95). This sweep ran no tests. Test results come from `run-tests-1.md`, whose tested snapshot `4a54c5e04` equals `HEAD` (`f09cd3c63`) outside this run's log folder. That log is shortened (3462 of 27218 lines kept), but the lines cited here are in it.

1. **A `by: manager` re-run row reads `Try again — the manager resumed the run, so the gate runs again first ({date})`** → `Delivered`. `answerRerun` works out `by` once and uses it for the row and the sentence (`.bkit/core/engine/commands/workflow/decisions.ts:976-984`).
2. **A `by: owner` row reads as before** → `Delivered`. The same line gives the old wording for `owner`. The older assertion on the full owner sentence is unchanged (`.bkit/core/engine/commands/workflow/decisions.test.ts:5419`).
3. **The new test, written first** → `Delivered`. `route --rerun names in its sentence whoever the record names` (`decisions.test.ts:5320`) checks `by` and the full sentence with and without the `active` file. It failed before the fix on the owner wording (`build-tests-red-1-1.md:454-459`) and passes now (`run-tests-1.md:259`).
4. **The existing `route --rerun` tests pass with no assertion changed** → `Delivered`. All 367 tests of `decisions.test.ts` passed (`run-tests-1.md:237`). The file gained 27 lines and lost none.
5. **The latest `docs/failures.jsonl` row of `decisions-route-rerun-in-cloud-records-manager-answer-as-owner` is `CLOSED`** → `Delivered` (`docs/failures.jsonl:683`, confirmed with `bkit ledgers query`).
6. **`CHANGELOG.md` holds the entry under `[Unreleased]` § Fixed** → `Delivered` (`CHANGELOG.md:15`).
7. **The `--rerun` clause in `docs/testing.md` names the manager in a managed run, in the same commit** → `Delivered` (`docs/testing.md:1005`, commit `0adefa0ea`).
8. **`dist/` is rebuilt in the same commit** → `Delivered`. `dist/commands/workflow/decisions.js:762-763` matches the source, in commit `0adefa0ea`. This was checked by reading; no build was run here.

## Blocking Deferrals

None

## Test Coverage Review

None. `bkit branches scan-diff --disabled-tests --base=dev` exited 0 with `found: false` and an empty `disabled` list.

The empty result was checked in two ways:

- **Known hit:** the same command with the older base `dev~60` lists hits, so the scanner works in this checkout.
- **Second search:** the branch diff against `dev` changes one test file, with 27 lines added and 0 removed, and adds no skip, only or todo marker.

## Exempt Deferrals

### Ledger rows of this run

`bkit ledgers triage` matched 3 rows, put all 3 in `Exempt` and wrote 0 rows. It applies no tests to a closed row or to a `LOW` row with `reason` `low-severity`.

1. `1425-manager-rerun-recorded-challenge-low-docs-deferrals-jsonl-871-0a18503a` (`OPEN`, `LOW`, `low-severity`, `docs/deferrals.jsonl:1312`)
   - **Leaves uncovered:** nothing any more. It asked for the older deferral of the same bug to be closed.
   - **Already resolved:** its whole "Done when" is met. The latest row of the `1300-…-decisions-ts-550-699d836a` key is `CLOSED` and names the #1425 fix (`docs/deferrals.jsonl:1314`, commit `4f82f72eb`), and line 871 is the same as on `dev`.
2. `1425-manager-rerun-recorded-challenge-low-husky-pre-push-521-70f5c7f7` (`OPEN`, `LOW`, `low-severity`, `docs/deferrals.jsonl:1313`)
   - **Harm gone:** commit `982ae0201` removed the four trial lines. `.husky/pre-push` is now the same file as on `dev` (blob `9e14d44f2`).
   - **Not shown, full gate:** the row also wants the full gate to have run on the result. This run records only `pnpm bkit:gate:changed (5 changed files)`, which passed after the removal.
   - **Not done, guard test:** the row says that a test goes in with or after the removal. `.husky/pre-push names no feature branch in its choice of gate` is not in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`.
   - **Commit subject:** the subject of `HEAD` does not start with `Revert "`. The commit that is pushed last still has to keep to this.
3. `1300-manager-s-answer-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-550-699d836a` (`CLOSED`, `LOW`, `docs/deferrals.jsonl:1314`)
   - **Leaves uncovered:** nothing. Deliverables 1 to 3 above confirm the fix it names.

### Out of scope in the plan

All five are declared in the plan's Out of Scope table (lines 28 to 32) and come from issue #1425.

1. **Who the record names where the `active` file is missing:** a clone without that file still records `owner`. #1391 makes the file a standing rule for cloud builds.
2. **`managedRunFor` and the migration in `.bkit/core/engine/ledgers/`:** both stay as they are, and the diff against `dev` touches neither.
3. **"Item 1: already built", marked "check this first":** confirmed. `route --rerun in a bound managed run records Try again by manager with why rerun` is at `decisions.test.ts:5306`, and its file passed.
4. **The blocker #1391:** dropped, because this fix does not need it.
5. **A marker of its own:** dropped, because the one marker from #1391 is enough.

### Advisory conditions in the plan

These do not count towards the verdict.

- **Owner's confirmation is open:** the plan's `Breaking Changes confirmed` box (line 45) is not ticked. The manager, not the owner, accepted the two protected-file changes (`build-decision-1-1.md`, Q1), and `build-summary.md:26` lists that answer as not confirmed. The diff stays within the two listed files and the described change.
- **Assumption "no code reads the sentence to learn who answered":** it holds. The one non-test reader found that tells owner from manager takes `by` from its own field and matches only `Try again` in the text (`.bkit/core/engine/commands/workflow/counters.ts:636`). The full sentence is otherwise only in tests and docs.

## Lazy Deferrals

None

## Handover Notes

None
