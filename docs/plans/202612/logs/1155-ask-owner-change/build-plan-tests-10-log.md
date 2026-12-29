Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 29: `actionHash` (sha256 hex of the text) from .bkit/core/engine/ledgers/status.ts:1188
SOURCE — TASK 29: option or meta line pattern (applied at column 0) from .bkit/core/engine/commands/workflow/open-decision.ts:1498
SOURCE — TASK 29: `decision-answer` row fields (`q`, `answer`, `by`, `assumed`, `file`) from .bkit/core/engine/commands/workflow/decisions.ts:665 and .bkit/core/engine/commands/workflow/decisions.ts:809
SOURCE — TASK 29: `approvedSensitive`, `status`, `items[].answer` of `decisions answers` from .bkit/core/engine/commands/workflow/decisions.ts:2455
SOURCE — TASK 30: `plans unreviewed` listing by `hasOwnerPlanReview` from .bkit/core/engine/commands/workflow/plans.ts:627
SOURCE — TASK 30: `decisions pending` output (`count`, `items[].state`) from .bkit/core/engine/commands/workflow/decisions.ts:2850
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Accept does not approve a PLAN_REVIEW list written after it`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions apply stores the questionHash of a plan review for owner, manager and worker answers`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/decisions.test.ts` `line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an answer without a questionHash counts only for a plan review with no Sensitive-file changes label`
WROTE — TASK 29: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Sensitive-file changes label after the first option line is refused and never approved`
WROTE — TASK 30: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked`
WROTE — TASK 30: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list`
WROTE — TASK 30: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone`
WROTE — TASK 30: `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Stop on a plan review stands after the question is reworded and a headless worker answers it`
WROTE — TASK 30: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the newest plan review answer decides when the question returns to an earlier accepted list`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/decisions.test.ts` `owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd`
WROTE — TASK 31: `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary resolves Plan headers against the target worktree checkout rather than cwd`
WROTE — TASK 32: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list`
NOTE — TASK 31: also hashed the hand-written rows of the non-planned `shows and approves ...` cases, `... resolve Plan: ...` (both files); no assertion changed. The row in `whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW ...` was left without a hash (not listed).
NOTE — TASK 32: all three wordings are refused today, and each advised form (note in its own paragraph after a blank line) already returns null; `Choosing Accept approves them.` is still accepted. No wording needed a workaround.
RESULT — open-decision.test.ts 114 passed, 7 failed (the 7 new tests of TASKS 29, 30, 32); decisions.test.ts 316 passed, 6 failed; plans.test.ts 34 passed, 2 failed. Every TASK 31 takeover passes on today's code, as expected. Lint and prettier clean.
RESULT — with the `questionHash` row assertions removed in a temporary copy (since deleted), the apply-stores, line-endings and owner-Stop tests pass on today's code, so their other assertions hold.
