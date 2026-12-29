
> @cbartens/bkit@6.3.0 bkit:gate:changed .
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/repo/agent-wording.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/repo/agent-wording.test.ts

 RUN  v5.1.0 .

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (14 tests) 114ms

 Test Files  1 passed (1)
   Affected  1 of 267 test files (related to .bkit/core/engine/audits/repo/agent-wording.test.ts)
      Tests  14 passed (14)
   Start at  15:29:29
   Duration  224ms (tests 79%, setup 13%, import 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796966968837-68970-f45bab93aad0-R2IWpS/reports/vitest-69176.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/agent-wording.test.ts

 RUN  v5.1.0 .

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (14 tests) 115ms

 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  15:29:29
   Duration  240ms (tests 75%, setup 12%, import 7%, transform 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796966968837-68970-f45bab93aad0-R2IWpS/reports/vitest-69227.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/repo/agent-wording.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/repo/agent-wording.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck .
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests .
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
