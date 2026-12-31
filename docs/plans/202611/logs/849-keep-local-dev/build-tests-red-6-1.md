Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan close > shows the landing's localDev line after FINAL_RETURN" | red | failure: bkit-design.md holds the landing's line: expected '"{BKIT}" branches land --workflow=des…' to match /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/ |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "debug on dev > shows the last dev-pushing verb's localDev line after the close's" | red | failure: the push holds its line: expected '"{BKIT}" branches push --mode=dev --r…' to match /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/ |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Failure Path > every handover that pushes the record ends the final message with its localDev line" | red | failure: expected [ 'bkit-design.md Failure Path', …(5) ] to deeply equal [] |
| 10 | `.bkit/core/engine/checks/status-holes.test.ts` "detectHoles > an old ship log that recorded ship-switch-to-dev reports no unexpected step" | red | failure: expected [ 'ship-switch-to-dev' ] to deeply equal [] |
| 10 | `.bkit/core/engine/checks/status-holes.test.ts` "detectHoles > a new ship run without ship-switch-to-dev reports no missing step" | red | failure: expected [ 'ship-switch-to-dev' ] to deeply equal [] |
| 10 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "bkit status resume > a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11)" | red | failure: expected { step: 'ship-close-workflow', …(15) } to match object { step: 'ship-close-workflow', …(2) } (13 matching properties omitted from actual) |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship.md — dev writes live in commands > no fence runs branches sync-dev; the close and the flush bring local dev level" | red | failure: expected [ Array(1) ] to deeply equal [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

