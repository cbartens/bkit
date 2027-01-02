Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 8: Bare uninstall without the Codex module — `.codex/config.toml` is preserved when the module is not installed (.bkit/core/engine/commands/install/uninstall.ts)
DONE — TASK 9: Legacy sandbox_mode in the project Codex config — one read-only advisory; the merge keeps the key (.bkit/core/engine/checks/after/host-permissions.ts)
DONE — TASK 10: Server-wide approval mode — no codex_app tool approval is added under any mode but approve (.bkit/core/engine/install/codex-config.ts)
DONE — TASK 11: Strip keeps no dangling selector — single-quoted selector removed, profile kept while a remaining line names it (.bkit/core/engine/install/codex-config.ts)
DONE — TASK 12: Skip covered entries — one cover rule for merge and strip; dist/ rebuilt, mirrors refreshed (.bkit/core/engine/install/codex-config.ts)
