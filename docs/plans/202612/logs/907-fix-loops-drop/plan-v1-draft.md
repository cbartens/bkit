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
- #906 — Fetch Context: agents pick the search terms and log queries (open) — https://github.com/cbartens/bkit/issues/906
- #963 — Fix loops: retry only when the same test fails again (closed) — https://github.com/cbartens/bkit/issues/963
- #965 — Build fix loop: one engine-decided rule for resume, skip and re-test (closed) — https://github.com/cbartens/bkit/issues/965
- #1067 — Engine writes the fix strategy and checks that code steps changed code (open) — https://github.com/cbartens/bkit/issues/1067
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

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
| `status route` returns `repeatTests` across runs and groups without emitting `strategy` or `nextStrategy`, and rejects `--require=strategy` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| Pre-upgrade `status.jsonl` rows carrying `strategy` (`STANDARD`, `PIVOT`, or `FINAL`) fold, route, and resume cleanly without error | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| `bkit counters progress` computes counts, `codeChanged`, `trend`, `trendLine`, and `recommend` without `lastStrategy`, `nextStrategy`, or `finalSpent` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `bkit decisions counts` and `pauseDisplay` omit `lastStrategy`, `nextStrategy`, `finalSpent`, and the `Strategy:` progress line while rendering legacy `decision-counts` rows cleanly | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit steps gate` requires only `attempt` (and `scope` where applicable) on fix and diagnose rows, and `steps done` / `steps finish` reject `--strategy` and require no `Strategy` header | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 3 |
| `bkit issues comment` formats step comments without `--strategy` and rejects `--strategy` | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` | 3 |
| `buildBlock` in `run-facts.ts` records `gapsRemediate` rounds as `{ group, attempt, verdict }` without a `strategy` key | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 3 |
| No workflow references `Strategy`, `--strategy`, or `--require=strategy`, and all four fix-loop route sites hold `repeatTests` and pass `Repeat tests` when non-empty | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Fix and handover prompts carry no `Strategy` header or column, enforce the retry + `BLOCKED —` rule, and exclude retired `STANDARD`, `PIVOT`, and `FINAL` vocabulary | Unit | `.bkit/core/engine/audits/workflows/prompt-notation.test.ts` | 4 |
| Retired strategy clauses in `.bkit/instructions.md` are recorded as `fullyRetired` and synced carriers match `.bkit/instructions.md` with zero drift | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 4 |
| Debug CI-evidence workflow simulation completes diagnosis and remediation rounds without `Strategy` in context or headers | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 4 |
| Upgraded checkout passes `bkit check`, render snapshot checks, and prose/table static checks across all host mirrors | Static | `.bkit/core/engine/render/trackers.test.ts` | 5 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit status route` | Removes JSON keys `strategy` and `nextStrategy`, and removes `strategy` from `--require` (`--require=strategy` exits 2); keeps `repeatTests` | `.bkit/core/workflows/bkit-build.md` (Steps 9, 10, 13, 14) and `bkit-debug.md` (Steps 6, 7) | Workflows are updated in the same change; `status route` is `use: workflow` (internal). |
| `bkit counters progress` and `bkit decisions counts` | Removes `lastStrategy`, `nextStrategy`, and `finalSpent` from JSON output and `decision-counts` `loop.progress`, and drops the `Strategy:` line from Decision Pause `## Progress` | `bkit-build.md` Step 12 and Decision Pause | Build Step 12 reads only `trend`; `pauseDisplay()` ignores legacy strategy fields on pre-upgrade `decision-counts` rows. |
| `bkit steps done`, `bkit steps finish`, `bkit steps gate`, and `bkit issues comment` | Removes `--strategy` flag (exits 2), drops `Strategy:` header parsing and requirement, and removes `"strategy"` from `ROW_FIELDS` | `bkit-build.md`, `bkit-debug.md`, and fix/remediate prompts | Updated together in Group 1; historical `status.jsonl` rows carrying `strategy` still pass `fold()`, `steps gate`, `status resume`, and `workflows summary`. |
| `bkit-build-plan-gaps-remediate` and `bkit-debug-failure-remediate` output headers | Removes `Strategy: STANDARD \| PIVOT \| FINAL` above `<!-- verdict:end -->` | `bkit steps finish --agent=…` | `steps finish` reads prompt headers dynamically and no longer expects `Strategy`. |
| `bkit-debug-abort-handover` `## Attempt History` | Drops the `Strategy` column (`attempt`, what was tried, why it failed) | Humans reading abort handover reports | Approved in `Q3=A`; attempt numbers already distinguish first attempts from retries. |
| `outcome.build.gapsRemediate` (`run-facts.ts`) | Emits `{ group, attempt, verdict }` without `strategy` | `.bkit/stats.jsonl` readers (`telemetry.ts`, `bkit-harvest.mjs`) | `telemetry.ts` validates `Array<Record<string, unknown>>`, and `bkit-harvest.mjs` already handles missing `strategy` via `g.strategy ?? "?"`. |
| `.bkit/core/engine/ledgers/status.ts` internal API | Replaces `repeatStrategy()` + `Strategy` type with `repeatTests(): string[]` | `commands/workflow/status.ts` and `counters.ts` | Internal engine export updated across all callers in Tasks 1-2. |

