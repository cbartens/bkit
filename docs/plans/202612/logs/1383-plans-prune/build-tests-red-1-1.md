Enforced: true
Red: 10
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1383-plans-prune-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "the keep list holds the plan, design, step log, decision files and installed skills only" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --fid deletes the run files of one feature in one commit" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --dry-run lists files and sizes and changes nothing" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune never deletes an untracked or changed file" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune never follows a symbolic link out of the log folder" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune skips a feature with an open worktree or a held lock" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "fids find, skills recommend and plans unreviewed answer the same after a prune" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all prunes closed issues only, and an issue-less feature only after a finished ship run" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all skips what it could not check and exits 80" | red | failure: [bkit-plans] unknown verb "prune" — run `bkit plans --help` : expected 2 to be 80 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/plans.test.ts` "issueClosed tells an open issue from a closed one on Linear and Jira" | red | failure: issueClosed is not a function |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/plans.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/plans.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/plans.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts (38 tests | 2 failed) 479ms
   ✓ parseWorkstreams (5)
     ✓ reads every WS block under the Suggested Workstreams heading, with its Requires 3ms
     ✓ stops at the next level-2 heading 1ms
     ✓ uses the last Suggested Workstreams section 0ms
     ✓ reads an inline Requires line directly under the heading 0ms
     ✓ no section, or no blocks in it, is an empty list 0ms
   ✓ parsePlans (4)
     ✓ reads Covers and Requires per plan 1ms
     ✓ reads inline Covers and Requires lines directly under the heading 0ms
     ✓ falls back to one plan per workstream 0ms
     ✓ stops at the next level-2 heading 0ms
   ✓ bkit plans parse (2)
     ✓ emits the plans and the workstreams 3ms
     ✓ zero workstreams exits 3 (the workflow's Failure Path) 1ms
   ✓ bkit plans comment (3)
     ✓ comment lists plans and their covered workstreams 6ms
     ✓ one plan is planned on this issue, with no filing line 5ms
     ✓ needs --owner-repo 1ms
   ✓ plan review summary and unreviewed listing (20)
     ✓ extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command 3ms
     ✓ extractPlanSummary prints not in this plan for missing sections and notes when no risky assumptions are marked 1ms
     ✓ pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs 45ms
     ✓ bkit plans unreviewed prints count and per-plan owner-runnable review commands 5ms
     ✓ pendingPlanReviews tolerates malformed status.jsonl lines without throwing 12ms
     ✓ pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths 39ms
     ✓ extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile 3ms
     ✓ extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings 1ms
     ✓ bkit plans summary normalizes an absolute --decision-file path to repo-relative in the summary comment 13ms
     ✓ plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative 75ms
     ✓ pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout 41ms
     ✓ bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths 52ms
     ✓ plans summary extracts non-empty Sensitive-file changes and confirmed state 17ms
     ✓ plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels 1ms
     ✓ plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes 26ms
     ✓ plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW 23ms
     ✓ plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants 1ms
     ✓ plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None 1ms
     ✓ plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd 7ms
     ✓ plans summary resolves Plan headers against the target worktree checkout rather than cwd 12ms
   ✓ plan review answers and the question they were given to (2)
     ✓ plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes 10ms
     ✓ plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked 11ms
   ❯ bkit plans prune keep list (1)
     × the keep list holds the plan, design, step log, decision files and installed skills only 40ms
   ❯ issueClosed (1)
     × issueClosed tells an open issue from a closed one on Linear and Jira 16ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > bkit plans prune keep list > the keep list holds the plan, design, step log, decision files and installed skills only
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:2041:32
    2039|     });
    2040|
    2041|     expect(code, err.join("")).toBe(0);
       |                                ^
    2042|     const left = [...kept, ...deleted].filter((rel) => fs.existsSync(p…
    2043|     expect(left).toEqual(kept);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.test.ts > issueClosed > issueClosed tells an open issue from a closed one on Linear and Jira
TypeError: issueClosed is not a function
 ❯ .bkit/core/engine/commands/workflow/plans.test.ts:2096:20
    2094|     ] as const) {
    2095|       vi.stubGlobal("fetch", linearIssue({ name, type }));
    2096|       expect(await issueClosed(linear), `linear ${type}`).toBe(closed);
       |                    ^
    2097|     }
    2098|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 36 passed (38)
   Start at  21:44:29
   Duration  970ms (tests 58%, transform 20%, import 19%, setup 2%)

