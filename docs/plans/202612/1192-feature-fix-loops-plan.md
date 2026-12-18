<!-- bkit:anchor
baseSha: 104801b4d6ce439271dce9b73a85d83650b70a63
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Fix Loops Raise Model or Effort Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

All five loops work out their trend before every fix round after the first. When the trend is `stuck` or `worse`, or repeat tests are failing, the next fix round runs the designated fix step at its raised tier (`bkit-build-plan-gaps-remediate` for `build.verify` and `build.holistic`; `bkit-debug-failure-diagnose` for `build.tests` and `debug.fix`), while `build.challenge` works out and records its trend without raising, and a `closing` loop or first round keeps the normal tier without changing round limits.

### Success Criteria

- Before every fix round after the first, each of the five loops works out its trend through the engine (`counters progress`, or `challenge merge` for the challenge), and records it on the fix step's status row.
- When the trend is `stuck` or `worse`, or repeat tests are failing, the step named in the Outcome table runs at its raised tier. Otherwise it runs at its normal tier. An `unknown` trend counts as normal unless repeat tests are failing.
- Each agent's normal and raised tier are settings next to the existing per-agent model picks, with no default hidden in code. A missing setting fails loudly.
- The fix step's status row records the trend and the tier it ran on, so `bkit stats` can compare pass rate and cost of raised rounds against normal ones.
- The subagent raise in § Raising on each host is written into `.bkit/core/.bkit/prompts.md` next to the per-agent pins (§ Models and § Effort tiers), and each host's raised pins come from it. No host gets a raised pick of its own.
- A test for each raised loop shows a `stuck` round dispatching the raised tier and a `closing` round dispatching the normal tier. A test for `build.challenge` shows its trend recorded and its tier unchanged.
- Before it becomes the default, real runs show its effect: fix-loop pass rate and cost per run, with and without.

### Process Sketch

- **WHEN** a fix loop starts round 1 (no prior fix round in the active loop) **→ THEN** the engine resolves `tier: "normal"`, invokes the normal subagent, and records `tier: "normal"` plus `model` and `effort` (with no `trend`) on the fix step's `step-done` row.
- **WHEN** a fix loop reaches round 2+ (all four raised loops — `build.verify`, `build.holistic`, `build.tests`, and `debug.fix` — count fix rounds under confirmed `Q5: A` and reach round 2 automatically under shipped defaults `maxAttempts: 2`, `ask: false`) and evaluates `trend` as `stuck` or `worse`, OR `repeatTests` is non-empty **→ THEN** the engine resolves `tier: "raised"`, invokes the host's raised twin subagent, and records `trend`, `tier: "raised"`, `model`, and `effort` on the fix step's `step-done` row.
- **WHEN** round 2+ evaluates `trend` as `closing` (or `unknown` with empty `repeatTests`) and the loop has not previously raised **→ THEN** the engine keeps `tier: "normal"`, invokes the normal subagent, and records `trend`, `tier: "normal"`, `model`, and `effort`.
- **WHEN** the owner grants extra rounds after a loop limit is reached and an earlier round of that loop already ran at `tier: "raised"` **→ THEN** every subsequent granted round of that loop stays at `tier: "raised"`.
- **WHEN** `build.tests` sees `stuck` or `worse` before its fix-round limit is used up **→ THEN** with `ask: false` it continues directly to Step 13 at `tier: "raised"`, and with `ask: true` it pauses at Decision Pause with `Try again` (`one more fix round runs at the raised tier`) as the recommended option unless `baseCheck` proves all failures are red on `dev` (reachable on round 2 under shipped defaults `maxAttempts: 2` per confirmed `Q5: A`).
- **WHEN** `debug.fix` reaches its Loop Question on `stuck` or `worse` while fix rounds remain **→ THEN** with `ask: false` it raises and continues directly to Step 4 → Step 6 at `tier: "raised"`, and with `ask: true` it asks Q1 with `Try again` (`one more attempt runs at the raised tier`) as the recommended option (`debug.soak` keeps `Stop` recommended and stays unraised).
- **WHEN** `build.challenge` enters round 2+ and runs a `Challenge round R findings` fix group **→ THEN** the fix group's `build-plan-tests` and `build-plan-tasks` `step-done` rows record `trend` and `tier: "normal"` (plus `model` and `effort`), initial and takeover groups are untouched, and no raised agent is ever dispatched.
- **IF** a raised subagent entry is missing from `.bkit/core/.bkit/prompts.md` or an installed host's rendered agent file is missing when the host is known **→ THEN** the engine fails loudly with a non-zero exit code instead of silently falling back to a default.

### Concrete Example

**Setup:** Developer running `/bkit-build` on Claude Code (with `bkit install --claude` rendered from `.bkit/core/.bkit/prompts.md`) under shipped defaults (`build.holistic.maxAttempts: 2`, `ask: false`). Holistic verification round 1 (`build-plan-verify-holistic`, attempt 1) finishes `CONCERNS` with `Failures: 2`.

**Steps:**

1. Step 10 routes on `--of=build-plan-gaps-remediate-holistic:next` (fix attempt 1 of 2) and calls `bkit counters progress --file="{STATUS}" --workflow=build --loop=holistic` → System sees no prior fix round (`trend: "first-round"`) and returns `rowTrend: null`, `tier: "normal"`, `agent: "bkit-build-plan-gaps-remediate"`.
2. Step 10 invokes `@bkit-build-plan-gaps-remediate` (`claude-sonnet-5-5`, effort `medium`) and calls `bkit steps finish ... --tier=normal` → System writes a `build-plan-gaps-remediate-holistic` `step-done` row carrying `tier: "normal"`, `model: "claude-sonnet-5-5"`, `effort: "medium"` (no `trend`).
3. Step 10 re-runs holistic verification (attempt 2) → System still reports `CONCERNS` with `Failures: 2`.
4. Step 10 routes fix attempt 2 of 2 and calls `bkit counters progress --file="{STATUS}" --workflow=build --loop=holistic` → System compares verify attempt 1 (`Failures: 2`) to attempt 2 (`Failures: 2`), computes `trend: "stuck"`, and returns `rowTrend: "stuck"`, `tier: "raised"`, `agent: "bkit-build-plan-gaps-remediate-raised"`.
5. Step 10 invokes `@bkit-build-plan-gaps-remediate-raised` (rendered at `.claude/agents/bkit-build-plan-gaps-remediate-raised.md` with `claude-opus-5-5`, effort `medium`) and calls `bkit steps finish ... --tier=raised --trend=stuck` → System writes the second `build-plan-gaps-remediate-holistic` `step-done` row with raised telemetry, and holistic verify attempt 3 passes.

