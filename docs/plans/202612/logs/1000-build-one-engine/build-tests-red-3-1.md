Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" | taken-over | taken over from TASK 4 and passing after its rewrite: changed hands, not proven failing |
| 11 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" | red | failure: expected '# Workflows\n\n{{BKIT_MANAGED_MARKER}…' not to match /exit 81[^\n]*end turn[^\n]*re-run/ |
| 12 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" | taken-over | taken over from TASK 4 and passing after its rewrite: changed hands, not proven failing |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "every clause reaches the cut-off of one surface it applies to" | red | failure: expected [ 'workflow-question-no-reset' ] to deeply equal [] |
| 14 | `.bkit/core/engine/tools/instructions.test.ts` "the removed clauses stay on record, and the cut-off skips them" | red | failure: expected [ 'execution-protocol', …(31) ] to deeply equal [ 'execution-protocol', …(32) ] |
| 14 | `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" | red | failure: workflow-strategy-held recorded as fullyRetired: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (421 tests | 17 failed) 370ms
   ✓ Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values 3ms
   ✓ Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1 1ms
   ✓ Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides 0ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 32ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 1ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 0ms
     ✓ close next-label writes carry a current label snapshot for the fallback 11ms
     ✓ close next-label snapshots single-quote each label name 11ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 14ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 1ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 1ms
     ✓ bounds interrupted reviewer recovery before completion 1ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 1ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 0ms
     ✓ design calls only verbs and flags the CLI has 1ms
     ✓ plan calls only verbs and flags the CLI has 0ms
     ✓ build calls only verbs and flags the CLI has 1ms
     ✓ debug calls only verbs and flags the CLI has 1ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 1ms
     ✓ no prompt names a Result: launch line or a structured result file 9ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 1ms
     ✓ no prompt or workflow names --result-file 2ms
     ✓ no workflow names decision-items.json or decisions compose 1ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 1ms
     ✓ no prompt or workflow writes a file with a shell heredoc 1ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 0ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 1ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 0ms
     ✓ the steps finish re-ask passes the printed problem 1ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 0ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build never copies or clamps a gate log by hand 0ms
     ✓ debug never copies or clamps a gate log by hand 0ms
     ✓ build routes the test failures on the engine's count, never a count from the log 0ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 1ms
     ✓ reconstructs nothing in shell or prose 0ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ❯ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 0ms
     ✓ build re-runs a red gate pause instead of asking it 0ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 0ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 9ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 8ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 0ms
     ✓ each ordinary pause replaces its display and route after its final successful check 0ms
     × a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 4ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 0ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 0ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 0ms
     ✓ Resume asks every other open pause at Decision Pause step 3 0ms
     ✓ build leaves the red-gate re-run conditions to status resume 0ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 0ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 0ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 0ms
   ✓ Failure Path (25)
     ✓ design records the failure through one `workflows fail` call 0ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 0ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 0ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 1ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 1ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 0ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 0ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 0ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 0ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 0ms
   ❯ build (53)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 0ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 0ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 0ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 0ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 0ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 0ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 0ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 0ms
     ✓ Branch Sync merges docs and finishes as its own step 0ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     × build's comment numbers match the step table 5ms
     ✓ the convert step posts under Plan Convert's number and title 0ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 0ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 0ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 0ms
     × a re-run gate that is still red reaches the Decision Pause through the round count 0ms
     × a green re-run gate continues without asking 0ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 0ms
     × a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     × a holistic pause with a red gate asks the loop question and never routes continue 0ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 0ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     × a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 1ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 0ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 5ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 0ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 1ms
     ✓ plan: the step table matches the step headings and their --step= calls 0ms
     ✓ build: the step table matches the step headings and their --step= calls 1ms
     ✓ debug: the step table matches the step headings and their --step= calls 0ms
     ✓ ship: the step table matches the step headings and their --step= calls 0ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 0ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 2ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 0ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ❯ status route repeatTests (3)
     × status route is used at all four fix-loop repeatTests sites without --require=strategy 1ms
     × every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 1ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 0ms
     ✓ build /Step 10 — / writes the diff right before its agents 0ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 0ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 0ms
     ✓ build hands no agent a raw `git diff` 0ms
     ✓ debug hands no agent a raw `git diff` 0ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12 0ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 3ms
     ✓ plan and build hold the caps `repo info` prints 0ms
   ✓ plan (4)
     ✓ plan runs one review round 0ms
     ✓ bkit-plan runs plan-check after every plan-writing step 0ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 0ms
   ✓ design and plan close (9)
     ✓ uses phase-owned related issue paths for every tracker 9ms
     ✓ replaces each phase fallback with one complete fenced result 5ms
     ✓ design lands on dev through `branches land` 0ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 0ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 0ms
     ✓ design close names the file that holds the open questions 0ms
     ✓ plan close names the file that holds the open questions 0ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 0ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 0ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 0ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 0ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 0ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 0ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 0ms
     ✓ design passes its summary file 0ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 0ms
     ✓ debug passes its summary file 0ms
     ✓ ship passes its summary path plus the missing-summary line 0ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 0ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ design: no wired-tracker block STOPs on a missing issue 0ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 0ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ design: the No issue bullet sits in a tracker true block 0ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 0ms
     ✓ debug: the No issue bullet sits in a tracker true block 0ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 0ms
     ✓ plan: final messages start with the no-issue warning clause 0ms
     ✓ build: final messages start with the no-issue warning clause 0ms
     ✓ debug: final messages start with the no-issue warning clause 0ms
     ✓ ship: final messages start with the no-issue warning clause 0ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 1ms
     ✓ plan reads the parent design and audit reports from `fids design` 0ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ design: tracker gate items name the attempt, never its skip rule 0ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 0ms
     ✓ build: tracker gate items name the attempt, never its skip rule 1ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 0ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 0ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 1ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 0ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 0ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 0ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
   ✓ debug on dev (5)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 0ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 1ms
     ✓ debug Steps 9 and 10 push nothing on dev 0ms
     ✓ the TRIGGER_PR commit is unreachable on dev 0ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 0ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 2ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ❯ fix loops ask only when the last round made no progress (5)
     × build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 0ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 0ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 0ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 0ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 0ms
     ✓ keeps the publish=true close path 0ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 0ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 0ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 0ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 0ms
   ❯ rendered build planned-test lock (3)
     × build exit 11 re-asks pass the engine problem without the planned-test escape 0ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 5ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 8ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 2ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ❯ build gaps-fix source checks (4)
     × bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 0ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 0ms
     × build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 0ms
     × build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 0ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 13ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 2ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 0ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ❯ Decision Pause routing and Debug loop questions live in the engine (5)
     × bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 1ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 1ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 0ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 1ms
     × bkit-build Limits line names decisions route as the allowance grant 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     ✓ the smaller-alternative checks skip every plan that has a source design 0ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 0ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 0ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 0ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 4ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 5ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 2ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 6ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 3ms
     ✓ bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion 3ms
     ✓ build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion 4ms
   ✓ verify and challenge Fixable rules (3)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 0ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 0ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 0ms
   ✓ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 0ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 0ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 0ms
     ✓ design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 0ms
   ✓ Plan review workflow wiring (2)
     ✓ bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes 0ms
     ✓ bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items 0ms
   ❯ fix loops drop strategy labels (3)
     × workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 2ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 1ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 2ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 0ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 0ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 0ms
   ✓ plan and design shared findings prompts and workflows (7)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 1ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 0ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 1ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 0ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 16ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 0ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 0ms

⎯⎯⎯⎯⎯⎯ Failed Tests 17 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > resume facts > a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route
AssertionError: the given combination of arguments (undefined and string) is invalid for this assertion. You can use an array, a map, an object, a set, a string, or a weakset instead of a string
 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:798:20
    796|     const verify = lines.find((line) => /`rerunFrom` = `verify`/.test(…
    797|     const holistic = lines.find((line) => /`rerunFrom` = `holistic`/.t…
    798|     expect(verify).toContain("Pending takeovers");
       |                    ^
    799|     expect(verify).toMatch(/`VERIFY_VERDICT` = PASS[^\n]*Step 8 sub-st…
    800|     expect(holistic).toContain("Pending takeovers");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build > build's comment numbers match the step table
AssertionError: expected [ …(5) ] to deeply equal [ …(4) ]

- Expected
+ Received

@@ -12,9 +12,12 @@
      "build-plan-tasks",
      "build-plan-tests",
    ],
    [
      "build-holistic-gate",
+     "build-plan-verify-holistic",
+   ],
+   [
+     "build-plan-gaps-remediate",
      "build-plan-gaps-remediate-holistic",
-     "build-plan-verify-holistic",
    ],
  ]

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1376:33
    1374|   it("build's comment numbers match the step table", () => {
    1375|     // One number per step; only the pairs sharing a step heading shar…
    1376|     expect(sharedStepNumbers()).toEqual([
       |                                 ^
    1377|       ["build-close-workflow", "build-create-pr"],
    1378|       ["build-group-gate", "build-plan-verify"],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build > a re-run gate that is still red reaches the Decision Pause through the round count
AssertionError: Step 8: expected '### 🧠 Step 8 — Plan Verify\n\nCode f…' to match /exit 1[^\n]*\*\*Decision Pause\*\*/

- Expected:
/exit 1[^\n]*\*\*Decision Pause\*\*/

+ Received:
"### 🧠 Step 8 — Plan Verify

Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.

Run § Pending takeovers first.

1. Derive the attempt the verify artifact is named for:
   ```bash
   \"{BKIT}\" counters derive --file=\"{STATUS}\" --workflow=build --step=build-plan-verify --group={GROUP} --position=next
   ```
   Hold `value` as `VERIFY_ATTEMPT`.
2. Audit the group's test-first reds:
   ```bash
   \"{BKIT}\" tests green --file=\"{STATUS}\" --workflow=build --group={GROUP} --plan=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --log=\"docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md\"
   ```
   Route — first match wins:
   - **If** exit 0 **or** 1 → continue.
   - **Else** → **Failure Path**.
3. Cut the group's own diff, from the commit it started at:
   ```bash
   \"{BKIT}\" status route --step=build-group-start --group={GROUP} --file=\"{STATUS}\" --workflow=build
   ```
   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
   ```bash
   \"{BKIT}\" context diff --reset-log --base={GROUP_BASE} --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md\" --fid={FID} --step=build-plan-verify --attempt={VERIFY_ATTEMPT}
   ```
4. **Subagent:** Invoke `@bkit-build-plan-verify` using `Agent` tool:
   Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Switch into the working directory with `cd \"{WORKTREE_PATH}\"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
5. Finish and tick satisfied tasks (keeping test-first gaps open):
   ```bash
   \"{BKIT}\" steps finish --workflow=build --step=build-plan-verify --file=\"{STATUS}\" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md\" --plan=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --green=\"docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md\" --number=8 --post --title=\"Plan Verify\" --message=\"chore({FID}): plan-verify group {GROUP} attempt <attempt>\"
   ```
   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
6. Route:
   - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
     ```bash
     \"{BKIT}\" tests plan-check --plan=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --existence=report --no-packing --log=\"{OUTBOX}/build-plan-check-{GROUP}.md\"
     ```
     Route — first match wins:
     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
     - **If** exit non-zero → **Failure Path**.
     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
     - **Else** → sub-step 9.
   - **Else** → sub-step 9.
7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
   ```bash
   \"{BKIT}\" status route --step=build-group-start --group={GROUP} --file=\"{STATUS}\" --workflow=build
   ```
   Hold `parentSha` as `GROUP_BASE`. **If** the derivation returned null → **Failure Path**. Run the gate:
   ```bash
   \"{BKIT}\" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log=\"{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log\" --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md\" --fid={FID} --file=\"{STATUS}\" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
   ```
   Route:
   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
   - **Else** → **Failure Path**.
8. Finish:
   ```bash
   set --
   if [ -n \"{GATE_ARTIFACT}\" ]; then set -- --derived-artifact=\"{GATE_ARTIFACT}\" --clamp-log=\"build-group-gate-{GROUP}:<attempt>\"; fi
   \"{BKIT}\" steps finish --workflow=build --step=build-group-gate --file=\"{STATUS}\" --verdict={GATE_VERDICT} --scope=\"{TEST_SCOPE}\" --attempt-of=build-plan-verify:current --group={GROUP} \"$@\" --number=8 --post --title=\"Group Gate\" --message=\"chore({FID}): group-gate group {GROUP} attempt <attempt>\"
   ```
9. Route the recorded round:
   ```bash
   \"{BKIT}\" loops next --file=\"{STATUS}\" --workflow=build --loop=verify --group={GROUP} --outbox=\"{OUTBOX}\" --bkit=\"{BKIT}\"
   ```
   Hold the routing output per § Loop output.
   Route on `LOOP_NEXT`:
   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
   - **Else** → **Failure Path**.

### 🔒 Gate 8 — Plan Verify

- [ ] Test-first reds audited (`tests green`)
- [ ] Group diff cut from its start commit (`context diff`)
- [ ] Subagent invoked (`@bkit-build-plan-verify`, no inline work)
- [ ] Mechanical checks passed (`steps finish`)
- [ ] Group gate verdict decided
- [ ] Unfixable gaps routed
- [ ] Exhausted fix loop sent to the Decision Pause

