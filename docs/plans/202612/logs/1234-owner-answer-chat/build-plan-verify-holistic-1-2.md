Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (the plan has 3 groups: Group 1 Tasks 1-5, Group 2 Tasks 6-7, Group 3 Task 8).

## Integration Gaps

0. The groups work together:

- The guard and the generated rows agree. The `decisions-apply-owner` row (tier `ask`) in `.bkit/core/hooks/guardrails-tiers.js` drives the Claude `permissions.ask` rows, the OpenCode `"ask"` globs and the Codex `prompt` rules in `.bkit/core/engine/install/shell-permissions.ts`, and `verifyShellPermissionParity` checks each of them against `classifyShell`.
- The source guard and all five rendered copies (`.agents/plugins/bkit/hooks/bkit-guardrails.cjs`, `.claude/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.cursor/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`) each carry the row tier `ask`, the `dyn` program word, the narrowed managed-run refusal and the prompting-host `ask` branch, once each.
- Task 6's ask-before-deny order works with Task 2's parity check, and the shipped `.opencode/opencode.json` holds 8 owner-answer globs.
- Task 7's filters (`BKIT_OWNER_CODEX_RULE` and `BKIT_OWNER_ASK_ROW` in `.bkit/core/engine/checks/after/host-permissions.ts`) match the rows Task 2 generates, and Task 8's takeover test asserts that link.
- The shipped files: `.claude/settings.json` has 8 `decisions apply` rows, `.opencode/opencode.json` has 8, `.codex/rules/bkit.rules` has 2 `prompt` rules, and `.cursor/cli.json` is unchanged against `dev`.
- The docs now agree with the code. `providers.md`, `prompts.md`, `workflows.md` and `docs/security.md` all describe the owner-answer ask.

## Previously Attempted

- `build-plan-verify-1-1.md`: PASS, Tasks 1-5, 0 gaps.
- `build-plan-verify-2-1.md`: CONCERNS, 1 gap (Task 6 text still stated the ask-after-deny order); fixed by `build-plan-gaps-remediate-2-1-log.md` in 94dd5c9d9.
- `build-plan-verify-2-2.md`: PASS, Tasks 6 and 7.
- `build-plan-verify-3-1.md`: PASS, Task 8.
- `build-plan-verify-holistic-1-1.md`: CONCERNS, 1 gap. Task 4 left "Production → the one ask" (`.bkit/core/.bkit/providers.md:317`, `.bkit/core/.bkit/prompts.md:487`) and "The file has no `ask` rows" (`.bkit/core/.bkit/workflows.md:1748`) in place. `build-plan-gaps-remediate-holistic-1-1-log.md` fixed it in 6fb48786d. Confirmed here: none of the three sources or their rendered copies (`.bkit/providers.md`, `.bkit/prompts.md`, `.bkit/workflows.md`) still carries "the one ask", "has no `ask` rows" or "the only ask" about the guard. The one remaining match, `providers.md:317` "the only ask rows they write are the owner-answer rows", states the new behaviour. The prompts.md Guardrails row now names the owner-answer ask in every mode on Claude and Cursor, and the workflows.md § Permissions line names the eight owner-answer `ask` rows. The rendered `.bkit/providers.md` Owner answers row matches its source byte for byte.

## Notes

- Since holistic attempt 1 (c6fd515b0), the only changes on the branch are documentation and bookkeeping: the three catalog sources and their rendered copies, `.bkit/version` hashes, `.bkit/friction.jsonl`, the holistic gate log and the remediation log. No source or test file changed.
- Tests run here. I waited in a bounded loop until the 1-minute load was 9.60. Then one run of twelve named files: the ten planned files (guardrails-tiers, guardrails-parity.integration, guardrails-tiers.integration, shell-permissions, modules/index.integration, checks/before/files.integration, checks/after/host-permissions, commands/install/upgrade.integration, settings-ask-rules, modules/opencode.integration), plus `instructions-sources.test.ts` and `shipped-docs-refs.test.ts`, which read the edited catalog docs. Result: 12 files and 1007 tests passed.
- `node dist/cli.js check` exits 0 with "0 write(s) would occur" and no drift or `host-local-*` finding. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and reports nothing.
- `build-holistic-gate-1-1.md` (`bkit:gate:changed`, run before the docs-only fix) ended with "every stage passed": 147 vitest files and 9435 tests passed, 3 skipped. The log is truncated (6418 of 59865 lines kept), so the lines that were dropped were not read here.
- Task 4 is now satisfied. The stale wording is gone (see Previously Attempted). The decision row `1234-owner-answer-asks-on-prompting-hosts` exists in `docs/decisions.jsonl`; the caller appended it. `docs/security.md` § Trust boundaries names the second ask.
- Tasks 1, 2, 3, 5, 6, 7 and 8: the code has not changed since holistic attempt 1, and the earlier verifiers' findings still hold. The planned tests pass in this run. Task 3's live host runs and Task 5's `pnpm build` and scratch-consumer install were not repeated, because this role does not build or install. Those parts rest on the build log.
- Not gaps, noted only:
  - The phrase "carry no ask rule" in `.bkit/core/engine/install/shell-permissions.test.ts:792` refers to the shared template `.bkit/shared/.claude/settings.json`, which is still true. In `.bkit/core/engine/install/modules/claude.ts:287` it refers to curl, also still true.
  - The comment at `.bkit/core/engine/install/modules/index.integration.test.ts:1252` ("the permission files carry no ask rule") sits in the reset, stash and push parity block and is still true for those rows. It does not mention the owner-answer exception.
  - `CHANGELOG.md:38-39` ("The only ask left is for production", "carry no ask rules") is the released 6.3.0 entry, so it is history and correctly left alone. The release that ships this change will need a new entry.
- Decision record `build-decision-1-1.md`: `bkit decisions answers` shows Q1 `Accept`, `by: owner`, `assumed: false`. The build follows it, including the "once verified" condition for Codex and OpenCode. No gap rests on it.
- No test-first audit report was in the supplied inputs, so step 8 had nothing to decide. `bkit-text-ceiling.json` is unchanged on this branch (`git diff dev...HEAD` is empty for it).
- Out of scope, per the caller: the `hook-development` skill install, which the owner kept, and the stray `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`, which the orchestrator restores.
- The plan's confirmation and gate boxes are still `[ ]`. Ticking them is owner-only, and no `DONE WHEN` depends on them.
- The owner-answer phrase: every check read committed files or ran named test files. No command line carried the phrase, and no real `decisions apply` ran.

## Identified Gaps Log

None

