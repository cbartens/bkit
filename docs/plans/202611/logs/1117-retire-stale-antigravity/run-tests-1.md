
> @cbartens/bkit@6.2.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'

[machine-lock] ⏳ bkit tests run bkit:gate:static-unit-integration 1117-retire-stale-antigravity build-run-tests is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:changed 1218-mint-own-handoff build-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1218-mint-own-handoff (pid 18209, since 16:31:24), last run took 55m54s; bkit tests run bkit:gate:changed 1758-stop-passing-files build-group-gate-2 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1758-stop-passing-files (pid 66968, since 17:02:58), last run took 39m32s

> @cbartens/bkit@6.2.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.2.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.2.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1117-retire-stale-antigravity
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine


  x vitest(no-conditional-in-test): Avoid having conditionals in tests.
      ,-[.bkit/core/engine/tools/instructions.test.ts:1539:7]
 1538 |       const range = blockRanges(body).rules;
 1539 |       if (!range) throw new Error(`${name} has no **Rules:** block`);
      :       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
 1540 |       const block = body.split("\n").slice(range.from + 1, range.to);
      `----
  help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.

  x vitest(no-conditional-in-test): Avoid having conditionals in tests.
      ,-[.bkit/core/engine/tools/instructions.test.ts:1580:7]
 1579 |       const range = blockRanges(body).rules;
 1580 |       if (!range) throw new Error(`${name} has no **Rules:** block`);
      :       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
 1581 |       const rules = body.split("\n").slice(range.from + 1, range.to);
      `----
  help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.

  x vitest(no-conditional-in-test): Avoid having conditionals in tests.
      ,-[.bkit/core/engine/tools/instructions.test.ts:1584:58]
 1583 |         const copies = rules.filter((line) => line === bullet(label));
 1584 |         expect(copies, `${name}: ${label}`).toHaveLength(recipients.includes(name) ? 1 : 0);
      :                                                          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
 1585 |       }
      `----
  help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.

Found 0 warnings and 3 errors.
Finished in 919ms on 373 files with 5 rules using 10 threads.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
