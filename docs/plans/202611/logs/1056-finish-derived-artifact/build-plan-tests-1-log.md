Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: finish combines derived and authored paths before agent header parsing in .bkit/core/engine/commands/workflow/steps.ts:1340.
SOURCE — TASK 1: tracker links and body selection use CommentInput in .bkit/core/engine/commands/workflow/issues.ts:590.
SOURCE — TASK 2: the related writer consumes fetched title, body and human comments in .bkit/core/engine/commands/workflow/issues.ts:798.
SOURCE — TASK 2: the complete fence bytes come from .bkit/core/engine/commands/workflow/context.ts:109.
SOURCE — TASK 3: tracker rendering uses the shipped source through .bkit/core/engine/render/trackers.ts:138.
SOURCE — TASK 4: local test-run row values and capture generation come from .bkit/core/engine/commands/workflow/tests.ts:2595.
SOURCE — TASK 4: clamp evidence is produced by clampFile and appendRecord in .bkit/core/engine/commands/workflow/context.ts:454 and :617.
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `rejects an agent request supplied only derived context before report reads`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `keeps derived paths out of authored readers while recording and linking them`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `keeps derived text out of comment bodies and commit descriptions`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `rejects overlapping artifact roles after attempt expansion`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/steps.test.ts` `rejects filesystem aliases across authored and derived roles`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/issues.test.ts` `writes ordinary related issue content inside the shared untrusted fence`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `uses phase-owned related issue paths for every tracker`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `replaces each phase fallback with one complete fenced result`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` `announces related external evidence to every consuming agent`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/steps.test.ts` `finishes local runner evidence containing ordinary pending status text`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/steps.test.ts` `requires the recorded local test artifact when capture is derived`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `completes shipped local and selected CI evidence flows with classified captures`
