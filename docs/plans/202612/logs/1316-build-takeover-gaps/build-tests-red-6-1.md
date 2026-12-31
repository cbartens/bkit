Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1316-build-takeover-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "two failing node tests with one name in two suites start a fix round" | red | failure: expected { next: 'continue', attempt: 1, …(12) } to match object { next: 'fix', gateVerdict: 'FAIL' } (12 matching properties omitted from actual) |
| 17 | `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` "a failing node test of another suite than the planned one starts a fix round" | red | failure: only the other suite is red: expected 'continue' to be 'fix' // Object.is equality |
| 17 | `.bkit/core/engine/commands/workflow/junit.test.ts` "caseLabel names the suite of a node test and leaves a test outside a suite alone" | red | failure: expected '/repo/a.test.mjs > deep' to be '/repo/a.test.mjs > other suite > deep' // Object.is equality |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a deleted comment that quotes the plan heading does not come back as the plan section" | red | failure: expected '## Session Prompt — this run\'s, newe…' not to contain 'Comment criterion.' |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a plan that quotes its own input heading keeps its whole section" | red | failure: expected '## Session Prompt — this run\'s, newe…' to contain '# Plan\n\n## Success Criteria\n\n- Ex…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts (9 tests | 2 failed) 35460ms
   ✓ same-attempt holistic gate rerun records a zero-file pass without attaching earlier evidence 3983ms
   ✓ same-attempt holistic gate rerun accepts both rows and updates the gate artifact 4443ms
   ✓ a gate red only on a later group's tests goes on to that group 3123ms
   ✓ a gate also red on another test starts a fix round 10692ms
   ✓ a bare planned name that fits two failing tests starts a fix round 1088ms
   ✓ a gate red only on a later group's test goes on for each runner's file form 2932ms
   ✓ a report path that fits two tracked files starts a fix round 6096ms
   × two failing node tests with one name in two suites start a fix round 1377ms
   × a failing node test of another suite than the planned one starts a fix round 1723ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts > two failing node tests with one name in two suites start a fix round
AssertionError: expected { next: 'continue', attempt: 1, …(12) } to match object { next: 'fix', gateVerdict: 'FAIL' }
(12 matching properties omitted from actual)

