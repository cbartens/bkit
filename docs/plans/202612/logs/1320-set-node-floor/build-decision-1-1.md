Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1320-set-node-floor-plan.md

**Q1 — Plan review:** May the build start from this plan? It raises the lowest Node version bkit supports to 24.22.0, makes pnpm refuse to run this repo's scripts on an older version, and states the new number in the docs. Two assumptions to check first: no dependency's own `engines.node` excludes Node 24.22, because `pnpm install --frozen-lockfile` would fail once `engineStrict` is on; and each machine that runs this repo's pnpm scripts has, or switches to, Node 24.22.0 or newer, because pnpm refuses its gates and pushes after this lands (the owner's computer also has 24.16.0 installed). `Accept` also approves these changes to protected files:
Sensitive-file changes:
- `package.json`: `engines.node` becomes `>=24.22.0`
- `.nvmrc`: becomes `24.22.0`
- `pnpm-workspace.yaml`: add `engineStrict: true`
- `.bkit/shared/.claude/bkit-cloud.md`: the floor number in the comment on line 52 becomes 24.22.0; nothing else changes
- `.bkit/templates/.cursor/Dockerfile`: the floor number in the comment on line 19 becomes 24.22.0; nothing else changes
- `.cursor/Dockerfile`: the floor number in the comment on line 19 becomes 24.22.0; nothing else changes
A) Accept — the plan is approved, the six protected-file changes above are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-29):

> Q7 A, Q8 A

Relayed by the manager of run #1147 from the owner's chat of 29 December 2026, 13:38 UTC. Q8 A reads "Accept the plan with the three corrections, including the three comment edits" (https://github.com/cbartens/bkit/issues/1320#issuecomment-8187181569).
