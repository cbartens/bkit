Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An ungated test round reads `stuck` and recommends `stop` when a fix clears some of several failing cases that share one recorded name (3 → 1)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:952` · **Goal:** in · **Confidence:** proven · **Evidence:** `failedTestsField` (`junit.ts:598`) keeps unique names, while `failures` counts every failing case (`tests.ts:3436`), and `caseLabel` (`junit.ts:780`) leaves out the JUnit `hostname`. A Playwright-shaped report with one test red in three browsers gave `failures` 3 and one name. Two fixture rounds with that one name, `failures` 3 then 1 and changed code were replayed on both builds. This build: `trend: stuck`, `recommend: stop`, `No failing test from the previous round now passes (3 → 1).`, and `loops next --loop=tests` printed `next: pause`. The build from the run's start commit `2092fa633`: `trend: closing`, `recommend: try-again`, `next: fix`. `build-run-tests` pauses early when `build.tests` asks (`loops.ts:317`), and the debug loop question sets `askNow` (`decisions.ts:300`). Gated loops are not affected, because they fall back to `loopTrend`. Plan Task 2 asks for `stuck` on unchanged name sets, and its fixture note reads a falling count under one name as the same test failing again; it does not consider several failing cases behind one name, and no test covers them.
  - **DONE WHEN:** Under `1013-fix-round-progress-is-any-earlier-failure-gone`, an ungated round whose names equal the previous round's is judged by the two `failures` counts: a lower count with changed code reads `closing`, and equal counts still read `stuck`. `trendLine` no longer says that no failing test passes when the count of same-named cases fell. The cut-list cases still read `unknown`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reads an ungated round as closing when fewer cases of the same failing name fail` fails on `trend: "stuck"` and `recommend: "stop"` for `failures` 3 then 1 with one shared name in `failedTests` and changed code

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `trendLine` blames the cut list of failing tests when the latest round failed without naming a test
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:937` · **Goal:** in · **Confidence:** proven · **Evidence:** the second half of `cut` is true when `lastTests` is undefined, because `fixed` is then 0. Fixture rounds of 300 failures with a cut list, then a `FAIL` with no names and no count, printed `The list of failing tests was cut at 100 names, so bkit cannot tell which tests were fixed.` The build from `2092fa633` printed `A round recorded no count (300 → ?), so progress cannot be judged.` Only the sentence is wrong: `trend` is `unknown` and `recommend` is null in both. `docs/failures.jsonl` already holds it as `OPEN`, key `loop-trend-line-blames-the-cut-list-when-the-last-round-names-no-test`; no plan task or test covers it.
  - **DONE WHEN:** The second half of `cut` also needs `lastTests !== undefined`, so this case prints `A round recorded no count (300 → ?), so progress cannot be judged.`, with `trend` `unknown` and `recommend` null as now, and the `docs/failures.jsonl` row is closed under its key.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress says a round recorded no count when a cut list is followed by a failure that names no test` fails on `trendLine` naming the 100-name cut

<!-- bkit:task 2 end -->
