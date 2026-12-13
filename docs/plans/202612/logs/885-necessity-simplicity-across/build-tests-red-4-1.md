Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/885-necessity-simplicity-across-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the Grill records an unanswered question with its Default if unanswered" | red | failure: expected ' - Unanswered at stop → `Assumed, n…' to match /Default if unanswered/ |
| 14 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the smaller-alternative checks skip every plan that has a source design" | red | failure: expected ' - A smaller alternative meeting ev…' to match /source design exists\|no source design/i |
| 15 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "every smallest-change CRITICAL line exempts a safeguard, test or observability part" | red | failure: bkit-plan-review-1: no safeguard, test or observability exemption: expected '[smallest-change] A smaller alternati…' to match /safeguard/i |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative question defaults to the plan as written" | red | failure: expected ' - A smaller alternative meeting ev…' to match /Default if unanswered:[^\n]*plan as w…/ |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/question-option-format.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/question-option-format.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts (67 tests | 1 failed) 146ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 80ms
     ✓ the canonical layout letters every option and recommendation 1ms
     ✓ every option line in the workflows letters every entry 3ms
     ✓ every option line in the prompts, the templates and the authoring docs letters every entry 13ms
     ✓ every recommendation line in the workflows names a letter 2ms
     ✓ every recommendation line in the templates and the prompts names a letter 8ms
     ✓ every answer branch after a lettered question accepts the option letter 2ms
     ✓ every answer-routing step maps a lettered reply to its option name 1ms
     ✓ every open-question rule in the prompts names the lettered option form 3ms
     ✓ every open-question rule in the prompts index names the lettered option form 5ms
     ✓ the design review names every part the design prompts require 2ms
     ✓ the plan template letters every option of its Open Questions placeholder 0ms
   ✓ question option format: the rules fire on a synthetic list (10)
     ✓ RED-PROOF: a synthetic `Options: A / B` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic `Options: Accept / Fix now` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic letterless `Recommended:` line fires the recommendation rule 0ms
     ✓ RED-PROOF: a letter only inside a trailing parenthesis does not satisfy the recommendation rule 0ms
     ✓ RED-PROOF: a second letterless Recommended: on one line fires 0ms
     ✓ RED-PROOF: an answer branch with no lettered-reply clause in its step fires 0ms
     ✓ RED-PROOF: an owner-confirm step defaulting to --confirm fires 0ms
     ✓ RED-PROOF: a second Options: list on one line still fires the option rule 0ms
     ✓ an option list whose entries span code spans letters every entry 0ms
     ✓ a lettered list of named options passes both rules 0ms
   ✓ question option format: the shared shape in § Human questions (7)
     ✓ the canonical shape puts each option on its own line with its effect 0ms
     ✓ the canonical shape carries a Default if unanswered line from the fixed set 0ms
     ✓ the canonical shape gives a hard blocker Recommended: none 0ms
     ✓ the canonical shape ends a message with the reply line and the one-by-one offer 0ms
     ✓ the canonical shape keeps the plain-English rule for the question, each option and the recommendation's reason 0ms
     ✓ the Question layout bullet points to § Human questions 1ms
     ✓ RED-PROOF: an option line with no effect fires the option-line rule 0ms
   ✓ question option format: the reply-line clauses reach the workflows (3)
     ✓ no workflow carries the retired reply wording 1ms
     ✓ bkit-build: the Decision Pause yes line uses the shared reply wording 0ms
     ✓ every workflow that asks the owner states the question, each option and the recommendation's reason in plain English 0ms
   ✓ question option format: the build Decision Pause in the shared shape (4)
     ✓ bkit-build: every decision item option carries an effect 0ms
     ✓ bkit-build: the pause message shows the default line and Recommended: none 0ms
     ✓ bkit-build: a one-by-one reply asks the questions one at a time 0ms
     ✓ bkit-build: the one-by-one offer follows the asked count 0ms
   ✓ question option format: the debug questions in the shared shape (8)
     ✓ bkit-debug: the loop question gives each option its effect and the recommendation a reason 0ms
     ✓ bkit-debug: the loop question's recommendation reason matches its trigger 0ms
     ✓ bkit-debug: the branch check asks a formatted question 0ms
     ✓ bkit-debug: the CI-run stop asks a formatted question 0ms
     ✓ bkit-debug: the branch check and CI-run question show a Default if unanswered line 0ms
     ✓ bkit-debug: the CI-run question releases the lock only on Stop 0ms
     ✓ bkit-debug: the foreign-path stop shows the Action needed line 0ms
     ✓ bkit-debug: every question message ends with the reply line its point uses 1ms
   ✓ question option format: the ship questions in the shared shape (5)
     ✓ bkit-ship: the assumed-item question gives each option its effect 0ms
     ✓ bkit-ship: only the owner can accept an assumed item 0ms
     ✓ bkit-ship: the owner confirms assumed items in their own section 0ms
     ✓ bkit-ship: the merge question gives each option its effect 0ms
     ✓ bkit-ship: every question message ends with the reply line its point uses 0ms
   ❯ question option format: the design questions in the shared shape (8)
     ✓ bkit-design: the grill question gives each option its effect 0ms
     ✓ the Grill's smaller-change question defaults to the issue as written 0ms
     × the Grill records an unanswered question with its Default if unanswered 2ms
     ✓ bkit-design: the draft-scenario question gives each option its effect 0ms
     ✓ bkit-design: every question shows a Default if unanswered line 0ms
     ✓ bkit-design: the grill message ends with the reply line and the one-by-one offer 0ms
     ✓ bkit-design: a one-by-one grill round counts as one grill turn 0ms
     ✓ the one-by-one open-questions pass forbids the host question tool in design and plan 0ms
   ✓ question option format: the Step 1 issue-and-branch stops in the shared shape (4)
     ✓ every workflow's Step 1 ambiguous-issue stop asks a formatted question 1ms
     ✓ every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line 1ms
     ✓ every workflow's Step 1 slug and bare-number stops show the Action needed line 1ms
     ✓ the Step 1 issue question re-runs fids parse on the owner's answer file 1ms
   ✓ question option format: open questions one option per line, in plain English (6)
     ✓ the plan template puts each open-question option on its own line 0ms
     ✓ every open-question rule in the prompts asks for one option per line 2ms
     ✓ the design review flags an open question whose options share one line 0ms
     ✓ the prompts index describes one option per line 0ms
     ✓ no workflow, prompt, template or authoring doc carries an inline Options: list 8ms
     ✓ every open-question writer asks for plain English 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: the design questions in the shared shape > the Grill records an unanswered question with its Default if unanswered
