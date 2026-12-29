Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1300-manager-s-answer-plan.md
Group: 3
Verify attempt: 1

**Q1 — Task 5:** To judge a challenge `Accept`, `whoMayAnswer` looks up the finding's task in the plan. It finds that task with its own regex over the raw plan text (`.bkit/core/engine/commands/workflow/open-decision.ts`, lines 1231-1238) instead of the existing task-block reader `parsePlanBlocks`, which the plan's Task 5 and Reuse Inventory name. The regex can match a task marker inside a fenced example, which `parsePlanBlocks` skips. The fix round was blocked: switching readers needs the planned test fixtures `whoPlan` (`open-decision.test.ts`) and `writePlan` (`decisions.test.ts`) to wrap their tasks in a group, and only the tests step may change planned tests. Fix it now with a new task that updates those fixtures and adds a failing test first?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 3: the plan's Task 5 and Reuse Inventory name `parsePlanBlocks`, and `.agents/rules.md` § Basic Principles **Improve over duplicate** says to extend the existing reader instead of adding a parallel one
Default if unanswered: the run waits for you; taken as B when nobody can be asked
