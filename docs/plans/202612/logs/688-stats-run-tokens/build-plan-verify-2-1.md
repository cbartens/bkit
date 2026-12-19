Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 5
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

None

## Notes

- Judged against `build-diff-2-1.md` (commits `cee4468eb`, `b75e91310`). Briefs `build-brief-2-1.md` and `build-brief-2-2.md` are identical and carry no `Deviations`.
- TASK 5 satisfied: describe-level `beforeEach` `vi.stubEnv("CODEX_HOME", tmp())` / `afterEach` `vi.unstubAllEnvs()` in `run-facts.test.ts:845-850`. The `agentContextBlock` cases (45) ran in 742ms, and the whole file passed 128/128 in 6.01s. `modelsBlock` cases pass their own temporary `home`, and `chats.ts:1048` uses `CODEX_HOME` only when `home === os.homedir()`.
- TASK 6 is under decision `build-decision-1-1.md` Q1, where the owner answered B (fix now). The code meets its DONE WHEN. `Member.parent` was added (`chats.ts:119`) and is filled by `groupByRoot` (`chats.ts:779`) from each host's `Raw.parent`: Codex `parent_thread_id` (`:1068`), OpenCode `parent_id` (`:1209`), Antigravity spawner (`:1826`) and Claude Code `parent: sessionId` (`:921`). The `isDescendant` filter is at `run-facts.ts:1091-1104`. `jsonl.md` and its mirror are updated. `scripts/harvest/bkit-harvest.mjs` reads `readChatSync` subs and never `members`, so it needed no edit, and `pnpm test:harvest` passed 87/87. The only open item is the stale doc comment (gap). The descendant filter is tested on OpenCode only, but its DONE WHEN names no hosts for it, so this is not logged.
- TASKS 7 and 8: `agentKey` (`run-facts.ts:1061-1067`) files `orchestrator` and every `agent in Object.prototype` name under `unknown`. It is shared by the Claude Code branch (`:1083`) and the member branch (`:1123`), and `dist/` is rebuilt. Each DONE WHEN names every host, and the tests leave hosts out (gaps). The code is otherwise judged correct.
- `pnpm exec tsc --noEmit` exited 0. Serena diagnostics came back empty for `run-facts.ts` and `chats.ts`, which on its own proves nothing; the tsc run is what confirms them.
- Test-first audit `build-tests-green-2-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`, with no `Taken over`, `Updated tests` or `Already landed` sections. Nothing to decide.
- `bkit-text-ceiling.json` is not changed in the group diff. The `.bkit/friction.jsonl` rows in the diff are workflow telemetry, not task work.

## Identified Gaps Log

Gaps: 3
TASK 6: the doc comment above `agentContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:1187-1197`) still says Codex, Antigravity 2.0 and OpenCode file "every other member under its agent type" and that `unknown` covers only a missing or out-of-`MODEL_ENTRY_AGENT` name; it must state that subagents are only the descendants of the run's orchestrator chats (unnamed siblings and their children left out) and that the reserved `orchestrator` and `Object.prototype` property names are filed under `unknown` (manager direction 2) — Fixable: true
TASK 7: DONE WHEN requires a subagent named `orchestrator` filed under `unknown` "on all four hosts", but `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock files a subagent named orchestrator under unknown, apart from the orchestrator chats` covers only OpenCode and Claude Code; add Codex (`agent_role: "orchestrator"` rollout) and Antigravity cases, or cite a fetched or in-repo source showing the host has no place for the check — Fixable: true
TASK 8: DONE WHEN requires the `Object.prototype`-name behaviour "on every host branch (Claude Code, Codex, Antigravity, OpenCode)", but `.bkit/core/engine/commands/workflow/run-facts.test.ts` `agentContextBlock counts a subagent named after an Object.prototype property without polluting built-ins` covers OpenCode, Claude Code and Codex only; add a short Antigravity subagent case named `__proto__` / `constructor` with the same `hasPolluted` check (manager direction 1; "same code path" is reasoning, not a source) — Fixable: true
