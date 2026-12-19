Verdict: PASS
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: pickWithFallback kept an orchestrator-only Claude Code fallback ahead of a later host's unreadable-only block — tracked it separately so the later block wins; new red-then-green test (.bkit/core/engine/commands/workflow/run-facts.ts, run-facts.test.ts)
DONE — Gap 2: before-run subagent calls untested — added OpenCode and Antigravity tests showing only in-run calls count; planned tests untouched (.bkit/core/engine/commands/workflow/run-facts.test.ts)
DONE — Gap 3: repeated phrase in outcome context? field removed and mirror re-rendered via upgrade (.bkit/core/.bkit/jsonl.md, .bkit/jsonl.md)
