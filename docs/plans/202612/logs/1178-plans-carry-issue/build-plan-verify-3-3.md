Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 4, 5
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

- `build-plan-verify-3-1.md` (CONCERNS, 2 Task 4 gaps: plan template, triage `declaredItems`). Both were closed in attempt 2 and stay closed in `build-diff-3-3.md`.
- `build-plan-verify-3-2.md` (CONCERNS, 1 Task 4 gap: scope-check step 11 read every `pulled in` row as `CRITICAL`). The owner chose Fix now in `build-decision-1-2.md`, which added TASK 6. The gap is closed: step 11 of `.bkit/core/prompts/bkit-plan-scope-check.md` (:77) now reads "Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`." `git grep -lF` finds that text in the source, `.bkit/instructions.md` and all five host mirrors (`.agents/plugins`, `.claude`, `.codex`, `.cursor`, `.opencode`). The old step-11 text is gone outside `docs/plans` (second search, exit 1, after the same search found the new text).

## Notes

- Task 4 meets its `DONE WHEN`. The `plan-out-of-scope` clause copies every issue item word for word, as an `Exempt` row or a `pulled in` row that names what needs it, says a `pulled in` row is not `Exempt` and gets no `docs/deferrals.jsonl` row, and keeps "Required parked work belongs in the runbook". It is in the four plan prompts and every mirror. `.bkit/core/engine/tools/instructions.test.ts` passed 134/134 in the engine's run in `build-tests-green-3-3.md` (this attempt), which includes the round 1 test and the planned test. This verify did not re-run that file (machine load average was about 17). The three follow-on gaps from attempts 1 and 2 (template, triage, scope-check) are all closed, so Task 4 is on the `Tasks` line now.
- Task 6 meets the literal checks in its `DONE WHEN`, run here: `pnpm bkit:text:ceiling check` printed `ok — prompts 79483, workflows 56709` (exit 0, no `raise`; output in `tmp/verify-3-3-ceiling.txt`); the no-flag report `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing and exited 0 (nothing left to change); `instructions.test.ts` passed whole per `build-tests-green-3-3.md`. Task 6 stays off the `Tasks` line because of the one logged gap: the 8-word offset was found by forking `bkit-plan-scope-check` off two shared clauses, and one of those cuts drops meaning.
- `.bkit/core/engine/commands/workflow/plan-blocks.ts` `outOfScope` reads the table by position, not by header text, so the template's new `Why `Exempt` or `pulled in`` header does not break the triage reader.
- Task 5: `bkit decisions answers --file=docs/plans/202612/logs/1178-plans-carry-issue/build-decision-1-1.md` shows Q2 answered Accept, by owner, `assumed: false`. Its `DONE WHEN` (the owner has chosen) is met. The test-first audit's two Task 5 `not-green` gaps are therefore no gap, because that record accepts the task and nothing was built for it.
- Unproven (the owner answers at the end of the build): Task 5 `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows"; Task 5 `.bkit/core/engine/tools/instructions.test.ts` "bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL". Both belong to the accepted, unbuilt Task 5.
- Test-first audit (`build-tests-green-3-3.md`): `Enforced: true`. Task 4's planned test was red, then passed. Task 6 has no `TEST FIRST` test (`n/a`, agent-only wording). The audit has no `Taken over`, `Updated tests` or `Already landed` section.
- Observation, not a gap: `bkit decisions answers` on `build-decision-1-2.md` records Q1 as "Fix now — recommended; applied without asking (LOCAL)", by `headless`, although the owner's quoted reply says "This is my own answer" and asks for `--by=owner`. The outcome (Fix now, TASK 6) matches the owner's choice either way; the `by` field looks mis-recorded. Not logged to `docs/failures.jsonl` because it is unclear whether the apply command or the manager's call caused it.
- The plan has no `Documentation Updates` section. Every `Derived Test Matrix` row for group 3 is covered: Task 4's row by its `TEST FIRST` and `DONE WHEN`, Task 5's two rows by the owner's accept.

## Identified Gaps Log

TASK 6: `.bkit/core/prompts/bkit-plan-scope-check.md` steps 4 (:66) and 14 (:80) — the 8-word offset for step 11 was found by forking the prompt off two shared clauses: step 4 now reads "replace each `PENDING` via `Edit`." while the `replace-pending` clause keeps "... via `Edit` as content becomes available." in the 12 other prompts, and step 14 now reads "when a plan edit resolves it, or `(design change)` when only a source design change resolves it" while the `plan-review-mark-fix` clause keeps the longer wording in `bkit-plan-review-1` and `bkit-plan-review-2`; `bkit-plan-scope-check` was dropped from both clauses' carrier lists in `.bkit/instructions.md` and two new local entries were added, so the same rule now has two wordings (against `.bkit/authoring.md` § Shared wording / Say it once), and step 4 loses "as content becomes available" (fill the stub as you go), which the DONE WHEN's "a cut ... that keeps their meaning" does not allow; restore both shared sentences in scope-check and take the offset from a cut that keeps sharing, e.g. shorten the `plan-review-mark-fix` clause text in its home to the new step-14 wording (4 words x 3 carriers = 12 words), then the no-flag report, `pnpm instructions:sync`, the mirror upgrade and `pnpm bkit:text:ceiling check` — Fixable: true
