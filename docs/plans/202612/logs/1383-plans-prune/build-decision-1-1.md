Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1383-plans-prune-plan.md

**Q1 — Plan review:** May the build go ahead with this plan? It adds one command, `bkit plans prune`, that deletes the run files of finished issues and keeps the plan, design, step log, decision files and installed-skills file. Accepting also approves the protected edits listed here. Check two points first. Files that stay are recognised by name at any depth of a log folder, so decision files in archived run folders are kept. In this repository, 2 of 187 log folders (`697` and `1234-owner-answer-hosts`) hold no file that stays, so a prune removes them and `bkit fids find` stops listing those two features.
Sensitive-file changes:
- `.bkit/core/engine/checks/before/repo.ts`: `fidShipped` gets the word `export`.
- `.bkit/core/engine/commands/workflow/plans.ts`: the new `prune` verb. No existing verb changes.
- `dist/`, `.bkit/version` and the installed copies: rebuilt from the changed sources.
A) Accept — the plan and the protected edits above are approved and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; it stops when nobody can be asked

Owner (2026-12-29):

> Q17 A, Q18 A
