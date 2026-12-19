Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Mode `Group`, judged against `build-diff-1-1.md` and the codebase at `8b1908950` plus the working tree. `build-brief-1-1.md` and `build-brief-1-2.md` are identical and have no `Deviations`. No `build-decision-*.md`, earlier `build-plan-verify-1-*.md` or `build-plan-gaps-remediate-1-*-log.md` exists.
- Checks run (temp `HOME`, load waited below 10): `vitest run` on `chats.test.ts`, `run-facts.test.ts`, `telemetry.test.ts`, `compaction-parity.test.ts`: 4 files, 491 tests passed. `workflows.integration.test.ts -t "Codex chat writes a codex context block"`: 1 passed. `workflows.test.ts -t "context peaks|a Codex close started from a Claude Code shell"` run from a scratch cwd (because of the outbox leak below): 9 passed. `pnpm test:harvest`: 87 passed, exit 0. `node dist/cli.js check`: exit 0, no drift lines. `dist/` holds `packedVarints`, `codexThreadId` / `orchestratorOnly` / the untimed-subagent line and `"codex"` in `telemetry.js`, and is newer than its sources. `.bkit/jsonl.md` and `.bkit/providers.md` equal their `.bkit/core/.bkit/` sources except the managed marker. Language-server diagnostics on `run-facts.ts`: none.
- TASK 1: satisfied (packed and cut-short runs, unpacked test green, `modelsBlock` packed test, `test:harvest`; `docs/observability.md` and the `chat` row reworded).
- TASK 2: not satisfied; three gaps below. All eight `TEST FIRST` tests exist and pass, and the other DONE WHEN bullets hold. The "subagent started before the run counts" behaviour holds in code (`callsInRun` filters per call; Antigravity `canLink` uses `mtime`), but the planned tests do not exercise it.
- TASK 3: satisfied, including the real-CLI close with temp `HOME`, temp `CODEX_HOME`, the other four `HOST_CHAT_VARS` removed and a `0700` hook-record dir under a private `TMPDIR`.
- TASK 4: satisfied as of now; fixing the `jsonl.md` gap needs the re-render again.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- Plan currency (`build-plan-current.md`, `CONCERNS`, TASK 2 and TASK 3 `Reword`): the brief kept both edits. The `jsonl.md` Cursor clause was not duplicated (it is unchanged). The TASK 3 Cursor-row note in `providers.md` § Per-surface compaction behaviour now sits beside `§ Verified host limitations`; the brief directs it, so it is no gap here.
- `docs/failures.jsonl` already holds an uncommitted row `workflows-test-leaks-bkit-outbox-into-cwd` (a `workflows.test.ts` run leaves `bkit-outbox/` at the checkout root), written before this step started; not written by this verify.

## Identified Gaps Log

Gaps: 3
TASK 2: `agentContextBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` — `pickWithFallback` fallback loop (`:1231-1240`) stores a Claude Code fallback block holding only `orchestrator` in `fallbackUnreadable` (hasAgents false, first slot wins), so when the primary Antigravity / OpenCode / Codex host gives no block, a later named non-Claude host that gives an unreadable-only block (`byAgent: {}` with compaction counts) loses to the orchestrator-only Claude Code block; before this change that non-Claude block was returned. This contradicts the UPDATE field ("a Claude Code block holding only `orchestrator` is returned only when no other candidate host gives a block, so today's fallback order is unchanged"); the final host loop (`orchestratorOnlyBlock`) handles it, the `pickWithFallback` loop does not, and no test covers the case — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock records OpenCode subagent peaks by agent type beside the orchestrator across the run's named chats` and `agentContextBlock records Antigravity subagent peaks by agent type beside the orchestrator across the run's named chats` — DONE WHEN bullet 1 and the Derived Test Matrix OpenCode row ("a subagent that started before the run counts only its calls inside it") are not exercised: every `opencodeDbFile` session is created at `T0` (the run start) with no call before it, and every Antigravity subagent starts at `T0 + 500`; only the after-run exclusion is tested — Fixable: true
TASK 2: `.bkit/core/.bkit/jsonl.md` (and re-rendered mirror `.bkit/jsonl.md`) `outcome` row `context?` field repeats a phrase: "Antigravity's `conversations/<conversationId>.db` or Antigravity's `conversations/<conversationId>.db` or `brain/<conversationId>/...`"; the UPDATE wording is otherwise present, then TASK 4's re-render must run again — Fixable: true
