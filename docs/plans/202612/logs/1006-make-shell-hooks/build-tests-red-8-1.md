Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" | taken-over | taken over from TASK 19 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1006-make-shell-hooks
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1006-make-shell-hooks
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1006-make-shell-hooks

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (100 tests) 17077ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 414ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 4512ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 394ms
   ✓ guardrails wrapper basename and dynamic subshell parity — all five hosts (2)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 618ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 534ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (5)
     ✓ wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts 1343ms
     ✓ parameter expansions with nested command substitutions or quoted braces still enforce deny, ask, and private-key tiers 462ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 903ms
     ✓ env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers 801ms

 Test Files  1 passed (1)
      Tests  100 passed (100)
   Start at  08:50:44
   Duration  17.18s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-d0v2Cp/junit.xml
```
