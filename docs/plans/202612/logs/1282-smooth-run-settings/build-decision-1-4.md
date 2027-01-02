Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1282-smooth-run-settings-plan.md
Group: 4
Verify attempt: 1

**Q1 — Task 12:** May one more small change go into the Codex config merge, although the last round was meant to be the final one? When a consumer closes a folder in TOML's inline form, bkit still gives Codex write access to its own folder below it. Uninstall has a second problem: when a consumer tightens a setting after bkit's install, uninstall leaves bkit's looser entries behind. Both would be fixed by making the code simpler: the merge treats every value other than `"write"` on the nearest folder key as closed, and the strip removes every entry that holds bkit's value, with no exception for covered ones. The strip change reverses part of what Tasks 10 to 12 promise: a consumer's own line that equals bkit's is removed too, which only makes the config stricter. The code is `isCovered` and `stripCodexConfigToml` in `.bkit/core/engine/install/codex-config.ts`.
A) Accept — the item is recorded as accepted and the build moves on; both weaknesses ship and stay open in `docs/failures.jsonl`
B) Fix now — one more fix round runs before the build moves on: it makes the two simplifications above, tests first, and rewrites the strip expectations of three planned tests
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the manager limited this file to one round and decides whether the merge gets simpler
Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q2 — Task 9 — .bkit/core/engine/checks/after/host-permissions.ts — Sensitive files:** May `bkit check` keep its new warning that a project Codex config still sets `sandbox_mode`, which turns the `bkit` profile off? The code is written, only reads the file and loosens nothing. The owner's recorded approvals for this file name other changes, not this one, so it needs its own approval. The function is `projectSandboxFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`.
A) Accept — the item is recorded as accepted and the build moves on, with the approval given by that answer
B) Fix now — the change to that file is approved as built, and the build moves on after a new check of the group
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):

> Q65 A
> Q66 B
