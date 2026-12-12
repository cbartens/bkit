Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 22 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "an in-run decision append without --operation finishes a failed journal link on retry without a second revision" | red | failure: expected [ { schema: 3, …(10) }, …(1) ] to have a length of 1 but got 2 |
| 23 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again" | red | failure: expected +0 to be 4 // Object.is equality |
| 24 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "an agent revision of an owner decision key is refused before any write" | red | failure: an agent revision over an owner row is refused: expected +0 to be 8 // Object.is equality |
| 24 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector reports a stale owner decision as a finding and writes nothing" | red | failure: an owner row that looks stale is reported as a finding for the owner, with nothing written: expected false to be true // Object.is equality |
| 25 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "a decisions-corrector revision through its own standalone invocation is never stamped owner" | red | failure: [bkit-ledgers] appended 1 row(s) to docs/decisions.jsonl : expected [ 'owner' ] to not include 'owner' |
| 25 | `.bkit/core/engine/commands/workflow/status.test.ts` "a standalone invocation named for a shipped subagent without --agent is refused" | red | failure: expected +0 not to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (168 tests | 3 failed) 15251ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 158ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 132ms
     ✓ brand-new untracked ledger is staged and committed 122ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 203ms
     ✓ path containing a space is staged and committed 132ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 120ms
     ✓ staging failure: exit 4 and no commit is created, no false success 98ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 130ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 69ms
     ✓ a --month that is not six digits is refused and commits nothing 62ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 132ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 104ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 90ms
     ✓ --mode=stage stages the sweep but creates no commit 108ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 328ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 169ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 147ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 81ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 81ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 81ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 24ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 23ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 22ms
     ✓ root that is not a directory or not a repo exits 3 6ms
     ✓ --root defaults to the working directory 96ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 158ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 152ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 135ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 191ms
     ✓ commits a deleted literal file and a filename beginning with two dots 228ms
     ✓ commits a new dangling symlink as one file 140ms
     ✓ refuses removed directories and staged directory replacements without changing the index 114ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 153ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 49ms
     ✓ a path outside the checkout exits 6 with nothing committed 66ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 125ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 75ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 246ms
     ✓ --path records its commit on the run's record, like every other commit mode 282ms
     ✓ a recorded ledger commits only the rows the run appended 283ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 342ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 288ms
     ✓ commitBookkeeping refuses when a recorded path changed 152ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 190ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 202ms
     ✓ under --mode=commit counts the squashed paths as something to commit 210ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 133ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 90ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 131ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 98ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 72ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 60ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 61ms
     ✓ carries untracked ledgers too 60ms
     ✓ keeps rows on separate lines when the destination has no final newline 72ms
     ✓ src that is not a git repo exits 3 8ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 140ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 172ms
     ✓ a source file in the range: exit 7, path listed 132ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 130ms
     ✓ only-bookkeeping refuses --month=* from the command line 93ms
     ✓ another FID's plan file in the range: exit 7 126ms
     ✓ from not an ancestor of to: exit 7 109ms
     ✓ unknown commit exits 3; a missing flag exits 2 75ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 0ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 0ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 0ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 46ms
     ✓ append keeps a row's own repo 45ms
     ✓ append refuses a supplied ts 34ms
     ✓ append refuses a supplied schema or bkit 53ms
     ✓ append refuses a flat top-level field the top section moved into by 37ms
     ✓ append writes nothing when one row is invalid 37ms
     ✓ append refuses a row whose kind is not the ledger's 32ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 49ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 57ms
     ✓ append bumps a round-second mint 42ms
     ✓ append refuses an empty rows file 24ms
     ✓ append refuses an unknown or issues ledger 24ms
     ✓ append refuses a writer not listed for the kind 111ms
     ✓ append starts a new line when the ledger lacks its final newline 43ms
     ✓ append creates the ledger and its directory 76ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 74ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 60ms
     ✓ append replaces a supplied firstTs / updates with the computed values 42ms
     ✓ append continues the count from a compacted winner 41ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 42ms
     ✓ append writes status OPEN on a friction row given none 44ms
     ✓ append writes status OPEN on a deferral row given none 44ms
     ✓ append writes status OPEN on a failure row given none 43ms
     ✓ append keeps a given status next to a defaulted one 42ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1472ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 30ms
     ✓ --ledger narrows the run to one ledger 7ms
     ✓ --dry-run counts without writing 7ms
     ✓ a second run changes nothing 13ms
     ✓ refuses an unknown --ledger with a usage error 0ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 6ms
     ✓ prints zero totals and no ledger rows for a report with no findings 0ms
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
   ✓ bkit ledgers triage (15)
     ✓ triage keeps a low-severity deferral exempt 52ms
     ✓ triage keeps an out-of-goal deferral exempt 77ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 51ms
     ✓ triage keeps an own-cycle deferral exempt 51ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 92ms
     ✓ triage marks an unjustified deferral lazy 78ms
     ✓ triage writes an unjustified row with a minted ts 67ms
     ✓ triage writes no row for a closed deferral 52ms
     ✓ triage reports an adjudicated unjustified row outside exempt 55ms
     ✓ triage ignores another feature's deferral rows 72ms
     ✓ triage writes nothing when the FID has no deferral row 51ms
     ✓ triage refuses a plan with no task blocks 74ms
     ✓ triage refuses a plan whose task blocks do not parse 74ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 68ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 70ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 211ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 135ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 167ms
     ✓ lands a standalone corrected candidate and reports the spend 103ms
     ✓ the correction-events file has mode 0600 98ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 100ms
     ✓ issues the same operation for rows whose keys are reordered 105ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 25ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 25ms
     ✓ query --brief leaves out a field the stored row does not carry 24ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 23ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 24ms
     ✓ a negative --cursor offset is refused 23ms
     ✓ marks a page with a next cursor as not clean 24ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 24ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 73ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 52ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 49ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 49ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 152ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 35ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 78ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 94ms
     ✓ is invisible to the record listing and removes by fid 95ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 78ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 69ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 25ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 26ms
   ✓ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     ✓ query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 24ms
   ❯ bkit ledgers append --ledger=decisions provenance (8)
     ✓ append records step and goal in decided 229ms
     ✓ real ledger append refuses supplied attribution without changing bytes 212ms
     ✓ a decision appended without --invocation is not attributed to the owner 36ms
     ✓ a decision row appended without --invocation is never stamped decided.by owner 36ms
     × an agent revision of an owner decision key is refused before any write 140ms
     × a decisions-corrector revision through its own standalone invocation is never stamped owner 72ms
     ❯ Integration: append to the run summary (2)
       × an in-run decision append without --operation finishes a failed journal link on retry without a second revision 124ms
       ✓ real appended decision revisions reach only their run summary after resume 453ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append --ledger=decisions provenance > an agent revision of an owner decision key is refused before any write
