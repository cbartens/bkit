Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1358-record-owner-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "the owner answer gets no ask and no refusal on any host, mode or spelling" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "a guarded command chained with an owner answer keeps its own verdict" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "every host hook runs the owner answer without a prompt" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "no generated permission file holds an owner-answer row" | red | not passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "writes no owner-answer policy and keeps consumer policies" | red | passed |
| 2 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "a missing Grok owner-answer row raises no advisory" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build and ship show the owner's words beside each recorded answer" | red | passed |

## Gaps

- Task 2 `not-green` — "no generated permission file holds an owner-answer row" failure: expected '# <!-- bkit:managed v6.3.0 — do not e…' not to match /decisions|owner/ — Fixable: true — log: TASK 2: `.bkit/core/engine/install/shell-permissions.test.ts` `no generated permission file holds an owner-answer row` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/install/shell-permissions.test.ts`

```
    justification = \"NEVER run rm -rf against /, ~, or $HOME. Narrow the path to the target directory.\",
    match = [\"rm -rf /\"],
    not_match = [\"rm -rf /tmp/x\"],
)

prefix_rule(
    pattern = [\"chmod\", \"-R\", \"777\", \"/\"],
    decision = \"forbidden\",
    justification = \"NEVER make the filesystem root world-writable.\",
    match = [\"chmod -R 777 /\"],
    not_match = [\"chmod -R 777 /tmp/x\"],
)

prefix_rule(
    pattern = [\"git\", \"stash\", [\"drop\", \"clear\"]],
    decision = \"forbidden\",
    justification = \"NEVER run git stash drop. Work it removes is not recoverable.\",
    match = [\"git stash drop\"],
    not_match = [\"git status\"],
)
"

 ❯ .bkit/core/engine/install/shell-permissions.test.ts:821:26
    819|   const codexRules = perms.buildCodexRules();
    820|   expect(codexRules).not.toMatch(/decision\s*=\s*"prompt"/);
    821|   expect(codexRules).not.toMatch(/decisions|owner/);
       |                          ^
    822|
    823|   const cursorDeny = perms.buildCursorShellDeny();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  13:07:28
   Duration  6.19s (tests 96%, setup 3%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ebaH8I/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
