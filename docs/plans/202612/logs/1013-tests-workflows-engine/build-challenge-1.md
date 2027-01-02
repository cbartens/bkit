Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A round reads `worse` and recommends `stop` when a fix clears some of several failing cases that share one recorded name and exposes one new failing test (3 → 2)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:950` · **Goal:** in · **Confidence:** proven · **Evidence:** C1-1 is fixed for equal name sets (3 → 1 under one name now reads `closing`), but `if (added > 0) return "worse"` runs before any count is read, so the same cause remains when one new name appears. `failedTestsField` (`junit.ts:598`) keeps unique names, while `failures` counts every failing case (`tests.ts:3436`). Two fixture rounds with changed code, `failures` 3 with `["A"]`, then `failures` 2 with `["A", "B"]`, were replayed on both builds. At most one of the three `A` cases can still fail. This build: `trend: worse`, `recommend: stop`, `No failing test from the previous round now passes and 1 new test failed (3 → 2).`, and `loops next --loop=tests` printed `next: pause` with `ask: true`. The build from the run's start commit `2092fa633`: `trend: closing`, `recommend: try-again`, `next: fix`. `debug-run-tests` and a gated verify round (gate 3 → 2, one verify gap in both rounds) also read `worse` here and `closing` there. Plan Task 5 covers only equal name sets, and the superset test in `counters.test.ts` uses 1 → 2, where no case of `A` is gone.
  - **DONE WHEN:** Under `1013-fix-round-progress-is-any-earlier-failure-gone`, a round that still names every earlier failing test and adds new ones reads `closing` on changed code when the last test row's `failures` minus the number of new names is below the previous test row's `failures`, because then at least one earlier failing case is gone. A gated round uses the gate rows' own `failures`, not the sum with the verify gaps. `["A"]` → `["A", "B"]` with 1 → 2 still reads `worse`, unchanged code never reads `closing`, and the cut-list cases still read `unknown`. `trendLine` does not say that no failing test passes in the `closing` case.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reads a round as closing when fewer cases of an earlier failing name fail beside a new failing test` fails on `trend: "worse"` and `recommend: "stop"` for `failures` 3 with `["A"]`, then 2 with `["A", "B"]` and changed code, on a tests loop and on a gated verify loop

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A round reads `stuck` and recommends `stop` with no previous count when a `FAIL` that named no test is followed by named failures and no source change (? → 3)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:954` · **Goal:** in · **Confidence:** proven · **Evidence:** `recovered ? progressed : …` returns `stuck` when `codeChanged` is false. Two fixture rounds of `build-run-tests` were replayed on both builds: a `FAIL` with no names and no count, then 3 named failures on the same source, with a fix round between them. This build: `trend: stuck`, `recommend: stop`, `tier: raised`, `next: pause` with `ask: true`, and `The count did not fall since the previous round (? → 3), and no source code changed.`, although the previous count is unknown. The build from `2092fa633`: `trend: unknown`, `recommend: null`, `tier: normal`, `next: fix`. `decisions counts --loop=fix` also changes from `askNow: false` to `askNow: true`. A gated verify round whose gate went from an unnamed `FAIL` to `PASS` after a fix that edited only the plan reads `stuck` too. A fix round can end with no source change: `bkit-debug-failure-remediate.md:103` records a flake as `CONCERNS`. The plan disagrees with itself here. Its `counters.ts` design (case 2) says `stuck`, while the owner-read Breaking Changes row and the `ACTIVE` decision `912-unknown-count-is-an-unknown-trend`, updated by this build, allow the exception only "after a code change" and say that every other round without a count reads `unknown`. No test covers the case.
  - **DONE WHEN:** Under `912-unknown-count-is-an-unknown-trend`, a `FAIL` with no test names followed by named failures or a `PASS` reads `closing` only when `codeChanged` is not false. With no source change it reads `unknown` with `recommend` null, and `trendLine` says that a round recorded no count. A named test that passes with no source change still reads `stuck`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reads an unnamed failure followed by named failures without a source change as unknown` fails on `trend: "stuck"`, `recommend: "stop"` and a `trendLine` that says the count did not fall for `? → 3`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `trendLine` blames the cut list of failing tests when the latest round failed without naming a test
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:938` · **Goal:** in · **Confidence:** proven · **Evidence:** the second half of `cut` is unchanged since round 1 and is true when `lastTests` is undefined, because `fixed` is then 0. Replayed again on this build: 300 failures with a cut list, then a `FAIL` with no names and no count, printed `The list of failing tests was cut at 100 names, so bkit cannot tell which tests were fixed.` The build from `2092fa633` printed `A round recorded no count (300 → ?), so progress cannot be judged.` Only the sentence is wrong: `trend` is `unknown` and `recommend` is null in both. It is recorded as `OPEN` in `docs/failures.jsonl` (`loop-trend-line-blames-the-cut-list-when-the-last-round-names-no-test`) and deferred in `docs/deferrals.jsonl`; no plan task or test covers it. · **Prior:** C1-2
  - **DONE WHEN:** The second half of `cut` also needs `lastTests !== undefined`, so this case prints `A round recorded no count (300 → ?), so progress cannot be judged.`, with `trend` `unknown` and `recommend` null as now, and the `docs/failures.jsonl` and `docs/deferrals.jsonl` rows are closed under their keys.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress says a round recorded no count when a cut list is followed by a failure that names no test` fails on `trendLine` naming the 100-name cut

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `trendLine` reports old failures as new ones when the previous round's list of failing tests was cut at 100 names and the latest list was not
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:979` · **Goal:** in · **Confidence:** proven · **Evidence:** `added` counts every name absent from `prevTests`, and a cut `prevTests` leaves out the failures past its 100th name. A fixture round of 150 failures (`t000` to `t149`, the first 100 listed), then a round with 60 of those same tests still failing (`t080` to `t139`) and changed code, printed `80 of 100 failing tests from the previous round now pass and 40 new tests failed (150 → 60), and the code changed.` No new test failed, and 150 tests had failed, not 100. `trend: closing` is right. The build from `2092fa633` printed `The count fell between the first and the last round (150 → 60), and the code changed.` The sentence reaches the owner through the loop question in `decisions.ts:1713`. No plan task or test covers it.
  - **DONE WHEN:** When the previous round's list was cut, the `closing` and `stuck` sentences state neither a number of new failing tests nor the cut list's length as the number of earlier failures. The `trend` and `recommend` values stay as they are.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress does not count failures past a cut list as new tests` fails on `trendLine` containing `40 new tests failed` for 150 failures with a cut list followed by 60 of the same tests

<!-- bkit:task 4 end -->
