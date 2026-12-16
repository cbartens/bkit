Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 7 deferral(s) from this run remain open

## Decisions Taken Without You

- `1192-render-time-raised-twin-agents`. Decided by step 5.
- `1192-extend-counters-progress-and-steps-finish`. Decided by step 5.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/plan-v1-draft.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/related-deferrals.md`, `docs/plans/202612/logs/1192-feature-fix-loops/related-failures.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-related-issues.md` |
| plan-review | CONCERNS | 19 | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/plan-review-1.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-review-2.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/plan-v2-reviewed.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1192-feature-fix-loops/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/plan-v1-draft.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/related-deferrals.md`, `docs/plans/202612/logs/1192-feature-fix-loops/related-failures.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/plan-review-1.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-review-2.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1192-feature-fix-loops/plan-v2-reviewed.md`, `docs/plans/202612/logs/1192-feature-fix-loops/plan-update-check.md` |

## Acceptance Scenario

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
- **WHEN** a fix loop reaches round 2+ (`build.holistic` under shipped defaults; `build.verify`, `build.tests`, and `debug.fix` when `maxAttempts >= 3`, on owner-granted rounds, or automatically under shipped defaults if Q5 Option A is approved at Gate 1) and evaluates `trend` as `stuck` or `worse`, OR `repeatTests` is non-empty **→ THEN** the engine resolves `tier: "raised"`, invokes the host's raised twin subagent, and records `trend`, `tier: "raised"`, `model`, and `effort` on the fix step's `step-done` row.
- **WHEN** round 2+ evaluates `trend` as `closing` (or `unknown` with empty `repeatTests`) and the loop has not previously raised **→ THEN** the engine keeps `tier: "normal"`, invokes the normal subagent, and records `trend`, `tier: "normal"`, `model`, and `effort`.
- **WHEN** the owner grants extra rounds after a loop limit is reached and an earlier round of that loop already ran at `tier: "raised"` **→ THEN** every subsequent granted round of that loop stays at `tier: "raised"`.
- **WHEN** `build.tests` sees `stuck` or `worse` before its limit is used up **→ THEN** with `ask: false` it continues directly to Step 13 at `tier: "raised"`, and with `ask: true` it pauses at Decision Pause with `Try again` (`one more fix round runs at the raised tier`) as the recommended option unless `baseCheck` proves all failures are red on `dev` (reachability at default `maxAttempts: 2` is settled by Q5 at Gate 1).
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
| Default round-2 reachability (`maxAttempts: 2`, `ask: false`) | Under current shipped gating, `build.holistic` counts fix rounds (`:next`) and reaches raised round 2 automatically; `build.verify` and `build.tests` count check attempts (`:current`) and `debug.fix` enters Loop Question (auto-stopping on `stuck`/`worse` with `ask: false`). Gate 1 Q5 settles whether to align check-counted loops and `debug.fix` Loop Question or keep existing limits unchanged. |
| `unknown` trend boundary | Missing failure counts, mismatched test scopes, or a gate running in only some rounds yields `trend: "unknown"`; `tier` stays `"normal"` unless `repeatTests` is non-empty or the loop already raised. |
| `repeatTests` overrides `closing` | If a round lowered total failures (`trend: "closing"`) but the same failing test recurred (`repeatTests` non-empty), `tier` resolves to `"raised"`. |
| Sticky raise across owner-granted rounds | Once any `step-done` row for the active loop (same group for `build.verify`; since last clean verify for `build.holistic`) records `tier: "raised"`, subsequent rounds granted via `allowance-granted` stay `"raised"` even if a later check looks `closing` or `unknown`. |
| Fresh holistic loop after clean PASS | Because `build.holistic` resets after a clean holistic verify (`sinceClean: true`), a later holistic round triggered by a new challenge fix group starts fresh at `normal` unless it stalls again. |
| Plan-only verify/holistic fixes (`1216-...-counters-ts-514`) | Because `SOURCE_PATHS` in `open-decision.ts` excludes `docs/plans/**`, a plan-only verify or holistic fix that lowers failures currently computes `codeChanged: false` and `trend: "stuck"`, triggering a raised round on the next attempt; changing `SOURCE_PATHS` stays deferred in `docs/deferrals.jsonl`. |
| `build.tests` with `baseCheck.verdict === "all"` | When all failing tests fail on `dev` too, `decisions counts --loop=tests` keeps `Stop` / `Decide` recommended because raising diagnosis cannot fix `dev`. |
| `build.tests` limit exhausted (`TEST_ROUNDS >= PAUSE_MAX`) | `build.tests` pauses at the limit; if the owner picks `Try again`, `decisions route` grants one more allowance and Step 13 runs at `raised` if the loop is stalled or already raised. |
| `build.challenge` never raises and scopes strictly to challenge fix groups | Passing `--tier=raised` to `bkit steps finish` for `build-plan-tests` or `build-plan-tasks` exits 2; challenge fix groups (`Challenge round R findings`) record `tier: "normal"` and `trend` (`closing\|stuck\|worse\|unknown`, read from the persisted `challenge-merge` row on resume if `--trend` is omitted); initial plan groups and takeover groups never receive `build.challenge` `tier` or `trend`. |
| Checkers and remediate never raised | `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-remediate`, and `bkit-debug-failure-soak` keep their normal pins on every round. |
| Raised exit 5, 6, or 11 re-ask | When `bkit steps finish --agent=<base> --tier=raised` exits 5, 6, or 11, `reask.agent` returns the resolved `-raised` twin name so the orchestrator re-asks the raised twin rather than downgrading to the normal agent. |
| Invalid status row field values or `--field` bypass | `bkit steps finish` rejects `--trend=first-round` or any value outside `closing\|stuck\|worse\|unknown`, rejects `--tier` outside `normal\|raised` (exit 2), and blocks `trend`/`tier`/`model`/`effort` in `--field` via `CORE_ROW_KEYS`. |
| Missing raised config fails loudly | If `### Raised subagent pins` is absent from `prompts.md`, names an unknown `Model pins from` / `Effort from` agent, or the installed host agent file for the resolved agent is missing when the host is known, the engine exits non-zero naming the missing setting. |
| Provider pin nuances (Google, `ollama`, `opencode-go`) | On OpenCode `ollama`, rendered twins omit `variant:` (`effort: null`, avoiding an OpenCode 2.0 hard error); on `opencode-go`, `gemini-4-argon` `xhigh` clamps to `high`; on Google, all 40 roles currently default to `gemini-4-neon`. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

