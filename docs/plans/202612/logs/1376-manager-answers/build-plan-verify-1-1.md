Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Result:** Tasks 1, 4 and 5 are satisfied. Tasks 2 and 3 pass their named tests, but each leaves one requirement of its own task fields unmet (see the log).
- **Checks run:** `decisions.test.ts`, `open-decision.test.ts`, `summary.test.ts`, `agent-text-ceiling.test.ts` and `cli-doc.test.ts` pass (5 files, 695 tests). `tsc --noEmit` exits 0. The two gaps were found by calling `whoMayAnswer` and `namesGuardFile` directly.
- **Not checked:** `pnpm bkit:graph:check` could not run, because `graphify` is not installed here. `summary.ts` now imports from `decisions.ts`, so the manager's decision on `docs/capabilities.md` (refresh it if that check fails) is still open. `dist/` was not rebuilt to compare it with the source.
- **Test-first audit:** `Enforced: true`, no gaps, no unproven tests.
- **Guard files:** no guard source, must-block fixture or guard test is changed.
- **Text ceiling:** `scripts/gate/bkit-text-ceiling.json` is unchanged in this group.
- **Sensitive files:** the owner's `PLAN_REVIEW` `Accept` in `build-decision-1-1.md` (`Q26 A`) lists the edited engine files and `scripts/gate/bkit-text-ceiling.mjs`.
- **Rewritten expectations, for the issue comment the owner asked for:** in `decisions.test.ts`, the no-words case of `apply --by=manager refuses a protected edit without the owner's words or the link` now expects exit 0 (its title still states the old rule), and `counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items` now expects no `--words` or `--evidence`. Three multi-question calls also moved from step 2 or 3 to step 5, because a step 1-3 call answers one question.
- **Unchanged old-rule tests:** `a Sensitive files item is the owner's for every option` and the owner-only `PLAN_REVIEW` tests use `.github/workflows/ci.yml`, so they still hold and needed no edit.
- **Accepted assumption:** `decisions record` checks only that one other option is ruled out, as the plan's `Open Questions & Assumptions` states.
- **Wording left over, no gap:** the `RAISE` text in `scripts/gate/bkit-text-ceiling.mjs`, which `check` and `lower` print, still says only the owner approves a raise. The `update` refusal names the 250-word cap, as Task 5 asks.

## Identified Gaps Log

TASK 2: `.bkit/core/engine/commands/workflow/open-decision.ts:1419` — the task keeps everything on the owner-always-decides list owner-only, but `OWNER_ONLY_PROTECTED_PATH` holds only CI workflows, environment and secrets files, so `whoMayAnswer` now returns `manager` for `Fix now` on release, deployment, infrastructure and repository-access files it can recognise by path (probed: `.github/release.yml`, `.npmrc`, `scripts/deploy.sh`, `infra/main.tf`, `vercel.json`, `.github/CODEOWNERS`, `.github/rulesets/main.json`); without `carriedOut` they went to the owner before this change; the listed plan review and `decisions record` use the same constant, and no test covers these paths — Fixable: true
TASK 3: `.bkit/core/engine/commands/workflow/decisions.ts` `GUARD_FILE` — the guard-file check misses a guard hook named by a glob or brace pattern (probed: `.bkit/core/hooks/guardrails-*.js`, the spelling the plan itself uses, and `guardrails-{cmd,tiers}.js` both return false from `namesGuardFile`), so a manager answer on such an item is recorded with no must-block comparison, and the summary, which uses the same check, does not give `FAIL` either — Fixable: true
