Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has 3 groups).

## Integration Gaps

1 integration gap.

- **Debug sensitive-file `Stop` vs the debug resume and mode switch (Task 4, the holistic attempt 1 resume fix, Step 6 sub-step 5):** The holistic fix added the Resume bullet `**If** number = 7 → run Step 6 sub-step 4 first` to `.bkit/core/workflows/bkit-debug.md` (line 53). After the owner picks `Stop` at sub-step 4, the next run re-asks the question as intended. It then follows the Resume `Route` to Step `number` (7), so sub-step 5 never runs. Sub-step 5 is what switches a NORMAL run to SOAK when the diagnosis set `Mode: SOAK` (the `decisions record` switch row and `status meta --debug-mode=SOAK`). `DEBUG_MODE` on resume comes from the Step 2 meta row, so it is still NORMAL. The resumed run therefore runs Step 7 Failure Remediate on a soak diagnosis instead of Step 8. The bullet also sits before the Resume `Route`. A resume that exits 4 (to the Failure Path), or one where `CI_GENERATION` changed (back to Step 3), first asks the owner about a diagnosis that the run then throws away. The plan already decides the behaviour ("the next run resumes here"), so the holistic fix round can close this gap: run sub-steps 4-5 together on resume, after the Route's exit-4 and `CI_GENERATION` checks.

## Previously Attempted

- `build-plan-verify-1-1.md` (Group 1, CONCERNS): Task 2 left open because its planned template-shape test was wrong.
- `build-plan-gaps-remediate-1-1-log.md`: blocked, because a code step may not rewrite a planned test.
- `build-decision-1-1.md`: Q1 `Fix now`, `fixTask` 6.
- `build-plan-verify-2-1.md` (Group 2, PASS): Task 6 satisfied.
- `build-plan-verify-holistic-1-1.md` (Holistic attempt 1, CONCERNS): one integration gap. The debug sensitive-file question was lost on resume, and `Stop` wrote no handover.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: that gap marked DONE (Resume bullet for `number` = 7; `Stop` runs **Loop Question** steps 5-6). The gap is closed as stated: `Stop` now writes `debug-handover.md`, posts it and releases the lock. The new Resume bullet causes the gap logged above.
- `build-plan-verify-3-1.md` (Group 3, PASS): Task 7 satisfied.

## Notes

- Ran here: `instructions.test.ts`, `template-shape.test.ts`, `sensitive-files.test.ts`, `owner-wait-rows.test.ts`, `agent-text-ceiling.test.ts`, `template-path-refs.test.ts`, `question-option-format.test.ts` and `render/trackers.test.ts`. Result: 8 files, 462 tests passed.
- `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and prints nothing, so there is no drift. `pnpm bkit:text:ceiling check` prints `ok — prompts 85136, workflows 56607`. `node dist/cli.js check` exits 0 with advisories only. `node dist/cli.js tests plan-check --plan=docs/plans/202612/1155-ask-owner-change-plan.md --existence=report --no-packing` reports 0 problems.
- Task 1: outside `docs/plans`, `git grep -l 'CI edits'` hits only `.bkit/instructions.md` (the `retired` block), the absence checks in `instructions.test.ts`, the archived audit `docs/audits/202611/agent-rules.md` and append-only `docs/decisions.jsonl`. The four audit-template "retag" lines changed nothing: neither `main` nor this branch has a `[ci-edits]` or `[sensitive-files]` tag in those templates. They are listed as `specialised` audit carriers in the `sensitive-files` entry, which `instructions.ts` accepts.
- Task 7: the rule text matches the plan word for word in `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`, `.agents/rules.md` and the eight prompts. The `instructions.test.ts` carrier test checks the prompts. The group 1 tests are byte-unchanged since the holistic fix commit `18568d4f1`. The ceiling raise in `scripts/gate/bkit-text-ceiling.json` comes from commit `b777c6167` ("word ceiling raised by owner after tightening"). That commit message is the only record of the owner's raise.
- Task 5: decision row `1155-sensitive-files-simple-plan-rule` still describes what shipped.
- Build integration holds. A `Sensitive files` gap at the Decision Pause is a hard blocker with `Recommended: none`, so a headless run gets `decisions apply` exit 4 and goes to the Failure Path (Q1, A). `Fix now` titled with the file and rule reaches both build code prompts through the decision file in their Read.
- Every Derived Test Matrix row has its test in one task, and each of those tests passes. Both Documentation Updates rows that call for a change are done: the `docs/testing.md` row and the `.bkit/core/.bkit/workflows.md` line. `docs/observability.md` exists but does not apply, because the change adds no runtime error path.
- Out of scope and not logged: the `templates-content.test.ts` issue-form failures that already fail on the base (`docs/failures.jsonl` key `change-form-test-reads-removed-bkit-change-yml`), and the `bkit:generate` graphify version block. No `DONE WHEN` names either one.
- No test-first audit report was supplied, so step 8 had nothing to decide. No decision record accepts the integration gap.

## Identified Gaps Log

INTEGRATION: TASK 4 and the holistic resume fix in `.bkit/core/workflows/bkit-debug.md` — after `Stop` at Step 6 sub-step 4 (`**Q1 — Sensitive file:**`), the Resume bullet `**If** number = 7 → run Step 6 sub-step 4 first` re-asks but then routes to Step `number` (7), skipping sub-step 5, so a diagnosis with `Mode: SOAK` never records the switch (`status meta --debug-mode=SOAK`) and the resumed run runs Step 7 Failure Remediate in NORMAL mode instead of Step 8 Soak; the bullet also sits before the Resume `Route` (exit 4 → Failure Path, `CI_GENERATION` changed → Step 3), so the owner is asked about a diagnosis the run then discards — Fixable: true
