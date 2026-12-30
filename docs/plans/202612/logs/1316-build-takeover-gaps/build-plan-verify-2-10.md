Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7, 8, 9, 13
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

- `build-plan-verify-2-1.md` to `build-plan-verify-2-8.md`: `CONCERNS`. All their gaps are closed or named as a known limit in the plan.
- `build-plan-verify-2-9.md`: `CONCERNS`, two gaps that only refuse a good plan. The owner accepted both as known limits (`build-decision-1-10.md` Q1 and Q2).

## Notes

**Result:** no `DONE WHEN` is broken as the plan now states it. One point needs the manager before the build moves on: the underlined heading below meets the wording of the manager's exception, "a form that lets a lost condition pass and is new since f24ef3864". `PASS` does not settle that point.

**The new condition:**

- It does what TASK 8 says. `unreadLine` counts a criteria line only when it holds a `#`, and the `Decided (owner` part is unchanged.
- The `#` must stand outside a comment, because the plan counts the input without its comments.
- Nothing else in the reader changed since `f24ef3864`. The source diff holds the condition, the comment above `unreadLine` and the `--input` help text. The help text had to follow, because it said that every such line is refused.
- `dist/` holds the same reader code as the source, compared without comments and types.
- Size: 104 lines of code from `COMMENT` to the end of `unreadLine`, counted here. The limit is 105.

**Forms, by class:**

- (a) Known limits that the owner accepted: the quoted heading with a comment, the quoted line that looks like an opening, and the section indented by four spaces. The code of all three is unchanged.
- (b) and (d) Underlined heading, `Success Criteria` above `---` or `===`, also in bold or in a quote. See the next part.
- (b) and (d) Bold or plain `Success Criteria` line with a list below it. See the part after that.
- (b) and (d) The same cause, all without a `#`: the words alone on a line between `<h2>` and `</h2>` or in a `<summary>`, as a table header, below an empty `##`, or behind the full-width sign `＃＃`. The `<h2>` form is a real heading in HTML. Stored files with any of them: 0 of 376.
- (c) Old rare forms that pass in all three versions: `1. ## Success Criteria`, `- [x] ## Success Criteria`, `## 1. Success Criteria`, `## Success Criteria (all)`, `1. **Success Criteria**` and `<h2>Success Criteria</h2>` on one line. Stored files: 0 of 376. By the manager's order they belong in the deferral row `1316-build-takeover-gaps-plan-check-reader-known-limits` as LOW. This step did not write there.

**Underlined heading:**

- Reproduction: the input `## Session Prompt` / empty / `Build it.` / empty / `Success Criteria` / `---` / empty / `- A b c.` / `- Zz lost condition.`, against a valid plan that holds only `- A b c.`, run with `tests plan-check --input`.
- `HEAD` exits 0, so the lost condition passes. `f24ef3864` exits 1 with "could not read the input: its line 5". The code before this group (`8ebaf39af`) exits 0. `===` gives the same three results.
- Against the complete plan, `HEAD` and `8ebaf39af` exit 0, and `f24ef3864` refuses it.
- It is a real Markdown heading, unlike the bold line that the owner was asked about.
- It is also what the plan's words say: the line holds no `#`, so it is not a missed heading. That is why it is no gap here.
- An underlined heading after an earlier `## Success Criteria` section passes in the same way. Inside an open section its items are still compared.
- Stored files: 0 of 376 build inputs and plans, and 0 of all 13,179 Markdown files under `docs/plans/`.

**Bold or plain line with a list below it:**

- Reproduction: the same input with `**Success Criteria**`, `Success Criteria` or `- **Success criteria:**` and a nested list. `HEAD` exits 0, `f24ef3864` exits 1 and names the line, `8ebaf39af` exits 0.
- The check never compared such a list in any version. `f24ef3864` stopped the build instead, which is what the owner chose to end with Q3.
- Q3 told the owner that builds would stop. It did not say that a plan which loses the list below such a line now passes.
- Stored files: 0 of 376. The five real issues named in Q3 hold such a line. Whether they have a list below it was not checked, because `gh` is not logged in here.

**Checks run in this step:**

- `tests.test.ts`: 331 of 331 pass. `gate-rerun.integration.test.ts` and `loops.test.ts`: 40 of 40 pass. `tsc --noEmit` prints no error, and Prettier is clean on both changed source files and the plan.
- Eight inputs, each against a plan that lost the condition and a complete one, through the real command in all three versions. The other forms ran through the reader code of the same builds.
- About 549,000 random inputs, `f24ef3864` against `HEAD`: the conditions never differ. The unread line differs only when the line that `f24ef3864` named holds no `#` outside a comment and is no owner decision.
- 176 stored build inputs and 200 plans: conditions and unread line are the same in both versions, and none is reported as unreadable.
- Not run: the group gate, a build, the gate script tests (their files did not change since attempt 9), and the 1,185 issue texts.

**Tasks:**

- Tasks 6, 7 and 9: satisfied, as in attempt 9. No file of tasks 6 and 7 changed since `f24ef3864`, and the comparison of task 9 is unchanged.
- Task 8: satisfied with the `#` condition and the known limits that the plan names.
- Task 13: satisfied. Its new test was red on "could not read the input" and passes now, and its row is in the matrix.

**Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven. Since `f24ef3864` the test file only gained 15 lines, so no test was loosened.

- Already landed: Task 8 `plan-check says it could not read an input whose criteria heading the parser misses` passed at the group's red. The tests step accepted it, because the safety rule already satisfies it, and it was recorded red before that code.

**Decisions:** `build-decision-1-10.md`: Q1 and Q2 `Accept`, Q3 `Fix now` for task 8, all by the owner. `build-decision-1-2.md` Q1 and Q2 (owner, `Fix now`) approve the edits of the gate scripts. "Q67 A" covers the parser and the two package files.

## Identified Gaps Log

None
