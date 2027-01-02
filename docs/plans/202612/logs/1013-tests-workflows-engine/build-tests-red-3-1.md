Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1013-tests-workflows-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress reads a round as closing when fewer cases of an earlier failing name fail beside a new failing test" | red | failure: tests: expected { rounds: [ …(2) ], …(6) } to match object { counts: '3 → 2', …(3) } (3 matching properties omitted from actual) |
| 7 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loopProgress reads an unnamed failure followed by named failures without a source change as unknown" | red | failure: expected { rounds: [ …(2) ], …(6) } to match object { counts: '? → 3', …(3) } (3 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/counters.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/counters.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts (142 tests | 2 failed) 6343ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 722ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 709ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 104ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 91ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 767ms
     ✓ counters progress raises on repeats during closing or unknown after round one 486ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 306ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 359ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 163ms
     ✓ counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round 78ms
     ✓ counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier 86ms
     ✓ counters progress resets repeatTests after a clean holistic PASS that followed a red-gate rerun 58ms
   ✓ bkit counters derive (12)
     ✓ next = count + 1, current = count, count = count 1ms
     ✓ current refuses 0 (the step's own row is missing); count allows it 1ms
     ✓ counts only the active run: a fresh run starts at attempt 1 1ms
     ✓ counters isolate by group 1ms
     ✓ rejects an empty or non-integer --group instead of silently counting every group 1ms
     ✓ a decision row never resets the count, and --since is refused 1ms
     ✓ de-dupes: distinct parentSha = two attempts, byte-identical replay = one 1ms
     ✓ treats a step name with shell metacharacters as data 1ms
     ✓ exits 3 on a missing file and 2 on an unknown position 1ms
     ✓ counts only DONE rows: a FAILED row is not an attempt 1ms
     ✓ a build resumed after an interleaved finished debug run keeps its run and its budget 1ms
     ✓ a paused run keeps counting after another workflow's run interleaves 0ms
   ✓ bkit counters run (6)
     ✓ is 1 before any run, and stays the same across the run's own start row 1ms
     ✓ is n+1 after a finished run, and a resume keeps its number 1ms
     ✓ an interleaved debug run leaves the paused build run in progress 1ms
     ✓ is n+1 after a FAILED run too 0ms
     ✓ counts only this workflow's runs; a union-merge duplicate is one run 1ms
     ✓ exits 3 on a missing file 0ms
   ✓ bkit counters route (10)
     ✓ continues at the cap and below 0ms
     ✓ exits 1 one over the cap, naming the counter on stderr 0ms
     ✓ a max of 0 lets value 0 through and stops value 1 0ms
     ✓ refuses value "" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "abc" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "1.5" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "-1" (exit 2, nothing on stdout) 0ms
     ✓ refuses an empty or non-integer max with nothing on stdout 0ms
     ✓ takes the max from an ask point with --point 3ms
     ✓ needs exactly one of --max and --point 0ms
   ✓ bkit counters route --of (6)
     ✓ derives the value from the active run's DONE rows of the step 1ms
     ✓ counts one group's rows with --group 1ms
     ✓ exits 4 when :current finds the step's own row missing 1ms
     ✓ sums the DONE rows of several steps with <step>,<step>:count 1ms
     ✓ refuses a step list off :count, a repeated step, or an empty list entry 1ms
     ✓ needs exactly one of --value and --of, and --file with --workflow for --of 1ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 81ms
     ✓ reads ask and the limit from bkit.workflows 9ms
     ✓ an invalid limit or ask takes its default 3ms
     ✓ takes the limit the run froze at its start, not package.json's live value 1ms
     ✓ reads package.json when the run froze no limit for the point 6ms
     ✓ holistic fix rounds count within the run without a reset 11ms
     ✓ build.holistic falls back to the package.json setting when the run's frozen limits lack it 6ms
     ✓ max --point takes the run's frozen limit with --file and --workflow, else package.json 6ms
     ✓ a headless run never asks 12ms
   ✓ bkit counters grant (6)
     ✓ grants one more full allowance at the used-up limit, and route counts it 23ms
     ✓ grants nothing below the limit, and nothing when nobody can agree 15ms
     ✓ grant gives the allowance for an owner answer at an ask:false pause 10ms
     ✓ grant at an ask:false debug or ship point needs an owner answer after the pause 19ms
     ✓ a grant raises only the loop it was given for 6ms
     ✓ counts grants of the active run only, unless --all-runs 7ms
   ✓ bkit counters progress (18)
     ✓ reports a falling count as closing and recommends another round 6ms
     ✓ reports the same count as stuck and a rising count as worse 10ms
     ✓ leaves codeChanged null when git cannot compare the rounds 5ms
     ✓ judges codeChanged on source only, from the rounds' parent commits 61ms
     ✓ a round with no count reports unknown and no recommendation 5ms
     ✓ does not compare a CI round with a local gate round 5ms
     ✓ compares the last round with the previous round of the same scope 5ms
     ✓ measures minutesPerRound over all rounds, not only the compared same-scope ones 6ms
     ✓ reports each round's scope 5ms
     ✓ judges codeChanged between the compared same-scope rounds 50ms
     ✓ trendLine names an unknown count instead of claiming no fewer failures 5ms
     ✓ trendLine says the rounds ran different tests 5ms
     ✓ a scope with a line break adds no line to the loop question 5ms
     ✓ trendLine for a fall without a code change says no source code changed 43ms
     ✓ trendLine for the same count states both counts 5ms
     ✓ trendLine prefers different scopes over a missing count 5ms
     ✓ --since-clean over unscoped holistic rounds still compares them 5ms
     ✓ exits 3 on a missing file 0ms
   ✓ loopProgress with a gate (7)
     ✓ adds the group gate's failing tests to each verify round 1ms
     ✓ a red gate row with no failure count makes the round unknown 1ms
     ✓ a red gate row with 0 counted failures makes the round unknown 1ms
     ✓ a verify round whose gate did not run adds no gate failures 1ms
     ✓ a not-run gate then a red gate has no trend 1ms
     ✓ a gate that ran and counted 0 reads 0 beside a not-run round that reads ? 1ms
     ✓ a red gate then a verify round with no gate run has no trend 1ms
   ✓ loopProgress with the holistic gate (4)
     ✓ holistic loop progress adds the holistic gate's failing tests to each round 1ms
     ✓ a clean holistic verify whose gate is red stays a round of the open loop 1ms
     ✓ a clean holistic verify with no gate row stays a round of the open loop 1ms
     ✓ a gate-mixed trend line names the holistic gate, not the group gate 1ms
   ✓ loopTrend (2)
     ✓ a fall without a code change is stuck, not closing 0ms
     ✓ a missing count is unknown, not stuck 0ms
   ✓ bkit counters max (2)
     ✓ returns one point's limit and ask setting, or every point as set 11ms
     ✓ refuses an unknown point 1ms
   ✓ bkit counters rows (5)
     ✓ counts rows of the type since the active run's workflow-started row 1ms
     ✓ an engine-action row between counted rows is not counted 0ms
     ✓ a resumed run does not inherit a crashed run's rows (no workflow-finished between) 0ms
     ✓ route --rows derives the value from typed rows of the active run 1ms
     ✓ starts at 1 on a fresh run, and refuses a bad position or a missing log 1ms
   ✓ bkit counters correction (2)
     ✓ shares correction budget across candidate operations and honors specific limits 2ms
     ✓ refuses a reused correction candidate id with different rows 1ms
   ✓ bkit counters --since-clean retired from route and grant (2)
     ✓ route refuses --since-clean as an unknown flag 1ms
     ✓ grant refuses --since-clean as an unknown flag 1ms
   ✓ bkit counters progress without strategy fields (3)
     ✓ loop progress omits lastStrategy, nextStrategy, and finalSpent 5ms
     ✓ loopProgress reports stuck when the latest round makes no source change after an earlier closing round 39ms
     ✓ loopProgress rejects option-like and NUL-bearing parentSha values without invoking git 27ms
   ✓ continuedByOwner — loop re-run rows (1)
     ✓ a Try again with why rerun does not count as the owner continuing 1ms
   ✓ continuedByOwner — build.challenge UNSETTLED (3)
     ✓ requires owner Try again on every UNSETTLED item, rejects manager/partial/missing-questions, and respects lastGrant 2ms
     ✓ continuedByOwner ignores non-UNSETTLED pauses whose body quotes Question: UNSETTLED 0ms
     ✓ continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses 2ms
   ✓ bkit counters escalate and escalate grant (21)
     ✓ counters escalate exits 0 while distinct manager episodes remain under maxEscalate 7ms
     ✓ counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode 4ms
     ✓ counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true 16ms
     ✓ counters escalate exits 1 with route fail when ask is false or headless 9ms
     ✓ counters escalate exits 5 loudly when maxEscalate setting is missing from package.json 4ms
     ✓ counters escalate at the cap names the escalate owner-pause and owner-answer rows the grant needs 24ms
     ✓ a repeated escalate grant does not tell the agent to ask the owner again 11ms
     ✓ a headless escalate grant refusal names no rows to record 10ms
     ✓ counters escalate and a refused escalate grant name the stop route beside the grant 24ms
     ✓ counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1 43ms
     ✓ counters grant for escalate rejects non-escalate pause answers after a prior grant or intervening pause and honors timestamp order 27ms
     ✓ counters escalate counts manager directed-fix rows appended via bkit status row with numeric episode 7ms
     ✓ counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant 64ms
     ✓ counters escalate shell-quotes --file in grantCommand against spaces and shell metacharacters 17ms
     ✓ counters escalate quotes status file paths containing spaces and metacharacters in grantCommand 19ms
     ✓ counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout 31ms
     ✓ counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory 29ms
     ✓ counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer 9ms
     ✓ counters grant for escalate refuses a stale escalate owner-answer once a later non-escalate owner-pause has occurred 17ms
     ✓ counters escalate keeps --file relative without leaking checkout root across linked worktrees 53ms
     ✓ counters grant for escalate rejects grants after workflow-failed or after a later non-escalate owner-pause 24ms
   ✓ routeShipMergeAttempt (1)
     ✓ routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression 30ms
   ❯ loopProgress compares the failing tests of the previous comparable round (10)
     ✓ loopProgress marks A fixed and B exposed as closing when at least one prior failing test now passes and code changed 36ms
     ✓ loopProgress compares against the immediately preceding comparable round rather than round 1 47ms
     ✓ loopProgress marks unnamed-to-named compile recovery as closing on code change, and named-to-unnamed failures and truncated sets as unknown 153ms
     ✓ loopProgress reads an ungated round as unknown when the previous list was cut and no listed test passes 78ms
     ✓ loopProgress reads an ungated round as closing when fewer cases of the same failing name fail 113ms
     × loopProgress reads a round as closing when fewer cases of an earlier failing name fail beside a new failing test 48ms
     × loopProgress reads an unnamed failure followed by named failures without a source change as unknown 41ms
     ✓ loopProgress marks unchanged failing sets and zero-diff passes as stuck and superset failing sets as worse 145ms
     ✓ counters progress keeps the normal fixer when a prior failing test now passes and raises it when none does 479ms
     ✓ loopProgress judges gated verify and holistic rounds by the gate's failing tests before the verify-gap count 214ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/counters.test.ts > loopProgress compares the failing tests of the previous comparable round > loopProgress reads a round as closing when fewer cases of an earlier failing name fail beside a new failing test
AssertionError: tests: expected { rounds: [ …(2) ], …(6) } to match object { counts: '3 → 2', …(3) }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
    "codeChanged": true,
    "counts": "3 → 2",
-   "recommend": "try-again",
-   "trend": "closing",
+   "recommend": "stop",
+   "trend": "worse",
  }

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:4750:32
    4748|     for (const item of [testsLoop, verifyLoop]) {
    4749|       const fewer = progressOf(rounds(item, 3, 2), item);
    4750|       expect(fewer, item.loop).toMatchObject({
       |                                ^
    4751|         counts: "3 → 2",
    4752|         codeChanged: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/counters.test.ts > loopProgress compares the failing tests of the previous comparable round > loopProgress reads an unnamed failure followed by named failures without a source change as unknown
AssertionError: expected { rounds: [ …(2) ], …(6) } to match object { counts: '? → 3', …(3) }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
    "codeChanged": false,
    "counts": "? → 3",
-   "recommend": null,
-   "trend": "unknown",
+   "recommend": "stop",
+   "trend": "stuck",
  }

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:4803:22
    4801|     sameSource(failing);
    4802|     const stillRed = progressOf(failing);
    4803|     expect(stillRed).toMatchObject({
       |                      ^
    4804|       counts: "? → 3",
    4805|       codeChanged: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 140 passed (142)
   Start at  09:07:37
   Duration  6.85s (tests 94%, import 3%, transform 3%)

JUNIT report written to /tmp/bkit-test-report-Frv2XQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
