Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 6: Show agent model pins for Claude Code, Codex and Cursor in `bkit status` — readAgentModelPins takes a .md/.toml kind (Codex reads top-level model before developer_instructions); claude, cursor and codex status lines print pins; the three runStatus tests pass (.bkit/core/engine/commands/install/doctor.ts)
DONE — TASK 7: Add Claude Code, Codex and Cursor host diagnostics to `bkit doctor` — table-driven claude/codex/cursor diagnostics blocks with a non-throwing whichBinary helper (cursor-agent and agent on separate lines); install.md doctor bullet names all hosts; doctor.test.ts 18/18 pass (.bkit/core/engine/commands/install/doctor.ts, .bkit/core/.bkit/install.md)
DONE — TASK 8: Add `Cursor session setup` and `OpenCode session setup` tables to `prompts.md` — both tables added after the Antigravity table; --model from `agent --help` (cursor-agent and agent are the same binary here, so both are named), -m only on `opencode run` per `opencode run --help`; format:tables:check, bkit:lint:prose (0 errors) and bkit:text:ceiling check (prompts 85239, workflows 57687) exit 0 (.bkit/core/.bkit/prompts.md)
DONE — TASK 9: Rebuild `dist/` and re-render the mirrors — pnpm build (dist/commands/install/doctor.js contains cursor-agent), bkit upgrade re-rendered .bkit/prompts.md and .bkit/install.md (and .bkit/version hashes), bkit:graph:refresh left docs/capabilities.md unchanged; doctor.test.ts + shipped-docs-refs.test.ts 327/327 pass and bkit check exits 0. The upgrade also rewrote docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md (components.md -> areas.md links), a file outside this plan, left for the caller to decide (dist/, .bkit/prompts.md, .bkit/install.md)
