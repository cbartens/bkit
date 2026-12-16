Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "readEscalateSetting returns ok with ask and maxEscalate when configured" | red | passed |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "readEscalateSetting fails loudly with no fallback default when missing or invalid" | red | passed |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "readEscalateSetting accepts maxEscalate 0 to disable episodes" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "seeds bkit.workflows.<workflow>.escalate for all five workflows while preserving existing values" | red | passed |
| 2 | `.bkit/core/engine/checks/before/repo.test.ts` "detectInvalidEscalateSettings flags invalid escalate ask or maxEscalate values" | red | passed |
| 2 | `.bkit/core/engine/checks/before/index.test.ts` "runPreflight emits bkit-escalate-settings-invalid when escalate setting is invalid" | red | passed |
| 3 | `.bkit/core/engine/ledgers/status.test.ts` "managerUnstickEpisodes groups multiple directed-fix commits by episode, ignores owner rows, and throws in strict mode on missing episode" | red | passed |
| 3 | `.bkit/core/engine/ledgers/status.test.ts` "managerUnstickEpisodes captures first effortBefore/modelBefore, last effortAfter/modelAfter, and string or array files across commits" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate exits 0 while distinct manager episodes remain under maxEscalate" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate exits 1 with route fail when ask is false or headless" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate exits 5 loudly when maxEscalate setting is missing from package.json" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail stops with handoff owner and question at cap when ask is true" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail enters Failure Path when manager declined or cap used up with ask false" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail exits 17 loudly in managed run when escalate setting is missing" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "recognizes escalate owner-pause reason across all five phase workflows" | red | passed |

## Gaps

None.
