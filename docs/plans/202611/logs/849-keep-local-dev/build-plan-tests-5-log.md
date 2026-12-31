Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 5: LocalDevSync states and the routine debug line from .bkit/core/engine/commands/workflow/local-dev.ts:119
SOURCE — TASK 5: skipped "no-run-commits" from .bkit/core/engine/commands/workflow/branches.ts:1345
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev replay emits localDev with the routine debug wording`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev plain push emits localDev equal`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > --mode=dev with nothing to push still emits localDev`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches.test.ts` `branches force-build > emits localDev null on a feature branch`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/branches.test.ts` `branches push > a feature-branch push emits localDev null and fetches no dev`
SOURCE — TASK 6: pending / blocked occupied / installed false lines from .bkit/core/engine/commands/workflow/local-dev.ts:109
SOURCE — TASK 6: ship close flow (pushToDev, closePr via close-pr-open, releaseLock) from .bkit/core/engine/commands/workflow/workflows.ts:3175
SOURCE — TASK 6: disk-prune-min stamp and environment from .bkit/core/engine/commands/workflow/branches-sync.test.ts:1396
SOURCE — TASK 6: frozen install through the gate runner from tests/fixtures/gates/pnpm.cjs:13
SOURCE — TASK 6: BKIT_RUNTIME override from .bkit/core/engine/commands/workflow/runtime.ts:110
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > fast-forwards local dev after ship DONE and ends finalReturn with the line`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > close PR (dev refused the push) > an unmerged close PR reports localDev pending and fetches nothing`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > a blocked local dev sync still exits 0`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > a failed frozen install after the fast-forward exits 0 and names the re-run`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `bkit workflows close --flush (ship) > starts the detached min disk clean-up after the close`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a build close re-observes local dev and adds its line to finalReturn`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a held local-only build close skips syncLocalDev and emits localDev null`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows close --final-return > a debug close re-observes local dev and adds its line to finalReturn`
SOURCE — TASK 7: handover's two landings, handBack and ship-failed PR route from .bkit/core/engine/commands/workflow/workflows.ts:1454
SOURCE — TASK 7: landFailedRecord result (sha, carried, via ship-failed closePr) from .bkit/core/engine/commands/workflow/workflows.ts:1296
SOURCE — TASK 7: linear tracker GraphQL fake (waitingTracker) from .bkit/core/engine/commands/workflow/workflows.test.ts:743
SOURCE — TASK 7: gh pr list / view / merge shapes from .bkit/core/engine/commands/workflow/workflows-close.test.ts:3735 and .bkit/core/engine/commands/workflow/prs.ts:599
SOURCE — TASK 7: failure-handover wording from .bkit/core/engine/commands/workflow/local-dev.ts:136
SOURCE — TASK 7: parked commits path bkit/shared-checkout-parked/{FID}.json from .bkit/core/engine/commands/workflow/workflows.test.ts:4809
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush from a feature worktree emits localDev with the plain wording`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush via merged ship-failed PR emits localDev fast-forwarded`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --flush via unmerged ship-failed PR emits localDev pending and fetches nothing`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/workflows.test.ts` `bkit workflows handover > abort-mode --push on a feature branch emits localDev null`
SOURCE — TASK 7: mirror lands through pushToDev; its JSON fields from .bkit/core/engine/commands/workflow/roadmap.ts:477
SOURCE — TASK 7: empty and non-empty re-trigger routes from .bkit/core/engine/commands/workflow/runs.ts:817 and .bkit/core/engine/commands/workflow/runs.ts:1150
SOURCE — TASK 7: fake gh replies (run-list, pr-list) from .bkit/core/engine/commands/workflow/runs.test.ts:2281
SOURCE — TASK 7: a landing with content needs bkit:gate:static-unit, seen from the gate's own refusal when the test ran
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/roadmap.test.ts` `bkit roadmap mirror > emits localDev after landing the row`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/runs.test.ts` `bkit runs dispatch on dev (a debug run in place) > empty re-trigger via landEmptyOwnCommits emits localDev`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/runs.test.ts` `bkit runs dispatch on dev (a debug run in place) > non-empty re-trigger via pushBranch emits localDev`
SOURCE — TASK 8: parser setup from .bkit/core/engine/audits/repo/json-parse-owner.test.ts:62
SOURCE — TASK 8: push sites from .bkit/core/engine/commands/land.ts:250, commands/workflow/branches.ts:993, runs.ts:799 and runs.ts:856, workflows.ts:3121, worktrees.ts:2076
SOURCE — TASK 8: verb output specs (VerbSpec.output) from .bkit/core/engine/commands/lib.ts:301 and COMMANDS from commands/registry.ts:39
WROTE — TASK 8: `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` `local dev reachability > every verb reachable from a push to dev declares localDev in its output spec`
PASSES — TASK 8: `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` `local dev reachability > the walk reaches the known dev pushes`: the four verbs already reach a push to dev in the current source (pushToDev from land and mirror, runPush from branches push, landEmptyOwnCommits from dispatch), and the walk itself lives in this test file
