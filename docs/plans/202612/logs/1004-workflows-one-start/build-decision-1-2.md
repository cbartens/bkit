Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1004-workflows-one-start-plan.md
Group: 1
Verify attempt: 4

**Q2 — Task 5 — two start messages are missing from the logging guide:** Should the logging guide name the two messages of the new start command that it leaves out today? One is the notice that no issue tracker is connected. The other is the reason printed when the start fails while it prepares the run. The plan asks for both in `docs/observability.md`, in the paragraph on `bkit workflows start`. It is a text change only.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: the plan asks for this text, and in-scope work is finished, not left out
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q3 — Task 5 — the workflow guide is wrong in two places:** Should the workflow guide be corrected where it no longer matches the new start command? It gives the wrong exit code (7, where the command now uses 3) for a design or plan branch that carries unpublished `dev` work. It also leaves out the debug workflow's pull request lookup from the list of steps an agent does through the GitHub tools. The text is in `.bkit/core/.bkit/workflows.md`, and its installed copy `.bkit/workflows.md` is rebuilt from it. It is a text change only.
A) Accept — the item is recorded as accepted and the build moves on
B) Fix now — one more fix round runs before the build moves on
Recommended: B) Fix now — step 1: docs must match the code they describe in the same change
Default if unanswered: the run waits for you; taken as B when nobody can be asked
