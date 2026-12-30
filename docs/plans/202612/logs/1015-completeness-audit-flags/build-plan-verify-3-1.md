Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 3`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 7, rule:** in `check`, a gate-only visit is exempt only when the run paused or restarted after the last verify row, no group started since, and a `build-decision` row follows the last code or fix row. A restart alone no longer clears a change.
- **Task 7, step orders:** 18 orders were run in Step 8 and in Step 10 on the compiled checkers before (`614552fde`) and after (`HEAD`) the group.
  - The four orders the task names stay free of holes in both steps.
  - Fix, restart, gate goes from `CLEAN` to `HOLEY`, naming `counters derive`, `context diff` and `steps finish` under the verify step. So do pause, fix, restart, gate, and the same orders with `build-plan-tasks` in place of the fix.
- **Task 7, recorded runs:** both checkers give the same verdict object on all 179 build runs in the 184 tracked `status.jsonl` files.
- **Task 7, docs:** `docs/testing.md` § Tier-3 fail-open advisory channel states the corrected rule.
- **Task 9, rule:** `changedLogs` takes the merge base with the fewest commits to `HEAD` among `dev`, `origin/dev`, `main` and `origin/main`.
- **Task 9, scratch repositories:** four layouts go from no run to the right run: `dev` behind `origin/dev`, the same with an uncommitted log, `origin/dev` merged into the branch, and `main` behind `origin/main`. Three layouts that worked before still work. Two changed logs still resolve to no run.
- **Limit of Task 9, not a gap:** when local `dev` and `origin/dev` have diverged and both are merged into the branch, a log that is only on one of them still counts as changed, and `resolveActiveRun` returns `undefined`. The task's second clause says such a log never counts, but the single nearest merge base that its first clause asks for cannot cover this layout. The old code also returned `undefined` here, and no call reaches a wrong log.
- **Tests:** `status-holes.test.ts` (104) and `lib.test.ts` (94) pass, with the three planned tests and two regression guards among them. The group only adds lines to both files, so every existing test name and assertion stays.
- **Test-first audit:** `Enforced: true`, `Verdict: PASS`, no gaps, no unproven tests.
- **Static checks at `HEAD` in a scratch clone:** `bkit-check-dist --ref=HEAD`, `typecheck`, the text ceiling check, the graph check and `ci prose` on `docs/testing.md` pass. `prettier --check` and `oxlint` on the changed files report no problem.
- **Not run:** the full suite and the group gate, which the workflow runs itself.
- **Sensitive files:** `status-holes.ts` and `lib.ts` with their built copies are in the plan's `Sensitive-file changes`, in the owner's decision `1147-sensitive-file-list-approved` and in the plan the owner accepted (`build-decision-1-1.md`, `Q21 A`). Task 7 narrows the exemption that the approved edit added, and Task 9 repairs the changed-log lookup that the approved edit added.
- **Approval fields:** `decisions answers` prints `approvedSensitive: null` for `build-decision-1-1.md`. The manager's `Fix now` rows for both tasks hold a `reason` but no `words` or `evidence`, so they are not counted as approval here. A step that reads only those fields would not see the owner's approval.
- **Left out on purpose:** the diff holds no part of the former tasks 6 and 8.
- **Journal:** this check ran its `bkit` commands in the scratch clone, so they added no row to this run's `status.jsonl`.

## Identified Gaps Log

None
