Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1282-smooth-run-settings-plan.md

**Q1 — Task 18 [.bkit/core/engine/install/codex-config.ts:291]:** May `bkit uninstall --codex` remove the whole `bkit` profile, so that Codex still starts afterwards? Today uninstall keeps a project's own lines below `[permissions.bkit]`, for example its own cache folder. Nothing selects that profile any more, and Codex 0.179.0 then refuses to start in the project (checked with the real program). Q66 B had made the last round on this file final, and the plan promised that uninstall removes only bkit's own entries. Full question: https://github.com/cbartens/bkit/issues/1282#issuecomment-8219897365
A) Accept — it ships as a known limit, and `providers.md` says to delete by hand what is left under `[permissions.bkit]`
B) Fix now — uninstall also removes the project's own lines inside `[permissions.bkit]`, unless something in the file still selects or extends that profile
C) Stop — the run stops and hands over; the next run resumes here
Recommended: B) Fix now — step 3: the behaviour in the plan leaves a file that Codex refuses
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):

> Q71 B
