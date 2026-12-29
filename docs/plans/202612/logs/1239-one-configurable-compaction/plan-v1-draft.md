# One Configurable Compaction Window Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

**Workstreams:** Covers WS-1, WS-2 and WS-3 (Suggested Plan **P-1** of `docs/plans/202612/1198-use-one-compaction-design.md`, parent issue [#1198 — Use one compaction threshold for Cursor, Antigravity and other hosts](https://github.com/cbartens/bkit/issues/1198)).
**Workstream dependencies:** None outside this plan (`Requires: []`). Within this plan, WS-2 and WS-3 both depend on WS-1. Workstreams WS-4 through WS-7 belong to Suggested Plan P-2 and are out of scope here.

Today bkit hard-codes `300000` in 40 `.bkit/core/prompts/bkit-*.md` frontmatter files, in the `compaction-window` setup tip text, and in `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/prompts.md` and `DETAILS.md`. Changing the compaction threshold requires editing dozens of files by hand and gives consumers no single repo setting to configure or keep in sync. This plan introduces `bkit.autoCompactWindow` in `package.json` (default `300000`, integer `100,000`–`1,000,000`, validated with an advisory) and drives every place bkit states the window from that one setting: Claude `bkit-*` subagent frontmatter (with `bkit check` drift and a one-line cause summary), the `compaction-window` setup tip for Claude, Codex and the Antigravity CLI (firing on missing or mismatched host values), and the docs that name the setting. Rendered files stay byte-identical at the default `300000`.

**Related Issues:**

- #1198 — Use one compaction threshold for Cursor, Antigravity and other hosts (open) — https://github.com/cbartens/bkit/issues/1198
- #690 — Determine context window and compaction options by host (open) — https://github.com/cbartens/bkit/issues/690
- #1132 — Support and document Antigravity auto-compaction settings (open) — https://github.com/cbartens/bkit/issues/1132
- #549 — Reduce context rereads by orchestrators and subagents (closed) — https://github.com/cbartens/bkit/issues/549
- #947 — After compaction, agents skip re-reading the rules file (closed) — https://github.com/cbartens/bkit/issues/947

---

## 👤 ⚠️ Acceptance Scenario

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
2. Maintainer runs `bkit check` → `bkit check` exits 1, lists the 40 drifting `.claude/agents/bkit-*.md` files, and prints `[bkit-check] bkit.autoCompactWindow changed to 250000: run bkit upgrade`.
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
| `bkit check` sees drift in `.claude/agents/bkit-*.md` plus unrelated drift in another file or in agent body text | `bkit check` still exits 1 on drift, and omits the `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade` line when agent drift is not solely the `autoCompactWindow:` line. |
| Default `300000` with no `bkit.autoCompactWindow` key in `package.json` | All 40 rendered `.claude/agents/bkit-*.md` files remain byte-identical to prior output so existing consumers see zero mirror churn. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `readBkitConfig` defaults `autoCompactWindow` to `300000` when absent and reads valid integers | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `readBkitConfig` accepts exact range bounds `100000` and `1000000` | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `readBkitConfig` falls back to `300000` and `invalidAutoCompactWindow` flags values outside `100000`–`1000000` or non-integers (`99999`, `1000001`, `250000.5`, `"300k"`, `null`, `true`) | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| `detectInvalidAutoCompactWindow` returns `null` when `bkit.autoCompactWindow` is absent or valid | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 1 |
| `detectInvalidAutoCompactWindow` returns advisory `bkit-auto-compact-window-invalid` naming `package.json` → `bkit.autoCompactWindow`, the bad value, the `100,000`–`1,000,000` range and default `300000` | Unit | `.bkit/core/engine/checks/before/repo.test.ts` | 1 |
| No shipped `.bkit/core/prompts/bkit-*.md` source contains `autoCompactWindow`, while non-Claude transforms still drop any `autoCompactWindow` key | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| `renderClaudeAgentsCommands` inserts `autoCompactWindow: <value>` as the last frontmatter key on rendered Claude agents using `ctx.autoCompactWindow` | Unit | `.bkit/core/engine/install/modules/claude.test.ts` | 2 |
| `renderClaudeAgentsCommands` at default `300000` produces frontmatter byte-identical to the prior literal layout | Unit | `.bkit/core/engine/install/modules/claude.test.ts` | 2 |
| `renderClaudeAgentsCommands` does not insert `autoCompactWindow` into `.claude/commands/*.md` workflow files | Unit | `.bkit/core/engine/install/modules/claude.test.ts` | 2 |
| `reportCheckDrift` emits `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade` when agent drift is solely the `autoCompactWindow` line | Unit | `.bkit/core/engine/commands/install/check.test.ts` | 3 |
| `reportCheckDrift` omits the `bkit.autoCompactWindow` summary line when drift is not window-only | Unit | `.bkit/core/engine/commands/install/check.test.ts` | 3 |
| Changing `bkit.autoCompactWindow` in a temporary consumer triggers `bkit check` drift with the one-line summary, and `bkit upgrade` clears drift and writes the new value to `.claude/agents/bkit-*.md` while keeping `.agents/plugins/bkit/agents/*.md` free of the key | Integration | `.bkit/core/engine/commands/install/check.integration.test.ts` | 3 |
| `claudeSettingsValue` reads `.claude/settings.json` and `.claude/settings.local.json` with local precedence | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 4 |
| `codexTopLevelValue` reads top-level `model_auto_compact_token_limit` numeric values and ignores keys inside `[table]` headers | Unit | `.bkit/core/engine/checks/tips/detect.test.ts` | 4 |
| `compaction-window` `resolve` renders the configured `bkit.autoCompactWindow` into `ask`, `steps` and `caution` for Claude, Codex and Antigravity CLI | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `compaction-window` fires on an Antigravity-only install when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is unset | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `compaction-window` does not fire on an Antigravity-only install when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `compaction-window` fires when `.claude/settings.json` or `.codex/config.toml` holds a value different from `bkit.autoCompactWindow`, and `resolve` names both values | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |
| `compaction-window` remains silenceable via `bkit.advisories.ignore` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes:** None. `bkit.autoCompactWindow` is optional and defaults to `300000`, keeping all 40 rendered `.claude/agents/bkit-*.md` files byte-identical at the default.

**New names introduced:**

<!-- prettier-ignore -->
| Kind | Proposed name | Where | Notes |
| --- | --- | --- | --- |
| Config key | `bkit.autoCompactWindow` | `package.json` (`BkitConfig.autoCompactWindow`) | Optional integer `100,000`–`1,000,000`, default `300000`. Matches Claude Code's `autoCompactWindow` key name. |
| Constants | `AUTO_COMPACT_WINDOW_MIN`, `AUTO_COMPACT_WINDOW_MAX` | `.bkit/core/engine/shared/settings.ts` | Range bounds `100_000` and `1_000_000`. |
| Validator | `invalidAutoCompactWindow` | `.bkit/core/engine/shared/settings.ts` | Mirrors `invalidTaskCaps` / `invalidBuildPublish`. |
| Preflight detector & finding id | `detectInvalidAutoCompactWindow` / `bkit-auto-compact-window-invalid` | `.bkit/core/engine/checks/before/repo.ts` | Mirrors `detectInvalidTaskCaps` / `bkit-tasks-invalid`. |
| `ModuleContext` field | `autoCompactWindow` | `.bkit/core/engine/install/modules/index.ts` | Optional `number`, defaults to `CONFIG_DEFAULTS.autoCompactWindow`. |
| Tip value readers | `claudeSettingsValue`, `codexTopLevelValue` | `.bkit/core/engine/checks/tips/detect.ts` | Value-reading companions to `claudeSettingsHas` / `codexTopLevelHas`. |
| Log line | `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade` | `.bkit/core/engine/commands/install/check.ts` | Uses existing `[bkit-check]` prefix per `docs/observability.md` § Log Format. |

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

All design choices for WS-1, WS-2 and WS-3 are settled by `docs/plans/202612/1198-use-one-compaction-design.md` and `docs/decisions.jsonl` (`549-compaction-threshold-is-a-tip-not-shipped`, `1198-release-agents-out-of-scope`, `1198-compaction-tip-flags-mismatch`). No open questions block this plan.

- **Assumption:** Claude Code continues to accept `autoCompactWindow` as a plain integer in `100,000`–`1,000,000` placed as the last frontmatter key in `.claude/agents/bkit-*.md` → if Claude Code changes its frontmatter key name or accepted range, rendered subagent mirrors will be ignored or rejected until updated.
- **Assumption:** Removing `autoCompactWindow: 300000` from the 40 `.bkit/core/prompts/bkit-*.md` sources reduces the prompt word count by 80 words, which is reconciled by lowering `prompts.ceiling` in `scripts/gate/bkit-text-ceiling.json` in the same change → if the ceiling file is not updated alongside the prompt sweep, `pnpm bkit:text:ceiling` and `agent-text-ceiling.test.ts` will fail on net word shrinkage.
- **Assumption:** No test outside `.bkit/core/engine/render/hosts.test.ts` asserts on a literal `autoCompactWindow: 300000` inside raw `.bkit/core/prompts/bkit-*.md` source files (confirmed by `git grep -n "autoCompactWindow" .bkit/core/engine/`) → if an unlisted test inspects raw prompt sources, it will fail during the group gate and be updated to assert on rendered Claude output.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach (cited from `docs/plans/202612/1198-use-one-compaction-design.md` § Approaches Considered & § Decisions):** Keep `autoCompactWindow: 300000` in all 40 `.bkit/core/prompts/bkit-*.md` sources and rewrite the line at render time, or leave the setup tip firing only when host settings are absent. What it leaves out: single-source prompt files (leaving 40 literal `300000` copies that can drift and forcing non-Claude renderers to keep drop comments) and mismatch detection when a host config diverges from `bkit.autoCompactWindow`. What it gives up: one home for the number across all hosts. **This plan does not take the smaller shortcut:** the parent design settled on renderer-inserted frontmatter (`Decision order` step 5: no axis is worse once built, and all 40 files stay byte-identical at `300000`), drift detection with a one-line summary (`Decision order` step 5), and mismatch flagging in the tip (`Decision order` step 2: owner decision `1198-compaction-tip-flags-mismatch`).
- **Write `.claude/settings.json` / `.codex/config.toml` directly on install — REJECTED:** Violates `Decision order` step 2 (`549-compaction-threshold-is-a-tip-not-shipped`): main-session compaction stays a consumer choice offered as a silenceable setup tip, and explicit environment variables (`CLAUDE_CODE_AUTO_COMPACT_WINDOW`, `AGY_CLI_AUTO_COMPACT_OVERRIDE`) continue to win.
- **Render or test `.claude/agents/utility-new-release.md` and `.claude/agents/utility-pre-release-check.md` — REJECTED:** Violates `Decision order` step 2 (`1198-release-agents-out-of-scope`): both files are hand-authored, repo-only release agents, not part of what bkit ships.
- **Future phase (Suggested Plan P-2, WS-4–WS-7):** Once-per-chat `/compact` recommendations at `steps finish`, Antigravity/opencode size readers, close-time telemetry counts, and the `providers.md` host-state parity test follow in P-2 once this plan lands (`Decision order` step 1: scoped to P-1 by issue #1239).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Once-per-chat `/compact` recommendation at `steps finish`, Antigravity/opencode size readers, close-time telemetry counts, and `providers.md` host-state parity test (WS-4, WS-5, WS-6, WS-7) | `Exempt`: issue #1239 scopes this plan strictly to Suggested Plan P-1 (WS-1, WS-2, WS-3) of `docs/plans/202612/1198-use-one-compaction-design.md`. | Suggested Plan P-2 (follow-up plan under #1198). |
| Writing the threshold into `.claude/settings.json` or `.codex/config.toml` | `Exempt`: decision `549-compaction-threshold-is-a-tip-not-shipped` keeps main-session compaction a consumer choice offered as a setup tip. | `docs/plans/202612/1198-use-one-compaction-design.md` § Out of Scope. |
| The repo-only release agents (`.claude/agents/utility-new-release.md`, `.claude/agents/utility-pre-release-check.md`) | `Exempt`: decision `1198-release-agents-out-of-scope` keeps both hand-authored repo-only files outside bkit's render path and tests. | `docs/plans/202612/1198-use-one-compaction-design.md` § Out of Scope. |
| Re-pointing `providers.md`'s Cursor doc links | `Exempt`: unrelated to configuring the compaction window; already tracked in `docs/deferrals.jsonl` (`1198-cursor-docs-moved-to-grok-build`). | #690 (`docs/deferrals.jsonl` key `1198-cursor-docs-moved-to-grok-build`). |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Re-check Cursor hooks doc links in `.bkit/core/.bkit/providers.md` | `docs/deferrals.jsonl` (`1198-cursor-docs-moved-to-grok-build`) and #690 | `.bkit/core/.bkit/providers.md` (edited in TASK 4) | Keep deferred to #690 — unrelated to `bkit.autoCompactWindow`. |
| Close or update #1132 after P-1 lands Antigravity CLI tip support | #1132 (`Support and document Antigravity auto-compaction settings`) | `.bkit/core/engine/checks/tips/catalogue.ts` and `.bkit/core/.bkit/providers.md` (TASK 4) | Keep separate — #1132 also covers Antigravity App/CLI recommendation behaviour in P-2. |

## Security & Privacy

- [ ] **New API Route** — not applicable (CLI only).
- [ ] **New DB Table/Column** — not applicable (no database).
- [ ] **Role-Gated Mutation** — not applicable (local CLI).
- [x] **User Input** — `package.json` → `bkit.autoCompactWindow` is validated in `readBkitConfig` and `invalidAutoCompactWindow` as an integer within `100,000`–`1,000,000` before reaching frontmatter rendering or tip output; invalid values fall back to `300000` with an advisory. Host config values read by `claudeSettingsValue` / `codexTopLevelValue` for mismatch reporting are sanitized/formatted without executing untrusted content.
- [x] **PII** — no PII is read or logged; the `[bkit-check]` summary line logs only the validated integer `bkit.autoCompactWindow` value.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable (`AGY_CLI_AUTO_COMPACT_OVERRIDE` is an existing non-secret numeric/threshold override checked only for presence; its value is never logged).

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** No new packages are added; `package.json` and `pnpm-lock.yaml` are in sync.
- [x] **Dependency Versions:** Checked with `node -v` (`v24.22.0`, satisfies `>=24`), `pnpm -v` (`10.34.9`, matches `packageManager`), and `pnpm bkit:deps:outdated` (9 outdated packages: `@vitest/coverage-v8`, `vitest`, `oxlint`, `oxlint-tsgolint`, `prettier`, `lint-staged`, `@types/node`, `vite`, `cross-spawn`; none block this build).
- [x] **Existing-Solution Search (reuse over duplicate):** In-repo text/symbol searches and `docs/capabilities.md` reviewed and recorded in `Reuse Inventory`; every capability extends an existing module.
- [x] **User Context:** Access to all target files in the worktree confirmed; no missing user information.
- [x] **Project Context:** Queried `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl` and `docs/failures.jsonl`; applied `549-compaction-threshold-is-a-tip-not-shipped`, `1198-release-agents-out-of-scope`, `1198-compaction-tip-flags-mismatch`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` and `plan-test-first-gt-separator-splits-as-junit-suite-path`.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/observability.md`, `docs/data-schema.md` and `docs/capabilities.md` via `.agents/docs.md`; recorded in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None.

### Conditional

- [x] **Secrets & Env Vars:** Not applicable — no new secrets or credentials; `AGY_CLI_AUTO_COMPACT_OVERRIDE` is an existing user-supplied Antigravity CLI environment variable read only for presence.
- [x] **Schema State:** Checked `docs/data-schema.md` — no database tables or JSONL status/telemetry rows change in P-1 (only `package.json` → `bkit.autoCompactWindow`).
- [x] **Architecture & UI:** Checked `docs/architecture.md` — all changes stay inside existing engine module boundaries (`shared/`, `checks/before/`, `checks/tips/`, `install/modules/`, `commands/install/`, `render/`); no UI.
- [x] **Observability:** Checked `docs/observability.md` — the new `[bkit-check]` summary line follows § Log Format (`[bkit-check]` prefix, load-bearing brackets) and is documented there.
- [x] **Deployments & Setup:** Not applicable — no CI workflow, release path or local-setup changes.
- [x] **Notifications:** Not applicable — no alerts or toasts.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Install Lifecycle, § File placement | covered | None. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation | covered | None. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Running locally | covered | None. |
| Observability | `docs/observability.md` | yes | `docs/observability.md` § Log Format, § Advisory Checklist Output | covered | Add the `[bkit-check] bkit.autoCompactWindow changed to {value}: run bkit upgrade` pattern in TASK 3. |
| Data Schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Overview, § Checkout records | covered | None — P-1 adds no JSONL or DB records; `package.json` → `bkit` config lives in `.bkit/core/.bkit/workflows.md`. |
| Capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register | covered | None — no new capability marker or bypass introduced. |
| UI Design | `docs/design.md` | no — CLI, config and markdown templates only; no UI | none | none | None. |
| Deployments | `docs/deployments.md` | no — no CI workflow, release or branch-protection changes | none | none | None. |
| Setup | `docs/setup.md` | no — no local developer setup or service changes | none | none | None. |
| Noise | `docs/noise.md` | no — no log-level or alert downgrades | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

P-1 adds one optional configuration key under `package.json` → `bkit` (`bkit.autoCompactWindow`), read by `readBkitConfig`. No database tables, migrations, `status.jsonl` rows or `stats.jsonl` telemetry fields are added or modified (those belong to P-2 / WS-5 and WS-6).

### Data Schema Usage

- **Input (Read):** `package.json` → `bkit.autoCompactWindow` (optional integer, `100,000`–`1,000,000`, default `300000`); `.claude/settings.json` and `.claude/settings.local.json` (`autoCompactWindow`); `.codex/config.toml` (top-level `model_auto_compact_token_limit`); `process.env.AGY_CLI_AUTO_COMPACT_OVERRIDE`.
- **Output (Write):** `.claude/agents/bkit-*.md` rendered YAML frontmatter (`autoCompactWindow: <integer>`).

### Data Schema Changes

- **ADD:** `package.json` → `bkit.autoCompactWindow` (optional integer, `100,000`–`1,000,000`, default `300000`; documented in `.bkit/core/.bkit/workflows.md` beside `bkit.workflows.tasks`).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Parse and validate `bkit.autoCompactWindow` with fallback to default `300000` | `.bkit/core/engine/shared/settings.ts` | `git grep -l "invalidTaskCaps" .bkit/core/engine/`, read `settings.ts`, checked `docs/capabilities.md` | `.bkit/core/engine/shared/settings.ts` — owns `BkitConfig`, `CONFIG_DEFAULTS`, `readBkitConfig`, `invalidTaskCaps` | EXTEND | Add `autoCompactWindow`, `AUTO_COMPACT_WINDOW_MIN`, `AUTO_COMPACT_WINDOW_MAX` and `invalidAutoCompactWindow` in the single settings owner. |
| Preflight advisory on invalid `bkit.autoCompactWindow` | `.bkit/core/engine/checks/before/repo.ts` | `git grep -l "invalidTaskCaps" .bkit/core/engine/`, read `checks/before/repo.ts` and `checks/before/index.ts` | `.bkit/core/engine/checks/before/repo.ts` (`detectInvalidTaskCaps`) and `checks/before/index.ts` (`runPreflight`) | EXTEND | Add `detectInvalidAutoCompactWindow` beside `detectInvalidTaskCaps` and register it in `runPreflight`. |
| Pass configured window into install and upgrade renderers | `.bkit/core/engine/install/modules/index.ts` | `git grep -n "issueTracker" .bkit/core/engine/commands/install/`, read `install/modules/index.ts`, `install.ts`, `upgrade.ts` | `ModuleContext` in `install/modules/index.ts`, built in `commands/install/install.ts` and `commands/install/upgrade.ts` | EXTEND | Add optional `autoCompactWindow?: number` to `ModuleContext` and populate it from `readBkitConfig(process.cwd()).autoCompactWindow` in both builders. |
| Render `autoCompactWindow` into Claude `bkit-*` subagent frontmatter | `.bkit/core/engine/install/modules/claude.ts` | `git grep -n "applyEffortRemap" .bkit/core/engine/`, read `install/modules/claude.ts` and `render/hosts.ts` | `renderClaudeAgentsCommands` in `install/modules/claude.ts` | EXTEND | Insert `autoCompactWindow: <value>` as the last frontmatter key for `.claude/agents/bkit-*.md` only; strip the 40 prompt literals and 4 drop comments in `render/hosts.ts`. |
| One-line drift cause summary in `bkit check` | `.bkit/core/engine/commands/install/check.ts` | `git grep -n "reportCheckDrift" .bkit/core/engine/`, read `commands/install/check.ts` and `install.ts` | `reportCheckDrift` in `commands/install/check.ts` | EXTEND | Detect when drifting `.claude/agents/bkit-*.md` files differ solely on the `autoCompactWindow:` line and emit `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade`. |
| Read host compaction setting values for mismatch detection | `.bkit/core/engine/checks/tips/detect.ts` | `git grep -n "claudeSettingsHas\|codexTopLevelHas" .bkit/core/engine/checks/tips/detect.ts`, read `detect.ts` | `claudeSettingsHas` and `codexTopLevelHas` in `checks/tips/detect.ts` | EXTEND | Add `claudeSettingsValue` (local-over-shared precedence) and `codexTopLevelValue` (top-level numeric parse) alongside the existing presence probes. |
| Dynamic `compaction-window` tip text, Antigravity condition and mismatch detection | `.bkit/core/engine/checks/tips/catalogue.ts` | `git grep -n "compaction-window" .bkit/core/engine/checks/tips/`, read `catalogue.ts` and `tips/index.ts` | `SETUP_TIPS` entry `compaction-window` and `SetupTip.resolve` in `checks/tips/catalogue.ts` (`collectTips` in `tips/index.ts` already spreads `tip.resolve(base)`) | EXTEND | Widen `SetupTip.resolve` return type to include optional `caution`, resolve `ask`/`steps`/`caution` from `readBkitConfig(cwd).autoCompactWindow`, add Antigravity and mismatch conditions in `fires`. |

## Architecture & Component Changes

**Ledger rows:** `549-compaction-threshold-is-a-tip-not-shipped`, `1198-release-agents-out-of-scope`, `1198-compaction-tip-flags-mismatch`

### Database Migrations

None — bkit owns no database or database migrations. No file upgrade migration is needed either: prompt sources are bkit-owned, mirrors re-render on `bkit upgrade`, and a `package.json` without `bkit.autoCompactWindow` reads the default `300000`.

### Settings & Preflight Validation (WS-1)

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** Exists (458 lines).
- Export `AUTO_COMPACT_WINDOW_MIN = 100_000` and `AUTO_COMPACT_WINDOW_MAX = 1_000_000`.
- Add `autoCompactWindow: number` to `BkitConfig` and `autoCompactWindow: 300000` to `CONFIG_DEFAULTS`.
- Export `invalidAutoCompactWindow(raw: unknown): boolean` returning `true` when `raw !== undefined` and `raw` is not an integer within `[100_000, 1_000_000]`.
- Parse `bkit.autoCompactWindow` once in `readBkitConfig(root)`, falling back to `CONFIG_DEFAULTS.autoCompactWindow` (`300000`) when absent or invalid.

#### [MODIFY] `.bkit/core/engine/checks/before/repo.ts`

- **Existence Check:** Exists (299 lines).
- Export `detectInvalidAutoCompactWindow(cwd: string): PreflightFinding | null`: reads raw `package.json` → `bkit.autoCompactWindow`, returns `null` when absent or valid, and otherwise returns `{ id: "bkit-auto-compact-window-invalid", severity: "advisory", detect, action }` with self-contained inline fix naming `package.json` → `bkit.autoCompactWindow`, the bad value (`JSON.stringify(raw)`), the accepted integer range `100,000`–`1,000,000`, and the default `300000` in force.

#### [MODIFY] `.bkit/core/engine/checks/before/index.ts`

- **Existence Check:** Exists (204 lines).
- Import and call `detectInvalidAutoCompactWindow(cwd)` in `runPreflight`, pushing any returned finding into `advisories`.

### Claude Subagent Rendering & Drift Check (WS-2)

#### [MODIFY] `.bkit/core/engine/install/modules/index.ts`

- **Existence Check:** Exists (311 lines).
- Add optional `autoCompactWindow?: number` to `ModuleContext` (defaulting to `CONFIG_DEFAULTS.autoCompactWindow` when absent in isolated tests).

#### [MODIFY] `.bkit/core/engine/commands/install/install.ts`

- **Existence Check:** Exists (618 lines).
- Read `autoCompactWindow` from `readBkitConfig(process.cwd())`, pass it into `ctx: ModuleContext`, and pass the window-only drift flag and value into `reportCheckDrift`.

#### [MODIFY] `.bkit/core/engine/commands/install/upgrade.ts`

- **Existence Check:** Exists (1077 lines).
- Read `autoCompactWindow` from `readBkitConfig(process.cwd())` and pass it into `renderCtx: ModuleContext`.

#### [MODIFY] `.bkit/core/engine/install/modules/claude.ts`

- **Existence Check:** Exists (352 lines).
- In `renderClaudeAgentsCommands(ctx)`, insert `autoCompactWindow: ${autoCompactWindow}` as the last YAML frontmatter key on every `.claude/agents/bkit-*.md` agent (before the closing `---` line), leaving `.claude/commands/bkit-*.md` unchanged. At default `300000`, the rendered bytes match the prior layout byte-for-byte.
- Export a small helper (or track on `ctx`) to determine whether drifting `.claude/agents/bkit-*.md` files differ from disk solely on the `autoCompactWindow:` frontmatter line.

#### [MODIFY] `.bkit/core/prompts/bkit-*.md` (40 files)

- **Existence Check:** 40 files confirmed via `git grep -l "autoCompactWindow" .bkit/core/prompts/ | wc -l`.
- Remove the literal `autoCompactWindow: 300000` frontmatter line from all 40 prompt source files.

#### [MODIFY] `.bkit/core/engine/render/hosts.ts`

- **Existence Check:** Exists (746 lines).
- Remove the four stale `// autoCompactWindow dropped: ...` comments at lines 217, 313, 537 and 690.

#### [MODIFY] `.bkit/core/engine/commands/install/check.ts`

- **Existence Check:** Exists (64 lines).
- Update `reportCheckDrift` to accept optional window-only drift context (`{ autoCompactWindowOnlyDrift?: boolean; autoCompactWindow?: number }`) and emit `${LOG_PREFIX} bkit.autoCompactWindow changed to ${autoCompactWindow}: run bkit upgrade` when drifting agent files differ only in the `autoCompactWindow:` line.

#### [MODIFY] `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** Exists (10 lines).
- Lower `prompts.ceiling` by 80 words (from `84102` to `84022`) to match the removal of `autoCompactWindow: 300000` across 40 prompt files, with a concise reason.

### Setup Tip & Setting Documentation (WS-3)

#### [MODIFY] `.bkit/core/engine/checks/tips/detect.ts`

- **Existence Check:** Exists (818 lines).
- Export `claudeSettingsValue(cwd: string, key: string): { found: boolean; value: unknown }` (reading `.claude/settings.local.json` first, then `.claude/settings.json`).
- Export `codexTopLevelValue(cwd: string, key: string): { found: boolean; raw: string; numberValue: number | null }` (parsing top-level `key = <value>` above the first `[table]` header, stripping inline `#` comments).

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.ts`

- **Existence Check:** Exists (713 lines).
- Widen `SetupTip.resolve` to `resolve?: (cwd: string) => { ask: string; steps: string; caution?: string }`.
- Add `compactionWindowTipText(cwd: string)` and attach it as `resolve` on `compaction-window`:
  - Reads `window = readBkitConfig(cwd).autoCompactWindow`.
  - Renders `ask`, `steps` and `caution` with `window` (`"autoCompactWindow": ${window}`, `model_auto_compact_token_limit = ${window}`, `AGY_CLI_AUTO_COMPACT_OVERRIDE=${window}` where Antigravity is installed, and `${window.toLocaleString("en-US")} tokens` in `caution`).
  - When `.claude/settings.json` / `.claude/settings.local.json` or `.codex/config.toml` sets a different value, names both the current host value and the configured `bkit.autoCompactWindow` value (`1198-compaction-tip-flags-mismatch`).
- Update `compaction-window` `fires(cwd)`:
  - Fires when Claude is installed and `autoCompactWindow` is missing or `!== window`.
  - Fires when Codex is installed and top-level `model_auto_compact_token_limit` is missing or `!== window`.
  - Fires when Antigravity is installed and `process.env.AGY_CLI_AUTO_COMPACT_OVERRIDE?.trim()` is empty/unset.
  - Remains silenceable through `bkit.advisories.ignore`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — no existing file is deleted or replaced. The 40 literal `autoCompactWindow: 300000` lines in `.bkit/core/prompts/bkit-*.md` and the 4 `autoCompactWindow dropped` comments in `.bkit/core/engine/render/hosts.ts` are removed in place as `renderClaudeAgentsCommands` takes ownership of emitting the key.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Document `package.json` → `bkit.autoCompactWindow` (integer `100,000`–`1,000,000`, default `300000`, advisory `bkit-auto-compact-window-invalid`) beside `bkit.workflows.tasks` (TASK 1). |
| `.bkit/core/.bkit/prompts.md` | Update lines 33 and 95 to state that `autoCompactWindow` is rendered from `bkit.autoCompactWindow` (default `300000`) rather than hard-coded as a literal in prompt sources (TASK 2). |
| `docs/observability.md` | Add `[bkit-check] bkit.autoCompactWindow changed to {value}: run bkit upgrade` to § Log Format (TASK 3). |
| `.bkit/core/.bkit/providers.md` | Update § Context compaction and line 173 to name `bkit.autoCompactWindow` and its `300000` default instead of literal `300000`, and note beside the setting that Codex never compacts later than 90% of the model window (TASK 4). |
| `DETAILS.md` | Update line 519 to name `bkit.autoCompactWindow` (default `300000`) where it describes the compaction window and setup tip (TASK 4). |
| Installed mirrors (`.bkit/workflows.md`, `.bkit/prompts.md`, `.bkit/providers.md`, `.claude/agents/bkit-*.md`) | Re-rendered via `pnpm exec tsx .bkit/core/engine/cli.ts upgrade` (TASK 5). |

## Rollback Strategy

Code-only — `git revert` sufficient. No database migrations, no persisted ledger schema changes, and no file upgrade migrations are introduced; reverting the commit and running `pnpm build && pnpm exec tsx .bkit/core/engine/cli.ts upgrade` restores the prior literal frontmatter and tip behaviour cleanly.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Configurable compaction window across settings, Claude render, drift check and setup tip

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `bkit.autoCompactWindow` config parsing, range validation, preflight advisory and workflow doc
  - **READ:** `docs/architecture.md`: package boundaries and file placement
  - **READ:** `docs/security.md`: input validation rules
  - **READ:** `docs/testing.md`: unit test conventions
  - **READ:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: existing config, `BkitConfig`, `CONFIG_DEFAULTS` and `invalidTaskCaps` pattern
  - **READ:** `detectInvalidTaskCaps` in `.bkit/core/engine/checks/before/repo.ts`: existing preflight advisory and `bkitWorkflows` pattern
  - **READ:** `runPreflight` in `.bkit/core/engine/checks/before/index.ts`: preflight detector wiring
  - **UPDATE:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: add `autoCompactWindow: number` (default `300000`) to `BkitConfig` and `CONFIG_DEFAULTS`, export `AUTO_COMPACT_WINDOW_MIN` (`100_000`), `AUTO_COMPACT_WINDOW_MAX` (`1_000_000`) and `invalidAutoCompactWindow(raw: unknown): boolean`, and parse `bkit.autoCompactWindow` with fallback to `300000`
  - **UPDATE:** `.bkit/core/engine/checks/before/repo.ts`: export `detectInvalidAutoCompactWindow` emitting advisory `bkit-auto-compact-window-invalid` with self-contained inline fix naming `package.json` → `bkit.autoCompactWindow`, the bad value, the accepted range `100,000`–`1,000,000` and default `300000`
  - **UPDATE:** `runPreflight` in `.bkit/core/engine/checks/before/index.ts`: call `detectInvalidAutoCompactWindow(cwd)` and push any finding to `advisories`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document `bkit.autoCompactWindow` (range `100,000`–`1,000,000`, default `300000`, advisory `bkit-auto-compact-window-invalid`) beside `bkit.workflows.tasks`
  - **DONE WHEN:** `readBkitConfig` returns `300000` by default or on invalid values and accepts integers in `100,000`–`1,000,000`, `detectInvalidAutoCompactWindow` is wired into `runPreflight` with inline fix text, `.bkit/core/.bkit/workflows.md` documents the key, and the unit tests in `settings.test.ts` and `repo.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `defaults autoCompactWindow to 300000 and reads valid integers` fails on `autoCompactWindow` being undefined or not matching the configured integer
    - `.bkit/core/engine/shared/settings.test.ts` `accepts autoCompactWindow range bounds 100000 and 1000000` fails on boundary values `100000` or `1000000` being rejected or falling back to default
    - `.bkit/core/engine/shared/settings.test.ts` `falls back to 300000 on out-of-range or non-integer autoCompactWindow` fails on invalid values (`99999`, `1000001`, `250000.5`, `"300k"`, `null`, `true`) being accepted instead of falling back to `300000` and flagging `invalidAutoCompactWindow`
    - `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidAutoCompactWindow returns null when absent or valid` fails on `detectInvalidAutoCompactWindow` missing or returning a finding for valid/absent config
    - `.bkit/core/engine/checks/before/repo.test.ts` `detectInvalidAutoCompactWindow names the key path, bad value, range and default` fails on advisory id `bkit-auto-compact-window-invalid` or its inline action omitting the key path, bad value, range or default `300000`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Render `autoCompactWindow` in Claude subagent frontmatter and remove literals from prompt sources
  - **READ:** `docs/architecture.md`: install and render boundaries
  - **READ:** `docs/testing.md`: unit test conventions
  - **READ:** `ModuleContext` in `.bkit/core/engine/install/modules/index.ts`: context fields passed to host renderers
  - **READ:** `renderClaudeAgentsCommands` in `.bkit/core/engine/install/modules/claude.ts`: Claude agent and command rendering pipeline
  - **READ:** `applyEffortRemap` in `.bkit/core/engine/render/hosts.ts`: Claude frontmatter transform pattern and the 4 `autoCompactWindow dropped` comments (lines 217, 313, 537, 690)
  - **READ:** `.bkit/core/engine/commands/install/install.ts`: `ModuleContext` builder for install and check
  - **READ:** `.bkit/core/engine/commands/install/upgrade.ts`: `ModuleContext` builder for upgrade
  - **READ:** `.bkit/core/.bkit/prompts.md`: lines 33 and 95 describing `autoCompactWindow`
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: prompt word ceiling record
  - **UPDATE:** `ModuleContext` in `.bkit/core/engine/install/modules/index.ts`: add optional `autoCompactWindow?: number`
  - **UPDATE:** `.bkit/core/engine/commands/install/install.ts`: pass `autoCompactWindow: readBkitConfig(process.cwd()).autoCompactWindow` into `ModuleContext`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: pass `autoCompactWindow: readBkitConfig(process.cwd()).autoCompactWindow` into `ModuleContext`
  - **UPDATE:** `renderClaudeAgentsCommands` in `.bkit/core/engine/install/modules/claude.ts`: insert `autoCompactWindow: <value>` (default `CONFIG_DEFAULTS.autoCompactWindow`) as the last YAML frontmatter key on `.claude/agents/bkit-*.md` agents only, keeping output byte-identical at `300000`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: remove the literal `autoCompactWindow: 300000` frontmatter line from this file and the other 39 `.bkit/core/prompts/bkit-*.md` prompt sources
  - **UPDATE:** `.bkit/core/engine/render/hosts.ts`: remove the four `autoCompactWindow dropped` comments at lines 217, 313, 537 and 690
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lower `prompts.ceiling` by 80 words (`84102` to `84022`) with reason noting the removed `autoCompactWindow` literals
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update lines 33 and 95 to describe `autoCompactWindow` as rendered from `bkit.autoCompactWindow` (default `300000`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** no `.bkit/core/prompts/bkit-*.md` file contains `autoCompactWindow`, `renderClaudeAgentsCommands` emits `autoCompactWindow: <value>` as the last frontmatter key on Claude agents (byte-identical at `300000`) and not on commands, non-Claude renderers still drop `autoCompactWindow`, `bkit-text-ceiling.json` matches the new word count, `.bkit/core/.bkit/prompts.md` is updated, and `hosts.test.ts` and `claude.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `no shipped bkit prompt source contains autoCompactWindow` fails on shipped `.bkit/core/prompts/bkit-*.md` files still containing a literal `autoCompactWindow` line
    - `.bkit/core/engine/install/modules/claude.test.ts` `renderClaudeAgentsCommands inserts configured autoCompactWindow as last frontmatter key` fails on rendered `.claude/agents/bkit-*.md` missing `autoCompactWindow: 250000` as the last frontmatter key
    - `.bkit/core/engine/install/modules/claude.test.ts` `renderClaudeAgentsCommands output at default 300000 is byte-identical to prior layout` fails on rendered frontmatter at default `300000` differing in key order or whitespace from the prior layout
    - `.bkit/core/engine/install/modules/claude.test.ts` `renderClaudeAgentsCommands leaves command files without autoCompactWindow` fails on `.claude/commands/bkit-*.md` receiving an `autoCompactWindow` line

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Emit `bkit check` one-line cause summary for `bkit.autoCompactWindow` drift and document log pattern
  - **READ:** `docs/observability.md`: § Log Format (`[bkit-check]` prefix rules)
  - **READ:** `docs/testing.md`: unit and integration test conventions
  - **READ:** `reportCheckDrift` in `.bkit/core/engine/commands/install/check.ts`: drift exit and stderr reporting
  - **READ:** `renderClaudeAgentsCommands` in `.bkit/core/engine/install/modules/claude.ts`: Claude mirror write tracking
  - **READ:** `.bkit/core/engine/commands/install/install.ts`: `reportCheckDrift` call site in `runInstall`
  - **UPDATE:** `.bkit/core/engine/commands/install/check.ts`: accept window-only drift info in `reportCheckDrift` and print `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade` when drifting `.claude/agents/bkit-*.md` files differ solely on the `autoCompactWindow:` line
  - **UPDATE:** `.bkit/core/engine/install/modules/claude.ts`: track whether drifting `.claude/agents/bkit-*.md` files differ only on the `autoCompactWindow:` line
  - **UPDATE:** `.bkit/core/engine/commands/install/install.ts`: pass the window-only drift flag and configured value into `reportCheckDrift`
  - **UPDATE:** `docs/observability.md`: add `[bkit-check] bkit.autoCompactWindow changed to {value}: run bkit upgrade` under § Log Format
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit check` exits 1 and prints `[bkit-check] bkit.autoCompactWindow changed to <value>: run bkit upgrade` when `bkit.autoCompactWindow` changes without upgrade, omits the summary line when other drift exists, `bkit upgrade` clears the drift while keeping `.agents/plugins/bkit/agents/*.md` free of `autoCompactWindow`, `docs/observability.md` documents the pattern, and `check.test.ts` and `check.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/install/check.test.ts` `reportCheckDrift prints the autoCompactWindow summary line when agent drift is window-only` fails on stderr missing "[bkit-check] bkit.autoCompactWindow changed to 250000: run bkit upgrade"
    - `.bkit/core/engine/commands/install/check.test.ts` `reportCheckDrift omits the autoCompactWindow summary line when other drift exists` fails on stderr printing the autoCompactWindow summary line when non-window drift is present
    - `.bkit/core/engine/commands/install/check.integration.test.ts` `changing bkit.autoCompactWindow triggers drift and prints the summary line until upgrade` fails on `bkit check` missing the drift summary line after editing `bkit.autoCompactWindow`, or on `bkit upgrade` failing to update `.claude/agents/bkit-*.md` and clear drift

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Drive `compaction-window` tip from `bkit.autoCompactWindow` with Antigravity and mismatch detection, and update setting docs
  - **READ:** `docs/testing.md`: unit test conventions
  - **READ:** `claudeSettingsHas` in `.bkit/core/engine/checks/tips/detect.ts`: existing Claude and Codex (`codexTopLevelHas`) config probes
  - **READ:** `SETUP_TIPS` in `.bkit/core/engine/checks/tips/catalogue.ts`: existing `SetupTip` shape, `compaction-window` entry and `resolve` pattern
  - **READ:** `collectTips` in `.bkit/core/engine/checks/tips/index.ts`: how `tip.resolve(base)` merges returned fields
  - **READ:** `.bkit/core/.bkit/providers.md`: § Context compaction and line 173
  - **READ:** `DETAILS.md`: line 519 describing the compaction tip and window
  - **UPDATE:** `.bkit/core/engine/checks/tips/detect.ts`: export `claudeSettingsValue(cwd, key)` (with `.claude/settings.local.json` taking precedence over `.claude/settings.json`) and `codexTopLevelValue(cwd, key)` (reading top-level key value above the first `[table]` header)
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.ts`: widen `SetupTip.resolve` to include optional `caution`; add `compactionWindowTipText(cwd)` resolving `ask`, `steps` and `caution` from `readBkitConfig(cwd).autoCompactWindow` (including `AGY_CLI_AUTO_COMPACT_OVERRIDE=<value>` when Antigravity is installed, and naming both values on a Claude or Codex mismatch); update `compaction-window` `fires(cwd)` to fire on missing/mismatched Claude or Codex values or installed Antigravity without `AGY_CLI_AUTO_COMPACT_OVERRIDE`; keep the tip silenceable via `bkit.advisories.ignore`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: update § Context compaction and line 173 to reference `bkit.autoCompactWindow` (default `300000`) instead of literal `300000`, and state beside the setting that Codex never compacts later than 90% of the model window
  - **UPDATE:** `DETAILS.md`: update line 519 to reference `bkit.autoCompactWindow` (default `300000`)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `compaction-window` resolves `ask`, `steps` and `caution` from `bkit.autoCompactWindow`, fires on Antigravity without `AGY_CLI_AUTO_COMPACT_OVERRIDE` and on Claude/Codex value mismatches while naming both values, stays silenceable, `.bkit/core/.bkit/providers.md` and `DETAILS.md` reference `bkit.autoCompactWindow`, and `detect.test.ts` and `catalogue.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/detect.test.ts` `claudeSettingsValue reads shared and local settings with local precedence` fails on `claudeSettingsValue` missing or returning the shared value when `.claude/settings.local.json` overrides it
    - `.bkit/core/engine/checks/tips/detect.test.ts` `codexTopLevelValue reads top-level numeric value and ignores table keys` fails on `codexTopLevelValue` missing, failing to parse a top-level integer, or reading a key inside a `[table]` section
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `compaction-window resolve uses configured bkit.autoCompactWindow in ask, steps and caution` fails on resolved `ask`, `steps` or `caution` still hard-coding `300000` / `300,000` instead of `250000` / `250,000`
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `compaction-window fires on Antigravity-only install when AGY_CLI_AUTO_COMPACT_OVERRIDE is unset` fails on `compaction-window` returning false for an Antigravity-only repo with no override env var or omitting `AGY_CLI_AUTO_COMPACT_OVERRIDE` from resolved text
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `compaction-window stays quiet on Antigravity-only install when AGY_CLI_AUTO_COMPACT_OVERRIDE is set` fails on `compaction-window` firing when `AGY_CLI_AUTO_COMPACT_OVERRIDE` is set in the environment
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `compaction-window fires on Claude or Codex value mismatch and names both values` fails on `compaction-window` returning false when host config differs from `bkit.autoCompactWindow` or omitting either value from resolved text
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `compaction-window stays silenceable via bkit.advisories.ignore` fails on `collectTips` still returning `compaction-window` when `bkit.advisories.ignore` includes it

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Rebuild `dist/`, re-render installed mirrors and verify on a fresh scratch consumer
  - **READ:** `docs/technology.md`: build output (`dist/`) and mirror sync conventions
  - **UPDATE:** `dist/cli.js`: rebuild compiled CLI output under `dist/` via `pnpm build`
  - **UPDATE:** `.bkit/workflows.md`: re-render installed workflow catalog mirror via `pnpm exec tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/prompts.md`: re-render installed prompts catalog mirror via `pnpm exec tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.bkit/providers.md`: re-render installed providers catalog mirror via `pnpm exec tsx .bkit/core/engine/cli.ts upgrade`
  - **UPDATE:** `.claude/agents/bkit-plan-generate.md`: re-render all 40 `.claude/agents/bkit-*.md` mirrors via `pnpm exec tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** `pnpm build` succeeds, `pnpm exec tsx .bkit/core/engine/cli.ts upgrade` leaves `bkit check` and `pnpm bkit:check:dist` green with `.claude/agents/bkit-*.md` byte-identical at the `300000` default, and a dogfood run of `node dist/cli.js install --claude --antigravity` followed by `check` and `upgrade` on a fresh scratch directory verifies the on-disk footprint
  - **TEST FIRST:** n/a — generated build output and mirror re-render, verified by `bkit check`, `pnpm bkit:check:dist` and the dogfood run

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration`, `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling` and `pnpm bkit check` pass.
- [ ] **Test Synchronization:** Existing `hosts.test.ts` (`autoCompactWindow` describe block) and `catalogue.test.ts` (`compaction-window` test) updated in place to match renderer-inserted frontmatter and dynamic tip resolution.
- [ ] **Build Configuration:** `tsconfig.json` compiles `.bkit/core/engine/**/*.ts` to `dist/` and excludes `*.test.ts` and `*.integration.test.ts` (checked by `pnpm bkit:check:dist` and `pnpm typecheck`).
- [ ] **Unit (`settings.test.ts`, `repo.test.ts`, `hosts.test.ts`, `claude.test.ts`, `check.test.ts`, `detect.test.ts`, `catalogue.test.ts`):** All 18 unit tests in the Derived Test Matrix pass via `pnpm test:coverage:unit`.
- [ ] **Integration (`check.integration.test.ts`):** End-to-end temporary-consumer `install` → edit `bkit.autoCompactWindow` → `check` (drift + summary line) → `upgrade` → `check` (clean) passes via `pnpm test:integration`.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer checkout with `--claude --antigravity` installed (`node dist/cli.js install --claude --antigravity`), confirm all 40 `.claude/agents/bkit-*.md` carry `autoCompactWindow: 300000` as their last frontmatter key and `.agents/plugins/bkit/agents/*.md` contain no `autoCompactWindow` line.
- [ ] **Step 2:** Set `"bkit": { "autoCompactWindow": 250000 }` in the scratch consumer's `package.json`, run `node dist/cli.js check` and confirm it exits 1 with `[bkit-check] bkit.autoCompactWindow changed to 250000: run bkit upgrade`.
- [ ] **Step 3:** Run `node dist/cli.js upgrade` and `node dist/cli.js check`; confirm exit 0 and `autoCompactWindow: 250000` in `.claude/agents/bkit-*.md`.
- [ ] **Step 4:** Run `node dist/cli.js tips` with `.claude/settings.json` set to `{"autoCompactWindow": 300000}` and `AGY_CLI_AUTO_COMPACT_OVERRIDE` unset; confirm `compaction-window` names `250000`, `300000` and `AGY_CLI_AUTO_COMPACT_OVERRIDE=250000`.
