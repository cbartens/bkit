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

- Cursor's subagent hold wording in § Guardrails: Task 4 (group 1) rewrote the Refused once sentence of the Destructive commands row while Cursor was still unprobed, and wrote "Cursor on the session because its payloads carry no agent id". Task 11 (group 2) then recorded that a Cursor `Task` subagent's calls carry their own `conversation_id` / `session_id`, and Task 12 (group 3) updated the Cursor dedup line and § ReadGuard Gaps to say the session key already separates a subagent. The row at `.bkit/core/.bkit/providers.md:321` (mirror `.bkit/providers.md:321`) still implies a Cursor subagent shares its parent's hold, so the provider guide now contradicts itself on one fact. The code is consistent: `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` keys on `session_id || conversation_id`, and `guardrails-cursor.integration.test.ts` `a subagent's first cat .env is held after the parent's hold` passes.

## Previously Attempted

None (first holistic attempt). Group verify reports read as inputs: `build-plan-verify-1-1.md` (FAIL), `build-plan-verify-1-2.md` (FAIL), `build-plan-verify-2-1.md` (CONCERNS), `build-plan-verify-2-2.md` (PASS), `build-plan-verify-3-1.md` (PASS), `build-plan-verify-4-1.md` (FAIL), `build-plan-verify-4-2.md` (PASS). Their gaps were carried into fix tasks 7 to 12 or accepted by the owner, as below.

## Notes

- Mode `Holistic`, judged against `tmp/bkit-diff-1290-guard-hooks-refused.md` (full feature diff, not marked `partial diff coverage`; no `bkit-text-ceiling.json` change) and the worktree at `c139f62c1`.
- Checks run in this verify: `pnpm bkit:test:file` on `readguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `guardrails-tiers.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `gateguard-claude.integration.test.ts`, `gateguard-parity.integration.test.ts`, `gateguard-cursor.integration.test.ts`, `gateguard-opencode.test.ts`, `codex-hook-commands.integration.test.ts` and `.bkit/core/engine/install/shell-permissions.test.ts`: exit 0, 12 files, 1094 tests passed. A verbose re-run of `gateguard-claude.integration.test.ts` and `codex-hook-commands.integration.test.ts` (40 passed) lists `plan-mode write under ~/.claude/plans is not held`, `other out-of-repo edits are still held once`, `a subagent's first cat .env is held after the parent's hold` and `the parent's identical retry still runs` by name. `node dist/cli.js check`: exit 0, `0 write(s) would occur`.
- Every `Derived Test Matrix` row (14) is a named test in its task's `TEST FIRST` / `DONE WHEN`, and each exists and passes. The plan has no `Documentation Updates` section. No task adds an error path (the hooks stay fail-open), so `docs/observability.md` does not apply.
- Task 1: all three facts are now in `.bkit/core/.bkit/providers.md` § Subagent payload probes with host versions (Codex CLI 0.179.0; Antigravity App 2.41.3 path, via Task 10; Cursor.app 3.36.4 with payloads reporting `cursor_version` `"headless"`, via Task 11). Its group 1 gaps went to fix tasks 10 and 11 under `build-decision-1-2.md` Q2 and Q3 (owner, Fix now).
- Task 2: `secretFileKind` and its helpers are defined only in `.bkit/core/hooks/shell-lex.js` among sources (`git grep -l 'function secretFileKind'`: the other hits are rendered mirrors, an old-version fixture and plan logs). The engine loader `loadHookRuntime` in `.bkit/core/engine/install/shell-permissions.ts` splices `shell-lex.js` before `guardrails-tiers.js`, so the move breaks no caller. The `.env.example` gap went to Task 7 (Q4).
- Task 3: `editTier` takes `host`, and every `editTierGate` caller passes a host (Claude/Cursor driver, Codex `"codex"`, Antigravity `"antigravity"`, OpenCode `"opencode"`). The Antigravity branch was added by Task 10 and the named test by Task 8 (Q5).
- Task 4: the parent-retry test gap went to Task 9 (Q6).
- Task 5: its test now exists and passes through Task 12 (Q8, owner, Fix now). The Cursor probe showed the existing key already separates a subagent, so no Cursor code changed. `build-decision-1-2.md` Q7 (accept the test unwritten) shows `assumed: true` (assumed, not the owner's acceptance), but it no longer applies, because the test was written.
- Task 6: the live Antigravity `/swarm` `plan.json` check is accepted by `build-decision-1-3.md` Q1 (`Accept`, `by: owner`, `assumed: false`, owner answer "177 A"; `docs/decisions.jsonl` row `1290-guard-hooks-refused-accepted-task-6-antigravity-swarm-live-check`). The Claude plan-mode, Antigravity two-call `.env` and Codex subagent live checks rest on the builder's `LIVE` log line in `build-plan-tasks-4-log.md`; I could not re-run those host sessions.
- No test-first audit report was supplied to this holistic step. The group verify reports handled each group's report.
- Cross-group checks that hold: the `editTier` / `editTierGate` signature is the same across all host drivers; the Codex hold, ReadGuard and GateGuard keys all use `dedupKey(session_id, agent_id)`; every guardrails and ReadGuard bundle splices `shell-lex.js`; and the hook mirrors match their templates (`bkit check`).
- Observation, not a gap (no DONE WHEN names it): the `.bkit/version` hash for `.cursor/hooks/bkit-readguard.cjs` (`d4564a15…`) is still the pre-change file's hash, while the current file hashes to `e0e0576c…`, because the hand copy under Sensitive-file change (9) touched text the upgrade does not rewrite. `uninstall` in this repo would treat that file as consumer-modified.
- Out-of-scope finds, not gaps, to propose separately (both need owner approval, because the hook files are sensitive and outside the approved list):
  - `.bkit/core/.cursor/hooks/bkit-gateguard.cjs:15-16` still says "Cursor's payload carries no subagent marker", the same stale fact that change (8) fixed in the Cursor ReadGuard header.
  - `.bkit/core/.codex/hooks/bkit-rules.cjs:26-27` and `.bkit/core/.bkit/providers.md:452` (§ Dedup scope) still say Codex subagent payloads carry "no agent id". Line 452 also says "§ GateGuard records the same limit", which § GateGuard no longer does. Nobody has checked whether the Codex `SessionStart` payload in a subagent carries `agent_id`.

## Identified Gaps Log

INTEGRATION: TASK 4 (group 1) and TASK 12 (group 3) leave `.bkit/core/.bkit/providers.md:321` (and its mirror `.bkit/providers.md:321`), the Refused once sentence of the § Guardrails Destructive commands row, saying "Cursor on the session because its payloads carry no agent id", which implies a Cursor subagent shares its parent's hold; Task 11's probe recorded at line 576 and Task 12's Cursor dedup line at 505 say a Cursor `Task` subagent's calls carry their own `conversation_id` / `session_id` (plus `parent_agent_id`), so the session key already gives it its own hold; reword the Cursor clause to match (group Cursor with Antigravity and OpenCode, which give each subagent its own conversation or session) and re-render the mirror through `bkit upgrade` — Fixable: true
