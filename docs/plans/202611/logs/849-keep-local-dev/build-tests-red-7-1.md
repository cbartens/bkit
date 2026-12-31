Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a fast-forward of dev between the read and the commit keeps the landed file" | red | failure: expected [ 'z.txt' ] to deeply equal [] |
| 14 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a fast-forward of dev during a re-trigger commit keeps the landed file" | red | failure: expected [ 'z.txt' ] to deeply equal [] |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a debug run in place on dev leaves the localDev report to its push" | red | failure: expected { row: { …(5) }, …(15) } to have property "localDev" with value null |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (171 tests | 2 failed) 9458ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 99ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 84ms
     ✓ brand-new untracked ledger is staged and committed 71ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 67ms
     ✓ path containing a space is staged and committed 69ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 67ms
     ✓ staging failure: exit 4 and no commit is created, no false success 59ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 80ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 42ms
     ✓ a --month that is not six digits is refused and commits nothing 39ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 88ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 67ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 60ms
     ✓ --mode=stage stages the sweep but creates no commit 64ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 195ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 99ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 97ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 54ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 60ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 54ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 15ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 18ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 17ms
     ✓ root that is not a directory or not a repo exits 3 5ms
     ✓ --root defaults to the working directory 60ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 99ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 87ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 83ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 106ms
     ✓ commits a deleted literal file and a filename beginning with two dots 134ms
     ✓ commits a new dangling symlink as one file 94ms
     ✓ refuses removed directories and staged directory replacements without changing the index 72ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 88ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 28ms
     ✓ a path outside the checkout exits 6 with nothing committed 41ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 80ms
   ❯ commitOwnSet (3)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 38ms
     × a fast-forward of dev between the read and the commit keeps the landed file 199ms
     × a fast-forward of dev during a re-trigger commit keeps the landed file 154ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 126ms
     ✓ --path records its commit on the run's record, like every other commit mode 168ms
     ✓ a recorded ledger commits only the rows the run appended 168ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 207ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 185ms
     ✓ commitBookkeeping refuses when a recorded path changed 107ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 126ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 130ms
     ✓ under --mode=commit counts the squashed paths as something to commit 133ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 75ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 51ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 79ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 58ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 44ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 34ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 39ms
     ✓ carries untracked ledgers too 32ms
     ✓ keeps rows on separate lines when the destination has no final newline 37ms
     ✓ src that is not a git repo exits 3 5ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 73ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 89ms
     ✓ a source file in the range: exit 7, path listed 67ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 45ms
     ✓ only-bookkeeping refuses --month=* from the command line 42ms
     ✓ another FID's plan file in the range: exit 7 64ms
     ✓ from not an ancestor of to: exit 7 63ms
     ✓ unknown commit exits 3; a missing flag exits 2 45ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 0ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 0ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 1ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 33ms
     ✓ append keeps a row's own repo 27ms
     ✓ append refuses a supplied ts 21ms
     ✓ append refuses a supplied schema or bkit 27ms
     ✓ append refuses a flat top-level field the top section moved into by 22ms
     ✓ append writes nothing when one row is invalid 26ms
     ✓ append refuses a row whose kind is not the ledger's 18ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 24ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 35ms
     ✓ append bumps a round-second mint 23ms
     ✓ append refuses an empty rows file 15ms
     ✓ append refuses an unknown or issues ledger 14ms
     ✓ append refuses a writer not listed for the kind 65ms
     ✓ append starts a new line when the ledger lacks its final newline 26ms
     ✓ append creates the ledger and its directory 25ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 21ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 34ms
     ✓ append replaces a supplied firstTs / updates with the computed values 24ms
     ✓ append continues the count from a compacted winner 24ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 24ms
     ✓ append writes status OPEN on a friction row given none 26ms
     ✓ append writes status OPEN on a deferral row given none 22ms
     ✓ append writes status OPEN on a failure row given none 24ms
     ✓ append keeps a given status next to a defaulted one 23ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 886ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 24ms
     ✓ --ledger narrows the run to one ledger 6ms
     ✓ --dry-run counts without writing 6ms
     ✓ a second run changes nothing 9ms
     ✓ refuses an unknown --ledger with a usage error 1ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 11ms
     ✓ prints zero totals and no ledger rows for a report with no findings 1ms
     ✓ lands a finding on an open row another workflow wrote, keeping that row's fields 2ms
     ✓ keeps the other row's severity when the audit rates the finding lower 1ms
     ✓ replaces its own earlier note on another workflow's row, never stacking a second one 1ms
     ✓ refuses a Key that names no row of the failures ledger, naming the finding's ID 1ms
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
     ✓ triage keeps a low-severity deferral exempt 37ms
     ✓ triage keeps an out-of-goal deferral exempt 38ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 32ms
     ✓ triage keeps an own-cycle deferral exempt 29ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 53ms
     ✓ triage marks an unjustified deferral lazy 39ms
     ✓ triage writes an unjustified row with a minted ts 42ms
     ✓ triage writes no row for a closed deferral 29ms
     ✓ triage reports an adjudicated unjustified row outside exempt 27ms
     ✓ triage ignores another feature's deferral rows 41ms
     ✓ triage writes nothing when the FID has no deferral row 30ms
     ✓ triage refuses a plan with no task blocks 41ms
     ✓ triage refuses a plan whose task blocks do not parse 38ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 39ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 46ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 140ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 77ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 107ms
     ✓ lands a standalone corrected candidate and reports the spend 62ms
     ✓ the correction-events file has mode 0600 65ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 64ms
     ✓ issues the same operation for rows whose keys are reordered 80ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 21ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 15ms
     ✓ query --brief leaves out a field the stored row does not carry 18ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 19ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 17ms
     ✓ a negative --cursor offset is refused 17ms
     ✓ marks a page with a next cursor as not clean 16ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 19ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 47ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 31ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 32ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 31ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 83ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 25ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 45ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 53ms
     ✓ is invisible to the record listing and removes by fid 54ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 44ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 37ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 17ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 16ms
   ✓ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     ✓ query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 17ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 148ms
     ✓ real ledger append refuses supplied attribution without changing bytes 126ms
     ✓ a decision appended without --invocation is not attributed to the owner 23ms
     ✓ a decision row appended without --invocation is never stamped decided.by owner 25ms
     ✓ an agent revision of an owner decision key is refused before any write 81ms
     ✓ a decisions-corrector revision through its own standalone invocation is never stamped owner 19ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 86ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 50ms
       ✓ real appended decision revisions reach only their run summary after resume 242ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > commitOwnSet > a fast-forward of dev between the read and the commit keeps the landed file
