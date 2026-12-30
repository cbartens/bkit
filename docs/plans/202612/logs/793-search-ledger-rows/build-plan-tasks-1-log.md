Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/node/rules/typescript.md`
SKILL — read: `.agents/skills/node/rules/error-handling.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 1: Add a word search to the shared ledger read — queryLedger takes terms; 333 tests in telemetry.test.ts pass (.bkit/core/engine/ledgers/telemetry.ts)
DONE — TASK 2: Give `bkit ledgers query` the search words — --terms and notice; 173 tests in ledgers.test.ts pass (.bkit/core/engine/commands/workflow/ledgers.ts)
DONE — TASK 3: Move `bkit context ledger-scan` to the shared search — --status, --plan and named; context.test.ts 149 and ship-verdict pending-items test pass (.bkit/core/engine/commands/workflow/context.ts)
DONE — TASK 4: Write the four related files in Step 4 of `/bkit-plan` — four searches, Step 5 saves nothing, workflows ceiling 59159 to 59128; audit tests pass except 2 direnv and 2 machine-lock tests known to fail on this machine (.bkit/core/workflows/bkit-plan.md)
DONE — TASK 5: Bring the docs and the generated copies in line, and try the packed package — docs, instructions store, snapshot and installed copies updated; second bkit:generate left no change; install, upgrade, check and ledgers query --terms passed from the packed tarball; comparison in the next real /bkit-plan run not run, it belongs to the manager (.bkit/core/.bkit/workflows.md)
