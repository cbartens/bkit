Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A gated round reads `closing` and keeps the normal fixer when the same static check still fails in the same file, because its recorded name carries the scope label and the rule list (1 → 1)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:933` · **Goal:** in · **Confidence:** proven · **Evidence:** `fixed` and `added` compare whole names. The changed-files gate names a failing static check `{file} > {stage} [{scope label}]: {rules}` (`scripts/gate/bkit-gate-changed.mjs:557`, `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:321`), and the label turns from `in scope by import` to `directly changed` as soon as the fixer edits the file. Replayed through the gate's own `parseTscOutput`, `groupDiagnosticsByFile` and `buildStaticJunitXml` and then `bkit counters progress --loop=verify`: one `TS2322` in `src/caller.ts`, which stays after a fix round that edited that file. This build: `trend: closing`, `recommend: try-again`, `tier: normal`, `1 of 1 failing test from the previous round now passes and 1 new test failed (1 → 1), and the code changed.` The build from the run's start commit `2092fa633`: `trend: stuck`, `recommend: stop`, `tier: raised`. The same happens when the error stays and a second rule joins it (`TS2322` → `TS2322, TS2345`), on the verify and holistic loops, and on a tests loop whose gate writes such names. So a round that fixed nothing no longer raises the fixer, and the loop question says that a test was fixed. The plan's assumption about tests that are no longer listed covers tests that did not run, not a check that ran and still fails. Seen only in the replay: none of the 19 round pairs with names on both sides in the 206 committed `status.jsonl` files shows it.
  - **DONE WHEN:** Under `1013-fix-round-progress-is-any-earlier-failure-gone`, two names of the same static stage in the same file count as one failing test in `loopProgress`, whatever their scope label, rule list or exit code say, so the replayed rounds read `stuck` with `recommend: stop` and `tier: raised`, and a file that no longer fails the stage still counts as fixed. The names of real tests are compared whole, also when a title holds brackets and a colon. The `test-run` rows, the gate scripts and the names shown to agents stay as they are.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reads a static check that still fails in the same file as unchanged when only its scope label or rules differ` fails on `trend: "closing"` and `recommend: "try-again"` for a gated verify loop with 1 failure named `src/caller.ts > types [in scope by import]: TS2322`, then 1 failure named `src/caller.ts > types [directly changed]: TS2322` and changed code

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `trendLine` blames the cut list of failing tests when the latest round failed without naming a test
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:938` · **Goal:** in · **Confidence:** proven · **Evidence:** the second half of `cut` (line 939) is unchanged since round 1 and is true when `lastTests` is undefined, because `fixed` is then 0. Replayed again on this build: 300 failures with a cut list, then a `FAIL` with no names and no count, printed `The list of failing tests was cut at 100 names, so bkit cannot tell which tests were fixed.` The build from `2092fa633` printed `A round recorded no count (300 → ?), so progress cannot be judged.` Only the sentence is wrong: `trend` is `unknown` and `recommend` is null in both. It is recorded as `OPEN` in `docs/failures.jsonl` (`loop-trend-line-blames-the-cut-list-when-the-last-round-names-no-test`) and twice in `docs/deferrals.jsonl` (the keys that end in `counters-ts-937-3268cd3a` and `counters-ts-938-3268cd3a`); no plan task or test covers it. · **Prior:** C1-2
  - **DONE WHEN:** The second half of `cut` also needs `lastTests !== undefined`, so this case prints `A round recorded no count (300 → ?), so progress cannot be judged.`, with `trend` `unknown` and `recommend` null as now, and the `docs/failures.jsonl` row and both `docs/deferrals.jsonl` rows are closed under their keys.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress says a round recorded no count when a cut list is followed by a failure that names no test` fails on `trendLine` naming the 100-name cut

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `trendLine` reports old failures as new ones when the previous round's list of failing tests was cut at 100 names and the latest list was not
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:990` · **Goal:** in · **Confidence:** proven · **Evidence:** `added` (line 934) counts every name absent from `prevTests`, and a cut `prevTests` leaves out the failures past its 100th name. Replayed again on this build: 150 failures (`t000` to `t149`, the first 100 listed), then 60 of those same tests (`t080` to `t139`) and changed code, printed `80 of 100 failing tests from the previous round now pass and 40 new tests failed (150 → 60), and the code changed.` No new test failed, and 150 tests had failed, not 100. `trend: closing` is right. It is deferred in `docs/deferrals.jsonl` (the key that ends in `counters-ts-979-f934d573`); no plan task or test covers it. · **Prior:** C2-4
  - **DONE WHEN:** When the previous round's list was cut, the `closing` and `stuck` sentences state neither a number of new failing tests nor the cut list's length as the number of earlier failures. The `trend` and `recommend` values stay as they are, and the `docs/deferrals.jsonl` row is closed under its key.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress does not count failures past a cut list as new tests` fails on `trendLine` containing `40 new tests failed` for 150 failures with a cut list followed by 60 of the same tests

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** On a loop with a gate step, a round with more verify gaps and fewer failing cases reads `worse`, but the same round with one more failing test reads `closing`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:961` · **Goal:** in · **Confidence:** proven · **Evidence:** with unchanged names, line 961 compares the sums of gate failures and verify gaps, while new names beside every earlier one are judged by the gate rows' own `failures` (line 958). Replayed on the verify and holistic loops with changed code and verify gaps 1 → 4: `A` in 3 cases → `A` in 1 case printed `worse`, `stop` and `The count rose since the previous round (4 → 5).`, and the same round with a new failing `B` printed `closing` and `try-again`. The start commit reads `worse` for both, so only the order between the two rounds is new. `bkit loops next` does not pause on it, because only the tests loop reads the trend there. Already drafted in `tmp/1013-deferral-rows-2.json` under `1013-tests-workflows-engine-gated-round-with-more-verify-gaps-reads-worse-or-closing-by-a-new-name`.
  - **DONE WHEN:** Under `1013-fix-round-progress-is-any-earlier-failure-gone`, a gated round whose failing names are unchanged and whose gate rows count fewer failing cases reads `closing` on changed code, also when the verify gaps rose, so the round with the extra failing test never reads better than the one without it. With equal gate counts, the verify gaps decide as now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reads a gated round with fewer cases of the same failing test as closing when the verify gaps rose` fails on `trend: "worse"` and `recommend: "stop"` for gate failures 3 → 1 under `["A"]` with verify gaps 1 → 4

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `trendLine` hides that fewer earlier cases fail when no code changed, and counts too few new tests when the latest list was cut at 100 names
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:999` · **Goal:** in · **Confidence:** proven · **Evidence:** the `worse` sentence reads only the names. Replayed on this build: (1) `A` in 3 cases, then `A` and a new `B` in 2 cases on the same source printed `No failing test from the previous round now passes and 1 new test failed (3 → 2).`, with no word on the unchanged code, while the build from `2092fa633` printed `The count fell (3 → 2), but no source code changed between the rounds.`; (2) 3 failures, then 150 failures with a cut list that still names those 3, printed `97 new tests failed (3 → 150)`, although 147 are new. Both rounds recommend `stop` in both builds, so only the sentence is wrong. Already drafted in `tmp/1013-deferral-rows-2.json` under `1013-tests-workflows-engine-trend-line-misstates-fewer-cases-without-a-change-and-new-tests-of-a-cut-list`.
  - **DONE WHEN:** The first case says that fewer earlier cases fail and that no source code changed, and a cut latest list gives no exact number of new tests. The `trend` and `recommend` values stay as they are.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress says that no source code changed when fewer earlier cases fail beside a new failing test` fails on a `trendLine` without `no source code changed` for `failures` 3 with `["A"]`, then 2 with `["A", "B"]` on the same source
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress gives no exact number of new tests when the latest list was cut` fails on `97 new tests failed` for 3 failures followed by 150 with a cut list

<!-- bkit:task 5 end -->