JUNIT report written to /tmp/bkit-test-report-2tHa3Z/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/plans.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/plans.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/plans.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/plans.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts (8 tests | 8 failed) 5417ms
   ❯ bkit plans prune --fid (6)
     × prune --fid deletes the run files of one feature in one commit 418ms
     × prune --dry-run lists files and sizes and changes nothing 415ms
     × prune never deletes an untracked or changed file 477ms
     × prune never follows a symbolic link out of the log folder 762ms
     × prune skips a feature with an open worktree or a held lock 1119ms
     × fids find, skills recommend and plans unreviewed answer the same after a prune 1444ms
   ❯ bkit plans prune --all (2)
     × prune --all prunes closed issues only, and an issue-less feature only after a finished ship run 401ms
     × prune --all skips what it could not check and exits 80 377ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 8 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune --fid > prune --fid deletes the run files of one feature in one commit
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:168:38
    166|     const result = cli(c, ["plans", "prune", "--fid=11-done"]);
    167|
    168|     expect(result.code, result.text).toBe(0);
       |                                      ^
    169|     expect(runFilesLeft(c.root, "11-done")).toEqual([]);
    170|     expectKept(c.root, "11-done");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune --fid > prune --dry-run lists files and sizes and changes nothing
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:197:38
    195|     const result = cli(c, ["plans", "prune", "--fid=11-done", "--dry-r…
    196|
    197|     expect(result.code, result.text).toBe(0);
       |                                      ^
    198|     const numbers = numbersIn(reportAbout(result.stdout, "11-done"));
    199|     expect(numbers, result.stdout).toContain(RUN_FILES.length);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune --fid > prune never deletes an untracked or changed file
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:221:38
    219|     const result = cli(c, ["plans", "prune", "--fid=11-done"]);
    220|
    221|     expect(result.code, result.text).toBe(0);
       |                                      ^
    222|     expect(runFilesLeft(c.root, "11-done")).toEqual([]);
    223|     const read = (file: string) =>

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune --fid > prune never follows a symbolic link out of the log folder
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:253:38
    251|     cli(c, ["plans", "prune", "--fid=12-linked"]);
    252|
    253|     expect(result.code, result.text).toBe(0);
       |                                      ^
    254|     expect(runFilesLeft(c.root, "11-done")).toEqual([]);
    255|     expect(exists(outside, "inner.log")).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune --fid > prune skips a feature with an open worktree or a held lock
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:277:34
    275|     const free = cli(c, ["plans", "prune", "--fid=13-gamma"]);
    276|
    277|     expect(free.code, free.text).toBe(0);
       |                                  ^
    278|     expect(runFilesLeft(c.root, "13-gamma")).toEqual([]);
    279|     expect(runFilesLeft(c.root, "11-alpha")).toEqual(RUN_FILES);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune --fid > fids find, skills recommend and plans unreviewed answer the same after a prune
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:353:38
    351|     const pruned = cli(c, ["plans", "prune", `--fid=${fid}`]);
    352|
    353|     expect(pruned.code, pruned.text).toBe(0);
       |                                      ^
    354|     expect(runFilesLeft(c.root, fid)).toEqual([]);
    355|     expect(answers()).toEqual(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune --all > prune --all prunes closed issues only, and an issue-less feature only after a finished ship run
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:376:38
    374|     });
    375|
    376|     expect(result.code, result.text).toBe(0);
       |                                      ^
    377|     for (const fid of ["11-closed", "14-named", "tidy-notes"]) {
    378|       expect(runFilesLeft(c.root, fid), fid).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune --all > prune --all skips what it could not check and exits 80
AssertionError: [bkit-plans] unknown verb "prune" — run `bkit plans --help`
: expected 2 to be 80 // Object.is equality

- Expected
+ Received

- 80
+ 2

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:402:38
    400|     });
    401|
    402|     expect(result.code, result.text).toBe(80);
       |                                      ^
    403|     expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
    404|     expect(runFilesLeft(c.root, "15-unreadable")).toEqual(RUN_FILES);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯


 Test Files  1 failed (1)
      Tests  8 failed (8)
   Start at  21:44:32
   Duration  5.59s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-m4TmKV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
