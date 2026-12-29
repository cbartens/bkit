Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7. The plan has 7 groups: group 1 holds tasks 1-5, group 2 task 11, group 3 tasks 6-10, group 4 task 12, group 5 tasks 13-17, group 6 tasks 18-19 and group 7 tasks 20-21.

## Integration Gaps

0 integration gaps.

Group 7 is the only change since attempt 4 (`88f7d4d1c`). Its source diff touches `shared/chats.ts`, `run-facts.ts`, their tests and `dist/`. Checked against the earlier groups:

- TASK 20 against TASK 13 and TASK 19 (fail-open listing):
  - `canLink` (`.bkit/core/engine/shared/chats.ts:1600-1608`) is a pure filter, and it runs before `headOf(openDbSync(...))`. The per-conversation try/catch that TASK 13 and TASK 19 added is unchanged.
- TASK 20 against TASK 17 (`linkOf`):
  - `run.start` is read only in `canLink` and in `linkOf` (`chats.ts:1668-1691`). `linkOf` checks the fingerprint and the closing chat before it looks at time, so a named conversation whose last write came before the run is still `read`.
  - `canLink` uses the same fingerprint and chat-id tests as `linkOf`. `linkOf` already drops `e.mtime < start` before it would return `matched`, so the filter removes no chat that could have been matched.
- TASK 20 against TASK 5 and the attempt-3 fix (`contextSource`):
  - `hostContextBlock` (`run-facts.ts:545-556`) now passes `start: startMs` and still passes no `repo`, `issue` or `end`, so it gets `read` links only, as before.
  - `listClaude` does not read `run.start`. The Claude Code context listing is unchanged.
- TASK 21 against TASK 18 (scoping) and TASK 17 (matched):
  - `modelsBlock` uses `COPYLESS_HOSTS = ["claude-code", "codex"]` only when `namedHosts` is empty (`run-facts.ts:666`, `:778`).
  - `openDbSync` is called only by the OpenCode, Cursor and Antigravity code (`chats.ts:1035`, `:1245`, `:1311`, `:1460`, `:1609`). `listClaude` (`:752`) and `listCodex` (`:926`) never call it, so no `bkit-chats-db-*` copy is made for a run that names no host.
  - The test `a run naming no host still reports its Codex chat as matched at close` proves the Codex `matched` path still works.
- `dist/`: `dist/commands/workflow/run-facts.js` holds `COPYLESS_HOSTS` (`:510`, `:617`) and `start: startMs` (`:437`). `dist/shared/chats.js` holds `canLink` (`:1376`, `:1380`).

The cross-group checks from attempt 4 still hold, because no other source file changed:

- Start and close both get the host from `hostChat`.
- `contextSource` drops the inherited Claude Code chat.
- The wording of `matched` in `jsonl.md`, `telemetry.ts` and `stats.ts` matches `linkOf`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, with 2 integration gaps. `build-plan-gaps-remediate-holistic-1-1-log.md` closed both.
- `build-plan-verify-holistic-1-2.md`: PASS over groups 1-4.
- `build-plan-verify-holistic-1-3.md`: CONCERNS, with 2 integration gaps. `build-plan-gaps-remediate-holistic-1-3-log.md` closed both, at `88f7d4d1c`.
- `build-plan-verify-holistic-1-4.md`: PASS over groups 1-6, at `88f7d4d1c`. Group 7 (challenge round 2, tasks 20 and 21) was added after it.
- Group 7 verify: `build-plan-verify-7-1.md`, PASS.

## Notes

- Mode: `Holistic`, attempt 5.
  - Judged against the working tree at `0731342e4`. `git status` shows changes only to the plan (the workflow ticked TASK 20 and TASK 21), `status.jsonl` and this report.
  - `tmp/bkit-diff-1208-record-each-workflow.md` gives only partial diff coverage. I read `git diff 88f7d4d1c HEAD` in full for the source changed since attempt 4, and read the rest from the code.
- Tests this verifier ran at `0731342e4`:
  - `pnpm exec vitest run` on the 9 vitest files that the plan's `DONE WHEN` and `TEST FIRST` fields name: `shared/chats.test.ts`, `workflow/run-facts.test.ts`, `workflow/workflows.test.ts`, `commands/lib.test.ts`, `ledgers/telemetry.test.ts`, `render/models.test.ts`, `commands/analysis.test.ts`, `commands/stats.test.ts` and `audits/hooks/session-rules-advisory.integration.test.ts`. Result: exit 0, 9 files passed, 888 tests passed.
  - `pnpm test:harvest`: exit 0, 82 passed, 0 failed.
  - `pnpm exec tsc --noEmit -p .`: exit 0.
- All three group 7 `TEST FIRST` names were found by exact name in their files: one in `chats.test.ts` and two in `run-facts.test.ts`. The 60 earlier names were confirmed in attempt 4, and no test file has lost a test since then.
- `Derived Test Matrix` rows 168-170 (tasks 20 and 21) each map to a test named in that task's `TEST FIRST`. Earlier attempts checked the rows for tasks 1-19.
- Test-first audit `build-tests-green-7-1.md` (read through the group 7 verify): `Enforced: true`, 0 gaps, 0 unproven.
  - Already landed: TASK 21's `a run naming no host still reports its Codex chat as matched at close`. The tests step's reason: `modelsBlock` already listed every host, Codex included, when no host was named, so the test checks that narrowing the list to Claude Code and Codex keeps the Codex match. No gap.
- Decision records:
  - TASK 21 was `Fixable: false`. `build-decision-1-3.md` holds the owner's answer (2026-12-13), "B, option 2", and the code follows it.
  - `build-decision-1-1.md` Q1 and Q2 are accepts that are no longer needed, because both TASK 4 tests pass. Assumed, not the owner's acceptance.
  - `build-decision-1-1.md` Q3 became TASK 11, and `build-decision-1-2.md` Q1 became TASK 12.
- `Documentation Updates`: both rows are done (`.bkit/core/.bkit/jsonl.md` and `.bkit/core/.bkit/workflows.md`). No doc described the old "list every host when none is named" fallback, so nothing went stale. No new error path was added.
- Group 7 added two `docs/deferrals.jsonl` rows. They are challenge round 2 security findings, deferred as `out-of-goal`. They belong to no plan task, so they are not gaps here.
- Out of scope, proposed separately, not gaps:
  - The `matched` definition in `jsonl.md` does not say that a run naming no host is matched only against Claude Code and Codex chats, which is the trade-off the owner accepted in `build-decision-1-3.md`.
  - No production code calls `claudeTranscripts` any more; only its tests do.
  - Still open from earlier attempts:
    - `jsonl.md` `context` describes the Antigravity peaks as transcript-only.
    - Concrete Example step 3 says "both entries per run", but `bkit stats` shows one row per run.
    - `linkOf` matches a fingerprint against the main chat id only.
    - Real-home counts remain in the tracked group 1 logs.

## Identified Gaps Log

None

