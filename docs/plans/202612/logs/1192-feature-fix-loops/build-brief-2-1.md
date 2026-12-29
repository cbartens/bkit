# Brief: group 2 — Workflow Wiring, Documentation, and Rendered Host Mirrors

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
- Group 2: Workflow Wiring, Documentation, and Rendered Host Mirrors — this group
  - TASK 5: Align `bkit loops next` (`loops.ts`) to `Q5: A` fix-round counting and `build.tests` `ask`-gated raise-and-continue, and wire `build.verify`, `build.holistic`, `build.tests`, and `build.challenge` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-build.md` — open
  - TASK 6: Wire `debug.fix` Loop Question raise-and-continue (`Q5: A`) and Step 6 trend/tier dispatch and recording into `.bkit/core/workflows/bkit-debug.md` and sync shared clauses — open
  - TASK 7: Update shipped and repository documentation (`workflows.md`, `providers.md`, `data-schema.md`, `observability.md`, `testing.md`, `capabilities.md`) — open
  - TASK 8: Sync final generated artifacts, workflow snapshots, dist build, dogfood host mirrors, worktree graph, and fresh scratch-consumer dogfood check — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Align `bkit loops next` (`loops.ts`) to `Q5: A` fix-round counting and `build.tests` `ask`-gated raise-and-continue, and wire `build.verify`, `build.holistic`, `build.tests`, and `build.challenge` trend/tier dispatch and recording into `.bkit/core/workflows/bkit-build.md`
  - **READ:**
    - `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, and § Workflows before editing `.bkit/core/workflows/bkit-build.md`.
    - `.bkit/instructions.md`: § Clauses and § Local Instructions (`instructions-store-clause-text-and-local-entries-need-hand-edits`).
    - `.bkit/core/engine/commands/workflow/loops.ts`: post-`#1000` `bkit loops next` router (`used`, `exhausted`, `pauseAttempt`, and `tests` `progress.recommend === "stop"`).
    - `.bkit/core/engine/commands/workflow/loops.test.ts`: existing `bkit loops next` unit tests.
    - `.bkit/core/workflows/bkit-build.md`: Limits (`line 112`), Decision Pause, Step 7, Step 8, shared Step 9 (`LOOP = verify | holistic`), Step 10, Step 11, Step 12, and Step 13.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: Step 9, Step 12 (`build takes a further test round without asking unless the trend is stuck or worse`), and Step 13 assertions.
  - **UPDATE:**
    - `.bkit/core/engine/commands/workflow/loops.ts`: under confirmed `Q5: A` and `Q212 A`, align `verify` and `tests` to fix-round counting (`used` counts prior completed fix rounds `build-plan-gaps-remediate` / `build-failure-remediate` + 1 matching `holistic`, `exhausted` = `used > limit.max`, `pauseAttempt` = completed fix rounds + 1 for the failing round matching `decisions counts` `attemptNum > maxNum`); for `name === "tests"` when `progress.recommend === "stop"`, pause only when `limit.ask === true` (when `limit.ask === false`, return `next: "fix"` so Step 13 runs at `tier: "raised"`).
    - `.bkit/core/engine/commands/workflow/loops.test.ts`: add unit test verifying `loops next` fix-round counting for `verify` and `tests`, `pauseAttempt` alignment, and `tests` `stuck`/`worse` routing (`fix` when `ask: false`, `pause` when `ask: true`), and sweep any existing `loops.test.ts` assertions that assumed check-round counting or unconditional `tests` pause.
    - `.bkit/core/workflows/bkit-build.md`: update Limits (`line 112`) so verify, holistic, and tests all describe fix-round counting; in shared Step 9 (`LOOP = verify | holistic`) and Step 13 (`tests`), call `counters progress --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG}` (Step 9) and `counters progress --file="{STATUS}" --workflow=build --loop=tests` (Step 13), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch base vs `-raised` twin agents (including exit-11 re-asks), and pass `--tier={FIX_TIER}` plus `--trend={FIX_TREND}` (when non-empty) to `steps finish`; in Step 7 add `--plan="docs/plans/{YYYYMM}/{FID}-plan.md"` on sub-step 8 (`build-plan-tasks`), pass `--tier=normal` and `--trend={CHALLENGE_TREND}` strictly when `GROUP` is a challenge fix group (`Challenge round R findings`), clear `CHALLENGE_TREND` on non-challenge Step 7 runs so stale trends never leak, and keep Step 14 (`bkit-debug-failure-remediate`) and challenge fix groups unraised. Follow Q3 and the sensitive-file review above.
    - `.bkit/instructions.md`: add canonical shared fix-loop clauses in `## Clauses` and hand-update `## Local Instructions` for `bkit-build.md` (`instructions-store-clause-text-and-local-entries-need-hand-edits`), verifying with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync`, and the three instruction tests in § Automated Tests.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: keep Step 12 `loops next --loop=tests` routing verified (`build takes a further test round without asking unless the trend is stuck or worse`) and add tests for shared Step 9 (`verify` + `holistic`), Step 13 (`tests`), and Step 7 (`build.challenge`).
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** `bkit loops next` counts fix rounds (`used > limit.max`) for `verify`, `holistic`, and `tests` and continues `build.tests` on `stuck`/`worse` when `ask` is false, shared Step 9 and Step 13 wire `counters progress` + conditional raised dispatch + `--tier`/`--trend` recording, Step 7 wires challenge-fix-group-scoped normal-only `build.challenge` trend recording, wording follows `.bkit/core/.bkit/authoring.md` cleanly without artificial filler trimming under Q3, and `loops.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `verdict-vocabulary.test.ts`, `counter-prose-audit.test.ts`, `owner-wait-rows.test.ts`, `question-option-format.test.ts`, and all five planned tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false` fails on `loops next` counting check attempts (`used >= limit.max`) for `verify`/`tests` or pausing `tests` on `stuck`/`worse` when `ask` is false
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier` fails on shared Step 9 missing `counters progress --loop={LOOP}`, conditional `@bkit-build-plan-gaps-remediate-raised` dispatch, or `--tier`/`--trend` on `steps finish`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build takes a further test round without asking unless the trend is stuck or worse` fails on Step 12 missing `loops next --loop=tests` routing to Step 13 (`fix`) or Decision Pause (`pause`)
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
    - `.bkit/core/workflows/bkit-debug.md`: in § Loop Question (`lines 140-164`, per confirmed `Q5: A`), hold `recommended` as `LOOP_RECOMMENDED` alongside `askNow`, `trend`, `trendLine`, and `show` from `decisions counts --loop={LOOP_POINT}` (keeping `counters progress` out of Loop Question to preserve `workflow-shape.test.ts:3841`), when `LOOP_ASK` = false and `LOOP_RECOMMENDED` = `Try again` (`debug.fix` on `stuck`/`worse` while fix rounds remain), record/narrate taking the raised round and return to the calling step (Step 4 → Step 6 at the raised tier) instead of auto-stopping, keep auto-stop when `LOOP_RECOMMENDED` = `Stop` (`debug.soak` or exhausted limit), and when `LOOP_ASK` = true, let `LOOP_SHOW` from `debugLoopQuestion` present `Try again — one more attempt runs at the raised tier` as recommended while rounds remain; in Step 6 (`debug-failure-diagnose`), place `counters progress --loop=fix` **after** `Hold repeatTests as REPEAT_TESTS.` (preserving `workflow-shape.test.ts:1844-1848` `repeatRouteSites` line offset), hold `rowTrend` as `FIX_TREND` and `tier` as `FIX_TIER`, dispatch `@bkit-debug-failure-diagnose` when `FIX_TIER` = `normal` or `@bkit-debug-failure-diagnose-raised` when `FIX_TIER` = `raised`, pass `--tier={FIX_TIER}` plus `--trend={FIX_TREND}` (when non-empty) to `steps finish`, and keep Step 7 (`bkit-debug-failure-remediate`) and Step 8 (`bkit-debug-failure-soak`) unraised. Follow Q3 and the sensitive-file review above.
    - `.bkit/instructions.md`: keep shared fix-loop clauses in sync and hand-update `## Local Instructions` for `bkit-debug.md`, verifying with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync`, and the three instruction tests in § Automated Tests.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the debug fix-loop workflow-shape test asserting Loop Question raise-and-continue on `debug.fix` `ask: false` (without `counters progress` in Loop Question), Step 6 raising, and negative invariants keeping Step 7 (`remediate`) and Step 8 (`debug.soak`) unraised.
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** `bkit-debug.md` Loop Question raises and continues on `debug.fix` `stuck`/`worse` when `ask: false` (without calling `counters progress`), Step 6 evaluates `counters progress --loop=fix`, dispatches normal vs raised `diagnose`, records `trend` and `tier`, keeps Step 7 and Step 8 unraised, wording follows `.bkit/core/.bkit/authoring.md` without artificial filler trimming under Q3, and the three instruction tests in § Automated Tests plus the planned `workflow-shape.test.ts` test pass.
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
    - `.bkit/core/.bkit/workflows.md`: document fix-round counting across `build.verify`, `build.holistic`, and `build.tests`, fix-loop trend/tier dispatch across the five loops, `build.tests` and `debug.fix` `ask: false` raise-and-continue vs `ask: true` raised `Try again` pause behaviour, ordinary tier resets and the separate post-limit grant exception, and challenge-fix-group-scoped `build.challenge` trend-only recording (follow `.bkit/core/.bkit/authoring.md` with dense, token-efficient wording without losing meaning, leave internal issue/ledger identifiers out, and route shared sentences via `.bkit/instructions.md` § Clauses).
    - `.bkit/core/.bkit/providers.md`: document render-time raised twin agent files across all five hosts, OpenCode `ollama` `variant:` omission, `opencode-go` `xhigh` clamp, and multi-agent `**Subagent:**` + exit-11 re-ask transforms (follow `.bkit/core/.bkit/authoring.md`, leave internal issue/ledger identifiers out).
    - `docs/data-schema.md`: document additive `trend`, `tier`, `model`, and `effort` fields on `Step` (`step-done`), `DecisionCountsLoop.raised`, and `challenge-merge` rows per `#1193`.
    - `docs/observability.md`: document fix-loop `trend`/`tier`/`model`/`effort` status-row telemetry (noting the same-model effort step-up on Google `gemini-4-neon` and `opencode-go` `xhigh` clamp for real-run telemetry interpretation) and loud-fail diagnostics on missing raised settings.
    - `docs/testing.md`: document raised-subagent parity and fix-loop workflow-shape audit tests.
    - `docs/capabilities.md`: update capability entries for `render/models.ts`, `render/hosts.ts`, `ledgers/status.ts`, `counters.ts`, `challenge.ts`, `steps.ts`, and `decisions.ts`.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6
  - **DONE WHEN:** All six docs follow `.bkit/core/.bkit/authoring.md` and describe the tier rules and `status.jsonl` schema. The named reference and wording tests in § Automated Tests pass. Verify prose at the required gate.
  - **TEST FIRST:** n/a — documentation update only; verified by prose, link, and instructions audits

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Sync final generated artifacts, workflow snapshots, dist build, dogfood host mirrors, worktree graph, and fresh scratch-consumer dogfood check
  - **READ:**
    - `docs/technology.md`: § Build & Output for building this worktree's executable.
    - `docs/testing.md`: § Test first and § Integration for final verification.
    - `package.json`: verify `cli:sync`, `instructions:sync`, `build`, `bkit`, `bkit:text:ceiling`, `bkit:graph:check`, and test scripts.
    - `scripts/gate/bkit-text-ceiling.json`: read the live ceilings and follow Q3 before the Group 2 test gate.
  - **UPDATE:**
    - `.bkit/instructions.md`: run dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and final `pnpm instructions:sync` (confirming a second run prints no changes).
    - `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: update rendered workflow snapshot for `bkit-build.md`.
    - `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: update rendered workflow snapshot for `bkit-debug.md`.
    - `.bkit/prompts.md`: rebuild bundle via `pnpm build`, verify `node dist/cli.js help` exits 0 (zero ESM TDZ cycles), re-render all installed dogfood host mirrors (`.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`, `.agents/skills/`, `.bkit/*.md`) via worktree-local `pnpm tsx .bkit/core/engine/cli.ts upgrade`, refresh the worktree graph when `graphify` is installed via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (per `bkit-generate-graph-refresh-reads-index-not-worktree`, because `bkit:graph:refresh` reads the staged index rather than the unstaged worktree), and run a fresh scratch-consumer dogfood install under repo-root `tmp/` (`node dist/cli.js install --claude --codex --cursor --opencode=openrouter --antigravity --yes`), inspecting rendered raised twins on disk and running `node dist/cli.js check` before removing the scratch dir. Verify generation uses this worktree's sources, build, and executable. Stop on generated deltas outside the authorized set.
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `node dist/cli.js help`, `pnpm bkit check`, `pnpm bkit:text:ceiling check`, the affected files in § Automated Tests and the scratch install and check pass. Inspect both raised agents on all five hosts. Leave broader checks to the required workflow gates.
  - **TEST FIRST:** n/a — verify generated output through the named snapshot test, drift and word-count checks and scratch installation.

