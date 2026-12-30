Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/793-search-ledger-rows-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query --terms counts the rows of earlier pages in the notice of a later page" | red | failure: expected '> [bkit] TRUNCATED — kept 20 of 48 ma…' to contain 'kept 40 of 48 matching lines' |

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

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (174 tests | 1 failed) 8210ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 93ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 81ms
     ✓ brand-new untracked ledger is staged and committed 69ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 71ms
     ✓ path containing a space is staged and committed 64ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 62ms
     ✓ staging failure: exit 4 and no commit is created, no false success 55ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 73ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 40ms
     ✓ a --month that is not six digits is refused and commits nothing 33ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 77ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 59ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 51ms
     ✓ --mode=stage stages the sweep but creates no commit 54ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 163ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 80ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 74ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 42ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 42ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 43ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 15ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 14ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 15ms
     ✓ root that is not a directory or not a repo exits 3 4ms
     ✓ --root defaults to the working directory 51ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 81ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 72ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 70ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 95ms
     ✓ commits a deleted literal file and a filename beginning with two dots 114ms
     ✓ commits a new dangling symlink as one file 70ms
     ✓ refuses removed directories and staged directory replacements without changing the index 62ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 82ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 28ms
     ✓ a path outside the checkout exits 6 with nothing committed 34ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 67ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 35ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 105ms
     ✓ --path records its commit on the run's record, like every other commit mode 137ms
     ✓ a recorded ledger commits only the rows the run appended 149ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 176ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 144ms
     ✓ commitBookkeeping refuses when a recorded path changed 86ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 100ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 103ms
     ✓ under --mode=commit counts the squashed paths as something to commit 110ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 63ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 49ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 65ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 48ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 37ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 33ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 33ms
     ✓ carries untracked ledgers too 32ms
     ✓ keeps rows on separate lines when the destination has no final newline 35ms
     ✓ src that is not a git repo exits 3 4ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 63ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 85ms
     ✓ a source file in the range: exit 7, path listed 62ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 47ms
     ✓ only-bookkeeping refuses --month=* from the command line 44ms
     ✓ another FID's plan file in the range: exit 7 67ms
     ✓ from not an ancestor of to: exit 7 58ms
     ✓ unknown commit exits 3; a missing flag exits 2 39ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 0ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 0ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 1ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 29ms
     ✓ append keeps a row's own repo 23ms
     ✓ append refuses a supplied ts 20ms
     ✓ append refuses a supplied schema or bkit 26ms
     ✓ append refuses a flat top-level field the top section moved into by 21ms
     ✓ append writes nothing when one row is invalid 24ms
     ✓ append refuses a row whose kind is not the ledger's 18ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 26ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 31ms
     ✓ append bumps a round-second mint 25ms
     ✓ append refuses an empty rows file 17ms
     ✓ append refuses an unknown or issues ledger 17ms
     ✓ append refuses a writer not listed for the kind 65ms
     ✓ append starts a new line when the ledger lacks its final newline 24ms
     ✓ append creates the ledger and its directory 22ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 24ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 30ms
     ✓ append replaces a supplied firstTs / updates with the computed values 23ms
     ✓ append continues the count from a compacted winner 24ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 26ms
     ✓ append writes status OPEN on a friction row given none 26ms
     ✓ append writes status OPEN on a deferral row given none 23ms
     ✓ append writes status OPEN on a failure row given none 25ms
     ✓ append keeps a given status next to a defaulted one 24ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 837ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 20ms
     ✓ --ledger narrows the run to one ledger 4ms
     ✓ --dry-run counts without writing 5ms
     ✓ a second run changes nothing 8ms
     ✓ refuses an unknown --ledger with a usage error 1ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 10ms
     ✓ prints zero totals and no ledger rows for a report with no findings 1ms
     ✓ lands a finding on an open row another workflow wrote, keeping that row's fields 1ms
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
     ✓ triage keeps a low-severity deferral exempt 28ms
     ✓ triage keeps an out-of-goal deferral exempt 37ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 25ms
     ✓ triage keeps an own-cycle deferral exempt 32ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 50ms
     ✓ triage marks an unjustified deferral lazy 37ms
     ✓ triage writes an unjustified row with a minted ts 38ms
     ✓ triage writes no row for a closed deferral 28ms
     ✓ triage reports an adjudicated unjustified row outside exempt 28ms
     ✓ triage ignores another feature's deferral rows 33ms
     ✓ triage writes nothing when the FID has no deferral row 34ms
     ✓ triage refuses a plan with no task blocks 41ms
     ✓ triage refuses a plan whose task blocks do not parse 38ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 34ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 34ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 120ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 71ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 90ms
     ✓ lands a standalone corrected candidate and reports the spend 56ms
     ✓ the correction-events file has mode 0600 55ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 54ms
     ✓ issues the same operation for rows whose keys are reordered 55ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 17ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 15ms
     ✓ query --brief leaves out a field the stored row does not carry 17ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 14ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 13ms
     ✓ a negative --cursor offset is refused 15ms
     ✓ marks a page with a next cursor as not clean 14ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 18ms
   ❯ bkit ledgers query --terms (5)
     ✓ query --terms returns the strongest 40 rows with a notice naming the total 16ms
     ✓ query --terms searches the knowledge, decisions, deferrals and failures ledgers 15ms
     ✓ query --terms pages on and refuses a cursor cut with other words 18ms
     × query --terms counts the rows of earlier pages in the notice of a later page 26ms
     ✓ query --terms without a word says it needs one 15ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 38ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 27ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 32ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 28ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 81ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 21ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 44ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 50ms
     ✓ is invisible to the record listing and removes by fid 53ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 43ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 36ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 17ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 18ms
   ✓ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     ✓ query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 15ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 144ms
     ✓ real ledger append refuses supplied attribution without changing bytes 124ms
     ✓ a decision appended without --invocation is not attributed to the owner 23ms
     ✓ a decision row appended without --invocation is never stamped decided.by owner 21ms
     ✓ an agent revision of an owner decision key is refused before any write 75ms
     ✓ a decisions-corrector revision through its own standalone invocation is never stamped owner 18ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 71ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 45ms
       ✓ real appended decision revisions reach only their run summary after resume 212ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers query --terms > query --terms counts the rows of earlier pages in the notice of a later page
AssertionError: expected '> [bkit] TRUNCATED — kept 20 of 48 ma…' to contain 'kept 40 of 48 matching lines'

- Expected
+ Received

- kept 40 of 48 matching lines
+ > [bkit] TRUNCATED — kept 20 of 48 matching lines, strongest term-overlap first.
+ > Dropped content was NOT read. Its absence is not evidence.
+

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3539:32
    3537|     expect(second.code, second.err).toBe(0);
    3538|     expect(second.json.rows).toHaveLength(20);
    3539|     expect(second.json.notice).toContain("kept 40 of 48 matching lines…
       |                                ^
    3540|
    3541|     const last = await page(`--cursor=${second.json.nextCursor}`);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 173 passed (174)
   Start at  05:27:31
   Duration  8.85s (tests 94%, transform 3%, import 3%)

JUNIT report written to /tmp/bkit-test-report-OezbIh/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
