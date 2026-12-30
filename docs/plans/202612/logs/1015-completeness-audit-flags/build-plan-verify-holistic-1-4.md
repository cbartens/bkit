Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 7, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Holistic`

## Groups Verified

4 of 4

## Integration Gaps

0.

- **Group 4 on top of Groups 1 and 3:** Task 10 changes only `changedLogs` in `lib.ts`, the third of the four lookups Task 1 added, and replaces the single nearest merge base of Task 9. The branch, lock and last-scan lookups are unchanged. The tests of Tasks 1 and 9 pass beside the new one.
- **Groups 2 and 3 in the checker:** `status-holes.ts` and its built copy have not changed since holistic attempt 3.
- **Lookup and journal together:** in a scratch repository where `dev` and `origin/dev` have diverged and both are in a `claude/*` branch, `bkit tasks open` without `--file` wrote its `engine-call` row into the branch's own run and into no other log. The build at attempt 3 wrote no row there.
- **Other callers of `resolveActiveRun`:** `junit.ts`, `status.ts`, `step-base.ts` and `tests-changed.ts` use the same signature and result shape, and their tests pass.
- **Module boundary:** `lib-boundaries.test.ts` passes.

## Previously Attempted

- **Holistic attempt 1** (`build-plan-verify-holistic-1-1.md`): `PASS` for Tasks 1 to 4. Task 5 was added after the manager's landing review.
- **Holistic attempt 2** (`build-plan-verify-holistic-1-2.md`): `PASS` for Tasks 1 to 5. Challenge round 1 then added Tasks 7 and 9.
- **Holistic attempt 3** (`build-plan-verify-holistic-1-3.md`): `PASS` for Tasks 1 to 5, 7 and 9. It noted a limit of Task 9 when `dev` and `origin/dev` have diverged. Challenge round 2 then added Task 10, which closes that limit.
- **Group rounds:** Group 1 `CONCERNS`, then `PASS` after one repair. Groups 2, 3 and 4 `PASS` in their first round.

## Notes

- **What was judged:** this build's own commits, `1a437ce87..HEAD` at `cba54467d`. The eight earlier commits in the supplied diff, among them the `.husky/pre-push` change, were not judged.
- **Planned tests:** all 24 `TEST FIRST` tests exist under their planned names, and the 24 `Derived Test Matrix` rows each name one task. The two regression guards of Task 5 exist too.
- **Tests run:** 208 pass in `lib.test.ts`, `status-holes.test.ts`, `completeness.test.ts` and `lib-boundaries.test.ts`. Another 226 pass in the tests of the four other callers.
- **Static checks run in a scratch clone at `HEAD`:** `bkit-check-dist --ref=HEAD`, `typecheck`, `format:tables:check`, the text ceiling check and `bkit:graph:check` exit 0. `prettier --check` and `oxlint` ran on this build's changed source files, with the changed docs added for `prettier`. `ci prose` ran on `docs/*.md` and the root `*.md` files only. All three exit 0.
- **Not run:** the full suite, the integration suite and the holistic gate, which the workflow runs itself.
- **Task 2:** each of the three November logs gained one `workflow-failed` row at `2026-12-29T23:11:37Z`, later than the row before it.
- **Task 9:** its `DONE WHEN` names one nearest merge base, which Task 10 replaced on purpose. Its outcome holds: a log already on `dev` or `origin/dev` does not count as changed, and its test passes.
- **Task 10, scratch repositories:** eight layouts were run on the built `lib.js` of attempt 3 and of `HEAD`.
  - With `dev` and `origin/dev` diverged, the own run is now found when it is committed, when it is untracked, and when a stale `main` exists too. Before, none of the three found it.
  - Two own runs still resolve to no run. `dev` behind `origin/dev`, `dev` merged into the branch later, and a `feat/*` branch work as before.
- **Correction to attempt 3:** it said no call reaches a wrong log in the diverged layout. That was not true when the branch has no unfinished run of its own: the build at attempt 3 then picked the unfinished run that had landed on `origin/dev`. `HEAD` picks none.
- **Docs:** `docs/testing.md` and `docs/observability.md` describe the lookup as "the checkout's changed logs" and "the run the checkout changed", which stays correct after Task 10. `docs/capabilities.md` matches a rebuild.
- **Recorded run 915, without its stored verdict:** `completeness check` exits 0 and reports no `build-group-gate` or `build-plan-verify` hole. It stays `HOLEY` for other steps, judged against today's workflow text.
- **This run can still close `HOLEY`:** on a copy of its log the checker names `branches sync` (Step 3), `tests plan-check` (Step 4) and `branches anchor-read` (Step 5), and nothing else. These steps ran before the new code existed. The old lookup is the likely cause, not a proven one.
- **Sensitive files:** `status-holes.ts` and `lib.ts` with their built copies are the only protected files changed. The owner approved them in decision `1147-sensitive-file-list-approved` and in `build-decision-1-1.md` (`Q21 A`). Task 10 stays inside the active-run lookup that the approved entry describes.
- **Approval field is empty:** `decisions answers` prints `approvedSensitive: null` for `build-decision-1-1.md`, although its answer is the owner's `Accept`. The row `decisions-answers-approved-sensitive-null-after-owner-accept` in `docs/failures.jsonl` records it.
- **Left out on purpose:** the former tasks 6 and 8 are in `Out of Scope`, with rows in `docs/deferrals.jsonl`. The `LOW` finding of challenge round 2 on linked run folders is open there too.
- **Ledger row left open:** `engine-journal-misattributes-calls-to-stale-run` stays `TRIAGED`. On `dev` with no live lock and no changed log, one stale log still collects calls without `--file`, as the plan's last scan allows.
- **Old count in the plan:** the advisory `Test Synchronization` box says 16 new unit cases; the plan now has 24. It gates nothing.
- **Refused call:** one read-only command was refused: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Unauthorized Access]." It read journal source lines and also listed environment variables whose names contain `BKIT` or `GIT_`. The variable listing was dropped, and the source was read with the search tool.
- **Journal:** every `bkit` command ran in the scratch clone or in scratch repositories, so none added a row to this run's `status.jsonl`.

## Identified Gaps Log

None
