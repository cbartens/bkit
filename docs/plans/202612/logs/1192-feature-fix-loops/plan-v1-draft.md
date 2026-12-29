# Fix Loops Raise Model or Effort Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Fix loops in `/bkit-build` (`build.verify`, `build.holistic`, `build.tests`, `build.challenge`) and `/bkit-debug` (`debug.fix`) run round 2 at the same model and effort as round 1 even when the engine's existing `loopTrend` (`counters.ts`), `roundTrend` (`challenge.ts`), or `repeatTests` (`ledgers/status.ts`) signals show round 1 did not help. `#907` already dropped the legacy `STANDARD` / `PIVOT` / `FINAL` strategy labels in favour of `repeatTests`, and `#1193` settled the `step-done` status row field names (`trend`, `tier`, `model`, `effort`) so raised fix-loop rounds can be compared cleanly against normal rounds.

This plan wires all five fix loops to evaluate trend and repeat tests through the engine before every fix round after the first, synthesize raised twin agent files across all five hosts from a single raised-pins table in `.bkit/core/.bkit/prompts.md` (with no hardcoded code defaults), raise only the fixer on unhelpful rounds (`bkit-build-plan-gaps-remediate` for `build.verify` and `build.holistic`; `bkit-debug-failure-diagnose` for `build.tests` and `debug.fix`), keep `build.challenge` normal while recording its trend, update the `build.tests` pause recommendation per the owner's 2026-12-08 decisions, and record `trend`, `tier`, `model`, and `effort` on each fix step's `step-done` row.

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

- WHEN a fix loop starts round 1 (no prior fix round in the active loop) → THEN the engine resolves `tier: "normal"`, invokes the normal subagent, and records `tier: "normal"` plus `model` and `effort` (with no `trend`) on the fix step's `step-done` row.
- WHEN round 2+ of `build.verify`, `build.holistic`, `build.tests`, or `debug.fix` evaluates `trend` as `stuck` or `worse`, OR `repeatTests` is non-empty → THEN the engine resolves `tier: "raised"`, invokes the host's raised twin subagent, and records `trend`, `tier: "raised"`, `model`, and `effort` on the fix step's `step-done` row.
- WHEN round 2+ evaluates `trend` as `closing` (or `unknown` with empty `repeatTests`) and the loop has not previously raised → THEN the engine keeps `tier: "normal"`, invokes the normal subagent, and records `trend`, `tier: "normal"`, `model`, and `effort`.
- WHEN the owner grants extra rounds after a loop limit is reached and an earlier round of that loop already ran at `tier: "raised"` → THEN every subsequent granted round of that loop stays at `tier: "raised"`.
- WHEN `build.tests` sees `stuck` or `worse` before its limit is used up → THEN with `ask: false` it continues directly to Step 13 at `tier: "raised"`, and with `ask: true` it pauses at Decision Pause with `Try again` (at the raised tier) as the recommended option unless `baseCheck` proves all failures are red on `dev`.
- WHEN `build.challenge` enters round 2+ and merges fix tasks → THEN the challenge fix group's `build-plan-tests` and `build-plan-tasks` `step-done` rows record `trend` and `tier: "normal"` (plus `model` and `effort`), and never dispatch a raised agent.
- WHEN a raised subagent entry is missing from `.bkit/core/.bkit/prompts.md` or an installed host's rendered agent file is missing → THEN the engine fails loudly with a non-zero exit code instead of silently falling back to a default.

### Concrete Example

**Role:** Developer running `/bkit-build` on Claude Code (with `bkit install --claude` rendered from `.bkit/core/.bkit/prompts.md`).
**Starting state:** Group 1 verification round 1 (`build-plan-verify`, attempt 1) finishes `CONCERNS` with `Failures: 2`.

1. Step 9 calls `bkit counters progress --file="{STATUS}" --workflow=build --loop=verify --group=1`. Because no prior fix round exists (`trend: "first-round"`), the engine returns `rowTrend: null`, `tier: "normal"`, `agent: "bkit-build-plan-gaps-remediate"`.
2. Step 9 invokes `@bkit-build-plan-gaps-remediate` (pinned to `claude-sonnet-5-5`, effort `medium`) and finishes with `bkit steps finish ... --tier=normal`. The `build-plan-gaps-remediate` `step-done` row records `tier: "normal"`, `model: "claude-sonnet-5-5"`, `effort: "medium"` (no `trend`).
3. Step 8 re-verifies Group 1 (attempt 2) and still finds `Failures: 2` (`CONCERNS`).
4. Step 9 calls `bkit counters progress --file="{STATUS}" --workflow=build --loop=verify --group=1`. The engine compares attempt 1 (2 failures) to attempt 2 (2 failures), computes `trend: "stuck"`, and returns `rowTrend: "stuck"`, `tier: "raised"`, `agent: "bkit-build-plan-gaps-remediate-raised"`.
5. Step 9 invokes `@bkit-build-plan-gaps-remediate-raised` (rendered at `.claude/agents/bkit-build-plan-gaps-remediate-raised.md` with `claude-opus-5-5`, effort `medium` from `bkit-plan-scope-check`) and finishes with `bkit steps finish ... --tier=raised --trend=stuck`.
6. **Observable outcome:** The second `build-plan-gaps-remediate` `step-done` row in `status.jsonl` contains `"trend":"stuck","tier":"raised","model":"claude-opus-5-5","effort":"medium"`, Group 1 verification attempt 3 passes, and the build moves to Group 2 without an owner Decision Pause.

### Edge Cases

- **First round never raises:** Even if `repeatTests` carries a test name from a previous finished run, fix round 1 of an active loop keeps `tier: "normal"` and omits `trend`.
- **`unknown` trend boundary:** Missing failure counts, mismatched test scopes, or a gate running in only some rounds yields `trend: "unknown"`; `tier` stays `"normal"` unless `repeatTests` is non-empty or the loop already raised.
- **`repeatTests` overrides `closing`:** If a round lowered total failures (`trend: "closing"`) but the same failing test recurred (`repeatTests` non-empty), `tier` resolves to `"raised"`.
- **Sticky raise across owner-granted rounds:** Once any `step-done` row for the active loop (same group for `build.verify`; since last clean verify for `build.holistic`) records `tier: "raised"`, subsequent rounds granted via `allowance-granted` stay `"raised"` even if a later check looks `closing` or `unknown`.
- **Fresh holistic loop after clean PASS:** Because `build.holistic` resets after a clean holistic verify (`sinceClean: true`), a later holistic round triggered by a new challenge fix group starts fresh at `normal` unless it stalls again.
- **`build.tests` with `baseCheck.verdict === "all"`:** When all failing tests fail on `dev` too, `decisions counts --loop=tests` keeps `Stop` / `Decide` recommended because raising diagnosis cannot fix `dev`.
- **`build.tests` limit exhausted (`TEST_ROUNDS >= PAUSE_MAX`):** `build.tests` still pauses at the limit as before; if the owner picks `Try again`, `decisions route` grants one more allowance and Step 13 runs at `raised` if the loop is stalled or already raised.
- **`build.challenge` never raises:** Passing `--tier=raised` to `bkit steps finish` for `build-plan-tests` or `build-plan-tasks` is refused with exit 2; valid challenge fix rounds record `tier: "normal"` and `trend` (`closing|stuck|worse|unknown`, recomputed on resume if not passed).
- **Checkers and remediate never raised:** `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-remediate`, and `bkit-debug-failure-soak` keep their normal pins on every round.
- **Invalid status row field values:** `bkit steps finish` rejects `--trend=first-round` or any value outside `closing|stuck|worse|unknown` and rejects `--tier` outside `normal|raised` (exit 2).
- **Missing raised config fails loudly:** If `### Raised subagent pins` is absent from `prompts.md`, names an unknown `modelFrom`/`effortFrom` agent, or the installed host agent file for the resolved agent is missing when the host is known, the engine exits non-zero with a clear diagnostic naming the missing setting.
- **Ollama gateway without `variant:`:** On OpenCode's `ollama` provider, rendered agents omit `variant:` (hard error on OpenCode 2.0); `configuredModel` records `model` as the host names it and `effort: null`.

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `parseRaisedSubagents` resolves `gaps-remediate` and `diagnose` raised pins from `prompts.md` | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| `parseRaisedSubagents` fails loudly when raised section or source agent pin is missing | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| Raised subagent pins table in `prompts.md` references existing `§ Models` and effort rows | Unit | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | 1 |
| Host invocation rewrites transform both normal and raised agent tokens on a `**Subagent:**` line across Cursor, OpenCode, and Antigravity | Unit | `.bkit/core/engine/render/hosts.test.ts` | 2 |
| Install renders raised twin agent files with raised pins on all five hosts (Claude, Codex, Cursor, OpenCode, Antigravity) | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `bkit check` reports zero drift after install with raised twin agent files and preserves consumer `Model Overrides` on raised agents | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| `counters progress` raises `build.verify`, `build.holistic`, `build.tests`, and `debug.fix` on `stuck` or `worse` and keeps `normal` on `closing` or first round | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` raises on non-empty `repeatTests` even when `trend` is `unknown` and keeps `unknown` normal without `repeatTests` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` keeps owner-granted rounds raised once a loop has raised (and resets holistic after clean PASS) | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` CLI fails loudly when `prompts.md` omits a raised subagent entry | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 3 |
| `steps finish` records `trend`, `tier`, `model`, and `effort` on raised and normal fix-step `step-done` rows | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` records `build.challenge` trend with `tier: "normal"` and refuses `--tier=raised` on challenge fix steps | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` rejects invalid `trend` (such as `first-round`) or `tier` values and fails loudly when raised pin is unconfigured | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `decisions counts` recommends `Try again` at the raised tier for `build.tests` `stuck` or `worse` when `ask` is true and limit is not used (and keeps `Stop`/`Decide` when `baseCheck` is `all`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `build.verify` Step 9 calls `counters progress`, dispatches raised `gaps-remediate` on `stuck` and normal on `closing`, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.holistic` Step 10 calls `counters progress`, dispatches raised `gaps-remediate` on `stuck` and normal on `closing`, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.tests` Step 12 continues to Step 13 on `stuck`/`worse` when `ask` is false and pauses only when `ask` is true or limit is used up | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.tests` Step 13 calls `counters progress`, dispatches raised `diagnose` on `stuck` and normal on `closing`, keeps `remediate` normal, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.challenge` records `challenge merge` trend on fix-group `step-done` rows with `tier: "normal"` and never dispatches a raised agent | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `debug.fix` Step 6 calls `counters progress`, dispatches raised `diagnose` on `stuck` and normal on `closing`, keeps `remediate` normal, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| `debug.fix` keeps Loop Question free of `counters progress` and never raises `debug.soak` or `bkit-debug-failure-remediate` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

### Breaking Changes

None for external CLI consumers or existing `status.jsonl` files:

- New flags on `bkit counters progress` (`--loop`, `--gate`) and `bkit steps finish` (`--tier`, `--trend`) are optional; existing callers keep working unchanged.
- New fields on `step-done` rows (`trend`, `tier`, `model`, `effort`) are strictly additive; older logs fold and resume identically.
- **Deliberate workflow behaviour change (owner-approved 2026-12-08):** In `/bkit-build` Step 12 (`build.tests`), when `build.tests.ask` is `false` and `trend` is `stuck` or `worse` before `maxAttempts` is used up, the build no longer pauses at Decision Pause — it raises `bkit-debug-failure-diagnose` and continues to Step 13. When `build.tests.ask` is `true`, it still pauses, with `Try again` (at the raised tier) as the recommended option (unless `baseCheck` proves all failures fail on `dev` too).

### Naming Review

- **Rendered raised twin agent names:** `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` (carry the standard `bkit-` prefix so existing host orphan cleanup and `bkit uninstall` handle them with zero special-casing).
- **Status row field names (settled in `#1193`, owner 2026-12-08):** `trend` (`closing | stuck | worse | unknown`), `tier` (`normal | raised`), `model`, and `effort` on existing `step-done` rows (engine-internal names `loopTrend`, `roundTrend`, and `"first-round"` stay out of `status.jsonl`).
- **CLI flags:** `--loop` and `--gate` on `bkit counters progress`; `--tier` and `--trend` on `bkit steps finish`.
- **Docs section heading:** `### Raised subagent pins` inside `.bkit/core/.bkit/prompts.md` right after `§ Models`.

