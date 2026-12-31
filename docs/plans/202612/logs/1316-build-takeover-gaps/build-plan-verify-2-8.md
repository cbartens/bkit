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

- `build-plan-verify-2-1.md` to `build-plan-verify-2-6.md`: `CONCERNS`, all in the hand-written reader except one gate gap of TASK 6. All are closed or named as a known limit.
- `build-plan-verify-2-7.md`: `CONCERNS`, six gaps in the new reader. All six are closed.
- The two gaps below passed in attempt 7 too. That report left code blocks without closing marks to group 3 and did not name the comment marks.

## Notes

**Tasks:**

- Task 6: no change since attempt 7. Every stage of both gate scripts goes through `stageRecorder`; its two tests and the folder test pass.
- Task 7: no change. A planned name that fits several failing tests covers none of them.
- Task 8: all nine planned tests pass, and the two package files and `docs/technology.md` hold what the task names. The two gaps in the log are open.
- Task 9: words added before or after a condition are refused. Under `### Dropped`, a link may follow it.
- Task 13: `**STOP**s` equals `STOPs`, `snake_case_name` without its underscores is refused, and so is the `**kwargs` form.

**What the fixer reported as open or passing:**

- Open code block that a later one closes: breaks the `DONE WHEN` of TASK 8, see the log. TASK 14 describes the same form, but its planned fix is this rule, so group 3 would not repair it.
- An HTML tag around the heading's words, other text on the heading line, a heading right after a list number or a ticked box, `&nbsp;`, and U+2028 or a vertical tab (forms 2 to 6): no gap. The rule counts only lines with the two words, marks and spaces, and the code before this group passed all of them too. They can let a lost condition pass. Stored files: 0 of 376.
- `<!--` and `-->` in two code spans (form 7): breaks the `DONE WHEN` of TASK 8, see the log.

**Good inputs that the rule refuses:** no gap, because the `DONE WHEN` asks for exactly this result. It leaves out code blocks only for headings, and it counts `Decided (owner` with any marks before it.

- Checked against a plan that copies the whole input, each exits 1 now and exited 0 before this group: a bulleted `- **Decided (owner, date):**` example in a closed code block, a bold `Success Criteria` line of its own, an owner decision whose words are a link, and a wrapped line that starts with `— Decided (owner`.
- The two TASK 14 inputs are refused against a complete plan as well.
- Stored files: 0 of 376. No new plan clears such a refusal; only a change to the input does.

**Size, "under 90 lines":** no gap, but the result depends on what is counted. The reader, the rule and the function that collects the conditions have 87 lines of code together, without comments and empty lines. The fixer's 89 counts comments but leaves out the collecting function, which grew by 7 lines for the rule; with those lines it is 96. A repair of the two gaps has almost no room.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 28 of 28 pass. Seven Vitest files, 680 of 680 tests pass: `tests.test.ts`, `loops.test.ts`, `junit.test.ts`, `gate-rerun.integration.test.ts`, `core.integration.test.ts`, `dogfood-templates.test.ts` and `cli-doc.test.ts`.
- `tsc --noEmit` and Prettier are clean. `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. The reader in `dist/` equals the source, compared without types and layout.
- Both gaps and the refused good inputs were reproduced with `node dist/cli.js tests plan-check --input` and a valid plan, and with the `dist/` of `09ba712e9` (before this group) and `f7d15457d` (attempt 7). The reported line number is also right with Windows line ends.
- Stored files: 376, which are 176 `build-input-*.md` and 200 plans. 317 hold conditions, 1,748 in total. None is reported as unreadable.
- 212,068 single letters and digits changed in 1,367 stored condition lines: every change was refused, and so was every line left out.
- After Prettier reformatted the files in three wrap modes, only `1119-fix-antigravity-skill/build-input-1.md` gave a problem, as in earlier reports (escaped backticks in a code span).
- 750,000 random inputs with one lost condition, looking for those that pass now and were refused before this group: apart from text inside real comments, only the two gaps came up. 250,000 of them without code block marks and HTML found nothing.
- Not run: the group gate and a build.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. The test file only gained lines since before the group, so no planned test was loosened.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and their test file. "Q67 A" covers the parser and the two package files. `build-decision-1-8.md` is the manager's order for this round; the engine reads its answer as `worker`, and it accepts neither gap.

**For the next step:** the manager's order for this round says that another gap in the reader is not repaired, but pushed and reported with a reproduction. `Fixable: true` means only that a repair needs no new decision about behaviour.

**Open, not a gap of this group:**

- The crash on about 1,000 nested list markers has its LOW row in `docs/deferrals.jsonl`.
- Each counted line costs one more reading: 200 owner decisions in a 200 KB input took 2.1 seconds here. The slowest stored file takes 0.12 seconds.
- A lone `#` still ends the criteria section, as Markdown reads it. It can let a condition below it pass unread. The code before this group did not end the section. 0 stored files.
- The disagreement between the convert prompt and the check under `### Dropped` stays in the open row `kept-conditions-refused-over-form` in `docs/deferrals.jsonl`.

## Identified Gaps Log

2 gaps, both in how the safety rule of the plan check decides what it may leave out.

TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `CLOSED_CODE` and `acceptedConditions` — a lost criterion passes when a code block that was left open hides the `Success Criteria` heading and a later code block in the same part supplies the closing marks. Reproduced: the first TASK 14 input (`1. Run the command:` / three spaces and ```` ```bash ```` / `npm test` / three spaces and ```` ``` ````), an empty line, `## Success Criteria` / empty line / `- A b c.` / `- D e f.`, then a closed `js` code block, against a plan without `D e f.` exits 0. The second TASK 14 input does the same, and so does each one with a later code block that names no language. `DONE WHEN` says that a missing condition is still refused, and the rule leaves out only headings in a code block that has its own closing marks; here the marks belong to another block. Cause: `CLOSED_CODE` accepts any closing marks. Two signs would show it: a line in the block that opens another one (```` ```js ````), or a block still open at the end of the part. Group 3 as planned does not close it: reading each part on its own helps only when the later block is in another part, and it adds no rule. A block left open outside a list gives the same result, but the code before this group passed that form too; it belongs to TASKS 10 and 12. Stored files: 0 of 376. Effect: lets a lost condition pass. Before this group: both TASK 14 forms refused. — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `unreadLine` — a heading or owner decision that the reader misses is not reported when it stands between a `<!--` that opens no comment (in a code span, or written `\<!--`) and a later `-->`. Reproduced: the input ``Write `<!--` here.`` / empty line / `</details>` / `## Success Criteria` / empty line / `- A b c.` / `- D e f.` / empty line / ``End it with `-->`.`` against a plan without `D e f.` exits 0. A `Decided (owner` line below `</details>` is lost the same way. `DONE WHEN` says that a missing condition is still refused, and that the rule counts lines in the input without its comments; this text is no comment. Cause: `COMMENT` runs over the raw text and does not look for code spans or a backslash. This is form 7 of the fixer's list. It needs three rare things at once: both marks written apart, and a heading that the reader misses between them. Stored files: 0 of 376, and none of them holds such a `<!--`. Effect: lets a lost condition pass. Before this group: refused. — Fixable: true
