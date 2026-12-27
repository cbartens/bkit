Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1290-guard-hooks-refused-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` "a subagent's first cat .env is held after the parent's hold" | taken-over | taken over from TASK 5 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused

stdout | .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
[test] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts (132 tests) 21659ms
   ✓ cursor guardrails.cjs — shell (60)
     ✓ refuses once git reset, git stash and git push, also after a global option or a wrapper, and allows a commit message naming push 1277ms
   ✓ cursor guardrails.cjs — tiers judge the commands that run, not quoted text (10)
     ✓ a force push behind timeout, env and nice is refused 394ms
     ✓ a heredoc body of data is allowed and a heredoc fed to bash is judged 318ms
   ✓ cursor guardrails.cjs — deny, ask and secret rules read parsed words (7)
     ✓ rm -rf of root or home is refused and of a project path is allowed 1152ms
     ✓ chmod -R 777 / is refused 725ms
     ✓ sudo as a program or wrapper is denied and sudo in a quote is not 524ms
     ✓ bkit tests jump is refused once on every host 1023ms
     ✓ BKIT_PUSH_FAST=1 is refused once on every host, and text that names it is not 1578ms
     ✓ cat of an env file asks and a grep for the word env in docs does not 411ms
     ✓ a stdin redirect from an env file asks 316ms
   ✓ cursor guardrails.cjs — shell edit advice for known writers (19)
     ✓ each known writer warns and names its target 2109ms
     ✓ a known writer with a variable target warns without a file name 448ms
     ✓ node and python script runs are silent 563ms
     ✓ prettier --check and git checkout -b are silent 784ms
     ✓ judges the commands that run, not quoted text or heredoc data 711ms
     ✓ resolves targets against literal working directories without guessing 473ms

 Test Files  1 passed (1)
      Tests  132 passed (132)
   Start at  00:18:48
   Duration  21.95s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wFbR80/junit.xml
```
