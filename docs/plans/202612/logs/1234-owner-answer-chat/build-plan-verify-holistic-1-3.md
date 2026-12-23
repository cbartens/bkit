Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6. The plan has 6 groups: Group 1 holds Tasks 1-5, Group 2 Tasks 6-7, Group 3 Task 8, Group 4 Tasks 9-13, Group 5 Tasks 15-16 and Group 6 Task 14.

## Integration Gaps

0. The groups work together:

- **Guard and generated rows.** The `decisions-apply-owner` row (tier `ask`) in `.bkit/core/hooks/guardrails-tiers.js` drives `askTierRows()` in `.bkit/core/engine/install/shell-permissions.ts`. That function feeds three outputs:
  - the Claude `permissions.ask` rows (Tasks 2 and 10, anchored on the bkit program forms, `tsx` forms included);
  - the OpenCode `"ask"` globs, written before the deny globs (Tasks 2, 6 and 10);
  - the two Codex `prompt` rules (Task 2).
- **Parity check.** `verifyShellPermissionParity` checks every row against `classifyShell`. It also runs `QUOTE_ONLY_OWNER_ANSWER_COMMANDS` (Task 13). It lists Cursor as hook-only for the ask row.
- **Guard verdicts.** The managed-run refusal now reads `MANAGED_OWNER_ASK_HOSTS = ["claude"]` (Task 9). `PROMPTING_HOSTS` is unchanged, so production and the other tiers behave as before. The chain refusal (Task 12) runs before both the managed-run branch and the prompting-host ask. So a chained owner answer gets a hard deny on all five hosts, even where a Claude ask row or an OpenCode ask glob also matches it. The hook's deny wins on Claude, and the plugin throws on OpenCode.
- **`bkit check` filter.** The filters in `.bkit/core/engine/checks/after/host-permissions.ts` (Tasks 7 and 10) match what install writes. `BKIT_OWNER_CODEX_RULE` matches the two Codex `prompt` patterns, which Task 10 left unchanged. `BKIT_OWNER_ASK_ROW` matches the anchored rows. `node dist/cli.js check` exits 0, reports "0 write(s) would occur", and raises no drift or `host-local-*` finding.
- **Prompt text.** The owner-answer prompt text in `composeAdvice` (Task 11) and the Cursor `decideShell` headline (Task 16) both key on `v.id === "decisions-apply-owner"`, the id the guard returns. `.bkit/instructions.md` carries `guardrails-ask-owner-answer`, `guardrails-cursor-owner-ask` and `guardrails-owner-answer-chain`. The `guardrails-decisions-owner` fires line names Cursor, Codex, OpenCode and Antigravity.
- **Docs.** The docs agree with the code:
  - The verification record in `.bkit/core/.bkit/providers.md` § Guardrails gives Cursor `ran silently` / `refuse`, and the parity test reads that record.
  - The Owner answers row, the `"$B"` paragraph, `docs/security.md` § Trust boundaries, the Guardrails row of `.bkit/core/.bkit/prompts.md` and § Permissions in `.bkit/core/.bkit/workflows.md` all describe the current verdicts and the anchored rows. None of them names a bkit issue number.
  - The rendered `.bkit/providers.md` Owner answers row matches its source.
- **Rendered copies.** All five rendered guard copies carry the Task 9, 11 and 12 changes, and the Cursor copy also carries the Task 16 headline. `.claude/settings.json` and `.opencode/opencode.json` each hold 240 owner-answer rows. `.codex/rules/bkit.rules` holds 2 `prompt` rules. `.cursor/cli.json` is unchanged against `dev`. `dist/install/shell-permissions.js` and `dist/checks/after/host-permissions.js` carry the Task 10 and 13 code, and `version-hashes.test.ts` passes.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 1 gap (Task 4 stale "the one ask" / "no `ask` rows" text). `build-plan-gaps-remediate-holistic-1-1-log.md` fixed it. The plan had 3 groups then.
- `build-plan-verify-holistic-1-2.md`: PASS, Tasks 1-8, over the 3 groups the plan had then. After it, the challenge round added Groups 4-6 (Tasks 9-16), so this is the first holistic pass over all six groups.
- Group attempts since then:
  - `build-plan-verify-4-1.md` was CONCERNS with 5 gaps. `build-plan-gaps-remediate-4-1-log.md` and the owner's hand patch fixed three of them.
  - `build-plan-verify-4-2.md` was CONCERNS with 3 gaps. Decision pause `build-decision-1-3.md` routed all three to Tasks 15 and 16.
  - `build-plan-verify-5-1.md` was PASS, Tasks 15 and 16.
  - `build-plan-verify-6-1.md` was PASS, Task 14.
- Every one of those gaps is closed in the current tree.

## Notes

