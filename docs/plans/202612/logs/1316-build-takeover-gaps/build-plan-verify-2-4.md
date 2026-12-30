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

- `build-plan-verify-2-1.md`: `CONCERNS`, one gap on Task 8 (a multi-line comment after text or a list marker). Closed.
- `build-plan-verify-2-2.md`: `CONCERNS`, one gap on Task 8 (a comment that opens a list item and holds a blank or nested line). Closed.
- `build-plan-verify-2-3.md`: `CONCERNS`, one gap on Task 8 (a code fence left open in a quote hid later criteria). Closed: a quoted open fence and one after a list marker both give the lost criterion now.
- This attempt found a different fault in the same comparison: emphasis marks on part of a word (see the log). The code has been there since the group's first commit, and the three earlier reports did not name it.

## Notes

**Tasks:**

- Task 6: both gate scripts record every stage through `stageRecorder`, a stage added by a consumer included. A failed stage without a failing case gets one that names it, and a stage with its own failing case gets no second one. § Group gate holds the sentence on a project's own gate.
- Task 7: a planned name that fits several failing tests covers none of them, so `loops next` prints `fix`.
- Task 8: wraps, whole-word emphasis, link brackets, table padding and HTML comments work, and a missing or changed condition is refused. Emphasis on part of a word is still open.
- Task 9: a condition counts only when a whole plan item equals it. Under `### Dropped`, a link may follow it, and other added words are refused.

**How much the open gap matters:** it is a false refusal, not a lost condition, and it is rare. Of 62,426 emphasis marks in 301 tracked input and plan files, 2 sit inside a word, and neither is in a condition. The converter must also drop the marks although it is told to copy word for word. The refusal prints the condition with its marks, so a second conversion can copy it. It is logged because `DONE WHEN` names emphasis marks and the code before this group accepted the pair.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 27 of 27 pass.
- Seven Vitest files, 674 of 674 tests pass: `gate-rerun.integration.test.ts`, `tests.test.ts`, `loops.test.ts`, `dogfood-templates.test.ts`, `core.integration.test.ts`, `junit.test.ts` and `cli-doc.test.ts`.
- `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. Prettier passes on the eight changed source files checked, and `tsc --noEmit` reports nothing.
- All 176 tracked `build-input-*.md` files (803 conditions): no `accepted` problem against themselves, and the same conditions from the source and from `dist/`. For the 782 conditions outside tables, a plan without the condition and a plan with words added to it were both refused every time.
- 301 tracked input and plan files that hold conditions: no `accepted` problem after all emphasis marks were removed. After Prettier re-wrapped them at 40, 72 and 100 columns, one file gives one problem (`1119-fix-antigravity-skill/build-input-1.md`, escaped backticks inside a code span), as in the earlier reports.
- Not run: the group gate and a build.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. No line of the planned test files was removed since the tests step.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and `scripts/gate/bkit-gate-changed.test.mjs`. The edits in `loops.ts` and `tests.ts` stay within the behaviour that `build-decision-1-1.md` lists.

**Open, not a gap of this group:**

- A table written without outer pipes (`A | B`) is refused when the plan formatter adds them. The code before this group refused it too, and `DONE WHEN` names only table padding.
- An exception added as a nested item below an unchanged condition passes, because the condition's own item is still equal. The `DONE WHEN` of Task 9 allows this.
- An unclosed `<!--` at the start of a line can hide the criteria of a later part of the input when a `-->` follows. Tasks 10 and 12 name only fences.
- The convert prompt and the check disagree under `### Dropped`: the prompt asks for a quoted condition and allows an inline `[check this first]`, and the check refuses a condition in quotation marks.
- The known open bug `gate-changed-test-leaks-outer-report-dir-into-nested-gate` (`docs/failures.jsonl`) leaves more false stage names now.
- A Vitest run that fails on a later group's test and also for a reason outside its tests still shows only the test.

## Identified Gaps Log

1 gap.

TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `EMPHASIS` — a condition that differs from the plan only in emphasis marks on part of a word is refused. Reproduced with `node dist/cli.js tests plan-check --input`: the input `- The gate **STOP**s on a red.` against the plan `- The gate STOPs on a red.` exits 1 with one `accepted` problem; the same pair with `**STOPS**` and `STOPS` exits 0. The `dist/` of `09ba712e9` (before this group's code) accepts the first pair, so this group introduced the refusal. `DONE WHEN` says that a condition is found when it differs only in emphasis marks. Cause: the lookbehind `(?<![\p{L}\p{N}\\*_])` and the lookahead `(?![\p{L}\p{N}*_])` apply to `*` and `_` alike, but Markdown forbids marks inside a word only for `_`. Let `*` marks open or close next to a letter, keep the limit for `_` (`snake_case`), and add a test with both. — Fixable: true
