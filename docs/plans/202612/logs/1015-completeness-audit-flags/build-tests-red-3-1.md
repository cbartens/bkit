Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1015-completeness-audit-flags-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when the run restarted after a fix step" | red | failure: expected [] to deeply equal [ { step: 'build-plan-verify', …(1) } ] |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a holistic gate rerun when the run restarted after a fix step" | red | failure: expected [] to deeply equal [ { …(2) } ] |
| 9 | `.bkit/core/engine/commands/lib.test.ts` "selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between" | red | failure: expected undefined to deeply equal { workflow: 'build', …(2) } |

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

 ❯ .bkit/core/engine/checks/status-holes.test.ts (104 tests | 2 failed) 1322ms
   ✓ source derivation (9)
     ✓ derives the expected step universe for every workflow 143ms
     ✓ puts the design grill record call on a branch arm 9ms
     ✓ reports table drift without failing 1ms
     ✓ records every BKIT literal in a step as a required call 1ms
     ✓ derives a required call from each {BKIT} literal of every live step section 64ms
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
     ✓ Path A: no holes against real bkit-ship.md 11ms
     ✓ Path A with engine-action rows interleaved: same report 20ms
     ✓ Path B: no holes against real bkit-ship.md 9ms
     ✓ MERGED-on-entry: no holes against real bkit-ship.md 9ms
     ✓ a pre-change run's ship-failure rows are unexpected against the current ship workflow 10ms
     ✓ holey fixture: ship-regression-guard missing surfaces in advisory report 9ms
     ✓ invented name (ship-resume-human-override) surfaces as unexpected 10ms
     ✓ aborted run with pre-abort hole detected 10ms
     ✓ empty status.jsonl → IN_PROGRESS, no holes, no crash 9ms
     ✓ unparseable lines skipped without crash 10ms
   ✓ formatAdvisoryReport (2)
     ✓ includes ADVISORY prefix + fail-open note 9ms
     ✓ includes path classification in output 10ms
   ✓ CLI main() — advisory exit 0 (4)
     ✓ exits 0 with advisory output on a known-holey fixture (no throw) 10ms
     ✓ finds bkit-ship.md from the built dist/ layout, not only from source 62ms
     ✓ main() with no args writes skip message and returns (exit 0) 0ms
     ✓ main() with missing file writes skip message and returns (exit 0) 0ms
   ✓ step conditionality (2)
     ✓ classifies a step conditional only under the column-0 marker rule 58ms
     ✓ does not report a conditional step as a step hole 1ms
   ✓ resume re-run of a red group gate (1)
     ✓ reports no hole for a build-decision row followed by a second build-group-gate row under the same verify attempt 1ms
   ✓ CLI sweep summary (2)
     ✓ prints a sweep summary line and exits 0 51ms
     ✓ checks each run of one workflow in a file on its own 80ms
   ✓ check — hole classes (29)
     ✓ audits evidence-first debug rounds without requiring a local discovery run 3ms
     ✓ a counted CI round with its step-done row raises no CI evidence hole 1ms
     ✓ ignores stale CI context-fetch requirements after local replacement 0ms
     ✓ ignores stale CI context-fetch requirements after new generation 0ms
     ✓ ignores stale CI context-fetch requirements after changed identity 0ms
     ✓ ignores stale CI context-fetch requirements after invalid selection 0ms
     ✓ a tracker-none run that journals every rendered call is CLEAN 70ms
     ✓ names an evidence hole with its missing calls 1ms
     ✓ a run whose journal starts mid-run reports no evidence hole for steps finished before its first engine-call row 1ms
     ✓ a run whose journal saw only ambient calls reports no evidence hole for steps whose finish call was not journaled 1ms
     ✓ a visit whose row writer sits below workflows close is judged steps-only when the journal saw none of its calls 1ms
     ✓ reports a missing required step as a step hole 1ms
     ✓ reports unexercised calls without marking the run holey 1ms
     ✓ charges calls below a step's finish line to that step 140ms
     ✓ calls outside the journal window are matched but never required 1ms
     ✓ never requires the workflows start call, which a fresh run cannot journal 115ms
     ✓ reports an untaken route arm as unexercised 66ms
     ✓ credits a repeated route-arm call to the step that names it next 1ms
     ✓ credits a post route-arm call before a next step's required call only when a second call follows for the next step 1ms
     ✓ never reports the rows build writes outside its numbered steps as unexpected 71ms
     ✓ holistic Step 9 replay accounts for both remediation branches 42ms
     ✓ gives each group-loop repeat its own gaps 1ms
     ✓ charges a row two steps write to the step whose visit it sits in 1ms
     ✓ treats a call written after an inline If arrow in the same sentence as a route arm 0ms
     ✓ treats a numbered If sub-step as a route arm 0ms
     ✓ treats a named block an If line picks as a route arm 1ms
     ✓ charges a call below a step's first finish line to that step when its optional finish is skipped 1ms
     ✓ matches a call the Contract allows at any point 109ms
     ✓ matches workflow-level calls outside any step 1ms
   ✓ check — verdict metadata (7)
     ✓ gives a pre-journal run a steps-only verdict 1ms
     ✓ names a call no contract step owns 0ms
     ✓ excludes its own journaled call 0ms
     ✓ takes the last completeness row and recomputes when rows follow it 0ms
     ✓ reports a hole in a long-closed run with no baseline 0ms
     ✓ recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary 22ms
     ✓ handles nested If blocks in real bkit-build.md Step 15 without false holes on build-decision pause 24ms
   ❯ check — Step 8 and Step 10 attribution (19)
     ✓ reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls 1ms
     ✓ flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command 0ms
     ✓ flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit 0ms
     ✓ accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start 1ms
     ✓ still reports a status route skipped by a repeat Step 7 visit of a group whose verify round ran it 1ms
     ✓ reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing 1ms
     ✓ accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing 1ms
     ✓ still demands the verify calls on a gate-only visit with no build-decision before it 1ms
     ✓ reports no nameless call on a Step 9 repair round and still flags a skipped counters progress 0ms
     ✓ reports the verify calls of a group gate rerun when a fix step ran after the pause 1ms
     ✓ reports the verify calls of a group gate rerun when a fix step ran after a restart 2ms
     ✓ reports the verify calls of a group gate rerun when a code step ran after the pause 1ms
     ✓ reports the verify calls of a holistic gate rerun when a fix step ran after the pause 1ms
     ✓ reports no hole on a gate rerun when the fix step ran before the pause 1ms
     ✓ reports no hole on a gate rerun when only a takeover test was recorded after the pause 0ms
     × reports the verify calls of a group gate rerun when the run restarted after a fix step 12ms
     × reports the verify calls of a holistic gate rerun when the run restarted after a fix step 2ms
     ✓ reports no hole on a gate rerun when a pause follows the fix step and the restart 1ms
     ✓ reports no hole on a gate rerun when the run restarts after the pause that followed the fix step 1ms
   ✓ historical status logs (1)
     ✓ historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports the verify calls of a group gate rerun when the run restarted after a fix step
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

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2560:25
    2558|       ...gateRerun(1),
    2559|     ];
    2560|     expect(holes(rows)).toEqual([owedVerify]);
       |                         ^
    2561|     expect(check(rows, build).verdict).toBe("HOLEY");
    2562|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports the verify calls of a holistic gate rerun when the run restarted after a fix step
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

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2571:25
    2569|       ...holisticRerun(),
    2570|     ];
    2571|     expect(holes(rows)).toEqual([
       |                         ^
    2572|       {
    2573|         step: "build-plan-verify-holistic",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 102 passed (104)
   Start at  01:27:56
   Duration  1.80s (tests 79%, import 12%, transform 8%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-jPW15B/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/lib.test.ts

```

## Runner output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/lib.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/lib.test.ts (94 tests | 1 failed) 3623ms
   ✓ parseFlags (20)
     ✓ accepts --flag=value and --flag value, camelCases kebab names 2ms
     ✓ collects repeatable flags and sets booleans 1ms
     ✓ ["--fid=1","--nope=x"] is a usage error 1ms
     ✓ ["--verify-attempt=1"] is a usage error 0ms
     ✓ ["--fid=1","--fid=2"] is a usage error 0ms
     ✓ ["--fid"] is a usage error 0ms
     ✓ ["--fid","--dry-run"] is a usage error 0ms
     ✓ ["--fid=1","--dry-run=yes"] is a usage error 0ms
     ✓ ["467"] is a usage error 0ms
     ✓ ["--fid="] is a usage error 0ms
     ✓ ["--fid",""] is a usage error 0ms
     ✓ rejects an empty entry of a required repeatable flag 0ms
     ✓ keeps an empty value for an optional string flag 0ms
     ✓ fills a positional flag from one bare argument, and only once 0ms
     ✓ fills keys in argv order 0ms
     ✓ refuses a literal workflow placeholder in ["--fid={FID}"] (exit 2) 0ms
     ✓ refuses a literal workflow placeholder in ["--fid=1","--artifact=docs/plans/{YYYYMM}/x.md"] (exit 2) 0ms
     ✓ refuses a literal workflow placeholder in ["--fid","{LOCK_TOKEN}"] (exit 2) 0ms
     ✓ refuses a placeholder in a positional argument 0ms
     ✓ lets through braces that are not an upper-case placeholder 0ms
   ✓ runCommand (18)
     ✓ returns null for anything that is not a registered noun 0ms
     ✓ runs a verb: text on stdout, tagged log on stderr 1ms
     ✓ prints one JSON object with --json 0ms
     ✓ leaves a verb's textOmit keys out of text and keeps them in --json 1ms
     ✓ passes the verb's own exit code through 0ms
     ✓ maps a usage error to exit 2 with a tagged message 0ms
     ✓ maps a CommandError to its code 0ms
     ✓ passes the command's exit code through when the journal write throws 0ms
     ✓ logs one [bkit-telemetry] line when the journal throws, however many writes fail 0ms
     ✓ hands the journal the failure only for an undeclared exit 1ms
     ✓ refuses a second JSON object 0ms
     ✓ prints noun help: exit 0 for --help, exit 2 for no verb 0ms
     ✓ rejects an unknown verb 0ms
     ✓ prints verb help without running the verb 0ms
     ✓ leaves a classic verb alone unless the second word is one of the command's verbs 0ms
     ✓ still answers `--help` for a noun that is also a classic verb 0ms
     ✓ takes the global --json flag on any verb, sets ctx.json and prints JSON 1ms
     ✓ refuses --json with a value 0ms
   ✓ --json on every registered command (3)
     ✓ no verb declares its own --json flag 1ms
     ✓ every verb's flag parsing accepts --json 10ms
     ✓ every verb's text output reads back as its --json output, less its textOmit keys 23ms
   ✓ help (3)
     ✓ noun help lists every verb and the shared exit codes 1ms
     ✓ verb help lists flags with required / repeatable, output keys, and own exit codes 1ms
     ✓ verb help marks the keys text output leaves out 0ms
   ✓ ghUnavailable (2)
     ✓ hands off when gh is missing, not logged in, or answered HTTP 403 0ms
     ✓ keeps every other failure, and any success, with gh 0ms
   ✓ utcMonth (1)
     ✓ uses UTC, not local time, at a month boundary 0ms
   ✓ SKIP_CI_TOKEN (9)
     ✓ matches [skip ci] 0ms
     ✓ matches [ci skip] 0ms
     ✓ matches [no ci] 0ms
     ✓ matches [skip actions] 0ms
     ✓ matches [actions skip] 0ms
     ✓ matches [SKIP CI] 0ms
     ✓ does not match skip ci 0ms
     ✓ does not match [skip-ci] 0ms
     ✓ does not match [force full] 0ms
   ✓ repo facts on a real repository (6)
     ✓ repoRoot resolves the main checkout from inside a linked worktree 32ms
     ✓ repoRoot outside a repository is a usage error 4ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 62ms
     ✓ a host-made linked worktree holds the run 71ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 33ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 62ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1298ms
     ✓ runGit keeps output past Node's 1MB default 29ms
     ✓ runGit names ENOBUFS when output passes the limit 495ms
     ✓ runGit names a spawn error instead of failing silently 4ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 591ms
     ✓ runTool still reports a missing binary as not found 4ms
   ❯ resolveActiveRun (11)
     ✓ resolveActiveRun falls back to the cwd scan when --file names a non-status file 50ms
     ✓ still takes a status.jsonl --file as the run itself 9ms
     ✓ never files a --fid call under another feature's in-progress run 34ms
     ✓ finds a --fid run that started in an earlier month through the scan 34ms
     ✓ selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features 39ms
     ✓ returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS 47ms
     ✓ returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log 31ms
     ✓ selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match 59ms
     ✓ selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs 88ms
     × selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between 86ms
     ✓ journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist 42ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 80ms
     ✓ writes the engine-call row for an invocation-bound command 34ms
   ✓ bounded correction eligibility (2)
     ✓ prints declared correction metadata in ordinary output without changing refusal controls 2ms
     ✓ exposes no-write correction eligibility only for declared pre-effect validation 1ms
   ✓ tests-lock status file (5)
     ✓ a lock wait is read from the status file and a reworded script sentence changes nothing 1ms
     ✓ a run stopped at the hold limit reads as could-not-run, never as a gate failure 0ms
     ✓ a status file for another lock or an empty one reads as a gate result 1ms
     ✓ readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate 1ms
     ✓ tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit 0ms
   ✓ writeInvocation folder mode (2)
     ✓ writeInvocation creates invocation-context owner-only 16ms
     ✓ writeInvocation narrows an existing invocation-context to 0700 15ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 41ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 61ms
   ✓ managedRunFor (2)
     ✓ managedRunFor matches a marker line naming the FID or its issue number 62ms
     ✓ managedRunFor finds the marker from a linked worktree 45ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > resolveActiveRun > selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between
AssertionError: expected undefined to deeply equal { workflow: 'build', …(2) }

- Expected:
{
  "bookRoot": "/tmp/bkit-active-run-oC6JW1",
  "file": "/tmp/bkit-active-run-oC6JW1/docs/plans/202610/logs/901-x/status.jsonl",
  "workflow": "build",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/lib.test.ts:1013:45
    1011|     sh(root, "add", "-A");
    1012|     sh(root, "commit", "-q", "-m", "own run");
    1013|     expect(resolveActiveRun({ cwd: root })).toEqual({
       |                                             ^
    1014|       workflow: "build",
    1015|       file: own,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 93 passed (94)
   Start at  01:28:00
   Duration  4.08s (tests 91%, import 4%, transform 4%)

JUNIT report written to /tmp/bkit-test-report-2QdeYZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
