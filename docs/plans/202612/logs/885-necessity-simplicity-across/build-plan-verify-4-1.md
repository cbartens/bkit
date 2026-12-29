Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 14, 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`, judged against `build-diff-4-1.md`. The brief's `Deviations` ("Stop at the Step 16 held close") names no task, so it changes no judgement here.
- Test run: `pnpm exec vitest run` on `question-option-format.test.ts`, `workflow-shape.test.ts`, `instructions-coverage.test.ts`, `instructions.test.ts` and `render/trackers.test.ts` (the `bkit-design.none.txt` snapshot): 5 files, 722 tests passed. The four planned tests are among them. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (no-write sync report) exits 0 with no changes reported. `node dist/cli.js check` exits 0 and reports no mirror drift.
- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`; all four planned tests went red then green. There is no `Taken over`, `Updated tests` or `Already landed` section. The group diff only adds tests to the three test files.
- TASK 13: `.bkit/core/workflows/bkit-design.md` `:265` (headless walk), `:319` (stop fill) and `:329` (draft label) now name `Default if unanswered` and "the defaults". The `.bkit/core/.bkit/workflows.md` Step 3 row, `.bkit/workflows.md`, the two `.bkit/instructions.md` store blocks, `bkit-design.none.txt` and the `.claude`, `.cursor`, `.opencode`, `.agents/skills` and `.agents/plugins` copies match. A search for "recommended answer as given" outside `docs/plans/**` finds only the new test's negative assertion. The remaining "recommended answer" hits in Step 3 (the asked-turn format and the draft-scenario question, where "yes" accepts the recommendation) are correct as they are. Not ticked, because of the one gap below: the engine's `--from-grill` row reason and `.bkit/core/.bkit/pipeline.md` still say the grill took its recommendation. The `chose` field itself does carry the default, so the DONE WHEN's Q1 outcome is reached.
- TASK 14: `.bkit/core/prompts/bkit-plan-review-1.md:77` reads "unless a source design exists, an owner decision settles it or that section already asks it", which is the wording task 12's DONE WHEN gives. `.bkit/core/prompts/bkit-plan-generate.md:50` cites the source design first and asks only when "no source design or such choice exists". Both `[smallest-change]` store lines and all five host mirrors (`.claude`, `.cursor`, `.opencode`, `.codex` TOML, `.agents/plugins`) match. The old wordings ("settles it, or that section already asks"; "Cite the design or earlier owner choice") are gone everywhere outside `docs/plans/**`. Satisfied.
- TASK 15: the same line keeps "every safeguard, test and observability part" and carries `Default if unanswered: the plan as written`. The store line and mirrors match. The new `instructions-coverage.test.ts` test derives the lines from `criticalLines()` as the TEST FIRST asks. Satisfied.
- Each `Derived Test Matrix` row for tasks 13-15 names its test in that task's `TEST FIRST`, which the test-first audit gates. This verify counted that as covering the row, as the group 2 and 3 verifies did. `Documentation Updates` rows are left to the holistic check, because group 4 adds none.
- `build-decision-1-1.md` and `build-decision-1-2.md` cover groups 2 and holistic attempt 1, not group 4, so no gap here rests on them.
- Plan-execute raised the prompts ceiling in `scripts/gate/bkit-text-ceiling.json` (79691 to 79713, with a reason naming tasks 14-15) and lowered the workflows ceiling by one. That is how the gate budget is normally moved, so it was not logged. The new `bkit-plan-generate.md:50` line uses "; **If**" in the middle of a sentence. This is a wording observation, not a gap.

## Identified Gaps Log

TASK 13: Step 3 now takes and records each `Default if unanswered`, but two places that describe the recorded answer still say it is the recommendation. (1) `.bkit/core/engine/commands/workflow/decisions.ts:706` (and `dist/commands/workflow/decisions.js:562`) writes `reason: "the grill took its recommendation without asking the owner"` on every `decisions record --from-grill` row, so the smaller-change `Q1` row the DONE WHEN names now reads `chose: the issue as written` with a reason claiming the grill took its recommendation (the smaller change). (2) `.bkit/core/.bkit/pipeline.md:50` (mirrored to `.bkit/pipeline.md`) still reads "skipped headless: recommended answers recorded as assumed". Fix: reword the reason to name the default (for example "the grill took its Default if unanswered without asking the owner"), run `pnpm build` so `dist/` matches, and change the pipeline line to "defaults recorded as assumed", then re-render the mirror — Fixable: true
