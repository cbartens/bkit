Enforced: true
Red: 16
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1015-completeness-audit-flags-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features" | red | failure: expected undefined to deeply equal { workflow: 'build', …(2) } |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS" | red | failure: expected { workflow: 'build', …(2) } to be undefined |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log" | red | failure: expected { workflow: 'build', …(2) } to be undefined |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match" | red | failure: expected undefined to deeply equal { workflow: 'build', …(2) } |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs" | red | failure: expected undefined to deeply equal { workflow: 'build', …(2) } |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist" | red | failure: expected [] to deeply equal [ ObjectContaining{…} ] |
| 2 | `.bkit/core/engine/checks/status-holes.test.ts` "historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS" | red | failure: expected { …(3) } to deeply equal { …(3) } |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls" | red | failure: expected [ { step: 'build-group-gate', …(1) } ] to deeply equal [] |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command" | red | failure: expected [ { step: 'build-group-gate', …(1) } ] to deeply equal [ { step: 'build-group-gate', …(1) } ] |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit" | red | failure: expected [ { step: 'build-plan-verify', …(1) } ] to have a length of 2 but got 1 |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start" | red | failure: expected [ { step: 'build-plan-verify', …(1) } ] to deeply equal [] |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing" | red | failure: expected [ { …(2) } ] to deeply equal [] |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing" | red | failure: expected [ { …(2) }, { …(2) } ] to deeply equal [] |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "still demands the verify calls on a gate-only visit with no build-decision before it" | red | failure: expected [ { …(2) }, { …(2) } ] to deeply equal [] |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "reports no nameless call on a Step 9 repair round and still flags a skipped counters progress" | red | failure: expected [ { …(2) } ] to deeply equal [] |
| 3 | `.bkit/core/engine/commands/workflow/completeness.test.ts` "emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey" | red | failure: expected [ …(2) ] to deeply equal [] |

## Gaps

None.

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

 ❯ .bkit/core/engine/commands/lib.test.ts (93 tests | 6 failed) 3713ms
   ✓ parseFlags (20)
     ✓ accepts --flag=value and --flag value, camelCases kebab names 3ms
     ✓ collects repeatable flags and sets booleans 1ms
     ✓ ["--fid=1","--nope=x"] is a usage error 1ms
     ✓ ["--verify-attempt=1"] is a usage error 0ms
     ✓ ["--fid=1","--fid=2"] is a usage error 0ms
     ✓ ["--fid"] is a usage error 0ms
     ✓ ["--fid","--dry-run"] is a usage error 0ms
     ✓ ["--fid=1","--dry-run=yes"] is a usage error 0ms
     ✓ ["467"] is a usage error 0ms
     ✓ ["--fid="] is a usage error 1ms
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
     ✓ hands the journal the failure only for an undeclared exit 2ms
     ✓ refuses a second JSON object 0ms
     ✓ prints noun help: exit 0 for --help, exit 2 for no verb 1ms
     ✓ rejects an unknown verb 0ms
     ✓ prints verb help without running the verb 0ms
     ✓ leaves a classic verb alone unless the second word is one of the command's verbs 0ms
     ✓ still answers `--help` for a noun that is also a classic verb 0ms
     ✓ takes the global --json flag on any verb, sets ctx.json and prints JSON 1ms
     ✓ refuses --json with a value 0ms
   ✓ --json on every registered command (3)
     ✓ no verb declares its own --json flag 1ms
     ✓ every verb's flag parsing accepts --json 8ms
     ✓ every verb's text output reads back as its --json output, less its textOmit keys 20ms
   ✓ help (3)
     ✓ noun help lists every verb and the shared exit codes 0ms
     ✓ verb help lists flags with required / repeatable, output keys, and own exit codes 0ms
     ✓ verb help marks the keys text output leaves out 1ms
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
     ✓ repoRoot resolves the main checkout from inside a linked worktree 33ms
     ✓ repoRoot outside a repository is a usage error 4ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 65ms
     ✓ a host-made linked worktree holds the run 73ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 40ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 82ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1300ms
     ✓ runGit keeps output past Node's 1MB default 31ms
     ✓ runGit names ENOBUFS when output passes the limit 774ms
     ✓ runGit names a spawn error instead of failing silently 5ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 562ms
     ✓ runTool still reports a missing binary as not found 5ms
   ❯ resolveActiveRun (10)
     ✓ resolveActiveRun falls back to the cwd scan when --file names a non-status file 13ms
     ✓ still takes a status.jsonl --file as the run itself 7ms
     ✓ never files a --fid call under another feature's in-progress run 33ms
     ✓ finds a --fid run that started in an earlier month through the scan 37ms
     × selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features 51ms
     × returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS 31ms
     × returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log 28ms
     × selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match 35ms
     × selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs 44ms
     × journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist 33ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 100ms
     ✓ writes the engine-call row for an invocation-bound command 38ms
   ✓ bounded correction eligibility (2)
     ✓ prints declared correction metadata in ordinary output without changing refusal controls 2ms
     ✓ exposes no-write correction eligibility only for declared pre-effect validation 2ms
   ✓ tests-lock status file (5)
     ✓ a lock wait is read from the status file and a reworded script sentence changes nothing 1ms
     ✓ a run stopped at the hold limit reads as could-not-run, never as a gate failure 0ms
     ✓ a status file for another lock or an empty one reads as a gate result 1ms
     ✓ readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate 1ms
     ✓ tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit 0ms
   ✓ writeInvocation folder mode (2)
     ✓ writeInvocation creates invocation-context owner-only 15ms
     ✓ writeInvocation narrows an existing invocation-context to 0700 17ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 45ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 52ms
   ✓ managedRunFor (2)
     ✓ managedRunFor matches a marker line naming the FID or its issue number 56ms
     ✓ managedRunFor finds the marker from a linked worktree 41ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > resolveActiveRun > selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features
