Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202701/1399-force-push-patterns-plan.md

**Q1 — Plan review:** Is this plan ready to build, and do you approve its protected-file changes? Claude's settings will stop refusing ordinary pushes that only have a ` +` or ` -f` somewhere later in the same command. Four wide patterns give way to seven narrower ones, and an upgrade removes the four old ones from existing projects. The price, already accepted by the owner with "Q27 A": Claude's settings alone no longer refuse `git push origin feat/x +dev`, `git push upstream +dev` and `git push origin dev -f --tags`, while bkit's guard hook still does. The plan is one task with three new tests. Check first: (1) "Q27 A" names the two source files and `.claude/settings.json`; the plan also lists `.bkit/version` and two built files in `dist/`, which the build and upgrade commands rewrite from those same edits. (2) A command that ends in ` -f` after a push, such as `git push origin feat/x; ls -f`, stays refused, because the approved patterns keep that. `Accept` approves the protected-file changes listed here.

Sensitive-file changes:

- `.bkit/core/engine/install/shell-permissions.ts`, `claudePatternsForDenyRule`, Claude's rows only: `git push * +*` becomes `git push* origin +*`; `git -* push* +*` becomes `git -* push* origin +*`; `git push * -f*` becomes `git push * -f` and `git push* origin -f *`; `git -* push* -f*` becomes `git -* push -f*`, `git -* push* -f` and `git -* push* origin -f *`.
- `.bkit/core/engine/install/write.ts`, `RETIRED_SETTINGS_ENTRIES`: four rows added for `.claude/settings.json`, `permissions.deny`: `Bash(git push * +*)`, `Bash(git -* push* +*)`, `Bash(git push * -f*)` and `Bash(git -* push* -f*)`.
- `.claude/settings.json`, as `bkit upgrade` writes it: those four rows leave `permissions.deny`, and the seven `Bash(...)` rows of the first line enter it.
- `.bkit/version`, as `bkit upgrade` writes it: only the `canonicalHashes` entries of the files this change re-renders [check this first]
- `dist/install/shell-permissions.js` (generated copy): rebuilt by `pnpm build` from the first line, nothing else.
- `dist/install/write.js` (generated copy): rebuilt by `pnpm build` from the second line, nothing else.

No other protected copy holds these rows. `.bkit/shared/.claude/settings.json` has none. `.opencode/opencode.json` holds OpenCode's own keys, which stay. `tests/fixtures/shipped-text/da97be38/.claude/settings.json` is a stored copy of older shipped text and stays. `.bkit/instructions.md` lists the rows and is a catalog, not a protected file.

A) Accept — the plan is recorded as accepted, the protected-file changes listed here are approved, and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2027-01-01):

> Q123 A
