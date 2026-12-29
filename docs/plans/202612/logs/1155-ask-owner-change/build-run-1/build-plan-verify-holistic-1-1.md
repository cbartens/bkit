Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (the plan has 2 groups).

## Integration Gaps

1 integration gap.

- **Debug sensitive-file question vs debug resume (Task 4 against the existing debug Resume rule):** `.bkit/core/workflows/bkit-debug.md` Step 6 sub-step 4 asks `**Q1 — Sensitive file:**` after sub-step 3's `steps finish` has already recorded `debug-failure-diagnose` as DONE, and the answer lives only in the session variable `SENSITIVE_APPROVED`. The debug Resume rule (line 49) continues after the last DONE step, so a resumed run starts at Step 7 (or Step 8 in soak), never asks again, and passes no `Approved sensitive files` to remediate or soak. The sensitive file stays unedited (the remediate and soak prompts log it `BLOCKED`), so the rule is not broken, but the owner is never asked on the resumed run and the option text "the next run resumes here" is false. The `Stop` route also says "**STOP** with a handover" without the handover steps the Loop Question `Stop` runs (write `debug-handover.md`, `workflows handover --post`). The plan dictates the resume-here behaviour, so the holistic fix round can close it.

## Previously Attempted

- `build-plan-verify-1-1.md` (Group 1, CONCERNS): Task 2 left open on its wrong template-shape test.
- `build-plan-gaps-remediate-1-1-log.md`: blocked, as a planned test may not be rewritten by the code step.
- `build-decision-1-1.md`: Q1 `Fix now`, applied headless (`LOCAL`), `fixTask` 6.
- `build-plan-verify-2-1.md` (Group 2, PASS): Task 6 satisfied.

## Notes

- Task 2 is now satisfied: Task 6 narrowed its test to count only the box inside the Breaking Changes section. `template-shape.test.ts` passes. The template carries `**Sensitive-file changes:**` above the existing box. The three plan prompts carry their lines. `node dist/cli.js tests plan-check --plan=docs/plans/202612/1155-ask-owner-change-plan.md --existence=report --no-packing --log=…` reports 0 problems.
- Re-run here: `instructions.test.ts`, `template-shape.test.ts`, `sensitive-files.test.ts`, `owner-wait-rows.test.ts` and `template-path-refs.test.ts` give 5 files and 232 tests passed. `render/trackers.test.ts` (the none-render snapshots) gives 109 passed. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 with no drift. `node dist/cli.js check` exits 0 with advisories only.
- Task 1: outside `docs/plans`, `git grep -l 'CI edits'` hits `.bkit/instructions.md` (the `retired` block), the new test's absence checks, the archived audit `docs/audits/202611/agent-rules.md` and append-only `docs/decisions.jsonl`. None of these is live wording, as group 1 verify also judged.
- Build integration holds. Both build code steps and the holistic fix step read the newest `build-decision-{RUN}-*.md`, so a `Fix now` at the Decision Pause reaches the `Sensitive files` opt-out. The new pause line sits beside the existing `forbids it` line and has the same shape.
- The edge case "A managed run" has no task or matrix row. The rule text ("the owner's approval of that change") covers it in prose, and the manager is outside `.bkit/core`, so this is not logged as a gap.
- Group-gate items are not counted as gaps, because no `DONE WHEN` names them. They are: the word ceiling (prompts and workflows over the limit, which only the owner raises); the 2 `templates-content.test.ts` issue-form failures that already exist on the base (`docs/failures.jsonl` key `change-form-test-reads-removed-bkit-change-yml`); and the group 2 `bkit:generate` graphify version block.
- Every Derived Test Matrix row has its test in one task. Both Documentation Updates rows that call for a change are done (`docs/testing.md` row, `.bkit/core/.bkit/workflows.md` line). `docs/observability.md` does not apply, because the change has no runtime error paths.
- No test-first audit report was supplied, so step 8 had nothing to decide.

## Identified Gaps Log

INTEGRATION: TASK 4 `.bkit/core/workflows/bkit-debug.md` Step 6 sub-step 4 asks `**Q1 — Sensitive file:**` after Step 6 `steps finish` has marked `debug-failure-diagnose` DONE and holds `SENSITIVE_APPROVED` only in the session, but debug Resume (`status resume`, continue after the last DONE step) restarts at Step 7 (or Step 8 in soak): after `Stop`, or an interruption after `Approve`, the next run never re-asks and invokes remediate or soak with no `Approved sensitive files`, so the option text "the next run resumes here" is false; the `Stop` route also says "STOP with a handover" but writes no `debug-handover.md` and runs no `workflows handover --post`, unlike the Loop Question `Stop` (steps 5-6) — Fixable: true