- **Tests.** I ran one run of 15 named files after the 1-minute load read 4.63:
  - the ten planned files: `guardrails-tiers`, `guardrails-parity.integration` (its only run), `guardrails-tiers.integration`, `shell-permissions`, `modules/index.integration`, `checks/before/files.integration`, `checks/after/host-permissions`, `commands/install/upgrade.integration`, `settings-ask-rules` and `modules/opencode.integration`;
  - five files that read the changed guards and docs: `guardrails-cursor.integration`, `instructions`, `instructions-sources`, `shipped-docs-refs` and `version-hashes`.
  - Result: 15 files and 1293 tests passed.
- **Test titles and matrix rows.** A script read the plan, so no command line carried the owner-answer phrase. It found the following:
  - Every `TEST FIRST` title of Tasks 1-16 exists exactly once in its target file.
  - Each of the 31 `Derived Test Matrix` rows has its test in its task's `TEST FIRST`.
  - The `DONE WHEN` fields of Tasks 10, 12 and 13 state the behaviour, not the test names. I judged them by that behaviour and by their passing `TEST FIRST` tests. A plan edit to name the tests would add no check, so I logged no gap for it.
- **Report and gate output.** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and reports nothing. `bkit-text-ceiling.json` is unchanged on this branch, because `git diff dev...HEAD` for it is empty.
- **Superseded `DONE WHEN` items.** Later owner decisions replaced some early `DONE WHEN` items, and I judged those items against the later decision:
  - Task 3 says "Claude Code and Cursor are `ask`", and Task 5 says "the eight `--by=owner` ask rows". `build-decision-1-2.md` (Q1-Q4 `Fix now`, recorded by the owner's own command) replaced both: through Task 9, Cursor is now `refuse` in a bkit-manage run, and through Task 10 there are now 240 anchored rows.
  - Task 1's "`git diff` of `guardrails-tiers.js` touches only the approved items" also covers the Task 9 and Task 12 changes. The `Sensitive-file changes` entries approved on 2026-12-20 list both.
  - Task 14's `"$B"` OpenCode expectation moved from `ask` to `allow`. That follows the owner's Q2=B answer, which the owner kept on 2026-12-20 (decision row `1234-owner-answer-ask-rows-anchored-on-bkit-program-forms`, updates 2).
- **Decision records.**
  - `build-decision-1-1.md`: plan review, A.
  - `build-decision-1-2.md`: Q1-Q4 `Fix now`, by the owner.
  - `build-decision-1-3.md`: Q1-Q3 `Fix now`. Task 15 and Task 16 record it as by: manager, under the owner's 2026-12-20 approval in `Sensitive-file changes`.
  - The build follows all three. No gap rests on an accepted record.
  - The decision rows `1234-owner-answer-asks-on-prompting-hosts`, `1234-cursor-keeps-managed-run-owner-answer-refusal` and `1234-owner-answer-ask-rows-anchored-on-bkit-program-forms` exist with `decided.by: owner`. The caller appended them.
- **Test-first audit.** No test-first audit report was in the supplied inputs, so step 8 had nothing to decide. The group verifiers recorded each group's audit with `Enforced: true` and no open gap.
- **Not repeated here.** This role does not build or install. These parts rest on the build logs:
  - Task 3's live host runs;
  - Task 5's `pnpm build` and scratch-consumer install;
  - Task 7's scratch-consumer `bkit check`.
- **Holistic gate.** `build-holistic-gate-1-2.md` ran before the challenge round, so no holistic gate log covers Groups 4-6 yet. That is the workflow's next step and not a task gap.
- **Out of scope, proposed separately (no `DONE WHEN` covers these):**
  - `docs/deferrals.jsonl` row `1234-owner-answer-chat-challenge-low-bkit-core-hooks-guardrails-advice-js-52-d56ca417` is still `OPEN`, but Tasks 11 and 16 shipped the owner-answer prompt text it asks for. It could be closed at ship.
  - Decision row `1234-owner-answer-asks-on-prompting-hosts` is still `ACTIVE`. It says Cursor asks in bkit-manage runs and that eight ask globs are written. The two later rows record the changes.
  - The `.cursor/cli.json` filter `BKIT_OWNER_ASK_ROW` matches `Bash(...)` rows. bkit writes no Cursor ask row today, so the filter is dormant. It follows the plan's conditional-row design.
- **Ignored, per the caller:**
  - the `hook-development` skill install, which the owner kept;
  - the stray `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md`, which the run's last commit restores;
  - the uncommitted `status.jsonl` change, which belongs to the orchestrator.
- **Owner-only items, not gaps:** the plan's confirmation and gate boxes are still `[ ]`. Only the owner ticks them, and no `DONE WHEN` depends on them.

## Identified Gaps Log

None

