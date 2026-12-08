Verdict: FAIL
Failures: 3
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-verify-3-1.md` (CONCERNS, 5 gaps) and `build-plan-gaps-remediate-3-1-log.md` (4 DONE, 1 BLOCKED; commit 2262471e2).
- Attempt-1 gaps judged now:
  - Task 10 six-role ranking, parent/milestone checks and closure judgment in `.bkit/core/docs/templates/bkit-audit-issues.md`: fixed in the source (ranking table after `Ranking Rules` Rule 1; Feature closure and guide parent/milestone/finding-parent checks in Pre-Flight item (1)). Matches the guide's `Rank and close issues` section.
  - Task 10 `.bkit/core/.bkit/prompts.md` index rows for `bkit-audit-issues` and `bkit-utility-update-tracker`: fixed in the source.
  - Task 11 `next:*` routing in the Linear and Jira walkthroughs (step 4 of each): fixed in the source, consistent with `Route and hand off work` (`next:build` default, `next:plan` only on a planning trigger, standing Area/Audit records take none).
  - Task 12 CHANGELOG `### Upgrade Notes`: fixed. References checked: `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`", advisory id `bkit-tasks-form-stale` in `.bkit/core/engine/checks/before/repo.ts`, and the `conflict` outcome in `.bkit/core/engine/install/project-docs.ts`.
  - Task 11 official-documentation recheck: still absent, now `Fixable: false`.
- New in this attempt: the remediation edited sources only, so the rendered mirrors and `.bkit/instructions.md` are out of sync (Task 10 and Task 12 gaps).

## Notes

- Task 13 is held, not a gap: decision `1079-gate1-human-confirmations-approved` (`docs/decisions.jsonl` line 863, owner-confirmed via `utility`/`manual`, not assumed) builds Tasks 1-12 locally and holds Task 13 for owner-led release.
- Tasks: none ticked. Task 10 (instructions sync missing), Task 11 (no official-documentation recheck record) and Task 12 (`bkit check` drift) each have an open gap. Without the gaps, the Task 10 and Task 12 DONE WHEN content and tests hold.
- Checks run by this verifier:
  - `.bkit/core/engine/audits/templates/templates-content.test.ts`: 134/134 passed (the four Task 10 and four Task 11 TEST FIRST tests included).
  - `.bkit/core/engine/commands/workflow/tracker.test.ts` plus `tracker.integration.test.ts`: 135/135 passed (adapter preservation; `tracker.ts` unchanged).
  - `.bkit/core/engine/commands/install/install.integration.test.ts`: 72/72 passed (the three Task 12 built-package tests included).
  - `.bkit/core/engine/tools/instructions.test.ts`: 115/115 passed. The test passes, but the `instructions.ts` dry check reports the four out-of-sync `bkit-audit-issues` lines (Task 10 gap).
  - `pnpm bkit:text:ceiling check`: exit 0, "ok — prompts 79598, workflows 56692" (exactly at the ceiling, as the caller expected).
  - `pnpm bkit check`: exit 1, DRIFT DETECTED on `docs/templates/bkit-audit-issues.md`, `.bkit/prompts.md`, `.bkit/trackers.md` and the `.bkit/version` pin (Task 12 gap). The host agent mirrors of `bkit-utility-update-tracker` are in sync.
- Test-first audit (`build-tests-green-3-2.md`): Enforced true, 0 gaps, 0 unproven, no Taken over or Updated tests section. Already landed: the three Task 12 tests (`built package installs the guide canonical map and three renamed form starters`, `built package upgrade preserves customised maps and form copies`, `built package reinstall preserves host tracker and guide choices`). The tests step accepted them because groups 1 and 2 already ship the guide, the `docs/areas.md` migration and the three forms, and `dist/cli.js` reads the same source templates.
- Task 11 recheck: searched `.bkit/core/.bkit/trackers.md`, `docs/decisions.jsonl`, `docs/knowledge.jsonl`, `CHANGELOG.md`, `docs/testing.md` and the 1079 plan logs for a recheck or released-differences record. Only plan text and earlier verify/remediate logs mention it. The existing `### Verified provider contracts` section covers comment-delivery budgets, not the walkthrough mappings or the 25 baseline links. Decision `1079-gate1-human-confirmations-approved` does not accept this gap. Closing it needs live web access to official GitHub, Linear and Jira documentation, or an owner decision that accepts the gap.
- The rendered `.bkit/prompts.md` also differs from the source below its consumer-owned override table (extra model-override rows and "Claude Code pins"); that is project-owned text and is not judged.
- No `docs/observability.md` duty applies: group 3 adds no runtime error paths.

## Identified Gaps Log

Gaps: 3
TASK 10: `.bkit/instructions.md` was not synced after the remediation edited `.bkit/core/docs/templates/bkit-audit-issues.md` (UPDATE field "synchronize changed role, phase and readiness clauses and local coverage"): `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports "no entry — add under #### bkit-audit-issues" for source lines 76 (six-role ranking lead-in), 169 (Feature closure judgment) and 170 (guide parent/milestone/finding-parent checks), and "local entry no longer in the file" for the old line-169 text; run `pnpm instructions:sync` after confirming the report — Fixable: true
TASK 11: no record that the provider mappings and all 25 baseline source links were rechecked against current official provider documentation, and no record of intentional released differences (UPDATE field; DONE WHEN "verified against official provider documentation"); `.bkit/core/.bkit/trackers.md`, `docs/decisions.jsonl`, `CHANGELOG.md` and `docs/testing.md` carry no such record, and the remediator logged it BLOCKED because no agent in this run has a web tool — Fixable: false
TASK 12: `pnpm bkit check` exits 1 with "check: 4 write(s) would occur — DRIFT DETECTED" (DONE WHEN "`bkit check` pass after source-to-mirror upgrade"): the remediation commit 2262471e2 edited sources but did not re-render, so `docs/templates/bkit-audit-issues.md` lacks the six-role ranking table and the guide parent/milestone/closure checks, `.bkit/trackers.md` lacks the `next:*` routing in walkthrough step 4 of both Linear and Jira, and `.bkit/prompts.md` keeps the old `bkit-audit-issues` and `bkit-utility-update-tracker` rows; run `pnpm tsx .bkit/core/engine/cli.ts upgrade` and re-run `pnpm bkit check` — Fixable: true
