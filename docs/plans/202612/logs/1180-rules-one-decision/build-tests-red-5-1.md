Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append records step and goal in decided" | taken-over | taken over from TASK 5 and passing after its rewrite: changed hands, not proven failing |
| 19 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real ledger append refuses supplied attribution without changing bytes" | taken-over | taken over from TASK 5 and passing after its rewrite: changed hands, not proven failing |
| 20 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real appended decision revisions reach only their run summary after resume" | taken-over | taken over from TASK 5 and passing after its rewrite: changed hands, not proven failing |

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

 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (165 tests) 30254ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 896ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 376ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 334ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 308ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 441ms
     ✓ commits a deleted literal file and a filename beginning with two dots 502ms
     ✓ commits a new dangling symlink as one file 309ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 330ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 303ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 462ms
     ✓ --path records its commit on the run's record, like every other commit mode 593ms
     ✓ a recorded ledger commits only the rows the run appended 519ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 635ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 544ms
     ✓ commitBookkeeping refuses when a recorded path changed 312ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 416ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 557ms
     ✓ under --mode=commit counts the squashed paths as something to commit 741ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 487ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 366ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1908ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 387ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 440ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 401ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 391ms
     ✓ is invisible to the record listing and removes by fid 314ms
   ✓ bkit ledgers append --ledger=decisions provenance (5)
     ✓ append records step and goal in decided 595ms
     ✓ real ledger append refuses supplied attribution without changing bytes 563ms
     ✓ Integration: append to the run summary (1)
       ✓ real appended decision revisions reach only their run summary after resume 1062ms

 Test Files  1 passed (1)
      Tests  165 passed (165)
   Start at  13:40:37
   Duration  30.77s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-uMM9Ju/junit.xml
```
