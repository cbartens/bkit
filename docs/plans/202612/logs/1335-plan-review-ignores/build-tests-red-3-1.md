Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" | red | failure: expected [ { workflow: 'ship', …(9) } ] to deeply equal [] |
| 10 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "local landing claims a deferral only where a command writes it" | red | failure: .bkit/core/.bkit/workflows.md: local landing claims a deferral without naming `decisions pending --defer --root=<worktree>`: expected 'Local landing follows ship\'s list-an…' to contain 'decisions pending --defer --root=<wor…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (15 tests | 1 failed) 18779ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 176ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 172ms
     ✓ stops the step when the command crashed or was misused 101ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 967ms
     ✓ ship gates on CI and merges the pinned head 1613ms
   ❯ choices taken without the owner reach the summary (headless, built CLI) (10)
     ✓ the build, debug and design lines end in summaries listing every choice 1529ms
     ✓ the comment body and the final message carry the same section 1525ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 2804ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 2389ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 2401ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 772ms
     × a failed deferral keeps every item listed for the retry 1866ms
     ✓ CLI decision provenance survives persistence and resume 1462ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 767ms
     ✓ a status file written before the change still produces a summary 233ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts > choices taken without the owner reach the summary (headless, built CLI) > a failed deferral keeps every item listed for the retry
AssertionError: expected [ { workflow: 'ship', …(9) } ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "answer": "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-12-26)",
+     "assumed": true,
+     "at": "2026-12-26T05:29:26Z",
+     "by": "ship",
+     "deferred": "needs-decision",
+     "file": "docs/plans/202611/logs/412-export-csv/build-decision-1-1.md",
+     "q": 1,
+     "rejected": false,
+     "type": "decision-answer",
+     "workflow": "ship",
+   },
+ ]

 ❯ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:780:59
    778|     const failed = sh(fillLine(defer!));
    779|     expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.to…
    780|     expect(statusRowsOf().filter((r) => "deferred" in r)).toEqual([]);
       |                                                           ^
    781|
    782|     // The ledger is writable again: the retry still lists the item an…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 14 passed (15)
   Start at  15:29:10
   Duration  18.98s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rn9n9R/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ask-point-authority.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (27 tests | 1 failed) 106ms
   ❯ managed-run ask-point authority (27)
     ✓ canonical table defines unique Point keys, valid Group 1-4 values, and consumer-clean prose 6ms
     ✓ every ASK_POINTS entry and workflow wait maps to a classified row 5ms
     ✓ every ask-bearing rule in rules.md is classified or in a content-guarded non-ask allowlist 11ms
     ✓ plan review is owner-only only when saved ask is enabled 3ms
     ✓ ship and local landing report assumptions without another question 2ms
     × local landing claims a deferral only where a command writes it 7ms
     ✓ rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table 3ms
     ✓ Group 2 and Group 3 rules carry active managed-run scoping and paired prompts accept owner or manager 4ms
     ✓ Group 4 rules and prompts never delegate authority to the manager 7ms
     ✓ rejects unclassified PAUSE_QUESTION, Q1 heading, per-workflow owner-pause, and prose reason waits 9ms
     ✓ rejects Group 4 manager attribution, empty cells, and missing or misclassified prompt rows 2ms
     ✓ Group 4 prompt surface scan covers bkit-build-plan-convert TEST EXCEPTION and Sensitive-file changes 5ms
     ✓ Group 4 non-delegation audit catches delegation on secondary prompt lines, plan-convert sensitive-file gates, and Group 4 workflow pauses 12ms
     ✓ workflow pause extractor rejects unclassified PAUSE_QUESTION, Q1, Action needed, and reordered owner-pause sites reusing reason=decision 2ms
     ✓ authority table completeness check rejects deletion of Group 4 prompt rows including prompt:sensitive-file-fix-now 7ms
     ✓ validateAuthorityTable rejects prose-header leaks, backticked issue refs, non-1153 ledger keys, and mid-cell bare Recommended: none 0ms
     ✓ parseAuthorityTable and splitEscapedPipeRow handle fenced blocks, missing separators, missing closing pipes, and escaped backslashes 0ms
     ✓ authority section enforces fail-closed unclassified default, Group 4 precedence over Group 2 and Group 3, and full Sensitive files scope 3ms
     ✓ Group 4 workflow and prompt surface collectors catch delegation in Confirm Assumed Items body, build Sensitive files gap and hard-blocker-accept, debug Sensitive file body, post-summary owner answers, and weakened prompt TEST EXCEPTION lines 0ms
     ✓ validateAuthorityTable rejects swapping an unpinned Group 4 rule such as rule:production-merge with a Group 1 rule 2ms
     ✓ Group 4 workflow scan catches manager delegation in Confirm Assumed Items, build sensitive-file and accept bodies, debug sensitive approval, and hyphenated managed-run wording 0ms
     ✓ validateAuthorityTable rejects swapping Group 4 owner-only security rules out of Group 4 9ms
     ✓ findUnclassifiedWorkflowPauses rejects plain or digit-bearing PAUSE_QUESTION values and quoted, space-separated, or line-continued owner-pause commands 2ms
     ✓ validateAuthorityTable rejects leaks in post-table prose and fenced blocks under Managed-run ask-point authority 0ms
     ✓ parseAuthorityTable rejects separator column-count mismatches and ignores single-line inline triple-backtick spans 0ms
     ✓ findUnclassifiedWorkflowPauses rejects quoted owner-pause reasons, Q{n} headings, digit-bearing PAUSE_QUESTION, combined prose waits, and prose-word collisions 2ms
     ✓ validateAuthorityTable rejects consumer-unclean leaks in post-table prose, fenced blocks, and repo-qualified issue references 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ask-point-authority.test.ts > managed-run ask-point authority > local landing claims a deferral only where a command writes it
AssertionError: .bkit/core/.bkit/workflows.md: local landing claims a deferral without naming `decisions pending --defer --root=<worktree>`: expected 'Local landing follows ship\'s list-an…' to contain 'decisions pending --defer --root=<wor…'

Expected: "decisions pending --defer --root=<worktree>"
Received: "Local landing follows ship's list-and-defer route: it lists every open assumed accept and defers it, without asking a question."

 ❯ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1375:11
    1373|           line,
    1374|           `${doc}: local landing claims a deferral without naming \`${…
    1375|         ).toContain(command);
       |           ^
    1376|       }
    1377|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 26 passed (27)
   Start at  15:29:30
   Duration  334ms (tests 62%, import 15%, setup 12%, transform 9%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2hUC57/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
