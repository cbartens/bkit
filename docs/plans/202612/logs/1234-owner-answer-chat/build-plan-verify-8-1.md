Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 20, 21
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Brief: the plan's group 8 is Tasks 20, 21 and 22 (`build-brief-8-2.md`, option E). `build-brief-8-1.md` is the earlier row-shrink version of Task 20, which the plan revision replaced; it was not judged.
- Task 20 satisfied: `ownerBkitPath`, `OWNER_STANDARD_FORM`, `isStandardOwnerAnswer` and `ownerRetry` in `.bkit/core/hooks/guardrails-tiers.js`; every non-standard owner answer is a hard deny whose `fix` holds the retry command; the chained-command refusal comes first and is unchanged. The `.bkit/core/.{claude,codex,cursor}/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js` and `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` sources inline the part through `{{BKIT_PART guardrails-tiers.js}}`. All five rendered copies carry `ownerBkitPath` and `OWNER_STANDARD_FORM` text identical to the source. `.codex/rules/bkit.rules` was last changed in group 1. The lookup is kept in step with `resolveBkitBinary` by the test `the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree`. Run: `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts` and `guardrails-tiers.integration.test.ts`: 3 files, 231 tests passed.
- Task 21 satisfied, judged against the files as they are now. The owner's patch left exactly 4 standard-form rows in `.claude/settings.json` (lines 284-287) and 4 globs in `.opencode/opencode.json` (lines 19-22): `"/*/bkit" decisions apply --by=owner`, with ` *` and with `cd * && `. The `BLOCKED` line in `build-plan-tasks-8-log.md` predates the patch. `.bkit/shared/` sources hold no Bash rows by design. `codexSpecsForAskRow` does not appear in the group diff. All 4 rows match `BKIT_OWNER_ASK_ROW`, and the build log reports the patterns and the count per host. Run: `shell-permissions.test.ts --testTimeout=5000`: 33/33 passed in 1.68 s. That covers the three formerly slow cases, the quote-only case and the parity-findings tests.
- Task 22: everything except the live-check record holds. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 with no output. `instructions-sources.test.ts`, `host-permissions.test.ts`, `files.integration.test.ts` and `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`: 4 files, 62 tests passed. The named `index.integration.test.ts` test passed (1 passed, 239 skipped). `providers.md` § Guardrails Owner answers row states the standard form, the refusal with the retry, the rows per host and the Codex gap. The rendered `.bkit/providers.md` differs from the source only in the managed marker. The sudo test is taken over by TASK 25 (group 10), and it passes in the current tree after group 10's tests step. The only unmet item is `build-live-checks.md`, the orchestrator's pending step (gap logged).
- Test-first audit (`build-tests-green-8-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`, no `Updated tests` section. Taken over, each judged consistent with its task's DONE WHEN and TEST FIRST. Expectations moved from `ask` to a hard refusal with a retry `fix` for non-standard forms, and from many row forms to the standard form only. No intent was dropped:
  - Task 20: the five `guardrails-tiers.test.ts` tests, the three `guardrails-parity.integration.test.ts` tests and `decisions apply --by=owner asks in a managed run on Claude`.
  - Task 21: the ten `shell-permissions.test.ts` tests.
  - Task 22: the sudo test, the `index.integration.test.ts` test and the `files.integration.test.ts` test.
- Non-planned test edits in the code steps follow the behaviour change, so these are tests the task broke and fixed:
  - `guardrails-tiers.integration.test.ts`: the space-form case now expects a refusal with the retry.
  - `shell-permissions.test.ts` codex rules case: prompt-rule match examples now expect the owner-answer refusal.
  - `host-permissions.test.ts`: restored to the recorded blob, and TASK 24 owns its rewrite.
- Outside group 8 in the supplied diff: the `package.json` `maxLoadPerCore` 1 to 3 change is commit 0666d5926 (`chore(config)`), not group work.
- Out-of-scope observations, proposed separately and not gaps:
  - The doc comment above `BKIT_OWNER_ASK_ROW` (`.bkit/core/engine/checks/after/host-permissions.ts:170`) still describes the older row forms (bare program, `node …/cli.js`, package runners).
  - `verifyShellPermissionParity` hard-codes `hookEffect = "deny"` for every Codex rule. That holds while the owner-answer rule is the only `prompt` rule, but would misjudge a future one.
  - The `.bkit/instructions.md` `opencode-permission` entry names `.bkit/shared/.opencode/opencode.json` as its source but lists the generated globs. The tool accepts it.
- Run note: the first combined run of the Task 22 files stopped with exit 75 on the machine test lock (`Vitest tests lock exited before readiness (75)`), and the immediate re-run passed. The named `index.integration.test.ts` run used a `-t` filter holding the literal owner-answer text, which raised an Allow prompt per the coordinator. The command completed and printed the result above, so no re-run was made.

## Identified Gaps Log

TASK 22: `docs/plans/202612/logs/1234-owner-answer-chat/build-live-checks.md` does not exist, so the DONE WHEN clause "the plan's two live checks under `Manual Verification` have their results recorded" is unmet; this is the orchestrator's pending live-check step, which runs after group verification, not a code gap — Fixable: true
