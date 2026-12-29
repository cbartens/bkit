Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 6, 7, 10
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

None

## Notes

- Judged against `build-diff-2-1.md` (changes since group 2 started). The three task test files (`.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`) were re-run after the 1-minute load fell to 7.82: 3 files, 466 tests passed. The test-first audit (`build-tests-green-2-1.md`) reports `Enforced: true`, `Gaps: 0`, no `Unproven`, `Taken over`, `Updated tests` or `Already landed` sections.
- Tasks 6 and 7 are one finding done as one fix (run manager's fact). `bkit-design-review-1` step 8 now raises the necessity caveat as a question in `Risks & Open Questions`, never for a safeguard, test or observability part, and counts a case an accident or attacker reaches as seen. `bkit-design-update` step 5 applies the item by adding that question (its step 10 already requires options, `Recommended` and `Default if unanswered` for added `Risks & Open Questions` items), so the guarded part is not deleted. The store line and all host mirrors (`.claude`, `.cursor`, `.opencode`, `.codex`, `.agents/plugins`) match. The DONE WHEN's "untrusted input" is not named word for word; the line matches the `challenge-low-no-real-path` wording ("accidental or attacker-triggered"), which the DONE WHEN names as the target, so this was not logged.
- Task 10: new store clause `challenge-security-real-path` (carrier `bkit-build-challenge-2`) and the matching prompt line in every host mirror.
- Task 8: the bullet, store line, `.bkit/core/.bkit/workflows.md` Step 3 row, `bkit-design.none.txt` snapshot and host copies all changed, and its test passes, but the behaviour the DONE WHEN names is not reached (gap below).
- Task 9: the line and mirrors changed and its test passes, but the exemption is narrower than the DONE WHEN (gap below).
- The `scripts/gate/bkit-text-ceiling.json` raise in d9cb3f4f8 (prompts 79656 → 79691, workflows 56696 → 56702) is the owner's own terminal record per the run manager; not a gap. Both gap fixes need only a few words, but they may hit the ceiling again.
- `build-decision-1-1.md` is a holistic `VERIFY_GAPS` question stub from group 1 and accepts no group 2 gap. No `build-plan-verify-2-*` or `build-plan-gaps-remediate-2-*` files existed before this attempt.
- The `Documentation Updates` row for `.bkit/core/.bkit/workflows.md` covers task 8 and was updated. `.bkit/core/.bkit/prompts.md` has no wording at the level of the changed lines, so no edit was due. No error-logging code changed, so `docs/observability.md` does not apply.

## Identified Gaps Log

TASK 8: `.bkit/core/workflows/bkit-design.md:277` pins `Default if unanswered: the issue as written` on the smaller-change `Q1`, but the routes the DONE WHEN names still read the recommendation, not the default: the `GRILL_ASK` = false walk at `:265` says "Take each recommended answer as given", and the stop fill at `:319` says "Unanswered at stop → `Assumed, not confirmed`, with the recommended answer". When the Grill recommends the smaller change, a headless run or a human stop still records the cut as assumed, so "never assume the cut" is not met; only the `.bkit/core/.bkit/workflows.md` Step 3 row claims "headless runs and stops included". Fix inside the `Q1` bullet (routes stay as they are): say a headless walk or a stop takes the issue as written for this question, with the store line, snapshot and host copies matching — Fixable: true
TASK 9: `.bkit/core/prompts/bkit-plan-review-1.md:77` now reads "unless a source design, an owner decision or that section already settles it", which exempts a designed plan only when its design settled this particular alternative. The DONE WHEN requires the line to fire "only for a plan with no source design", and the finding's own case is a designed plan "whose design never named the alternative"; a reviewer can still read such a design as not having settled it and raise `CRITICAL`. Fix: exempt any plan that has a source design outright (for example "unless the plan has a source design, or an owner decision or that section already settles it"), with the `.bkit/instructions.md` `[smallest-change]` line and host mirrors matching — Fixable: true
