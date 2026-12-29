# Record Machine Load Waits Implementation Plan

## Context
Record machine-load waiting through the existing execution records and reporting pipeline. Workstreams: none. Prerequisite workstream dependencies: none. Invocation: `inv-7f5ed0ee23add6095ac0473ddf744ec2`. Scope is #1310; #1046 is compatibility context only. Plan caps: five tasks and 25 TEST FIRST cases per group; ten cases across three test files per task.

Decision order step 3 corrects the issue's temporal assumption: `runGateUnderLock` and `runTestFile` call `waitForRoom` before the shell wrapper; `scripts/ci/bkit-machine-lock.sh` starts `held_ms` at acquisition. Preserve measured `heldMs`; remove load wait only from the wall-time fallback. The issue's obsolete test label is retained in the matrix with its corrected assertion explained there.

**Related Issues:** #1310 — Stats: record time spent waiting on machine load (input issue; live state to be supplied by orchestrator) — https://github.com/cbartens/bkit/issues/1310. Other references and states are resolved by the orchestrator's related-issues step; they add no scope.
## 👤 ⚠️ Acceptance Scenario
### Narrative
Before any test command, gate or push, bkit waits until the machine's 1-minute load is under `bkit.workflows.maxLoadPerCore` × CPU cores (`.bkit/workflows.md` § Machine load limit). How long it waited is never recorded, so `bkit stats` can't show how much build time goes to waiting for the machine.
### Success Criteria
- Every `test-span` row carries `loadWaitMs`: the milliseconds bkit waited on machine load before the run started, `0` when it did not wait.
- A run refused for load (`outcome=load-high`) still writes a `test-span` row with its `loadWaitMs` and `testMs: 0`.
- Load wait is no longer counted as test time: `testMs` excludes `loadWaitMs`.
- `time.split` gains a `loadWait` part, and the numeric parts still sum to `totalMinutes` within 0.5 min.
- `bkit stats` shows a `Load wait` row (p50 and p90) next to `Lock wait`.
### Process Sketch
- WHEN a gate waits for load and then acquires its lock → THEN both waits appear separately and execution retains its measured held time.
- WHEN the load budget expires → THEN the wait is recorded with zero execution and a null verdict.
- WHEN the owner reads stats → THEN Load wait appears beside Lock wait with p50 and p90.
- WHEN a load check is skipped or an older row has no measurement → THEN its load wait reads as zero.
- WHEN no workflow run is open → THEN implicit span recording remains a no-op.
### Concrete Example
**Setup:** The owner has an open build run on a busy local machine.

**Steps:**
1. The owner runs the existing test gate; it waits for load, then for the tests lock, then executes.
2. The owner opens the run's status records and sees separate load-wait, lock-wait and execution milliseconds.
3. The owner runs `bkit stats` and sees Load wait p50 and p90 beside Lock wait.