**Sensitive-file changes:** `scripts/gate/bkit-text-ceiling.json` — only if the owner approves Q3 Option A (raising the `workflows` word-count ceiling from `56873` by the exact net word delta of the `bkit-build.md` and `bkit-debug.md` edits while keeping `prompts` unchanged at `85283`). Never edited without explicit owner approval. No CI workflow (`.github/workflows/*`), hook, guardrail, or permission file is modified.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

### Open Questions

**Q1 — How a workflow reaches the raised model and effort:** Should workflows invoke a dedicated raised twin agent file per raised role on every host, or pass a per-call model and effort override at invocation time?
A) Render twin agent files on every host from one prompt source and one raised-pins table — works identically on all five hosts with zero duplicated prompt source text and zero prompt word-ceiling growth; adds two rendered agent files to each host's installed agents folder.
B) Pass per-call model and effort overrides when invoking the existing subagent — avoids extra rendered agent files, but per-call overrides are unconfirmed on Codex, Cursor, and OpenCode, breaking host parity.
Recommended: A) Render twin agent files on every host from one prompt source and one raised-pins table — step 5: equal behaviour across all five hosts, single prompt source of truth, and zero prompt word-ceiling increase (also matches the issue's own recommendation).
Default if unanswered: the plan assumes A.

**Q2 — Raised model pins for failure diagnosis on metered gateways:** Today's model table gives the soak agent a cheaper model than the diagnosis agent on three metered gateways (OpenRouter, OpenCode Zen, and OpenCode Go), while every subscription host already gives both agents the same top model and differs only in thinking depth (`high` vs `xhigh`). Copying every cell verbatim from the soak agent would therefore downgrade raised diagnosis on those three gateways instead of raising it. (Note also that on Google, all 40 roles currently default to `gemini-4-neon`, so raised gap remediation keeps `gemini-4-neon` at `medium` there unless overridden in `Model Overrides`, and `bkit-plan-scope-check` currently uses DeepSeek Flash on OpenCode gateways.) How should raised diagnosis derive its pins?
A) Keep the diagnosis agent's own model pins across every provider and take only the raised effort level (`xhigh`) from the soak agent, while raised gap remediation takes both model and effort pins from `bkit-plan-scope-check` — avoids accidental model downgrades on OpenRouter, OpenCode Zen, and OpenCode Go and matches the issue's raised table on every subscription host and OpenRouter.
B) Copy both model and effort cells verbatim from `bkit-debug-failure-soak` for raised diagnosis — follows the literal single-agent reference phrasing, but downgrades raised diagnosis on OpenRouter, OpenCode Zen, and OpenCode Go from `gpt-6.1-sol` / `gemini-4-argon` to `deepseek-v4.1-flash`.
Recommended: A) Keep the diagnosis agent's own model pins and take only the raised effort level from `bkit-debug-failure-soak` — step 1: copying soak's model cells verbatim would downgrade three gateways instead of raising them.
Default if unanswered: the plan assumes A.

**Q3 — Workflow word-count ceiling (`workflows` currently at exact limit):** The repository enforces a strict total word-count ceiling on workflow files, and the current workflow text sits at the exact ceiling (`56873` of `56873` words) with zero spare headroom. Wiring all five fix loops to evaluate trend, conditionally invoke the raised twin agent, and record `trend` and `tier` adds roughly 100–180 words across `bkit-build.md` and `bkit-debug.md` (while prompt sources stay unchanged at `85283` words via render-time twin synthesis). Because raising `scripts/gate/bkit-text-ceiling.json` is owner-only, how should build handle the workflow word delta?
A) Approve raising the `workflows` ceiling in `scripts/gate/bkit-text-ceiling.json` by the exact net word delta once the build and debug workflow edits land (keeping `prompts` unchanged at `85283`) — matches earlier owner decision `1012-v63-scope-requested-features-may-add-text` and avoids risky trimming in unrelated workflow steps.
B) Keep the `workflows` ceiling at `56873` and trim equivalent non-load-bearing prose in `bkit-build.md` and `bkit-debug.md` during build — keeps the ceiling unchanged, at the cost of wider diff churn and extra wording-audit risk.
Recommended: A) Approve raising the `workflows` ceiling by the exact net word delta — step 2: earlier owner decision `1012-v63-scope-requested-features-may-add-text` allows requested features to add text while render-time twin synthesis keeps `prompts` unchanged.
Default if unanswered: the plan stops at Gate 1 until you answer (an agent cannot raise `scripts/gate/bkit-text-ceiling.json` without owner approval, and build verification would block at `pnpm bkit:text:ceiling check`).

**Q4 — Rollout mode for the real-run measurement criterion:** The issue's final success criterion asks for real runs to measure fix-loop pass rate and cost with and without raising before it becomes the default. Should raising ship active once automated tests pass and be judged against pre-change baseline runs, or ship behind an opt-in config toggle first?
A) Ship raising active on unhelpful rounds once automated tests pass, compare real-run pass rate and cost against prior baseline runs using the new `step-done` `trend`, `tier`, `model`, and `effort` fields, and revert or tune pins if the data does not pay off — avoids adding a temporary config key and migration/cleanup cycle, and immediately generates raised-round telemetry.
B) Gate raising behind a new opt-in config flag in `package.json` (default off) until trial runs prove pass-rate and cost gains — strictly defers making raising the default, but adds a config key, `workflow-started` freeze plumbing, docs, and later retirement work.
Recommended: A) Ship raising active once automated tests pass and evaluate against pre-change baseline runs — step 5: fewer moving parts (no temporary flag to plumb, freeze, and retire) with full per-round observability and clean rollback.
Default if unanswered: the plan assumes A.

### Assumptions

