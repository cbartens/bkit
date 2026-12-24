Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 38: --theirs/--ours of unmerged paths take no lost-work tier — added `guardPathsUnmerged` and the `pathsUnmerged` callback (`.bkit/core/hooks/guardrails-context.js`), checked in `rowAtRisk` (`.bkit/core/hooks/guardrails-tiers.js`)
DONE — TASK 39: `gh release create` and `gh api` writes to refs, tags, merges, PR merges and releases are production rows (`.bkit/core/hooks/guardrails-tiers.js`)
DONE — TASK 40: a shell write to a live hook or permission file is a hard `live-file-write` deny (`.bkit/core/hooks/guardrails-tiers.js`, `docs/security.md`, `.bkit/core/.bkit/providers.md`)
DONE — TASK 41: `decisions-owner` reads `--by=owner`, `--by owner` and a dynamic `--by` value (`.bkit/core/hooks/guardrails-tiers.js`)
DONE — TASK 42: `GUARD_FID_RE` accepts every tracker's FID slug (`.bkit/core/hooks/guardrails-context.js`)
