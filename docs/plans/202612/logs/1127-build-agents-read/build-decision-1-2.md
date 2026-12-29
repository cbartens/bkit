Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1127-build-agents-read-plan.md
Group: 1
Verify attempt: 2

**Q2 — Task 1 — Support valid group mappings:** Handle unquoted paths and dotted folder names while keeping invalid paths out?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the group parser drops existing skills allowed by the plan
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 2 — Recognize historical and linked paths:** Recognize dotted names, folders without trailing slashes and linked Markdown reads, and retain those rows on resume?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: valid evidence can be lost on a resumed run
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 2 — Restore the command output:** Make the report file optional and return recommendations and explicit skip information when the registry is missing?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the command currently refuses a documented invocation
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q5 — Task 2 — Preserve recommendation evidence:** Include earlier build identifiers and current log filenames even when both apply?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: users need to know which evidence supports each recommendation
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q6 — Task 4 — Correct the lifecycle test:** Route the test through an authorized rewrite so it checks all twelve steps? The last repair was blocked because the test counts only nine steps and the code agent cannot edit a recorded test.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the test ignores the existing start, worktree and close commands
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q7 — Task 5 — Close the original bug after verification:** Close the original failure record once implementation and verification pass? The last repair was blocked by the failing ship test.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: closing before the checks pass would misstate the result
Default if unanswered: the run waits for you; taken as B when nobody can be asked

## Recorded outcome

Q1 asked whether to try another verification round or decide the six items. The recommendation was B (Decide) under step 3 because the recorded count rose from four to six. Two earlier fixes passed and four more cases surfaced.

The local workflow applied the recommendations with `by: headless`. Q1 selected B (Decide). Q2 through Q7 each selected B (Fix now), assigned respectively to Tasks 6, 7, 8, 9, 10 and 11. Task 10 takes over the original Task 4 lifecycle test. No extra allowance was granted.
