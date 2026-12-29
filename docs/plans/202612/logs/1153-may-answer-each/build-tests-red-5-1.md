Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1153-may-answer-each-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority" | red | failure: expected 0 to be greater than or equal to 3 |
| 21 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans" | red | failure: expected 0 to be greater than or equal to 1 |
| 22 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions" | red | failure: expected 0 to be greater than or equal to 1 |
| 23 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references" | red | failure: expected 0 to be greater than or equal to 4 |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

Found 0 warnings and 0 errors.
Finished in 438ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (24 tests | 4 failed) 154ms
   ❯ managed-run ask-point authority (24)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 9ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 9ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 16ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 5ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 8ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 12ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 15ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 2ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 13ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 16ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 4ms
     ✓ authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 10ms
     ✓ validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 0ms
     ✓ parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 0ms
     ✓ authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 5ms
     ✓ Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines 0ms
     ✓ validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule 3ms
     ✓ Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording 0ms
     ✓ validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 11ms
     ✓ findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands 3ms
     × validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority 6ms
     × parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans 1ms
     × findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions 3ms
     × validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority
AssertionError: expected 0 to be greater than or equal to 3
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2232:35
    2230|
    2231|     const postTableDiags = validateAuthorityTable(postTableLeakMd, "sy…
    2232|     expect(postTableDiags.length).toBeGreaterThanOrEqual(3);
       |                                   ^
    2233|     expect(postTableDiags.map((d) => d.invariant)).toEqual(
    2234|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans
AssertionError: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2286:47
    2284|
    2285|     const parsedMismatch = parseAuthorityTable(sepMismatchMd, "synthet…
    2286|     expect(parsedMismatch.diagnostics.length).toBeGreaterThanOrEqual(1…
       |                                               ^
    2287|     expect(parsedMismatch.diagnostics[0]).toMatchObject({
    2288|       file: "synthetic-sep-mismatch.md",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions
AssertionError: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2340:35
    2338|       rows,
    2339|     );
    2340|     expect(qnHeadingDiags.length).toBeGreaterThanOrEqual(1);
       |                                   ^
    2341|     expect(JSON.stringify(qnHeadingDiags)).toContain("Protected file");
    2342|     expect(qnHeadingDiags[0]).toMatchObject({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references
AssertionError: expected 0 to be greater than or equal to 4
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2402:35
    2400|       "synthetic-post-table-clean.md",
    2401|     );
    2402|     expect(postTableDiags.length).toBeGreaterThanOrEqual(4);
       |                                   ^
    2403|     expect(postTableDiags.map((d) => d.invariant)).toEqual(
    2404|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 20 passed (24)
   Start at  09:54:44
   Duration  627ms (tests 43%, transform 34%, import 11%, setup 11%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-VKJydY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
