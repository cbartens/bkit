Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1435-close-remaining-gaps-plan.md

**Q1 — Task 9 C1-5 [.bkit/core/engine/commands/launch.ts:112]:** Should the launcher also refuse the file when one of the links on the way to it came with the repo? Today it checks the first name and the last file only. A bad branch in the main checkout can put its own link in the middle, and a start in a worktree then loads the file without a warning. The round found 4 such findings after 2 in the round before.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 2: accepting it would leave a known way to load a file that is not the user's own
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 10 C2-2 [.bkit/core/engine/commands/launch.ts:124]:** Should the launcher compare Git folders by what they are on disk, not by how their names are written? After a folder is renamed by letter case only, a worktree no longer recognises its main checkout and loads a file that the repo tracks. The round found 4 such findings after 2 in the round before.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 2: accepting it would leave a known way to load a file that is not the user's own
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 11 C2-7 [.bkit/core/engine/commands/launch.ts:112]:** Should the launcher follow links the same way the disk does? Today it can check one file and then read another, when a link goes up a folder from a second link. The round found 4 such findings after 2 in the round before.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 2: accepting it would leave a known way to load a file that is not the user's own
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q4 — Task 12 C2-8 [.bkit/core/engine/commands/launch.ts:116]:** Should the launcher refuse a file when the main checkout tracks a link to a file that Git ignores, such as one from an installed package? The main checkout refuses it today, and a worktree loads it. This has the same cause as Task 9. The round found 4 such findings after 2 in the round before.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 2: accepting it would leave a known way to load a file that is not the user's own
Default if unanswered: the run waits for you; taken as B when nobody can be asked