- Expected
+ Received

  {
    "gateVerdict": "FAIL",
-   "next": "fix",
+   "next": "continue",
  }

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:519:22
    517|   const inSuite = (classname: string) => ({ file: LATER.file, classnam…
    518|   const red = redGroupGate([inSuite("later suite"), inSuite("other sui…
    519|   expect(red.next()).toMatchObject({ next: "fix", gateVerdict: "FAIL" …
       |                      ^
    520| });
    521|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts > a failing node test of another suite than the planned one starts a fix round
AssertionError: only the other suite is red: expected 'continue' to be 'fix' // Object.is equality

Expected: "fix"
Received: "continue"

 ❯ .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts:546:80
    544|     ].join("\n");
    545|
    546|   expect(route(LATER.name, twoSuites("", red)), "only the other suite …
       |                                                                                ^
    547|   expect(route(LATER.name, twoSuites(red, "")), "the planned suite is …
    548|   expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 7 passed (9)
   Start at  12:49:26
   Duration  35.88s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-CibSqj/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts (33 tests | 1 failed) 2524ms
   ✓ logEnv (1)
     ✓ drops pnpm's silent reporter and keeps every other variable and reporter 3ms
   ✓ parseJunit (1)
     ✓ reads classname and file as null when a case carries neither 2ms
   ❯ caseLabel (1)
     × caseLabel names the suite of a node test and leaves a test outside a suite alone 7ms
   ✓ reportFailures (1)
     ✓ lists failures and errors, [] for a clean report and null with no report 4ms
   ✓ runGateUnderLock (10)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 82ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 78ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 90ms
     ✓ a gate that could not take the lock at all (refused) returns its exit code and lock outcome could-not-run 144ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 82ms
     ✓ drops pnpm's silent reporter from the gate's environment, as runToLog does 80ms
     ✓ a missing command exits 127 and says so in the log 69ms
     ✓ copies the status file to forwardStatusTo before reading it 78ms
     ✓ runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file 18ms
     ✓ runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S 80ms
   ✓ underTestsLock (6)
     ✓ names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone 1ms
     ✓ appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists 26ms
     ✓ appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets 49ms
     ✓ resolveSpanTestMs zeroes gave-up and refused runs and preserves heldMs or lock-free duration 0ms
     ✓ appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root 76ms
     ✓ underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files 1ms
   ✓ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 6ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 4ms
     ✓ reportFailures skips live and dangling symlinked xml files while preserving recursive order 8ms
   ✓ bkit-gate-changed static lint JUnit integration (1)
     ✓ parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels 20ms
   ✓ waitForRoom (7)
     ✓ waitForRoom starts at once while the 1-minute load is below the limit 13ms
     ✓ waitForRoom polls until the load falls below the limit and reports the seconds waited 11ms
     ✓ waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited 12ms
     ✓ waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll 12ms
     ✓ waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED 23ms
     ✓ resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings 0ms
     ✓ waitForRoom never passes NaN or Infinity to sleep on a non-finite budget 23ms
   ✓ runTestFile (2)
     ✓ runTestFile honours an explicit budgetS and returns waitedS 14ms
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1404ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > caseLabel > caseLabel names the suite of a node test and leaves a test outside a suite alone
AssertionError: expected '/repo/a.test.mjs > deep' to be '/repo/a.test.mjs > other suite > deep' // Object.is equality

Expected: "/repo/a.test.mjs > other suite > deep"
Received: "/repo/a.test.mjs > deep"

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:72:61
     70|     const file = "/repo/a.test.mjs";
     71|
     72|     expect(label(`classname="other suite" file="${file}"`)).toBe(`${fi…
       |                                                             ^
     73|     // `node --test` joins nested suites with a dot.
     74|     expect(label(`classname="outer.inner" file="${file}"`)).toBe(`${fi…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 32 passed (33)
   Start at  12:50:05
   Duration  3.04s (tests 95%, import 2%, setup 2%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nusRPs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (218 tests | 2 failed) 233367ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 343ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1615ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 460ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 558ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 280ms
     ✓ writes no limits for a workflow with no ask point 280ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 262ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 383ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 536ms
       ✓ a new run in the same chat gets its own session row 336ms
       ✓ names the host with no session field when the host sets no chat-id variable 333ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 486ms
       ✓ workflows start writes a session row with platform unknown when no host is found 493ms
       ✓ a run resumed in another host gets a second session row naming that host 909ms
     ✓ opens the next run after a finished one, and after another workflow's run 437ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 349ms
     ✓ design / plan / build / debug book in the current worktree 637ms
     ✓ refuses when the lock is live, writing no row 271ms
     ✓ --lock-held checks the lock is ours 356ms
     ✓ rejects an unknown workflow 143ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 292ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 640ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 329ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 340ms
     ✓ an OPEN decision of an earlier run never resurfaces 289ms
     ✓ an OPEN decision mid-build prints its header fields 219ms
     ✓ openDecision carries the Gate header 215ms
     ✓ openDecision carries the Source changed header 227ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 253ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 499ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 224ms
     ✓ openDecision gate is null without the header 245ms
     ✓ openDecision gate ignores a Gate line below the header 281ms
     ✓ reads Test attempt from a tests pause 263ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 551ms
     ✓ handover --post without --question leaves bkit:question unset 318ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 433ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 314ms
     ✓ fail --post drops bkit:question when adding bkit:failed 331ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1339ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 456ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 686ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 2772ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 1337ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 209ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 369ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 847ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 1856ms
     ✓ waiting locates the feature build from main for ship and debug 751ms
     ✓ waiting exits 0 for a completed or failed run 255ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 147ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 458ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 482ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 803ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 185ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 170ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 214ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 141ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 299ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 226ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 379ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 595ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 164ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 287ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 129ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 436ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 299ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 174ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 417ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 422ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 533ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 517ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 688ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 693ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 466ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 225ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 170ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1173ms
     ✓ --flush with nothing to record commits and pushes nothing 536ms
     ✓ --flush carries the named worktree's logs into the dev commit 992ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1175ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1872ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2066ms
     ✓ closePr titles the PR by the record it carries 1492ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12794ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2755ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2604ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1954ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1391ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1518ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1428ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1214ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2901ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13069ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1862ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1868ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2610ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1510ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1538ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1715ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2251ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1729ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1377ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1441ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1308ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2231ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2350ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2416ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1641ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1427ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2271ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1272ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1066ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 335ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 256ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 594ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 390ms
       ✓ --ref, no push → route stop, no message 228ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 552ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1324ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1629ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1373ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1391ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1278ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1276ms
     ✓ --push on dev never carries a row whose references name another feature 1189ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1253ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4944ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 3234ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1866ms
     ✓ rejects --push with --flush, and --flush outside ship 421ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 9100ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 353ms
     ✓ exits 12 when there is no versioned draft 331ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 294ms
     ✓ stamps the anchor from the runtime-resolved base commit 333ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 506ms
     ✓ promote copies the plan only 538ms
     ✓ rejects a workflow other than design or plan 323ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 609ms
     ✓ names the branch, not the remote-tracking ref, in each URL 632ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1420ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 741ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 666ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 465ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1846ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 508ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1098ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 625ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 635ms
     ✓ a second run's record does not let this FID's close commit 814ms
     ✓ record is present after workflows close and before the push 1633ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2920ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3046ms
       ✓ a run closed by workflow-failed keeps no parked copy 3104ms
       ✓ a run closed by workflow-done keeps no parked copy 4026ms
       ✓ a FAILED run gets no row 3479ms
       ✓ a DONE run gets no row 3090ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2716ms
   ❯ bkit workflows input (16)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 349ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 341ms
     ✓ a run with no issue holds the prompt alone 322ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 881ms
     ✓ --plan is appended when the file exists and skipped when it does not 456ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 784ms
     ✓ workflows input keeps the text a conversion read 9375ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 998ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 1017ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 751ms
     × a deleted comment that quotes the plan heading does not come back as the plan section 854ms
     × a plan that quotes its own input heading keeps its whole section 1015ms
     ✓ a missing prompt file exits 13 322ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 438ms
     ✓ a grill file that was never appended is appended once, after a blank line 353ms
     ✓ a workflow with no grill file writes exactly the sections 322ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1479ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1019ms
     ✓ puts each --line after the summary, in flag order 1014ms
     ✓ refuses --final-return without --summary-file 258ms
     ✓ --summary prints the file and keeps a copy in --outbox 1111ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1051ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 212ms
     ✓ a missing summary file exits 13 before anything is written 266ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 378ms
     ✓ a folder outside the outbox sessions folder is kept 376ms
     ✓ without --session-dir prints no sessionRemoved 284ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 89ms
     ✓ lists ship-failure rows from a run started before their removal 34ms
     ✓ counts an assumed item in an engine file once 71ms
     ✓ summary is FAIL when a plan task is not done 37ms
     ✓ summary is CONCERNS when a deferral was written 31ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 29ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 35ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 34ms
     ✓ summary recommends /bkit-debug on FAIL 67ms
     ✓ summary reports the last attempt 36ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 25ms
     ✓ a design summary carries the organised design's open questions 27ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 30ms
     ✓ ship rolls up choice rows written after a resumed ship run started 33ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 48ms
     ✓ refuses a status file with no run of the workflow, and a missing one 7ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 40ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 604ms
     ✓ a resumed start with another session keeps the run's first link 820ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 737ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 2410ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 1505ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 2171ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 947ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2833ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 670ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 390ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 692ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 532ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 630ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 880ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 308ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > a deleted comment that quotes the plan heading does not come back as the plan section
AssertionError: expected '## Session Prompt — this run\'s, newe…' not to contain 'Comment criterion.'

- Expected
+ Received

- Comment criterion.
+ ## Session Prompt — this run's, newer than everything below
+
+ /bkit-design #12
+
+ please
+
+ ## Issue description — oldest
+
+ The ask.
+
+ ## Issue comment — posted 2026-10-01T00:00:00.000Z
+
+ Another note.
+
+ ## Plan — docs/plans/202607/12-export-csv-plan.md — last committed 2026-09-30T00:00:00.000Z
+
+ ## Success Criteria
+
+ - Comment criterion.
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5273:24
    5271|     expect(r.json).toMatchObject({ converted: true });
    5272|     expect(r.text).toContain("Another note.");
    5273|     expect(r.text).not.toContain("Comment criterion.");
       |                        ^
    5274|     expect(r.text).not.toContain("## Plan — ");
    5275|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > a plan that quotes its own input heading keeps its whole section
AssertionError: expected '## Session Prompt — this run\'s, newe…' to contain '# Plan\n\n## Success Criteria\n\n- Ex…'

- Expected
+ Received

- # Plan
-
- ## Success Criteria
-
- - Exports keep their header row.
-
- \## Plan — docs/plans/202607/12-export-csv-plan.md — last committed 2026-09-30T00:00:00.000Z
+ ## Session Prompt — this run's, newer than everything below
+
+ /bkit-design #12
+
+ please
+
+ ## Issue description — oldest
+
+ The ask.
+
+ ## Issue comment — posted 2026-10-01T00:00:00.000Z
+
+ earlier
+
+ ## Issue comment — posted 2026-10-02T00:00:00.000Z
+
+ later
+
+ ## Plan — docs/plans/202607/12-export-csv-plan.md — last committed 2026-09-30T00:00:00.000Z

  - Below the quote.
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5286:20
    5284|     expect(r.json).toMatchObject({ converted: true });
    5285|     // The quoted line is marked once, however often the input is rebu…
    5286|     expect(r.text).toContain(`${above}\n\n\\${quoted}\n\n- Below the q…
       |                    ^
    5287|   });
    5288|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 216 passed (218)
   Start at  12:50:11
   Duration  234.35s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-reEl5k/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
