Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (the plan has 4 groups: tasks 1-5, 7-11, 12 and 6).

## Integration Gaps

2.

- Codex `Log key` in the § ReadGuard table: Task 1 (group 1) recorded that a Codex `spawn_agent` subagent's `PreToolUse` payload carries `agent_id`, and Task 4 (group 1) updated `.bkit/core/.codex/hooks/bkit-readguard.cjs`, added `a Codex subagent's read log is separate from its parent's`, and rewrote `.bkit/core/.bkit/providers.md:602` (§ ReadGuard **Gaps**) to say Codex payloads carry a subagent's own `agent_id` so its read log is separate. Nine lines above in the same section, the Codex row of the § ReadGuard table at `.bkit/core/.bkit/providers.md:593` (mirror `.bkit/providers.md:593`) still lists `Log key` as `` `session_id` `` only, contradicting line 602, the hook header and `readguard-payload.js:75`.
- `secretFileKind` / `mayNameKeyFile` ownership in the § Hooks shared-parts table: Task 2 (group 1) moved `secretFileKind`, `mayNameKeyFile` and their helpers out of `.bkit/core/hooks/guardrails-tiers.js` into `.bkit/core/hooks/shell-lex.js` (and Task 7 updated `guardrails-read.js:4` to name `shell-lex.js`), so no copy exists outside `shell-lex.js`. The shared-parts table at `.bkit/core/.bkit/providers.md:400` (mirror `.bkit/providers.md:400`) still lists `` `secretFileKind` over `mayNameKeyFile` `` under `guardrails-tiers.js` (`Holds`), while the `shell-lex.js` row at line 393 omits them. Both gaps are doc-only in `.bkit/core/.bkit/providers.md` (then re-rendered into `.bkit/providers.md` via `bkit upgrade`).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (holistic attempt 1): `CONCERNS`, 1 integration gap (the Cursor clause of the § Guardrails Destructive commands row, line 321), closed by `build-plan-gaps-remediate-holistic-1-1-log.md`.
- `build-plan-verify-holistic-1-2.md` (holistic attempt 2): `CONCERNS`, 1 integration gap (the Codex wording in § Rules-read advisory **Dedup scope**, line 452). Closed in commit `df7e80935`: line 452 now says "Codex reports the parent's `session_id` inside a subagent (its payload also carries the subagent's own `agent_id`, but this hook keys on `session_id` only), so a subagent can miss a startup advisory its parent already consumed. § GateGuard keys on `agent_id` and has no such limit." identically in `.bkit/core/.bkit/providers.md` and `.bkit/providers.md`, with `.bkit/version` updated.
- Group reports read as inputs: `build-plan-verify-1-1.md` (FAIL), `build-plan-verify-1-2.md` (FAIL), `build-plan-verify-2-1.md` (CONCERNS), `build-plan-verify-2-2.md` (PASS), `build-plan-verify-3-1.md` (PASS), `build-plan-verify-4-1.md` (FAIL), `build-plan-verify-4-2.md` (PASS).

## Notes

