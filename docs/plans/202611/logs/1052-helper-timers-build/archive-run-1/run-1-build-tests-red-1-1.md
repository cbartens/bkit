Enforced: true
Red: 10
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1052-helper-timers-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "structured queue identifies a live waiter and its process instance" | red | failure: usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…] bash scripts/ci/bkit-machine-lock.sh slots bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>] : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "structured queue distinguishes a held place from an active waiter" | red | failure: usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…] bash scripts/ci/bkit-machine-lock.sh slots bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>] : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "structured queue preserves ambiguity and rejects dead or unverifiable tickets" | red | failure: usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…] bash scripts/ci/bkit-machine-lock.sh slots bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>] : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "structured queue leaves plain queue and slot ordering unchanged" | red | failure: usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…] bash scripts/ci/bkit-machine-lock.sh slots bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>] bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>] : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "helper budget excludes only the same continuously verified waiter" | red | failure: the tests command exports its controlled-clock accounting function: expected undefined to be type of 'function' |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "helper budget charges held places running work and unknown observations" | red | failure: the tests command exports its controlled-clock accounting function: expected undefined to be type of 'function' |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "helper budget does not bridge repeated invocations or reused process identities" | red | failure: the tests command exports its controlled-clock accounting function: expected undefined to be type of 'function' |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "helper budget rejects mismatched snapshots and invalid clock continuity" | red | failure: the tests command exports its controlled-clock accounting function: expected undefined to be type of 'function' |
| 2 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "helper progress observes its exact live waiter and then running work" | red | failure: [bkit-tests] unknown verb "progress" — run `bkit tests --help` : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "helper progress preserves duplicate-name uncertainty and unrelated lock owners" | red | failure: [bkit-tests] unknown verb "progress" — run `bkit tests --help` : expected 2 to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/machine-lock.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/machine-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/audits/templates/machine-lock.integration.test.ts (110 tests | 4 failed) 435603ms
   ✓ machine lock slots, order and wait budgets (17)
     ✓ reports a remaining numbered slot under bash -e after the primary slot is released 799ms
     ✓ with N slots, N runs hold a named lock at once and run N+1 waits naming every holder 1924ms
     ✓ a slots value that is not a whole number >= 1 falls back to 1 and says so 2255ms
     ✓ the tests lock exports BKIT_TEST_WORKERS as cores divided by slots, minus one, never below one 1337ms
     ✓ with slots unset on 10 cores, two runs hold tests at once and a third waits naming both 2331ms
     ✓ with slots unset on 7 cores, a second run waits behind the first 1058ms
     ✓ with slots unset, BKIT_TEST_WORKERS follows the core-count slots 2322ms
     ✓ a set BKIT_TEST_SLOTS overrides the core-count default both ways 2748ms
     ✓ an invalid slots value falls back to the core-count default and names it 2924ms
     ✓ with no working core probe, slots unset gives one slot 1960ms
     ✓ a killed tests-lock holder frees its slot within a second and the waiter starts 603ms
     ✓ taking the tests lock while holding the stack lock is refused, naming the lock order 353ms
     ✓ taking the tests lock while holding another named lock is refused, naming the lock order 458ms
     ✓ taking a named lock while holding the stack lock is refused, naming the lock order 203ms
     ✓ a child of a stack-lock holder asking for the tests lock is refused, naming the lock order 542ms
     ✓ a run with no TTY caps the lock wait at 60 s unless LOCAL_STACK_LOCK_WAIT_S is set 3825ms
     ✓ the tests lock records its held time by checkout on release and the next waiting note names the holder's last run 3472ms
   ✓ bkit-machine-lock.sh (36)
     ✓ terminating a run wrapper stops its gate before another run acquires the tests lock 2578ms
     ✓ punctuation in distinct named locks keeps acquisition and release state separate 381ms
     ✓ unset owner state is safe under bash -eu for lock "" 305ms
     ✓ unset owner state is safe under bash -eu for lock "tests" 534ms
     ✓ unset owner state is safe under bash -eu for lock "a-b" 215ms
     ✓ a second run cannot take the lock while the first holds it, and is told who holds it 295ms
     ✓ a killed holder leaves no stale lock 404ms
     ✓ a waiting run starts as soon as the holder finishes, having said who it waits for 2403ms
     ✓ the wait gives up at LOCAL_STACK_LOCK_WAIT_S, naming the holder 1473ms
     ✓ release frees the lock before the caller exits 560ms
     ✓ a caller under `set -e` survives a refused try 283ms
     ✓ a caller under `set -e` survives releasing a holder that is already gone 456ms
     ✓ a runner started by the holder does not wait on its parent 469ms
     ✓ a stack named by BKIT_LOCAL_STACK never waits on the shared one 523ms
     ✓ every worktree of one repo resolves the main checkout's lock, and waits on it 915ms
     ✓ outside a git checkout with no BKIT_LOCAL_STACK it refuses, saying why 69ms
     ✓ a holder that stops before it answers fails the take at once instead of hanging 2109ms
     ✓ preserves fragmented successful FIFO re… 1955ms
     ✓ stops and reaps an acquired holder afte… 801ms
     ✓ CI=true is a no-op that creates no lock file 49ms
     ✓ CI=1 is a no-op that creates no lock file 65ms
     ✓ `run` holds the lock for the command and passes its exit status on 224ms
     ✓ `run` with no arguments prints usage and exits 2 37ms
     ✓ a named lock is machine-wide: checkouts of two different repos wait on the same named lock 3265ms
     ✓ copied-repository lock helpers execute in the requested caller checkout 366ms
     ✓ one process holds a named lock and the unnamed stack lock side by side 411ms
     ✓ a runner started by a named-lock holder does not wait on that named lock 467ms
     ✓ the unnamed stack lock keeps its lock file path, so an older copy and this one exclude each other 1412ms
     ✓ run --lock holds the named lock for the command and passes its exit status on 618ms
     ✓ run exits 75 when the wait gives up, distinct from the command's own failure 801ms
     ✓ run exits 73 naming the path when the lock dir cannot be written 274ms
     ✓ run exits 73 naming /usr/bin/perl when perl is missing 272ms
     ✓ run exits 73 naming bkit-test-awake.mjs when it is not beside the script, frees the lock and writes outcome refused 969ms
     ✓ run exits 73 when the bkit-test-awake.mjs beside the script has no --hold-s, frees the lock and writes outcome refused 927ms
     ✓ a runner started by a tests-lock holder still waits on a held unnamed stack lock, under this script and under an older copy 747ms
     ✓ run with no who names the run from LOCAL_STACK_LOCK_WHO, else the package.json script name 790ms
   ✓ machine lock status file (3)
     ✓ run on a give-up writes lock, outcome and holder to the status file and exits 75 525ms
     ✓ run on a refusal writes outcome refused to the status file and exits 73 1465ms
     ✓ a nested run never writes the outer status file 1145ms
   ✓ machine lock runtime slots (5)
     ✓ CLAUDE_CODE_REMOTE=true on 10 cores with slots unset gives one slot and nine workers 4005ms
     ✓ the Cursor marker in the main checkout gives one slot from a linked worktree 1634ms
     ✓ BKIT_RUNTIME=LOCAL beats CLAUDE_CODE_REMOTE, and an invalid BKIT_RUNTIME gives one slot 2415ms
     ✓ BKIT_TEST_SLOTS=2 overrides the cloud default 1931ms
     ✓ the slots subcommand prints slots and workers for the same cores and env as run 3360ms
   ❯ machine lock waiting order (32)
     ✓ tests-lock waiters run their commands in arrival order 1645ms
     ✓ stack-lock waiters run their commands in arrival order 726ms
     ✓ a run that releases the lock and asks again queues behind runs already waiting 2075ms
     ✓ with two slots, waiters take freed slots in arrival order 2717ms
     ✓ queued waiters keep their order while a copy without the queue also waits, and no two commands overlap 3197ms
     ✓ a waiter that gives up leaves the line and the runs behind it keep their order 3690ms
     ✓ a waiter whose caller is killed leaves the line and the runs behind it keep their order 1285ms
     ✓ a waiter whose helper gets SIGTERM leaves the line at once and the runs behind it keep their order 2443ms
     ✓ a killed waiter's leftover ticket is skipped and removed, and the runs behind it keep their order 2434ms
     ✓ run exits 73 naming the queue folder when it cannot be created 362ms
     ✓ run exits 73 naming the queue folder when no ticket can be written 293ms
     ✓ a try while a run waits first in line reports busy even when the lock is free 655ms
     ✓ the waiting note says where the run is in line 883ms
     ✓ a stray file in the queue folder neither blocks the line nor gets deleted 2064ms
     ✓ a stopped first-in-line waiter holds the line while the lock is free 1692ms
     ✓ a waiter that gives up and asks again within 120 s keeps its place in line 3189ms
     ✓ a held place older than 120 s is deleted and the re-ask joins the end of the line 3202ms
     ✓ a jump marker moves its waiting run to the front of the line 2369ms
     ✓ the newest jump marker goes first 1529ms
     ✓ a jump marker that matches no waiting run is deleted 802ms
     ✓ a jumped run that gives up and asks again within 120 s keeps the front 3702ms
     ✓ concurrent first takes on a fresh cache exit 0 with no cannot-create refusal 259518ms
     ✓ a waiter whose caller ignores SIGHUP keeps its place when its helper gets SIGHUP 1774ms
     ✓ a one-slot waiter at the head does not block a two-slot waiter while slot 2 is free 1290ms
     ✓ two-slot waiters take a free slot in arrival order 3027ms
     ✓ a ticket with no slot count blocks every slot behind it 1674ms
     × structured queue identifies a live waiter and its process instance 501ms
     × structured queue distinguishes a held place from an active waiter 1099ms
     × structured queue preserves ambiguity and rejects dead or unverifiable tickets 765ms
     × structured queue leaves plain queue and slot ordering unchanged 656ms
     ✓ the queue subcommand lists live tickets and held places as who and checkout lines 3070ms
     ✓ the jump subcommand moves a ticket to the front and exits non-zero for an unknown who 1778ms
   ✓ machine lock hold limit (17)
     ✓ run stops a command that outlives LOCAL_STACK_LOCK_HOLD_S, exits 124, and names the holder, time held and limit 1985ms
     ✓ a run stopped at the hold limit writes outcome held-too-long, naming itself, to the status file 1963ms
     ✓ only the tests lock has a hold limit: a named or unnamed lock outlives LOCAL_STACK_LOCK_HOLD_S 4334ms
     ✓ without a ps that prints lstart, one note says the limit stops only the command, and the command is still stopped 1946ms
     ✓ a run waiting for the tests lock starts once the over-limit holder is stopped 3270ms
     ✓ a command that ignores TERM is killed after the grace period and the lock is freed 3214ms
     ✓ grandchildren of the command are stopped with it, and the wrapper's own caller is not signalled 1873ms
     ✓ a grandchild whose parent exited is stopped with the command at the hold limit 5810ms
     ✓ a nested run reusing its parent's lock starts no hold timer of its own 3732ms
     ✓ an unset or invalid LOCAL_STACK_LOCK_HOLD_S uses 3600 s, and an invalid value says so once 2676ms
     ✓ a command that finishes before the limit keeps its own exit status 2194ms
     ✓ a command's own exit 124 before the supervisor's limit stays 124 and writes no status file, even once the wrapper's clock passed the limit 4880ms
     ✓ with CI=true a run takes no lock and has no hold limit 2058ms
     ✓ a TERM to the wrapper is passed on to the command, and the wrapper exits 143 and frees the lock 814ms
     ✓ a TERM that arrives while the supervisor lists processes for the first time still reaches the command 1760ms
     ✓ a TERM during the hold-limit grace period lets the stop finish and the exit stays 124 1852ms
     ✓ a run holding its own lock passes its stdin to the command 1101ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/machine-lock.integration.test.ts > machine lock waiting order > structured queue identifies a live waiter and its process instance
