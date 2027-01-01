Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 5

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes design across go ask and stop with held values and start comment" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes plan across go ask and stop with parent design audits and workstreams" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes build across go ask and stop and exits 14 on open blockers" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" | vacuous | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" | vacuous | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes debug across go ask and stop for branch selection and start modes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits uniform held-value keys in text and json across all five workflows" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start prepares the worktree and opens the run for every phase workflow" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start releases the lock before the run opens and keeps it with its token after" | vacuous | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resumes the open run and prints the step to continue at" | vacuous | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start commits dirty core ledgers before the worktree and pushes nothing" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every phase workflow starts with bare repo info and one workflows start and keeps no replaced command in Steps 1 and 2" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 1 shared clauses in instructions.md cover all five phase workflows without five copies" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every phase workflow enters the worktree after workflows start and none-tracker rendering strips wired Step 1 blocks" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "workflows start formats every Step 1 ask question and Action needed prompt in the shared shape" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` "every wired phase workflow renders a non-empty workflows start --post call with explicit session-dir" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start drives an ask-then-go start opens the run and resumes it in a real git repo" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" | vacuous | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` "extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders" | red | passed |

## Gaps

None.

## Unproven

- Task 1 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 1 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 3 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start releases the lock before the run opens and keeps it with its token after" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 3 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resumes the open run and prints the step to continue at" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
