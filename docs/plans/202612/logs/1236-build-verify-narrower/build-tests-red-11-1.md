Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 11, attempt 1

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 35 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate path containment rejects case-varied secret files, envrc, and harvest paths" | red | failure: .bkit/.ENV: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be null |
| 36 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "uncertain handover preserves holistic or group scope and requires active-run plan and run match" | red | failure: expected 'group' to be 'holistic' // Object.is equality |
| 37 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage" | red | failure: expected { run: 1, attempt: 2, …(11) } to be null |
| 38 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order" | red | failure: expected 'candidate' to be 'full' // Object.is equality |
| 39 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "steps finish enforces pending full review when invoked from a checkout subdirectory" | red | failure: expected +0 not to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 231ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts (58 tests | 5 failed) 133275ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 3355ms
     ✓ local fix retains unchanged evidence at its original revision 1512ms
     ✓ changed earlier obligation forces full even when later reverted 1757ms
     ✓ validated challenge additions receive fresh coverage 2020ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1415ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2904ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1151ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 2026ms
     ✓ incomplete CONCERNS baseline is not reusable 1257ms
     ✓ unresolved gaps survive multiple fix rounds 1566ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 4193ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1114ms
     ✓ interrupted expansion resumes full within existing allowance 2357ms
     ✓ only applicable completed full report clears pending expansion 6779ms
     ✓ uncertain handover restarts full without extra allowance 1917ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1135ms
     ✓ unchanged callers and documentation remain reachable for expansion 1166ms
     ✓ missing routing proof cannot enable holistic narrowing 1507ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 2781ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 1771ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 6230ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 3924ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 5386ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 4649ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 1731ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 1760ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 1967ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 800ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 2193ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 2492ms
     ✓ completed full review clears an uncertain-provenance pending handover 2298ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 3849ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 917ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 787ms
     ✓ pending full review persistence omits local cwd path from tracked reports 787ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 3754ms
   ✓ disabled candidate challenge round 1 findings (group 8) (2)
     ✓ challenge task addition requires an active owner Fix now answer for that exact question and task 3114ms
     ✓ pending full review diagnostics scrub secrets and collapse newlines within bounded length 1174ms
   ✓ disabled candidate challenge round 2 findings (group 9) (5)
     ✓ challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers 3331ms
     ✓ open takeover group finishes verify and gate without clearing unrelated pending full review 2575ms
     ✓ prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching 1283ms
     ✓ uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group 1949ms
     ✓ unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers 1945ms
   ❯ disabled candidate challenge round 2 findings (group 11) (5)
     × candidate path containment rejects case-varied secret files, envrc, and harvest paths 722ms
     × uncertain handover preserves holistic or group scope and requires active-run plan and run match 922ms
     × production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage 857ms
     × selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order 2387ms
     × steps finish enforces pending full review when invoked from a checkout subdirectory 2180ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 1165ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 2673ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1715ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1534ms
     ✓ round-2 scope keeps a file a merge commit resolved 1569ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 1117ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 3020ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 5327ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 3203ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2299ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 11) > candidate path containment rejects case-varied secret files, envrc, and harvest paths
AssertionError: .bkit/.ENV: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be null

- Expected:
null

+ Received:
"/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-review-int-iYn3j9/.bkit/.ENV"

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3559:83
    3557|     ];
    3558|     for (const target of forbiddenPaths) {
    3559|       expect(candidateContext.resolveContainedCandidatePath(cwd, targe…
       |                                                                                   ^
    3560|     }
    3561|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 11) > uncertain handover preserves holistic or group scope and requires active-run plan and run match
AssertionError: expected 'group' to be 'holistic' // Object.is equality

Expected: "holistic"
Received: "group"

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3668:38
    3666|     expect(holisticPending).toHaveLength(1);
    3667|     expect(holisticPending[0]!.input).toBeNull();
    3668|     expect(holisticPending[0]!.mode).toBe("holistic");
       |                                      ^
    3669|     expect(holisticPending[0]!.group).toBeNull();
    3670|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 11) > production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage
AssertionError: expected { run: 1, attempt: 2, …(11) } to be null

- Expected:
null

+ Received:
{
  "attempt": 2,
  "currentRevision": "ef151939f4005f62b83169fc7f633b254726d7fc",
  "fresh": [
    {
      "revision": "",
      "source": "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md",
      "task": 1,
    },
    {
      "revision": "ef151939f4005f62b83169fc7f633b254726d7fc",
      "source": "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md",
      "task": 2,
    },
  ],
  "invocation": "review-fixture-2",
  "observational": false,
  "partial": undefined,
  "plan": "docs/plans/202612/1237-review-int-plan.md",
  "planRevision": "67ab739ac4926e208ee6648862e10f5df0bc6404",
  "retained": [],
  "reviewedRevision": "67ab739ac4926e208ee6648862e10f5df0bc6404",
  "run": 1,
  "scope": "full",
  "unresolved": [],
}

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3843:73
    3841|     });
    3842|
    3843|     expect(candidateContext.readCandidateCoverage(emptyFreshRevReport)…
       |                                                                         ^
    3844|     expect(candidateContext.readCandidateCoverage(emptyPlanReport)).to…
    3845|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 11) > selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order
AssertionError: expected 'candidate' to be 'full' // Object.is equality

Expected: "full"
Received: "candidate"

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3905:26
    3903|       currentRevision: afterUntick,
    3904|     });
    3905|     expect(result.scope).toBe("full");
       |                          ^
    3906|     expect(result.retained).toEqual([]);
    3907|     expect(result.reasons.some((reason) => /untick/i.test(reason))).to…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 2 findings (group 11) > steps finish enforces pending full review when invoked from a checkout subdirectory
AssertionError: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:3943:31
    3941|       },
    3942|     );
    3943|     expect(subRes.status).not.toBe(0);
       |                               ^
    3944|     expect(subRes.stderr + subRes.stdout).toMatch(/pending full review…
    3945|     expect(readStatusRows()).not.toEqual(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 53 passed (58)
   Start at  01:14:47
   Duration  134.27s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-p6GoTI/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