````

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (449 tests | 3 failed) 1242ms
   ✓ bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read: 5ms
   ✓ build writers re-read briefed skills in each fresh invocation 11ms
   ✓ bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md 1ms
   ✓ holistic remediation reads only the newest brief of each gap group 4ms
   ✓ build writers open only the linked skill files their brief lists 7ms
   ✓ checks installation and group mapping separately at Gate 6 3ms
   ✓ bkit-build-install-skills keeps the full third-party skill quality bar 1ms
   ✓ holistic remediation reads only engine-validated skill paths 1ms
   ✓ Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values 4ms
   ✓ Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1 3ms
   ✓ Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides 1ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 101ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 4ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 42ms
     ✓ close next-label snapshots single-quote each label name 34ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 38ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 3ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 4ms
     ✓ bounds interrupted reviewer recovery before completion 4ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 4ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 2ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 6ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 2ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 3ms
     ✓ no prompt names a Result: launch line or a structured result file 3ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 4ms
     ✓ no prompt or workflow names --result-file 5ms
     ✓ no workflow names decision-items.json or decisions compose 3ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 2ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 4ms
     ✓ no prompt or workflow writes a file with a shell heredoc 5ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 3ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 3ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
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
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 3ms
     ✓ reconstructs nothing in shell or prose 1ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 1ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 1ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 11ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 9ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 2ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 2ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 1ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 1ms
     ✓ build passes the repo root explicitly 1ms
   ❯ Failure Path (26)
     × every handover that pushes the record ends the final message with its localDev line 19ms
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 1ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 4ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 4ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 2ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 2ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 1ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 1ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 1ms
     ✓ ship flushes through `workflows handover --flush` 1ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (56)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 1ms
     ✓ the decision row records its route, which `status resume` maps 1ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 1ms
     ✓ Branch Sync merges docs and finishes as its own step 1ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 9ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 1ms
     ✓ Plan Current posts a comment whether it runs or skips 1ms
     ✓ Plan Current's skipped comment says no plan anchor 1ms
     ✓ issue comments newer than a valid plan send the build through convert once 1ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 2ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 1ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 1ms
     ✓ Step 9 takes LOOP from the routed step after a Decision Pause, so a stale held LOOP cannot pick the wrong remediation 0ms
     ✓ a green re-run gate continues without asking 1ms
     ✓ Step 8 verifies a diff cut from the group's start commit 5ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
     ✓ a failing gate or suite test is never a pause item 1ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 0ms
     ✓ Decision Pause step 5 asks the owner about an item decisions answers flags 0ms
     ✓ Decision Pause step 7 quotes the handover show, never PAUSE_SHOW 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 1ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 1ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 1ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 2ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 1ms
     ✓ plan: the Resume line calls `status resume` 1ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 1ms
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
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 1ms
     ✓ design never reads a verdict outside `steps finish` 1ms
     ✓ plan never reads a verdict outside `steps finish` 1ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 1ms
     ✓ ship never reads a verdict outside `steps finish` 1ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 4ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 2ms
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
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through `branches sync-dev`, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 9ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ❯ design and plan close (10)
     ✓ uses phase-owned related issue paths for every tracker 27ms
     ✓ replaces each phase fallback with one complete fenced result 11ms
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 1ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 1ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 1ms
     × shows the landing's localDev line after FINAL_RETURN 2ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 1ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 1ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 1ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 1ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 2ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 1ms
     ✓ plan's Locks header no longer waits on the lock file's age 1ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 1ms
     ✓ ship's Locks header no longer waits on the lock file's age 1ms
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
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 2ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 1ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 1ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 1ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 5ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 2ms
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
     ✓ build: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 1ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 3ms
     ✓ plan reads the parent design and audit reports from `fids design` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 1ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 2ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 2ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 2ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 1ms
     ✓ design Step 11 posts plans 1ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 3ms
   ❯ debug on dev (6)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 4ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 2ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
     × shows the last dev-pushing verb's localDev line after the close's 1ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 5ms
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
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 1ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 10ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 11ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 9ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 1ms
     ✓ summary creates only the unproven test question 2ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 2ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 19ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 2ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 3ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 60ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 9ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 1ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 1ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (7)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 3ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 5ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 3ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
     ✓ gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests 3ms
     ✓ plan review clears a stale loop before entering Decision Pause 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 1ms
     ✓ the smaller-alternative checks skip every plan that has a source design 1ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 1ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 1ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 1ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 1ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 1ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 1ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 1ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 1ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 16ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 18ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 7ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 21ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 10ms
     ✓ bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion 7ms
     ✓ build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion 7ms
   ✓ verify and challenge Fixable rules (5)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 1ms
     ✓ bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking 1ms
     ✓ plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6 0ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 2ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 1ms
   ✓ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 1ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 1ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 1ms
     ✓ design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 2ms
   ✓ Plan review workflow wiring (2)
     ✓ bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes 2ms
     ✓ ship lists and defers assumed items before unchanged merge safeguards 2ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 6ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 1ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 0ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 1ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 1ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ✓ plan and design shared findings prompts and workflows (8)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 2ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 1ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 2ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 2ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 57ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 1ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 1ms
     ✓ Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish 4ms
   ✓ build Decision Pause shows the owner's words beside each recorded answer 1ms
   ✓ build Decision Pause guards the Owner quote and decisions answers echo on an owner answer 1ms
   ✓ manage prompts do not reference an undefined BKIT placeholder in Owner answers 3ms
   ✓ fix-loop tier raising and trend recording (#1192) (6)
     ✓ shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier 1ms
     ✓ build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier 2ms
     ✓ build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent 2ms
     ✓ debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised 2ms
     ✓ debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop 1ms
     ✓ debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Failure Path > every handover that pushes the record ends the final message with its localDev line
AssertionError: expected [ 'bkit-design.md Failure Path', …(5) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "bkit-design.md Failure Path",
+   "bkit-plan.md Failure Path",
+   "bkit-build.md Failure Path",
+   "bkit-debug.md Failure Path",
+   "bkit-ship.md Failure Path",
+   "bkit-ship.md Merge Question",
+ ]

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1101:82
    1099|       return !accepted.test(lines.slice(push + 1).join("\n"));
    1100|     });
    1101|     expect(silent.map(([name, heading]) => `bkit-${name}.md ${heading.…
       |                                                                                  ^
    1102|   });
    1103|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > design and plan close > shows the landing's localDev line after FINAL_RETURN
AssertionError: bkit-design.md holds the landing's line: expected '"{BKIT}" branches land --workflow=des…' to match /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/

- Expected:
/`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/

+ Received:
"\"{BKIT}\" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue=\"{ISSUE_ID}\" --branch=\"{BRANCH}\"
   ```
   Route:
   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
   - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
   - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
   - **Else** → **Failure Path**.
3. <!-- bkit:tracker true start -->
   **Skip if** `ISSUE_ID` empty:
   Hold `NEXT` = plan for 0-1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\\''`) per `LABELS` entry:
   ```bash
   \"{BKIT}\" issues fetch --issue=\"{ISSUE_ID}\" --outbox=\"{OUTBOX}\"
   ```
   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
   ```bash
   \"{BKIT}\" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
   ```
   Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
   **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
   <!-- bkit:tracker true end -->
4. <!-- bkit:tracker true start -->
   **Skip if** `ISSUE_ID` empty. Comment — artifact links on `dev`, close telemetry report:
   ```bash
   \"{BKIT}\" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox=\"{OUTBOX}\" --number=12 --post --title=\"Close Workflow\"
   ```
   <!-- bkit:tracker true end -->
5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
   - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the design run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
     ```bash
     cd \"{REPO_ROOT}\" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
     ```
     **If** exit != 0 → tell the user that local `dev` does not hold the landed design run (`branches land` logged why it did not fast-forward), and record nothing from this round.
   - Obtain the round's invocation id and keep the printed `invocation` as `INVOCATION`:
     ```bash
     cd \"{REPO_ROOT}\" && \"{BKIT}\" status invocation --workflow=design --step=design-close-workflow --file=\"{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl\"
     ```
   - For each answer that settles an architecture / technology decision, append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom). Pass `--invocation=\"{INVOCATION}\"` with a fresh `--operation` per append, and retry a lost response with the same `--operation` (`receipt.replayed: true` = the row is already on disk). The engine fills `by` from the invocation, so write no `by.step`. Set `rationale` = `answered by owner: {human's answer}`.
     - **If** the decision is already on disk → reuse its `key`.
   - Write `{OUTBOX}/design-answers.md`: the `## Owner answers` heading, then per answer the question verbatim, the owner's answer verbatim, and `Decision: {key}`, or `Decision: none` when no row was written. Append its entries to `docs/plans/{YYYYMM}/logs/{FID}/design-answers-{RUN}.md`.
     - **If** that file is absent → create it with the heading.
   - **Subagent:** Invoke `@bkit-design-update` using `Agent` tool:
     Context: You are a subagent in the Design phase applying the owner's answers. Switch into the working directory with `cd \"{REPO_ROOT}\"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there.
     Read: `{OUTBOX}/design-answers.md`.
     Update: `docs/plans/{YYYYMM}/{FID}-design.md`.
     **If** `Verdict` = FAIL → tell the user which answer stays unapplied, never the **Failure Path**.
   <!-- bkit:tracker true start -->
   - **Skip if** `ISSUE_ID` empty. Comment — this round's answers:
     ```bash
     cd \"{REPO_ROOT}\" && \"{BKIT}\" issues comment --post --issue=\"{ISSUE_ID}\" --workflow=design --step-number=12 --step-title=\"Owner Answers\" --body-file=\"{OUTBOX}/design-answers.md\" --file=\"{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl\"
     ```
   <!-- bkit:tracker true end -->
   - Commit `docs/plans/{YYYYMM}/{FID}-design.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-answers-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and, when a row was written, `docs/decisions.jsonl` on `dev`, those files only, with the message `docs({FID}): owner answers bkit [skip ci]`. NEVER push.

### 🔒 Gate 12 — Close Workflow

```bash
\"{BKIT}\" steps gate --file=\"{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl\" --ref=origin/dev --workflow=design --step=design-close-workflow
```

- [ ] Mechanical checks passed (`steps gate`)
- [ ] Canonical design promoted and landed (`branches land`)
- [ ] Worktree removed and feature branch deleted
- [ ] Final return displayed

<!-- bkit:tracker true start -->

- [ ] Issue update attempted
- [ ] Artifact link list and telemetry report posted

<!-- bkit:tracker true end -->
"

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:2700:67
    2698|       const close = section(workflow(name), /Close Workflow/);
    2699|       const landing = close.slice(close.indexOf(`"{BKIT}" branches lan…
    2700|       expect(landing, `bkit-${name}.md holds the landing's line`).toMa…
       |                                                                   ^
    2701|         /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/,
    2702|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > debug on dev > shows the last dev-pushing verb's localDev line after the close's
