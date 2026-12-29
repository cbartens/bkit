# Brief: group 1 — Raised Subagent Settings, Host Twin Rendering, and Engine Loop-Tier Contract (tests)

Plan: Fix Loops Raise Model or Effort Implementation Plan

## Why and what

### Context

Fix loops in `/bkit-build` (`build.verify`, `build.holistic`, `build.tests`, `build.challenge`) and `/bkit-debug` (`debug.fix`) run round 2 at the same model and effort as round 1 even when the engine's existing `loopTrend` (`counters.ts`), `roundTrend` (`challenge.ts`), or `repeatTests` (`ledgers/status.ts`) signals show round 1 did not help. `#907` already dropped the legacy `STANDARD` / `PIVOT` / `FINAL` strategy labels in favour of `repeatTests`, and `#1193` settled the `step-done` status row field names (`trend`, `tier`, `model`, `effort`) so raised fix-loop rounds can be compared cleanly against normal rounds. Completing `#1192` also discharges open deferral `1188-fix-loop-tier-raising-1192`.

This plan wires all five fix loops to evaluate trend and repeat tests through the engine before every fix round after the first, synthesize raised twin agent files across all five hosts from a single raised-pins table in `.bkit/core/.bkit/prompts.md` (with no hardcoded code defaults), raise only the fixer on unhelpful rounds (`bkit-build-plan-gaps-remediate` for `build.verify` and `build.holistic`; `bkit-debug-failure-diagnose` for `build.tests` and `debug.fix`), keep `build.challenge` normal while recording its trend, update the `build.tests` pause recommendation per the owner's 2026-12-08 decisions, align `build.verify` Step 8 and `build.tests` Step 12 to fix-round counting and `debug.fix` Loop Question with `build.tests` per the owner's 2026-12-17 Gate 1 rulings (`Q1:A, Q2:A, Q3:B, Q4:A, Q5:A`), and record `trend`, `tier`, `model`, and `effort` on each fix step's `step-done` row.

**Outcome & Raised-Tier Summary (from `#1192` § Outcome and § Raising on each host):**

<!-- prettier-ignore -->
| Loop | Step raised | Normal tier (Claude) | Raised tier (Claude) | Pin source (Q2: A, confirmed 2026-12-17) |
| --- | --- | --- | --- | --- |
| `build.verify` | `bkit-build-plan-gaps-remediate` | Sonnet medium | Opus medium | Model: `bkit-build-plan-verify`; Effort: `bkit-plan-scope-check` |
| `build.holistic` | `bkit-build-plan-gaps-remediate` | Sonnet medium | Opus medium | Model: `bkit-build-plan-verify`; Effort: `bkit-plan-scope-check` |
| `build.tests` | `bkit-debug-failure-diagnose` | Opus high | Opus xhigh | Model: `bkit-debug-failure-diagnose`; Effort: `bkit-debug-failure-soak` |
| `debug.fix` | `bkit-debug-failure-diagnose` | Opus high | Opus xhigh | Model: `bkit-debug-failure-diagnose`; Effort: `bkit-debug-failure-soak` |
| `build.challenge` | `bkit-build-plan-tests` and `bkit-build-plan-tasks` (fix groups only) | Sonnet medium | Not raised (owner, 2026-12-08) | Records `trend` and `tier: "normal"` only |

**Related Issues:**

- #1192 — Feature: Fix loops raise model or effort when a round does not help (open) — https://github.com/cbartens/bkit/issues/1192
- #1188 — Engine: enforce the manager's unstick cap (maxEscalate) (open) — https://github.com/cbartens/bkit/issues/1188
- #1193 — Status rows: one set of types for owner and manager directions (open) — https://github.com/cbartens/bkit/issues/1193
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (closed) — https://github.com/cbartens/bkit/issues/907
- #965 — Build fix loop: one engine-decided rule for resume, skip and re-test (closed) — https://github.com/cbartens/bkit/issues/965
- #977 — Effort by role: high to design, xhigh to review, medium to build (closed) — https://github.com/cbartens/bkit/issues/977
- #883 — Validate findings and make review converge (closed) — https://github.com/cbartens/bkit/issues/883
- #1177 — Build challenge: judge each finding against the plan's goal (closed) — https://github.com/cbartens/bkit/issues/1177
- #1097 — Feature: Evaluate engineering practices for adoption (open) — https://github.com/cbartens/bkit/issues/1097
- #1108 — Subscription values (open) — https://github.com/cbartens/bkit/issues/1108
- #1283 — Feature: Close five-host parity gaps and gate them pre-release (open) — https://github.com/cbartens/bkit/issues/1283

---

### Narrative

The first fix and every challenge fix use normal effort. For each later ordinary fix, the engine raises only the designated fixer or diagnosis when progress stalls, failures increase, or a test fails again. When the count falls without a repeat, the next ordinary fix returns to normal effort. The existing limit and the owner’s exception for extra rounds stay in place.

### Success Criteria

