Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "has no coverage findings" | red | failure: expected [ Array(1) ] to deeply equal [] |
| 6 | `.bkit/core/engine/render/trackers.test.ts` "bkit-build: the none render matches its baseline byte for byte" | red | failure: Snapshot `none render baselines > bkit-build: the none render matches its baseline byte for byte 1` mismatched |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Limits line names decisions route as the allowance grant" | lint | bkit:lint:file exited 1 on `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: fix the test until it lints clean (output below) |

## Gaps

- TASK 6 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Limits line names decisions route as the allowance grant" `lint` — bkit:lint:file exited 1 on `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: fix the test until it lints clean (output below)

## Lint output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions-coverage.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions-coverage.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts (29 tests | 1 failed) 512ms
   ✓ checkCoverage (11)
     ✓ the fixture passes 4ms
     ✓ a standing line no entry matches fails and prints the entry to add 1ms
     ✓ a local entry whose text left its file fails 0ms
     ✓ a listed verbatim carrier without the text fails 0ms
     ✓ a condensed carrier without a tagged local line fails 0ms
     ✓ a clause tagged with the rule backs a condensed carrier 0ms
     ✓ a tag naming no rule fails instead of pointing at another rule 1ms
     ✓ a clause rule or tag naming no rule fails 0ms
     ✓ a fit tag naming no rule or clause fails 0ms
     ✓ two entries 80% alike are flagged 1ms
     ✓ a drift excerpt not on its cited line fails 1ms
   ✓ refreshLocal (4)
     ✓ rewrites the copy of a line reworded in place, keeping its tags 1ms
     ✓ leaves a deleted line and an unrelated new line in its place for a person to decide 0ms
     ✓ pairs a reworded line only with a line between the same unchanged neighbours 0ms
     ✓ changes nothing when every copy still matches 0ms
   ✓ checkCarry (5)
     ✓ a carry line naming each prompt that holds the whole rule passes 0ms
     ✓ a carry line naming a prompt without the whole rule fails 0ms
     ✓ a prompt holding a bkit rule its carry line does not name fails 0ms
     ✓ sync rewrites a copy of the rule's retired text in a carrying prompt's block 0ms
     ✓ a prompt that carries no rule is listed 0ms
   ✓ open review items (2)
     ✓ a fit tag without a keep reason is open 0ms
     ✓ a drift item without a kept reason is open 0ms
   ❯ the repo (7)
     × has no coverage findings 412ms
     ✓ has no unreviewed near-alike entries 36ms
     ✓ every fit tag matches its target or records why it stays 3ms
     ✓ every prompt carries verbatim each rule its carry line names 16ms
     ✓ no prompt carries a bkit rule its carry line does not name 15ms
     ✓ every prompt carries at least one rule 15ms
     ✓ every drift item is fixed or carries a kept reason 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions-coverage.test.ts > the repo > has no coverage findings
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "`commit-only-your-files`: drift `bkit-build:484` does not hold \"--only-if-dirty-tracked --scope=core --mode=commit\"",
+ ]

 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts:350:42
    348| describe("the repo", () => {
    349|   it("has no coverage findings", { timeout: localLimit(60_000) }, () =…
    350|     expect(checkCoverage(STORE, CORPUS)).toEqual([]);
       |                                          ^
    351|     // No stray blank line between Decision Pause step 6's last route …
    352|     const build = fs.readFileSync(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 28 passed (29)
   Start at  11:14:21
   Duration  750ms (tests 84%, import 9%, setup 4%, transform 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-CJFSSp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/render/trackers.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/render/trackers.test.ts

```

## Runner output — `.bkit/core/engine/render/trackers.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/render/trackers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes

 ❯ .bkit/core/engine/render/trackers.test.ts (109 tests | 1 failed) 157ms
   ✓ substituteWorkflow — tracker groups (14)
     ✓ removes spaces exposed by an empty inline group without stripping Markdown breaks 2ms
     ✓ removes orphan indentation before a kept block's blank first line 0ms
     ✓ preserves an inline Markdown hard break before an empty marker 0ms
     ✓ preserves a hard break after text on a CR-only line 0ms
     ✓ does not rescan the whole document for each hard-break check 44ms
     ✓ keeps the chosen tracker's block; none collapses to the generic skip message 1ms
     ✓ preserves a list-number prefix on the resolved pair 0ms
     ✓ uses a pair's trailing false block under none instead of the generic stub 1ms
     ✓ resolves multiple pairs 0ms
     ✓ does not jam content that follows a pair with no trailing false block 0ms
     ✓ keeps the jira block of a three-tracker group under jira 0ms
     ✓ leaves a group without a jira block whole under jira, so its markers are orphans 0ms
     ✓ flags a lone github block (no linear) as an orphan 0ms
     ✓ flags a lone jira block (no github, linear) as an orphan 0ms
   ✓ substituteWorkflow — true/false conditionals (9)
     ✓ `true` keeps content when wired (github), removes it entirely under none (no stub) 0ms
     ✓ `true` keeps content when wired (linear), removes it entirely under none (no stub) 0ms
     ✓ `true` keeps content when wired (jira), removes it entirely under none (no stub) 0ms
     ✓ `false` keeps content only under none, removes it when wired (github) 0ms
     ✓ `false` keeps content only under none, removes it when wired (linear) 0ms
     ✓ `false` keeps content only under none, removes it when wired (jira) 0ms
     ✓ resolves a pair nested inside a `true` block 0ms
     ✓ resolves a three-tracker group nested inside a `true` block under jira 1ms
     ✓ flags an unbalanced true marker as an orphan 0ms
   ✓ real workflow sources (37)
     ✓ bkit-build resolves cleanly for github 3ms
     ✓ bkit-build resolves cleanly for linear 2ms
     ✓ bkit-build resolves cleanly for jira 3ms
     ✓ bkit-build resolves cleanly for none 1ms
     ✓ bkit-ship resolves cleanly for github 1ms
     ✓ bkit-ship resolves cleanly for linear 1ms
     ✓ bkit-ship resolves cleanly for jira 1ms
     ✓ bkit-ship resolves cleanly for none 1ms
     ✓ bkit-debug resolves cleanly for github 1ms
     ✓ bkit-debug resolves cleanly for linear 1ms
     ✓ bkit-debug resolves cleanly for jira 1ms
     ✓ bkit-debug resolves cleanly for none 1ms
     ✓ bkit-design resolves cleanly for github 1ms
     ✓ bkit-design resolves cleanly for linear 1ms
     ✓ bkit-design resolves cleanly for jira 1ms
     ✓ bkit-design resolves cleanly for none 1ms
     ✓ bkit-plan resolves cleanly for github 1ms
     ✓ bkit-plan resolves cleanly for linear 1ms
     ✓ bkit-plan resolves cleanly for jira 1ms
     ✓ bkit-plan resolves cleanly for none 0ms
     ✓ bkit-auto resolves cleanly for github 0ms
     ✓ bkit-auto resolves cleanly for linear 0ms
     ✓ bkit-auto resolves cleanly for jira 0ms
     ✓ bkit-auto resolves cleanly for none 0ms
     ✓ every github block has a matching linear and jira block; no legacy none markers remain 2ms
     ✓ bkit-build leaks no tracker-only token into the none render (#202 guard) 2ms
     ✓ bkit-ship leaks no tracker-only token into the none render (#202 guard) 1ms
     ✓ bkit-debug leaks no tracker-only token into the none render (#202 guard) 1ms
     ✓ bkit-design leaks no tracker-only token into the none render (#202 guard) 1ms
     ✓ bkit-plan leaks no tracker-only token into the none render (#202 guard) 1ms
     ✓ bkit-auto leaks no tracker-only token into the none render (#202 guard) 0ms
     ✓ bkit-build has no identical github/linear pair (should be a true block) 1ms
     ✓ bkit-ship has no identical github/linear pair (should be a true block) 0ms
     ✓ bkit-debug has no identical github/linear pair (should be a true block) 0ms
     ✓ bkit-design has no identical github/linear pair (should be a true block) 0ms
     ✓ bkit-plan has no identical github/linear pair (should be a true block) 0ms
     ✓ bkit-auto has no identical github/linear pair (should be a true block) 0ms
   ✓ issue-less runs render only under a wired tracker (20)
     ✓ bkit-design: the none render carries none of the issue-less machinery 0ms
     ✓ bkit-design: the github render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-design: the linear render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-design: the jira render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-plan: the none render carries none of the issue-less machinery 0ms
     ✓ bkit-plan: the github render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-plan: the linear render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-plan: the jira render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-build: the none render carries none of the issue-less machinery 1ms
     ✓ bkit-build: the github render keeps the warning bullet once and the recovery in Step 1 2ms
     ✓ bkit-build: the linear render keeps the warning bullet once and the recovery in Step 1 3ms
     ✓ bkit-build: the jira render keeps the warning bullet once and the recovery in Step 1 3ms
     ✓ bkit-debug: the none render carries none of the issue-less machinery 1ms
     ✓ bkit-debug: the github render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-debug: the linear render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-debug: the jira render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-ship: the none render carries none of the issue-less machinery 1ms
     ✓ bkit-ship: the github render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-ship: the linear render keeps the warning bullet once and the recovery in Step 1 1ms
     ✓ bkit-ship: the jira render keeps the warning bullet once and the recovery in Step 1 1ms
   ❯ none render baselines (5)
     ✓ bkit-design: the none render matches its baseline byte for byte 2ms
     ✓ bkit-plan: the none render matches its baseline byte for byte 2ms
     × bkit-build: the none render matches its baseline byte for byte 6ms
     ✓ bkit-debug: the none render matches its baseline byte for byte 1ms
     ✓ bkit-ship: the none render matches its baseline byte for byte 1ms
   ✓ real prompt sources (10)
     ✓ every prompt resolves cleanly for github 4ms
     ✓ every prompt resolves cleanly for linear 4ms
     ✓ every prompt resolves cleanly for jira 4ms
     ✓ every prompt resolves cleanly for none 3ms
     ✓ source frontmatter carries no bare HTML-comment line (invalid YAML) 2ms
     ✓ roadmap agent gets only the chosen tracker's read tools 1ms
     ✓ tracker agent gets only the chosen tracker's read and field-write tools 1ms
     ✓ audit agent gets only the chosen tracker's comment and search tools 1ms
     ✓ audit agent searches for the template's audit parent only when a tracker is wired 1ms
     ✓ audit agent posts its summary only when a tracker is wired 1ms
   ✓ issue-scan call sites (#135) (12)
     ✓ bkit-design wires a github scan whose hits the engine reads 1ms
     ✓ bkit-design wires a linear scan whose hits the engine reads 1ms
     ✓ bkit-design wires a jira scan whose hits the engine reads 1ms
     ✓ bkit-design omits the scan entirely under none (no tracker call) 0ms
     ✓ bkit-plan wires a github scan whose hits the engine reads 1ms
     ✓ bkit-plan wires a linear scan whose hits the engine reads 1ms
     ✓ bkit-plan wires a jira scan whose hits the engine reads 1ms
     ✓ bkit-plan omits the scan entirely under none (no tracker call) 0ms
     ✓ bkit-debug wires a github scan whose hits the engine reads 1ms
     ✓ bkit-debug wires a linear scan whose hits the engine reads 1ms
     ✓ bkit-debug wires a jira scan whose hits the engine reads 1ms
     ✓ bkit-debug omits the scan entirely under none (no tracker call) 1ms
   ✓ renderedWorkflowHeader (2)
     ✓ strips optional YAML frontmatter and slices before the first ## heading 0ms
     ✓ returns the full body when no ## heading is present 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/render/trackers.test.ts > none render baselines > bkit-build: the none render matches its baseline byte for byte
Error: Snapshot `none render baselines > bkit-build: the none render matches its baseline byte for byte 1` mismatched

- Expected
+ Received

@@ -317,10 +317,11 @@

     Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
     - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
     - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
     - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
+
  7. Record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = step 4's message, word for word, then the decision file, plus the line `Stopped by the owner ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
     - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
       ```bash
       "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
       ```

 ❯ .bkit/core/engine/render/trackers.test.ts:421:7
    419|     it(`${wf}: the none render matches its baseline byte for byte`, as…
    420|       const out = substituteWorkflow(source(wf), "none").output;
    421|       await expect(out).toMatchFileSnapshot(path.join(BASELINES, `${wf…
       |       ^
    422|     });
    423|   }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


  Snapshots  1 failed
 Test Files  1 failed (1)
      Tests  1 failed | 108 passed (109)
   Start at  11:14:22
   Duration  346ms (tests 80%, setup 13%, import 3%, transform 2%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zvvgw9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1001-build-engine-routes
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3167:7: error vitest(no-conditional-in-test): Avoid having conditionals in tests. help: Replace conditionals with separate test cases for each branch to keep tests deterministic and easy to understand.
.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3167:28: error vitest(no-conditional-expect): Unexpected conditional expect help: Avoid calling `expect` conditionally
 ELIFECYCLE  Command failed with exit code 1.
```