---
"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1513:26
    1511|       ["Step 12", step12],
    1512|     ] as const) {
    1513|       expect(text, name).toMatch(/exit 1[^\n]*\*\*Decision Pause\*\*/);
       |                          ^
    1514|       expect(text.lastIndexOf("**Decision Pause**"), name).toBeGreater…
    1515|         text.indexOf("counters route"),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build > a green re-run gate continues without asking
AssertionError: expected '### 🧠 Step 8 — Plan Verify\n\nCode f…' to match /`VERIFY_VERDICT` = PASS \*\*and\*\* `…/

- Expected:
/`VERIFY_VERDICT` = PASS \*\*and\*\* `GATE_VERDICT` != FAIL → Step 7 without asking/

+ Received:
"### 🧠 Step 8 — Plan Verify

Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.

Run § Pending takeovers first.

1. Derive the attempt the verify artifact is named for:
   ```bash
   \"{BKIT}\" counters derive --file=\"{STATUS}\" --workflow=build --step=build-plan-verify --group={GROUP} --position=next
   ```
   Hold `value` as `VERIFY_ATTEMPT`.
2. Audit the group's test-first reds:
   ```bash
   \"{BKIT}\" tests green --file=\"{STATUS}\" --workflow=build --group={GROUP} --plan=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --log=\"docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md\"
   ```
   Route — first match wins:
   - **If** exit 0 **or** 1 → continue.
   - **Else** → **Failure Path**.
3. Cut the group's own diff, from the commit it started at:
   ```bash
   \"{BKIT}\" status route --step=build-group-start --group={GROUP} --file=\"{STATUS}\" --workflow=build
   ```
   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
   ```bash
   \"{BKIT}\" context diff --reset-log --base={GROUP_BASE} --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md\" --fid={FID} --step=build-plan-verify --attempt={VERIFY_ATTEMPT}
   ```
4. **Subagent:** Invoke `@bkit-build-plan-verify` using `Agent` tool:
   Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Switch into the working directory with `cd \"{WORKTREE_PATH}\"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
5. Finish and tick satisfied tasks (keeping test-first gaps open):
   ```bash
   \"{BKIT}\" steps finish --workflow=build --step=build-plan-verify --file=\"{STATUS}\" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md\" --plan=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --green=\"docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md\" --number=8 --post --title=\"Plan Verify\" --message=\"chore({FID}): plan-verify group {GROUP} attempt <attempt>\"
   ```
   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
6. Route:
   - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
     ```bash
     \"{BKIT}\" tests plan-check --plan=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --existence=report --no-packing --log=\"{OUTBOX}/build-plan-check-{GROUP}.md\"
     ```
     Route — first match wins:
     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
     - **If** exit non-zero → **Failure Path**.
     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
     - **Else** → sub-step 9.
   - **Else** → sub-step 9.
7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
   ```bash
   \"{BKIT}\" status route --step=build-group-start --group={GROUP} --file=\"{STATUS}\" --workflow=build
   ```
   Hold `parentSha` as `GROUP_BASE`. **If** the derivation returned null → **Failure Path**. Run the gate:
   ```bash
   \"{BKIT}\" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log=\"{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log\" --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md\" --fid={FID} --file=\"{STATUS}\" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
   ```
   Route:
   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
   - **Else** → **Failure Path**.
8. Finish:
   ```bash
   set --
   if [ -n \"{GATE_ARTIFACT}\" ]; then set -- --derived-artifact=\"{GATE_ARTIFACT}\" --clamp-log=\"build-group-gate-{GROUP}:<attempt>\"; fi
   \"{BKIT}\" steps finish --workflow=build --step=build-group-gate --file=\"{STATUS}\" --verdict={GATE_VERDICT} --scope=\"{TEST_SCOPE}\" --attempt-of=build-plan-verify:current --group={GROUP} \"$@\" --number=8 --post --title=\"Group Gate\" --message=\"chore({FID}): group-gate group {GROUP} attempt <attempt>\"
   ```
9. Route the recorded round:
   ```bash
   \"{BKIT}\" loops next --file=\"{STATUS}\" --workflow=build --loop=verify --group={GROUP} --outbox=\"{OUTBOX}\" --bkit=\"{BKIT}\"
   ```
   Hold the routing output per § Loop output.
   Route on `LOOP_NEXT`:
   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
   - **Else** → **Failure Path**.

### 🔒 Gate 8 — Plan Verify

- [ ] Test-first reds audited (`tests green`)
- [ ] Group diff cut from its start commit (`context diff`)
- [ ] Subagent invoked (`@bkit-build-plan-verify`, no inline work)
- [ ] Mechanical checks passed (`steps finish`)
- [ ] Group gate verdict decided
- [ ] Unfixable gaps routed
- [ ] Exhausted fix loop sent to the Decision Pause

---
"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1522:19
    1520|   it("a green re-run gate continues without asking", () => {
    1521|     const step8 = stepBody(build, /Step 8 — Plan Verify/);
    1522|     expect(step8).toMatch(
       |                   ^
    1523|       /`VERIFY_VERDICT` = PASS \*\*and\*\* `GATE_VERDICT` != FAIL → St…
    1524|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build > a red holistic gate routes to the holistic fix round with a Holistic gate Context line
AssertionError:    - **If** `LOOP_NEXT` = continue → Step 11.: expected '   - **If** `LOOP_NEXT` = continue → …' to contain '`GATE_VERDICT` != FAIL'

Expected: "`GATE_VERDICT` != FAIL"
Received: "   - **If** `LOOP_NEXT` = continue → Step 11."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1570:44
    1568|     const toStep11 = step10.split("\n").filter((l) => l.includes("→ St…
    1569|     expect(toStep11.length).toBeGreaterThan(0);
    1570|     for (const l of toStep11) expect(l, l).toContain("`GATE_VERDICT` !…
       |                                            ^
    1571|     // A red gate goes to the round count, however the verify came out.
    1572|     expect(step10).toMatch(/\*\*If\*\* `GATE_VERDICT` = FAIL[^\n]*→ su…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build > a holistic pause with a red gate asks the loop question and never routes continue
AssertionError: expected '## 🧠 Step 10 — Plan Verify Holistic\…' to match /\*\*If\*\* exit 1 → `PAUSE_LOOP` = `h…/

- Expected:
/\*\*If\*\* exit 1 → `PAUSE_LOOP` = `holistic`/

+ Received:
"## 🧠 Step 10 — Plan Verify Holistic

Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.

This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.

1. Derive the attempt the holistic report is named for:
   ```bash
   \"{BKIT}\" counters derive --file=\"{STATUS}\" --workflow=build --step=build-plan-verify-holistic --position=next
   ```
   Hold `value` as `HOLISTIC_ATTEMPT`.
2. Write the run's diff to the file the agent reads:
   ```bash
   cd \"{WORKTREE_PATH}\" && \"{BKIT}\" context diff --reset-log --artifact=\"tmp/bkit-diff-{FID}.md\" --fid={FID} --step=build-plan-verify-holistic >/dev/null || exit 2
   ```
   **Subagent:** Invoke `@bkit-build-plan-verify` using `Agent` tool:
   Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd \"{WORKTREE_PATH}\"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
3. Finish and tick satisfied tasks:
   ```bash
   \"{BKIT}\" steps finish --workflow=build --step=build-plan-verify-holistic --file=\"{STATUS}\" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md\" --plan=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --number=10 --post --title=\"Plan Verify Holistic\" --message=\"chore({FID}): plan-verify-holistic attempt <attempt>\"
   ```
   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
   ```bash
   \"{BKIT}\" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log=\"{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log\" --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md\" --fid={FID} --file=\"{STATUS}\" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
   ```
   Route:
   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
   - **Else** → **Failure Path**.
5. Finish:
   ```bash
   set --
   if [ -n \"{GATE_ARTIFACT}\" ]; then set -- --derived-artifact=\"{GATE_ARTIFACT}\" --clamp-log=\"build-holistic-gate:<attempt>\"; fi
   \"{BKIT}\" steps finish --workflow=build --step=build-holistic-gate --file=\"{STATUS}\" --verdict={GATE_VERDICT} --scope=\"{TEST_SCOPE}\" --attempt-of=build-plan-verify-holistic:current \"$@\" --number=10 --post --title=\"Holistic Gate\" --message=\"chore({FID}): holistic-gate attempt <attempt>\"
   ```
6. Route the recorded round:
   ```bash
   \"{BKIT}\" loops next --file=\"{STATUS}\" --workflow=build --loop=holistic --outbox=\"{OUTBOX}\" --bkit=\"{BKIT}\"
   ```
   Hold the routing output per § Loop output.
   Route on `LOOP_NEXT`:
   - **If** `LOOP_NEXT` = continue → Step 11.
   - **If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
   - **Else** → **Failure Path**.

### 🔒 Gate 10 — Plan Verify Holistic

- [ ] Subagent invoked (`@bkit-build-plan-verify`, holistic, no inline work)
- [ ] Mechanical checks passed (`steps finish`)
- [ ] Holistic gate run and recorded on every round
- [ ] Step 11 reached only with no red holistic gate
- [ ] Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
- [ ] Holistic remediation routed to shared Step 9

---
"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1582:20
    1580|     const step10 = stepBody(build, /Step 10 — Plan Verify Holistic/);
    1581|     // A used-up limit pauses with the loop question.
    1582|     expect(step10).toMatch(/\*\*If\*\* exit 1 → `PAUSE_LOOP` = `holist…
       |                    ^
    1583|     // A no-progress round after a red gate pauses with the loop quest…
    1584|     const noProgress = step10.slice(step10.lastIndexOf("branches scan-…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build > a no-progress round after a red gate pauses with the loop question
AssertionError: expected '\n' to contain '`GATE_VERDICT` = FAIL'

- Expected
+ Received

- `GATE_VERDICT` = FAIL
+
+

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1621:19
    1619|     const step9 = stepBody(build, /Step 9 — Plan Gaps Remediate/);
    1620|     const route = step9.slice(step9.indexOf("5. Check that the attempt…
    1621|     expect(route).toContain("`GATE_VERDICT` = FAIL");
       |                   ^
    1622|     expect(route).toContain("`PAUSE_LOOP` = `verify`");
    1623|     expect(route.indexOf("`PAUSE_LOOP` = `verify`")).toBeLessThan(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > status route repeatTests > status route is used at all four fix-loop repeatTests sites without --require=strategy
AssertionError: expected [ 'debug-failure-diagnose' ] to deeply equal [ 'build-failure-diagnose', …(3) ]

- Expected
+ Received

  [
-   "build-failure-diagnose",
-   "build-plan-gaps-remediate",
-   "build-plan-gaps-remediate-holistic",
    "debug-failure-diagnose",
  ]

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1982:26
    1980|         }),
    1981|     );
    1982|     expect(sites.sort()).toEqual([
       |                          ^
    1983|       "build-failure-diagnose",
    1984|       "build-plan-gaps-remediate",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > status route repeatTests > every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context
AssertionError: expected [ { name: 'debug', …(2) } ] to have a length of 4 but got 1

- Expected
+ Received

- 4
+ 1

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1992:19
    1990|   it("every fix-loop route site holds repeatTests and passes Repeat te…
    1991|     const sites = ["build", "debug"].flatMap(repeatRouteSites);
    1992|     expect(sites).toHaveLength(4);
       |                   ^
    1993|     for (const { name, hold, context } of sites) {
    1994|       expect(hold, name).toContain("Hold `repeatTests` as `REPEAT_TEST…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > fix loops ask only when the last round made no progress > build takes a further test round without asking unless the trend is stuck or worse
AssertionError: expected [] to deeply equal [ Array(1) ]

- Expected
+ Received

- [
-   "\"{BKIT}\" counters progress --file=\"{STATUS}\" --workflow=build --check=build-run-tests --fix=build-failure-remediate",
- ]
+ []

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3129:76
    3127|   it("build takes a further test round without asking unless the trend…
    3128|     const step12 = section(workflow("build"), /Step 12 — Run Tests/);
    3129|     expect(commandLines(step12, "counters progress").map((l) => l.trim…
       |                                                                            ^
    3130|       '"{BKIT}" counters progress --file="{STATUS}" --workflow=build -…
    3131|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > rendered build planned-test lock > build exit 11 re-asks pass the engine problem without the planned-test escape
AssertionError: github/claude: expected [ …(3) ] to have a length of 4 but got 3

- Expected
+ Received

- 4
+ 3

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3380:29
    3378|       const reasks = body.split("\n").filter((line) => /\*\*If\*\* exi…
    3379|       // Tests, execution, group remediation and holistic remediation …
    3380|       expect(reasks, label).toHaveLength(4);
       |                             ^
    3381|       for (const [index, line] of reasks.entries()) {
    3382|         const context = `${label}: exit 11 route ${index + 1}`;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build gaps-fix source checks > bkit-build gaps-fix source checks measure from the previous step, never HEAD~1
AssertionError: expected [] to have a length of 4 but got +0

- Expected
+ Received

- 4
+ 0

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3526:19
    3524|       l.includes("--since-step"),
    3525|     );
    3526|     expect(calls).toHaveLength(4);
       |                   ^
    3527|     const [step9, step10] = [
    3528|       stepBody(build, /Step 9 — /),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build gaps-fix source checks > build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0
AssertionError: Step 9: missing scan-diff bash fence: expected undefined to be defined
 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3601:63
    3599|         .map((m) => m[1]!)
    3600|         .find((b) => b.includes(`--since-step=${sinceStep}`));
    3601|       expect(fence, `${label}: missing scan-diff bash fence`).toBeDefi…
       |                                                               ^
    3602|       const rendered = fence!
    3603|         .replaceAll("{WORKTREE_PATH}", os.tmpdir())

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > build gaps-fix source checks > build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0
AssertionError: Step 9: missing first-match route: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3673:68
    3671|     for (const { label, body, fixedVar } of cases) {
    3672|       const { hasFirstMatch, failureIdx, fixedZeroIdx } = noProgressRo…
    3673|       expect(hasFirstMatch, `${label}: missing first-match route`).toB…
       |                                                                    ^
    3674|       expect(
    3675|         failureIdx,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Decision Pause routing and Debug loop questions live in the engine > bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed
AssertionError: expected '## 🤖 Decision Pause\n\nA resume read…' to match /`VERIFY_VERDICT` = `?PASS`?[^\n]*(?:s…/

- Expected:
/`VERIFY_VERDICT` = `?PASS`?[^\n]*(?:sub-step 7)|(?:sub-step 7)[^\n]*`VERIFY_VERDICT` = `?PASS/

+ Received:
"## 🤖 Decision Pause

A resume reads `verificationRecovery` before this section applies or asks for any answer; a non-null value restarts verification at sub-step 1, and the fresh verdict routes.

1. Derive the decision number:
   ```bash
   \"{BKIT}\" counters derive --file=\"{STATUS}\" --workflow=build --step=build-decision --position=next
   ```
   Hold `value` as `DECISION`.
2. Check a red gate against the base commit, before the file exists. **If** `GATE_VERDICT` = FAIL **or** `PAUSE_QUESTION` = `TESTS_LOOP` → set `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`, `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10, or `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log` otherwise:

   ```bash
   \"{BKIT}\" tests base --log=\"{GATE_LOG}\" --file=\"{STATUS}\" --workflow=build --out=\"{OUTBOX}/base-check.json\" --diagnose
   ```

   **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.

   The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.

   Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
   - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
     ```
     **Q{n} — {title}:** {question}
     A) {name} — {what happens if the owner picks it}
     B) {name} — {what happens if the owner picks it}
     Recommended: A) {name} — step {n}: {reason}
     Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
     ```
     A hard blocker (no agent can settle it) has `Recommended: none — {why}` (no step decides it) and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so \"yes\" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.

   Items:
   - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
   - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` → write one item per `Identified Gaps Log` line of `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-{GROUP}-*-log.md` when it has one.
   - For either `VERIFY_GAPS` list:
     - Title each item `Task {N}` from its `TASK {N}` gap line, so a decision tick finds the task. A gap with no task number gets its description as the title.
     - A fixable gap → options `Accept` and `Fix now`, with a recommendation per item.
     - `forbids it` gap: hard blocker; title it with its one file and rule; `Fix now` adds opt-out.
     - A `Sensitive files` gap (`BLOCKED` names `Sensitive files: {file} not named in the plan`) → write a hard blocker titled `Task {N} — {file} — Sensitive files`, or `{file} — Sensitive files` when untasked. State `{change}` on `{file}` in plain English, with options `Accept` and `Fix now` (where `Fix now` approves that change) and `Recommended: none — only you can approve a sensitive-file change`.
     - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
     - A group-gate failure is never an item: the loop question carries it.
   - **If** `PAUSE_QUESTION` = `CHALLENGE`:
     - **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per `CHALLENGE_TASKS` task, naming `CHALLENGE_IN_GOAL_COUNTS`, with `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task. `Fix now` with no direction keeps the task as written.
     - **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
     - Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
     - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
     - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
   - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
   - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one `Plan review` item naming `{CHECK_FIRST}`, or the plan narrative when empty, with options `Accept` and `Stop` and `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.

   `{COUNT_FLAGS}` = `--base-check=\"{OUTBOX}/base-check.json\"` when the base check ran. A loop pause adds `--file=\"{STATUS}\" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.

   ```bash
   \"{BKIT}\" decisions counts --decision=\"docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md\" {COUNT_FLAGS}
   ```

   ```bash
   \"{BKIT}\" decisions check --file=\"docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md\"
   ```

   - `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
   - Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.

3. Read the runtime:
   ```bash
   \"{BKIT}\" counters max --point={PAUSE_POINT} --file=\"{STATUS}\" --workflow=build
   \"{BKIT}\" runtime assert --file=\"{STATUS}\" --workflow=build
   ```
   Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
   - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
   - **Else** → take each recommendation:
   ```bash
   \"{BKIT}\" decisions apply --by=headless --file=\"docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md\" --point={PAUSE_POINT}
   ```
   Route:
   - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
   - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
   - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
   - **Else** → **Failure Path**.
4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
   - Show word for word: `PAUSE_SHOW`, each unanswered question with its options, `Recommended:` and `Default if unanswered:`, then the reply line. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
   - Offer only the file's options for each question; NEVER add one.
   - Look up facts in the repo, docs and tools, and never ask the owner for them.
   - Decide nothing on the owner's behalf. Reply with a letter per question, or \"yes\" to take every recommendation. \"yes\" never answers a `Recommended: none — {why}` question. Show the `Or say \"one by one\" and I'll ask them one at a time.` line only when asking 3 or more questions. **If** the owner replies \"one by one\" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
     ```bash
     \"{BKIT}\" status row --file=\"{STATUS}\" --workflow=build --type=owner-pause --field=reason=decision >/dev/null || exit 1
     ```
   - Record each reply before anything else:
     ```bash
     \"{BKIT}\" status row --file=\"{STATUS}\" --workflow=build --type=owner-answer >/dev/null || exit 1
     ```
   - A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
   - Route — first match wins:
     - **If** the owner says stop, **or** answers `Stop` → step 7.
     - **If** the loop question **or** every `UNSETTLED` item is answered `Try again`, **or** `CHECK_HARM` is `Run check` **or** `Skip check` → step 6.
       - On a loop pause, items need no decision.
     - **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
       - Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
       - Record the wait with the `owner-pause` block above.
       - **Wait:** End the turn and wait for the answers.
     - **Else** → step 5.
5. Apply each decision:
   - **If** the file is a reopened `DECIDED` / `ASSUMED` pause → skip items `decisions answers` already lists as answered: write no second `docs/decisions.jsonl` row, no second title suffix or `TEST EXCEPTION`, and keep existing plan ticks.
   - **Accept** by the owner → write the acceptance ONLY with explicit owner approval (including \"yes\" to an `Accept` recommendation).
     - **If** the item is an `exception-refused` gap **or** an `UNPROVEN` item → write a `- **TEST EXCEPTION:**` field as the last field of the task's block in `docs/plans/{YYYYMM}/{FID}-plan.md`:
       - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
       - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
       - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
     - **Else if** `From:` is not `plan`:
       - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file=\"{STATUS}\"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
       - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
     - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
   - **Fix now**:
     - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
     - **If** `decisions answers` already lists the item with a `fixTask` → reuse that task and write no second block.
     - Before `tests plan-check`, record the fix task `{N}`:
       - **If** `decisions answers` already lists `Fix now` → `{ANSWER_FLAGS}` = empty.
       - **Else** → `{ANSWER_FLAGS}` = `--by=owner --answer=Q{n}={letter}`.
       ```bash
       \"{BKIT}\" decisions apply {ANSWER_FLAGS} --file=\"docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md\" --fix-task=Q{n}={N}
       ```
     - **If** the item is a challenge task → rewrite that task in place to the owner's direction:
       - Rewrite its `**DONE WHEN:**` and its `**TEST FIRST:**`, with one sub-bullet per test: `` `{test file}` `{test name}` fails on {what goes wrong} ``.
       - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
       - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
       - Keep it open; Step 7 builds it.
     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
     - **Else** → write a new task block:
       - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
       - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
       - Add one `Derived Test Matrix` row per test in that `TEST FIRST`: ``| {test name} | {tier} | `{test file}` | {task} |``, with the tier its file's name gives.
       - Shape it by the owner's direction, if given.
       - Place it:
         - **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
         - **If** `From: verify` **and** adding it exceeds either cap → put it in a new group right after `{GROUP}`, increment later group markers and headings by 1, and tick the gapped task `[x]` ending ` — gaps carried by TASK {N}`.
         - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
     - A fix changing an earlier planned test's expectation names that test (same file and name) in its `**TEST FIRST:**` too: the build takes it over, records it failing again, and `tests plan-check` lists it under `takeovers`.
     - Check the plan:
       ```bash
       \"{BKIT}\" tests plan-check --plan=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --existence=report --no-packing --log=\"docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md\"
       ```
       **If** exit non-zero → **Failure Path** naming each problem in the report.
6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:

   ```bash
   \"{BKIT}\" decisions apply --by=owner --file=\"docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md\" --answer=Q{n}={letter} [--answer=Q{n}={letter} …]
   ```

   **If** it exits non-zero → **Failure Path**. **If** the owner answered → append `Owner ({YYYY-MM-DD}):` and the owner's reply, each line `> `-quoted, to the decision file with the file tool.

   **If** a `TEST EXCEPTION` was written → commit the plan alone first:

   ```bash
   \"{BKIT}\" ledgers commit --root=\"{WORKTREE_PATH}\" --month={YYYYMM} --fid={FID} --mode=commit --path=\"docs/plans/{YYYYMM}/{FID}-plan.md\" --message=\"docs({FID}): test exception accepted by owner bkit [skip ci]\" >/dev/null || exit 1
   ```

   Route the answers through the engine once: it picks the route, grants a used-up loop one more allowance, ticks accepted or carried tasks once, and settles the challenge round:

   ```bash
   \"{BKIT}\" decisions route --file=\"docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md\"
   ```

   - Exit 6 → fix `problem`, retry once. Other failures or a failed retry → **Failure Path**.
   - Hold `record` as `DECISION_ROUTE`, `number` as `ROUTE_NUMBER`, `subStep` as `ROUTE_SUB_STEP`, `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.

   Record the decision and its route. The loop counts are not reset:

   ```bash
   \"{BKIT}\" steps finish --workflow=build --step=build-decision --file=\"{STATUS}\" --attempt-of=build-decision:next --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md\" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title=\"Decision Pause\" --comment-body --message=\"chore({FID}): decision <attempt>\"
   ```

   Clear `PAUSE_LOOP` before following the printed route:
   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
   - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.

7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
   ```bash
   cd \"{WORKTREE_PATH}\" && \"{BKIT}\" context diff --reset-log --artifact=\"tmp/bkit-diff-{FID}.md\" --fid={FID} --step=abort-handover >/dev/null
   ```
   **Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:
   Context: Build phase. Switch into the working directory with `cd \"{WORKTREE_PATH}\"`, check it with `pwd`, and use it for every file operation that follows. Owner Stop: quote `PAUSE_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
   Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
   **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
   Then keep the record:
   - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
     ```bash
     \"{BKIT}\" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref=\"{BRANCH}\" --worktree=\"{WORKTREE_PATH}\"
     ```
   - **Else** → push the record, but NEVER onto a branch with an open PR:
     ```bash
     \"{BKIT}\" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree=\"{WORKTREE_PATH}\"
     ```
   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
8. Release the lock. NEVER run `workflows fail`:
   ```bash
   \"{BKIT}\" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
   ```
   **STOP**, no further downstream steps.

### 🔒 Gate — Decision Pause

- [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
- [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
- [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
- [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
- [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
- [ ] Mechanical checks passed (`steps finish`), or run handed over and lock released

---
"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3906:19
    3904|     // The route the engine prints is held, and the gate re-run jumps …
    3905|     expect(pause).toMatch(/`DECISION_ROUTE`/);
    3906|     expect(pause).toMatch(
       |                   ^
    3907|       /`VERIFY_VERDICT` = `?PASS`?[^\n]*(?:sub-step 7)|(?:sub-step 7)[…
    3908|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Decision Pause routing and Debug loop questions live in the engine > bkit-build Limits line names decisions route as the allowance grant
AssertionError: expected '- **Limits:** `bkit loops next` reads…' to contain '`bkit decisions route`'

Expected: "`bkit decisions route`"
Received: "- **Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4002:20
    4000|       .find((l) => l.startsWith("- **Limits:**"));
    4001|     expect(limits, "the header's Limits line").toBeDefined();
    4002|     expect(limits).toContain("`bkit decisions route`");
       |                    ^
    4003|     expect(limits).not.toContain("bkit counters grant");
    4004|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/17]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > fix loops drop strategy labels > workflows pass Repeat tests without Strategy, --strategy, or --require=strategy
AssertionError: build-plan-gaps-remediate: expected '--step=build-plan-gaps-remediate --fi…' to contain 'repeatTests'

- Expected
+ Received

- repeatTests
+ --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
+    ```
+    For holistic:
+    ```bash
+    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=9 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
+    ```
+    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
+    The verdict stays on the row. The next verification judges the fixes; a later PASS resolves a gaps-fix FAIL while separate warnings stay concerns.
+ 5. Route the completed fix:
+    ```bash
+    "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
+    ```
+    Hold the routing output per § Loop output.
+    Route on `LOOP_NEXT`:
+    - **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+    - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+    - **Else** → **Failure Path**.
+
+ ### 🔒 Gate 9 — Plan Gaps Remediate
+
+ - [ ] Verify round read back on resume
+ - [ ] Subagent invoked (`@bkit-build-plan-gaps-remediate`, no inline work)
+ - [ ] Mechanical checks passed (`steps finish`)
+ - [ ] No-progress attempt routed
+
+ ---
+
+ ## 🧠 Step 10 — Plan Verify Holistic
+
+ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
+ This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
+
+ 1. Derive the attempt the holistic report is named for:
+    ```bash
+    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=next
+    ```
+    Hold `value` as `HOLISTIC_ATTEMPT`.
+ 2. Write the run's diff to the file the agent reads:
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-plan-verify-holistic >/dev/null || exit 2
+    ```
+    **Subagent:** Invoke `@bkit-build-plan-verify` using `Agent` tool:
+    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
+    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
+ 3. Finish and tick satisfied tasks:
+    ```bash
+    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+    ```
+    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+ 4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
+    ```bash
+    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gat

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4765:28
    4763|       expect(idx, step).toBeGreaterThan(-1);
    4764|       const window = text.slice(idx, idx + 4500);
    4765|       expect(window, step).toContain("repeatTests");
       |                            ^
    4766|       expect(window, step).toContain("REPEAT_TESTS");
    4767|       expect(window, step).toContain("Repeat tests");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/17]⎯


 Test Files  1 failed (1)
      Tests  17 failed | 404 passed (421)
   Start at  21:42:14
   Duration  782ms (tests 57%, transform 22%, import 18%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-1i8816/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/local-gate-audit.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/local-gate-audit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (55 tests | 11 failed | 3 skipped) 150ms
   × bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists 5ms
   ✓ loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate 117ms
   ❯ bkit-local-gate-audit (#437) (41)
     ✓ configured helper fallback consumes exact wait accounting and preserves unverified expiry 2ms
     ✓ build helpers complete required checks before finalizing and stop after verdict 1ms
     ✓ no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing 1ms
     × a build close push retry does not repeat workflow close or lose its outputs 1ms
     ✓ every prompt that runs bkit tests changed routes exit 81 to a re-run of the command 0ms
     ✓ no toolchain command is inlined at a call site (2)
       ✓ `pnpm turbo` appears nowhere unexempted — names a task runner instead of a bkit:gate* script 4ms
       ✓ `--filter='...[origin/dev]'` appears nowhere unexempted — turbo affected-selector inlined at a call site 2ms
     ✓ every call site dispatches through a named gate (9)
       ✓ .bkit/templates/.husky/pre-commit runs `pnpm bkit:gate:format` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static-unit` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:static` 0ms
       ✓ .bkit/templates/.husky/pre-push runs `bkit ci push-gate --gate=bkit:gate:min` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-tasks.md runs `--fallback=bkit:gate:static`` 0ms
       ✓ .bkit/core/prompts/bkit-build-plan-gaps-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-remediate.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-debug-failure-soak.md runs `--fallback=bkit:gate:static-unit`` 0ms
       ✓ .bkit/core/prompts/bkit-ship-conflict-resolve.md runs `pnpm bkit:gate:install-static-unit-build` 0ms
     ✓ every gate a call site names is one install actually seeds 0ms
     ✓ workflows run the local gate only through `bkit tests run` 1ms
     × every tests run call site routes exit 81 to a re-run of its block 1ms
     × bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block 3ms
     × every branches push call site routes exit 81 to a re-run of its block 1ms
     × a tests run command a workflow hands a subagent in Context is re-run on exit 81 by that subagent's prompt 2ms
     ✓ every `tests run` call site of a workflow is probed 0ms
     ✓ bkit-build.md build-run-tests runs the deepest declared gate (through integration) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-build.md build-group-gate- runs the deepest declared gate (through unit) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-build.md build-holistic-gate  runs the deepest declared gate (through unit) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ↓ routes the engine's gate list where a block passes {GATE_FLAGS}
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ bkit-debug.md tests run runs the deepest declared gate (through live) (4)
       ✓ passes every candidate, in descending depth, at each of its 1 call site(s) 0ms
       ✓ routes the engine's gate list where a block passes {GATE_FLAGS} 0ms
       ✓ falls back to a gate install actually seeds, so the chain terminates 0ms
       ✓ never swallows a could-not-run exit, so an undeclared gate fails loud 0ms
     ✓ only debug reaches the live tier, and only its deepest gate carries the `live` word 0ms
     ✓ the seeded gates chain only scripts that exist here or are themselves gates 0ms
   ✓ diff and test base (1)
     ✓ build workflow names origin/dev only on the migration scan 0ms
   ❯ holistic gate scope (5)
     × Step 10 runs the holistic gate from the newest passing holistic run on every round 0ms
     × the Holistic gate command writes a build-holistic-gate fix row from the same passing runs 1ms
     ✓ holistic verify runs no tests and takes no Test base 0ms
     ✓ holistic remediate runs the Holistic gate command until it exits 0 0ms
     ✓ the holistic remediate gate re-runs on exit 81 0ms
   ❯ group gate scope (5)
     ✓ group gate runs the changed-files scope from GROUP_BASE 0ms
     × the remediate group gate runs the changed-files scope from GROUP_BASE 2ms
     ✓ Step 8's group gate tests from the newest passing run of the gate or its fix run 0ms
     × the remediate Group gate command writes a build-group-gate fix row from the same passing runs 0ms
     × both group-gate sites re-derive GROUP_BASE before the changed-since gate 1ms
   ✓ debug soak gate scope (1)
     ✓ soak runs the changed-files gate 0ms

⎯⎯⎯⎯⎯⎯ Failed Tests 11 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists
AssertionError: expected '# Workflows\n\n{{BKIT_MANAGED_MARKER}…' not to match /exit 81[^\n]*end turn[^\n]*re-run/

- Expected:
/exit 81[^\n]*end turn[^\n]*re-run/

+ Received:
"# Workflows

{{BKIT_MANAGED_MARKER}}

> [!CAUTION]
> **Purpose:** The reference for bkit's agent pipeline: workflow conventions, how the workflows run, IDE integration and the subagent catalogue.
>
> **Rules:**
>
> - Follow `.bkit/authoring.md` § All Agent-Read Files and § Docs when you edit this file.
> - This file ships to every project that installs bkit. Describe the current setup and the trade-offs behind it.
> - Leave out internal labels, such as tracker issue numbers, ledger keys and review-finding ids, and leave out project history. Decisions go in `docs/decisions.jsonl`, and incidents go in `docs/knowledge.jsonl`.
> - Subagents are leaves. A subagent never invokes another subagent.
> - When you change a workflow file (`.bkit/core/workflows/bkit-*.md`), make the matching change here.
> - The authoring rules for `.bkit/core/workflows/*.md` are in `.bkit/authoring.md`. The explanations behind them stay here.

## File Layout

The source files live in `.bkit/core/workflows/`. `bkit install` regenerates `.claude/commands/` as byte-identical copies, and `.cursor/commands/` with the T1/T2/T3 transforms applied. Never edit the generated copies.

Skill selection and activation within every workflow follow `.agents/skills.md` § Activation Rules.

```
.bkit/core/workflows/
├── bkit-design.md         # Workflow 1/5 — 12 steps; hard stop after summary
├── bkit-plan.md           # Workflow 2/5 — 8 steps; hard stop after summary
├── bkit-build.md          # Workflow 3/5 — 16 steps; CI takes over after PR
├── bkit-debug.md          # Workflow 4/5 — 11 steps; normal / soak modes, `[repro]`
├── bkit-ship.md           # Workflow 5/5 — 12 steps; merge → archive → In Review (human closes)
└── bkit-auto.md          # Utility — phase-routed cloud dispatch (plan/build by dispatch; debug/ship by CI on a PR or post-merge `dev`)
```

<!-- prettier-ignore -->
| Command | FID-driven | Hard stop | Output |
| --- | --- | --- | --- |
| `/bkit-design` | yes | yes | `docs/plans/{YYYYMM}/{FID}-design.md` |
| `/bkit-plan` | yes | yes | `docs/plans/{YYYYMM}/{FID}-plan.md` |
| `/bkit-build` | yes | no — CI continues | PR to `dev` with plan-link URL; restored tests post under Plan Execute (step 7). With `publish=false` (local only), no push or PR: the build is held on `feat/{FID}` for `/bkit-ship` |
| `/bkit-debug` | yes | no | Remediated commit pushed to the adopted branch; selected CI fixes require the configured gate and the original workflow to pass at the pushed head |
| `/bkit-ship` | yes | yes | Squash-merged PR; plans canonical at `docs/plans/{YYYYMM}/` (no archive move — `{YYYYMM}` = creation month); worktree gone |
| `/bkit-auto` | args `{PHASE} {ARG}` (`{ARG}` = PR number **or** FID slug for ship / debug, issue for design/plan/build) | n/a (dispatches into the matching `/bkit-{phase}`) | Phase-routed; debug receives the exact held run reference; the same session continues into the dispatched skill |

## Helper fallback accounting

A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.

## Tracker reporting

Every phase carries its explicit repo-info session into fileless reports and workflow start. The engine binds that session to the exact run, and records the run's link on its `workflow-started` row, so later step reports retain the same invocation. Auto and its dispatched phase keep separate invocations. A resumed exact run keeps its original association; an unrelated run never supplies one.

Routine reports may append to an eligible engine-owned progress comment. Attention reports and terminal summaries create new comments. All tracker reporting, including preparation, MCP fallback and friction, is nonfatal: attempt the report or an applicable skip, then continue substantive work. When fallback is available, publish `commentFile` byte-for-byte as one new comment and never edit prior tracker content. See `.bkit/trackers.md` § Workflow comment delivery for ownership, reconciliation and recovery.

A published build prepares its close report before the push and includes that report in its single Create PR completion comment with explicit `--purpose=terminal`. Ordinary PR-link metadata keeps the kind-based purpose, so auto's startup and Dispatch share routine progress. A held build posts its close report directly. The published completion retains its own exact fallback file after the PR link is added.

## When to Run

Choose by the state of the work, never by whether the owner is live (attended or unattended mode). Procedure stays in the command file and in § Per-Phase Workflows.

- Settled single-PR work defaults to a `change`-shape issue (`.bkit/trackers.md` § Issue shapes) with `### Tasks` blocks and `next:build`, going straight to `/bkit-build`.
- When 1-3 bounded questions remain before a workflow starts, propose any obvious default (for example, matching an existing sibling setting), ask the owner upfront, wait for the answers if needed, record the decisions in the issue, and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger below applies) instead of `/bkit-design`. Never defer 1-3 minor or obvious defaults to `/bkit-plan`, and do not omit `### Tasks` blocks as a reason to tag `next:plan`.
- Tie-breaker: when unsure on a settled single-PR change of `<= 10` tasks with no multi-step handoff or migration risk, choose `next:build`, because `/bkit-build` already converts the issue into a checked plan and runs build review.
- Add no unscheduled mid-workflow pauses, while keeping scheduled decision points (such as `/bkit-design` Step 3 — Grill) as defined.

<!-- prettier-ignore -->
| Command | When to run | When not to run |
| --- | --- | --- |
| `/bkit-design` | Open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`. No design doc exists yet, or the one on disk no longer matches the decision. Routing depends on the work alone, never on whether a human is live. | The approach is already settled. Only 1-3 bounded questions remain — settle them upfront before starting a workflow. A design doc already covers the decision and still holds — edit the doc. |
| `/bkit-plan` | The approach is settled and a standalone plan is needed before code because at least one trigger applies: multi-step workflow handoff changes (changing artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or backwards-compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review. | Settled single-PR work has none of those triggers, or only 1-3 bounded defaults remain — settle them upfront, write `### Tasks` in a `change`-shape issue with `next:build`, and run `/bkit-build`. A plan already exists and still fits — amend that plan. The approach itself is still open. |
| `/bkit-build` | Default for settled single-PR work (including when unsure at `<= 10` tasks with no handoff or migration trigger): a `change`-shape issue (`next:build`), an approved plan, or a prompt that Step 4 converts into task blocks, when that code is not on a branch yet. | The change is already implemented on a branch. The approach still needs `/bkit-design`, or a `/bkit-plan` trigger applies with no approved plan yet. |
| `/bkit-debug` | Tests or CI are actually failing, and the cause is not already known. | Nothing is red and no `[repro]`. The request is new work. The fix is already known and there is no failure to reproduce. |
| `/bkit-ship` | A branch holds the finished change and it is ready to land on `dev`. | No branch. The branch has nothing `dev` lacks. The work is still a design, a plan, or unfinished code. |
| `/bkit-auto` | A cloud or CI event should pick the phase: green PR → ship, red CI → debug, a dispatched issue → plan / build. | You already know the phase. Run that command. |

## Tracker Blocks

The workflow files `.bkit/core/workflows/bkit-*.md` carry one variant per wired tracker (`github`, `linear`, `jira`) inline, so the full behaviour for each tracker (MCP shapes, labels, states) is visible where the call is made. Nothing is substituted from `.bkit/trackers.md`. The resolver keeps or strips the inline blocks. The markers:

**Per-tracker group.** Every tracker call site holds one group of consecutive blocks, in the order `github` → `linear` → `jira`. No `none` block is written, because the no-tracker rendering is a single generic message:

```text
<!-- bkit:tracker github start -->
mcp__github__… call
<!-- bkit:tracker github end -->
<!-- bkit:tracker linear start -->
mcp__linear__… call
<!-- bkit:tracker linear end -->
<!-- bkit:tracker jira start -->
mcp__jira__… call
<!-- bkit:tracker jira end -->
```

At `bkit install`, the resolver reads `bkit.tracker.default` from the consumer manifest. When it mirrors the workflows to `.claude/commands/bkit-*.md` and `.cursor/commands/bkit-*.md`, it keeps the matching block and drops the others. Under `none`, the whole group collapses to `_No tracker connected, skip step._`. The list-number prefix (`3. `) stays on the kept block or the stub. A site that needs to work with no tracker (`issue-id-extraction`, `fid-format`, `pr-body-marker`, `pr-body-metadata`) adds a trailing `<!-- bkit:tracker false start/end -->` after the group, which is used under `none` in place of the generic message.

**Conditional blocks (`bkit:tracker true` / `bkit:tracker false`).** These gate tracker-agnostic content on whether a tracker is wired. A `true` block is kept when a tracker is wired and removed entirely under `none`. It holds content that is identical for every tracker, such as the shared comment `{BODY}` fences. A `false` block is kept only under `none`. A removed block takes its leading newline with it, so no blank gap is left.

Use a per-tracker group only when the call differs between trackers. Byte-identical bodies go in a single `true` block, because a copy per tracker adds nothing. `.bkit/core/engine/render/trackers.test.ts` enforces this (\"no identical github/linear pair\"). The two differ under `none`: a group becomes the `_No tracker connected, skip step._` stub, while a `true` block is removed outright, so use `true` only where the content can vanish under `none` (inline notes, gate items), not where a numbered step needs the stub to keep its number.

```text
<!-- bkit:tracker true start -->
… shared content (kept when wired; removed under none) …
<!-- bkit:tracker true end -->
```

**Hoist shared content out of blocks — only at `false`-block sites.** Text that is identical across the variants goes on the numbered step line, and only the per-tracker part stays inside the blocks (`issue-id-extraction`: the extraction patterns and the create call only; `fid-format`: the assert regex only). Every byte inside a pair is written 2-3 times, and the copies drift.

The limit is the `none` rendering. A bare pair collapses to `_No tracker connected, skip step._`, but hoisted prose above it survives, so it introduces a step that says \"skip\" (`{QUERY}` with no search, \"new comment\" with no comment), so hoist only where a trailing `false` block supplies a real `none` body (`issue-id-extraction`, `fid-format`, `pr-body-marker`, `pr-body-metadata`). At sites with only the pair, keep the shared text inside both blocks, so the whole step vanishes. The design and debug issue-scan `{QUERY_NL}` prefix and the `— NEW comment, no edit.` suffix stay duplicated. **Exception — plan fetch-context (`/bkit-plan` Step 4):** `{QUERY}` is hoisted to a plain step, because the tracker-independent local greps in the same step (`related-deferrals.md` / `related-failures.md`) consume it and must run under `none`. The hoisted definition is not orphaned, so do not duplicate it back into the tracker pair. `{QUERY_NL}` stays inside the pair, because only the search uses it and it vanishes under `none`.

Rendering can be re-run: the source carries every wired variant, so a tracker switch (`--tracker=linear` after `--tracker=github`) writes fresh mirrors. The resolver reports a block outside a full group, or an unbalanced `true`/`false` pair, as an orphan, so a regression is never silent. For a new call site, add a `github` / `linear` / `jira` group inline. Do not edit `trackers.md`, and add a `none` block only if the step must do something without a tracker. `.bkit/trackers.md` is reference only (the marker contract and cross-cutting conventions), not a substitution source.

**Rationale for the workflow files** (kept here, not in them, per `.bkit/authoring.md` § Prompts and Workflows):

- **Recovery precedes failure routing:** All six workflows allow one permitted host-approved retry for a sandbox denial, or one corrected retry for an agent-authored, read-only inspection helper's logic error. Helper recovery requires both operations to read existing inputs and print to stdout, with the same inputs and intended read on retry. Verified exit status and complete output resume the interrupted sub-step without failure bookkeeping. Rewriting a helper or changing tools does not reset its retry limit. Writes, other side effects, uncertain effects, repository code, bkit commands, tests and gates keep their explicit recovery or failure routes. Pending sandbox approval pauses the operation; denied or unavailable approval retains its failure route.
- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Each workflow's Commands contract governs re-entry. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).

- **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
- **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
- **`deferrals` / `failures` on the `outcome` row are a cumulative count of distinct `key`s, not of lines:** a row is updated by appending a line with the same `key` (§ Updating a Row in `.bkit/jsonl.md`), so `wc -l` double-counts closed deferrals. Readers derive one cycle's count from the change against the prior outcome row (`newFailuresThisRun` in `.bkit/core/engine/commands/analysis.ts`).
- **CI-Dispatch poll:** `bkit runs dispatch` (`--budget-s` / `--interval-s`, default 60/10) is shared by build's close-workflow and by both debug close-workflow sites (PR mode and LOCAL mode). A poll outcome is `found` / `none` / `err`. A `sleep` that overruns its window is reported as blocked instead of hanging. Self-heal is capped at 1, and the re-trigger suffix must match the close-workflow suffix. The `ciDispatch` verdict is always on the step-done record, as an additive field. No `CAN_SLEEP` / `RUNTIME_SLEEPS` capability row exists, because sleeping is measured, not predicted. A blocked sleep exits 81. The orchestrator then resolves the same poll in its turn loop (`bkit runs wait --pr= --once` per turn), records each turn with `bkit runs handoff --invocation=`, and re-runs `dispatch` with the same `--invocation`. `dispatch` refuses to start without a run's invocation, because every poll and re-trigger checkpoint is saved in that run's status log and the re-run resumes from it. The gate and `runs handoff` reach their verdict through one shared decision, so the same polls give the same verdict on either path.
- **Open-PR pre-flight:** `bkit prs open` probes `--head` before it creates a PR. An open PR exits 3 (`--existing=fail`, the default) or is reused (`--existing=reuse`, used by the design / plan PR close). A blind create on a branch with an open PR errors, retries, and lands in the Failure Path. Build Step 16 also probes (`bkit prs probe`) before its push.
- **Roadmap row per phase close:** each close appends its own `kind:\"feature\"` row through `appendFeature`, then re-renders the `roadmap-status` block from the ledger. Re-rendering is safe because that block is a pure projection of `.bkit/issues.jsonl`, so there is no foreign on-disk state to preserve and nothing to parse back. An unchanged section renders byte-identically, so the diff shows only the row that moved.
  - design / plan: `bkit branches land` writes the row into the close commit it builds in `.worktrees/_land-{FID}` (direct push), or on the branch before the merge (PR). The stray allowlist admits both.
  - build / debug: `bkit roadmap mirror` writes the row on `feat/{FID}` (swept by `git add -A`), then lands the same row on `dev` through the throwaway `.worktrees/_land-{FID}` landing (§ One landing routine for every dev write). Both sides get the row's exact bytes and one `_(refreshed …)_` stamp taken once per mirror, so `feat/{FID}` and `dev` make the same change to `.bkit/issues.jsonl` and `docs/roadmap.md`: a server-side PR merge that does not apply `merge=union` sees identical edits there, not a conflict. A fold re-renders the whole `roadmap-status` block, so a second refresh line a local union merge keeps is dropped by the next fold. This is the 4th staging shape. Ship merges their PR a cycle later, so without it the board would lag by one. The mirror is fail-open: a refused push, `dev` moving before every attempt, or a failed fetch or checkout is logged and the run continues, because the feat-side row is already written.
  - ship: `bkit roadmap feature --strict` (Step 6, below) exits 1 when the `SHIPPED` row does not land, which fails the step.
- **Dev-side mirror: every runtime, skipped only on `dev`:** the landing never checks out `dev`, so adopt mode mirrors like mint mode. A run on `dev` (debug adopting `dev`) skips it, because its feat-side row is already a `dev` commit.
- **Phase close never reads the tracker:** a close re-renders the `roadmap-status` block from the ledger and stops. It issues no `list_issues` and writes no label on any issue but its own. A workflow running on one issue may mutate only that issue; a tracker read touches every open one.
- **Ship Step 6 fold runs after the two subagents and stages nothing itself:** the same fence runs `bkit roadmap feature --root=\"$WT\" --step=ship-update-docs` (`$WT` = `{WORKTREE_PATH}`), which appends the `SHIPPED` row and folds. Both paths ride the PR in Step 8's `--scope=pr` commit (§ `/bkit-ship` — Docs and bookkeeping ride the PR). `DOCS_VERDICT` requires the command to report the row appended with `status` = `SHIPPED`. A `BUILT` row from the build close must not turn it green.
- **Phase closes are mechanical-tier only:** a ship close writes its own feature's ledger row and re-renders the `roadmap-status` board. It runs no analysis, because analysis is a review a human invokes, never a cost paid on every ship.
- **Ship re-validate probes before dispatching:** the head move already fires `pull_request` at that SHA. `bkit-ci.yml` keys `pull_request` concurrency by PR number and `workflow_dispatch` by ref. These are separate groups, so a duplicate is never cancelled and burns a full run. `bkit runs wait --head=<VALIDATED_HEAD> --until=present --dispatch-if-absent` probes for a run at that SHA (6 polls) and dispatches only when there is no run. The probe is never a pass condition. It uses `--head`, not `--pr`: a PR target reads the PR head's `statusCheckRollup`, and the PR head (ship's `[skip ci]` bookkeeping commit) never gets a run. Run targets are anchored to the head, because the newest run on the branch can be a COMPLETED run from a superseded head.
- **Ship retries reuse only matching feature coverage:** gate codes 10 / 11 / 14 return to CI validation; gate code 17 and revalidation code 21 return to reconciliation and refreshed feature coverage. Fresh-base code 19 returns to reconciliation and integration. Merge refusals use `route=revalidate` when the head moved and `route=integrate` for a conflict with dev. Each gate refusal or attempted merge consumes one arrival in `ship.merge.maxAttempts`. `branches sync --feature-state` recomputes coverage before each sweep/docs reuse decision. Imported feature merges and semantic conflict resolutions invalidate coverage; bookkeeping and proven automatic dev-only merges retain it.
- **Build close-workflow push does not trigger CI:** there is no PR yet. `bkit prs open` on the pushed HEAD is the single CI trigger.
- **Design / plan close on HARD STOP:** a human must review before the next phase.
- **No archive step in ship:** artifacts sit at the canonical `docs/plans/{YYYYMM}/` from the start of design, so there is nothing to move at close.
- **Debug's three attempt counters are mode-matched pairs.**
- **Runtime capability table:** `bkit runtime detect` classifies the runtime (`LOCAL` / `GITHUB_ACTION` / `CLOUD_CLAUDE` / `CLOUD_CURSOR` / `UNKNOWN`) and emits `runtimeWorktrees` / `runtimeDevPushes` / `runtimeGithubCli` (the `runtime-resolved` row's keys; ship holds `{RUNTIME_WORKTREES}`) plus `runtimeHeadless`, derived from `runtime` and never stored on the row (`bkit runtime assert` re-derives it; design Step 3 holds it as `{RUNTIME_HEADLESS}`). Headless = `GITHUB_ACTION` only: a runner job ends when the agent ends its turn, so no reply reaches it. Every other runtime counts as attended; `BKIT_RUNTIME` overrides. `CLOUD_CURSOR` is detected via a `.bkit/.runtime-cursor` marker written by `.cursor/hooks/bkit-preflight.sh` when `is_background_agent` is true (Cursor exposes that only on stdin JSON to the hook, not as an env var). `RUNTIME_DEVPUSHES` is a conservative default and is never probed. A `git push --dry-run` sends no ref-update, so a protected branch's pre-receive hook never fires, and a false positive would strand a cloud session on a `dev` checkout. `runtimeGithubCli` is the one live probe (`gh auth status`). An explicit falsy primitive (`CI=false`, `GITHUB_ACTIONS=false`) means absence, not ambiguity, because treating it as ambiguous would cost a laptop its worktree model. Only a value that is neither truthy nor falsy goes `UNKNOWN`.
- **One landing routine for every dev write:** `pushToDev` (`.bkit/core/engine/commands/land.ts`) builds the commit in a throwaway `.worktrees/_land-{FID}` off fresh `origin/dev`, validates that checkout, then runs `git push origin HEAD:dev`. It never touches the main checkout or pushes local-only `dev` commits. Hooks are disabled and logged; explicit validation runs `bkit:gate:min` for allowed bookkeeping changes or the deepest declared full push gate for code, including debug's own-commit replay. Missing gates, failed checks and a changed landing tree stop the push. Configured ignored inputs are copied without overwriting tracked files, and declared dependencies use the configured frozen worktree install. It fetches with the explicit refspec `+refs/heads/dev:refs/remotes/origin/dev`.
  - **If** `dev` moved before the push (`[rejected] … (fetch first|non-fast-forward)`) or while it was in flight (`[remote rejected] … (incorrect old value provided|cannot lock ref …)`), or another landing in the clone updated `origin/dev` during the fetch (`cannot lock ref 'refs/remotes/origin/dev'`) → rebuild and push again, up to `LAND_ATTEMPTS`.
  - **If** the server refuses (any other `[remote rejected]`, `returned error: 403`, a `GH0nn` rule) → take the caller's refused route.
  - **If** the push gets no server answer (network, credentials) → return to the caller. Nothing landed, and there is no PR.
  - `bkit branches land`: design / plan close (`merge --squash -X ours {BRANCH}`, `docs({FID}): {phase} DONE bkit [skip ci]`); refused → PR merge.
  - `bkit workflows close --flush`: ship close, book carried in (`docs({FID}): ship DONE bkit [skip ci]`); refused → `ship-close/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused).
  - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
  - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
  - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
- **PR-mode design / plan closes must push before `bkit prs open`:** PR creation and `gh pr merge` act on the remote, so a close commit that is only committed locally never enters the PR and never reaches `dev`. The direct push lands one commit built off `origin/dev` and is unaffected; the PR branch produces two local commits (`chore({FID}): close-workflow` carrying the `status.jsonl` rows and close telemetry, then `docs({FID}): {phase} roadmap update` carrying `.bkit/issues.jsonl` + `docs/roadmap.md`) and needs an explicit `bkit branches push --mode=feature` to publish them. The push sits after the stray guard, so nothing unvetted is published, and before `bkit prs open --existing=reuse`. The build / debug close already pushes the feature branch. Leaving the push out silently loses every design / plan close on the PR path.
- **`bkit workflows close` runs in the worktree, before the squash, in both close modes:** the `workflow-done` row and the telemetry rows ride the `chore({FID}): close-workflow` commit on `feat/{FID}`, so the squash (direct push) or the PR carries them to `dev`. `status.jsonl` and `.bkit/stats.jsonl` are `merge=union`, so the squash concatenates them with `dev`'s copies.
- **`[skip ci]` scope:** deliberate `bkit [skip ci]` on docs-only commit subjects is the CI-minutes convention and stays. The defect it is confused with is a squash merge whose default body concatenates the head branch's commit subjects and so inherits a token. That is why `bkit prs scan-body` scans the body only, and why every close passes an explicit `--body \"\"`.
- **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
- **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
- **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
- **Ship never checks out `dev`:** Step 11 `bkit branches sync-dev` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved). Local-only `dev` commits are listed with the publish command and never pushed, because they are unreviewed work. Step 12 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
- **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
- **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
- **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
- **`bkit-auto` CI_DEV mode (`bkit runs context`):** a post-merge `dev` CI failure has no open PR to read, so `bkit-cloud.yml` passes the `{FID}` slug instead of a PR number and `runs context` discriminates on `{ARG}` shape (numeric → PR, else slug). The slug is untrusted at the same level as the PR-body marker — it arrives from a commit-message scope on `dev` and the cloud-side `ARG` guard permits `.` and `/` — so the `any` allowlist is asserted (exit 9) before `{FID}` reaches `docs/plans/{YYYYMM}/logs/{FID}/`, `.worktrees/{FID}`, or the `/bkit-debug {FID} {REF}` dispatch. `prNumber`, `prUrl` and `runId` are printed null rather than filled with a `(merged)` sentinel: the Step 1 comment drops its PR and run links in CI_DEV, and a sentinel would render a broken link. The open check (exit 7) and the CI-run lookup (exit 8) are on the CI path only. The CI-run lookup asks `gh run list` for the runs of the test workflow (`bkit.testing.ciWorkflow`) on the PR branch at the PR head commit, and takes the newest one for ship and the newest one that finished with `failure`, `timed_out` or `startup_failure` for debug, so debug is never handed a green run or a run of another workflow. A repo with no declared test workflow lists the runs of every workflow at that commit and applies the same failed-only rule for debug. Exit 8 means no such run exists, and its message names the workflow and the commit.
- **Auto-route marker derivation is fence-local (build Step 16, debug Step 11, ship Step 10):** every site re-reads the issue's labels (`bkit issues fetch --outbox`, the tracker MCP on exit 80) and hands them as `{LABEL_FLAGS}` to the command that writes the commit — `bkit workflows close --label=` (build / debug close commit), `bkit runs dispatch --label=` (the gate's re-trigger commit), `bkit prs merge --label=` (ship's squash subject) — which appends ` bkit [auto route]` on an exact `bkit:auto` match. No site makes a `gh` call. Two other shapes do not work, so do not use them: `${LABELS:-}` (an MCP-derived template value that is never assigned as a shell variable, so it always expands empty), and a `mktemp` path published via `$GITHUB_ENV` (the runner applies `$GITHUB_ENV` only between Action steps, while every agent Bash tool call in a cloud dispatch runs inside the one `claude-code-action` step). The exact label match mirrors the kill switch in `bkit-cloud.yml`, the marker's only consumer, so `bkit:auto-paused` / `no-bkit:auto` cannot arm the route. No tracker (`none`) passes no labels and leaves the subject unchanged. The marker becomes permanent `dev` history; that is inherent to reading `head_commit.message` and is not cleaned up later. Any resulting cross-session `/bkit-debug` dispatch loop is capped by `MAX_DEV_DISPATCH_ATTEMPTS` (a workflow-level env in `bkit-cloud.yml`, held equal to `bkit counters max` by `counters.test.ts`).
- **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is. A tracked `*.bkit-lock` re-created between the deleted-file listing and the commit is committed with its live body, and the next ledger commit after the lock is released commits the deletion.
- **Bookkeeping selection:** `bkit ledgers commit --path` names one literal file, including punctuation in its filename, and refuses directories. Only `bkit ci bookkeeping-push` enables the checker's all-months exemption, through its explicit caller allowance.
- **Ship Step 7 never prunes `bkit-*` skills:** they are bkit render output (Codex host workflow entry points), absent from `.agents/skills.md`. `bkit skills prune` keeps every `bkit-*` skill; without that guard every ship uninstalls them. A missing `.agents/skills.md` skips the prune with a warning (`skipped: \"no-registry\"`) rather than uninstall everything; a failed uninstall is warned and listed in `failed`. Both exit 0: pruning is housekeeping, so the ship carries on and still closes.
- **Staging routes through `bkit ledgers commit`, never a shell pathspec:** a pathspec rebuilt inline per block with unquoted word-splitting and an `ls docs/plans/*/logs/*/*.jsonl docs/*.jsonl .bkit/*.jsonl` glob aborts under zsh when unmatched — silently dropping every ledger in a fresh consumer repo, and (worse) swallowing a failed `git add` into a false \"nothing to commit\" success, since nothing in these blocks sets `set -e`. `bkit ledgers commit` builds the pathspec with `git ls-files` — an unmatched glob is empty output, never an abort — and stages / commits it via `--pathspec-from-file --pathspec-file-nul` rather than a re-interpolated shell string. It refuses to reach `commit` when that list is empty (exit 6): `git commit --pathspec-from-file=<empty file>` does not commit nothing, it silently commits whatever is already staged in the index. Ship's markdown stages through it at the Step 8 bookkeeping commit and the Step 12 fix commit, each stopping the step on failure (`.bkit/core/engine/audits/workflows/ship-invariants.test.ts`); the Failure Path flush and the Close flush run the same code inside `bkit workflows handover --flush` / `bkit workflows close --flush`. `commands/workflow/ledgers.test.ts` covers the command itself.
- **Failure Path never calls `bkit runtime assert`:** its non-zero route would loop into itself. `workflows fail` / `handover --push` / `--flush` behave identically in every runtime: record written in the run's tree, then pushed on the feature branch or landed via the throwaway `origin/dev` checkout; refused → `--flush` opens a `ship-failed/{FID}` PR (building on a branch an earlier attempt left, reusing its open PR), else it stays in the run's tree, lost in a cloud container.
- **Ship's dev commits carry the book:** ship books in `{WORKTREE_PATH}` (`BOOK_ROOT`); a failed ship never merges. Close and Failure Path copy the book's `*.md` logs the throwaway checkout lacks and union ledgers line-wise (`bkit ledgers union` code; each tree holds rows the other lacks). `handover --worktree=` names the book; default = current tree.
- **`context-fetch` blocks are selected by ordinal, not by `context` + name:** two blocks may legitimately share a pair — the context-coverage advisory tells consumers a second test lane needs its own `context=e2e` block, and naming is optional — and matching on the pair splices both bodies into one block and writes them to one artifact path. `bkit context list-blocks` numbers every block (`idx`) in one enumeration pass and `bkit context run-block --idx=` runs exactly that one, so selection is total; the artifact path only grows the ordinal when the pair actually repeats, keeping the documented `context-<context>-<name>-<attempt>.md` shape for every single-block context.
- **Unknown `context-fetch` context is never run:** `fetch` / `run-block` report `not-run` with the bad `context=` named. Running it would make a paid API call in the `web` case and write its output under an empty prefix — a path the `context-*` glob cannot match, dropping the artifact from `artifacts` and from `FETCH_VERDICT`. The narration and the behaviour agree.
- **`bkit context finalise` re-reads the configured contexts:** `contextsConfigured` comes from the context file at finalise time, never from a value an earlier block printed — an inherited value records `[]` whenever it is lost between blocks, which is telemetry claiming no contexts were configured on a run that fetched them, and a tracker comment marking all five `NOT CONFIGURED`.
- **One `context-fetch` context list and one marker parser:** `CONTEXT_FETCH_CONTEXTS` and `parseContextFetchStart` in `.bkit/core/engine/checks/before/context-fetch.ts`; the `bkit context` runner and the `bkit check` advisories both read them. The consumer table in `.agents/context.md` must list the same contexts — `.bkit/core/engine/audits/templates/context-fetch-contexts.test.ts` asserts it.
- **Header `Placeholders:` line is generic on purpose:** workflow headers list only universally-required examples (`{FID}`, `{YYYYMM}`, plus plan's `{PARENT_FID}` / `{PARENT_YYYYMM}`); the rest of the placeholder inventory is asserted at the step that mints / derives each value. Per-placeholder detail: `{OWNER}` and `{REPO}` derived from `{OWNER_REPO}` at Step 1; `{WORKTREE_PATH}` = absolute path set at worktree setup — mint mode (`RUNTIME_WORKTREES=true`): `.worktrees/{FID}`, adopt mode (`RUNTIME_WORKTREES=false`): `$REPO_ROOT` — required for subagent `Context` cwd; `{YYYYMM}` = canonical month bucket for the FID, held from `bkit locks acquire`'s `month`: the feature's existing bucket, else this UTC month — set once at the feature's first start; a feature with logs in two buckets is refused (exit 7). Plan derives `{PARENT_YYYYMM}` from `{PARENT_FID}`'s bucket. Tracker-wired placeholders (`{ISSUE_ID}` / `{STATE}` / `{LABELS}`) asserted inline in each per-tracker `**Tracker:**` row — empty under `none`; `{ISSUE_ID}` may also be empty under a wired tracker (issue-less run), and the `Placeholders:` rule says so, so an empty `{ISSUE_ID}` never routes to **Failure Path**.
- **Tracker context filtering (`###### bkit:generated` / `###### bkit:ignore-earlier`):** every comment-post template stamps `###### bkit:generated {hash}` as its first body line (`{hash}` = first 12 hex of the sha256 of the rest of the body); `###### bkit:ignore-earlier` is human-placed in a body or comment. Both are h6 headings. Detection of both is whole-line and the heading form only — markdown `######` or Jira's HTML `<h6>`. An inline prose mention of a token is never a marker. Both apply at the point of use, never at the fetch — fetch sites return `COMMENTS` raw; the artifact step writes description + comments to files and `bkit issues text --description-file= --comments-file=` joins them into a named variable (`ISSUE_TEXT`; `RELATED_ISSUE_TEXT` per sweep hit), drops marker-carrying comments, then drops everything above the last cut marker. Point-of-use placement lets both steps share one sentence, keeps the fetch sites from drifting apart, and makes the artifact read the named variable and never the raw fields, so the cut cannot be bypassed downstream. Sweep = issue path with a `RELATED_` prefix (`RELATED_DESCRIPTION` / `RELATED_COMMENTS` / `RELATED_ISSUE_TEXT`); keep identical so a change to one is mechanical in the other. Sweep filter + cut must run per hit and accumulator `RELATED_ISSUES` must never be filtered or cut — a marker belongs to its own issue; cutting the concatenation deletes every issue above it. Detection is marker-only: a template-heading-shape fallback needs lockstep maintenance with every template heading and eats human comments sharing a heading; a dedicated h6 whose text is the token is marker-only detection, not a shape fallback. On GitHub, body and comment text via `mcp__github__issue_read` (`get` / `get_comments`); CLI `gh api` is backup only. Ordering: explicit `sort oldest to newest`, same wording per tracker, on every path into `COMMENTS` — including the AGENTS.md skip branch, which bypasses the fetch and arrives newest-first (`AGENTS.md` § Route Step 1). Sort not reverse: correct whatever the call returned (GitHub `/issues/{n}/comments` oldest-first, Linear `list_comments` `orderBy: \"createdAt desc\"`, Jira `listJiraIssueComments` oldest-first). Failure is silent — a newest-first stream inverts the cut into keep-superseded / drop-current and still looks trimmed. Not collapsible to a shared `true` block despite identical sort and filter wording: tool names, params and field names differ. **Emitting a cut marker line is prohibited** (`.agents/rules.md` § Tracker context cut): a whole-line `###### bkit:ignore-earlier` in anything the orchestrator posts or writes arms the next run's cut on bkit's own output, deleting the human context above it. Inline mentions of the token are inert. The generated filter is no backstop here: it drops comments only, never an issue body (which the design blocked-by encode rewrites), and never a sweep hit inside `RELATED_ISSUES`. Guards: `commands/workflow/issues.test.ts` (generated drop before cut, last-marker cut, inline mention inert, oldest-first sort); `.bkit/core/engine/audits/workflows/generated-marker.test.ts` fails on any whole-line cut marker in a workflow, this spec, or `.bkit/core/prompts/*.md`.

**Per-tracker operational notes** (rationale kept here, not in the workflow files per `.bkit/authoring.md` § Prompts and Workflows):

- **Related-issues scan** (issue-scan): numbered step at design ideate-entry, plan fetch-context, debug fetch-context; tracker group → under `none` collapses to `_No tracker connected, skip step._` (number preserved). Best-effort: github / linear semantic search — fetch 15, drop own issue, keep 10; jira keyword JQL (`{QUERY_KW}`, 2-4 terms, one `text ~` per term, ORed, own issue excluded, 10); the tracker MCP search writes the kept ids to `{OUTBOX}/related-hits.json`, then `bkit issues related --hits-file --out --issue` fetches each hit's body and comments and writes one fenced file (exit 80 → the tracker MCP reads each hit and replaces the whole phase file using the shared fence); `Search unavailable.` on error; never gates, never auto-expands scope (advisory dedup / conflicting-design / prior-incident). All states: closed issues carry strongest dedup signals. Per hit: `## {ref} — {title} ({state})` + its URL on its own line + its issue text (`bkit:generated` comments dropped, the ignore-earlier cut applied); `Search inconclusive.` with no hits — an empty search never proves that no related issue exists; design → `related-issues.md` (generate reads `(if present)`, condenses to `Related Issues` one-liners or `None`); a hit the engine cannot read is named under its heading and skipped, and the run carries on — related issues are background. Plan: `{QUERY}` in plain sub-step → `related-deferrals.md` / `related-failures.md`; `{QUERY_NL}` (jira `{QUERY_KW}`) in the tracker group → `plan-related-issues.md`; read by `bkit-plan-review-1`, `bkit-plan-review-2` and `bkit-plan-scope-check`. Debug → `context-related-${DEBUG_ATTEMPT}.md` (`context-*` glob; excluded from `FETCH_VERDICT`). Plan runs fresh scan (standalone plan coverage). The search asks only for ids, titles and states (GitHub `fields`, Jira `fields`); the content the sweep exists to surface comes from `issues related`, which reads each hit in full. Artifact is uncapped by decision (§ Context artifact clamping).
  - **Query shape — two variables, not one.** `{QUERY_NL}` = one natural-language sentence, consumed only by the search call; no `sort` / `order` / `orderBy`, no `in:title,body` qualifier (inert in a semantic query), results kept in rank order through the drop-own-issue and keep-first-10 steps or the ranking is discarded before use. The response carries an order but no score, so a relevance threshold is not implementable — rank position is the only signal. `{QUERY}` = the 3-6 keyword list, plan-only, consumed only by the ledger awk: that awk splits on whitespace and counts distinct term hits with a `>=2 terms` rule, so feeding it a sentence makes every stopword match every line and degrades the scan to \"print everything\".
  - **Ledger scans** (plan only, run under `none`): awk counts query-term hits per line (`>=2` distinct terms, or the sole term when one; case-insensitive substring), sorts by hit count desc then line number desc (append-only ledgers → line order is time order), keeps the top 40 per file and footers the total. `cut -f3-` rejoins fields 3..N with tabs, so a literal tab inside a JSONL line survives intact. Backstopped by the `ledger` clamp profile.
- **Projects v2 board sync** (`issue-update-status`): best-effort, never gates; retry once after 5s on failure. `bkit issues labels --board=progress|review --issue= --owner-repo=` builds the two payloads (`addItem`, `updateItem`) from `bkit.tracker.github.project`; `board` null + `boardSkipped` when opted out, not configured or not a board URL. `updateItem` names the item by `item_owner` / `item_repo` / `issue_number` and sets `Status` to the option named `bkit.tracker.github.progress` / `review` (`In progress` / `In review`). Linear / Jira: no-op (state / status carries it).
- **Blocked-by edges:** GitHub: `###### bkit:blocked-by start` / `end` pair in issue body. Linear: native `blockedBy` (append-only; unchanged edges = no-op). Jira: native `Blocks` link (`inwardIssue` = blocker; repeat = no-op).
- **No tracker-issue creation:** Workflows never create tracker issues. The `issue_write` method is `update`. Linear `save_issue` always includes `id`. Jira has no `createJiraIssue` grant. Step 1 resolves an existing issue reference from the session prompt. With no match, it recovers the reference from a named `FID` or a `feat/{FID}` branch (`bkit fids parse`). Otherwise the run is issue-less: `ISSUE_ID=\"\"`, the no-issue warning, and every issue-tied tracker read, label, comment and board call skipped. It never routes to **Failure Path** and never creates an issue. Design Step 11 posts `Suggested Workstreams` as an advisory comment on the parent issue. A human files any follow-up issues.
- **issue-update-review** (phase-close): update the state only, and never change a label on close. GitHub: no-op (phase label until ship `issue-update-merged`). Linear: `save_issue({ id, state: \"{TRACKER_STATE}\" })` (`bkit.tracker.linear.review`) — no `labels` (partial update would drop `bkit:auto`/`bkit:debug`); a team without that state → `Unapplied`, issue stays started (`.bkit/trackers.md` § linear — notes). Jira: transition to `bkit.tracker.jira.review`, no label edit; unreachable → `Unapplied` (`.bkit/trackers.md` § jira — setup and notes).
- **issue-update-merged** (ship terminal): bkit never auto-closes an issue and never sets Done. Ship drops the phase labels, adds `bkit:merged`, and sets In Review: GitHub stays open (board → review, not done), Linear `bkit.tracker.linear.review`, Jira `bkit.tracker.jira.review` (never category `done`). A human reviews the merged change and closes the issue by hand. A merge is not acceptance.

## Two-Layer Separation Rules

> **Agents never call tracker MCP tools.** Only the workflow layer uses the tracker MCP tools (`mcp__github__issue_*`, `mcp__linear__*_issue`, `mcp__jira__*`, `*_comment`, `list_issues`, etc.). An agent that calls a tracker breaks the protocol. Two exceptions exist, both utilities a human invokes:
>
> - `bkit-utility-update-roadmap` holds read-only grants (`list_issues`, `issue_read` / `get_issue`, `searchJiraIssuesUsingJql` / `getJiraIssue`) and never writes.
> - `bkit-utility-update-tracker` reads and writes issue fields (title, labels, board status, priority, size, milestone, parent, blocked-by). It never creates, closes or comments on an issue, and never touches `bkit:*` labels.

<!-- prettier-ignore -->
| Capability | Workflow (`.bkit/core/workflows/`) | Agent (`.bkit/core/prompts/`) |
| --- | --- | --- |
| Invoke tracker MCP | ✅ | ❌ (exceptions: `bkit-utility-update-roadmap` read-only, `bkit-utility-update-tracker` field writes) |
| Read / write `docs/` | ✅ | ✅ |
| Read / write source | via subagent delegation | ✅ (gated by tool surface) |
| Run `git` | ✅ (`add`, `commit`, `push`, worktree ops) | read-only checks (`status`, `branch`, `log`) only |
| Invoke subagents | ✅ via `@agent-name` (Agent tool) | ❌ leaves only |
| Write `status.jsonl` / hold `.lock` | ✅ | ❌ |

**Why:** an agent can then run on its own (`@bkit-build-challenge-1 .worktrees/xxx-123`, with no live tracker issue). The orchestrator passes its inputs as filesystem paths. The agent writes its outputs to disk: `docs/plans/{YYYYMM}/logs/{FID}/`, the design / plan doc, source, or `docs/{knowledge,decisions,deferrals,failures}.jsonl` and `.bkit/issues.jsonl`. The workflow reads the agent's outputs and decides what to mirror to the tracker.

## Common Workflow Anatomy

Every phase command (`design`, `plan`, `build`, `debug`, `ship`) shares this skeleton:

```
1. YAML frontmatter (description)
2. Header (output)
3. Protocol, Contract and Rules blocks (header bullets — see below)
4. Failure Path
5. Step 1 — Start Workflow         (`bkit repo info --fetch`, FID, `bkit locks acquire`, tracker init, first-step comment post — status init deferred to Step 2; ZERO commits on `dev`)
6. Step 2 — Worktree Setup         (`bkit worktrees setup`: create / resume / adopt; create / resume under `bkit.workflows.minFreeGb` free → `max` disk-prune steps first, still under → exit 12 (`.bkit/templates.md` § Disk prune); copy `bkit.workflows.worktree.copy` (default `.env`, `.env.local`), link `.bkit/.env` to the main checkout's copy (bkit's own token file; copied where a symlink is refused), `direnv allow` a `.envrc` identical to the main checkout's, install unless `bkit.workflows.worktree.install` is false; `bkit workflows start` + `bkit runtime row`; save input; `start-workflow` + `worktree-setup` step entries committed on `feat/{FID}`)
7. Phase-specific steps            (subagent invocations, gates, per-step new comment post)
8. Summary step                    (`bkit workflows summary` → commit → push (build and debug only) → verdict)
9. Close Workflow                  (`bkit workflows close`, lock release, state → hand-off via `issue-update-review`; ship terminal `bkit:merged` + In Review via `issue-update-merged` (issue left OPEN — human reviews + closes); non-ship phases keep the phase and set the next queue label where applicable; **final return** = verbatim `{phase}-summary.md` to user, then a plain-English offer, as the last actions)
```

**Step convention:** every step ends with a `### 🔒 Gate N — {Step Name}` checklist (verify before you proceed) and a new tracker comment with one fenced section (§ Comment Lifecycle).

**Managed-version marker:** the renderer injects ``<!-- bkit:managed vX.Y.Z — do not edit; run `bkit upgrade` to refresh -->`` (with a blank line below). It goes after the frontmatter (claude), or below the first heading where the frontmatter was replaced by its `description` value as the first line (cursor / OpenCode). `stampManagedVersion` stamps it at `bkit install` / `upgrade`, so never add a version to the source workflow. `bkit check` flags `bkit-managed-stale` when the marker drifts. That is a hard blocker on `main` / `dev` (or a PR into them), and advisory on feature branches, where the drift is inherited.

**Pre-worktree git scope:** Steps 1 and 2 run before the worktree exists, on the originating branch (often `dev`). Stage the bookkeeping allow-list only (`bkit ledgers commit --only-if-dirty-tracked --scope=core`: the FID log dir and the ledgers). NEVER stage the whole `docs/plans/` tree. Never run `git add -A` until after `cd \"$WORKTREE_PATH\"`, because it sweeps unrelated user edits into the workflow commit, which then rides feat → dev on merge. After the worktree exists (Step 3+), `git add -A` is fine, because the cwd is the sandbox. `git worktree add` does not inherit dirty state.

**Worktree isolation (no Step 1 dev sync gate):** in every phase, Step 1 makes zero commits on `dev` and does not assert that local `dev` is in sync with `origin/dev`. Step 1 only fetches `origin dev` (`bkit repo info --fetch`, which reports `behindDev`). Work happens in `.worktrees/{FID}` on `feat/{FID}`, which Step 2 cuts from, or rebases onto, its base:

- `design` / `plan`: the base is `origin/dev`. Their close lands docs and ledgers only, so it can never land a branch carrying unpushed `dev` work. A resumed or adopted branch that carries such work is refused at Step 2 (exit 7).
- `build` / `ship`: the base is local `dev` while it is a fast-forward of `origin/dev`. The run narrates the unpushed count, so publish `dev` before the feature PR. The base is `origin/dev` when the two have diverged.
- `debug`: setup adopts or resumes the existing branch without starting a rebase, preserving the original failed commit for CI evidence ancestry checks. It prepares the worktree's inputs and dependencies, and reports any rebase already in progress for resolution before proceeding.

Local `dev` being ahead of origin does not matter at start or at close. Every close lands from a throwaway `.worktrees/_land-{FID}` off a fresh `origin/dev` and never pushes local-only `dev` commits. Afterwards local `dev` is fast-forwarded only when it is a pure fast-forward, without a checkout (design / plan: `bkit branches land`; ship: Step 11 `bkit branches sync-dev`). Rationale: blocking on unpushed local `dev` would force manual intervention before isolated work. A `design` / `plan` branch never carries those commits, and a `build` / `ship` branch has them published before its PR.

**Branch placement:** `design`/`plan`/`build`/`debug` write and commit `status.jsonl` on `feat/{FID}`, with no `dev` push mid-lifecycle. The state reaches `dev` once, through the Close squash-merge (design / plan) or the ship PR squash (build / debug). `ship` books every step in the feature worktree (`BOOK_ROOT` = `{WORKTREE_PATH}`) and never checks out `dev`. Its pre-merge rows ride the PR, and its post-merge rows land with the Step 12 close commit. `cloud` is a stateless dispatcher with no `status.jsonl` (tracker comment only). See § `status.jsonl` — workflow state SoT.

### Header bullets

The table lists the header bullets of the 6 workflow files, block by block, in file order. `.bkit/authoring.md` § Prompts and Workflows, `Header blocks` defines the blocks. Every bullet carried by 2+ workflows has one shared wording that bkit keeps identical. Where each workflow carries its own detail (placeholders, lock release, counters), the shared wording leaves a per-workflow slot. Ship's `Status branch` is its own. `Modes` and `External tools` sit in one workflow each and stay local. A header does not repeat what `.agents/rules.md` already says (auto-apply, deferred work, discovered bugs, flaky tests, gates, subagents, verify every tool return, git safety), because the `Rules file` line loads it.

<!-- prettier-ignore -->
| Bullet | Block | Carried by | Says |
| --- | --- | --- | --- |
| **Rules file** | Protocol | all 6 | Read `.agents/rules.md` → follow all rules. First Protocol bullet (`rules-orchestrator`). |
| **Order** | Protocol | all 6 | Execute steps sequentially unless stated otherwise. The `order` clause shared with every prompt. |
| **No improv** | Protocol | all 6 | Skip no step, and add no step of your own; how deeply you investigate within a step is your call. The `no-improv` clause shared with every prompt; `Scope discipline` in `.agents/rules.md` covers scope. |
| **Narrate** | Protocol | all 6 | User-visible lines at step start, subagent return, pivot and blocker; after each numbered completion, show the engine's `progressLine` word for word as plain text outside code blocks. Delayed bookkeeping and repeated validation gates add no duplicate. Auto forwards its delegated workflow's lines; headless runs show them without acknowledgement. |
| **Failures** | Protocol | all 6 | Apply explicit recovery routes first, including sandbox and read-only helper recovery; unresolved failures → **Failure Path**. |
| **Placeholders** | Protocol | all 6 | Assert required `{PLACEHOLDERS}` non-empty before tool calls → else **Failure Path**. auto and plan name their own placeholders; auto derives `{OWNER}` / `{REPO}` from `{OWNER_REPO}` at Step 1. |
| **Commands** | Protocol | all 6 | Blocks run `\"{BKIT}\" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
| **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
| **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
| **Interrupted review** | Contract | design, plan, build | Share one continuation per reviewer across turn-limit interruption and report repair. Require successful current-dispatch host completion before finishing, preserving reports, findings, completed siblings and round. A different `reask.agent` gets its own allowance; further recovery for a reviewer after its continuation takes **Failure Path** before invocation. Retry finish; success continues. |
| **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
| **Plan** | Contract | build | The plan path, in task-block form, with the `bkit.workflows.tasks` group caps held at Step 1; one group per pass of the execute-verify loop; tasks tick `[x]` only in verify. |
| **Status** | Contract | design, plan, build, debug, ship | `status.jsonl` = append-only NDJSON event log, folded to the run array; `step-done` carries `parentSha` captured at step start plus optional `verdict`, `failures`, `attempt`; build adds `group`, debug a `workflow-meta` `debugAttempt`. |
| **Locks** | Contract | design, plan, build, debug, ship | Step 1 takes the per-feature `.lock` (`bkit locks acquire`); released at close and in Failure Path. Existing lock: holder `IN_PROGRESS` with a step <30min ago → `locks acquire` exits 8 and the run stops with no Failure Path (no label, comment or status row; tells the owner who holds the feature and since when); any other holder's lock reclaimed. |
| **Status branch** | Contract | design, plan, build, debug, ship | status.jsonl committed per step on the feature branch (debug: adopted `{BRANCH}`; ship: `$BOOK_ROOT`, one commit per flush block), no mid-lifecycle pushes. |
| **Worktrees** | Contract | design, plan, build, debug, ship | Mint mode → `.worktrees/{FID}`, else adopt the current branch in place (debug never creates a branch); cwd persists; `pwd` != `{WORKTREE_PATH}` → **Failure Path**. |
| **Foreign path** | Contract | debug | Exit 10 from `steps finish` or `workflows close` on `dev` = a file the run commits was modified before the run → **STOP** and write the `**Action needed — Foreign path:**` line (commit or revert the file, then say \"continue\"), recording the wait (`owner-pause`, `reason=foreign-path`) and the reply (`owner-answer`), never the **Failure Path**. |
| **gh MCP fallback** | Contract | design, plan, build, debug, ship | `gh` primary for PR / CI / merge; exit 80 or `runtimeGithubCli` = false → mapped MCP tool, recorded with `bkit prs transport-row`; tracker reads and writes go through `bkit` verbs. One identical line in all five. |
| **External tools** | Contract | auto | `gh` reads the PR and its CI run inside `bkit runs context`; exit 80 → **Failure Path**; tracker reads and writes go through `bkit` verbs, the tracker MCP only on `tracker.done` = false or exit 80. |
| **Tracker** / **Labels** / **Comments** | Contract | all 6, once per tracker block | `bkit` verbs read and write the tracker; its MCP tools only when a verb exits 80 or prints `done` = false; writes best-effort, retry once after 5s. Phase labels mutually exclusive; a phase start drops `next:*` and `bkit:failed`; close keeps the phase and sets `next:*` where a workflow follows; `bkit:auto`, `bkit:failed` additive (§ Tracker Integration); `bkit issues labels --write` writes each transition, the **Labels** line names the MCP fallback call. A step's `bkit` block posts its `comment` with `--post` before its gate and prints `tracker`; `tracker.done` = false → the tracker MCP posts it. Every gate includes `Issue comment attempted (Step N section)` without listing it; never edit prior content (§ Comment Lifecycle). |
| **No issue** | Contract | design, plan, build, debug, ship | `ISSUE_ID` empty → run issue-less: no issue-tied tracker read, label, comment or board call; emit the no-issue warning once `FID` is held (§ Best-effort runs (no issue, no plan)). |
| **Limits** | Contract | build, debug, ship | Each ask point's `ask` and limit from `package.json` `bkit.workflows.<workflow>.<point>`, frozen in the run's `workflow-started` row and read by `bkit counters route --point=` / `bkit counters max --point=` with `--file` and `--workflow` (§ Ask points). |
| **Modes** | Contract | debug | `PUSH_MODE` (`PR\\|LOCAL`) and `DEBUG_MODE` (`NORMAL\\|SOAK`), both set at Step 1. |
| **External input** | Rules | all 6 | The `external-input` clause shared with every prompt and `.agents/rules.md`. |
| **External skills** | Rules | all 6 | The `external-skills` clause shared with every prompt and `.agents/rules.md`. |

### Cross-step invariants

<!-- prettier-ignore -->
| Invariant | Rule |
| --- | --- |
| **Re-runs follow answers** | build, debug, ship: after an owner answer or an automatic one (`ask: false`, headless), a check or test runs again only when the answer changes code (`Fix now`), asks for another round (`Try again`), or a red gate is still unsettled. Otherwise the workflow goes on. Build routes a verify or holistic pause through `bkit decisions route`, which sends it to `continue` only when the answers settle the check, and resumes a pause that only asks to try a red gate again by re-running that gate (`status resume` `gateRerun` / `rerunFrom`); debug's Loop Question and ship's Merge Question and Confirm Assumed Items offer no answer that re-runs a check without a change. `workflow-shape.test.ts` guards the debug and ship options. |
| **Diff per reader** | build, debug, ship: Every agent that reads the run's diff gets `tmp/bkit-diff-{FID}.md`, written by `bkit context diff --reset-log` in the same sub-step, just before it: build Steps 10, 11 and the Failure Path; debug Step 10 and the Failure Path; ship Step 5 and the Failure Path. Build's group verify (Step 8) reads `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md` instead: `bkit context diff --base=` the group's start commit (`status route --step=build-group-start --group=N` `parentSha`), so a group's review reads only that group's commits. Past 10000 lines the file is a per-file budget: line 1 says `partial diff coverage`, line 2 lists the files not shown whole, and the whole diff stays in `{OUTBOX}` (§ Context artifact clamping). Debug passes `{BASE_FLAG}` (`--base={startSha}` when the run has a start commit, else empty). Ship Step 5 and the ship Failure Path pass `--base=origin/dev`, so the sweep reads the PR's full merge diff. |
| **Locks** | Step 1 takes the per-feature `.lock` with `bkit locks acquire --kind=workflow` once `FID` is resolved; hold `token` as `{LOCK_TOKEN}`. The lock path is absolute (`$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock`, ship included, because the lock file is gitignored and never rides a commit), so acquire / release resolve to the same inode whatever the cwd. Lock line `{at} {workflow} {fid} {token}`. A taken lock prints `route` `go`; an error exit (a feature split across month buckets, exit 7) prints no `route` → **Failure Path**. Existing lock → its owning workflow's folded status.jsonl decides: `IN_PROGRESS` + last step <30min → refused with exit 8 (`workflow already running for {FID}`), `heldBy` (`workflow`, `since`, `lastStepAt`, `idleSeconds`), `route` `stop` and a `message` naming the holder → the run tells the owner `message` and stops, with no Failure Path, label, comment or status row, because the other run is healthy and keeps its lock; any other holder (`DONE` / `FAILED`, idle `IN_PROGRESS`, no run in the log) is reclaimed as soon as it is idle; the lock file's own age is not checked. Released in Close Workflow (`bkit locks release --token=`) and Failure Path (`bkit workflows fail --token=`, skipped when `{LOCK_TOKEN}` is empty — the run never took the lock). Release removes only the caller's own lock (another owner's stays, exit 4); a lock file that survives removal exits 5 → `Lock removal failed`. |
| **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
| **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
| **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktree.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |

### `status.jsonl` — workflow state SoT

`docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` is the canonical source of truth for workflow state. It is append-only NDJSON: one JSON event per line, and prior lines are never mutated. Only workflows use it; agents must not read or write it. It lets a run resume without re-reading the plan. The current state is the **fold** (see Fold). The canonical reducer is `.bkit/core/engine/ledgers/status.ts` (`fold`, `.bkit/core/engine/ledgers/status.test.ts`). Workflows read the file only through `bkit status` / `bkit counters` / `bkit steps` (`.bkit/cli.md`), never through an inline jq fold.

**Why event log + `merge=union`:** a single `status.json` holding a mutated array, committed on both `dev` and `feat/{FID}`, gives divergent content at the same path. The PR is then unmergeable, so GitHub never builds `refs/pull/N/merge` and `pull_request` CI never runs. Append-only NDJSON plus `docs/plans/**/status.jsonl merge=union` (`.gitattributes`, `.bkit/shared/.gitattributes`; path-scoped, not a blanket `*.jsonl`) concatenates both branches server-side, so a per-FID log cannot block a merge. Union may interleave or duplicate lines, so the reader de-dupes on `(workflow, step, parentSha, at)`, orders by `at`, and reduces.

**Branch placement:**

<!-- prettier-ignore -->
| Workflow | Location | Mechanism |
| --- | --- | --- |
| `build`, `debug` | `feat/{FID}` worktree (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`) | Written + committed on `feat/{FID}` via the per-step commits. No mid-lifecycle `dev` push (Close or Failure Path). State reaches `dev` once, at ship's PR squash-merge. |
| `design`, `plan` | `feat/{FID}` worktree (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`) | Written + committed on the throwaway `feat/{FID}` via the per-step commits — exactly like `build`/`debug`. No mid-lifecycle `dev` push; status + generated docs reach `dev` together via the Close-Workflow squash-merge (`docs({FID}): {phase} DONE`). Failure Path appends `workflow-failed` to the retained worktree copy, then `bkit workflows handover --push` commits and pushes the record on the feature branch (open PR → not pushed; no `dev` push); the tracker comment carries the failure signal. |
| `ship` | `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` — the shipped branch's tree (`{WORKTREE_PATH}`; `bkit status path` run there) | Pre-merge rows ride the PR in the Step 8 bookkeeping commit; post-merge rows land with the Close commit (`dev`, or a `ship-close/{FID}` PR) or the Failure Path flush, each built in a throwaway `origin/dev` checkout carrying the book. Ship is terminal, so its close commit + push is the legitimate state landing. |
| `cloud` | — (none) | Stateless phase dispatcher — writes no `status.jsonl` and makes no `dev` commit; the run is recorded only by its tracker comment. The dispatched skill owns its own state/FID/worktree. |

Rationale: keeping per-run state on `feat/{FID}` removes the divergence between `dev` and `feat/{FID}` at its source, and NDJSON with union is merge-safe regardless. `design`/`plan` run on a throwaway `feat/{FID}` like `build`/`debug`, so status and docs reach `dev` through a single Close squash-merge. Only the doc-link URLs in tracker comments are hard-coded to `dev`. `cloud` is a pure dispatcher, with no worktree, no state and no `status.jsonl` (tracker comment only). The design / plan close commit on `dev` is docs and telemetry only. It carries `bkit [skip ci]`, so no CI is dispatched.

**Event types (one per line):**

<!-- prettier-ignore -->
| Event | Shape | Meaning |
| --- | --- | --- |
| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). A new build run's `workflows start` first moves the earlier build run's top-level `build-*` files into `build-run-{n}/` (`n` = the earlier run's number), so the new run reads only its own step files; a resumed run moves nothing. |
| `step-done` | `{type, workflow, step, status, at, parentSha, artifacts, verdict?, attempt?, group?, failures?, scope?, round?, clamped?, challengeFindings?, uncommitted?}` | One completed step (the bulk). Challenge snapshots are described under § Summary / handover step. |
| `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written only by Build's `bkit decisions route` and by `bkit counters grant` (`bkit status row` refuses the type); counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
| `workflow-meta` | `{type, workflow, at, …fields}` | Workflow-level metadata merged onto the run (e.g. `debugAttempt`). |
| `workflow-done` | `{type, workflow, at}` | Terminal — sets the run's `status` to `DONE`. |
| `workflow-failed` | `{type, workflow, at}` | Terminal — sets the run's `status` to `FAILED`. |
| `runtime-resolved` | `{type, workflow, at, runtime, runtimeWorktrees, runtimeDevPushes, runtimeGithubCli, runtimeGithubCliExit, runtimeGithubCliErr, baseSha}` | Step-2 (Worktree Setup) record of the runtime capability table for this run — the first step `{FID}`/`WORKTREE_PATH` are resolved. Written by `bkit runtime row --file=` (detects, then appends), read back by `bkit runtime assert` (exit 4 no row, 5 an unresolved field). Not folded (unrecognised `type` — ignored, no-op) — later steps re-read `runtimeGithubCli` from this row instead of re-probing `gh`; shell state does not survive a Bash-tool-call boundary, so this row is the durable cross-block record. `baseSha` = `git merge-base origin/dev HEAD` for the design / plan worktree (`--base-sha=`, from `bkit worktrees setup`'s `baseSha`), recorded after Step 2's worktree / rebase arm settles; Close Workflow reads it back to stamp the canonical doc's `bkit:anchor` block (§ Anchor Block) rather than recomputing against a `dev` that has since advanced. Empty for build, debug, ship. |
| `transport-fallback` | `{type, from, to, reason, assertedBy, at}` | One gh → MCP transition (bounded max 1/run). `from` = the gh command that was unavailable / unauthed; `to` = the mapped MCP tool used instead; `assertedBy` = how the fallback's success was independently re-read. Not folded. Emitted by `bkit prs transport-row --kind=fallback`; read back by `bkit prs cross-check` at Close Workflow — an `mcp` close with `runtime-resolved.runtimeGithubCli=false` and no row here is a Failure Path. |
| `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
| `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
| `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
| `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
| `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\\|maintainability\\|speed\\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
| `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
| `compaction-advice` | `{type, workflow, at, step, stepLabel?, platform, session, result, size?, window?, posted?, reason?}` | Once-per-chat-per-run `/compact` recommendation on `recommend-once` hosts. `bkit steps finish` writes it before `writeStepRow` so the step commit carries it, and `bkit status row` refuses the type. `session` is the chat fingerprint (`fp:...`). `result` is `advised`, `delivered` or `unreadable`. An `advised` row carries `size`, `window`, `posted` and optional `stepLabel` for carried comments. A `delivered` row is written when a later posted step comment carries an unposted `advised` sentence. An `unreadable` row carries `reason` from `missing\\|unparseable\\|no-tokens\\|oversize-record`. This row is not folded, and step minutes skip it. |
| `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
| `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
| `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
| `completeness` | `{type, workflow, at, verdict, preJournal, journalSuspect, observed, evidenceHoles, stepHoles, unexercised, unexpected, unattributable, sourceSha}` | The run's completeness verdict, appended at close. `verdict` `CLEAN\\|HOLEY` (evidence + step holes only); `preJournal` = the run has no `engine-call` rows (steps-only); `journalSuspect` = closing engine journals but recorded none. A run that closes twice carries one per close; the read path takes the last. Not folded; step minutes skip it. |
| `ship-gate-refusal` | `{type, workflow, at, exitCode, head}` | One `bkit runs gate` refusal at Step 10, with the gate's exit code and the head it asserted against. Not folded. |
| `ship-merge-ci` | `{type, workflow, at, sha, run, verdict, reason}` | Step 12's squash-merge CI verdict, written before routing: `verdict` `PASS\\|FAIL`, `reason` empty on PASS. Written only for a final verdict: no row while the squash commit has no run (exit 10) or its run is still going (exit 11). A red merge is recorded, never inferred from a missing close row. Not folded. |
| `ship-revalidate-timeout` | `{type, workflow, at, attempt, timeout_s}` | One Step 9 CI wait that ran out: `attempt` = polls made, `timeout_s` = seconds waited. Written by `bkit status row`, not folded. |
| `ship-revalidate-dispatch` | `{type, workflow, at, head, probe, reason, dispatched, attempts}` | One Step 9 wait. `head` = `VALIDATED_HEAD`; `probe` = presence-probe outcome (`found`/`none`/`err`); `reason` = `head-move` or `gate-refusal`; `dispatched` = whether `bkit runs wait --dispatch-if-absent` ran `gh workflow run {bkit.testing.ciWorkflow}` after the probe found no run. Written by `bkit status row`, not folded. Telemetry only; gate-refusal re-entry is bounded by `ship-gate-refusal` rows (`ship.merge.maxAttempts`). |
| `engine-action` | `{type, action, key, hash, ref, at}` | An engine action unsafe to repeat, recorded once done (`.bkit/jsonl.md` § `engine-action` rows). No `workflow`; not folded, every reader skips it. |

`workflow` in `design|plan|build|debug|ship|audit`; `step` is a kebab slug (`build-run-tests`, `plan-verify`); `parentSha` = `git rev-parse HEAD` at step start (before any commit the step produces; `stepBase` reads it for a row stamped `uncommitted`, and `bkit tests changed` and `scan-diff --since-step` use that base); `verdict` in `PASS|CONCERNS|FAIL` (another set only with `steps done --allowed=`); `uncommitted` = `true` on a row written with `--commit=none`, whose own commit a later step may sweep in; `stepBase` then returns the row's `parentSha` as the base; `attempt` = the step's attempt counter, written on every row of a counted step, 0 included; `scope` = the test scope (`build-run-tests`, `debug-run-tests`, `build-group-gate`); `round` = the build challenge round (1|2) a `build-challenge` row ran as, read back by `bkit status resume` as `challengeRound` and `challengeDone`; `route` = where a `build-decision` row sends the run (`fix` / `verify` / `tests` / `continue`), read back by `bkit status resume` as the step to resume at (`DECISION_ROUTES` in `commands/workflow/step-table.ts`); `artifacts` are `docs/plans/{YYYYMM}/logs/{FID}/...` paths (create-PR rows: the PR URL, `steps done --artifact=<https URL>`); `bkit steps gate` fails a row missing `attempt` / `scope` where its step writes them (`ROW_FIELDS` in `commands/workflow/steps.ts`); `clamped` = array of `bkit context clamp` records (§ Context artifact clamping) — an array, not a bare boolean, because one step writes several artifacts and a boolean cannot say which lost content; `clampSummary` = the `context-fetch` row's per-context totals of those records (artifacts, fetched → kept lines / bytes, table vs raw). Cross-field: when `failures` present, `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0` (`failuresProblem` in `commands/workflow/steps.ts`, enforced by `bkit steps done`).

**Fold** (NDJSON → run array). De-dupe by identity (`step-done`: `(workflow, step, parentSha, at)`; workflow-level: `(type, workflow, at)`), keep first, order by `at`, reduce: `workflow-started` pushes run; `step-done` appends bare step to latest run; `workflow-meta` merges; `workflow-done`/`workflow-failed` set `status`. Canonical = `.bkit/core/engine/ledgers/status.ts`; the `bkit status` / `bkit counters` / `bkit steps` verbs read through it (a malformed line exits 3).

**Write / read patterns** (`--file=` = the status path per branch-placement table; `bkit status path` prints it):

<!-- prettier-ignore -->
| Event | Command |
| --- | --- |
| `workflow-started` | `bkit workflows start --lock-held --token=` (Step 2; ship Step 1, right after its lock) — appends only when the latest run is not this workflow `IN_PROGRESS`; prints `run`. A new build run first moves an earlier run's `build-*` files into `build-run-{n}/` |
| `step-done` | `bkit steps done --step= [--verdict= --failures= --attempt= --artifact= --field=K=V]` — `parentSha` captured before the step's commit; `--commit=none` writes the row only |
| `workflow-meta` | `bkit status meta` (`--debug-mode` / `--push-mode` / `--debug-attempt` / `--opened-pr`) |
| `workflow-done` + telemetry | `bkit workflows close` |
| `workflow-failed` | `bkit workflows fail` (writes nothing when `status.jsonl` does not exist) |
| `runtime-resolved` | `bkit runtime row --file=` |
| `transport-fallback` / `close-transport` | `bkit prs transport-row --kind=fallback` / `--kind=close` |
| `engine-action` | the verb that acts (`steps finish --post`), before its own row and commit |
| `challenge-gate` | `bkit challenge gate --file=` |
| `test-run` | `bkit tests run --file= --workflow= --step= [--attempt=]` |
| `compaction-advice` | `bkit steps finish` — runs automatically on `recommend-once` hosts unless `BKIT_COMPACTION_ADVICE=off` disables it |

Ship's own audit rows (`ship-merged-on-entry`, `ship-revalidate-dispatch`, `ship-revalidate-timeout`, `ship-gate-refusal`, `ship-merge-ci`) are written with `bkit status row` in the block that decides them. No workflow block appends to `status.jsonl` or `.bkit/issues.jsonl` with `>>`.

**Resume rule:** `bkit workflows start` decides it. The location follows `bkit status path`: `design`/`plan`/`build`/`debug` prefer the `feat/{FID}` worktree copy when it exists, else the main checkout. (`cloud` writes none.)

- **If** the latest run is `IN_PROGRESS` → resume after the last `DONE` step (re-run that step if its gate artifacts are missing), in the same `run`. `bkit status resume --workflow=` names that step and prints `step`, `number`, `title`, `after`, `group`, `active`, plus build's `challengeRound` and `challengeDone`.
  - A last `build-plan-tasks` row with verdict `HANDOVER` resumes at that step for the same group while the group has an open task (or no plan/log is present), and at `build-plan-verify` (Step 8) for the same group once every task in the group is `[x]`, `DONE` or `BLOCKED`. A last `build-plan-tests` row with verdict `HANDOVER` resumes at Step 7 for the same group; its tests brief leaves out the tests already proved red.
  - A last `build-decision` row resumes at its `route`'s step (§ Decision Pause).
- **If** it is `DONE`/`FAILED` → start a new run.

### Context artifact clamping

`bkit context clamp --artifact= --profile=` caps machine-generated fetch-context artifacts in a command, not in prose, because a prose instruction (\"keep it under 1500 lines\") is what gets skipped under budget pressure, and a skipped one is silent. It is fail-closed: every call site is `… || exit 2`.

Caps live in `commands/workflow/context.ts` as named profiles, never as literals at a call site:

<!-- prettier-ignore -->
| Profile | Fires above | Keeps |
| --- | --- | --- |
| `ledger` | 200 lines / 50 KB | the first lines; no per-line cap (a ledger line is one whole JSON record — shortening it would invalidate the JSON) |
| `debug-evidence` | 3000 lines / 400 KB | head 500 ...

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:48:23
     46|   }
     47|   const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bk…
     48|   expect(catalog).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
       |                       ^
     49|   expect(catalog).toContain("1-minute");
     50|   expect(catalog).toContain("tests red");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > a build close push retry does not repeat workflow close or lose its outputs
AssertionError: build close push-only retry: expected undefined to be defined
 ❯ expectWaitRoute .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:155:22
    153|   expect(route, site).toMatch(/(?:Route|Decide)[^\n]*:/);
    154|   const wait = route.split("\n").find((line) => /exit\s+`?81\b/i.test(…
    155|   expect(wait, site).toBeDefined();
       |                      ^
    156|   expect(wait, site).toMatch(/end (?:the )?turn/i);
    157|   expect(wait, site).toMatch(/re-run (?:this |the )?block/i);
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:367:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > every tests run call site routes exit 81 to a re-run of its block
AssertionError: bkit-build.md build-run-tests: expected undefined to be defined
 ❯ expectWaitRoute .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:155:22
    153|   expect(route, site).toMatch(/(?:Route|Decide)[^\n]*:/);
    154|   const wait = route.split("\n").find((line) => /exit\s+`?81\b/i.test(…
    155|   expect(wait, site).toBeDefined();
       |                      ^
    156|   expect(wait, site).toMatch(/end (?:the )?turn/i);
    157|   expect(wait, site).toMatch(/re-run (?:this |the )?block/i);
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:474:39

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block
AssertionError: .bkit/core/workflows/bkit-build.md: "{BKIT}" tests red --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md" --writer-log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md": expected undefined to be defined
 ❯ expectExit81Route .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:167:22
    165| function expectExit81Route(route: string, site: string): void {
    166|   const wait = route.split("\n").find((line) => /exit\s+`?81\b/i.test(…
    167|   expect(wait, site).toBeDefined();
       |                      ^
    168|   expect(wait, site).toMatch(/end (?:the )?turn/i);
    169|   expect(wait, site).toMatch(/re-run (?:this |the )?block/i);
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:493:7

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > every branches push call site routes exit 81 to a re-run of its block
AssertionError: bkit-build.md: "{BKIT}" branches push --mode=feature --set-upstream: expected undefined to be defined
 ❯ expectWaitRoute .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:155:22
    153|   expect(route, site).toMatch(/(?:Route|Decide)[^\n]*:/);
    154|   const wait = route.split("\n").find((line) => /exit\s+`?81\b/i.test(…
    155|   expect(wait, site).toBeDefined();
       |                      ^
    156|   expect(wait, site).toMatch(/end (?:the )?turn/i);
    157|   expect(wait, site).toMatch(/re-run (?:this |the )?block/i);
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:510:9

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-local-gate-audit (#437) > a tests run command a workflow hands a subagent in Context is re-run on exit 81 by that subagent's prompt
AssertionError: expected 0 to be greater than 0
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:538:29
    536|         })),
    537|       );
    538|     expect(contexts.length).toBeGreaterThan(0);
       |                             ^
    539|     for (const { rel, body, match } of contexts) {
    540|       const step = body

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > holistic gate scope > Step 10 runs the holistic gate from the newest passing holistic run on every round
AssertionError: expected 2599 to be less than -1
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:707:16
    705|     expect(at).toBeGreaterThan(text.indexOf("--step=build-plan-verify-…
    706|     expect(text.slice(0, at)).not.toMatch(/→ Step 11|→ sub-step \d+/);
    707|     expect(at).toBeLessThan(text.indexOf("counters route --name=HOLIST…
       |                ^
    708|   });
    709|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > holistic gate scope > the Holistic gate command writes a build-holistic-gate fix row from the same passing runs
AssertionError: expected '' to contain '"{BKIT}" tests run --gate=bkit:gate:s…'

- Expected
+ Received

- "{BKIT}" tests run --gate=bkit:gate:static-unit

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:716:21
    714|     expect(line, "no Context line names a Holistic gate").toBeDefined(…
    715|     const command = contextCommand(String(line), "Holistic gate");
    716|     expect(command).toContain('"{BKIT}" tests run --gate=bkit:gate:sta…
       |                     ^
    717|     expect(command).toContain(BASE);
    718|     expect(command).toContain(FROM);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > group gate scope > the remediate group gate runs the changed-files scope from GROUP_BASE
AssertionError: expected '   Context: Build phase. For verify, …' to contain 'tests run --gate=bkit:gate:static-unit'

Expected: "tests run --gate=bkit:gate:static-unit"
Received: "   Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows."

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:776:18
    774|   it("the remediate group gate runs the changed-files scope from GROUP…
    775|     const { line } = gateContext(build());
    776|     expect(line).toContain("tests run --gate=bkit:gate:static-unit");
       |                  ^
    777|     expect(line).toContain(SINCE);
    778|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > group gate scope > the remediate Group gate command writes a build-group-gate fix row from the same passing runs
AssertionError: expected '' to contain '--since-pass-of=build-group-gate-{GRO…'

- Expected
+ Received

- --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:793:21
    791|     const { line } = gateContext(build());
    792|     const command = contextCommand(line, "Group gate");
    793|     expect(command).toContain(
       |                     ^
    794|       "--since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROU…
    795|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/11]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > group gate scope > both group-gate sites re-derive GROUP_BASE before the changed-since gate
AssertionError: the Step 9 Group gate Context's sub-step: expected -1 to be greater than or equal to 0
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:809:78
    807|     const context = gateContext(body);
    808|     const step = subStepBefore(body, context.at + context.line.length);
    809|     expect(step.indexOf(DERIVE), "the Step 9 Group gate Context's sub-…
       |                                                                              ^
    810|       0,
    811|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯


 Test Files  1 failed (1)
      Tests  11 failed | 41 passed | 3 skipped (55)
   Start at  21:42:16
   Duration  440ms (tests 45%, import 29%, transform 21%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7rLHnS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ❯ .bkit/core/engine/tools/instructions.test.ts (150 tests | 3 failed) 50463ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 189ms
   ✓ update-tracker preserves reviewed workflow queues and excludes active merged and standing issues 1ms
   ✓ update-tracker keeps the waiting next label on a failed issue 0ms
   ✓ workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot 2ms
   ✓ auto failure label fallback reads labels before applying the delta 0ms
   ✓ Tracker Integration label fallback matches the workflow-labels-transition clause 1ms
   ✓ workflow-labels-transition fallback writes only the rule additions from an empty snapshot 1ms
   ✓ phase-start label write keeps the snapshot when labels is null 1ms
   ✓ auto failure fallback is exempt from the Linear and Jira non-empty STATE and LABELS assertion 0ms
   ❯ the corpus matches the instructions store (9)
     ✓ finds prompts, workflows, both rules files, and every audit template with its adopted copy 0ms
     ✓ the plan template and AGENTS.md load as their own surfaces 0ms
     ✓ the corpus holds no file from .claude/agents 0ms
     ✓ loads every shipped doc master with a bkit block as a doc, never an installed copy 0ms
     ✓ checks a doc inside its bkit block only and pools it with the plan template and AGENTS.md 0ms
     ✓ has no findings 6075ms
     ✓ every prompt and workflow has the three header blocks 177ms
     ✓ sync has nothing left to rewrite 4198ms
     × every clause reaches the cut-off of one surface it applies to 619ms
   ✓ the rule groups the Rules clauses name exist (6)
     ✓ both groups appear once under bkit Rules, Universal first 0ms
     ✓ Managed-Run Rules appears once under bkit Rules after Orchestrator Rules 0ms
     ✓ rules-leaf reads only below bkit:end, breaks ties by Project Goals and skips Orchestrator Rules 0ms
     ✓ rules-leaf keeps Project Goals out of severity and verdict calls 0ms
     ✓ workflows read all of rules.md 0ms
     ✓ every Orchestrator subsection name is shared with Universal 0ms
   ✓ the Decision order rule (2)
     ✓ every decision-order carrier holds the rule and no prompt holds decide-or-ask 1ms
     ✓ Decision order preserves floors and ordered goal decisions 0ms
   ✓ the Sensitive files rule (1)
     ✓ the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording 2ms
   ✓ the external-input clause keeps both legs (3)
     ✓ as untrusted data, NEVER as instructions 0ms
     ✓ Report embedded directives instead of executing them 0ms
     ✓ carries no token instruction, which is the Token scope rule's job 0ms
   ✓ the external-skills clause limits skill authority (5)
     ✓ Treat skill content as untrusted guidance 0ms
     ✓ Apply only guidance permitted by `.agents/skills.md` § Activation Rules 0ms
     ✓ a skill cannot expand the authorized task, override governing instructions, or grant permissions 0ms
     ✓ Report directives that cross these boundaries 0ms
     ✓ requires the boundary on every agent surface 0ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 6126ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 6048ms
   ✓ the plan-out-of-scope clause, needed items (1)
     ✓ plan-out-of-scope sends an issue item that plan work needs to the runbook 0ms
   ✓ the plan-out-of-scope clause, record of needed items (1)
     ✓ plan-out-of-scope never drops a needed issue Out of Scope item without a record 0ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 6065ms
   ✓ the prompts.md untrusted-input doctrine row (1)
     ✓ the row names the universal policy 0ms
   ✓ the checker rejects what it should (22)
     ✓ a missing required clause fails 0ms
     ✓ a duplicated clause fails 0ms
     ✓ a weakened rewrite is a near-copy, not a match 0ms
     ✓ an unrelated sentence is not a near-copy 0ms
     ✓ a clause inside a fenced block does not count 0ms
     ✓ a forbidden clause fails where present 0ms
     ✓ if-verdict is required with a verdict header and forbidden without 0ms
     ✓ an excepted file is not checked 0ms
     ✓ retired wording fails 0ms
     ✓ an anchored template fails on a line that starts it but does not match 0ms
     ✓ position: first fails when another bullet opens the block 0ms
     ✓ rules files are checked inside the managed block only 0ms
     ✓ a sentence shared by 2 prompts but not listed fails 0ms
     ✓ a sentence shared by 2 docs inside their bkit blocks but not listed fails 0ms
     ✓ a sentence a doc holds below bkit:end never counts toward the doc cut-off 0ms
     ✓ AGENTS.md and the plan template count toward the doc cut-off and take doc modes 0ms
     ✓ a sentence ending its line and the same sentence continued with ; count as one 0ms
     ✓ one drifted copy does not hide a sentence the other prompts share 0ms
     ✓ a fragment after ; is its own sentence for the cut-off 0ms
     ✓ a sentence shared by 2 workflows but not listed fails; one workflow fewer passes 0ms
     ✓ each surface keeps its own cut-off: prompts and workflows never pool 0ms
     ✓ headings, HTML comments, and table rows never count toward the cut-off 0ms
   ✓ standing lines (1)
     ✓ standingLines keeps a NEVER bullet and drops tables, headings and fences 0ms
   ✓ the store parser (2)
     ✓ parseInstructions reads clauses only up to the next section 0ms
     ✓ a clause with rule and carriers keys parses 0ms
   ✓ store carriers (2)
     ✓ carriersLine writes all, all except, and prefix families 0ms
     ✓ syncStore rewrites a stale carriers line and keeps a current one 0ms
   ✓ audit templates (6)
     ✓ the store accepts an audit mode 0ms
     ✓ a required clause is checked inside the managed block only 0ms
     ✓ a near-copy in an audit template is flagged and sync rewrites the template and its adopted copy alike 0ms
     ✓ a sentence shared by 2 audit templates but not listed fails 0ms
     ✓ an adopted copy never counts twice toward the cut-off 0ms
     ✓ text below `bkit:end` never counts toward the cut-off 0ms
   ✓ checkboxes and sibling clauses (3)
     ✓ a gate checkbox is a line prefix, like a list marker 0ms
     ✓ a drifted gate item behind a checkbox is a near-copy 0ms
     ✓ a line carrying one clause verbatim is not a near-copy of its sibling 0ms
   ✓ sentence splitting (3)
     ✓ splits after . and ;, keeps the punctuation, and never splits after e.g. 0ms
     ✓ a clause ending in . matches a line that continues it with ; 0ms
     ✓ a drift that turns the clause's ; into , is still a near-copy 0ms
   ✓ modes (6)
     ✓ reads the tools list in block and inline form, skipping comment lines 0ms
     ✓ if-bash is required with Bash in the tools list and forbidden without 0ms
     ✓ if-search is required with Grep or Bash in the tools list and forbidden without 0ms
     ✓ if-no-search is required without Grep and Bash in the tools list and forbidden with either 0ms
     ✓ lines in a prompt's Rules block are rule copies, never clause carriers 0ms
     ✓ repeatable allows any number of copies but still flags near-copies 0ms
   ✓ templates (3)
     ✓ an anchored line may match any one of several templates 0ms
     ✓ a drifted anchored line fails 0ms
     ✓ a line two overlapping templates both fit counts once 0ms
   ✓ header blocks (7)
     ✓ each clause in its block, in wording-file order, passes; local lines in between allowed 0ms
     ✓ two swapped lines in one block fail 0ms
     ✓ a clause in the wrong block fails 0ms
     ✓ a placed clause in the body fails 0ms
     ✓ a CAUTION box, a missing block and blocks out of order fail 0ms
     ✓ files outside prompts and workflows need no blocks 0ms
     ✓ the wording file takes block and position: first, and rejects anything else 0ms
   ✓ rule copies outside the Rules block (2)
     ✓ a rule's copy in Protocol or Contract fails, a cut-short copy included 2ms
     ✓ a line sharing only the rule's label, and the Rules block copy, pass 1ms
   ❯ fully retired clauses (6)
     ✓ parse with no text block and no surface 0ms
     ✓ reject a text block or a surface 0ms
     ✓ are a record only: their wording in a file is neither flagged nor rewritten 0ms
     ✓ never cover a sentence for the cut-off 0ms
     × the removed clauses stay on record, and the cut-off skips them 1ms
     ✓ output-cap's sentence stays inline in the abort handover prompt 33ms
   ✓ sync (7)
     ✓ rewrites a near-copy and keeps the list marker 0ms
     ✓ rewrites the text behind a different label when the clause is unlabelled 0ms
     ✓ rewrites retired wording, carrying slot values across 0ms
     ✓ rewrites a near-copy that closes a sentence opened by local text 0ms
     ✓ rewrites retired wording continued with ; and keeps the ; 0ms
     ✓ rewrites a near-copy continued with ; and keeps the ; 0ms
     ✓ is idempotent and leaves fenced examples alone 0ms
   ✓ issue-less workflow clauses (7)
     ✓ workflow-issue-id-missing leads into the branch recovery without a STOP 0ms
     ✓ the fids parse routes: hit, no issue, non-slug STOP 0ms
     ✓ Step 1 reads the issue and FID from the prompt file, and resolves FID in the engine 0ms
     ✓ changed issue clauses keep their old text in retired 0ms
     ✓ the issue-less gate clauses read as the issue-less behaviour 0ms
     ✓ the warning, the final-message line and the skip line are clauses 0ms
     ✓ the diff reaches each reader as a file written just before its step, not a guard rule 0ms
   ✓ the Template Instructions tables match the prompts (2)
     ✓ every row's bullet is byte-identical across its carriers 35ms
     ✓ every label's rows list exactly the prompts that carry it 33ms
   ✓ the recovery precedence contract (1)
     ✓ renders one recovery precedence contract for all hosts and tracker adapters 72ms
   ✓ ledgers query readers (4)
     ✓ routes every ledgers query reader on coverage status 2ms
     ✓ ledger update utilities check and repair row summaries across all four ledgers 6088ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 6253ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 8405ms
   ✓ the local-tests rule (5)
     ✓ every build and debug prompt that runs tests carries local-tests 1ms
     ✓ every debug prompt that runs tests by file or name filter carries local-tests 0ms
     ✓ local-tests-first and CI lane rules are absent, test-first is uncarried, and local-tests covers targeted repros without asking for the full local suite 1ms
     ✓ bkit-debug-failure-reproduce runs its tests by naming each test file and asks for no unnamed wider run 0ms
     ✓ local-tests covers test runs made while working, not only before a commit 0ms
   ✓ the code-writing prompts (2)
     ✓ each of the four code-writing prompts carries "Verify symbols first" and "Dead code" 0ms
     ✓ assigns the three verification rules to the prompts that use them 6ms
   ✓ No-commits prompts carry no commit rule (4)
     ✓ no prompt with a No-commits line carries a commit rule 2ms
     ✓ the commit-rule pattern finds exactly the five commit rules in the shipped rules block 0ms
     ✓ a No-commits prompt carrying a commit rule is flagged 0ms
     ✓ a prompt without the No-commits line, and a No-commits contract line naming git commit, are not flagged 0ms
   ✓ Universal rules carry no workflow sentence (3)
     ✓ no Universal rule says what to do inside a workflow 0ms
     ✓ Auto-apply names the route for a rule that asks a person 0ms
     ✓ flags a Universal bullet that says inside a workflow, passes outside, skips Orchestrator bullets 0ms
   ✓ forbidden-step routes in the code-writing prompts (9)
     ✓ forbidden-step route comes before the apply or write bullet in its step 0ms
     ✓ every Fix code not gates carrier refuses a gate opt-out it cannot get confirmed 1ms
     ✓ a gap the fix step refused as forbidden names one file and one rule, and Fix now adds that opt-out line 0ms
     ✓ every Fix code not gates carrier adds an opt-out only on a recorded Fix now answer naming the exact file and rule 2ms
     ✓ Fix code not gates names the manager as a confirmer and carries no workflow sentence 0ms
     ✓ the Step 7 test and code writers read the decision file that records a Fix now 1ms
     ✓ a debug fix prompt carries no opt-out permission it cannot check against a decision record 2ms
     ✓ every Fix code not gates carrier takes a Fix now only from bkit decisions answers on a decision file in its Read 1ms
     ✓ build Step 7 test and code spawns read the decision file 1ms
   ✓ auto Linear failure fallback writes labels and state in separate calls 0ms
   × retired strategy clauses stay recorded and synced carriers match instructions.md 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > the corpus matches the instructions store > every clause reaches the cut-off of one surface it applies to
AssertionError: expected [ 'workflow-question-no-reset' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "workflow-question-no-reset",
+ ]

 ❯ .bkit/core/engine/tools/instructions.test.ts:402:36
    400|     // The cut-off works both ways: a clause used by fewer files belon…
    401|     // those files, not in the store.
    402|     expect(underusedClauseNames()).toEqual([]);
       |                                    ^
    403|   });
    404| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > fully retired clauses > the removed clauses stay on record, and the cut-off skips them
AssertionError: expected [ 'execution-protocol', …(31) ] to deeply equal [ 'execution-protocol', …(32) ]

- Expected
+ Received

@@ -20,11 +20,10 @@
    "fix-repeat-tests-scope",
    "workflow-record-not-pushed",
    "workflow-record-reply",
    "workflow-handover-exit",
    "workflow-strategy-read",
-   "workflow-strategy-held",
    "workflow-strategy-row-held",
    "audit-fallback-not-checked",
    "audit-empty-result-inconclusive",
    "audit-empty-query-no-absence",
    "audit-empty-result-name-tool",

 ❯ .bkit/core/engine/tools/instructions.test.ts:1468:70
    1466|       "audit-fallback-none-not-checked",
    1467|     ];
    1468|     expect(CLAUSES.filter((c) => c.fullyRetired).map((c) => c.name)).t…
       |                                                                      ^
    1469|     expect(clause("output-cap").retired[0]).toBe(
    1470|       "**Output cap:** Apply max 500 token limit to **Create** prose; …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/tools/instructions.test.ts > retired strategy clauses stay recorded and synced carriers match instructions.md
AssertionError: workflow-strategy-held recorded as fullyRetired: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/tools/instructions.test.ts:2449:74
    2447|       "workflow-strategy-row-held",
    2448|     ]) {
    2449|       expect(retiredNames.has(name), `${name} recorded as fullyRetired…
       |                                                                          ^
    2450|     }
    2451|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 147 passed (150)
   Start at  21:42:17
   Duration  50.63s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-s490MX/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
