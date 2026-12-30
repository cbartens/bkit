Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1367-worktree-setup-fails-plan.md

**Q1 — Task 7 C3-1 [.bkit/core/engine/commands/workflow/worktrees.ts:1813]:** May setup leave one rare case as it is, where the second install changes links in the main checkout? The case: somebody has linked the installed packages of one workspace package in the worktree (`packages/app/node_modules`) to the same folder in the main checkout. Setup then finishes, but pnpm points the links in the main checkout's folder at the worktree. When the worktree is removed, those links lead nowhere, and that package in the main checkout stays broken until someone installs there again. No file is deleted. The table you decided Q10 on said "Outside files kept, install succeeds" for this case and did not mention the changed links. I checked it with the real pnpm 10.34.9 in a throwaway folder on 30 December 2026: it happens as described. An ordinary `pnpm install` in such a worktree does the same, without this feature, so a fix here covers only the second install and not the first. The reviewers found nothing in bkit that makes such a link, so somebody has to make it by hand. In-goal findings per round went 2->1.
A) Accept — the item is recorded as accepted and the build moves on; the plan's table of edge cases then names this limit
B) Fix now — one more fix round runs before the build moves on; setup then does not repeat the install when a workspace package's `node_modules` is a link that leads outside the worktree, and it stops with exit 5 and a line that names the link
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can accept a limit that Q10 did not show you, or bring back a check of package folders that Q10 A dropped
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-29):
> Q25 A
