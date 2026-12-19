Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 6: claude line prefix `claude:  INSTALLED  (provider: anthropic / <model>)` from .bkit/core/engine/commands/install/doctor.ts:106
SOURCE — TASK 6: pin text `model: <id>` / `models: <id> (N agents)` / `model: none pinned in <dir>/` from .bkit/core/engine/commands/install/doctor.ts:62
SOURCE — TASK 6: cursor line `cursor:  INSTALLED` from .bkit/core/engine/commands/install/doctor.ts:112
SOURCE — TASK 6: codex line `codex:   INSTALLED  (provider: openai)` from .bkit/core/engine/commands/install/doctor.ts:166
SOURCE — TASK 6: codex toml shape (top-level `model = "gpt-6.1-sol"` before `developer_instructions = """`) from .codex/agents/bkit-audit-generate.toml:4
SOURCE — TASK 7: host detection by `.claude/agents`, `.cursor/agents`, `.codex/agents` from .bkit/core/engine/install/hosts.ts:24
SOURCE — TASK 7: `which` probe via spawnSync and `FOUND (<path>)` / `PRESENT` / `ABSENT` wording from .bkit/core/engine/commands/install/doctor.ts:295
WROTE — TASK 6: `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus summarizes claude agent model pins`
WROTE — TASK 6: `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus summarizes cursor agent model pins`
WROTE — TASK 6: `.bkit/core/engine/commands/install/doctor.test.ts` `runStatus summarizes codex agent model pins from toml`
WROTE — TASK 7: `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints claude host diagnostics when claude is installed`
WROTE — TASK 7: `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints codex host diagnostics when codex is installed`
WROTE — TASK 7: `.bkit/core/engine/commands/install/doctor.test.ts` `runDoctor prints cursor host diagnostics when cursor is installed`
