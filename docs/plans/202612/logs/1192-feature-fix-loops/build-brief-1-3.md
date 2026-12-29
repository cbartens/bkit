# Brief: group 1 — Raised Subagent Settings, Host Twin Rendering, and Engine Loop-Tier Contract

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
  - TASK 1: Add `### Raised subagent pins` to `.bkit/core/.bkit/prompts.md` and strict raised-pin parsing in `render/models.ts` — done
  - TASK 2: Synthesize raised twin agent files across all five hosts (install, upgrade, uninstall) and rewrite multi-agent `**Subagent:**` and exit-11 re-ask lines — done
  - TASK 3: Extend `status.jsonl` row types in `ledgers/status.ts` and add engine loop-tier resolution (`--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) in `loops.ts` and `counters.ts` — done
  - TASK 4: Persist `challenge-merge` trend without ESM cycles, record `trend`/`tier`/`model`/`effort` in `steps.ts`, update `build.tests`/`debug.fix` pause, resume, and fix-round allowance counting in `decisions.ts`, and sync `.bkit/core/.bkit/cli.md` — open
  - TASK 9: Fix self-contradictory `decisions check` exit-code assertion in Task 4's resume parity test — open
- Group 2: Workflow Wiring, Documentation, and Rendered Host Mirrors — next
  - TASK 5: Align `bkit loops next` (`loops.ts`) to `Q5: A` fix-round counting and `build.tests` `ask`-gated raise-and-continue, and wire `build.verify`, `build.holistic`, `build.tests`, and `build.challenge` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-build.md` — open
  - TASK 6: Wire `debug.fix` Loop Question raise-and-continue (`Q5: A`) and Step 6 trend/tier dispatch and recording into `.bkit/core/workflows/bkit-debug.md` and sync shared clauses — open
  - TASK 7: Update shipped and repository documentation (`workflows.md`, `providers.md`, `data-schema.md`, `observability.md`, `testing.md`, `capabilities.md`) — open
  - TASK 8: Sync final generated artifacts, workflow snapshots, dist build, dogfood host mirrors, worktree graph, and fresh scratch-consumer dogfood check — open

### Skills to read

None.

## The work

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

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Fix self-contradictory `decisions check` exit-code assertion in Task 4's resume parity test
  - **READ:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: line 5802 (`resumed.code` assertion in `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop`).
    - `.bkit/core/engine/commands/workflow/decisions.ts`: `decisionsCommand.verbs.check` exit code contract (`0` when valid with `show`, `6` when invalid with `show: []`).
  - **UPDATE:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts`: change `expect(resumed.code, resumed.err).toBe(EXIT_BAD_DECISION)` at line 5802 to `expect(resumed.code, resumed.err).toBe(0)` so the valid resumed `decisions check` test asserts exit `0` alongside matching `resumed.json.show`.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` in `.bkit/core/engine/commands/workflow/decisions.test.ts` passes cleanly alongside all other `decisions.test.ts` tests.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop` fails on asserting `EXIT_BAD_DECISION` instead of `0` on a valid resumed decision check

<!-- bkit:task 9 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Synthesize raised twin agent files across all five hosts (install, upgrade, uninstall) and rewrite multi-agent `**Subagent:**` and exit-11 re-ask lines — `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/index.ts`, `.bkit/core/engine/install/modules/claude.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/engine/install/modules/cursor.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/install/modules/antigravity.ts`, `.bkit/core/engine/commands/install/install.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/commands/install/uninstall.ts`, `.bkit/core/engine/install/modules/claude.test.ts`, `.bkit/core/engine/commands/install/check.integration.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`
- TASK 3 (group 1, done): Extend `status.jsonl` row types in `ledgers/status.ts` and add engine loop-tier resolution (`--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) in `loops.ts` and `counters.ts` — `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/loop-defs.ts`, `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`, `.bkit/core/engine/ledgers/status.test.ts`, `.bkit/core/engine/commands/workflow/progress.integration.test.ts`

Reuse Inventory rows left out: 3; Architecture entries left out: 0; Documentation Updates rows left out: 2 — read them in docs/plans/202612/1192-feature-fix-loops-plan.md § Reuse Inventory, § Architecture & Component Changes and § Documentation Updates.
