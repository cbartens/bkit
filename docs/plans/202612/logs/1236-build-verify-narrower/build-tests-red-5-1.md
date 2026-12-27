Enforced: true
Red: 5
Accepted: 2
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected" | red | failure: expected 'candidate' to be 'full' // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate selection and handover persistence reject escaping or symlinked paths" | red | failure: expected true to be false // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "steps finish refuses to read or overwrite escaping handover artifact paths" | red | failure: expected +0 not to be +0 // Object.is equality |
| 17 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate selection rejects non-SHA revision flags before invoking git" | red | failure: expected true to be false // Object.is equality |
| 18 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence" | red | failure: expected '# Selected context\n\n{\n "run": 1,\…' not to contain 'src/caller.ts' |
| 19 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "quoted review coverage or handover headings inside code fences do not block production finish" | passed-accepted | passes; accepted by the tests step: Group 3 Task 12 already implemented code-fence-aware and untrusted-fence-aware heading parsing in ignoredCandidateLines and candidateHeadingSections (.bkit/core/engine/commands/workflow/context.ts:169-227), used by candidateCompletionProblem and pendingCandidateFullReviews |
| 19 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "completed full review clears an uncertain-provenance pending handover" | passed-accepted | passes; accepted by the tests step: Group 3 Task 11 already implemented uncertain-provenance (pending.input === null) full-report validation and clearing in candidateFullCompletionProblem (.bkit/core/engine/commands/workflow/context.ts:471-521) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 348ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts (41 tests | 5 failed) 162181ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 3508ms
     ✓ local fix retains unchanged evidence at its original revision 1855ms
     ✓ changed earlier obligation forces full even when later reverted 1939ms
     ✓ validated challenge additions receive fresh coverage 2014ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1870ms
     ✓ missing stale nonancestor merged or partial evidence selects full 4326ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 2100ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 3006ms
     ✓ incomplete CONCERNS baseline is not reusable 2147ms
     ✓ unresolved gaps survive multiple fix rounds 2701ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 7857ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1707ms
     ✓ interrupted expansion resumes full within existing allowance 4104ms
     ✓ only applicable completed full report clears pending expansion 10332ms
     ✓ uncertain handover restarts full without extra allowance 3140ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 2126ms
     ✓ unchanged callers and documentation remain reachable for expansion 1954ms
     ✓ missing routing proof cannot enable holistic narrowing 2898ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 12752ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 5288ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 12210ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 7605ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 9466ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 6691ms
   ❯ disabled candidate challenge round 1 findings (group 5) (7)
     × contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 1664ms
     × candidate selection and handover persistence reject escaping or symlinked paths 1777ms
     × steps finish refuses to read or overwrite escaping handover artifact paths 2602ms
     × candidate selection rejects non-SHA revision flags before invoking git 1945ms
     × candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 2877ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 4339ms
     ✓ completed full review clears an uncertain-provenance pending handover 4107ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 1427ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 4366ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1933ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 2280ms
     ✓ round-2 scope keeps a file a merge commit resolved 1716ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 1281ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 3587ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 6142ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 3938ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2591ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 5) > contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected
AssertionError: expected 'candidate' to be 'full' // Object.is equality

Expected: "full"
Received: "candidate"

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1485:41
    1483|     ]);
    1484|     const contradictoryBaseline = selectCandidateReview(input);
    1485|     expect(contradictoryBaseline.scope).toBe("full");
       |                                         ^
    1486|     expect(contradictoryBaseline.retained).toEqual([]);
    1487|     expect(contradictoryBaseline.reasons.length).toBeGreaterThan(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 5) > candidate selection and handover persistence reject escaping or symlinked paths
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1549:48
    1547|           // Fail-closed throw is also acceptable.
    1548|         }
    1549|         expect(fs.existsSync(outsideArtifact)).toBe(false);
       |                                                ^
    1550|       }
    1551|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 5) > steps finish refuses to read or overwrite escaping handover artifact paths
AssertionError: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1637:41
    1635|       );
    1636|       const escapingFinish = candidateFinish();
    1637|       expect(escapingFinish.status).not.toBe(0);
       |                                         ^
    1638|       expect(fs.readFileSync(outsideTarget, "utf-8")).toBe(originalOut…
    1639|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 5) > candidate selection rejects non-SHA revision flags before invoking git
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1677:43
    1675|     expect(flagReviewed.retained).toEqual([]);
    1676|     expect(flagReviewed.reasons.join(" ")).toMatch(/invalid.*revision|…
    1677|     expect(fs.existsSync(injectedOutput)).toBe(false);
       |                                           ^
    1678|
    1679|     const flagCurrent = selectCandidateReview({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 5) > candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence
AssertionError: expected '# Selected context\n\n{\n  "run": 1,\…' not to contain 'src/caller.ts'

- Expected
+ Received

- src/caller.ts
+ # Selected context
+
+ {
+   "run": 1,
+   "attempt": 2,
+   "invocation": "review-fixture-2",
+   "plan": "docs/plans/202612/1237-review-int-plan.md",
+   "planRevision": "e9f7ec1e04865b00e7691f808ace94184e25068a",
+   "reviewedRevision": "e9f7ec1e04865b00e7691f808ace94184e25068a",
+   "currentRevision": "42f4ccf3c288084e639f77b0592828aa6013be48",
+   "group": 1,
+   "mode": "group",
+   "requestedScope": "candidate",
+   "status": "docs/plans/202612/logs/1237-review-int/status.jsonl",
+   "sourceReport": "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-1.md",
+   "artifact": "docs/plans/202612/logs/1237-review-int/build-verify-context.md",
+   "destinationReport": "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md",
+   "diff": "docs/plans/202612/logs/1237-review-int/build-group-diff.md",
+   "scope": "candidate",
+   "range": "e9f7ec1e04865b00e7691f808ace94184e25068a...42f4ccf3c288084e639f77b0592828aa6013be48",
+   "reasons": [],
+   "fresh": [
+     {
+       "task": 2,
+       "group": 1,
+       "revision": "42f4ccf3c288084e639f77b0592828aa6013be48",
+       "source": "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md",
+       "scope": "candidate"
+     }
+   ],
+   "retained": [
+     {
+       "task": 1,
+       "revision": "e9f7ec1e04865b00e7691f808ace94184e25068a",
+       "source": "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-1.md",
+       "reason": "unchanged obligation across complete range"
+     }
+   ],
+   "unresolved": [
+     {
+       "task": 2,
+       "gap": "TASK 2: repair binding — Fixable: true"
+     }
+   ],
+   "sources": [
+     "docs/plans/202612/logs/1237-review-int/status.jsonl",
+     "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-1.md"
+   ],
+   "expansionPaths": [
+     "docs/contract.md",
+     "docs/plans/202612/1237-review-int-plan.md",
+     "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-1.md",
+     "docs/plans/202612/logs/1237-review-int/status.jsonl",
+     "package.json",
+     "src/a.ts",
+     "src/b.ts",
+     "src/caller.ts",
+     "src/core.test.ts"
+   ]
+ }
+
+

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1740:28
    1738|     const aboveFence = contextBefore.slice(0, headerIdx);
    1739|     const insideFence = contextBefore.slice(beginIdx, endIdx);
    1740|     expect(aboveFence).not.toContain("src/caller.ts");
       |                            ^
    1741|     expect(aboveFence).not.toContain("docs/contract.md");
    1742|     expect(aboveFence).not.toContain("TASK 2: repair binding — Fixable…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 36 passed (41)
   Start at  17:06:14
   Duration  163.94s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wSfDWd/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