AssertionError: expected [ 'z.txt' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "z.txt",
+ ]

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:866:34
    864|     const { made, landed } = fastForwardBeforeCommit(() => commitOwnSe…
    865|
    866|     expect(lostFiles(r, landed)).toEqual([]);
       |                                  ^
    867|     expect(wrongWith(r, made, { landed, before, own: ".bkit/issues.jso…
    868|     // A commit holds the run's row and not the one dirty before the r…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > commitOwnSet > a fast-forward of dev during a re-trigger commit keeps the landed file
AssertionError: expected [ 'z.txt' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "z.txt",
+ ]

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:886:34
    884|     );
    885|
    886|     expect(lostFiles(r, landed)).toEqual([]);
       |                                  ^
    887|     expect(wrongWith(r, made, { landed, before, own: "" })).toEqual([]…
    888|     expect(fs.existsSync(path.join(r, ".git/index.lock"))).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 169 passed (171)
   Start at  10:37:06
   Duration  10.22s (tests 94%, import 3%, transform 3%)

JUNIT report written to /tmp/bkit-test-report-kDx6y6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (223 tests | 1 failed) 77214ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 132ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 378ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 72ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 123ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 59ms
     ✓ writes no limits for a workflow with no ask point 73ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 64ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 96ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 95ms
       ✓ a new run in the same chat gets its own session row 99ms
       ✓ names the host with no session field when the host sets no chat-id variable 61ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 72ms
       ✓ workflows start writes a session row with platform unknown when no host is found 70ms
       ✓ a run resumed in another host gets a second session row naming that host 79ms
     ✓ opens the next run after a finished one, and after another workflow's run 80ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 75ms
     ✓ design / plan / build / debug book in the current worktree 74ms
     ✓ refuses when the lock is live, writing no row 60ms
     ✓ --lock-held checks the lock is ours 77ms
     ✓ rejects an unknown workflow 37ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 74ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 132ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 57ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 54ms
     ✓ an OPEN decision of an earlier run never resurfaces 89ms
     ✓ an OPEN decision mid-build prints its header fields 58ms
     ✓ openDecision carries the Gate header 58ms
     ✓ openDecision carries the Source changed header 53ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 52ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 109ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 54ms
     ✓ openDecision gate is null without the header 58ms
     ✓ openDecision gate ignores a Gate line below the header 58ms
     ✓ reads Test attempt from a tests pause 59ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 175ms
     ✓ handover --post without --question leaves bkit:question unset 101ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 142ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 96ms
     ✓ fail --post drops bkit:question when adding bkit:failed 94ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 319ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 141ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 183ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 928ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 300ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 73ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 151ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 296ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 768ms
     ✓ waiting locates the feature build from main for ship and debug 342ms
     ✓ waiting exits 0 for a completed or failed run 131ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 79ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 235ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 214ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 342ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 80ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 86ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 103ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 73ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 157ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 113ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 153ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 284ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 73ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 149ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 73ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 221ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 107ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 74ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 180ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 167ms
   ✓ bkit workflows handover (69)
     ✓ --push commits and pushes the record on the feature branch without a handover 161ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 161ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 190ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 187ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 135ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 73ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 63ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 520ms
     ✓ --flush with nothing to record commits and pushes nothing 203ms
     ✓ --flush carries the named worktree's logs into the dev commit 526ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 438ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 487ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 461ms
     ✓ closePr titles the PR by the record it carries 458ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11086ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 796ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 884ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 544ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 437ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 434ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 461ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 545ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 756ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10875ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 527ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 603ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 972ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 689ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 556ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 604ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 640ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 592ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 526ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 589ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 544ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 768ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 759ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 815ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 528ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 509ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 760ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 516ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 541ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 149ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 113ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 140ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 140ms
       ✓ --ref, no push → route stop, no message 85ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 105ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 509ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 584ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 484ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 881ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 488ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 449ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 759ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 525ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 524ms
     ✓ abort-mode --push on a feature branch emits localDev null 240ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 489ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 480ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 516ms
     ✓ --push on dev never carries a row whose references name another feature 497ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 506ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1004ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 415ms
     ✓ --push commits in the named worktree, not the checkout it runs from 203ms
     ✓ rejects --push with --flush, and --flush outside ship 47ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1312ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 38ms
     ✓ exits 12 when there is no versioned draft 38ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 38ms
     ✓ stamps the anchor from the runtime-resolved base commit 53ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 62ms
     ✓ promote copies the plan only 40ms
     ✓ rejects a workflow other than design or plan 34ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 67ms
     ✓ names the branch, not the remote-tracking ref, in each URL 62ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 169ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 84ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 68ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 65ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 276ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 91ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 298ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 112ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 97ms
     ✓ a second run's record does not let this FID's close commit 126ms
     ✓ record is present after workflows close and before the push 283ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 537ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 523ms
       ✓ a run closed by workflow-failed keeps no parked copy 522ms
       ✓ a run closed by workflow-done keeps no parked copy 529ms
       ✓ a FAILED run gets no row 524ms
       ✓ a DONE run gets no row 513ms
     ✓ failed handover from dev removes the record and keeps recorded paths 535ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 60ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 56ms
     ✓ a run with no issue holds the prompt alone 54ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 130ms
     ✓ --plan is appended when the file exists and skipped when it does not 77ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 115ms
     ✓ a missing prompt file exits 13 51ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 75ms
     ✓ a grill file that was never appended is appended once, after a blank line 54ms
     ✓ a workflow with no grill file writes exactly the sections 76ms
   ❯ bkit workflows close --final-return (12)
     ✓ a build close re-observes local dev and adds its line to finalReturn 393ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 349ms
     × a debug run in place on dev leaves the localDev report to its push 481ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 659ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 288ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 212ms
     ✓ puts each --line after the summary, in flag order 198ms
     ✓ refuses --final-return without --summary-file 43ms
     ✓ --summary prints the file and keeps a copy in --outbox 214ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 222ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 38ms
     ✓ a missing summary file exits 13 before anything is written 38ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 56ms
     ✓ a folder outside the outbox sessions folder is kept 55ms
     ✓ without --session-dir prints no sessionRemoved 57ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 26ms
     ✓ lists ship-failure rows from a run started before their removal 9ms
     ✓ counts an assumed item in an engine file once 23ms
     ✓ summary is FAIL when a plan task is not done 10ms
     ✓ summary is CONCERNS when a deferral was written 8ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 9ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 8ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 9ms
     ✓ summary recommends /bkit-debug on FAIL 12ms
     ✓ summary reports the last attempt 6ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 6ms
     ✓ a design summary carries the organised design's open questions 7ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 7ms
     ✓ ship rolls up choice rows written after a resumed ship run started 6ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 6ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 6ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 70ms
     ✓ a resumed start with another session keeps the run's first link 101ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 72ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 467ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 145ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 341ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 147ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 398ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 122ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 82ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 156ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 119ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 145ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 177ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 67ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close --final-return > a debug run in place on dev leaves the localDev report to its push
AssertionError: expected { row: { …(5) }, …(15) } to have property "localDev" with value null

- Expected:
null

+ Received:
{
  "ahead": 2,
  "behind": 0,
  "from": "7727fed2384de7459db6d2c60f12d63b0178d599",
  "installed": null,
  "line": "Local dev: not moved — 2 ahead of origin/dev. See them with git log --oneline origin/dev..dev, then bring local dev level by hand.",
  "reason": null,
  "state": "ahead",
  "target": "d6f382109116dd1f4153e306793013d5785265a4",
  "to": "7727fed2384de7459db6d2c60f12d63b0178d599",
}

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5424:25
    5422|
    5423|     expect(closed.code, closed.err).toBe(0);
    5424|     expect(closed.json).toHaveProperty("localDev", null);
       |                         ^
    5425|     expect(closed.json.finalReturn).not.toContain("Local dev:");
    5426|     const gitCalls = fs.readFileSync(calls, "utf-8").split("\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 222 passed (223)
   Start at  10:37:19
   Duration  77.95s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-gJVhmD/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
