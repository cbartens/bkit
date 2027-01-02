Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202701/1403-fresh-checkouts-fail-plan.md

**Q1 — Task 6 C1-1 [.bkit/core/engine/commands/workflow/worktrees.ts:2850]:** What should setup do when a project's setup script fails on the very code that the run was started to fix? Today a failing script ends setup with exit 5 in every workflow. The script usually compiles the branch's own code, so a debug run on a package that does not compile stops before it begins, and so does a build resumed on half-finished code. Each later run stops at the same place until a person repairs the branch. The approved plan says "A failing script fails the setup with its output" and does not mention debug or a resumed worktree. The finding is HIGH, and comes from reading the code, not from a run. `Fix now` needs a direction. Direction 1: for debug, and for a resumed build worktree, setup logs the script's last lines, names the failure and exits 0, and a new worktree for design, plan, build or ship still fails. Direction 2: the exit stays for every workflow, and `.bkit/core/.bkit/workflows.md` says that a person must repair such a branch. Direction 1 fits the goal `Runs finish unattended` better, and it narrows the approved success criterion.
A) Accept — the finding is recorded as accepted, setup stays as it is, and the build moves on
B) Fix now — one more fix round runs in the direction given with the answer
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the fix changes what the approved plan promises about a failing script
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — .bkit/core/engine/commands/workflow/worktrees.ts — Sensitive files:** Do you approve this protected-file change for the next fix round? Nothing of it is written yet. The change: Task 7 starts the setup script with the variables that `loadGateEnv` reads from the worktree's `.envrc`, as bkit's gates do, and when they cannot be loaded the script does not start and setup exits 6 with the reason. Task 8 checks, before design, plan or build leaves `dev`, whether another feature's live run works in that checkout, and then exits 13, names that feature and stays on `dev`, as `openSharedRecord` does today after the switch. Task 6 changes what the direction given with Q1 says, and nothing when Q1 is accepted. The help text of the exit codes follows. File: `.bkit/core/engine/commands/workflow/worktrees.ts`.
A) Accept — the item is recorded as accepted and the build moves on, without an approval of the change
B) Fix now — this change is approved as described, and the fix round makes it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q3 — dist/commands/workflow/worktrees.js — Sensitive files:** Do you approve this protected-file change for the next fix round? Nothing of it is written yet. The change: the compiled copy of the changes in `worktrees.ts`, written by `pnpm build`. File: `dist/commands/workflow/worktrees.js`.
A) Accept — the item is recorded as accepted and the build moves on, without an approval of the change
B) Fix now — this change is approved as described, and the fix round makes it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q4 — .bkit/core/.bkit/workflows.md — Sensitive files:** Do you approve this protected-file change for the next fix round? Nothing of it is written yet. The change: the paragraph on `bkit:worktree:setup` says that the script gets the `.envrc` variables and what the direction given with Q1 decides, and the text on leaving a clean `dev` says that another feature's live run there stops setup with exit 13. File: `.bkit/core/.bkit/workflows.md`.
A) Accept — the item is recorded as accepted and the build moves on, without an approval of the change
B) Fix now — this change is approved as described, and the fix round makes it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q5 — .bkit/workflows.md — Sensitive files:** Do you approve this protected-file change for the next fix round? Nothing of it is written yet. The change: the re-rendered installed copy of those sentences. File: `.bkit/workflows.md`.
A) Accept — the item is recorded as accepted and the build moves on, without an approval of the change
B) Fix now — this change is approved as described, and the fix round makes it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q6 — .bkit/version — Sensitive files:** Do you approve this protected-file change for the next fix round? Nothing of it is written yet. The change: the hash of the re-rendered `.bkit/workflows.md`. File: `.bkit/version`.
A) Accept — the item is recorded as accepted and the build moves on, without an approval of the change
B) Fix now — this change is approved as described, and the fix round makes it
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
