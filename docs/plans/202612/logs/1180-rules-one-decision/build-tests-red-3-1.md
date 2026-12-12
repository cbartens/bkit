Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "the decisions corrector leaves owner rows to the owner" | red | failure: a contradicted owner row goes under Left with its evidence: expected false to be true // Object.is equality |
| 11 | `.bkit/core/engine/audits/repo/agent-wording.test.ts` "debug diagnosis reads decisions and remediation names decision provenance" | red | failure: diagnosis queries the decisions ledger beside knowledge: expected false to be true // Object.is equality |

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

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts (14 tests | 2 failed) 369ms
   ✓ agent wording (9)
     ✓ markdown sources never say an agent gets around or past a check 47ms
     ✓ the Edit tools rule still keeps file edits on the edit and write tools 16ms
     ✓ markdown sources never call inline subagent work fake or not compliance 18ms
     ✓ the instructions register names no rule, clause or tag no-fake-subagents 8ms
     ✓ markdown sources never say recovery bypasses a gate 17ms
     ✓ bkit docs never call an agent's action faked, fabricated or tampered 18ms
     ✓ hook and engine sources never say an agent gets around or past a check 62ms
     ✓ engine sources never call a refused input forged or smuggled 34ms
     ✓ installed copies in this checkout carry none of the swept phrases 101ms
   ✓ design and plan sources follow the Decision order (3)
     ✓ design prompts name the Decision order step and goal 2ms
     ✓ plan prompts and template name the Decision order step and goal 2ms
     ✓ no source keeps a competing tie-break 35ms
   ❯ debug readers and the ledger corrector respect owner decisions (2)
     × the decisions corrector leaves owner rows to the owner 5ms
     × debug diagnosis reads decisions and remediation names decision provenance 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > debug readers and the ledger corrector respect owner decisions > the decisions corrector leaves owner rows to the owner
AssertionError: a contradicted owner row goes under Left with its evidence: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:398:7
    396|       lines.some((l) => both(l, /\bowner\b/i, /\bLeft\b/, /evidence/i)…
    397|       "a contradicted owner row goes under Left with its evidence",
    398|     ).toBe(true);
       |       ^
    399|     expect(
    400|       lines.some((l) => both(l, /legacy|accepted[- ]by[- ]owner/i, /\b…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/repo/agent-wording.test.ts > debug readers and the ledger corrector respect owner decisions > debug diagnosis reads decisions and remediation names decision provenance
AssertionError: diagnosis queries the decisions ledger beside knowledge: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/repo/agent-wording.test.ts:416:7
    414|       diagnose.some((l) => both(l, /ledgers query --ledger=decisions/)…
    415|       "diagnosis queries the decisions ledger beside knowledge",
    416|     ).toBe(true);
       |       ^
    417|     expect(
    418|       diagnose.some((l) => both(l, /decision/i, /pointer/i)),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 12 passed (14)
   Start at  22:58:18
   Duration  692ms (tests 75%, transform 13%, setup 8%, import 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-95RrPh/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
