
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (24 tests) 150ms

 Test Files  1 passed (1)
   Affected  1 of 275 test files (related to .bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
      Tests  24 passed (24)
   Start at  10:22:54
   Duration  429ms (tests 63%, import 18%, setup 16%, worker 2%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797466973264-27426-6be58d607058-gXGlKl/reports/vitest-28436.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (24 tests) 141ms

 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  10:22:55
   Duration  378ms (tests 61%, import 16%, setup 12%, transform 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797466973264-27426-6be58d607058-gXGlKl/reports/vitest-29409.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/workflows/ask-point-authority.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
