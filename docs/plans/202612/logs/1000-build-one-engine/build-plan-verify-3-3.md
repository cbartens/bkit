Verdict: PASS
Failures: 0
Fixable: false
Tasks: 10,11,12,13,14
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

`build-plan-verify-3-1.md` and `build-plan-verify-3-2.md` both judged Tasks 10–14 satisfied with no gaps, while the wider group gate stayed red. `build-plan-gaps-remediate-3-1-log.md` repaired the Ship progress precedence (Gaps 32–33) and left the existing audit, pack, tracker, helper-clock, lock and test-file-script failures blocked. `build-plan-gaps-remediate-3-2-log.md` repaired `counter-prose-audit.test.ts` (Gap 1) and blocked on six lint errors in `loops.test.ts` (Gap 2). `build-decision-2-4.md` records the owner's `Try again` on the Group 3 verify attempt 2 pause (`decisions answers`: by `owner`, `assumed: false`).

## Notes

Verified `build-brief-3-1.md` against `build-diff-3-3.md` and the worktree at `669848e78a9dc2bb63480811d5c8528af859e5bf` on `feat/1000-build-one-engine`. The supplied diff reports partial diff coverage: `793f8efae...HEAD` spans 352 files, most of them from the merged `dev` commits. The Group 3 files and `bkit-text-ceiling.json` were therefore read with `git diff` and `git show` directly instead of from the truncated diff.

Group 3 named tests were re-run at HEAD by this verifier under the supplied `TMPDIR` and `LOCAL_STACK_LOCK_WAIT_S`:

- `pnpm exec vitest run` on `workflow-shape.test.ts` and `local-gate-audit.test.ts`, filtered to the Task 10, 11 and 12 tests: exit 0, 3 passed, 474 skipped.
- `pnpm exec vitest run` on `instructions.test.ts`, filtered to the Task 13 and 14 tests: exit 0, 3 passed, 147 skipped.
- `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, the no-write synchronization check: exit 0 with no reported changes.

Since the previous verification, the Q78 manual repair (`2d8d7c81f`, `83fa182a8`, `064010467`) changed `bkit-build.md` and several audit files. The six Group 3 tests still pass after it. Their bodies match the takeover diffs in `build-tests-green-3-3.md`. The only `instructions.test.ts` change since `fd6af7022` is the merged `Manager Rules` test from `abf000cb2`, which no Group 3 test covers.

Task results:

- Task 10: the routing test checks pre-routing eligibility in Step 8 before `loops next`. It rejects verdict, limit and repeat-test re-decisions after `loops next`. It also checks both Step 9 `steps finish --number=9` commands, the quoted `NEXT_STEP`, `--who="{HELPER_WHO}"`, the sensitive-file `Read:` and Step 14's `APPROVED_SENSITIVE` handoff.
- Task 11: the test matches `## ... Step 1 —` and keeps the single header rule, all nine command sites, both green routes, the `exit >= 2` ban and the catalog checks.
- Task 12: the test parses both gate commands with `parseFlags` against the registered `tests run` flags. It checks the executable, gate, workflow, step, attempt, file, log, `changedSince` and `sincePassOf`, then checks both labels in the Step 9 Context line.
- Task 13: the debug-only sentence `a question never resets a count` sits in `.bkit/instructions.md` under `#### bkit-debug` (line 11382 heading), and no `workflow-question-no-reset` clause remains.
- Task 14: `### workflow-strategy-held` (line 7730) is `retired: yes` with its three retired strings, and the active commands carry no strategy fields.

Test-first audit `build-tests-green-3-3.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Updated tests` or `Already landed` sections.

The `Taken over` section lists three Task 4 tests:

- Task 10 `workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values`.
- Task 11 `local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists`.
- Task 12 `local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate`.

Each line diff only relocates or tightens assertions. None drops a protection the task's `DONE WHEN` or its `Derived Test Matrix` row requires, so none is a `test-loosened` gap. Every Group 3 matrix row (Tasks 10–14) is in its own task's `DONE WHEN`, and all five Group 3 boxes in the plan are `[x]`.

`bkit-text-ceiling.json` changed `workflows.ceiling` from `57422` to `57432` with a new `reason` (`46185b06d`, "owner update"). Under the ceiling rule, a `reason` change is the owner's raise, so this is no gap. The `rules` ceiling raise with a new reason came in from the `dev` merge (`53e495d82`). No decision acceptance was used to waive a gap.

The group gate is still red. `build-plan-gaps-remediate-3-2-gate.log` ends with `failed: lint`. The lint errors sit at `loops.test.ts` lines 430, 468, 495, 496, 514 and 546, all blamed to `d0e050997`, which recorded Task 15's red tests. Those are Group 4 `TEST FIRST` tests that no Group 3 task's `DONE WHEN` or `TEST FIRST` names, so under the Group rule this is not a Group 3 gap. The tests step must rewrite them in Group 4. Group 3 changes no error-handling logic, so `docs/observability.md` adds no logging duty here. The Group 3 documentation rows (retired history in `.bkit/instructions.md` and the catalog `exit 81` trim) are done. The remaining documentation rows belong to Task 16.

## Identified Gaps Log

None
