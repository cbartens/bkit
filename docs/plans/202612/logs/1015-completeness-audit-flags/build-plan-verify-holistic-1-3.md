Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 7, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Holistic`

## Groups Verified

3 of 3

## Integration Gaps

0.

- **Group 3 on top of Groups 1 and 2:** Task 7 narrows the exemption that Tasks 3 and 5 built for a visit with only the gate's row, and Task 9 repairs the changed-log lookup of Task 1. The writer split, the `status route` waiver and the Step 7 repair are unchanged, and their tests pass beside the new ones.
- **Checker and workflow text:** `bkit-build.md` sends a finished fix back to a verify round, and the checker now reports that round as skipped after a restart too.
- **Journal and checker:** in a scratch clone on this feature branch, a call without `--file` was journaled in this feature's own `status.jsonl`.
- **Other callers of `resolveActiveRun`:** `junit.ts`, `status.ts`, `step-base.ts` and `tests-changed.ts` use the same signature and result shape, and their tests pass.
- **Module boundary:** `lib-boundaries.test.ts` passes.

## Previously Attempted

- **Holistic attempt 1** (`build-plan-verify-holistic-1-1.md`): `PASS` for Tasks 1 to 4. Task 5 was added after the manager's landing review.
- **Holistic attempt 2** (`build-plan-verify-holistic-1-2.md`): `PASS` for Tasks 1 to 5. Challenge round 1 then added Tasks 7 and 9. Task 7 closes the restart part of the limit that attempt 2 noted.
- **Group rounds:** Group 1 `CONCERNS`, then `PASS` after one repair. Groups 2 and 3 `PASS` in their first round.

## Notes

- **What was judged:** this build's own commits, `1a437ce87..HEAD`. The eight earlier commits in the supplied diff, among them the `.husky/pre-push` change, were not judged.
- **Planned tests:** all 23 `TEST FIRST` tests exist under their planned names, and the 23 `Derived Test Matrix` rows each name one task.
- **Tests run:** 207 pass in `lib.test.ts`, `status-holes.test.ts`, `completeness.test.ts` and `lib-boundaries.test.ts`. Another 226 pass in the tests of the four other callers.
- **Static checks run in the scratch clone at `HEAD`:** `bkit-check-dist --ref=HEAD`, `typecheck`, `format:tables:check`, the text ceiling check and `bkit:graph:check` exit 0. `prettier --check` and `oxlint` ran on this build's changed files only, and `ci prose` on `docs/*.md` and the root `*.md` files only; all three exit 0.
- **Not run:** the full suite, the integration suite and the holistic gate, which the workflow runs itself.
- **Task 2:** each of the three November logs gained one `workflow-failed` row at `2026-12-29T23:11:37Z`, later than the row before it.
- **Tasks 3, 5 and 7, step orders:** every order of up to four events (fix, code, pause, restart, group start) between a full round and a gate-only visit was run in Step 8 and Step 10, 781 orders each. All match the planned rule, and the four orders Task 7 names stay free of holes.
- **Tasks 5 and 7, recorded runs:** the compiled checkers at `16dfad5d2`, `614552fde` and `HEAD` give the same verdict object on all 179 build runs in the 184 tracked `status.jsonl` files. The checker at `1a437ce87` named 1,060 calls without a noun; `HEAD` names none.
- **Task 9:** with `dev` behind `origin/dev`, and with `origin/dev` merged into the branch, the lookup goes from no run to the right run. The layout with local `dev` ahead still works.
- **Limit of Task 9, judged not a gap:** when `dev` and `origin/dev` have diverged and both are merged into a branch that is not `feat/*`, an unfinished log that is only on one of them still counts as changed, and the call is not journaled. This was reproduced. `DONE WHEN` asks for one nearest merge base, which the code uses, and also says such a log never counts, which one merge base cannot ensure here. The build before this one also found no run in this layout, and no call reaches a wrong log.
- **Recorded run 915, without its stored verdict:** `completeness check` exits 0 and reports no `build-group-gate` or `build-plan-verify` hole. It stays `HOLEY` for other steps, judged against today's workflow text.
- **This run can still close `HOLEY`:** on a copy of its log the checker names `branches sync` (Step 3), `tests plan-check` (Step 4) and `branches anchor-read` (Step 5). These steps ran before the new code existed. The old lookup is the likely cause, not a proven one.
- **Sensitive files:** `status-holes.ts` and `lib.ts` with their built copies are the only protected files changed. The owner approved them in decision `1147-sensitive-file-list-approved` and in `build-decision-1-1.md` (`Q21 A`).
- **Left out on purpose:** the former tasks 6 and 8 are in `Out of Scope`, with rows in `docs/deferrals.jsonl`. Three `LOW` challenge findings on `lib.ts` also have rows there.
- **Ledger row left open:** `engine-journal-misattributes-calls-to-stale-run` keeps a narrower text. On `dev` with no live lock and no changed log, one stale log still collects calls without `--file`, as the plan's last scan allows.
- **Old count in the plan:** the advisory `Test Synchronization` box says 16 new unit cases; the plan now has 23. It gates nothing.
- **Refused call:** the guard refused a command chain with `git checkout -q -- docs/plans` in the scratch clone: "Blocked by bkit Claude Code guardrails: git checkout of a file." The step was not needed and was dropped.
- **Journal:** every `bkit` command ran in the scratch clone or on copied logs, so none added a row to this run's `status.jsonl`.

## Identified Gaps Log

None