AssertionError: the push holds its line: expected '"{BKIT}" branches push --mode=dev --r…' to match /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/

- Expected:
/`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/

+ Received:
"\"{BKIT}\" branches push --mode=dev --require-ci --fid={FID}
     ```
     Route:
     - **If** exit 81 → end turn, re-run this block.
     - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
     - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
     - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
     - **Else** → **Failure Path**.

3. **If** `{PR_OPEN}` = 0 → record the close row and audit the landed commit. `{LIVE_SKIPPED}` = `--field=\"testsLiveSkipped=No live tests ran, runtime-only defects not gated (not declared or opted out).\"` when `TEST_SCOPE` lacks `live`, else empty:
   ```bash
   \"{BKIT}\" steps done --file=\"{STATUS}\" --workflow=debug --step=debug-close-workflow --parent-sha={CLOSE_PARENT} {LIVE_SKIPPED} --commit=none || exit 1
   \"{BKIT}\" prs transport-row --file=\"{STATUS}\" --kind=close --shape=push --sha={CLOSE_PARENT} --scan --cross-check=gh
   ```
4. Set `TRIGGER_PR`:
   - **If** `BRANCH` = `dev` **or** `main` → push to trigger branch (CI fires) → `TRIGGER_PR` = 0.
   - **If** `{PR_OPEN}` = 1 → the close push fires `pull_request` → `TRIGGER_PR` = 0.
   - **Else** → `TRIGGER_PR` = 1.
5. **If** `TRIGGER_PR` = 1 → create the PR, or adopt one opened meanwhile (`--existing=reuse`). Write the title `feat({FID}): debug-remediated` to `{SESSION_DIR}/pr-title.txt` with the file-write tool:
   ```bash
   \"{BKIT}\" prs open --fid={FID} --title-file=\"{SESSION_DIR}/pr-title.txt\" --issue=\"{ISSUE_ID}\" --existing=reuse --plan=docs/plans/{YYYYMM}/{FID}-plan.md
   ```
   Route:
   - **If** exit 0 → hold `number` as `PR_NUMBER` and `url` as `PR_URL` (the created or the adopted PR).
   - **If** exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → hold its number as `PR_NUMBER` and its URL as `PR_URL`.
   - **Else** → **Failure Path**.
