Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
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

- Judged against `build-diff-1-1.md`, the group 1 brief, and the current plan's group 1 block. The plan adds three Task 2 UPDATEs that the brief does not carry: the owner-approved rewrites of `upgrade.integration.test.ts`, `settings-ask-rules.test.ts` and `opencode.integration.test.ts`, dated 2026-12-19. All three are in the diff, and each allows exactly the eight generated `--by=owner` rows and still refuses every other ask.
- Tests re-run here as one run of nine named files: guardrails-tiers, guardrails-tiers.integration, guardrails-parity.integration, shell-permissions, modules/index.integration, checks/before/files.integration, upgrade.integration, settings-ask-rules, opencode.integration. Result: 9 files, 647 tests passed. `ledger-integrity.test.ts` also passed (31 tests). All 11 planned `TEST FIRST` titles exist in the named files.
- Task 1: the `guardrails-tiers.js` diff touches only approved items: the row tier `allow`→`ask`, the `dyn` program word in the `tierRuleHits` `decisions-owner` case, the `classifyShell` owner-apply branches and their doc comment. `PROMPTING_HOSTS` is unchanged.
- Task 2: `.cursor/cli.json` is unchanged and holds 0 `decisions apply` rows. The mirrors hold 8 Claude ask rows, 8 OpenCode ask globs and 2 Codex `decision = "prompt"` rules. The `verifyShellPermissionParity()` == [] asserts pass. The stale "no ask rule" and "forbidden only" wording is gone from `shell-permissions.ts`, `providers.md` and `security.md`.
- Task 2, Q2 (whether Cursor has a project-level ask rule): the build log says the Cursor docs URLs it fetched returned pages for a different CLI (`grok`), so no project-level ask rule was confirmed and the plan default stands. This is external data. It is recorded here, not acted on.
- Task 3: the verification record in `.bkit/core/.bkit/providers.md` § Guardrails covers all five hosts. Codex is `not run`: the project is untrusted, and trusting it writes the owner's `~/.codex/config.toml`. OpenCode `ran silently` under `--auto`. Both keep the refusal, and no verified-host list was added to `guardrails-tiers.js`. This matches DONE WHEN, which records a host that could not be run as failed. The live host runs were not repeated here; this rests on the build log. The parity test that reads the record passes.
- Task 4: decision row `1234-owner-answer-asks-on-prompting-hosts` is in `docs/decisions.jsonl`. The caller appended it because the subagent writer was refused; the build log says so. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and reports no pending change.
- Task 5: `node dist/cli.js check` exits 0 with no drift finding. `dist/install/shell-permissions.js` carries the new code. `pnpm build` and the fresh scratch-consumer install were not repeated here (this role does not build or install); they rest on the build log. The `host-local-ask-codex-rules-bkit-rules` advisory in that output belongs to Group 2 Task 7.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, Gaps 0, Unproven 0. It has no Taken over, Unproven, Updated tests or Already landed section.
- Decision record `build-decision-1-1.md` (PLAN_REVIEW, owner accepted A with the "once verified" condition for Codex and OpenCode): the build follows it.
- Plan confirmation boxes `Acceptance Scenario confirmed`, `Breaking Changes confirmed` and `Open Questions & Assumptions confirmed` are still `[ ]`. Ticking them is owner-only, and no task's DONE WHEN depends on them.
- Out-of-scope proposal, not a gap: commit 6eb030814 also changes `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` (`components.md`→`areas.md` links), which `bkit upgrade` wrote as a side effect. It is another issue's log, so it should be dropped from this branch or left to that issue.

## Identified Gaps Log

None
