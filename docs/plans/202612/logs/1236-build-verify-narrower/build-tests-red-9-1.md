Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 9, attempt 1

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 30 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers" | red | failure: expected 'full' to be 'candidate' // Object.is equality |
| 31 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "open takeover group finishes verify and gate without clearing unrelated pending full review" | red | failure: [bkit-steps] pending full review requires a completed matching full report : expected 6 to be +0 // Object.is equality |
| 32 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" | red | failure: expected 'invalid candidate review coverage can…' to be null |
| 33 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group" | red | failure: expected +0 not to be +0 // Object.is equality |
| 34 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers" | red | failure: expected null not to be null |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 237ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts (53 tests | 5 failed) 166161ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 2379ms
     ✓ local fix retains unchanged evidence at its original revision 1259ms
     ✓ changed earlier obligation forces full even when later reverted 1428ms
     ✓ validated challenge additions receive fresh coverage 1986ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1205ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2192ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1303ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 1866ms
     ✓ incomplete CONCERNS baseline is not reusable 1180ms
     ✓ unresolved gaps survive multiple fix rounds 1456ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 3333ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1062ms
     ✓ interrupted expansion resumes full within existing allowance 2049ms
     ✓ only applicable completed full report clears pending expansion 9679ms
     ✓ uncertain handover restarts full without extra allowance 3188ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1883ms
     ✓ unchanged callers and documentation remain reachable for expansion 1726ms
     ✓ missing routing proof cannot enable holistic narrowing 3817ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 7439ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 4112ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 7141ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 4519ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 6900ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 6609ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 3055ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 3332ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 4389ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 1720ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 4961ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 4215ms
     ✓ completed full review clears an uncertain-provenance pending handover 3777ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 5114ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 1161ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 1217ms
     ✓ pending full review persistence omits local cwd path from tracked reports 1455ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 5185ms
   ✓ disabled candidate challenge round 1 findings (group 8) (2)
     ✓ challenge task addition requires an active owner Fix now answer for that exact question and task 5892ms
     ✓ pending full review diagnostics scrub secrets and collapse newlines within bounded length 2058ms
   ❯ disabled candidate challenge round 2 findings (group 9) (5)
     × challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers 2311ms
     × open takeover group finishes verify and gate without clearing unrelated pending full review 1877ms
     × prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching 1192ms
     × uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group 2086ms
     × unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers 1133ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 887ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 2242ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1733ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1937ms
     ✓ round-2 scope keeps a file a merge commit resolved 1991ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 872ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 2778ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 5487ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 4531ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 7862ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 9) > challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers
AssertionError: expected 'full' to be 'candidate' // Object.is equality

Expected: "candidate"
Received: "full"

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:2999:34
    2997|       diff: modern.diff,
    2998|     });
    2999|     expect(modernSelected.scope).toBe("candidate");
       |                                  ^
    3000|     expect(modernSelected.fresh).toEqual(
    3001|       expect.arrayContaining([expect.objectContaining({ task: 3, revis…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 9) > open takeover group finishes verify and gate without clearing unrelated pending full review
AssertionError: [bkit-steps] pending full review requires a completed matching full report
: expected 6 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 6

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3152:50
    3150|       "--commit=none",
    3151|     );
    3152|     expect(gateFinish.status, gateFinish.stderr).toBe(0);
       |                                                  ^
    3153|     expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).…
    3154|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 9) > prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching
AssertionError: expected 'invalid candidate review coverage can…' to be null

- Expected:
null

+ Received:
"invalid candidate review coverage cannot complete production verification"

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3297:70
    3295|     ].join("\n");
    3296|     write(proseReportRel, proseReport);
    3297|     expect(candidateContext.candidateCompletionProblem(proseReport)).t…
       |                                                                      ^
    3298|     const finishRes = candidateFinish("build-plan-verify", proseReport…
    3299|     expect(finishRes.status, finishRes.stderr).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 9) > uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group
AssertionError: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3422:36
    3420|     );
    3421|     const decoyFinish = candidateFinish("build-plan-verify", CANDIDATE…
    3422|     expect(decoyFinish.status).not.toBe(0);
       |                                    ^
    3423|     expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).…
    3424|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 9) > unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers
AssertionError: expected null not to be null
 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3498:82
    3496|     );
    3497|     write(CANDIDATE_DEST, unclosedFenceReport);
    3498|     expect(candidateContext.candidateCompletionProblem(unclosedFenceRe…
       |                                                                                  ^
    3499|     const unclosedFinish = candidateFinish("build-plan-verify", CANDID…
    3500|     expect(unclosedFinish.status).not.toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 48 passed (53)
   Start at  00:05:26
   Duration  167.12s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-3JmU4L/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
