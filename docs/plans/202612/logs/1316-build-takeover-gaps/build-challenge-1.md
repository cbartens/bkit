Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A regression in `other suite > gate assertion` of a `node --test` file goes on without a fix round, because the gate's row holds that runner's failing tests without their suite, and `loops next` takes the one name for the later group's test
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:77` · **Goal:** in · **Confidence:** proven · **Evidence:** `node --test --test-reporter=junit` writes the suite only in `classname` (`name="gate assertion" classname="other suite" file="/…/a.test.mjs"`). `caseLabel` (`junit.ts:780-783`) drops `classname` when `file` is set, and `failedTestsField` (`junit.ts:603`) keeps each label once, so two red tests become one entry and the count at `loops.ts:77` is 1. The file form that Task 16 now accepts is the absolute path of this runner; before it, every such red started a fix round. Replayed with `dist/cli.js` in a scratch repo, with a real `node --test` gate, a clean verify and group 2's open task naming the test. Planned `gate assertion` with both suites red: row `failures: 2`, `failedTests` one entry, `loops next` = `continue`. Planned `later suite > gate assertion` with both red: `continue`. The same plan with only `other suite > gate assertion` red: `continue`. This breaks `.bkit/core/.bkit/workflows.md:1878`: "Match file and name, one each", and any other failing test starts a fix round. · **Prior:** C1-2
  - **DONE WHEN:** two red tests with one name in two suites of a file count as two, and a red test whose reported suite differs from the planned suite is not the planned test, so both start a fix round. The planned test that is red in its own suite still goes on, also when two stages of one gate report it (`related` and `named` run the same changed test file), so the count of failing cases alone does not decide.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `two failing node tests with one name in two suites start a fix round` fails on `continue` for two cases with the same `file` and `name` and the class names `later suite` and `other suite`
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a failing node test of another suite than the planned one starts a fix round` fails on `continue` for the planned `later suite > gate assertion` with only the case of class name `other suite` red

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In a large repo, `loops next` runs for minutes after a red gate on many tests of a later group, because it resolves the same report paths again for every pair of planned and failing test
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:77` · **Goal:** in · **Confidence:** proven · **Evidence:** `fits` calls `trackedAs`, which reads the whole list of tracked files twice (`loops.ts:58-67`), once per planned test and failing label, and `loops.ts:77` repeats that over all failing labels for each match. Only the file forms that Task 16 accepts reach it; a path that equals the planned path does not. Measured with `dist/cli.js` in scratch repos, each failing test reported by its path inside `packages/api` and named by group 2: 3,000 tracked files with 1 failing test 1.1 s and with 30 failing tests 2.9 s, 20,000 files with 30 failing tests 18.8 s, 60,000 files with 30 failing tests 39.8 s and with 100 failing tests (the row's limit) 227 s, each ending in `continue`. The machine was under load, so the growth counts more than the seconds. LOW, because the answer is right and a build rarely has that many tests of later groups red at once.
  - **DONE WHEN:** each reported path is resolved once per `loops next` call, whatever the number of planned and failing tests, and every route stays as it is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `a red gate on thirty later tests resolves each reported path once` fails on the number of `realpathSync` calls growing with the pairs of planned and failing tests

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A converted plan that keeps the first line of an owner decision but loses its sub-items or its second paragraph passes the check, so the build drops the limits the owner set
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1353` · **Goal:** in · **Confidence:** proven · **Evidence:** outside a `Success Criteria` section, `acceptedConditions` keeps only the block that starts with `Decided (owner`; the blocks below it in the same list item are dropped without a message. On `dist`, `tests plan-check --input` gave exit 0 for an input with `- **Decided (owner, 2026-12-29):** Do X, but only when:` and the sub-item `the flag is on`, against a plan with the first line alone, and for `Do X.` with the second paragraph `Exception: never on main.` against a plan without that paragraph. The convert prompt has the same gap: it asks for each `Decided (owner …)` line (`bkit-build-plan-convert.md:76`). The open row on the reader's known limits does not name this form. LOW, because none of the 23 such lines in 533 stored inputs and plans has text below it, and `dev` checks no decision at all.
  - **DONE WHEN:** the sub-items and further paragraphs of a list item that starts with `Decided (owner` are accepted conditions too, so a plan that loses one is refused, and a decision of one line is checked as today.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a plan that lost the sub-items of an owner decision` fails on exit 0 for a lost sub-item and for a lost second paragraph

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The session ends while the converter still works on the plan it wrote, and the next start takes that plan for a person's own and accepts it without the criterion it lost
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3771` · **Goal:** in · **Confidence:** proven · **Evidence:** `inputBeforeConvert` needs a `build-plan-convert` row, and only the `steps finish` after the converter writes it (`bkit-build.md:648-651`). Replayed with `dist/cli.js` in a scratch repo: input written, Steps 2 and 3 recorded, then the plan rewritten without `Lost criterion.` and left uncommitted. `status resume` gave Step 4, `workflows input` replaced the input's plan section with the new plan and printed `newerThanPlan: 0` and no `converted`, and `tests plan-check` gave exit 0, with `--input` as well as without, so sub-step 4 records "plan already in task-block form". `build-plan-verify-5-2.md` names the case as a known limit; no plan line, deferral row or decision row records it. LOW, because the session has to end inside one step and the converter has to lose a condition in the same run. · **Prior:** C2-1
  - **DONE WHEN:** a plan that a conversion wrote and did not commit is compared on a resume with the input that the conversion read, for example through a status row that Step 4 writes before the converter starts. A plan that a person changed outside a started conversion still gets today's input.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows input keeps the text a conversion read when the session ended before its commit` fails on the second input holding the converted plan and no `converted: true`

<!-- bkit:task 4 end -->

