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

- **Attempt 1:** `build-plan-verify-1-1.md` gave `CONCERNS` with two gaps, on Tasks 2 and 3.
- **Remediation:** `build-plan-gaps-remediate-1-1-log.md` marks both as done. Every path that attempt 1 probed now gives the right result. The same two checks still miss other ordinary spellings, which are the two gaps below.

## Notes

- **Result:** Tasks 1, 4 and 5 are satisfied. Tasks 2 and 3 pass their named tests, but each leaves a narrower part of its attempt 1 gap open.
- **Checks run:** `decisions.test.ts`, `open-decision.test.ts`, `summary.test.ts`, `agent-text-ceiling.test.ts` and `cli-doc.test.ts` pass (5 files, 697 tests). `ask-point-authority.test.ts`, `sensitive-files.test.ts`, `workflows.test.ts` and `steps.test.ts` pass (4 files, 645 tests). `tsc --noEmit` exits 0, and `pnpm bkit:text:ceiling check` passes.
- **Not checked:** `pnpm bkit:graph:check` was not run. `summary.ts` imports from `decisions.ts`, so the manager's decision on `docs/capabilities.md` (refresh it if that check fails) is still open. `dist/` was read in the diff, but not rebuilt to compare it with the source.
- **Remediation log verdict:** it reads `FAIL` because of two failing tests in `husky-pre-push.integration.test.ts`, which the log puts down to this machine (#1399). They were not rerun here, and no task names them.
- **Test-first audit:** `Enforced: true`, no gaps, no unproven tests.
- **Guard files:** no guard source, must-block fixture or guard test is changed. `mustBlockProblem` returns no problem on this checkout.
- **Text ceiling:** `scripts/gate/bkit-text-ceiling.json` is unchanged in this group.
- **Sensitive files:** the owner's `PLAN_REVIEW` `Accept` in `build-decision-1-1.md` (`Q26 A`) lists the edited engine files and `scripts/gate/bkit-text-ceiling.mjs`.
- **Rewritten expectations, for the issue comment the owner asked for:** in `decisions.test.ts`, the no-words case of `apply --by=manager refuses a protected edit without the owner's words or the link` now expects exit 0 (its title still states the old rule), and `counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items` now expects no `--words` or `--evidence`. Three multi-question calls also moved from step 2 or 3 to step 5, because a step 1-3 call answers one question.
- **Accepted assumption:** `decisions record` checks only that one other option is ruled out, as the plan's `Open Questions & Assumptions` states.
- **Wording left over, no gap:** the `RAISE` text in `scripts/gate/bkit-text-ceiling.mjs`, which `check` and `lower` print, still says only the owner approves a raise. The `update` refusal names the 250-word cap, as Task 5 asks.

## Identified Gaps Log

TASK 2: `.bkit/core/engine/commands/workflow/open-decision.ts:1423` — `OWNER_ONLY_PROTECTED_PATH` now recognises release and deployment files by file name only, so a file in a release or deployment directory still goes to the manager, although the task keeps everything on the owner-always-decides list owner-only (probed with `whoMayAnswer` on `Fix now`: `scripts/release/publish.mjs`, `scripts/deploy/run.sh`, `deploy/prod.yaml` and `scripts/publish.sh` return `manager`, while `scripts/deploy.sh` returns `owner`); before this change they went to the owner without `carriedOut`; closed when files under a `release`, `deploy` or `deployment` directory and `scripts/publish*` files return `owner`, with a test, and `docs/deployments.md` and `release-workflow.test.ts` still do not match — Fixable: true
TASK 3: `.bkit/core/engine/commands/workflow/decisions.ts:452` `GUARD_FILE` — a glob over the installed guard hooks is recognised for Claude, Codex and Cursor but not for OpenCode and Antigravity (probed: `.claude/hooks/*.cjs` is true, `.opencode/plugin/*.js` and `.agents/plugins/bkit/hooks/*.cjs` are false from `namesGuardFile`), although the task counts every installed `bkit-guardrails` copy as a guard file, so a manager answer on such an item is recorded with no must-block comparison and the summary does not give `FAIL`; closed when both spellings match, with a test — Fixable: true
