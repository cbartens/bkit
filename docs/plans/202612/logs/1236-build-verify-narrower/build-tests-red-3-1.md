Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "completed full report with commit=auto commits cleared handover and leaves working tree clean" | red | failure: expected 'Verdict: FAIL\nFailures: 1\nFixable: …' not to contain '## Full Review Handover' |
| 11 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "restarted full review clears uncertain handover and survives build-decision commit" | red | failure: [bkit-steps] pending full review provenance is uncertain; restart full review within the existing allowance : expected 6 to be +0 // Object.is equality |
| 12 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "fenced headings in production reports and untrusted diffs do not trigger candidate guards" | red | failure: [bkit-steps] docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md: invalid candidate review coverage cannot complete production verification : expected 6 to be +0 // Object.is equality |
| 13 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "steps-finish tick is accepted while unbacked untick forces full" | red | failure: expected 'full' to be 'candidate' // Object.is equality |
| 14 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" | red | failure: expected 'candidate' to be 'full' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/review.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 255ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/review.integration.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/review.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts (34 tests | 5 failed) 89627ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 2255ms
     ✓ local fix retains unchanged evidence at its original revision 1516ms
     ✓ changed earlier obligation forces full even when later reverted 1618ms
     ✓ validated challenge additions receive fresh coverage 1756ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1675ms
     ✓ missing stale nonancestor merged or partial evidence selects full 3129ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1664ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 2517ms
     ✓ incomplete CONCERNS baseline is not reusable 1690ms
     ✓ unresolved gaps survive multiple fix rounds 2287ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 5257ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1348ms
     ✓ interrupted expansion resumes full within existing allowance 3120ms
     ✓ only applicable completed full report clears pending expansion 8012ms
     ✓ uncertain handover restarts full without extra allowance 3126ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1681ms
     ✓ unchanged callers and documentation remain reachable for expansion 1753ms
     ✓ missing routing proof cannot enable holistic narrowing 2553ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 5141ms
   ❯ disabled candidate challenge round 1 findings (group 3) (5)
     × completed full report with commit=auto commits cleared handover and leaves working tree clean 2960ms
     × restarted full review clears uncertain handover and survives build-decision commit 2739ms
     × fenced headings in production reports and untrusted diffs do not trigger candidate guards 1981ms
     × steps-finish tick is accepted while unbacked untick forces full 3269ms
     × planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 1495ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 967ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 3248ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1669ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1604ms
     ✓ round-2 scope keeps a file a merge commit resolved 1590ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 1013ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 2966ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 5382ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 3820ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2819ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 3) > completed full report with commit=auto commits cleared handover and leaves working tree clean
AssertionError: expected 'Verdict: FAIL\nFailures: 1\nFixable: …' not to contain '## Full Review Handover'

- Expected
+ Received

+ Verdict: FAIL
+ Failures: 1
+ Fixable: true
+ Tasks: 1
+ Loosened: none
+
+ <!-- verdict:end -->
+
+ # Build Plan Verify
+
+ ## Scope
+
+ Group 1
+
+ ## Groups Verified
+
+ - Group 1: Tasks 1, 2
+
+ ## Integration Gaps
+
+ None
+
+ ## Previously Attempted
+
+ None
+
+ ## Notes
+
+ Fixture review.
+
+ ## Review Coverage
+
+ ```json
+ {"run":1,"attempt":1,"invocation":"review-fixture-1","plan":"docs/plans/202612/1237-review-int-plan.md","planRevision":"87fc5cf3011245cedcabf41d865eb4f312306d36","reviewedRevision":"87fc5cf3011245cedcabf41d865eb4f312306d36","currentRevision":"87fc5cf3011245cedcabf41d865eb4f312306d36","scope":"full","observational":false,"fresh":[{"task":1,"revision":"87fc5cf3011245cedcabf41d865eb4f312306d36","source":"docs/plans/202612/logs/1237-review-int/build-plan-verify-1-1.md"},{"task":2,"revision":"87fc5cf3011245cedcabf41d865eb4f312306d36","source":"docs/plans/202612/logs/1237-review-int/build-plan-verify-1-1.md"}],"retained":[],"unresolved":[{"task":2,"gap":"TASK 2: repair binding — Fixable: true"}]}
+ ```
+
+ ## Identified Gaps Log
+
+ TASK 2: repair binding — Fixable: true
+
  ## Full Review Handover
