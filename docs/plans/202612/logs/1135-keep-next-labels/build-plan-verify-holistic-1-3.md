Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 groups verified: Group 1 (Tasks 1-5), Group 2 (Task 6, Jira-fixture takeover), Group 3 (Tasks 7-10, challenge round 1 findings).

## Integration Gaps

0. Group 3's engine changes (`failVerb` keeps `next:*` without `--token` unless the target is `/bkit-debug`; `--failed=on` keeps `next:*`; a failed read prints `labels: null` with `add` / `remove`) agree with the Group 1 workflow commands, the shared `workflow-labels` and `workflow-labels-transition` clauses, `.bkit/core/.agents/rules.md` **Tracker failure label**, `.bkit/core/.bkit/workflows.md` § Tracker Integration, `.bkit/core/.bkit/trackers.md`, the update-tracker `bkit:failed` branch, `dist/` and every rendered host mirror.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (PASS, Tasks 1-6) and `build-plan-verify-holistic-1-2.md` (PASS, Tasks 1-6, after the rebase onto `dev`) covered Groups 1-2 only.
- Group 3: `build-plan-verify-3-1.md` (CONCERNS, gaps on Tasks 9 and 10), closed by `build-plan-gaps-remediate-3-1-log.md`; `build-plan-verify-3-2.md` (PASS, Tasks 7-10).

## Notes

- Fresh run by this verifier: `pnpm exec vitest run` on `issues.test.ts`, `tracker.test.ts`, `tracker.integration.test.ts`, `workflows.test.ts`, `workflows.integration.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts`, `render/trackers.test.ts`: 8 files, 1127 tests passed, exit 0 (log `/private/tmp/claude-501/s/520828901350/scratchpad/1135-holistic3-tests.log`). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only) printed nothing, exit 0. All 20 `TEST FIRST` names appear exactly once in their planned files; no `.skip`, `.only` or `.todo` in those files.
- Every `Derived Test Matrix` row maps to a named test in its task's `DONE WHEN`. The plan has no `Documentation Updates` table. `docs/observability.md` exists; the changed engine paths log through the existing `attempt(..., ctx.log, ...)` route.
- Group 3 engine source and `dist/commands/workflow/{issues,workflows}.js` changed in the same commit `e1f4e8588`; the compiled files carry the group 3 lines (`onRead`, `readFailed`, the `/bkit-debug` predicate, the `--phase`/`--next` refusal). `.bkit/workflows.md` and `.bkit/trackers.md` equal their sources apart from the managed marker. The exit 6 retry, the **Labels fallback** bullet and "once locked" reach all five build mirrors; the auto "null `labels`: apply `add`/`remove`" line reaches the three host auto commands; the update-tracker `bkit:failed` branch reaches all five agent copies. This verifier did not rerun `pnpm build`, `bkit upgrade`, `bkit check` or a scratch-consumer run; Task 5's evidence is the execution records cited in `build-plan-tasks-1-log.md` and the earlier holistic reports.
- Task 7 integration: the engine refuses any `--next-step` not matching `NEXT_STEP_SHAPE` with exit 6 before writing (`workflows.ts:553-555`), so a literal `{NEXT_STEP}` reaches the new build retry.
- Decision record `build-decision-1-2.md` (owner, 2026-12-10, not assumed) supersedes parts of earlier DONE WHEN text, and this verifier judged those tasks as amended by it: Task 2's "other failures and actual Auto failure have no next labels" and matrix row 90 now hold only for a run that took its lock (Task 9, Q1); Task 8's "a failed engine read still prints a full replacement set" is replaced by `labels: null` plus `add` / `remove` (Task 10, Q2), and the queue label still lands through `add`. `build-decision-1-1.md` (owner, Fix now on Tasks 1 and 5) accepts no gap.
- Taken over (judged against Task 9's `DONE WHEN`, both match): `workflows.test.ts` "workflows fail adds next:debug only when --next-step targets /bkit-debug" and `issues.test.ts` "auto failure uses issues labels and preserves unrelated labels without next:debug". No test-first audit report was supplied to this attempt, so step 8 had nothing to decide; `build-plan-verify-3-2.md` records `build-tests-green-3-2.md` as Enforced, PASS, 0 gaps, 0 unproven.
- Observed, not logged: without `--label`, the `remove` list after a failed read cannot name labels the engine never saw (for example a stale `next:ship` beside a new `next:debug`). Every workflow close and Failure Path that writes these passes `{LABEL_FLAGS}`, so no shipped path hits this.
- No bug found to add to `docs/failures.jsonl`. Only this report was written: no source, plan or ledger edits and no commits.

## Identified Gaps Log

None
