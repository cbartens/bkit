Enforced: true
Red: 0
Accepted: 0
Updated: 1
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" | updated | taken over from TASK 3; it existed before the run (`b5595d575`) and passes: the verifier judges its diff — it may add expectations, never remove or loosen one |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/dogfood-templates.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/dogfood-templates.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

(node:3029) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:3029) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 73ms

 Test Files  1 passed (1)
      Tests  90 passed (90)
   Start at  16:01:42
   Duration  346ms (tests 39%, import 30%, transform 17%, setup 12%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-c4phUC/junit.xml
```
