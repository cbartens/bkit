Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 5, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-2-1.md`: CONCERNS, 3 gaps (TASK 6 stale `agentContextBlock` comment, TASK 7 Codex and Antigravity untested, TASK 8 Antigravity untested), all `Fixable: true`.
- `build-plan-gaps-remediate-2-1-log.md`: PASS, fixed 3. This attempt confirms all three fixes in `build-diff-2-2.md`.

## Notes

- Judged against `build-diff-2-2.md` (the group's commits through `ecc39cbca`). Briefs `build-brief-2-1.md` and `build-brief-2-2.md` are identical and carry no `Deviations`.
- TASK 5 satisfied: describe-level `beforeEach` `vi.stubEnv("CODEX_HOME", tmp())` (`run-facts.test.ts:845-850`). Every test that names a Codex thread inside the describe stubs its own temporary `CODEX_HOME`. The only `codexThreadId` outside it (`:3026`) is a pure `contextSource` assertion that opens no store. The fallback test ran in about 6ms.
- TASK 6: decision `build-decision-1-1.md` Q1, where the owner answered B (fix now). Manager direction 2 is met: the comment above `agentContextBlock` (`run-facts.ts:1187-1200`, and in `dist/`) now states the descendants rule ("each descendant of those chats ... Unnamed siblings and their children are left out") and files the reserved `orchestrator` and `Object.prototype` names under `unknown`. The `isDescendant` filter (`run-facts.ts:1091-1104`), the `jsonl.md` source and mirror (line 154, identical), and the harvest (`pnpm test:harvest` 87 pass, 0 fail) all meet the DONE WHEN. One gap is left open: the Claude Code `parent` fill has no test (manager direction 1). It is logged below.
- TASK 7 satisfied: `agentKey` (`run-facts.ts:1061-1067`) is now tested on all four hosts: OpenCode and Claude Code (planned test, including the `hasAgents` no-fallback case), Codex (`agentContextBlock files a Codex subagent named orchestrator under unknown`) and Antigravity (`agentContextBlock files Antigravity subagents named orchestrator or after an Object.prototype property under unknown without polluting built-ins`). `jsonl.md` names the reserved key beside the `MODEL_ENTRY_AGENT` bound.
- TASK 8 satisfied: the planned test covers OpenCode, Claude Code and Codex. The new Antigravity test covers `__proto__` and `constructor`, with `Object.hasOwn` checks on `Object.prototype` and `Object` and cleanup in `finally`.
- Checks run: `vitest run run-facts.test.ts` gave 130 passed (all 6 group-2 named and remediation tests pass), `pnpm exec tsc --noEmit -p .` exited 0 with no output, and `pnpm test:harvest` gave 87 pass. The 1-minute load was below 10 before each run.
- Test-first audit `build-tests-green-2-2.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`, with no `Taken over`, `Updated tests` or `Already landed` sections, so there is nothing to decide.
- `bkit-text-ceiling.json` is not changed in the group diff, and the diff has no `partial diff coverage` note. The `.bkit/friction.jsonl`, `.bkit/version`, `DETAILS.md` and `docs/capabilities.md` hunks are generated telemetry, hashes and graph counts, not task work.

## Identified Gaps Log

Gaps: 1
TASK 6: DONE WHEN requires `Member.parent` "filled on every host that links chats (... Claude Code subagent files under their main chat)", and `listClaude` sets `parent: sessionId` (`.bkit/core/engine/shared/chats.ts:921`), but no test checks it: the Claude Code branch of `hostContextBlock` (`run-facts.ts:1070-1085`) and `readChatSync` (`chats.ts:1915-1920`) never read `parent`, and no test reads `ChatEntry.members`; the Codex, Antigravity and OpenCode fills are proven through `agentContextBlock` tests whose subagents would drop out with a null parent; add a test asserting `listChatsSync(home, { platforms: ["claude-code"] })` gives the main member `parent: null` and each subagent member `parent: <sessionId>` (manager direction 1) — Fixable: true
