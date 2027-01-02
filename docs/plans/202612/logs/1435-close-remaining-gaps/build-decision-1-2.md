Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1435-close-remaining-gaps-plan.md

**Q1 — Task 6 C1-6 [.bkit/core/engine/commands/launch.ts:77]:** Should the launcher also refuse a secrets file that a branch left behind? This happens when someone checks out a bad branch and then runs `git reset main` to look at its changes. The branch's file stays on disk, Git no longer tracks it, and `git status` does not show it. The next launch loads it without a warning. Nothing on disk tells it apart from your own file, except that Git still remembers its exact content. Refusing on that sign has a cost: your own file is also refused if it was ever committed, even after you follow the launcher's advice to stop tracking it, until you change its content. The code is `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts`.
A) Accept — the item is recorded as accepted and the build moves on; a file left behind by `git reset` still loads
B) Fix now — one more fix round runs before the build moves on; the launcher then ignores an untracked file whose exact content Git already holds, and its warning says to check or delete it
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — two goals of the issue pull apart here (refuse every file that is not the user's own, and keep loading the user's own untracked file), and only you can say which one gives way
Default if unanswered: the run waits for you; the run stops when nobody can be asked
