Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202612/logs/1135-keep-next-labels/build-plan-verify-3-1.md` (CONCERNS, Tasks 7 and 8 satisfied; two gaps on Tasks 9 and 10), closed by `build-plan-gaps-remediate-3-1-log.md` (both gaps DONE).

## Notes

- Mode `Group`, judged against `build-diff-3-2.md` and the latest brief `build-brief-3-2.md` (no `Deviations` section).
- Ran `pnpm exec vitest run` on `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/commands/workflow/issues.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`: 4 files, 875 tests passed. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only, writes nothing) printed nothing and exited 0, run twice; the clause-sync assertions in `instructions.test.ts` pass as well.
- Test-first audit `build-tests-green-3-2.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; all nine `TEST FIRST` tests red then green. No `Updated tests` or `Already landed` section.
- Taken over (judged against Task 9 DONE WHEN, both match): `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail adds next:debug only when --next-step targets /bkit-debug" (tokenless non-debug keeps `next:ship`, a debug target replaces it with `next:debug`, a token-holding non-debug failure clears it); `.bkit/core/engine/commands/workflow/issues.test.ts` "auto failure uses issues labels and preserves unrelated labels without next:debug" (`--failed=on` keeps `next:build`, the Linear write names no `next:build`).
- Task 7: build Failure Path route has the exit 6 retry (`.bkit/core/workflows/bkit-build.md:155`), shared with ship through the `workflow-failure-next-step-refused` clause.
- Task 8: every close `--next` write (design :607, plan :511, build :1399 and :1532, debug :928) runs `issues fetch` first and passes `{LABEL_FLAGS}`.
- Task 9: engine (`workflows.ts` `failedSet` keeps `next:*` without `--token` unless the target is `/bkit-debug`; `issues.ts` `--failed=on` no longer touches `next:*`), the update-tracker `bkit:failed` branch, `.agents/rules.md` **Tracker failure label**, `.bkit/core/.bkit/workflows.md` § Tracker Integration and the `workflow-labels` clause ("else clears `next:*` once locked", the 3-1 gap) are done and synced.
- Task 10: engine prints `labels: null` with `add` / `remove` after a failed read whether or not `--label` was passed, and `workflows fail` prints `remove`; the `workflow-labels-transition` clause and the three `trackers.md` cells describe the one-MCP-read-then-delta write with the Step 1 snapshot fallback; the `/bkit-auto` Failure Path now says "null `labels`: apply `add`/`remove`" (the 3-1 gap). The clause text does not repeat "then apply state and board"; the per-tracker **Labels** fallback chain still writes state and board, so this is not a gap. The `/bkit-auto` line does not name what base the `add`/`remove` apply to (auto passes no `--label` snapshot), which an agent resolves by reading the labels; noted, not logged.
- Existing tests the code step updated to the owner's decisions (not planned tests): three in `issues.test.ts` (failed-read output now carries `add`/`remove` and `labels: null` with `--label`; a Failure Path keeps the waiting `next:*`) and one in `workflows.test.ts` (failed-read `add` now the rule delta). Each follows `build-decision-1-2.md` Q1/Q2; none loosens an expectation the decisions left in place.
- Decision records: `build-decision-1-2.md` (owner, 2026-12-10: `Fix now` on Q1 / Task 9; best-effort read on Q2 / Task 10) directs Tasks 9 and 10. `build-decision-1-1.md` concerns groups 1-2 only.
- Outside the tasks, made to fit the word and header ceilings: the `workflow-labels` clause dropped "beside phase" and "Keep `bkit:auto` (cloud opt-in)"; the shared **Limits** clause dropped "in fenced routing blocks below"; build lost "`bkit counters max --point=` reads a limit alone"; ship's exit 6 line lost "an unsubstituted placeholder included; no other usage error shares it". `scripts/gate/bkit-text-ceiling.json` workflows ceiling was lowered by hand to 56674. The `retired` lists in `.bkit/instructions.md` gained drafts that never shipped.

## Identified Gaps Log

None
