Verdict: CONCERNS
Failures: 6
Fixable: true
Tasks: 6, 7, 9, 13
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

- `build-plan-verify-2-1.md` to `build-plan-verify-2-5.md`: `CONCERNS`, one or two gaps each in the hand-written reader. That reader is gone.
- `build-plan-verify-2-6.md`: `CONCERNS`, seven gaps. Five are closed. The bare lines are now a known limit named in the plan. A wrap before `Decided (owner` is still refused, because the instruction for the reader keeps such a line counting on its own.
- The six gaps below are new. They came with the parser: the code before this group and the reader before the parser both handled all six forms.

## Notes

**Tasks:**

- Task 6: every stage of both gate scripts goes through `stageRecorder`, and both scripts now skip a report folder entry that is not a file.
- Task 7: a planned name that fits several failing tests covers none of them, so `loops next` prints `fix`. No change since attempt 6.
- Task 8: all six planned tests pass, and the parser replaced the hand-written reader. `package.json`, `pnpm-lock.yaml` and `docs/technology.md` hold what the task names. The six forms in the log are open.
- Task 9: a condition counts only when a whole plan item equals it. Under `### Dropped`, a link may follow it.
- Task 13: both named examples hold. Its last part is judged for emphasis marks only; other ways a changed condition passes are logged under Task 8.

**How much the gaps matter:** none of the six forms occurs in a stored file, so no stored result changes. Three gaps let a whole lost condition pass without a message, and two let a changed one pass. The HTML block and the unescaped `|` in a table are the ones an honest author is most likely to write. The last gap only refuses a good condition.

**The three differences the fixer left ("Not repaired"):** (a) and (b) are gaps, see the log. (c), the crash on deep nesting, is no gap: see below.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 28 of 28 pass. Seven Vitest files, 677 of 677 tests pass: `tests.test.ts`, `loops.test.ts`, `junit.test.ts`, `gate-rerun.integration.test.ts`, `core.integration.test.ts`, `dogfood-templates.test.ts` and `cli-doc.test.ts`.
- `tsc --noEmit` and Prettier are clean, and `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. The reader has the same text in the source and in `dist/`, compared without types and layout.
- Every gap was reproduced with `node dist/cli.js tests plan-check --input`, and with the `dist/` of `09ba712e9` (before this group) and `126aa8f6f` (before the parser).
- Stored files: 376, which are 176 `build-input-*.md` and 200 Markdown files directly under `docs/plans/{YYYYMM}/`. 317 hold conditions.
- Reader before the parser against the new one, over all 13,159 tracked Markdown files under `docs/plans/`: the same 7 files differ as in the fixer's log. No file has a problem against itself.
- 1,748 stored conditions: each one was refused when the plan left it out. After Prettier reformatted the files in three wrap modes, only `1119-fix-antigravity-skill/build-input-1.md` gave a problem, as in earlier reports (escaped backticks in a code span).
- 220,653 single characters changed in 1,243 stored condition lines: only list numbers and one HTML comment went unnoticed.
- Random texts around a lost criterion: 150,000 with HTML tags found only the HTML block gap. 500,000 without them found an unclosed code block (group 3) and the lone `#` below; 250,000 more without the `#` found nothing.
- The reader has 54 lines, against 210 before.
- Not run: the group gate and a build.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. The test files only gained lines since attempt 6, so no planned test was loosened.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and their test file. `build-decision-1-6.md` and "Q67 A" cover the parser, the two package files and the known limit of the bare lines. No decision accepts one of the six gaps.

**Open, not a gap of this group:**

- About 1,050 list markers or 1,550 quote marks on one line crash the check with `Maximum call stack size exceeded` and exit 1. The fixer's log says that 1,000 markers work; here the real command already failed at 1,000. The code before this group handled it. Nobody writes this by accident, and the check stops instead of passing. 0 stored files. A LOW deferral row would keep it from getting lost.
- A lone `#` on a line ends the criteria section, because Markdown reads it as an empty heading. It can let a condition below it pass unread. The code before this group did not end the section. 0 stored files.
- A comment on its own line inside a paragraph splits that paragraph, as Markdown does, so the plan's joined text is refused. It only refuses a good condition. The code before this group accepted it.
- An exception added as a nested item below an unchanged condition still passes, and a `Success Criteria` title that is underlined or indented is still not read. The code before this group did the same.
- The convert prompt and the check still disagree under `### Dropped` about quotation marks and `[check this first]`. The open row `kept-conditions-refused-over-form` in `docs/deferrals.jsonl` holds it.

