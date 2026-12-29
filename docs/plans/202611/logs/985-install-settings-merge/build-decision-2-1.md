Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202611/985-install-settings-merge-plan.md

**Q1 — Plan review:** Is the plan ready to build as written? Before any code is written, check the two assumptions the plan marks "check this first": (1) `bkit check` reaches `reconcileOpencodeJson` only through `runOpencodeModule` in dry-run mode with `ctx.advisories` (`check.ts:22`, `opencode.ts:574`); if wrong, the OpenCode advisory never reaches the `bkit check` checklist and Task 2 also needs a wiring change in `.bkit/core/engine/commands/install/install.ts`. (2) For a map entry, "the rendered template still ships it" means the template holds the same key with any value, as `pruneRetiredPermissionMap` checks today (`opencode.ts:481`); for an array entry it means the same member; if wrong, a retired `"ask"` key the template now generates with another value would be removed and re-added on every run, and `bkit check` would report drift forever. Saying yes builds the plan as written.
A) Accept — the build starts on the plan's one group of 5 tasks as written
B) Stop — the run stops and hands over; the next run resumes here
Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked
Default if unanswered: the run waits for you; taken as A when nobody can be asked

Owner (2026-12-19):
> Ran `bkit decisions apply --by=owner --file=docs/plans/202611/logs/985-install-settings-merge/build-decision-2-1.md --answer=Q1=A` in his own terminal after the manager asked "Accept the #985 plan as written by running the command above?" (relayed by the manager).
