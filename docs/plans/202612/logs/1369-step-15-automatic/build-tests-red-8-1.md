Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 28 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "preserves sibling file replay results when another file in the same preFixSha batch times out" | taken-over | taken over from TASK 22 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/tests-base.test.ts

Found 0 warnings and 0 errors.
Finished in 75ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (26 tests) 13560ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 2810ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1599ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1044ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 430ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 485ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 336ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1471ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 376ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 380ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1432ms
   ✓ proveAtParent shared detached-worktree runner (7)
     ✓ filters build-output directories from worktreeCopy and logs replay copy filtered 474ms
     ✓ records tests-replay test-span including load-high contention waitMs 1251ms
     ✓ refuses symlinked candidate overlay source escaping the checkout in proveAtParent 431ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 522ms

 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  03:10:31
   Duration  13.78s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zeDWpM/junit.xml
```
