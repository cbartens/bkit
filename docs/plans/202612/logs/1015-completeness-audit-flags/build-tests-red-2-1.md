Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1015-completeness-audit-flags-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when a fix step ran after the pause" | red | failure: expected [] to deeply equal [ { step: 'build-plan-verify', …(1) } ] |
| 5 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when a fix step ran after a restart" | red | failure: expected [] to deeply equal [ { step: 'build-plan-verify', …(1) } ] |
| 5 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when a code step ran after the pause" | red | failure: expected [] to deeply equal [ { step: 'build-plan-verify', …(1) } ] |
| 5 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a holistic gate rerun when a fix step ran after the pause" | red | failure: expected [] to deeply equal [ { …(2) } ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/status-holes.test.ts

```

## Runner output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/status-holes.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/checks/status-holes.test.ts (100 tests | 4 failed) 1297ms
   ✓ source derivation (9)
     ✓ derives the expected step universe for every workflow 136ms
     ✓ puts the design grill record call on a branch arm 9ms
     ✓ reports table drift without failing 1ms
     ✓ records every BKIT literal in a step as a required call 1ms
     ✓ derives a required call from each {BKIT} literal of every live step section 60ms
     ✓ parses a synthetic md with headings + literals 1ms
     ✓ leaves a fix agent's gate label out of the universe when its gate step is named 0ms
     ✓ keeps a key that ends in -fix when no step names its stem 0ms
     ✓ flags a status write that lives outside any numbered step (orphanSteps) 0ms
   ✓ classifyRun (6)
     ✓ classifies a clean Path A run (no conflict-resolve) 0ms
     ✓ classifies a Path B run (conflict-resolve present) 0ms
     ✓ classifies a MERGED-on-entry run (Step 2 routed to Step 11 before its writes) 0ms
     ✓ does NOT read a double hole as MERGED_ON_ENTRY (regression) 0ms
     ✓ classifies an aborted run (workflow-failed, no close-workflow) 0ms
     ✓ classifies an in-progress run (no close-workflow, no workflow-failed) 0ms
   ✓ computeMandatoryForPath (5)
     ✓ Path A excludes conflict-resolve 0ms
     ✓ Path B includes conflict-resolve 0ms
     ✓ MERGED-on-entry excludes the entire middle 0ms
     ✓ ABORTED returns empty mandatory set 0ms
     ✓ IN_PROGRESS returns empty mandatory set 0ms
   ✓ detectHoles (7)
     ✓ reports no holes for a clean Path A run 0ms
     ✓ reports ship-regression-guard as missing when skipped in a completed Path A run 0ms
     ✓ reports conflict-resolve as missing when skipped in a completed Path B run 0ms
     ✓ surfaces invented step names as unexpected (ship-resume-human-override) 0ms
     ✓ detectHoles reports a pre-change run's ship-failure rows as unexpected and no step as missing 0ms
     ✓ aborted run: flags pre-abort holes but not post-abort absences 0ms
     ✓ in-progress run: no holes reported 0ms
   ✓ auditStatusJsonl (end-to-end) (10)
     ✓ Path A: no holes against real bkit-ship.md 10ms
     ✓ Path A with engine-action rows interleaved: same report 20ms
     ✓ Path B: no holes against real bkit-ship.md 9ms
     ✓ MERGED-on-entry: no holes against real bkit-ship.md 9ms
     ✓ a pre-change run's ship-failure rows are unexpected against the current ship workflow 10ms
     ✓ holey fixture: ship-regression-guard missing surfaces in advisory report 13ms
     ✓ invented name (ship-resume-human-override) surfaces as unexpected 13ms
     ✓ aborted run with pre-abort hole detected 10ms
     ✓ empty status.jsonl → IN_PROGRESS, no holes, no crash 9ms
     ✓ unparseable lines skipped without crash 10ms
   ✓ formatAdvisoryReport (2)
     ✓ includes ADVISORY prefix + fail-open note 9ms
     ✓ includes path classification in output 10ms
   ✓ CLI main() — advisory exit 0 (4)
     ✓ exits 0 with advisory output on a known-holey fixture (no throw) 10ms
     ✓ finds bkit-ship.md from the built dist/ layout, not only from source 65ms
     ✓ main() with no args writes skip message and returns (exit 0) 0ms
     ✓ main() with missing file writes skip message and returns (exit 0) 0ms
   ✓ step conditionality (2)
     ✓ classifies a step conditional only under the column-0 marker rule 61ms
     ✓ does not report a conditional step as a step hole 1ms
   ✓ resume re-run of a red group gate (1)
     ✓ reports no hole for a build-decision row followed by a second build-group-gate row under the same verify attempt 0ms
   ✓ CLI sweep summary (2)
     ✓ prints a sweep summary line and exits 0 46ms
     ✓ checks each run of one workflow in a file on its own 65ms
   ✓ check — hole classes (29)
     ✓ audits evidence-first debug rounds without requiring a local discovery run 3ms
     ✓ a counted CI round with its step-done row raises no CI evidence hole 1ms
     ✓ ignores stale CI context-fetch requirements after local replacement 0ms
     ✓ ignores stale CI context-fetch requirements after new generation 0ms
     ✓ ignores stale CI context-fetch requirements after changed identity 0ms
     ✓ ignores stale CI context-fetch requirements after invalid selection 0ms
     ✓ a tracker-none run that journals every rendered call is CLEAN 72ms
     ✓ names an evidence hole with its missing calls 1ms
     ✓ a run whose journal starts mid-run reports no evidence hole for steps finished before its first engine-call row 1ms
     ✓ a run whose journal saw only ambient calls reports no evidence hole for steps whose finish call was not journaled 1ms
     ✓ a visit whose row writer sits below workflows close is judged steps-only when the journal saw none of its calls 1ms
     ✓ reports a missing required step as a step hole 0ms
     ✓ reports unexercised calls without marking the run holey 1ms
     ✓ charges calls below a step's finish line to that step 138ms
     ✓ calls outside the journal window are matched but never required 1ms
     ✓ never requires the workflows start call, which a fresh run cannot journal 113ms
     ✓ reports an untaken route arm as unexercised 62ms
     ✓ credits a repeated route-arm call to the step that names it next 1ms
     ✓ credits a post route-arm call before a next step's required call only when a second call follows for the next step 1ms
     ✓ never reports the rows build writes outside its numbered steps as unexpected 61ms
     ✓ holistic Step 9 replay accounts for both remediation branches 44ms
     ✓ gives each group-loop repeat its own gaps 1ms
     ✓ charges a row two steps write to the step whose visit it sits in 1ms
     ✓ treats a call written after an inline If arrow in the same sentence as a route arm 1ms
     ✓ treats a numbered If sub-step as a route arm 1ms
     ✓ treats a named block an If line picks as a route arm 1ms
     ✓ charges a call below a step's first finish line to that step when its optional finish is skipped 1ms
     ✓ matches a call the Contract allows at any point 117ms
     ✓ matches workflow-level calls outside any step 1ms
   ✓ check — verdict metadata (7)
     ✓ gives a pre-journal run a steps-only verdict 0ms
     ✓ names a call no contract step owns 0ms
     ✓ excludes its own journaled call 0ms
     ✓ takes the last completeness row and recomputes when rows follow it 0ms
     ✓ reports a hole in a long-closed run with no baseline 0ms
     ✓ recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary 22ms
     ✓ handles nested If blocks in real bkit-build.md Step 15 without false holes on build-decision pause 20ms
   ❯ check — Step 8 and Step 10 attribution (15)
     ✓ reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls 1ms
     ✓ flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command 1ms
     ✓ flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit 0ms
     ✓ accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start 1ms
     ✓ still reports a status route skipped by a repeat Step 7 visit of a group whose verify round ran it 1ms
     ✓ reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing 1ms
     ✓ accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing 1ms
     ✓ still demands the verify calls on a gate-only visit with no build-decision before it 1ms
     ✓ reports no nameless call on a Step 9 repair round and still flags a skipped counters progress 0ms
     × reports the verify calls of a group gate rerun when a fix step ran after the pause 10ms
     × reports the verify calls of a group gate rerun when a fix step ran after a restart 1ms
     × reports the verify calls of a group gate rerun when a code step ran after the pause 1ms
     × reports the verify calls of a holistic gate rerun when a fix step ran after the pause 1ms
     ✓ reports no hole on a gate rerun when the fix step ran before the pause 1ms
     ✓ reports no hole on a gate rerun when only a takeover test was recorded after the pause 0ms
   ✓ historical status logs (1)
     ✓ historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports the verify calls of a group gate rerun when a fix step ran after the pause
AssertionError: expected [] to deeply equal [ { step: 'build-plan-verify', …(1) } ]

- Expected
+ Received

- [
-   {
-     "missing": [
-       "counters derive",
-       "context diff",
-       "steps finish",
-     ],
-     "step": "build-plan-verify",
-   },
- ]
+ []

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2493:25
    2491|   it("reports the verify calls of a group gate rerun when a fix step r…
    2492|     const rows = [...step8(1), ...pause(), ...fix("build-plan-gaps-rem…
    2493|     expect(holes(rows)).toEqual([owedVerify]);
       |                         ^
    2494|     expect(check(rows, build).verdict).toBe("HOLEY");
    2495|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports the verify calls of a group gate rerun when a fix step ran after a restart
AssertionError: expected [] to deeply equal [ { step: 'build-plan-verify', …(1) } ]

- Expected
+ Received

- [
-   {
-     "missing": [
-       "counters derive",
-       "context diff",
-       "steps finish",
-     ],
-     "step": "build-plan-verify",
-   },
- ]
+ []

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2504:25
    2502|       ...gateRerun(1),
    2503|     ];
    2504|     expect(holes(rows)).toEqual([owedVerify]);
       |                         ^
    2505|     expect(check(rows, build).verdict).toBe("HOLEY");
    2506|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports the verify calls of a group gate rerun when a code step ran after the pause
AssertionError: expected [] to deeply equal [ { step: 'build-plan-verify', …(1) } ]

- Expected
+ Received

- [
-   {
-     "missing": [
-       "counters derive",
-       "context diff",
-       "steps finish",
-     ],
-     "step": "build-plan-verify",
-   },
- ]
+ []

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2518:25
    2516|     ];
    2517|     const rows = [...step8(1), ...pause(), ...code, ...gateRerun(1)];
    2518|     expect(holes(rows)).toEqual([owedVerify]);
       |                         ^
    2519|     expect(check(rows, build).verdict).toBe("HOLEY");
    2520|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports the verify calls of a holistic gate rerun when a fix step ran after the pause
AssertionError: expected [] to deeply equal [ { …(2) } ]

- Expected
+ Received

- [
-   {
-     "missing": [
-       "counters derive",
-       "context diff",
-       "steps finish",
-     ],
-     "step": "build-plan-verify-holistic",
-   },
- ]
+ []

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2529:25
    2527|       ...holisticRerun(),
    2528|     ];
    2529|     expect(holes(rows)).toEqual([
       |                         ^
    2530|       {
    2531|         step: "build-plan-verify-holistic",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 96 passed (100)
   Start at  00:35:05
   Duration  1.74s (tests 80%, import 11%, transform 8%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-HDGVqQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
