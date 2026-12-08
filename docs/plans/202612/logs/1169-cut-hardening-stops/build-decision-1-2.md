Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1169-cut-hardening-stops-plan.md

**Q1 — Task 19 [`.bkit/core/engine/commands/workflow/branches.ts:2586`]:** When a merge during ship stops on a conflict, bkit writes an empty marker file to say "this merge failed". If someone else has pushed a symbolic link at that marker's path, the write now follows the link when it points at another file inside the repository, and empties that file. The obvious target is the gitignored secrets file `.env` or `.bkit/.env`, which git cannot restore. Before this build the marker write refused every link at that path. Task 15 kept refusing links that lead outside the repository but, as the plan's Edge Cases table and Task 15 say, lets a link inside the repository be written through. The person who pushes the link is the same outside collaborator Task 15 guards against, and the plan keeps guards against outside parties, so the two parts of the approved plan disagree: should the marker write refuse any symbolic link at its path, even one that points inside the repository?
A) Accept — the item is recorded as accepted and the build moves on; the marker write keeps following a link that points inside the repository, and nothing else changes in this build
B) Fix now — one more fix round runs before the build moves on; the marker write refuses any symbolic link at its path and reports it as a failed marker write (`sentinelError`, no marker), the file the link points at keeps its contents on both the `--merge` and `--reconcile-feature` paths, exit codes stay the same, and writing the marker under a linked folder inside the repository still works
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — two parts of the plan you approved disagree (the Edge Cases row and Task 15 let an in-repository link be written through; the kept outside-party guards say a collaborator's planted link is in scope), and which one wins is your call
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-08):
> B) Fix now
