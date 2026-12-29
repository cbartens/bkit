Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 29 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "validated challenge additions receive fresh coverage" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 273ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (46 tests) 148298ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 3922ms
     ✓ local fix retains unchanged evidence at its original revision 2433ms
     ✓ changed earlier obligation forces full even when later reverted 2064ms
     ✓ validated challenge additions receive fresh coverage 3599ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 2417ms
     ✓ missing stale nonancestor merged or partial evidence selects full 4217ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1730ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 3062ms
     ✓ incomplete CONCERNS baseline is not reusable 2311ms
     ✓ unresolved gaps survive multiple fix rounds 2147ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 5896ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1461ms
     ✓ interrupted expansion resumes full within existing allowance 2796ms
     ✓ only applicable completed full report clears pending expansion 9046ms
     ✓ uncertain handover restarts full without extra allowance 2813ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1604ms
     ✓ unchanged callers and documentation remain reachable for expansion 1603ms
     ✓ missing routing proof cannot enable holistic narrowing 2365ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 4186ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 2473ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 5843ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 3198ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 4574ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 4329ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 2122ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 2720ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 3363ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 1174ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 3327ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 3400ms
     ✓ completed full review clears an uncertain-provenance pending handover 3215ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 7911ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 2283ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 1828ms
     ✓ pending full review persistence omits local cwd path from tracked reports 1530ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 7115ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 1363ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 2409ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1979ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1875ms
     ✓ round-2 scope keeps a file a merge commit resolved 1906ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 1555ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 3744ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 6331ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 3659ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 3393ms

 Test Files  1 passed (1)
      Tests  46 passed (46)
   Start at  19:34:47
   Duration  149.59s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Ye8p3N/junit.xml
```