**Naming review:** `repeatTests` matches the existing `bkit status route` output property (`repeatTests`) and workflow `Context:` field (`Repeat tests`).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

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

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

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

None.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Close open deferral `911-ship-strategy-field-removal-via-907` (`Remove the Strategy field from the build and debug fix loops`) | `docs/deferrals.jsonl` key `911-ship-strategy-field-removal-via-907` | All build and debug strategy-label plumbing removed by Tasks 1-5 | Keep for `/bkit-ship` Step 5 (`@bkit-ship-deferred-sweep`) or `/bkit-utility-update-deferrals` once `#907` lands (`@bkit-plan-generate` mirrors `Exempt` deferrals only, not closes). |
| Engine check that code steps changed code (`#1067`) | `#1067 — Engine writes the fix strategy and checks that code steps changed code` | `steps.ts`, `status.ts`, `bkit-build.md`, and `bkit-debug.md` | Keep separate; land `#907` before `#1067` and drop `#1067`'s strategy-writing slice. |
| Agent-chosen search terms and log queries in Fetch Context (`#906`) | `#906 — Fetch Context: agents pick the search terms and log queries` | `.bkit/core/.agents/context.md` `context=web` block rules | Keep separate; `#907` updates only the `web` trigger condition (`attempt > 1` or `DEBUG_MODE = SOAK`). |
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
- [ ] **Project Context:** active `docs/knowledge.jsonl`, `docs/decisions.jsonl` (`907-strategy-labels-go-in-one-pass-after-904`), `docs/failures.jsonl` (`ship-failure-diagnose-invoked-without-strategy`), and `docs/deferrals.jsonl` (`911-ship-strategy-field-removal-via-907`) rows are read.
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
| Testing | `docs/testing.md` | yes — tier selection (`Static`, `Unit`, `Integration`) and inventory rows for `counters.test.ts`, `status.test.ts`, and `workflow-shape.test.ts` | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, lines 792-793 and 951-989 | covered | Inventory descriptions on lines 792-793, 951, and 989 still name `nextStrategy` / `--require=strategy`; update `docs/testing.md` in Task 5. |
| Data schema & ledgers | `docs/data-schema.md` | yes — `status.jsonl` and `.bkit/stats.jsonl` (`outcome.build.gapsRemediate`) schemas and upgrade migrations | `docs/data-schema.md` § Checkout records; `.bkit/jsonl.md` § Shared Blocks; `docs/migrations.md` § Migrations | covered | `.bkit/core/.bkit/jsonl.md` still lists `strategy` in `build.gapsRemediate`; update `.bkit/core/.bkit/jsonl.md` in Task 5 (no `docs/migrations.md` row needed because old rows remain read-compatible). |
| Workflows, prompts & CLI catalogs | `.bkit/workflows.md` | yes — canonical catalogs for workflows, prompts, CLI flags, and `.agents/context.md` | `.bkit/core/.bkit/workflows.md` § Status, § Routing state, § `/bkit-build`, § `/bkit-debug`; `.bkit/core/.bkit/prompts.md`; `.bkit/core/.bkit/cli.md`; `.bkit/core/.agents/context.md` § Context Fetch | covered | Catalogs and `.agents/context.md` still document `STANDARD` / `PIVOT` / `FINAL`, `nextStrategy`, `finalSpent`, and `--strategy`; update in Tasks 4 and 5. |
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
| Detect repeated failing tests across attempts without emitting strategy labels | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n 'repeatStrategy\|nextStrategy' -- .bkit/core/engine/`; `docs/capabilities.md` § Register | `repeatStrategy()` in `ledgers/status.ts` and `route()` in `commands/workflow/status.ts` already compute `repeatTests` alongside `strategy` | EXTEND | Replace `repeatStrategy()` with `repeatTests(): string[]` and remove `strategy`, `nextStrategy`, `STRATEGIES`, and `ROUTE_FIELDS` `"strategy"` from `status.ts`. |
| Report fix-loop progress and Decision Pause summaries without strategy fields | `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'lastStrategy\|nextStrategy\|finalSpent' -- .bkit/core/engine/` | `loopProgress()` in `counters.ts` and `pauseDisplay()` / `decisions counts` in `decisions.ts` | EXTEND | Drop `lastStrategy`, `nextStrategy`, and `finalSpent` from `LoopProgress`, `decision-counts` `loop.progress`, and the `## Progress` display lines. |
| Write and gate fix/diagnose step rows, tracker comments, and build facts without `strategy` | `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/issues.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep -n -i 'strateg' -- .bkit/core/engine/commands/workflow/` | `ROW_FIELDS`, `steps done`, `steps finish` in `steps.ts`; `FIELD_LABELS` and `issues comment` in `issues.ts`; `buildBlock()` in `run-facts.ts` | EXTEND | Remove `"strategy"` from `RowField`, `ROW_FIELDS`, `CORE_ROW_KEYS`, `--strategy` flags, header `Strategy` extraction, comment `FIELD_LABELS`, and `gapsRemediate` mapping. |
| Route build and debug fix loops on `repeatTests` alone, apply the retry + `BLOCKED —` rule in prompts, gate `context=web` on `attempt > 1` or `SOAK`, drop handover `Strategy`, and retire shared strategy clauses | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `.bkit/core/prompts/bkit-debug-failure-diagnose.md`, `.bkit/core/prompts/bkit-debug-failure-remediate.md`, `.bkit/core/prompts/bkit-debug-abort-handover.md`, `.bkit/core/.agents/context.md`, `.bkit/instructions.md` | `git grep -l -i 'strateg\|PIVOT\|FINAL' -- .bkit/core/workflows/ .bkit/core/prompts/ .bkit/core/.agents/ .bkit/instructions.md` | Existing fix-loop steps in `bkit-build.md` (Steps 9, 10, 13, 14) and `bkit-debug.md` (Steps 6, 7), the four fix/handover prompts, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md` shared clauses | EXTEND | Update the existing workflow steps, prompt `Process` / `Output format` sections, `context=web` rule, and `.bkit/instructions.md` shared clauses (`pnpm instructions:sync`) in place. |
| Synchronise documentation, capability register, compiled CLI, render snapshots, and host mirrors | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/pipeline.md`, `.bkit/core/.bkit/comparison.md`, `docs/testing.md`, `docs/capabilities.md` | `git grep -l -i 'strateg\|PIVOT\|FINAL\|finalSpent' -- .bkit/core/.bkit/ docs/testing.md` | Existing `.bkit/core/.bkit/*.md` catalogs, `docs/testing.md`, `docs/capabilities.md`, `pnpm cli:sync`, `pnpm build`, `pnpm bkit:graph:refresh`, and `cli.ts upgrade` | EXTEND | Update catalog and testing docs in place, sync CLI docs, rebuild `dist/`, refresh `docs/capabilities.md` and `.none.txt` render snapshots, and run `upgrade` to re-render all installed host copies. |

