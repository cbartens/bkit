Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1308-serena-lookups-fail-plan.md

**Q1 — Task 6 C1-6 [`.bkit/core/.bkit/templates.md:624`]:** Serena runs a shell command that a project's settings file names, every time it opens a folder you told it to trust, and no edit guard, shell check or permission prompt sees that command. The setup docs now tell you to trust every workflow worktree, and every workflow agent now opens its worktree, so a feature branch's own settings file (`.serena/project.yml`, keys `activation_command` and `ls_path`) would run before anyone reviews the branch. The security reviewer rated this HIGH. Fix now needs your direction, one of: (a) drop the worktree trust step, so worktree lookups run on Serena's built-in defaults and its exact TypeScript version setting is ignored there, and say beside the trust step what trusting a folder allows; (b) keep the trust step and add a check that refuses those two keys in a settings file; (c) put `.serena/project.yml` under the edit guard so agents cannot change it.
A) Accept — the item is recorded as accepted and the build moves on; trusted worktrees can run a command their branch names
B) Fix now — one more fix round runs before the build moves on, built to the option you name (a, b or c)
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the fix changes the approved setup steps, and only you can trade worktree lookup accuracy against a guard
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 7 C1-1 [`.bkit/instructions.md:7154`]:** Opening a worktree whose branch is older than this change can trap the chat there. That branch's own settings file still switches Serena's project-switch tool off, so once a workflow agent switches in, nothing can switch the chat back out, and later lookups for the main checkout answer from that old branch. It only hits branches cut before this change lands that have not merged `dev` since; 10 of the 11 worktrees on this machine are like that today. Fix now needs your direction, one of: (a) an engine check that skips the switch when the target branch switches the tool off, and says why; (b) a documented step to merge `dev` into such a branch first; or tell me another.
A) Accept — the item is recorded as accepted and the build moves on; a chat that opens an older worktree stays on it until the chat ends
B) Fix now — one more fix round runs before the build moves on, built to the option you name
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — each fix changes the shared workflow sentence or the plan's success criterion that every workflow agent can switch
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — Task 9 C1-3 [`.bkit/templates/scripts/serena/bkit-serena.context.yml:48`]:** Nobody has measured whether Cursor, OpenCode and Antigravity start one Serena per chat, as Claude does, or one per window. If they share one per window, two workflow runs in that window move each other's lookups onto the wrong branch without any sign. Fix now means measuring each host and then either telling users in the setup docs to run one workflow per window on the hosts that share it, or keeping the switch to hosts that start one Serena per chat.
A) Accept — the item is recorded as accepted and the build moves on; parallel runs in one window on those hosts may answer lookups from each other's branch
B) Fix now — one more fix round runs before the build moves on: measure the three hosts, then document or limit as you direct
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — limiting the switch by host departs from the host-neutral wording you approved, and the measurement needs each host running
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-21):
> 1B-a, 2B-a, 3B-b. Measure each host first. Where switching is unavailable or isolation is unverified, use text search in the correct worktree and verify that fallback on each affected host.
