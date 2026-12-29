Verdict: PASS
Failures: 0
Fixable: false
Tasks: 11, 12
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

None

## Notes

- Mode `Group`, attempt 1, judged against `build-diff-3-1.md`. The brief's `Deviations` section ("Stop at the Step 16 held close") names no task, so it changes no judgement here.
- TASK 11: `.bkit/instructions.md:3978` `challenge-low-no-real-path` (carriers `bkit-build-challenge-*`) stays the one home of the real-path wording; the sentence "in the code the diff leaves ... even unobserved, keeps its `severity`" is present in both `bkit-build-challenge-1` and `bkit-build-challenge-2` sources and in every host mirror (`.claude`, `.cursor`, `.opencode`, `.codex`, `.agents/plugins`). The departure from task 10's "challenge-2 only" text follows the owner's answer Q2 = B in `build-decision-1-2.md` (keep the merged clause, task 11 rewrites the test).
- Taken over (test-first audit): Task 11 `.bkit/core/engine/tools/instructions-coverage.test.ts` "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause", from Task 10. Judged as a new planned test of task 11: it reads the shared clause, checks its `bkit-build-challenge-*` carriers line (which covers `bkit-build-challenge-2`), and checks "in the code the diff leaves", "accidental, attacker-triggered or untrusted-input path" and "even unobserved, keeps its `severity`" - matching the DONE WHEN. Carrier coverage of each prompt is enforced by `.bkit/core/engine/tools/instructions.test.ts`.
- Taken over (test-first audit): Task 12 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked", from Task 9. Recorded red, then green; the rewrite only adds `already asks` and `owner decision` expectations.
- TASK 12: the smaller-alternative line now reads "unless a source design exists, an owner decision or that section already asks it" in `.bkit/core/prompts/bkit-plan-review-1.md:77`, the `[smallest-change]` store line in `.bkit/instructions.md:12397`, and all five host mirrors; a search for the old "already settles it" outside `docs/plans/**` returns no file, corroborated by the new wording hitting all seven files. Wording observation, not a gap: "an owner decision ... asks it" reads less cleanly than the DONE WHEN's example ("an owner decision settles it or that section already asks it"), but the three exemptions are all present.
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Updated tests`, `Already landed` or `Unproven` entries.
- Ran `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts`: 3 files, 543 tests passed.
- No `Derived Test Matrix` row maps to tasks 11 or 12 (both are verify-decision fix tasks); `Documentation Updates` rows are left to the holistic check.

## Identified Gaps Log

None
