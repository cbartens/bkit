Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 3, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7. The plan has 7 groups: Group 1 holds Tasks 1-5, Group 2 Tasks 6-7, Group 3 Task 8, Group 4 Tasks 9-13, Group 5 Tasks 15-16, Group 6 Task 14 and Group 7 Tasks 17-19.

## Integration Gaps

2. Both come from Group 7 (Tasks 17-19), which multiplied the owner-answer ask rows to 2016 Claude rows and 2016 OpenCode globs, against code and catalog entries that Groups 1, 2 and 4 built for the smaller set.

- **Parity check too slow for the row count.** `verifyShellPermissionParity` (Tasks 2, 10, 13 and 17) now takes seconds per call. In `.bkit/core/engine/install/shell-permissions.test.ts`, two tests timed out at the 30000 ms local limit in each of two runs:
  - Run 1, with three other unit files, 1-minute load 9.77: the Task 2 / Task 10 planned test `generated host patterns match classifyShell on every host and fail on table drift` (41518 ms) and `the parity check reports a table row that a host's built output carries no entry for` (33638 ms).
  - Run 2, the file alone, load 4.60: `the parity check reports a row that is neither rendered nor on the host's hook-only list` (30565 ms) and `the parity check reports a table row that a host's built output carries no entry for` (64336 ms). The file took 226.8 s for 32 tests.
  - So the timeouts do not depend on machine load. Under CI's 5000 ms unit limit (`vitest.timeout-budget.ts`), every test that calls the parity check fails, the Task 13 and Task 17 planned tests included (the Group 7 verifier measured 7.6-14.5 s each).
- **`.bkit/instructions.md` not regenerated.** The hand-kept `ask` group and the `opencode-permission` entry still list the rows that Groups 1, 2 and 4 wrote. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 1, and `.bkit/core/engine/tools/instructions-sources.test.ts` `shipped permission patterns and store groups match exactly` fails with 1777 items. Holistic attempt 3 ran that file green, so Group 7 broke it.

What works together:

- The guard and the generated rows agree. `node dist/cli.js check` exits 0 with "0 write(s) would occur" and no drift or `host-local-*` finding. `BKIT_OWNER_ASK_ROW` in `.bkit/core/engine/checks/after/host-permissions.ts` admits the Task 18 spellings, so bkit's own rows stay out of the `host-local-ask` advisory. `BKIT_OWNER_CODEX_RULE` is unchanged, and so are the two Codex `prompt` rules, because `codexSpecsForAskRow` still calls `askFlagSpellings`.
- The Task 6 order holds, and the Task 12 chain refusal still runs before the managed-run branch.
- The six integration files that cover the install output, the guard hooks and the drift check all pass. The `providers.md` source and its rendered copy carry the Group 7 form list.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 1 gap (stale Task 4 text). `build-plan-gaps-remediate-holistic-1-1-log.md` fixed it.
- `build-plan-verify-holistic-1-2.md`: PASS, Tasks 1-8, over the 3 groups the plan had then.
- `build-plan-verify-holistic-1-3.md`: PASS, Tasks 1-16, over 6 groups. After it, challenge round 2 and decision `build-decision-1-4.md` added Group 7 (Tasks 17-19).
- `build-plan-verify-7-1.md`: PASS, Tasks 17-19. Under the Group-mode rule it did not count the parity timeouts as a gap. It recorded them as failure `1234-owner-ask-rows-slow-shell-permission-parity-timeouts`. It did not run `instructions-sources.test.ts`.

## Notes

- **Tests run here.** Each run named its files, and each started after the 1-minute load was at most 10.
  - Run 1: `shell-permissions`, `checks/after/host-permissions`, `guardrails-tiers` and `settings-ask-rules`. 2 failed and 116 passed.
  - Run 2: `shell-permissions` alone. 2 failed and 30 passed.
  - Run 3: `guardrails-parity.integration`, `guardrails-tiers.integration`, `modules/index.integration`, `checks/before/files.integration`, `commands/install/upgrade.integration` and `modules/opencode.integration`. All 563 tests passed.
  - Run 4: `instructions-sources` and `instructions`. 1 failed and 176 passed.
- **Failure ledger.** I appended an update row to `docs/failures.jsonl` under the existing key `1234-owner-ask-rows-slow-shell-permission-parity-timeouts` with this run's timings (`bkit ledgers append`, operation `1234-holistic-verify-4-parity-timeouts`).
- **Tasks left off `Tasks`.** Each is named in a gap line:
  - Tasks 2 and 10: their planned test times out.
  - Task 4: the `instructions.ts` report is no longer clean.
  - Task 5: the four planned test files no longer pass in one run.
  - Tasks 17, 18 and 19: they broke tests that they did not fix.
  - Each of these tasks' other `DONE WHEN` items holds in the current tree.
