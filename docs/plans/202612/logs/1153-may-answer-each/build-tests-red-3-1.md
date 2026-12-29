Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1153-may-answer-each-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now" | red | failure: deleting prompt:sensitive-file-fix-now must produce structured completeness diagnostics: expected 0 to be greater than or equal to 1 |
| 11 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none" | red | failure: expected 0 to be greater than or equal to 2 |
| 12 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes" | red | failure: expected [ …(2) ] to have a length of 1 but got 2 |
| 13 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope" | red | failure: .bkit/core/.bkit/workflows.md must state that unclassified points fail closed to Group 4: expected 'Every ask-the-human rule, workflow pa…' to match /unclassified/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

Found 0 warnings and 0 errors.
Finished in 97ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1153-may-answer-each

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (15 tests | 4 failed) 74ms
   ❯ managed-run ask-point authority (15)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 7ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 5ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 11ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 3ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 3ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 7ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 8ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 2ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 5ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 10ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 2ms
     × authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 7ms
     × validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 0ms
     × parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 2ms
     × authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now
AssertionError: deleting prompt:sensitive-file-fix-now must produce structured completeness diagnostics: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1410:9
    1408|         diags.length,
    1409|         `deleting ${point} must produce structured completeness diagno…
    1410|       ).toBeGreaterThanOrEqual(1);
       |         ^
    1411|       expect(diags).toEqual(
    1412|         expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none
AssertionError: expected 0 to be greater than or equal to 2
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1445:31
    1443|
    1444|     const proseDiags = validateAuthorityTable(proseLeakMd, "synthetic-…
    1445|     expect(proseDiags.length).toBeGreaterThanOrEqual(2);
       |                               ^
    1446|     expect(proseDiags.map((d) => d.invariant)).toEqual(
    1447|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes
AssertionError: expected [ …(2) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1503:31
    1501|     const parsedFenced = parseAuthorityTable(fencedHeadingMd, "synthet…
    1502|     expect(parsedFenced.diagnostics).toEqual([]);
    1503|     expect(parsedFenced.rows).toHaveLength(1);
       |                               ^
    1504|     expect(parsedFenced.rows[0]?.point).toBe("rule:real");
    1505|     expect(parsedFenced.rows[0]?.line).toBe(13);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope
AssertionError: .bkit/core/.bkit/workflows.md must state that unclassified points fail closed to Group 4: expected 'Every ask-the-human rule, workflow pa…' to match /unclassified/i

- Expected:
/unclassified/i

+ Received:
"Every ask-the-human rule, workflow pause, and prompt confirmation check belongs to one of four authority groups (`1-4`):

- **Group `1` — Already covered:** Existing workflow rules already permit orchestrator action without new wording or a standing grant.
- **Group `2` — Manager may answer:** In an active managed run, the manager ranks options by `Decision order` and records its choice as a `by: manager` assumption with the deciding `step` and any deciding `goal`, or uses `via: manager` on directed status rows when relaying the owner's words.
- **Group `3` — Standing permission:** In an active managed run, the manager acts only within the limits of a run-start `manage-permission` grant holding the owner's own words.
- **Group `4` — Owner only, always:** The manager presents the decision and recommendation to the owner and waits. No manager answer or standing grant substitutes.

**Active-run boundary and resolution:**

- Group `2` and Group `3` exceptions apply only when `<git-common>/bkit-outbox/manage/*/active` exists and the session is dispatched for a child FID registered under `<git-common>/bkit-outbox/manage/{PARENT_FID}/active`.
- Standalone `/bkit-*` runs, unrelated ad hoc chats, and stale `active` files never activate Group `2` or Group `3` exceptions.
- **If** no active managed run covers the session → apply the base rules unchanged.
- **Else** → look up the point in the table below and apply its group (`1` existing workflow rule, `2` manager answers by `Decision order`, `3` manager checks run-start `manage-permission`, `4` owner only).

<!-- prettier-ignore -->"

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1544:9
    1542|         proseHeader,
    1543|         `${docPath} must state that unclassified points fail closed to…
    1544|       ).toMatch(/unclassified/i);
       |         ^
    1545|       expect(proseHeader, `${docPath} must state fail-closed resolutio…
    1546|         /fail[s]?\s+closed/i,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 11 passed (15)
   Start at  23:40:59
   Duration  270ms (tests 44%, transform 29%, import 14%, setup 12%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-iyK2sE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
