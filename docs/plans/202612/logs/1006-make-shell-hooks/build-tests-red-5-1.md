Enforced: true
Red: 0
Accepted: 0
Updated: 1
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 16 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "all five installed hooks give one verdict for the same command table" | updated | taken over from TASK 3; it existed before the run (`6a667ba92`) and passes: the verifier judges its diff — it may add expectations, never remove or loosen one |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" | taken-over | taken over from TASK 10 and passing after its rewrite: changed hands, not proven failing |
| 18 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" | taken-over | taken over from TASK 11 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1006-make-shell-hooks
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 122ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1006-make-shell-hooks
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1006-make-shell-hooks

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (95 tests) 13765ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 427ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 4653ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 424ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (2)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 643ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 549ms

 Test Files  1 passed (1)
      Tests  95 passed (95)
   Start at  20:39:45
   Duration  13.86s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ZhrlNc/junit.xml
```
