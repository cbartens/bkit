Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1370-managed-run-history-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 2:** The planned test in `.bkit/core/engine/commands/workflow/decisions.test.ts` (`apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)`) fails because its fixture calls `checkout()` without seeding `bkit.workflows.build.plan.ask: false` in `package.json`, so attended `--point=build.plan` exits `2` under default `build.plan.ask: true` (remediation logged `BLOCKED — Gap 1` because locked planned tests require a takeover task rewrite). Fix this test fixture now with a takeover task?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: completeness requires passing Task 2's planned test rather than accepting a broken fixture
Default if unanswered: the run waits for you; taken as B when nobody can be asked