- **Prerequisite `#907` is already merged on this branch:** Verified in `.bkit/core/engine/ledgers/status.ts` (`repeatTests`), `.bkit/core/workflows/bkit-build.md`, and `.bkit/core/workflows/bkit-debug.md` (zero legacy `STANDARD`/`PIVOT`/`FINAL` strategy labels remain). If `#907` were reverted, `status route` and `counters progress` would diverge from the prompt retry rules.
- **Host detection via `hostChat` identifies the active host at `steps finish` time:** `steps finish` already calls `hostChat(process.env, undefined, ctx.log)` (`steps.ts:2182`) and reads installed host pins via `configuredModel(top, platform, agent)` (`render/models.ts:435`). If `hostChat` returns `"unknown"` (for example, in an unsupported shell or unit test without host env/ancestry), `model` and `effort` fall back to `null` (unless `--host` or a single-host fixture supplies the platform); when the host IS known and its installed agent file is missing, `steps finish` fails loudly so broken installs are caught immediately.
- **No `bkit stats` report table is required in this issue:** Issue `#1192` and the `#1193` field-name comment specify recording `trend`, `tier`, `model`, and `effort` on `step-done` rows in `status.jsonl` so `bkit stats` / harvest can compare raised vs normal rounds. If the owner expects a new `bkit stats` markdown table in `.bkit/stats.md` in this same PR, promote that item from `Suggested Scope Expansion`.
- **Single-source twin rendering satisfies all five hosts' agent loaders:** Claude (`.claude/agents/*.md`), Codex (`.codex/agents/*.toml`), Cursor (`.cursor/agents/*.md`), OpenCode (`.opencode/agents/*.md`), and Antigravity (`.agents/plugins/bkit/agents/*.md`) each discover agents from their rendered host directory, not from `.bkit/core/prompts/`. If a host's CLI validates agent names against an external static catalog rather than its agents directory, twin invocation on that host would fail until registered.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest change — per-call model/effort override on `build.verify` / `build.holistic` only (Claude & Antigravity):**
   - **What it does:** Leave Codex, Cursor, OpenCode, `build.tests`, `debug.fix`, and `build.challenge` unchanged, and pass inline `model`/`effort` tool parameters on Claude (`Agent`) and Antigravity (`swarm`) when `bkit-build-plan-gaps-remediate` stalls.
   - **What it leaves out and gives up:** Drops host parity across Codex, Cursor, and OpenCode (where per-call overrides are unconfirmed), leaves `build.tests` and `debug.fix` diagnosis unraised, drops `build.challenge` trend recording, and omits `#1193` `trend`/`tier`/`model`/`effort` row fields.
   - **Disposition:** Rejected — **Decision order step 1** (owner 2026-12-08 decisions widened scope to all five loops with cross-host parity and `#1193` status-row telemetry).

2. **Duplicate `.bkit/core/prompts/*-raised.md` source files vs render-time twin synthesis (Selected: render-time twin synthesis):**
   - **Duplicate source files:** Copy `bkit-build-plan-gaps-remediate.md` and `bkit-debug-failure-diagnose.md` into two new source files under `.bkit/core/prompts/` with raised frontmatter and duplicate rows in `prompts.md` § Models and § Model Presets.
   - **Render-time twin synthesis (Recommended):** Keep one source file per role in `.bkit/core/prompts/`, declare the raised mapping in `.bkit/core/.bkit/prompts.md` `### Raised subagent pins` (referencing `§ Models` and `§ Effort tiers`), and have all five host install modules synthesize the twin agent files (`.claude/agents/*-raised.md`, `.codex/agents/*-raised.toml`, `.cursor/agents/*-raised.md`, `.opencode/agents/*-raised.md`, `.agents/plugins/bkit/agents/*-raised.md`) with identical bodies and raised pins.
   - **Disposition:** Render-time twin synthesis selected — **Decision order step 5** (fewest moving parts and lowest maintenance cost: zero prompt-body duplication, zero drift between normal and raised instructions, zero growth against the `85283` `prompts` word ceiling, and identical runtime twin files on all five hosts). Confirmed open in Q1 for owner sign-off.

