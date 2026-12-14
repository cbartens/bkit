Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/plan-v1-draft.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/related-deferrals.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/related-failures.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-related-issues.md` |
| plan-review | CONCERNS | 9 | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/plan-review-1.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-review-2.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/plan-v2-reviewed.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1239-one-configurable-compaction/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/plan-v1-draft.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/related-deferrals.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/related-failures.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/plan-review-1.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-review-2.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1239-one-configurable-compaction/plan-v2-reviewed.md`, `docs/plans/202612/logs/1239-one-configurable-compaction/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

I set one number, `bkit.autoCompactWindow` in `package.json`, or leave the `300000` default, and run upgrade: every bkit subagent file and setup tip that states a compaction window now states my number, and hosts with their own automatic setting use it from there. When a bkit workflow runs in a chat whose host cannot compact at that size but whose size bkit can read (an Antigravity App or Antigravity CLI orchestrator chat without `AGY_CLI_AUTO_COMPACT_OVERRIDE`, or an opencode chat), the next finished step's progress line tells me once to run `/compact` and the workflow keeps going; the same note lands in the issue's progress comment and the status log, attended or not. Where bkit cannot read a chat's size (Cursor, whose local files hold no token count), nothing happens, and `.bkit/core/.bkit/providers.md` § Context compaction says so for that host.

### Success Criteria

1. Changing `bkit.autoCompactWindow` and running upgrade changes every place bkit states the window (Claude `bkit-*` subagent frontmatter, the `compaction-window` tip's ask, steps and caution text for Claude, Codex and the Antigravity CLI, and the docs that name the setting) to the new value. Before upgrade, `bkit check` reports the rendered files as drift. No literal `300000` copy remains in shipped sources: a test fails when a shipped `.bkit/core/prompts/*.md` source contains `autoCompactWindow`. The two hand-authored, repo-only `.claude/agents/utility-*.md` files are not part of bkit and stay untouched (decision `1198-release-agents-out-of-scope`).
2. An explicit environment variable still wins over the `package.json` value (decision `549-compaction-threshold-is-a-tip-not-shipped`): with `AGY_CLI_AUTO_COMPACT_OVERRIDE` set, bkit gives no recommendation; Claude Code and Codex chats never get one; `CLAUDE_CODE_AUTO_COMPACT_WINDOW` still beats the rendered frontmatter.

*(Parent design Criteria 2, 3, 5 and 6 — once-per-chat `steps finish` recommendations, Cursor limitation, `providers.md` host-table parity test and close-time counts — belong to Suggested Plan P-2 covering WS-4 through WS-7.)*

### Process Sketch

- **WHEN** the owner leaves `bkit.autoCompactWindow` unset and runs `bkit upgrade` **→ THEN** `readBkitConfig` returns `300000` and all 40 rendered `.claude/agents/bkit-*.md` files carry `autoCompactWindow: 300000` as their last frontmatter key, byte-identical to the prior layout.
- **WHEN** the owner sets `bkit.autoCompactWindow` to `250000` in `package.json` and runs `bkit check` before upgrading **→ THEN** `bkit check` reports drift on the `.claude/agents/bkit-*.md` mirrors and prints `[bkit-check] bkit.autoCompactWindow changed to 250000: run bkit upgrade`.
- **WHEN** the owner runs `bkit upgrade` after changing `bkit.autoCompactWindow` to `250000` **→ THEN** every `.claude/agents/bkit-*.md` file carries `autoCompactWindow: 250000` and `bkit check` exits 0; non-Claude mirrors (`.agents/plugins/bkit/agents/*.md`, `.cursor/agents/*.md`, `.codex/agents/*.toml`, `.opencode/agents/*.md`) contain no `autoCompactWindow` key.
- **WHEN** `bkit tips` runs in a repo with Claude, Codex or Antigravity installed and a host setting is missing or differs from `bkit.autoCompactWindow` (or `AGY_CLI_AUTO_COMPACT_OVERRIDE` is unset for Antigravity) **→ THEN** the `compaction-window` tip fires with `ask`, `steps` and `caution` reflecting `bkit.autoCompactWindow` and naming any mismatched host value.
- **IF** `package.json` holds an invalid `bkit.autoCompactWindow` (non-integer or outside `100,000`–`1,000,000`) **→ THEN** `readBkitConfig` falls back to `300000` and preflight emits advisory `bkit-auto-compact-window-invalid` naming the key path, bad value, accepted range and default without failing install or upgrade.
- **IF** `bkit.advisories.ignore` includes `compaction-window` or `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set on an Antigravity-only install **→ THEN** the `compaction-window` tip does not surface.

### Concrete Example

**Setup:** A consumer repository with Claude Code and Antigravity installed via bkit, default `bkit.autoCompactWindow` (`300000`), and `.claude/settings.json` currently setting `"autoCompactWindow": 300000`.

**Steps:**

1. Maintainer adds `"autoCompactWindow": 250000` under `"bkit"` in `package.json` → `readBkitConfig` returns `250000`.
2. Maintainer runs `bkit check` → `bkit check` exits 1, reports the 40 drifting `.claude/agents/bkit-*.md` files (plus the cascading `.bkit/version` update, 41 writes total), and prints `[bkit-check] bkit.autoCompactWindow changed to 250000: run bkit upgrade`.
3. Maintainer runs `bkit upgrade` → all 40 `.claude/agents/bkit-*.md` files re-render with `autoCompactWindow: 250000` as their last frontmatter key; `.agents/plugins/bkit/agents/*.md` remain free of `autoCompactWindow`; `bkit check` now exits 0.
4. Maintainer runs `bkit tips` → `compaction-window` fires because `.claude/settings.json` still has `300000` (mismatched with `250000`) and `AGY_CLI_AUTO_COMPACT_OVERRIDE` is unset; its `ask`, `steps` and `caution` state `250000` (`250,000 tokens`), name the mismatched `300000` in `.claude/settings.json`, and include `AGY_CLI_AUTO_COMPACT_OVERRIDE=250000`.

**Outcome:** One number in `package.json` controls every Claude subagent mirror and setup tip, `bkit check` flags drift with its exact cause until `bkit upgrade` runs, and no literal `300000` remains in shipped `.bkit/core/prompts/bkit-*.md` sources.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| An invalid `bkit.autoCompactWindow` (not an integer, outside 100,000-1,000,000) | The default `300000` is used and an advisory names the bad value, the key path and the default in force; install and runs never fail on it. |
| Where the host's own automatic setting is active (Claude Code, Codex, Antigravity CLI with its override set) | Explicit env vars (`CLAUDE_CODE_AUTO_COMPACT_WINDOW`, `AGY_CLI_AUTO_COMPACT_OVERRIDE`) still win; `compaction-window` does not fire on an Antigravity-only install when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is non-empty, and install never writes host settings files. |
| Boundary values `100000` and `1000000` | Accepted as valid integers; `99999`, `1000001`, `300000.5`, `"300000"`, `null`, `true` and `NaN` all fall back to `300000` and raise `bkit-auto-compact-window-invalid`. |
| `.claude/settings.local.json` overrides `.claude/settings.json` | `claudeSettingsValue` prefers `.claude/settings.local.json` over `.claude/settings.json`, matching Claude Code precedence. |
| Codex `model_auto_compact_token_limit` appears below a `[table]` header in `.codex/config.toml` | `codexTopLevelValue` ignores keys inside tables (where Codex ignores them) and treats the setting as missing so `compaction-window` fires. |
| Claude or Codex setting is present with a value differing from `bkit.autoCompactWindow` (e.g. `300000` vs `250000` or `"auto"` vs `300000`) | `compaction-window` fires and names both the current host value and the configured `bkit.autoCompactWindow`; adding `compaction-window` to `bkit.advisories.ignore` still silences it. |
| `bkit check` sees drift in `.claude/agents/bkit-*.md` plus unrelated drift in another file, an independent `.bkit/version` drift cause, a missing/orphan agent file, or drift in agent body text | `bkit check` still exits 1 on drift, and omits the `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade` line when drift is not solely the `autoCompactWindow:` line on existing Claude agents (plus the cascading `.bkit/version` hash refresh). |
| Default `300000` with no `bkit.autoCompactWindow` key in `package.json` | All 40 rendered `.claude/agents/bkit-*.md` files remain byte-identical to prior output so existing consumers see zero mirror churn. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

All design choices for WS-1, WS-2 and WS-3 are settled by `docs/plans/202612/1198-use-one-compaction-design.md` and `docs/decisions.jsonl` (`549-compaction-threshold-is-a-tip-not-shipped`, `1198-release-agents-out-of-scope`, `1198-compaction-tip-flags-mismatch`). No open questions block this plan.

- **Assumption:** Claude Code continues to accept `autoCompactWindow` as a plain integer in `100,000`–`1,000,000` placed as the last frontmatter key in `.claude/agents/bkit-*.md` → if Claude Code changes its frontmatter key name or accepted range, rendered subagent mirrors will be ignored or rejected until updated.
- **Assumption:** Removing `autoCompactWindow: 300000` from the 40 `.bkit/core/prompts/bkit-*.md` sources reduces the prompt word count by 80 words, which is reconciled by lowering `prompts.ceiling` in `scripts/gate/bkit-text-ceiling.json` in the same change → if the ceiling file is not updated alongside the prompt sweep, `pnpm bkit:text:ceiling` and `agent-text-ceiling.test.ts` will fail on net word shrinkage.
- **Assumption:** No test outside `.bkit/core/engine/render/hosts.test.ts` asserts on a literal `autoCompactWindow: 300000` inside raw `.bkit/core/prompts/bkit-*.md` source files (confirmed by `git grep -n "autoCompactWindow" .bkit/core/engine/`) → if an unlisted test inspects raw prompt sources, it will fail during the group gate and be updated to assert on rendered Claude output.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1239
```