## Architecture & Component Changes

Edits apply only to canonical sources under `.bkit/core/` and project-owned `docs/testing.md`; compiled `dist/`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, and installed mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are regenerated via `pnpm build` and `pnpm exec tsx .bkit/core/engine/cli.ts upgrade`.

**Ledger rows:** `907-strategy-labels-go-in-one-pass-after-904`, `907-fix-loops-drop-strategy-labels`

### Database Migrations

None — bkit has no database, and historical `status.jsonl` / `.bkit/stats.jsonl` records remain read-compatible without an upgrade file migration.

### Engine Status, Routing, Progress & Step Commands

Removes strategy computation, CLI flags, row-field requirements, comment labels, and telemetry fields while keeping `repeatTests` and historical log readability.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** the file exists.
- Remove `strategy?: "STANDARD" | "PIVOT" | "FINAL"` from `Step`, remove `Strategy` type alias, remove `lastStrategy` / `nextStrategy` / `finalSpent` from `DecisionCountsLoop["progress"]`, update the all-runs comment block, and replace `repeatStrategy(rows, workflow, step, current)` with `repeatTests(rows, workflow, step, current): string[]` returning only the repeated failing test names.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists.
- Remove `STRATEGIES`, remove `"strategy"` from `ROUTE_FIELDS` and step-required checks, remove `strategy` and `nextStrategy` from `route()` output and help metadata, and populate `out.repeatTests` directly from `repeatTests()`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** the file exists.
- Remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `LoopProgress`, `loopProgress()`, and `counters progress` command output help/summary; remove unused `repeatStrategy` / `lastDoneStepAllRuns` / `fixTestStep` / `gatedCheckStep` imports where no longer referenced.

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