AssertionError: usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]
       bash scripts/ci/bkit-machine-lock.sh slots
       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]
       bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2061:42
    2059|     const pid = ticketPid(queueOf("tests"), "observed");
    2060|     const result = spawnSync("bash", [SCRIPT, "queue", "--json"], { en…
    2061|     expect(result.status, result.stderr).toBe(0);
       |                                          ^
    2062|     expect(() => JSON.parse(result.stdout)).not.toThrow();
    2063|     const observed: unknown = JSON.parse(result.stdout);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/templates/machine-lock.integration.test.ts > machine lock waiting order > structured queue distinguishes a held place from an active waiter
AssertionError: usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]
       bash scripts/ci/bkit-machine-lock.sh slots
       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]
       bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2097:42
    2095|     const waiter = await queuedWaiter("live", env, order, "tests");
    2096|     const result = spawnSync("bash", [SCRIPT, "queue", "--json"], { en…
    2097|     expect(result.status, result.stderr).toBe(0);
       |                                          ^
    2098|     expect(() => JSON.parse(result.stdout)).not.toThrow();
    2099|     const observed: unknown = JSON.parse(result.stdout);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/templates/machine-lock.integration.test.ts > machine lock waiting order > structured queue preserves ambiguity and rejects dead or unverifiable tickets
AssertionError: usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]
       bash scripts/ci/bkit-machine-lock.sh slots
       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]
       bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2123:42
    2121|     fs.writeFileSync(dead, `unverifiable — ${CHECKOUT}\nslots=1\n`);
    2122|     const result = spawnSync("bash", [SCRIPT, "queue", "--json"], { en…
    2123|     expect(result.status, result.stderr).toBe(0);
       |                                          ^
    2124|     expect(() => JSON.parse(result.stdout)).not.toThrow();
    2125|     const observed: unknown = JSON.parse(result.stdout);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/templates/machine-lock.integration.test.ts > machine lock waiting order > structured queue leaves plain queue and slot ordering unchanged
AssertionError: usage: bash scripts/ci/bkit-machine-lock.sh run ["<who>"] [--lock <name>] -- <command> [args…]
       bash scripts/ci/bkit-machine-lock.sh slots
       bash scripts/ci/bkit-machine-lock.sh queue [--lock <name>]
       bash scripts/ci/bkit-machine-lock.sh jump [--lock <name>] <who> [<checkout>]
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2148:50
    2146|     const before = spawnSync("bash", [SCRIPT, "queue"], { env, encodin…
    2147|     const structured = spawnSync("bash", [SCRIPT, "queue", "--json"], …
    2148|     expect(structured.status, structured.stderr).toBe(0);
       |                                                  ^
    2149|     expect(() => JSON.parse(structured.stdout)).not.toThrow();
    2150|     expect(JSON.parse(structured.stdout)).toMatchObject({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 106 passed (110)
   Start at  21:20:52
   Duration  436.05s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PFXrfy/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests.test.ts (252 tests | 4 failed) 69103ms
   ❯ helper fallback accounting (4)
     × helper budget excludes only the same continuously verified waiter 53ms
     × helper budget charges held places running work and unknown observations 61ms
     × helper budget does not bridge repeated invocations or reused process identities 66ms
     × helper budget rejects mismatched snapshots and invalid clock continuity 50ms
   ✓ CI evidence test rounds (5)
     ✓ records a CI evidence round without executing a local gate 55ms
     ✓ records the selected run's failed job count 60ms
     ✓ a CI evidence test-run row lists each failed job as job:{name} 64ms
     ✓ runs local gates only after current-generation remediation or soak 1097ms
     ✓ rejects CI rounds without active matching debug selection 41ms
   ✓ resolveGate (6)
     ✓ picks the deepest declared candidate, not the first declared in package.json 34ms
     ✓ falls back to a shallower candidate when the deeper one is undeclared 145ms
     ✓ an empty script is not declared: it would run nothing and exit 0 (fix) 101ms
     ✓ no package.json, no scripts, or unparseable -> null 432ms
     ✓ debug's live-first chain stops at the deepest declared tier 107ms
     ✓ with no e2e gate, debug runs the integration gate build runs 134ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 463ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 384ms
     ✓ tests run with a --lock-wait-s that is not a whole number exits 2 and runs no gate 39ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 456ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 451ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 436ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 512ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 621ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 697ms
     ✓ no candidate declared: exit 3, nothing run, and the hint names bkit:gate:* — not an install flag (fix) 169ms
     ✓ a missing or broken package.json is named, then reads as nothing declared 203ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 441ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1162ms
     ✓ --gate and --log are required 29ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 397ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 339ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 324ms
     ✓ PASS is 0 failures with or without reports 448ms
     ✓ clears a previous attempt's reports before the gate runs 349ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 351ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 421ms
     ✓ a log under the outbox is named main-checkout relative in the record 429ms
     ✓ a log small enough is copied whole: not clamped, raw null 368ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 343ms
     ✓ --artifact needs --fid and --step 26ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 931ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 949ms
     ✓ numbers runs within the workflow's active run and per step 1353ms
     ✓ tests run --file records the tested snapshot on its test-run row 773ms
     ✓ a FAIL test-run row records each failing case as file and name 880ms
     ✓ a PASS test-run row records no failed tests 949ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 533ms
     ✓ without --file no row is written and the output carries row null 555ms
     ✓ --file needs --workflow and --step, and an existing status.jsonl, before the gate runs 36ms
   ✓ bkit tests run --changed-since (17)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 850ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 727ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 183ms
     ✓ the nothing-to-run row records the tested snapshot 179ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 769ms
     ✓ --since-pass-of skips failing runs and steps it does not name 794ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 894ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1048ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 168ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1137ms
     ✓ changed-since refuses a sha that names no commit 116ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 918ms
     ✓ a deleted file that no file mentions passes and the log says so 310ms
     ✓ a failed importer search runs the whole check 990ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1119ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 99ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 812ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 995ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 532ms
     ✓ a failing required push gate leaves the failed marker 747ms
     ✓ uncommitted code blocks the receipt until it is committed 794ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 843ms
     ✓ only the required push gate records a receipt 610ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 758ms
   ✓ parseJunit (5)
     ✓ reads names, outcomes and failure messages, decoding entities 37ms
     ✓ keeps a failure's text as detail, CDATA as written and tags stripped 42ms
     ✓ survives a raw > inside an attribute and a closing tag inside CDATA 51ms
     ✓ keeps each case's classname and file attribute 37ms
     ✓ no testcase elements -> empty 46ms
   ✓ reportFailures (1)
     ✓ returns the failing and erroring cases of every report, [] for clean reports, or null with none 38ms
   ✓ judgeRed / judgeGreen — the named test, never the exit code alone (9)
     ✓ a red is the named test failing or erroring 25ms
     ✓ state: no report (misspelled path) 22ms
     ✓ state: load error named after the file 21ms
     ✓ state: zero tests 23ms
     ✓ state: the named test passed (code written first) 26ms
     ✓ state: the named test skipped (filter matched nothing) 27ms
     ✓ state: other tests only 25ms
     ✓ a name only matches whole trailing segments 28ms
     ✓ green needs every case of the named test to pass 27ms
   ✓ readTestFirst (5)
     ✓ reads test, n/a, missing and malformed entries per task 26ms
     ✓ reads several tests per task, one per sub-bullet; a name may hold a `;` 27ms
     ✓ reads a task's TEST EXCEPTION field apart from its TEST FIRST tests, with its plan lines 39ms
     ✓ narrows to one group's tasks 36ms
     ✓ reads no task from old-format task lines 33ms
   ✓ planTakeovers (2)
     ✓ planTakeovers names a later task's test that an earlier task owns 33ms
     ✓ planTakeovers matches normalized paths and the last name segment and flags a same-group pair 31ms
   ✓ sameTestName (2)
     ✓ sameTestName matches a bare name to a suite path's last segment, either way round 37ms
     ✓ sameTestName keeps two suite paths with the same last segment apart, either way round 33ms
   ✓ lockBaselines and takeovers (5)
     ✓ lockBaselines moves every same-name key onto a takeover's red entry 37ms
     ✓ lockBaselines follows a takeover chain to the newest lines 28ms
     ✓ lockBaselines leaves a test nobody took over on its own baseline 39ms
     ✓ lockBaselines moves an earlier task's key onto a later task's red entry that carries no from 36ms
     ✓ touchedTests reports nothing when the file holds the later task's lines and its red carries no from 30ms
   ✓ taskSizes (1)
     ✓ counts tests and distinct test files per task; n/a, missing and malformed count 0 36ms
   ✓ checkPlanText (4)
     ✓ sizes each group and task, and lists each problem with its line 30ms
     ✓ refuses a task that depends on itself 31ms
     ✓ an unclosed code fence is reported as such, not as missing task markers 33ms
     ✓ reads a CRLF plan's Reuse Inventory 24ms
   ✓ shipped task examples (9)
     ✓ the shipped plan template's example parses 35ms
     ✓ the change-shape example in trackers.md parses 39ms
     ✓ change issue form example passes plan-check 54ms
     ✓ trackers.md change example shows every task field 33ms
     ✓ the shipped change form shows every plan cap with its settings default 42ms
     ✓ this repo's change form shows every plan cap with its settings default 44ms
     ✓ trackers.md shows each plan cap it names with its settings default 58ms
     ✓ README.md shows each plan cap it names with its settings default 62ms
     ✓ this repo's change form shows the caps this repo's package.json sets 60ms
   ✓ bkit tests plan-check (40)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 151ms
     ✓ plan-check reports takeovers without refusing and leaves them out of existing 74ms
     ✓ states the caps the template and workflows doc name 31ms
     ✓ every prompt that sizes a task or group takes the caps from its Context 71ms
     ✓ plan-check refuses a task without DONE WHEN 80ms
     ✓ plan-check refuses DEPENDS ON a later group 123ms
     ✓ plan-check refuses an UPDATE symbol missing from its file 170ms
     ✓ plan-check matches a Markdown heading symbol 110ms
     ✓ plan-check matches a heading exactly, in a CRLF file too 60ms
     ✓ plan-check walks a dotted key through indented JSON, YAML and TOML 62ms
     ✓ plan-check matches a dotted symbol in code on its last segment, and parses one-line JSON 59ms
     ✓ plan-check skips existence on ticked tasks 50ms
     ✓ plan-check refuses CREATE without a Reuse Inventory NEW row 84ms
     ✓ plan-check refuses an unmapped matrix row 53ms
     ✓ plan-check refuses a delete with no supersession row 110ms
     ✓ plan-check refuses a matrix row mapped to two tasks 70ms
     ✓ plan-check refuses rows left in the old column order under the template header 84ms
     ✓ plan-check refuses rows with an extra cell under the template header 62ms
     ✓ plan-check refuses a task no matrix row maps to 64ms
     ✓ plan-check accepts a matrix that maps every test-bearing task 111ms
     ✓ plan-check refuses a matrix header with no Task column, naming the column to add 69ms
     ✓ plan-check refuses a matrix header with an extra leading # column 74ms
     ✓ plan-check refuses a matrix header with Task not last 69ms
     ✓ plan-check refuses synonym matrix column names 80ms
     ✓ plan-check refuses a matrix header with no closing pipe 81ms
     ✓ plan-check accepts the template matrix header in any letter case 79ms
     ✓ plan-check refuses a Task cell naming an undefined task 102ms
     ✓ plan-check accepts a task whose only TEST FIRST is n/a 111ms
     ✓ plan-check refuses a group with 6 tasks 60ms
     ✓ plan-check refuses a group with 26 planned tests 77ms
     ✓ plan-check accepts 5 tasks and 25 tests in one group 98ms
     ✓ plan-check report lists groups, not a verdict 63ms
     ✓ plan-check refuses a task over the per-task caps, naming the task and the cap 89ms
     ✓ plan-check follows bkit.workflows.tasks 123ms
     ✓ plan-check refuses task-like text outside a block and a plan with no task markers 107ms
     ✓ a missing plan file is a usage error 34ms
     ✓ --ledger-rows (4)
       ✓ refuses a plan that parses when a key on its Ledger rows line has no row, and names the key 84ms
       ✓ refuses a missing or unfilled Ledger rows line 160ms
       ✓ passes when the plan parses and every key has a decision or deferral row 154ms
       ✓ leaves the Ledger rows line unchecked without the flag 133ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ takes the named test's opening line, its deeper lines and its closer, and nothing of its neighbours 70ms
     ✓ an edit to a neighbour leaves the hash alone; an edit to the test's own lines changes it 88ms
     ✓ testSpan gives the 1-based first and last line of the block, and lineDiff counts the lines removed and added 72ms
     ✓ finds a test planned by its suite path (`suite > test`) through its last segment 51ms
     ✓ starts at the call when the name sits on its own line under an open paren 35ms
     ✓ is stack-agnostic: pytest 34ms
     ✓ is stack-agnostic: go 33ms
     ✓ is stack-agnostic: rspec 32ms
     ✓ passes over a comment that quotes the name: the test, not the comment, is locked 30ms
     ✓ passes over a suite titled like the test, so its neighbours stay free to change 33ms
     ✓ falls back to a suite line when nothing else carries the name 37ms
     ✓ is null when the name is not in the file, or there is no file 35ms
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ starts on the it.each line and ends on its closing line 31ms
       ✓ keeps the suite-path retry: `suite > expanded name` finds the same block 25ms
       ✓ tells two templates apart by their literal text 25ms
       ✓ finds one block for every row of the table 30ms
       ✓ reads an object-row `$name` placeholder 29ms
       ✓ matches no name with a template that holds no literal text 37ms
       ✓ prefers a test that carries the name literally over a template that matches it 34ms
       ✓ resolves a suite path to the test that carries its last segment literally, not to a template 36ms
       ✓ resolves a suite path to the each-test when no line carries its last segment 32ms
       ✓ finds a template whose literal text holds ` > ` by its full expanded name 28ms
       ✓ rejects a long near-miss against a ten-placeholder template in well under a second 38ms
       ✓ counts neighbouring placeholders as one hole 28ms
       ✓ matches a template's literal pieces only in order 33ms
       ✓ is null when neither a line nor a template matches the name 26ms
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 111ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 105ms
         ✓ starts a table closed by `])(` above the title line at the line that opens the table, and locks its rows 105ms
         ✓ starts a backtick table at its opening line, and locks its rows 109ms
         ✓ is null when a shallower line comes before the line that opens the table 27ms
         ✓ finds no each-title in console.log 26ms
         ✓ finds no each-title in util.format 25ms
         ✓ finds no each-title in a trailing comment 31ms
         ✓ finds no each-title in a SQL `$1` string 30ms
         ✓ finds no each-title in it("costs $5") 25ms
         ✓ matches a broad each-title only when its table holds the hole's text 27ms
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 100ms
         ✓ is null for a table held in a variable 28ms
         ✓ is null for a table passed as a variable, a call or a spread, whatever the hole's text 34ms
         ✓ finds a hole's text only as a whole value of the table, not inside a longer word 27ms
         ✓ takes `%#` and `%$` as digits, without the table check 25ms
         ✓ reads Jest's `%p` placeholder 35ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 105ms
   ✓ blockedTests (3)
     ✓ reads the file, name, reason and task from a TASK or Gap BLOCKED test line 29ms
     ✓ reads a name holding escaped backticks whole, with real backticks 27ms
     ✓ ignores a BLOCKED line that names no test 27ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 690ms
     ✓ a planned test that passes is a vacuous gap, exit 1 601ms
     ✓ a planned test absent from a loaded report is a missing gap 433ms
     ✓ a file that fails to load is a red of kind red-not-loaded 671ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 983ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 230ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 639ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 450ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 768ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 167ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 898ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 556ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 617ms
       ✓ a later unproven result never replaces a proven red of the same lines 83ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 800ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 760ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 712ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 653ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1286ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 451ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 585ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 429ms
       ✓ a resumed tests red skips a taken-over entry 573ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 660ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 889ms
     ✓ green: a passed-accepted test is already landed, not a gap 511ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 512ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 778ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 804ms
       ✓ green leaves a changed test the plan no longer names out of changed 603ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 670ms
       ✓ green lists a changed test when test-first is not enforced 289ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 517ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 482ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 145ms
     ✓ green refuses a plan with no task markers 120ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 518ms
     ✓ green: --group audits only that group's tasks 418ms
     ✓ green: --group naming a group with no tasks is refused 91ms
     ✓ green: a code fence never closed is the reason, not missing task markers 82ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 509ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 524ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 422ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 612ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 465ms
     ✓ green: lists each gap kind, with the runner output 465ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 702ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 253ms
       ✓ green clears an exception-only task from a human commit 212ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > helper fallback accounting > helper budget excludes only the same continuously verified waiter
AssertionError: the tests command exports its controlled-clock accounting function: expected undefined to be type of 'function'

Expected: "function"
Received: "undefined"

 ❯ account .bkit/core/engine/commands/workflow/tests.test.ts:141:7
    139|       reducer,
    140|       "the tests command exports its controlled-clock accounting funct…
    141|     ).toBeTypeOf("function");
       |       ^
    142|     if (typeof reducer !== "function") throw new Error("helperProgress…
    143|     const result: unknown = Reflect.apply(reducer, undefined, [
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:156:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > helper fallback accounting > helper budget charges held places running work and unknown observations
AssertionError: the tests command exports its controlled-clock accounting function: expected undefined to be type of 'function'

Expected: "function"
Received: "undefined"

 ❯ account .bkit/core/engine/commands/workflow/tests.test.ts:141:7
    139|       reducer,
    140|       "the tests command exports its controlled-clock accounting funct…
    141|     ).toBeTypeOf("function");
       |       ^
    142|     if (typeof reducer !== "function") throw new Error("helperProgress…
    143|     const result: unknown = Reflect.apply(reducer, undefined, [
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:168:23

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > helper fallback accounting > helper budget does not bridge repeated invocations or reused process identities
AssertionError: the tests command exports its controlled-clock accounting function: expected undefined to be type of 'function'

Expected: "function"
Received: "undefined"

 ❯ account .bkit/core/engine/commands/workflow/tests.test.ts:141:7
    139|       reducer,
    140|       "the tests command exports its controlled-clock accounting funct…
    141|     ).toBeTypeOf("function");
       |       ^
    142|     if (typeof reducer !== "function") throw new Error("helperProgress…
    143|     const result: unknown = Reflect.apply(reducer, undefined, [
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:180:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests.test.ts > helper fallback accounting > helper budget rejects mismatched snapshots and invalid clock continuity
AssertionError: the tests command exports its controlled-clock accounting function: expected undefined to be type of 'function'

Expected: "function"
Received: "undefined"

 ❯ account .bkit/core/engine/commands/workflow/tests.test.ts:141:7
    139|       reducer,
    140|       "the tests command exports its controlled-clock accounting funct…
    141|     ).toBeTypeOf("function");
       |       ^
    142|     if (typeof reducer !== "function") throw new Error("helperProgress…
    143|     const result: unknown = Reflect.apply(reducer, undefined, [
 ❯ .bkit/core/engine/commands/workflow/tests.test.ts:205:21

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 248 passed (252)
   Start at  21:28:12
   Duration  71.21s (tests 97%, transform 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-g4IyyV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (20 tests | 2 failed) 20019ms
   ✓ tests lock through a consumer's wrapped gate (15)
     ✓ a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself 2764ms
     ✓ tests run --file appends no test-run row when it exits 81 on a held tests lock 1044ms
     ✓ tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock 638ms
     ✓ tests changed with an unwritable lock dir exits 4 naming the path 632ms
     ✓ tests run waits for a held tests lock and runs the gate once the holder finishes 1129ms
     ✓ a real lock wait through bkit tests run exits 81 and names the holder 907ms
     ✓ tests run holds the tests lock for the whole gate, so a second tests run waits 1578ms
     ✓ tests red runs its test file without waiting for a held tests lock 1024ms
     ✓ tests run under CI=true never waits on a held tests lock 1022ms
     ✓ tests run under CI=1 never waits on a held tests lock 590ms
     ✓ tests run with an unwritable lock dir exits 4 naming the path 548ms
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 452ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 745ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 626ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 855ms
   ❯ bkit tests helper progress (2)
     × helper progress observes its exact live waiter and then running work 400ms
     × helper progress preserves duplicate-name uncertainty and unrelated lock owners 340ms
   ✓ bkit tests jump (3)
     ✓ tests jump moves a waiting run to the front of the tests line 2945ms
     ✓ tests jump refuses a run name no waiting run carries 1286ms
     ✓ tests jump refuses a run name two waiting runs share 488ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > bkit tests helper progress > helper progress observes its exact live waiter and then running work
AssertionError: [bkit-tests] unknown verb "progress" — run `bkit tests --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:530:44
    528|   it("helper progress observes its exact live waiter and then running …
    529|     const initial = progress();
    530|     expect(initial.status, initial.stderr).toBe(0);
       |                                            ^
    531|     expect(output(initial)).toMatchObject({ state: "unknown", credited…
    532|     const holder = await hold();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > bkit tests helper progress > helper progress preserves duplicate-name uncertainty and unrelated lock owners
AssertionError: [bkit-tests] unknown verb "progress" — run `bkit tests --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:575:44
    573|   it("helper progress preserves duplicate-name uncertainty and unrelat…
    574|     const initial = progress();
    575|     expect(initial.status, initial.stderr).toBe(0);
       |                                            ^
    576|     const holder = await hold();
    577|     const holderFile = path.join(cache, "bkit", "machine-lock", "tests…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 18 passed (20)
   Start at  21:29:25
   Duration  20.19s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-RAJPdI/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
