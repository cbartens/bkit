Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 27 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "restarted full review clears uncertain handover and survives build-decision commit" | taken-over | taken over from TASK 11 and passing after its rewrite: changed hands, not proven failing |
| 28 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" | taken-over | taken over from TASK 14 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 470ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (34 tests) 103736ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 2840ms
     ✓ local fix retains unchanged evidence at its original revision 1537ms
     ✓ changed earlier obligation forces full even when later reverted 1824ms
     ✓ validated challenge additions receive fresh coverage 1693ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1744ms
     ✓ missing stale nonancestor merged or partial evidence selects full 3756ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1474ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 2383ms
     ✓ incomplete CONCERNS baseline is not reusable 1746ms
     ✓ unresolved gaps survive multiple fix rounds 1942ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 5043ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1258ms
     ✓ interrupted expansion resumes full within existing allowance 2431ms
     ✓ only applicable completed full report clears pending expansion 7019ms
     ✓ uncertain handover restarts full without extra allowance 2375ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1261ms
     ✓ unchanged callers and documentation remain reachable for expansion 1327ms
     ✓ missing routing proof cannot enable holistic narrowing 2054ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 5129ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 3069ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 5618ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 3667ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 6275ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 6124ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 1250ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 3094ms
     ✓ round-2 scope leaves out a file only a dev merge changed 2032ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1695ms
     ✓ round-2 scope keeps a file a merge commit resolved 1699ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 1226ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 3182ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 7264ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 5708ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2991ms

 Test Files  1 passed (1)
      Tests  34 passed (34)
   Start at  16:35:03
   Duration  104.81s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-h3zLvm/junit.xml
```
