Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1171-use-each-host-plan.md
Group: 1
Verify attempt: 2

**Q1 — Task 3:** The code now does what the plan asks: Codex's rules file refuses `rm -rf` on every root folder spelling, `/*` included. One planned test still says the opposite: it checks that the rule does NOT contain `/*`, so it fails. Only the tests step may change a planned test. Should one more fix round run, in which the tests step deletes only that one assertion line (`expect(JSON.stringify(rmRoots[0])).not.toContain("/*")`, `.bkit/core/engine/install/shell-permissions.test.ts` line 379 in `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples`) and keeps the rest of the test, including the checks that the Codex row refuses `rm -rf /*`?
A) Fix now — one more fix round runs before the build moves on: the tests step deletes that one assertion line, changes nothing else in the test, and the test is recorded and run again.
B) Accept — the item is recorded as accepted and the build moves on, leaving a planned test that fails because it contradicts the plan.
Recommended: A) Fix now — the assertion contradicts the plan (Open Questions: Codex matches literal tokens, so its rules file keeps them), and a failing planned test would turn every later gate red.
Default if unanswered: the run waits for you; taken as A when nobody can be asked
