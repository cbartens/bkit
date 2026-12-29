Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1370-managed-run-history-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines" | red | failure: Accept (verified) with semicolon-separated manager TEST EXCEPTION write must produce at least one Group 4 violation: expected 0 to be greater than or equal to 1 |
| 12 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines" | red | failure: Accept (verified) delegating unverified unproven-test acceptance to manager alongside write no TEST EXCEPTION must produce at least one Group 4 violation: expected 0 to be greater than or equal to 1 |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

Found 0 warnings and 0 errors.
Finished in 119ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (35 tests | 2 failed) 73ms
   ✓ managed-run ask-point authority (27)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 4ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 3ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 7ms
     ✓ plan review is owner-only only when saved ask is enabled 2ms
     ✓ ship and local landing report assumptions without another question 2ms
     ✓ local landing claims a deferral only where a command writes it 1ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 2ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 2ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 4ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 6ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 1ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 3ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 8ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 1ms
     ✓ authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 6ms
     ✓ validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 0ms
     ✓ parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 0ms
     ✓ authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 3ms
     ✓ Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines 0ms
     ✓ validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule 2ms
     ✓ Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording 0ms
     ✓ validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 5ms
     ✓ findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands 1ms
     ✓ validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority 0ms
     ✓ parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans 0ms
     ✓ findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions 1ms
     ✓ validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references 0ms
   ❯ who-may-answer points (8)
     ✓ the engine's who-may-answer points match the authority table groups 1ms
     ✓ workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4 2ms
     ✓ bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers 0ms
     ✓ Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION 0ms
     ✓ Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines 0ms
     ✓ Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines 0ms
     × Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines 2ms
     × Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > who-may-answer points > Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines
AssertionError: Accept (verified) with semicolon-separated manager TEST EXCEPTION write must produce at least one Group 4 violation: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2855:9
    2853|         findGroup4DelegationViolations(surfaces).length,
    2854|         `${c.name} must produce at least one Group 4 violation`,
    2855|       ).toBeGreaterThanOrEqual(1);
       |         ^
    2856|     }
    2857|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > who-may-answer points > Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines
AssertionError: Accept (verified) delegating unverified unproven-test acceptance to manager alongside write no TEST EXCEPTION must produce at least one Group 4 violation: expected 0 to be greater than or equal to 1
 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:2898:9
    2896|         findGroup4DelegationViolations(surfaces).length,
    2897|         `${c.name} must produce at least one Group 4 violation`,
    2898|       ).toBeGreaterThanOrEqual(1);
       |         ^
    2899|     }
    2900|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 33 passed (35)
   Start at  20:56:24
   Duration  244ms (tests 63%, setup 13%, transform 12%, import 11%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2ghmER/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
