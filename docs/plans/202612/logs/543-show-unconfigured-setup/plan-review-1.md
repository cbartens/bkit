Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Correct OpenCode's tracker ownership before implementing the guidance.** The sensitive-change specification groups OpenCode with Codex as consumer-managed configuration, and Task 1 requires implementing that specification and testing its ownership claim. OpenCode already installs and reconciles the selected tracker's entry in `.opencode/opencode.json`; following the plan would replace the Claude-only claim with another incorrect setup instruction. Classify Claude, Cursor and OpenCode as installer-managed tracker entries, while keeping Codex's manual configuration and Antigravity's documented setup route separate. Update the exact change presented for approval and Task 1's regression expectation together. Decision order step 3 settles this from the existing installer and host catalog. (plan edit)
  **Location:** `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md:79`, Agent Execution Runbook / Task 1.
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/install/modules/opencode.ts:274` renders the GitHub tracker entry; lines 561-572 select `.opencode/opencode.json` and call `renderOpencodeJson` followed by `reconcileOpencodeJson`. `.bkit/providers.md` § MCP config asymmetry — GitHub tracker explicitly applies tracker-entry ownership to OpenCode's `mcp.<tracker>`. The latest session input requires accurate residual setup guidance based on the actual branch.

## OPTIONAL

None.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- #1279 — manage-start host-readiness tips; source: `plan-related-issues.md:582`; overlaps `catalogue.ts`, its tests and the tips command; recommendation: list as a coordination candidate and keep its new workflow context outside this residual plan.
- #1282 — smooth-run host settings and missing Codex tracker-table detection; source: `plan-related-issues.md:733`, especially lines 875-884; overlaps both edited tip modules and their tests; recommendation: coordinate changes to those files and retain its independent settings and approval scope.
- #1132 — Antigravity compaction guidance; source: `plan-related-issues.md:2885`; overlaps `catalogue.ts` and the host catalog; recommendation: check its remaining work against the supplied compaction decisions before considering expansion, and keep it outside this plan's tracker/output-reader changes.
