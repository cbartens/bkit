Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 14: A project with its own Codex agents — only a bkit- agent or an empty .codex/agents folder marks the Codex module; fixtures renamed (.bkit/core/engine/install/hosts.ts)
DONE — TASK 15: bkit check and providers.md on sandbox_mode — both-settings advisory and older-settings note, providers.md corrected (.bkit/core/engine/checks/after/host-permissions.ts)
DONE — TASK 16: No bkit profile beside the older sandbox settings — isCovered rule (.bkit/core/engine/install/codex-config.ts)

## Restored planned test

`.bkit/core/engine/checks/tips/catalogue.test.ts` `codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved` is a recorded planned test (red blob `76233725442a9f8a4cbfe2935ac00500c81fbc4a`), so its fixture line is restored to `.codex/agents/x.toml`. The other fixture renames stay. The test is expected to fail until TASK 17's tests step rewrites it.