**Outcome:** The second `build-plan-gaps-remediate-holistic` `step-done` row in `status.jsonl` contains `"trend":"stuck","tier":"raised","model":"claude-opus-5-5","effort":"medium"`, holistic verification passes on attempt 3, and the build moves on to Step 11 without an owner Decision Pause.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| First round with prior `repeatTests` | Fix round 1 of an active loop always resolves `tier: "normal"` and omits `trend`, even if `repeatTests` is non-empty. |
| Default round-2 reachability (`maxAttempts: 2`, `ask: false`) | Under confirmed `Q5: A`, `build.verify` (Step 8) and `build.tests` (Step 12) count fix rounds (`--of=build-plan-gaps-remediate:next` and `--of=build-failure-remediate:next`, matching `build.holistic` Step 10), and `debug.fix` Loop Question raises and continues when `ask: false` (and recommends `Try again` at the raised tier when `ask: true` while rounds remain). All four raised loops therefore reach raised round 2 automatically under shipped defaults (`maxAttempts: 2`, `ask: false`). |
| `unknown` trend boundary | Missing failure counts, mismatched test scopes, or a gate running in only some rounds yields `trend: "unknown"`; `tier` stays `"normal"` unless `repeatTests` is non-empty or the loop already raised. |
| `repeatTests` overrides `closing` | If a round lowered total failures (`trend: "closing"`) but the same failing test recurred (`repeatTests` non-empty), `tier` resolves to `"raised"`. |
| Sticky raise across owner-granted rounds | Once any `step-done` row for the active loop (same group for `build.verify`; since last clean verify for `build.holistic`) records `tier: "raised"`, subsequent rounds granted via `allowance-granted` stay `"raised"` even if a later check looks `closing` or `unknown`. |
| Fresh holistic loop after clean PASS | Because `build.holistic` resets after a clean holistic verify (`sinceClean: true`), a later holistic round triggered by a new challenge fix group starts fresh at `normal` unless it stalls again. |
| Plan-only verify/holistic fixes (`1216-...-counters-ts-514`) | Because `SOURCE_PATHS` in `open-decision.ts` excludes `docs/plans/**`, a plan-only verify or holistic fix that lowers failures currently computes `codeChanged: false` and `trend: "stuck"`, triggering a raised round on the next attempt; changing `SOURCE_PATHS` stays deferred in `docs/deferrals.jsonl`. |
| `build.tests` with `baseCheck.verdict === "all"` | When all failing tests fail on `dev` too, `decisions counts --loop=tests` keeps `Stop` / `Decide` recommended because raising diagnosis cannot fix `dev`. |
| `build.tests` limit exhausted (`TEST_ROUNDS > PAUSE_MAX`, exit 1) | `build.tests` pauses when `counters route --of=build-failure-remediate:next` exits 1 (completed fix rounds reached `maxAttempts`); if the owner picks `Try again`, `decisions route` grants one more allowance and Step 13 runs at `raised` if the loop is stalled or already raised. An early `stuck`/`worse` `Try again` while rounds remain (`TEST_ROUNDS <= PAUSE_MAX`) does not prematurely grant an extra allowance. |
| `build.challenge` never raises and scopes strictly to challenge fix groups | Passing `--tier=raised` to `bkit steps finish` for `build-plan-tests` or `build-plan-tasks` exits 2; challenge fix groups (`Challenge round R findings`) record `tier: "normal"` and `trend` (`closing\|stuck\|worse\|unknown`, read from the persisted `challenge-merge` row on resume if `--trend` is omitted); initial plan groups and takeover groups never receive `build.challenge` `tier` or `trend`. |
| Checkers and remediate never raised | `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-remediate`, and `bkit-debug-failure-soak` keep their normal pins on every round. |
| Raised exit 5, 6, or 11 re-ask | When `bkit steps finish --agent=<base> --tier=raised` exits 5, 6, or 11, `reask.agent` returns the resolved `-raised` twin name so the orchestrator re-asks the raised twin rather than downgrading to the normal agent. |
| Invalid status row field values or `--field` bypass | `bkit steps finish` rejects `--trend=first-round` or any value outside `closing\|stuck\|worse\|unknown`, rejects `--tier` outside `normal\|raised` (exit 2), and blocks `trend`/`tier`/`model`/`effort` in `--field` via `CORE_ROW_KEYS`. |
| Missing raised config fails loudly | If `### Raised subagent pins` is absent from `prompts.md`, names an unknown `Model pins from` / `Effort from` agent, or the installed host agent file for the resolved agent is missing when the host is known, the engine exits non-zero naming the missing setting. |
| Provider pin nuances (Google, `ollama`, `opencode-go`) | On OpenCode `ollama`, rendered twins omit `variant:` (`effort: null`, avoiding an OpenCode 2.0 hard error); on `opencode-go`, `gemini-4-argon` `xhigh` clamps to `high`; when a provider's resolved raised `(model, effort)` equals its normal `(model, effort)` (including Google's uniform `gemini-4-neon` default for `gaps-remediate`, where both base and `bkit-build-plan-verify` are `gemini-4-neon` and effort is `medium`), `extendLookupsWithRaised` steps up effort by one tier (`low` → `medium` → `high` → `xhigh`, clamped to the model's effort cap), so `gemini-4-neon medium` → `gemini-4-neon high`. The equal-pick check compares the picks before any provider drops the effort setting. The effort step-up is skipped where the provider writes no effort setting, so `ollama` raised twins carry no `variant:`. |

### Derived Test Matrix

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
| `counters progress` raises `build.verify`, `build.holistic`, `build.tests`, and `debug.fix` on `stuck` or `worse` and keeps `normal` on `closing` or first round (even with non-empty `repeatTests`) | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` raises on non-empty `repeatTests` even when `trend` is `unknown` and keeps `unknown` normal without `repeatTests` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` keeps owner-granted rounds raised once a loop has raised and resets `build.holistic` after a clean PASS | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` sums `--gate=build-group-gate` failures with `--loop=verify` and preserves backwards-compatible `--check`/`--fix` calls including `--fix=build-failure-remediate` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `ledgers/status.ts` `fold()` handles mixed historical and new `step-done` rows carrying `trend`, `tier`, `model`, and `effort` without regression | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 3 |
| `counters progress` CLI fails loudly when `prompts.md` omits a raised subagent entry | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 3 |
| `steps finish` records `trend`, `tier`, `model`, and `effort` on raised and normal fix-step `step-done` rows | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` records `build.challenge` trend with `tier: "normal"` (including resume fallback via persisted `challenge-merge` row), excludes non-challenge groups, and refuses `--tier=raised` on challenge fix steps | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` returns the `-raised` twin in `reask.agent` on exit 5, 6, and 11 when `--tier=raised` and blocks `--field` overrides on `trend`, `tier`, `model`, and `effort` via `CORE_ROW_KEYS` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` rejects invalid `trend` (such as `first-round`) or `tier` values and fails loudly when raised host pin is missing under isolated host detection | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `decisions counts` recommends `Try again` at the raised tier for `build.tests` `stuck` or `worse` when `ask` is true and limit is not used (`attempt <= max`, keeping `Stop`/`Decide` when `baseCheck` is `all`), and `decisions route` grants allowances on completed fix rounds without prematurely granting on an early `Try again` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `decisions check` and `pauseDisplay` preserve `one more fix round runs at the raised tier` wording across pause resume, and `decisions counts --loop=fix` (`debugLoopQuestion`) recommends `Try again` at the raised tier when `stuck`/`worse` while rounds remain (keeping `soak` and exhausted limits at `Stop`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `build.verify` Step 8 counts fix rounds (`build-plan-gaps-remediate:next`), and Step 9 calls `counters progress`, dispatches raised `gaps-remediate` on `stuck` and normal on `closing`, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.holistic` Step 10 calls `counters progress`, dispatches raised `gaps-remediate` on `stuck` and normal on `closing`, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.tests` Step 12 counts fix rounds (`build-failure-remediate:next`), continues to Step 13 on `stuck`/`worse` when `ask` is false, and pauses only when `ask` is true or limit is used up | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.tests` Step 13 calls `counters progress`, dispatches raised `diagnose` on `stuck` and normal on `closing`, keeps `remediate` normal, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.challenge` records `challenge merge` trend on challenge fix-group `step-done` rows with `tier: "normal"`, excludes non-challenge groups, and never dispatches a raised agent | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `debug.fix` Loop Question raises and continues on `stuck`/`worse` when `ask` is false (without calling `counters progress`), Step 6 calls `counters progress`, dispatches raised `diagnose` on `stuck` and normal on `closing`, records `trend` and `tier`, and keeps `remediate` and `debug.soak` unraised | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

### Breaking Changes

None for external CLI consumers or existing `status.jsonl` files:

- New flags on `bkit counters progress` (`--loop`, `--gate`) and `bkit steps finish` (`--tier`, `--trend`, `--host`) are optional; existing callers keep working unchanged.
- New fields on `step-done` rows (`trend`, `tier`, `model`, `effort`), the additive `raised` boolean on `DecisionCountsLoop`, and the additive `challenge-merge` status row written by `challenge merge` (matching `challenge-gate`) are strictly additive; older logs fold and resume identically.
- **Deliberate workflow behaviour change (owner-approved 2026-12-08 and Gate 1 2026-12-17, `Q5: A`):**
  - In `/bkit-build` Step 8 (`build.verify`) and Step 12 (`build.tests`), loop limits now count fix rounds (`--of=build-plan-gaps-remediate:next` and `--of=build-failure-remediate:next`, matching `build.holistic` Step 10), allowing a third check run after fix round 2 under `maxAttempts: 2` so all four raised loops exercise raised round 2 under shipped defaults. `decisions route` and `decisions counts` (`limitUsed: attemptNum > maxNum`) align to fix-round counting.
  - In `/bkit-build` Step 12 (`build.tests`), when `build.tests.ask` is `false` and `trend` is `stuck` or `worse` before `maxAttempts` is used up, the build no longer pauses at Decision Pause — it raises `bkit-debug-failure-diagnose` and continues to Step 13. When `build.tests.ask` is `true`, it still pauses, with `Try again` (`one more fix round runs at the raised tier`) as the recommended option (unless `baseCheck` proves all failures fail on `dev` too).
  - In `/bkit-debug` § Loop Question (`debug.fix`), `debugLoopQuestion` (`decisions.ts`) and `bkit-debug.md` align with `build.tests`: on `stuck` or `worse` while fix rounds remain, `ask: false` raises and continues to Step 4 → Step 6 instead of auto-stopping, and `ask: true` recommends `Try again` (`one more attempt runs at the raised tier`). `debug.soak` stays unraised and keeps `Stop` recommended.

### Naming Review

- **Rendered raised twin agent names:** `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` (carry the standard `bkit-` prefix so existing host orphan cleanup and `bkit uninstall` handle them with zero special-casing).
- **Status row field names (settled in `#1193`, owner 2026-12-08):** `trend` (`closing | stuck | worse | unknown`), `tier` (`normal | raised`), `model`, and `effort` on existing `step-done` rows (engine-internal names `loopTrend`, `roundTrend`, and `"first-round"` stay out of `status.jsonl`), plus additive `raised?: boolean` on `DecisionCountsLoop`, additive `recommended` and `raised` on `debugLoopQuestion` output, and `type: "challenge-merge"` on the merge trend row written by `challenge merge`.
- **CLI flags:** `--loop` and `--gate` on `bkit counters progress`; `--tier`, `--trend`, and `--host` on `bkit steps finish`.
- **Docs section heading:** `### Raised subagent pins` inside `.bkit/core/.bkit/prompts.md` right after `§ Models`.

**Sensitive-file changes:** Under owner-approved `Q3: B` (2026-12-17), workflow edits in `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-debug.md` are allowed to add legitimate feature wording (current `dev` ceilings in `scripts/gate/bkit-text-ceiling.json`: `prompts: 84952`, `workflows: 56541`). Wording must follow `.bkit/core/.bkit/authoring.md` and remain dense and token-efficient without losing meaning — agents must NEVER artificially trim equal filler to force word-neutral edits, and no agent ever edits `scripts/gate/bkit-text-ceiling.json` or runs `pnpm bkit:text:ceiling update` or `raise`. When legitimate workflow edits grow past `56541` words, `/bkit-build` pauses before the Group 2 test gate so the owner runs `pnpm bkit:text:ceiling update` manually in an interactive terminal (and runs `pnpm bkit:text:ceiling lower` if wording shrinks). No CI workflow (`.github/workflows/*`), hook, guardrail, or permission file is modified.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

### Open Questions

All five Gate 1 questions were resolved by the owner on **2026-12-17** (`Q1: A, Q2: A, Q3: B, Q4: A, Q5: A`; standing Q3 policy recorded in `docs/decisions.jsonl` key `never-recommend-word-neutral-filler-trimming` and `#260`):

- **Q1 — How a workflow reaches the raised model and effort:** → **Resolved (Owner, 2026-12-17): Option A** — render-time raised twin agent files across all five hosts (Claude, Codex, Cursor, OpenCode, and Antigravity) from one shared prompt source and one raised-pins table in `.bkit/core/.bkit/prompts.md`, with zero prompt-body duplication and zero prompt word-count growth.
- **Q2 — Raised model and effort pins on metered gateways:** → **Resolved (Owner, 2026-12-17): Option A** — split model vs effort pin source on metered gateways (`bkit-build-plan-verify` model + `bkit-plan-scope-check` effort for `gaps-remediate-raised`; `bkit-debug-failure-diagnose` model + `bkit-debug-failure-soak` effort for `diagnose-raised`), matching every subscription host verbatim while giving real step-ups on OpenRouter, OpenCode Zen, and OpenCode Go.
- **Q3 — Workflow word-count ceiling (`workflows` currently `56541`, `prompts` currently `84952` on `dev`):** → **Resolved (Owner, 2026-12-17): Option B** — allow legitimate workflow word additions; NEVER force artificial word-neutral filler-trimming to keep the ceiling unchanged; keep wording `.bkit/core/.bkit/authoring.md`-compliant, dense, and token-efficient without losing meaning, and pause `/bkit-build` before the Group 2 test gate so the owner can run interactive `pnpm bkit:text:ceiling update` manually when workflow words grow (and run `pnpm bkit:text:ceiling lower` when wording shrinks).
- **Q4 — Rollout mode for the real-run measurement criterion:** → **Resolved (Owner, 2026-12-17): Option A** — ship raising active on unhelpful rounds once automated tests pass and evaluate real-run pass rate and cost against prior baseline runs using the recorded `trend`, `tier`, `model`, and `effort` status fields.
- **Q5 — Reaching fix round 2 under the current default limits (`maxAttempts: 2`, `ask: false`):** → **Resolved (Owner, 2026-12-17): Option A** — align `build.verify` Step 8 and `build.tests` Step 12 to count fix rounds matching `build.holistic`, and align `debug.fix` Loop Question with `build.tests` so a `stuck` or `worse` round 2 raises and continues when `ask: false` and recommends `Try again` at the raised tier when `ask: true` while rounds remain. Tasks 4, 5, and 6 below reflect this ruling.

### Assumptions

- **Assumption:** Prerequisite `#907` (drop legacy `STANDARD`/`PIVOT`/`FINAL` strategy labels) is already merged on this branch (`repeatTests` is live in `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/workflows/bkit-build.md`, and `.bkit/core/workflows/bkit-debug.md`) → if `#907` were reverted, `status route` and `counters progress` would diverge from the prompt retry rules.
- **Assumption:** Host detection via `hostChat` (with an optional `--host` / test-isolated seam in `steps.ts`) identifies the active host at `steps finish` time (`steps.ts:2182`) and reads installed host pins via `configuredModel(top, platform, agent)` (`render/models.ts:435`) → if `hostChat` returns `"unknown"`, `model` and `effort` record `null`; when the host is known and its installed agent file is missing, `steps finish` fails loudly, and unit tests must isolate host env vars and `ps` ancestry so host-hosted `vitest` runs do not fail on temp fixtures.
- **Assumption:** `## Model Overrides` in `.bkit/core/.bkit/prompts.md:689` stays non-Claude (overriding `openai`, `google`, `cursor`, `openrouter`, `ollama`, `opencode-zen`, and `opencode-go`, including raised twins on those providers, while Claude base and raised twin pins come strictly from `prompts.md` `§ Models` + `### Raised subagent pins`) → if Claude overrides via `## Model Overrides` were expected, all 40 base Claude agents and `prompts.md:689` would need separate scope-approved changes.
- **Assumption:** Open deferral `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb` stays deferred — because `SOURCE_PATHS` in `open-decision.ts` excludes `docs/plans/**`, a plan-only `build.verify` or `build.holistic` fix that reduces failures currently computes `codeChanged: false` and `trend: "stuck"`, which triggers a raised round on the next attempt → if plan-only fixes should read `closing` instead of raising, resolve that deferral separately.
- **Assumption:** Single-source twin rendering satisfies all five hosts' agent loaders (`.claude/agents/*.md`, `.codex/agents/*.toml`, `.cursor/agents/*.md`, `.opencode/agents/*.md`, `.agents/plugins/bkit/agents/*.md`) → if any host CLI validates agent names against an external static catalog rather than its agents directory, twin invocation on that host would fail until registered.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest change — per-call model/effort override on `build.verify` / `build.holistic` only (Claude & Antigravity):**
   - **What it does:** Leave Codex, Cursor, OpenCode, `build.tests`, `debug.fix`, and `build.challenge` unchanged, and pass inline `model`/`effort` tool parameters on Claude (`Agent`) and Antigravity (`swarm`) when `bkit-build-plan-gaps-remediate` stalls.
   - **What it leaves out and gives up:** Drops host parity across Codex, Cursor, and OpenCode (where per-call overrides are unconfirmed), leaves `build.tests` and `debug.fix` diagnosis unraised, drops `build.challenge` trend recording, and omits `#1193` `trend`/`tier`/`model`/`effort` row fields.
   - **Disposition:** Rejected — **Decision order step 1** (owner 2026-12-08 decisions widened scope to all five loops with cross-host parity and `#1193` status-row telemetry).

2. **Duplicate `.bkit/core/prompts/*-raised.md` source files vs render-time twin synthesis (Selected: render-time twin synthesis):**
   - **Duplicate source files:** Copy `bkit-build-plan-gaps-remediate.md` and `bkit-debug-failure-diagnose.md` into two new source files under `.bkit/core/prompts/` with raised frontmatter and duplicate rows in `prompts.md` § Models and § Model Presets.
   - **Render-time twin synthesis (Recommended):** Keep one source file per role in `.bkit/core/prompts/`, declare the raised mapping in `.bkit/core/.bkit/prompts.md` `### Raised subagent pins` (referencing `§ Models` and `§ Effort tiers`), and have all five host install modules synthesize the twin agent files (`.claude/agents/*-raised.md`, `.codex/agents/*-raised.toml`, `.cursor/agents/*-raised.md`, `.opencode/agents/*-raised.md`, `.agents/plugins/bkit/agents/*-raised.md`) with identical bodies and raised pins.
   - **Disposition:** Render-time twin synthesis selected — **Decision order step 5** (fewest moving parts and lowest maintenance cost: zero prompt-body duplication, zero drift between normal and raised instructions, zero growth against the `84952` `prompts` word ceiling, and identical runtime twin files on all five hosts). Confirmed by the owner as `Q1: A` on 2026-12-17.

3. **New CLI command (`bkit loops tier` / `bkit tiers`) vs extending `bkit counters progress` and `bkit steps finish` (Selected: extend existing commands):**
   - **New CLI command:** Introduce a separate CLI noun/verb to compute raised tier and resolve host pins.
   - **Extend existing commands (Recommended):** Extend `bkit counters progress` (add `--loop=<verify|holistic|tests|fix>` and `--gate=<step>`, returning `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`), `bkit challenge merge` (persist `challenge-merge` trend row), and `bkit steps finish` (add `--tier=<normal|raised>`, `--trend=<closing|stuck|worse|unknown>`, and `--host=<platform>`, auto-resolving `model` and `effort` via `configuredModel`).
   - **Disposition:** Extend existing commands selected — **Decision order step 5** (`Improve over duplicate`: `counters progress` already owns `loopProgress`, `steps finish` already writes `step-done` rows, `configuredModel` already reads all five host agent formats, and persisting `challenge-merge` rows + leaf `plan-blocks.ts` avoids both new CLI nouns and ESM import cycles between `steps.ts` and `challenge.ts`).

## Out of Scope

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

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Add a raised-vs-normal pass-rate and cost breakdown table to `bkit stats` (`.bkit/stats.md`) and `run-facts.ts` (`outcome.build` / `outcome.debug`) | `#1192` SC4, `#1193`, `.bkit/core/engine/commands/stats.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts` | Reads the `trend`, `tier`, `model`, and `effort` fields this plan writes onto `step-done` rows | Keep deferred until real runs populate raised-round rows so the report aggregates real data |
| Route wrong-locator planned tests in `build.verify` back to `bkit-build-plan-tests` instead of looping through `bkit-build-plan-gaps-remediate` | `docs/failures.jsonl` key `build-verify-no-route-for-wrong-planned-test` (OPEN) | `.bkit/core/workflows/bkit-build.md` Step 9 (Task 5) | Keep deferred — distinct verification-routing defect unrelated to tier raising |
| Trial lowering `bkit-build-plan-verify` effort/model on `closing` re-checks | `#1192` comment 2026-12-08 (`Proposal: the re-check after a fix round runs cheaper when the loop is closing`) | `loopTrend` signal in `bkit-build.md` Steps 8 and 10 (Task 5) | Keep deferred — requires side-by-side quality-gate evidence before changing checker pins |
| Track non-tick plan-file edits separately in `counters.ts` `loopProgress` so plan-only verify/holistic fixes that reduce failures report `closing` instead of `stuck` | `docs/deferrals.jsonl` key `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb` (OPEN, MEDIUM) | `.bkit/core/engine/commands/workflow/counters.ts:514` (Task 3) | Keep deferred — needs owner design decision on `SOURCE_PATHS` vs `sourceChangedSinceVerify` |
| Treat `source: "ci"` rounds with different `ciGeneration` values as distinct scopes in `counters.ts` `loopProgress` so flaky CI re-runs do not read `closing` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-435` (OPEN, LOW) | `.bkit/core/engine/commands/workflow/counters.ts:435` (Task 3) | Keep deferred — separate low-severity `counters.ts` fix |
| Update `counters.ts` `trendLine` on `closing` when `codeChanged === null` so it does not claim `"and the code changed"` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-470` (OPEN, LOW) | `.bkit/core/engine/commands/workflow/counters.ts:470` (Task 3) | Keep deferred — separate low-severity prose fix |
| Resolve `debug-run-tests`'s transitive `parentSha` dedup dependency in `bkit-debug.md` / `ledgers/status.ts` without re-adding a `chore(...)` commit | `docs/deferrals.jsonl` key `58-debug-run-tests-parentsha-advances-only-transitively` (OPEN, LOW) | `.bkit/core/workflows/bkit-debug.md` (Task 6), `.bkit/core/engine/ledgers/status.ts` (Task 3) | Keep deferred — needs design decision against KN-26 |

## Security & Privacy

- [ ] **User Input** — `--loop`, `--tier`, `--trend`, and `--host` CLI arguments are validated against strict allowlists (`LOOPS`, `normal|raised`, `closing|stuck|worse|unknown`, known platforms) rejecting invalid inputs with exit 2; `trend`, `tier`, `model`, and `effort` are added to `CORE_ROW_KEYS` so `--field` cannot bypass validation; `parseRaisedSubagents` accepts only agents present in `§ Models`; `configuredModel` enforces `/^[\w.-]+$/` before path resolution.
- [ ] **Tool & Permission Boundaries** — Render-time twin synthesis copies `tools:`, `permissionMode:`, `maxTurns:`, and `autoCompactWindow` verbatim from the base prompt source, changing only `name`, `model`, and `effort`/`variant`/`model_reasoning_effort`. No hook, guardrail, or permission file is modified, so all five hosts' guardrails and GateGuard hooks apply identically to raised twin agents.
- [ ] **PII / Secrets / Routes / DB** — Not applicable: no new API routes, DB tables, secrets, env vars, PII, webhooks, redirects, or network egress are added; all reads and writes are local repository files and `status.jsonl`.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** Verified `pnpm` `10.34.9`, `Node` `v24.22.0`, `git` `2.56.0`. No new dependencies required.
- [ ] **Dependency Versions:** Ran `pnpm bkit:deps:outdated` (load 7.34 < 10). 9 packages have newer versions on npm (`@vitest/coverage-v8` 5.1.0→5.1.2, `oxlint-tsgolint` 7.0.2006→7.0.2009, `vitest` 5.1.0→5.1.2, `lint-staged` 17.6.0→17.7.0, `oxlint` 1.92.0→1.97.0, `prettier` 3.9.10→3.10.2, `@types/node` 24.19.2→26.6.11, `cross-spawn` 7.1.2→8.0.0, `vite` 6.4.5→8.4.2). None block the build or affect the runtime CLI/test stack.
- [ ] **Existing-Solution Search (reuse over duplicate):** Completed across `docs/capabilities.md`, `docs/architecture.md`, `render/models.ts`, `render/hosts.ts`, `install/modules/*`, `commands/install/{install,upgrade,uninstall}.ts`, `commands/workflow/{loops,counters,plan-blocks,challenge,steps,decisions,status,run-facts}.ts`, and `ledgers/status.ts`. All capabilities extend existing modules (`Reuse Inventory` below — zero new source files).
- [ ] **User Context:** Owner 2026-12-08 decisions on `#1192` and `#1193` are captured in `plan-input-1.md`, and owner Gate 1 rulings (`Q1: A, Q2: A, Q3: B, Q4: A, Q5: A`) were confirmed on 2026-12-17. Note: `plan-related-issues.md` returned `Search unavailable.`, so related-issue cross-referencing covered the issues named in `plan-input-1.md` (`#907` already merged; `#1188`, `#1193`, `#1197`, `#1097`, `#1108` open, none blocking `#1192`; completing `#1192` discharges open deferral `1188-fix-loop-tier-raising-1192`).
- [ ] **Project Context:** Read `AGENTS.md`, `GEMINI.md`, `.agents/rules.md`, `.agents/docs.md`, `.bkit/core/.bkit/{prompts,providers,workflows,authoring,jsonl}.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json` (`prompts: 84952`, `workflows: 56541` on current `dev` `028a97089`), and key `docs/knowledge.jsonl` / `docs/decisions.jsonl` constraints (`workflow-ledgers-importing-tests-closes-a-steps-cycle`, `never-recommend-word-neutral-filler-trimming`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `bkit-generate-graph-refresh-reads-index-not-worktree`).
- [ ] **Project Documents:** Read and assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/capabilities.md`, `docs/data-schema.md`, and `docs/observability.md`.
- [ ] **Prerequisite Plans:** `#907` (drop legacy strategy labels) is already merged on this branch (`repeatTests` live in `ledgers/status.ts` and `status.ts`). `#1193` field names (`trend`, `tier`, `model`, `effort` on `step-done`) are settled (owner 2026-12-08). No blocking prerequisite plans remain open.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [ ] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/core/engine/ledgers/status.ts` (`Step` and `DecisionCountsLoop` types). Adding optional additive fields (`trend`, `tier`, `model`, `effort` on `Step`; `raised` on `DecisionCountsLoop`) and the additive `challenge-merge` row in `status.jsonl` requires no migration and preserves backward compatibility with historical status logs.
- [ ] **Architecture & UI:** Confirmed against `docs/architecture.md`. No UI changes; all edits stay within existing engine modules (`render/`, `install/modules/`, `commands/install/`, `commands/workflow/`) and shipped `.bkit/core/` workflows/docs.
- [ ] **Observability:** Confirmed against `docs/observability.md`. Fix-step `step-done` rows gain `trend`, `tier`, `model`, and `effort` per `#1193`, using existing `hostChat` and `configuredModel` primitives; missing raised config fails loudly via `CommandError` / thrown error with diagnostic log output.
- [ ] **Deployments & Setup:** Not applicable — no CI workflow, deployment, or infrastructure changes.
- [ ] **Notifications:** Not applicable — no alerts, toasts, or external notifications added.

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
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` (module boundaries, ESM cycle hygiene) | covered | Keep all changes in existing `render/`, `install/`, `ledgers/`, and `commands/workflow/` modules; avoid `steps.ts` → `challenge.ts` → `tests.ts` → `steps.ts` cycle (`workflow-ledgers-importing-tests-closes-a-steps-cycle`) by persisting `challenge-merge` rows and using leaf `plan-blocks.ts`. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` (Node 24, TypeScript ESM, Vitest, CLI build) | covered | Run `pnpm build && node dist/cli.js help` to verify zero ESM TDZ cycles, `pnpm cli:sync` in Group 1 Task 4, and `pnpm bkit upgrade --auto-apply` + `pnpm bkit check` in Task 8. |
| Security | `docs/security.md` | yes | `docs/security.md` (trust boundaries, sensitive files, input validation) | covered | Validate `--loop`/`--tier`/`--trend`/`--host` strictly, add `trend`/`tier`/`model`/`effort` to `CORE_ROW_KEYS`, enforce `/^[\w.-]+$/` in `configuredModel`, and keep `scripts/gate/bkit-text-ceiling.json` untouched by agents. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` (tier vocabulary, `TEST FIRST` rules, audit map) | covered | Align `Derived Test Matrix` tiers (`Unit`, `Integration`); sweep 40→42 agent-count tests (`claude.test.ts`, `check.integration.test.ts`); preserve `repeatRouteSites` line offset in `workflow-shape.test.ts`; verify `instructions*.test.ts`, `cli-doc.test.ts`, `agent-text-ceiling.test.ts`. |
| Capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` (engine capability register) | covered | Anchors `Reuse Inventory`; update entries in Task 7 and refresh worktree graph in Task 8 (`bkit-generate-graph-refresh-reads-index-not-worktree`). |
| Data Schema | `docs/data-schema.md` | yes | `docs/data-schema.md`, `.bkit/core/engine/ledgers/status.ts` (`Step`, `DecisionCountsLoop`) | covered | Add optional `trend`, `tier`, `model`, `effort` on `Step`, optional `raised` on `DecisionCountsLoop`, and additive `challenge-merge` row; update `docs/data-schema.md` in Task 7. |
| Observability | `docs/observability.md` | yes | `docs/observability.md` (`hostChat`, `configuredModel`, status rows) | covered | Record host-native `model`/`effort` on fix-step `step-done` rows per `#1193`; fail loudly on missing raised pins; update `docs/observability.md` in Task 7. |
| UI Design | `docs/design.md` | no — CLI/engine/workflow change only | none | n/a | None. |
| Deployments | `docs/deployments.md` | no — no CI/CD or release workflow changes | none | n/a | None. |
| Setup / Noise | `docs/setup.md`, `docs/noise.md` | no — no local stack or alert-noise changes | none | n/a | None. |
| Shipped Catalogs | `.bkit/core/.bkit/{prompts,providers,workflows,authoring,jsonl}.md` | yes | `.bkit/core/.bkit/prompts.md` (`§ Models`, `§ Effort tiers`, `§ Model Overrides`), `providers.md`, `workflows.md`, `authoring.md`, `jsonl.md` | covered | Drives Q2 (`bkit-build-plan-verify` + `bkit-plan-scope-check` for `gaps-remediate-raised`; `bkit-debug-failure-diagnose` + `bkit-debug-failure-soak` for `diagnose-raised`), keeps `§ Model Overrides` non-Claude (`prompts.md:689`), and embeds `authoring.md` + `.bkit/instructions.md` hand-edit rules in Tasks 1, 5, 6, and 7. |

## Data Schema Integration

All persistence uses existing `status.jsonl` rows (`step-done`, `decision-counts`, plus additive `challenge-merge` matching `challenge-gate`; no new ledger file and no `package.json` schema change) and a new markdown table in `.bkit/core/.bkit/prompts.md`.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `step-done` (`Step`), `challenge-merge`, and `decision-counts` (`DecisionCountsRow`) rows in `.bkit/core/engine/ledgers/status.ts`, read by `counters.ts` (`loopProgress`, `alreadyRaised`), `status.ts` (`repeatTests`), `challenge.ts` (`roundTrend`), `steps.ts` (challenge resume trend), `decisions.ts` (`pauseDisplay`), and `run-facts.ts` (`buildBlock`, `hostChat`).
- **Input (Read):** `.bkit/core/.bkit/prompts.md` (`§ Models`, `§ Effort tiers`, `### Raised subagent pins`, `§ Model Overrides`), read by `render/models.ts` during install, upgrade, uninstall, check, `counters progress`, and `steps finish`.
- **Input (Read):** Installed host agent files (`.claude/agents/*.md`, `.codex/agents/*.toml`, `.cursor/agents/*.md`, `.opencode/agents/*.md`, `.agents/plugins/bkit/agents/*.md`), read by `render/models.ts` `configuredModel(root, platform, agent)`.
- **Output (Write):** `status.jsonl` `step-done` rows (written by `steps.ts`), `decision-counts` rows (written by `decisions.ts`), and `challenge-merge` rows (written by `challenge.ts`).

### Data Schema Changes

- **MODIFY `Step` in `.bkit/core/engine/ledgers/status.ts` (`step-done` rows, per `#1193` owner decision 2026-12-08):**
  - `trend?: "closing" | "stuck" | "worse" | "unknown"` — present on fix rounds after round 1 (`build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, `build-failure-diagnose`, `debug-failure-diagnose`, and challenge fix-group `build-plan-tests` / `build-plan-tasks`); omitted on round 1 (`first-round` is engine-internal only).
  - `tier?: "normal" | "raised"` — present on every fix-loop round (`"normal"` on round 1, `closing`, `unknown` without `repeatTests`, and all `build.challenge` fix-group rounds; `"raised"` on raised rounds and sticky granted rounds).
  - `model?: string | null` — installed host model ID that ran the round, read via `configuredModel` as the host names it.
  - `effort?: string | null` — installed host effort/variant string (`effort`, `model_reasoning_effort`, or `variant`) as the host names it (`null` when host omits effort, e.g. Ollama).
- **MODIFY `DecisionCountsLoop` in `.bkit/core/engine/ledgers/status.ts`:**
  - `raised?: boolean` — additive optional flag persisted by `decisions counts` when recommending `Try again` at the raised tier so `pauseDisplay` / `decisions check` renders `"one more fix round runs at the raised tier"` identically on resume.
- **ADD `ChallengeMergeRow` (`type: "challenge-merge"`) in `.bkit/core/engine/ledgers/status.ts` / `challenge.ts`:**
  - `{ type: "challenge-merge", workflow: "build", at, round: number, trend?: "closing" | "stuck" | "worse" | "unknown", inGoalCounts?: string }` — appended by `challenge merge` on non-validate merges (matching `challenge-gate`) so `steps finish` reads challenge round trend on resume without importing `challenge.ts`.
- **Backward compatibility:** All fields and rows are strictly additive; historical `status.jsonl` files without these fields fold and resume identically without migration.
- **ADD `### Raised subagent pins` table in `.bkit/core/.bkit/prompts.md`:** Columns `Base agent | Raised agent | Model pins from | Effort from` placed inside `bkit:start`/`bkit:end` right after `§ Models`. Parsed strictly by `parseRaisedSubagents`; missing section, empty table, or unknown source agent throws loudly.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Raised-pin parsing and host model/effort resolution | `.bkit/core/engine/render/models.ts` | Read `docs/capabilities.md` and `render/models.ts`; `git grep -l parseModelLookup` | `parseModelLookup`, `buildOpencodeModelLookup`, `buildAntigravityModelLookup`, `parseEffortMap`, `applyModelOverrides`, `unknownModelOverrides`, `configuredModel` — covers base tables, missing raised table parser | EXTEND | Add `parseRaisedSubagents`, `parseAnthropicModelLookup`, `parseAgentEffortLookup`, and `extendLookupsWithRaised`; reuse `configuredModel` across all 5 hosts |
| Multi-agent `**Subagent:**` and exit-11 re-ask invocation rewrites | `.bkit/core/engine/render/hosts.ts` | Read `render/hosts.ts:350-440, 570-660` | `rewriteInvocations`, `applyT2`, `applyOpencodeToolRewrites`, `applyAntigravityToolRewrites` — rewrites single `@agent` on `**Subagent:**` and single `invoke \`@bkit-*\``, misses second token on both lines | EXTEND | Rewrite every backticked `@bkit-*` token on `**Subagent:**` and exit-11 re-ask `invoke` lines across Cursor, OpenCode, and Antigravity; add `rewritePromptFrontmatter` |
| Per-host twin agent rendering, orphan tracking, upgrade, and surgical uninstall | `.bkit/core/engine/install/modules/index.ts` (plus 5 host modules and `commands/install/{install,upgrade,uninstall}.ts`) | Read `install/modules/{index,claude,codex,cursor,opencode,antigravity}.ts` and `commands/install/{install,upgrade,uninstall}.ts` | `run*Module`, `listRenderedOutputs`, `runInstall`, `runUpgradeCommand`, `rerenderOpencodeMirrors` — renders 40 base agents, missing raised twins | EXTEND | Synthesize raised twin files from base prompt + raised lookups at render time across all 5 hosts; wire `install.ts`, `upgrade.ts`, and `uninstall.ts` (`rerenderOpencodeMirrors`) identically; keep `unknownModelOverrides` parity in `bkit check` (`dryRun: true`) |
| `status.jsonl` row types (`Step`, `DecisionCountsLoop`, `ChallengeMergeRow`) | `.bkit/core/engine/ledgers/status.ts` | Read `ledgers/status.ts:270-310, 685-730` | `Step`, `DecisionCountsLoop`, `fold()` — closed `Step` type lacks `trend`/`tier`/`model`/`effort`; `DecisionCountsLoop` lacks `raised` | EXTEND | Add optional additive fields to `Step` and `DecisionCountsLoop` plus `ChallengeMergeRow` so `counters.ts`, `steps.ts`, `challenge.ts`, and `decisions.ts` typecheck without casts |
| Fix-loop metadata and tier resolution (`trend`, `repeatTests`, sticky raise) | `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/counters.ts` | Read `commands/workflow/{loops,counters,status}.ts` and `ledgers/status.ts` | `LOOPS`, `loopGateStep`, `fixTestStep`, `gatedCheckStep`, `loopProgress`, `loopTrend`, `countersCommand.verbs.progress`, `repeatTests` — computes trend/repeat tests, missing `tier`/`agent` resolution | EXTEND | Add `fixAgent`/`tierStep` and `findLoopByCheckFix` (matching both `build-failure-diagnose` and `build-failure-remediate`) to `loops.ts`; add `--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent` to `counters progress` |
| Challenge fix-group detection and cycle-free trend persistence | `.bkit/core/engine/commands/workflow/plan-blocks.ts`, `.bkit/core/engine/commands/workflow/challenge.ts` | Read `plan-blocks.ts:1-70` and `challenge.ts:355-415, 560-585, 860-1050` | `challengeGroupTitle`, `isEngineAppendedGroupTitle` (`plan-blocks.ts`), `roundTrend`, `challenge-gate` row append (`challenge.ts`) — `roundTrend` is private and importing `challenge.ts` from `steps.ts` closes an ESM cycle | EXTEND | Add pure leaf `challengeGroupRound(title)` in `plan-blocks.ts`; append `challenge-merge` row with `round` and `trend` from `challenge merge` in `challenge.ts` |
| Recording `trend`, `tier`, `model`, `effort` on `step-done` rows | `.bkit/core/engine/commands/workflow/steps.ts` | Read `commands/workflow/{steps,run-facts}.ts` and `render/models.ts` | `stepsCommand.verbs.finish`, `writeStepRow`, `CORE_ROW_KEYS`, `hostChat`, `configuredModel` — writes `step-done` rows, missing `--tier`/`--trend` and raised `reask.agent` | EXTEND | Add validated `--tier`/`--trend`/`--host`, guard `CORE_ROW_KEYS`, return `-raised` in `reask.agent`, read `model`/`effort` via `hostChat` + `configuredModel`, and resolve challenge fix-group resume trend from `challenge-merge` rows without importing `challenge.ts` |
| `build.tests` / `debug.fix` stuck/worse pause recommendations, resume display, and fix-round allowance counting | `.bkit/core/engine/commands/workflow/decisions.ts` | Read `commands/workflow/decisions.ts:190-335, 710-865, 1680-1745` | `decisionsCommand.verbs.counts`, `decisionsCommand.verbs.route`, `debugLoopQuestion`, `pauseDisplay`, `loopQuestionLines` — hardcodes `FIXED_EFFECTS["Try again"]`, recommends `Decide`/`Stop` on `stuck`/`worse`, uses check-counted `verify`/`tests` allowances, and checks `attemptNum >= maxNum` | EXTEND | Update `limitUsed` to `attemptNum > maxNum` for `:next` fix rounds; align `decisions route` to completed fix rounds (`build-plan-gaps-remediate`, `build-failure-remediate`) so early `Try again` does not prematurely grant allowances; recommend `Try again` with `raised: true` for `build.tests` and `debug.fix` `stuck`/`worse` while rounds remain (`baseCheck.verdict !== "all"`), persisted via `DecisionCountsLoop.raised` for `decisions check` resume |

## Architecture & Component Changes

Zero `[NEW]` source files and zero `[DELETE]` files — all changes extend existing engine modules, shipped workflows, and documentation:

- **`[MODIFY]` `.bkit/core/.bkit/prompts.md`:** Add `### Raised subagent pins` table right after `§ Models` (`bkit-build-plan-gaps-remediate` → `bkit-build-plan-gaps-remediate-raised` with `Model pins from` = `bkit-build-plan-verify` and `Effort from` = `bkit-plan-scope-check`; `bkit-debug-failure-diagnose` → `bkit-debug-failure-diagnose-raised` with `Model pins from` = `bkit-debug-failure-diagnose` and `Effort from` = `bkit-debug-failure-soak` per Q2 Option A), a per-host normal-vs-raised summary table, and `Model Overrides` guidance for non-Claude providers targeting raised twins (keeping `prompts.md:689` intact: Claude pins are not overridable via `## Model Overrides`).
- **`[MODIFY]` `.bkit/core/engine/render/models.ts`:** Add `RaisedSubagentSpec`, `parseRaisedSubagents(promptsMdPath)` (strict parse, throws on missing section/table/unknown agent — zero hardcoded defaults), `parseAnthropicModelLookup(promptsMdPath)`, `parseAgentEffortLookup(promptsMdPath)`, and `extendLookupsWithRaised(...)` (resolving raised pins per provider; honoring consumer `## Model Overrides` on non-Claude source agents and direct overrides on raised twin names, while leaving Claude pins strictly driven by `prompts.md` `§ Models`).
- **`[MODIFY]` `.bkit/core/engine/render/hosts.ts`:** Update `rewriteInvocations` (Cursor, OpenCode) and `applyAntigravityToolRewrites` (Antigravity) so every backticked `` `@(bkit-[a-z0-9-]+)` `` on BOTH `**Subagent:**` lines and exit-11 re-ask `invoke` lines is rewritten (not only the first match), while preserving gate checklists and prose. Add `rewritePromptFrontmatter(content, { name, model, effort })` for host twin synthesis.
- **`[MODIFY]` `.bkit/core/engine/install/modules/{index,claude,codex,cursor,opencode,antigravity}.ts` and `.bkit/core/engine/commands/install/{install,upgrade,uninstall}.ts`:** Add optional `raisedSubagents`, `anthropicModelLookup`, and `raisedEffortLookup` to `ModuleContext` (tolerating direct unit-test harnesses that omit them while real `install`, `upgrade`, and `uninstall` `rerenderOpencodeMirrors` always populate them); include raised twin names in `unknownModelOverrides` known set (applying during `bkit check` `dryRun: true` as well); synthesize twin files (`bkit-build-plan-gaps-remediate-raised`, `bkit-debug-failure-diagnose-raised`) on all five hosts (omitting `variant:` on OpenCode `ollama`), registering twins in each module's `sourceSet` (`listRenderedOutputs` already scans `bkit-*` dynamically).
- **`[MODIFY]` `.bkit/core/engine/ledgers/status.ts`:** Add optional additive `trend`, `tier`, `model`, and `effort` to `export type Step`, optional `raised?: boolean` to `export type DecisionCountsLoop`, and `ChallengeMergeRow` (`type: "challenge-merge"`).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/loops.ts`:** Add `tierStep` and `fixAgent` fields to `FixLoop` (`verify` → `build-plan-gaps-remediate` / `bkit-build-plan-gaps-remediate`; `holistic` → `build-plan-gaps-remediate-holistic` / `bkit-build-plan-gaps-remediate`; `tests` → `build-failure-diagnose` / `bkit-debug-failure-diagnose`; `fix` → `debug-failure-diagnose` / `bkit-debug-failure-diagnose`; `soak` → `undefined`) and export `findLoopByCheckFix(workflow, check, fix)` matching `LOOPS.tests` for both `build-failure-diagnose` and `build-failure-remediate`.
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/counters.ts`:** Extend `countersCommand.verbs.progress` with optional `--loop=<verify|holistic|tests|fix>` and `--gate=<step>` while preserving `--check`/`--fix` compatibility. Compute `rowTrend` (`closing|stuck|worse|unknown|null`), `repeatTests`, `alreadyRaised` (checking active-run `step-done` rows for `tierStep` with `tier === "raised"`, scoped by `group` for `verify` and since last clean verify for `holistic`), `tier` (`"normal"` on round 1 even if `repeatTests` is non-empty; else `"raised"` if `alreadyRaised || rowTrend === "stuck" || rowTrend === "worse" || repeatTests.length > 0`, else `"normal"`), and `agent` (from `parseRaisedSubagents` — fails loudly if missing; expose a test seam for `getBkitDocsRoot()`).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/plan-blocks.ts` & `.bkit/core/engine/commands/workflow/challenge.ts`:** Add pure leaf `challengeGroupRound(title)` in `plan-blocks.ts` matching `/^Challenge round (\d+) findings$/`. In `challenge.ts` (`challenge merge`), append a `challenge-merge` status row (`{ type: "challenge-merge", workflow: "build", at, round, trend?, inGoalCounts? }`) to `status.jsonl` on non-validate merges so `steps.ts` never imports `challenge.ts` (avoiding the `steps -> challenge -> tests -> steps` ESM TDZ cycle).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/steps.ts`:** Add optional `--tier=<normal|raised>`, `--trend=<closing|stuck|worse|unknown>`, and `--host=<platform>` flags to `stepsCommand.verbs.finish`. Validate enums strictly (exit 2 on `first-round` or unknown values); add `trend`, `tier`, `model`, and `effort` to `CORE_ROW_KEYS` so `--field` cannot bypass validation; refuse `--tier=raised` on `build-plan-tests` / `build-plan-tasks`. Keep `--agent=<base>` for `promptHeader(agent)` while emitting the resolved `-raised` twin in `reask.agent` on exits 5, 6, and 11 when `--tier=raised`. Resolve `{ model, effort }` via `--host` / `hostChat` + `configuredModel` (failing loudly when host is known and installed agent file is missing). For `build-plan-tests` / `build-plan-tasks`, inspect the group heading via `parsePlanBlocks` + `challengeGroupRound` (using `--plan` or `runPlanPath`): skip challenge tagging on initial and takeover groups; on `Challenge round R findings` groups, record `tier: "normal"`, `model`, `effort`, and `trend` (from `--trend`, or read from the active run's latest `challenge-merge` row for `round === R` on resume when `R >= 2`).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/decisions.ts`:**
  - `decisionsCommand.verbs.counts`, `pauseDisplay`, and `loopQuestionLines`: align `limitUsed` to `attemptNum > maxNum` (matching `:next` fix-round counting across `verify`, `holistic`, and `tests`); for `loop.point === "tests"` when `!limitUsed && (p.trend === "stuck" || p.trend === "worse") && baseCheck?.verdict !== "all"`, persist `raised: true` on `DecisionCountsLoop` and render `Try again — one more fix round runs at the raised tier` (`Recommended: A) Try again — step 2: ...`) on both initial pause and `decisions check` resume.
  - `decisionsCommand.verbs.route` (`lines 1694-1725`): count completed fix rounds (`build-plan-gaps-remediate` for `verify`, `build-failure-remediate` for `tests`, matching `build-plan-gaps-remediate-holistic` for `holistic`) and pass the completed fix-round count to `grantLoopAllowance` so an early `stuck`/`worse` `Try again` before the limit is used up does not prematurely grant an allowance.
  - `debugLoopQuestion` (`lines 230-276`): for `loop.point === "fix"` when `!limit && (p.trend === "stuck" || p.trend === "worse")`, emit `recommended: "Try again"` and `raised: true`, render `B) Try again — one more attempt runs at the raised tier` and `Recommended: B) Try again — step 2: ...`; keep `debug.soak` and exhausted limits (`limit === true`) at `Recommended: A) Stop` (`raised: false`).
- **`[MODIFY]` `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, and `.bkit/instructions.md`:**
  - `bkit-build.md` Limits (`line 113`), Decision Pause (`line 234`), Step 8 (`build.verify`), and Step 12 (`build.tests`): align `build.verify` Step 8 (`--of=build-plan-gaps-remediate:next`) and `build.tests` Step 12 (`--of=build-failure-remediate:next`) to fix-round counting matching `build.holistic` Step 10 (removing `or VERIFY_ROUNDS = PAUSE_MAX` and `or TEST_ROUNDS = PAUSE_MAX` so limit exhaustion routes strictly on `exit 1`); update Decision Pause `decisions counts` flags to pass `--attempt={VERIFY_ROUNDS}` and `--attempt={TEST_ROUNDS}` while keeping `{VERIFY_ATTEMPT}` / `{TEST_ATTEMPT}` for file headers and gate log paths; in Step 12 hold `ask` as `TESTS_ASK` from `counters route --point=build.tests` so `stuck`/`worse` pauses only when `TESTS_ASK` = true and otherwise continues directly to Step 13.
  - `bkit-build.md` Steps 9 (`build.verify`), 10 (`build.holistic`), and 13 (`build.tests`): call `counters progress --loop=...` **after** `Hold repeatTests as REPEAT_TESTS.` (preserving `workflow-shape.test.ts:1844-1848` `repeatRouteSites` line offsets), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch base vs `-raised` twin agents (including exit-11 re-asks), and pass `--tier={FIX_TIER}` + `--trend={FIX_TREND}` (when non-empty) to `steps finish`.
  - `bkit-build.md` Step 7 (`build.challenge` fix groups): pass `--plan="docs/plans/{YYYYMM}/{FID}-plan.md"` on sub-step 8 (`build-plan-tasks`) as well as sub-step 5 (`build-plan-tests`), pass `--tier=normal` and `--trend={CHALLENGE_TREND}` only when `GROUP` is a challenge fix group, and clear `CHALLENGE_TREND` on non-challenge Step 7 runs so stale trends never leak.
  - `bkit-debug.md` § Loop Question (`lines 140-164`) and Step 6 (`debug.fix`): in Loop Question, hold `recommended` as `LOOP_RECOMMENDED` from `decisions counts --loop={LOOP_POINT}` (keeping `counters progress` out of Loop Question); when `LOOP_ASK` = false and `LOOP_RECOMMENDED` = `Try again` (`debug.fix` on `stuck`/`worse` while rounds remain), narrate the raised round and return to the calling step (Step 4 → Step 6 at the raised tier) instead of auto-stopping; keep auto-stop when `LOOP_RECOMMENDED` = `Stop` (`debug.soak` or exhausted limit); in Step 6 call `counters progress --loop=fix` **after** `Hold repeatTests as REPEAT_TESTS.`, hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch normal vs raised `diagnose`, pass `--tier={FIX_TIER}` + `--trend={FIX_TREND}` (when non-empty) to `steps finish`, and keep Step 7 (`remediate`) and Step 8 (`soak`) unraised.
  - `.bkit/instructions.md`: route wording shared across `bkit-build.md` and `bkit-debug.md` through `## Clauses` and hand-update `## Local Instructions` for both edited workflows (`instructions-store-clause-text-and-local-entries-need-hand-edits`). Under confirmed `Q3: B`, keep wording `.bkit/core/.bkit/authoring.md`-compliant, dense, and token-efficient without losing meaning or artificially trimming filler, and pause before Group 2's test gate for the owner to run interactive `pnpm bkit:text:ceiling update` when workflow words exceed `56541`.

**Ledger rows:** `1192-render-time-raised-twin-agents`, `1192-extend-counters-progress-and-steps-finish`, `1192-out-of-scope-non-raised-loops`, `1192-out-of-scope-cheap-agent-voting`, `1192-out-of-scope-swarm-strategy-search`, `1192-out-of-scope-manager-unstick`, `1192-out-of-scope-cheaper-closing-recheck`, `1192-out-of-scope-claude-model-overrides`, `1192-out-of-scope-bkit-stats-raised-report`

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `.bkit/core/engine/install/modules/claude.test.ts` (line 199: `expect(agentFiles).toHaveLength(40)`) | Updated assertion expecting `42` rendered Claude agent files (40 base + 2 raised twins) | UPDATE | Task 2 renders 2 raised twin agents alongside the 40 base agents; no whole test file is obsolete |
| `.bkit/core/engine/commands/install/check.integration.test.ts` (lines 863, 870: `expect(claudeAgents).toHaveLength(40)` and `expect(agyAgents).toHaveLength(40)`) | Updated assertions expecting `42` rendered agent files on Claude and Antigravity | UPDATE | Task 2 renders 2 raised twin agents on every host during real `bkit install` / `bkit upgrade`; no whole test file is obsolete |
| `.bkit/core/engine/commands/workflow/decisions.test.ts` (`decisions route grants allowance idempotently...`, lines 4617–4663; `decisions counts --loop=fix and --loop=soak...`, lines 5437–5489) | Updated assertions for `Q5: A`: `decisions route` counts completed fix rounds (`build-plan-gaps-remediate` and `build-failure-remediate`) instead of check rows, and `decisions counts --loop=fix` recommends `Try again` (`one more attempt runs at the raised tier`) on `stuck`/`worse` while rounds remain (`soak` keeps `Stop`) | UPDATE | Required by owner 2026-12-17 Gate 1 ruling (`Q5: A`) aligning `build.verify`/`build.tests` fix-round counting and `debug.fix` Loop Question with `build.tests`; no whole test file is obsolete |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (`build takes a further test round without asking unless the trend is stuck or worse`, lines 3010–3018) | Updated assertion verifying Step 12 counts fix rounds (`build-failure-remediate:next`), pauses on `stuck`/`worse` only when `TESTS_ASK` = true, and continues to Step 13 (raised) when `TESTS_ASK` = false | UPDATE | Required by owner 2026-12-08 decision on `build.tests` pause behaviour and 2026-12-17 Gate 1 ruling (`Q5: A`); no whole test file is obsolete |

No whole source or test files are superseded or deleted.

## Documentation Updates

<!-- prettier-ignore -->
| Document | Update required | Task |
| --- | --- | --- |
| `.bkit/core/.bkit/prompts.md` | Add `### Raised subagent pins` table right after `§ Models`, per-host normal-vs-raised summary table (including the same-model effort step-up rule so Google `gaps-remediate` raises `gemini-4-neon medium` → `high`, plus `opencode-go` `xhigh` clamp), and non-Claude `Model Overrides` guidance for raised twins | 1 |
| `.bkit/core/.bkit/cli.md` | Regenerate via `pnpm cli:sync` in Group 1 so `cli-doc.test.ts` passes after adding `counters progress --loop/--gate` and `steps finish --tier/--trend/--host` | 4 |
| `.bkit/core/.bkit/workflows.md` | Document fix-loop trend/tier dispatch, `build.tests` `ask: false` raise-and-continue vs `ask: true` pause, sticky raised grants, and `build.challenge` fix-group trend-only recording | 7 |
| `.bkit/core/.bkit/providers.md` | Document render-time raised twin agent files across all five hosts, OpenCode `ollama` `variant:` omission, `opencode-go` `xhigh` clamp, and multi-agent `**Subagent:**` + exit-11 re-ask transforms | 7 |
| `docs/data-schema.md` | Document additive `trend`, `tier`, `model`, and `effort` fields on `Step` (`step-done`), `DecisionCountsLoop.raised`, and `challenge-merge` rows per `#1193` | 7 |
| `docs/observability.md` | Document fix-loop `trend`/`tier`/`model`/`effort` status-row telemetry (including the same-model effort step-up on Google `gemini-4-neon` and `opencode-go` `xhigh` clamp for real-run interpretation) and loud-fail diagnostics on missing raised settings | 7 |
| `docs/testing.md` | Document raised-subagent parity and fix-loop workflow-shape audit tests | 7 |
| `docs/capabilities.md` | Refresh capability descriptions for `render/models.ts`, `render/hosts.ts`, `ledgers/status.ts`, `counters.ts`, `challenge.ts`, `steps.ts`, and `decisions.ts` | 7 |

## Rollback Strategy

1. **Revert the feature commit(s):** `git revert <merge-sha>` restores normal-tier dispatch in `bkit-build.md` and `bkit-debug.md`, removes `### Raised subagent pins` from `.bkit/core/.bkit/prompts.md`, and reverts the engine and doc changes.
2. **Rebuild and re-render installed host mirrors:** Run `pnpm build && pnpm bkit upgrade --auto-apply && pnpm bkit check`. Each host module's `removeOrphans` pass automatically deletes the rendered `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` files from `.claude/agents/`, `.codex/agents/`, `.cursor/agents/`, `.opencode/agents/`, and `.agents/plugins/bkit/agents/`.
3. **Data compatibility:** No rollback migration is required for existing `status.jsonl` logs — historical `step-done`, `decision-counts`, and `challenge-merge` rows remain valid JSON and are ignored cleanly by pre-change readers.
4. **Text ceiling:** Under confirmed `Q3: B`, if the owner updated `scripts/gate/bkit-text-ceiling.json` via interactive `pnpm bkit:text:ceiling update` for legitimate workflow word additions, reverting the commit restores the `56541` workflow ceiling automatically.

## Agent Execution Runbook

**Integration shape (advisory):** All 8 tasks across 2 task groups can land in one PR, executed sequentially from Group 1 (engine + host twin rendering) to Group 2 (workflow wiring + docs + regenerated mirrors).

<!-- bkit:group 1 start -->

### TASK GROUP 1: Raised Subagent Settings, Host Twin Rendering, and Engine Loop-Tier Contract

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `### Raised subagent pins` to `.bkit/core/.bkit/prompts.md` and strict raised-pin parsing in `render/models.ts`
  - **READ:**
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
    - `Step` in `.bkit/core/engine/ledgers/status.ts`: closed `Step` type (`lines 277-299`), `DecisionCountsLoop` (`lines 692-711`), `fold()`, and `repeatTests`.
    - `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`: `FixLoop`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep`.
    - `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: `loopTrend` and `countersCommand`.
    - `.bkit/core/engine/render/models.ts`: `parseRaisedSubagents` strict raised-agent config reader (added in Task 1).
    - `getBkitDocsRoot` in `.bkit/core/engine/shared/package-roots.ts`: package docs root resolution for test seams.
  - **UPDATE:**
    - `.bkit/core/engine/ledgers/status.ts`: add optional additive fields `trend?: "closing" | "stuck" | "worse" | "unknown"`, `tier?: "normal" | "raised"`, `model?: string | null`, and `effort?: string | null` to `export type Step`; add optional additive `raised?: boolean` to `export type DecisionCountsLoop`; add `ChallengeMergeRow` (`type: "challenge-merge"`); ensure `fold()` preserves mixed historical and new rows cleanly.
    - `.bkit/core/engine/commands/workflow/loops.ts`: add `tierStep` and `fixAgent` metadata on `FixLoop` / `LOOPS` for `verify`, `holistic`, `tests`, and `fix` (`soak` stays unraised with no `fixAgent`) and export `findLoopByCheckFix` matching `LOOPS.tests` on both `build-failure-diagnose` and `build-failure-remediate` (preserving legacy Step 12 `--fix=build-failure-remediate` compatibility).
    - `.bkit/core/engine/commands/workflow/counters.ts`: extend `countersCommand.verbs.progress` with optional `--loop=<verify|holistic|tests|fix>` and `--gate=<step>` while preserving `--check`/`--fix` compatibility; pass `gate` to `loopProgress`; add `loopTier` to compute `rowTrend` (`closing|stuck|worse|unknown|null` — `null` on round 1), `repeatTests`, `alreadyRaised` (checking active-run `step-done` rows for `tierStep` with `tier === "raised"`, scoped by `group` for `verify` and since last clean verify for `holistic`), `tier` (`normal` on round 1 even if `repeatTests` is non-empty; else `raised` if `alreadyRaised || rowTrend === "stuck" || rowTrend === "worse" || repeatTests.length > 0`, else `normal`), and `agent` from `parseRaisedSubagents` (exit non-zero if raised entry missing; expose a test seam for `prompts.md` root so `progress.integration.test.ts` can exercise missing config cleanly).
    - `.bkit/core/engine/commands/workflow/counters.test.ts`: add unit tests for all four raised loops (including round-1 with non-empty `repeatTests`), `unknown` + `repeatTests`, sticky granted rounds + holistic clean-PASS reset, and `--gate=build-group-gate` + backwards-compatible `--check`/`--fix=build-failure-remediate`.
    - `.bkit/core/engine/ledgers/status.test.ts`: add unit test confirming `fold()` handles mixed historical (field-absent) and new (`trend`/`tier`/`model`/`effort`) `step-done` rows identically.
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: add CLI integration test for missing raised-config loud failure using the `prompts.md` root test seam.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `Step`, `DecisionCountsLoop`, and `ChallengeMergeRow` types compile with zero casts, `bkit counters progress` computes `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, and `agent` for `verify`, `holistic`, `tests`, and `fix` (supporting `--gate` and legacy `--fix=build-failure-remediate`), keeps granted rounds raised once raised (resetting holistic after clean PASS), fails loudly on missing `prompts.md` raised config, and all six planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress raises build.verify, build.holistic, build.tests, and debug.fix on stuck or worse and keeps normal on closing or first round even with repeatTests` fails on `tier` not resolving `raised` for `stuck`/`worse` or `normal` for `closing`/first-round (even with non-empty `repeatTests`) across all four raised loops
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress raises on repeatTests even when trend is unknown and keeps unknown normal without repeatTests` fails on `unknown` trend without repeat tests raising or with repeat tests staying normal
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress keeps owner-granted rounds raised once a loop has raised and resets holistic after clean PASS` fails on granted rounds reverting to `normal` or holistic staying raised after a clean PASS
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate` fails on missing gate failure summation or `--fix=build-failure-remediate` failing to resolve `LOOPS.tests`
    - `.bkit/core/engine/ledgers/status.test.ts` `fold handles mixed historical and new step-done rows with trend, tier, model, and effort` fails on `fold()` dropping or mishandling additive `trend`/`tier`/`model`/`effort` fields alongside legacy rows
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `counters progress CLI fails loudly when prompts.md omits a raised subagent entry` fails on missing raised-tier configuration silently returning a fallback agent instead of exiting non-zero

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Persist `challenge-merge` trend without ESM cycles, record `trend`/`tier`/`model`/`effort` in `steps.ts`, update `build.tests`/`debug.fix` pause, resume, and fix-round allowance counting in `decisions.ts`, and sync `.bkit/core/.bkit/cli.md`
  - **READ:**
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
    - `.bkit/core/engine/commands/workflow/steps.test.ts`: isolate host env/ancestry (matching `steps.test.ts:6550-6580`) and add unit tests for `step-done` field recording, challenge normal-only + resume `challenge-merge` fallback + non-challenge exclusion, `reask.agent` `-raised` return + `CORE_ROW_KEYS` guard, and invalid/missing config refusal.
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflow Wiring, Documentation, and Rendered Host Mirrors

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Wire `build.verify` / `build.tests` fix-round counting (`Q5: A`) and `build.verify`, `build.holistic`, `build.tests`, and `build.challenge` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-build.md`
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Workflows before editing `.bkit/core/workflows/bkit-build.md`.
    - `.bkit/instructions.md`: § Clauses and § Local Instructions (`instructions-store-clause-text-and-local-entries-need-hand-edits`).
    - `.bkit/core/workflows/bkit-build.md`: Limits (`line 113`), Decision Pause (`line 234`), and Steps 7, 8 (`lines 862-876`), 9, 10 (`lines 1027-1060`), 11, 12 (`lines 1212-1230`), and 13.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: lines 1831–1895 (`repeatRouteSites` line offset), 3009–3020, and 4403–4425 (4500-char window).
  - **UPDATE:**
    - `.bkit/core/workflows/bkit-build.md`: under confirmed `Q5: A`, update Limits (`line 113`) so verify, tests, and holistic all describe fix-round counting and update Decision Pause (`line 234`) `decisions counts` flags to pass `--attempt={VERIFY_ROUNDS}` for `verify` and `--attempt={TEST_ROUNDS}` for `tests` (matching `--attempt={HOLISTIC_ROUNDS}` while keeping `{VERIFY_ATTEMPT}` / `{TEST_ATTEMPT}` for file headers and gate log paths); in Step 8 sub-step 10 (`build.verify`, `lines 862-875`), change `--of=build-plan-verify:current` to `--of=build-plan-gaps-remediate:next` and route limit exhaustion strictly on `exit 1` (removing `or VERIFY_ROUNDS = PAUSE_MAX`, matching Step 10 `build.holistic`); in Step 12 sub-step 4 (`build.tests`, `lines 1214-1228`), change `--of=build-run-tests:current` to `--of=build-failure-remediate:next`, hold `ask` as `TESTS_ASK`, route limit exhaustion strictly on `exit 1` (removing `or TEST_ROUNDS = PAUSE_MAX`), pause on `stuck`/`worse` only when `TESTS_ASK` = true, and otherwise continue directly to Step 13; in Steps 9 (`build.verify`), 10 (`build.holistic`), and 13 (`build.tests`), place `counters progress --loop=...` **after** `Hold repeatTests as REPEAT_TESTS.` (preserving `workflow-shape.test.ts:1844-1848` `repeatRouteSites` line offset and 4500-char window), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch base vs `-raised` twin agents (including exit-11 re-asks), and pass `--tier={FIX_TIER}` plus `--trend={FIX_TREND}` (when non-empty) to `steps finish`; in Step 7 add `--plan="docs/plans/{YYYYMM}/{FID}-plan.md"` on sub-step 8 (`build-plan-tasks`), pass `--tier=normal` and `--trend={CHALLENGE_TREND}` strictly when `GROUP` is a challenge fix group (`Challenge round R findings`), clear `CHALLENGE_TREND` on non-challenge Step 7 runs so stale trends never leak, and keep Step 14 (`bkit-debug-failure-remediate`) and challenge fix groups unraised. Under confirmed `Q3: B`, follow `.bkit/core/.bkit/authoring.md` strictly (plain complete sentences, dense and token-efficient without losing meaning, zero `;` instruction chaining, zero conditions/routes inside `()`), route any sentence shared with `bkit-debug.md` through `.bkit/instructions.md` § Clauses, NEVER artificially trim equal filler to force word-neutral edits, and NEVER edit `scripts/gate/bkit-text-ceiling.json` or run `bkit:text:ceiling update` (when workflow words grow past `56541`, pause before Group 2's test gate so the owner runs interactive `pnpm bkit:text:ceiling update`).
    - `.bkit/instructions.md`: add canonical shared fix-loop clauses in `## Clauses` and hand-update `## Local Instructions` for `bkit-build.md` (`instructions-store-clause-text-and-local-entries-need-hand-edits`), verifying with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync`, and `instructions*.test.ts`.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update the existing Step 12 test (`build takes a further test round without asking unless the trend is stuck or worse`) for `build-failure-remediate:next` + `TESTS_ASK` and add the four new build fix-loop tests (including Step 8 `build-plan-gaps-remediate:next` alongside `build.verify`, `build.holistic`, `build.tests` Step 13, and `build.challenge`).
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** `build.verify` Step 8 and `build.tests` Step 12 count fix rounds matching `build.holistic`, all four build fix loops wire `counters progress` / `challenge merge`, conditional raised dispatch (`build.verify`, `build.holistic`, `build.tests`), challenge-fix-group-scoped normal-only `build.challenge` trend recording, and `build.tests` `ask`-gated pause; wording follows `.bkit/core/.bkit/authoring.md` cleanly without artificial filler trimming (pausing for the owner's interactive `pnpm bkit:text:ceiling update` before Group 2's test gate if workflow words exceed `56541`); and `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`, and all five planned `workflow-shape.test.ts` tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.verify Step 8 counts fix rounds and Step 9 calls counters progress, dispatches raised gaps-remediate on stuck, and records trend and tier` fails on Step 8 still using `build-plan-verify:current` or Step 9 missing `counters progress --loop=verify`, conditional `@bkit-build-plan-gaps-remediate-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.holistic Step 10 calls counters progress, dispatches raised gaps-remediate on stuck, and records trend and tier` fails on Step 10 missing `counters progress --loop=holistic`, conditional `@bkit-build-plan-gaps-remediate-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build takes a further test round without asking unless the trend is stuck or worse` fails on Step 12 still using `build-run-tests:current` or pausing when `TESTS_ASK` = false instead of raising and continuing to Step 13 (update to existing test)
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier` fails on Step 13 missing `counters progress --loop=tests`, conditional `@bkit-debug-failure-diagnose-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent` fails on Step 7 missing challenge-group-scoped trend propagation with `--tier=normal` or dispatching a `-raised` agent for challenge fixes

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Wire `debug.fix` Loop Question raise-and-continue (`Q5: A`) and Step 6 trend/tier dispatch and recording into `.bkit/core/workflows/bkit-debug.md` and sync shared clauses
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Workflows before editing `.bkit/core/workflows/bkit-debug.md`.
    - `.bkit/instructions.md`: § Clauses and § Local Instructions (`instructions-store-clause-text-and-local-entries-need-hand-edits`).
    - `.bkit/core/workflows/bkit-debug.md`: § Loop Question (`lines 140-215`), Step 3 (`lines 464-488`), Step 6, Step 7, and Step 8.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: debug Loop Question (`lines 3020-3043`, `3835-3852`), `repeatRouteSites` (`lines 1831-1895`), and fix-loop route assertions.
  - **UPDATE:**
    - `.bkit/core/workflows/bkit-debug.md`: in § Loop Question (`lines 140-164`, per confirmed `Q5: A`), hold `recommended` as `LOOP_RECOMMENDED` alongside `askNow`, `trend`, `trendLine`, and `show` from `decisions counts --loop={LOOP_POINT}` (keeping `counters progress` out of Loop Question to preserve `workflow-shape.test.ts:3841`), when `LOOP_ASK` = false and `LOOP_RECOMMENDED` = `Try again` (`debug.fix` on `stuck`/`worse` while fix rounds remain), record/narrate taking the raised round and return to the calling step (Step 4 → Step 6 at the raised tier) instead of auto-stopping, keep auto-stop when `LOOP_RECOMMENDED` = `Stop` (`debug.soak` or exhausted limit), and when `LOOP_ASK` = true, let `LOOP_SHOW` from `debugLoopQuestion` present `Try again — one more attempt runs at the raised tier` as recommended while rounds remain; in Step 6 (`debug-failure-diagnose`), place `counters progress --loop=fix` **after** `Hold repeatTests as REPEAT_TESTS.` (preserving `workflow-shape.test.ts:1844-1848` `repeatRouteSites` line offset), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch `@bkit-debug-failure-diagnose` when `FIX_TIER` = `normal` or `@bkit-debug-failure-diagnose-raised` when `FIX_TIER` = `raised`, pass `--tier={FIX_TIER}` plus `--trend={FIX_TREND}` (when non-empty) to `steps finish`, and keep Step 7 (`bkit-debug-failure-remediate`) and Step 8 (`bkit-debug-failure-soak`) unraised. Under confirmed `Q3: B`, follow `.bkit/core/.bkit/authoring.md` strictly (plain complete sentences, dense and token-efficient without losing meaning, zero `;` instruction chaining, zero conditions/routes inside `()`), reuse `.bkit/instructions.md` § Clauses for wording shared with `bkit-build.md`, NEVER artificially trim equal filler to force word-neutral edits, and NEVER edit `scripts/gate/bkit-text-ceiling.json` or run `bkit:text:ceiling update` (pause before Group 2's test gate so the owner runs interactive `pnpm bkit:text:ceiling update` when workflow words exceed `56541`).
    - `.bkit/instructions.md`: keep shared fix-loop clauses in sync and hand-update `## Local Instructions` for `bkit-debug.md`, verifying with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync`, and `instructions*.test.ts`.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the debug fix-loop workflow-shape test asserting Loop Question raise-and-continue on `debug.fix` `ask: false` (without `counters progress` in Loop Question), Step 6 raising, and negative invariants keeping Step 7 (`remediate`) and Step 8 (`debug.soak`) unraised.
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** `bkit-debug.md` Loop Question raises and continues on `debug.fix` `stuck`/`worse` when `ask: false` (without calling `counters progress`), Step 6 evaluates `counters progress --loop=fix`, dispatches normal vs raised `diagnose`, records `trend` and `tier`, keeps Step 7 and Step 8 unraised, wording follows `.bkit/core/.bkit/authoring.md` without artificial filler trimming (pausing for the owner's interactive `pnpm bkit:text:ceiling update` before Group 2's test gate when workflow words exceed `56541`), and `instructions*.test.ts` plus the planned `workflow-shape.test.ts` test pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised` fails on Loop Question still auto-stopping `debug.fix` when `ask: false` or calling `counters progress`, or Step 6 missing `counters progress --loop=fix`, conditional `@bkit-debug-failure-diagnose-raised` dispatch, or `--tier`/`--trend` on `steps finish`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Update shipped and repository documentation (`workflows.md`, `providers.md`, `data-schema.md`, `observability.md`, `testing.md`, `capabilities.md`)
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Docs before editing shipped docs.
    - `.bkit/core/.bkit/workflows.md`: shipped workflow reference doc.
    - `.bkit/core/.bkit/providers.md`: shipped host differences reference doc.
    - `docs/data-schema.md`: `status.jsonl` row schema documentation.
    - `docs/observability.md`: telemetry and logging documentation.
    - `docs/testing.md`: test tiers and audit coverage map.
    - `docs/capabilities.md`: engine capability inventory.
  - **UPDATE:**
    - `.bkit/core/.bkit/workflows.md`: document fix-round counting across `build.verify`, `build.holistic`, and `build.tests`, fix-loop trend/tier dispatch across the five loops, `build.tests` and `debug.fix` `ask: false` raise-and-continue vs `ask: true` raised `Try again` pause behaviour, sticky raised grants, and challenge-fix-group-scoped `build.challenge` trend-only recording (follow `.bkit/core/.bkit/authoring.md` with dense, token-efficient wording without losing meaning, leave internal issue/ledger identifiers out, and route shared sentences via `.bkit/instructions.md` § Clauses).
    - `.bkit/core/.bkit/providers.md`: document render-time raised twin agent files across all five hosts, OpenCode `ollama` `variant:` omission, `opencode-go` `xhigh` clamp, and multi-agent `**Subagent:**` + exit-11 re-ask transforms (follow `.bkit/core/.bkit/authoring.md`, leave internal issue/ledger identifiers out).
    - `docs/data-schema.md`: document additive `trend`, `tier`, `model`, and `effort` fields on `Step` (`step-done`), `DecisionCountsLoop.raised`, and `challenge-merge` rows per `#1193`.
    - `docs/observability.md`: document fix-loop `trend`/`tier`/`model`/`effort` status-row telemetry (noting the same-model effort step-up on Google `gemini-4-neon` and `opencode-go` `xhigh` clamp for real-run telemetry interpretation) and loud-fail diagnostics on missing raised settings.
    - `docs/testing.md`: document raised-subagent parity and fix-loop workflow-shape audit tests.
    - `docs/capabilities.md`: update capability entries for `render/models.ts`, `render/hosts.ts`, `ledgers/status.ts`, `counters.ts`, `challenge.ts`, `steps.ts`, and `decisions.ts`.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6
  - **DONE WHEN:** All six docs follow `.bkit/core/.bkit/authoring.md` (dense and token-efficient without losing meaning) and reflect the implemented raised-tier behaviour and `status.jsonl` schema, and `pnpm bkit:lint:prose` and shipped-doc reference/wording audits pass.
  - **TEST FIRST:** n/a — documentation update only; verified by prose, link, and instructions audits

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Sync final generated artifacts, workflow snapshots, dist build, dogfood host mirrors, worktree graph, and fresh scratch-consumer dogfood check
  - **READ:**
    - `package.json`: verify `cli:sync`, `instructions:sync`, `build`, `bkit`, `bkit:text:ceiling`, `bkit:graph:check`, and test scripts.
    - `scripts/gate/bkit-text-ceiling.json`: verify current `dev` ceilings (`prompts: 84952`, `workflows: 56541`); under confirmed `Q3: B`, NEVER modify `scripts/gate/bkit-text-ceiling.json` or run `bkit:text:ceiling update` as an agent — pause before Group 2's test gate so the owner runs interactive `pnpm bkit:text:ceiling update` if workflow words grew above `56541` (or run `pnpm bkit:text:ceiling lower` if wording shrank).
  - **UPDATE:**
    - `.bkit/instructions.md`: run dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and final `pnpm instructions:sync` (confirming a second run prints no changes).
    - `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: update rendered workflow snapshot for `bkit-build.md`.
    - `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update rendered workflow snapshot for `bkit-debug.md`.
    - `.bkit/prompts.md`: rebuild bundle via `pnpm build`, verify `node dist/cli.js help` exits 0 (zero ESM TDZ cycles), re-render all installed dogfood host mirrors (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`, `.agents/skills/`, `.bkit/*.md`) via `pnpm bkit upgrade --auto-apply`, refresh the worktree graph when `graphify` is installed via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (per `bkit-generate-graph-refresh-reads-index-not-worktree`, because `bkit:graph:refresh` reads the staged index rather than the unstaged worktree), and run a fresh scratch-consumer dogfood install under repo-root `tmp/` (`node dist/cli.js install --claude --codex --cursor --opencode=openrouter --antigravity --yes`), inspecting rendered raised twins on disk and running `node dist/cli.js check` before removing the scratch dir.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `node dist/cli.js help`, `pnpm bkit check`, `pnpm bkit:text:ceiling check` (after owner interactive `pnpm bkit:text:ceiling update` if workflow words grew under `Q3: B`), `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm bkit:lint:prose`, `pnpm test`, `pnpm test:integration`, and the fresh scratch-consumer dogfood install + check all exit 0 with both raised twin agent files present across all five installed dogfood host directories.
  - **TEST FIRST:** n/a — generated artifacts, rendered host mirrors, snapshot refreshes, and scratch-consumer dogfood verification; verified by `pnpm bkit check`, `pnpm bkit:text:ceiling check`, and full test suite

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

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

- [ ] `pnpm typecheck` — zero TypeScript errors across engine and tests.
- [ ] `pnpm lint` — zero oxlint warnings or errors.
- [ ] `pnpm format:check` — Prettier formatting clean.
- [ ] `pnpm bkit:lint:prose` — Vale prose lint clean across modified docs and workflows.
- [ ] `pnpm bkit:text:ceiling check` — `prompts` stays at `84952` and `workflows` matches the owner-updated ceiling from interactive `pnpm bkit:text:ceiling update` (starting from `56541` on `dev`, per confirmed `Q3: B`).
- [ ] `pnpm build && node dist/cli.js help` — built CLI starts cleanly with zero ESM TDZ import cycles.
- [ ] `pnpm bkit check` — zero drift across all five installed host directories (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`).
- [ ] Fresh scratch-consumer dogfood check (`node dist/cli.js install --claude --codex --cursor --opencode=openrouter --antigravity --yes` in repo-root `tmp/`, inspect rendered raised twins on disk, run `node dist/cli.js check`, clean up scratch dir).
- [ ] `pnpm test` — full unit and audit suite passes (including `models.test.ts`, `hosts.test.ts`, `ledgers/status.test.ts`, `counters.test.ts`, `steps.test.ts`, `decisions.test.ts`, `cli-doc.test.ts`, `claude.test.ts`, `models-table-parity.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`, `agent-text-ceiling.test.ts`, and `workflow-shape.test.ts`).
- [ ] `pnpm test:integration` — integration suite passes (including `index.integration.test.ts`, `check.integration.test.ts`, and `progress.integration.test.ts`).

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] Inspect rendered raised twin agent files across installed hosts (`.claude/agents/bkit-build-plan-gaps-remediate-raised.md`, `.claude/agents/bkit-debug-failure-diagnose-raised.md`, `.codex/agents/*-raised.toml`, `.cursor/agents/*-raised.md`, `.opencode/agents/*-raised.md`, `.agents/plugins/bkit/agents/*-raised.md`) to confirm each host carries its expected model and effort pin from `.bkit/core/.bkit/prompts.md`.
- [ ] After real `/bkit-build` and `/bkit-debug` runs exercise raised fix-loop rounds, compare fix-loop pass rate and cost per run against pre-change baseline runs using the recorded `trend`, `tier`, `model`, and `effort` fields on `step-done` rows (issue `#1192` measurement criterion).
