Verdict: CONCERNS
Failures: 1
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

1.

- Codex subagent wording in the rules-hook **Dedup scope** paragraph: Task 1 (group 1) recorded that a Codex `spawn_agent` subagent's `PreToolUse` payload carries its own `agent_id`, and Task 4 (group 1) rewrote the § GateGuard Codex line to say the keys use it and removed the "On Codex and Cursor a subagent … gets no checklist" limit. `.bkit/core/.bkit/providers.md:452` (mirror `.bkit/providers.md:452`) still says Codex subagent payloads carry "no agent id" and that "§ GateGuard records the same limit", so the provider guide contradicts its own probe row and points at a limit that is gone. The rules hook's behaviour is unchanged and still true: `.bkit/core/.codex/hooks/bkit-rules.cjs:61-65` dedups on `payload.session_id` only. The fix is doc-only in `providers.md` (source, then the mirror through `bkit upgrade`).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (holistic attempt 1): `CONCERNS`, 1 integration gap (the Cursor clause of the § Guardrails Destructive commands row, line 321). `build-plan-gaps-remediate-holistic-1-1-log.md` reworded it; this attempt finds it closed: line 321 now says "Codex on the session plus the `agent_id` its subagent payloads carry, and Cursor, Antigravity and OpenCode give each subagent its own session or conversation id", identically in source and mirror.
- Attempt 1 listed line 452 as an out-of-scope find. This attempt logs it as an integration gap instead, because this feature's own edits (Task 1's probe row and Task 4's § GateGuard rewrite) are what made that paragraph contradict the guide and its cross-reference dangle; it is not a pre-existing defect.
- Group reports read as inputs: `build-plan-verify-1-1.md` (FAIL), `build-plan-verify-1-2.md` (FAIL), `build-plan-verify-2-1.md` (CONCERNS), `build-plan-verify-2-2.md` (PASS), `build-plan-verify-3-1.md` (PASS), `build-plan-verify-4-1.md` (FAIL), `build-plan-verify-4-2.md` (PASS).

## Notes

- Mode `Holistic`, judged against `tmp/bkit-diff-1290-guard-hooks-refused.md` (full feature diff, not marked `partial diff coverage`) and the worktree at `16f682d5c`. The only change since holistic attempt 1 is the remediation commit (`providers.md` line 321 in source and mirror, plus the `.bkit/version` hash).
- Checks run in this verify: `pnpm bkit:test:file` on `readguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `guardrails-tiers.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `gateguard-claude.integration.test.ts`, `gateguard-parity.integration.test.ts`, `gateguard-cursor.integration.test.ts`, `gateguard-opencode.test.ts` and `codex-hook-commands.integration.test.ts`: 11 files, 1057 tests passed, none failed. `node dist/cli.js check`: exit 0, `0 write(s) would occur`. `build-holistic-gate-1-1.md` ends `[bkit:gate:changed] every stage passed` (that file is truncated; its dropped lines were not read).
- Every `Derived Test Matrix` row (14) is a named test in its task's `TEST FIRST` / `DONE WHEN`, and each exists and passes. The plan has no `Documentation Updates` section (`grep '^## Documentation Updates'` 0, `^## Context` 1). No task adds an error path (the hooks stay fail-open), so `docs/observability.md` does not apply. Every plan box is `[x]`.
- No `bkit-text-ceiling.json` change: none in the run diff, and `git diff` from the dev merge-base `b568102ff` over `:(glob)**/bkit-text-ceiling.json` is empty (the `main...HEAD` hit on `scripts/gate/bkit-text-ceiling.json` comes from dev history, not this feature).
- Tasks 1-12 are judged satisfied on the same evidence as holistic attempt 1; the one gap is cross-group doc consistency, not a task `DONE WHEN`. Decision records: `build-decision-1-1.md` (plan review, Q149 A, Q150 A); `build-decision-1-2.md` (owner "Q162 B, Q163 B, Q164 B", sending the group 1 gaps to tasks 7-12; its Q7 accept-unwritten answer shows `assumed: true` per attempt 1 — assumed, not the owner's acceptance — and no longer applies, because Task 12 wrote the test); `build-decision-1-3.md` Q1 (owner "177 A", `assumed: false`) accepts Task 6's live `/swarm` check as fixture-proven only.
- Task 6's Claude plan-mode, Antigravity two-call `.env` and Codex subagent live checks rest on the builder's `LIVE` line in `build-plan-tasks-4-log.md`; I could not re-run those host sessions.
- No test-first audit report was supplied to this holistic step.
- Cross-group checks that hold: the `editTier` / `editTierGate` signature matches across every host driver; the Codex guardrails, ReadGuard and GateGuard keys all use `dedupKey(session_id, agent_id)`; every guardrails and ReadGuard bundle splices `shell-lex.js` before its callers; the hook mirrors match their templates (`bkit check`); `providers.md` source and mirror are identical over lines 300-620.
- Out-of-scope finds, not gaps (each needs owner approval, because the hook files are sensitive and outside the approved list): `.bkit/core/.codex/hooks/bkit-rules.cjs:26-27` repeats the "no agent id" reason in its header comment, and `.bkit/core/.cursor/hooks/bkit-gateguard.cjs:15-16` still says "Cursor's payload carries no subagent marker".
- Observation carried from attempt 1, not a gap: the `.bkit/version` hash for `.cursor/hooks/bkit-readguard.cjs` is still the pre-change file's hash after the hand copy under Sensitive-file change (9).

## Identified Gaps Log

INTEGRATION: TASK 1 (group 1, Codex probe) and TASK 4 (group 1, § GateGuard Codex lines) leave `.bkit/core/.bkit/providers.md:452` (and its mirror `.bkit/providers.md:452`), the **Dedup scope** paragraph of the rules-hook section, saying "Codex reports the parent's `session_id` inside a subagent, and no agent id, so a subagent can miss a startup advisory its parent already consumed. § GateGuard records the same limit." — § Subagent payload probes (line 574) and the § GateGuard Codex line (line 503) now record that a Codex subagent's `PreToolUse` payload carries `agent_id`, and Task 4 removed the limit from § GateGuard (its Codex line now says the dedup keys use `agent_id`, and the "On Codex and Cursor a subagent … gets no checklist" sentence is gone), so the provider guide contradicts itself and cross-refers to a limit that no longer exists; the behaviour itself still holds, because `.bkit/core/.codex/hooks/bkit-rules.cjs:61-65` dedups on `payload.session_id` only; reword the sentence to that code fact (the rules hook keys on the session only, so a subagent sharing its parent's `session_id` can miss the startup advisory), drop "§ GateGuard records the same limit", and re-render the mirror through `bkit upgrade` — Fixable: true
