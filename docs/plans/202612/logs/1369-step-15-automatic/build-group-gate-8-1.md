
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/tests-base.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/tests-base.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (26 tests) 15506ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 3031ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1691ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1249ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 406ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 643ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 345ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1637ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 590ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 592ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1450ms
   ✓ proveAtParent shared detached-worktree runner (7)
     ✓ runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup 484ms
     ✓ filters build-output directories from worktreeCopy and logs replay copy filtered 464ms
     ✓ records tests-replay test-span including load-high contention waitMs 1251ms
     ✓ refuses symlinked candidate overlay source escaping the checkout in proveAtParent 446ms
     ✓ refuses dangling symlink overlay destination escaping the worktree in proveAtParent 435ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 752ms

 Test Files  1 passed (1)
   Affected  1 of 283 test files (related to .bkit/core/engine/commands/workflow/tests-base.test.ts)
      Tests  26 passed (26)
   Start at  03:15:27
   Duration  15.72s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798391726504-28649-93953097c4ef-1a2P14/reports/vitest-31145.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/workflow/tests-base.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (26 tests) 14142ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 3260ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1569ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1091ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 437ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 476ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 388ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1480ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 410ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 441ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1468ms
   ✓ proveAtParent shared detached-worktree runner (7)
     ✓ filters build-output directories from worktreeCopy and logs replay copy filtered 445ms
     ✓ records tests-replay test-span including load-high contention waitMs 1232ms
     ✓ refuses symlinked candidate overlay source escaping the checkout in proveAtParent 407ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 515ms

 Test Files  1 passed (1)
      Tests  26 passed (26)
   Start at  03:15:43
   Duration  14.42s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798391726504-28649-93953097c4ef-1a2P14/reports/vitest-79094.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/tests-base.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/tests-base.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
