
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/test-proof.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/test-proof.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (15 tests) 3153ms
   ✓ test-proof (WS-2) (15)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1504ms

 Test Files  1 passed (1)
   Affected  1 of 283 test files (related to .bkit/core/engine/commands/workflow/test-proof.test.ts)
      Tests  15 passed (15)
   Start at  02:47:21
   Duration  3.48s (tests 97%, import 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798390040388-32095-3d2b800e82c9-Ne8YZA/reports/vitest-35143.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/workflow/test-proof.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (15 tests) 3318ms
   ✓ test-proof (WS-2) (15)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1542ms

 Test Files  1 passed (1)
      Tests  15 passed (15)
   Start at  02:47:25
   Duration  3.75s (tests 95%, import 2%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798390040388-32095-3d2b800e82c9-Ne8YZA/reports/vitest-45464.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/test-proof.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/test-proof.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
