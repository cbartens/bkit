Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 10, attempt 1

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 41 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" | taken-over | taken over from TASK 32 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 211ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (53 tests) 117928ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 1668ms
     ✓ local fix retains unchanged evidence at its original revision 939ms
     ✓ changed earlier obligation forces full even when later reverted 1069ms
     ✓ validated challenge additions receive fresh coverage 1652ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1137ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2342ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 972ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 1546ms
     ✓ incomplete CONCERNS baseline is not reusable 1114ms
     ✓ unresolved gaps survive multiple fix rounds 1339ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 3287ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 903ms
     ✓ interrupted expansion resumes full within existing allowance 1917ms
     ✓ only applicable completed full report clears pending expansion 6019ms
     ✓ uncertain handover restarts full without extra allowance 1919ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1051ms
     ✓ unchanged callers and documentation remain reachable for expansion 1048ms
     ✓ missing routing proof cannot enable holistic narrowing 1581ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 3041ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 1762ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 3628ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 2123ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 2937ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 2976ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 1341ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 1543ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 1738ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 786ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 2144ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 2747ms
     ✓ completed full review clears an uncertain-provenance pending handover 1995ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 3527ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 897ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 951ms
     ✓ pending full review persistence omits local cwd path from tracked reports 932ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 3971ms
   ✓ disabled candidate challenge round 1 findings (group 8) (2)
     ✓ challenge task addition requires an active owner Fix now answer for that exact question and task 4272ms
     ✓ pending full review diagnostics scrub secrets and collapse newlines within bounded length 1457ms
   ✓ disabled candidate challenge round 2 findings (group 9) (5)
     ✓ challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers 3623ms
     ✓ open takeover group finishes verify and gate without clearing unrelated pending full review 2939ms
     ✓ prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching 1491ms
     ✓ uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group 2294ms
     ✓ unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers 2709ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 779ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 2037ms
     ✓ round-2 scope leaves out a file only a dev merge changed 2306ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 2399ms
     ✓ round-2 scope keeps a file a merge commit resolved 2475ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 1589ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 4647ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 7211ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 2933ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2217ms

 Test Files  1 passed (1)
      Tests  53 passed (53)
   Start at  00:36:23
   Duration  118.61s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4JeTKa/junit.xml
```
