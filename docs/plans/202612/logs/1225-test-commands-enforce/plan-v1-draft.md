# Test Commands Enforce the Machine Load Limit Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

**Workstreams:** none named (`[]`): the plan covers the whole issue. No parent design exists, so no workstream dependencies apply.

**Problem.** A run with several parallel builds on one machine keeps a rule that tests start only while the 1-minute load average is below 10. The rule lives only in prose that the manager copies into every helper brief. Helpers broke it at least five times in one evening (static checks at load 12.27, a batch at 10.14, a unit test at 11.25, a scratch re-run at 31.24 after a 20-minute wait gave up). Nothing in the command path refuses: no code under `.bkit/core` reads the load today (`git grep -n "loadavg" -- .bkit/core` finds only the pattern string in `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:67-70`).

**What exists today.**

- Every test command a bkit test verb starts goes through two engine runners in `.bkit/core/engine/commands/workflow/junit.ts`: `runGateUnderLock` (`bkit tests run`, `bkit tests changed` and the pre-push hook's `bkit ci push-gate`) and `runTestFile` (`bkit tests red`, `bkit tests green`, `bkit tests base`). `bkit tests red` also runs `bkit:lint:file` through `runToLog` directly.
- The machine-wide tests lock (`.bkit/templates/scripts/ci/bkit-machine-lock.sh`, adopted per repo) limits how many heavy gates run at once. Its give-up already has a NOT RUN shape: the lock status file says `outcome=gave-up`, the engine maps it to exit 81 with `lockHolder`, writes no `test-run` row, and the workflows end the turn and re-run the block.
- Light runs (`tests red`, `tests green`, `bkit:test:file`) take no tests lock, so the lock alone cannot hold them back.
- The ACTIVE decision `724-tests-lock-fixed-slots-not-live-load` says "live load never decides who runs". This plan departs from it, so Q1 goes to the owner.

**Goal.** The engine itself waits for the machine's load to fall below a configured limit before it starts each test or static-check command, and reports NOT RUN with the load reading when the wait runs out. The brief rule then becomes unnecessary.

**Related Issues:**

- #1225 — Test commands do not enforce the machine load limit themselves (OPEN) — https://github.com/cbartens/bkit/issues/1225
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1052 — Helper timers and build gates fail under machine load (CLOSED) — https://github.com/cbartens/bkit/issues/1052

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Process Sketch

- **WHEN** a test verb is about to start a test or static-check command and the 1-minute load is below the limit **→ THEN** the command starts at once, with no wait.
- **WHEN** the load is at or above the limit **→ THEN** the verb waits, re-reading the load every 5 seconds and printing a waiting note once a minute, and starts the command as soon as the load falls below the limit.
- **IF** the wait budget runs out first **→ THEN** nothing starts, the verb exits 81 naming the load reading, the limit and the seconds waited, and no `test-run` or `build-tests-red` row is written.
- **IF** the run is in CI, in a cloud runtime, has `bkit.workflows.maxLoadPerCore` set to 0, or is a nested call under a command that already passed the check **→ THEN** no check runs.
- **IF** `bkit.workflows.maxLoadPerCore` holds an invalid value **→ THEN** the default (1) applies.

### Concrete Example

**Setup:** A helper in a build on a 10-core laptop with three parallel builds. The repo has the seeded default `bkit.workflows.maxLoadPerCore: 1`, so the limit is 10. The host passes `BKIT_LOCK_WAIT_S=1200`. The 1-minute load reads 12.27.

**Steps:**

1. Helper runs `bkit tests changed --gate=bkit:gate:static-unit …` → System prints `[bkit-tests] waiting for room: 1-minute load 12.27, limit 10.00 (10 cores × 1), 1200 s left` and starts nothing.
2. Four minutes later the load reads 9.41 → System starts the gate, handing the remaining budget (960 s) to the tests lock as `LOCAL_STACK_LOCK_WAIT_S`.
3. Another evening the load stays above 10 for the whole 1200 s → System exits 81 with `lockHolder: 1-minute load 31.24, limit 10.00, waited 1200 s`; the helper runs the same command again, as the prompt says for exit 81.

**Outcome:** No test or static-check command started by a bkit test verb starts while the load is at or above the limit; a run that cannot start reports NOT RUN with the reading instead of a verdict.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `bkit.workflows.maxLoadPerCore` is absent, negative, non-numeric or not finite | The default 1 applies (limit = logical cores), as `minFreeGb` falls back today. |
| `bkit.workflows.maxLoadPerCore` is 0 | No check runs: the owner's opt-out. |
| `CI=true` / `CI=1`, or the runtime is not `LOCAL` (`classify` in `.bkit/core/engine/commands/workflow/runtime.ts`) | No check runs; a cloud VM or container can report the host's load, which says nothing about this run. |
| Windows, where Node's `os.loadavg()` returns `[0, 0, 0]` | The reading is 0, so the command always starts. |
| A command started under a bkit test verb runs another bkit test verb (its env carries `BKIT_LOAD_CHECKED=1`) | The nested verb skips the check, so a gate never waits on its own load. |
| The wait budget is 0 (`--lock-wait-s=0`) and the load is at or above the limit | One reading, then NOT RUN at once (exit 81). |
| The load wait uses part of the budget | The rest becomes the tests-lock wait, so one invocation waits at most the budget in total. |
| `bkit tests red` runs several files and the load rises mid-run | The check runs before each `bkit:lint:file` and `bkit:test:file`; a give-up exits 81 and writes no `build-tests-red` row, like the existing could-not-run stop. |
| `bkit tests base --diagnose` hits a load give-up for a file | That file's verdict is null and the verb still exits 0, as for a tests-lock wait today. |
| A human's plain `git push` runs the pre-push hook at high load | The push gate waits up to `BKIT_LOCK_WAIT_S`, else 60 s, then refuses with the reading; the push does not happen. |
| The repo's own Vitest suite spawns the CLI on fixture repos outside CI | `vitest.setup.ts` sets `BKIT_LOAD_CHECKED=1`, so fixtures never wait on the machine's real load; the new tests clear it on purpose. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `readBkitConfig` reads `workflows.maxLoadPerCore` as a finite number 0 or more, else 1 | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| Install and upgrade seed `workflows.maxLoadPerCore: 1` when missing and keep a set value | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| `waitForRoom` starts at once while the 1-minute load is below the limit, without sleeping | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `waitForRoom` polls until the load falls below the limit and reports the seconds waited | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `waitForRoom` gives up at the deadline naming the reading, the limit and the seconds waited | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| The check is skipped off the `LOCAL` runtime, at `maxLoadPerCore` 0 and under `BKIT_LOAD_CHECKED` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `classifyLockOutcome` reads a `load-high` give-up (exit 75 or a collapsed null) as a lock wait, and a `load-high` file with another exit as the gate's own | Unit | `.bkit/core/engine/commands/lib.test.ts` | 2 |
| `runGateUnderLock` never starts the command when the load wait gives up, and writes the `load-high` status file | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `runGateUnderLock` hands the command `BKIT_LOAD_CHECKED=1` and the remaining budget as `LOCAL_STACK_LOCK_WAIT_S` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `bkit tests changed` exits 81 with the load reading as `lockHolder` and runs no gate | Unit | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` | 3 |
| `bkit branches push` exits 81 with the load reading and pushes nothing when the hook's push gate gives up on load | Integration | `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` | 3 |
| `bkit tests run` under a limit below the real load exits 81, prints the reading on stderr, writes no `test-run` row and never starts the gate; under a limit far above the load the same call runs the gate | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 4 |
| `bkit tests red` exits 81 on a load give-up, runs no `bkit:lint:file` or `bkit:test:file` and writes no `build-tests-red` row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| `bkit tests green` exits 81 on a load give-up and writes no audit row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| `bkit tests base` gives a file whose load wait gave up a null verdict and still exits 0 | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 5 |
| Every `tests red` and `tests green` call site in the workflows routes exit 81 to a re-run of its block | Static | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Behaviour changes (every consumer, after upgrade):**

- **Test verbs wait under load by default.** With the seeded `maxLoadPerCore: 1`, `bkit tests run`, `tests changed`, `tests red`, `tests green`, `tests base` and the pre-push hook's `bkit ci push-gate` wait while the 1-minute load is at or above the core count, on the `LOCAL` runtime. A consumer turns it off with `0`.
- **`bkit tests red` and `bkit tests green` gain exit 81.** Before this change they exit 0, 1, 3 or 4 (red) and 0, 1 or 4 (green); the build workflow's four red / green blocks gain an exit-81 route in the same change.
- **`lockHolder` can hold a load sentence** (`1-minute load 12.27, limit 10.00, waited 60 s`) instead of a holder note, on `tests run`, `tests changed` and `branches push`. Workflows route on the exit code only.
- **A human's `git push` at high load** waits up to `BKIT_LOCK_WAIT_S` (else 60 s) in the pre-push hook and then fails with the reading.
- **Recorded decision changed:** `724-tests-lock-fixed-slots-not-live-load` gets a new revision that drops "live load never decides who runs" (Q1).

**New names:**

<!-- prettier-ignore -->
| Name | Kind | Where |
| --- | --- | --- |
| `bkit.workflows.maxLoadPerCore` | `package.json` setting, number, default 1, 0 = off | `.bkit/core/engine/shared/settings.ts`, seeded by `.bkit/core/engine/install/modules/core.ts` |
| `load-high` | value of `outcome=` in the tests-lock status file, written by the engine only | `.bkit/core/engine/commands/lib.ts` |
| `BKIT_LOAD_CHECKED` | env marker on a command a test verb starts; a nested test verb skips the check | `.bkit/core/engine/commands/workflow/junit.ts` |
| `waitForRoom` | engine function | `.bkit/core/engine/commands/workflow/junit.ts` |

No file, route, table or CLI flag is renamed or removed.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q0 — Narrative and Success Criteria:** The issue is filed in the bug shape, which has no Narrative or Success Criteria, and no design was run, so the plan cannot take them from a source. The owner supplies them, or adopts the issue's own words. → The owner answers in the plan review.
  - A) Adopt the issue's "What should happen" as the Narrative, and as the Success Criteria: test verbs and the push gate check the load before every test or static-check command; a wait that times out reports NOT RUN with the load reading and runs nothing; the briefs no longer need the rule — keeps the issue's own words; the third criterion is met outside this repo (see `Out of Scope`).
  - B) The owner writes a new Narrative and up to 5 Success Criteria — fits the answers to Q1-Q6 exactly, at the cost of one more owner edit.
  - Recommended: A) — the issue already states the outcome the owner approved for planning.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q1 — Should live machine load decide when a test command starts?** The recorded owner decision says that the machine-wide tests lock admits a fixed number of heavy runs and that "live load never decides who runs", because the load average lags, counts unrelated work and differs between machines. This issue asks for the opposite: a check that holds every test command back while the machine is busy. → The owner decides, because the plan departs from an owner decision (`Decision order` step 1, `Major changes`).
  - A) Add the load check on top of the fixed slots: the slots still decide how many heavy gates run at once, and the load check decides whether any test command starts now. The old decision row gets a new revision that keeps the fixed slots and drops "live load never decides" — enforces the run rule in the engine, the way `Checks over instructions` asks; accepts the lag the old decision named.
  - B) Keep the old decision and leave the rule in the briefs — no engine change; the five breaks the issue lists keep happening, and light runs (`tests red` / `green`) stay unguarded.
  - C) Let only a consumer-supplied command decide (the issue's "Smallest fix"), so bkit itself never reads the load — keeps bkit's own lock load-blind; every consumer must write and maintain the check, and a repo without one stays unguarded.
  - Recommended: A) — `Decision order` step 6, goal `Checks over instructions` (a requirement that matters gets a gate that fails, not a sentence), backed by `Runs finish unattended`; the old rationale (lag, unrelated work) is the very load that breaks the runs, and the per-core default (Q3) answers "differs between machines".
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q2 — Who measures the load?** Either bkit reads the 1-minute load itself, or it runs a project command that decides for it. → The owner confirms in the plan review.
  - A) bkit reads it with Node's built-in `os.loadavg()` and compares it with the configured limit — nothing for a consumer to write; works on every host bkit runs on; a consumer cannot add extra conditions (for example, a simulator count).
  - B) bkit runs a project-configured `package.json` script (the issue's `waitForRoom` idea) and treats its exit code as room or no room — a consumer can encode any rule; every consumer writes and maintains the script plus its exit-code contract, and an unconfigured repo is unguarded.
  - C) Both: bkit's own reading by default, a project script when configured — most flexible; two code paths to test and document.
  - Recommended: A) — `Decision order` step 3: `.agents/rules.md` § Stack-agnostic asks for a script only for an app-stack need, and the load average is a machine reading Node provides on every platform; then step 5, fewest moving parts once built, and goal `Engine over agents`.
  - Default if unanswered: the plan assumes A.
- **Q3 — What is the setting, and is it on by default?** The limit must be stated somewhere, and the default decides whether every consumer gets the check after an upgrade. → The owner confirms in the plan review.
  - A) `bkit.workflows.maxLoadPerCore` in `package.json`, a number, default 1 (limit = 1 × the machine's logical cores, which is 10 on a 10-core laptop, the same as the current brief rule), 0 turns the check off; seeded on install and upgrade like `bkit.workflows.minFreeGb` — the same value works on machines with different core counts; on by default, so every consumer's test verbs start waiting under load after the upgrade.
  - B) `bkit.workflows.maxLoad`, an absolute number, unset means off — no behaviour change until a consumer opts in; one number does not fit machines with different core counts, and an unconfigured repo is unguarded.
  - C) A per-machine environment variable `BKIT_MAX_LOAD`, default the core count, like `BKIT_TEST_SLOTS` — matches the machine-level nature of load; must be set in every shell profile and host setting, the same burden the slots setting documents.
  - Recommended: A) — `Decision order` step 5: no option beats it on usability (works with no setup, visible in `package.json`) or maintainability (one committed key, the `minFreeGb` pattern); goal `Runs finish unattended` favours on by default. Turning a new check on for every consumer is a process change under `Major changes`, so it needs your confirmation.
  - Default if unanswered: the plan assumes A.
- **Q4 — How long does a test command wait, and what does NOT RUN look like?** → The owner confirms in the plan review.
  - A) Wait within the host wait budget the tests lock already uses (`--lock-wait-s`, else `BKIT_LOCK_WAIT_S`, else 60 s; Claude Code ships 1200 s), one budget shared by the load wait and the lock wait that follows; on timeout, start nothing and exit 81, with `lockHolder` holding the reading (`1-minute load 12.27, limit 10.00, waited 60 s`) and no `test-run` row. The engine writes the lock status file with `outcome=load-high`, so the pre-push hook's give-up reaches `bkit branches push` through the same file — every workflow already ends the turn and re-runs on exit 81; the `lockHolder` key now also carries a load sentence.
  - B) Do not wait: exit 81 at once whenever the load is high — simplest; every high-load moment costs an agent turn and its tokens.
  - C) A separate wait setting and a new `load` output key — clearest naming; one more setting, and every exit-81 caller and the push forwarding gain a field.
  - Recommended: A) — `Decision order` step 2: the owner decisions `724-lock-wait-is-host-budget-not-constant`, `724-tests-run-lock-wait-exit-81` and `966-tests-lock-outcome-by-status-file` already define this wait-then-81 contract, and nothing overturns them.
  - Default if unanswered: the plan assumes A.
- **Q5 — Where does the check hook in, relative to the machine lock?** → The owner confirms in the plan review.
  - A) In the engine, just before each spawn in the two runners in `junit.ts` (before the gate enters the tests-lock queue) and before `bkit:lint:file` in `tests red` — one implementation covers gates and light runs on every host; the load can rise again while a gate waits in the lock queue, and a raw `pnpm bkit:gate:*` call outside the verbs is not checked.
  - B) Inside the machine-lock template, as a condition for taking a slot — checks at the exact moment a gate starts and counts as a credited queue wait for helper budgets; every consumer must merge the template, Bash must parse the load per OS, and light runs stay unguarded, so A is still needed.
  - C) Both A and B — the most complete; two implementations of one rule.
  - Recommended: A) — `Decision order` step 5: fewest moving parts and the only option that covers `tests red` / `green`; the tests lock already serialises heavy gates, so the load a queued gate meets is mostly its predecessor's.
  - Default if unanswered: the plan assumes A.
- **Q6 — Which environments run the check?** → The owner confirms in the plan review.
  - A) Only the `LOCAL` runtime, as `classify` in `.bkit/core/engine/commands/workflow/runtime.ts` detects it; CI and cloud runtimes skip — a container or cloud VM can report the host's load, which would block a run that is not itself overloaded; cloud sessions are not guarded.
  - B) Every runtime except CI — guards cloud sessions too; a container's borrowed reading can stall them for the whole budget.
  - C) Every runtime, CI included — one rule everywhere; hosted CI runners would wait on load they cannot change.
  - Recommended: A) — `Decision order` step 2: the repo already treats cloud sessions as shared VMs and gives every non-local runtime a different tests-lock default (`724-tests-lock-fixed-slots-not-live-load`, `.bkit/core/.bkit/workflows.md` § Tests lock).
  - Default if unanswered: the plan assumes A.
- **Assumption:** A load wait counts against a helper's fallback budget, because `bkit tests progress` credits only waits it can see in the tests-lock queue → if a host sets a short fallback budget, a helper can expire while it waits for load (see `Suggested Scope Expansion`).
- **Assumption:** The integration tests force a give-up by setting a tiny `maxLoadPerCore` (for example `0.000001`) against the machine's real load, with `CI` cleared and `BKIT_RUNTIME=LOCAL` → if a test machine's 1-minute load reads exactly 0, the give-up test runs the gate and fails.
- **Assumption:** The brief rule lives only in the manager's prompt comments on #260, not in a shipped file (`git grep -n -i "1-minute load\|load below\|load is"` over `.bkit/core`, `.bkit/shared` and `.agents` finds none) → if a shipped file carries it, that file needs an edit in this change.
- **Assumption:** Raw `pnpm bkit:gate:*` calls and direct runner calls stay unchecked; `.agents/rules.md` § Local tests already limits agents' own runs to named files → if helpers keep bypassing the verbs, the brief rule cannot be dropped for those calls.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **The smallest change (source: the issue's "Smallest fix", and the owner's 2026-12-14 choice to plan rather than debug because the fix is "a new setting with design choices"):** a `bkit.workflows.tests.waitForRoom` setting naming a project command, run before each test command, with NOT RUN on timeout. This plan keeps that scope (every test verb, the push gate, NOT RUN on timeout, one setting) and is not larger in moving parts: it moves the measurement from a consumer-written script into the engine (Q2), so no consumer writes a script. What the plan gives up against the issue's version: a consumer cannot add conditions beyond the load average. Recommended — `Decision order` step 3 (`.agents/rules.md` § Stack-agnostic asks for a script only for an app-stack need) then step 5; goal `Engine over agents`.
2. **Check inside the machine-lock template (Q5 B):** rejected — it misses `tests red` / `green`, needs every consumer to merge a copy-and-own script, and needs per-OS load parsing in Bash. `Decision order` step 5, fewest moving parts.
3. **Keep the brief rule and change nothing (Q1 B):** rejected — the issue shows five breaks in one evening; goal `Checks over instructions`, step 6. It stays the owner's call because it is the recorded decision (Q1).
4. **Exit 81 at once without waiting (Q4 B):** rejected — each high-load moment becomes an agent turn; the host wait budget already exists for exactly this wait. `Decision order` step 2 (`724-lock-wait-is-host-budget-not-constant`).
5. **A new `load` output key instead of reusing `lockHolder` (Q4 C):** rejected for now — it adds a field to every exit-81 caller and to the push status-file forwarding for no routing gain, since workflows route on the exit code alone. Step 5.
6. **Future phase — credit load waits in `bkit tests progress`:** a helper waiting for load is charged against a host's fallback budget today. Recommended as a follow-up once a host sets a fallback budget short enough to hit it (`Suggested Scope Expansion`).

## Out of Scope

The issue (bug shape) has no `Out of Scope` section. The plan excludes one item it names:

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Dropping the load rule from the manager's helper briefs ("Briefs can then drop the rule") | `Exempt`: the briefs are the manager's prompt comments on #260, not a repo file, so no runbook task can change them; the engine check meets the goal without it. Deferral `1225-manager-briefs-drop-load-rule`. | The next #260 manager prompt version, after this ships. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Route raw runner and raw `pnpm bkit:gate:*` calls through the checks with a host hook | `docs/deferrals.jsonl` `724-host-hook-catches-raw-test-runners` (TRIAGED) | The same helpers that started a scratch re-run at load 31.24 outside the verbs | Keep deferred; it needs a design decision on host hooks. |
| Credit load waits in `bkit tests progress`, as tests-lock queue waits are | #1052 — Helper timers and build gates fail under machine load (CLOSED); this plan's first Assumption | `.bkit/core/engine/commands/workflow/tests.ts` `observeHelper` | Needs a design decision; fold in only if a host's fallback budget is shorter than the wait budget. |
| Lock-wait budget too short for `bkit:generate` at a code step's finish | `docs/failures.jsonl` `steps-finish-generate-render-snapshot-lock-wait-60s` (OPEN) | The shared wait budget (Q4) | Keep separate. |
| Load-sensitive test flakes in the files this plan edits | `docs/failures.jsonl` `workflow-tests-red-proved-row-spawnsync-etimedout-under-load` (OPEN); #1217 — Guardrails parity test fails under machine load (OPEN) | `.bkit/core/engine/commands/workflow/tests.test.ts` (Task 5) | Keep separate; lower load may reduce them, but nothing here fixes them. |
| Retune the local test time budget now that load is held down | `docs/deferrals.jsonl` `724-timeout-budget-and-ci-serialisation-unchanged` (OPEN) | Local gate run times | Keep deferred until the check has run on real builds. |

## Security & Privacy

- [ ] **User Input** — the one new input, `bkit.workflows.maxLoadPerCore`, is validated in `readBkitConfig` (finite number >= 0, else the default 1); a bad value cannot stop or skip a run beyond what `0` already allows.

No other row applies: no API route, database table, role-gated mutation, PII, redirect, webhook or secret. The status file the engine now writes is the existing private temp file (`os.tmpdir()`, a fresh random name per run), written by temp file plus rename like the lock script's.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** No new dependency. `os.loadavg()` and `os.availableParallelism()` are Node built-ins (Node v24.22.0 here; `availableParallelism` exists since Node 18.14). The manifest and lockfile stay unchanged.
- [ ] **Dependency Versions:** `pnpm -s bkit:deps:outdated` lists `vitest` 5.1.0 → 5.1.2, `lint-staged` 17.6.0 → 17.7.0, `oxlint` 1.92.0 → 1.96.0, `prettier` 3.9.10 → 3.10.2, `@types/node` 24.19.2 → 26.6.11, `cross-spawn` 7.1.2 → 8.0.0 and `vite` 6.4.5 → 8.4.1. None blocks this change: it adds no dependency and uses only `node:os` APIs typed in `@types/node` 24. Toolchain: Node v24.22.0, pnpm 10.34.9.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** Every file the runbook names was opened in this session. Missing owner input is Q0 (Narrative and Success Criteria) and Q1 (the decision departure).
- [ ] **Project Context:** Read `docs/decisions.jsonl` rows `724-tests-lock-fixed-slots-not-live-load`, `724-light-runs-skip-tests-lock`, `724-lock-wait-is-host-budget-not-constant`, `724-tests-run-lock-wait-exit-81` and `966-tests-lock-outcome-by-status-file`; `docs/knowledge.jsonl` holds no ACTIVE row on reading the load (`spawn-heavy-unit-suite-needs-its-own-budget-under-load` is SUPERSEDED).
- [ ] **Project Documents:** assessed in `Documentation Consultation`; the test strategy follows `docs/testing.md` § Which tier does a behaviour need?.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable: no secret. One non-secret env marker (`BKIT_LOAD_CHECKED`) passes from a verb to the command it starts.
- [ ] **Schema State:** Not applicable: no database.
- [ ] **Architecture & UI:** No new file or package boundary; every change sits in an existing engine module (`docs/architecture.md` § File placement). No UI.
- [ ] **Observability:** The waiting and give-up lines use the verb's `[bkit-tests]` / `[bkit-branches]` stderr prefix, per `docs/observability.md` § Log Format.
- [ ] **Deployments & Setup:** CI keeps its behaviour, because CI skips the check; no CI config changes.
- [ ] **Notifications:** Not applicable.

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
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None: no new file; engine changes stay in `commands/` and `shared/`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions (Stack independence, Test placement) | covered | None: Node built-ins only; Q2 records the stack-independence reasoning. |
| security | `docs/security.md` | yes | `docs/security.md` § Input validation | covered | The only new input is one `package.json` number, validated in `readBkitConfig` with a default fallback. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Tests lock | covered | § Tests lock gains a machine-load bullet (Task 7). |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Log Format | covered | None: existing verb prefixes reused. |
| data-schema | `docs/data-schema.md` | no — no database, table or `status.jsonl` row change | none | none | None. |
| deployments | `docs/deployments.md` | no — no release or CI change; CI skips the check | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no log level or alert change | none | none | None. |
| setup | `docs/setup.md` | no — no local setup step changes | none | none | None. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register (searched for a load or room owner) | partial | No load-wait owner exists; the generated register is refreshed by `pnpm bkit:generate` (Task 7). |
| areas | `docs/areas.md` | yes | `docs/areas.md` row "Security and repository upkeep" (machine locks) | covered | None. |
| workflow mechanics | `.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § Rationale (Tests-lock wait), § Test and release mechanics § Tests lock | covered | Add the machine-load rule (Tasks 6 and 7). |
| templates | `.bkit/templates.md` | yes | `.bkit/core/.bkit/templates.md` § Machine lock, § Local test sleep prevention | covered | None: the lock template does not change (Q5 A). |
| shared clauses | `.bkit/instructions.md` | yes | `.bkit/instructions.md` § `tests-changed-lock-wait` and the remediate gate line | covered | Reword the exit-81 reason (Task 7). |
| CLI contract | `.bkit/cli.md` | yes | `.bkit/core/.bkit/cli.md` `tests` rows | covered | Regenerated from the verb specs by `pnpm cli:sync` (Task 7). |

## Data Schema Integration

The feature reads no database and writes none. It reads one `package.json` key and writes one existing temp-file contract (the tests-lock status file).

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Load-limit setting | `.bkit/core/engine/shared/settings.ts` | `git grep -n "minFreeGb"` in `.bkit/core`; read `BkitConfig`, `CONFIG_DEFAULTS`, `readBkitConfig` | `readBkitConfig` — reads every `bkit.workflows.*` key with a per-key fallback, `diskMinFreeGb` is the same number-with-default pattern; missing a load key | EXTEND | Add `maxLoadPerCore` to `BkitConfig`, `CONFIG_DEFAULTS` (1) and `readBkitConfig` (finite number >= 0, else 1). |
| Seeding the setting into consumers | `.bkit/core/engine/install/modules/core.ts` | read `SEEDED_BKIT_DEFAULTS` and its `workflows` block | `SEEDED_BKIT_DEFAULTS` — add-if-missing on every install and upgrade; missing the key | EXTEND | Add `workflows.maxLoadPerCore: CONFIG_DEFAULTS.maxLoadPerCore`. |
| Reading the load and waiting for room | `.bkit/core/engine/commands/workflow/junit.ts` | `git grep -n -i "loadavg\|load average\|wait-for-room\|waitForRoom"` over `.bkit/core`, `scripts`, `docs/*.md`, `.bkit/*.md`, `package.json` (only the audit's pattern string); Node built-ins `os.loadavg()`, `os.availableParallelism()`; sync sleep pattern `sleepSync` in `.bkit/core/engine/ledgers/status.ts:1077`; runtime detection `classify` in `.bkit/core/engine/commands/workflow/runtime.ts` | `junit.ts` — owns `runGateUnderLock` and `runTestFile`, the two runners every test verb uses; no load reading anywhere in the engine | EXTEND | Add `waitForRoom` and the limit helper beside the runners; reuse `classify` for the `LOCAL` check and the `Atomics.wait` sleep pattern. |
| NOT RUN outcome for a load give-up | `.bkit/core/engine/commands/lib.ts` | read `LockStatus`, `readLockStatus`, `classifyLockOutcome`; `git grep -n "classifyLockOutcome"` (callers in `junit.ts`, `tests-base.ts`) | `classifyLockOutcome` — maps the status file to `lock-wait`, which every caller already turns into exit 81; missing the `load-high` outcome and an engine-side writer | EXTEND | Map `outcome=load-high` (exit 75 or null) to `lock-wait`; add a writer for the status file. |
| `tests run` shows the wait | `.bkit/core/engine/commands/workflow/tests.ts` | read the `run` verb's gate block (`runGate`, the `lockWait` emit) | `run` verb — prints `[machine-lock]` lines for a non-gate outcome; missing live load notes | EXTEND | Pass `ctx.log` as the note writer and print the give-up line. |
| `tests red` / `green` stop on a load give-up | `.bkit/core/engine/commands/workflow/tests.ts` | read the red file loop (`runToLog` for `bkit:lint:file`, `runTestFile`) and `greenRun`; `git grep -n "runTestFile"` | `red` / `green` verbs — stop with exit 4 on could-not-run; missing a wait outcome | EXTEND | Check before lint, classify each `runTestFile` result, exit 81 with no row. |
| Workflow routes for red and green | `.bkit/core/workflows/bkit-build.md` | `grep -n "tests red\|tests green"` in `.bkit/core/workflows/*.md` (build only) | the four red / green blocks — route 0 / 1 / 3 and send anything else to the Failure Path | EXTEND | Add `**If** exit 81 → end turn, re-run this block.` to each. |
| Static check of those routes | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | read the `tests run` and `branches push` exit-81 audits | `local-gate-audit.test.ts` — audits exit-81 routes for `tests run` and `branches push`; missing red / green | EXTEND | Add the red / green audit beside them. |
| Fixture CLIs in the repo's own suite skip the check | `vitest.setup.ts` | read its header and env-scrubbing jobs | `vitest.setup.ts` — already sets per-worker env for every test | EXTEND | Set `BKIT_LOAD_CHECKED=1` for every worker. |
| Docs and shared wording | `.bkit/core/.bkit/workflows.md`, `docs/testing.md`, `.bkit/instructions.md` | `grep -n "Tests-lock wait\|### Tests lock"`; `grep -n "holds the machine-wide tests lock" .bkit/instructions.md` | § Tests lock and the Rationale bullet; clause `tests-changed-lock-wait` and the remediate gate line | EXTEND | Add the machine-load rule and reword the exit-81 reason. |

## Architecture & Component Changes

No new file, package or boundary. Every change extends an existing engine module, the build workflow, its docs and the repo's own test setup.
**Ledger rows:** `1225-load-wait-shares-host-budget-exit-81`, `1225-load-check-local-runtime-only`, `1225-load-measured-by-engine`, `1225-max-load-per-core-setting`, `1225-load-check-in-engine-runners`, `1225-manager-briefs-drop-load-rule`

### Database Migrations

None.

### Engine — settings and install

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** the file exists (458 lines); `diskMinFreeGb` is the model.
- `BkitConfig.maxLoadPerCore: number` — the 1-minute load per logical core at or above which test verbs wait; 0 turns the check off.
- `CONFIG_DEFAULTS.maxLoadPerCore = 1`; `readBkitConfig` reads `bkit.workflows.maxLoadPerCore` as a finite number >= 0, else the default.

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** the file exists; `SEEDED_BKIT_DEFAULTS.workflows` holds `minFreeGb`.
- Seed `workflows.maxLoadPerCore` with the default, add-if-missing like every other key.

### Engine — test runners

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** the file exists; `LockStatus`, `readLockStatus` and `classifyLockOutcome` sit at lines 170-240.
- `LockStatus.outcome` gains `load-high`, written by the engine, never by the lock script.
- `classifyLockOutcome`: `lock=tests` with `outcome=load-high` and exit 75 (or a collapsed null) → `lock-wait`; with any other exit → `gate`.
- A writer for the status file (temp file beside it, then rename, the same three LF-ended lines the script writes).

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts`

- **Existence Check:** the file exists; `runToLog`, `underTestsLock`, `runGateUnderLock` and `runTestFile` are the only runners the test verbs use. It stays a leaf: it imports none of `tests.ts`, `steps.ts` or `runs.ts`.
- `BKIT_LOAD_CHECKED` — the env marker a verb hands the command it starts.
- The limit: `null` (no check) when `classify` says the runtime is not `LOCAL`, when `maxLoadPerCore` is 0 or when `BKIT_LOAD_CHECKED` is set; else `maxLoadPerCore × os.availableParallelism()`.
- `waitForRoom` — reads `os.loadavg()[0]`, returns at once below the limit, else re-reads every 5 seconds with a note once a minute until the reading falls below the limit or the budget ends. One deadline per CLI process: the budget is `--lock-wait-s` when the verb passed it, else `LOCAL_STACK_LOCK_WAIT_S` from the env the runner hands the command, else `BKIT_LOCK_WAIT_S`, else 60. The reader, clock and sleep are parameters, so unit tests inject them.
- `runGateUnderLock` and `runTestFile` call it before `runToLog`. On a give-up they write the `load-high` status file (`holder=1-minute load {r}, limit {l}, waited {s} s`) and return exit 75 without starting the command. Otherwise the command's env gains `BKIT_LOAD_CHECKED=1` and `LOCAL_STACK_LOCK_WAIT_S` set to the remaining budget.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** the file exists; the `run` verb's gate block is at lines 3215-3300, `red`'s file loop at 3815-3870 and `green`'s `greenRun` at 4070-4095.
- `run`: hands `ctx.log` to the runner for live load notes, prints the give-up line, and describes `lockHolder` as the tests-lock holder or the load reading.
- `red`: the check runs before `bkit:lint:file`; a `runTestFile` result classified `lock-wait` stops the verb with exit 81 and no `build-tests-red` row; `exitCodes` gains 81.
- `green`: a `lock-wait` result stops the verb with exit 81 and no audit row; `exitCodes` gains 81.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-changed.ts`

- **Existence Check:** the file exists; it maps `lock-wait` to exit 81 at lines 300-335.
- Only the `lockHolder` output description changes; the mapping already covers the new outcome.

### Workflows, prompts and docs

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists; `tests red` at lines 717 and 897, `tests green` at 773 and 1258.
- Each of the four blocks gains `**If** exit 81 → end turn, re-run this block.`

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists; clause `tests-changed-lock-wait` at line 4668 and the remediate gate line at 11834.
- The exit-81 reason reads "another run holds the machine-wide tests lock, or the machine's load stays at or above its limit"; `pnpm instructions:sync` rewrites the carrying prompts.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `docs/testing.md`

- **Existence Check:** both exist; § Test and release mechanics § Tests lock and the Rationale's "Tests-lock wait" bullet.
- A machine-load bullet: the setting, the limit, the wait budget, NOT RUN as exit 81, the skipped environments and `BKIT_LOAD_CHECKED`.

### Repo test setup

#### [MODIFY] `vitest.setup.ts`

- **Existence Check:** the file exists; its header lists its jobs.
- Set `BKIT_LOAD_CHECKED=1` in every worker, so the suite's fixture CLI calls never wait on the machine's real load; tests of the check clear it.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. No file, symbol or script is replaced: the check adds to the runners, and the machine-lock template and its slots stay as they are. The prose rule it makes unnecessary lives in the manager's prompt comments on #260, not in a repo file (see `Out of Scope`).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | § Test and release mechanics § Tests lock: a machine-load bullet (setting, limit, shared wait budget, exit 81 with the reading, skipped runtimes, `BKIT_LOAD_CHECKED`); the Rationale bullet "Tests-lock wait" names the load wait and `tests red` / `green` (Rationale: Task 6; § Tests lock: Task 7). |
| `docs/testing.md` | § Tests lock: the same machine-load bullet for this repo, plus the `vitest.setup.ts` marker (Task 7). |
| `.bkit/instructions.md` | Clause `tests-changed-lock-wait` and the remediate gate line: the exit-81 reason names the load wait; `pnpm instructions:sync` rewrites the carrying prompts (Task 7). |
| `.bkit/core/.bkit/cli.md` | Regenerated from the verb specs by `pnpm cli:sync` (Task 7). |
| `docs/capabilities.md` | Regenerated by the capability-register refresh in `pnpm bkit:generate` (Task 7). |
| `docs/decisions.jsonl` | Rows for Q2-Q6 written with this plan; Q1's answer adds a new revision of `724-tests-lock-fixed-slots-not-live-load`. |
| `docs/knowledge.jsonl` | None. |
| `docs/architecture.md` | None: no topology or placement change. |
| `docs/technology.md` | None: Node built-ins only. |
| `docs/data-schema.md` | None. |
| `docs/design.md` | None. |
| `docs/observability.md` | None: existing `[bkit-<noun>]` prefixes. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None. | No database. |
| **Code** | `git revert {COMMIT}`; without a revert, `"maxLoadPerCore": 0` in a repo's `package.json` turns the check off at once. | A reverted engine ignores the seeded key, so consumer `package.json` files need no clean-up. |
| **Risk window** | None. | Code-only. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Integration shape (advice only): one PR for all seven tasks.

<!-- bkit:group 1 start -->

### TASK GROUP 1: The load check in the engine runners

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the `maxLoadPerCore` setting and seed it into every consumer
  - **UPDATE:** `BkitConfig` in `.bkit/core/engine/shared/settings.ts`: the `maxLoadPerCore` number field
  - **UPDATE:** `CONFIG_DEFAULTS` in `.bkit/core/engine/shared/settings.ts`: `maxLoadPerCore: 1`
  - **UPDATE:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: reads `bkit.workflows.maxLoadPerCore` as a finite number >= 0, else 1
  - **UPDATE:** `SEEDED_BKIT_DEFAULTS` in `.bkit/core/engine/install/modules/core.ts`: `workflows.maxLoadPerCore` from `CONFIG_DEFAULTS`
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: the new reader test
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: the seeded `workflows` block includes `maxLoadPerCore: 1`
  - **READ:** `docs/security.md`: § Input validation
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DONE WHEN:** `readBkitConfig` returns `maxLoadPerCore` 2.5 for `2.5`, 0 for `0`, and 1 for a missing, negative, non-finite or string value; a fresh install seeds `"maxLoadPerCore": 1` and keeps a set value on upgrade; both tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig reads workflows.maxLoadPerCore as a finite number 0 or more, else 1` fails on `maxLoadPerCore` being undefined in the returned config
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `seedBkitDefaults (via seedCorePackageJsonScripts) writes defaults where a key has one and an empty value only for a choice not made` fails on the seeded `workflows` block lacking `maxLoadPerCore`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `waitForRoom` and the `load-high` outcome
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: `BKIT_LOAD_CHECKED`, the limit helper (`null` off the `LOCAL` runtime, at `maxLoadPerCore` 0 or under `BKIT_LOAD_CHECKED`, else `maxLoadPerCore × os.availableParallelism()`) and `waitForRoom` (injected reader, clock and sleep; 5-second polls; a note once a minute; returns the reading, the limit and the seconds waited, or a give-up)
  - **READ:** `classify` in `.bkit/core/engine/commands/workflow/runtime.ts`: the `LOCAL` runtime check
  - **READ:** `sleepSync` in `.bkit/core/engine/ledgers/status.ts`: the `Atomics.wait` sleep pattern to reuse
  - **UPDATE:** `LockStatus` in `.bkit/core/engine/commands/lib.ts`: `outcome` documents `load-high`, written by the engine only
  - **UPDATE:** `classifyLockOutcome` in `.bkit/core/engine/commands/lib.ts`: `outcome=load-high` with exit 75 or null is `lock-wait`, with any other exit `gate`
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: add the status-file writer beside `readLockStatus` (temp file plus rename, three LF-ended lines)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: four `waitForRoom` tests in a new `describe("waitForRoom")`
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: one test in `describe("tests-lock status file")`
  - **READ:** `docs/architecture.md`: § File placement (`junit.ts` stays a leaf)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `waitForRoom` with an injected reader returns at once below the limit, returns after the reading falls, gives up at the deadline, and is skipped in the three no-check cases; `classifyLockOutcome` maps `load-high` as stated; the five tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom starts at once while the 1-minute load is below the limit` fails on `waitForRoom` not being exported, or on a sleep being called below the limit
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom polls until the load falls below the limit and reports the seconds waited` fails on the wait returning before the injected reading falls
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited` fails on the give-up text lacking "1-minute load 12.27, limit 10.00, waited 60 s"
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom is skipped off the LOCAL runtime, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED` fails on the injected reader being called in a no-check case
    - `.bkit/core/engine/commands/lib.test.ts` `tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit` fails on `classifyLockOutcome(75, load-high)` returning `gate`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Check the load before every gate that `runGateUnderLock` starts
  - **UPDATE:** `runGateUnderLock` in `.bkit/core/engine/commands/workflow/junit.ts`: wait for room before `runToLog`; on a give-up write the `load-high` status file (to `forwardStatusTo` too) and return exit 75 without starting the command; otherwise hand the command `BKIT_LOAD_CHECKED=1` and the remaining budget as `LOCAL_STACK_LOCK_WAIT_S`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: the `lockHolder` output description names the load reading
  - **READ:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: the forwarded status file the hook hands `bkit branches push`
  - **READ:** `runPush` in `.bkit/core/engine/commands/workflow/branches.ts`: its `lock-wait` → exit 81 mapping
  - **UPDATE:** `vitest.setup.ts`: set `BKIT_LOAD_CHECKED=1` in every worker and name the job in the header
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: two tests in `describe("runGateUnderLock")`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.test.ts`: one test in `describe("tests changed")`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts`: one test in `describe("branches push through a real pre-push lock")`; the test clears `CI` and `BKIT_LOAD_CHECKED`, sets `BKIT_RUNTIME=LOCAL`, `BKIT_LOCK_WAIT_S=0` and a fixture `maxLoadPerCore` of `0.000001`
  - **READ:** `docs/testing.md`: § Tests lock
  - **DEPENDS ON:** 2
  - **DONE WHEN:** a load give-up in `runGateUnderLock` starts no command and leaves a `load-high` status file; `bkit tests changed` and `bkit branches push` exit 81 with the reading as `lockHolder`; the four tests and the full local suite pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock never starts the command when the load wait gives up and writes the load-high status file` fails on the command's marker file being written
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S` fails on the command's env lacking `BKIT_LOAD_CHECKED`
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate` fails on the gate running and the verb exiting 0
    - `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` `branches push through a real pre-push lock branches push exits 81 with the load reading when the hook's push gate gives up on load` fails on the push going through and the remote ref moving

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Show the load wait in `bkit tests run`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: in the `run` verb, hand `ctx.log` to `runGateUnderLock` for the `[bkit-tests]` waiting notes, print the give-up line on a `load-high` lock wait next to the `[machine-lock]` lines, and describe `lockHolder` as the tests-lock holder or the load reading
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: one test in `describe("tests lock through a consumer's wrapped gate")`
  - **READ:** `docs/observability.md`: § Log Format
  - **DEPENDS ON:** 3
  - **DONE WHEN:** on a fresh fixture consumer, `bkit tests run` with a limit below the real load exits 81, prints the reading on stderr, writes no `test-run` row and never starts the gate, and with a limit far above the load runs the gate; the test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `tests lock through a consumer's wrapped gate tests run under a limit below the real load exits 81 with the reading and runs no gate` fails on stderr lacking "1-minute load"

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Light runs, workflow routes and docs

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Check the load before `tests red`, `tests green` and `tests base` files
  - **UPDATE:** `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts`: the same wait, give-up and env hand-over as `runGateUnderLock`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: in the `red` verb, wait for room before the `bkit:lint:file` call; a `lock-wait` result stops the verb with exit 81 and no `build-tests-red` row; `exitCodes` gains 81 with its description
  - **UPDATE:** `greenRun` in `.bkit/core/engine/commands/workflow/tests.ts`: a `lock-wait` result stops the `green` verb with exit 81 and no audit row; the verb's `exitCodes` gains 81
  - **READ:** `.bkit/core/engine/commands/workflow/tests-base.ts`: the `classifyLockOutcome` call that gives a non-gate outcome a null verdict
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: two tests in `describe("bkit tests red / green")`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: one test
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit tests red` and `bkit tests green` exit 81 on a load give-up with no row and no file run; `bkit tests base` gives that file a null verdict and exits 0; the three tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row` fails on the planned test running and a `build-tests-red` row being written
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `bkit tests red / green green exits 81 on a load give-up and writes no audit row` fails on the verb exiting 1 or 4 instead of 81
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base gives a file whose load wait gave up a null verdict and still exits 0` fails on the file being run and given a verdict

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Route exit 81 from `tests red` and `tests green` in the build workflow
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the two `tests red` blocks and the two `tests green` blocks gain `**If** exit 81 → end turn, re-run this block.` before their Failure Path route (run `pnpm instructions:show --file bkit-build.md` first)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Rationale bullet "Tests-lock wait" names the load wait and the `tests red` / `green` routes (index update for the workflow edit)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: one test beside `every tests run call site routes exit 81 to a re-run of its block`
  - **READ:** `docs/testing.md`: § Tiers this project has (Static)
  - **DEPENDS ON:** 5
  - **DONE WHEN:** every `tests red` and `tests green` call site in `.bkit/core/workflows/*.md` routes exit 81 to a re-run of its block; the audit passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block` fails on a red block in `bkit-build.md` with no exit-81 route

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Document the machine-load rule and regenerate
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Test and release mechanics § Tests lock gains the machine-load bullet (setting, limit, shared wait budget, exit 81 with the reading, skipped runtimes, `BKIT_LOAD_CHECKED`)
  - **UPDATE:** `docs/testing.md`: § Tests lock gains the same bullet and the `vitest.setup.ts` marker
  - **UPDATE:** `.bkit/instructions.md`: clause `tests-changed-lock-wait` and the remediate gate line say exit 81 means another run holds the tests lock or the machine's load stays at or above its limit; run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync` when the report shows only that change
  - **UPDATE:** `package.json`: run `pnpm bkit:generate` (build into `dist/`, `cli:sync`, `instructions:sync`, `bkit upgrade`, render, graph refresh); the upgrade seeds `bkit.workflows.maxLoadPerCore`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm bkit:generate` with exit 81 on `tests red` / `green`
  - **UPDATE:** `docs/capabilities.md`: regenerated by `pnpm bkit:generate`
  - **READ:** `docs/testing.md`: § Tests lock
  - **DEPENDS ON:** 4, 6
  - **DONE WHEN:** both docs carry the machine-load bullet; the clause carries the new reason in every carrying prompt; `pnpm bkit:generate` leaves no further diff on a second run; this repo's `package.json` has `"maxLoadPerCore": 1` in `bkit.workflows`; `bkit check` passes.
  - **TEST FIRST:** n/a — docs, shared wording and regenerated files, no behaviour change

<!-- bkit:task 7 end -->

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
- [ ] **Verify observability:** the waiting and give-up lines use the `[bkit-tests]` / `[bkit-branches]` prefixes `docs/observability.md` § Log Format describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** None: the repo has no E2E tier.
- [ ] **Build Configuration:** None: the new tests sit in existing `*.test.ts` / `*.integration.test.ts` files, which the engine build already leaves out of `dist/`.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/junit.test.ts`, `lib.test.ts`, `settings.test.ts`, `tests.test.ts`, `tests-base.test.ts`, `tests-changed.test.ts`):** the wait, the skip cases, the outcome mapping and the verbs' exit 81; injected readers keep them independent of the machine's load.
- [ ] **Integration (`tests-lock.integration.test.ts`, `branches-lock.integration.test.ts`, `core.integration.test.ts`):** real CLIs and real hooks in scratch consumers; each clears `BKIT_LOAD_CHECKED` and `CI` and sets its own limit.
- [ ] **Static (`local-gate-audit.test.ts`):** every red / green call site routes exit 81.
- [ ] **Apply local migrations:** None: no database.
- [ ] **Run all tests:** `pnpm bkit:gate:static-unit-integration` passes, with `CI` unset so the check is live.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** `pnpm build`, then in a fresh scratch consumer set `"maxLoadPerCore": 0.000001` and run `node {bkit}/dist/cli.js tests run --lock-wait-s=0`: it exits 81, stderr shows the `1-minute load` line, and no `test-run` row is written.
- [ ] **Step 2:** In the same consumer set `"maxLoadPerCore": 0` and run the same command: the gate runs.
- [ ] **Step 3:** With `CI=true` and the tiny limit, the same command runs the gate.
