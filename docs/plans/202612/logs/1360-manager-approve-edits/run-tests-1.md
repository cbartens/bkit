
> @cbartens/bkit@6.3.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'


> @cbartens/bkit@6.3.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.3.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.3.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine


  x vitest(no-conditional-in-test): Avoid having conditionals in tests.
     ,-[.bkit/core/engine/commands/workflow/step-table.test.ts:160:11]
 159 |         const progressStep =
 160 |           position.step === "build-plan-gaps-remediate-holistic" ? 10 : position.number;
     :           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
 161 |         expect(result.percent).toBe(Math.round((100 * progressStep) / totals[workflow]));
     `----
  help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.

Found 0 warnings and 1 error.
Finished in 906ms on 420 files with 5 rules using 10 threads.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
