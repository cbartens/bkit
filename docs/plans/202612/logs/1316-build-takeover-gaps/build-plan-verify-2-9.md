Verdict: CONCERNS
Failures: 2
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

- `build-plan-verify-2-1.md` to `build-plan-verify-2-7.md`: `CONCERNS`. All their gaps are closed or named as a known limit in the plan.
- `build-plan-verify-2-8.md`: `CONCERNS`, two gaps that let a lost condition pass. Both are closed: an open code block that a later one closes, and comment marks that are no comment. Each input now exits 1 with the heading's line.

## Notes

**Result:** no form was found that breaks the rule and lets a lost condition pass. The two open gaps only refuse a good plan, and no stored file holds either form.

**Tasks:**

- Tasks 6, 7 and 9: satisfied. Since attempt 8, only the reader, its tests, `dist/` and `.bkit/friction.jsonl` changed outside `docs/plans/`.
- Task 8: all ten planned tests pass, and the two package files and `docs/technology.md` hold what the task names. The two gaps in the log are open.
- Task 13: satisfied. Its three planned tests pass, and its own promises about emphasis marks hold. The gaps belong to the safety rule of Task 8.

**What the fixer reported as open, as passing or as refused:**

- Criteria section indented by four spaces: no gap. It passes a plan that lost a condition, but the `DONE WHEN` of TASK 8 says that an indented block is always closed, and a heading in a closed block does not count. The code before this group passed it too; attempt 8 refused it. Stored files: 0 of 376. The rule applies only when Markdown sees indented code: a section indented by four spaces directly below a text line or in a bullet with two-space text is still reported.
- Open block that one later line of bare marks closes: no gap. Markdown sees one closed block, it holds no line that opens another, and no block is left open, so the rule accepts it. The code before this group passed it too. Group 3 helps only when the marks stand in another part. After either TASK 14 input, the same line does not hide the loss: the check exits 1.
- `- Item one. <!-- a` with a heading on the next line: no gap. The parser reads a heading there, not a comment, and the rule leaves out only comments that the parser recognises. A good plan is refused.
- A block that quotes the opening line of another with the same marks, with the heading below it: no gap. The rule says that such a block is not closed. A good plan is refused.
- A heading quoted in a closed block while another block of the same part is left open: no gap in this group. The rule asks for it. When the open block is in another part, TASKS 10, 12 and 14 must accept the input.
- The two TASK 14 inputs, and an open block in the session prompt: each is refused, also against a complete plan. That follows from the rule for one part; reading each part on its own belongs to group 3.
- A line counted without its comment marks (difference 2 in the fixer's log): breaks the `DONE WHEN` for a closed block, see the first gap.
- Lines that count as opening a block behind list or quote marks (difference 1): right for real openings, too wide for others, see the second gap.
- Size: 103 lines of code from `COMMENT` to the end of `unreadLine`, counted here without comments and empty lines. The limit is 105, so it holds, also with the one line that the manager may count more. A repair of both gaps has two lines of room.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 28 of 28 pass. Seven Vitest files, 683 of 683 tests pass: `tests.test.ts`, `loops.test.ts`, `junit.test.ts`, `gate-rerun.integration.test.ts`, `core.integration.test.ts`, `dogfood-templates.test.ts` and `cli-doc.test.ts`.
- `tsc --noEmit` and Prettier are clean. `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. No ceiling file changed.
- Both old gaps, both new ones and the indented section were run with `node dist/cli.js tests plan-check --input` and a plan that has no other problem. The other forms were compared through the `dist/` code of `09ba712e9` (before this group), `f7d15457d`, `71bc2c789` (attempt 8) and `HEAD`.
- An open code block before the criteria, followed by 21 kinds of later blocks: both TASK 14 inputs are reported in all 21. A plain open block is reported in 20; the exception is the single line of bare marks above.
- About 2.4 million random inputs with one lost condition, each input that passed sorted by the place of the lost text: it stood in a real comment, in a closed code block, or in a closed code block after a `<!--` that is never closed. About 2.6 million more, not sorted, showed the same forms in their shortest examples.
- Stored files: 376, which are 176 `build-input-*.md` and 200 plans. 317 hold conditions, 1,748 in total. None is reported as unreadable. 172 inputs give the same result against their plan as in attempt 8.
- 603 conditions from the stored files, at most three for each file: every one was refused when its line was left out and when one letter or digit in it was changed.
- Size of the input: a code block of 5 MB takes 0.7 seconds, 5,000 comments 0.1 seconds, and 200 owner decisions 1.2 seconds. None crashes the check.
- Not run: the group gate and a build. The issue texts on the tracker were not compared, because `gh` is not logged in here.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. The test files only gained lines, so no planned test was loosened.

- Already landed: Task 8 `plan-check says it could not read an input whose criteria heading the parser misses` passed at the group's red. The tests step accepted it, because the rule of the last round already satisfies it, and it was recorded red before that code.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and their test file. "Q67 A" covers the parser and the two package files. `build-decision-1-9.md` is the manager's order for this round; it accepts neither gap.

**For the next step:** the manager's order says that another gap in the reader is not repaired, but pushed and reported with a reproduction. `Fixable: true` means only that a repair needs no new decision about behaviour. Until then, an author can clear either refusal by changing the quoted lines in the input.

**Open, not a gap of this group:** the crash on about 1,000 nested list markers and the disagreement under `### Dropped` keep their LOW rows in `docs/deferrals.jsonl`. A lone `#` still ends the criteria section, as attempt 8 noted.

## Identified Gaps Log

2 gaps, both in how the safety rule of the plan check treats a heading quoted in a closed code block. Both only refuse a good plan.

TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `unreadLine` and `acceptedConditions` — a good plan is refused when a closed code block of the input quotes a `Success Criteria` heading with a comment on the same line. Reproduced with `node dist/cli.js tests plan-check --input`: the input ```` ```md ```` / `## Success Criteria <!-- one per line -->` / `- First result.` / ```` ``` ````, an empty line, then `## Success Criteria` with `- A b c.` and `- D e f.`, against a valid plan that holds both items, exits 1 with "could not read the input" and the line of the quoted heading. Without the comment it exits 0. The same happens in an indented code block. `DONE WHEN` counts only lines with nothing but the two words and marks, after leaving out the comments that the parser itself recognises, and it subtracts headings inside a closed code block; both parts accept this input. Cause: `unreadLine` also counts a line that matches without any comment marks (`bare`), but `acceptedConditions` tests the quoted line with its comment, so it is never seen as returned. This is difference (2) in the fixer's log, which names only its gain for open blocks. Stored files: 0 of 376. Effect: only refuses a good plan, and no new plan clears it. Before this group: accepted. Since round 7 of the fixer: refused; verify attempt 8 did not name it. The manager's trial code accepts it. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `CLOSED_CODE` — a good plan is refused when a closed code block quotes a `Success Criteria` heading and also holds a line that only looks like the opening of another block. Reproduced the same way: a closed `diff` block with `+## Success Criteria` / `+- First result.` / ```` +```bash ```` / `+npm test` / ```` +``` ````, followed by the real criteria, exits 1 against a plan that holds them all. A closed block with the heading and the line ```` ```npm test``` is green. ```` does the same. `DONE WHEN` says that a block counts as closed when it has its own closing marks and holds no line that opens another block; neither line opens one, because a `+` without a space starts no list item and the second line is a code span. Cause: the pattern allows list and quote marks without a space after them, and any text after the marks. Stored files: 0 of 376. Effect: only refuses a good plan, and no new plan clears it. Before this group and in attempt 8: accepted. The manager's trial code accepts the `diff` form and refuses the second one. — Fixable: true
