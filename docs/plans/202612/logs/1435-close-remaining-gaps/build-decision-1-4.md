Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1435-close-remaining-gaps-plan.md

**Q1 — Task 19 C3-1 [.bkit/core/engine/commands/launch.ts:87]:** Should the launcher also refuse the file when Git has no list of tracked files for a checkout that has a commit? A clone that stops half way leaves this state. Git then answers "nothing is tracked", and the launcher takes the repo's file for the user's own. The last round found 2 such findings after 2 in the round before.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 2: accepting it would leave a known way to load a file that is not the user's own
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 20 C3-9 [.bkit/core/engine/commands/launch.ts:159]:** Should the launcher refuse the file when the list of a repo above the start folder is too long to read? Today it skips that repo without a word, and a branch can make its own list that long. The last round found 2 such findings after 2 in the round before.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 2: accepting it would leave a known way to load a file that is not the user's own
Default if unanswered: the run waits for you; taken as B when nobody can be asked