### Open Questions

- **Q1 — How a workflow reaches the raised model and effort:** When a fix loop needs a stronger model or deeper thinking, should every coding host get two extra installed agent files generated automatically from the existing prompts, or should workflows pass a model and effort override directly on each subagent call? → Owner resolves at Gate 1.
  - A) Generate dedicated raised twin agent files for every host from one shared prompt file and one raised-pins table — works the same way across all five hosts (Claude, Codex, Cursor, OpenCode, and Antigravity) with no duplicated prompt text and no prompt word-count growth, adding two generated files per host.
  - B) Pass per-call model and effort overrides when invoking the existing subagent — avoids extra generated agent files, but per-call overrides are unconfirmed on Codex, Cursor, and OpenCode, which breaks host parity.
  - Recommended: A) Generate dedicated raised twin agent files for every host — step 5 (equal behaviour across all five hosts, single prompt source of truth, and zero prompt word-ceiling growth; matches the issue's recommendation).
  - Default if unanswered: the plan assumes A.

- **Q2 — Raised model and effort pins on metered gateways:** On the three metered gateways (OpenRouter, OpenCode Zen, and OpenCode Go), the current model table gives both the scope checker and the soak agent a cheaper fast model than the plan verifier and the failure diagnosis agent, while all subscription hosts already align cleanly. Copying both model and effort verbatim from the scope checker and soak agent would therefore leave raised gap remediation unchanged on those gateways and actually downgrade raised diagnosis to a weaker model. (On Google, all 40 roles currently default to `gemini-4-neon`, and `opencode-go` clamps `gemini-4-argon` `xhigh` back to `high`.) How should the two raised agents pick their model and effort pins? → Owner resolves at Gate 1.
  - A) Take raised gap remediation's model pins from the plan verifier (`bkit-build-plan-verify`) with medium effort from the scope checker (`bkit-plan-scope-check`), and keep raised diagnosis on its own model pins while raising only its thinking depth (`xhigh`) from the soak agent (`bkit-debug-failure-soak`) — matches every subscription host's raised pins verbatim, gives gap remediation a real model step-up on OpenRouter (`openai/gpt-6.1-sol`), OpenCode Zen (`gpt-6.1-sol`), and OpenCode Go (`gemini-4-argon`), and avoids downgrading raised diagnosis on those three gateways.
  - B) Copy both model and effort verbatim from the scope checker for raised gap remediation and from the soak agent for raised diagnosis — follows the literal single-agent reference phrasing, but leaves raised gap remediation unraised on OpenCode gateways and downgrades raised diagnosis to DeepSeek Flash on OpenRouter, OpenCode Zen, and OpenCode Go.
  - Recommended: A) Take gap-remediation models from the plan verifier with medium effort, and keep diagnosis models with raised effort — step 1 (correctness: avoids downgrading diagnosis and avoids a no-op gap-remediation raise on three gateways while keeping every subscription host pin identical).
  - Default if unanswered: the plan assumes A.

