Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: skipProblem(source, rel) / headers, rejected answer-row flag from .bkit/core/engine/commands/workflow/open-decision.test.ts:1-330 and open-decision.ts:506-527
SOURCE — TASK 1: step-done verify row shape (step, group, parentSha, status DONE) from .bkit/core/engine/commands/workflow/counters.test.ts:38-46
ASSUMPTION — TASK 1: signatures chosen for unspecified new exports: sourceChangedSinceVerify(statusFile, cwd, group|null) -> boolean|null (null group = build-plan-verify-holistic row); skipProblem(source, rel?, {sourceChanged?: boolean|null}); settledPause(read, rel) and isPauseSettled(read, rel) -> boolean; verify Fix now settles, holistic Fix now does not
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers`
SOURCE — TASK 1: continueCheck wiring and finish flags from .bkit/core/engine/commands/workflow/steps.ts:1385 and steps.test.ts existing build-decision test
SOURCE — TASK 1: decision-counts row sourceChanged from .bkit/core/engine/commands/workflow/decisions.test.ts:1495-1530 (counts helpers)
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions skip refuses continue when a decision header says no source change while git diff shows modified source`
OPEN — TASK 1: legacy fixtures that pass --source-changed or lack build-plan-verify parentSha rows (decisions.test.ts, planned-test-lock.integration.test.ts, steps.test.ts) are not rewritten by this step; the code step must update them as the UPDATE lines say
SOURCE — TASK 2: DECISION_ROUTES/resumePoint shapes from .bkit/core/engine/commands/workflow/step-table.ts:217-254,353-405
ASSUMPTION — TASK 2: resolveDecisionTarget(workflow, route, priorStep|undefined, {pendingTakeover?, openTakeover?}) -> step name|undefined; resumePoint(runs, workflow, challengeMax?, openTakeover?)
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/step-table.test.ts` `DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true`
SOURCE — TASK 2: plan path runPlanPath(status) and build-takeover/build-tests-red row shapes from .bkit/core/engine/commands/workflow/tests.ts:708 and .bkit/core/engine/commands/workflow/tasks.ts:226-243, tasks.test.ts:1184-1195
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/status.test.ts` `status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/status.test.ts` `status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked`
ASSUMPTION — TASK 2: decisions route contract: flags --file/--rerun/--root; JSON {route, step, number, subStep, ticked, granted, gateRerun, rerunFrom, pendingTakeovers, challengeRound, challengeDone}; exit 6 for OPEN/invalid pause without --rerun
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route overrides a header claiming no source change when git diff shows a source change since verify`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red`
SOURCE — TASK 2: route rules (fix/retry/continue/verify/holistic/summary/tests, grants, ticks) from .bkit/core/workflows/bkit-build.md:340-410, counters.ts:727-780 grant, settings.ts:212-216 max 2
ASSUMPTION — TASK 3: decisions route reports route verify|holistic, subStep 1, granted false, ticked [], writes nothing when applicable verification commit is missing/unresolvable
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route restarts full applicable verification without grants or ticks when its commit is missing`
SOURCE — TASK 4: Q1 wording and recommendation lines from .bkit/core/workflows/bkit-debug.md:152-177; loop step names from bkit-debug.md:123-130 and the brief's LOOPS line
ASSUMPTION — TASK 4: file-less decisions counts --loop=fix|soak emits JSON {askNow, options:[Stop,Try again], show:[...]}, writes no row
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max`
SOURCE — TASK 4: Rejected/Fix-now parsing from .bkit/core/engine/commands/workflow/open-decision.ts:130-145; holistic pause fixture from .bkit/core/engine/commands/workflow/summary.test.ts:1190-1215
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items`
ASSUMPTION — TASK 3: status resume emits verificationRecovery {file, scope: group|build, group} (falsy when none), target step in step/number; takeover Step 7 comes first
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers`
SOURCE — TASK 3: steps finish verify report shape and Fixable/Failures rules validated against the real CLI by a scratch run (deleted) from .bkit/core/engine/commands/workflow/steps.test.ts:93-107
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer`
SOURCE — TASK 5: Decision Pause section and condition-line count (73 lines match **If**/**Else** now) from .bkit/core/workflows/bkit-build.md section 'Decision Pause'; loop text from bkit-debug.md Loop Question
ASSUMPTION — TASK 5: a condition line = a line in the Decision Pause section holding **If** or **Else**; index section = '#### Decision Pause' in .bkit/core/.bkit/workflows.md
WROTE — TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed`
WROTE — TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table`
WROTE — TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options`
WROTE — TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build resumes missing verification commits through full verification and fresh verdicts`