**Outcome:** The same elapsed window appears once in the total, with machine-load waiting visible separately from execution.
### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Load under the limit at the first check | `loadWaitMs: 0`, row written as today |
| Load wait, then the run starts | `loadWaitMs` = time waited; `testMs` excludes it |
| Budget runs out (`load-high`, exit 75) | Row written with `loadWaitMs` = time waited and `testMs: 0`; the gate verdict stays null, never `FAIL` |
| Check skipped (CI, cloud runtime, `BKIT_LOAD_CHECKED=1`, `maxLoadPerCore: 0`) | `loadWaitMs: 0` |
| Load wait and lock wait in the same run | Each counted once, in its own part; neither overlaps `tests` |
| Rows written before this change (no `loadWaitMs`) | Read as `0`; stats unchanged for old runs |
| No `IN_PROGRESS` workflow run | No row, as today (`appendTestSpan` does nothing without a run) |
| Subsecond elapsed wait | Capture elapsed milliseconds before rounded `waitedS`; immediate/skipped checks remain zero. |
| Gate has no lock wrapper | Carry load milliseconds on the returned run even with null lock status; fallback execution excludes both waits. |
| Pre-red lint waits or refuses | Emit a wait-only span before lint starts or the refusal returns; do not count lint execution as tests. |
| Nested pre-push forwarding emits duplicate marks | Preserve forwarded measurements and union intervals once. |
| Invalid or negative optional measurements | Reject invalid new values; historical absent values remain accepted as zero. |
| Empty or inverted time window | Every numeric part is zero; idle retains its measured/unmeasured meaning. |
### Derived Test Matrix
The seven issue descriptions below remain verbatim. Their tier spelling follows `docs/testing.md`. The second row's obsolete proposed assertion is corrected by live code: assert intact held time and subtraction only from fallback. Additional rows close boundaries and consumer coverage.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The tests-lock status file records `loadWaitMs` for a run that waited and then started, and for a `load-high` refusal | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 1 |
| `resolveSpanTestMs` subtracts `loadWaitMs` from `heldMs` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 1 |
| `appendTestSpan` writes `loadWaitMs`, defaulting to `0` | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 2 |
| A gate refused for load writes a `test-span` row with `loadWaitMs` and `testMs: 0`, and its verdict stays null | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 2 |
| `splitTimeWindow` puts load-wait spans in `loadWait`, never in `tests`, and the parts sum to the total | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 3 |
| `computeBuildTimeSplit` reports `loadWait` p50 and p90, and reads rows without `loadWaitMs` as `0` | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `renderStatsMarkdown` shows a `Load wait` row | Unit | `.bkit/core/engine/commands/stats.test.ts` | 6 |
| Exact milliseconds survive rounding; immediate and skipped checks remain zero | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 1 |
| Lock-free and forwarded runs retain load waits and existing lock timings | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 1 |
| Lock status round trips preserve optional timings and reject invalid numbers | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 2 |
| Every gate, changed, red, green, base and diagnose path records waits on success and refusal | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 2 |
| Pre-red lint records its own exact wait on success and refusal without inventing execution | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 2 |
| Forwarded pre-push waits are recorded once with unchanged retry semantics | Integration | `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` | 2 |
| No active workflow produces no implicit span | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 2 |
| Duplicate marks, refused runs, legacy rows and interval precedence partition without overlap | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 3 |
| Empty and clipped windows preserve totals and active intervals | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 3 |
| Run, per-step and step-total splits include load wait with bounded rounding | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| Load waits stay active and preserve measured versus unmeasured idle | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 4 |
| Telemetry validates new fields and all sums while accepting historical missing fields | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 5 |
| Load wait participates in active-span and step-total invariant failures | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 5 |
| Harvest includes load wait in active run and step minutes and validates totals | Integration | `scripts/harvest/bkit-harvest.test.mjs` | 7 |
| Harvest historical rows preserve active totals and idle availability | Integration | `scripts/harvest/bkit-harvest.test.mjs` | 7 |
### 👤 ✅ Human Confirmation
- [ ] Acceptance Scenario confirmed.
## 👤 ⚠️ Breaking Changes & Naming Review
Add `loadWaitMs` to new test-span records and execution results and optional `load_wait_ms` to tests-lock status transport. Add `loadWait` to new run and step splits and percentile output. Readers accept historical missing fields as zero; do not rewrite history. No command, exit-code, threshold or gate-verdict change.

**Sensitive-file changes:** Proposed only; exact owner approval is required before Build edits these files.

<!-- prettier-ignore -->
| File | Exact proposed change |
| --- | --- |
| `.bkit/core/engine/commands/lib.ts` | Extend lock status parsing and atomic serialization with optional load milliseconds; preserve every existing timing field. |
| `.bkit/core/engine/commands/workflow/junit.ts` | Capture exact load wait, carry it through run results and forwarded lock-status files, serialize test spans, and subtract it only from wall fallback. |
| `.bkit/core/engine/commands/workflow/tests.ts` | Pass load milliseconds in all execution/span paths, record refused and pre-red lint waits, preserve budget and verdict routing. |
| `.bkit/core/engine/commands/workflow/tests-base.ts` | Carry load milliseconds through base/diagnose spans and retain refused spans with zero execution. |
| `.bkit/core/engine/commands/workflow/tests-changed.ts` | Record load wait on executed/refused changed gates without changing classification. |
| `.bkit/core/engine/commands/workflow/branches.ts` | Record forwarded pre-push load waits, including refusal, preserving existing push/retry behavior. |
| `.bkit/core/engine/commands/workflow/time-split.ts` | Partition load intervals, union duplicate intervals, preserve existing idle rules and precedence. |
| `.bkit/core/engine/commands/workflow/run-facts.ts` | Carry the new split part through run and step totals and bounded rounding. |
| `.bkit/core/engine/ledgers/telemetry.ts` | Add optional historical-compatible split field validation and strengthen existing sums to include it. |
| `dist/` counterparts of those engine sources | Regenerate only through `pnpm build`; carry the corresponding compiled behavior. |

No permission configuration, hook, lock script, CI workflow or gate configuration is proposed for editing.
### 👤 ✅ Human Confirmation
- [ ] Breaking Changes confirmed.
## 👤 ⚠️ Open Questions & Assumptions
**Q1 — Permit measurement changes in protected execution code:** The measurement must pass through the same code that controls execution. The owner chooses whether to authorize the exact changes listed above.

A) Approve the listed measurement-only changes — completes the requested accounting while preserving existing controls.

B) Withhold approval — implementation waits; publishing an incomplete measurement is avoided.

Recommended: A, by Decision order step 1; the Sensitive files rule requires owner consent, and the listed changes satisfy the complete requested outcome. This is a recommendation, not approval.

