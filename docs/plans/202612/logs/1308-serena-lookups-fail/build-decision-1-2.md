Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202612/1308-serena-lookups-fail-plan.md
Group: 1
Verify attempt: 1

**Q1 — Task 3:** bkit's own OpenCode and Codex setups still start Serena the old way, and no agent can change them, because the edit guard blocks every agent edit to those two host config files. Everything else in the group is done and checked. Only you can edit the two files, and one test that compares them with the new snippets fails until you do. The edit is ready as a patch: `git apply tmp/1308-host-serena.patch` in the worktree changes only the `serena` entry of `.opencode/opencode.json` and of `.codex/config.toml`. Apply it, then pick Fix now so one more round re-checks Task 3; or accept the gap and leave both files on the old setup for now.
A) Accept — the item is recorded as accepted and the build moves on; both files keep the old Serena setup and the live OpenCode test stays red at Step 12
B) Fix now — one more fix round runs before the build moves on; apply the patch first, because the fix round cannot edit these files either
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can change these two guarded host config files
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-21):
> B) Fix now