- Before every fix round after the first, each of the five loops works out its trend through the engine (`counters progress`, or `challenge merge` for the challenge), and records it on the fix step's status row.
- For the four eligible loops, choose the tier anew on each ordinary round after the first. Raise on `stuck`, `worse`, or non-empty `repeatTests`. Use `normal` for `closing` or `unknown` with no repeat, even after a raised fix. Only an owner-granted round after the limit can inherit a prior raise.
- Each agent's normal and raised tier are settings next to the existing per-agent model picks, with no default hidden in code. A missing setting fails loudly.
- The fix step's status row records the trend and the tier it ran on, so `bkit stats` can compare pass rate and cost of raised rounds against normal ones.
- The subagent raise in § Raising on each host is written into `.bkit/core/.bkit/prompts.md` next to the per-agent pins (§ Models and § Effort tiers), and each host's raised pins come from it. No host gets a raised pick of its own.
- Test both tiers in each eligible loop, including a return to normal after progress and a raise when a test repeats despite progress. Verify that `build.challenge` records the trend and stays normal.
- After the automated checks pass, compare real runs with the pre-change baseline for fix-loop pass rate and cost per run under Q4.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `debug.soak` (already Opus xhigh), `ship.merge` (no agent; a red CI run goes to `/bkit-debug`) and `design.grill` (questions to the owner, not fixes) | `Exempt`: explicitly excluded by issue `#1192` § Constraints and non-goals — soak is already at top tier, `ship.merge` has no fix agent, and `design.grill` asks questions rather than applying fixes | Not planned for fix-loop raising |
| No voting between several cheap agents — in the paper, several cheap models answer the same item and the gate checks whether they agree; that needs one right answer to agree on, which a multi-file fix does not have | `Exempt`: explicitly excluded by issue `#1192` § Constraints and non-goals — multi-file fixes lack a single exact answer to vote on | Separate research issue if revisited |
| No swarm layer or strategy search — the paper's shared signal store and its automatic tuning of strategy settings are out of scope | `Exempt`: explicitly excluded by issue `#1192` § Constraints and non-goals — high complexity for at most ~1.2 points reported in the paper | Separate research issue if revisited |
| Not the manager's unstick — `#1188` covers a stuck worker in a managed run, after a loop's rounds are used up; this issue acts earlier, inside the loop, and needs no manager | `Exempt`: explicitly excluded by issue `#1192` § Constraints and non-goals — tracked independently in `#1188` | `#1188` |
| Cheaper re-check after a fix round when the loop is closing (2026-12-08 issue comment proposal to lower `bkit-build-plan-verify` on `closing` re-checks) | `Exempt`: separate owner-decision proposal requiring a side-by-side verify trial before changing quality-gate pins, and `#1192` constrains "Raise the fixer, never the checker" | New trial / follow-up issue if owner approves the proposal |
| Extending consumer `## Model Overrides` (`anthropic`) to all 40 normal Claude subagents in `install.ts` / `claude.ts` | `Exempt`: outside `#1192`, which only requires raised fix-loop twin settings and non-Claude provider override parity (preserving `prompts.md:689`) | Separate follow-up issue if Claude `Model Overrides` is ever requested |
| Adding a raised-vs-normal pass-rate and cost report section to `bkit stats` (`.bkit/stats.md`) and `run-facts.ts` | `Exempt`: `#1192` and `#1193` specify recording `trend`, `tier`, `model`, and `effort` on `step-done` rows; report aggregation waits until real runs populate raised rows | Follow-up `bkit stats` issue once real runs populate raised-round rows |

## Where it fits

