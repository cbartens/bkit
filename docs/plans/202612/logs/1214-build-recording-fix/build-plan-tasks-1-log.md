Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: decisions apply takes a lone --fix-task without --by — decisions.test.ts and cli-doc.test.ts pass (200 tests); cli.md synced, dist rebuilt, testing.md row updated (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 2: build Fix now step uses the lone form without --by — two commands in bkit-build.md, upgrade re-rendered copies, bkit-build.none.txt snapshot updated (.bkit/core/workflows/bkit-build.md)
BLOCKED — gate bkit:gate:changed: agent-text-ceiling.test.ts fails, workflows 56363 words vs ceiling 56337 (+26, all from the two-command Fix now step in bkit-build.md); only the owner raises it with pnpm bkit:text:ceiling update --reason
