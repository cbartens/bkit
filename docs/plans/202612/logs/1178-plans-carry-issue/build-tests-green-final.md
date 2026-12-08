Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 2

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1178-plans-carry-issue-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope names the issue's Out of Scope section as a word-for-word source" | red | passed |
| 3 | `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope sends an issue item that plan work needs to the runbook" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope never drops a needed issue Out of Scope item without a record" | red | passed |
| 5 | `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows" | no row | not passed |
| 5 | `.bkit/core/engine/tools/instructions.test.ts` "bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL" | no row | not passed |

## Gaps

- Task 5 `not-green` — the named test "plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows" did not run; the report holds "the corpus matches the instructions store > finds prompts, workflows, both rules files, and every audit template with its adopted copy", "the corpus matches the instructions store > utility agents, the plan template and AGENTS.md load as their own surfaces", "the corpus matches the instructions store > loads every shipped doc master with a bkit block as a doc, never an installed copy", "the corpus matches the instructions store > checks a doc inside its bkit block only and pools it with the plan template and AGENTS.md", "the corpus matches the instructions store > has no findings", … — Fixable: true — log: TASK 5: `.bkit/core/engine/tools/instructions.test.ts` `plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows` — not-green — Fixable: true
- Task 5 `not-green` — the named test "bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL" did not run; the report holds "the corpus matches the instructions store > finds prompts, workflows, both rules files, and every audit template with its adopted copy", "the corpus matches the instructions store > utility agents, the plan template and AGENTS.md load as their own surfaces", "the corpus matches the instructions store > loads every shipped doc master with a bkit block as a doc, never an installed copy", "the corpus matches the instructions store > checks a doc inside its bkit block only and pools it with the plan template and AGENTS.md", "the corpus matches the instructions store > has no findings", … — Fixable: true — log: TASK 5: `.bkit/core/engine/tools/instructions.test.ts` `bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL` — not-green — Fixable: true

## Unproven

- Task 5 `.bkit/core/engine/tools/instructions.test.ts` "plan-out-of-scope keeps an issue item that waives a docs/security.md control out of the Exempt rows" — no tests step recorded a red for it (`bkit tests red --group=3`); the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/tools/instructions.test.ts` "bkit-plan-scope-check flags an Exempt row that waives a docs/security.md control as CRITICAL" — no tests step recorded a red for it (`bkit tests red --group=3`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1178-plans-carry-issue
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1178-plans-carry-issue

 ✓ .bkit/core/engine/tools/instructions.test.ts (134 tests) 138743ms
   ✓ the corpus matches the instructions store (8)
     ✓ has no findings 18865ms
     ✓ every prompt, workflow and utility agent has the three header blocks 467ms
     ✓ sync has nothing left to rewrite 12207ms
     ✓ every clause reaches the cut-off of one surface it applies to 1512ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 16551ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 17777ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 18771ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 20434ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 31531ms

 Test Files  1 passed (1)
      Tests  134 passed (134)
   Start at  14:17:24
   Duration  139.17s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-q8MVwk/junit.xml
```
