Verdict: CONCERNS
Failures: 7
Fixable: true
Tasks: 7, 9, 13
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

- `build-plan-verify-2-1.md` to `build-plan-verify-2-4.md`: `CONCERNS`, one gap each on Task 8. All closed.
- `build-plan-verify-2-5.md`: `CONCERNS`, two gaps in `EMPHASIS`. Both are settled by the owner's exceptions in the `DONE WHEN` of TASKS 8 and 13 ("Q63 A"). The code is unchanged.
- The seven gaps below are in code that was already there in attempt 5. The earlier reports did not name them.

## Notes

**Tasks:**

- Task 6: every stage of both gate scripts goes through `stageRecorder`, a red stage without a failing case gets one that names it, and a stage with its own case gets no second one. The part "What passes and what fails does not change" fails in one rare case (see the log).
- Task 7: a planned name that fits several failing tests covers none of them, so `loops next` prints `fix`.
- Task 8: the four planned tests pass, and ordinary wraps, emphasis, link brackets, table padding and comments work. Six forms are still open.
- Task 9: a condition counts only when a whole plan item equals it. Under `### Dropped`, a link may follow it.
- Task 13: both named examples hold. Its last part, "a missing or changed condition is still refused", is judged for the emphasis marks that this task changed. The other ways a changed condition passes are logged under Task 8.

**How much the gaps matter:** little in practice. No stored file holds any of the forms. The wrapped number is the most likely one to occur: 21 stored files hold a condition that would show it if a line wrapped just before its number. No gap loses a whole condition. Four let a changed condition pass, and only in a number at a line start, in underscores or in text after an escaped comment marker.

**Rows written while this step ran:** `docs/deferrals.jsonl` gained four uncommitted landing-review rows. Three cover the wrapped number, the bare lines and the `.xml` folder. A deferral row does not satisfy a `DONE WHEN`, and no decision record accepts these three, so they stay in the log. The fourth row (thousands of unclosed `<!--` lines are slow) breaks no `DONE WHEN` of this group.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 27 of 27 pass.
- Seven Vitest files, 675 of 675 tests pass: `gate-rerun.integration.test.ts`, `tests.test.ts`, `loops.test.ts`, `junit.test.ts`, `dogfood-templates.test.ts`, `core.integration.test.ts` and `cli-doc.test.ts`.
- `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. Prettier passes on the changed source files, and `tsc --noEmit` reports nothing.
- Stored files: 386 tracked files, which are 176 `build-input-*.md` and 210 other Markdown files under `docs/plans/{YYYYMM}/`. 327 of them hold conditions.
- 953 different conditions outside tables, each wrapped at every space (26,832 wraps): only wraps before a number, `|`, `+`, `-` or `>` are refused. Markdown reads `+`, `-` and `>` there as a new list or quote, so those are no gap.
- 160,105 copies of these conditions with one visible character removed: every one was refused.
- Every gap on Task 8 was reproduced with `node dist/cli.js tests plan-check --input`.
- No source or test file changed since attempt 5: `git diff 30bfcb5f1` shows only files under `docs/`.
- Not run: the group gate and a build. Two trial runs of the gate scripts on one file were stopped after 100 seconds, so they give no result.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. No planned test was loosened.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and `scripts/gate/bkit-gate-changed.test.mjs`. `build-decision-1-4.md` Q2 added TASK 13. `build-decision-1-5.md` Q1 (owner, `Try again`) led to this attempt.

**Open, not a gap of this group:**

- An exception added as a nested item or as a second paragraph below an unchanged condition passes, because the condition's own item is still equal. The code before this group did the same. It lets an added exception pass. 9 stored files hold nested items below a condition, and 1 holds a second paragraph.
- An unclosed `<!--` at the start of a line hides everything up to a later `-->`, as Markdown does. It can let a lost condition pass. 0 stored files have a comment over a `Success Criteria` heading.
- A `Success Criteria` title that is underlined, only bold, or closed with `##` is not read, so its conditions are not compared. The code before this group did the same. It can let a lost condition pass. 0 stored files.
- A table written without outer pipes is refused when the formatter adds them. The code before this group refused it too. It only refuses a good condition. 0 stored files.
- A table cell `-` equals a cell `---`, because both are read as separator dashes. It lets that change pass, but both mean an empty cell. 0 stored files.
- A line break written with a backslash is refused against the same text on one line. The backslash is a visible character, so this is more than a wrap. It only refuses a good condition. 2 stored files hold such lines, none of them in a condition.
- The convert prompt and the check disagree under `### Dropped` about quotation marks and an inline `[check this first]`. It only refuses a good condition. 23 stored files have a `Dropped` heading; the two forms were not counted.
- The bug `gate-changed-test-leaks-outer-report-dir-into-nested-gate` (`docs/failures.jsonl`) leaves more false stage names, and a Vitest run that is also red for a reason outside its tests shows only the test. Neither concerns the comparison of conditions.

