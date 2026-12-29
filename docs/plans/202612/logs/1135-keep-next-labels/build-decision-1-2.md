Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1135-keep-next-labels-plan.md

**Q1 — Task 9 [`.bkit/core/engine/commands/workflow/workflows.ts:594`]:** When a run fails before it takes its lock or starts its phase (for example an open blocker in build Step 1, an ambiguous feature id, or a `/bkit-auto` start failure), should the issue keep the `next:*` label it was waiting under? Today the failure removes it, so an issue labelled `bkit:plan` and `next:build` ends as `bkit:plan` and `bkit:failed` and drops out of every queue. The plan's rule 3, its Success Criteria and one of its tests require removing it; the plan's goal and the engine's own rule that a run without the lock changes nothing argue for keeping it. The same answer covers the tracker-update utility's `bkit:failed` branch.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — keeping or removing the label changes the plan's own lifecycle rule, so only the owner can choose
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 10 [`.bkit/core/engine/commands/workflow/workflows.ts:648`]:** When the engine cannot read an issue's labels, which fallback should the Failure Paths and the ship close use? Today they rebuild the whole label set from the copy read at Step 1, and the tracker tools replace every label, so a label a person changed during the run is undone; a removed `bkit:auto` (the switch that stops CI starting agents) comes back. Option (a): print no label set and skip the fallback label write, so `bkit:failed` or `bkit:merged` does not land when the read fails. Option (b): print no label set plus the labels to add and remove, and change the shared workflow-labels wording so the fallback re-reads labels through the tracker tool and applies only those changes.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the fallback contract is an owner choice between (a) and (b), and either changes shared workflow wording
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-10):
> q1 - b
> q2 - if labels cannot be read just continue and apply new labels as per rules, i.e. existing label read is best effort, if not possible move on and just apply new labels as per rules even if that means some label conflicts potentially ok?
> Yes, record both