AssertionError: expected undefined to deeply equal { workflow: 'build', …(2) }

- Expected:
{
  "bookRoot": "/tmp/bkit-active-run-x3H0Wy",
  "file": "/tmp/bkit-active-run-x3H0Wy/docs/plans/202610/logs/901-x/status.jsonl",
  "workflow": "build",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/lib.test.ts:938:45
    936|     const root = repoWithRuns("901-x", "902-y", "903-z", "904-w");
    937|     sh(root, "checkout", "-q", "-b", "feat/901-x");
    938|     expect(resolveActiveRun({ cwd: root })).toEqual({
       |                                             ^
    939|       workflow: "build",
    940|       file: path.join(root, logRel("901-x")),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > resolveActiveRun > returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS
AssertionError: expected { workflow: 'build', …(2) } to be undefined

- Expected:
undefined

+ Received:
{
  "bookRoot": "/tmp/bkit-active-run-XXT04V",
  "file": "/tmp/bkit-active-run-XXT04V/docs/plans/202610/logs/902-y/status.jsonl",
  "workflow": "build",
}

 ❯ .bkit/core/engine/commands/lib.test.ts:950:45
    948|     seedRun(root, "901-x", true);
    949|     seedRun(root, "902-y");
    950|     expect(resolveActiveRun({ cwd: root })).toBeUndefined();
       |                                             ^
    951|     // The same holds when the branch's feature has no log at all.
    952|     sh(root, "checkout", "-q", "-b", "feat/999-none");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > resolveActiveRun > returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log
AssertionError: expected { workflow: 'build', …(2) } to be undefined

- Expected:
undefined

+ Received:
{
  "bookRoot": "/tmp/bkit-active-run-ZMpwTo",
  "file": "/tmp/bkit-active-run-ZMpwTo/docs/plans/202610/logs/902-y/status.jsonl",
  "workflow": "build",
}

 ❯ .bkit/core/engine/commands/lib.test.ts:961:45
    959|     seedRun(root, "1-x/nested");
    960|     seedRun(root, "902-y");
    961|     expect(resolveActiveRun({ cwd: root })).toBeUndefined();
       |                                             ^
    962|   });
    963|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > resolveActiveRun > selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match
AssertionError: expected undefined to deeply equal { workflow: 'build', …(2) }

- Expected:
{
  "bookRoot": "/tmp/bkit-active-run-kAYPx7/.worktrees/adopted",
  "file": "/tmp/bkit-active-run-kAYPx7/.worktrees/adopted/docs/plans/202610/logs/901-x/status.jsonl",
  "workflow": "build",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/lib.test.ts:977:47
    975|     lock("901-x", 60);
    976|     lock("902-y", 7200);
    977|     expect(resolveActiveRun({ cwd: linked })).toEqual({
       |                                               ^
    978|       workflow: "build",
    979|       file: path.join(linked, logRel("901-x")),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > resolveActiveRun > selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs
AssertionError: expected undefined to deeply equal { workflow: 'build', …(2) }

- Expected:
{
  "bookRoot": "/tmp/bkit-active-run-ilPf55",
  "file": "/tmp/bkit-active-run-ilPf55/docs/plans/202610/logs/901-x/status.jsonl",
  "workflow": "build",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/lib.test.ts:992:45
    990|     sh(root, "add", "-A");
    991|     sh(root, "commit", "-q", "-m", "own run");
    992|     expect(resolveActiveRun({ cwd: root })).toEqual({
       |                                             ^
    993|       workflow: "build",
    994|       file: own,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > resolveActiveRun > journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist
AssertionError: expected [] to deeply equal [ ObjectContaining{…} ]

- Expected
+ Received

- [
-   ObjectContaining {
-     "noun": "probe",
-     "verb": "ping",
-     "workflow": "build",
-   },
- ]
+ []

 ❯ .bkit/core/engine/commands/lib.test.ts:1038:69
    1036|       vi.unstubAllEnvs();
    1037|     }
    1038|     expect(rowsOf("901-x").filter((r) => r.type === "engine-call")).to…
       |                                                                     ^
    1039|       expect.objectContaining({ workflow: "build", noun: "probe", verb…
    1040|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 87 passed (93)
   Start at  23:09:47
   Duration  4.34s (tests 88%, transform 7%, import 5%)

JUNIT report written to /tmp/bkit-test-report-pwfwa5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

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

 ❯ .bkit/core/engine/checks/status-holes.test.ts (93 tests | 9 failed) 1358ms
   ✓ source derivation (9)
     ✓ derives the expected step universe for every workflow 151ms
     ✓ puts the design grill record call on a branch arm 8ms
     ✓ reports table drift without failing 1ms
     ✓ records every BKIT literal in a step as a required call 1ms
     ✓ derives a required call from each {BKIT} literal of every live step section 60ms
     ✓ parses a synthetic md with headings + literals 0ms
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
     ✓ Path A with engine-action rows interleaved: same report 19ms
     ✓ Path B: no holes against real bkit-ship.md 10ms
     ✓ MERGED-on-entry: no holes against real bkit-ship.md 10ms
     ✓ a pre-change run's ship-failure rows are unexpected against the current ship workflow 13ms
     ✓ holey fixture: ship-regression-guard missing surfaces in advisory report 13ms
     ✓ invented name (ship-resume-human-override) surfaces as unexpected 14ms
     ✓ aborted run with pre-abort hole detected 13ms
     ✓ empty status.jsonl → IN_PROGRESS, no holes, no crash 14ms
     ✓ unparseable lines skipped without crash 14ms
   ✓ formatAdvisoryReport (2)
     ✓ includes ADVISORY prefix + fail-open note 13ms
     ✓ includes path classification in output 14ms
   ✓ CLI main() — advisory exit 0 (4)
     ✓ exits 0 with advisory output on a known-holey fixture (no throw) 14ms
     ✓ finds bkit-ship.md from the built dist/ layout, not only from source 69ms
     ✓ main() with no args writes skip message and returns (exit 0) 0ms
     ✓ main() with missing file writes skip message and returns (exit 0) 0ms
   ✓ step conditionality (2)
     ✓ classifies a step conditional only under the column-0 marker rule 73ms
     ✓ does not report a conditional step as a step hole 1ms
   ✓ resume re-run of a red group gate (1)
     ✓ reports no hole for a build-decision row followed by a second build-group-gate row under the same verify attempt 1ms
   ✓ CLI sweep summary (2)
     ✓ prints a sweep summary line and exits 0 49ms
     ✓ checks each run of one workflow in a file on its own 64ms
   ✓ check — hole classes (29)
     ✓ audits evidence-first debug rounds without requiring a local discovery run 3ms
     ✓ a counted CI round with its step-done row raises no CI evidence hole 1ms
     ✓ ignores stale CI context-fetch requirements after local replacement 0ms
     ✓ ignores stale CI context-fetch requirements after new generation 0ms
     ✓ ignores stale CI context-fetch requirements after changed identity 0ms
     ✓ ignores stale CI context-fetch requirements after invalid selection 0ms
     ✓ a tracker-none run that journals every rendered call is CLEAN 68ms
     ✓ names an evidence hole with its missing calls 2ms
     ✓ a run whose journal starts mid-run reports no evidence hole for steps finished before its first engine-call row 1ms
     ✓ a run whose journal saw only ambient calls reports no evidence hole for steps whose finish call was not journaled 1ms
     ✓ a visit whose row writer sits below workflows close is judged steps-only when the journal saw none of its calls 1ms
     ✓ reports a missing required step as a step hole 1ms
     ✓ reports unexercised calls without marking the run holey 1ms
     ✓ charges calls below a step's finish line to that step 137ms
     ✓ calls outside the journal window are matched but never required 1ms
     ✓ never requires the workflows start call, which a fresh run cannot journal 118ms
     ✓ reports an untaken route arm as unexercised 63ms
     ✓ credits a repeated route-arm call to the step that names it next 1ms
     ✓ credits a post route-arm call before a next step's required call only when a second call follows for the next step 1ms
     ✓ never reports the rows build writes outside its numbered steps as unexpected 63ms
     ✓ holistic Step 9 replay accounts for both remediation branches 45ms
     ✓ gives each group-loop repeat its own gaps 1ms
     ✓ charges a row two steps write to the step whose visit it sits in 1ms
     ✓ treats a call written after an inline If arrow in the same sentence as a route arm 1ms
     ✓ treats a numbered If sub-step as a route arm 1ms
     ✓ treats a named block an If line picks as a route arm 1ms
     ✓ charges a call below a step's first finish line to that step when its optional finish is skipped 1ms
     ✓ matches a call the Contract allows at any point 117ms
     ✓ matches workflow-level calls outside any step 1ms
   ✓ check — verdict metadata (7)
     ✓ gives a pre-journal run a steps-only verdict 1ms
     ✓ names a call no contract step owns 0ms
     ✓ excludes its own journaled call 0ms
     ✓ takes the last completeness row and recomputes when rows follow it 1ms
     ✓ reports a hole in a long-closed run with no baseline 0ms
     ✓ recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary 22ms
     ✓ handles nested If blocks in real bkit-build.md Step 15 without false holes on build-decision pause 20ms
   ❯ check — Step 8 and Step 10 attribution (8)
     × reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls 11ms
     × flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command 2ms
     × flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit 2ms
     × accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start 1ms
     × reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing 1ms
     × accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing 1ms
     × still demands the verify calls on a gate-only visit with no build-decision before it 2ms
     × reports no nameless call on a Step 9 repair round and still flags a skipped counters progress 1ms
   ❯ historical status logs (1)
     × historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 9 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls
AssertionError: expected [ { step: 'build-group-gate', …(1) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "missing": [
+       "counters derive",
+       "context diff",
+     ],
+     "step": "build-group-gate",
+   },
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2386:25
    2384|   it("reports CLEAN on a standalone build-group-gate visit after build…
    2385|     const rows = [...step8(1), ...pause(), ...gateRerun(1)];
    2386|     expect(holes(rows)).toEqual([]);
       |                         ^
    2387|     expect(check(rows, build).verdict).toBe("CLEAN");
    2388|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/9]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command
AssertionError: expected [ { step: 'build-group-gate', …(1) } ] to deeply equal [ { step: 'build-group-gate', …(1) } ]

- Expected
+ Received

  [
    {
      "missing": [
-       "tests run",
+       "counters derive",
+       "context diff",
      ],
      "step": "build-group-gate",
    },
  ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2392:25
    2390|   it("flags build-group-gate for missing tests run when a standalone b…
    2391|     const rows = [...step8(1), ...pause(), ...gateRerun(1, ["tests run…
    2392|     expect(holes(rows)).toEqual([{ step: "build-group-gate", missing: …
       |                         ^
    2393|     expect(check(rows, build).verdict).toBe("HOLEY");
    2394|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/9]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit
AssertionError: expected [ { step: 'build-plan-verify', …(1) } ] to have a length of 2 but got 1

- Expected
+ Received

- 2
+ 1

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2398:19
    2396|   it("flags build-plan-verify for missing context diff and build-group…
    2397|     const found = holes(step8(1, ["context diff", "tests run"]));
    2398|     expect(found).toHaveLength(2);
       |                   ^
    2399|     expect(found).toEqual(
    2400|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/9]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start
AssertionError: expected [ { step: 'build-plan-verify', …(1) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "missing": [
+       "status route",
+     ],
+     "step": "build-plan-verify",
+   },
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2411:48
    2409|     const repeat = (group: number) => step8(group, ["status route"]);
    2410|     const owed = [{ step: "build-plan-verify", missing: ["status route…
    2411|     expect(holes([...step8(1), ...repeat(1)])).toEqual([]);
       |                                                ^
    2412|     expect(holes([...step8(1), ...repeat(2)])).toEqual(owed);
    2413|     expect(holes([...step8(1), stepRow("build-group-start", 2), ...rep…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/9]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing
AssertionError: expected [ { …(2) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "missing": [
+       " ",
+     ],
+     "step": "build-plan-verify-holistic",
+   },
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2418:29
    2416|
    2417|   it("reports no hole on a complete holistic visit and names only the …
    2418|     expect(holes(step10())).toEqual([]);
       |                             ^
    2419|     expect(holes(step10(["tests run"]))).toEqual([
    2420|       { step: "build-holistic-gate", missing: ["tests run"] },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/9]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing
AssertionError: expected [ { …(2) }, { …(2) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "missing": [
+       " ",
+     ],
+     "step": "build-plan-verify-holistic",
+   },
+   {
+     "missing": [
+       "counters derive",
+       "context diff",
+     ],
+     "step": "build-holistic-gate",
+   },
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2427:28
    2425|   it("accepts a standalone build-holistic-gate visit after build-decis…
    2426|     const after = (skipped: string[] = []) => [...step10(), ...pause()…
    2427|     expect(holes(after())).toEqual([]);
       |                            ^
    2428|     expect(holes(after(["tests run"]))).toEqual([
    2429|       { step: "build-holistic-gate", missing: ["tests run"] },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/9]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > still demands the verify calls on a gate-only visit with no build-decision before it
AssertionError: expected [ { …(2) }, { …(2) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "missing": [
+       " ",
+     ],
+     "step": "build-plan-verify-holistic",
+   },
+   {
+     "missing": [
+       "counters derive",
+       "context diff",
+     ],
+     "step": "build-holistic-gate",
+   },
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2443:66
    2441|     ).toEqual(verifyCalls);
    2442|     // After a pause, or a restart of the run, the verify calls are no…
    2443|     expect(holes([...step10(), ...pause(), ...holisticRerun()])).toEqu…
       |                                                                  ^
    2444|     expect(holes([...step10(), stepRow("build-start-workflow"), ...hol…
    2445|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/9]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > check — Step 8 and Step 10 attribution > reports no nameless call on a Step 9 repair round and still flags a skipped counters progress
AssertionError: expected [ { …(2) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "missing": [
+       " ",
+     ],
+     "step": "build-plan-gaps-remediate",
+   },
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2453:29
    2451|       ...calls("loops next"),
    2452|     ];
    2453|     expect(holes(repair())).toEqual([]);
       |                             ^
    2454|     expect(holes(repair(["counters progress"]))).toEqual([
    2455|       { step: "build-plan-gaps-remediate", missing: ["counters progres…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > historical status logs > historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS
AssertionError: expected { …(3) } to deeply equal { …(3) }

- Expected
+ Received

  {
-   "803-close-codex-opencode": "FAILED",
-   "887-review-doc-starters": "FAILED",
-   "895-one-question-format": "FAILED",
+   "803-close-codex-opencode": "IN_PROGRESS",
+   "887-review-doc-starters": "IN_PROGRESS",
+   "895-one-question-format": "IN_PROGRESS",
  }

 ❯ .bkit/core/engine/checks/status-holes.test.ts:2482:80
    2480|     };
    2481|     const FIDS = ["803-close-codex-opencode", "887-review-doc-starters…
    2482|     expect(Object.fromEntries(FIDS.map((fid) => [fid, lastBuildStatus(…
       |                                                                                ^
    2483|       Object.fromEntries(FIDS.map((fid) => [fid, "FAILED"])),
    2484|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯


 Test Files  1 failed (1)
      Tests  9 failed | 84 passed (93)
   Start at  23:09:53
   Duration  1.82s (tests 80%, import 11%, transform 8%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-WMyGZ7/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/completeness.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/completeness.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/completeness.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/completeness.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/completeness.test.ts (7 tests | 1 failed) 220ms
   ❯ bkit completeness check (7)
     ✓ always exits 0 on a holey run 48ms
     ✓ infers each run's workflow when --workflow is absent 20ms
     ✓ exits 0 with no verdict when the file or the workflow markdown is unreadable 5ms
     ✓ a file holding two runs of one workflow is checked per run 36ms
     ✓ renders the contract for the tracker of the repo holding the file 39ms
     × emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey 69ms
     ✓ the verdicts output is described as one verdict per checked run 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/completeness.test.ts > bkit completeness check > emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey
AssertionError: expected [ …(2) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "group": 1,
+     "index": 2,
+     "missing": [
+       {
+         "flags": [
+           "file",
+           "workflow",
+           "step",
+           "group",
+           "position",
+         ],
+         "noun": "counters",
+         "verb": "derive",
+       },
+       {
+         "flags": [
+           "reset-log",
+           "base",
+           "artifact",
+           "fid",
+           "step",
+           "attempt",
+         ],
+         "noun": "context",
+         "verb": "diff",
+       },
+     ],
+     "number": 8,
+     "step": "build-group-gate",
+   },
+   {
+     "index": 1,
+     "missing": [
+       {
+         "flags": [],
+         "noun": "",
+         "verb": "",
+       },
+     ],
+     "number": 10,
+     "step": "build-plan-verify-holistic",
+   },
+ ]

 ❯ .bkit/core/engine/commands/workflow/completeness.test.ts:264:50
    262|     const clean = await checkBuildRun(completeBuildRun());
    263|     expect(clean.code).toBe(0);
    264|     expect(clean.json.verdicts[0].evidenceHoles).toEqual([]);
       |                                                  ^
    265|     expect(clean.json.verdicts[0]).toMatchObject({ verdict: "CLEAN", h…
    266|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 6 passed (7)
   Start at  23:09:57
   Duration  539ms (tests 53%, transform 22%, import 19%, setup 5%, worker 1%)

JUNIT report written to /tmp/bkit-test-report-vKsJpg/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
