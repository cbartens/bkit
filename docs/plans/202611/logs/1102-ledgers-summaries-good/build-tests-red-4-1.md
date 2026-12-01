Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202611/1102-ledgers-summaries-good-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/comply.test.ts` "buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS" | red | failure: expected 1163.6979580000002 to be less than 500 |
| 10 | `.bkit/core/engine/commands/workflow/audit-report.test.ts` "auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS" | red | failure: expected 3362.387583 to be less than 500 |
| 10 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS" | red | failure: expected 1702.2545419999988 to be less than 500 |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/comply.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/comply.test.ts

Found 0 warnings and 0 errors.
Finished in 116ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/comply.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/comply.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/commands/comply.test.ts (46 tests | 1 failed) 1817ms
   ✓ ruleNoMirrorEdit (9)
     ✓ returns null when no mirror paths are in the diff 1ms
     ✓ flags a .claude/agents/ edit 0ms
     ✓ flags a .cursor/commands/ edit 0ms
     ✓ flags a .opencode/agents/ edit 0ms
     ✓ does NOT flag .claude/hooks/ (not a mirror dir) 0ms
     ✓ does NOT flag .claude/settings.json 0ms
     ✓ returns null on empty diff 0ms
     ✓ is deterministic — same inputs yield same output 0ms
     ✓ includes ALL mirrored paths in evidence 0ms
   ✓ ruleSkipCiNotHead (5)
     ✓ returns null for non-ship phases (design) 0ms
     ✓ returns null for non-ship phases (build) 0ms
     ✓ returns null for ship phase when HEAD has no [skip ci] 0ms
     ✓ flags ship phase when HEAD carries [skip ci] 0ms
     ✓ is deterministic — same inputs yield same output 0ms
   ✓ runGrader (6)
     ✓ returns empty violations when all rules pass 0ms
     ✓ flags no-mirror-edit when a mirror path is in the diff 0ms
     ✓ flags skip-ci-not-head for ship phase with [skip ci] HEAD 0ms
     ✓ can return multiple violations in one run 0ms
     ✓ is deterministic — same inputs always yield same violations 0ms
     ✓ returns empty array on grader internal error (fail-open) 0ms
   ✓ buildComplianceRows (9)
     ✓ emits one row per rule (no-mirror-edit + skip-ci-not-head = 2) 0ms
     ✓ every row carries kind:'compliance' 0ms
     ✓ rows leave the top section ledgers append fills (schema, ts, repo, bkit) unset 0ms
     ✓ failing violation produces verdict:'fail' row for that rule 0ms
     ✓ passing rule produces verdict:'pass' row with no evidence 0ms
     ✓ rows carry the workflow and step in by 0ms
     ✓ rows carry run.parentSha 0ms
     ✓ JSON.stringify of each row is valid NDJSON line (no newlines inside) 0ms
     ✓ buildComplianceRows writes a one-sentence summary per rule row 0ms
   ✓ formatComplianceSummary (4)
     ✓ returns empty string when no violations 0ms
     ✓ contains rule ID in the summary text 0ms
     ✓ marks the summary as advisory (never blocks) 0ms
     ✓ contains Compliance Violations header 0ms
   ✓ appendComplianceRows (5)
     ✓ appends one NDJSON line per row to .bkit/stats.jsonl, with the top section filled 20ms
     ✓ appends to an existing file rather than truncating it 15ms
     ✓ writes nothing and returns false when rows is empty 1ms
     ✓ fails open: logs and does not throw when the write target is invalid 1ms
     ✓ fails open on a row ledgers append refuses, writing nothing 9ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ appends one compliance row per rule and returns the violations 66ms
     ✓ stamps HEAD as run.parentSha and close-gate as by.step by default 65ms
     ✓ stamps the given run's parentSha and step, so the rows join the close's other rows 59ms
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 150ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 138ms
     ✓ passes every rule on a clean head 60ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 64ms
   ❯ buildComplianceRows — linear-time whitespace sanitization (1)
     × buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS 1166ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/comply.test.ts > buildComplianceRows — linear-time whitespace sanitization > buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS
AssertionError: expected 1163.6979580000002 to be less than 500
 ❯ .bkit/core/engine/commands/comply.test.ts:612:23
    610|     const elapsedMs = performance.now() - start;
    611|
    612|     expect(elapsedMs).toBeLessThan(500);
       |                       ^
    613|     const skipCiRow = rows.find((r) => r.rule.id === "skip-ci-not-head…
    614|     expect(skipCiRow.summary).toBe(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
   Start at  19:08:16
   Duration  1.94s (tests 97%, transform 1%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-XErxDp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/audit-report.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/audit-report.test.ts

Found 0 warnings and 0 errors.
Finished in 63ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/audit-report.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/audit-report.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests | 1 failed) 3375ms
   ✓ parseAuditReport (7)
     ✓ reads IDs, severities, titles and keys from the Findings table 2ms
     ✓ reads the key of a row another workflow wrote 0ms
     ✓ refuses a row with an empty key, naming its ID 0ms
     ✓ refuses a row with an empty severity, naming its ID 0ms
     ✓ reads a row whose Evidence cell holds a backslash 0ms
     ✓ reads a lone short None row as no finding 0ms
     ✓ refuses a row whose Location is not path:line, naming its ID 1ms
   ✓ auditLedgerRows (1)
     ✓ auditLedgerRows backfills summary when carrying an older summaryless failure row 0ms
   ✓ auditLedgerRows — multiline summary and title sanitization (1)
     ✓ auditLedgerRows replaces multiline prior summary and sanitizes title newlines so rows pass validate 5ms
   ❯ auditLedgerRows — linear-time whitespace sanitization (1)
     × auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS 3365ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/audit-report.test.ts > auditLedgerRows — linear-time whitespace sanitization > auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS
AssertionError: expected 3362.387583 to be less than 500
 ❯ .bkit/core/engine/commands/workflow/audit-report.test.ts:362:23
    360|     const elapsedMs = performance.now() - start;
    361|
    362|     expect(elapsedMs).toBeLessThan(500);
       |                       ^
    363|     expect(rows).toHaveLength(1);
    364|     expect(rows[0]).toMatchObject({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
   Start at  19:08:18
   Duration  3.46s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jUsnfF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

Found 0 warnings and 0 errors.
Finished in 86ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1102-ledgers-summaries-good

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (154 tests | 1 failed) 11331ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 107ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 96ms
     ✓ brand-new untracked ledger is staged and committed 92ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 86ms
     ✓ path containing a space is staged and committed 88ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 76ms
     ✓ staging failure: exit 4 and no commit is created, no false success 71ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 95ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 52ms
     ✓ a --month that is not six digits is refused and commits nothing 47ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 96ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 71ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 64ms
     ✓ --mode=stage stages the sweep but creates no commit 79ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 283ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 137ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 133ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 71ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 72ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 97ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 63ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 27ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 38ms
     ✓ root that is not a directory or not a repo exits 3 7ms
     ✓ --root defaults to the working directory 94ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 141ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 152ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 137ms
   ✓ bkit ledgers commit --path (5)
     ✓ commits the named path alone, leaving every other change in the tree 140ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 64ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 38ms
     ✓ a path outside the checkout exits 6 with nothing committed 52ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 82ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 55ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 169ms
     ✓ --path records its commit on the run's record, like every other commit mode 148ms
     ✓ a recorded ledger commits only the rows the run appended 216ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 255ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 227ms
     ✓ commitBookkeeping refuses when a recorded path changed 117ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 163ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 160ms
     ✓ under --mode=commit counts the squashed paths as something to commit 149ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 94ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 62ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 90ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 70ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 50ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 43ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 44ms
     ✓ carries untracked ledgers too 45ms
     ✓ keeps rows on separate lines when the destination has no final newline 49ms
     ✓ src that is not a git repo exits 3 5ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 101ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 116ms
     ✓ a source file in the range: exit 7, path listed 85ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 58ms
     ✓ only-bookkeeping refuses --month=* from the command line 61ms
     ✓ another FID's plan file in the range: exit 7 87ms
     ✓ from not an ancestor of to: exit 7 80ms
     ✓ unknown commit exits 3; a missing flag exits 2 52ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 0ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 0ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 0ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 36ms
     ✓ append keeps a row's own repo 32ms
     ✓ append refuses a supplied ts 23ms
     ✓ append refuses a supplied schema or bkit 32ms
     ✓ append refuses a flat top-level field the top section moved into by 34ms
     ✓ append writes nothing when one row is invalid 33ms
     ✓ append refuses a row whose kind is not the ledger's 24ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 46ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 41ms
     ✓ append bumps a round-second mint 36ms
     ✓ append refuses an empty rows file 20ms
     ✓ append refuses an unknown or issues ledger 17ms
     ✓ append refuses a writer not listed for the kind 52ms
     ✓ append starts a new line when the ledger lacks its final newline 34ms
     ✓ append creates the ledger and its directory 35ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 32ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 46ms
     ✓ append replaces a supplied firstTs / updates with the computed values 32ms
     ✓ append continues the count from a compacted winner 32ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 32ms
     ✓ append writes status OPEN on a friction row given none 32ms
     ✓ append writes status OPEN on a deferral row given none 35ms
     ✓ append writes status OPEN on a failure row given none 33ms
     ✓ append keeps a given status next to a defaulted one 34ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 867ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 26ms
     ✓ --ledger narrows the run to one ledger 5ms
     ✓ --dry-run counts without writing 5ms
     ✓ a second run changes nothing 8ms
     ✓ refuses an unknown --ledger with a usage error 0ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 6ms
     ✓ prints zero totals and no ledger rows for a report with no findings 0ms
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
   ✓ bkit ledgers triage (12)
     ✓ triage keeps a low-severity deferral exempt 51ms
     ✓ triage keeps an own-cycle deferral exempt 40ms
     ✓ triage marks an unjustified deferral lazy 58ms
     ✓ triage writes an unjustified row with a minted ts 52ms
     ✓ triage writes no row for a closed deferral 39ms
     ✓ triage reports an adjudicated unjustified row outside exempt 39ms
     ✓ triage ignores another feature's deferral rows 53ms
     ✓ triage writes nothing when the FID has no deferral row 40ms
     ✓ triage refuses a plan with no task blocks 56ms
     ✓ triage refuses a plan whose task blocks do not parse 57ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 53ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 54ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 159ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 110ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 113ms
     ✓ lands a standalone corrected candidate and reports the spend 74ms
     ✓ the correction-events file has mode 0600 77ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 73ms
     ✓ issues the same operation for rows whose keys are reordered 74ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 19ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 18ms
     ✓ query --brief leaves out a field the stored row does not carry 19ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 20ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 18ms
     ✓ a negative --cursor offset is refused 21ms
     ✓ marks a page with a next cursor as not clean 19ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 18ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 58ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 37ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 41ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 38ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 119ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 27ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 54ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 63ms
     ✓ is invisible to the record listing and removes by fid 66ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 58ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 50ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 18ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 17ms
   ❯ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     × query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 1723ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > bkit ledgers query --brief — linear-time stats fallback sanitization > query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS
AssertionError: expected 1702.2545419999988 to be less than 500
 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:3745:23
    3743|
    3744|     expect(res.code).toBe(0);
    3745|     expect(elapsedMs).toBeLessThan(500);
       |                       ^
    3746|     expect(res.json.rows).toHaveLength(1);
    3747|     expect(res.json.rows[0].summary).toBe(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 153 passed (154)
   Start at  19:08:23
   Duration  11.55s (tests 99%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-s2qsdQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
