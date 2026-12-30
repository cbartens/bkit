Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1376-manager-answers-plan.md

**Q1 — Plan review:** May the build start on this plan, which holds the issue's nine tasks in two groups? Check two points first. (1) Some existing tests state the rule that this issue replaces, so their assertions cannot stay as they are: the plan rewrites only those assertions, keeps every other one, and names each rewritten test in an issue comment. (2) Task 6 also rewords one more row of the authority table, `prompt:sensitive-file-fix-now`, because the table and the build prompts would disagree without it. `Accept` also approves these protected-file changes:

Sensitive-file changes:

- `.bkit/core/engine/commands/workflow/open-decision.ts`: the manager may answer a protected edit, and a plan review that lists one. CI workflows, secrets and environment files stay with the owner.
- `.bkit/core/engine/commands/workflow/decisions.ts`: the new flags and refusals, optional `--words` and `--evidence`, and the comparison of "must be blocked" cases.
- `.bkit/core/engine/commands/workflow/summary.ts`: the runner-up and the deciding step, and `FAIL` for a changed "must be blocked" case.
- `.bkit/core/engine/ledgers/status.ts`: the three row fields.
- `scripts/gate/bkit-text-ceiling.mjs`: the 250-word count per issue, and the refusal text.
- `scripts/gate/bkit-text-ceiling.json`: the `managerRaises` key, and higher word limits for this issue's own wording. The approver sees the exact counts first.
- `.bkit/core/.agents/rules.md`: `Owner-only questions`, `Other questions` and `Sensitive files`.
- `.bkit/instructions.md`, and the shared `Sensitive files` wording in the prompts that `pnpm instructions:sync` writes: the same wording change.
- `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-debug.md`: accept the manager's approval.
- `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` and `.bkit/core/prompts/bkit-build-plan-verify.md`: the same.
- `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` and `.bkit/core/.bkit/jsonl.md`: the authority table, the flags and the row fields.
- `docs/security.md`, `docs/testing.md` and `docs/decisions.jsonl`: the matching text and the decision row.
- The five `manage` prompts that Task 8 names, or `.bkit/core/workflows/bkit-manage.md` if #1073 has landed.
- Copies made from these files: `dist/`, the installed copies, the render snapshots and `.bkit/version`.

A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-29):

> Q26 A
