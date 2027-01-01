Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1003-ship-merge-gate-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/runs.test.ts` "exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |
| 6 | `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` "one count covers refusals and failed merges: the workflow holds no routing block of its own" | taken-over | taken over from TASK 4 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/runs.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/runs.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/runs.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/runs.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (237 tests) 61479ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1664ms
   ✓ preserves the requested event for selected-workflow verification 748ms
   ✓ requires selected other-workflow success at the exact pushed head 2742ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2698ms
     ✓ saves the failed job count without the capstone job 670ms
     ✓ a CI selection keeps the failed job names, capstone left out 1670ms
     ✓ counts the capstone job when it is the only failed job 511ms
     ✓ saves no failed job count when no job failed 361ms
     ✓ filters branch and PR discovery by configured workflow and exact head 769ms
     ✓ freezes explicit workflow run attempt and all failed job pages 306ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 5064ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 517ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 803ms
   ✓ bkit runs gate (78)
     ✓ refuses green CI when dev advanced beyond the validated code head 2033ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1391ms
     ✓ checks the named repository base and fails closed on missing evidence 459ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 341ms
     ✓ rejects MCP capstone jobs belonging to another run 433ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 445ms
     ✓ --fetch refreshes origin/<branch> before gating 485ms
     ✓ runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes 1766ms
     ✓ runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless 2612ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1125ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 468ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 461ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 529ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 889ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 407ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 340ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 369ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 451ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 491ms
     ✓ CLI: verdict JSON, body scan, exit codes 477ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 302ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 755ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 551ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 636ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 516ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 333ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1250ms
   ✓ bkit runs revalidate (8)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 322ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1043ms
     ✓ runs revalidate exit 21 emits next and limitNext against ship.merge limit 305ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 595ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 375ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 369ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1154ms

 Test Files  1 passed (1)
      Tests  237 passed (237)
   Start at  23:46:48
   Duration  62.46s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zMvMkc/junit.xml
```

## Lint output — `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1003-ship-merge-gate

 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 19ms

 Test Files  1 passed (1)
      Tests  38 passed (38)
   Start at  23:47:52
   Duration  342ms (setup 43%, tests 28%, import 12%, transform 11%, worker 5%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lWWD7O/junit.xml
```
