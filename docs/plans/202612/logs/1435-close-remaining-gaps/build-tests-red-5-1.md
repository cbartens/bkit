Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder" | taken-over | taken over from TASK 15 and passing after its rewrite: changed hands, not proven failing |
| 18 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder" | taken-over | taken over from TASK 15 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1435-close-remaining-gaps

 ✓ .bkit/core/engine/commands/launch.integration.test.ts (73 tests) 8867ms
   ✓ loadBkitEnv with real git (16)
     ✓ loadBkitEnv ignores .bkit/.env when .bkit is a submodule 463ms
   ✓ loadBkitEnv with real git judges the file behind every link (40)
     ✓ loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder 409ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout is a submodule with an empty HEAD file 322ms
     ✓ loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone 304ms

 Test Files  1 passed (1)
      Tests  73 passed (73)
   Start at  12:24:44
   Duration  9.10s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-AFUnBK/junit.xml
```