Default if unanswered: the plan stops at Gate 1 until you answer.

**[check this first] Assumption:** Exact elapsed milliseconds are captured inside `waitForRoom` before `waitedS` rounding, while the existing seconds-based budget decrement remains unchanged. If wrong, small waits disappear or retry behavior changes.

**[check this first] Assumption:** #1046 may land before this build. Read its current branch or landed dev state and preserve host-aware idle coverage, `chatTimestamps`, `idleByHost`, null-idle behavior and existing tests. If integration overwrites them, idle reporting regresses.

**Settled fact:** Preserve held time, because the load check precedes shell acquisition (`junit.ts` §§ `runGateUnderLock`, `runTestFile`; adopted lock script lines 780–813). Decision order step 3 overrides the issue's subtraction proposal. No human choice is needed for this correction.
### 👤 ✅ Human Confirmation
- [ ] Open Questions & Assumptions confirmed.
## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Recommendation |
| --- | --- |
| Smallest fix: record refused waits only, as the issue's Smallest fix describes | Reject by Decision order step 1: successful waits and their reporting remain missing. The issue's full Success Criteria settle the larger scope. |
| Extend the existing status, split, telemetry and stats pipeline | Take it by Decision order step 3: existing callers already own these facts. No parallel journal, new dependency, credential or scheduler is needed. |
| Subtract load wait from measured held time | Reject by Decision order step 3: it removes real execution because load waiting happens before acquisition. Subtract from wall fallback instead. |
| Alter lock wrapper, limits or retry rules to add timing | Reject by Decision order step 1: outside scope and unnecessary. Engine-owned timing can extend the existing status transport. |
## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing the load limit or how long bkit waits. `maxLoadPerCore` was raised to 3 on the owner's machine on 2026-12-21. These numbers are what show whether that was enough. | Exempt — declared in the issue; this plan measures existing policy. | Owner follow-up after reviewing measured waits. |
| Load waits outside a workflow run. With no open run there is no `status.jsonl` to write to. | Exempt — declared in the issue; preserve implicit no-op. | Separate owner proposal if runless measurement is needed. |
## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Cross-host idle measurement | #1046; read-only sibling worktree diff | run-facts, analysis, stats and tests | Preserve landed behavior; do not implement or duplicate its host readers here. |
| Other telemetry or machine-load findings | Related-issues step and folded ledgers | Same reporting and gate surfaces | Orchestrator supplies current candidates after draft; no additional task enters scope without owner decision. |
## Security & Privacy
- [x] **User Input:** Validate optional load timing as finite nonnegative numbers; lock transport accepts safe nonnegative integer milliseconds. Missing historical fields are zero.
- [x] **PII:** Store only elapsed durations in the existing records; preserve current log text, path validation, append protections and fingerprints.
- None for routes, database tables, role mutations, redirects, webhooks, secrets or new environment variables: none is introduced.
## Pre-Flight / Dependencies
### Core
- [x] **Package Management:** No dependency or lockfile change is required; package metadata declares pnpm 10.34.9 and Node >=24.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` ran and exited 1 with outdated dependencies: coverage-v8/vitest 5.1.0→5.1.2, oxlint-tsgolint 7.0.2006→7.0.2009, tsx 4.23.15→4.23.16, lint-staged 17.6.0→17.7.0, oxlint 1.92.0→1.97.0, prettier 3.9.10→3.10.3, @types/node 24.19.2→26.6.12, cross-spawn 7.1.2→8.0.0, vite 6.4.6→8.4.2. No demonstrated blocker or upgrade belongs to this plan. Node v24.22.0, pnpm 10.34.9 and Git 2.56.0 were checked. bkit version is 6.3.0 from package metadata; `bkit --version` returned `[bkit] Unknown flag: --version. Run `bkit help` for usage.`
- [x] **Existing-Solution Search:** Reuse Inventory records existing helpers and consumers.
- [x] **User Context:** Inputs and required sources are accessible in the isolated branch. The optional superseded plan is absent. No credentials or user data are required.
- [x] **Project Context:** Relevant ledger searches and #1046 overlap were consulted; final folded candidates and current related issue states remain the orchestrator's contextual step.
- [x] **Project Documents:** Architecture, technology, security and testing apply; consultation below records additional topics.
- [ ] **Prerequisite Plans:** No functional dependency on #1046, but reconcile whichever revision is landed when Build starts. Exact sensitive-file approval in Q1 is required.
### Conditional
- [x] **Secrets & Env Vars:** Not applicable; no credentials or environment variables are added.
- [x] **Schema State:** Local JSONL shapes were checked against `docs/data-schema.md` and the canonical JSONL catalog; no database service or migration exists.
- [x] **Architecture & UI:** Existing leaf helpers and consumers are extended; no UI.
- [x] **Observability:** Existing status marks and telemetry remain the only measurement pipeline.
- [x] **Deployments & Setup:** No deployment or setup change; committed dist output and installed source mirrors must be refreshed by the existing build process.
- [x] **Notifications:** Not applicable; no new alerts or toasts.
### 🔒 Gate 1: Prerequisites Check
- [ ] Acceptance Scenario confirmed by a recorded owner decision-answer row.
- [ ] Breaking Changes confirmed, including exact sensitive-file consent.
- [ ] Open Questions confirmed or resolved.
- [x] Security & Privacy checked.
- [x] Reuse Inventory complete; all implementation files extend existing capabilities.
- [x] Reuse reasons checked; no new production module is proposed.
- [ ] Gate 1 — Verified: all applicable prerequisites and owner decisions are satisfied.
## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | Package boundaries; File placement; Knowledge / Decisions JSONL Ledgers | Covered | Extend existing modules and generated dist. |
| Technology | `docs/technology.md` | Yes | Stack; Build & Output; Conventions | Covered | Existing TypeScript, Node, Vitest and node:test suffice. |
| Security | `docs/security.md` | Yes | Trust boundaries; Input validation | Covered | Preserve path protections and validate numeric additions. |
| Testing | `docs/testing.md` | Yes | Which tier does a behaviour need?; Tests lock; Runner configuration | Covered | Use Unit for pure logic and Integration for real files/processes; no new runner or gate. |
| Schema | `docs/data-schema.md` | Yes | Checkout records | Partial | Add timing shape rows and link canonical JSONL fields. |
| Observability | `docs/observability.md` | Yes | Signals; bkit-telemetry; Harvest | Covered | Update split and active-time descriptions without new log channels. |
| Capabilities | `docs/capabilities.md` | Yes | Generated time-split dependency edges | Covered | Existing split helper serves engine and harvest. |
| Workflow behavior | `.bkit/core/.bkit/workflows.md` | Yes | Machine load limit | Covered | Document recording only; controls remain unchanged. |
| UI design | `docs/design.md` | No — no UI | None | Not applicable | None. |
| Deployment/setup/notifications | `docs/deployments.md`, `docs/setup.md`, indexed notifications doc | No — no deployment, setup or alert change | Architecture/technology establish build output contract | Not applicable | None. |
## Data Schema Integration
### Data Schema Usage
Read existing status test spans, legacy test-run timing, run boundaries, owner stops and chat activity. Write `test-span.loadWaitMs`, plus `time.split.loadWait`, `steps.byStep[*].split.loadWait` and `steps.total.split.loadWait` on newly produced telemetry. No database input or output.
### Data Schema Changes
Add finite nonnegative millisecond `loadWaitMs` on new test spans, optional transport `load_wait_ms`, and nonnegative minute `loadWait` on new six-part splits. Historical omission reads as zero. Include the new part in total and active-interval invariants; keep `idle: null` when unmeasured. No migration or history rewrite.
## Reuse Inventory
Searches used `rg -l` for `waitForRoom|resolveSpanTestMs|appendTestSpan|heldMs|computeBuildTimeSplit|activeSpans`, then capped references and opened definitions. The framework built-in is `Date.now()` plus the existing injectable clock; no timing library is needed. Current practice is one status transport and one pure splitter shared with harvest.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Timing transport | `.bkit/core/engine/commands/lib.ts` | LockStatus definitions and serialization references | readLockStatus/writeLockStatus | EXTEND | Preserve optional timings and add one numeric field; task 1. |
| Exact timing and spans | `.bkit/core/engine/commands/workflow/junit.ts` | waitForRoom callers, underTestsLock, resolveSpanTestMs, appendTestSpan | Existing clock/run helpers | EXTEND | Add measurement without moving acquisition; tasks 1–2. |
| Gate/red/green records | `.bkit/core/engine/commands/workflow/tests.ts` | All appendTestSpan and waitForRoom sites | Existing writers and pre-red lint branch | EXTEND | Include refusals and lint waits; task 2. |
| Changed-gate records | `.bkit/core/engine/commands/workflow/tests-changed.ts` | appendTestSpan call and verdict block | Existing writer | EXTEND | Pass measurement and retain refusal; task 2. |
| Base/diagnose records | `.bkit/core/engine/commands/workflow/tests-base.ts` | diagSpans and appendTestSpan sites | Existing collector/writers | EXTEND | Carry load time across buffered spans; task 2. |
| Pre-push records | `.bkit/core/engine/commands/workflow/branches.ts` | runPush and underTestsLock references | Existing forwarded transport | EXTEND | Observe already forwarded measurement; task 2. |
| Interval partition | `.bkit/core/engine/commands/workflow/time-split.ts` | testAndLockSpans, splitTimeWindow and capability edges | Shared pure leaf | EXTEND | Add load spans and precedence once; task 3. |
| Run/step totals | `.bkit/core/engine/commands/workflow/run-facts.ts` | timeBlock, roundRawSplit and step raw sums | Existing totals | EXTEND | Extend every aggregate; task 4. |
| Telemetry validation | `.bkit/core/engine/ledgers/telemetry.ts` | TimeSplit, splitSum, timeSplitProblem and invariants | Existing schema checker | EXTEND | New and historical fields share validation; task 5. |
| Percentiles | `.bkit/core/engine/commands/analysis.ts` | BuildTimeSplitStats, computeBuildTimeSplit | Existing percentile function | EXTEND | Add load array/default; task 6. |
| Markdown reporting | `.bkit/core/engine/commands/stats.ts` | Build time split table | Existing stats renderer | EXTEND | Add row after Lock wait; task 6. |
| Harvest active time | `scripts/harvest/bkit-harvest.mjs` | runRows, activeWindowMs and raw split sums | Shared source splitter | EXTEND | Include load in active milliseconds; task 7. |
| Consumer timing contract | `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md` | Existing timing rows and machine-load paragraphs | Canonical catalogs and topic docs | EXTEND | Update documentation and regenerate mirrors; task 8. |
## Architecture & Component Changes
**Ledger rows:** `1310-load-wait-accounting`, `1310-load-limit-policy`, `1310-runless-load-waits`.
### Database Migrations
None.
### Components
Every file below exists and was located through the reuse searches. All are `[MODIFY]`; no new production component is needed.

<!-- prettier-ignore -->
| Change | File | Contract |
| --- | --- | --- |
| [MODIFY] | `.bkit/core/engine/commands/lib.ts` | Round-trip optional load, wait, held and slots fields atomically; missing field stays absent in transport. |
| [MODIFY] | `.bkit/core/engine/commands/workflow/junit.ts` | Return exact `loadWaitMs` from the injectable clock, keeping rounded `waitedS` for existing budget logic. Merge engine timing after shell completion so shell writes cannot erase it, before forwarding status. Carry the number separately when no status file exists; do not invent lock acquisition or slots for lock-free runs. Zero on immediate/skipped checks. `resolveSpanTestMs` retains `heldMs`; fallback is max(0, wall minus lock wait minus load wait); no execution on load refusal. |
| [MODIFY] | `.bkit/core/engine/commands/workflow/tests.ts`, `tests-changed.ts`, `tests-base.ts` in the same directory | Pass explicit timing at every span writer, legacy test-run timing projection and diagnostic buffer. Remove load-high span suppression, preserving null verdicts and all exit paths. Pre-red lint records a wait-only mark for each load check before lint, including refusal; its timestamps enclose only that load check, preventing lint from becoming test execution. |
| [MODIFY] | `.bkit/core/engine/commands/workflow/branches.ts` | Read the merged forwarded pre-push status and record load-high spans too. Do not change push arguments, Git failure classification or retry codes. |
| [MODIFY] | `.bkit/core/engine/commands/workflow/time-split.ts` | Extract load intervals first chronologically, then lock wait and tests. Include load when reconstructing missing starts; load-high remains wait-only. Merge intervals from nested/legacy marks to avoid double counting; use ownerWait > lockWait > loadWait > tests. Include load boundaries and intervals in active-time seeding, raw totals and rounding. |
| [MODIFY] | `.bkit/core/engine/commands/workflow/run-facts.ts` | Propagate load through timeBlock, raw step accumulators, roundRawSplit, byStep and total. Preserve #1046 activity readers and idle availability. |
| [MODIFY] | `.bkit/core/engine/ledgers/telemetry.ts` | Extend TimeSplit, structural validation, split sums, active-span sum and per-part step-total invariants. Missing loadWait is accepted as historical zero; malformed present values are rejected. |
| [MODIFY] | `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts` | Add load percentiles and rendered row; zero-fill historical missing loadWait without changing samples or host idle coverage. |
| [MODIFY] | `scripts/harvest/bkit-harvest.mjs` | Pass extracted load intervals and add raw load time in active run/step minutes; keep one shared splitter. |
| [MODIFY] | Existing tests named in Derived Test Matrix | Add discriminating coverage and update old exact-shape expectations in each owning task. |
| [MODIFY] | Canonical docs in Documentation Updates; generated `.bkit/jsonl.md`, `.bkit/workflows.md`, `.bkit/version`, `dist/` | Refresh through existing build/upgrade commands, reviewing only expected generated changes. |
### Cron Jobs & Scheduled Tasks
None.
## Supersession Inventory
No whole artifact is replaced. Update obsolete in-file expectations in the existing matrix test files: five-part exact split objects, sums omitting load wait, stats tables without the row and refused-run assertions expecting no span. Remove or rewrite any case demanding subtraction from measured held time. Preserve existing wait-budget, exit-code, gate, idle and lock tests. No deprecated shim or parallel replacement remains.
## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/jsonl.md` | Define test-span loadWaitMs, historical zero, six-part run/step splits and active-span sum. |
| `.bkit/core/.bkit/workflows.md` | Machine load limit: exact measurement, refusal record and separate execution accounting; controls unchanged. |
| `docs/testing.md` | Match machine-load contract; document existing runner coverage. |
| `docs/data-schema.md` | Add local timing field rows and canonical catalog link. |
| `docs/observability.md` | Update time split and harvest active-minute descriptions. |
| `.bkit/jsonl.md`, `.bkit/workflows.md`, `.bkit/version` | Regenerate installed mirrors and hashes through upgrade. |

