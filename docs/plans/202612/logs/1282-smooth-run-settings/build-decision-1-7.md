Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1282-smooth-run-settings-plan.md

**Q1 — Task 19 C3-1 [.bkit/core/engine/install/codex-config.ts:254]:** May bkit's merge leave a project's Codex selection alone when the project writes all its permission profiles on one line (`permissions = { mine = { ... } }`)? bkit cannot add its own profile beside such a line. Today `bkit upgrade` still changes `default_permissions = ":workspace"` to `"bkit"`, so the file selects a profile that it does not define, and Codex 0.179.0 then refuses to start in the project (checked with the real program). It is one more rule in `codex-config.ts`, a file that the owner opened for named rounds only.
A) Accept — the item is recorded as accepted and the build moves on; Codex does not start in such a project after `bkit upgrade`
B) Fix now — one more fix round runs before the build moves on: while `permissions` is written on one line, the merge neither adds nor changes `default_permissions`
C) Stop — the run stops and hands over; the next run resumes here
Recommended: B) Fix now — step 3: today's behaviour writes a file that Codex refuses
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 20 C3-3 [.bkit/core/engine/install/codex-config.ts:47]:** May a project's own line `default_permissions = ":workspace"` stay when bkit installs or upgrades? With that line Codex has no network and cannot write to `.git`. Today bkit replaces it with its own profile, which opens both, and no message says so. The approved plan asks for this replacement (Edge Cases: every built-in name except `":read-only"` is replaced), but it also promises that a stricter value of the project stays, and `providers.md` says the same.
A) Accept — bkit keeps replacing the line, and the item is recorded as accepted; feature worktrees work in such a project straight away, and its network and `.git` are opened without a message
B) Fix now — one more fix round runs before the build moves on: the line stays, as `":read-only"` does today, and bkit's profile is added but applies only when the project selects it; until then, bkit's feature worktrees cannot be created from inside Codex there
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the approved plan asks for today's behaviour, so only the owner can change it
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-31):
> Q98 B
