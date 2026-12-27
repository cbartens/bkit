Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 2

<!-- verdict:end -->

# Tests Red — group 6, attempt 2

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" | vacuous | "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" passes at its red, so it proves nothing |
| 24 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" | vacuous | "bkit-build.md exit 81 re-run outranks every step route Else" passes at its red, so it proves nothing |
| 25 | `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" | taken-over | taken over from TASK 23 and passing after its rewrite: changed hands, not proven failing |
| 26 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" | taken-over | taken over from TASK 24 and passing after its rewrite: changed hands, not proven failing |

## Gaps

- TASK 23 `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" `vacuous` — "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" passes at its red, so it proves nothing
- TASK 24 `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" `vacuous` — "bkit-build.md exit 81 re-run outranks every step route Else" passes at its red, so it proves nothing

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ✓ .bkit/core/engine/commands/workflow/status.test.ts (140 tests) 4108ms
   ✓ status resume suppresses gate rerun during verification recovery 475ms
   ✓ status resume reruns the gate after a lone rerun answer before build-decision finish 347ms
   ✓ decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer 404ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 507ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 462ms

 Test Files  1 passed (1)
      Tests  140 passed (140)
   Start at  09:18:09
   Duration  4.51s (tests 95%, import 3%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-XbBZz6/junit.xml
```

## Lint output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/local-gate-audit.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/local-gate-audit.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (56 tests | 3 skipped) 634ms

 Test Files  1 passed (1)
      Tests  53 passed | 3 skipped (56)
   Start at  09:18:14
   Duration  1.01s (tests 76%, import 13%, transform 8%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-DxR0ru/junit.xml
```