No new topic doc or index row is required; existing indexed responsibilities remain accurate.
## Rollback Strategy
Code-only — `git revert` sufficient. Keep newly written records intact; historical optional-field readers handle older rows. Reverting the entire feature may remove display of already recorded load waits but must not rewrite their records. No database or remote rollback.
## Agent Execution Runbook
Suggested integration shape: one PR, with two groups in build order. Each group must pass its existing gate; the second extends reporting after the first completes collection and schema. Owner consent in Q1 precedes implementation. Task 1 extends serialization with its callers to avoid an intermediate lossy transport; tasks 3–5 complete the split's producers and validator in the same group.

<!-- bkit:group 1 start -->
### TASK GROUP 1: Capture and validate complete load-wait accounting

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Capture exact load waits and preserve execution and transport timings
  - **READ:** `docs/architecture.md`: existing module boundaries and source placement.
  - **READ:** `docs/technology.md`: existing timing, TypeScript and build conventions.
  - **READ:** `docs/security.md`: validate numeric status inputs and preserve path protections.
  - **READ:** `docs/testing.md`: injectable clocks and existing fixture rules.
  - **READ:** `scripts/ci/bkit-machine-lock.sh`: load waiting precedes acquisition; held_ms measures execution.
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: extend LockStatus, readLockStatus and writeLockStatus with optional load_wait_ms/loadWaitMs and serialize all optional timing fields without loss.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: extend waitForRoom, underTestsLock, runGateUnderLock, runTestFile and resolveSpanTestMs with exact measurement, returned loadWaitMs, post-wrapper merge and forwarding, intact heldMs and fallback subtraction.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: discriminating timing assertions and broken existing shape expectations.
  - **DONE WHEN:** junit.test.ts passes for waited-then-started, refusal, no wait, skipped, lock-free and forwarded runs; held execution remains intact and fallback excludes both waits.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `The tests-lock status file records loadWaitMs for a run that waited and then started, and for a load-high refusal` fails on successful and refused runs losing measured load time.
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `resolveSpanTestMs preserves heldMs and subtracts loadWaitMs only from wall fallback` fails on fallback execution including load wait; measured held time stays fully counted.
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `captures exact load milliseconds before rounding and zeros immediate or skipped checks` fails on subsecond waits being lost in rounded seconds.
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `retains load waits for lock-free and forwarded runs` fails on missing shell status dropping waits or forwarding losing optional timings.
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Persist load waits from every runner and refused path
  - **READ:** `docs/security.md`: numeric validation and existing append protections.
  - **READ:** `docs/testing.md`: real filesystem and subprocess fixture boundaries.
  - **READ:** `docs/data-schema.md`: existing status and telemetry records.
  - **READ:** `docs/observability.md`: existing timing pipeline and diagnostics.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: extend TestSpanInput and appendTestSpan to write loadWaitMs on every new span, default zero.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: gate/red/green span writers, legacy test-run timing fields and pre-red lint waits, including refusal before early return.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: changed gate span propagation and refusal recording.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: base and diagnose writers and buffered spans, including load-high with zero execution.
  - **UPDATE:** `runPush` in `.bkit/core/engine/commands/workflow/branches.ts`: record forwarded waits and load-high without changing Git or lock routing.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: real status files and CLI fixtures for all writers, round trips, lint checks and no active run.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts`: forwarded timing via a real pre-push hook and temporary bare remote.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the two integration files pass, every load-high gate leaves a zero-execution status span and null verdict, all writer paths carry timing, and exit/retry behavior remains unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `appendTestSpan writes loadWaitMs defaulting to 0` fails on persisted spans missing the explicit measurement.
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `A gate refused for load writes a test-span row with loadWaitMs and testMs 0 and its verdict stays null` fails on load-high writing no timing row.
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `round trips optional lock timings and rejects invalid numbers` fails on serialization dropping existing held/wait/slots values or accepting malformed load milliseconds.
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records load waits on gate changed red green base and diagnose paths` fails on any real CLI path omitting successful or refused timing.
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records pre-red lint load waits before success or refusal` fails on lint waits disappearing before the test runner starts.
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `does not append implicit spans without an active workflow` fails on timing creating a runless status record.
    - `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` `records forwarded pre-push load waits with unchanged retry semantics` fails on the hook's wait being omitted or its refusal verdict becoming FAIL.
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Partition load intervals without duplicate time
  - **READ:** `docs/architecture.md`: the zero-import shared helper boundary.
  - **READ:** `docs/testing.md`: pure split tests.
  - **READ:** `docs/observability.md`: measured activity and wait meanings.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/time-split.ts`: add load spans, chronological extraction, six-part raw/rounded results, precedence and active intervals; preserve historical defaults.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/time-split.test.ts`: new behaviors and obsolete exact split shapes.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** time-split.test.ts passes for the matrix's partition, duplicate/refusal/legacy, and empty/clipped-window cases; parts remain disjoint and total within 0.5 min.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `splitTimeWindow puts load-wait spans in loadWait never in tests and the parts sum to the total` fails on load waiting being absent or counted as execution.
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `deduplicates nested marks and preserves refused legacy and precedence accounting` fails on duplicate spans inflating time or old rows acquiring spurious load waiting.
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `preserves totals and active intervals for empty and clipped windows` fails on clipped load spans escaping the window or zero windows retaining time.
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Carry load time into run and step facts
  - **READ:** `docs/data-schema.md`: run/step output contracts.
  - **READ:** `docs/testing.md`: pure aggregation tests.
  - **READ:** `docs/observability.md`: activity meaning and idle availability.
  - **READ:** `.bkit/core/engine/commands/workflow/time-split.ts`: shared raw split and interval results.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.ts`: timeBlock, raw aggregation, bounded rounding and every step-total split; preserve landed #1046 changes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: run/step split expectations and activity assertions.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** run-facts.test.ts passes for run, byStep and total load values, bounded rounding, active intervals and measured/unmeasured idle; existing idle tests remain passing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `includes load wait in run per-step and total splits with bounded rounding` fails on any aggregate omitting load time or totals exceeding the elapsed window.
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `keeps load waits active without changing idle availability` fails on a wait being treated as idle or unmeasured idle becoming zero.
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Validate new and historical telemetry sums
  - **READ:** `docs/security.md`: validation contract.
  - **READ:** `docs/data-schema.md`: historical record compatibility.
  - **READ:** `docs/testing.md`: pure schema validation tests.
  - **READ:** `docs/observability.md`: active-time invariants.
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: TimeSplit, timeSplitProblem, splitSum, activeSpans and steps.total per-part checks, accepting omitted historical loadWait as zero.
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: new fields, legacy rows and invariant failures; update obsolete five-part fixtures.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** telemetry.test.ts accepts valid new and historical outcomes and rejects invalid present measurements, incorrect split sums, active-span sums and per-step totals; group 1's existing gate passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates loadWait and accepts historical missing fields across run and step splits` fails on malformed present values being accepted or valid six-part totals being refused.
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `includes load wait in active-span and step-total invariant failures` fails on inconsistent load time escaping existing sum validation.
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: Report, harvest and document the measurement

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Display load wait percentiles beside lock wait
  - **READ:** `docs/testing.md`: pure percentile and Markdown tests.
  - **READ:** `docs/observability.md`: report units and sample semantics.
  - **UPDATE:** `.bkit/core/engine/commands/analysis.ts`: extend BuildTimeSplitStats and computeBuildTimeSplit with loadWait p50/p90 and historical zero without changing sample selection or #1046 host counts.
  - **UPDATE:** `.bkit/core/engine/commands/stats.ts`: Load wait row after Lock wait.
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: percentile and historical compatibility coverage.
  - **UPDATE:** `.bkit/core/engine/commands/stats.test.ts`: visible row and updated exact report expectations.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** analysis.test.ts and stats.test.ts pass; Load wait p50/p90 renders beside Lock wait; historical and empty sample semantics and host idle counts are preserved.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeBuildTimeSplit reports loadWait p50 and p90 and reads rows without loadWaitMs as 0` fails on load percentiles being absent or historical split values not defaulting to zero.
    - `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows a Load wait row` fails on the report omitting the row beside Lock wait.
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Preserve load waits in harvest active time
  - **READ:** `docs/architecture.md`: harvest imports the shared splitter.
  - **READ:** `docs/testing.md`: existing node:test runner and filesystem fixtures.
  - **READ:** `docs/data-schema.md`: maintainer run/step records.
  - **READ:** `docs/observability.md`: harvest active-minute semantics.
  - **UPDATE:** `runRows` in `scripts/harvest/bkit-harvest.mjs`: pass load intervals to the shared splitter and add raw load milliseconds in run and step activity sums; update inline formula comments.
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: real temporary status-file fixtures for new and historical records, with no filesystem mocks.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** harvest tests pass for active run/step totals, validator acceptance and historical idle availability; measurement is included once across duplicate marks.
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `harvest includes load wait in active run and step minutes and validates totals` fails on harvested active minutes dropping the real wait in temporary status files.
    - `scripts/harvest/bkit-harvest.test.mjs` `harvest historical rows preserve active totals and idle availability` fails on historical runs changing their activity when mixed with new load spans.
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Document contracts and regenerate distribution outputs
  - **READ:** `docs/architecture.md`: source, mirrors and dist ownership.
  - **READ:** `docs/technology.md`: existing build and output conventions.
  - **READ:** `docs/security.md`: no secrets or gate changes.
  - **READ:** `.agents/docs.md`: existing canonical topic locations.
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: new fields, historical defaults, six-part splits and active-span formula.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Machine load limit measurement and refusal records.
  - **UPDATE:** `docs/testing.md`: machine-load recording paragraph and test coverage.
  - **UPDATE:** `docs/data-schema.md`: timing record fields.
  - **UPDATE:** `docs/observability.md`: split and harvest active-minute formulas.
  - **UPDATE:** `.bkit/jsonl.md`: regenerate through the existing upgrade command.
  - **UPDATE:** `.bkit/workflows.md`: regenerate through the existing upgrade command.
  - **UPDATE:** `.bkit/version`: regenerate installed hashes through the existing upgrade command.
  - **READ:** `package.json`: use the existing build script to generate dist from changed engine sources.
  - **DEPENDS ON:** 6, 7
  - **DONE WHEN:** canonical docs and generated outputs describe the implemented fields; pnpm build, bkit check and the existing deepest static/unit/integration gate pass; built CLI dogfood in a fresh scratch consumer produces and renders the documented load wait fields without unrelated generated drift.
  - **TEST FIRST:** n/a — documentation and regenerated outputs only; behavior tests belong to tasks 1–7.
<!-- bkit:task 8 end -->
<!-- bkit:group 2 end -->
### 🔒 Gate 2: Code Implementation Check
- [ ] No bolt-on: all implementation capabilities extend their inventory files.
- [ ] Extensions landed in the named existing files.
- [ ] No gate, lock policy, threshold or exit code weakened.
- [ ] Every planned test has proven red or a recorded existing-test update before its owning code change.
- [ ] Planned test cases match their recorded red evidence.
- [ ] No unproven tests remain without an owner-written exception.
- [ ] Gate 2 — Verified.
### Mandatory Tasks (Testing & Documentation)
- [ ] Each matrix row maps to exactly one owning task and that task's DONE WHEN covers its behavior.
- [ ] Existing broken or obsolete in-file expectations are updated by the owning task.
- [ ] New tests exist and pass in each group.
- [ ] Measurements remain visible through the existing observability pipeline.
- [ ] Task 8 updates every affected documentation row.
### 🔒 Gate 3: Testing & Documentation Check
- [ ] All Documentation Updates rows match implemented behavior.
- [ ] The existing docs index remains accurate.
- [ ] Gate 3 — Verified.
## Verification Plan
### Automated Tests
- [ ] Run existing `bkit:gate:static-unit-integration` and `bkit check` through the declared workflow commands during Build. Do not alter CI configuration.
- [ ] Check each matrix behavior through its owning TEST FIRST case; file/process boundaries use temporary consumer repositories and actual status files rather than mocks.
- [ ] Confirm Test Synchronization: update old split fixtures, report rows and refused-span expectations; preserve lock-budget and #1046 regressions.
- [ ] Confirm Build Configuration: existing Vitest tier routing and TypeScript test exclusion continue to apply; no new runner configuration.
- [ ] Verify runner selection using existing `scripts/ci/bkit-test-file.mjs`: `.test.ts` and `.integration.test.ts` route to Vitest/JUnit; `.mjs` routes to node:test/JUnit. Planned test names are stable literal case names (or final JUnit name segments), with no punctuation-dependent regex assumptions. One matrix behavior maps to one TEST FIRST case; table fixtures must assert every named writer path, not report success after one branch.
- [ ] Check the built CLI in a fresh scratch consumer and inspect its on-disk spans, six-part output and Load wait report. No external/deployed boundary is introduced, so no @live tier applies.
- [ ] No database migrations apply.
### 🔒 Gate 4: Automated Verification Check
- [ ] Gate 4 — Verified: advisory checks have recorded actual output. Only runbook DONE WHEN fields gate delivery.
### Manual Verification
Owner-run checks are advisory; unticked boxes block nothing.

- [ ] Inspect a recorded waited run: loadWaitMs, lockWaitMs and held execution describe separate intervals, and Load wait appears in stats.
- [ ] Inspect a load-high refusal: the timing span exists, testMs is zero, the gate verdict is null and the existing retry code is unchanged.
- [ ] Compare a historical row: its absent load wait contributes zero while existing totals and idle availability remain unchanged.
