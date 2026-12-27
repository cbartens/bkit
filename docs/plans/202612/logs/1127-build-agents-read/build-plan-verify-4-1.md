Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 12, 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-brief-4-2.md` (latest brief; adds the taken-over Task 3 test to TASK 13) and `build-diff-4-1.md`. The brief's `Deviations` name Tasks 7 and 9 only, which are outside this group.
- TASK 12: `priorBuildInstalls` (`skills.ts:58`) now accepts spaces in the `{owner/repo}@{skill}` span; the test also covers indented, no-slash, prose and slug bullets. Satisfied.
- TASK 13: the `build-skill-reads` / `build-skill-read-log` clauses and the three writer prompts' first read bullet and log bullet changed in source and all five host renders. The Holistic sub-bullet in `bkit-build-plan-gaps-remediate` still tells the agent to skip paths logged in earlier remediation rounds, so DONE WHEN is not met (one gap). `build-summary.md` still dedupes reads per group (`summary.ts`, `read: Set`). The plan's Edge Cases row (plan line 80) already describes the re-read, so the tasks log's note that it was not edited is stale.
- TASK 14: shared `SKILL_GROUP_LINE` (`context.ts`) is used by `parseGroupSkills` and `buildSummary`; `context brief` warns via `ctx.log` (stderr, `[bkit-context]` prefix per `docs/observability.md`) when `build-install-skills.md` exists and no group line parses. A valid `- Group N: None.` line still counts as parsed, because `groups.set` runs for every matched line. Satisfied.
- TASK 15: prune's fallback row is `not evaluated` with reason `no recommendation was recorded; run skills recommend before prune`; rows from recommend are kept. Satisfied.
- TASK 16: `reportRows` trims padding and skips the `<!-- prettier-ignore -->` line; `writeReport` puts that line directly above the table. Satisfied.
- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, 0 gaps, 0 unproven. Taken over: Task 13 rewrote Task 3's `bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:`, flipping `not yet logged|already logged` to a negative match and adding `each|every invocation` and `even when ... logged`. That matches TASK 13's DONE WHEN and the Derived Test Matrix row at plan line 105.
- Every Derived Test Matrix row for Tasks 12-16 has its test in that task's `TEST FIRST`. No Documentation Updates row belongs to group 4.
- Test runs (this verify): `skills.test.ts`, `context.test.ts`, `workflow-shape.test.ts`: 3 files, 577 tests passed. `hosts.test.ts`, `summary.test.ts`, `instructions.test.ts`: 3 files, 435 tests passed.
- Word ceiling: `scripts/gate/bkit-text-ceiling.json` is unchanged in this group's diff. `pnpm bkit:text:ceiling check` reports `prompts: 86149 words is above the ceiling of 86107, over the ceiling by 42 words` (+14 each in the three writer prompts). `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` fails 1 of 65 (`bkit's own workflow, prompt and rules text sits exactly at the committed ceilings`). No group 4 `DONE WHEN` or `TEST FIRST` names either check, so per the group-gate rule this is not logged as a gap; the group gate `bkit:gate:static-unit` routes it. Only the owner can raise the ceiling (`pnpm bkit:text:ceiling update --reason`). Decision `build-decision-1-3.md` (Q1 Fix now) covered Task 11's raise only, not this one. The remediation for the TASK 13 gap will change the count again.
- Decision records read: `build-decision-1-1.md` through `build-decision-1-4.md` (all `by: owner` or `worker`, none `assumed: true`). `build-decision-1-4.md` (Q140 B) settles the TASK 13 gap.

## Identified Gaps Log

TASK 13: `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:88` and all five renders (`.claude/agents/bkit-build-plan-gaps-remediate.md:90`, `.cursor/agents/bkit-build-plan-gaps-remediate.md:87`, `.opencode/agents/bkit-build-plan-gaps-remediate.md:88`, `.codex/agents/bkit-build-plan-gaps-remediate.toml:77`, `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md:87`) plus the `.bkit/instructions.md:12244` local-instructions entry still say Holistic mode should "skip paths logged in this or earlier remediation rounds", so a fresh Holistic remediation invocation still skips skills an earlier round logged; DONE WHEN requires re-reading "even when ... an earlier remediation round's log records `SKILL — read:`" and "no prompt tells the agent to skip a path an earlier invocation logged". Both TEST FIRST tests pass only because their regex checks `not yet logged|already logged`. Settled by owner decision `build-decision-1-4.md` (Q140 B) and the plan's Sensitive-file approval for this file; the fix must take over `.bkit/core/engine/render/hosts.test.ts:78` (`expect(text).toMatch(/earlier remediation rounds?/i)`, a Task 11 planned test) — Fixable: true
