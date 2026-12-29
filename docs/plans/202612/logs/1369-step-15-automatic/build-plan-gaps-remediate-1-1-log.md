Verdict: FAIL
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SKILL — read: `.agents/skills/pnpm/SKILL.md`
BLOCKED — Gap 1: TASK 2 .bkit/core/engine/commands/workflow/tests.test.ts "captures scrubbed bounded failureMessage and failureDetail on tests red" — requires planned-test rewrite: locked TEST FIRST test fixture writes workflow-started without an unconsumed build-plan-tests step-done row for group 1, so requireOpenPlanTestsStep exits 2; add a DONE build-plan-tests step-done row for group 1 in the planned-test takeover
DONE — Gap 2: TASK 2 .bkit/core/engine/commands/workflow/tests.ts lockBaselines newestBlob and touchedTests block-null fallback — updated newestBlob on red-replayed rows in lockBaselines and restored if (block === null) in touchedTests; all 5 broken existing tests in tests.test.ts now pass (305/306 pass, only locked Gap 1 fails) (.bkit/core/engine/commands/workflow/tests.ts, dist/commands/workflow/tests.js)
DONE — Gap 3: TASK 3 .bkit/core/engine/commands/workflow/junit.test.ts "terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly" — updated PROCESS_GROUP_WATCHDOG to wait until process.kill(-child.pid, 0) confirms process group exit before returning 124 and moved unused testCommand() out of the timeoutMs branch; junit.test.ts 32/32 pass (.bkit/core/engine/commands/workflow/junit.ts, dist/commands/workflow/junit.js)
BLOCKED — Gap 4: TASK 5 .bkit/core/engine/commands/workflow/test-proof.integration.test.ts "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" — requires planned-test rewrite: locked TEST FIRST test calls bkit decisions pending --file=... and reads .pending instead of passing --fid and --month and checking .items/.count, and setupReplayRepo() leaves "history only" unedited with state "red" so restoring touchedTests block-null fallback rightly treats it as proven; update setupReplayRepo() and the decisions pending invocation in the planned-test takeover
