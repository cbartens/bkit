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

- `build-plan-verify-2-1.md`: `CONCERNS`, one gap on Task 8 (a multi-line comment after text or a list marker). Closed: both of its inputs pass now.
- `build-plan-verify-2-2.md`: `CONCERNS`, one gap on Task 8 (a comment that opens a list item and holds a blank or nested line). Closed: both of its inputs pass now.
- This attempt found a different fault in the same function: a quoted code fence, not a comment (see the log). The two earlier reports did not name it, although the code that strips the quote marks was already in the group's first commit.

## Notes

**Tasks:**

- Task 6: both gate scripts record every stage through `stageRecorder`, a stage added by a consumer included. A failed stage without a failing case gets one that names it, and a stage with its own failing case gets no second one. § Group gate holds the sentence on a project's own gate.
- Task 7: a planned name that fits several failing tests covers none of them, so `loops next` prints `fix`.
- Task 8: wraps, emphasis marks, link brackets, table padding and HTML comments work. One lost condition that the old code refused now passes, so the task stays open.
- Task 9: a condition counts only when a whole plan item equals it. Under `### Dropped`, a link may follow it, and other added words are refused.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 27 of 27 pass.
- Seven Vitest files, 672 of 672 tests pass: `gate-rerun.integration.test.ts`, `tests.test.ts`, `loops.test.ts`, `dogfood-templates.test.ts`, `core.integration.test.ts`, `junit.test.ts` and `cli-doc.test.ts`.
- `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. Prettier passes on the eight changed source files checked, and `tsc --noEmit` reports nothing.
- Comments compared with Prettier's Markdown parser on random texts: 60,000 lists with one comment gave no difference. Of 93,363 rougher texts, 12 differed. All 12 have an empty list marker line just before or inside the comment. That is a false refusal on text nobody is likely to write, so it is not logged as a gap.
- Lost criteria compared with the code before this group, on 45,217 random texts that hold a visible lost criterion. In every text where the old code refused and the new code passes, a quoted line holds a code fence.
- All 176 tracked `build-input-*.md` files: no comment text among the conditions, no `accepted` problem against themselves, and the same conditions from the source and from `dist/`. Against a Prettier-formatted copy, one file gives one problem (`1119-fix-antigravity-skill/build-input-1.md`), as in the earlier reports.
- Not run: the group gate and a build.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. The fixers added tests of their own and changed no planned one.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and `scripts/gate/bkit-gate-changed.test.mjs`. The edits in `loops.ts` and `tests.ts` stay within the behaviour that `build-decision-1-1.md` lists.

**Open, not a gap of this group:**

- A closed fence that opens right after a list marker hides later criteria. The code before this group did the same, and `docs/failures.jsonl` holds the row. The same fix can cover it.
- An unclosed `<!--` at the start of a line now hides everything up to a later `-->`, as Markdown itself does. The input file joins several parts, so an opener in one part can hide the criteria of a later part. Tasks 10 and 12 name only fences. Whoever builds them should reset comments at a part boundary too.
- The convert prompt and the check disagree under `### Dropped`: the prompt asks for a quoted condition and allows an inline `[check this first]`, and the check refuses both forms.
- The known open bug `gate-changed-test-leaks-outer-report-dir-into-nested-gate` (`docs/failures.jsonl`) leaves more false stage names now.
- A Vitest run that fails on a later group's test and also for a reason outside its tests still shows only the test.

## Identified Gaps Log

1 gap.

TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `markdownBlocks` — a code fence that opens inside a quote and has no closing fence there now hides every later `Success Criteria` heading of the input, so a plan that lost a criterion passes. Reproduced with `tests plan-check --input`: the input `> ` + three backticks / `> error text` / empty line / `More text.` / `## Success Criteria` / `- A criterion the plan lost.` against a plan without that criterion exits 1 with one `accepted` problem on the `dist/` of `09ba712e9` (before this group's code), and exits 0 with no problem now. `DONE WHEN` says that a missing condition is still refused. Cause: this group strips the quote marks (`raw.replace(/^(?:\s*>)+ ?/, "")`) before `nextFence`, so a quoted fence now opens the fence state, and nothing closes that state when the quote ends. In Markdown the fence ends with its quote. End an open fence when a line no longer continues the containers it was opened in, and add a test with a quoted open fence before the criteria. Tasks 10 and 12 (group 3) cover only a fence left open in an earlier part of the input, not one in the same part, and the open `docs/failures.jsonl` row `plan-check-misses-a-fence-that-opens-after-a-list-marker` records this without closing it. — Fixable: true
