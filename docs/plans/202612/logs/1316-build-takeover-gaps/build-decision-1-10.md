Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1316-build-takeover-gaps-plan.md
Group: 2
Verify attempt: 9

**Q1 — Task 8, quoted heading with a comment:** The plan check refuses a good plan when a closed code block quotes a `Success Criteria` heading with a comment on the same line. No stored plan or input file holds this form, and the message names the line to change. May it stay as a known limit?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: A) Accept — step 6: the last three rounds each closed rare forms and turned up new ones
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q2 — Task 8, quoted line that looks like a new code block:** The plan check refuses a good plan when a closed code block quotes a `Success Criteria` heading and also holds a line that only looks like the opening of another block. No stored plan or input file holds this form. May it stay as a known limit?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: A) Accept — step 6: the last three rounds each closed rare forms and turned up new ones
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q3 — Task 8:** The rule also refuses a text with a bold line such as `- **Success criteria:**`. Five real issues have one, and their builds would stop at the plan step. Shall a line count as a missed heading only when it has a `#`?
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 6: it accepts five real issue texts, and every missed heading in 32 cases is still reported
Default if unanswered: the run waits for you; taken as B when nobody can be asked
