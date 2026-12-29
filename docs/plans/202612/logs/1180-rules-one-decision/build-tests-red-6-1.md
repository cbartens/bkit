Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector leaves owner rows to the owner" | taken-over | taken over from TASK 11 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file .
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-wording.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/agent-wording.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file .
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/agent-wording.test.ts


 RUN  v5.1.0 .

 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (14 tests) 184ms

 Test Files  1 passed (1)
      Tests  14 passed (14)
   Start at  15:27:08
   Duration  318ms (tests 81%, setup 8%, transform 5%, import 5%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-tyHToy/junit.xml
```
