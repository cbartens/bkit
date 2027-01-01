Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 13: bkit's entries and values (tools "approve", grants "write", network true, extends ":workspace") from .bkit/core/engine/install/codex-config.ts:44
SOURCE — TASK 13: server-wide key default_tools_approval_mode under mcp_servers.codex_app from .bkit/core/engine/install/codex-config.ts:131
SOURCE — TASK 13: nearest-folder-key rule and inline table value kept as text from .bkit/core/engine/install/codex-config.ts:139
SOURCE — TASK 13: covered exception in the strip from .bkit/core/engine/install/codex-config.ts:294
WROTE — TASK 13: `.bkit/core/engine/install/codex-config.test.ts` `strips every entry that holds bkit's value after the consumer tightened a setting`
WROTE — TASK 13: `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder closed in an inline table or by an unknown value`
WROTE — TASK 13: `.bkit/core/engine/install/codex-config.test.ts` `adds no codex_app tool approval under a stricter server-wide approval mode`
CHANGED ASSERTION — TASK 13: `adds no codex_app tool approval under a stricter server-wide approval mode`: the strip of the `ownTool` file now expects only the server-wide mode line, not the consumer's own `create_thread.approval_mode = "approve"`, because it equals bkit's entry and uninstall now removes every such entry (stricter result); merge assertions unchanged
WROTE — TASK 13: `.bkit/core/engine/install/codex-config.test.ts` `adds no network or write grant to a bkit profile that extends read-only`
CHANGED ASSERTION — TASK 13: `adds no network or write grant to a bkit profile that extends read-only`: the per-profile strip expectation was the whole consumer file and is now the consumer's entries that do not hold bkit's value, so the consumer's own `network.enabled = true` and `"~/.cache/bkit" = "write"` leave (stricter result); merge, second-merge and drift assertions unchanged
WROTE — TASK 13: `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder the consumer denied or made read-only`
CHANGED ASSERTION — TASK 13: `adds no write grant below a folder the consumer denied or made read-only`: the per-case strip expectation was the whole consumer file and is now the consumer's entries that do not hold bkit's value, so the consumer's own `"~/.cache/bkit" = "write"` below `"~/.cache" = "deny"` leaves (stricter result); merge, second-merge and drift assertions unchanged
