Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has 3 groups: Group 1 Tasks 1-5, Group 2 Tasks 6-7, Group 3 Task 8).

## Integration Gaps

0. The groups work together:

- Guard and generated rows agree: the `decisions-apply-owner` row (tier `ask`) in `.bkit/core/hooks/guardrails-tiers.js` drives `askTierRows()` in `.bkit/core/engine/install/shell-permissions.ts`. That function feeds the Claude `permissions.ask` rows, the OpenCode `"ask"` globs and the Codex `prompt` rules. `verifyShellPermissionParity` checks each of them against `classifyShell`.
- Task 6's order works with Task 2's parity check: OpenCode now gets the ask globs before the deny globs, `evaluateOpencodeShellVerdict` reads them last-match, and the parity check passes.
- Task 7's filter matches what Task 2 writes: `BKIT_OWNER_CODEX_RULE` and `BKIT_OWNER_ASK_ROW` in `.bkit/core/engine/checks/after/host-permissions.ts` match the two Codex `prompt` patterns and the eight `Bash(*decisions apply ...)` shapes that Task 2 generates. Task 8's takeover test asserts that link.
- The shipped files hold what Tasks 1, 2 and 6 promise: the five rendered guard copies carry the Task 1 change, `.claude/settings.json` has 8 ask rows, `.opencode/opencode.json` has 8 ask globs placed before the deny globs, `.codex/rules/bkit.rules` has 2 `prompt` rules, and `.cursor/cli.json` is unchanged against `dev`.
- `node dist/cli.js check` exits 0 with "0 write(s) would occur" and no drift or `host-local-*` finding.

## Previously Attempted

- `build-plan-verify-1-1.md`: PASS, Tasks 1-5, 0 gaps.
- `build-plan-verify-2-1.md`: CONCERNS, 1 gap. Task 6's text still described the old ask-after-deny order. `build-plan-gaps-remediate-2-1-log.md` fixed it in 94dd5c9d9.
- `build-plan-verify-2-2.md`: PASS, Tasks 6 and 7.
- `build-plan-verify-3-1.md`: PASS, Task 8.
- No earlier holistic attempt.

## Notes

- Tests run here, one run of ten named files after the 1-minute load dropped to 9.61: guardrails-tiers, guardrails-parity.integration, guardrails-tiers.integration, shell-permissions, modules/index.integration, checks/before/files.integration, checks/after/host-permissions, commands/install/upgrade.integration, settings-ask-rules and modules/opencode.integration. Result: 10 files and 671 tests passed. Every `TEST FIRST` title and every Derived Test Matrix test exists exactly once in its target file (15 titles checked with `grep -cF`), and each matrix row appears in its task's `DONE WHEN`.
- Task 1 is satisfied. The `guardrails-tiers.js` diff against `dev` touches only the approved items: the row tier `allow`→`ask`, the `dyn` program word in the `decisions-owner` case of `tierRuleHits`, and the two `classifyShell` owner-apply branches plus their doc comment. `PROMPTING_HOSTS` is unchanged.
- Task 2 is satisfied. The three owner-approved existing-test rewrites (`upgrade.integration`, `settings-ask-rules`, `opencode.integration`) are in the diff and pass. For Q2, the build log says the Cursor docs pages returned content about a different CLI. That is external data and is recorded here only.
- Task 3 is satisfied. The verification record in `.bkit/core/.bkit/providers.md` § Guardrails covers all five hosts. Codex was `not run` and OpenCode `ran silently`, so both keep the refusal and no verified-host list was added. The host runs themselves were not repeated here; that part rests on the build log.
- Task 4 is left off `Tasks` because of the one gap below. Its other items are done. The decision row `1234-owner-answer-asks-on-prompting-hosts` exists (status `ACTIVE`, `decided.by: owner`; the caller appended it). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and reports nothing. `docs/security.md` names the second ask.
- About the Task 4 gap: Task 4's `DONE WHEN` requires that the docs describe the shipped behaviour. The plan's Mandatory Tasks also say the affected docs are rewritten. `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/prompts.md` are not in the plan's `Documentation Updates` table. They are included in the gap because they still state "no `ask` rows" / "the one ask" about the same `.claude/settings.json` and guard, which agents read and act on. The `providers.md:317` text sits inside the section that Task 4 edits.
- Task 5 is satisfied. `dist/install/shell-permissions.js` and `dist/checks/after/host-permissions.js` carry the new code. `bkit check` is clean. This role does not build or install, so `pnpm build` and the scratch-consumer install were not repeated; they rest on the build log.
- Tasks 6, 7 and 8 are satisfied (see Integration Gaps). `bkit-text-ceiling.json` is unchanged in this branch.
- No test-first audit report was in the supplied inputs, so step 8 had nothing to decide. The earlier group verifiers recorded `Enforced: true` with 0 gaps for each group. They also recorded the Task 8 takeover as matching its `DONE WHEN`, not a loosening.
- Decision record `build-decision-1-1.md` (plan review answered A, with the "once verified" condition for Codex and OpenCode): the build follows it. No gap rests on it.
- These are not gaps; each needs the owner or belongs elsewhere:
  - The plan's confirmation and gate boxes are `[ ]`; ticking them is owner-only.
  - The branch also carries the `hook-development` skill install (`.agents/skills/hook-development/*`, `.claude/skills/hook-development`, `skills-lock.json`, commit 077de540e) from the workflow's skills step. That install logged a Socket `CRITICAL` `gptSecurity` alert whose detail was not read.
  - The orchestrator restores `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`, so it is ignored here.
- Owner-answer phrase: every check here read the committed files or ran named test files. No command line carried the phrase, and no real `decisions apply` ran.

## Identified Gaps Log

TASK 4: text left unchanged still says the guard has one ask and `.claude/settings.json` has no ask rows, which the shipped `--by=owner` ask contradicts: `.bkit/core/.bkit/providers.md:317` § Guardrails `Destructive commands` row "Production → the one ask" (rendered `.bkit/providers.md:317`), `.bkit/core/.bkit/workflows.md:1748` § Permissions (`.claude/settings.json`) "The file has no `ask` rows, because a static ask prompts in every mode and stalls a run with nobody to answer it" (rendered `.bkit/workflows.md:1748`), and `.bkit/core/.bkit/prompts.md:487` Guardrails row "Production → the one ask" (rendered `.bkit/prompts.md:487`); reword each source to name the owner-answer ask (the eight generated `permissions.ask` rows, every mode on Claude Code and Cursor), then re-render with `pnpm tsx .bkit/core/engine/cli.ts upgrade` — Fixable: true