Replaces strategy routing with `repeatTests`-only context, unifies retry instructions with the `BLOCKED —` escape hatch, updates `context=web` to `attempt > 1` or `SOAK`, and removes the `Strategy` column from abort handovers.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- Remove `strategy (STANDARD|PIVOT|FINAL)` from the header `**Status:**` contract.
- In Step 9 (`build-plan-gaps-remediate`), Step 10 sub-step 9-11 (`build-plan-gaps-remediate-holistic`), and Step 13 (`build-failure-diagnose`): drop `--require=strategy`, hold `repeatTests` as `REPEAT_TESTS` only, remove `` `Strategy`: `{STRATEGY}`. `` from subagent `Context:`, remove `--strategy={STRATEGY}` from Step 13 `steps finish`, update `Finish` descriptions, and remove `Strategy computed before invocation` gate checkboxes.
- In Step 14 (`build-failure-remediate`): remove the `status route --step=build-failure-diagnose` strategy read, keep the resume `TEST_ATTEMPT` derivation when unheld, remove `` `Strategy`: `{STRATEGY}`. `` from `Context:`, and remove `Strategy read before invocation` from Gate 14.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** the file exists.
- Remove `strategy (STANDARD|PIVOT|FINAL)` from the header `**Status:**` contract.
- In Step 6 (`debug-failure-diagnose`): drop `--require=strategy`, hold `repeatTests` as `REPEAT_TESTS` only, remove `` `Strategy`: `{STRATEGY}`. `` from `Context:`, remove `--strategy={STRATEGY}` from `steps finish`, and remove `Strategy computed` from Gate 6.
- In Step 7 (`debug-failure-remediate`): remove sub-step 1 (`status route` strategy read), remove `` `Strategy`: `{STRATEGY}`. `` from `Context:`, renumber sub-steps 1-2, and remove `Strategy read` from Gate 7.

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
- Remove Process step 5 (`Read Strategy...`) and Process step 12 (`Set Strategy...`), drop `Strategy` from the `steps finish` note and `FAIL` condition, remove `Strategy: STANDARD | PIVOT | FINAL` from `Output format`, and add explicit handling that a `BLOCKED — {reason}` entry in `Recommended Remediation` logs `BLOCKED — Step {N}: {name / description} — {reason}` without editing source files (`Verdict` = `FAIL`).

#### [MODIFY] `.bkit/core/prompts/bkit-debug-abort-handover.md`

- **Existence Check:** the file exists.
- Update `## Attempt History` in `Output format` to list attempt, what was tried, and why it failed, dropping the `Strategy` column (`Q3=A`).

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-current.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md`, `.bkit/core/prompts/bkit-build-plan-tests.md`, `.bkit/core/prompts/bkit-debug-failure-reproduce.md`, `.bkit/core/prompts/bkit-debug-failure-soak.md`, `.bkit/core/prompts/bkit-ship-conflict-resolve.md`, `.bkit/core/prompts/bkit-ship-deferred-sweep.md`

- **Existence Check:** all seven files exist.
- Change ``records `Strategy` and the summed `Failures` on the step's row when the header holds them`` to ``records the summed `Failures` on the step's row when the header holds it``.

#### [MODIFY] `.bkit/core/.agents/context.md`

- **Existence Check:** the file exists.
- Update the `web` context-fetch trigger on line 34 from ``Use it when `Strategy` = `PIVOT` / `FINAL` or `DEBUG_MODE` = `SOAK`.`` to ``Use it on retry rounds (`attempt` > 1) or when `DEBUG_MODE` = `SOAK`.`` (`Q2=A`).

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists.
- Retire shared strategy clauses (`strategy-from-context`, `strategy-header-set`, `fix-pivot`, `fix-final-rediagnose`, `fix-repeat-tests-scope`, `workflow-strategy-read`, `workflow-strategy-held`, `workflow-strategy-row-held`), update `decision-record-owner-words`, `remediate-verdict-fail`, and `steps-finish-derives` (moving old wordings to `retired` fences), update the file-by-file `## Local Instructions` blocks for touched workflows and prompts, and run `pnpm instructions:sync`.

