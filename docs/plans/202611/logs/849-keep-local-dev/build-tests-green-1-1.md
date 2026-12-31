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
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > equal: local dev matches origin/dev, nothing moves" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > behind with the main checkout on another branch moves only the dev ref" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > behind with the main checkout on dev fast-forwards and runs the frozen install" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > ahead: reports the count and a manual step, keeps local commits" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > divergent: reports both counts and never moves" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a failed fetch reports unavailable: fetch-failed" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an open close PR reports pending and fetches nothing" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > not-applicable for a runtime that cannot push dev and for a clone without local dev" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > targets the fetched origin/dev tip, not the landed SHA, and says the work landed" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > dev checked out in another worktree reports blocked: occupied" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an untracked file at a path the update adds reports blocked: edited-files" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to an unrelated file still fast-forwards and keeps the edit" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a staged change to an unrelated file still fast-forwards and keeps the index" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > a failed frozen install keeps fast-forwarded and names the re-run" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an exception inside the sync reports unavailable: internal and does not throw" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the routine debug-on-dev wording counts the run's replayed commits" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the routine failure-handover wording for edited-files" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > two concurrent syncs in one clone end level and never move dev backwards" | red-not-loaded | passed |

## Gaps

None.