## Identified Gaps Log

6 gaps, all in the new reader of the plan check.

TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `markdownBlocks` — a `Success Criteria` heading or a `Decided (owner` line inside an HTML block is hidden, so a plan that lost a condition passes. An HTML block starts at a line such as `</details>`, `<br>`, `<div>` or `<task>` and runs to the next blank line; one that starts with an unclosed `<pre>` or `<script>` runs to the end of the input. Reproduced: the input `</details>` / `## Success Criteria` / empty line / `- A b c.` / `- D e f.` against a plan without `D e f.` exits 0, and so does `</details>` / `- **Decided (owner, x):** Keep it.` against a plan without that line. `DONE WHEN` says that a missing condition is still refused. Cause: only HTML blocks that start with a comment are read again; every other one becomes a single item, whatever it holds. TASKS 10, 12 and 14 name only code blocks, so group 3 does not cover it. Stored files: 0 of 376 (5 hold an HTML block, none with a heading or a `Decided (owner` line in it). Effect: lets a lost condition pass. Before this group: refused. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `markdownBlocks` — a `Decided (owner` line directly below a table is read as a table row, so a plan that lost that owner decision passes. Reproduced: the input `| a | b |` / `|---|---|` / `| c | d |` / `**Decided (owner, x):** Keep it.` against a plan without the line exits 0. As a bullet, the same line is refused. `DONE WHEN` says that a missing condition is still refused, and the instruction for the reader says that such a line still counts on its own. Cause: a row gets a leading `|`, so it no longer starts with `Decided (owner`. Stored files: 0 of 376 (1 holds another text line directly below a table). Effect: lets a lost condition pass. Before this group: refused. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `markdownBlocks` — cells beyond the number of header cells are dropped from a table row, so a change in them passes. A `|` in a code span without a backslash is enough to make such a cell. Reproduced: under a header with two cells, the input row ``| x | Run `a | b` then stop |`` against the plan row ``| x | Run `a | b` then go on |`` exits 0. `DONE WHEN` says that a changed condition is still refused. This is difference (a) of `build-plan-gaps-remediate-2-6-log.md`. Cause: `marked` drops the extra cells, and the row is built from what is left. Stored files: 0 of 376 (5 hold a table in their criteria). Effect: lets a changed condition pass. Before this group: refused. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `markdownBlocks` — a `Success Criteria` heading with a non-breaking space after its `##` is not read as a heading, so a plan that lost a criterion passes. Some keyboards type this space by accident, and it looks like a normal one. Reproduced: the input `##` + U+00A0 + `Success Criteria` / empty line / `- A b c.` / `- D e f.` against a plan without `D e f.` exits 0. `DONE WHEN` says that a missing condition is still refused. Cause: Markdown accepts only a space or a tab there, and nothing reports that no criteria were read. Stored files: 0 of 376. Effect: lets a lost condition pass. Before this group: refused. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `inlineText` — the title of a link whose text equals its address is dropped, so a change in it passes. Reproduced: the input `- See [https://a.b/c](https://a.b/c "one").` against the same line with `"two"` exits 0. With another link text, the change is refused. `DONE WHEN` says that a changed condition is still refused. This is difference (b) of `build-plan-gaps-remediate-2-6-log.md`. Cause: the branch for `inner === token.href` ignores the title. Stored files: 0 of 376. Effect: lets a changed condition pass, but only in text shown on hover. Before this group: refused. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `inlineText` — a condition that differs only in emphasis marks inside a link text is refused when that text also holds an escaped bracket. Reproduced: the input `- See [the **a** \[b\] page](https://a.b/c).` against the plan `- See [the a \[b\] page](https://a.b/c).` exits 1. `DONE WHEN` says that a condition is found when it differs only in emphasis marks. Cause: `marked` removes the backslashes from `token.text`, so `token.raw.replace(token.text, …)` finds nothing and the marks stay. Stored files: 0 of 376. Effect: only refuses a good condition. Before this group: accepted. — Fixable: true