## Identified Gaps Log

7 gaps.

TASK 6: `scripts/gate/bkit-gate-changed.mjs` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` `failingReports` — a folder whose name ends in `.xml` inside `BKIT_TEST_REPORT_DIR` crashes the gate, so a green gate turns red. Reproduced in both scripts with an empty folder `x.xml` in the report folder: exit 1 with `EISDIR: illegal operation on a directory, read`. The code before this group never read that folder. `DONE WHEN` says that what passes and what fails does not change. Cause: every entry whose name ends in `.xml` is read as a file. Skip entries that are not files, in both copies. Stored files: the form cannot occur in a plan or input file, and no tool that makes such a folder is known here. Effect: only turns a good gate red. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `markdownBlocks` — a number that starts a wrapped line of a condition is removed as a list marker, so a changed number passes. Reproduced: the input `- The gate stops after` / `  30. Then it reports.` against the plan `- The gate stops after` / `  60. Then it reports.` exits 0. The same condition on one line in the input and wrapped before `30.` in the plan exits 1, although only the wrap differs. The code before this group did both too, but `DONE WHEN` says that a condition is found when it differs only in line wraps and that a changed one is refused. Cause: the container loop rightly reads `30. ` as text of the open paragraph, but the later `rest.replace(LIST_MARKER, "")` strips it and closes the item. Keep the marker when the line continues an open paragraph. Stored files with such a line: 0 of 386; 21 hold a condition where a wrap could produce it. Effect: lets a changed number pass, and refuses a good wrap. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `markdownBlocks` — a condition is refused when a wrap puts `|` or `Decided (owner` at the start of a line inside a paragraph. Reproduced: the input ``- Run `a | b` to test.`` against the plan ``- Run `a`` / ``  | b` to test.`` exits 1, and so does `- As written in Decided (owner, x): y.` against the same text wrapped before `Decided`. The code before this group refused both. `DONE WHEN` says that a condition is found when it differs only in line wraps. Cause: `close` splits off each line that starts with `|` or `Decided (owner`, also inside an open paragraph. The existing tests with `Decided` lines of their own must keep passing. Stored files with such a wrap: 0 of 386; 3 hold a condition where a wrap could put `|` first, and 0 one where it could put `Decided (owner` first. Effect: only refuses a good condition. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `withoutComments` — text after an escaped comment marker is removed as if it were a comment, so a change in it passes. Reproduced: the input `- Keep \<!-- a --> here.` against the plan `- Keep \<!-- b --> here.` exits 0. Markdown shows `<!-- a -->` there as visible text. The code before this group refused the pair. `DONE WHEN` says that a changed condition is still refused. Cause: the pattern does not look for a backslash before `<!--`. Stored files: 0 of 386. Effect: lets a changed condition pass. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `plainText(tableRow(line))` — underscores in two different table cells are read as one pair of emphasis marks and removed, so a change in them passes. Reproduced: the input `| _a | b_ |` against the plan `| a | b |` exits 0. In Markdown, emphasis never runs from one cell into the next. The code before this group refused the pair. `DONE WHEN` says that a changed condition is still refused, and the owner's exception in TASK 13 covers only asterisks. Remove the marks per cell instead of per row. Stored files: 0 of 386. Effect: lets a changed condition pass, but only one whose underscores differ. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `plainText` — a code span between double backticks that holds a single backtick is not read as code, so emphasis marks inside it are removed and a change in them passes. Reproduced: the input ``- Keep ``_a_ ` b`` here.`` against the plan ``- Keep ``a ` b`` here.`` exits 0. The code before this group refused the pair. `DONE WHEN` says that a changed condition is still refused. Cause: the span pattern allows no backtick inside a span; `withoutComments` uses the same pattern. Match a span up to the next run of backticks with the same length. Stored files: 81 of 386 hold such a span, and in 0 of them does the reading change. Effect: lets a changed condition pass, but only one whose marks inside such a span differ. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `markdownBlocks` — conditions written as bare lines below each other are refused when the plan makes each line a bullet. Reproduced: the input `A b.` / `C d.` against the plan `- A b.` / `- C d.` exits 1. The code before this group accepted the pair, so this group introduced the refusal. The plan's `Edge Cases` table says that a plan that changes only spaces, list markers or bold marks is accepted. Cause: the two lines are joined into one paragraph and compared only as a whole. Also accept the paragraph when a plan item equals each of its lines. Stored files with such lines in their criteria: 0 of 386. Effect: only refuses a good condition. — Fixable: true
