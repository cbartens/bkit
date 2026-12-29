Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 30 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "open takeover group finishes verify and gate without clearing unrelated pending full review" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" | red | not passed |
| 33 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group" | red | passed |
| 34 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers" | red | passed |

## Gaps

- Task 32 `not-green` — "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" failure: [bkit-steps] docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md: missing section(s) ## Notes : expected 6 to be +0 // Object.is equality — Fixable: true — log: TASK 32: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1878ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1325ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1248ms
     ✓ round-2 scope keeps a file a merge commit resolved 1222ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 790ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 2350ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 4539ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 2918ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2016ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 9) > prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching
AssertionError: [bkit-steps] docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md: missing section(s) ## Notes
: expected 6 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 6

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3299:48
    3297|     expect(candidateContext.candidateCompletionProblem(proseReport)).t…
    3298|     const finishRes = candidateFinish("build-plan-verify", proseReport…
    3299|     expect(finishRes.status, finishRes.stderr).toBe(0);
       |                                                ^
    3300|     expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).…
    3301|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 52 passed (53)
   Start at  00:20:30
   Duration  129.72s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7pVND9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
