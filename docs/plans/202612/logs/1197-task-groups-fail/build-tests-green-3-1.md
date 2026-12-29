Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes" | red | passed |
| 12 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree refuses before counting while a prompt file is unmerged" | red | passed |
| 13 | `scripts/gate/bkit-gate-changed.test.mjs` "planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it" | red | passed |

## Gaps

None.
