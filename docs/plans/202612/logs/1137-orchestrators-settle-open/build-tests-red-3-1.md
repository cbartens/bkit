Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1137-orchestrators-settle-open-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders" | red | failure: expected ' "{BKIT}" decisions record --fi…' to match /--from-settled="?(?:docs\/plans…/plans\ |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation" | red | failure: [bkit-decisions] unknown flag --from-settled : expected 2 to be +0 // Object.is equality |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error" | red | failure: expected exit 2 for "https://user:secret@example.com/docs": expected +0 to be 2 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

Found 0 warnings and 0 errors.
Finished in 422ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (394 tests | 1 failed) 1459ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 102ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 3ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 38ms
     ✓ close next-label snapshots single-quote each label name 41ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 47ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 2ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 5ms
     ✓ bounds interrupted reviewer recovery before completion 4ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 5ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 2ms
     ✓ plan calls only verbs and flags the CLI has 2ms
     ✓ build calls only verbs and flags the CLI has 4ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 3ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 19ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 5ms
     ✓ no prompt or workflow names --result-file 10ms
     ✓ no workflow names decision-items.json or decisions compose 2ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 2ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 6ms
     ✓ no prompt or workflow writes a file with a shell heredoc 9ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 3ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 7ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 3ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 2ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 2ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 1ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 1ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 2ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 1ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 2ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 1ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 28ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 24ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 1ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 2ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 1ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 1ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 1ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 2ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 1ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (53)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 1ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 1ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 0ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 12ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 1ms
     ✓ Plan Current posts a comment whether it runs or skips 1ms
     ✓ Plan Current's skipped comment says no plan anchor 1ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 2ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 1ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 1ms
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 1ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 1ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 1ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 1ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 1ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 1ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 1ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 2ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 1ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 3ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 1ms
     ✓ design: the step table matches the step headings and their --step= calls 2ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 2ms
     ✓ debug: the step table matches the step headings and their --step= calls 1ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 1ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 5ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ design never reads a verdict outside `steps finish` 1ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 1ms
     ✓ ship never reads a verdict outside `steps finish` 1ms
   ✓ status route --require=strategy (3)
     ✓ status route --require=strategy is used at exactly the four strategy-routing sites 3ms
     ✓ every strategy route site holds repeatTests and passes Repeat tests in the agent Context 3ms
     ✓ gaps remediate and failure diagnose apply PIVOT and FINAL to Repeat tests only 1ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 5ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Failure Path/ writes the diff right before its agents 1ms
     ✓ ship /Step 5 — / writes the diff right before its agents 1ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 1ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 1ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 10ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 19ms
     ✓ replaces each phase fallback with one complete fenced result 10ms
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 0ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 0ms
     ✓ plan close names the file that holds the open questions 0ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 1ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 1ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 1ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 1ms
     ✓ plan never lists versions with an `ls` glob 1ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 0ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 1ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 2ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 1ms
     ✓ plan passes its summary file 1ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 1ms
     ✓ ship passes its summary path plus the missing-summary line 1ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 6ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 6ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 1ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 1ms
     ✓ ship: the No issue bullet sits in a tracker true block 1ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 2ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 2ms
     ✓ plan reads the parent design and audit reports from `fids design` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 1ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 2ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 5ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 2ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 2ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 2ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 4ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 1ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 2ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 2ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 5ms
     ✓ debug Steps 9 and 10 push nothing on dev 2ms
     ✓ the TRIGGER_PR commit is unreachable on dev 2ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 15ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 1ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 1ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 1ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 1ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 1ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 3ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 2ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 16ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 21ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 18ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 1ms
     ✓ summary creates only the unproven test question 2ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 2ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 2ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 7ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 298ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 2ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 2ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 50ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 7ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 1ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (5)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 3ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 4ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 2ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 1ms
     ✓ the smaller-alternative checks skip every plan that has a source design 1ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 0ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 1ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 0ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ verify and challenge Fixable rules (3)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 55ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 4ms
   ❯ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 4ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 1ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 2ms
     × design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 31ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > orchestrators settle open questions before close > design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders
AssertionError: expected '       "{BKIT}" decisions record --fi…' to match /--from-settled="?(?:docs\/plans…/plans\

- Expected:
/--from-settled="?(?:docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/design-settled-\{RUN\}\.md)"?/

+ Received:
"       \"{BKIT}\" decisions record --file=\"{STATUS}\" --workflow=design --point=design.questions --question=\"{question}\" --chose=\"{chose}\" --step={step} --reason=\"{reason}\" --evidence=\"{evidence}\" --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md\" >/dev/null || exit 1"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4369:26
    4367|       expect(recordLine).toContain('--file="{STATUS}"');
    4368|       expect(recordLine).toContain(`--workflow=${name}`);
    4369|       expect(recordLine).toMatch(
       |                          ^
    4370|         new RegExp(`--from-settled="?(?:${settledFile.replace(/[.*+?^$…
    4371|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 393 passed (394)
   Start at  18:33:10
   Duration  2.33s (tests 70%, import 16%, transform 11%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-O0Rzut/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/decisions.test.ts

Found 0 warnings and 0 errors.
Finished in 392ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/decisions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1137-orchestrators-settle-open

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts (202 tests | 2 failed) 39373ms
   ✓ bkit decisions apply --by=rerun (6)
     ✓ records the re-run under Q1 and closes the file 235ms
     ✓ records the re-run as a Q1 row and the pause reads DECIDED 102ms
     ✓ refuses a file without Gate: FAIL or not OPEN 66ms
     ✓ refuses a Gate: FAIL file whose Q1 is an item, not the loop question 43ms
     ✓ refuses a loop file with an undecided item question 124ms
     ✓ refuses a file whose only Gate: FAIL line is in an item body 58ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 388ms
     ✓ decisions skip exits 3, not 1, on a malformed status.jsonl beside the decision file, and lists 3 48ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 284ms
     ✓ decisions skip exits 1 when the Source changed header is missing 247ms
     ✓ decisions skip exits 1 when an item is not Accept 390ms
     ✓ decisions skip exits 1 when the loop question is not Decide 340ms
     ✓ decisions skip exits 1 for a pause that is not from verify or holistic 289ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 584ms
     ✓ decisions skip exits 2 for a missing file 41ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question 116ms
     ✓ takes each recommendation: an Accept is assumed, Fix now is written as such 141ms
     ✓ leaves hard blockers for the owner and exits with the hard-blocker code 132ms
     ✓ a Recommended: none line with words after none passes the check and is a hard blocker headless 110ms
     ✓ apply --by=headless leaves a Recommended: none item for the owner 93ms
     ✓ labels the runtime from the main checkout's Cursor marker when run in a build worktree 227ms
   ✓ parseDecisionItems (11)
     ✓ parseDecisionItems keeps the bare option name, dropping the letter 1ms
     ✓ a decision file written before the letters still parses 0ms
     ✓ parseDecisionItems reads a lettered decision as the option its letter labels 1ms
     ✓ parseDecisionItems reads one option per line and drops each effect 0ms
     ✓ parseDecisionItems reads Recommended: none as a hard blocker 0ms
     ✓ a lettered decision in a per-line file reads as the option its letter labels 0ms
     ✓ a per-line option whose text holds a slash or a middle dot stays one option 0ms
     ✓ a file mixing both layouts parses each item in its own layout 0ms
     ✓ reads the task a Fix now item names on its Fix task line 0ms
     ✓ decisionHeader reads the header block only 0ms
     ✓ a lettered assumed Accept decision still reads as assumed 0ms
   ✓ applyRecommendations (4)
     ✓ a Try again loop answer settles the loop alone; the items wait for the next round 0ms
     ✓ a lettered recommendation still settles its item by name 0ms
     ✓ with no loop, an item offering Try again is an ordinary item and the others are still applied 0ms
     ✓ applyRecommendations reads a lettered Try again decision as the loop answer 0ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ pending lists each assumed Accept nobody confirmed 162ms
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 385ms
     ✓ apply --by=owner --confirm confirms an assumed item in a per-line file 168ms
     ✓ confirming Q1 of an old per-line file with two assumed Accepts leaves Q2 confirmable 251ms
     ✓ pending lists the second assumed Accept of an old per-line file after the first is confirmed 195ms
     ✓ refuses an item that is not an assumed Accept, or a call without one of --confirm / --reject 153ms
     ✓ --defer writes one needs-decision deferral per listed item, then lists none 271ms
     ✓ pending --defer keeps the answer and marks it needs-decision 285ms
     ✓ --defer letters the options in the deferral row 216ms
     ✓ pending refuses an invalid slug before decision lookup and leaves the fixture unchanged 170ms
     ✓ refuses a malformed --month 63ms
   ✓ bkit decisions check (12)
     ✓ refuses a question without lettered options, naming it 54ms
     ✓ refuses Q1 when the engine file holds the loop question 47ms
     ✓ refuses a question line written with an en dash, naming the line 57ms
     ✓ refuses a question whose bold closes before the colon, naming the line 40ms
     ✓ refuses a question line behind a list marker on a loop pause, naming the line 47ms
     ✓ refuses a question written as **Question 2 on a loop pause, naming the line 63ms
     ✓ accepts a correctly written question numbered Q10 46ms
     ✓ refuses a file with no question when the engine file holds no loop question 38ms
     ✓ refuses a Status, Source changed or Gate line in the orchestrator's header 141ms
     ✓ refuses a decision file whose question count no longer matches the engine file's loop options 42ms
     ✓ accepts questions numbered from Q1 when the pause has no engine file 62ms
     ✓ refuses a Decision, Fix task, Rejected or Deferred line in the orchestrator's file 197ms
   ✓ bkit decisions counts (43)
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=verify) 131ms
     ✓ check renders the repaired pause from its recorded counts (rerunFrom=null) 117ms
     ✓ check reads an older loop row without adding unrecorded progress or attempts 44ms
     ✓ check returns no loop display for a bare counts row 44ms
     ✓ counts leaves a malformed status file byte-for-byte intact on each retry 39ms
     ✓ counts appends a separate row when the last status line has no final newline 98ms
     ✓ counts keeps the fix-round effect for a tests-loop retry 114ms
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 471ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 565ms
     ✓ counts words Try again as a gate re-run on a gate-only pause 166ms
     ✓ counts does not promise a fix when no failing test fails on the base 103ms
     ✓ counts does not claim progress on a first round 118ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 530ms
     ✓ carries the attempt, max and progress numbers in the row's loop 110ms
     ✓ recommends Decide when the last round changed no source 509ms
     ✓ recommends Try again when the last round made progress 675ms
     ✓ engine file recommends Stop when the base check is all and no questions are counted 110ms
     ✓ engine file recommends Decide when the base check is all and questions are counted 115ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 495ms
     ✓ prints the attempt, progress, base and loop question lines in show 107ms
     ✓ --loop=holistic counts only the rounds since the whole-feature check was last clean 118ms
     ✓ holistic limit pause prints the rounds run, never above max 80ms
     ✓ prints the group gate's failing tests per round for the verify loop 85ms
     ✓ --loop on an unknown trend says the limit is used up 82ms
     ✓ --loop on an unknown trend below the limit does not say the limit is used up 69ms
     ✓ base check all in adopt mode adds the merge sentence 196ms
     ✓ base check some with undetermined cases counts only the branch's as fixable 109ms
     ✓ --loop writes an effect for each loop option, Stop included when no item is counted 89ms
     ✓ prints the holistic gate's failing tests per round for the holistic loop 94ms
     ✓ a used-up limit with ask true still recommends Try again when the last round made progress 83ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 159ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 168ms
     ✓ a second used-up pause with nobody to ask recommends Stop even with items of its own 75ms
     ✓ a used-up pause from an earlier run does not make this run's first used-up pause recommend Stop 89ms
     ✓ --loop on an unknown trend recommends Try again without claiming progress 85ms
     ✓ base check all says a gate still red after resume comes from this branch 81ms
     ✓ base check some names the split 89ms
     ✓ base check none keeps the trend and names the branch 95ms
     ✓ base check unknown keeps the trend and says why 78ms
     ✓ Try again is offered for every base verdict 747ms
     ✓ base check prints how many failing tests are also red on base 200ms
     ✓ a missing or malformed base check is a usage error that names the problem 83ms
     ✓ --loop needs --file 62ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 128ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --confirm appends the owner's ship Accept row without the reason and writes no file 138ms
     ✓ --answer appends the loop answer as a Q1 row after the counts row 51ms
     ✓ --answer refuses a --reason-file and writes no row; a bare --answer appends one 53ms
     ✓ --answer=Q2=B --fix-task=Q2=31 records Fix now with its task 58ms
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 141ms
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 135ms
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 171ms
     ✓ a lone --fix-task with --by is refused, naming the lone form 107ms
     ✓ --answer with --fix-task still requires --by=owner 62ms
     ✓ --answer with no --by on a question already recorded Fix now names the lone --fix-task form 102ms
     ✓ --answer with no --by on an in-file Fix now with no recorded by keeps the plain error 36ms
     ✓ refuses an --answer that is not Q{n} and an option letter 66ms
     ✓ refuses --reason as an unknown flag 82ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 143ms
   ✓ bkit decisions apply --by=headless (1)
     ✓ exits non-zero on a decision file with no readable question 29ms
   ✓ bkit decisions apply --by=headless (2)
     ✓ exits 6 on a loop pause whose own questions decisions check refuses 32ms
     ✓ the apply verb names the decisions check refusal and lists every exit code it returns 0ms
   ✓ bkit decisions answers (2)
     ✓ prints the last appended answer per question with its writer 31ms
     ✓ prints an old single-file decision's in-file answers 34ms
   ✓ a pause file and its decision-counts row (34)
     ✓ a bare decisions counts writes a decision-counts row with no counts in it 59ms
     ✓ decisions check exits 6 on a file no decision-counts row names, and 0 once counts ran 67ms
     ✓ a CHALLENGE pause never takes the agent's own Status and Decision lines as answers 58ms
     ✓ a CHANGED_TESTS pause never takes the agent's own Status and Decision lines as answers 65ms
     ✓ a UNPROVEN pause never takes the agent's own Status and Decision lines as answers 68ms
     ✓ a CHALLENGE pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 92ms
     ✓ a CHANGED_TESTS pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 85ms
     ✓ a UNPROVEN pause in a run the engine marked: check exits 6 until counts runs, and headless never answers its hard blocker 87ms
     ✓ an agent-written pause no decision row names, in a run the engine marked, routes nothing and reads open 32ms
     ✓ an owner answer on a file no counts row names, in a run the engine marked, is refused and leaves the agent's Decision line unread 33ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, with no loop 62ms
     ✓ headless apply writes no row for a recommendation decisions check refuses, on a loop pause 37ms
     ✓ headless apply writes no row when the loop question was built for a different question count 35ms
     ✓ a No recommendation line inside an item whose Recommended line names an option is not a hard blocker 110ms
     ✓ apply --by=owner --answer on a file decisions check refuses writes no row and exits 6 41ms
     ✓ apply --fix-task alone on a file decisions check refuses writes no row and exits 6 33ms
     ✓ apply --by=owner --confirm on a file decisions check refuses writes no row and exits 6 32ms
     ✓ apply --by=owner --reject on a file decisions check refuses writes no row and exits 6 31ms
     ✓ apply --by=rerun on a file decisions check refuses writes no row and exits 6 34ms
     ✓ apply --by=owner --answer on a counted file whose loop question was built for a different question count writes no row and exits 6 35ms
     ✓ apply --fix-task alone on a counted file whose loop question was built for a different question count writes no row and exits 6 41ms
     ✓ apply --by=owner --confirm on a counted file whose loop question was built for a different question count writes no row and exits 6 33ms
     ✓ apply --by=owner --reject on a counted file whose loop question was built for a different question count writes no row and exits 6 33ms
     ✓ apply --by=rerun on a red-gate file whose loop question was built for a different question count writes no row and exits 6 29ms
     ✓ apply --by=owner on a counted file an answer line was added to after the check writes no row and exits 6 31ms
     ✓ apply --by=rerun on a red-gate file a header line was added to after the check writes no row and exits 6 37ms
     ✓ apply --by=owner on a counted file decisions check passes records the answers and reads DECIDED 66ms
     ✓ an Owner block of quoted lines appended after the owner answers leaves the file checked and the pause DECIDED 68ms
     ✓ a decision-counts row written after a refused owner answer finds no answer 68ms
     ✓ an answer row written before the file's first decision-counts row is never an answer 101ms
     ✓ decisions check refuses a file numbered from Q2 whose decision-counts row holds no loop question 74ms
     ✓ a CHALLENGE pause numbered from Q1 passes decisions check with a bare row 99ms
     ✓ a CHANGED_TESTS pause numbered from Q1 passes decisions check with a bare row 69ms
     ✓ a UNPROVEN pause numbered from Q1 passes decisions check with a bare row 71ms
   ❯ bkit decisions record (11)
     ✓ writes one auto-decision row with why and runtime from the runtime classification 73ms
     ✓ sets why to headless under GITHUB_ACTION 62ms
     ✓ refuses a point of another workflow or an unknown point 35ms
     ✓ refuses an empty or multi-line field and writes nothing 88ms
     ✓ exits 3 and writes nothing when the status file is missing 58ms
     ✓ refuses an absolute or out-of-repo --artifact and writes nothing 78ms
     ✓ writes a settled row with its evidence for plan.questions and design.questions 194ms
     ✓ refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing 195ms
     ✓ accepts goal: evidence only for a goal under Project Goals 169ms
     × records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation 73ms
     × refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error 67ms
   ✓ bkit decisions record --from-grill (7)
     ✓ writes one row per assumed grill answer, each needing confirmation 64ms
     ✓ writes nothing and exits 0 for None. 75ms
     ✓ refuses a grill file with no Assumed, not confirmed heading 61ms
     ✓ refuses a malformed assumed line and writes no row at all 76ms
     ✓ refuses a point other than design.grill, or --question/--chose/--reason beside it 43ms
     ✓ --from-grill refuses an assumed answer that only repeats the default's option letter 185ms
     ✓ splits each assumed line at the first colon, so the answer keeps its own 62ms
   ✓ bkit decisions apply --by=headless (6)
     ✓ writes one auto-decision row per item it settles 109ms
     ✓ writes the loop answer alone on Try again 87ms
     ✓ writes no row for a hard blocker 83ms
     ✓ refuses a missing --point and writes nothing 37ms
     ✓ refuses a point outside build 47ms
     ✓ exits 3 and leaves the decision file unchanged without a status file 40ms
   ✓ decision provenance on new pauses (6)
     ✓ check refuses a new Recommended line without a step 77ms
     ✓ strict new recommendation checks preserve both historical pause layouts 327ms
     ✓ headless apply and record carry the step 200ms
     ✓ assumed grill rows keep each question's reason 85ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 368ms
     ✓ generated loop recommendations carry a deciding step 121ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed ask:false pause whose loop took a recommended Stop is not stopped again without the owner 181ms
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 184ms
     ✓ an owner answer settles a pause whose automatic Stop stays listed 195ms
     ✓ a live-session apply --by=headless on a pause whose loop already took an automatic Stop asks instead of stopping again 150ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 754ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 430ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3931ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2103ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2566ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1743ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1753ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1040ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1854ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 502ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 270ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 57ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation
AssertionError: [bkit-decisions] unknown flag --from-settled
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3804:27
    3802|       root,
    3803|     );
    3804|     expect(r.code, r.err).toBe(0);
       |                           ^
    3805|     expect(r.json).toMatchObject({ recorded: 2 });
    3806|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions record > refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error
AssertionError: expected exit 2 for "https://user:secret@example.com/docs": expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:3925:68
    3923|     for (const { url, secrets } of badUrls) {
    3924|       const r = await run([...base, `--evidence=${url}`], root);
    3925|       expect(r.code, `expected exit 2 for ${JSON.stringify(url)}`).toB…
       |                                                                    ^
    3926|       const text = `${JSON.stringify(r.json)}${r.err}`;
    3927|       expect(text).not.toMatch(NOT_A_CLI_REFUSAL);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 200 passed (202)
   Start at  18:33:17
   Duration  40.75s (tests 97%, import 2%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-uOHjeS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
