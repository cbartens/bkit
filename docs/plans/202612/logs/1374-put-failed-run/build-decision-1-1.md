Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1374-put-failed-run-plan.md

**Q1 — Plan review:** May this build go ahead? After a run fails, the next run's input file will hold the failed run's handover word for word, so that run starts with what is already known. An out-of-date handover is left out. Check two things first. (1) The plan adds one rule that the issue does not spell out: when a workflow failed, was started again and was then stopped while still open, no handover is added, because the stop overwrote the file. (2) Five test snapshots that copy the changed sentence are regenerated (`.bkit/core/engine/render/__snapshots__/bkit-{design,plan,build,debug,ship}.none.txt`), and only that sentence may differ in them.

Sensitive-file changes:

- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md`: only the one sentence at the `workflows input` step that lists what the input file holds, which now also names the handover.
- The installed copies that `upgrade` renders of those five: `.claude/commands/`, `.cursor/commands/`, `.opencode/commands/` (`bkit-{design,plan,build,debug,ship}.md` in each), `.agents/skills/` and `.agents/plugins/bkit/skills/` (`bkit-{design,plan,build,debug,ship}/SKILL.md` in each): the same sentence.
- `scripts/gate/bkit-text-ceiling.json`: the `workflows` ceiling and its reason, only by the words those five sentences add. The record stands at 59159 now; the wording in TASK 1 adds 20.

The run's `Session Prompt` records the owner's "Q6 A" (29 December 2026) for the workflow sentences and their copies, and lets the manager approve a word raise that comes only from them. Approved list: https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472. Any other protected edit is reported with the file, the exact change and the reason, and is not made.

`Accept` approves these sensitive-file changes too.
A) Accept — the plan and the sensitive-file changes above are approved and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
