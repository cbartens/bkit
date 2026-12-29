Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 9: counters derive next floor `supersededDecisionNumber(...) + 1` from .bkit/core/engine/commands/workflow/counters.ts:704
SOURCE — TASK 9: superseded rule (From verify, numeric Group, later DONE build-plan-verify of the group at or after the first decision-counts row, higher than Verify attempt) from .bkit/core/engine/commands/workflow/open-decision.ts:882
SOURCE — TASK 9: later-attempt refusal EXIT_LATER_ATTEMPT = 12 naming later files from .bkit/core/engine/commands/workflow/steps.ts:1978
SOURCE — TASK 9: derivedCounter next = count + 1 with no superseded floor from .bkit/core/engine/commands/workflow/steps.ts:1165
WROTE — TASK 9: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause`
SOURCE — TASK 10: sourceChangedSinceVerify diffs the row parentSha against the working tree and lists untracked non-ignored files from .bkit/core/engine/commands/workflow/open-decision.ts:668
SOURCE — TASK 10: verify row parentSha = HEAD before the step commit from .bkit/core/engine/commands/workflow/steps.ts:880
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha`
WROTE — TASK 10: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit`
SOURCE — TASK 11: decisions route reads `header.From ?? ""` and group only from a numeric Group from .bkit/core/engine/commands/workflow/decisions.ts:1208
SOURCE — TASK 11: all-Accept settled verify fixture `pauseText({ from: "verify", loop: "B", items: ACCEPT })` routes continue from .bkit/core/engine/commands/workflow/decisions.test.ts:3871
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write`
SOURCE — TASK 13: verify-row commit rule (row must be in a commit after parentSha; uncommitted and untracked never count) from .bkit/core/engine/commands/workflow/open-decision.ts:668
PASSES — TASK 13: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source`: sourceChangedSinceVerify already reads the commit-only rule (open-decision.ts:668), so the rewritten test passes
PASSES — TASK 13: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers`: sourceChangedSinceVerify already reads the commit-only rule (open-decision.ts:668), so the rewritten test passes
SOURCE — TASK 13: status resume recovery signal for a resolvable commit reads verify row from a commit after parentSha from .bkit/core/engine/commands/workflow/open-decision.ts:668
PASSES — TASK 13: `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers`: sourceChangedSinceVerify already reads the commit-only rule (open-decision.ts:668); recoverable() now commits the verify row, and the test passes
SOURCE — TASK 12: commit-only source rule and verify-row commit lookup from .bkit/core/engine/commands/workflow/open-decision.ts:668
PASSES — TASK 13: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false`: open-decision.ts:668 already applies the commit-only rule
PASSES — TASK 12: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed`: open-decision.ts:668 already applies the commit-only rule; setup now commits the verify row
PASSES — TASK 12: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions skip refuses continue when a decision header says no source change while git diff shows modified source`: open-decision.ts:668 already applies the commit-only rule; setup now commits the verify row
PASSES — TASK 12: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once`: open-decision.ts:668 already applies the commit-only rule; setup now commits the verify row
PASSES — TASK 12: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone`: open-decision.ts:668 already applies the commit-only rule; setup now commits the verify row
PASSES — TASK 12: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route overrides a header claiming no source change when git diff shows a source change since verify`: open-decision.ts:668 already applies the commit-only rule; setup now commits the verify row
PASSES — TASK 12: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses`: open-decision.ts:668 already applies the commit-only rule; setup now commits the verify row
PASSES — TASK 12: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red`: open-decision.ts:668 already applies the commit-only rule; setup now commits the verify row
