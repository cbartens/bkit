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

None

## Notes

**Tasks:**

- Task 6: both gate scripts record every stage through `stageRecorder`. A failed stage that wrote no failing case gets one named after it, and a stage with its own failing case gets no second one. Exit codes are unchanged. A stage that a consumer adds through `stage(...)` reports without further code. § Group gate holds the sentence `A project's gate must report every failed stage.`
- Task 7: a planned name that fits several failing tests covers none of them, so `loops next` prints `fix`.
- Task 8: line wraps, emphasis marks, link brackets, table padding and comments that start their line work, and a changed condition is refused. One comment form is still open (see the log).
- Task 9: a condition counts only when a whole plan item equals it. Under `### Dropped`, a link may follow it, and other added words are refused.

**Checks run in this step:**

- `scripts/gate/bkit-gate-changed.test.mjs`: 27 of 27 pass.
- Seven Vitest files, 669 of 669 tests pass: `gate-rerun.integration.test.ts`, `tests.test.ts`, `loops.test.ts`, `dogfood-templates.test.ts`, `core.integration.test.ts`, `junit.test.ts` and `cli-doc.test.ts`.
- `pnpm bkit:text:ceiling check` passes: rules 5968, prompts 89966, workflows 59159. Prettier passes on the six changed source files checked, and `tsc --noEmit` reports nothing.
- All 176 tracked `build-input-*.md` files were compared with themselves, with a line-by-line copy of their conditions and with a Prettier-formatted copy. The first two gave no `accepted` problem. The third gave one, in `1119-fix-antigravity-skill/build-input-1.md`: escaped backticks inside a code span make Prettier move spaces, which is not a difference Task 8 names.
- Not run: the group gate and a build. `dist/` was compared with the source by reading the diff only.

**Decisions:** `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the two gate scripts and `scripts/gate/bkit-gate-changed.test.mjs`. The edits in `loops.ts` and `tests.ts` stay within the behaviour that `build-decision-1-1.md` lists for them: the condition in `loops.ts` only gets stricter, and `tests.ts` changes only `plan-check --input`.

**Open, not a gap of this group:**

- The convert prompt and the check disagree under `### Dropped`. `bkit-build-plan-convert.md` step 3 tells the converter to quote the replaced condition and to mark revision `Dropped` items inline with `[check this first]`. The check refuses `"A b c." ({link})` and `A b c. ({link}) [check this first]`. The old check accepted both, because it only looked for the words. The `DONE WHEN` of Task 9 allows only a link, so the task is satisfied. Proposal: accept both forms, or change the prompt sentence.
- The known open bug `gate-changed-test-leaks-outer-report-dir-into-nested-gate` (`docs/failures.jsonl`) now leaves more false names. The older test `changed gate executes selected checks and propagates failures` passes the outer `BKIT_TEST_REPORT_DIR` to its nested gates. With that variable set, the passing test file left failing cases for `format` and `types` as before, and now also for `slop`, `graph`, `mirror`, `instructions` and `tables`. A red gate that includes this test file lists them as failing tests and starts a fix round, as it already did with the first two.
- A Vitest run that fails on a later group's test and also for a reason outside its tests, such as a coverage limit, still shows only the test. The owner's decision covers stages without a report of their own.

## Identified Gaps Log

1 gap.

TASK 8: `.bkit/core/engine/commands/workflow/tests.ts` `withoutComments` — text inside an HTML comment still counts as a condition when the comment runs over several lines and does not start its line. Reproduced with `tests plan-check --input`: the input `- A b c. <!-- hint one` / `  hint two -->` against the plan `- A b c.` gives an `accepted` problem that asks for `A b c. <!-- hint one hint two -->`, and `- <!-- hint one` / `  hint two -->` asks for the comment alone. `DONE WHEN` says that text inside an HTML comment is no condition. The branch `before.trim() === ""` leaves these comments out on purpose. A comment that opens after text or a list marker and closes in the same paragraph must be removed too, and a stray `<!--` must still not hide a later criterion. — Fixable: true
