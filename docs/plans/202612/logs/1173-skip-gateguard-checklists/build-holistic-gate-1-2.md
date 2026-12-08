
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (48 tests) 225ms

 Test Files  1 passed (1)
   Affected  1 of 264 test files (related to .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts)
      Tests  48 passed (48)
   Start at  15:24:28
   Duration  319ms (tests 91%, setup 7%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796534668257-39233-32d6d46a6223-gDe8Zt/reports/vitest-39536.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (48 tests) 208ms

 Test Files  1 passed (1)
      Tests  48 passed (48)
   Start at  15:24:29
   Duration  298ms (tests 89%, setup 8%, transform 1%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796534668257-39233-32d6d46a6223-gDe8Zt/reports/vitest-39982.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1173-skip-gateguard-checklists
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
