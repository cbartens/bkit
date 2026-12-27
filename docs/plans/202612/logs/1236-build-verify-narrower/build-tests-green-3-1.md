Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "completed full report with commit=auto commits cleared handover and leaves working tree clean" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "restarted full review clears uncertain handover and survives build-decision commit" | red | not passed |
| 12 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "fenced headings in production reports and untrusted diffs do not trigger candidate guards" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "steps-finish tick is accepted while unbacked untick forces full" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" | red | not passed |

## Gaps

- Task 11 `not-green` — "restarted full review clears uncertain handover and survives build-decision commit" failure: [bkit-steps] route=continue: docs/plans/202612/logs/1237-review-int/build-decision-1-2.md: Q1 is undecided, not Accept : expected 1 to be +0 // Object.is equality — Fixable: true — log: TASK 11: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `restarted full review clears uncertain handover and survives build-decision commit` — not-green — Fixable: true
- Task 14 `not-green` — "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" failure: expected 'No changes in ff5b7aaf2e67184cc986b53…' to contain '+export const b = 3;' — Fixable: true — log: TASK 14: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1020:54
    1018|       "--message=chore(1237-review-int): record build-decision",
    1019|     );
    1020|     expect(decisionDone.status, decisionDone.stderr).toBe(0);
       |                                                      ^
    1021|     const afterDecision = git("rev-parse", "HEAD");
    1022|     expect(afterDecision).not.toBe(current);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 3) > planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full
AssertionError: expected 'No changes in ff5b7aaf2e67184cc986b53…' to contain '+export const b = 3;'

- Expected
+ Received

- +export const b = 3;
+ No changes in ff5b7aaf2e67184cc986b533d311760a943de009...HEAD outside docs/plans/**.
+

 ❯ candidateFixture .bkit/core/engine/commands/workflow/review.integration.test.ts:249:58
    247|   expect(result.status, result.stderr).toBe(0);
    248|   expect(result.json).toMatchObject({ base: reviewed, partial: false, …
    249|   expect(fs.readFileSync(path.join(cwd, diff), "utf-8")).toContain("+e…
       |                                                          ^
    250|   expect(git("diff", `${reviewed}...${current}`, "--", "src/b.ts")).to…
    251|     "+export const b = 3;",
 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1366:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 32 passed (34)
   Start at  16:10:24
   Duration  94.61s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-a8pl9q/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
