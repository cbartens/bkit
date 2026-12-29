Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1208-record-each-workflow-plan.md
Group: 3
Verify attempt: 2

**Q1 — Task 10:** Task 10's code prints the hosts, models and effort table correctly. Its planned test still fails, because the test is wrong: it reads the first line that starts `| build |`, and that line belongs to the row-count table printed earlier in the report, not to the hosts table. The fix step may not rewrite a planned test, so it logged this as blocked ("a correct fix needs a planned-test rewrite (locate the row after the "### Hosts and models per run" heading), which only the tests step may make"). The planned test is `renderStatsMarkdown shows host, model and effort per run` in `.bkit/core/engine/commands/stats.test.ts`. Send it back to the tests step for a rewrite that reads the hosts table row, then check the code against it?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: accepting leaves a planned test failing, which is not correct; the code is right and only the test's row lookup is wrong, so a rewritten test proves task 10
Default if unanswered: the run waits for you; taken as B when nobody can be asked
