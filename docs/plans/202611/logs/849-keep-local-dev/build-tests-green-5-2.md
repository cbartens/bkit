Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev replay emits localDev with the routine debug wording" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev plain push emits localDev equal" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev with nothing to push still emits localDev" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches force-build > emits localDev null on a feature branch" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > a feature-branch push emits localDev null and fetches no dev" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > fast-forwards local dev after ship DONE and ends finalReturn with the line" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > close PR (dev refused the push) > an unmerged close PR reports localDev pending and fetches nothing" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > a blocked local dev sync still exits 0" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > a failed frozen install after the fast-forward exits 0 and names the re-run" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > starts the detached min disk clean-up after the close" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a build close re-observes local dev and adds its line to finalReturn" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a held local-only build close skips syncLocalDev and emits localDev null" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a debug close re-observes local dev and adds its line to finalReturn" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush from a feature worktree emits localDev with the plain wording" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush via merged ship-failed PR emits localDev fast-forwarded" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush via unmerged ship-failed PR emits localDev pending and fetches nothing" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > abort-mode --push on a feature branch emits localDev null" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/roadmap.test.ts` "bkit roadmap mirror > emits localDev after landing the row" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/runs.test.ts` "bkit runs dispatch on dev (a debug run in place) > empty re-trigger via landEmptyOwnCommits emits localDev" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/runs.test.ts` "bkit runs dispatch on dev (a debug run in place) > non-empty re-trigger via pushBranch emits localDev" | red | passed |
| 8 | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` "local dev reachability > every verb reachable from a push to dev declares localDev in its output spec" | red | passed |
| 8 | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` "local dev reachability > the walk reaches the known dev pushes" | passed-accepted | passed |

## Gaps

None.

## Already landed

- Task 8 `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` "local dev reachability > the walk reaches the known dev pushes" — passed at the group's red, and the tests step accepted it: the four verbs already reach a push to dev in the current source (pushToDev from land and mirror, runPush from branches push, landEmptyOwnCommits from dispatch), and the walk itself lives in this test file; no red is due
