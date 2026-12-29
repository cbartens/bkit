Verdict: FAIL
Failures: 3
Fixable: true
Tasks: 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-2-1.md` (attempt 1): `CONCERNS`, 2 gaps (tasks 8 and 9), tasks 6, 7 and 10 satisfied.
- `build-plan-gaps-remediate-2-1-log.md`: fixed both gaps, then merged task 10's one-carrier clause `challenge-security-real-path` into the shared `challenge-low-no-real-path` clause after `instructions.test.ts` failed, which left task 10's planned test red (logged there as `BLOCKED`).

## Notes

- Judged against `build-diff-2-2.md` (changes since group 2 started). The brief's `Deviations` section ("Stop at the Step 16 held close.") names no task, so it changes no task judgement.
- Tests: after the 1-minute load read 2.82, ran `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts` and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` in full: 4 files, 608 passed, 1 failed. The one failure is task 10's planned test `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` (AssertionError: expected 0 to be greater than 0, `instructions-coverage.test.ts:426`). `instructions.test.ts` passes, including "every clause reaches the cut-off of one surface it applies to". `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only) exited 0 with no pending changes.
- Test-first audit (`build-tests-green-2-2.md`): `Enforced: true`, 1 gap (task 10 `not-green`, `Fixable: true`, which stands because the engine set it). No `Unproven`, `Taken over`, `Updated tests` or `Already landed` sections. Tasks 6 to 9 are red then green.
- Task 10 carries two entries: the audit's `not-green` line at its engine-set `Fixable: true`, and a `Fixable: false` entry for the cause. As the run manager said, the merge goes against task 10's plan text (a challenge-2-only line beside an unchanged shared clause). The planned test can only pass on a store clause whose carriers line names `bkit-build-challenge-2` literally, and the store's own cut-off test forbids a one-carrier clause. No code fix makes both pass, so the owner chooses between rewriting the planned test and changing the task's shape. The merged clause does meet the two statements the DONE WHEN asks for, in both challengers and every host mirror. It also covers the open LOW deferral `885-necessity-simplicity-across-challenge-low-bkit-instructions-md-3984-2029db57` (the challenger reading "today" as the code before the merge). That row stays `OPEN` in `docs/deferrals.jsonl`; this is noted here for the owner and not logged as a gap.
- Tasks 6 and 7 (one fix): `bkit-design-review-1` step 8 has not changed since attempt 1. It still asks in `Risks & Open Questions`, never for a safeguard, test or observability part, and the store line and mirrors match. `bkit-design-update` step 5 applies the item as a question, and its step 10 requires options, `Recommended` and `Default if unanswered` for that question. The line says "no accident or attacker reaches" and does not name "untrusted input". The DONE WHEN asks it to match `challenge-low-no-real-path`, which now names "untrusted-input" outright. Attempt 1 judged this covered and I keep that call, but the two lines now differ by that one term.
- Task 8: the `Q1` bullet (`.bkit/core/workflows/bkit-design.md:277`) now reads "`Default if unanswered: the issue as written`, headless or at stop". That overrides, for this one question, the general headless walk (`:265`, "Take each recommended answer as given") and the stop fill (`:319`), and leaves both routes unchanged as the DONE WHEN requires. The store line, `bkit-design.none.txt`, `.bkit/core/.bkit/workflows.md` Step 3 row, `.bkit/workflows.md` and every host copy match. Satisfied.
- Task 9: see the gap. The source-design part of the attempt 1 gap is fixed. The "already asks" part was not flagged in attempt 1 although its wording has not changed since. I found it on this pass.
- The `scripts/gate/bkit-text-ceiling.json` raise in d9cb3f4f8 (prompts 79691, workflows 56702) is the owner's record, per the run manager; not a gap. The task 9 fix needs about one more word, so it may hit the ceiling.
- `build-decision-1-1.md` (`bkit decisions answers`: q1 "Holistic verify", answered `Try again` by `headless`, assumed false) is group 1's holistic record. It accepts no group 2 gap.
- Derived Test Matrix rows for tasks 6 to 10 each name their test in that task's `TEST FIRST`, which the test-first audit gates. The group 2 `DONE WHEN` fields do not name the tests word for word. I counted the `TEST FIRST` naming as covering this and logged no gap.
- Documentation Updates: the `.bkit/core/.bkit/workflows.md` row (task 8 Grill wording) is updated. `.bkit/core/.bkit/prompts.md` does not describe the changed lines in detail (searched for necessity, smaller alternative, real path and caveat; agent names were found as the known hit), so it needed no edit. No error-logging code changed, so `docs/observability.md` does not apply.

## Identified Gaps Log

TASK 10: `.bkit/core/engine/tools/instructions-coverage.test.ts` `bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause` — not-green — Fixable: true
TASK 10: DONE WHEN shape cannot be built as planned. The planned test above fails (AssertionError: expected 0 to be greater than 0 at :426). The fix round merged the task's challenge-2 clause into the shared `challenge-low-no-real-path` clause (`.bkit/instructions.md:3984`, carriers `bkit-build-challenge-*`), so both challengers now say "in the code the diff leaves" and "an accidental, attacker-triggered or untrusted-input path, even unobserved, keeps its `severity`". That meets the DONE WHEN's two statements in `bkit-build-challenge-2` and every host mirror, but not its "beside the shared clause" shape, and it also rewrites challenge-1's LOW line. The planned test cannot go green by code alone: it needs a store section whose carriers line names `bkit-build-challenge-2` literally, sync writes `bkit-build-challenge-*` for a clause both challengers carry, and a challenge-2-only clause fails `.bkit/core/engine/tools/instructions.test.ts` "every clause reaches the cut-off of one surface it applies to" (the store's rule that a one-carrier clause belongs back in its file). Closing it needs a choice the plan does not make: accept the merged shared clause and have the tests step rewrite the planned test to read the `challenge-low-no-real-path` clause, or keep a challenge-2-only line as plain prompt text outside the store and rewrite the test to read the prompt — Fixable: false
TASK 9: `.bkit/core/prompts/bkit-plan-review-1.md:77` now exempts a designed plan outright ("unless a source design exists"), which closes attempt 1's gap, but the second exemption reads "that section already settles it", while the DONE WHEN requires the line to fire "only when `Open Questions & Assumptions` does not already ask that choice". An open question is unsettled by definition, and the generator rule it pairs with (`.bkit/core/prompts/bkit-plan-generate.md:50`, `Smallest alternative`) uses "settles" for a design or owner choice and sends the unsettled case to "ask in `Open Questions & Assumptions`". So a reviewer that finds the generator's own open question still reads the choice as not settled and raises `CRITICAL`, and `@bkit-plan-update` asks the owner a second time, which is the finding's own path. This wording is unchanged since attempt 1. Fix: make the line exempt a choice that section already asks (for example "unless a source design exists, an owner decision settles it or that section already asks it"), with the `.bkit/instructions.md` `[smallest-change]` line for `bkit-plan-review-1` and every host mirror matching — Fixable: true
