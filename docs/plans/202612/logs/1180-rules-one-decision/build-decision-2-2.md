Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1180-rules-one-decision-plan.md

**Q1 — Task 28 [`.bkit/core/engine/commands/workflow/ledgers.ts:1996`]:** An owner decision can still be silently replaced by an agent. The engine refuses an agent revision of an owner decision, but it checks only the worktree's own copy of the decisions ledger. If you record a decision on `dev` after a build or debug worktree was cut, an agent in that worktree can revise the same key, because its copy has no owner row yet. When the branch lands, the union merge keeps both rows, the agent row is newer, and it becomes the winning row; the build summary lists it as an ordinary agent decision. You decide whether to fix this and how. There are two ways to fix it: (a) the fold, the step that picks each key's winning row, never lets an agent row win over an owner row of the same key. Every route a row can arrive by (union, rebase, sync, land) ends at the fold, so one rule in one place covers them all and nothing stops a run. The fix keeps the skipped agent row visible: for example, `ledgers query` notes that an agent row was skipped behind an owner row, so the override is not silent. (b) A check after merging (`branches land` or `bkit check`) refuses a ledger where an agent row follows an owner row on one key. The land is then refused, and a person has to repair the ledger by hand. Should the build fix it now with (a)?
A) Accept — the gap is recorded as accepted and the build moves on; an owner decision can still be silently replaced by an agent row that lands later
B) Fix now — one more fix round builds the fix you name, (a) or (b), as Task 28, then the build moves on with no further challenge round
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can choose the shape of the fix; the run suggests B) Fix now with (a), because the fold covers every route a row can arrive by in one place and never stops a run
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-12):
> Q1: A — Accept the gap: it needs a decision of mine on dev to collide with a running build's agent revising the same key; never seen on a run, my row stays in the file, and the existing check covers the case the agent can see.
