# Brief: group 3 — Challenge round 1 findings (tests)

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

- Group 1: Raised Subagent Settings, Host Twin Rendering, and Engine Loop-Tier Contract — done
  - TASK 1: Add `### Raised subagent pins` to `.bkit/core/.bkit/prompts.md` and strict raised-pin parsing in `render/models.ts` — done
  - TASK 2: Synthesize raised twin agent files across all five hosts (install, upgrade, uninstall) and rewrite multi-agent `**Subagent:**` and exit-11 re-ask lines — done
  - TASK 3: Extend `status.jsonl` row types in `ledgers/status.ts` and add engine loop-tier resolution (`--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) in `loops.ts` and `counters.ts` — done
  - TASK 4: Persist `challenge-merge` trend without ESM cycles, record `trend`/`tier`/`model`/`effort` in `steps.ts`, update `build.tests`/`debug.fix` pause, resume, and fix-round allowance counting in `decisions.ts`, and sync `.bkit/core/.bkit/cli.md` — done
  - TASK 9: Fix self-contradictory `decisions check` exit-code assertion in Task 4's resume parity test — done
- Group 2: Workflow Wiring, Documentation, and Rendered Host Mirrors — done
  - TASK 5: Align `bkit loops next` (`loops.ts`) to `Q5: A` fix-round counting and `build.tests` `ask`-gated raise-and-continue, and wire `build.verify`, `build.holistic`, `build.tests`, and `build.challenge` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-build.md` — done
  - TASK 6: Wire `debug.fix` Loop Question raise-and-continue (`Q5: A`) and Step 6 trend/tier dispatch and recording into `.bkit/core/workflows/bkit-debug.md` and sync shared clauses — done
  - TASK 7: Update shipped and repository documentation (`workflows.md`, `providers.md`, `data-schema.md`, `observability.md`, `testing.md`, `capabilities.md`) — done
  - TASK 8: Sync final generated artifacts, workflow snapshots, dist build, dogfood host mirrors, worktree graph, and fresh scratch-consumer dogfood check — done
- Group 3: Challenge round 1 findings — this group
  - TASK 10: Missing raised agent file or malformed `prompts.md` raised section fails `steps finish` only after `bkit:generate`, irreversible tracker `--post`, and unrolled-back `compaction-advice` appends (and crashes with uncaught `Error` on malformed `prompts.md`) — open
  - TASK 11: `counters progress` raises fix round 1 and records a non-null `rowTrend` whenever two check rows precede the first fix (`debug.fix` `[repro]` path and `build.verify` `test-loosened` restore path) — open
  - TASK 12: `counters progress` leaks pre-clean `build.holistic` `repeatTests` across a clean holistic PASS and ignores explicit `--gate` in `loopTier` — open
  - TASK 13: `extendLookupsWithRaised` applies direct consumer `## Model Overrides` on raised twins after resolving effort, clamping, and same-model step-up, emitting stale or missing `effort`/`variant` pins — open
  - TASK 14: `bkit-debug.md` Loop Question leaves stale `LOOP_RECOMMENDED = Try again` uncleared before `decisions counts`, causing a `decisions counts` error under `LOOP_ASK = false` to continue looping (even past `debug.soak.maxAttempts`) instead of failing closed to Stop — open
- Group 4: Challenge round 1 findings — next
  - TASK 15: `decisions counts --loop=fix` asks `"Stop here instead of trying again?"` while recommending `B) Try again`, inverting an owner's `"yes"` reply — open
  - TASK 16: `challenge merge` dead `statusFile === undefined` guard crashes with `ENOENT` after writing deferrals and the plan when `--log` directory is absent, or creates a headless `status.jsonl` — open
  - TASK 17: `steps finish` dead `else if` branch lets `--tier`/`--trend` leak onto non-challenge (Initial and Takeover) groups and lets `--trend` leak onto Challenge round 1 — open
  - TASK 18: Uncontained `--plan` and `runPlanPath` paths on `build-plan-tasks` and `build-plan-tests` escape checkout containment in `steps finish` — open
  - TASK 19: Unvalidated `## Model Overrides` values from consumer `.bkit/prompts.md` allow frontmatter control-character injection and cross-section table bleed into rendered raised agent files — open
- Group 5: Challenge round 1 findings — later
  - TASK 20: Unvalidated `Raised agent` names in `parseRaisedSubagents` and raw replacement strings in `rewritePromptFrontmatter` allow path-traversal writes and YAML frontmatter injection via exported render helpers — open
  - TASK 21: Stale `LOOP_RECOMMENDED` in `/bkit-debug` Loop Question fails open past the `debug.soak` and exhausted-limit stop when `decisions counts` exits non-zero — open

### Skills to read

None.

## The work

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Missing raised agent file or malformed `prompts.md` raised section fails `steps finish` only after `bkit:generate`, irreversible tracker `--post`, and unrolled-back `compaction-advice` appends (and crashes with uncaught `Error` on malformed `prompts.md`)
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:2554` · **Round:** 1
  - **DONE WHEN:** `resolveRaisedAgent` in `.bkit/core/engine/commands/workflow/steps.ts` wraps `parseRaisedSubagents` errors as `CommandError(EXIT.NO, ...)` (matching `counters.ts:961`), and `rowTier` / `rowTrend` / `resolveRaisedAgent` / `configuredModel` validation executes before `bkit:generate`, `postForVerb` (`--post`), and `finalizeCompactionAdvice` (or rolls back any `compaction-advice` row on failure) so a missing installed host agent file or missing `prompts.md` raised entry fails closed with `EXIT.NO` (`[bkit-steps]`) and zero tracker posts or orphaned `compaction-advice` rows.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing` fails on `finalizeCompactionAdvice` appending an unrolled-back `compaction-advice` row and `--post` firing before `configuredModel` throws `EXIT.NO`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish converts missing prompts.md raised section into CommandError EXIT.NO instead of uncaught throw` fails on `parseRaisedSubagents` throwing an uncaught raw `Error` out of `runCommand` instead of exiting `1` with `[bkit-steps]` stderr
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** `counters progress` raises fix round 1 and records a non-null `rowTrend` whenever two check rows precede the first fix (`debug.fix` `[repro]` path and `build.verify` `test-loosened` restore path)
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1015` · **Round:** 1
  - **DONE WHEN:** `loopTier` in `.bkit/core/engine/commands/workflow/counters.ts` treats a loop with zero prior fix rounds in scope (`priorTierSteps.length === 0 && done(roundStep).length === 0`) as fix round 1, returning `rowTrend: null`, `tier: "normal"`, and the base `agent` even when multiple check rows already exist (such as `debug.fix` after `debug-failure-reproduce` or `build.verify` after `test-loosened` restore).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round` fails on `debug.fix` after `debug-failure-reproduce` (`0 → 1`) and `build.verify` after `test-loosened` restore (`2 → 2`) returning `tier: "raised"` and non-null `rowTrend` with zero prior fix rows
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** `counters progress` leaks pre-clean `build.holistic` `repeatTests` across a clean holistic PASS and ignores explicit `--gate` in `loopTier`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1018` · **Round:** 1
  - **DONE WHEN:** `loopTier` in `.bkit/core/engine/commands/workflow/counters.ts` scopes `repeatTests` rows to after the last clean check round when `sinceClean` is true (matching `loopProgress` and `alreadyRaised`) and uses the resolved `gateStep` (`gateStep ?? loop.check` and `gateStep !== undefined`) instead of ignoring the `gate` argument.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier` fails on a reopened `build.holistic` closing round raising because a test name matched a pre-clean holistic failure, and on `loopTier` ignoring an omitted or explicit `--gate`
<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** `extendLookupsWithRaised` applies direct consumer `## Model Overrides` on raised twins after resolving effort, clamping, and same-model step-up, emitting stale or missing `effort`/`variant` pins
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/models.ts:413` · **Round:** 1
  - **DONE WHEN:** `extendLookupsWithRaised` in `.bkit/core/engine/render/models.ts` resolves direct non-Claude `## Model Overrides` targeting raised twins before computing `raisedEffort`, host effort clamping, and same-model step-up (preserving explicit consumer Cursor model strings verbatim), so overriding normal `diagnose` to a lower-cap or variant-less model (`gemini-4-carbon`, `xiaomi/mimo-v2.6-pro`) or `verify` to an off-bar model (`deepseek/deepseek-v4.1-flash-1214`) while overriding the raised twin to a higher-cap or at-bar model (`gemini-4-neon`, `openai/gpt-6.2-sol`) emits the overridden raised model's true `effort`/`variant`.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/models.test.ts` `extendLookupsWithRaised resolves effort and clamping against direct raised Model Overrides` fails on Google `gemini-4-carbon` to `gemini-4-neon` raised override staying clamped at `high`, OpenRouter `deepseek` to `openai/gpt-6.2-sol` raised override staying at `max`, and `mimo-v2.6-pro` to `openai/gpt-6.2-sol` raised override stripping `effort` to `null`
<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** `bkit-debug.md` Loop Question leaves stale `LOOP_RECOMMENDED = Try again` uncleared before `decisions counts`, causing a `decisions counts` error under `LOOP_ASK = false` to continue looping (even past `debug.soak.maxAttempts`) instead of failing closed to Stop
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:162` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-debug.md` § Loop Question step 1 clears `LOOP_RECOMMENDED` alongside `LOOP_ROUTINE` before checking `decisions counts` exit status (and step 2's auto-continue arm guards against exhausted limits / soak), with `.bkit/instructions.md`, render snapshots, and installed mirrors synced so a non-zero `decisions counts` exit under `LOOP_ASK = false` always fails closed to `A) Stop`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop` fails on Loop Question step 1 clearing only `LOOP_ROUTINE` and leaving stale `LOOP_RECOMMENDED` across calls
<!-- bkit:task 14 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `parseRaisedSubagents` resolves `gaps-remediate` and `diagnose` raised pins from `prompts.md` and steps up effort by one tier (clamped to cap) whenever a provider's raised `(model, effort)` would otherwise equal its normal `(model, effort)` (e.g. Google `gemini-4-neon medium` → `high`) | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| `parseRaisedSubagents` fails loudly when raised section or source agent pin is missing | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| `extendLookupsWithRaised` compares normal and raised picks before the effort setting is dropped and skips the effort step-up on `ollama`, so its raised agent files carry no `variant:` field | Unit | `.bkit/core/engine/render/models.test.ts` | 1 |
| `counters progress selects normal on round one and raises on stuck or worse in all four eligible loops` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress raises on repeats during closing or unknown after round one` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress carries a prior raise only into matching owner-granted rounds after the limit` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `counters progress` sums `--gate=build-group-gate` failures with `--loop=verify` and preserves backwards-compatible `--check`/`--fix` calls including `--fix=build-failure-remediate` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| `steps finish` records `trend`, `tier`, `model`, and `effort` on raised and normal fix-step `step-done` rows | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` records `build.challenge` trend with `tier: "normal"` (including resume fallback via persisted `challenge-merge` row), excludes non-challenge groups, and refuses `--tier=raised` on challenge fix steps | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` returns the `-raised` twin in `reask.agent` on exit 5, 6, and 11 when `--tier=raised` and blocks `--field` overrides on `trend`, `tier`, `model`, and `effort` via `CORE_ROW_KEYS` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| `steps finish` rejects invalid `trend` (such as `first-round`) or `tier` values and fails loudly when raised host pin is missing under isolated host detection | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 4 |
| Shared Step 9 (`LOOP = verify` or `holistic`) calls `counters progress --loop={LOOP}`, dispatches raised `gaps-remediate` for `tier: "raised"` and the base agent for `tier: "normal"`, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.tests` Step 12 routes through `bkit loops next --loop=tests` to Step 13 (`fix`), Step 15 (`continue`), or Decision Pause (`pause`) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.tests` Step 13 calls `counters progress --loop=tests`, dispatches raised `diagnose` for `tier: "raised"` and the base agent for `tier: "normal"`, keeps `remediate` normal, and records `trend` and `tier` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `build.challenge` records `challenge merge` trend on challenge fix-group `step-done` rows with `tier: "normal"`, excludes non-challenge groups, and never dispatches a raised agent | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `debug.fix` Loop Question raises and continues on `stuck`/`worse` when `ask` is false (without calling `counters progress`), Step 6 calls `counters progress`, dispatches raised `diagnose` for `tier: "raised"` and the base agent for `tier: "normal"`, records `trend` and `tier`, and keeps `remediate` and `debug.soak` unraised | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 10 |
| steps finish converts missing prompts.md raised section into CommandError EXIT.NO instead of uncaught throw | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 10 |
| counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 11 |
| counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 12 |
| extendLookupsWithRaised resolves effort and clamping against direct raised Model Overrides | Unit | `.bkit/core/engine/render/models.test.ts` | 13 |
| debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 14 |
| steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 17 |
| steps finish build-plan-tasks and build-plan-tests refuse --plan paths traversing or symlinked outside cwd | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 18 |
| parseModelOverrides rejects control characters in model overrides and stops at the next heading | Unit | `.bkit/core/engine/render/models.test.ts` | 19 |
| parseRaisedSubagents rejects path-traversing, non-bkit, or base-colliding raised agent names | Unit | `.bkit/core/engine/render/models.test.ts` | 20 |
| debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
