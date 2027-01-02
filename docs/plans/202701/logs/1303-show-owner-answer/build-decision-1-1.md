Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202701/1303-show-owner-answer-plan.md

**Q1 — Plan review:** Is this plan ready to build, and do you approve its protected-file changes? After this build, bkit shows the command that records an owner's answer in one form everywhere, and that form runs wherever it is pasted. The comment that bkit posts on an issue no longer holds the command; it says to run `bkit plans unreviewed`, which prints it on your own machine. The plan is the issue's four tasks with five tests. The live check in Codex is done and passed, so Codex gets the same form too. With one form, no code reads the small file in which a managed run notes its host, so the five `manage` prompts and `.bkit/core/.bkit/workflows.md` no longer mention that file. Check two points first. One: `bkit plans unreviewed` prints the bkit path of the main checkout, as the command under a pause already does, so the line still works after a worktree is removed. Two: Task 2 also rewords one comment in `.bkit/core/engine/ledgers/telemetry.ts`, as the issue asks. The issue's list of protected files does not name that file, and no behaviour changes there. `Accept` approves the protected-file changes listed here.

Sensitive-file changes:

- `.bkit/core/engine/commands/workflow/decisions.ts`: the wording of three messages, and the Codex command that it prints.
- `.bkit/core/engine/commands/workflow/plans.ts`: the command that it prints, and the line in the posted comment.
- `.claude/commands/manage.md`: **Owner answers** takes the standard form, and the bullet that writes the run's `host` file goes.
- `.cursor/commands/manage.md`: **Owner answers** takes the standard form, and the bullet that writes the run's `host` file goes.
- `.opencode/commands/manage.md`: **Owner answers** takes the standard form, and the bullet that writes the run's `host` file goes.
- `.agents/plugins/bkit/skills/manage/SKILL.md`: **Owner answers** takes the standard form, and the bullet that writes the run's `host` file goes.
- `.agents/skills/manage/SKILL.md`: **Owner answers** takes the standard form in place of `npx bkit decisions apply --by=owner`, and the bullet that writes the run's `host` file goes.
- `dist/commands/workflow/decisions.js`: rebuilt from `decisions.ts`.
- `dist/commands/workflow/plans.js`: rebuilt from `plans.ts`.
- `dist/ledgers/telemetry.js`: rebuilt from the comment change in `telemetry.ts`.
- `.bkit/jsonl.md`: re-rendered installed copy.
- `.bkit/providers.md`: re-rendered installed copy.
- `.bkit/workflows.md`: re-rendered installed copy.
- `.bkit/version`: the hashes of the re-rendered copies.

A) Accept — the plan is recorded as accepted, the protected-file changes are approved, and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