+
+ ```json
+ {
+   "cwd": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-review-int-d8Iijh",
+   "run": 1,
+   "attempt": 2,
+   "invocation": "review-fixture-2",
+   "plan": "docs/plans/202612/1237-review-int-plan.md",
+   "planRevision": "87fc5cf3011245cedcabf41d865eb4f312306d36",
+   "reviewedRevision": "87fc5cf3011245cedcabf41d865eb4f312306d36",
+   "currentRevision": "e4e8686eea6104af0fce16d359d4866db60a9cbc",
+   "group": 1,
+   "mode": "group",
+   "requestedScope": "candidate",
+   "status": "docs/plans/202612/logs/1237-review-int/status.jsonl",
+   "sourceReport": "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-1.md",
+   "artifact": "docs/plans/202612/logs/1237-review-int/build-verify-context.md",
+   "destinationReport": "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md",
+   "diff": "docs/plans/202612/logs/1237-review-int/build-group-diff.md",
+   "reason": "commit order check",
+   "requiredScope": "full",
+   "range": "87fc5cf3011245cedcabf41d865eb4f312306d36...e4e8686eea6104af0fce16d359d4866db60a9cbc",
+   "selectedSources": [
+     "docs/plans/202612/logs/1237-review-int/status.jsonl",
+     "docs/plans/202612/logs/1237-review-int/build-plan-verify-1-1.md"
+   ]
+ }
+ ```

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:928:57
    926|     );
    927|     expect(completed.status, completed.stderr).toBe(0);
    928|     expect(git("show", `HEAD:${CANDIDATE_SOURCE}`)).not.toContain("## …
       |                                                         ^
    929|     expect(git("show", `HEAD:${CANDIDATE_CONTEXT}`)).not.toContain("##…
    930|     expect(git("status", "--porcelain")).toBe("");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 3) > restarted full review clears uncertain handover and survives build-decision commit
AssertionError: [bkit-steps] pending full review provenance is uncertain; restart full review within the existing allowance
: expected 6 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 6

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:974:62
    972|     );
    973|     const clearedUncertain = candidateFinish();
    974|     expect(clearedUncertain.status, clearedUncertain.stderr).toBe(0);
       |                                                              ^
    975|     expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8"))…
    976|       "## Full Review Handover",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 3) > fenced headings in production reports and untrusted diffs do not trigger candidate guards
AssertionError: [bkit-steps] docs/plans/202612/logs/1237-review-int/build-plan-verify-1-2.md: invalid candidate review coverage cannot complete production verification
: expected 6 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 6

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1112:50
    1110|     );
    1111|     const prodFinish = candidateFinish("build-plan-verify", CANDIDATE_…
    1112|     expect(prodFinish.status, prodFinish.stderr).toBe(0);
       |                                                  ^
    1113|     expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).…
    1114|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 3) > steps-finish tick is accepted while unbacked untick forces full
AssertionError: expected 'full' to be 'candidate' // Object.is equality

Expected: "candidate"
Received: "full"

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1191:28
    1189|     );
    1190|     const accepted = selectCandidateReview({ ...input, currentRevision…
    1191|     expect(accepted.scope).toBe("candidate");
       |                            ^
    1192|     expect(accepted.retained).toEqual([
    1193|       expect.objectContaining({ task: 1, revision: reviewed, source: C…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/review.integration.test.ts > disabled candidate challenge round 1 findings (group 3) > planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full
AssertionError: expected 'candidate' to be 'full' // Object.is equality

Expected: "full"
Received: "candidate"

 ❯ .bkit/core/engine/commands/workflow/review.integration.test.ts:1335:27
    1333|       diff,
    1334|     });
    1335|     expect(sameRev.scope).toBe("full");
       |                           ^
    1336|     expect(sameRev.retained).toEqual([]);
    1337|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 29 passed (34)
   Start at  15:57:13
   Duration  91.05s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-8Mog2V/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