6. **If** `TRIGGER_PR` = 1 → commit and push the CI-triggering head. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\\''`) per re-read `LABELS` entry, empty when no tracker is wired<!-- bkit:tracker true start --> or `ISSUE_ID` is empty<!-- bkit:tracker true end -->:

   ```bash
   BKIT_PR_CONFLICT_CHECK=false \"{BKIT}\" branches push --mode=feature --require-ci --commit=\"chore({FID}): create-pr bkit [verbose ci]\" {LABEL_FLAGS} --file=\"{STATUS}\" --workflow=debug
   ```

   Route:
   - **If** exit 81 → end turn, re-run this block.
   - **If** exit 0 → continue with the next instruction.
   - **Else** → **Failure Path**.

7. **Run only if** `{PR_OPEN}` = 1 **or** `TRIGGER_PR` = 1 **or** `BRANCH` = `dev` **or** CI is selected.
   **If** `{PR_OPEN}` = 1 **or** `TRIGGER_PR` = 1 → run the CI-Dispatch Gate on the pushed head. It records `{DISPATCH_ROW}`, cross-checks the transport and records the close transport. `{DISPATCH_ROW}` = `--step=debug-close-workflow {LIVE_SKIPPED}` when `{PR_OPEN}` = 1, `--step=debug-create-pr --artifact={PR_URL}` after a created PR. `{LABEL_FLAGS}` as in sub-step 6:

   Issue the invocation for the `{DISPATCH_ROW}` step once and hold its `invocation` as `INVOCATION` for every re-run:

   ```bash
   \"{BKIT}\" status invocation --workflow=debug --step=<the {DISPATCH_ROW} step> --file=\"{STATUS}\"
   ```

   ```bash
   \"{BKIT}\" runs dispatch --pr={PR_NUMBER} --fid={FID} {LABEL_FLAGS} --file=\"{STATUS}\" --workflow=debug {DISPATCH_ROW} --invocation=\"{INVOCATION}\"
   ```

   Route:
   - **If** exit 0 → hold `head` as `VERIFY_HEAD`; with selected CI, run the verification below before sub-step 8; with local discovery, continue at sub-step 8.
   - **If** exit 81 **or** 80 → **CI wait turn-loop** → re-run this block with the held `INVOCATION`.
   - **Else** (1 unresolved verdict, 4 skip token in the pushed body, 5 / 6 / other) → **Failure Path**.

   - **If** `BRANCH` = `dev` **and** `DEV_PUSHED` = false → only release the lock (the last block below).
   - **If** `BRANCH` = `dev` **and** `DEV_PUSHED` = true → gate the push-event CI run at `{DEV_SHA}`, then release the lock. `{LIVE_SKIPPED}` and `{LABEL_FLAGS}` as above:

     Issue a fresh invocation for `debug-close-workflow` and hold it as `INVOCATION`:

     ```bash
     \"{BKIT}\" status invocation --workflow=debug --step=debug-close-workflow --file=\"{STATUS}\"
     ```

     ```bash
     "

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3377:68
    3375|     expect(dispatch).toBeGreaterThan(push);
    3376|     expect(wait).toBeGreaterThan(dispatch);
    3377|     expect(close.slice(push, dispatch), "the push holds its line").toM…
       |                                                                    ^
    3378|       /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/,
    3379|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 446 passed (449)
   Start at  08:13:39
   Duration  2.09s (tests 65%, import 19%, transform 15%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-6XJNXt/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/status-holes.test.ts

```

## Runner output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/status-holes.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/checks/status-holes.test.ts (86 tests | 2 failed) 1821ms
   ✓ source derivation (9)
     ✓ derives the expected step universe for every workflow 223ms
     ✓ puts the design grill record call on a branch arm 13ms
     ✓ reports table drift without failing 1ms
     ✓ records every BKIT literal in a step as a required call 1ms
     ✓ derives a required call from each {BKIT} literal of every live step section 88ms
     ✓ parses a synthetic md with headings + literals 1ms
     ✓ leaves a fix agent's gate label out of the universe when its gate step is named 0ms
     ✓ keeps a key that ends in -fix when no step names its stem 0ms
     ✓ flags a status write that lives outside any numbered step (orphanSteps) 0ms
   ✓ classifyRun (6)
     ✓ classifies a clean Path A run (no conflict-resolve) 0ms
     ✓ classifies a Path B run (conflict-resolve present) 0ms
     ✓ classifies a MERGED-on-entry run (Step 2 routed to Step 11 before its writes) 0ms
     ✓ does NOT read a double hole as MERGED_ON_ENTRY (regression) 0ms
     ✓ classifies an aborted run (workflow-failed, no close-workflow) 0ms
     ✓ classifies an in-progress run (no close-workflow, no workflow-failed) 0ms
   ✓ computeMandatoryForPath (5)
     ✓ Path A excludes conflict-resolve 0ms
     ✓ Path B includes conflict-resolve 0ms
     ✓ MERGED-on-entry excludes the entire middle 0ms
     ✓ ABORTED returns empty mandatory set 0ms
     ✓ IN_PROGRESS returns empty mandatory set 0ms
   ❯ detectHoles (9)
     ✓ reports no holes for a clean Path A run 0ms
     ✓ reports ship-regression-guard as missing when skipped in a completed Path A run 0ms
     ✓ reports conflict-resolve as missing when skipped in a completed Path B run 0ms
     ✓ surfaces invented step names as unexpected (ship-resume-human-override) 0ms
     ✓ detectHoles reports a pre-change run's ship-failure rows as unexpected and no step as missing 0ms
     ✓ aborted run: flags pre-abort holes but not post-abort absences 0ms
     ✓ in-progress run: no holes reported 0ms
     × an old ship log that recorded ship-switch-to-dev reports no unexpected step 10ms
     × a new ship run without ship-switch-to-dev reports no missing step 1ms
   ✓ auditStatusJsonl (end-to-end) (10)
     ✓ Path A: no holes against real bkit-ship.md 14ms
     ✓ Path A with engine-action rows interleaved: same report 28ms
     ✓ Path B: no holes against real bkit-ship.md 13ms
     ✓ MERGED-on-entry: no holes against real bkit-ship.md 14ms
     ✓ a pre-change run's ship-failure rows are unexpected against the current ship workflow 16ms
     ✓ holey fixture: ship-regression-guard missing surfaces in advisory report 13ms
     ✓ invented name (ship-resume-human-override) surfaces as unexpected 14ms
     ✓ aborted run with pre-abort hole detected 18ms
     ✓ empty status.jsonl → IN_PROGRESS, no holes, no crash 13ms
     ✓ unparseable lines skipped without crash 14ms
   ✓ formatAdvisoryReport (2)
     ✓ includes ADVISORY prefix + fail-open note 13ms
     ✓ includes path classification in output 13ms
   ✓ CLI main() — advisory exit 0 (4)
     ✓ exits 0 with advisory output on a known-holey fixture (no throw) 16ms
     ✓ finds bkit-ship.md from the built dist/ layout, not only from source 85ms
     ✓ main() with no args writes skip message and returns (exit 0) 0ms
     ✓ main() with missing file writes skip message and returns (exit 0) 0ms
   ✓ step conditionality (2)
     ✓ classifies a step conditional only under the column-0 marker rule 105ms
     ✓ does not report a conditional step as a step hole 1ms
   ✓ resume re-run of a red group gate (1)
     ✓ reports no hole for a build-decision row followed by a second build-group-gate row under the same verify attempt 1ms
   ✓ CLI sweep summary (2)
     ✓ prints a sweep summary line and exits 0 56ms
     ✓ checks each run of one workflow in a file on its own 89ms
   ✓ check — hole classes (29)
     ✓ audits evidence-first debug rounds without requiring a local discovery run 4ms
     ✓ a counted CI round with its step-done row raises no CI evidence hole 1ms
     ✓ ignores stale CI context-fetch requirements after local replacement 1ms
     ✓ ignores stale CI context-fetch requirements after new generation 0ms
     ✓ ignores stale CI context-fetch requirements after changed identity 0ms
     ✓ ignores stale CI context-fetch requirements after invalid selection 0ms
     ✓ a tracker-none run that journals every rendered call is CLEAN 92ms
     ✓ names an evidence hole with its missing calls 2ms
     ✓ a run whose journal starts mid-run reports no evidence hole for steps finished before its first engine-call row 1ms
     ✓ a run whose journal saw only ambient calls reports no evidence hole for steps whose finish call was not journaled 1ms
     ✓ a visit whose row writer sits below workflows close is judged steps-only when the journal saw none of its calls 1ms
     ✓ reports a missing required step as a step hole 1ms
     ✓ reports unexercised calls without marking the run holey 1ms
     ✓ charges calls below a step's finish line to that step 188ms
     ✓ calls outside the journal window are matched but never required 1ms
     ✓ never requires the workflows start call, which a fresh run cannot journal 159ms
     ✓ reports an untaken route arm as unexercised 88ms
     ✓ credits a repeated route-arm call to the step that names it next 1ms
     ✓ credits a post route-arm call before a next step's required call only when a second call follows for the next step 1ms
     ✓ never reports the rows build writes outside its numbered steps as unexpected 87ms
     ✓ holistic Step 9 replay accounts for both remediation branches 62ms
     ✓ gives each group-loop repeat its own gaps 1ms
     ✓ charges a row two steps write to the step whose visit it sits in 1ms
     ✓ treats a call written after an inline If arrow in the same sentence as a route arm 1ms
     ✓ treats a numbered If sub-step as a route arm 1ms
     ✓ treats a named block an If line picks as a route arm 1ms
     ✓ charges a call below a step's first finish line to that step when its optional finish is skipped 1ms
     ✓ matches a call the Contract allows at any point 177ms
     ✓ matches workflow-level calls outside any step 1ms
   ✓ check — verdict metadata (7)
     ✓ gives a pre-journal run a steps-only verdict 0ms
     ✓ names a call no contract step owns 0ms
     ✓ excludes its own journaled call 1ms
     ✓ takes the last completeness row and recomputes when rows follow it 1ms
     ✓ reports a hole in a long-closed run with no baseline 0ms
     ✓ recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary 30ms
     ✓ handles nested If blocks in real bkit-build.md Step 15 without false holes on build-decision pause 29ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > detectHoles > an old ship log that recorded ship-switch-to-dev reports no unexpected step
AssertionError: expected [ 'ship-switch-to-dev' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "ship-switch-to-dev",
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:534:65
    532|     // The step order without the retired step, which only the old log…
    533|     const current = universe.filter((k) => k !== "ship-switch-to-dev");
    534|     expect(detectHoles(observed, current, "PATH_A").unexpected).toEqua…
       |                                                                 ^
    535|     // The full audit lists unexpected steps on its own, so it must ac…
    536|     expect(auditStatusJsonl(status, shipMd).unexpected).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/checks/status-holes.test.ts > detectHoles > a new ship run without ship-switch-to-dev reports no missing step
AssertionError: expected [ 'ship-switch-to-dev' ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "ship-switch-to-dev",
+ ]

 ❯ .bkit/core/engine/checks/status-holes.test.ts:544:63
    542|       .filter((l) => !l.includes("ship-switch-to-dev"));
    543|     const observed = new Set(status.map((l) => (JSON.parse(l) as { ste…
    544|     expect(detectHoles(observed, universe, "PATH_A").missing).toEqual(…
       |                                                               ^
    545|     const merged = new Set(["ship-start-workflow", "ship-close-workflo…
    546|     expect(detectHoles(merged, universe, "MERGED_ON_ENTRY").missing).t…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 84 passed (86)
   Start at  08:13:43
   Duration  2.44s (tests 80%, import 10%, transform 9%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-VBzqaU/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/step-table.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/step-table.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/step-table.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/step-table.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/step-table.test.ts (62 tests | 1 failed) 665ms
   ✓ resumePoint places holistic retry decisions at Step 9 Plan Gaps Remediate and runProgress keeps holistic fixes ungrouped after all groups 22ms
   ✓ workflow progress (9)
     ✓ workflow progress runProgress flat workflow 1ms
     ✓ runProgress build groups 1ms
     ✓ runProgress groups added 0ms
     ✓ runProgress loop back 1ms
     ✓ runProgress bar width 4ms
     ✓ workflow progress runProgress all workflow numbers 3ms
     ✓ runProgress missing plan fallback 1ms
     ✓ workflow progress runProgress attempt suffix 1ms
     ✓ runProgress final completion only 1ms
   ❯ bkit status resume (50)
     ✓ a build stopped after build-challenge resumes at the challenge merge (Step 11) 7ms
     ✓ a build that stopped after Plan Convert resumes at Plan Convert (Step 4) 6ms
     ✓ a build that stopped after Plan Current resumes at Install Skills (Step 6) 6ms
     ✓ a build that stopped after Plan Verify resumes at Plan Verify (Step 8) 10ms
     ✓ a passing build-group-gate after a PASS verify resumes at Plan Execute (Step 7) with no group 16ms
     ✓ a failed build-group-gate or a non-PASS verify resumes at Plan Verify (Step 8) for the same group 27ms
     ✓ the challenge round comes from status.jsonl, not the plan files 40ms
     ✓ a build-decision row's route places the resume point 21ms
     ✓ a retry decision after build-plan-verify resumes at that loop's fix step 5ms
     ✓ a retry decision after build-group-gate resumes at that loop's fix step 5ms
     ✓ a retry decision after build-plan-gaps-remediate resumes at that loop's fix step 6ms
     ✓ a retry decision after build-run-tests resumes at that loop's fix step 6ms
     ✓ a design summary with verdict FAIL resumes at design-summary (Step 10) 7ms
     ✓ a design summary with verdict CONCERNS resumes at design-workstream-suggest (Step 11) 6ms
     ✓ a design summary with verdict PASS resumes at design-workstream-suggest (Step 11) 5ms
     ✓ bkit status resume ignores ship rows for the removed failure steps 4ms
     × a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11) 19ms
     ✓ a retry decision with no loop row before it places no resume point 5ms
     ✓ a holistic verify PASS row with no gate row resumes at Plan Verify Holistic 5ms
     ✓ a holistic verify CONCERNS row with no gate row resumes at Plan Verify Holistic 5ms
     ✓ a holistic verify FAIL row with no gate row resumes at Plan Verify Holistic 5ms
     ✓ a holistic gaps fix resumes at Plan Execute, which runs a takeover group the fix added 5ms
     ✓ a decision after build-plan-verify-holistic with route retry resumes at build-plan-gaps-remediate-holistic 5ms
     ✓ a decision after build-plan-gaps-remediate-holistic with route retry resumes at build-plan-gaps-remediate-holistic 5ms
     ✓ a decision after build-plan-verify-holistic with route holistic resumes at build-plan-verify-holistic 4ms
     ✓ a continue decision after a holistic round resumes at Build Challenge 10ms
     ✓ a run stopped after a build-holistic-gate row resumes at Plan Verify Holistic 9ms
     ✓ retry after a holistic gate pause goes to the holistic fix round 5ms
     ✓ continue after a holistic gate pause goes to Build Challenge 5ms
     ✓ a continue decision after a group verify resumes at Plan Execute 16ms
     ✓ challengeDone is true once a round-2 challenge has merged 28ms
     ✓ old reconcile, remediate or tests rows resume at Run Tests (Step 12) 15ms
     ✓ ignores plan rows for steps the plan workflow no longer has 5ms
     ✓ a plan run stopped after the old complexity steps resumes at Summary, Step 7 4ms
     ✓ ignores rows that are not steps of the table (a red-test row, the decision) 5ms
     ✓ a run stopped right after a build-takeover row resumes where the row before it places 9ms
     ✓ build-plan-tests is step 7 Plan Execute resuming at build-plan-tests 4ms
     ✓ a HANDOVER execute resumes at Plan Execute with the same group; PASS goes on to verify 9ms
     ✓ plan: a completed step resumes at the next one 25ms
     ✓ plan: no rows resumes at Step 1; setup rows alone at Step 3 17ms
     ✓ design: a completed step resumes at the next one 42ms
     ✓ design: no rows resumes at Step 1; setup rows alone at Step 3 14ms
     ✓ build: a completed step resumes at the next one 39ms
     ✓ build: no rows resumes at Step 1; setup rows alone at Step 3 15ms
     ✓ debug: a completed step resumes at the next one 38ms
     ✓ debug: no rows resumes at Step 1; setup rows alone at Step 3 13ms
     ✓ ship: a completed step resumes at the next one 30ms
     ✓ ship: no rows resumes at Step 1; setup rows alone at Step 3 14ms
     ✓ a finished run, or another workflow's run, resumes at Step 1 9ms
     ✓ refuses an unknown workflow, and a malformed log (exit 3) 6ms
   ✓ Decision Pause routing table (2)
     ✓ DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true 1ms
     ✓ resolves build decision route plan to build-plan-current 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/step-table.test.ts > bkit status resume > a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11)
AssertionError: expected { step: 'ship-close-workflow', …(15) } to match object { step: 'ship-close-workflow', …(2) }
(13 matching properties omitted from actual)

- Expected
+ Received

  {
-   "number": 11,
+   "number": 12,
    "step": "ship-close-workflow",
    "title": "Close Workflow",
  }

 ❯ .bkit/core/engine/commands/workflow/step-table.test.ts:458:47
    456|       done("ship", "ship-switch-to-dev"),
    457|     ]);
    458|     expect((await resume("ship", file)).json).toMatchObject({
       |                                               ^
    459|       step: "ship-close-workflow",
    460|       number: 11,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 61 passed (62)
   Start at  08:13:48
   Duration  1.41s (tests 53%, import 24%, transform 21%, setup 2%)

JUNIT report written to /tmp/bkit-test-report-tpElla/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-invariants.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-invariants.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (82 tests | 1 failed) 111ms
   ✓ Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md 5ms
   ✓ reports current recommendations and reasons only on successful evaluation 2ms
   ✓ deferred sweep — disabled-test evidence (4)
     ✓ adjudicates every scanner hit against the diff and current coverage 1ms
     ✓ requires scoped owner approval and current-contract evidence for retirement 1ms
     ✓ blocks scan errors, real disabling markers and unproven deletions 1ms
     ✓ records each disposition and requires complete adjudication before PASS 0ms
   ✓ ship reconciliation and retry contracts (7)
     ✓ reconciles and publishes feature code before bookkeeping on every ship path 2ms
     ✓ routes stale bases and refused merges through the bounded integration or validation loop 2ms
     ✓ routes late revalidation code and gate seventeen through reconciliation before merge 3ms
     ✓ ship reconciliation and retry contracts passes the actual merge target and defers branch deletion to guarded close 4ms
     ✓ routes MCP safety facts through engine decisions with transport accounting 2ms
     ✓ refreshes merge-aware feature coverage immediately before both reuse decisions 1ms
     ✓ ties deferred sweep and docs reuse to the recorded feature code state 2ms
   ✓ bkit-ship.md — staging hygiene (banned patterns) (2)
     ✓ has no `git add -A` anywhere (full content) 1ms
     ✓ has no literal `git add` anywhere — every stage goes through bkit ledgers 1ms
   ✓ bkit-ship.md — push-timing invariant (feature-branch pushes before merge) (7)
     ✓ pushes feature code during entry and base reconciliation, integration, bookkeeping and fixes 2ms
     ✓ regenerates only in the Merge Gate, after a red CI run, never up front in Base Check 1ms
     ✓ never force-pushes, with or without lease 2ms
     ✓ the Integrate push is a plain push of the locally merged branch 1ms
     ✓ the pre-merge bookkeeping push is a plain push — never forced 1ms
     ✓ the pre-merge bookkeeping commit stages through bkit ledgers --scope=pr, after the step-done row 1ms
     ✓ pushes the branch to open a missing PR only when ahead of dev, non-force, before bkit prs open 1ms
   ✓ bkit-ship.md — bookkeeping and status writes (4)
     ✓ Step 1 resolves the status log through bkit status path, inside the worktree 1ms
     ✓ Step 1 opens the run in the worktree straight after the lock, before any tracker write 1ms
     ✓ no fence reassigns STATUS — every status write takes the resolved {STATUS} 2ms
     ✓ every ship audit row is written through a command, into {STATUS} 3ms
   ✓ every workflow writes its own workflow-started row (#492) (5)
     ✓ bkit-design.md opens its run with bkit workflows start --workflow=design 1ms
     ✓ bkit-plan.md opens its run with bkit workflows start --workflow=plan 1ms
     ✓ bkit-build.md opens its run with bkit workflows start --workflow=build 1ms
     ✓ bkit-debug.md opens its run with bkit workflows start --workflow=debug 1ms
     ✓ bkit-ship.md opens its run with bkit workflows start --workflow=ship 1ms
   ✓ no workflow bash block appends to status.jsonl or .bkit/issues.jsonl with >> (#467) (6)
     ✓ bkit-design.md 1ms
     ✓ bkit-plan.md 1ms
     ✓ bkit-build.md 1ms
     ✓ bkit-debug.md 1ms
     ✓ bkit-ship.md 1ms
     ✓ RED-PROOF: the hand-append shapes are caught 0ms
   ✓ bkit-ship.md — Step 6 SHIPPED row comes from bkit roadmap feature --strict (#380) (2)
     ✓ appends the SHIPPED row mechanically into the worktree ledger, not through the update-docs prompt 1ms
     ✓ a row that did not land stops the step — no re-grep of the ledger 1ms
   ✓ bkit-ship.md — canonical 12 ship-* step-key set (1)
     ✓ bkit-ship.md — canonical 12 ship-* step-key set publishes the canonical 12 ship-* step-key set (no invented names) 2ms
   ✓ bkit-ship.md — the merge is pinned to the head the gate passed (3)
     ✓ never merges through raw gh pr merge 1ms
     ✓ the merge gate runs before bkit prs merge, which is pinned to the gate's head 1ms
     ✓ F4a: the merge gate is handed the run's status log, and snapshots before deciding 1ms
   ❯ bkit-ship.md — dev writes live in commands (2)
     ✓ no fence checks out, commits to or pushes dev by hand; sync-dev, close and flush do 2ms
     × no fence runs branches sync-dev; the close and the flush bring local dev level 11ms
   ✓ bkit-ship.md — build-challenge remediation regressions (4)
     ✓ F1: Integrate merges origin/dev through bkit branches sync --merge and commits nothing by hand 1ms
     ✓ F2: no single-quoted jq program carries a shell ${...} expansion 1ms
     ✓ F3: ship never requests a server-side update-branch, through bkit or raw gh 1ms
     ✓ F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14 1ms
   ✓ bkit-ship.md — #363: the auto-route marker comes from labels re-read at the merge (2)
     ✓ no cross-Bash-tool-call handoff survives anywhere in the workflow 1ms
     ✓ Step 10 re-reads the labels through the tracker and passes them to the merge 1ms
   ✓ bkit-ship.md — Failure Path single-write contract (9)
     ✓ records the failure through bkit workflows fail, booked where the runtime books 1ms
     ✓ flushes through bkit workflows handover --flush, once 1ms
     ✓ runs no git push, commit or second write of its own 1ms
     ✓ the Failure Path re-runs workflows fail without --next-step only on the --next-step refusal 1ms
     ✓ does not route any step back into the Failure Path 1ms
     ✓ writes .deferred-blocked with touch under BOOK_ROOT 1ms
     ✓ gitignores routing sentinels in the rendered file and the template source 0ms
     ✓ wires bkit ledgers into exactly 1 bash region 1ms
     ✓ every bkit ledgers stage / commit stops the step on a non-zero exit 1ms
   ✓ bkit-ship.md — issue-less runs and the main guard (5)
     ✓ Step 10 label re-read skips when ISSUE_ID is empty 1ms
     ✓ naming warning comes from worktrees setup, which reads the issue only when there is one 1ms
     ✓ Step 10 MCP merge asserts base dev 1ms
     ✓ Step 12.3 labels skip when ISSUE_ID is empty 1ms
     ✓ a ship on dev or main prints the engine refusal and stops 1ms
   ✓ bkit-ship.md — red CI names /bkit-debug (10)
     ✓ Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other 2ms
     ✓ Step 2 holds NEXT_STEP on a failed check in the CI wait of a PR ship opened 1ms
     ✓ Step 2 passes every CI wait exit above 1 through and ends the turn on exit 81 1ms
     ✓ Step 2's exit-80 arm stops on a cancelled, action-required or stale check without naming /bkit-debug 1ms
     ✓ Step 2's exit-80 arm continues only when every check passed and sends a timed-out, startup-failure or error check to /bkit-debug 1ms
     ✓ Step 2's exit-80 arm reads check-run conclusions, not the combined commit status 1ms
     ✓ the Merge Question's Stop arm names NEXT_STEP when held and Try again clears it 1ms
     ✓ Close Workflow routes a red squash capstone to the Failure Path holding NEXT_STEP 2ms
     ✓ the Failure Path passes --next-step only when NEXT_STEP is held and ends the final message with it 1ms
     ✓ the Failure Path re-runs workflows fail without --next-step on the --next-step refusal exit 1ms
   ✓ ship PR conflict check switch (1)
     ✓ ship switches the PR conflict check off for every push 1ms
   ✓ ship conflict sentinel coverage (4)
     ✓ bkit-ship-conflict-resolve passes --sentinel on branches sync --merge 1ms
     ✓ bkit-ship passes --sentinel on every branches sync --reconcile-feature call 1ms
     ✓ bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure 0ms
     ✓ bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line 0ms
   ✓ ship merge limit follows the Decision order when ask is false (2)
     ✓ a used-up merge limit with ask false stops with a handover 1ms
     ✓ recommended merge Stop records its deciding step without confirming assumed items 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > bkit-ship.md — dev writes live in commands > no fence runs branches sync-dev; the close and the flush bring local dev level
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "\"{BKIT}\" branches sync-dev || exit 1",
+ ]

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:771:75
    769|   it("no fence runs branches sync-dev; the close and the flush bring l…
    770|     const lines = fencedLinesByStep(readShip()).map((l) => l.line);
    771|     expect(lines.filter((l) => /"\{BKIT\}" branches sync-dev\b/.test(l…
       |                                                                           ^
    772|     expect(
    773|       lines.some((l) => /"\{BKIT\}" workflows close --workflow=ship\b.…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 81 passed (82)
   Start at  08:13:51
   Duration  332ms (tests 66%, setup 15%, transform 8%, import 6%, worker 5%)

JUNIT report written to /tmp/bkit-test-report-vQnlmM/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