- Mode `Holistic`, judged against `tmp/bkit-diff-1290-guard-hooks-refused.md` (full feature diff, not marked `partial diff coverage`) and the worktree at `df7e80935`.
- Checks run in this verify: `pnpm exec vitest run` on `readguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `gateguard-claude.integration.test.ts`, `gateguard-parity.integration.test.ts`, `codex-hook-commands.integration.test.ts`, `guardrails-cursor.integration.test.ts` and `version-hashes.test.ts` (integration and unit tiers): 7 files, 735 tests passed, 0 failed. `node dist/cli.js check`: exit 0, `0 write(s) would occur`. `diff -u .bkit/core/.bkit/providers.md .bkit/providers.md`: only the managed marker line differs.
- `build-holistic-gate-1-2.md` ended with exit code 143 after `machine-lock` passed `TERM` during `bkit:gate:changed` (lock wait / signal, not a test failure).
- Every `Derived Test Matrix` row (14) is a named test in its task's `TEST FIRST` / `DONE WHEN`, and each exists and passes. The plan has no `Documentation Updates` section (`grep '^## Documentation Updates'` 0, `^## Context` 1). No task adds an error path (the hooks stay fail-open), so `docs/observability.md` does not apply. Every plan box is `[x]`.
- No `bkit-text-ceiling.json` change: none in `tmp/bkit-diff-1290-guard-hooks-refused.md`, and `git diff d470d0d3a HEAD --stat -- ':(glob)**/bkit-text-ceiling.json'` (from the `origin/dev` merge-base) is empty.
- Tasks 1-12 are judged satisfied; the two logged gaps are cross-group doc consistency gaps in `providers.md`, not missing task `DONE WHEN` deliverables. Decision records checked with `bkit decisions answers`: `build-decision-1-1.md` Q1 (`Accept`, `by: owner`, `assumed: false`); `build-decision-1-2.md` Q2, Q3, Q8 (`Fix now`, `by: owner` -> tasks 10, 11, 12), Q4-Q6 (`Fix now`, `by: headless` -> tasks 7, 8, 9), Q7 (`Accept`, `assumed: true` — assumed, not the owner's acceptance — no longer applies because Task 12 wrote and passed the Cursor subagent test); `build-decision-1-3.md` Q1 (`Accept`, `by: owner`, `assumed: false`, owner answer "177 A") accepts Task 6's live Antigravity `/swarm` `plan.json` check as fixture-proven only.
- Task 6's Claude plan-mode, Antigravity CLI two-call `.env` and Codex subagent live checks rest on the builder's `LIVE` line in `build-plan-tasks-4-log.md`; those host sessions could not be re-run here.
- No test-first audit report was supplied to this holistic step.
- Cross-group checks that hold: every `editTierGate` caller across all five host drivers passes `host`; `secretFileKind` is defined only in `.bkit/core/hooks/shell-lex.js` among sources and every guardrails and ReadGuard template splices `shell-lex.js` before `guardrails-tiers.js` / `readguard-engine.js`; Codex guardrails, ReadGuard and GateGuard all separate subagents by `agent_id`; Cursor guardrails, ReadGuard and GateGuard separate subagents by `conversation_id` / `session_id`; rendered mirrors have zero drift (`node dist/cli.js check`).
- Out-of-scope finds carried from attempts 1 and 2, not gaps (sensitive hook files outside the approved list, needing owner approval): `.bkit/core/.codex/hooks/bkit-rules.cjs:26-27` repeats "no agent id" in its header comment, and `.bkit/core/.cursor/hooks/bkit-gateguard.cjs:15-16` still says "Cursor's payload carries no subagent marker".
- Observation carried from attempts 1 and 2, not a gap: `.bkit/version` still holds the pre-change hash for `.cursor/hooks/bkit-readguard.cjs` after the hand copy under Sensitive-file change (9).

## Identified Gaps Log

INTEGRATION: TASK 1 (group 1, Codex probe) and TASK 4 (group 1, Codex subagent ReadGuard) leave `.bkit/core/.bkit/providers.md:593` (and its mirror `.bkit/providers.md:593`), the Codex row of the § ReadGuard table, listing `Log key` as `session_id` only, while line 602 under **Gaps** right below it says Codex payloads carry a subagent's own `agent_id` so its read log is separate, `.bkit/core/.codex/hooks/bkit-readguard.cjs` says keyed by `(session_id, agent_id when present)`, and `readguard-payload.js:75` passes `payload.agent_id` to `repeatReadAdvice`; update the Codex `Log key` cell to `` `session_id` + `agent_id` `` (matching Claude at line 592) and re-render the mirror through `bkit upgrade` — Fixable: true
INTEGRATION: TASK 2 (group 1) moved `secretFileKind`, `mayNameKeyFile` and their helpers out of `.bkit/core/hooks/guardrails-tiers.js` into `.bkit/core/hooks/shell-lex.js` (and TASK 7 fixed `guardrails-read.js:4` to name `shell-lex.js`), but `.bkit/core/.bkit/providers.md:400` (and its mirror `.bkit/providers.md:400`), the `guardrails-tiers.js` row of the § Hooks shared-parts table, still lists `secretFileKind` over `mayNameKeyFile` in its Holds column while the `shell-lex.js` row at line 393 omits them; move `secretFileKind` over `mayNameKeyFile` from the `guardrails-tiers.js` Holds cell to the `shell-lex.js` Holds cell and re-render the mirror through `bkit upgrade` — Fixable: true
