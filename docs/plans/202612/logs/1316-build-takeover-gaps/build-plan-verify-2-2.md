Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 6, 7, 9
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

- `build-plan-verify-2-1.md`: `CONCERNS`, one gap on Task 8 (a multi-line comment after text or a list marker).
- `build-plan-gaps-remediate-2-1-log.md`: `Fixed: 1`. Both inputs that the first report reproduced now pass, so that gap is closed as written. This attempt found another form of the same comment (see the log).

## Notes

**Tasks:**

- Task 6: both gate scripts record every stage through `stageRecorder`, a stage added by a consumer included. A failed stage without a failing case gets one that names it, and a stage with its own failing case gets no second one. § Group gate holds the sentence on a project's own gate.
- Task 7: a planned name that fits several failing tests covers none of them, so `loops next` prints `fix`.
- Task 8: wraps, emphasis marks, link brackets and table padding work, and a missing or changed condition is refused. One comment form is still open. None of the 176 tracked `build-input-*.md` files has a list item that opens a multi-line comment, so the gap is rare. Its effect is a false refusal, not a lost condition.
- Task 9: a condition counts only when a whole plan item equals it. Under `### Dropped`, a link may follow it, and other added words are refused.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 27 of 27 pass.
- Seven Vitest files, 670 of 670 tests pass: `gate-rerun.integration.test.ts`, `tests.test.ts`, `loops.test.ts`, `dogfood-templates.test.ts`, `core.integration.test.ts`, `junit.test.ts` and `cli-doc.test.ts`.
- `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. Prettier passes on the changed source files, and `tsc --noEmit` reports nothing.
- 21 plan and input pairs gave the same `accepted` problems from the source and from `dist/`.
- All 176 tracked input files were compared with themselves (no `accepted` problem) and with a Prettier-formatted copy (one problem, in `1119-fix-antigravity-skill/build-input-1.md`: escaped backticks inside a code span, which is not a difference Task 8 names).
- Not run: the group gate and a build.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. No planned test was loosened. The fixer added one test of its own and changed no planned one.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and `scripts/gate/bkit-gate-changed.test.mjs`. The edits in `loops.ts` and `tests.ts` stay within the behaviour that `build-decision-1-1.md` lists.

**Open, not a gap of this group** (all three from the first report, and no code for them has changed):

- The convert prompt and the check disagree under `### Dropped`: the prompt asks for a quoted condition and allows an inline `[check this first]`, and the check refuses both forms.
- The known open bug `gate-changed-test-leaks-outer-report-dir-into-nested-gate` (`docs/failures.jsonl`) leaves more false stage names now.
- A Vitest run that fails on a later group's test and also for a reason outside its tests still shows only the test.

## Identified Gaps Log

1 gap.

TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `withoutComments` — text inside an HTML comment still counts as a condition when the comment is the first content of a list item and holds a blank line or a nested list line. Reproduced with `tests plan-check --input` against the plan `- A b c.` / `- D`: the input `- A b c.` / `- <!-- hint one` / `  - x y` / `  -->` / `- D` gives two `accepted` problems, `<!-- hint one` and `x y -->`; with an empty line and `  hint two -->` instead of the nested line, it gives `<!-- hint one` and `hint two -->`. Prettier's Markdown parser reads both as one HTML comment inside the list item. `DONE WHEN` says that text inside an HTML comment is no condition. Cause: such a comment takes the `closesInParagraph` branch, which stops at the first blank line or list marker. A comment that opens right after a list marker must run until its `-->` or until a non-blank line that is indented less than the item's content. A comment that opens after other text still ends with its paragraph, and a stray `<!--` must still not hide the next item. — Fixable: true
