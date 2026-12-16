<!-- bkit:anchor
baseSha: cac0183e41937ae8f35ed7e960e576ba9468c042
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

**Workstream dependencies:** None — this plan covers all of `#907` in a single cohesive task group, and no parent design exists.

**Sequencing note:** Land `#907` before `#1067` (`Engine writes the fix strategy and checks that code steps changed code`) so `#1067` builds on the label-free fix-loop contract and drops its strategy-label slice.

Build and debug fix loops currently compute, persist, and route three escalating strategy labels (`STANDARD`, `PIVOT`, `FINAL`) across `.bkit/core/engine/ledgers/status.ts`, `bkit status route`, `bkit counters progress`, `bkit decisions counts`, `bkit steps done|finish|gate`, `bkit issues comment`, `run-facts.ts`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, and the fix / handover prompts. At the shipped default limit of 2 attempts per loop, `FINAL` does not run unless the owner grants extra rounds; `bkit-debug-failure-remediate` treats all three labels identically; `finalSpent` has no workflow reader; `.agents/context.md` gates the `web` context block on `Strategy` at Step 4 before `/bkit-debug` reaches Step 6; and requiring `Strategy` in prompt Context caused failure-diagnose regressions whenever a caller omitted it.

Now that `#965` already distinguishes repeat test failures (`repeatTests`) from first-time failures in the engine and `#904` / `#905` are closed as not planned, this plan removes `STANDARD`, `PIVOT`, and `FINAL` in one pass following the 2026-12-01 owner-approved contract choices (`Q1=A` drop all strategy labels, `Q1b=A` handle step-back escalation via the retry prompt `BLOCKED —` escape hatch plus the orchestrator's existing loop / decision pause, `Q2=A` run the `web` context block on every retry round `attempt > 1` or in `SOAK` mode, and `Q3=A` drop the `Strategy` column from `bkit-debug-abort-handover.md`). All five tasks sit in one task group so the engine `ROW_FIELDS` table and the workflow / prompt edits land together before the group gate runs `steps.test.ts` and `workflow-shape.test.ts`.

**Related Issues:**

- #750 — Area: Workflows, delegation and decisions (open) — https://github.com/cbartens/bkit/issues/750
- #891 — Build: gate stuck on tests already red on dev, owner accept ignored (closed) — https://github.com/cbartens/bkit/issues/891
- #904 — Question advisor: a fresh top-tier agent behind every owner question (closed) — https://github.com/cbartens/bkit/issues/904
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #906 — Fetch Context: agents pick the search terms and log queries (closed) — https://github.com/cbartens/bkit/issues/906
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (open) — https://github.com/cbartens/bkit/issues/907
- #911 — Ship: remove the unreachable Failure Diagnose / Remediate steps (closed) — https://github.com/cbartens/bkit/issues/911
- #963 — Fix loops: retry only when the same test fails again (closed) — https://github.com/cbartens/bkit/issues/963
- #965 — Build fix loop: one engine-decided rule for resume, skip and re-test (closed) — https://github.com/cbartens/bkit/issues/965
- #1067 — Engine writes the fix strategy and checks that code steps changed code (open) — https://github.com/cbartens/bkit/issues/1067
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1138 — Debug Fetch Context does not vary or re-fetch on later fix rounds (open) — https://github.com/cbartens/bkit/issues/1138

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A fix agent is told one thing: whether this is the first attempt or a retry, and every retry follows one rule. When the plan or the problem is wrong, the retry agent returns `BLOCKED —` with the reason and the orchestrator's loop or decision pause surfaces the step-back choice to the owner without an extra advisor agent.

### Success Criteria

1. No workflow passes a strategy label, and no prompt requires or emits a `Strategy` header or `Strategy` table column.
2. A retry prompt tells the agent to name why each earlier attempt failed, not to repeat it, and to return `BLOCKED —` with the reason when the plan or the problem is wrong, handing step-back decisions to the orchestrator's loop or decision pause.
3. `.agents/context.md` triggers the `web` context-fetch block on every retry round (`attempt > 1`) or when `DEBUG_MODE` = `SOAK`, without referencing strategy labels.
4. A run that started with strategy labels in `status.jsonl` (including `step-done` `strategy` fields and `decision-counts` `loop.progress` strategy fields) resumes, routes, and summarises cleanly after the upgrade without rewriting existing log files.
5. `strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`, `--strategy`, and `--require=strategy` are removed from engine CLI outputs, flags, and telemetry writers, so a missing `Strategy` field can never fail a diagnosis or remediation step.

### Process Sketch

- **WHEN** a build or debug fix loop enters its first attempt on a gap or failing test (`repeatTests` empty and no prior attempt on that gap) **→ THEN** the workflow invokes the diagnose or remediate agent with no `Strategy` field, the agent applies a targeted diagnosis or fix, and `bkit steps finish` records the completion row with `attempt` and `verdict` only.
- **WHEN** a fix loop retries a test that failed in an earlier attempt (`repeatTests` non-empty) or a gap an earlier round already tried **→ THEN** `bkit status route` supplies `repeatTests`, `/bkit-debug` Step 4 runs `context=web` on `attempt > 1`, and the retry agent names why each earlier attempt failed and takes a different approach without repeating an earlier attempt.
- **IF** the retry agent finds that the plan is flawed, the problem statement is wrong, or the root cause lies upstream **→ THEN** it records `BLOCKED — {reason}`, makes no speculative source edit, and the orchestrator routes the stalled round to its **Decision Pause** or **Loop Question** (or `bkit-debug-abort-handover` without a `Strategy` column when attempts are exhausted).
- **IF** a build, debug, or ship run started before the upgrade is resumed or summarised with legacy `strategy`, `lastStrategy`, `nextStrategy`, or `finalSpent` fields in `status.jsonl` **→ THEN** `bkit status route`, `bkit status resume`, `bkit counters progress`, `bkit decisions check`, `bkit steps gate`, and `bkit workflows summary` read the log cleanly with exit 0.
- **IF** a caller passes `--strategy` to `bkit steps done`, `bkit steps finish`, or `bkit issues comment`, or `--require=strategy` to `bkit status route` **→ THEN** the CLI rejects the removed flag or route field with a usage error instead of silently accepting retired contract input.

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a feature whose Group 1 unit test `src/parser.test.ts` (`parses nested flags`) fails in the group gate on attempt 1, fails again after the first remediation round on attempt 2, and turns out to contradict a task requirement in the plan.

**Steps:**

1. Build Step 9 attempt 1 runs `bkit status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group=1` → System returns `repeatTests: []` with no `strategy` or `nextStrategy` keys, invokes `@bkit-build-plan-gaps-remediate` without `Strategy`, and commits a `step-done` row carrying `attempt: 1` and `verdict: "PASS"`.
2. Build Step 8 attempt 2 re-runs the group gate, sees `parses nested flags` fail again, and routes back to Step 9 → System runs `bkit status route`, returns `repeatTests: ["parses nested flags"]`, and passes `Repeat tests` in Context with no `Strategy` label.
3. `@bkit-build-plan-gaps-remediate` inspects attempt 1's log, sees why the first fix failed and that the plan specifies contradictory flag precedence, and appends `BLOCKED — Gap 1: parses nested flags — plan specifies conflicting precedence for nested flags` with `Fixed: 0` and `Verdict: FAIL` → System runs `bkit steps finish` (which requires no `Strategy` header), sees `VERIFY_FIXED = 0`, and enters **Decision Pause** (`## Progress` omits any `Strategy:` line) so the owner resolves the plan conflict.

**Outcome:** Both rounds run without `STANDARD`, `PIVOT`, or `FINAL` in workflow commands, agent contexts, report headers, tracker comments, or `status.jsonl` rows, and the flawed-plan retry stops cleanly at the orchestrator's **Decision Pause** via `BLOCKED —`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A later holistic or group round hits only brand-new gaps or failing tests (`repeatTests` empty) | `bkit status route` returns `repeatTests: []`; the prompt treats those items as first-attempt fixes and applies the retry rule only to items named in `Repeat tests` or already tried in an earlier remediation log. |
| Mixed round with both a repeated failing test and a brand-new failing test | `Repeat tests` lists only the repeated test; the prompt applies the retry rule (`why earlier attempts failed`, no repeat, `BLOCKED —` when the plan or problem is wrong) to the repeated test and targeted first-attempt handling to the new test. |
| Retry finds that the plan or problem is wrong or blocked upstream | `bkit-build-plan-gaps-remediate` logs `BLOCKED — Gap {N}: … — {reason}` (`Fixed: 0`, `Verdict: FAIL`), and `bkit-debug-failure-diagnose` writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`), which `bkit-debug-failure-remediate` logs as `BLOCKED — Step {N}: …` so the orchestrator pauses at **Decision Pause** or **Loop Question**. |
| Resuming or summarising a pre-upgrade run whose `status.jsonl` holds `strategy` on `step-done` rows or `lastStrategy` / `nextStrategy` / `finalSpent` on `decision-counts` rows | `fold()`, `status route`, `status resume`, `counters progress`, `decisions check`, `steps gate`, and `workflows summary` ignore the legacy fields and exit 0 with no migration rewrite. |
| `/bkit-debug` Step 4 `context=web` trigger on round 1 vs round 2+ vs `SOAK` | `.agents/context.md` directs using `web` on retry rounds (`attempt > 1`) or when `DEBUG_MODE` = `SOAK`, matching Step 4's lifecycle before Step 6 runs. |
| Unrecoverable failure reaches `bkit-debug-abort-handover` | `Attempt History` renders attempt number, what was tried, and why it failed, with no `Strategy` column. |
| Caller passes removed `--strategy` or `--require=strategy` flag | `bkit steps done`, `bkit steps finish`, and `bkit issues comment` reject `--strategy` (exit 2), and `bkit status route` rejects `--require=strategy` (exit 2). |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `status route` returns `repeatTests` across runs and groups without emitting `strategy` or `nextStrategy` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| `status route` rejects `--require=strategy` as an unknown field (exit 2) | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| Pre-upgrade `status.jsonl` rows carrying `strategy` (`STANDARD`, `PIVOT`, or `FINAL`) fold, route, and resume cleanly without error | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| `bkit counters progress` computes counts, `codeChanged`, `trend`, `trendLine`, and `recommend` without `lastStrategy`, `nextStrategy`, or `finalSpent` while still accepting `--fix` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `bkit decisions counts` and `pauseDisplay` omit `lastStrategy`, `nextStrategy`, `finalSpent`, and the `Strategy:` progress line while rendering legacy `decision-counts` rows cleanly | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| Workflows omit fix-loop `Strategy`, `--strategy`, and `--require=strategy`, and all four fix-loop route sites hold `repeatTests` and pass `Repeat tests` when non-empty | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Fix and handover prompts carry no `Strategy` header or column and enforce the unified retry + `BLOCKED —` escape-hatch rule | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| `.bkit/core/.agents/context.md` triggers the `web` context-fetch block on retry rounds (`attempt > 1`) or `DEBUG_MODE = SOAK` without referencing `Strategy`, `PIVOT`, or `FINAL` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| Prompts exclude retired `STANDARD`, `PIVOT`, and `FINAL` strategy tokens and remove them from the closed-vocabulary allowlist | Unit | `.bkit/core/engine/audits/workflows/prompt-notation.test.ts` | 2 |
| Retired strategy clauses in `.bkit/instructions.md` are recorded as `fullyRetired`, updated clauses carry retired wordings, and synced carriers match `.bkit/instructions.md` with zero drift | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 2 |
| `bkit steps gate` requires only `attempt` (and `scope` where applicable) on fix and diagnose rows, and `steps done` / `steps finish` reject `--strategy` and require no `Strategy` header | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| Debug CI-evidence workflow simulation completes diagnosis and remediation rounds without `Strategy` in context, CLI flags, headers, or `status.jsonl` rows | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 3 |
| `bkit issues comment` formats step comments without `--strategy` and rejects `--strategy` | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 4 |
| `buildBlock` in `run-facts.ts` records `gapsRemediate` rounds as `{ group, attempt, verdict }` without a `strategy` key | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| `buildBlock omits strategy from gapsRemediate entries` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 8 |
| loopProgress reports stuck when the latest round makes no source change after an earlier closing round | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 10 |
| decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 10 |
| build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 11 |
| build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard | Unit | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | 11 |
| status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 12 |
| repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 12 |
| bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 14 |
| loopProgress rejects option-like and NUL-bearing parentSha values without invoking git | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 15 |
| bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 16 |
| retired strategy clauses stay recorded and synced carriers match instructions.md | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 17 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit status route` | Removes JSON keys `strategy` and `nextStrategy`, and removes `strategy` from `--require` (`--require=strategy` exits 2); keeps `repeatTests` | `.bkit/core/workflows/bkit-build.md` (Steps 9, 10, 13, 14) and `bkit-debug.md` (Steps 6, 7) | Workflows are updated in the same change; `status route` is `use: workflow` (internal). |
| `bkit counters progress` and `bkit decisions counts` | Removes `lastStrategy`, `nextStrategy`, and `finalSpent` from JSON output and `decision-counts` `loop.progress`, drops the `Strategy:` line from Decision Pause `## Progress`, and prefixes `_fix: string` internally in `loopProgress()` while keeping `--fix` accepted on `bkit counters progress` | `bkit-build.md` Step 12, `bkit-debug.md` Step 3, `decisions.ts`, and `workflow-shape.test.ts` | Callers read only `trend` / `counts` and continue passing `--fix`; `pauseDisplay()` ignores legacy strategy fields on pre-upgrade `decision-counts` rows. |
| `bkit steps done`, `bkit steps finish`, `bkit steps gate`, and `bkit issues comment` | Removes `--strategy` flag (exits 2), drops `Strategy:` header parsing and requirement, and removes `"strategy"` from `ROW_FIELDS` | `bkit-build.md`, `bkit-debug.md`, and fix/remediate prompts | Workflows and prompts update in Task 2 before `steps.ts` and `issues.ts` update in Tasks 3–4; historical `status.jsonl` rows carrying `strategy` still pass `fold()`, `steps gate`, `status resume`, and `workflows summary`. |
| `bkit-build-plan-gaps-remediate` and `bkit-debug-failure-remediate` output headers | Removes `Strategy: STANDARD \| PIVOT \| FINAL` above `<!-- verdict:end -->` | `bkit steps finish --agent=…` | `steps finish` reads prompt headers dynamically and no longer expects `Strategy`. |
| `bkit-debug-abort-handover` `## Attempt History` | Drops the `Strategy` column (`attempt`, what was tried, why it failed) | Humans reading abort handover reports | Approved in `Q3=A`; attempt numbers already distinguish first attempts from retries. |
| `outcome.build.gapsRemediate` (`run-facts.ts`) | Emits `{ group, attempt, verdict }` without `strategy` | `.bkit/stats.jsonl` readers (`telemetry.ts`, `bkit-harvest.mjs`) | `telemetry.ts` validates `Array<Record<string, unknown>>`, and `bkit-harvest.mjs:4449` handles missing `strategy` via `(g.strategy ?? "?").toLowerCase()` (new build runs tally `?` under `Gaps fixes` until a maintainer harvest follow-up updates the column). |
| `.bkit/core/engine/ledgers/status.ts` internal API | Replaces `repeatStrategy()` and `lastDoneStepAllRuns()` with `repeatTests(): string[]` in Task 1, then drops `Strategy` and `Step["strategy"]` in Task 3 | `commands/workflow/status.ts`, `counters.ts`, and `steps.ts` | `status.ts` and `counters.ts` update together in Task 1, and `Step["strategy"]` stays until `steps.ts` updates in Task 3 so every task boundary compiles and passes its tests standalone. |

**Naming review:** `repeatTests` matches the existing `bkit status route` output property (`repeatTests`) and workflow `Context:` field (`Repeat tests`).

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** `#907` lands before `#1067` (`Engine writes the fix strategy and checks that code steps changed code`). → If `#1067` lands first, its strategy-writing slice will conflict with the removed `strategy` plumbing in `status.ts`, `steps.ts`, `bkit-build.md`, and `bkit-debug.md` and must be dropped on rebase.
- **Assumption:** Pre-upgrade `status.jsonl` compatibility is read-side only: `fold()`, `status route`, `status resume`, `counters progress`, `decisions check`, `steps gate`, and `workflows summary` tolerate legacy `strategy`, `lastStrategy`, `nextStrategy`, and `finalSpent` fields without rewriting committed `status.jsonl` files during `bkit upgrade`. → If a consumer script expects `bkit upgrade` to strip historical `"strategy"` fields on disk, old log lines will retain them as inert JSON properties.
- **Assumption:** For plan-verification gaps that have no associated `test-run` entry (such as documentation or wiring gaps), a round counts as a retry for a gap only when an earlier remediation log in the same loop already attempted that gap, while brand-new gaps receive targeted first-attempt fixes. → If round 2+ applied retry framing to every gap regardless of prior attempts, brand-new holistic gaps would receive unnecessary retry instructions (`#963` regression).
- **Assumption:** Maintainer-local `scripts/harvest/bkit-harvest.mjs` stays untouched in this change because `(g.strategy ?? "?").toLowerCase()` already handles `gapsRemediate` entries without `strategy` alongside historical entries. → If the maintainer wants the harvest `Gaps fixes` report column redesigned around round verdicts instead of `?`, a follow-up update to `scripts/harvest/bkit-harvest.mjs` is needed.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Alternative | Why rejected |
| --- | --- |
| Keep `STANDARD` and `PIVOT` while dropping only `FINAL` (issue `Q1=B`) | Still requires workflows and prompts to pass and validate a `Strategy` field (`bkit-debug-failure-remediate` ignores it anyway), while `#965`'s `repeatTests` list already tells first attempts from retries directly. |
| Keep all three labels (`STANDARD`, `PIVOT`, `FINAL`, issue `Q1=C`) | `FINAL` never runs at the default `maxAttempts = 2` limit, `finalSpent` has no consumer, and `.agents/context.md` still references a label that does not exist yet at `/bkit-debug` Step 4. |
| Introduce a dedicated question-advisor subagent for `FINAL`'s step-back questions (`#904`) | `#904` was closed as not planned; having the retry prompt return `BLOCKED — {reason}` when the plan or problem is wrong routes straight to the existing top-tier orchestrator's **Decision Pause** or **Loop Question** with zero extra model calls (`Q1b=A`). |
| Trigger `context=web` only when `bkit-debug-failure-diagnose` requests it (`Q2=B`) | `/bkit-debug` runs `context-fetch` in Step 4 before `bkit-debug-failure-diagnose` runs in Step 6; triggering `context=web` on `attempt > 1` or `DEBUG_MODE = SOAK` matches Step 4's lifecycle (`Q2=A`). |
| Replace `Strategy` in `bkit-debug-abort-handover.md` `Attempt History` with a new label column (`Q3=B`) | The attempt number already distinguishes the first attempt from retries, so dropping `Strategy` avoids inventing a replacement column (`Q3=A`). |
| Add a `bkit upgrade` file migration stripping `strategy` from historical `status.jsonl` logs | `status.jsonl` is an append-only history log (`merge=union`), and `fold()`, `status route`, `status resume`, `steps gate`, and `workflows summary` already ignore unknown or retired fields on historical rows cleanly. |

**Recommendations for a future phase:**

- Land `#907` before `#1067` so `#1067` drops its strategy-writing slice and focuses solely on verifying code changes on code steps.
- Close `docs/deferrals.jsonl` key `911-ship-strategy-field-removal-via-907` during `/bkit-ship` (or `/bkit-utility-update-deferrals`) once `#907` merges.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Short-circuiting Build Steps 13–14 and Debug Steps 6–7 directly to **Decision Pause** or **Loop Question** on `BLOCKED —` without running `@bkit-debug-failure-remediate` and a test round | `Exempt` — logging `BLOCKED —` with zero source edits already triggers `codeChanged = false` (`trend = stuck`) on the existing loop check (`Q1b=A`), so early workflow branch short-circuiting only saves a turn and is not required by any `Success Criteria` or `Derived Test Matrix` row | Separate workflow-routing improvement issue |
| Removing the now-unused `--fix` CLI flag from `bkit counters progress` | `Exempt` — keeping `--fix` accepted preserves CLI compatibility with `bkit-build.md:1192`, `bkit-debug.md:143`, `decisions.ts:509`, and `workflow-shape.test.ts:2802,2812` while all strategy fields are removed | Separate CLI flag cleanup cycle |
| Re-scoping `#1067` (`Engine writes the fix strategy and checks that code steps changed code`) to drop its strategy-label slice | `Exempt` — `#907` removes strategy labels in bkit first; updating `#1067`'s issue scope and implementation belongs to `#1067`'s own workflow cycle | `#1067 — Engine writes the fix strategy and checks that code steps changed code` (https://github.com/cbartens/bkit/issues/1067) |
| Re-evaluating `/design`, `/plan`, and `/debug` model pins and rewriting the `/design` and `/plan` `Role` cells in `.bkit/core/.bkit/prompts.md` beyond removing `/debug`'s retired `Standard / Pivot / Final escalation` text | `Exempt` — `#907` removes retired strategy-label wording on `.bkit/core/.bkit/prompts.md:215,269`, while the broader orchestrator-pin and `Role`-column rewrite spans `/design` and `/plan` outside fix-loop strategy labels | Existing open `docs/failures.jsonl` row `prompts-orchestrator-table-role-names-agent-work` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Close open deferral `911-ship-strategy-field-removal-via-907` (`Remove the Strategy field from the build and debug fix loops`) | `docs/deferrals.jsonl` key `911-ship-strategy-field-removal-via-907` | All build and debug strategy-label plumbing removed by Tasks 1–5 | Keep for `/bkit-ship` Step 5 (`@bkit-ship-deferred-sweep`) or `/bkit-utility-update-deferrals` once `#907` lands (`@bkit-plan-generate` and `@bkit-plan-update` do not close deferrals before code lands). |
| Engine check that code steps changed code (`#1067`) | `#1067 — Engine writes the fix strategy and checks that code steps changed code` (https://github.com/cbartens/bkit/issues/1067) | `steps.ts`, `status.ts`, `bkit-build.md`, and `bkit-debug.md` | Keep separate; land `#907` before `#1067` and drop `#1067`'s strategy-writing slice. |
| Fix Debug Step 4 re-fetch and customisation keying on fix rounds instead of run-level `DEBUG_ATTEMPT` (`#1138`) | `#1138 — Debug Fetch Context does not vary or re-fetch on later fix rounds` (https://github.com/cbartens/bkit/issues/1138, split from closed `#906`) | `.bkit/core/.agents/context.md` `context=web` trigger and `bkit-debug.md` Step 4 | Keep separate; `#907` updates only the `.bkit/core/.agents/context.md` `web` trigger condition (`attempt > 1` or `DEBUG_MODE = SOAK`), while `#1138` fixes Step 4's re-fetch keying. |
| Rewrite the remaining `/design` and `/plan` orchestrator `Role` cells and revisit orchestrator pins in `.bkit/core/.bkit/prompts.md` | `docs/failures.jsonl` key `prompts-orchestrator-table-role-names-agent-work` | `.bkit/core/.bkit/prompts.md` lines 263–271 (`§ Orchestrators`) | Drop the retired `Standard / Pivot / Final escalation` wording on `/debug` (`line 269`) in `#907`, and keep the broader `/design` and `/plan` `Role`-column rewrite and pin review separate under `prompts-orchestrator-table-role-names-agent-work`. |
| Replace strategy tally in maintainer harvest `Gaps fixes` table with round verdict counts | `scripts/harvest/bkit-harvest.mjs` line 4449 | `gapsRemediate` shape in `run-facts.ts` | Keep separate; `bkit-harvest.mjs` is maintainer-local and already falls back cleanly via `(g.strategy ?? "?").toLowerCase()`. |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new routes, DB writes, secrets, or user input. Removing `--strategy` and `--require=strategy` narrows CLI flag acceptance, and `.bkit/core/.agents/context.md` keeps the untrusted-content fence requirement on `context=web`.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and `package.json` and `pnpm-lock.yaml` are in sync (no new dependencies added).
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` and toolchain versions checked (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`); minor/major dev-dependency updates exist (`vitest` `5.1.0` → `5.1.1`, `oxlint` `1.92.0` → `1.95.0`, `prettier` `3.9.10` → `3.10.1`, `@types/node` `24.19.2` → `26.6.6`, `vite` `6.4.5` → `8.3.8`), none blocking this TypeScript / Markdown change.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all target files in `.bkit/core/` and `docs/` is confirmed, and the owner-approved 2026-12-01 contract defaults (`Q1=A`, `Q1b=A`, `Q2=A`, `Q3=A`) settle all open questions; remaining assumptions are listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** active `docs/knowledge.jsonl` (including `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `instructions-coverage-test-and-sync-cli-must-pass-after-instructions-md-edits`, and `rendered-mirror-diff-nonempty-by-construction-tracker-resolution`), `docs/decisions.jsonl` (active `907-fix-loops-drop-strategy-labels` superseding `907-strategy-labels-go-in-one-pass-after-904`), `docs/failures.jsonl` (closed `ship-failure-diagnose-invoked-without-strategy` and open `prompts-orchestrator-table-role-names-agent-work`), and `docs/deferrals.jsonl` (`911-ship-strategy-field-removal-via-907`) rows are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's test strategy matches `docs/testing.md`. Sources are recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None (`#965` and `#911` have already landed; `#904` and `#905` are closed as not planned).

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or service-account roles are introduced.
- [ ] **Schema State:** persistent JSONL and `status.jsonl` state is confirmed against `docs/data-schema.md`, `.bkit/jsonl.md`, and `docs/migrations.md` (read-compatible; no file-rewrite migration required).
- [ ] **Architecture & UI:** package and mirror boundaries are checked against `docs/architecture.md` (source edits in `.bkit/core/*`, compiled output in `dist/`, rendered host mirrors via `upgrade`); no UI (`docs/design.md` not applicable).
- [ ] **Observability:** Not applicable — no new structured runtime log prefixes, traces, or alerts are added (`docs/observability.md` unchanged).
- [ ] **Deployments & Setup:** Not applicable — no CI workflow, release path, or local developer setup changes.
- [ ] **Notifications:** Not applicable — bkit has no alert or toast notification layer.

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
| Architecture | `docs/architecture.md` | yes — engine command, prompt/workflow source, `dist/`, and host-mirror boundaries | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None. |
| Components | `docs/components.md` | yes — workflow engine, agent prompts, and review/gate responsibilities | `docs/components.md` § Primary workflows, § Component breakdown | covered | None. |
| Capabilities | `docs/capabilities.md` | yes — check registered capability owners before modifying engine modules | `docs/capabilities.md` § Register | covered | None — fix-loop routing has no separate drift-rule marker. |
| Technology | `docs/technology.md` | yes — TypeScript build (`dist/`), Vitest unit/integration conventions, Prettier/Vale checks | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — untrusted external `context=web` fencing and CLI flag validation | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection | covered | None. |
| Testing | `docs/testing.md` | yes — tier selection (`Static`, `Unit`, `Integration`) and inventory rows for `counters.test.ts`, `status.test.ts`, `steps.test.ts`, and `workflow-shape.test.ts` | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, lines 794-795 and 953-991 | covered | Inventory descriptions on lines 794-795, 953, 955, and 991 still name `nextStrategy`, `strategy` / header `Strategy`, or `--require=strategy`; update `docs/testing.md` in Task 5. |
| Data schema & ledgers | `docs/data-schema.md` | yes — `status.jsonl` and `.bkit/stats.jsonl` (`outcome.build.gapsRemediate`) schemas and upgrade migrations | `docs/data-schema.md` § Checkout records; `.bkit/jsonl.md` § Shared Blocks; `docs/migrations.md` § Migrations | covered | `.bkit/core/.bkit/jsonl.md` still lists `strategy` in `build.gapsRemediate`; update `.bkit/core/.bkit/jsonl.md` in Task 5 (no `docs/migrations.md` row needed because old rows remain read-compatible). |
| Workflows, prompts & CLI catalogs | `.bkit/workflows.md` | yes — canonical catalogs for workflows, prompts, CLI flags, and `.agents/context.md` | `.bkit/core/.bkit/workflows.md` § Status, § Routing state, § `/bkit-build`, § `/bkit-debug`; `.bkit/core/.bkit/prompts.md`; `.bkit/core/.bkit/cli.md`; `.bkit/core/.agents/context.md` § Context Fetch | covered | Catalogs and `.agents/context.md` still document `STANDARD` / `PIVOT` / `FINAL`, `nextStrategy`, `finalSpent`, and `--strategy`; update `.agents/context.md` in Task 2 and catalogs in Task 5. |
| UI design | `docs/design.md` | no — CLI, workflow, and prompt change with no UI | `none` | none | None. |
| Observability | `docs/observability.md` | no — no runtime logging, telemetry drain, or alert threshold changes | `none` | none | None. |
| Deployments & setup | `docs/deployments.md` | no — no CI workflow, release pipeline, or local setup changes | `none` | none | None. |
| Noise | `docs/noise.md` | no — no signal downgrades or muted alerts | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. Workflow state and telemetry live in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and `.bkit/stats.jsonl`. New `step-done`, `decision-counts`, and `outcome` rows stop writing strategy fields, while existing rows written before the upgrade remain read-compatible in place.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `test-run` rows (`step`, `attempt`, `failedTests`) across workflow runs via `repeatTests()` in `.bkit/core/engine/ledgers/status.ts`; `step-done` rows (`step`, `group`, `attempt`, `verdict`, `failures`, `parentSha`, `scope`) via `fold()`, `status route`, `counters progress`, `decisions counts`, and `run-facts.ts`.
- **Output (Write):** `status.jsonl` `step-done` rows (via `bkit steps done` and `bkit steps finish`), `decision-counts` rows (via `bkit decisions counts`), and `.bkit/stats.jsonl` `outcome.build.gapsRemediate` arrays (via `bkit workflows close` / `run-facts.ts`).

### Data Schema Changes

- **MODIFY:** `Step` in `.bkit/core/engine/ledgers/status.ts` — remove `strategy?: "STANDARD" | "PIVOT" | "FINAL"` from new writes (`fold()` still preserves historical step records without error).
- **MODIFY:** `DecisionCountsLoop["progress"]` in `.bkit/core/engine/ledgers/status.ts` — remove `lastStrategy`, `nextStrategy`, and `finalSpent`.
- **MODIFY:** `outcome.build.gapsRemediate` in `.bkit/core/engine/commands/workflow/run-facts.ts` and `.bkit/core/.bkit/jsonl.md` — emit `{ group, attempt, verdict }` without `strategy` (`BuildBlock` validation in `.bkit/core/engine/ledgers/telemetry.ts` accepts `Array<Record<string, unknown>>`, keeping historical rows valid).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Detect repeated failing tests across attempts without emitting strategy labels | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n 'repeatStrategy\|nextStrategy\|lastDoneStepAllRuns' -- .bkit/core/engine/`; `docs/capabilities.md` § Register | `repeatStrategy()` and `lastDoneStepAllRuns()` in `ledgers/status.ts` and `route()` in `commands/workflow/status.ts` already compute `repeatTests` alongside `strategy` | EXTEND | Replace `repeatStrategy()` with `repeatTests(): string[]`, delete dead `lastDoneStepAllRuns()`, and remove `strategy`, `nextStrategy`, `STRATEGIES`, and `ROUTE_FIELDS` `"strategy"` from `status.ts`. |
| Report fix-loop progress and Decision Pause summaries without strategy fields | `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'lastStrategy\|nextStrategy\|finalSpent' -- .bkit/core/engine/` | `loopProgress()` in `counters.ts` and `pauseDisplay()` / `decisions counts` in `decisions.ts` | EXTEND | Drop `lastStrategy`, `nextStrategy`, and `finalSpent` from `LoopProgress`, `decision-counts` `loop.progress`, and the `## Progress` display lines, prefixing `_fix: string` internally while keeping `--fix` accepted on the CLI. |
| Write and gate fix/diagnose step rows, tracker comments, and build facts without `strategy` | `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/issues.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n -i 'strateg' -- .bkit/core/engine/commands/workflow/` | `ROW_FIELDS`, `steps done`, `steps finish` in `steps.ts`; `FIELD_LABELS` and `issues comment` in `issues.ts`; `buildBlock()` in `run-facts.ts` | EXTEND | Remove `"strategy"` from `RowField`, `ROW_FIELDS`, `CORE_ROW_KEYS`, `--strategy` flags, header `Strategy` extraction, comment `FIELD_LABELS`, and `gapsRemediate` mapping, and drop `Step["strategy"]` and `Strategy` once `steps.ts` updates. |
| Route build and debug fix loops on `repeatTests` alone, apply the retry + `BLOCKED —` rule in prompts, gate `context=web` on `attempt > 1` or `SOAK`, drop handover and example `Strategy` tokens, retire shared strategy clauses, and lower agent text ceilings | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md`, `.bkit/core/prompts/bkit-debug-abort-handover.md`, `.bkit/core/prompts/bkit-utility-compress-markdown.md`, `.bkit/core/.agents/context.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json` | `git grep -l -i 'strateg\|PIVOT\|FINAL' -- .bkit/core/workflows/ .bkit/core/prompts/ .bkit/core/.agents/ .bkit/instructions.md`; `scripts/gate/bkit-text-ceiling.mjs` | Existing fix-loop steps in `bkit-build.md` (Steps 9, 10, 13, 14) and `bkit-debug.md` (Steps 6, 7), the fix/handover/compress prompts, `.bkit/core/.agents/context.md`, `.bkit/instructions.md` shared clauses, and `scripts/gate/bkit-text-ceiling.json` | EXTEND | Update the existing workflow steps, prompt `Process` / `Output format` sections, `context=web` rule, `.bkit/instructions.md` shared clauses (`pnpm instructions:sync`), and `scripts/gate/bkit-text-ceiling.json` word counts in place. |
| Synchronise documentation, capability register, embedded package diagrams, compiled CLI, render snapshots, and host mirrors | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/pipeline.md`, `.bkit/core/.bkit/comparison.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` | `git grep -l -i 'strateg\|PIVOT\|FINAL\|finalSpent' -- .bkit/core/.bkit/ docs/testing.md`; `scripts/graphify/bkit-graphify.sh` | Existing `.bkit/core/.bkit/*.md` catalogs, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`, `pnpm cli:sync`, `pnpm build`, `bkit-graphify.sh build && register`, and `node dist/cli.js upgrade` | EXTEND | Update catalog and testing docs in place, sync CLI and instruction catalogs, rebuild `dist/`, refresh `docs/capabilities.md` and `DETAILS.md` from the working tree via `bkit-graphify.sh build && register`, update `.none.txt` render snapshots, and run `node dist/cli.js upgrade` to re-render all installed host copies. |

## Architecture & Component Changes

Edits apply only to canonical sources under `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and project-owned `docs/testing.md`; `docs/capabilities.md` and `DETAILS.md` are updated via `scripts/graphify/bkit-graphify.sh build && register`, and compiled `dist/`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, and installed mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are regenerated via `pnpm build` and `node dist/cli.js upgrade`.

**Ledger rows:** `907-strategy-labels-go-in-one-pass-after-904`, `907-fix-loops-drop-strategy-labels`

### Database Migrations

None — bkit has no database, and historical `status.jsonl` / `.bkit/stats.jsonl` records remain read-compatible without an upgrade file migration.

### Engine Status, Routing, Progress & Step Commands

Removes strategy computation, CLI flags, row-field requirements, comment labels, and telemetry fields while keeping `repeatTests` and historical log readability.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** the file exists.
- In Task 1, remove `lastStrategy` / `nextStrategy` / `finalSpent` from `DecisionCountsLoop["progress"]`, delete dead helper `lastDoneStepAllRuns()`, update the all-runs comment block, and replace `repeatStrategy(rows, workflow, step, current)` with `repeatTests(rows, workflow, step, current): string[]` returning only the repeated failing test names. In Task 3 (once `steps.ts` drops `Step["strategy"]`), remove `strategy?: Strategy` from `Step` and delete `Strategy` (`fold()` still preserves historical step records without error).

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists.
- Remove `STRATEGIES`, remove `"strategy"` from `ROUTE_FIELDS` and step-required checks, remove `strategy` and `nextStrategy` from `route()` output and help metadata, remove `lastDoneStepAllRuns` import, and populate `out.repeatTests` directly from `repeatTests()`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** the file exists.
- Remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `LoopProgress`, `loopProgress()`, and `counters progress` command output help/summary; prefix `_fix: string` in `loopProgress()` and drop unused `const fixes = done(fix)` (keeping `--fix` accepted on `bkit counters progress` so `tsconfig.json` `noUnusedLocals` / `noUnusedParameters` and `oxlint --deny-warnings` pass); and remove unused `repeatStrategy` / `lastDoneStepAllRuns` / `fixTestStep` / `gatedCheckStep` imports.

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** the file exists.
- Remove the `Strategy: …` line from `pauseDisplay()` and omit `lastStrategy`, `nextStrategy`, and `finalSpent` when `decisions counts` builds `loopRow.progress` (existing historical `decision-counts` rows still render cleanly without the removed line).

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists.
- Remove `STRATEGIES`, drop `"strategy"` from `RowField`, `ROW_FIELDS` (`build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`, `build-failure-diagnose`, `build-failure-remediate`, `debug-failure-diagnose`, `debug-failure-remediate`), and `CORE_ROW_KEYS`; remove `--strategy` from `steps done` and `steps finish`, remove `fields.Strategy` extraction and `["Strategy", strategy]` tracker-comment forwarding, and update `steps gate` summary text.

#### [MODIFY] `.bkit/core/engine/commands/workflow/issues.ts`

- **Existence Check:** the file exists.
- Remove `strategy: "Strategy"` from `FIELD_LABELS` and remove the `--strategy` flag from `bkit issues comment`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** the file exists.
- Remove `strategy: field(r, "strategy")` from `gapsRemediate` in `buildBlock()` so new build `outcome` rows record `{ group, attempt, verdict }`.

### Workflows, Specialist Prompts & Context Rules

Replaces strategy routing with `repeatTests`-only context, unifies retry instructions with the `BLOCKED —` escape hatch, updates `context=web` to `attempt > 1` or `SOAK`, removes the `Strategy` column from abort handovers, and lowers the agent text-ceiling counts.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- Remove `strategy (STANDARD|PIVOT|FINAL)` from the header `**Status:**` contract.
- In Step 9 (`build-plan-gaps-remediate`), Step 10 sub-step 9-11 (`build-plan-gaps-remediate-holistic`), and Step 13 (`build-failure-diagnose`): drop `--require=strategy`, hold `repeatTests` as `REPEAT_TESTS` only, remove `` `Strategy`: `{STRATEGY}`. `` from subagent `Context:`, add `glob docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md` and `glob docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md` to Step 13 `Read:` so retry diagnoses see earlier build attempts, remove `--strategy={STRATEGY}` from Step 13 `steps finish`, update `Finish` descriptions, and remove `Strategy computed before invocation` gate checkboxes.
- In Step 14 (`build-failure-remediate`): remove the `status route --step=build-failure-diagnose` strategy read, keep the resume `TEST_ATTEMPT` derivation when unheld, remove `` `Strategy`: `{STRATEGY}`. `` from `Context:`, remove `Strategy read before invocation` from Gate 14, and update `Source files modified` on Gate 14 via `workflow-gate-source-modified` to allow `BLOCKED` logged on `FAIL`.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** the file exists.
- Remove `strategy (STANDARD|PIVOT|FINAL)` from the header `**Status:**` contract.
- In Step 6 (`debug-failure-diagnose`): drop `--require=strategy`, hold `repeatTests` as `REPEAT_TESTS` only, remove `` `Strategy`: `{STRATEGY}`. `` from `Context:`, remove `--strategy={STRATEGY}` from `steps finish`, and remove `Strategy computed` from Gate 6.
- In Step 7 (`debug-failure-remediate`) and Gate 8: remove sub-step 1 (`status route` strategy read), remove `` `Strategy`: `{STRATEGY}`. `` from `Context:`, renumber sub-steps 1-2, remove `Strategy read` from Gate 7, and update `Source files modified` on Gates 7 and 8 via `workflow-gate-source-modified` to allow `BLOCKED` logged on `FAIL`.

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-ship.md`

- **Existence Check:** all three files exist.
- Remove `, strategy (STANDARD|PIVOT|FINAL)` from each file's `**Status:**` contract line.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`

- **Existence Check:** the file exists.
- Replace Process step 6 (`Read Strategy...`) with the unified first-attempt vs retry rule: for gaps of tests named in Context `Repeat tests` or gaps an earlier remediation log in this loop already attempted, name why each earlier attempt failed, take a different approach without repeating an earlier one, and **if** the plan or the problem is wrong or the cause lies upstream → append `BLOCKED — Gap {N}: {name / description} — {reason}` and make no speculative edit; for every other gap, apply a targeted fix.
- Remove Process step 10 (`Set Strategy...`), drop `Strategy` from the `steps finish` note and `FAIL` condition, and remove `Strategy: STANDARD | PIVOT | FINAL` from `Output format`.

#### [MODIFY] `.bkit/core/prompts/bkit-debug-failure-diagnose.md`

- **Existence Check:** the file exists.
- Replace Process step 5 (`Read Strategy...`) with the unified first-attempt vs retry rule: when Context names `Repeat tests` or prior diagnosis logs in this loop already attempted the same failure, explain in `Prior Attempts Reviewed` why each earlier attempt failed, answer in `Hypotheses` whether a candidate fix re-applies an earlier commit or debug log without new evidence, do not repeat an earlier attempt, and **if** the plan or the problem is wrong or the root cause lies upstream → write `BLOCKED — {reason}` in `Recommended Remediation` and set `Verdict` = `FAIL`; otherwise run a targeted diagnosis (`Prior Attempts Reviewed` = `None` on a first attempt).
- Remove `Strategy is missing` from `Verdict` `FAIL`.

#### [MODIFY] `.bkit/core/prompts/bkit-debug-failure-remediate.md`

- **Existence Check:** the file exists.
- Remove Process step 5 (`Read Strategy...`), remove `, because the diagnosis already encodes the strategy's framing` on line 84 (`Apply them as written, without reinterpreting them.`), remove Process step 12 (`Set Strategy...`), drop `Strategy` from the `steps finish` note and `FAIL` condition, remove `Strategy: STANDARD | PIVOT | FINAL` from `Output format`, and add explicit handling that a `BLOCKED — {reason}` entry in `Recommended Remediation` logs `BLOCKED — Step {N}: {name / description} — {reason}` without editing source files (`Verdict` = `FAIL`).

#### [MODIFY] `.bkit/core/prompts/bkit-debug-abort-handover.md`

- **Existence Check:** the file exists.
- Update `## Attempt History` in `Output format` to list attempt, what was tried, and why it failed, dropping the `Strategy` column (`Q3=A`).

#### [MODIFY] `.bkit/core/prompts/bkit-utility-compress-markdown.md`

- **Existence Check:** the file exists.
- Remove `` `**Strategy:**`, `` from the example bold field labels list on line 47.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-current.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/prompts/bkit-debug-failure-reproduce.md`, `.bkit/core/prompts/bkit-debug-failure-soak.md`, `.bkit/core/prompts/bkit-ship-conflict-resolve.md`, `.bkit/core/prompts/bkit-ship-deferred-sweep.md`

- **Existence Check:** all seven files exist.
- Change ``records `Strategy` and the summed `Failures` on the step's row when the header holds them`` to ``records the summed `Failures` on the step's row when the header holds it``.

#### [MODIFY] `.bkit/core/.agents/context.md`

- **Existence Check:** the file exists.
- Update the `web` context-fetch trigger on line 34 from ``Use it when `Strategy` = `PIVOT` / `FINAL` or `DEBUG_MODE` = `SOAK`.`` to ``Use it on retry rounds (`attempt` > 1) or when `DEBUG_MODE` = `SOAK`.`` (`Q2=A`).

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists.
- Retire shared strategy clauses (`strategy-from-context`, `strategy-header-set`, `fix-pivot`, `fix-final-rediagnose`, `fix-repeat-tests-scope`, `workflow-strategy-read`, `workflow-strategy-held`, `workflow-strategy-row-held`), update `workflow-status` (making trailing extra fields optional via `{{extra?}}` so `bkit-design.md`, `bkit-plan.md`, `bkit-ship.md`, and `bkit-debug.md` match after dropping `strategy`), `workflow-gate-source-modified` (`Source files modified, or BLOCKED logged on FAIL`), `decision-record-owner-words`, `remediate-verdict-fail`, and `steps-finish-derives` (moving old wordings to `retired` fences), register two replacement shared clauses so `instructions.ts` reports no `unlistedShared` (`SHARED_MIN.workflow = 2`, `SHARED_MIN.prompt = 2`, `NEAR_COPY = 0.8`): a new workflow clause `workflow-repeat-tests-held` (``Hold `repeatTests` as `REPEAT_TESTS`.``, carried by `bkit-build.md` Steps 9/10/13 and `bkit-debug.md` Step 6) and a new prompt clause `fix-retry-blocked` (the unified retry rule plus the `BLOCKED —` escape hatch, carried by `bkit-build-plan-gaps-remediate.md` and `bkit-debug-failure-diagnose.md`); never edit a retired clause such as `workflow-strategy-held` in place, so the `fullyRetired` test keeps passing; update the file-by-file `## Local Instructions` blocks for touched workflows and prompts (including `bkit-utility-compress-markdown.md`), sync `header-bullets` in Task 5 after `.bkit/core/.bkit/workflows.md` updates, and run `pnpm instructions:sync`.

#### [MODIFY] `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** the file exists.
- Update `prompts.ceiling` and `workflows.ceiling` integers directly to match the new lower working-tree word counts while preserving each folder's `reason` string (because `pnpm bkit:text:ceiling lower` reads the staged git index while build task subagents leave edits unstaged, and `agent-text-ceiling.test.ts` fails when working-tree word totals drop below the stored ceilings).

### Catalogs, Documentation & Generated Mirrors

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/pipeline.md`, `.bkit/core/.bkit/comparison.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`

- **Existence Check:** all nine files exist.
- Update workflow status schemas, `status route` / `counters progress` / `steps done|finish|gate` / `issues comment` tables (`pnpm cli:sync`), build/debug step summaries, prompt catalog descriptions (including `.bkit/core/.bkit/prompts.md` line 215 `Final-strategy` and line 269 `/debug` `Standard / Pivot / Final escalation`), `build.gapsRemediate` schema documentation, and `docs/testing.md` test-file descriptions (`counters.test.ts`, `status.test.ts`, `steps.test.ts`, and `workflow-shape.test.ts`) to reflect `repeatTests`-only retry routing without strategy labels.
- Run `pnpm build`, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (populating `docs/capabilities.md` and `DETAILS.md` from the working tree rather than `pnpm bkit:graph:refresh`'s staged-index snapshot), snapshot updates and verification for `.bkit/core/engine/render/__snapshots__/*.none.txt`, `node dist/cli.js upgrade`, and `node dist/cli.js check` so `dist/`, generated capability diagrams, and every rendered host mirror pass drift checks.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `Strategy`, `repeatStrategy`, and `lastDoneStepAllRuns` in `.bkit/core/engine/ledgers/status.ts` | `repeatTests` in `.bkit/core/engine/ledgers/status.ts` | DELETE | `#965` already detects repeated failing tests directly, and `lastDoneStepAllRuns` has zero remaining callers once `status.ts` and `counters.ts` drop strategy carry-forward. |
| `STRATEGIES`, `strategy` route field, `--strategy` CLI flags, and `"strategy"` in `ROW_FIELDS` (`.bkit/core/engine/commands/workflow/status.ts`, `steps.ts`, `issues.ts`) | `repeatTests` on `bkit status route` and `attempt`-only step rows | DELETE | Eliminates mandatory strategy plumbing across workflows, prompts, and tracker comments while keeping historical `status.jsonl` rows readable. |
| `lastStrategy`, `nextStrategy`, and `finalSpent` in `LoopProgress` and `DecisionCountsLoop["progress"]` (`counters.ts`, `decisions.ts`, `ledgers/status.ts`) | Existing `counts`, `gateCounts`, `codeChanged`, `trend`, `trendLine`, and `recommend` fields | DELETE | `finalSpent` had no workflow reader, and Decision Pause recommendations depend on `trend` and `codeChanged`, not strategy labels. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Supersede `907-strategy-labels-go-in-one-pass-after-904` and record `907-fix-loops-drop-strategy-labels` (completed during planning). |
| `.bkit/core/.agents/context.md` | Change `context=web` trigger from `Strategy = PIVOT / FINAL or DEBUG_MODE = SOAK` to `retry rounds (attempt > 1) or when DEBUG_MODE = SOAK` (mirrored to `.agents/context.md` via `upgrade`). |
| `.bkit/core/.bkit/workflows.md` | Remove `strategy`, `nextStrategy`, `lastStrategy`, and `finalSpent` from `status.jsonl`, `status route`, `counters progress`, Build Steps 9/10/13/14, Debug Steps 6/7, and loop-context descriptions (mirrored to `.bkit/workflows.md` via `upgrade`). |
| `.bkit/core/.bkit/cli.md` | Remove `strategy` / `nextStrategy` / `--strategy` from `steps` overview, `counters progress`, `issues comment`, `status route`, and `steps done\|finish\|gate` rows (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/core/.bkit/prompts.md` | Update `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose` (including line 215 `Final-strategy`), `bkit-debug-failure-remediate`, `/debug` orchestrator `Role` (line 269 `Standard / Pivot / Final escalation`, leaving broader `/design` and `/plan` `Role` rewrites tracked under open failure `prompts-orchestrator-table-role-names-agent-work`), `Loop context accumulation`, and `Flat append-only log` rows to remove `Standard / Pivot / Final` and header `Strategy` references (mirrored to `.bkit/prompts.md` via `upgrade`). |
| `.bkit/core/.bkit/jsonl.md` | Update `Shared Blocks` `build.gapsRemediate` shape and example row to `{ group, attempt, verdict }`, noting historical rows may carry `strategy` (mirrored to `.bkit/jsonl.md` via `upgrade`). |
| `.bkit/core/.bkit/pipeline.md` | Remove `Standard → Pivot → Final strategy escalation` and `strategy-aware` wording from `/bkit-build` and `/bkit-debug` tables and diagram (mirrored to `.bkit/pipeline.md` via `upgrade`). |
| `.bkit/core/.bkit/comparison.md` | Replace `strategy escalation` in the `Routing` row with repeat-test retry routing and loop/soak escalation (mirrored to `.bkit/comparison.md` via `upgrade`). |
| `.bkit/instructions.md` | Retire removed strategy clauses, update `workflow-status`, `workflow-gate-source-modified`, `decision-record-owner-words`, `remediate-verdict-fail`, `steps-finish-derives`, and `header-bullets`, update local workflow/prompt instruction blocks, and run `pnpm instructions:sync`. |
| `scripts/gate/bkit-text-ceiling.json` | Lower `prompts.ceiling` and `workflows.ceiling` directly to the new working-tree word totals while preserving each folder's `reason` string. |
| `docs/testing.md` | Update inventory descriptions for `commands/workflow/counters.test.ts`, `commands/workflow/status.test.ts`, `commands/workflow/steps.test.ts`, and `audits/workflows/workflow-shape.test.ts` to reflect `repeatTests`-only routing and `attempt`-only step rows without `nextStrategy`, `strategy`, or `--require=strategy`. |
| `docs/capabilities.md` and `DETAILS.md` | Refresh symbol counts in the generated capability diagrams via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` after engine symbol removal. |

## Rollback Strategy

Code-only — `git revert` sufficient. No database or file-rewrite migration runs on `bkit upgrade`, and pre-upgrade `status.jsonl` and `.bkit/stats.jsonl` files remain untouched on disk. If a revert occurs while a build or debug run started on the new version is mid-flight, re-running or finishing that run on the reverted version would require `strategy` on fix-step rows executed before the revert (`bkit steps gate`).

## Agent Execution Runbook

**Integration shape (advice only):** one PR for all five tasks is fine, and keeping all five tasks in one group ensures the engine's `ROW_FIELDS` table and the workflow / prompt files land together before the group gate runs `steps.test.ts` and `workflow-shape.test.ts`.

**Test-file ownership (the test freeze):** each task's `TEST FIRST` test cases are written by the group's tests step and locked once recorded red (`steps finish` exit 11); other existing tests in those files and test fixtures outside `TEST FIRST` are updated during the code step so every test file passes cleanly.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Drop fix-loop strategy labels across engine, workflows, prompts, and docs

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Replace `repeatStrategy` with `repeatTests` in `ledgers/status.ts` and drop strategy fields from `bkit status route`, `bkit counters progress`, and `bkit decisions counts` / `pauseDisplay` — gaps carried by TASK 6
  - **READ:** `docs/architecture.md`: engine command and ledger boundaries
  - **READ:** `docs/data-schema.md`: `status.jsonl` compatibility rules
  - **READ:** `docs/testing.md`: unit test conventions for `status.test.ts`, `counters.test.ts`, and `decisions.test.ts`
  - **READ:** `fixTestStep` in `.bkit/core/engine/commands/workflow/loops.ts`: fix-loop test-step lookup
  - **UPDATE:** `repeatStrategy` in `.bkit/core/engine/ledgers/status.ts`: replace `repeatStrategy` with `repeatTests(rows, workflow, step, current): string[]` returning only repeated failing test names (retaining `Step["strategy"]` and `Strategy` until Task 3 updates `steps.ts`)
  - **UPDATE:** `lastDoneStepAllRuns` in `.bkit/core/engine/ledgers/status.ts`: delete dead helper once `status.ts` and `counters.ts` stop reading prior-run strategy
  - **UPDATE:** `DecisionCountsLoop` in `.bkit/core/engine/ledgers/status.ts`: remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `progress`
  - **UPDATE:** `STRATEGIES` in `.bkit/core/engine/commands/workflow/status.ts`: remove `STRATEGIES`, remove `"strategy"` from `ROUTE_FIELDS`, remove `strategy` and `nextStrategy` from `route` output and help, remove `lastDoneStepAllRuns` import, and wire `repeatTests` directly
  - **UPDATE:** `LoopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `LoopProgress`, `loopProgress`, and `counters progress` output help, prefix `_fix: string` and drop unused `fixes` while keeping `--fix` accepted on the CLI, and remove unused `repeatStrategy` / `lastDoneStepAllRuns` / `fixTestStep` / `gatedCheckStep` imports
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: remove the `Strategy:` line from `## Progress` and omit `lastStrategy`, `nextStrategy`, and `finalSpent` when writing `decision-counts` rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add the planned tests and update existing `strategy` / `nextStrategy` assertions to `repeatTests`-only while retaining legacy `strategy`-row resume and route coverage
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: add the planned test and update existing `loopProgress` expectations
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the planned test and update `decision-counts` expectations
  - **DONE WHEN:** `repeatTests` in `.bkit/core/engine/ledgers/status.ts` returns `string[]` and `lastDoneStepAllRuns` is removed, `bkit status route` emits `repeatTests` with no `strategy` or `nextStrategy` keys and rejects `--require=strategy`, legacy `status.jsonl` rows carrying `strategy` fold and resume with exit 0, `bkit counters progress` and `bkit decisions counts` emit no `lastStrategy`, `nextStrategy`, or `finalSpent` keys while `--fix` stays accepted, `pauseDisplay` prints no `Strategy:` line (including on legacy `decision-counts` rows), and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route returns repeatTests without strategy or nextStrategy fields` fails on `strategy` or `nextStrategy` still appearing in `status route` output
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route rejects --require=strategy as an unknown field` fails on `--require=strategy` still being accepted instead of exiting with a usage error
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route and status resume read legacy status rows carrying strategy cleanly` fails on `strategy` or `nextStrategy` still being emitted when routing over legacy rows
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loop progress omits lastStrategy, nextStrategy, and finalSpent` fails on `counters progress` JSON still containing `lastStrategy`, `nextStrategy`, or `finalSpent`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` fails on `decision-counts` `loop.progress` containing strategy keys or `## Progress` containing `Strategy:`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Remove fix-loop `Strategy` from workflows, specialist and utility prompts, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md`, lower `scripts/gate/bkit-text-ceiling.json`, and update workflow, notation, and instruction tests — gaps carried by TASK 7
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only, § Workflows Only, § Docs
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection for `context=web`
  - **READ:** `docs/testing.md`: markdown-invariant test conventions
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: drop `strategy` from `**Status:**`, hold `repeatTests` only without `--require=strategy` or `Strategy` in Steps 9, 10, and 13, add `glob docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md` and `glob docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md` to Step 13 `Read:`, drop `--strategy={STRATEGY}` in Step 13 `steps finish`, drop strategy read and `Strategy` in Step 14, remove strategy gate checkboxes, and update Gate 14 `Source files modified` via `workflow-gate-source-modified`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: drop `strategy` from `**Status:**`, hold `repeatTests` only without `--require=strategy`, `--strategy`, or `Strategy` in Step 6, drop Step 7 sub-step 1 strategy read and `Strategy` in Context, remove strategy gate checkboxes, and update Gates 7 and 8 `Source files modified` via `workflow-gate-source-modified`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: remove `, strategy (STANDARD|PIVOT|FINAL)` from `**Status:**`
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: remove `, strategy (STANDARD|PIVOT|FINAL)` from `**Status:**`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: remove `, strategy (STANDARD|PIVOT|FINAL)` from `**Status:**`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: replace `STANDARD / PIVOT / FINAL` with the first-attempt vs retry rule (for `Repeat tests` or previously attempted gaps: name why earlier attempts failed, do not repeat, log `BLOCKED — Gap {N}: … — {reason}` when the plan or problem is wrong) and remove `Strategy` from Process and Output format
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: replace `STANDARD / PIVOT / FINAL` with the first-attempt vs retry rule (`Prior Attempts Reviewed`, no repeat without new evidence, write `BLOCKED — {reason}` in `Recommended Remediation` with `Verdict: FAIL` when the plan or problem is wrong) and remove `Strategy` from `FAIL`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: remove `Strategy` from Process (steps 5 and 12 and line 84 `strategy's framing` wording) and Output format, and log `BLOCKED — Step {N}: … — {reason}` without source edits (`Verdict: FAIL`) when `Recommended Remediation` carries `BLOCKED —`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-abort-handover.md`: drop `Strategy` column from `## Attempt History` (`attempt`, what was tried, why it failed)
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-compress-markdown.md`: remove `` `**Strategy:**`, `` from the example bold field labels list on line 47
  - **UPDATE:** `.bkit/core/.agents/context.md`: change `web` context-fetch trigger on line 34 to retry rounds (`attempt` > 1) or when `DEBUG_MODE` = `SOAK`
  - **UPDATE:** `.bkit/instructions.md`: retire removed strategy clauses, add the replacement shared clauses `workflow-repeat-tests-held` and `fix-retry-blocked` (required by `SHARED_MIN` in `.bkit/core/engine/tools/instructions.ts:90-95,916-940`), update `workflow-status` (`{{extra?}}`), `workflow-gate-source-modified` (`Source files modified, or BLOCKED logged on FAIL`), `decision-record-owner-words`, `remediate-verdict-fail`, and `steps-finish-derives`, update local workflow/prompt instruction blocks (including `bkit-utility-compress-markdown.md`), and run `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-current.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-deferred-sweep.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: edit `prompts.ceiling` and `workflows.ceiling` directly to the new working-tree word counts while preserving each folder's `reason` string
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three planned tests covering workflow `repeatTests` routing, prompt retry + `BLOCKED —` rules, and `.bkit/core/.agents/context.md` `web` trigger, replacing `status route --require=strategy` assertions
  - **UPDATE:** `.bkit/core/engine/audits/workflows/prompt-notation.test.ts`: add the planned test and remove `STANDARD`, `PIVOT`, and `FINAL` from the vocabulary set
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: add the planned test and update the `fullyRetired` clause list
  - **DEPENDS ON:** 1
  - **DONE WHEN:** no workflow or prompt declares or passes a fix-loop `Strategy` header, `Context:` field, `Strategy` table column, `--strategy`, `--require=strategy`, or `STANDARD` / `PIVOT` / `FINAL` strategy token, `.bkit/core/.agents/context.md` triggers `web` on `attempt > 1` or `DEBUG_MODE = SOAK` without strategy labels, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/prompt-notation.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` fails on workflow lines still referencing fix-loop `Strategy`, `--strategy`, or `--require=strategy`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy` fails on prompts still declaring a `Strategy` header or column or lacking the retry and `BLOCKED —` rules
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `context.md triggers web block on retry rounds or SOAK without strategy labels` fails on `.bkit/core/.agents/context.md` still gating `web` on `Strategy`, `PIVOT`, or `FINAL` instead of `attempt > 1` or `DEBUG_MODE = SOAK`
    - `.bkit/core/engine/audits/workflows/prompt-notation.test.ts` `prompt notation excludes retired STANDARD, PIVOT and FINAL tokens` fails on `STANDARD`, `PIVOT`, or `FINAL` remaining in prompts or the closed-vocabulary allowlist
    - `.bkit/core/engine/tools/instructions.test.ts` `retired strategy clauses stay recorded and synced carriers match instructions.md` fails on retired strategy clauses missing from `fullyRetired` or out-of-sync prompt/workflow carriers

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Remove `--strategy`, header `Strategy`, and `Step["strategy"]` from `steps.ts` and `ledgers/status.ts`, and update step and workflow integration tests
  - **READ:** `docs/architecture.md`: CLI command boundaries
  - **READ:** `docs/security.md`: CLI flag validation rules
  - **READ:** `docs/testing.md`: unit and integration test rules
  - **UPDATE:** `Step` in `.bkit/core/engine/ledgers/status.ts`: remove `strategy` property from `Step` and delete `Strategy` type alias while keeping `fold` permissive on legacy rows
  - **UPDATE:** `ROW_FIELDS` in `.bkit/core/engine/commands/workflow/steps.ts`: remove `STRATEGIES`, remove `"strategy"` from `RowField`, `ROW_FIELDS`, and `CORE_ROW_KEYS`, remove `--strategy` from `steps done` and `steps finish`, and drop header `Strategy` extraction and comment forwarding
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add the planned test, drop `agentWritesStrategy` / `--strategy` from `workflowRowFields`, and remove `Strategy:` headers from remediate test stubs
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: add the planned integration test and remove `STRATEGY` and `Strategy: STANDARD` from the simulated debug workflow harness
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: code step — remove `Strategy: STANDARD` from mock remediate artifact header
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: code step — replace the `--require=strategy` continuation line (`:168-169`) with a retained route field such as `--require=verdict` (never delete the line, and keep the `flags: ["step", "require"]` assertion at `:189` valid) while keeping legacy `strategy: "STANDARD"` row fixtures readable
  - **READ:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: verify closed `ship-failure-diagnose-invoked-without-strategy` regression guard remains green
  - **READ:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures and `ship-failure-diagnose-invoked-without-strategy` guard continue passing
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures continue summarising cleanly
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures continue summarising cleanly
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `Step["strategy"]` and `Strategy` are removed from `.bkit/core/engine/ledgers/status.ts`, `bkit steps done` and `bkit steps finish` reject `--strategy` and require no `Strategy` header, `bkit steps gate` requires `attempt` without `strategy` on fix and diagnose steps, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps gate requires no strategy on fix or diagnose rows and steps done/finish reject --strategy` fails on `ROW_FIELDS` still requiring `strategy` or `--strategy` still being accepted
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `debug workflow completes diagnosis and remediation without Strategy flags or row fields` fails on `steps finish` invocations or `status.jsonl` `step-done` rows still carrying `--strategy` or `strategy`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Remove `--strategy` from `bkit issues comment` and `strategy` from `run-facts.ts` `gapsRemediate` — gaps carried by TASK 8
  - **READ:** `docs/architecture.md`: tracker comment and telemetry boundaries
  - **READ:** `docs/testing.md`: unit test conventions for `issues.test.ts` and `run-facts.test.ts`
  - **READ:** `.bkit/jsonl.md`: `build.gapsRemediate` shared block contract
  - **READ:** `BuildBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: permissive `gapsRemediate` array validation for historical stats rows
  - **UPDATE:** `FIELD_LABELS` in `.bkit/core/engine/commands/workflow/issues.ts`: remove `strategy` label mapping and remove `--strategy` flag from `issues comment`
  - **UPDATE:** `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: omit `strategy` from `gapsRemediate` entries
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: add the planned test and remove `--strategy` from step-comment assertions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: add the planned test and update `gapsRemediate` expectations to `{ group, attempt, verdict }`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit issues comment` rejects `--strategy` (exit 2) and formats step comments without `Strategy`, `buildBlock` omits `strategy` on `gapsRemediate` entries, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `issues comment rejects the removed --strategy flag` fails on `bkit issues comment` still accepting `--strategy`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock omits strategy from gapsRemediate entries` fails on `gapsRemediate` entries still carrying `strategy`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Update `.bkit` catalogs and `docs/testing.md`, sync CLI and instruction catalogs, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors — gaps carried by TASK 9
  - **READ:** `docs/architecture.md`: `dist/` and host-mirror regeneration rules
  - **READ:** `docs/technology.md`: build, formatting, prose-lint, and table-check conventions
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.test.ts`: `none`-tracker workflow snapshot verification
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: remove `strategy`, `nextStrategy`, `lastStrategy`, and `finalSpent` from `status.jsonl`, `status route`, `counters progress`, Build Steps 9/10/13/14, Debug Steps 6/7, and loop-context sections, including the retired `STANDARD → PIVOT → FINAL` ladder text at `:1022` (§ Decision Pause → `Fixer reads the answer`) and `:1075` (§ `/bkit-debug` → `Ladder + cutover`)
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` and update prose (`Step endings`) to remove `--strategy`, `strategy`, and `nextStrategy`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: remove `Standard / Pivot / Final`, `Final-strategy`, and header `Strategy` references from `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose` (line 215), `bkit-debug-failure-remediate`, `/debug` orchestrator `Role` (line 269), `Loop context accumulation`, and `Flat append-only log`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: update `build.gapsRemediate` shape and example to `{ group, attempt, verdict }`
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: replace `Standard → Pivot → Final` and `strategy-aware` descriptions with repeat-test retry routing
  - **UPDATE:** `.bkit/core/.bkit/comparison.md`: replace `strategy escalation` description in the `Routing` row with repeat-test retry routing
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `counters.test.ts`, `status.test.ts`, `steps.test.ts`, and `workflow-shape.test.ts`
  - **UPDATE:** `.bkit/instructions.md`: sync `header-bullets` and catalog copies via `pnpm instructions:sync` after `.bkit/core/.bkit/*.md` updates
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `DETAILS.md`: refresh embedded capability diagram symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh register`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `steps finish` runs `bkit:generate` (`pnpm bkit:graph:refresh`, a staged-index snapshot; `.bkit/core/engine/commands/workflow/steps.ts:1727-1757`) before the Group 1 commit and can revert the unstaged `docs/capabilities.md` and `DETAILS.md` edits to pre-removal counts, so after the Group 1 commit lands `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` is re-run and any resulting diff is committed before pre-push or CI, and `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, `pnpm bkit:test:file .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts`, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`, `pnpm bkit:text:ceiling check`, and `node dist/cli.js upgrade` succeed; `node dist/cli.js check` exits 0 with no `DRIFT DETECTED` output; and `pnpm bkit:gate:static` passes
  - **TEST FIRST:** n/a — documentation, generated catalogs, compiled `dist/` output, and regenerated host mirrors and render snapshots

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Take over locked planned test defects and verify static gate

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Rewrite locked planned test fixture in `decisions.test.ts` to use valid decision-file syntax
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/build-plan-verify-1-2.md`: Task 1 gap details
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: rewrite `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` to use valid decision-file syntax (`Question: VERIFY_GAPS`, `From: verify`, `Pause step: 8`, `Plan: ...`, `Group: 1`, `Verify attempt: 2`, `**Q2 — ...:**`, `A) ...`, `Recommended: ...`, `Default if unanswered: ...`) instead of invalid `Gate: verify` / `## Q2` / `- **A)` so `decisions counts` and `pauseDisplay` run and assert omission of `lastStrategy`, `nextStrategy`, `finalSpent`, and `Strategy:`
  - **DONE WHEN:** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` fails on invalid decision-file syntax or strategy fields appearing in `decision-counts` / `pauseDisplay`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Widen workflow-shape test slice window in `workflow-shape.test.ts` to cover Step 9 sub-step 3 Context
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/build-plan-verify-1-2.md`: Task 2 gap details
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: widen the window in `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` from 1500 chars to the step section (or >= 4000 chars) so Step 9 sub-step 3 Context (`Repeat tests`) is included
  - **DONE WHEN:** `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` fails on workflow lines still referencing fix-loop `Strategy`, `--strategy`, or `--require=strategy` or omitting `Repeat tests`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Narrow `block.gapsRemediate` in `run-facts.test.ts` to clear `TS18048` under `tsconfig.test.json`
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/build-plan-verify-1-2.md`: Task 4 gap details
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: narrow `block.gapsRemediate` (`block.gapsRemediate![0]!` or `expect(block.gapsRemediate).toBeDefined()`) in `buildBlock omits strategy from gapsRemediate entries` so `pnpm bkit:typecheck:tests` (`tsc -p tsconfig.test.json`) exits 0
  - **DONE WHEN:** `pnpm bkit:typecheck:tests` and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/run-facts.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock omits strategy from gapsRemediate entries` fails on `TS18048` or `gapsRemediate` entries carrying `strategy`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Verify `pnpm bkit:gate:static` passes once Task 8 clears `pnpm bkit:typecheck:tests`
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/build-plan-verify-1-2.md`: Task 5 gap details
  - **DEPENDS ON:** 8
  - **DONE WHEN:** `pnpm bkit:gate:static`, `pnpm bkit:graph:check`, `pnpm bkit:text:ceiling check`, and `node dist/cli.js check` exit 0
  - **TEST FIRST:** n/a — static gate verification after Task 8 takeover

<!-- bkit:task 9 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** A `BLOCKED —` retry with zero source edits after an earlier partial fix (`5 → 2 → 2`) still reports `trend: "closing"`, bypassing Decision Pause and auto-entering Debug SOAK
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:507` · **Round:** 1
  - **DONE WHEN:** `loopProgress()` in `.bkit/core/engine/commands/workflow/counters.ts` also checks whether source files changed between the immediately preceding same-scope / same-gate-state round (`prev`) and `last` when 3+ comparable rounds exist: if git confirms zero source edits on the latest round (`prev.parentSha..last.parentSha` clean over `SOURCE_PATHS`), `codeChanged` reports `false` and `trend` reports `"stuck"` (`recommend: "stop"`, with `trendLine` stating no source code changed) unless `last > first` (`"worse"`), so `bkit decisions counts --loop=fix|soak` sets `askNow: true` and `/bkit-build` Step 12 enters Decision Pause (aligning with `.bkit/core/.bkit/workflows.md` § Progress report and `#907` Success Criterion 2 / Process Sketch / Out of Scope row 1), and `pnpm build` / `node dist/cli.js upgrade` keep `dist/` and catalogs synced.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports stuck when the latest round makes no source change after an earlier closing round` fails on `loopProgress` comparing only `first.parentSha` to `last.parentSha` and returning `codeChanged: true`, `trend: "closing"`, `recommend: "try-again"` for a 3-round `[5, 2, 2]` sequence whose second fix round made zero source edits
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=soak returns askNow true when the second fix round made no source change after an earlier closing round` fails on `debugLoopQuestion` returning `askNow: false` and `trend: "closing"` instead of pausing at Loop Question after a zero-source-edit `BLOCKED —` retry

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Build Step 14 traps subagent invocation minting and `APPROVED_SENSITIVE` loading under a resume-only `TEST_ATTEMPT` guard, skipping `--agent` decision attribution and sensitive-file approvals on normal and `TESTS_LOOP` runs
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:1235` · **Round:** 1
  - **DONE WHEN:** In `.bkit/core/workflows/bkit-build.md` Step 14 (`Failure Remediate`), both `Hold invocation of "{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate as INVOCATION.` and `Hold as APPROVED_SENSITIVE ... or empty when none.` run unconditionally outside the `**If** TEST_ATTEMPT is not held (resumed into this step) →` guard — preserving `docs/security.md` § Input validation writer attribution (`decidedByWriter` in `.bkit/core/engine/ledgers/telemetry.ts` and the owner-decision protection in `.bkit/core/engine/commands/workflow/ledgers.ts`) and `.agents/rules.md` § Sensitive files on both normal Step 12→13→14 runs and `TESTS_LOOP` `Fix now` → Step 14 routes (preventing skipped/stale `INVOCATION` or reuse of an orchestrator invocation that attributes subagent decision rows as `decided.by = "owner"`, and preventing skipped/stale `APPROVED_SENSITIVE`) — rendered snapshots and all five host mirrors match, and both audit tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `build Step 14 mints the subagent invocation unconditionally outside the resume-only TEST_ATTEMPT guard` fails on Step 14 sub-step 1 starting with a resume-only TEST_ATTEMPT guard while enclosing status invocation for bkit-debug-failure-remediate
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard` fails on Step 14 sub-step 1 starting with a resume-only TEST_ATTEMPT guard while enclosing APPROVED_SENSITIVE calculation

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** `repeatTests()` leaks prior-run failures into a new active run when `current` is omitted (`build-failure-diagnose` / `debug-failure-diagnose`) and coerces `attempt: null` or `""` to `0`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/status.ts:1307` · **Round:** 1
  - **DONE WHEN:** `repeatTests()` in `.bkit/core/engine/ledgers/status.ts` checks `latest.run !== run` unconditionally (returning `[]` whenever a newer `workflow-started` opened an active run with no `test-run` row yet, whether or not `current` is passed, while still supporting synthetic logs with no `workflow-started` row where `run === 0`), and validates `current` with strict numeric equality (`typeof latest.attempt !== "number" || latest.attempt !== current`) instead of `Number(latest.attempt) !== current` so `null`, `""`, or `false` never match `current === 0` (matching `.bkit/core/.bkit/workflows.md` § Routing state), with `dist/` rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route returns empty repeatTests for build-failure-diagnose and debug-failure-diagnose when the active run has no test-run row` fails on `repeatTests` skipping `latest.run !== run` when `current` is `undefined` and returning prior-run failures as current repeats
    - `.bkit/core/engine/ledgers/status.test.ts` `repeatTests ignores null or empty attempt when current is 0 and returns empty when latest test-run belongs to an earlier run` fails on `Number(null) === 0` matching `current === 0` and on `latest.run !== run` being bypassed when `current` is omitted

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** `bkit-debug-failure-diagnose` Step 16 omits `BLOCKED —` from its `FAIL` verdict rule, overwriting Step 5's `Verdict: FAIL` with `CONCERNS` on a flawed-plan or upstream retry
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md:118` · **Round:** 1
  - **DONE WHEN:** `.bkit/instructions.md` and `.bkit/core/prompts/bkit-debug-failure-diagnose.md` Step 16 include `Recommended Remediation` carrying `BLOCKED —` in the `FAIL` verdict condition so sequential execution preserves Step 5's `Verdict: FAIL` (matching Plan Edge Cases row 3 and `.bkit/core/.bkit/prompts.md` § Debug Phase), with `pnpm instructions:sync`, `scripts/gate/bkit-text-ceiling.json` (if tightened), and `node dist/cli.js upgrade` synced cleanly.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation` fails on Step 16's `FAIL` line omitting `BLOCKED —` in `Recommended Remediation`, contradicting Step 5

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** Round-level `If / Else` in `bkit-build-plan-gaps-remediate` Step 6 and `bkit-debug-failure-diagnose` Step 5 drops per-item retry scoping for brand-new items on mixed rounds
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:94` · **Round:** 1
  - **DONE WHEN:** Step 6 of `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, Step 5 of `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, and their synced clauses in `.bkit/instructions.md` explicitly apply the retry rule (why earlier attempts failed, different approach, `BLOCKED —` when the plan or problem is wrong) only to items named in `Repeat tests` or already attempted in an earlier log of the loop, while applying targeted first-attempt fixing or diagnosis to every other (brand-new) gap or failing test in a mixed round (restoring `#963` scoping and matching Plan Edge Cases rows 1–2, Plan Assumption 3, and `.bkit/core/.bkit/prompts.md` § Build Phase), with `pnpm instructions:sync` and `node dist/cli.js upgrade` synced cleanly.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds` fails on Step 6 of `bkit-build-plan-gaps-remediate.md` and Step 5 of `bkit-debug-failure-diagnose.md` applying a round-level `If / Else` without per-item scoping for brand-new items in a mixed round

<!-- bkit:task 14 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** Crafted `parentSha` in `status.jsonl` injects `git diff` options in `loopProgress()` to silently create or truncate arbitrary writable files or crash on NUL bytes
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:512` · **Round:** 2
  - **DONE WHEN:** `sourceChanged()` in `.bkit/core/engine/commands/workflow/counters.ts` enforces a runtime string type-guard and strict hex commit SHA allowlist (`typeof sha === "string" && /^[0-9a-f]{7,64}$/i.test(sha)`, matching `.bkit/core/engine/commands/workflow/open-decision.ts:775` and `docs/security.md` § Trust boundaries / § Shell Injection) on both `fromSha` and `toSha` before invoking `runGit` for both `first..last` and `prev..last`, returning `null` without spawning `git` when either value is non-string, option-like, or non-hex (preventing arbitrary file creation or truncation via `git diff` options and uncaught `TypeError` on NUL bytes while keeping existing non-hex fixture tests returning `codeChanged: null`), with `pnpm build` updating `dist/commands/workflow/counters.js`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress rejects option-like and NUL-bearing parentSha values without invoking git` fails on `sourceChanged` passing unvalidated `first.parentSha` and `prev.parentSha` values to `git diff`, which truncates an existing file via a git output flag (returning `codeChanged: false` instead of `null`) and throws `TypeError` on a NUL byte in `parentSha`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** Section-wide `BLOCKED —` guard in `bkit-debug-failure-remediate` Step 5 suppresses concrete fixes in mixed rounds and lacks a skip-to-next-remediation clause
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-debug-failure-remediate.md:80` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/prompts/bkit-debug-failure-remediate.md` Step 5 scopes the `BLOCKED —` guard to the current remediation step inside `Recommended Remediation` (not the whole section), states to skip applying it with no source edit for that step, appends `BLOCKED — Step {N}: {name / description} — {reason}`, and advances via `and take the next remediation` (matching the sibling guards on lines 83–84; Step 11 still sets `Verdict = FAIL` whenever any step ends `BLOCKED`, and a pure-`BLOCKED` round still makes zero source edits so `loopProgress` halts as `stuck`), with `.bkit/instructions.md` and generated host mirrors refreshed via `pnpm bkit:generate`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation` fails on line 80 checking the whole `Recommended Remediation` section with a global `edit no source files` directive and no `take the next remediation` clause

<!-- bkit:task 16 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Take over instructions.test.ts timeout option under V8 coverage

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Pass `CORPUS_CASE` timeout option to whole-corpus test `retired strategy clauses stay recorded and synced carriers match instructions.md` in `instructions.test.ts`
  - **READ:** `docs/plans/202612/logs/907-fix-loops-drop/run-tests-2.md`: Step 12 V8 coverage timeout at `instructions.test.ts:2429`
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: pass `CORPUS_CASE` (defined at line 59) as the second argument to `it("retired strategy clauses stay recorded and synced carriers match instructions.md", CORPUS_CASE, () => {` at line 2429 with zero assertion changes
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions.test.ts:2429` passes `CORPUS_CASE` with identical assertions and `pnpm bkit:test:file .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `retired strategy clauses stay recorded and synced carriers match instructions.md` fails on omitting `CORPUS_CASE` timeout under V8 coverage or out-of-sync retired strategy clauses

<!-- bkit:task 17 end -->

<!-- bkit:group 5 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass with zero drift, and `pnpm bkit:text:ceiling check` and `pnpm bkit:graph:check` exit 0.
- [ ] **Engine Unit Tests (`status.test.ts`, `counters.test.ts`, `decisions.test.ts`, `steps.test.ts`, `issues.test.ts`, `run-facts.test.ts`, `status-holes.test.ts`, `step-table.test.ts`, `ship-invariants.test.ts`):** verify `repeatTests`-only routing, legacy `strategy`-row readability, removal of `lastDoneStepAllRuns` and `lastStrategy` / `nextStrategy` / `finalSpent`, and rejection of `--strategy` and `--require=strategy`.
- [ ] **Workflow, Prompt, Catalog & Ceiling Invariants (`workflow-shape.test.ts`, `prompt-notation.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `cli-doc.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`):** verify zero fix-loop `Strategy` / `STANDARD` / `PIVOT` / `FINAL` references in workflows and prompts, `.agents/context.md` `web` trigger on `attempt > 1` or `SOAK`, synced `.bkit/instructions.md` and `.bkit/core/.bkit/cli.md` carriers, lowered agent text ceilings, and deterministic `.none.txt` render baselines.
- [ ] **Workflow Integration (`debug-ci-evidence.integration.test.ts`, `planned-test-lock.integration.test.ts`):** verify end-to-end debug CI diagnosis + remediation and build holistic gap remediation succeed without `Strategy` headers or flags.
- [ ] **Build Configuration:** `tsconfig.json` and `tsconfig.test.json` keep test-only files excluded from `dist/`, verified by `pnpm bkit:check:dist`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 — Scratch-consumer dogfood:** Run `pnpm build`, install `node dist/cli.js install --claude --codex --cursor --antigravity --opencode` in a temporary directory, and confirm the rendered `bkit-build`, `bkit-debug`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-abort-handover`, and `.agents/context.md` files contain zero `STANDARD` / `PIVOT` / `FINAL` strategy labels and pass `node dist/cli.js check`.
- [ ] **Step 2 — Pre-upgrade resume smoke:** Run `node dist/cli.js status resume --workflow=build --file=docs/plans/202611/logs/891-build-gate-stuck/status.jsonl` and `node dist/cli.js status route --workflow=build --step=build-plan-gaps-remediate --group=1 --file=docs/plans/202611/logs/891-build-gate-stuck/status.jsonl` against a committed historical log containing `STANDARD` and `PIVOT` rows, confirming exit 0 and `repeatTests` output with no `strategy` or `nextStrategy` fields.
