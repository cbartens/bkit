Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of 6 (the plan has 6 groups: group 1 tasks 1-5, group 2 task 11, group 3 tasks 6-10, group 4 task 12, group 5 tasks 13-17, group 6 tasks 18-19).

## Integration Gaps

2 integration gaps, both `Fixable: true`:

1. The context reader uses the inherited Claude Code chat. This is TASK 6 and TASK 14 (host detection) against TASK 5 and TASK 18 (the close's context reader). The close builds `outcome.context` from `claudeTranscripts(process.env)`, which reads `CLAUDE_CODE_SESSION_ID` directly, instead of from `hostChat`. A Codex, Cursor, OpenCode or Antigravity run started from a Claude Code shell therefore gets `outcome.models` naming its own host and `outcome.context` naming `claude-code`, filled from the outer chat's subagents. The plan's edge case says that the inherited id is ignored.
2. The definition of `matched` is out of date. This is TASK 10 (`jsonl.md`) against TASK 17 (`linkOf`). `.bkit/core/.bkit/jsonl.md:152` still says `matched` means "linked by repo, issue and time". After TASK 17, `matched` also needs a start of the run's workflow inside the run.

Checked and consistent across groups:

- Start to close:
  - `recordChat` (`workflows.ts:243`) and the close's `modelsBlock` call (`workflows.ts:1626`) both use `hostChat`, which includes TASK 14's ancestry rule.
  - `runHosts` and `runChats` read the same `session` rows that `recordChat` writes.
- TASK 18 scoping:
  - `modelsBlock` lists only `namedHosts` (`run-facts.ts:744-761`).
  - `agentContextBlock` opens another host only when `hosts` names it (`run-facts.ts:595`, `:610`, `:617`, `:622-623`).
- TASK 13 and TASK 19 fail-open paths:
  - `hostContextBlock` logs and continues on a listing or reading error (`run-facts.ts:540-551`).
  - The log text matches `docs/observability.md:128-129`.
- TASK 17 and the harvest: `chatRuns` stays in `shared/chats.ts` for `scripts/harvest/bkit-harvest.mjs`, and `linkOf` uses `chatStarts`.
- `dist/`: the last commit that touched each of `run-facts`, `workflows`, `chats`, `models`, `telemetry`, `analysis`, `stats` and `lib` also touched its `dist/*.js`. `runHosts` and `agyMetaOrNull` are present in `dist/`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: CONCERNS, 2 integration gaps (Antigravity context roots; stale `agentContextBlock` comment), both closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md`: PASS over groups 1-4 (tasks 1-12). Groups 5 and 6 (tasks 13-19, challenge round 1 findings) were added after it.
- Group verify reports read: `build-plan-verify-1-1.md` to `build-plan-verify-6-2.md`; remediation logs `build-plan-gaps-remediate-{1,2,3,5,6}-1-log.md`.

## Notes

- Mode: `Holistic`, attempt 3.
  - Judged against the working tree. Engine sources are unchanged since `1c6b532d7` (group 6 remediation). Later commits (`ecd860f54`, `bf5d73efa`) touch only plan logs and `status.jsonl`.
  - `tmp/bkit-diff-1208-record-each-workflow.md` gives partial diff coverage: the 20 largest of 189 files. The rest was read from the code.
- Test runs disclosed:
  - This verifier started one background run, which a machine restart stopped. It covered the 9 vitest files that the plan's `DONE WHEN` / `TEST FIRST` fields name, plus `scripts/harvest/bkit-harvest.test.mjs` and `tsc --noEmit`. It produced no result, and its logs were lost with the scratchpad.
  - On the coordinator's instruction, this report is completed from evidence already collected. No test result here comes from this verifier.
  - Latest recorded runs at the same or nearly the same source:
    - Group 6 attempt 2 (`build-plan-verify-6-2.md`, at `1c6b532d7`): `run-facts.test.ts` + `chats.test.ts` 102 passed, and `tsc --noEmit` exit 0.
    - Group 5 attempt 2: `harvest` 82 passed, and the TASK 13 `workflows.test.ts` test passed.
    - Holistic attempt 2 (at `bafa158e2`): `lib`, `telemetry`, `models`, `analysis`, `stats`, the full `workflows.test.ts` and `session-rules-advisory.integration.test.ts` all passed.
  - Not re-run since group 6 edited `workflows.ts` (it now passes `runHosts`): the full `workflows.test.ts`, which holds the tests named by TASK 6 and TASK 9. The TASK 18 execution log reports that the workflows tests pass after the TASK 18 change, but not after the remediation commit. There is no group gate after the last group, so the holistic gate covers this file.
- All 60 `TEST FIRST` test names in the plan were found by exact name in their files (`grep -F`).
- Every `Derived Test Matrix` row maps to a test in its task's `TEST FIRST`. Attempts 1-2 checked rows for tasks 1-12, and group 5/6 verifiers checked rows for tasks 13-19.
- Task judgement:
  - Every task's own `DONE WHEN` is met on the recorded evidence, so tasks 1-19 are named on the `Tasks` line.
  - The two integration gaps fall between tasks, not inside one `DONE WHEN`. Gap 2 is the exception: it breaks TASK 10's "docs match the fields written", which held when TASK 10 landed and broke when TASK 17 changed `linkOf`. It is logged as an integration gap, not as a TASK 10 failure.
- `Documentation Updates`:
  - Both rows are done (`.bkit/core/.bkit/jsonl.md` `outcome.models` and `platform` `unknown`; `.bkit/core/.bkit/workflows.md:311` `session` row).
  - `docs/observability.md` lists the close's per-host log lines.
- Decision records:
  - `build-decision-1-1.md` Q1/Q2 accepts are no longer needed, because both TASK 4 tests passed in later full runs. Assumed, not the owner's acceptance.
  - Q3 became TASK 11. `build-decision-1-2.md` Q1 became TASK 12.
  - No record covers groups 5 or 6.
- Test-first audits (`build-tests-green-5-2.md`, `build-tests-green-6-2.md`) were read through the group verify reports, not supplied directly to this step. The `Already landed` entries, both TASK 19 tests, passed because group 5's `headOf` try/catch already covered them. No `Taken over`, `Unproven` or `Updated tests` entries. No gap.
- Out of scope, proposed separately, not gaps:
  - `.bkit/core/.bkit/jsonl.md:152` `context` still describes the Antigravity peaks as read from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` only. That text predates the branch (`883b307cb`). Since TASK 5, the reader is `shared/chats.ts`: the `.db` first, then the transcript, across three roots.
  - When every `session` row of a run is `unknown`, `modelsBlock` still lists every host and copies their databases (noted by group 6 attempt 2).
  - Still open for the owner from attempts 1-2: Concrete Example step 3 says "both entries per run", but TASK 10 shows one row per run. `linkOf` matches a `session` fingerprint against the main chat id only. Real-home counts remain in tracked group 1 logs.

## Identified Gaps Log

INTEGRATION: the close's context reader still takes the inherited Claude Code chat that host detection ignores (TASK 6 and TASK 14 in groups 3 and 5 against TASK 5 and TASK 18 in groups 1 and 6). `closeWorkflow` (`.bkit/core/engine/commands/workflow/workflows.ts:1607-1617`) passes `claudeTranscripts(process.env)`, which returns `CLAUDE_CODE_SESSION_ID` unconditionally (`run-facts.ts:319-321`), while `modelsBlock` gets `hostChat(process.env)`. For a Codex, Cursor, OpenCode or Antigravity run started from a Claude Code shell, `agentContextBlock` (`run-facts.ts:606-611`) takes the `sessionId` branch first. It reads the outer Claude chat's subagent calls in the run window and writes `outcome.context.host: "claude-code"`, and its `hosts` gate treats Claude Code as the closing chat. An Antigravity run's own `conversationId` is never reached. The same `outcome` row then names `codex` in `models` and `claude-code` in `context`, against the edge case "the inherited `CLAUDE_CODE_SESSION_ID` is ignored". Fix: build the context source from `hostChat(process.env)`, with `sessionId` only when it returns `claude-code` and `conversationId` only when it returns `antigravity`, and add a test for a Codex close with an inherited Claude id. — Fixable: true
INTEGRATION: `.bkit/core/.bkit/jsonl.md:152` (written by TASK 10 in group 3) still defines `source` `matched` as "a chat linked by repo, issue and time". After TASK 17 (group 5), `linkOf` in `.bkit/core/engine/shared/chats.ts` marks a chat `matched` only when it starts the run's workflow for the run's issue, in the run's repo, at a time inside the run. The doc therefore still describes the rule that TASK 17 removed, so TASK 10's DONE WHEN "the docs match the fields written" no longer holds. Fix: reword the `matched` clause to name the workflow-start condition, then refresh the installed `.bkit/jsonl.md` with `bkit upgrade`. — Fixable: true
