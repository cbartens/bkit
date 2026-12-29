
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1153-may-answer-each build-group-gate-4 is waiting for tests (up to 60s), 1st in line: in use by a consumer (pid 13425, since 08:47:46), last run took 1m51s; a consumer (pid 47902, since 08:53:58), last run took 1m42s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (20 tests) 122ms

 Test Files  1 passed (1)
   Affected  1 of 275 test files (related to .bkit/core/engine/audits/workflows/ask-point-authority.test.ts)
      Tests  20 passed (20)
   Start at  08:54:22
   Duration  359ms (tests 65%, import 17%, setup 15%, worker 2%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797461641720-48102-558992297221-9Zb5Vq/reports/vitest-48688.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (20 tests) 95ms

 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  08:54:23
   Duration  277ms (tests 58%, import 16%, setup 15%, transform 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797461641720-48102-558992297221-9Zb5Vq/reports/vitest-48759.xml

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