<!-- bkit:task 8 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Add `### Raised subagent pins` to `.bkit/core/.bkit/prompts.md` and strict raised-pin parsing in `render/models.ts` — `.bkit/core/.bkit/prompts.md`, `.bkit/core/engine/render/models.ts`, `.bkit/core/engine/render/models.test.ts`, `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`
- TASK 2 (group 1, done): Synthesize raised twin agent files across all five hosts (install, upgrade, uninstall) and rewrite multi-agent `**Subagent:**` and exit-11 re-ask lines — `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/index.ts`, `.bkit/core/engine/install/modules/claude.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/engine/install/modules/cursor.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/install/modules/antigravity.ts`, `.bkit/core/engine/commands/install/install.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/commands/install/uninstall.ts`, `.bkit/core/engine/install/modules/claude.test.ts`, `.bkit/core/engine/commands/install/check.integration.test.ts`, `.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`
- TASK 3 (group 1, done): Extend `status.jsonl` row types in `ledgers/status.ts` and add engine loop-tier resolution (`--loop`, `--gate`, `rowTrend`, `repeatTests`, `alreadyRaised`, `tier`, `agent`) in `loops.ts` and `counters.ts` — `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/loop-defs.ts`, `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`, `.bkit/core/engine/ledgers/status.test.ts`, `.bkit/core/engine/commands/workflow/progress.integration.test.ts`
- TASK 4 (group 1, done): Persist `challenge-merge` trend without ESM cycles, record `trend`/`tier`/`model`/`effort` in `steps.ts`, update `build.tests`/`debug.fix` pause, resume, and fix-round allowance counting in `decisions.ts`, and sync `.bkit/core/.bkit/cli.md` — `.bkit/core/engine/commands/workflow/plan-blocks.ts`, `.bkit/core/engine/commands/workflow/challenge.ts`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`

Reuse Inventory rows left out: 1; Architecture entries left out: 0; Documentation Updates rows left out: 6 — read them in docs/plans/202612/1192-feature-fix-loops-plan.md § Reuse Inventory, § Architecture & Component Changes and § Documentation Updates.
