Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1153-may-answer-each-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines" | red | failure: expected 0 to be greater than or equal to 1 |
| 16 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule" | red | failure: expected 0 to be greater than or equal to 1 |
| 17 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording" | red | failure: expected 0 to be greater than or equal to 1 |
| 18 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4" | red | failure: swapping rule:production-merge out of Group 4 must fail validateAuthorityTable: expected 0 to be greater than or equal to 1 |
| 19 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands" | red | failure: expected 0 to be greater than or equal to 1 |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

Found 0 warnings and 0 errors.
Finished in 204ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (20 tests | 5 failed) 87ms
   ❯ managed-run ask-point authority (20)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 5ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 14ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 14ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 3ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 4ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 7ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 5ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 1ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 8ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 6ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 1ms
     ✓ authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 5ms
     ✓ validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 0ms
     ✓ parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 0ms
     ✓ authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 3ms
     × Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines 3ms
     × validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule 2ms
     × Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording 0ms
     × validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 2ms
     × findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines
AssertionError: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1833:69
    1831|       },
    1832|     ]);
    1833|     expect(findGroup4DelegationViolations(shipBodySurfaces).length).to…
       |                                                                     ^
    1834|
    1835|     const buildSensitiveGapSurfaces = collectGroup4WorkflowSurfaces([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule
AssertionError: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1901:26
    1899|
    1900|     const diags = validateAuthorityTable(swappedMd, CORE_WORKFLOWS_DOC…
    1901|     expect(diags.length).toBeGreaterThanOrEqual(1);
       |                          ^
    1902|     expect(diags).toEqual(
    1903|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording
AssertionError: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1926:68
    1924|       },
    1925|     ]);
    1926|     expect(findGroup4DelegationViolations(shipAssumedBody).length).toB…
       |                                                                    ^
    1927|
    1928|     const buildSensitiveAndApproved = collectGroup4WorkflowSurfaces([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4
AssertionError: swapping rule:production-merge out of Group 4 must fail validateAuthorityTable: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1994:9
    1992|         diags.length,
    1993|         `swapping ${rulePoint} out of Group 4 must fail validateAuthor…
    1994|       ).toBeGreaterThanOrEqual(1);
       |         ^
    1995|       expect(diags).toEqual(
    1996|         expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands
AssertionError: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2020:36
    2018|       rows,
    2019|     );
    2020|     expect(plainPauseDiags.length).toBeGreaterThanOrEqual(1);
       |                                    ^
    2021|     expect(JSON.stringify(plainPauseDiags)).toContain("ESCALATE_CAP");
    2022|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 15 passed (20)
   Start at  07:41:32
   Duration  292ms (tests 51%, setup 22%, transform 14%, import 11%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-FprvG1/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
