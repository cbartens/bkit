Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the local landing deferral command runs as documented" | red | passed |
| 16 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS" | no row | not passed |

## Gaps

- Task 16 `not-green` — the named test "a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS" did not run; the report holds "Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) > exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd)", "Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) > stops the step when the ledger could not be written (fail-open append, appended=false)", "Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) > stops the step when the command crashed or was misused", "deferred landing of a held build (ship, matrix: held → landed) > ship pushes the held branch and opens a dev PR", "deferred landing of a held build (ship, matrix: held → landed) > ship gates on CI and merges the pinned head", … — Fixable: true — log: TASK 16: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS` — not-green — Fixable: true

## Unproven

- Task 16 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a manager-answered plan review is recorded as the manager's and keeps the build at CONCERNS" — no tests step recorded a red for it (`bkit tests red --group=5`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (16 tests) 21076ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 357ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 978ms
     ✓ ship gates on CI and merges the pinned head 1616ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (11)
     ✓ the build, debug and design lines end in summaries listing every choice 1786ms
     ✓ the comment body and the final message carry the same section 1455ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 2394ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 1977ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 2162ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 867ms
     ✓ a failed deferral keeps every item listed for the retry 2160ms
     ✓ the local landing deferral command runs as documented 2031ms
     ✓ CLI decision provenance survives persistence and resume 1997ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 851ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
   Start at  09:17:29
   Duration  21.23s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2yK6jm/junit.xml
```