### Catalogs, Documentation & Generated Mirrors

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/pipeline.md`, `.bkit/core/.bkit/comparison.md`, `docs/testing.md`, `docs/capabilities.md`

- **Existence Check:** all eight files exist.
- Update workflow status schemas, `status route` / `counters progress` / `steps done|finish|gate` / `issues comment` tables (`pnpm cli:sync`), build/debug step summaries, prompt catalog descriptions, `build.gapsRemediate` schema documentation, and test-file descriptions to reflect `repeatTests`-only retry routing without strategy labels.
- Run `pnpm build`, `pnpm bkit:graph:refresh`, `pnpm exec tsx .bkit/core/engine/cli.ts upgrade`, and snapshot updates for `.bkit/core/engine/render/__snapshots__/*.none.txt` so `dist/`, `docs/capabilities.md`, and every host mirror match canonical sources.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `Strategy` and `repeatStrategy` in `.bkit/core/engine/ledgers/status.ts` | `repeatTests` in `.bkit/core/engine/ledgers/status.ts` | DELETE | `#965` already detects repeated failing tests directly; the `STANDARD \| PIVOT \| FINAL` rung adds no signal once prompts use a single retry rule. |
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
| `.bkit/core/.bkit/prompts.md` | Update `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `Loop context accumulation`, and `Flat append-only log` rows to remove `Standard / Pivot / Final` and header `Strategy` references (mirrored to `.bkit/prompts.md` via `upgrade`). |
| `.bkit/core/.bkit/jsonl.md` | Update `Shared Blocks` `build.gapsRemediate` shape and example row to `{ group, attempt, verdict }`, noting historical rows may carry `strategy` (mirrored to `.bkit/jsonl.md` via `upgrade`). |
| `.bkit/core/.bkit/pipeline.md` | Remove `Standard → Pivot → Final strategy escalation` and `strategy-aware` wording from `/bkit-build` and `/bkit-debug` tables and diagram (mirrored to `.bkit/pipeline.md` via `upgrade`). |
| `.bkit/core/.bkit/comparison.md` | Replace `strategy escalation` in the `Routing` row with repeat-test retry routing and loop/soak escalation (mirrored to `.bkit/comparison.md` via `upgrade`). |
| `.bkit/instructions.md` | Retire removed strategy clauses, update `decision-record-owner-words`, `remediate-verdict-fail`, and `steps-finish-derives`, update local workflow/prompt instruction blocks, and run `pnpm instructions:sync`. |
| `docs/testing.md` | Update inventory descriptions for `commands/workflow/counters.test.ts`, `commands/workflow/status.test.ts`, and `audits/workflows/workflow-shape.test.ts` to reflect `repeatTests`-only routing without `nextStrategy` or `--require=strategy`. |
| `docs/capabilities.md` | Refresh symbol counts in the generated capability diagrams via `pnpm bkit:graph:refresh` after engine symbol removal. |

## Rollback Strategy

Code-only — `git revert` sufficient. No database or file-rewrite migration runs on `bkit upgrade`, and pre-upgrade `status.jsonl` and `.bkit/stats.jsonl` files remain untouched on disk. If a revert occurs while a build or debug run started on the new version is mid-flight, re-running or finishing that run on the reverted version would require `strategy` on fix-step rows executed before the revert (`bkit steps gate`).

## Agent Execution Runbook

**Integration shape (advice only):** one PR for all five tasks is fine, and keeping all five tasks in one group ensures the engine's `ROW_FIELDS` table and the workflow / prompt files land together before the group gate runs `steps.test.ts` and `workflow-shape.test.ts`.

**Test-file ownership (the test freeze):** each task's `TEST FIRST` test cases are written by the group's tests step and locked once recorded red (`steps finish` exit 11); other existing tests in those files and test fixtures outside `TEST FIRST` are updated during the code step so every test file passes cleanly.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Drop fix-loop strategy labels across engine, workflows, prompts, and docs

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Replace `repeatStrategy` with `repeatTests` in `ledgers/status.ts` and drop `strategy` and `nextStrategy` from `bkit status route`
  - **READ:** `docs/architecture.md`: engine command and ledger boundaries
  - **READ:** `docs/data-schema.md`: `status.jsonl` compatibility rules
  - **READ:** `docs/testing.md`: unit test conventions for `status.test.ts`
  - **READ:** `fixTestStep` in `.bkit/core/engine/commands/workflow/loops.ts`: fix-loop test-step lookup
  - **UPDATE:** `Step` in `.bkit/core/engine/ledgers/status.ts`: remove `strategy` property from new step-row type while keeping `fold` permissive on legacy rows
  - **UPDATE:** `repeatStrategy` in `.bkit/core/engine/ledgers/status.ts`: replace `Strategy` and `repeatStrategy` with `repeatTests(rows, workflow, step, current): string[]` returning only repeated failing test names
  - **UPDATE:** `STRATEGIES` in `.bkit/core/engine/commands/workflow/status.ts`: remove `STRATEGIES`, remove `"strategy"` from `ROUTE_FIELDS`, remove `strategy` and `nextStrategy` from `route` output and help, and wire `repeatTests` directly
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add the planned tests and update existing `strategy` / `nextStrategy` assertions to `repeatTests`-only while retaining legacy `strategy`-row resume and route coverage
  - **DONE WHEN:** `repeatTests` in `.bkit/core/engine/ledgers/status.ts` returns `string[]`, `bkit status route` emits `repeatTests` with no `strategy` or `nextStrategy` keys and rejects `--require=strategy`, legacy `status.jsonl` rows carrying `strategy` fold and resume with exit 0, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/status.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route returns repeatTests without strategy or nextStrategy fields` fails on `strategy` or `nextStrategy` still appearing in `status route` output
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route rejects --require=strategy as an unknown field` fails on `--require=strategy` still being accepted instead of exiting with a usage error
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route and status resume read legacy status rows carrying strategy cleanly` fails on `strategy` or `nextStrategy` still being emitted when routing over legacy rows

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `bkit counters progress` and Decision Pause `decisions counts` / `pauseDisplay`
  - **READ:** `docs/architecture.md`: engine workflow command boundaries
  - **READ:** `docs/testing.md`: unit test conventions for `counters.test.ts` and `decisions.test.ts`
  - **UPDATE:** `DecisionCountsLoop` in `.bkit/core/engine/ledgers/status.ts`: remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `progress`
  - **UPDATE:** `LoopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: remove `lastStrategy`, `nextStrategy`, and `finalSpent` from `LoopProgress`, `loopProgress`, and `counters progress` output help, and clean up unused imports
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: remove the `Strategy:` line from `## Progress` and omit `lastStrategy`, `nextStrategy`, and `finalSpent` when writing `decision-counts` rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: add the planned test and update existing `loopProgress` expectations
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the planned test and update `decision-counts` expectations
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit counters progress` and `bkit decisions counts` emit no `lastStrategy`, `nextStrategy`, or `finalSpent` keys, `pauseDisplay` prints no `Strategy:` line (including on legacy `decision-counts` rows), and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loop progress omits lastStrategy, nextStrategy, and finalSpent` fails on `counters progress` JSON still containing `lastStrategy`, `nextStrategy`, or `finalSpent`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` fails on `decision-counts` `loop.progress` containing strategy keys or `## Progress` containing `Strategy:`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Remove `--strategy` and header `Strategy` from `steps.ts`, `issues.ts`, and `run-facts.ts`, and update command test fixtures
  - **READ:** `docs/architecture.md`: CLI command and telemetry boundaries
  - **READ:** `docs/security.md`: CLI flag validation rules
  - **READ:** `docs/testing.md`: unit and integration test rules
  - **READ:** `.bkit/jsonl.md`: `build.gapsRemediate` shared block contract
  - **READ:** `BuildBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: permissive `gapsRemediate` array validation for historical stats rows
  - **UPDATE:** `ROW_FIELDS` in `.bkit/core/engine/commands/workflow/steps.ts`: remove `STRATEGIES`, remove `"strategy"` from `RowField`, `ROW_FIELDS`, and `CORE_ROW_KEYS`, remove `--strategy` from `steps done` and `steps finish`, and drop header `Strategy` extraction and comment forwarding
  - **UPDATE:** `FIELD_LABELS` in `.bkit/core/engine/commands/workflow/issues.ts`: remove `strategy` label mapping and remove `--strategy` flag from `issues comment`
  - **UPDATE:** `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: omit `strategy` from `gapsRemediate` entries
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add the planned test, drop `agentWritesStrategy` / `--strategy` from `workflowRowFields`, and remove `Strategy:` headers from remediate test stubs
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: add the planned test and remove `--strategy` from step-comment assertions
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: add the planned test and update `gapsRemediate` expectations to `{ group, attempt, verdict }`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: code step — remove `Strategy: STANDARD` from mock remediate artifact header
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: code step — remove `--require=strategy` fixture line while keeping legacy `strategy: "STANDARD"` row fixtures readable
  - **READ:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures continue resuming cleanly
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures continue summarising cleanly
  - **READ:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: verify legacy `strategy: "STANDARD"` row fixtures continue summarising cleanly
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit steps done`, `bkit steps finish`, and `bkit issues comment` reject `--strategy`, `bkit steps gate` requires `attempt` without `strategy` on fix and diagnose steps, `buildBlock` omits `strategy` on `gapsRemediate`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` passes (once Task 4 updates the workflow files read by `steps.test.ts`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps gate requires no strategy on fix or diagnose rows and steps done/finish reject --strategy` fails on `ROW_FIELDS` still requiring `strategy` or `--strategy` still being accepted
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `issues comment rejects the removed --strategy flag` fails on `bkit issues comment` still accepting `--strategy`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock omits strategy from gapsRemediate entries` fails on `gapsRemediate` entries still carrying `strategy`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Remove `Strategy` from workflows, specialist prompts, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md`, and update workflow, notation, and instruction tests
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Prompts Only, § Docs
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection for `context=web`
  - **READ:** `docs/testing.md`: markdown-invariant and workflow simulation test conventions
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: drop `strategy` from `**Status:**`, hold `repeatTests` only without `--require=strategy` or `Strategy` in Steps 9, 10, and 13, drop strategy read and `Strategy` in Step 14, and remove strategy gate checkboxes
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: drop `strategy` from `**Status:**`, hold `repeatTests` only without `--require=strategy`, `--strategy`, or `Strategy` in Step 6, drop Step 7 sub-step 1 strategy read and `Strategy` in Context, and remove strategy gate checkboxes
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: remove `strategy` (`STANDARD` / `PIVOT` / `FINAL`) from `**Status:**`
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: remove `strategy` (`STANDARD` / `PIVOT` / `FINAL`) from `**Status:**`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: remove `strategy` (`STANDARD` / `PIVOT` / `FINAL`) from `**Status:**`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: replace `STANDARD / PIVOT / FINAL` with the first-attempt vs retry rule (for `Repeat tests` or previously attempted gaps: name why earlier attempts failed, do not repeat, log `BLOCKED — Gap {N}: … — {reason}` when the plan or problem is wrong) and remove `Strategy` from Process and Output format
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: replace `STANDARD / PIVOT / FINAL` with the first-attempt vs retry rule (`Prior Attempts Reviewed`, no repeat without new evidence, write `BLOCKED — {reason}` in `Recommended Remediation` with `Verdict: FAIL` when the plan or problem is wrong) and remove `Strategy` from `FAIL`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: remove `Strategy` from Process and Output format, and log `BLOCKED — Step {N}: … — {reason}` (`Verdict: FAIL`) when `Recommended Remediation` carries `BLOCKED —`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-abort-handover.md`: drop `Strategy` column from `## Attempt History` (`attempt`, what was tried, why it failed)
  - **UPDATE:** `.bkit/core/.agents/context.md`: change `web` context-fetch trigger to retry rounds (`attempt` > 1) or when `DEBUG_MODE` = `SOAK`
  - **UPDATE:** `.bkit/instructions.md`: retire removed strategy clauses, update `decision-record-owner-words`, `remediate-verdict-fail`, and `steps-finish-derives`, update local workflow/prompt instruction blocks, and run `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-current.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/prompts/bkit-ship-deferred-sweep.md`: synced via `pnpm instructions:sync` to drop `Strategy` from `steps-finish-derives`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the planned tests replacing `status route --require=strategy` assertions
  - **UPDATE:** `.bkit/core/engine/audits/workflows/prompt-notation.test.ts`: add the planned test and remove `STANDARD`, `PIVOT`, and `FINAL` from the vocabulary set
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: add the planned test and update the `fullyRetired` clause list
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: code step — remove `STRATEGY` and `Strategy: STANDARD` from the simulated debug workflow harness and verify the full diagnose → remediate round passes without `Strategy`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** no workflow or prompt references `Strategy`, `--strategy`, `--require=strategy`, `STANDARD`, `PIVOT`, or `FINAL`, `.bkit/core/.agents/context.md` triggers `web` on `attempt > 1` or `SOAK`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports clean, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/prompt-notation.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` fails on workflow lines still referencing `Strategy`, `--strategy`, or `--require=strategy`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy` fails on prompts still declaring `Strategy` or lacking the retry and `BLOCKED —` rules
    - `.bkit/core/engine/audits/workflows/prompt-notation.test.ts` `prompt notation excludes retired STANDARD, PIVOT and FINAL tokens` fails on `STANDARD`, `PIVOT`, or `FINAL` remaining in prompts or the closed-vocabulary allowlist
    - `.bkit/core/engine/tools/instructions.test.ts` `retired strategy clauses stay recorded and synced carriers match instructions.md` fails on retired strategy clauses missing from `fullyRetired` or out-of-sync prompt/workflow carriers

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update `.bkit` catalogs and `docs/testing.md`, rebuild `dist/`, refresh `docs/capabilities.md` and render snapshots, and re-render all host mirrors
  - **READ:** `docs/architecture.md`: `dist/` and host-mirror regeneration rules
  - **READ:** `docs/technology.md`: build, formatting, prose-lint, and table-check conventions
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.test.ts`: `none`-tracker workflow snapshot verification
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: remove `strategy`, `nextStrategy`, `lastStrategy`, and `finalSpent` from `status.jsonl`, `status route`, `counters progress`, Build Steps 9/10/13/14, Debug Steps 6/7, and loop-context sections
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` and update prose (`Step endings`) to remove `--strategy`, `strategy`, and `nextStrategy`
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: remove `Standard / Pivot / Final` and header `Strategy` references from `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `Loop context accumulation`, and `Flat append-only log`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: update `build.gapsRemediate` shape and example to `{ group, attempt, verdict }`
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: replace `Standard → Pivot → Final` and `strategy-aware` descriptions with repeat-test retry routing
  - **UPDATE:** `.bkit/core/.bkit/comparison.md`: replace `strategy escalation` description in the `Routing` row with repeat-test retry routing
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `counters.test.ts`, `status.test.ts`, and `workflow-shape.test.ts`
  - **UPDATE:** `.bkit/instructions.md`: sync catalog copies via `pnpm instructions:sync` after `.bkit/core/.bkit/*.md` updates
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts via `pnpm bkit:graph:refresh`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, `pnpm bkit:graph:refresh`, and `pnpm exec tsx .bkit/core/engine/cli.ts upgrade` succeed; `dist/`, `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt`, and installed mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` match canonical sources; `node dist/cli.js check` exits 0; and `pnpm bkit:gate:static` passes
  - **TEST FIRST:** n/a — documentation, generated catalogs, compiled `dist/` output, and regenerated host mirrors and render snapshots

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass with zero drift.
- [ ] **Engine Unit Tests (`status.test.ts`, `counters.test.ts`, `decisions.test.ts`, `steps.test.ts`, `issues.test.ts`, `run-facts.test.ts`):** verify `repeatTests`-only routing, legacy `strategy`-row readability, removal of `lastStrategy` / `nextStrategy` / `finalSpent`, and rejection of `--strategy` and `--require=strategy`.
- [ ] **Workflow, Prompt & Instruction Invariants (`workflow-shape.test.ts`, `prompt-notation.test.ts`, `instructions.test.ts`, `trackers.test.ts`):** verify zero `Strategy` / `STANDARD` / `PIVOT` / `FINAL` references in workflows and prompts, synced `.bkit/instructions.md` carriers, and matching `.none.txt` render baselines.
- [ ] **Workflow Integration (`debug-ci-evidence.integration.test.ts`, `planned-test-lock.integration.test.ts`):** verify end-to-end debug CI diagnosis + remediation and build holistic gap remediation succeed without `Strategy` headers or flags.
- [ ] **Build Configuration:** `tsconfig.json` and `tsconfig.test.json` keep test-only files excluded from `dist/`, verified by `pnpm bkit:check:dist`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 — Scratch-consumer dogfood:** Run `pnpm build`, install `node dist/cli.js install --claude --codex --cursor --antigravity --opencode` in a temporary directory, and confirm the rendered `bkit-build`, `bkit-debug`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-abort-handover`, and `.agents/context.md` files contain zero `STANDARD` / `PIVOT` / `FINAL` strategy labels and pass `node dist/cli.js check`.
- [ ] **Step 2 — Pre-upgrade resume smoke:** Run `node dist/cli.js status resume --workflow=build --file=docs/plans/202611/logs/891-build-gate-stuck/status.jsonl` and `node dist/cli.js status route --workflow=build --step=build-plan-gaps-remediate --group=1 --file=docs/plans/202611/logs/891-build-gate-stuck/status.jsonl` against a committed historical log containing `STANDARD` and `PIVOT` rows, confirming exit 0 and `repeatTests` output with no `strategy` or `nextStrategy` fields.
