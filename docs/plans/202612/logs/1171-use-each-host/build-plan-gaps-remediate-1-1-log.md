Verdict: FAIL
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 3 Codex root-delete rule drops the /* roots — buildCodexRules now adds every rootGlobs token to the rm pattern and the four /* rows of CANONICAL_REPRESENTATIVES carry hostSurface { codex: "deny" }; .codex/rules/bkit.rules regenerated, codex execpolicy check (codex-cli on PATH) prints forbidden for rm -rf /* and no match for rm -rf /tmp/x. Required planned-test rewrite for the tests step: drop expect(JSON.stringify(rmRoots[0])).not.toContain("/*") in shell-permissions.test.ts `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples`, which now fails on that line only (.bkit/core/engine/install/shell-permissions.ts)
DONE — Gap 2: TASK 5 row coverage was true by construction — claude/opencode/codex/cursor builders now go through per-row entry lists (claudeRowEntries, opencodeRowEntries, codexRowSpecs, cursorRowEntries), and verifyShellPermissionParity counts a row rendered on a host only when its builder emitted entries and that host built output carries every one; new opts.dropRendered plus new test `shell-permissions › the parity check reports a table row that a host built output carries no entry for` passes (.bkit/core/engine/install/shell-permissions.ts, .bkit/core/engine/install/shell-permissions.test.ts)