AssertionError: an agent revision over an owner row is refused: expected +0 to be 8 // Object.is equality

- Expected
+ Received

- 8
+ 0

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:4062:76
    4060|       [`--invocation=${agentId}`, "--step=3"],
    4061|     );
    4062|     expect(revised.code, "an agent revision over an owner row is refus…
       |                                                                            ^
    4063|     expect(revised.err).toContain("owner-pick");
    4064|     expect(fs.readFileSync(path.join(r, FILE), "utf-8")).toBe(bytes);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append --ledger=decisions provenance > a decisions-corrector revision through its own standalone invocation is never stamped owner
AssertionError: [bkit-ledgers] appended 1 row(s) to docs/decisions.jsonl
: expected [ 'owner' ] to not include 'owner'
 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:4102:11
    4100|       written.map((row) => (row.decided as { by?: string } | undefined…
    4101|       res.err,
    4102|     ).not.toContain("owner");
       |           ^
    4103|   });
    4104|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers append --ledger=decisions provenance > Integration: append to the run summary > an in-run decision append without --operation finishes a failed journal link on retry without a second revision
AssertionError: expected [ { schema: 3, …(10) }, …(1) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:4175:65
    4173|       const retry = await decide(r, id, "journal-pick");
    4174|       expect(retry.code, retry.err).toBe(0);
    4175|       expect(rowsOf(r).filter((x) => x.key === "journal-pick")).toHave…
       |                                                                 ^
    4176|       expect(count(await section(r, STATUS_B), "journal-pick")).toBe(1…
    4177|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 165 passed (168)
   Start at  15:57:15
   Duration  15.58s (tests 99%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zyVdN5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (178 tests | 1 failed) 6408ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 64ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 26ms
     ✓ refuses a file without Gate: FAIL or not OPEN 15ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 13ms
     ✓ refuses a loop file with an undecided item question 45ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 13ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 13ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 14ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 14ms
     ✓ decisions skip exits 1 when the Source changed header is missing 13ms
     ✓ decisions skip exits 1 when an item is not Accept 14ms
     ✓ decisions skip exits 1 when the loop question is not Decide 12ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 12ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 33ms
     ✓ decisions skip exits 2 for a missing file 12ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 31ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 42ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 33ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 30ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 19ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 68ms
   ✓ parseDecisionItems (11)
     ✓ parseDecisionItems keeps the bare option name, dropping the letter 0ms
     ✓ a decision file written before the letters still parses 0ms
     ✓ parseDecisionItems reads a lettered decision as the option its letter labels 0ms
     ✓ parseDecisionItems reads one option per line and drops each effect 0ms
     ✓ parseDecisionItems reads Recommended: none as a hard blocker 0ms
     ✓ a lettered decision in a per-line file reads as the option its letter labels 0ms
     ✓ a per-line option whose text holds a slash or a middle dot stays one option 0ms
     ✓ a file mixing both layouts parses each item in its own layout 0ms
     ✓ reads the task a Fix now item names on its Fix task line 0ms
     ✓ decisionHeader reads the header block only 0ms
     ✓ a lettered assumed Accept decision still reads as assumed 0ms
   ✓ applyRecommendations (4)
     ✓ a Try again loop answer settles the loop alone; the items wait for the next round 0ms
     ✓ a lettered recommendation still settles its item by name 0ms
     ✓ with no loop, an item offering Try again is an ordinary item and the others are still applied 0ms
     ✓ applyRecommendations reads a lettered Try again decision as the loop answer 0ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 52ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 106ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 51ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 90ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 56ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 57ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 106ms
     ✓ pending --defer keeps the answer and marks it needs-decision 97ms
     ✓ --defer letters the options in the deferral row 81ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 57ms
     ✓ refuses a malformed --month 19ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 13ms
     ✓ refuses Q1 when the engine file holds the loop question 13ms
     ✓ refuses a question line written with an en dash, naming the line 13ms
     ✓ refuses a question whose bold closes before the colon, naming the line 16ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 20ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 22ms
     ✓ accepts a correctly written question numbered Q10 24ms
     ✓ refuses a file with no question when the engine file holds no loop question 16ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 40ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 13ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 14ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 52ms
   ✓ bkit decisions counts (42)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 47ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 45ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 13ms
     ✓ check returns no loop display for a bare counts row 13ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 12ms
     ✓ counts appends a separate row when the last status line has no final newline 31ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 42ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 145ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 211ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 69ms
     ✓ counts does not promise a fix when no failing test fails on the base 43ms
     ✓ counts does not claim progress on a first round 39ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 42ms
     ✓ carries the attempt, max and progress numbers in the row's loop 46ms
     ✓ recommends Decide when the last round changed no source 43ms
     ✓ recommends Try again when the last round made progress 42ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 42ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 41ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 60ms
     ✓ prints the attempt, progress, base and loop question lines in show 84ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 41ms
     ✓ holistic limit pause prints the rounds run, never above max 41ms
     ✓ prints the group gate's failing tests per round for the verify loop 42ms
     ✓ --loop on an unknown trend says the limit is used up 40ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 43ms
     ✓ base check all in adopt mode adds the merge sentence 86ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 41ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 42ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 43ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 36ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 60ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 31ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 37ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 41ms
     ✓ base check all says a gate still red after resume comes from this branch 42ms
     ✓ base check some names the split 48ms
     ✓ base check none keeps the trend and names the branch 51ms
     ✓ base check unknown keeps the trend and says why 52ms
     ✓ Try again is offered for every base verdict 353ms
     ✓ base check prints how many failing tests are also red on base 84ms
     ✓ a missing or malformed base check is a usage error that names the problem 26ms
     ✓ --loop needs --file 12ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 40ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 56ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 25ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 25ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 24ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 49ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 53ms
     ✓ refuses an --answer that is not Q{n} and an option letter 25ms
     ✓ refuses --reason as an unknown flag 31ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 68ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 12ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 12ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 12ms
     ✓ prints an old single-file decision's in-file answers 12ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 32ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 29ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 29ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 30ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 30ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 38ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 39ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 37ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 13ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 14ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 31ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 13ms
     ✓ headless apply writes no row when the loop question was built for a different question count 14ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 49ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 13ms
     ✓ apply --by=owner --fix-task alone on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 12ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 14ms
     ✓ apply --by=owner --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 13ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 14ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 13ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 35ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 37ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 30ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 41ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 28ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 30ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 30ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 32ms
   ✓ bkit decisions record (6)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 28ms
     ✓ sets why to headless under GITHUB_ACTION 30ms
     ✓ refuses a point of another workflow or an unknown point 13ms
     ✓ refuses an empty or multi-line field and writes nothing 37ms
     ✓ exits 3 and writes nothing when the status file is missing 24ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 35ms
   ✓ bkit decisions record --from-grill (6)
     ✓ writes one row per assumed grill answer, each needing confirmation 30ms
     ✓ writes nothing and exits 0 for None. 28ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 25ms
     ✓ refuses a malformed assumed line and writes no row at all 25ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 13ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 30ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 40ms
     ✓ writes the loop answer alone on Try again 31ms
     ✓ writes no row for a hard blocker 31ms
     ✓ refuses a missing --point and writes nothing 13ms
     ✓ refuses a point outside build 12ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 13ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 30ms
     ✓ strict new recommendation checks preserve both historical pause layouts 114ms
     ✓ headless apply and record carry the step 84ms
     ✓ assumed grill rows keep each question's reason 30ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 121ms
     ✓ generated loop recommendations carry a deciding step 43ms
   ❯ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 64ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 69ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 77ms
     × a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 83ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > a pause whose loop took an automatic Stop > a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again
AssertionError: expected +0 to be 4 // Object.is equality

- Expected
+ Received

- 4
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3977:35
    3975|       root,
    3976|     );
    3977|     expect(again.code, again.err).toBe(4);
       |                                   ^
    3978|     expect(again.json).toMatchObject({ hardBlockers: [1] });
    3979|     expect(again.json.loop).not.toBe("Stop");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 177 passed (178)
   Start at  15:57:31
   Duration  6.70s (tests 97%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-MZVrgj/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-wording.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/agent-wording.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests | 1 failed) 178ms
   ✓ agent wording (9)
     ✓ markdown sources never say an agent gets around or past a check 27ms
     ✓ the Edit tools rule still keeps file edits on the edit and write tools 7ms
     ✓ markdown sources never call inline subagent work fake or not compliance 9ms
     ✓ the instructions register names no rule, clause or tag no-fake-subagents 4ms
     ✓ markdown sources never say recovery bypasses a gate 7ms
     ✓ bkit docs never call an agent's action faked, fabricated or tampered 8ms
     ✓ hook and engine sources never say an agent gets around or past a check 17ms
     ✓ engine sources never call a refused input forged or smuggled 15ms
     ✓ installed copies in this checkout carry none of the swept phrases 62ms
   ✓ design and plan sources follow the Decision order (3)
     ✓ design prompts name the Decision order step and goal 1ms
     ✓ plan prompts and template name the Decision order step and goal 1ms
     ✓ no source keeps a competing tie-break 16ms
   ❯ debug readers and the ledger corrector respect owner decisions (3)
     ✓ the decisions corrector leaves owner rows to the owner 1ms
     × the decisions corrector reports a stale owner decision as a finding and writes nothing 4ms
     ✓ debug diagnosis reads decisions and remediation names decision provenance 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > debug readers and the ledger corrector respect owner decisions > the decisions corrector reports a stale owner decision as a finding and writes nothing
AssertionError: an owner row that looks stale is reported as a finding for the owner, with nothing written: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:420:7
    418|       lines.some((l) => both(l, /\bowner\b/i, /looks stale/i, /finding…
    419|       "an owner row that looks stale is reported as a finding for the …
    420|     ).toBe(true);
       |       ^
    421|   });
    422|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  15:57:39
   Duration  313ms (tests 81%, setup 9%, import 5%, transform 5%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-34GXmw/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 .

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (115 tests | 1 failed) 1384ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 5ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 31ms
     ✓ clears saved CI routing immediately for explicit local selection 15ms
     ✓ counts reproduction and fixes only in the active generation 22ms
     ✓ orders covering gates for red tiers and preserves live off 30ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 30ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 1ms
     ✓ ignores a row type it does not know 1ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 0ms
     ✓ a command reading the log reports the malformed line with exit 3 0ms
   ✓ bkit status route (21)
     ✓ reads the last verdict and failures of a step in the active run, per group 0ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 0ms
     ✓ prints the parentSha of the step's last row in the active run, per group 0ms
     ✓ prints the source of the step's last row in the active run, else null 0ms
     ✓ counts absent failures as 0 when a verdict is present 0ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 0ms
     ✓ does not leak a completed run's verdict into a fresh run 0ms
     ✓ reads strategy across ALL runs; the previous label does not move the next one 0ms
     ✓ gives STANDARD when no strategy is recorded 0ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 0ms
     ✓ fails a --require'd mode that is missing or invalid 0ms
     ✓ is a usage error to require a step field without --step 0ms
     ✓ exits 3 when status.jsonl is missing 0ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 0ms
     ✓ reports an invalid mode as null, never as a mode 0ms
     ✓ a previous PIVOT label alone gives STANDARD: no failing test repeats 0ms
     ✓ a previous FINAL label alone gives STANDARD: no failing test repeats 0ms
     ✓ fails a --require'd strategy outside the ladder 0ms
     ✓ fails a --require'd verdict when the last DONE row carries none 0ms
     ✓ reads strategy per group, from the step's last DONE row, within its own workflow 0ms
     ✓ a non-numeric debugAttempt reads as 0 0ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ nextStrategy is STANDARD when no failing test failed in an earlier attempt 0ms
     ✓ nextStrategy is STANDARD for a round with no failing tests after an earlier PIVOT round 0ms
     ✓ nextStrategy is PIVOT when a failing test failed in one earlier attempt 0ms
     ✓ nextStrategy is FINAL when a failing test failed in two earlier attempts 0ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 0ms
     ✓ repeats read the rows of earlier runs of the workflow 0ms
     ✓ a row without failedTests counts as no repeat 1ms
     ✓ a group's repeats read only that group's gate rows 1ms
     ✓ route prints repeatTests with the repeated tests only 0ms
     ✓ a group gate row from an older attempt gives STANDARD and no repeat tests 0ms
     ✓ a gate row from an earlier run gives STANDARD when the active run has no gate row 0ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 9ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 21ms
     ✓ status resume prints gateRerun false when another question is undecided 8ms
     ✓ status resume prints gateRerun false for a closed pause 8ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 7ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 14ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 17ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 14ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 14ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 14ms
     ✓ status resume prints gateRerun false with no active run 7ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 7ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 13ms
     ✓ a debug run past Step 3 with no readable test round exits 4 7ms
     ✓ another workflow prints null test round fields 6ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 1ms
   ✓ bkit status route --prompt-file (debug Step 1) (12)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 7ms
     ✓ a resumed run keeps its attempt number 7ms
     ✓ fix rounds used up across runs (debug.fix.maxAttempts) enter SOAK 7ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 13ms
     ✓ [soak] and [repro] in the prompt 7ms
     ✓ a resumed run that soaked continues in SOAK 7ms
     ✓ soak rows of a finished run do not force SOAK on the next run 7ms
     ✓ an escalation recorded only in workflow-meta survives a resume 7ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 14ms
     ✓ finds status.jsonl from --fid and --month 58ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 1ms
     ✓ a missing prompt file is a usage error 0ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 13ms
     ✓ reads publish.local on LOCAL without a token 7ms
     ✓ coerces publish false to true on a non-LOCAL runtime 6ms
     ✓ accepts --prompt-file with --workflow=build 6ms
     ✓ ignores publish=maybe and falls through to config 6ms
     ✓ refuses publish without a runtime-resolved row 6ms
     ✓ prints publishSource for token, local, remote and coerced 30ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 1ms
     ✓ exits 4 naming a field that holds another value 0ms
     ✓ an expected field is also required: missing exits 4 0ms
     ✓ checks a step field with --step, and refuses an unknown field 0ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 0ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 0ms
     ✓ --debug-attempt=run records the active run's number 0ms
     ✓ meta refuses --plan-source 0ms
     ✓ rejects ["--debug-mode=TURBO"] 0ms
     ✓ rejects ["--push-mode=REMOTE"] 0ms
     ✓ rejects ["--debug-attempt=0"] 0ms
     ✓ rejects [] 0ms
     ✓ never starts a log 0ms
   ✓ bkit status row (8)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 1ms
     ✓ refuses the engine-only types decision-counts and decision-answer 0ms
     ✓ refuses --type=auto-decision and names bkit decisions record 0ms
     ✓ refuses ["--type=step-done"] 0ms
     ✓ refuses ["--type=Ship_Gate"] 0ms
     ✓ refuses ["--type=x","--field=at=now"] 0ms
     ✓ refuses ["--type=x","--field=Bad=1"] 0ms
     ✓ never starts a log (exit 3) 0ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 35ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 31ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 50ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 45ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 13ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 25ms
   ❯ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 84ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 66ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 66ms
     ✓ still accepts a status file named through a linked alias of the checkout 50ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 34ms
     ✓ writes no absolute checkout path into the run's committed invocation event 70ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 101ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 125ms
     × a standalone invocation named for a shipped subagent without --agent is refused 28ms
     ✓ registers the no-plan conversion step 31ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status invocation > a standalone invocation named for a shipped subagent without --agent is refused
AssertionError: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/status.test.ts:2066:27
    2064|       root,
    2065|     );
    2066|     expect(bare.code).not.toBe(0);
       |                           ^
    2067|     expect(bare.json?.invocation).toBeUndefined();
    2068|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 114 passed (115)
   Start at  15:57:40
   Duration  1.63s (tests 90%, import 6%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-mDIK6l/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
