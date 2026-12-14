Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None

## OPTIONAL

- **`**Ledger rows:**` lists prior-issue keys instead of `None` (`plan-v1-draft.md` line 267):** `549-compaction-threshold-is-a-tip-not-shipped`, `1198-release-agents-out-of-scope` and `1198-compaction-tip-flags-mismatch` are existing `docs/decisions.jsonl` rows from #549 and #1198 rather than rows written for this plan (#1239). Setting `**Ledger rows:** None` matches the contract that this line lists only rows written for the plan itself.
- **`runPreflight` wiring verification (TASK 1):** `Derived Test Matrix` tests `detectInvalidAutoCompactWindow` directly in `.bkit/core/engine/checks/before/repo.test.ts`, which verifies the detector but not its registration in `runPreflight` (`.bkit/core/engine/checks/before/index.ts`). Adding a targeted assertion that `runPreflight` surfaces `bkit-auto-compact-window-invalid` on an invalid `package.json` closes the wiring gap.
- **Parser & mismatch edge cases in `detect.test.ts` / `catalogue.test.ts` (TASK 4):** `Architecture & Component Changes` specifies stripping inline `#` comments in `codexTopLevelValue` and `Edge Cases` notes non-numeric host values such as `"auto"` in `.claude/settings.json`, plus `process.env.AGY_CLI_AUTO_COMPACT_OVERRIDE?.trim()` for blank values. Including cases for an inline `#` comment in `.codex/config.toml`, a non-numeric `"auto"` setting, and a whitespace-only `AGY_CLI_AUTO_COMPACT_OVERRIDE` value would directly cover those branches.
- **Multi-host tip resolution and missing/orphan agent drift edge cases (TASK 3 & TASK 4):** Consider covering (a) a Claude+Antigravity repo where Claude matches `bkit.autoCompactWindow` while `AGY_CLI_AUTO_COMPACT_OVERRIDE` is unset (ensuring the tip still fires for Antigravity without reporting a Claude mismatch), and (b) missing or orphan `.claude/agents/bkit-*.md` files during `bkit check` (ensuring they are not misclassified as window-only drift).

## OUT OF SCOPE

None
