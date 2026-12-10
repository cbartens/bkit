Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1148-local-build-quality-plan.md

**Q1 — Task 5 [.bkit/core/engine/commands/workflow/tests-changed.ts:28]:** Should a full gate use only the current, in-progress run of the requested workflow? Open findings grew from one to two.
A) Accept — record the obsolete base selection as accepted.
B) Fix now — check the journal owner before passing its start commit.
Recommended: B) Fix now — a completed run can select the wrong comparison.
Default if unanswered: the run waits for you; taken as B when nobody can be asked

Owner (2026-12-10):
> 1135 and 1148 as per your recommendations

**Q2 — Task 6 [.bkit/core/engine/commands/workflow/tests-changed.ts:297]:** Should a named feature use only its own active run to choose the comparison base? Open findings grew from one to two.
A) Accept — record the foreign base selection as accepted.
B) Fix now — restrict base inference to the named feature and preserve changed-file selection.
Recommended: B) Fix now — a foreign run can hide or import findings.
Default if unanswered: the run waits for you; taken as B when nobody can be asked