- **Q3 — Workflow word-count ceiling (`workflows` currently at exact limit):** The repository enforces an exact total word-count ceiling on workflow files, and the current workflow text sits at the exact limit (`56873` of `56873` words). The automated test suite fails if workflow text either grows above or shrinks below that stored number, and no agent is allowed to update the ceiling file because updating it requires the owner to run an interactive terminal command and type confirmation (`scripts/gate/bkit-text-ceiling.mjs` refuses non-TTY runs and `Host Permission Ask Lists` reserves ceiling updates to the owner; note that earlier decision `1012-v63-scope-requested-features-may-add-text` covered the v6.3 run only). How should build handle the workflow edits in `bkit-build.md` and `bkit-debug.md`? → Owner resolves at Gate 1.
  - A) Keep the workflow edits word-neutral by trimming an equal number of non-load-bearing filler words in the edited workflow files so total workflow words stay at `56873` and `scripts/gate/bkit-text-ceiling.json` stays untouched — lets `/bkit-build` finish unattended with `pnpm test` green in unstaged subagent steps (per `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`), at the cost of careful filler trimming and matching `## Local Instructions` edits in `.bkit/instructions.md`.
  - B) Allow the workflow edits to add words (~100–180 words) and pause `/bkit-build` before Group 2's test gate so the owner can run `pnpm bkit:text:ceiling update` manually in an interactive terminal and type `UPDATE` — avoids trimming filler in `bkit-build.md` and `bkit-debug.md`, at the cost of a guaranteed mid-build manual stop and a wider workflow word budget.
  - Recommended: A) Keep the workflow edits word-neutral so the ceiling stays unchanged — step 6 (`Runs finish unattended` and `Fewer tokens`: avoids a mid-build manual terminal stop while keeping prompt word count at `85283` via render-time twin synthesis).
  - Default if unanswered: the plan stops at Gate 1 until you answer (choosing B requires an explicit manual owner terminal step mid-build, so the owner must confirm which path to take).

- **Q4 — Rollout mode for the real-run measurement criterion:** The final success criterion asks for real runs to measure fix-loop pass rate and cost with and without raising before it becomes permanent. Should raising ship active as soon as automated tests pass and be judged against earlier baseline runs, or ship behind a new opt-in config flag that defaults to off? → Owner resolves at Gate 1.
  - A) Ship raising active on unhelpful rounds once automated tests pass, compare real-run pass rate and cost against prior baseline runs using the new `trend`, `tier`, `model`, and `effort` status fields, and revert or tune pins if the data does not pay off — avoids adding a temporary config key, freeze plumbing, and later removal work, and immediately collects raised-round telemetry.
  - B) Gate raising behind a new opt-in `package.json` config flag (default off) until trial runs prove pass-rate and cost gains — strictly defers making raising the default, but adds extra config schema, `workflow-started` freeze plumbing, docs, and later retirement work.
  - Recommended: A) Ship raising active once automated tests pass and evaluate against pre-change baseline runs — step 5 (fewest moving parts, full per-round observability, and clean rollback).
  - Default if unanswered: the plan assumes A.

