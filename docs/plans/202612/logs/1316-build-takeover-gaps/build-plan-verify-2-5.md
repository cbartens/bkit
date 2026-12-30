Verdict: CONCERNS
Failures: 2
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

- `build-plan-verify-2-1.md` to `build-plan-verify-2-3.md`: `CONCERNS`, one gap each on Task 8 (two forms of a multi-line comment, and a code fence left open in a quote). All closed.
- `build-plan-verify-2-4.md`: `CONCERNS`, one gap on Task 8 (emphasis marks on part of a word). TASK 13 was added for it. The pair it reproduced passes now. Two rarer forms in the same pattern remain (see the log).

## Notes

**Tasks:**

- Task 6: both gate scripts record every stage through `stageRecorder`, a stage added by a consumer included. A failed stage without a failing case gets one that names it, and a stage with its own failing case gets no second one. § Group gate holds the sentence on a project's own gate.
- Task 7: a planned name that fits several failing tests covers none of them, so `loops next` prints `fix`.
- Task 8: wraps, link brackets, table padding, HTML comments and emphasis marks work, except for marks that touch an underscore of a name.
- Task 9: a condition counts only when a whole plan item equals it. Under `### Dropped`, a link may follow it.
- Task 13: the two named examples hold. `The gate **STOP**s on a red.` equals `The gate STOPs on a red.`, and `snakecasename` is refused for `snake_case_name`. The third part, a changed condition is still refused, fails for one form of literal asterisks.

**How much the two gaps matter:** very little in practice. Neither form changes the reading of any stored file, and no whole condition gets lost through either. They are logged because `DONE WHEN` names both behaviours and both failures reproduce with the real command.

**The pairs from the code log of TASK 13:**

- `2*3*4` / `234`, `x**2 + y**2` / `x2 + y2` and `a*b and c*d` / `ab and cd`: no gap. Markdown itself reads these asterisks as emphasis marks, and TASK 13 asks for that. In a text that means a multiplication, the check no longer sees the difference.
- `**kwargs and a*b` / `*kwargs and ab`: a gap, because Markdown keeps the two apart.
- `run a*b __* now` / `run ab now`: no separate gap. Markdown pairs the two asterisks. Only the lone `__` also disappears, and the code before this group already ignored a lone `__`. No stored line reads differently because of it.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 27 of 27 pass.
- Seven Vitest files, 675 of 675 tests pass: `gate-rerun.integration.test.ts`, `tests.test.ts`, `loops.test.ts`, `dogfood-templates.test.ts`, `core.integration.test.ts`, `junit.test.ts` and `cli-doc.test.ts`.
- `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. Prettier passes on the changed source files, and `tsc --noEmit` reports nothing. `EMPHASIS` is the same in the source and in `dist/`.
- 361 tracked files (176 `build-input-*.md` and 185 plans), 301 of them with conditions, 1666 conditions: the same conditions before and after TASK 13, and no `accepted` problem against themselves. Only two items read differently, both `**STOP**s`, as the code log says.
- Each of the 1666 conditions was refused when the plan left it out. 15,822 copies with one changed word never compared as equal.
- 209,996 lines of these files, read one by one: TASK 13 changes the reading in 2 files, and both agree with Markdown's rules.
- 960,799 short generated texts: the comparison never drops a letter. Only asterisks, underscores and spaces can differ between two texts that compare as equal.
- Generated sentences with valid asterisk marks at any place: 0 of 273,865 refused when no word holds an underscore, and 16,291 of 233,097 when names such as `snake_case_name` are among the words. None of them passed before TASK 13.
- Markdown's rules came from a small copy of the CommonMark pairing rules written for this check, because no CommonMark parser is installed here.
- Not run: the group gate and a build.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. No line of the planned test files was removed since the tests step.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and `scripts/gate/bkit-gate-changed.test.mjs`. `build-decision-1-4.md` Q2 (`Fix now`, recorded as `worker`, applied without asking) added TASK 13. It accepts no remaining gap. TASK 13 changed only `EMPHASIS`, its replacement text and the comment above it.

**Open, not a gap of this group** (the first five from the earlier reports, with no code change for them):

- A table written without outer pipes is refused when the plan formatter adds them. It only refuses a good condition. Not counted in the stored files.
- An exception added as a nested item below an unchanged condition passes. The `DONE WHEN` of Task 9 allows this. It lets an added exception pass. Not counted in the stored files.
- An unclosed `<!--` at the start of a line can hide the criteria of a later part of the input. It can let a lost condition pass. Not counted in the stored files.
- The convert prompt and the check disagree under `### Dropped` about quotation marks and an inline `[check this first]`. It only refuses a good condition. Not counted in the stored files.
- The bug `gate-changed-test-leaks-outer-report-dir-into-nested-gate` (`docs/failures.jsonl`) leaves more false stage names, and a Vitest run that is also red for a reason outside its tests shows only the test. Neither concerns the comparison of conditions.
- Emphasis marks nested in unusual ways (`****STOP** (it)**`) are refused. The code before TASK 13 did the same. It only refuses a good condition. The stored conditions all compare as equal to themselves, but this form was not counted.

## Identified Gaps Log

2 gaps, both in one pattern. Neither form occurs in the stored files.

TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `EMPHASIS` — a condition that differs from the plan only in emphasis marks is still refused when the marks touch an underscore of a name. Reproduced with `node dist/cli.js tests plan-check --input`: the input `- The **snake**_case_name field is kept.` against the plan `- The snake_case_name field is kept.` exits 1 with one `accepted` problem. Markdown reads `**snake**` there as bold. The code before this group accepted the pair, and the code before TASK 13 refused it. `DONE WHEN` says that a condition is found when it differs only in emphasis marks. Cause: `(?![*_])` after the closing mark, and the letter or digit that the pattern wants before an opening mark inside a word. Stored files with this form: 0 of 361. Effect: only refuses a good condition. — Fixable: true
TASK 13: `.bkit/core/engine/commands/workflow/tests.ts` `EMPHASIS` — a changed condition passes when it holds literal asterisks that the pattern wrongly pairs. Reproduced the same way: the input `- Pass **kwargs and a*b on.` against the plan `- Pass *kwargs and ab on.` exits 0. Markdown shows the two as different texts, because a run of two marks cannot pair with a single mark that can both open and close. The code before this group and the code before TASK 13 both refused the pair. `DONE WHEN` says that a changed condition is still refused. Cause: the closing mark of the first alternative may now stand before a letter, and one `*` of `**` counts as an opening mark. Stored files where this changes a line: 0 of 361. Effect: lets a changed condition pass, but only one whose asterisks differ; every letter and digit is still compared, and a missing condition is still refused. — Fixable: true