3. **New CLI command (`bkit loops tier` / `bkit tiers`) vs extending `bkit counters progress` and `bkit steps finish` (Selected: extend existing commands):**
   - **New CLI command:** Introduce a separate CLI noun/verb to compute raised tier and resolve host pins.
   - **Extend existing commands (Recommended):** Extend `bkit counters progress` (add `--loop=<verify|holistic|tests|fix>` and `--gate=<step>`, returning `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) and `bkit steps finish` (add `--tier=<normal|raised>` and `--trend=<closing|stuck|worse|unknown>`, auto-resolving `model` and `effort` via `configuredModel`).
   - **Disposition:** Extend existing commands selected — **Decision order step 5** (`Improve over duplicate`: `counters progress` already owns `loopProgress`, `steps finish` already writes `step-done` rows, and `configuredModel` already reads all five host agent formats; avoids adding new CLI nouns or creating circular imports between `status.ts` and `counters.ts`).

## Out of Scope

<!-- prettier-ignore -->
| Item | Status | Why | Where it belongs |
| --- | --- | --- | --- |
| `debug.soak` (already Opus xhigh), `ship.merge` (no agent; a red CI run goes to `/bkit-debug`) and `design.grill` (questions to the owner, not fixes) | `Exempt` | Explicitly excluded by issue `#1192` § Constraints and non-goals: soak is already at top tier, ship.merge has no fix agent, and design.grill asks questions rather than applying fixes | Not planned for fix-loop raising |
| No voting between several cheap agents — in the paper, several cheap models answer the same item and the gate checks whether they agree; that needs one right answer to agree on, which a multi-file fix does not have | `Exempt` | Explicitly excluded by issue `#1192` § Constraints and non-goals: multi-file fixes lack a single exact answer to vote on | Separate research issue if revisited |
| No swarm layer or strategy search — the paper's shared signal store and its automatic tuning of strategy settings are out of scope | `Exempt` | Explicitly excluded by issue `#1192` § Constraints and non-goals: high complexity for at most ~1.2 points reported in the paper | Separate research issue if revisited |
| Not the manager's unstick — `#1188` covers a stuck worker in a managed run, after a loop's rounds are used up; this issue acts earlier, inside the loop, and needs no manager | `Exempt` | Explicitly excluded by issue `#1192` § Constraints and non-goals: tracked independently in `#1188` | `#1188` |
| Cheaper re-check after a fix round when the loop is closing (2026-12-08 issue comment proposal to lower `bkit-build-plan-verify` on `closing` re-checks) | `Exempt` | Explicitly posted as a separate owner-decision proposal requiring a side-by-side verify trial before changing quality-gate pins, and `#1192` constrains "Raise the fixer, never the checker" | New trial / follow-up issue if owner approves the proposal |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlap with this plan | Recommendation |
| --- | --- | --- | --- |
| Add a raised-vs-normal pass-rate and cost breakdown table to `bkit stats` (`.bkit/stats.md`) and `run-facts.ts` (`outcome.build` / `outcome.debug`) | `#1192` SC4, `#1193`, `.bkit/core/engine/commands/stats.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts` | Reads the `trend`, `tier`, `model`, and `effort` fields this plan writes onto `step-done` rows | Keep out of `#1192`; land as a follow-up once real runs populate raised-round rows so the report aggregates real data |
| Route wrong-locator planned tests in `build.verify` back to `bkit-build-plan-tests` instead of looping through `bkit-build-plan-gaps-remediate` | `docs/failures.jsonl` key `build-verify-no-route-for-wrong-planned-test` (OPEN) | Touches `.bkit/core/workflows/bkit-build.md` Step 9 | Keep separate — distinct verification-routing defect unrelated to tier raising |
| Trial lowering `bkit-build-plan-verify` effort/model on `closing` re-checks | `#1192` comment 2026-12-08 (`Proposal: the re-check after a fix round runs cheaper when the loop is closing`) | Uses the same `loopTrend` signal in `bkit-build.md` Steps 8 and 10 | Keep separate — requires side-by-side quality-gate evidence before changing checker pins |

## Security & Privacy

<!-- prettier-ignore -->
| Concern | Assessment | Mitigation |
| --- | --- | --- |
| Arbitrary CLI flag injection into `status.jsonl` or file paths | `--loop`, `--tier`, and `--trend` accept user/orchestrator CLI arguments; `configuredModel` reads host agent files by agent name | Strict allowlist checks (`LOOPS`, `normal\|raised`, `closing\|stuck\|worse\|unknown`) reject invalid inputs with exit 2; `parseRaisedSubagents` accepts only agents present in `§ Models`; `configuredModel` enforces `/^[\w.-]+$/` before path resolution |
| Tool-allowlist or permission escalation on raised twin agents | Raised twins must not widen permissions beyond their base prompt | Render-time twin synthesis copies `tools:`, `permissionMode:`, `maxTurns:`, and `autoCompactWindow` verbatim from the base prompt source, changing only `name`, `model`, and `effort`/`variant`/`model_reasoning_effort` |
| Secrets, PII, or network egress | No credentials, user data, or network requests are added | None required; all reads and writes are local repository files and `status.jsonl` |
| Guardrails / GateGuard / ReadGuard hooks | No hook or permission file changes | All five hosts' guardrails and GateGuard hooks apply identically to raised twin agents |

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** Verified `pnpm` `10.34.9`, `Node` `v24.22.0`, `git` `2.56.0`. No new dependencies required.
- [ ] **Dependency Versions:** Ran `pnpm bkit:deps:outdated` (load 7.34 < 10). 9 packages have newer versions on npm (`@vitest/coverage-v8` 5.1.0→5.1.2, `oxlint-tsgolint` 7.0.2006→7.0.2009, `vitest` 5.1.0→5.1.2, `lint-staged` 17.6.0→17.7.0, `oxlint` 1.92.0→1.97.0, `prettier` 3.9.10→3.10.2, `@types/node` 24.19.2→26.6.11, `cross-spawn` 7.1.2→8.0.0, `vite` 6.4.5→8.4.2). None block the build or affect the runtime CLI/test stack.
- [ ] **Existing-Solution Search (reuse over duplicate):** Completed across `docs/capabilities.md`, `docs/architecture.md`, `render/models.ts`, `render/hosts.ts`, `install/modules/*`, `commands/workflow/{loops,counters,steps,decisions,challenge,status,run-facts}.ts`, and `ledgers/status.ts`. All capabilities extend existing modules (`Reuse Inventory` below — zero new source files).
- [ ] **User Context:** Owner 2026-12-08 decisions on `#1192` and `#1193` are captured in `plan-input-1.md`. Open questions Q1–Q4 (especially Q3 on the `workflows` text ceiling) require confirmation at Gate 1.
- [ ] **Project Context:** Read `AGENTS.md`, `GEMINI.md`, `.agents/rules.md`, `.agents/docs.md`, `.bkit/core/.bkit/{prompts,providers,workflows,authoring,jsonl}.md`, `.bkit/instructions.md`, and `scripts/gate/bkit-text-ceiling.json` (`prompts: 85283/85283`, `workflows: 56873/56873` — zero spare headroom).
- [ ] **Project Documents:** Read and assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/capabilities.md`, `docs/data-schema.md`, and `docs/observability.md`.
- [ ] **Prerequisite Plans:** `#907` (drop legacy strategy labels) is already merged on this branch (`repeatTests` live in `ledgers/status.ts` and `status.ts`). `#1193` field names (`trend`, `tier`, `model`, `effort` on `step-done`) are settled (owner 2026-12-08). No blocking prerequisite plans remain open.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or environment variables.
- [ ] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/core/engine/ledgers/status.ts` (`Step` interface). Adding optional additive fields (`trend`, `tier`, `model`, `effort`) to existing `step-done` rows in `status.jsonl` requires no migration and preserves backward compatibility with historical status logs.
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
| Document | Consulted for | Impact on plan |
| --- | --- | --- |
| `docs/architecture.md` | Module boundaries, ESM cycle hygiene, where render/install/workflow code lives | Keeps all changes inside existing `render/`, `install/modules/`, and `commands/workflow/` modules; avoids new files and `status.ts`↔`counters.ts` import cycles |
| `docs/technology.md` | Node 24 / TypeScript ESM / Vitest / `bkit` single-bundle CLI build (`pnpm build`) | Confirms `pnpm build` + `pnpm bkit upgrade --auto-apply` sequence in Task 8 |
| `docs/security.md` | Trust boundaries, sensitive files, no-arbitrary-input guarantees | Confirms strict enum validation on `--trend` / `--tier`, strict agent-name regex in `configuredModel`, and zero sensitive-file or hook weakenings |
| `docs/testing.md` | Test tier vocabulary (`Unit`, `Integration`), `TEST FIRST` rules, audit test map | Aligns `Derived Test Matrix` tiers and accounts for `workflow-shape.test.ts`, `models-table-parity.test.ts`, `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, and `question-option-format.test.ts` |
| `docs/capabilities.md` | Existing engine capabilities (`counters`, `steps`, `decisions`, `challenge`, `render`, `install`) | Anchors `Reuse Inventory` so every capability extends an existing module |
| `docs/data-schema.md` | `status.jsonl` `step-done` row contract and backward compatibility | Confirms additive optional fields (`trend`, `tier`, `model`, `effort`) on `step-done` rows require no schema version bump or log migration |
| `docs/observability.md` | Telemetry attribution (`hostChat`, `configuredModel`, status rows vs `stats.jsonl`) | Confirms `configuredModel` reads host-native model/effort strings and keeps `#1192` telemetry aligned with `#1193` |
| `.bkit/core/.bkit/prompts.md` | `§ Models`, `§ Effort tiers`, `§ Orchestrators`, `§ Model Overrides` | Reveals current `bkit-debug-failure-soak` OpenCode gateway pins (DeepSeek Flash vs `diagnose`'s `gpt-6.1-sol`/`gemini-4-argon`), driving Q2 and the `### Raised subagent pins` table design |
| `.bkit/core/.bkit/providers.md` | Per-host agent file formats, `Subagent invocation` transforms | Confirms `hosts.ts` multi-agent `**Subagent:**` line rewrite requirement and all five host formats (`.claude`, `.codex` TOML, `.cursor`, `.opencode`, `.agents/plugins/bkit/agents`) |
| `.bkit/core/.bkit/workflows.md` | Workflow anatomy, loop contracts, question layout | Guides concise `bkit-build.md` and `bkit-debug.md` edits and `decisions.ts` `build.tests` question formatting |
| `.bkit/core/.bkit/authoring.md` | Shipped-file authoring rules (complete sentences, no `;` chaining, no conditions in `()`, text ceiling) | Embedded as mandatory read/check rules in Tasks 1, 5, 6, and 7 |
| `.bkit/core/.bkit/jsonl.md` | Ledger write idiom (`bkit ledgers append`, `--invocation`, `--operation`, `reason` enum) | Governs the `docs/decisions.jsonl` and `docs/deferrals.jsonl` rows written for this plan |

## Data Schema Integration

All persistence uses existing `status.jsonl` `step-done` rows (no new row type, no new ledger file, no `package.json` schema change) and a new markdown table in `.bkit/core/.bkit/prompts.md`.

### Data Schema Usage

- **`status.jsonl` (`Step` / `step-done` rows in `.bkit/core/engine/ledgers/status.ts`):** Read by `counters.ts` (`loopProgress`, `alreadyRaised`), `status.ts` (`repeatTests`), `challenge.ts` (`roundTrend`), and `run-facts.ts` (`buildBlock`, `hostChat`). Written by `steps.ts` (`writeStepRow` / `finish`).
- **`.bkit/core/.bkit/prompts.md` (`§ Models`, `§ Effort tiers`, `§ Model Overrides`):** Read by `render/models.ts` during install, upgrade, check, `counters progress`, and `steps finish`.
- **Installed host agent files (`.claude/agents/*.md`, `.codex/agents/*.toml`, `.cursor/agents/*.md`, `.opencode/agents/*.md`, `.agents/plugins/bkit/agents/*.md`):** Read by `render/models.ts` `configuredModel(root, platform, agent)`.

### Data Schema Changes

- **Additive fields on existing `step-done` rows (`status.jsonl`, per `#1193` owner decision 2026-12-08):**
  - `trend?: "closing" | "stuck" | "worse" | "unknown"` — present on fix rounds after round 1 (`build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, `build-failure-diagnose`, `debug-failure-diagnose`, and challenge fix-group `build-plan-tests` / `build-plan-tasks`); omitted on round 1 (`first-round` is engine-internal only).
  - `tier?: "normal" | "raised"` — present on every fix-loop round (`"normal"` on round 1, `closing`, `unknown` without `repeatTests`, and all `build.challenge` fix rounds; `"raised"` on raised rounds and sticky granted rounds).
  - `model?: string | null` — installed host model ID that ran the round, read via `configuredModel` as the host names it.
  - `effort?: string | null` — installed host effort/variant string (`effort`, `model_reasoning_effort`, or `variant`) as the host names it (`null` when host omits effort, e.g. Ollama).
- **Backward compatibility:** Strictly additive optional fields on existing `step-done` rows; historical `status.jsonl` files without these fields fold and resume identically without migration.
- **New table in `.bkit/core/.bkit/prompts.md` (`### Raised subagent pins`):** Columns `Base agent | Raised agent | Model pins from | Effort from` placed inside `bkit:start`/`bkit:end` right after `§ Models`. Parsed strictly by `parseRaisedSubagents`; missing section, empty table, or unknown source agent throws loudly.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | Existing candidate | Search performed | Decision | File | Reason / contract notes |
| --- | --- | --- | --- | --- | --- |
| Raised-pin parsing and host model/effort resolution | `parseModelLookup`, `buildOpencodeModelLookup`, `buildAntigravityModelLookup`, `parseEffortMap`, `applyModelOverrides`, `unknownModelOverrides`, `configuredModel` | Read `docs/capabilities.md` and `.bkit/core/engine/render/models.ts`; `git grep -l parseModelLookup` | `EXTEND` | `.bkit/core/engine/render/models.ts` | Add `parseRaisedSubagents`, `parseAnthropicModelLookup`, and `extendLookupsWithRaised`; reuse `configuredModel` as-is for all 5 hosts |
| Multi-agent `**Subagent:**` line invocation rewrite | `rewriteInvocations`, `applyT2`, `applyOpencodeToolRewrites`, `applyAntigravityToolRewrites` | Read `.bkit/core/engine/render/hosts.ts` lines 350–440 and 570–660 | `EXTEND` | `.bkit/core/engine/render/hosts.ts` | Rewrite every backticked `@bkit-*` token on a `**Subagent:**` line instead of only the first match |
| Per-host twin agent file rendering and orphan tracking | `runClaudeModule`, `runCodexModule`, `runCursorModule`, `runOpencodeModule`, `runAntigravityModule`, `listRenderedOutputs`, `runInstall`, `runUpgradeCommand` | Read `.bkit/core/engine/install/modules/{index,claude,codex,cursor,opencode,antigravity}.ts` and `commands/install/{install,upgrade}.ts` | `EXTEND` | `.bkit/core/engine/install/modules/index.ts` (and 5 host modules + `install.ts` / `upgrade.ts`) | Synthesize raised twin files from base prompt + raised lookups at render time; include twins in `sourceSet` and `listRenderedOutputs` |
| Fix-loop metadata and tier resolution (`trend`, `repeatTests`, sticky raise) | `LOOPS`, `loopGateStep`, `fixTestStep`, `gatedCheckStep`, `loopProgress`, `loopTrend`, `countersCommand.verbs.progress`, `repeatTests` | Read `.bkit/core/engine/commands/workflow/{loops,counters,status}.ts` and `ledgers/status.ts` | `EXTEND` | `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/counters.ts` | Add `fixAgent`/`tierStep` metadata to `LOOPS`; add `--loop` and `--gate` plus `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent` output to `counters progress` |
| Recording `trend`, `tier`, `model`, `effort` on `step-done` rows | `stepsCommand.verbs.finish`, `writeStepRow`, `hostChat`, `configuredModel`, `roundTrend` | Read `.bkit/core/engine/commands/workflow/{steps,run-facts,challenge}.ts` and `render/models.ts` | `EXTEND` | `.bkit/core/engine/commands/workflow/steps.ts` | Add validated `--tier` and `--trend` flags; auto-read `model`/`effort` via `hostChat` + `configuredModel`; support `build.challenge` resume trend fallback via `roundTrend` |
| `build.tests` stuck/worse pause recommendation | `decisionsCommand.verbs.counts`, `loopQuestionLines` | Read `.bkit/core/engine/commands/workflow/decisions.ts` lines 190–225 and 735–845 | `EXTEND` | `.bkit/core/engine/commands/workflow/decisions.ts` | Recommend `Try again` at raised tier for `build.tests` `stuck`/`worse` when `ask` is true, limit is not used, and `baseCheck.verdict !== "all"` |

## Architecture & Component Changes

Zero `[NEW]` source files and zero `[DELETE]` files — all changes extend existing engine modules, shipped workflows, and documentation:

- **`[MODIFY]` `.bkit/core/.bkit/prompts.md`:** Add `### Raised subagent pins` table right after `§ Models` (`bkit-build-plan-gaps-remediate` → `bkit-build-plan-gaps-remediate-raised` taking model + effort from `bkit-plan-scope-check`; `bkit-debug-failure-diagnose` → `bkit-debug-failure-diagnose-raised` taking model from `bkit-debug-failure-diagnose` and effort from `bkit-debug-failure-soak` per Q2) plus a rendered per-host summary table and `Model Overrides` guidance.
- **`[MODIFY]` `.bkit/core/engine/render/models.ts`:** Add `RaisedSubagentSpec`, `parseRaisedSubagents(promptsMdPath)` (strict parse, throws on missing section/table/unknown agent — zero hardcoded defaults), `parseAnthropicModelLookup(promptsMdPath)`, `parseAgentEffortLookup(promptsMdPath)`, and `extendLookupsWithRaised(...)` (resolving raised pins per provider, honoring consumer overrides on source agents and direct overrides on raised agent names).
- **`[MODIFY]` `.bkit/core/engine/render/hosts.ts`:** Update `rewriteInvocations` and `applyAntigravityToolRewrites` so every backticked `` `@(bkit-[a-z0-9-]+)` `` on a `**Subagent:**` line is rewritten (Cursor `/name`, OpenCode `/name`, Antigravity `.agents/plugins/bkit/agents/<name>.md`), preserving existing behavior on single-agent lines and gate checklists. Add a small frontmatter helper `rewritePromptFrontmatter(content, { name, model, effort })` used by host install modules when synthesizing raised twin files.
- **`[MODIFY]` `.bkit/core/engine/install/modules/{index,claude,codex,cursor,opencode,antigravity}.ts` and `.bkit/core/engine/commands/install/{install,upgrade}.ts`:** Populate `raisedSubagents`, `anthropicModelLookup`, and `raisedEffortLookup` on `ModuleContext`; include raised agent names in `unknownModelOverrides` known set; synthesize twin files (`bkit-build-plan-gaps-remediate-raised`, `bkit-debug-failure-diagnose-raised`) on all five hosts; register twins in each module's `sourceSet` (orphan guard) and `listRenderedOutputs` (`bkit upgrade` / `bkit check` parity).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/loops.ts`:** Add `tierStep` and `fixAgent` fields to `FixLoop` (`verify` → `build-plan-gaps-remediate` / `bkit-build-plan-gaps-remediate`; `holistic` → `build-plan-gaps-remediate-holistic` / `bkit-build-plan-gaps-remediate`; `tests` → `build-failure-diagnose` / `bkit-debug-failure-diagnose`; `fix` → `debug-failure-diagnose` / `bkit-debug-failure-diagnose`; `soak` → `undefined`, never raised) and helper `findLoopByCheckFix(workflow, check, fix)`.
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/counters.ts`:** Extend `countersCommand.verbs.progress` with optional `--loop=<verify|holistic|tests|fix>` and `--gate=<step>`. Pass `gate` to `loopProgress` when applicable. Compute `rowTrend` (`closing|stuck|worse|unknown|null`), `repeatTests` (via `ledgers/status.ts` `repeatTests` + `fixTestStep`/`gatedCheckStep`), `alreadyRaised` (checking prior active-run `step-done` rows for `tierStep` with `tier === "raised"`, scoped by `group` for `verify` and after last clean verify for `holistic`), `tier` (`"normal"` on round 1; else `"raised"` if `alreadyRaised || rowTrend === "stuck" || rowTrend === "worse" || repeatTests.length > 0`, else `"normal"`), and `agent` (resolved from `parseRaisedSubagents` in `prompts.md` — fails loudly if missing).
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/steps.ts`:** Add optional `--tier=<normal|raised>` and `--trend=<closing|stuck|worse|unknown>` flags to `stepsCommand.verbs.finish`. Validate both enums strictly (reject `first-round` or unknown values with exit 2). Refuse `--tier=raised` on `build-plan-tests` / `build-plan-tasks` (`build.challenge` is never raised). Resolve actual agent from `--agent` + `--tier` via `parseRaisedSubagents` (fails loudly if raised spec missing). Read `model` and `effort` via `hostChat` + `configuredModel(top, platform, actualAgent)` (fails loudly if host is known and installed agent file is missing). For challenge fix-group `build-plan-tests` / `build-plan-tasks`, record `tier: "normal"`, `model`, `effort`, and `trend` (from `--trend`, or recomputed via `roundTrend` on resume when active run has `>= 2` `build-challenge` rows). Persist `{ trend?, tier, model, effort }` on the existing `step-done` row.
- **`[MODIFY]` `.bkit/core/engine/commands/workflow/decisions.ts`:** Update `decisionsCommand.verbs.counts` for `loop.point === "tests"` when `!limitUsed && (p.trend === "stuck" || p.trend === "worse") && baseCheck?.verdict !== "all"` so Q1 recommends `Try again` at the raised tier (`A) Try again — one more fix round runs at the raised tier`, `Recommended: A) Try again — step 2: ...`).
- **`[MODIFY]` `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-debug.md`:**
  - `bkit-build.md` Step 9 (`build.verify`) & Step 10 (`build.holistic`) & Step 13 (`build.tests`): call `counters progress --loop=...` (keeping `status route --step=...` for `REPEAT_TESTS` parity with `workflow-shape.test.ts`), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch base vs `-raised` twin agent on `**Subagent:**` (and exit-11 re-asks), and pass `--tier={FIX_TIER}` + `--trend={FIX_TREND}` (when non-empty) to `steps finish`.
  - `bkit-build.md` Step 12 (`build.tests`): hold `ask` as `TESTS_ASK` from `counters route --point=build.tests`; pause on `stuck`/`worse` only when `TESTS_ASK` = true; when `TESTS_ASK` = false, continue directly to Step 13 (which raises diagnosis).
  - `bkit-build.md` Step 7 (`build.challenge` fix groups): pass `--tier=normal` and `--trend={CHALLENGE_TREND}` (when `CHALLENGE_TREND` is `closing|stuck|worse|unknown` on challenge fix groups) on `build-plan-tests` and `build-plan-tasks` `steps finish`.
  - `bkit-debug.md` Step 6 (`debug.fix`): call `counters progress --loop=fix`, hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch `@bkit-debug-failure-diagnose` vs `@bkit-debug-failure-diagnose-raised`, and pass `--tier={FIX_TIER}` + `--trend={FIX_TREND}` (when non-empty) to `steps finish`. Keep Loop Question, Step 7 (`remediate`), and Step 8 (`soak`) unraised.

**Ledger rows:** `1192-render-time-raised-twin-agents`, `1192-extend-counters-progress-and-steps-finish`, `1192-out-of-scope-non-raised-loops`, `1192-out-of-scope-cheap-agent-voting`, `1192-out-of-scope-swarm-strategy-search`, `1192-out-of-scope-manager-unstick`, `1192-out-of-scope-cheaper-closing-recheck`

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact / case | Replacement | Disposition | Notes |
| --- | --- | --- | --- |
| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (`build takes a further test round without asking unless the trend is stuck or worse`, lines 3010–3018) | Updated assertion verifying Step 12 pauses on `stuck`/`worse` only when `TESTS_ASK` = true and continues to Step 13 (raised) when `TESTS_ASK` = false | `UPDATE` (in-file case, Task 5) | Required by owner 2026-12-08 decision on `build.tests` pause behaviour; no whole test file is obsolete |

No whole source or test files are superseded or deleted.

## Documentation Updates

<!-- prettier-ignore -->
| Document | Update required | Task |
| --- | --- | --- |
| `.bkit/core/.bkit/prompts.md` | Add `### Raised subagent pins` table right after `§ Models`, per-host normal-vs-raised summary table, and `Model Overrides` guidance for raised twins | 1 |
| `.bkit/core/.bkit/workflows.md` | Document fix-loop trend/tier dispatch, `build.tests` `ask: false` raise-and-continue vs `ask: true` pause, sticky raised grants, and `build.challenge` trend-only recording | 7 |
| `.bkit/core/.bkit/providers.md` | Document render-time raised twin agent files across all five hosts and multi-agent `**Subagent:**` line transforms | 7 |
| `.bkit/core/.bkit/cli.md` | Regenerate via `pnpm cli:sync` to document `counters progress --loop/--gate` and `steps finish --tier/--trend` | 8 |
| `docs/data-schema.md` | Document additive `trend`, `tier`, `model`, and `effort` fields on fix-step `step-done` rows per `#1193` | 7 |
| `docs/observability.md` | Document fix-loop `trend`/`tier`/`model`/`effort` status-row telemetry and loud-fail diagnostics on missing raised settings | 7 |
| `docs/testing.md` | Document raised-subagent parity and fix-loop workflow-shape audit tests | 7 |
| `docs/capabilities.md` | Refresh capability descriptions for `render/models.ts`, `counters.ts`, `steps.ts`, and `decisions.ts` | 7 |

## Rollback Strategy

1. **Revert the feature commit(s):** `git revert <merge-sha>` restores normal-tier dispatch in `bkit-build.md` and `bkit-debug.md`, removes `### Raised subagent pins` from `.bkit/core/.bkit/prompts.md`, and reverts the engine and doc changes.
2. **Rebuild and re-render installed host mirrors:** Run `pnpm build && pnpm bkit upgrade --auto-apply`. Each host module's `removeOrphans` pass automatically deletes the rendered `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` files from `.claude/agents/`, `.codex/agents/`, `.cursor/agents/`, `.opencode/agents/`, and `.agents/plugins/bkit/agents/`.
3. **Data compatibility:** No rollback migration is required for existing `status.jsonl` logs — historical `step-done` rows containing `trend`, `tier`, `model`, and `effort` remain valid JSON and are ignored cleanly by pre-change readers.
4. **Text ceiling:** If Q3 Option A raised `scripts/gate/bkit-text-ceiling.json`, reverting the commit restores the `56873` workflow ceiling automatically.

## Agent Execution Runbook

**Integration shape (advisory):** All 8 tasks across 2 task groups can land in one PR, executed sequentially from Group 1 (engine + host twin rendering) to Group 2 (workflow wiring + docs + regenerated mirrors).

<!-- bkit:group 1 start -->

### TASK GROUP 1: Raised Subagent Settings, Host Twin Rendering, and Engine Loop-Tier Contract

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `### Raised subagent pins` to `.bkit/core/.bkit/prompts.md` and strict raised-pin parsing in `render/models.ts`
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Docs before editing `.bkit/core/.bkit/prompts.md`.
    - `.bkit/core/.bkit/prompts.md`: `§ Models`, `§ Effort tiers`, and `§ Model Overrides`.
    - `parseModelLookup` in `.bkit/core/engine/render/models.ts`: existing model/effort table parsers (`buildOpencodeModelLookup`, `buildAntigravityModelLookup`, `parseEffortMap`, `applyModelOverrides`, `unknownModelOverrides`, `configuredModel`).
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: existing `§ Models` parity checks.
  - **UPDATE:**
    - `.bkit/core/.bkit/prompts.md`: add `### Raised subagent pins` table right after `§ Models` (`bkit-build-plan-gaps-remediate` → `bkit-build-plan-gaps-remediate-raised` with `Model pins from` = `bkit-plan-scope-check` and `Effort from` = `bkit-plan-scope-check`; `bkit-debug-failure-diagnose` → `bkit-debug-failure-diagnose-raised` with `Model pins from` = `bkit-debug-failure-diagnose` and `Effort from` = `bkit-debug-failure-soak` per Q2), per-host normal-vs-raised summary table, and `Model Overrides` guidance. Follow `.bkit/core/.bkit/authoring.md` (plain complete sentences, zero filler, zero `;` instruction chaining, zero conditions or routes inside `()`), route any sentence shared by 2+ shipped docs through `.bkit/instructions.md` § Clauses, and confirm `pnpm bkit:text:ceiling check` stays within ceiling without ever running `update`.
    - `.bkit/core/engine/render/models.ts`: add `RaisedSubagentSpec`, `parseRaisedSubagents`, `parseAnthropicModelLookup`, `parseAgentEffortLookup`, and `extendLookupsWithRaised` to parse `### Raised subagent pins` strictly (throw on missing section, empty/malformed table, duplicate keys, or unknown `§ Models` / effort rows — zero hardcoded defaults), resolve raised pins per provider/host, and support consumer `## Model Overrides` targeting either the source agent or the raised twin name.
    - `.bkit/core/engine/render/models.test.ts`: add unit tests for raised-pin resolution and loud failure on missing config.
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: add parity test asserting every row of `### Raised subagent pins` resolves against `§ Models` and `§ Effort tiers`.
  - **DEPENDS ON:** none
  - **DONE WHEN:** `parseRaisedSubagents` resolves both raised twins from `.bkit/core/.bkit/prompts.md`, throws loudly when any raised setting or referenced agent is missing, and all three planned tests in `models.test.ts` and `models-table-parity.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents resolves gaps-remediate and diagnose raised pins from prompts.md` fails on missing or unresolved raised subagent specs from `prompts.md`
    - `.bkit/core/engine/render/models.test.ts` `parseRaisedSubagents fails loudly when raised section or source agent pin is missing` fails on missing raised settings silently falling back instead of throwing
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `raised subagent pins table references existing models and effort rows` fails on raised subagent pins table missing or referencing unknown agents

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Synthesize raised twin agent files across all five hosts and rewrite multi-agent `**Subagent:**` lines
  - **READ:**
    - `applyT2` in `.bkit/core/engine/render/hosts.ts`: host command and agent transforms (`rewriteInvocations`, `applyT3`, `applyCodexAgent`, `applyOpencodeToolRewrites`, `applyOpencodeAgent`, `applyAntigravityToolRewrites`, `applyAntigravityPrompt`).
    - `listRenderedOutputs` in `.bkit/core/engine/install/modules/index.ts`: shared `ModuleContext` and managed-output listing.
    - `runClaudeModule` in `.bkit/core/engine/install/modules/claude.ts`: Claude agent rendering and orphan removal.
    - `runCodexModule` in `.bkit/core/engine/install/modules/codex.ts`: Codex TOML agent rendering and orphan removal.
    - `runCursorModule` in `.bkit/core/engine/install/modules/cursor.ts`: Cursor agent rendering and orphan removal.
    - `runOpencodeModule` in `.bkit/core/engine/install/modules/opencode.ts`: OpenCode agent rendering and orphan removal.
    - `runAntigravityModule` in `.bkit/core/engine/install/modules/antigravity.ts`: Antigravity agent rendering and orphan removal.
    - `runInstall` in `.bkit/core/engine/commands/install/install.ts`: model lookup construction and `unknownModelOverrides` check.
    - `runUpgradeCommand` in `.bkit/core/engine/commands/install/upgrade.ts`: upgrade-time model lookup construction.
  - **UPDATE:**
    - `.bkit/core/engine/render/hosts.ts`: update `rewriteInvocations` and `applyAntigravityToolRewrites` to rewrite every backticked `` `@(bkit-[a-z0-9-]+)` `` on a `**Subagent:**` line (not only the first match) across Cursor, OpenCode, and Antigravity; add `rewritePromptFrontmatter` to swap `name`, `model`, and `effort` while keeping body, `tools`, `permissionMode`, and `maxTurns` intact.
    - `.bkit/core/engine/install/modules/index.ts`: add `raisedSubagents`, `anthropicModelLookup`, and `raisedEffortLookup` to `ModuleContext`; include raised twin paths in `listRenderedOutputs`.
    - `.bkit/core/engine/install/modules/claude.ts`: render raised twin agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/codex.ts`: render raised twin TOML agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/cursor.ts`: render raised twin agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/opencode.ts`: render raised twin agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/install/modules/antigravity.ts`: render raised twin agent files from base prompts using raised lookups and add them to `sourceSet` for `removeOrphans`.
    - `.bkit/core/engine/commands/install/install.ts`: build raised lookups via `extendLookupsWithRaised` and include raised twin names in `unknownModelOverrides` known agents.
    - `.bkit/core/engine/commands/install/upgrade.ts`: build raised lookups via `extendLookupsWithRaised` on `renderCtx`.
    - `.bkit/core/engine/render/hosts.test.ts`: add unit test for multi-agent `**Subagent:**` line rewrites.
    - `.bkit/core/engine/install/modules/index.integration.test.ts`: add 5-host twin render, zero-drift `bkit check`, and raised `Model Overrides` integration tests.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Installing all five hosts renders `bkit-build-plan-gaps-remediate-raised` and `bkit-debug-failure-diagnose-raised` with raised pins and identical prompt bodies, `bkit check` reports zero drift, consumer `Model Overrides` on raised agents apply without unknown-agent warnings, multi-agent `**Subagent:**` lines rewrite cleanly on Cursor/OpenCode/Antigravity, and all three planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `rewrites both normal and raised agent tokens on a Subagent line across Cursor, OpenCode, and Antigravity` fails on second `@bkit-*-raised` token remaining unrewritten on `**Subagent:**` lines
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `install renders raised twin agent files with raised pins on all five hosts` fails on missing `bkit-build-plan-gaps-remediate-raised` or `bkit-debug-failure-diagnose-raised` files or unraised pins across `.claude`, `.codex`, `.cursor`, `.opencode`, and `.agents/plugins/bkit/agents`
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit check reports zero drift after install with raised twin agent files and preserves raised Model Overrides` fails on orphan removal or drift on raised twin agent files or consumer overrides targeting a raised agent

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add engine loop-tier resolution (`--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) in `loops.ts` and `counters.ts`
  - **READ:**
    - `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`: `FixLoop`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep`.
    - `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: `loopTrend` and `countersCommand`.
    - `repeatTests` in `.bkit/core/engine/ledgers/status.ts`: cross-attempt repeat failing-test detector.
    - `.bkit/core/engine/render/models.ts`: `parseRaisedSubagents` strict raised-agent config reader (added in Task 1).
  - **UPDATE:**
    - `.bkit/core/engine/commands/workflow/loops.ts`: add `tierStep` and `fixAgent` metadata on `FixLoop` / `LOOPS` for `verify`, `holistic`, `tests`, and `fix` (`soak` stays unraised with no `fixAgent`) and export `findLoopByCheckFix`.
    - `.bkit/core/engine/commands/workflow/counters.ts`: extend `countersCommand.verbs.progress` with optional `--loop=<verify|holistic|tests|fix>` and `--gate=<step>` while preserving `--check`/`--fix` compatibility; pass `gate` to `loopProgress`; add `loopTier` to compute `rowTrend` (`closing|stuck|worse|unknown|null` — `null` on round 1), `repeatTests`, `alreadyRaised` (checking active-run `step-done` rows for `tierStep` with `tier === "raised"`, scoped by `group` for `verify` and since last clean verify for `holistic`), `tier` (`normal` on round 1; else `raised` if `alreadyRaised || rowTrend === "stuck" || rowTrend === "worse" || repeatTests.length > 0`, else `normal`), and `agent` from `parseRaisedSubagents` (exit non-zero if raised entry missing).
    - `.bkit/core/engine/commands/workflow/counters.test.ts`: add unit tests for all four raised loops, `unknown` + `repeatTests`, and sticky granted rounds.
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts`: add CLI integration test for missing raised-config loud failure.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit counters progress` computes `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, and `agent` for `verify`, `holistic`, `tests`, and `fix`, keeps granted rounds raised once raised, fails loudly on missing `prompts.md` raised config, and all four planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress raises build.verify, build.holistic, build.tests, and debug.fix on stuck or worse and keeps normal on closing or first round` fails on `tier` not resolving `raised` for `stuck`/`worse` or `normal` for `closing`/first-round across all four raised loops
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress raises on repeatTests even when trend is unknown and keeps unknown normal without repeatTests` fails on `unknown` trend without repeat tests raising or with repeat tests staying normal
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress keeps owner-granted rounds raised once a loop has raised` fails on granted rounds after a prior `tier: "raised"` row reverting to `normal`
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `counters progress CLI fails loudly when prompts.md omits a raised subagent entry` fails on missing raised-tier configuration silently returning a fallback agent instead of exiting non-zero

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Record `trend`, `tier`, `model`, and `effort` on fix-step `step-done` rows in `steps.ts` and update `build.tests` pause recommendation in `decisions.ts`
  - **READ:**
    - `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: `finish`, `writeStepRow`, `--field` extras, and `hostChat` call site.
    - `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: `decisions counts` loop question composition (`loopQuestionLines`) for `build.tests`.
    - `roundTrend` in `.bkit/core/engine/commands/workflow/challenge.ts`: challenge trend computation over `build-challenge` rows.
    - `hostChat` in `.bkit/core/engine/commands/workflow/run-facts.ts`: active host detection.
    - `configuredModel` in `.bkit/core/engine/render/models.ts`: installed host pin reader (plus `parseRaisedSubagents` from Task 1).
  - **UPDATE:**
    - `.bkit/core/engine/commands/workflow/steps.ts`: add optional `--tier=<normal|raised>` and `--trend=<closing|stuck|worse|unknown>` flags to `stepsCommand.verbs.finish`; validate enums strictly (reject `first-round` or invalid values with exit 2); refuse `--tier=raised` on `build-plan-tests` / `build-plan-tasks`; resolve actual agent (`base` vs `raised` from `parseRaisedSubagents`, failing loudly if unconfigured) and read `{ model, effort }` via `hostChat` + `configuredModel` (failing loudly if host is known and installed agent file is missing); on challenge fix-group `build-plan-tests` / `build-plan-tasks` when `--trend` is omitted after resume, recompute `trend` via `roundTrend` when active run has `>= 2` `build-challenge` rows; write `{ trend?, tier, model, effort }` onto the `step-done` row.
    - `.bkit/core/engine/commands/workflow/decisions.ts`: update `decisionsCommand.verbs.counts` and `loopQuestionLines` so for `loop.point === "tests"` when `!limitUsed && (p.trend === "stuck" || p.trend === "worse") && baseCheck?.verdict !== "all"`, Q1 recommends `Try again` with effect `one more fix round runs at the raised tier` and `step 2` rationale.
    - `.bkit/core/engine/commands/workflow/steps.test.ts`: add unit tests for `step-done` field recording, challenge normal-only enforcement, and invalid/missing config refusal.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: add unit test for `build.tests` stuck/worse `Try again` at raised tier recommendation.
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `bkit steps finish` persists `trend`, `tier`, `model`, and `effort` on fix-step `step-done` rows (and `trend` + `tier: "normal"` on `build.challenge` fix rows), rejects invalid values or missing raised pins loudly, `decisions counts --loop=tests` recommends `Try again` at the raised tier when `ask` is true and limit is not used, and all four planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records trend, tier, model, and effort on raised and normal fix-step rows` fails on `step-done` row missing `trend`, `tier`, `model`, or `effort` read from the installed host agent file
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records build.challenge trend with tier normal and refuses raised tier on challenge fix steps` fails on `build-plan-tests` or `build-plan-tasks` challenge fix steps missing `trend`/`tier: "normal"` or accepting `--tier=raised`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured` fails on invalid `trend` (such as `first-round`) or missing raised host pin succeeding silently
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts recommends Try again at the raised tier for build.tests stuck or worse when ask is true and limit not used` fails on `build.tests` stuck/worse pause recommending `Stop` instead of `Try again` at the raised tier

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflow Wiring, Documentation, and Rendered Host Mirrors

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Wire `build.verify`, `build.holistic`, `build.tests`, and `build.challenge` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-build.md`
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Workflows before editing `.bkit/core/workflows/bkit-build.md`.
    - `.bkit/instructions.md`: § Clauses to route any wording shared by 2+ workflows through canonical clauses.
    - `.bkit/core/workflows/bkit-build.md`: Steps 7, 8, 9, 10, 11, 12, and 13.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: lines 1855–1895, 3009–3020, and 4403–4425.
  - **UPDATE:**
    - `.bkit/core/workflows/bkit-build.md`: wire `counters progress --loop=verify --group={GROUP}` (Step 9), `--loop=holistic` (Step 10), and `--loop=tests` (Step 13) alongside existing `status route` (`REPEAT_TESTS`), holding `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatching base vs `-raised` twin agents (including exit-11 re-asks), and passing `--tier={FIX_TIER}` plus `--trend={FIX_TREND}` (when non-empty) to `steps finish`; in Step 12 hold `ask` as `TESTS_ASK` from `counters route --point=build.tests` so `stuck`/`worse` pauses only when `TESTS_ASK` = true and otherwise continues to Step 13; in Step 7 pass `--tier=normal` and `--trend={CHALLENGE_TREND}` (when `CHALLENGE_TREND` is `closing|stuck|worse|unknown` on a challenge fix group) to `build-plan-tests` and `build-plan-tasks` `steps finish`, keeping Step 14 (`bkit-debug-failure-remediate`) and challenge fix groups unraised. Follow `.bkit/core/.bkit/authoring.md` (plain complete sentences, zero filler, zero `;` instruction chaining, zero conditions/routes inside `()`), route any sentence shared with `bkit-debug.md` through `.bkit/instructions.md` § Clauses, and check `pnpm bkit:text:ceiling check` without running `update` (only raise `scripts/gate/bkit-text-ceiling.json` if the owner confirmed Q3 Option A).
    - `.bkit/instructions.md`: add any canonical shared clause used across `bkit-build.md` and `bkit-debug.md` for fix-loop tier/trend dispatch.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update the existing Step 12 test (`build takes a further test round without asking unless the trend is stuck or worse`) for `TESTS_ASK` and add the four new build fix-loop tests (`build.verify`, `build.holistic`, `build.tests` Step 13, `build.challenge`).
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** All four build fix loops wire `counters progress` / `challenge merge`, conditional raised dispatch (`build.verify`, `build.holistic`, `build.tests`), normal-only `build.challenge` trend recording, and `build.tests` `ask`-gated pause; `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`, and all five planned `workflow-shape.test.ts` tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.verify Step 9 calls counters progress, dispatches raised gaps-remediate on stuck, and records trend and tier` fails on Step 9 missing `counters progress --loop=verify`, conditional `@bkit-build-plan-gaps-remediate-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.holistic Step 10 calls counters progress, dispatches raised gaps-remediate on stuck, and records trend and tier` fails on Step 10 missing `counters progress --loop=holistic`, conditional `@bkit-build-plan-gaps-remediate-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build takes a further test round without asking unless the trend is stuck or worse` fails on Step 12 still pausing when `TESTS_ASK` = false instead of raising and continuing to Step 13
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier` fails on Step 13 missing `counters progress --loop=tests`, conditional `@bkit-debug-failure-diagnose-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent` fails on Step 7 missing challenge trend propagation with `--tier=normal` or dispatching a `-raised` agent for challenge fixes

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Wire `debug.fix` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-debug.md` and sync shared clauses
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Workflows before editing `.bkit/core/workflows/bkit-debug.md`.
    - `.bkit/instructions.md`: § Clauses for shared fix-loop wording with `bkit-build.md`.
    - `.bkit/core/workflows/bkit-debug.md`: § Loop Question, Step 3, Step 6, Step 7, and Step 8.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: debug Loop Question and fix-loop route assertions.
  - **UPDATE:**
    - `.bkit/core/workflows/bkit-debug.md`: in Step 6 (`debug-failure-diagnose`), call `counters progress --loop=fix` alongside existing `status route` (`REPEAT_TESTS`), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch `@bkit-debug-failure-diagnose` when `FIX_TIER` = `normal` or `@bkit-debug-failure-diagnose-raised` when `FIX_TIER` = `raised`, and pass `--tier={FIX_TIER}` plus `--trend={FIX_TREND}` (when non-empty) to `steps finish`. Keep Loop Question free of `counters progress` and keep Step 7 (`bkit-debug-failure-remediate`) and Step 8 (`bkit-debug-failure-soak`) unraised. Follow `.bkit/core/.bkit/authoring.md` (plain complete sentences, zero filler, zero `;` instruction chaining, zero conditions/routes inside `()`), reuse `.bkit/instructions.md` § Clauses for wording shared with `bkit-build.md`, and check `pnpm bkit:text:ceiling check` without running `update`.
    - `.bkit/instructions.md`: keep shared fix-loop clauses in sync with `bkit-build.md` and `bkit-debug.md`.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the two debug fix-loop workflow-shape tests.
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** `bkit-debug.md` Step 6 evaluates `counters progress --loop=fix`, dispatches normal vs raised `diagnose`, records `trend` and `tier`, keeps Loop Question, Step 7, and Step 8 unchanged, and both planned `workflow-shape.test.ts` tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug.fix Step 6 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier` fails on Step 6 missing `counters progress --loop=fix`, conditional `@bkit-debug-failure-diagnose-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug.fix keeps Loop Question free of counters progress and never raises debug.soak or debug-failure-remediate` fails on Loop Question calling `counters progress` or Step 7/Step 8 dispatching a raised agent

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
    - `.bkit/core/.bkit/workflows.md`: document fix-loop trend/tier dispatch across the five loops, `build.tests` `ask: false` vs `ask: true` pause behaviour, sticky raised grants, and `build.challenge` trend-only recording (follow `.bkit/core/.bkit/authoring.md`, leave internal issue/ledger identifiers out, route shared sentences via `.bkit/instructions.md` § Clauses, and confirm `pnpm bkit:text:ceiling check` without running `update`).
    - `.bkit/core/.bkit/providers.md`: document render-time raised twin agent files across all five hosts and multi-agent `**Subagent:**` line transforms (follow `.bkit/core/.bkit/authoring.md`, leave internal issue/ledger identifiers out).
    - `docs/data-schema.md`: document additive `trend`, `tier`, `model`, and `effort` fields on fix-step `step-done` rows per `#1193`.
    - `docs/observability.md`: document fix-loop `trend`/`tier`/`model`/`effort` status-row telemetry and loud-fail diagnostics on missing raised settings.
    - `docs/testing.md`: document raised-subagent parity and fix-loop workflow-shape audit tests.
    - `docs/capabilities.md`: update capability entries for `render/models.ts`, `counters.ts`, `steps.ts`, and `decisions.ts`.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6
  - **DONE WHEN:** All six docs follow `.bkit/core/.bkit/authoring.md` and reflect the implemented raised-tier behaviour and `step-done` schema, and `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`, and shipped-doc reference/wording audits pass.
  - **TEST FIRST:** n/a — documentation update only; verified by prose, link, and instructions audits

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Regenerate CLI docs, instructions sync, workflow snapshots, dist build, dogfood host mirrors, and worktree graph
  - **READ:**
    - `package.json`: verify `cli:sync`, `instructions:sync`, `build`, `bkit:check`, `bkit:text:ceiling`, and test scripts.
    - `scripts/gate/bkit-text-ceiling.json`: verify current `prompts` (`85283`) and `workflows` (`56873`) ceilings (never modify unless owner approved Q3 Option A).
  - **UPDATE:**
    - `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync`.
    - `.bkit/instructions.md`: sync via `pnpm instructions:sync`.
    - `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: update rendered workflow snapshot for `bkit-build.md`.
    - `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update rendered workflow snapshot for `bkit-debug.md`.
    - `.bkit/prompts.md`: rebuild bundle via `pnpm build`, re-render all installed dogfood host mirrors (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`, `.agents/skills/`, `.bkit/*.md`) via `pnpm bkit upgrade --auto-apply`, and refresh the worktree graph via `bash scripts/graphify/bkit-graphify.sh`.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `pnpm bkit:check`, `pnpm bkit:text:ceiling check`, `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm bkit:lint:prose`, `pnpm test`, and `pnpm test:integration` all exit 0 with both raised twin agent files present across all five installed dogfood host directories.
  - **TEST FIRST:** n/a — generated artifacts, rendered host mirrors, and snapshot refreshes only; verified by `pnpm bkit:check`, `pnpm bkit:text:ceiling check`, and full test suite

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
- [ ] `pnpm bkit:text:ceiling check` — `prompts` stays at `85283` and `workflows` stays within the owner-confirmed ceiling.
- [ ] `pnpm bkit:check` — zero drift across all five installed host directories (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`).
- [ ] `pnpm test` — full unit and audit suite passes (including `models.test.ts`, `hosts.test.ts`, `counters.test.ts`, `steps.test.ts`, `decisions.test.ts`, `models-table-parity.test.ts`, `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`, and `workflow-shape.test.ts`).
- [ ] `pnpm test:integration` — integration suite passes (including `index.integration.test.ts` and `progress.integration.test.ts`).

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] Inspect rendered raised twin agent files across installed hosts (`.claude/agents/bkit-build-plan-gaps-remediate-raised.md`, `.claude/agents/bkit-debug-failure-diagnose-raised.md`, `.codex/agents/*-raised.toml`, `.cursor/agents/*-raised.md`, `.opencode/agents/*-raised.md`, `.agents/plugins/bkit/agents/*-raised.md`) to confirm each host carries its expected model and effort pin from `.bkit/core/.bkit/prompts.md`.
- [ ] After real `/bkit-build` and `/bkit-debug` runs exercise raised fix-loop rounds, compare fix-loop pass rate and cost per run against pre-change baseline runs using the recorded `trend`, `tier`, `model`, and `effort` fields on `step-done` rows (issue `#1192` measurement criterion).