- **Q5 — Reaching fix round 2 under the current default limits (`maxAttempts: 2`, `ask: false`):** Under today's shipped workflow defaults, only whole-build verification (`build.holistic`) counts fix rounds and automatically runs a second fix round when the first fix did not help. Per-group verification (`build.verify`) and test repair (`build.tests`) count check runs instead of fix rounds, so they hit the limit of 2 right after the second check and jump straight to Decision Pause before fix round 2 or the new `build.tests` stuck-trend rule can run. Meanwhile, debug fixing (`debug.fix`) enters its Loop Question before fix round 2 and automatically stops when the trend is `stuck` or `worse` and `ask` is `false`. Because `#1192` describes a `check, fix, check, fix, check` cycle where round 2 raises automatically while also saying round limits stay unchanged, how should build resolve this conflict? → Owner resolves at Gate 1.
  - A) Align per-group verification (`build.verify`, Step 8) and test repair (`build.tests`, Step 12) to count fix rounds (matching `build.holistic`), and align debug fixing's (`debug.fix`) Loop Question with `build.tests` so a `stuck` or `worse` round 2 raises and continues when `ask` is `false` (and recommends trying again at the raised tier when `ask` is `true` while rounds remain) — makes all four raised loops actually run their raised round 2 under shipped defaults (`maxAttempts: 2`, `ask: false`) and makes the `build.tests` stuck-trend rule reachable, at the cost of allowing a third check run and changing `debug.fix` auto-stop behaviour on round 2.
  - B) Keep current check-counted limits (`build.verify`, `build.tests`) and current `debug.fix` Loop Question auto-stop completely unchanged — preserves every existing limit and pause trigger verbatim, but means raising triggers automatically on round 2 only for `build.holistic` under shipped defaults, and triggers for `build.verify`, `build.tests`, and `debug.fix` only when a repo sets `maxAttempts >= 3` or the owner grants another round at a pause.
  - Recommended: A) Align check-counted loops to fix-round counting and align `debug.fix` Loop Question with `build.tests` — step 5 (`Quality code out` and `Runs finish unattended`: matches the issue's `check, fix, check, fix, check` flow so all four raised loops exercise raised round 2 and the `build.tests` `ask: false` branch is reachable under shipped defaults).
  - Default if unanswered: the plan stops at Gate 1 until you answer (Option A departs from "Limits unchanged" while Option B leaves three of four raised loops unable to auto-raise under shipped defaults; if you choose A, Tasks 4, 5, and 6 will be revised before build starts to update the route counters and `debugLoopQuestion`).

### Assumptions

- **Assumption:** Prerequisite `#907` (drop legacy `STANDARD`/`PIVOT`/`FINAL` strategy labels) is already merged on this branch (`repeatTests` is live in `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/workflows/bkit-build.md`, and `.bkit/core/workflows/bkit-debug.md`) → if `#907` were reverted, `status route` and `counters progress` would diverge from the prompt retry rules.
- **Assumption:** Host detection via `hostChat` (with an optional `--host` / test-isolated seam in `steps.ts`) identifies the active host at `steps finish` time (`steps.ts:2182`) and reads installed host pins via `configuredModel(top, platform, agent)` (`render/models.ts:435`) → if `hostChat` returns `"unknown"`, `model` and `effort` record `null`; when the host is known and its installed agent file is missing, `steps finish` fails loudly, and unit tests must isolate host env vars and `ps` ancestry so host-hosted `vitest` runs do not fail on temp fixtures.
- **Assumption:** `## Model Overrides` in `.bkit/core/.bkit/prompts.md:689` stays non-Claude (overriding `openai`, `google`, `cursor`, `openrouter`, `ollama`, `opencode-zen`, and `opencode-go`, including raised twins on those providers, while Claude base and raised twin pins come strictly from `prompts.md` `§ Models` + `### Raised subagent pins`) → if Claude overrides via `## Model Overrides` were expected, all 40 base Claude agents and `prompts.md:689` would need separate scope-approved changes.
- **Assumption:** Open deferral `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb` stays deferred — because `SOURCE_PATHS` in `open-decision.ts` excludes `docs/plans/**`, a plan-only `build.verify` or `build.holistic` fix that reduces failures currently computes `codeChanged: false` and `trend: "stuck"`, which triggers a raised round on the next attempt → if plan-only fixes should read `closing` instead of raising, resolve that deferral separately.
- **Assumption:** Single-source twin rendering satisfies all five hosts' agent loaders (`.claude/agents/*.md`, `.codex/agents/*.toml`, `.cursor/agents/*.md`, `.opencode/agents/*.md`, `.agents/plugins/bkit/agents/*.md`) → if any host CLI validates agent names against an external static catalog rather than its agents directory, twin invocation on that host would fail until registered.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1192
```

Or, to address the reasons first: `/bkit-plan #1192`
