Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1177-build-challenge-judge-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 16 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report" | red | failure: expected 22 to be +0 // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "a goal token in a finding's TEST FIRST prose does not override the meta line's mark" | red | failure: expected { route: 'none', fixTasks: '', …(9) } to match object { appended: 1 } (10 matching properties omitted from actual) |
| 17 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "triage keeps an out-of-goal row exempt after a same-key update by another step" | red | failure: expected [ [ …(2) ] ] to deeply equal [ [ …(2) ] ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/challenge.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/challenge.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/challenge.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/challenge.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts (71 tests | 2 failed) 3275ms
   ❯ bkit challenge merge (48)
     ✓ merges one report 91ms
     ✓ keeps the worse severity 32ms
     ✓ drops an accepted finding 33ms
     ✓ numbers after the last task 30ms
     ✓ writes findings as new last groups of at most 3 tasks, each a block that passes plan-check 43ms
     ✓ appends findings as TASK GROUP headings 29ms
     ✓ challenge merge writes a matrix row for each appended finding task 42ms
     ✓ challenge merge reads a test name holding escaped backticks whole for its matrix row 27ms
     ✓ challenge merge refuses a matrix row a pipe in the test name would break 25ms
     ✓ leaves the plan unchanged when plan-check fails 25ms
     ✓ routes unfixable HIGH to pause 24ms
     ✓ routes unfixable MEDIUM to pause 23ms
     ✓ routes a fixable task in the last round to fix 25ms
     ✓ routes an unfixable task in the last round to pause 22ms
     ✓ refuses a round over the limit, and takes it once the owner granted one more allowance 33ms
     ✓ refuses an old-format report with findings 19ms
     ✓ refuses a report in task-line form 15ms
     ✓ refuses a finding block with no Location 16ms
     ✓ refuses a missing report 14ms
     ✓ a second run with the same reports appends nothing 75ms
     ✓ a finding reported again in round 2 reruns its open round-1 task instead of a twin 58ms
     ✓ a finding whose round-1 task is ticked done but comes back in round 2 gets a new task 76ms
     ✓ a reopened task that is ticked done after round 2 is not appended again on a re-run 57ms
     ✓ drops a finding at an accepted extensionless path 22ms
     ✓ acceptedLocations counts a lettered Decision: A) Accept line 2ms
     ✓ acceptedLocations reads a lettered decision in a per-line file as Accept 2ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by a decision-counts row 23ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by only an owner answer row on another question 20ms
     ✓ keeps a finding whose Accept the agent wrote into a pause file named by no decision row, in a run whose start row the engine marked 19ms
     ✓ deferred counts the rows written 58ms
     ✓ 7 findings give three new groups of 3, 3 and 1 37ms
     ✓ challenge merge splits groups at the configured maxPerGroup 24ms
     ✓ refuses a finding with 16 planned tests 22ms
     ✓ routes more findings than one round may add to pause and writes only the deferral rows 64ms
     ✓ an out-of-goal MEDIUM finding becomes an out-of-goal deferral row, not a task 42ms
     ✓ a MEDIUM unnamed-attacker finding is deferred and a HIGH one becomes a task 51ms
     × a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report 17ms
     × a goal token in a finding's TEST FIRST prose does not override the meta line's mark 46ms
     ✓ a re-run with the same reports writes no second out-of-goal row 59ms
     ✓ a report with no Goal marks merges every finding as in goal and prints unmarked 22ms
     ✓ more in-goal findings than one merge adds write the deferral rows and print the in-goal overflowLocations 44ms
     ✓ a round whose findings are all out of goal routes none 42ms
     ✓ a LOW finding marked out or unnamed-attacker becomes a low-severity row 41ms
     ✓ an out-of-goal finding at an open task's location reports the task again and writes no deferral row 35ms
     ✓ LOW finding becomes a deferral row 39ms
     ✓ a failed LOW deferral append leaves the plan unchanged; the re-run writes both 56ms
     ✓ writes LOW deferrals at the checkout root when run from a subfolder 52ms
     ✓ appends fresh round-2 findings without exit 23 when round-1 challenge group is still open 51ms
   ✓ challenge finding goal mark (17)
     ✓ parseFindings reads each finding's Goal mark 1ms
     ✓ refuses a finding whose Goal is not in, out or unnamed-attacker 9ms
     ✓ findingGoal builds an unnamed-attacker finding at HIGH and defers it at MEDIUM 1ms
     ✓ findingGoal keeps a HIGH or CRITICAL finding in goal whatever its mark 0ms
     ✓ findingGoal reads a finding with no Goal mark as in goal 0ms
     ✓ merging two reports at one location keeps in goal over out 0ms
     ✓ round 2 with as many in-goal findings as round 1 routes pause with trend stuck 18ms
     ✓ round 2 with more in-goal findings than round 1 routes pause with trend worse 20ms
     ✓ round 2 with fewer in-goal findings than round 1 routes fix with trend closing 24ms
     ✓ a round re-run by Step 11 counts the latest round-1 row as the baseline 26ms
     ✓ no round-1 snapshot prints trend unknown and routes as before 43ms
     ✓ the trend drops accepted locations from both rounds' counts 25ms
     ✓ round 1 prints trend first-round and never pauses on it 21ms
     ✓ round 3 compares its in-goal count with the first recorded round 21ms
     ✓ re-running the round-2 merge on the same reports prints the same route and trend 44ms
     ✓ round 2 with a reviewer round 1 did not run reads trend unknown 22ms
     ✓ a round-2 overflow merge prints trend and inGoalCounts 20ms
   ✓ bkit challenge gate (6)
     ✓ challenge-1 skipped below threshold 1ms
     ✓ challenge gate writes a challenge-gate row 283ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 513ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 178ms
     ✓ challenge gate without --base sizes only the branch's own lines 222ms
     ✓ challenge gate exits 5 when --base names no commit 60ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/challenge.test.ts > bkit challenge merge > a goal token quoted in backticks in a finding's TEST FIRST text does not refuse the report
