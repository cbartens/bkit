Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1052-helper-timers-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison runs each unchanged failed file once" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison retains original reports beside its own outcomes" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison keeps missing reports setup failures and unresolved paths unknown" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic assertion messages cannot establish a process timeout or machine-load cause" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` "diagnostic comparison preserves a verified lock wait without a test verdict" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a passing diagnostic leaves the original gate failed and its counts unchanged" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "configured helper fallback consumes exact wait accounting and preserves unverified expiry" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "build helpers complete required checks before finalizing and stop after verdict" | passed-accepted | passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing" | red | passed |

## Gaps

- Task 4 `not-green` — "configured helper fallback consumes exact wait accounting and preserves unverified expiry" failure: expected '10. **Subagent:** Invoke `@bkit-build…' to match /(?:Helper|helper)[^\n]*(?:identity|wh…/ — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `configured helper fallback consumes exact wait accounting and preserves unverified expiry` — not-green — Fixable: true

## Already landed

- Task 4 `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "build helpers complete required checks before finalizing and stop after verdict" — passed at the group's red, and the tests step accepted it: Current task and remediation prompts already place their required changed-files check before their final Verdict update and stop after the report. The test also rejects moving finalization before checks and adding a post-final check. This passing case remains an existing behavior guarantee.; no red is due

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > holistic gate scope > holistic remediate runs the Holistic gate command until it exits 0
AssertionError: expected '9. Run `bkit tests changed --fallback…' to match /Context names a group gate or a holis…/

- Expected:
/Context names a group gate or a holistic gate[^\n]*until it exits 0/

+ Received:
"9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until exit 0:
   - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who=\"{HELPER_WHO}\"` instead.
   - With no source change, return to the workflow for repeat gates.
   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
   - Treat each later stage failure as another gap.
   - Before fixing a failure, find every test and source sharing its assumption.
   - Fix them together.
   - **If** the gate exits 0 → append `DONE — Group gate: exit 0 ({log path})` for a group gate, or `DONE — Holistic gate: exit 0 ({log path})` for a holistic gate.
   - **If** it cannot reach exit 0 → append `BLOCKED — Group gate: {reason}` for a group gate, or `BLOCKED — Holistic gate: {reason}` for a holistic gate.
   - Never end on `PASS` from targeted test runs alone."

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:636:18
    634|     const body = prompt("bkit-build-plan-gaps-remediate");
    635|     const step = promptStep(body, "Context names a group gate");
    636|     expect(step).toMatch(/Context names a group gate or a holistic gat…
       |                  ^
    637|     expect(body).toContain("DONE — Holistic gate: exit 0 ({log path})"…
    638|     expect(body).toContain("BLOCKED — Holistic gate: {reason}");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 47 passed | 3 skipped (52)
   Start at  10:50:57
   Duration  131ms (tests 44%, import 20%, transform 17%, setup 17%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-P52SZZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
