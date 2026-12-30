Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1321-commit-lint-staged-plan.md

**Q1 — Plan review:** Do you accept the plan for checking staged files at commit time, including its two protected files? After it, a commit is refused when a staged engine file breaks a lint rule, or when a staged hook source is badly formatted.

Check this first: the lint rules that the repo has today apply only to test files (`*.test.ts`). An engine file that is not a test is still formatted and passed to the lint tool, but no rule is switched on for it, so no lint error in it can stop a commit. `pnpm lint` has the same limit today. The plan adds no lint rules.

Accepting also approves these changes to protected files:

Sensitive-file changes:
- `.lintstagedrc.json`: add the entry `.bkit/core/engine/**/*.ts`, which runs `prettier --write --ignore-unknown` and then `pnpm bkit:lint:file`; add the entry `.bkit/core/hooks/*.js`, which runs `prettier --check`; change the catch-all entry to `!(docs/{plans,audits}/**/*.md|.bkit/core/engine/**/*.ts|.bkit/core/hooks/*.js)`, with its command unchanged; keep the `docs/{plans,audits}/**/*.md` entry as it is
- `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: replace the empty `edits` list of `lintstagedrc.example.json` with `bkit-only` edits that record exactly those differences from the shipped template; no other entry or assertion changes

A) Accept — the plan and both protected-file changes are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):
> Q31 A