AssertionError: expected '   - Unanswered at stop → `Assumed, n…' to match /Default if unanswered/

- Expected:
/Default if unanswered/

+ Received:
"   - Unanswered at stop → `Assumed, not confirmed`, with the recommended answer."

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts:839:19
    837|     expect(stop, "no Unanswered at stop line in Step 3").toBeDefined();
    838|     expect(stop!).toMatch(/Assumed, not confirmed/);
    839|     expect(stop!).toMatch(/Default if unanswered/);
       |                   ^
    840|     expect(stop!).not.toMatch(/recommended answer/i);
    841|     const walk = lines.find((l) => /Map the tree and frontier per step…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 66 passed (67)
   Start at  12:51:41
   Duration  254ms (tests 86%, setup 10%, import 2%, transform 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-fwg8nI/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (370 tests | 2 failed) 263ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 29ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 1ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 0ms
     ✓ close next-label writes carry a current label snapshot for the fallback 10ms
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
     ✓ design calls only verbs and flags the CLI has 0ms
     ✓ plan calls only verbs and flags the CLI has 0ms
     ✓ build calls only verbs and flags the CLI has 1ms
     ✓ debug calls only verbs and flags the CLI has 1ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 1ms
     ✓ no prompt names a Result: launch line or a structured result file 1ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 1ms
     ✓ no prompt or workflow names --result-file 1ms
     ✓ no workflow names decision-items.json or decisions compose 1ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 0ms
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
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 0ms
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
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 0ms
     ✓ build re-runs a red gate pause instead of asking it 0ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 0ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 9ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 7ms
     ✓ the Decision Pause holds rerunFrom from decisions counts 0ms
     ✓ each ordinary pause replaces its display and route after its final successful check 0ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes 1ms
     ✓ a resumed counted pause restores RERUN_FROM before owner-answer routing 0ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 0ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 0ms
     ✓ Resume asks every other open pause at Decision Pause step 3 0ms
     ✓ build leaves the red-gate re-run conditions to status resume 0ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 0ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 0ms
     ✓ plan passes the repo root explicitly 1ms
     ✓ build passes the repo root explicitly 0ms
   ✓ Failure Path (23)
     ✓ design records the failure through one `workflows fail` call 0ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 0ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 0ms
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
   ✓ build (50)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 0ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 0ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 0ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 0ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 0ms
     ✓ build challenge runs the size gate first 0ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 0ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 0ms
     ✓ Branch Sync merges docs and finishes as its own step 0ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 5ms
     ✓ the convert step posts under Plan Convert's number and title 0ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 0ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 0ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 0ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 0ms
     ✓ a green re-run gate continues without asking 0ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 0ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 0ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 0ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 0ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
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
     ✓ holds the workflows to the step table 1ms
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
   ✓ status route --require=strategy (3)
     ✓ status route --require=strategy is used at exactly the four strategy-routing sites 1ms
     ✓ every strategy route site holds repeatTests and passes Repeat tests in the agent Context 1ms
     ✓ gaps remediate and failure diagnose apply PIVOT and FINAL to Repeat tests only 0ms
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
     ✓ uses phase-owned related issue paths for every tracker 6ms
     ✓ replaces each phase fallback with one complete fenced result 3ms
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
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ design: tracker gate items name the attempt, never its skip rule 0ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 0ms
     ✓ build: tracker gate items name the attempt, never its skip rule 0ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 0ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 0ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 0ms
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
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 0ms
     ✓ debug Steps 9 and 10 push nothing on dev 0ms
     ✓ the TRIGGER_PR commit is unreachable on dev 0ms
     ✓ debug stops and asks on a foreign path 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 0ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 2ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 0ms
     ✓ debug takes a further fix or soak attempt without asking unless the trend is stuck or worse 0ms
     ✓ debug Loop Question states the engine's trend line, never a fixed claim 0ms
     ✓ debug Loop Question at the used-up soak limit states the trend line 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 0ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 0ms
     ✓ keeps the publish=true close path 0ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (8)
     ✓ a verify or holistic pause routes continue before the verify and holistic re-runs 0ms
     ✓ the Decision Pause continue route is taken only through decisions skip 0ms
     ✓ continue sends holistic to Step 11 and verify to the decision tick then Step 7 0ms
     ✓ the continue decision tick runs before the build-decision row is recorded 0ms
     ✓ the holistic continue tick runs without --group before the build-decision row is recorded 0ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 0ms
     ✓ a verify or holistic decision file records Source changed and a resume holds it 0ms
     ✓ the continue decision tick routes a non-zero exit to the Failure Path 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 0ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 4ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 5ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 9ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 0ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 0ms
   ✓ build gaps-fix source checks (1)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 0ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 12ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 2ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 0ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ❯ plan reviewer smaller-alternative finding (3)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     × the smaller-alternative checks skip every plan that has a source design 3ms
     × the plan reviewer's smaller-alternative question defaults to the plan as written 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > plan reviewer smaller-alternative finding > the smaller-alternative checks skip every plan that has a source design
AssertionError: expected '   - A smaller alternative meeting ev…' to match /source design exists|no source design/i

- Expected:
/source design exists|no source design/i

+ Received:
"   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3618:21
    3616|       .find((l) => l.includes("smaller alternative"));
    3617|     expect(review, "no smaller-alternative line in bkit-plan-review-1"…
    3618|     expect(review!).toMatch(/source design exists|no source design/i);
       |                     ^
    3619|     const generate = fs
    3620|       .readFileSync(path.join(prompts, "bkit-plan-generate.md"), "utf-…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > plan reviewer smaller-alternative finding > the plan reviewer's smaller-alternative question defaults to the plan as written
AssertionError: expected '   - A smaller alternative meeting ev…' to match /Default if unanswered:[^\n]*plan as w…/

- Expected:
/Default if unanswered:[^\n]*plan as written/

+ Received:
"   - A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3634:19
    3632|     const line = prompt.split("\n").find((l) => l.includes("smaller al…
    3633|     expect(line, "no smaller-alternative line").toBeDefined();
    3634|     expect(line!).toMatch(/Default if unanswered:[^\n]*plan as written…
       |                   ^
    3635|   });
    3636| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 368 passed (370)
   Start at  12:51:42
   Duration  512ms (tests 62%, import 22%, transform 12%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-c7Fi42/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/tools/instructions-coverage.test.ts

```

## Runner output — `.bkit/core/engine/tools/instructions-coverage.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/tools/instructions-coverage.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/885-necessity-simplicity-across

 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts (33 tests | 1 failed) 299ms
   ✓ checkCoverage (11)
     ✓ the fixture passes 2ms
     ✓ a standing line no entry matches fails and prints the entry to add 0ms
     ✓ a local entry whose text left its file fails 0ms
     ✓ a listed verbatim carrier without the text fails 0ms
     ✓ a condensed carrier without a tagged local line fails 0ms
     ✓ a clause tagged with the rule backs a condensed carrier 0ms
     ✓ a tag naming no rule fails instead of pointing at another rule 0ms
     ✓ a clause rule or tag naming no rule fails 0ms
     ✓ a fit tag naming no rule or clause fails 0ms
     ✓ two entries 80% alike are flagged 0ms
     ✓ a drift excerpt not on its cited line fails 0ms
   ✓ refreshLocal (4)
     ✓ rewrites the copy of a line reworded in place, keeping its tags 0ms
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
   ✓ the repo (7)
     ✓ has no coverage findings 235ms
     ✓ has no unreviewed near-alike entries 21ms
     ✓ every fit tag matches its target or records why it stays 2ms
     ✓ every prompt carries verbatim each rule its carry line names 9ms
     ✓ no prompt carries a bkit rule its carry line does not name 9ms
     ✓ every prompt carries at least one rule 9ms
     ✓ every drift item is fixed or carries a kept reason 1ms
   ❯ smallest-change review lines and the build challenger (4)
     ✓ every smallest-change CRITICAL line routes the choice to an owner question 2ms
     ✓ a smallest-change review caveat reaches the owner as a question, never as an applied edit 1ms
     × every smallest-change CRITICAL line exempts a safeguard, test or observability part 3ms
     ✓ bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/tools/instructions-coverage.test.ts > smallest-change review lines and the build challenger > every smallest-change CRITICAL line exempts a safeguard, test or observability part
AssertionError: bkit-plan-review-1: no safeguard, test or observability exemption: expected '[smallest-change] A smaller alternati…' to match /safeguard/i

- Expected:
/safeguard/i

+ Received:
"[smallest-change] A smaller alternative meeting every `Success Criteria` row → `CRITICAL`: ask it in `Open Questions & Assumptions`, unless a source design or owner decision settles it, or that section already asks."

 ❯ .bkit/core/engine/tools/instructions-coverage.test.ts:428:81
    426|     );
    427|     for (const { carrier, line } of lines) {
    428|       expect(line, `${carrier}: no safeguard, test or observability ex…
       |                                                                                 ^
    429|         /safeguard/i,
    430|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 32 passed (33)
   Start at  12:51:43
   Duration  444ms (tests 84%, import 9%, setup 5%, transform 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-6PFsE2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
