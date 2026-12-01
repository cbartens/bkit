Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 4: Add summary checks and same-`key` repairs to the four `bkit-utility-update-*` prompts and `.bkit/instructions.md` — added whole-row rationale and summary check/repair clauses across all four utilities and updated `ledger-query-each` with exact word ceiling parity (.bkit/instructions.md, .bkit/core/prompts/bkit-utility-update-{knowledge,decisions,deferrals,failures}.md)
DONE — TASK 5: Switch `bkit-debug-failure-diagnose` to `--brief` + `--key=` and state whole-row reasons across remaining reads and docs — switched diagnose Step 6 to `--brief` + `--key=`, added in-place whole-row rationales across prompts, workflows and engine readers, and updated `.bkit/core/.bkit/{jsonl,workflows,prompts}.md` (.bkit/core/prompts/bkit-debug-failure-diagnose.md, .bkit/core/engine/commands/workflow/context.ts)
DONE — TASK 6: Rebuild `dist/`, sync CLI docs and render snapshots, and re-render installed mirrors — rebuilt `dist/`, synced `.bkit/core/.bkit/cli.md`, refreshed `bkit-plan.none.txt` and `bkit-ship.none.txt` snapshots, refreshed capability graph, and re-rendered `.bkit/` and host mirrors with 0 drift (dist/commands/workflow/context.js, .bkit/core/.bkit/cli.md, .bkit/version)
