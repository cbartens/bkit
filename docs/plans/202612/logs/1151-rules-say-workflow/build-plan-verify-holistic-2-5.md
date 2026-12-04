Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has four groups: group 1 with tasks 1-3, group 2 with tasks 4-5, group 3 with tasks 6-8, group 4 with tasks 9-11).

## Integration Gaps

0.

- The seam logged in `build-plan-verify-holistic-2-4.md` (group 3 TASK 6 vs group 4 TASK 9 / TASK 11) is closed:
  - `.bkit/core/workflows/bkit-build.md:214` now reads `` `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out. ``. The local entry `.bkit/instructions.md:10501` and the render snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt:187` carry the same line, and the host copies were re-rendered.
  - The title rule at `:212` (`Task {N}` from the gap line) and the new `forbids it` rule fit together as `Task {N} [{file}: {rule}]`, the shape `build-decision-1-1.md` already uses. The engine finds the task number with `/\bTask\s+(\d+)\b/i` on the title (`.bkit/core/engine/commands/workflow/tests.ts:873`), so the suffix does not break the decision tick.
  - The guard in the three build carriers (`bkit-build-plan-tasks.md:100`, `bkit-build-plan-tests.md:91`, `bkit-build-plan-gaps-remediate.md:103`) needs a `Fix now` by `owner` with the step's own `fixTask`, titled with that exact file and rule. `bkit decisions answers` reads `title` from the `**Q{n} — {title}:**` header (`decisions.ts:13`), so an item written to the rule at `:214` now passes the guard.
- Seams re-checked and found consistent, as in attempt 4: `fixTask` numbering (`bkit-build.md:288-292`), `by` = `owner` for answers relayed by the manager, the decision-file Reads of the Step 7 tests and tasks dispatches (`:748`, `:776`), no decision file in the Step 14 and `/bkit-debug` dispatches (their carriers refuse every opt-out), the group 1 guard against the group 3-4 rule text, and the group 2 bullet order against the group 4 rewording.

## Previously Attempted

- Group verifies: `build-plan-verify-1-1.md` `CONCERNS` then `-1-2.md` `PASS`; `-2-1.md` `FAIL` then `-2-2.md` `PASS`; `-3-1.md` `CONCERNS` (settled by `build-decision-2-1.md`); `-4-1.md` `CONCERNS` then `-4-2.md` `PASS`.
- Holistic round 1: `build-plan-verify-holistic-1-1.md` `CONCERNS`, `-1-2.md` and `-1-3.md` `PASS`.
- Holistic round 2: `-2-1.md` `CONCERNS`, `-2-2.md` `PASS`, `-2-3.md` `PASS` (tasks 1-8), `-2-4.md` `CONCERNS` (the title seam; TASK 9 left off). `build-holistic-gate-2-4.md` failed `workflow-shape.test.ts:1457` on the shortened `Owner decisions` bullet. `build-decision-2-2.md` (Q1 `Try again`) sent both to `build-plan-gaps-remediate-holistic-2-4-log.md`, which logged both gaps `DONE`.

## Notes

- Mode `Holistic`. Judged at HEAD `1e8cc278b` against `tmp/bkit-diff-1151-rules-say-workflow.md`, which is byte-identical to `git diff e3a11e71f HEAD -- . ':!docs/plans'` (merge-base with `dev`, 129 files). No brief read for this step has a `Deviations` section. No test-first audit report was supplied.
- Decision records (per `bkit decisions answers`):
  - `build-decision-2-1.md` (`ASSUMED`): Q1-Q3 accept the workflows ceiling 56709 (TASK 6), the prompts ceiling 79615 (TASK 7) and the raise of both against TASK 8's "lower only". Each is `by: headless`, `assumed: true`: assumed, not the owner's acceptance. Not counted as gaps.
  - `build-decision-1-1.md` (`DECIDED`, owner, `Fix now`, fixTask 6): replaced by the later plan edit and the #1164 Out of Scope row; groups 3-4 are judged as the owner's latest instruction, as in earlier attempts.
  - `build-decision-2-2.md` (`DECIDED`): Q1 `Try again` by `headless`. Q2 lists `answer: null`, as expected, because a `Try again` loop answer means the items need no decision.
- The `Owner decisions` bullet at `bkit-build.md:83` is back to its merge-base wording word for word (`git diff e3a11e71f HEAD` shows no change there), and `workflow-shape.test.ts` passes.
- TASK 1-8, 10 and 11 satisfied as in `build-plan-verify-holistic-2-4.md`. The fix round touched none of their DONE WHEN facts.
- TASK 9 satisfied: the Step 7 Reads pass the decision-file glob, the build carriers take a `Fix now` only from `bkit decisions answers`, and the item rule now puts the file and rule in the title the guard checks. So an owner's `Fix now` on a `forbids it` item can be applied in Step 7, not logged `BLOCKED`.
- Checks run in this attempt:
  - `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/render/trackers.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts` and `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: 8 files, 921 tests passed.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no output.
  - `pnpm bkit:text:ceiling check`: `ok — prompts 79615, workflows 56709`.
  - `pnpm exec tsx .bkit/core/engine/cli.ts check`: 0 blockers, 13 advisories, no tracked file changed.
- Mandatory tasks: each of the 12 `Derived Test Matrix` rows has its test in the task it names, and those tests pass. The one `Documentation Updates` row (`docs/testing.md`) is done. `docs/observability.md` does not apply, because no error path changed.
- Out of scope, proposed separately (not gaps; no DONE WHEN names them):
  - To make room for its added words, the fix round shortened two sentences that predate this branch (both are in the merge-base `e3a11e71f`). The `Limits` bullet (`bkit-build.md:118`) now says "asks again once it is used up" instead of "once that allowance is used up", which means the same. The Decision Pause `Fix now` step (`:289`) lost "Right after the task block is written or rewritten,". The recording still happens before `tests plan-check`, so Step 7 still sees the `fixTask`. TASK 6 allows trimming within the Decision Pause section, but `Limits` sits outside it. The question text of `build-decision-2-2.md` Q2 said the trim should come from words #1151 itself added. The log `build-plan-gaps-remediate-holistic-2-4-log.md` calls the trimmed words "#1151 wording", but both sentences predate this branch. The `Limits` wording now differs from the `bkit-debug.md` and `bkit-ship.md` copies, which still say "that allowance". This is not a shared clause, so the instructions check stays clean.
  - Carried from attempt 4: no test pins that `decisions apply --by=headless` leaves a `forbids it` item unanswered; the `forbids it` bullet lists no options; the `docs/testing.md:1011` row names only the group 1 guard; the open LOW challenge deferrals (`docs/deferrals.jsonl`, keys `1151-rules-say-workflow-challenge-low-*`).
- No new bug or flaky test was found, so nothing was appended to `docs/failures.jsonl`.

## Identified Gaps Log

None