- Group 1: Raised Subagent Settings, Host Twin Rendering, and Engine Loop-Tier Contract — this group
  - TASK 1: Add `### Raised subagent pins` to `.bkit/core/.bkit/prompts.md` and strict raised-pin parsing in `render/models.ts` — open
  - TASK 2: Synthesize raised twin agent files across all five hosts (install, upgrade, uninstall) and rewrite multi-agent `**Subagent:**` and exit-11 re-ask lines — open
  - TASK 3: Extend `status.jsonl` row types in `ledgers/status.ts` and add engine loop-tier resolution (`--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) in `loops.ts` and `counters.ts` — open
  - TASK 4: Persist `challenge-merge` trend without ESM cycles, record `trend`/`tier`/`model`/`effort` in `steps.ts`, update `build.tests`/`debug.fix` pause, resume, and fix-round allowance counting in `decisions.ts`, and sync `.bkit/core/.bkit/cli.md` — open
- Group 2: Workflow Wiring, Documentation, and Rendered Host Mirrors — next
  - TASK 5: Wire `build.verify` / `build.tests` fix-round counting (`Q5: A`) and `build.verify`, `build.holistic`, `build.tests`, and `build.challenge` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-build.md` — open
  - TASK 6: Wire `debug.fix` Loop Question raise-and-continue (`Q5: A`) and Step 6 trend/tier dispatch and recording into `.bkit/core/workflows/bkit-debug.md` and sync shared clauses — open
  - TASK 7: Update shipped and repository documentation (`workflows.md`, `providers.md`, `data-schema.md`, `observability.md`, `testing.md`, `capabilities.md`) — open
  - TASK 8: Sync final generated artifacts, workflow snapshots, dist build, dogfood host mirrors, worktree graph, and fresh scratch-consumer dogfood check — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `### Raised subagent pins` to `.bkit/core/.bkit/prompts.md` and strict raised-pin parsing in `render/models.ts`
  - **READ:**
    - `docs/technology.md`: § Stack and § Conventions for the model registry and canonical sources.
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Docs before editing `.bkit/core/.bkit/prompts.md`.
    - `.bkit/core/.bkit/prompts.md`: `§ Models`, `§ Effort tiers`, and `§ Model Overrides` (including line 689 keeping Claude pins non-overridable via `## Model Overrides`).
    - `parseModelLookup` in `.bkit/core/engine/render/models.ts`: existing model/effort table parsers (`buildOpencodeModelLookup`, `buildAntigravityModelLookup`, `parseEffortMap`, `applyModelOverrides`, `unknownModelOverrides`, `configuredModel`).
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: existing `§ Models` parity checks.
  - **UPDATE:**
    - `.bkit/core/.bkit/prompts.md`: add `### Raised subagent pins` table right after `§ Models` (`bkit-build-plan-gaps-remediate` → `bkit-build-plan-gaps-remediate-raised` with `Model pins from` = `bkit-build-plan-verify` and `Effort from` = `bkit-plan-scope-check`; `bkit-debug-failure-diagnose` → `bkit-debug-failure-diagnose-raised` with `Model pins from` = `bkit-debug-failure-diagnose` and `Effort from` = `bkit-debug-failure-soak` per confirmed `Q2: A`), per-host normal-vs-raised summary table (documenting that when a provider's resolved raised model and effort both match normal, effort steps up one tier `low` → `medium` → `high` → `xhigh` clamped to the model cap — so Google `gaps-remediate` raises `gemini-4-neon medium` → `gemini-4-neon high` instead of a no-op — plus `opencode-go` `xhigh` clamp), and non-Claude `Model Overrides` guidance for raised twins (leaving `prompts.md:689` Claude-pin policy unchanged). Follow `.bkit/core/.bkit/authoring.md` (plain complete sentences, dense and token-efficient without losing meaning, zero `;` instruction chaining, zero conditions or routes inside `()`), route any sentence shared by 2+ shipped files through `.bkit/instructions.md` § Clauses, and verify `pnpm bkit:text:ceiling check` stays clean.
    - `.bkit/core/engine/render/models.ts`: add `RaisedSubagentSpec`, `parseRaisedSubagents`, `parseAnthropicModelLookup`, `parseAgentEffortLookup`, and `extendLookupsWithRaised` to parse `### Raised subagent pins` strictly (throw on missing section, empty/malformed table, duplicate keys, or unknown `§ Models` / effort rows — zero hardcoded defaults), resolve raised pins per provider/host — stepping up effort by one tier (`low` → `medium` → `high` → `xhigh`, clamped to the model's effort cap) whenever a provider's resolved raised `(model, effort)` equals its normal `(model, effort)`, as on Google/Antigravity. The equal-pick check compares the picks before any provider drops the effort setting. The effort step-up is skipped where the provider writes no effort setting: on OpenCode `ollama`, `.bkit/core/.bkit/prompts.md` says it "gets no variant on any model", so its raised twin files carry no `variant:` — and support non-Claude consumer `## Model Overrides` targeting either the source agent or the raised twin name (keeping Claude raised pins driven strictly by `§ Models`, with no `anthropic` override path).
    - `.bkit/core/engine/render/models.test.ts`: add unit tests for raised-pin resolution and loud failure on missing config.
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: add parity test asserting every row of `### Raised subagent pins` resolves against `§ Models` and `§ Effort tiers`.
  - **DEPENDS ON:** none
  - **DONE WHEN:** `parseRaisedSubagents` resolves both raised twins from `.bkit/core/.bkit/prompts.md`, throws loudly when any raised setting or referenced agent is missing, and all four planned tests in `models.test.ts` and `models-table-parity.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents resolves gaps-remediate and diagnose raised pins from prompts.md and steps up effort when normal and raised pins would otherwise match` fails on missing/unresolved raised subagent specs or Google `gaps-remediate-raised` staying at `gemini-4-neon medium` instead of stepping up to `high`
    - `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents fails loudly when raised section or source agent pin is missing` fails on missing raised settings silently falling back instead of throwing
    - `.bkit/core/engine/render/models.test.ts` `extendLookupsWithRaised writes no variant for ollama raised twins` fails if the equal-pick check runs after the effort setting is dropped or the effort step-up writes an effort for `ollama`, so its raised agent files would carry a `variant:` field
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `raised subagent pins table references existing models and effort rows` fails on raised subagent pins table missing or referencing unknown agents

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Synthesize raised twin agent files across all five hosts (install, upgrade, uninstall) and rewrite multi-agent `**Subagent:**` and exit-11 re-ask lines
  - **READ:**
    - `docs/architecture.md`: § Package boundaries and § Install Lifecycle for package-relative rendering.
    - `docs/security.md`: § Trust boundaries and § Input validation for preserving base tools and permissions.
    - `docs/testing.md`: § Integration and § Test first for non-mock install, upgrade, and provider-switch tests.
    - `applyT2` in `.bkit/core/engine/render/hosts.ts`: host command and agent transforms (`rewriteInvocations`, `applyT3`, `applyCodexAgent`, `applyOpencodeToolRewrites`, `applyOpencodeAgent`, `applyAntigravityToolRewrites`, `applyAntigravityPrompt`).
    - `listRenderedOutputs` in `.bkit/core/engine/install/modules/index.ts`: shared `ModuleContext` and managed-output listing.
    - `runClaudeModule` in `.bkit/core/engine/install/modules/claude.ts`: Claude agent rendering and orphan removal.
    - `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts`: Codex TOML agent rendering and orphan removal.
    - `runCursorModule` in `.bkit/core/engine/install/modules/cursor.ts`: Cursor agent rendering and orphan removal.
    - `runOpencodeModule` in `.bkit/core/engine/install/modules/opencode.ts`: OpenCode agent rendering and orphan removal (including `ollama` omitting `variant:`).
    - `runAntigravityModule` in `.bkit/core/engine/install/modules/antigravity.ts`: Antigravity agent rendering and orphan removal.
    - `runInstall` in `.bkit/core/engine/commands/install/install.ts`: model lookup construction and `unknownModelOverrides` check (including `dryRun: true` `bkit check` parity).
    - `runUpgradeCommand` in `.bkit/core/engine/commands/install/upgrade.ts`: upgrade-time model lookup construction.
    - `rerenderOpencodeMirrors` in `.bkit/core/engine/commands/install/uninstall.ts`: surgical OpenCode provider uninstall mirror re-render.
  - **UPDATE:**
    - `.bkit/core/engine/render/hosts.ts`: update `rewriteInvocations` (Cursor, OpenCode) and `applyAntigravityToolRewrites` (Antigravity) to rewrite every backticked `@bkit-*` token on BOTH `**Subagent:**` lines and exit-11 re-ask `invoke` lines (not only the first match), keeping gate checklists and prose untouched; add `rewritePromptFrontmatter` to swap `name`, `model`, and `effort` while keeping body, `tools`, `permissionMode`, `maxTurns`, and `autoCompactWindow` intact.
    - `.bkit/core/engine/install/modules/index.ts`: add optional `raisedSubagents`, `anthropicModelLookup`, and `raisedEffortLookup` to `ModuleContext` (tolerating direct unit-test harnesses that omit them while real install, upgrade, and uninstall always populate them); confirm `listRenderedOutputs` dynamic `bkit-*` scan covers raised twins.
    - `.bkit/core/engine/install/modules/claude.ts`: render raised twin agent files from base prompts using `anthropicModelLookup` + `raisedEffortLookup` (leaving base Claude agents untouched) and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/codex.ts`: render raised twin TOML agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/cursor.ts`: render raised twin agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/opencode.ts`: render raised twin agent files from base prompts using raised lookups (omitting `variant:` on `ollama`) and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/antigravity.ts`: render raised twin agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/commands/install/install.ts`: build raised lookups via `extendLookupsWithRaised` and include raised twin names in `unknownModelOverrides` known agents (applying identically on `bkit check` `dryRun: true`).
    - `.bkit/core/engine/commands/install/upgrade.ts`: build raised lookups via `extendLookupsWithRaised` on `renderCtx`.
    - `.bkit/core/engine/commands/install/uninstall.ts`: update `rerenderOpencodeMirrors` to build raised lookups identically to `install.ts` and `upgrade.ts` so surgical OpenCode provider uninstall preserves `.opencode/agents/*-raised.md` and zero `bkit check` drift.
    - `.bkit/core/engine/install/modules/claude.test.ts`: sweep line 199 `expect(agentFiles).toHaveLength(40)` → `42` (passing raised lookups in `ModuleContext` or verifying twin count cleanly).
    - `.bkit/core/engine/commands/install/check.integration.test.ts`: sweep lines 863 and 870 `expect(claudeAgents).toHaveLength(40)` / `expect(agyAgents).toHaveLength(40)` → `42` and verify direct `ModuleContext` fixtures stay green (also check `opencode.integration.test.ts`, `payload-links.integration.test.ts`, and `template-copies.integration.test.ts`).
    - `.bkit/core/engine/render/hosts.test.ts`: add unit tests for multi-agent `**Subagent:**` line and exit-11 re-ask multi-token rewrites.
    - `.bkit/core/engine/install/modules/index.integration.test.ts`: add 5-host twin render (asserting pins against live `prompts.md` `§ Models` cells, including Google's `gemini-4-neon` default, OpenCode `ollama` omitting `variant:`, and `opencode-go` `xhigh` clamp), zero-drift `bkit check` + non-Claude raised `Model Overrides`, and `bkit upgrade --auto-apply` + `uninstall.ts` `rerenderOpencodeMirrors` integration tests.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Installing, upgrading, or switching OpenCode providers via `uninstall.ts` renders and preserves `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` with pins matching live `prompts.md` and identical prompt bodies across all five hosts (omitting `variant:` on `ollama`), `bkit check` reports zero drift with no false unknown-agent advisories on raised `Model Overrides`, multi-agent `**Subagent:**` and exit-11 re-ask lines rewrite cleanly on Cursor/OpenCode/Antigravity, swept 42-agent tests pass, and all five planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity` fails on second `@bkit-*-raised` token remaining unrewritten on `**Subagent:**` lines
    - `.bkit/core/engine/render/hosts.test.ts` `rewrites every normal and raised agent token on exit-11 re-ask invoke lines across Cursor, OpenCode, and Antigravity` fails on second `@bkit-*-raised` token remaining unrewritten on exit-11 re-ask lines
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install renders raised twin agent files matching live prompts.md pins on all five hosts and omits variant on ollama` fails on missing raised twin files, pins diverging from live `prompts.md`, or `variant:` appearing on OpenCode `ollama`
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit check reports zero drift after install with raised twin agent files and preserves raised Model Overrides` fails on orphan removal, drift, or unknown-agent advisories on raised twin agent files and non-Claude overrides targeting a raised agent
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit upgrade synthesizes raised twins and uninstall rerenderOpencodeMirrors preserves them on provider switch` fails on `upgrade` omitting raised twins or surgical OpenCode provider uninstall deleting `.opencode/agents/*-raised.md`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Extend `status.jsonl` row types in `ledgers/status.ts` and add engine loop-tier resolution (`--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) in `loops.ts` and `counters.ts`
  - **READ:**
    - `docs/data-schema.md`: § Checkout records for additive status row fields.
    - `Step` in `.bkit/core/engine/ledgers/status.ts`: closed `Step` type (`lines 277-299`), `DecisionCountsLoop` (`lines 692-711`), `fold()`, and `repeatTests`.
    - `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`: `FixLoop`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep`.
    - `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: `loopTrend`, `limitOf`, `grantLoopAllowance` and `countersCommand`.
    - `.bkit/core/engine/render/models.ts`: `parseRaisedSubagents` strict raised-agent config reader (added in Task 1).
    - `getBkitDocsRoot` in `.bkit/core/engine/shared/package-roots.ts`: package docs root resolution for test seams.
  - **UPDATE:**
    - `.bkit/core/engine/ledgers/status.ts`: add optional additive fields `trend?: "closing" | "stuck" | "worse" | "unknown"`, `tier?: "normal" | "raised"`, `model?: string | null`, and `effort?: string | null` to `export type Step`; add optional additive `raised?: boolean` to `export type DecisionCountsLoop`; add `ChallengeMergeRow` (`type: "challenge-merge"`); ensure `fold()` preserves mixed historical and new rows cleanly.
    - `.bkit/core/engine/commands/workflow/loops.ts`: add `tierStep` and `fixAgent` metadata on `FixLoop` / `LOOPS` for `verify`, `holistic`, `tests`, and `fix` (`soak` stays unraised with no `fixAgent`) and export `findLoopByCheckFix` matching `LOOPS.tests` on both `build-failure-diagnose` and `build-failure-remediate` (preserving legacy Step 12 `--fix=build-failure-remediate` compatibility).
    - `.bkit/core/engine/commands/workflow/counters.ts`: extend `countersCommand.verbs.progress` with optional `--loop=<verify|holistic|tests|fix>` and `--gate=<step>`. Preserve `--check` / `--fix` and pass the gate to `loopProgress`. In `loopTier`, return `rowTrend` (`null` on round 1), `repeatTests` and `alreadyRaised`. Read prior raised `tierStep` completions only in the active run and loop, within the same verify group or since the last clean holistic check. Derive `grantedRound` locally from the existing route count, original allowance and matching `allowance-granted` rows via `limitOf`. Require the next fix number to exceed the original limit and fall within an allowance granted for this loop. Use the same scope as the raise history. Tier selection never authorizes an attempt. Return `tier: "normal"` on round 1. On later rounds use `raised` exactly when `rowTrend === "stuck" || rowTrend === "worse" || repeatTests.length > 0 || (grantedRound && alreadyRaised)`. Otherwise return `normal`. Return the selected `agent` from `parseRaisedSubagents`. Fail on a missing raised entry and expose the `prompts.md` root to the integration test.
    - `.bkit/core/engine/commands/workflow/counters.test.ts`: exercise the four eligible loops with distinct failure identities for the no-repeat case and a recurring test for the repeat case. Assert both the tier and the selected agent. Cover the grant boundary, resume, reset, gate and legacy calls in `TEST FIRST`.
    - `.bkit/core/engine/ledgers/status.test.ts`: add unit test confirming `fold()` handles mixed historical (field-absent) and new (`trend`/`tier`/`model`/`effort`) `step-done` rows identically.
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: add CLI integration test for missing raised-config loud failure using the `prompts.md` root test seam.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `Step`, `DecisionCountsLoop` and `ChallengeMergeRow` compile without casts. `counters progress` returns `rowTrend`, `repeatTests`, `alreadyRaised`, `tier` and `agent` for all four eligible loops. The 4 → 4 → 1 case returns to normal on an ordinary third fix without repeats and stays raised with a repeat or a matching post-limit grant. `--gate` and legacy `--fix=build-failure-remediate` work, missing raised settings fail loudly and all seven planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress selects normal on round one and raises on stuck or worse in all four eligible loops` fails on round 1 raising even with a repeat, or `stuck` / `worse` dispatching the normal agent after round 1
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds` fails on any of the four loops missing the `normal` → `raised` → `normal` tier and agent sequence with code changes, three ordinary attempts and no grant, including after resume
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress raises on repeats during closing or unknown after round one` fails on `closing` or `unknown` staying normal with a repeat in any eligible loop, or `unknown` without repeats inheriting a prior raise on an ordinary round
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress carries a prior raise only into matching owner-granted rounds after the limit` fails on a granted third fix reverting to normal after 4 → 4 → 1 with no repeat, a grant alone raising a closing fix, or history leaking across runs, verify groups or a clean holistic PASS
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate` fails on missing gate failure summation or `--fix=build-failure-remediate` failing to resolve `LOOPS.tests`
    - `.bkit/core/engine/ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort` fails on `fold()` dropping or mishandling additive `trend`/`tier`/`model`/`effort` fields alongside legacy rows
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `counters progress CLI fails loudly when prompts.md omits a raised subagent entry` fails on missing raised-tier configuration silently returning a fallback agent instead of exiting non-zero

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Persist `challenge-merge` trend without ESM cycles, record `trend`/`tier`/`model`/`effort` in `steps.ts`, update `build.tests`/`debug.fix` pause, resume, and fix-round allowance counting in `decisions.ts`, and sync `.bkit/core/.bkit/cli.md`
  - **READ:**
    - `docs/architecture.md`: § Package boundaries for command dependencies and leaf helpers.
    - `docs/security.md`: § Input validation for strict CLI enums and protected row fields.
    - `docs/observability.md`: § Signals and § Correlation for fix-step telemetry.
    - `challengeGroupTitle` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: engine-appended challenge group title helpers.
    - `roundTrend` in `.bkit/core/engine/commands/workflow/challenge.ts`: challenge merge trend computation and `challenge-gate` status row append.
    - `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: `finish`, `writeStepRow`, `CORE_ROW_KEYS`, `reask.agent` sites (`lines 1584-1653`), and `hostChat` call site (`line 2182`).
    - `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: `loopQuestionLines`, `debugLoopQuestion` (`lines 230-276`), `pauseDisplay` (`lines 278-330`), `decisions counts` (`lines 717-865`), and `decisions route` (`lines 1693-1725`).
    - `grantLoopAllowance` in `.bkit/core/engine/commands/workflow/counters.ts`: allowance threshold (`line 672`) when `decisions route` passes fix-round counts.
    - `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts`: active host detection.
    - `configuredModel` in `.bkit/core/engine/render/models.ts`: installed host pin reader (plus `parseRaisedSubagents` from Task 1).
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: existing allowance (`lines 4617-4670`) and debug loop question (`lines 5437-5510`) tests.
    - `.bkit/core/engine/tools/cli-doc.test.ts`: CLI reference parity test asserting `.bkit/core/.bkit/cli.md` matches `COMMANDS`.
  - **UPDATE:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.ts`: export pure leaf helper `challengeGroupRound(title: string): number | null` matching `/^Challenge round (\d+) findings$/` (imports nothing from command modules).
    - `.bkit/core/engine/commands/workflow/challenge.ts`: on non-validate `challenge merge` completion (`route !== "validate"`), append a `challenge-merge` row (`{ type: "challenge-merge", workflow: "build", at: statusTimestamp(), round: roundN, ...(trend === "first-round" ? {} : { trend }), ...(inGoalCounts ? { inGoalCounts } : {}) }`) to `status.jsonl` (matching `challenge-gate`).
    - `.bkit/core/engine/commands/workflow/steps.ts`: add optional `--tier=<normal|raised>`, `--trend=<closing|stuck|worse|unknown>`, and `--host=<platform>` flags to `stepsCommand.verbs.finish` (NEVER import `challenge.ts`, preserving ESM import hygiene per `workflow-ledgers-importing-tests-closes-a-steps-cycle`); validate enums strictly (exit 2 on `first-round` or unknown values); add `trend`, `tier`, `model`, and `effort` to `CORE_ROW_KEYS` so `--field` cannot bypass validation; refuse `--tier=raised` on `build-plan-tests` / `build-plan-tasks`; keep `--agent=<base>` for `promptHeader(agent)` while emitting the resolved `-raised` twin in `reask.agent` on exits 5, 6, and 11 when `--tier=raised`; resolve `{ model, effort }` via `--host` / test-isolated `hostChat` + `configuredModel` (failing loudly when host is known and installed agent file is missing); for `build-plan-tests` / `build-plan-tasks`, inspect the group heading via `parsePlanBlocks` + `challengeGroupRound` (using `--plan` or `runPlanPath`), skipping challenge tagging on initial and takeover groups and recording `tier: "normal"`, `model`, `effort`, and `trend` (from `--trend`, else read from the active run's latest `challenge-merge` row for `round === R` when `R >= 2`) on `Challenge round R findings` groups; write `{ trend?, tier, model, effort }` onto the `step-done` row.
    - `.bkit/core/engine/commands/workflow/decisions.ts`: in `decisionsCommand.verbs.counts`, `pauseDisplay`, and `loopQuestionLines`, align `limitUsed` to `attemptNum > maxNum` (matching `:next` fix-round counting across `verify`, `holistic`, and `tests`) and for `loop.point === "tests"` when `!limitUsed && (p.trend === "stuck" || p.trend === "worse") && baseCheck?.verdict !== "all"`, persist `raised: true` on `DecisionCountsLoop` and render `Try again — one more fix round runs at the raised tier` (`Recommended: A) Try again — step 2: ...`) on both initial `decisions counts` and resumed `decisions check`; in `decisionsCommand.verbs.route` (`lines 1694-1725`, per confirmed `Q5: A`), count completed fix rounds (`activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate", group }).length` for `verify`, `activeDoneSteps(runs, "build", { step: "build-plan-gaps-remediate-holistic" }).length` for `holistic`, and `activeDoneSteps(runs, "build", { step: "build-failure-remediate" }).length` for `tests`) and pass that completed count to `grantLoopAllowance` so an allowance is granted if and only if completed fix rounds reached `max` (preventing an early `stuck`/`worse` `Try again` from prematurely granting an extra allowance); in `debugLoopQuestion` (`lines 230-276`, per confirmed `Q5: A`), for `loop.point === "fix"` when `!limit && (p.trend === "stuck" || p.trend === "worse")`, emit `recommended: "Try again"` and `raised: true`, render `B) Try again — one more attempt runs at the raised tier` and `Recommended: B) Try again — step 2: ...`, and keep `debug.soak` and exhausted limits (`limit === true`) emitting `recommended: "Stop"` and `raised: false` with `Recommended: A) Stop`.
    - `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync` so Group 1 passes `cli-doc.test.ts` cleanly.
    - `.bkit/core/engine/commands/workflow/steps.test.ts`: isolate host env/ancestry (matching `steps.test.ts:6550-6580`) and add unit tests for `step-done` field recording, challenge normal-only + resume `challenge-merge` fallback + non-challenge exclusion, `reask.agent` `-raised` return + `CORE_ROW_KEYS` guard, and invalid/missing config refusal. Exercise the installed agent-file and status-ledger boundaries with real temporary files, including resume reads, without mocking those boundaries.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: update `decisions route grants allowance idempotently...` (`lines 4617-4663`) and `decisions counts --loop=fix and --loop=soak...` (`lines 5437-5489`) for `Q5: A`, and add unit tests for `build.tests` stuck/worse `Try again` at raised tier (including `attempt === max` within limit and no premature allowance grant on early `Try again`), `decisions check` / `pauseDisplay` resume parity, and `debug.fix` vs `debug.soak` `debugLoopQuestion` recommendations.
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `bkit steps finish` persists `trend`, `tier`, `model`, and `effort` on fix-step `step-done` rows (and `trend` + `tier: "normal"` strictly on challenge fix-group rows via `--trend` or persisted `challenge-merge` rows with zero `challenge.ts` import), returns `-raised` in `reask.agent` on exit 5/6/11, blocks `--field` bypass via `CORE_ROW_KEYS`, rejects invalid values or missing raised pins loudly, `decisions counts` / `decisions check` / `decisions route` align to fix-round counting and raised-tier `Try again` wording for both `build.tests` and `debug.fix` (while keeping `debug.soak` and exhausted limits at `Stop`), `cli-doc.test.ts` passes after `pnpm cli:sync`, `pnpm build && node dist/cli.js help` exits 0 (proving zero ESM TDZ cycles), and all six planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records trend, tier, model, and effort on raised and normal fix-step rows` fails on `step-done` row missing `trend`, `tier`, `model`, or `effort` read from the installed host agent file
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier` fails on challenge fix steps missing `trend`/`tier: "normal"`, leaking onto non-challenge groups, or accepting `--tier=raised`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS` fails on `reask.agent` returning the base agent on `--tier=raised` or `--field=trend=first-round` bypassing validation
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured` fails on invalid `trend` (such as `first-round`) or missing raised host pin succeeding silently
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds` fails on `build.tests` stuck/worse pause treating `attempt === max` as used up or recommending `Stop`, or `decisions route` granting on check counts / early `Try again`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` fails on resumed `decisions check` dropping `at the raised tier` or `debugLoopQuestion` recommending `Stop` for `debug.fix` while rounds remain

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `parseRaisedSubagents` resolves `gaps-remediate` and `diagnose` raised pins from `prompts.md` and steps up effort by one tier (clamped to cap) whenever a provider's raised `(model, effort)` would otherwise equal its normal `(model, effort)` (e.g. Google `gemini-4-neon medium` → `high`) | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| `parseRaisedSubagents` fails loudly when raised section or source agent pin is missing | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| `extendLookupsWithRaised` compares normal and raised picks before the effort setting is dropped and skips the effort step-up on `ollama`, so its raised agent files carry no `variant:` field | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| Raised subagent pins table in `prompts.md` references existing `§ Models` and effort rows | Unit | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | 1 |
| Host invocation rewrites transform both normal and raised agent tokens on a `**Subagent:**` line across Cursor, OpenCode, and Antigravity | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| Host invocation rewrites transform every normal and raised `@bkit-*` token on exit-11 re-ask `invoke` lines across Cursor, OpenCode, and Antigravity | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| Install renders raised twin agent files matching live `prompts.md` pins across all five hosts and omits `variant:` on OpenCode `ollama` | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `bkit check` reports zero drift after install with raised twin agent files and preserves non-Claude consumer `Model Overrides` on raised agents without unknown-agent advisories | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `bkit upgrade --auto-apply` synthesizes raised twins on an existing install and `uninstall.ts` `rerenderOpencodeMirrors` preserves raised twins on provider switch | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `counters progress selects normal on round one and raises on stuck or worse in all four eligible loops` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress raises on repeats during closing or unknown after round one` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress carries a prior raise only into matching owner-granted rounds after the limit` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` sums `--gate=build-group-gate` failures with `--loop=verify` and preserves backwards-compatible `--check`/`--fix` calls including `--fix=build-failure-remediate` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `ledgers/status.ts` `fold()` handles mixed historical and new `step-done` rows carrying `trend`, `tier`, `model`, and `effort` without regression | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `counters progress` CLI fails loudly when `prompts.md` omits a raised subagent entry | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 3 |
| `steps finish` records `trend`, `tier`, `model`, and `effort` on raised and normal fix-step `step-done` rows | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` records `build.challenge` trend with `tier: "normal"` (including resume fallback via persisted `challenge-merge` row), excludes non-challenge groups, and refuses `--tier=raised` on challenge fix steps | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` returns the `-raised` twin in `reask.agent` on exit 5, 6, and 11 when `--tier=raised` and blocks `--field` overrides on `trend`, `tier`, `model`, and `effort` via `CORE_ROW_KEYS` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` rejects invalid `trend` (such as `first-round`) or `tier` values and fails loudly when raised host pin is missing under isolated host detection | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `decisions counts` recommends `Try again` at the raised tier for `build.tests` `stuck` or `worse` when `ask` is true and limit is not used (`attempt <= max`, keeping `Stop`/`Decide` when `baseCheck` is `all`), and `decisions route` grants allowances on completed fix rounds without prematurely granting on an early `Try again` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `decisions check` and `pauseDisplay` preserve `one more fix round runs at the raised tier` wording across pause resume, and `decisions counts --loop=fix` (`debugLoopQuestion`) recommends `Try again` at the raised tier when `stuck`/`worse` while rounds remain (keeping `soak` and exhausted limits at `Stop`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |

### Planned tests that already exist

- TASK 1 `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents resolves gaps-remediate and diagnose raised pins from prompts.md and steps up effort when normal and raised pins would otherwise match` — exists at `.bkit/core/engine/render/models.test.ts:76`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents fails loudly when raised section or source agent pin is missing` — exists at `.bkit/core/engine/render/models.test.ts:181`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/render/models.test.ts` `extendLookupsWithRaised writes no variant for ollama raised twins` — exists at `.bkit/core/engine/render/models.test.ts:219`; update that test in place: add expectations, never remove or loosen one
- TASK 1 `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `raised subagent pins table references existing models and effort rows` — exists at `.bkit/core/engine/audits/workflows/models-table-parity.test.ts:56`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/render/hosts.test.ts` `rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity` — exists at `.bkit/core/engine/render/hosts.test.ts:49`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/render/hosts.test.ts` `rewrites every normal and raised agent token on exit-11 re-ask invoke lines across Cursor, OpenCode, and Antigravity` — exists at `.bkit/core/engine/render/hosts.test.ts:70`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/index.integration.test.ts` `install renders raised twin agent files matching live prompts.md pins on all five hosts and omits variant on ollama` — exists at `.bkit/core/engine/install/modules/index.integration.test.ts:2057`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit check reports zero drift after install with raised twin agent files and preserves raised Model Overrides` — exists at `.bkit/core/engine/install/modules/index.integration.test.ts:2160`; update that test in place: add expectations, never remove or loosen one
- TASK 2 `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit upgrade synthesizes raised twins and uninstall rerenderOpencodeMirrors preserves them on provider switch` — exists at `.bkit/core/engine/install/modules/index.integration.test.ts:2218`; update that test in place: add expectations, never remove or loosen one
