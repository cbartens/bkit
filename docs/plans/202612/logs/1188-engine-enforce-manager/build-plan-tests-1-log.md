Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: ASK_POINTS and invalidAskSettings dotted-key convention from .bkit/core/engine/shared/settings.ts:88-98,332-348
WROTE — TASK 1: `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting returns ok with ask and maxEscalate when configured`
WROTE — TASK 1: `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting fails loudly with no fallback default when missing or invalid`
WROTE — TASK 1: `.bkit/core/engine/shared/settings.test.ts` `readEscalateSetting accepts maxEscalate 0 to disable episodes`
SOURCE — TASK 1: SEEDED_BKIT_DEFAULTS workflows structure from .bkit/core/engine/install/modules/core.ts:642-671 and runUninstall bkit deletion from .bkit/core/engine/commands/install/uninstall.ts:638-649,894
WROTE — TASK 1: `.bkit/core/engine/install/modules/core.integration.test.ts` `seeds bkit.workflows.<workflow>.escalate for all five workflows while preserving existing values`
SOURCE — TASK 2: detectInvalidAskSettings PreflightFinding shape from .bkit/core/engine/checks/before/repo.ts:239-255 and runPreflight wiring from .bkit/core/engine/checks/before/index.ts:153-154
WROTE — TASK 2: `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidEscalateSettings flags invalid escalate ask or maxEscalate values`
WROTE — TASK 2: `.bkit/core/engine/checks/before/index.test.ts` `runPreflight emits bkit-escalate-settings-invalid when escalate setting is invalid`
SOURCE — TASK 3: DIRECTED_ROW_TYPES directed-fix required fields from .bkit/core/engine/ledgers/status.ts:529-565
SOURCE — TASK 3: counters grant flags, ALLOWANCE_ROW, and BKIT_RUNTIME headless pattern from .bkit/core/engine/commands/workflow/counters.ts:267,640,845-875 and .bkit/core/engine/commands/workflow/counters.test.ts:638
WROTE — TASK 3: `.bkit/core/engine/ledgers/status.test.ts` `managerUnstickEpisodes groups multiple directed-fix commits by episode, ignores owner rows, and throws in strict mode on missing episode`
WROTE — TASK 3: `.bkit/core/engine/ledgers/status.test.ts` `managerUnstickEpisodes captures first effortBefore/modelBefore, last effortAfter/modelAfter, and string or array files across commits`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 0 while distinct manager episodes remain under maxEscalate`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 1 with route fail when ask is false or headless`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate exits 5 loudly when maxEscalate setting is missing from package.json`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1`
SOURCE — TASK 3: workflow-started limits freezing shape from .bkit/core/engine/commands/workflow/workflows.ts:2753-2778
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent`
SOURCE — TASK 4: guardManaged outbox active marker path from .bkit/core/hooks/guardrails-context.js:32-49 and failVerb flags/scrubFailureFiles from .bkit/core/engine/commands/workflow/workflows.ts:555-591
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail stops with handoff owner and question at cap when ask is true`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail enters Failure Path when manager declined or cap used up with ask false`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail exits 17 loudly in managed run when escalate setting is missing`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation`
SOURCE — TASK 5: Failure Path suite helpers and PHASES from .bkit/core/engine/audits/workflows/workflow-shape.test.ts:826-835 and REASONS/waits pattern from .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:19-67
WROTE — TASK 5: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17`
WROTE — TASK 5: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `recognizes escalate owner-pause reason across all five phase workflows`
