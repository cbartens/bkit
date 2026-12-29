Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 6: OpenCode ask globs no longer override a deny glob — ask globs now written before the deny globs; opencode.json regenerated; old order assertion in shell-permissions.test.ts flipped (.bkit/core/engine/install/shell-permissions.ts)
DONE — TASK 7: bkit check skips bkit's own --by=owner rows — filtered in readLocalAsks for Codex rules and Cursor cli.json; providers.md Destructive commands row updated (.bkit/core/engine/checks/after/host-permissions.ts)
DONE — TASK 6: follow-up: restored the recorded firstAsk-after-lastDeny assertion in shell-permissions.test.ts (takeover TASK 8 rewrites it; it fails against the new order until then); regenerated the opencode-permission entry in .bkit/instructions.md (hand-kept copy, built from shared base plus buildOpencodeShellPermissions); instructions:sync check exits 0; pnpm bkit:generate exits 0
