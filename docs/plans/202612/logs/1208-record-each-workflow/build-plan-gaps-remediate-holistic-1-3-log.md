Verdict: PASS
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: close context reader took the inherited Claude Code chat — added `contextSource` (run-facts.ts) that keeps the closing chat id only when `hostChat` names claude-code or antigravity; the close now passes one `hostChat` result to both `agentContextBlock` and `modelsBlock`; red-then-green test `a Codex close started from a Claude Code shell reads no context from the inherited Claude chat` plus `contextSource` unit tests (.bkit/core/engine/commands/workflow/run-facts.ts, .bkit/core/engine/commands/workflow/workflows.ts, .bkit/core/engine/commands/workflow/workflows.test.ts, .bkit/core/engine/commands/workflow/run-facts.test.ts)
DONE — Gap 2: stale definition of `matched` — reworded it to the workflow-start rule `linkOf` applies in .bkit/core/.bkit/jsonl.md, plus the same stale wording in the `ModelEntry` comment and the `bkit stats` legend; installed .bkit/jsonl.md refreshed by bkit:generate (.bkit/core/.bkit/jsonl.md, .bkit/core/engine/ledgers/telemetry.ts, .bkit/core/engine/commands/stats.ts)
DONE — Holistic gate: exit 0 (bkit tests changed ran pnpm bkit:gate:changed over the changed files: related 151 files 8507 passed 3 skipped, named 121 files 7606 passed, lint, format and types passed; /private/tmp/claude-501/s/076218738637/scratchpad/changed.log)
