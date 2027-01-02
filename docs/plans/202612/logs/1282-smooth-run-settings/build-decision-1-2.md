Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1282-smooth-run-settings-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 4:** May the build change how one new test sorts a list, so that the type check passes? The test already passes when it runs, and what it checks stays the same. Only its way of sorting is too new for the language version this repo type-checks against, so every gate that includes the type check stays red. The build may not edit a planned test without a decision. The test is `cursor cli.json pre-approves the configured tracker once and skips tracker none` in `.bkit/core/engine/install/cloud-env.test.ts`: lines 1941, 1942 and 1947 use `x.toSorted()` and would use `[...x].sort()`. The fix round was blocked because only the tests step may rewrite a planned test.
A) Accept — the item is recorded as accepted and the build moves on; the type check stays red and blocks the gates
B) Fix now — one more fix round runs before the build moves on: the tests step rewrites those three lines, with every assertion unchanged
Recommended: B) Fix now — step 1: the rules require a gate to pass by fixing its cause, and the three-line change keeps every assertion
Default if unanswered: the run waits for you; taken as B when nobody can be asked
