Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has 4 groups: group 1 tasks 1-5, group 2 task 11, group 3 tasks 6-10, group 4 task 12).

## Integration Gaps

0. Both integration gaps from attempt 1 are closed at `bafa158e2`:

1. Antigravity context roots (TASK 5 against TASKS 3 and 9): `antigravityTranscripts(env)` in `.bkit/core/engine/commands/workflow/run-facts.ts:336-341` now returns `appDataDir` only when `ANTIGRAVITY_APP_DATA_DIR` is set, and has no `~/.gemini/antigravity` fallback. With the variable unset, `hostContextBlock` passes no `antigravityDir`, so `listAntigravity` (`shared/chats.ts:1493-1500`) reads all three roots, the same roots `modelsBlock` reads. The close caller (`workflows.ts:1611`) and `dist/` match. The new test `agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset` passes. `run-facts.ts` no longer names `.gemini`.
2. Stale `agentContextBlock` doc comment (TASK 5 against TASK 6): `run-facts.ts:550-551` now says that the block covers Claude Code and Antigravity because those are the hosts whose chats it reads for context peaks. The false claim about Codex, OpenCode and Cursor variables is gone.

Checked and still consistent: start to close (`recordChat` session rows, read back by `modelsBlock` through `runStatusRows`; `chatFingerprint` now has one definition in `shared/chats.ts:146`, which `run-facts.ts:452` re-exports); close to ledger to stats (`outcome.models` → `validate` → `computeRunHosts` → `### Hosts and models per run`); hook to engine (`bkit-rules-advisory-<uid>` state dir, `readHostHooks`); harvest to shared reader (`scripts/harvest/bkit-harvest.mjs` imports `shared/chats.ts`).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 2 integration gaps (both Fixable: true), TASK 5 left off.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: both gaps and two out-of-scope proposals (observability lines, single `chatFingerprint`) marked DONE. The holistic gate was BLOCKED on 2 `tests.test.ts` change-form failures unrelated to this feature.
- Group verify reports read: `build-plan-verify-1-1.md`, `-1-2`, `-2-1`, `-2-2`, `-3-1`, `-3-2`, `-4-1`.

## Notes

- Mode `Holistic`, attempt 2, judged against the working tree at `bafa158e2`. `tmp/bkit-diff-1208-record-each-workflow.md` gives only partial diff coverage: the 20 largest of 189 files. The rest was read from the code and from `git show bafa158e2`.
- Tests run by this verifier (load average about 2-5):
  - `pnpm exec vitest run` on `run-facts.test.ts`, `chats.test.ts`, `lib.test.ts`, `telemetry.test.ts`, `models.test.ts`, `analysis.test.ts` and `stats.test.ts`: 7 files, 578 of 578 passed.
  - `pnpm exec vitest run` on `workflows.test.ts` and `session-rules-advisory.integration.test.ts`: 2 files, 291 of 291 passed.
  - `pnpm -s bkit:test:file scripts/harvest/bkit-harvest.test.mjs`: 82 of 82 passed.
  - Not run by this verifier: the typecheck and the full gate. The remediation log reports that the typecheck passed and that the gate failed only on the 2 `tests.test.ts` change-form tests. Those tests read `.github/ISSUE_TEMPLATE/bkit-change.yml`, are already in `docs/failures.jsonl` as `change-form-test-reads-removed-bkit-change-yml`, and no task's `DONE WHEN` or `TEST FIRST` names them.
- TASK 5 is now satisfied:
  - `subagentCalls`, `plannerCalls`, `claudeContextBlock` and `antigravityContextBlock` are gone.
  - `claudeTranscripts` and `antigravityTranscripts` keep only the chat id, plus the env override.
  - The location test `no engine or harvest file outside shared/chats.ts names a host's chat-file location` passes.
  - The `agentContextBlock` test at `run-facts.test.ts:1145` changed only its call to `antigravityTranscripts`, because that helper's `home` parameter was removed. Its assertion is unchanged, so this is not a loosening.
  - #952 has not landed: `claudeChatTimestamps` is absent (confirmed by `rg -l` and `git grep -l`, with `hostContextBlock` as the known hit).
- The remediation commit changed no planned `TEST FIRST` test. It rewrote the non-planned `describe("antigravityTranscripts")` test and added one test.
- `dist/commands/workflow/run-facts.js`, `dist/commands/workflow/workflows.js` and `dist/shared/chats.js` changed in the same commit as their sources and match them.
- `docs/observability.md` now lists the close's `[bkit-telemetry] chats not listed: …` and `[bkit-telemetry] {host} chat not read: …` lines.
- Both `Documentation Updates` rows are done (`.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`). Neither has changed since attempt 1.
- Every `Derived Test Matrix` row maps to a test in its task's `TEST FIRST`. This was checked in attempt 1 and is unchanged.
- Decision records: `build-decision-1-1.md` Q1 and Q2 (accept) are no longer needed, because both TASK 4 tests pass in a full run. Assumed, not the owner's acceptance. `build-decision-1-1.md` Q3 became TASK 11, and `build-decision-1-2.md` Q1 became TASK 12. Both tasks are satisfied.
- Observation, not a gap: when `ANTIGRAVITY_APP_DATA_DIR` is set, the context block reads only that folder, while `modelsBlock` reads the three default roots plus that folder. On Antigravity's own shells the variable names the folder that holds the running chat, and the pre-feature context reader also read only that folder. So this is no regression, and no task asks for more.
- Still open from attempt 1 for the owner, not gaps:
  - Concrete Example step 3 ("both entries per run") does not match TASK 10's one row per run.
  - `linkOf` matches a `session` fingerprint against the main chat id only.
  - Real-home counts remain in tracked group 1 logs.
- No test-first audit report was supplied, so step 8 does not apply.

## Identified Gaps Log

None