AssertionError: expected 22 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 22

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts:870:20
    868|     );
    869|     const r = await merge(...args([R1]));
    870|     expect(r.code).toBe(0);
       |                    ^
    871|     expect(r.json).toMatchObject({ appended: 1 });
    872|     expect(severities(read(PLAN))).toContain("MEDIUM");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/challenge.test.ts > bkit challenge merge > a goal token in a finding's TEST FIRST prose does not override the meta line's mark
AssertionError: expected { route: 'none', fixTasks: '', …(9) } to match object { appended: 1 }
(10 matching properties omitted from actual)

- Expected
+ Received

  {
-   "appended": 1,
+   "appended": 0,
  }

 ❯ .bkit/core/engine/commands/workflow/challenge.test.ts:890:20
    888|     const r = await merge(...args([R1]));
    889|     expect(r.code).toBe(0);
    890|     expect(r.json).toMatchObject({ appended: 1 });
       |                    ^
    891|     expect(deferrals().filter((row) => row.reason === "out-of-goal")).…
    892|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 69 passed (71)
   Start at  13:00:51
   Duration  3.99s (tests 85%, transform 8%, import 6%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-j75wX1/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (159 tests | 1 failed) 15766ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 187ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 163ms
     ✓ brand-new untracked ledger is staged and committed 141ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 133ms
     ✓ path containing a space is staged and committed 142ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 129ms
     ✓ staging failure: exit 4 and no commit is created, no false success 112ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 145ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 85ms
     ✓ a --month that is not six digits is refused and commits nothing 69ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 150ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 125ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 110ms
     ✓ --mode=stage stages the sweep but creates no commit 133ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 419ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 208ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 179ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 94ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 87ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 90ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 27ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 28ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 26ms
     ✓ root that is not a directory or not a repo exits 3 7ms
     ✓ --root defaults to the working directory 105ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 177ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 210ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 166ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 219ms
     ✓ commits a deleted literal file and a filename beginning with two dots 262ms
     ✓ commits a new dangling symlink as one file 163ms
     ✓ refuses removed directories and staged directory replacements without changing the index 130ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 167ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 53ms
     ✓ a path outside the checkout exits 6 with nothing committed 72ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 136ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 65ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 218ms
     ✓ --path records its commit on the run's record, like every other commit mode 325ms
     ✓ a recorded ledger commits only the rows the run appended 330ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 381ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 343ms
     ✓ commitBookkeeping refuses when a recorded path changed 200ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 236ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 229ms
     ✓ under --mode=commit counts the squashed paths as something to commit 224ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 154ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 90ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 144ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 114ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 75ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 65ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 65ms
     ✓ carries untracked ledgers too 63ms
     ✓ keeps rows on separate lines when the destination has no final newline 70ms
     ✓ src that is not a git repo exits 3 7ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 137ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 178ms
     ✓ a source file in the range: exit 7, path listed 131ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 92ms
     ✓ only-bookkeeping refuses --month=* from the command line 86ms
     ✓ another FID's plan file in the range: exit 7 131ms
     ✓ from not an ancestor of to: exit 7 115ms
     ✓ unknown commit exits 3; a missing flag exits 2 81ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 0ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 0ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 0ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 52ms
     ✓ append keeps a row's own repo 43ms
     ✓ append refuses a supplied ts 34ms
     ✓ append refuses a supplied schema or bkit 46ms
     ✓ append refuses a flat top-level field the top section moved into by 40ms
     ✓ append writes nothing when one row is invalid 41ms
     ✓ append refuses a row whose kind is not the ledger's 33ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 54ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 63ms
     ✓ append bumps a round-second mint 46ms
     ✓ append refuses an empty rows file 27ms
     ✓ append refuses an unknown or issues ledger 27ms
     ✓ append refuses a writer not listed for the kind 80ms
     ✓ append starts a new line when the ledger lacks its final newline 48ms
     ✓ append creates the ledger and its directory 47ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 43ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 61ms
     ✓ append replaces a supplied firstTs / updates with the computed values 44ms
     ✓ append continues the count from a compacted winner 46ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 51ms
     ✓ append writes status OPEN on a friction row given none 53ms
     ✓ append writes status OPEN on a deferral row given none 51ms
     ✓ append writes status OPEN on a failure row given none 54ms
     ✓ append keeps a given status next to a defaulted one 49ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1565ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 37ms
     ✓ --ledger narrows the run to one ledger 9ms
     ✓ --dry-run counts without writing 8ms
     ✓ a second run changes nothing 15ms
     ✓ refuses an unknown --ledger with a usage error 0ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 7ms
     ✓ prints zero totals and no ledger rows for a report with no findings 1ms
     ✓ lands a finding on an open row another workflow wrote, keeping that row's fields 1ms
     ✓ keeps the other row's severity when the audit rates the finding lower 1ms
     ✓ replaces its own earlier note on another workflow's row, never stacking a second one 1ms
     ✓ refuses a Key that names no row of the failures ledger, naming the finding's ID 0ms
     ✓ refuses a Key that names a closed row 1ms
   ✓ bkit ledgers check (12)
     ✓ passes when every key on the Ledger rows line has a decision or deferral row 1ms
     ✓ names the keys no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ passes on None 1ms
     ✓ refuses a plan with no Ledger rows line or an unfilled one 1ms
     ✓ reads bare keys, and a trailing full stop is not part of a key 1ms
     ✓ names a bare key no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ reads every entry of a line that mixes backticked and bare keys 1ms
     ✓ keeps PENDING, an empty value and the template's bracketed text unfilled 1ms
     ✓ keeps a line unfilled when a prose entry sits next to a backticked key 1ms
     ✓ keeps a line unfilled when an entry holds a backtick but no backticked key 1ms
     ✓ reads a backticked key with a note in round brackets in the same entry 1ms
     ✓ keeps a sentence of prose unfilled 1ms
   ❯ bkit ledgers triage (14)
     ✓ triage keeps a low-severity deferral exempt 60ms
     ✓ triage keeps an out-of-goal deferral exempt 85ms
     × triage keeps an out-of-goal row exempt after a same-key update by another step 84ms
     ✓ triage keeps an own-cycle deferral exempt 59ms
     ✓ triage marks an unjustified deferral lazy 87ms
     ✓ triage writes an unjustified row with a minted ts 78ms
     ✓ triage writes no row for a closed deferral 78ms
     ✓ triage reports an adjudicated unjustified row outside exempt 84ms
     ✓ triage ignores another feature's deferral rows 96ms
     ✓ triage writes nothing when the FID has no deferral row 70ms
     ✓ triage refuses a plan with no task blocks 102ms
     ✓ triage refuses a plan whose task blocks do not parse 110ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 94ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 110ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 379ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 195ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 252ms
     ✓ lands a standalone corrected candidate and reports the spend 153ms
     ✓ the correction-events file has mode 0600 140ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 122ms
     ✓ issues the same operation for rows whose keys are reordered 120ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 30ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 28ms
     ✓ query --brief leaves out a field the stored row does not carry 29ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 28ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 29ms
     ✓ a negative --cursor offset is refused 29ms
     ✓ marks a page with a next cursor as not clean 28ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 32ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 92ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 59ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 53ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 54ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 165ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 40ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 85ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 95ms
     ✓ is invisible to the record listing and removes by fid 108ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 87ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 73ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 25ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 26ms
   ✓ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     ✓ query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 26ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers triage > triage keeps an out-of-goal row exempt after a same-key update by another step
AssertionError: expected [ [ …(2) ] ] to deeply equal [ [ …(2) ] ]

- Expected
+ Received

  [
    [
      "701-challenge-out-of-goal-challenge",
-     "Exempt",
+     "Lazy",
    ],
  ]

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:2332:90
    2330|     const res = await triage(r);
    2331|     expect(res.code).toBe(0);
    2332|     expect(res.json.rows.map((x: { key: string; bucket: string }) => […
       |                                                                                          ^
    2333|       ["701-challenge-out-of-goal-challenge", "Exempt"],
    2334|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 158 passed (159)
   Start at  13:00:56
   Duration  16.04s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nXLpfB/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
