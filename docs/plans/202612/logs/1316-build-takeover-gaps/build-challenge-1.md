Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log


<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A group gate that is red on a later group's test and also on a stage that writes no report (`prose`, `slop`, `instructions`, `mirror`, `graph`, `tables`) prints `continue`, so the build leaves the group with its own red unfixed
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:40` · **Goal:** in · **Confidence:** likely · **Evidence:** `redOnLaterTestsOnly` reads only the row's `failedTests`, which `tests.ts:3196` fills from JUnit cases. `scripts/gate/bkit-gate-changed.mjs:5` says every stage runs, failing or not. Its `lint`, `format` and `types` stages write a report (`:632`, `:662`), but the stages at `:792-824` and the two `stage("named", 1)` exits at `:729-731` do not. The plan's assumption at `:106` covers only a chain that stops at its first failure. A later gate, the holistic gate or the full run still catches the red, so it is delayed, not lost.
  - **DONE WHEN:** a group gate that failed for any reason besides a later group's planned test starts a fix round. No agent can settle how: the row cannot tell the two cases apart, and the gate scripts are outside this plan's files. The owner decides whether every gate stage writes a report, the `test-run` row records each failed stage, or the build accepts the delay.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `every failing stage writes a JUnit case` fails on a red `slop` or `tables` stage leaving no case in `BKIT_TEST_REPORT_DIR`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A regression in `other suite > gate assertion` goes on without a fix round, because a later task plans the bare name `gate assertion` in the same file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/loops.ts:54` · **Goal:** in · **Confidence:** likely · **Evidence:** `sameTestName` matches a bare name against the last segment of any suite. A direct call on `dist` gave `sameTestName("gate assertion", "other suite > gate assertion")` = true, so one planned name covers every failure in that file with the same last segment. `loops next` itself was not run on this case.
  - **DONE WHEN:** one planned test covers at most one failing test. When a bare planned name fits several failing tests of its file, `loops next` prints `fix`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` `a bare planned name that fits two failing tests starts a fix round` fails on `continue` for `later suite > gate assertion` together with `other suite > gate assertion`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A converted plan that kept every condition is refused twice over formatting alone, and the build ends in the Failure Path
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1284` · **Goal:** in · **Confidence:** proven · **Evidence:** `node dist/cli.js tests plan-check --input` on scratch plans gave exit 1 with `accepted` problems for a criterion wrapped over two lines, for a table separator `|---|---|` written as `| --- | --- |`, and for a plan the repo's prettier had formatted (`*must*` to `_must_`, `<https://…>` to a bare link). It also asked for the text inside a multi-line HTML comment. `.lintstagedrc.json:2` formats plans in the commit that `steps finish` makes before the check runs again (`bkit-build.md` Step 4, sub-step 3), so the one retry meets the same rewrite. Among the 176 tracked `build-input-*.md` files, 151 hold conditions, 1 holds one that prettier rewrites and 2 hold criteria in a table.
  - **DONE WHEN:** a condition is found when it differs from the plan only in line wraps, emphasis marks, link brackets or table padding, text inside an HTML comment is no condition, and a missing or changed condition is still refused.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition wrapped over two plan lines` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a criteria table with other separator padding` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check accepts a condition the plan formatter rewrote` fails on an `accepted` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check ignores a multi-line HTML comment in the criteria` fails on an `accepted` problem for the comment's text

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A converter that keeps a condition's words but adds an exception to them passes the check, so the build drops part of what the owner accepted
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1285` · **Goal:** in · **Confidence:** proven · **Evidence:** the check is `line.includes(condition)`. On scratch plans, the criterion `The refusal lifts for every host` gave exit 0 against `The refusal lifts for every host except Codex and OpenCode, which stay refused` and against `Not needed: The refusal lifts for every host`. The plan's edge case at `:37` says a reworded condition is refused.
  - **DONE WHEN:** outside `### Dropped`, a condition counts only when a whole plan item equals it after the formatting differences of Task 3 are removed. Under `### Dropped`, a link to the replacing comment may follow it.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check refuses a condition with words added before or after it` fails on exit 0 for both plans

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** One unclosed code fence in the session prompt or an older comment hides every later heading, so a plan that lost its success criteria passes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1261` · **Goal:** in · **Confidence:** proven · **Evidence:** `acceptedConditions` carries one fence state across all joined parts of the input file. A scratch input with an open fence in its `Session Prompt` part and a lost criterion gave exit 0, and the same input without that fence gave exit 1. None of the 176 tracked build inputs ends with an open fence, but comments are free text.
  - **DONE WHEN:** a fence left open in one part of the input does not hide the `Success Criteria` section of a later part, or the check says it could not read the input instead of passing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check still finds a lost criterion after an unclosed fence in an earlier part` fails on exit 0

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The manager can answer `Fix now` on a planned test found wrong a second time when the item mentions a protected file, although the owner must decide
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1480` · **Goal:** in · **Confidence:** proven · **Evidence:** `OTHER_HARD_BLOCKER` names `test-loosened`, not `test-wrong`. Direct calls of `whoMayAnswer` on `dist`, with the owner's words and a link supplied, gave `owner` for `test-loosened on a protected file test` and `manager` (`workflow:build.sensitive-file`) for the same item with `test-wrong`. An item that also holds the text `Fixable: false`, or names no protected file, still goes to the owner.
  - **DONE WHEN:** a `test-wrong` item is answered by the owner alone, as a `test-loosened` item is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps a test-wrong hard blocker owner-only when its text mentions a protected file` fails on `by: "manager"`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The owner replaces a `Fix now` with another answer, and the build still runs the takeover group early
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1194` · **Goal:** in · **Confidence:** proven · **Evidence:** `takeoverState` adds the `fixTask` of every build `decision-answer` row, not of the last answer per file and question. On a scratch log with `Fix now` (`fixTask` 2) and then `Accept` for the same question, `pendingTakeoverGroups` still gave group 2. `decisions.ts:2304` says the owner can change his answer with `--by=owner`. The effect ends once the task is ticked or its red is recorded.
  - **DONE WHEN:** only the last answer to a question marks its fix task's group.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Fix now that a later answer replaced marks no takeover group` fails on group 2 being pending

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** The verifier skips the `test-wrong` case, or the test writer keeps the wrong lines, because both new bullets sit under a rule that does not fit them
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-verify.md:97` · **Goal:** in · **Confidence:** possible · **Evidence:** the bullet stands under "A gap's `fixable` stands unless it is `null`. Decide each `null` one" (`:93`), and a `not-green` gap is not `null`. In `bkit-build-plan-tests.md:85-88`, the `Updated tests` and `Else` bullets after the `test-wrong` one read as if they apply to it too, and the last says to keep all baseline lines. No run showed an agent misreading either.
  - **DONE WHEN:** the verify prompt tells the reader to decide a `not-green` gap as well as a `null` one, the restore bullets of the tests prompt apply only to `test-loosened`, and the prompts stay within the `prompts` limit of `scripts/gate/bkit-text-ceiling.json`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the test-wrong rules stand outside the null-gap and restore rules` fails on the present nesting

<!-- bkit:task 8 end -->
