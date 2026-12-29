Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1153-may-answer-each-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits" | red | failure: findUnclassifiedWorkflowPauses is not defined |
| 6 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows" | red | failure: expected 0 to be greater than or equal to 1 |
| 7 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes" | red | failure: collectGroup4PromptSurfaces is not defined |
| 8 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses" | red | failure: expected '`.bkit/core/prompts/bkit-plan-generat…' to contain 'bkit-build-plan-convert.md' |
| 9 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision" | red | failure: findUnclassifiedWorkflowPauses is not defined |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

Found 0 warnings and 0 errors.
Finished in 366ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (11 tests | 5 failed) 114ms
   ❯ managed-run ask-point authority (11)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 12ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 13ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 21ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 7ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 9ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 16ms
     × rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 9ms
     × rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 1ms
     × Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 9ms
     × Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 10ms
     × workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits
ReferenceError: findUnclassifiedWorkflowPauses is not defined
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:797:5
    795|     const liveWorkflows = readMarkdownDir(WORKFLOWS_DIR);
    796|
    797|     expect(findUnclassifiedWorkflowPauses(liveWorkflows, rows)).toEqua…
       |     ^
    798|
    799|     const escalateDiags = findUnclassifiedWorkflowPauses(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows
AssertionError: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:869:7
    867|     expect(
    868|       validateAuthorityTable(group4ManagerAttrTable, "synthetic-g4.md"…
    869|     ).toBeGreaterThanOrEqual(1);
       |       ^
    870|
    871|     const group1NonDashAttrTable = [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes
ReferenceError: collectGroup4PromptSurfaces is not defined
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:910:26
    908|   it("Group 4 prompt surface scan covers bkit-build-plan-convert TEST …
    909|     const livePrompts = readMarkdownDir(PROMPTS_DIR);
    910|     const liveSurfaces = collectGroup4PromptSurfaces(livePrompts);
       |                          ^
    911|
    912|     expect(findGroup4DelegationViolations(liveSurfaces)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses
AssertionError: expected '`.bkit/core/prompts/bkit-plan-generat…' to contain 'bkit-build-plan-convert.md'

- Expected
+ Received

- bkit-build-plan-convert.md
+ `.bkit/core/prompts/bkit-plan-generate.md`, `bkit-plan-update.md` Human-confirmation checkboxes on plans must never be ticked by an agent
+ `.bkit/core/prompts/bkit-utility-update-decisions.md` Departing from or rewriting an owner-confirmed decision ledger entry
+ `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` Block any task or fix editing a sensitive file not approved in the plan or decision record
+ `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:956:37
    954|     const renderedSensitivePromptText = group4PromptCoverageText(rende…
    955|
    956|     expect(coreSensitivePromptText).toContain("bkit-build-plan-convert…
       |                                     ^
    957|     expect(coreSensitivePromptText).toContain("bkit-debug-failure-diag…
    958|     expect(renderedSensitivePromptText).toContain("bkit-build-plan-con…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision
ReferenceError: findUnclassifiedWorkflowPauses is not defined
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1021:32
    1019|     const { rows } = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC),…
    1020|
    1021|     const pauseQuestionDiags = findUnclassifiedWorkflowPauses(
       |                                ^
    1022|       [
    1023|         {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 6 passed (11)
   Start at  23:09:55
   Duration  515ms (tests 37%, transform 36%, import 14%, setup 12%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-aaTOhc/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
