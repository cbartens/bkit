Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1334-owner-waits-idle-plan.md

**Q1 — Plan review:** May this build go ahead with the two tasks of the plan? The first task makes the time count end a wait for you at the first saved answer from you or from the manager, instead of counting the rest as idle time. The second task tells the manager to note the start of a wait before it asks you a question that holds up a worker. Check this first: the plan assumes that the manager writes that note itself with the existing `bkit status row` command, because no bkit command runs when the manager asks you in chat. Accept also approves the changes to the five protected files listed here.

Sensitive-file changes:

- `.claude/commands/manage.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."
- `.cursor/commands/manage.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."
- `.opencode/commands/manage.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."
- `.agents/skills/manage/SKILL.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."
- `.agents/plugins/bkit/skills/manage/SKILL.md`: step **Ask in rounds** gains one instruction: "Before asking the owner a question that holds a worker, write `bkit status row --file={STATUS} --workflow={WORKFLOW} --type=owner-pause --field=reason=decision`, unless that file already has an open `owner-pause`."

A) Accept — the plan is accepted, the five protected-file changes above are approved, and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-29):

> Q23 A
