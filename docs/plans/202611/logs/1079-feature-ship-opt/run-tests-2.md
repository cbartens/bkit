
> @cbartens/bkit@6.2.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'


> @cbartens/bkit@6.2.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.2.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.2.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1079-feature-ship-opt
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine

.bkit/core/engine/audits/templates/templates-content.test.ts:1680:22: error vitest(no-conditional-in-test): Avoid having conditionals in tests. help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