- **Tasks 17-19, judged in substance.** Every `TEST FIRST` title exists once in `shell-permissions.test.ts`. The new `COVERED_OWNER_ANSWER_COMMANDS` loop in `verifyShellPermissionParity` is in place. `providers.md` lists the covered forms and the forms left to the hook, with no issue numbers.
  - Task 18 adds the quoted and variable spellings in a new `askGlobFlagSpellings`, not in `askFlagSpellings` as its `DONE WHEN` says. I accept this, as the Group 7 verifier did. `codexSpecsForAskRow` calls `askFlagSpellings`, so the literal wording would change the Codex rules, which the same `DONE WHEN` requires to stay unchanged.
- **Derived Test Matrix.** Every row's test is named in its task's `TEST FIRST`. The `DONE WHEN` fields of Tasks 10, 12, 13, 17, 18 and 19 state the behaviour rather than the test names. I judged them by that behaviour, as holistic attempt 3 did, and logged no gap for it.
- **Decision records.**
  - `build-decision-1-1.md`, `-1-2.md`, `-1-3.md` and `-1-4.md` are followed. Task 19 uses route (a) of `-1-4.md`, limited to honest-agent forms; the wrapper forms stay on the `providers.md` list of forms left to the hook.
  - No gap rests on an accepted record. `build-decision-1-3.md` holds no answer lines; the plan records it as by: manager.
- **Checks not covered here.** No test-first audit report was supplied, so step 8 had nothing to decide. `bkit-text-ceiling.json` is unchanged on this branch (`git diff dev...HEAD` for it is empty).
- **Holistic gate.** `build-holistic-gate-1-3.md` ran before Group 7, so no holistic gate covers Tasks 17-19 yet.
- **Not repeated here.** Task 3's live host runs and the Task 5 and Task 7 scratch-consumer installs rest on the build logs, because this role does not build or install.
- **Out of scope, not gaps.**
  - Challenge round 2 added four `docs/deferrals.jsonl` rows. They are LOW or out-of-goal, so no task covers them.
  - `.bkit/friction.jsonl` changed through orchestrator rows. I left it alone.
  - The plan's confirmation and gate boxes are still `[ ]`. Only the owner ticks them, and no `DONE WHEN` depends on them.
- **Owner-answer phrase.** No command line I ran carried the phrase. Test titles were checked with `grep -cF`, and no real `decisions apply` ran.

## Identified Gaps Log

INTEGRATION: Group 7 (TASK 17, TASK 18, TASK 19) widened `askProgramForms` and the `--by` spellings to 2016 Claude ask rows and 2016 OpenCode ask globs, so one `verifyShellPermissionParity()` call now takes seconds and `.bkit/core/engine/install/shell-permissions.test.ts` cannot pass: the TASK 2 and TASK 10 planned test `generated host patterns match classifyShell on every host and fail on table drift` and the existing tests `the parity check reports a row that is neither rendered nor on the host's hook-only list` and `the parity check reports a table row that a host's built output carries no entry for` time out at the 30000 ms local limit (two failures in each of two runs here, one of them the file alone at load 4.60, 226.8 s for 32 tests), and every parity-calling test, the TASK 13 and TASK 17 planned tests included, exceeds the 5000 ms CI unit limit; TASK 5's "the four planned test files pass in one run" no longer holds; make the parity check's owner-answer work cheaper (for example, match each guard form or quote-only command against the rows once, not every row per sample) without dropping a row or a check, then run `shell-permissions.test.ts` alone and under `CI=1` (failure `1234-owner-ask-rows-slow-shell-permission-parity-timeouts`) — Fixable: true
INTEGRATION: Group 7 (TASK 17, TASK 18, TASK 19) changed the shipped owner-answer ask rows and OpenCode ask globs but left `.bkit/instructions.md` as Groups 1, 2 and 4 wrote it (the `ask` group that TASK 2 and TASK 10 kept and the `opencode-permission` entry that TASK 6 regenerated), so `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 1 with 1777 items (`opencode-permission` differs from `.bkit/shared/.opencode/opencode.json`, and 1776 rows such as `Bash(bkit decisions apply --by="owner")` "is shipped but in no group") and `.bkit/core/engine/tools/instructions-sources.test.ts` `shipped permission patterns and store groups match exactly` fails, which also breaks TASK 4's "`instructions.ts` reports only the expected change"; regenerate the ask group and the `opencode-permission` entry the same way Tasks 6 and 10 did, then rerun the no-write report and `instructions-sources.test.ts` — Fixable: true
