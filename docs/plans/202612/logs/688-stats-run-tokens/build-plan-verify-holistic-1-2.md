Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (`TASK GROUP 1: Five-host subagent context peaks`, TASKS 1-4; `TASK GROUP 2: Challenge round 1 findings`, TASKS 5-9).

## Integration Gaps

0.

- TASK 6's descendants filter (`isDescendant`, `.bkit/core/engine/commands/workflow/run-facts.ts:1092-1101`) sits inside TASK 2's member loop. It keeps TASK 2's root-skip rule (a root the run does not name while it names a member is left out) and leaves the orchestrator path (`entrySessions`, `peakBySession`, the `recommend-once` counts) unchanged. Every TASK 2 and TASK 3 test still passes unchanged, including `agentContextBlock files a named OpenCode fork's other children as subagents and leaves its unnamed root out` and the Codex tests. Group 2 changed no group 1 test line: the only removed test line since `129346fb6` is the `vitest` import, which gained `beforeEach`.
- TASK 6's `Member.parent` (`.bkit/core/engine/shared/chats.ts:119`) is filled for Codex, Antigravity and OpenCode in `groupByRoot` and for Claude Code in `listClaude`; TASK 9's test proves the Claude Code fill. Outside `chats.ts`, the only engine reader of `members` is `hostContextBlock`. `scripts/harvest/bkit-harvest.mjs` (`listHost`, `:2506-2524`) reads `readChatSync` `main` and `subs` and never `members`, so it needed no edit.
- TASKS 7 and 8 share one `agentKey` (`run-facts.ts:1061-1067`) used by both the Claude Code branch and the member branch. A Claude Code subagent named `orchestrator` now lands under `unknown`, so `orchestratorOnly` and `hasAgents` (TASK 2) see it as a subagent entry, which TASK 7's planned test asserts.
- TASK 3's `codex` host, TASK 2's fallback order and `CONTEXT_HOSTS` in `.bkit/core/engine/ledgers/telemetry.ts` still agree: the real-CLI Codex close writes a row that `validate` accepts.
- TASK 4's rebuilt `dist/` holds the group 2 code (`isDescendant`, `agentKey` with `in Object.prototype`, the updated doc comment, `parent: sessionId`), and was committed with its sources. `.bkit/jsonl.md` and `.bkit/providers.md` equal their `.bkit/core/.bkit/` sources except for the managed marker line.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, 0 gaps, Tasks 1-4. It ran before group 2 was added, so it covered one group.
- Group 1: `build-plan-verify-1-1.md` (`CONCERNS`, 3 TASK 2 gaps, fixed per `build-plan-gaps-remediate-1-1-log.md`) and `build-plan-verify-1-2.md` (`PASS`, Tasks 1-4).
- Group 2: `build-plan-verify-2-1.md` (`CONCERNS`, 3 gaps on TASKS 6-8, fixed per `build-plan-gaps-remediate-2-1-log.md`), `build-plan-verify-2-2.md` (`CONCERNS`, 1 TASK 6 gap, answered by adding TASK 9 under `build-decision-1-2.md` Q2) and `build-plan-verify-2-3.md` (`PASS`, Tasks 5-9).

## Notes

- Mode `Holistic`, judged against `tmp/bkit-diff-688-stats-run-tokens.md` (22 files, equal to `git diff --stat f3d5534aa..HEAD` outside `docs/plans`) and the codebase at `0ea4a7264`. The diff has no `partial diff coverage` note. `scripts/gate/bkit-text-ceiling.json` is unchanged over `f3d5534aa..HEAD`.
- Checks run, each with a temporary HOME:
  - `vitest run` on `chats.test.ts`, `run-facts.test.ts`, `telemetry.test.ts` and `compaction-parity.test.ts`: 4 files, 501 tests passed.
  - `workflows.integration.test.ts -t "Codex chat writes a codex context block"`: 1 passed. This run started at a 1-minute load of 10.41, because I ran `uptime` in the same command instead of first on its own, which broke the run rule. The test passed.
  - `workflows.test.ts -t "context peaks|a Codex close started from a Claude Code shell"`, run from a scratch folder at load 9.97: 9 passed, and no `bkit-outbox/` appeared in the checkout.
  - `pnpm test:harvest` at load 8.64: 87 pass, 0 fail.
  - `pnpm exec tsc --noEmit -p .` exited 0. `node dist/cli.js check` exited 0 with no drift lines, and `git status` shows only this report and the run's `status.jsonl`.
- TASKS 1-9: every `DONE WHEN` holds, and every `TEST FIRST` test exists by exact name and passes. That is 16 in group 1, 5 in group 2, and the remediation tests from both groups.
- Derived Test Matrix: all 22 rows map to an existing, passing test that a task names. As in holistic attempt 1, the TASK 3 `contextSource` row and the rows for TASKS 5-9 are named in `TEST FIRST`, while `DONE WHEN` states the behaviour. That is no gap.
- Manager direction 1: TASKS 6, 7 and 8 name all four hosts, and each host has a test. The `parent` fill is tested for Claude Code by TASK 9's `listChatsSync` test, and for Codex, Antigravity and OpenCode through the `agentContextBlock` tests. The `orchestrator` and `Object.prototype` names are tested on OpenCode, Claude Code, Codex and Antigravity. Manager direction 2: the comment above `agentContextBlock` (starting at `run-facts.ts:1187`, and the same text in `dist/`) states the descendants rule ("Unnamed siblings and their children are left out"). It also files the reserved `orchestrator` and `Object.prototype` property names under `unknown`.
- Documentation Updates: every row is done. That covers `docs/data-schema.md` row `Outcome context`, both `docs/observability.md` edits, the `.bkit/core/.bkit/jsonl.md` `chat` and `outcome` rows (with the descendants rule and the reserved key), both `.bkit/core/.bkit/providers.md` rows and the five `688-*` decision rows.
- Decisions: under `build-decision-1-1.md` Q1 (owner answered B, fix now), TASK 6 narrows the plan's Acceptance Edge Case row "A child session that the run does not name ... Counted as a subagent" to descendants of the run's chats. The plan text was not edited, and that is no gap. `build-decision-1-2.md` Q2 has no owner answer in the file; the run took its default B (fix now) by adding TASK 9. That answer was assumed and is not the owner's acceptance, though it accepts no gap.
- Test-first audit: none was supplied to this step. The group reports `build-tests-green-1-2.md` and `build-tests-green-2-3.md` read `Enforced: true`, `Gaps: 0`, `Unproven: 0`. Per `build-plan-verify-2-3.md`, the `Already landed` entry is TASK 9's test, because `listClaude` already set `parent`.
- Out of scope, proposed separately: `docs/deferrals.jsonl` still holds the OPEN LOW row `688-stats-run-tokens-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-1061-91c63f4f` (a subagent named `orchestrator` merges into `byAgent.orchestrator`). TASK 7 fixed that behaviour, so the row could be closed before ship. Its sibling row `...-telemetry-ts-2179-d0d3d79b` (`validate` does not bound `byAgent` keys) is still open work and is not covered by any task.

## Identified Gaps Log

None

