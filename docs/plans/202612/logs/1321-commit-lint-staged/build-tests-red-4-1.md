Enforced: true
Red: 0
Accepted: 0
Updated: 1
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1321-commit-lint-staged-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "lintstagedrc.example.json" | updated | taken over from TASK 1; it existed before the run (`726feefb7`) and passes: the verifier judges its diff — it may add expectations, never remove or loosen one |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/dogfood-templates.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/dogfood-templates.test.ts


 RUN  v5.1.2 /home/user/bkit

(node:990) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:990) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 73ms

 Test Files  1 passed (1)
      Tests  90 passed (90)
   Start at  03:52:32
   Duration  308ms (tests 37%, import 28%, transform 25%, setup 8%, worker 2%)

JUNIT report written to /tmp/bkit-test-report-RxWoSL/junit.xml
```
