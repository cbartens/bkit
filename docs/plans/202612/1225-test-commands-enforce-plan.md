<!-- bkit:anchor
baseSha: dbfd2a37588dc7ef941ecd398ca107f1a286ddee
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: CONCERNS
<!-- verdict:end -->

# Test Commands Enforce the Machine Load Limit Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

**Workstreams:** none named (`[]`): the plan covers the whole issue. No parent design exists, so no workstream dependencies apply.

**Problem.** A run with several parallel builds on one machine keeps a rule that tests start only while the 1-minute load average is below 10. The rule lives only in prose that the manager copies into every helper brief. Helpers broke it at least five times in one evening (static checks at load 12.27, a batch at 10.14, a unit test at 11.25, a scratch re-run at 31.24 after a 20-minute wait gave up). Nothing in the command path refuses: no code under `.bkit/core` reads the load today (`git grep -n "loadavg" -- .bkit/core` finds only the pattern string in `.bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts:67-70`).

**What exists today.**

- Every test command a bkit test verb starts goes through two engine runners in `.bkit/core/engine/commands/workflow/junit.ts`: `runGateUnderLock` (`bkit tests run`, `bkit tests changed` and `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`) and `runTestFile` (`bkit tests red`, `bkit tests green`, and both the `--diagnose` file runs and the base-commit run of `bkit tests base`). `bkit tests red` also runs `bkit:lint:file` through `runToLog` directly.
- `runPushGate` has three callers: the pre-push hook's `bkit ci push-gate`, `checkLanding` (`.bkit/core/engine/commands/land.ts:204`, run in-process by `pushToDev` from `branches push`, the close landing in `branches.ts`, `roadmap mirror`, `workflows close` and the ship close) and `gateMerged` (`.bkit/core/engine/commands/workflow/workflows.ts:1731`). The two landing callers turn any non-zero gate exit, a tests-lock exit 75 included, into a landing failure. Q7 decides what the load check does there.
- The machine-wide tests lock (`.bkit/templates/scripts/ci/bkit-machine-lock.sh`, adopted per repo) limits how many heavy gates run at once. Its give-up already has a NOT RUN shape: the lock status file says `outcome=gave-up`, the engine maps it to exit 81 with `lockHolder`, writes no `test-run` row, and the workflows end the turn and re-run the block.
- Light runs (`tests red`, `tests green`, `bkit:test:file`) take no tests lock, so the lock alone cannot hold them back.
- The ACTIVE decision `724-tests-lock-fixed-slots-not-live-load` says "live load never decides who runs". This plan departs from it, so Q1 goes to the owner.

**Goal.** The engine itself waits for the machine's load to fall below a configured limit before it starts each test or static-check command, and reports NOT RUN with the load reading when the wait runs out. The brief rule then becomes unnecessary.

**Related Issues:**

- #1225 — Test commands do not enforce the machine load limit themselves (OPEN) — https://github.com/cbartens/bkit/issues/1225
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1052 — Helper timers and build gates fail under machine load (CLOSED) — https://github.com/cbartens/bkit/issues/1052
- #822 — Route raw test-runner commands through the tests lock per host (OPEN) — https://github.com/cbartens/bkit/issues/822

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

bkit's test verbs and the push gate check the machine's 1-minute load against a configured limit before every test or static-check command. When the wait times out, the verb reports NOT RUN with the load reading and does not run. Briefs can then drop the rule, because the engine enforces it.

### Success Criteria

- Test verbs and the push gate check the load before every test or static-check command.
- A wait that times out reports NOT RUN with the load reading and runs nothing.
- The briefs no longer need the rule (met outside this repo; see `Out of Scope`).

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
| The `bkit tests base` base-commit run hits a load give-up | The base check stops there with verdict `unknown` and a reason that says the file was not run and names the load reading, never "no report from the base run". |
| A runner gives up on load | It writes the give-up line into the log it was handed (to the file descriptor when the log is one, as `runPushGate` passes stderr), so `tests changed`, `tests red` and `tests green` find the log they read straight after the run. |
| The load reading falls below the limit before any wait | The command gets the budget unchanged as `LOCAL_STACK_LOCK_WAIT_S`, so rounding never turns a 2 s budget into 1 s. |
| A landing gate (`checkLanding` or `gateMerged` through `runPushGate`) starts at high load | Follows Q7; under the recommended B the landing gate skips the check and runs, as it does today. |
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
| `waitForRoom` writes the waiting note at the first reading at or above the limit and then once per minute of the injected clock, not on every 5-second poll | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| The check is skipped off the `LOCAL` runtime (`CI=true` through the real `classify`), at `maxLoadPerCore` 0 and under `BKIT_LOAD_CHECKED` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `classifyLockOutcome` reads a `load-high` give-up (exit 75 or a collapsed null) as a lock wait, and a `load-high` file with another exit as the gate's own | Unit | `.bkit/core/engine/commands/lib.test.ts` | 2 |
| `runGateUnderLock` never starts the command when the load wait gives up, writes the `load-high` status file and writes the give-up line into its log | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `runGateUnderLock` hands the command `BKIT_LOAD_CHECKED=1` and the remaining budget as `LOCAL_STACK_LOCK_WAIT_S` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `bkit tests changed` exits 81 with the load reading as `lockHolder` and runs no gate | Unit | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` | 3 |
| `bkit tests changed` prints the `[bkit-tests] waiting for room` note while it waits | Unit | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` | 3 |
| `bkit branches push` exits 81 with the load reading and pushes nothing when the hook's push gate gives up on load | Integration | `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` | 3 |
| A `pushToDev` landing runs its gate and pushes while the load is above the limit, because the landing gate skips the check (Q7 B) | Unit | `.bkit/core/engine/commands/land.test.ts` | 4 |
| `bkit tests run` under a limit below the real load exits 81, prints the reading on stderr, writes no `test-run` row and never starts the gate; under a limit far above the load the same call runs the gate | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 5 |
| `bkit tests red` exits 81 on a load give-up, runs no `bkit:lint:file` or `bkit:test:file` and writes no `build-tests-red` row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 6 |
| `bkit tests green` exits 81 on a load give-up and writes no audit row | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 6 |
| `bkit tests base --diagnose` gives a file whose load wait gave up a null verdict and still exits 0 | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 6 |
| The `bkit tests base` base-commit run gives a load give-up verdict `unknown` with a not-run reason naming the load reading | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 6 |
| Every `tests red` and `tests green` call site in the workflows routes exit 81 to a re-run of its block | Static | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 7 |
| tests base --diagnose shares one wait budget across multiple failing test files | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 9 |
| runTestFile honours an explicit budgetS and returns waitedS | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 9 |
| resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 10 |
| waitForRoom never passes NaN or Infinity to sleep on a non-finite budget | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 10 |
| tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 11 |
| tests base redacts a tests-lock gave-up holder path from the base-commit reason | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 12 |
| tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 13 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Behaviour changes (every consumer, after upgrade):**

- **Test verbs wait under load by default.** With the seeded `maxLoadPerCore: 1`, `bkit tests run`, `tests changed`, `tests red`, `tests green`, `tests base` and the pre-push hook's `bkit ci push-gate` wait while the 1-minute load is at or above the core count, on the `LOCAL` runtime. A consumer turns it off with `0`.
- **`bkit tests red` and `bkit tests green` gain exit 81.** Before this change they exit 0, 1, 3 or 4 (red) and 0, 1 or 4 (green); the build workflow's four red / green blocks gain an exit-81 route in the same change.
- **`lockHolder` can hold a load sentence** (`1-minute load 12.27, limit 10.00, waited 60 s`) instead of a holder note, on `tests run`, `tests changed` and `branches push`. Workflows route on the exit code only.
- **A human's `git push` at high load** waits up to `BKIT_LOCK_WAIT_S` (else 60 s) in the pre-push hook and then fails with the reading.
- **Landing gates** (`checkLanding` and `gateMerged`, which run `runPushGate` in-process for `branches push` replays, close landings, `roadmap mirror`, `workflows close` and the ship close) follow Q7. Under the recommended B they skip the load check, so a landing behaves as it does today.
- **`bkit tests base`** gives a base-commit file whose load wait gave up a not-run reason naming the reading, instead of "no report from the base run".
- **CLI contract text:** the `summary` of `tests run`, `tests changed`, `tests red`, `tests green` and `branches push`, and the exit table in `.bkit/core/.bkit/cli.md`, say that exit 81 also means the machine's load stayed at or above its limit.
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

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q0 — Narrative and Success Criteria:** The issue is filed in the bug shape, which has no Narrative or Success Criteria, and no design was run, so the plan cannot take them from a source. The owner supplies them, or adopts the issue's own words. → The owner answers in the plan review.
  - A) Adopt the issue's "What should happen" word for word as the Narrative, and as the Success Criteria: test verbs and the push gate check the load before every test or static-check command; a wait that times out reports NOT RUN with the load reading and runs nothing; the briefs no longer need the rule — keeps the issue's own words, but they fit only if Q2 is answered B or C: the issue's first sentence says the verbs "run a project-configured wait-for-room command", which the recommended Q2 A does not build.
  - B) Adopt the issue's words with only the mechanism changed to match Q2 A, as the owner's own text: "bkit's test verbs and the push gate check the machine's 1-minute load against a configured limit before every test or static-check command. When the wait times out, the verb reports NOT RUN with the load reading and does not run. Briefs can then drop the rule, because the engine enforces it." The Success Criteria are A's three, with the third met outside this repo (see `Out of Scope`) — matches what the runbook builds; the owner confirms reworded text instead of the issue's own.
  - C) The owner writes a new Narrative and up to 5 Success Criteria — fits the answers to Q1-Q8 exactly, at the cost of one more owner edit.
  - Recommended: B) — the Narrative must describe the mechanism the runbook builds, and under the recommended Q2 A the issue's own first sentence does not; B keeps the rest of the issue's words, which state the outcome the owner approved for planning. Pick A only if you answer Q2 with B or C.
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
  - Recommended: A) — the load average is a machine reading, not an app-stack need, and Node provides it on every platform, so no consumer has to write anything (`Decision order` step 3: `.agents/rules.md` § Stack-agnostic asks for a script only for an app-stack need); then step 5, fewest moving parts once built, and goal `Engine over agents`.
  - Default if unanswered: the plan stops at Gate 1 until you answer, because A sets aside the mechanism the issue asks for (`Decision order` step 1, scope change); Q0 and Q1 stop the plan there anyway.
- **Q3 — What is the setting, and is it on by default?** The limit must be stated somewhere, and the default decides whether every consumer gets the check after an upgrade. → The owner confirms in the plan review.
  - A) A committed number in each repo's settings, default 1, that multiplies the machine's logical cores (1 × 10 cores = a limit of 10, the same as the current brief rule), with 0 turning the check off, seeded on install and upgrade like the free-disk setting: `bkit.workflows.maxLoadPerCore` in `package.json`, beside `bkit.workflows.minFreeGb` — the same value works on machines with different core counts; on by default, so every consumer's test verbs start waiting under load after the upgrade.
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
  - A) In bkit's own code, just before it starts each test command, which is before a heavy gate joins the tests-lock queue: in the two runners in `junit.ts` and before `bkit:lint:file` in `tests red` — one implementation covers gates and light runs on every host; the load can rise again while a gate waits in the lock queue, and a raw `pnpm bkit:gate:*` call outside the verbs is not checked.
  - B) Inside the machine-lock template, as a condition for taking a slot — checks at the exact moment a gate starts and counts as a credited queue wait for helper budgets; every consumer must merge the template, Bash must parse the load per OS, and light runs stay unguarded, so A is still needed.
  - C) Both A and B — the most complete; two implementations of one rule.
  - Recommended: A) — `Decision order` step 5: fewest moving parts and the only option that covers `tests red` / `green`; the tests lock already serialises heavy gates, so the load a queued gate meets is mostly its predecessor's.
  - Default if unanswered: the plan assumes A.
- **Q6 — Which environments run the check?** → The owner confirms in the plan review.
  - A) Only on a developer's own machine; CI and cloud sessions skip it. bkit already tells these apart: the `LOCAL` runtime, as `classify` in `.bkit/core/engine/commands/workflow/runtime.ts` detects it — a container or cloud VM can report the host's load, which would block a run that is not itself overloaded; cloud sessions are not guarded.
  - B) Every runtime except CI — guards cloud sessions too; a container's borrowed reading can stall them for the whole budget.
  - C) Every runtime, CI included — one rule everywhere; hosted CI runners would wait on load they cannot change.
  - Recommended: A) — `Decision order` step 2: the repo already treats cloud sessions as shared VMs and gives every non-local runtime a different tests-lock default (`724-tests-lock-fixed-slots-not-live-load`, `.bkit/core/.bkit/workflows.md` § Tests lock).
  - Default if unanswered: the plan assumes A.
- **Q7 — What does the load check do when bkit lands a branch on dev?** When bkit lands work on dev itself (a `branches push` replay, a close landing, `roadmap mirror`, `workflows close`, the ship close), it runs the push gate inside its own process, with git hooks off. That gate goes through the same runner as the pre-push hook, so it would wait for load too. At the end of the wait, today's landing code reads the stop as a failed gate ("landing bkit:gate:min failed (exit 75) — nothing pushed"), not as NOT RUN. The code is `checkLanding` in `.bkit/core/engine/commands/land.ts:204` and `gateMerged` in `.bkit/core/engine/commands/workflow/workflows.ts:1731`. → The owner decides, because both options change what the issue asked the push gate to do (`Decision order` step 1, scope).
  - A) Landing gates wait for load like any gate, and a give-up stops the landing as NOT RUN: exit 81 with the reading — keeps the rule everywhere bkit starts a gate; five landing verbs gain exit 81, and every workflow step that calls them needs a re-run route, an audit and more workflow words.
  - B) Landing gates skip the load check: `checkLanding` and `gateMerged` tell `runPushGate` that the check is not wanted, and it hands the gate `BKIT_LOAD_CHECKED=1` — no new stop and no new exit code at landing, so landings behave as today; the minimum gate at landing starts at any load, while a heavy full gate there still queues for the tests lock.
  - Recommended: B) — `Decision order` step 5: no new exit code on five verbs and no new workflow routes, the fewest moving parts once built; a landing's gate is short, or else already held back by the tests lock.
  - Default if unanswered: the plan stops at Gate 1 until you answer; Q0 and Q1 stop it there anyway. The runbook's Task 4 builds B; answering A replaces Task 4 with a task that maps a landing's load give-up to exit 81, plus the workflow routes.
- **Q8 — How does the build keep the word-ceiling gate green?** Tasks 7 and 8 add words to the build workflow (four exit-81 routes) and to four prompts (the longer exit-81 reason). A gate test fails whenever the word total of the workflow or prompt folder differs from its recorded ceiling, and only the owner can raise a ceiling, by typing a confirmation at a terminal (`pnpm bkit:text:ceiling update --reason "<why>"`; `docs/testing.md` § Runner configuration, Text ceiling). No agent, workflow or hook may run it. → The owner decides, because the raise is an owner-only action.
  - A) The owner raises both ceilings once, after Task 8's edits and before the Group 2 gate, by the words those edits add — keeps the new routes and reason complete; the build pauses for the owner at that point.
  - B) Tasks 7 and 8 keep each folder's word total unchanged by trimming the same number of filler words in the files they edit — the build runs unattended; trimming other standing lines risks changing their meaning and their recorded instruction entries.
  - Recommended: A) — `Decision order` step 2: earlier owner answers approve a ceiling raise for a new feature's own words (decision `1066-landing-may-raise-the-prompt-word-ceiling-by-about-214-words`), and the trims in B would edit lines outside this change (`Scope discipline`).
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Assumption:** A load wait counts against a helper's fallback budget, because `bkit tests progress` credits only waits it can see in the tests-lock queue → if a host sets a short fallback budget, a helper can expire while it waits for load (see `Suggested Scope Expansion`).
- **Assumption:** The integration tests force a give-up by setting a tiny `maxLoadPerCore` (for example `0.000001`) against the machine's real load, with `CI` cleared and `BKIT_RUNTIME=LOCAL` → if a test machine's 1-minute load reads exactly 0, the give-up test runs the gate and fails.
- **Assumption:** The brief rule lives only in the manager's prompt comments on #260, not in a shipped file (`git grep -n -i "1-minute load\|load below\|load is"` over `.bkit/core`, `.bkit/shared` and `.agents` finds none) → if a shipped file carries it, that file needs an edit in this change.
- **Assumption:** Raw `pnpm bkit:gate:*` calls and direct runner calls stay unchecked; `.agents/rules.md` § Local tests already limits agents' own runs to named files → if helpers keep bypassing the verbs, the brief rule cannot be dropped for those calls.
- **Assumption:** The wait budget is the host's: Claude Code ships `BKIT_LOCK_WAIT_S=1200`, while Codex, Antigravity, Cursor and OpenCode leave it unset, so the load wait there is 60 s before exit 81 and a re-run (`.bkit/core/.bkit/providers.md` § Long-running shell commands) → if a busy evening on those hosts keeps the load above the limit for minutes, each re-run costs an agent turn, and runs on those hosts finish unattended less often than on Claude Code (goal `Runs finish unattended`, rule `Provider parity`); raising those hosts' budgets is a host-settings change outside this plan.
- **Assumption:** `vitest.setup.ts` clears `CI` in every worker, so inside the repo's own suite the live check runs on CI runners too; the new tests therefore force each outcome themselves (an injected reader, or a tiny limit with a 0 s budget) and never depend on how long a wait takes → if a test depends on timing, it joins the open `...-flaky-under-machine-load` rows in `docs/failures.jsonl`.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **The smallest change (source: the issue's "Smallest fix", and the owner's 2026-12-14 choice to plan rather than debug because the fix is "a new setting with design choices"):** a `bkit.workflows.tests.waitForRoom` setting naming a project command, run before each test command, with NOT RUN on timeout. This plan keeps that scope (every test verb, the push gate, NOT RUN on timeout, one setting) and is not larger in moving parts: it moves the measurement from a consumer-written script into the engine (Q2), so no consumer writes a script. What the plan gives up against the issue's version: a consumer cannot add conditions beyond the load average. Recommended — `Decision order` step 3 (`.agents/rules.md` § Stack-agnostic asks for a script only for an app-stack need) then step 5; goal `Engine over agents`.
2. **Check inside the machine-lock template (Q5 B):** rejected — it misses `tests red` / `green`, needs every consumer to merge a copy-and-own script, and needs per-OS load parsing in Bash. `Decision order` step 5, fewest moving parts.
3. **Keep the brief rule and change nothing (Q1 B):** rejected — the issue shows five breaks in one evening; goal `Checks over instructions`, step 6. It stays the owner's call because it is the recorded decision (Q1).
4. **Exit 81 at once without waiting (Q4 B):** rejected — each high-load moment becomes an agent turn; the host wait budget already exists for exactly this wait. `Decision order` step 2 (`724-lock-wait-is-host-budget-not-constant`).
5. **A new `load` output key instead of reusing `lockHolder` (Q4 C):** rejected for now — it adds a field to every exit-81 caller and to the push status-file forwarding for no routing gain, since workflows route on the exit code alone. Step 5.
6. **One check inside `runToLog` instead of three call sites:** `runToLog` (`junit.ts:42`) is the single spawn point for `runGateUnderLock`, `runTestFile` and the `bkit:lint:file` call in `tests red`, so one check there would write the give-up line into the log by construction. Not adopted: the lint call passes no status file, so `tests red` could not tell a load give-up from a lint exit 75 without a new return shape, and `runToLog` would gain the config root, the budget and the note writer for every caller. No step of `Decision order` beats the runner placement, so step 2 keeps decision `1225-load-check-in-engine-runners`; the owner may still pick it at Q5.
7. **Landing gates wait and stop with exit 81 (Q7 A):** not recommended — five landing verbs gain an exit code and their workflow steps need re-run routes. `Decision order` step 5.
8. **Future phase — credit load waits in `bkit tests progress`:** a helper waiting for load is charged against a host's fallback budget today. Recommended as a follow-up once a host sets a fallback budget short enough to hit it (`Suggested Scope Expansion`).

## Out of Scope

The issue (bug shape) has no `Out of Scope` section. The plan excludes two items the issue names and three the plan reviews named:

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Dropping the load rule from the manager's helper briefs ("Briefs can then drop the rule") | `Exempt`: the briefs are the manager's prompt comments on #260, not a repo file, so no runbook task can change them; the engine check meets the goal without it. Deferral `1225-manager-briefs-drop-load-rule`. | The next #260 manager prompt version, after this ships. |
| Checking raw `pnpm bkit:gate:*` and raw runner calls through a host hook or the machine-lock template (#822, deferral `724-host-hook-catches-raw-test-runners`). These calls never reach the engine runners. This is the part of the issue's "the gate wrapper" that runs outside the verbs. | `Exempt`: under Q5 A the check sits in the engine runners; a raw call needs a per-host hook design with host parity, which is plan-sized. Deferral `1225-raw-gate-calls-skip-load-check`. | #822, which tracks the host hook for raw test runners. |
| Making the load-sensitive tests assert behaviour instead of wall-clock time, as the open `docs/failures.jsonl` rows propose. Holding back test starts under load lowers how often they fail, but it does not fix them. | `Exempt`: each fix is a test-assertion change in a different test file, unrelated to the load check. Deferral `1225-load-sensitive-tests-assert-behaviour`. | Each open `...-flaky-under-machine-load` failure row's own fix. |
| Counting load waits in `bkit tests progress` and the timing budgets, so a long load wait does not read as a slow run. | `Exempt`: it changes how helper budgets are credited, which needs its own design decision (see the first Assumption). Deferral `1225-credit-load-waits-in-tests-progress`. | A follow-up issue once a host's fallback budget is shorter than the wait budget. |
| Re-tuning the Vitest timeout budget (`vitest.timeout-budget.ts`) for a loaded machine. | `Exempt`: it needs measurements from real builds after the check ships. Deferral `724-timeout-budget-and-ci-serialisation-unchanged`. | The existing deferral's remediation: sample `[test-timeout-budget]` lines after this ships. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Route raw runner and raw `pnpm bkit:gate:*` calls through the checks with a host hook | `docs/deferrals.jsonl` `724-host-hook-catches-raw-test-runners` (TRIAGED); #822 — Route raw test-runner commands through the tests lock per host (OPEN) | The same helpers that started a scratch re-run at load 31.24 outside the verbs | Keep deferred; it needs a design decision on host hooks (also an `Out of Scope` row). |
| Credit load waits in `bkit tests progress`, as tests-lock queue waits are | #1052 — Helper timers and build gates fail under machine load (CLOSED); this plan's first Assumption | `.bkit/core/engine/commands/workflow/tests.ts` `observeHelper` | Needs a design decision; fold in only if a host's fallback budget is shorter than the wait budget. |
| Lock-wait budget too short for `bkit:generate` at a code step's finish | `docs/failures.jsonl` `steps-finish-generate-render-snapshot-lock-wait-60s` (OPEN) | The shared wait budget (Q4) | Keep separate. |
| Load-sensitive test flakes in the files this plan edits | `docs/failures.jsonl` `workflow-tests-red-proved-row-spawnsync-etimedout-under-load` (OPEN); #1217 — Guardrails parity test fails under machine load (OPEN) | `.bkit/core/engine/commands/workflow/tests.test.ts` (Task 6) | Keep separate; lower load may reduce them, but nothing here fixes them. |
| Machine-lock test flakes whose remediation is "re-run when fewer builds contend" or "re-run the gate when the 1-minute load is below 10" | `docs/failures.jsonl` `machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load` (OPEN), `machine-lock-jumped-run-keeps-front-order-flaky-under-machine-load` (OPEN) | Runs through the verbs now wait for that load automatically | Keep separate; re-triage both once this ships. |
| Child-deadline clock test flaky under load | `docs/failures.jsonl` `vitest-child-deadline-past-clock-test-timing-flaky-under-machine-load` (OPEN), whose remediation says the lasting fix "belongs with the machine-load work" | The machine-load work | Keep separate; its fix is a test-assertion change. |
| A lock waiter gave up at load 16.5 before the holder finished | `docs/failures.jsonl` `machine-lock-waiting-run-gave-up-before-holder-finished` (OPEN) | The shared wait budget (Q4) under high load | Keep separate. |
| Retune the local test time budget now that load is held down | `docs/deferrals.jsonl` `724-timeout-budget-and-ci-serialisation-unchanged` (OPEN) | Local gate run times | Keep deferred until the check has run on real builds. |

## Security & Privacy

- [ ] **User Input** — the one new input, `bkit.workflows.maxLoadPerCore`, is validated in `readBkitConfig` (finite number >= 0, else the default 1); a bad value cannot stop or skip a run beyond what `0` already allows.

No other row applies: no API route, database table, role-gated mutation, PII, redirect, webhook or secret. The status file the engine now writes is the existing private temp file (`os.tmpdir()`, a fresh random name per run), written by temp file plus rename like the lock script's.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** No new dependency. `os.loadavg()` and `os.availableParallelism()` are Node built-ins (Node v24.22.0 here; `availableParallelism` exists since Node 18.14). The manifest and lockfile stay unchanged.
- [ ] **Dependency Versions:** `pnpm -s bkit:deps:outdated` lists `vitest` 5.1.0 → 5.1.2, `lint-staged` 17.6.0 → 17.7.0, `oxlint` 1.92.0 → 1.96.0, `prettier` 3.9.10 → 3.10.2, `@types/node` 24.19.2 → 26.6.11, `cross-spawn` 7.1.2 → 8.0.0 and `vite` 6.4.5 → 8.4.1. None blocks this change: it adds no dependency and uses only `node:os` APIs typed in `@types/node` 24. Toolchain: Node v24.22.0, pnpm 10.34.9.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** Every file the runbook names was opened in this session. Missing owner input is Q0 (Narrative and Success Criteria), Q1 (the decision departure), Q2 (the measuring mechanism the issue asked for), Q7 (landing gates) and Q8 (the word-ceiling raise).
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
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Tests lock, § Runner configuration (Text ceiling, Time limits) | covered | § Tests lock gains a machine-load bullet (Task 8). The text-ceiling test reds on the workflow and prompt words Tasks 7 and 8 add; only the owner can raise it (Q8, Task 8). |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Log Format | covered | None: existing verb prefixes reused. |
| data-schema | `docs/data-schema.md` | no — no database, table or `status.jsonl` row change | none | none | None. |
| deployments | `docs/deployments.md` | no — no release or CI change; CI skips the check | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no log level or alert change | none | none | None. |
| setup | `docs/setup.md` | no — no local setup step changes | none | none | None. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register (searched for a load or room owner); `docs/knowledge.jsonl` `bkit-generate-graph-refresh-reads-index-not-worktree` | partial | No load-wait owner exists; `pnpm bkit:generate` refreshes the register from the staged index, so Task 8 rebuilds it from the working tree with `bkit-graphify.sh build` and `register`, then runs `pnpm bkit:graph:check`. |
| areas | `docs/areas.md` | yes | `docs/areas.md` row "Security and repository upkeep" (machine locks) | covered | None. |
| workflow mechanics | `.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § Rationale (Tests-lock wait), § Test and release mechanics § Tests lock | covered | Add the machine-load rule (Tasks 7 and 8). |
| templates | `.bkit/templates.md` | yes | `.bkit/core/.bkit/templates.md` § Machine lock (the status-file mapping bullet at line 1089), § Local test sleep prevention | partial | The lock template does not change (Q5 A), but the mapping bullet says light runs take no tests lock and lists no `load-high` outcome; Task 8 adds both. |
| shared clauses | `.bkit/instructions.md` | yes | `.bkit/instructions.md` § `tests-changed-lock-wait`, the remediate gate line (a local entry for `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:113`) and the `bkit-build` local entries; `docs/knowledge.jsonl` `instructions-store-clause-text-and-local-entries-need-hand-edits` | covered | Reword the exit-81 reason, move the old clause text to `retired` and hand-edit the local entries (Tasks 7 and 8). |
| CLI contract | `.bkit/cli.md` | yes | `.bkit/core/.bkit/cli.md` exit table (line 25) and the `tests` and `branches push` rows | covered | `cli-doc.ts` renders each verb's `summary`, not its `exitCodes`, so Tasks 3, 5 and 6 reword the summaries, Task 8 edits the exit table, and `pnpm cli:sync` regenerates the rows (Task 8). |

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
| Nested-call skip marker (`BKIT_LOAD_CHECKED`) | `.bkit/core/engine/commands/workflow/junit.ts` | `git grep -n "LOCAL_STACK_LOCK_OWNER"` (hits in `.bkit/templates/scripts/ci/bkit-machine-lock.sh`, `scripts/ci/bkit-machine-lock.sh`, `vitest.test-lock.ts`, `.bkit/core/.bkit/templates.md` and lock tests); `git grep -n -E "BKIT_[A-Z_]*(CHECKED\|NESTED\|INNER\|PARENT)\b"` over `.bkit/core/engine`, `vitest*.ts` and `scripts` (no hit) | `LOCAL_STACK_LOCK_OWNER_tests` — the lock script sets it to the holder's pid while a process tree holds the heavy tests lock, and `vitest.test-lock.ts` and the script's re-entry read it as "the tests lock is held" | NEW (reason b) | Extending it breaks its contract and its callers: the light runs in `runTestFile` and the `bkit:lint:file` call take no tests lock, so setting the owner marker there would make `vitest.test-lock.ts` and the lock script's re-entry skip taking a lock nobody holds. The new marker lives in the existing `junit.ts`; no new file. |
| Landing gates and the load check (Q7 B) | `.bkit/core/engine/commands/ci/push-gate.ts` | read `runPushGate` and its three callers (`ci.ts:1072`, `checkLanding` in `land.ts:204`, `gateMerged` in `workflows.ts:1731`) | `runPushGate` — already builds the base env it hands `runGateUnderLock`; missing a way to skip the check | EXTEND | Add an option that puts `BKIT_LOAD_CHECKED=1` in that env; `checkLanding` and `gateMerged` pass it. |
| Waiting notes and the give-up line on every verb | `.bkit/core/engine/commands/workflow/tests-changed.ts`, `.bkit/core/engine/commands/ci/push-gate.ts` | read `tests-changed.ts:300-335` (the log replay through `ctx.log`) and `runPushGate`'s `log` writer | each verb already has a prefixed log writer (`ctx.log`, `runPushGate`'s `log`) | EXTEND | Hand that writer to the runner as its note writer; no new logger. |
| NOT RUN for the `tests base` base-commit run | `.bkit/core/engine/commands/workflow/tests-base.ts` | read the base-commit run at `tests-base.ts:995-1060` and the `--diagnose` loop at `705-730` | the `--diagnose` loop already classifies `runTestFile` results with `classifyLockOutcome`; the base-commit run does not | EXTEND | Classify there too, and give a load give-up its own not-run reason. |
| CLI contract text for exit 81 | `.bkit/core/engine/commands/workflow/tests.ts`, `tests-changed.ts`, `branches.ts`; `.bkit/core/.bkit/cli.md` | read `nounSection` in `.bkit/core/engine/tools/cli-doc.ts:37-43` (renders `summary`, not `exitCodes`) and `cli.md` lines 25, 91, 399, 402 | each verb's `summary` and the hand-written exit table | EXTEND | Reword the summaries and the exit table; `pnpm cli:sync` renders the rows. |
| NOT RUN outcome for a load give-up | `.bkit/core/engine/commands/lib.ts` | read `LockStatus`, `readLockStatus`, `classifyLockOutcome`; `git grep -n "classifyLockOutcome"` (callers in `junit.ts`, `tests-base.ts`) | `classifyLockOutcome` — maps the status file to `lock-wait`, which every caller already turns into exit 81; missing the `load-high` outcome and an engine-side writer | EXTEND | Map `outcome=load-high` (exit 75 or null) to `lock-wait`; add a writer for the status file. |
| `tests run` shows the wait | `.bkit/core/engine/commands/workflow/tests.ts` | read the `run` verb's gate block (`runGate`, the `lockWait` emit) | `run` verb — prints `[machine-lock]` lines for a non-gate outcome; missing live load notes | EXTEND | Pass `ctx.log` as the note writer and print the give-up line. |
| `tests red` / `green` stop on a load give-up | `.bkit/core/engine/commands/workflow/tests.ts` | read the red file loop (`runToLog` for `bkit:lint:file`, `runTestFile`) and `greenRun`; `git grep -n "runTestFile"` | `red` / `green` verbs — stop with exit 4 on could-not-run; missing a wait outcome | EXTEND | Check before lint, classify each `runTestFile` result, exit 81 with no row. |
| Workflow routes for red and green | `.bkit/core/workflows/bkit-build.md` | `grep -n "tests red\|tests green"` in `.bkit/core/workflows/*.md` (build only) | the four red / green blocks — route 0 / 1 / 3 and send anything else to the Failure Path | EXTEND | Add `**If** exit 81 → end turn, re-run this block.` to each. |
| Static check of those routes | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | read the `tests run` and `branches push` exit-81 audits | `local-gate-audit.test.ts` — audits exit-81 routes for `tests run` and `branches push`; missing red / green | EXTEND | Add the red / green audit beside them. |
| Fixture CLIs in the repo's own suite skip the check | `vitest.setup.ts` | read its header and env-scrubbing jobs | `vitest.setup.ts` — already sets per-worker env for every test | EXTEND | Set `BKIT_LOAD_CHECKED=1` for every worker. |
| Docs and shared wording | `.bkit/core/.bkit/workflows.md`, `docs/testing.md`, `.bkit/instructions.md`, `.bkit/core/.bkit/templates.md`, `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` | `grep -n "Tests-lock wait\|### Tests lock"`; `grep -n "holds the machine-wide tests lock" .bkit/instructions.md .bkit/core/prompts/*.md`; `grep -n "Light runs" .bkit/core/.bkit/templates.md` | § Tests lock and the Rationale bullet; clause `tests-changed-lock-wait`; the remediate gate line (a local line in the prompt, with its local entry in the store); the templates mapping bullet | EXTEND | Add the machine-load rule, reword the exit-81 reason and add `load-high` to the mapping bullet. |

## Architecture & Component Changes

No new file, package or boundary. Every change extends an existing engine module, the build workflow, one prompt, their docs and the repo's own test setup.
**Ledger rows:** `1225-load-wait-shares-host-budget-exit-81`, `1225-load-check-local-runtime-only`, `1225-load-measured-by-engine`, `1225-max-load-per-core-setting`, `1225-load-check-in-engine-runners`, `1225-manager-briefs-drop-load-rule`, `1225-raw-gate-calls-skip-load-check`, `1225-load-sensitive-tests-assert-behaviour`, `1225-credit-load-waits-in-tests-progress`, `724-timeout-budget-and-ci-serialisation-unchanged`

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
- The limit: `null` (no check) when `classify` says the runtime is not `LOCAL`, when `maxLoadPerCore` is 0 or when `BKIT_LOAD_CHECKED` is set; else `maxLoadPerCore × os.availableParallelism()`. The environment is an input, not read from `process.env` inside the helper: the runners pass the env they hand the command (`opts.base` merged with `env`). `classify` gets the main checkout as its root, the way `classifyAt` finds it (`runtime.ts:132-135`), so a Cursor VM is detected from a build worktree too.
- `waitForRoom` — reads `os.loadavg()[0]`, returns at once below the limit, else re-reads every 5 seconds until the reading falls below the limit or the budget ends. It writes the waiting note (`waiting for room: 1-minute load {r}, limit {l} ({cores} cores × {n}), {s} s left`) at the first reading at or above the limit and then once per minute, never on every poll. One deadline per CLI process: the budget is `--lock-wait-s` when the verb passed it, else `LOCAL_STACK_LOCK_WAIT_S` from the env the runner hands the command, else `BKIT_LOCK_WAIT_S`, else 60. The environment, reader, clock, sleep and note writer are parameters, so unit tests inject them. The note writer has no default output: a caller that passes none prints nothing.
- `runGateUnderLock` and `runTestFile` call it before `runToLog`, and gain an optional `note` writer they hand to it. On a give-up they write the give-up line (`1-minute load {r}, limit {l}, waited {s} s — not started`, with no `[machine-lock]` prefix) into `log` (creating the file, or writing to the descriptor when `log` is one), write the `load-high` status file (`holder=1-minute load {r}, limit {l}, waited {s} s`, copied to `forwardStatusTo` too) and return exit 75 without starting the command. Otherwise the command's env gains `BKIT_LOAD_CHECKED=1`, and `LOCAL_STACK_LOCK_WAIT_S` set to the remaining budget; a run that did not wait passes the budget unchanged.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** the file exists; the `run` verb's gate block is at lines 3215-3300, `red`'s file loop at 3815-3870 and `green`'s `greenRun` at 4070-4095.
- `run`: hands `ctx.log` to the runner for live load notes, prints the give-up line, and describes `lockHolder` as the tests-lock holder or the load reading; its `summary` names the load wait as a cause of exit 81.
- `red`: the check runs before `bkit:lint:file`, with `ctx.log` as the note writer; a `runTestFile` result classified `lock-wait` stops the verb with exit 81 and no `build-tests-red` row; `exitCodes` gains 81 and the `summary` names it.
- `green`: `greenRun` hands `ctx.log` to `runTestFile`; a `lock-wait` result stops the verb with exit 81 and no audit row; `exitCodes` gains 81 and the `summary` names it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-changed.ts`

- **Existence Check:** the file exists; it maps `lock-wait` to exit 81 at lines 300-335 and reads the run's `log` straight after `runGateUnderLock` (line 320).
- Hand `ctx.log` to `runGateUnderLock` as its note writer. The mapping already covers the new outcome, and the log read works because a give-up now writes the log. The `lockHolder` output description and the verb's `summary` name the load reading.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`

- **Existence Check:** the file exists; the `--diagnose` loop classifies `runTestFile` at lines 716-722, and the base-commit run calls `runTestFile` at line 1006 with no classification.
- Both paths hand `ctx.log` to `runTestFile`. The base-commit run classifies each result; a `lock-wait` stops the base run with verdict `unknown` and the reason `not run: {holder}`.

#### [MODIFY] `.bkit/core/engine/commands/ci/push-gate.ts`

- **Existence Check:** the file exists; `runPushGate` at lines 161-188 calls `runGateUnderLock` with `log` = 2 (stderr) and its own `log` writer.
- Hand its `log` writer to `runGateUnderLock` as the note writer. Add an option that puts `BKIT_LOAD_CHECKED=1` in the base env it builds, for the landing callers (Q7 B).

#### [MODIFY] `.bkit/core/engine/commands/land.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** both exist; `checkLanding` calls `runPushGate` at `land.ts:204`, `gateMerged` at `workflows.ts:1731`.
- Both pass the skip option (Q7 B), so a landing gate never waits for load.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** the file exists; the `push` verb's `summary` renders `cli.md:91`.
- The `summary` says exit 81 also means the push gate gave up on load.

### Workflows, prompts and docs

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists; `tests red` at lines 717 and 897, `tests green` at 773 and 1258.
- Each of the four blocks gains `**If** exit 81 → end turn, re-run this block.`
- The render snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` mirrors the new lines and is regenerated in the same task.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists; clause `tests-changed-lock-wait` at line 4668, the remediate gate line's local entry at 11834, and the `bkit-build` local entries.
- The clause's exit-81 reason reads "another run holds the machine-wide tests lock, or the machine's load stays at or above its limit"; the old clause text moves to the clause's `retired` block; `pnpm instructions:sync` rewrites the carrying prompts.
- The local entries for the remediate gate line and the four new `bkit-build.md` route lines are edited by hand, because `pnpm instructions:sync` never writes a local entry.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`

- **Existence Check:** the file exists; line 113 is a local line, not a clause carrier.
- The line gets the same reworded exit-81 reason by hand.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `docs/testing.md`

- **Existence Check:** both exist; § Test and release mechanics § Tests lock and the Rationale's "Tests-lock wait" bullet.
- A machine-load bullet: the setting, the limit, the wait budget, NOT RUN as exit 81, the skipped environments and `BKIT_LOAD_CHECKED`.

#### [MODIFY] `.bkit/core/.bkit/templates.md`, `.bkit/core/.bkit/cli.md`

- **Existence Check:** both exist; the templates mapping bullet at line 1089 and the cli exit table at line 25.
- templates: light runs take no tests lock but wait for load, and the engine's `load-high` outcome maps to 81 like `gave-up`.
- cli: the exit table says exit 81 is a held tests lock or a load wait that ran out.

#### [MODIFY] `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** the file exists; the workflows ceiling at line 7 and the prompts ceiling at line 3.
- Written only by the owner's `pnpm bkit:text:ceiling update --reason "<why>"` at a terminal after Task 8's edits (Q8 A); no agent writes it.

### Repo test setup

#### [MODIFY] `vitest.setup.ts`

- **Existence Check:** the file exists; its header lists its jobs.
- Set `BKIT_LOAD_CHECKED=1` in every worker, so the suite's fixture CLI calls never wait on the machine's real load; tests of the check pass an explicit environment without it, or delete it.
- The marker reaches only spawns that inherit `process.env`. A test that spawns a test verb with an environment built from scratch does not get it; Task 3 searches for such spawns.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None. No file, symbol or script is replaced: the check adds to the runners, and the machine-lock template and its slots stay as they are. The prose rule it makes unnecessary lives in the manager's prompt comments on #260, not in a repo file (see `Out of Scope`).

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | § Test and release mechanics § Tests lock: a machine-load bullet (setting, limit, shared wait budget, exit 81 with the reading, skipped runtimes, `BKIT_LOAD_CHECKED`); the Rationale bullet "Tests-lock wait" names the load wait and `tests red` / `green` (Rationale: Task 7; § Tests lock: Task 8). |
| `docs/testing.md` | § Tests lock: the same machine-load bullet for this repo, plus the `vitest.setup.ts` marker (Task 8). |
| `.bkit/instructions.md` | Clause `tests-changed-lock-wait`: the exit-81 reason names the load wait, the old text moves to `retired`, and `pnpm instructions:sync` rewrites the carrying prompts (Task 8); the local entries for the remediate gate line (Task 8) and the four new `bkit-build.md` route lines (Task 7) are edited by hand. |
| `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` | Line 113, the remediate gate line, gets the reworded exit-81 reason by hand (Task 8). |
| `.bkit/core/.bkit/templates.md` | § Machine lock mapping bullet: light runs wait for load, and `load-high` maps to 81 (Task 8). |
| `.bkit/core/.bkit/cli.md` | The exit table (line 25) by hand; the verb rows regenerated from the reworded `summary` texts by `pnpm cli:sync` (Task 8). |
| `docs/capabilities.md`, `DETAILS.md` | Regenerated by `pnpm bkit:generate`, then rebuilt from the working tree with `bash scripts/graphify/bkit-graphify.sh build` and `register` (Task 8). |
| `scripts/gate/bkit-text-ceiling.json` | Raised by the owner at a terminal after Task 8's edits (Q8 A). |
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

Integration shape (advice only): one PR for all eight tasks.

<!-- bkit:group 1 start -->

### TASK GROUP 1: The load check in the engine runners

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add the `maxLoadPerCore` setting and seed it into every consumer
  - **UPDATE:** `BkitConfig` in `.bkit/core/engine/shared/settings.ts`: the `maxLoadPerCore` number field
  - **UPDATE:** `CONFIG_DEFAULTS` in `.bkit/core/engine/shared/settings.ts`: `maxLoadPerCore: 1`
  - **UPDATE:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: reads `bkit.workflows.maxLoadPerCore` as a finite number >= 0, else 1
  - **UPDATE:** `SEEDED_BKIT_DEFAULTS` in `.bkit/core/engine/install/modules/core.ts`: `workflows.maxLoadPerCore` from `CONFIG_DEFAULTS`
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: the new reader test
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: the seeded `workflows` block includes `maxLoadPerCore: 1`, and a consumer's own `maxLoadPerCore: 3` survives `seedBkitDefaults`
  - **READ:** `docs/security.md`: § Input validation
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DONE WHEN:** `readBkitConfig` returns `maxLoadPerCore` 2.5 for `2.5`, 0 for `0`, and 1 for a missing, negative, non-finite or string value; a fresh install seeds `"maxLoadPerCore": 1` and keeps a set value on upgrade, and the seeding test asserts both; both tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig reads workflows.maxLoadPerCore as a finite number 0 or more, else 1` fails on `maxLoadPerCore` being undefined in the returned config
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `seedBkitDefaults (via seedCorePackageJsonScripts) writes defaults where a key has one and an empty value only for a choice not made` fails on the seeded `workflows` block lacking `maxLoadPerCore`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Add `waitForRoom` and the `load-high` outcome
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: `BKIT_LOAD_CHECKED`, the limit helper (`null` off the `LOCAL` runtime, at `maxLoadPerCore` 0 or under `BKIT_LOAD_CHECKED`, else `maxLoadPerCore × os.availableParallelism()`; the environment is an input, never read from `process.env` inside the helper) and `waitForRoom` (injected environment, reader, clock, sleep and note writer; 5-second polls; the waiting note at the first reading at or above the limit and then once per minute; no default note output, so a caller that passes no writer prints nothing; returns the reading, the limit and the seconds waited, or a give-up)
  - **READ:** `classify` in `.bkit/core/engine/commands/workflow/runtime.ts`: the `LOCAL` runtime check, called with the injected environment
  - **READ:** `classifyAt` in `.bkit/core/engine/commands/workflow/runtime.ts`: how it finds the main checkout, which the limit helper passes to `classify` as its root
  - **READ:** `sleepSync` in `.bkit/core/engine/ledgers/status.ts`: the `Atomics.wait` sleep pattern to reuse
  - **UPDATE:** `LockStatus` in `.bkit/core/engine/commands/lib.ts`: `outcome` documents `load-high`, written by the engine only
  - **UPDATE:** `classifyLockOutcome` in `.bkit/core/engine/commands/lib.ts`: `outcome=load-high` with exit 75 or null is `lock-wait`, with any other exit `gate`
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: add the status-file writer beside `readLockStatus` (temp file plus rename, three LF-ended lines)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: five `waitForRoom` tests in a new `describe("waitForRoom")`; each passes an explicit environment with `BKIT_RUNTIME=LOCAL` and no `BKIT_LOAD_CHECKED` (except the skip case that sets it), so the marker Task 3 adds to `vitest.setup.ts` never changes what they assert
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: one test in `describe("tests-lock status file")`
  - **READ:** `docs/architecture.md`: § File placement (`junit.ts` stays a leaf)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `waitForRoom` with an injected environment and reader returns at once below the limit, returns after the reading falls, gives up at the deadline, writes the waiting note once per minute of injected clock and not per poll, and is skipped in the no-check cases (`CI=true` through the real `classify`, `maxLoadPerCore` 0, `BKIT_LOAD_CHECKED`); `classifyLockOutcome` maps `load-high` as stated; the six tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom starts at once while the 1-minute load is below the limit` fails on `waitForRoom` not being exported, or on a sleep being called below the limit
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom polls until the load falls below the limit and reports the seconds waited` fails on the wait returning before the injected reading falls
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited` fails on the give-up text lacking "1-minute load 12.27, limit 10.00, waited 60 s"
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll` fails on the note writer being called on every 5-second poll, or never, instead of "waiting for room" once at 0 s and once at 60 s
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED` fails on the injected reader being called in a no-check case
    - `.bkit/core/engine/commands/lib.test.ts` `tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit` fails on `classifyLockOutcome(75, load-high)` returning `gate`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Check the load before every gate that `runGateUnderLock` starts
  - **UPDATE:** `runGateUnderLock` in `.bkit/core/engine/commands/workflow/junit.ts`: an optional `note` writer handed to `waitForRoom`; wait for room before `runToLog`; on a give-up write the give-up line (no `[machine-lock]` prefix) into `log`, creating the file or writing to the descriptor when `log` is one, write the `load-high` status file (to `forwardStatusTo` too) and return exit 75 without starting the command; otherwise hand the command `BKIT_LOAD_CHECKED=1` and the remaining budget as `LOCAL_STACK_LOCK_WAIT_S`, passing the budget unchanged when there was no wait
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: hand `ctx.log` to `runGateUnderLock` as its note writer; the `lockHolder` output description and the verb's `summary` name the load reading
  - **UPDATE:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: hand its `log` writer to `runGateUnderLock` as the note writer
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: the `push` verb's `summary` says exit 81 also means the push gate gave up on load
  - **READ:** `runPush` in `.bkit/core/engine/commands/workflow/branches.ts`: its `lock-wait` → exit 81 mapping
  - **UPDATE:** `vitest.setup.ts`: set `BKIT_LOAD_CHECKED=1` in every worker and name the job in the header
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: two tests in `describe("runGateUnderLock")`; each passes `opts.base` with `BKIT_RUNTIME=LOCAL` and without `BKIT_LOAD_CHECKED` and `CI`, a fixture `package.json` with `maxLoadPerCore` `0.000001`, and `LOCAL_STACK_LOCK_WAIT_S=0` for the give-up
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.test.ts`: two tests in `describe("tests changed")`; each deletes `BKIT_LOAD_CHECKED` and `CI` from the environment, sets `BKIT_RUNTIME=LOCAL`, passes `--lock-wait-s=0` and writes a fixture `maxLoadPerCore` of `0.000001`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts`: one test in `describe("branches push through a real pre-push lock")`; the test clears `CI` and `BKIT_LOAD_CHECKED`, sets `BKIT_RUNTIME=LOCAL`, `BKIT_LOCK_WAIT_S=0` and a fixture `maxLoadPerCore` of `0.000001`
  - **READ:** `docs/testing.md`: § Tests lock
  - **DEPENDS ON:** 2
  - **DONE WHEN:** a load give-up in `runGateUnderLock` starts no command, writes the give-up line into its log and leaves a `load-high` status file; `bkit tests changed` prints the `[bkit-tests] waiting for room` note and exits 81 with the reading as `lockHolder`, with no ENOENT on its log read; `bkit branches push` exits 81 with the reading; `git grep -n -E "env: \{" -- '*.test.ts'` over the engine's test files finds no spawn of a bkit test verb with an environment built without `process.env`, or each such test sets `BKIT_LOAD_CHECKED=1` itself; the five tests and the full local suite pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file` fails on the command's marker file being written
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S` fails on the command's env lacking `BKIT_LOAD_CHECKED`
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate` fails on the gate running and the verb exiting 0
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed prints the waiting-for-room note while it waits` fails on stderr lacking "waiting for room"
    - `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` `branches push through a real pre-push lock branches push exits 81 with the load reading when the hook's push gate gives up on load` fails on the push going through and the remote ref moving

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Keep landing gates out of the load check (Q7 B)
  - **UPDATE:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: an option that puts `BKIT_LOAD_CHECKED=1` in the base env it hands `runGateUnderLock`
  - **UPDATE:** `checkLanding` in `.bkit/core/engine/commands/land.ts`: pass the option to `runPushGate`
  - **UPDATE:** `gateMerged` in `.bkit/core/engine/commands/workflow/workflows.ts`: pass the option to `runPushGate`
  - **UPDATE:** `.bkit/core/engine/commands/land.test.ts`: one test in `describe("pushToDev")`; it deletes `BKIT_LOAD_CHECKED` and `CI`, sets `BKIT_RUNTIME=LOCAL` and `BKIT_LOCK_WAIT_S=0`, and writes a fixture `maxLoadPerCore` of `0.000001`
  - **READ:** `pushToDev` in `.bkit/core/engine/commands/land.ts`: the landing path the test drives
  - **DEPENDS ON:** 3
  - **DONE WHEN:** a `pushToDev` landing under a limit far below the real load runs its gate and moves the remote `dev` ref; `checkLanding` and `gateMerged` both pass the option; the test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/land.test.ts` `pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check` fails on the landing throwing "failed (exit 75) — nothing pushed" instead of pushing

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Show the load wait in `bkit tests run`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: in the `run` verb, hand `ctx.log` to `runGateUnderLock` for the `[bkit-tests]` waiting notes, print the give-up line on a `load-high` lock wait next to the `[machine-lock]` lines, describe `lockHolder` as the tests-lock holder or the load reading, and name the load wait in the verb's `summary`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: one test in `describe("tests lock through a consumer's wrapped gate")` that drives both limits in turn; it deletes `BKIT_LOAD_CHECKED` and `CI` from the spawned env and sets `BKIT_RUNTIME=LOCAL`
  - **READ:** `docs/observability.md`: § Log Format
  - **DEPENDS ON:** 3
  - **DONE WHEN:** on a fresh fixture consumer, `bkit tests run` with a limit below the real load exits 81, prints the reading on stderr, writes no `test-run` row and never starts the gate, and with a limit far above the load runs the gate; before this task, Task 3's give-up line reaches only the gate log and the status file, never stderr; the test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `tests lock through a consumer's wrapped gate tests run under a limit below the real load exits 81 with the reading and runs no gate, and under a limit far above it runs the gate` fails on stderr lacking "1-minute load"

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Light runs, workflow routes and docs

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Check the load before `tests red`, `tests green` and `tests base` files
  - **UPDATE:** `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts`: the same optional `note` writer, wait, give-up (the give-up line written into `log`, the `load-high` status file written into its own status path) and env hand-over as `runGateUnderLock`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: in the `red` verb, wait for room before the `bkit:lint:file` call with `ctx.log` as the note writer; hand `ctx.log` to `runTestFile`; a `lock-wait` result (`classifyLockOutcome` on the run's exit code and status) stops the verb with exit 81 and no `build-tests-red` row; `exitCodes` gains 81 with its description, and the verb's `summary` names it
  - **UPDATE:** `greenRun` in `.bkit/core/engine/commands/workflow/tests.ts`: hand `ctx.log` to `runTestFile`; a `lock-wait` result stops the `green` verb with exit 81 and no audit row; the verb's `exitCodes` gains 81, and its `summary` names it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: both the `--diagnose` loop and the base-commit run hand `ctx.log` to `runTestFile`; the base-commit run (line 1006) classifies each result with `classifyLockOutcome`, and a `lock-wait` stops the base run with verdict `unknown` and the reason `not run: {holder}`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: two tests in `describe("bkit tests red / green")`; each deletes `BKIT_LOAD_CHECKED` and `CI`, sets `BKIT_RUNTIME=LOCAL` and `BKIT_LOCK_WAIT_S=0`, and writes a fixture `maxLoadPerCore` of `0.000001`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: two tests, one driving `--diagnose` and one driving the base-commit run, with the same environment set-up
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit tests red` and `bkit tests green` exit 81 on a load give-up with no row and no file run, and no ENOENT on their log reads; `bkit tests base --diagnose` gives that file a null verdict and exits 0; the base-commit run gives verdict `unknown` with a reason naming the load reading; the four tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row` fails on the planned test running and a `build-tests-red` row being written
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `bkit tests red / green green exits 81 on a load give-up and writes no audit row` fails on the verb exiting 1 or 4 instead of 81
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0` fails on the file being run and given a verdict
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason` fails on the reason reading "no report from the base run"

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Route exit 81 from `tests red` and `tests green` in the build workflow
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the two `tests red` blocks and the two `tests green` blocks gain `**If** exit 81 → end turn, re-run this block.` before their Failure Path route (run `pnpm instructions:show --file bkit-build.md` first)
  - **UPDATE:** `.bkit/instructions.md`: the `bkit-build` entries under `## Local Instructions` gain the four new route lines by hand, because `pnpm instructions:sync` never writes a local entry
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated with `pnpm exec vitest run .bkit/core/engine/render -u`, so the render snapshot matches the new lines
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Rationale bullet "Tests-lock wait" names the load wait and the `tests red` / `green` routes (index update for the workflow edit)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: one test beside `every tests run call site routes exit 81 to a re-run of its block`
  - **READ:** `docs/testing.md`: § Tiers this project has (Static), § Runner configuration (Text ceiling)
  - **DEPENDS ON:** 6
  - **DONE WHEN:** every `tests red` and `tests green` call site in `.bkit/core/workflows/*.md` routes exit 81 to a re-run of its block; the audit, `.bkit/core/engine/tools/instructions-coverage.test.ts` and the render snapshot test pass; `pnpm bkit:text:ceiling check` fails only on the workflows total, above its ceiling by exactly the words of the four route lines, which the owner's raise after Task 8 covers (Q8 A).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block` fails on a red block in `bkit-build.md` with no exit-81 route

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Document the machine-load rule and regenerate
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Test and release mechanics § Tests lock gains the machine-load bullet (setting, limit, shared wait budget, exit 81 with the reading, skipped runtimes, `BKIT_LOAD_CHECKED`)
  - **UPDATE:** `docs/testing.md`: § Tests lock gains the same bullet and the `vitest.setup.ts` marker
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: the § Machine lock mapping bullet (line 1089) says light runs take no tests lock but wait for load, and that the engine's `load-high` outcome maps to 81 like `gave-up`
  - **UPDATE:** `.bkit/instructions.md`: clause `tests-changed-lock-wait` says exit 81 means another run holds the tests lock or the machine's load stays at or above its limit, and its old text moves to the clause's `retired` block; the local entry for the remediate gate line takes the same reason; run `pnpm instructions:show --file bkit-build-plan-gaps-remediate.md` first, then `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync` when the report shows only that change
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: line 113, the remediate gate line, takes the same reason by hand, because it is a local line no sync rewrites
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the exit table (line 25) says exit 81 is a held tests lock or a load wait that ran out; the verb rows are regenerated from the reworded `summary` texts by `pnpm bkit:generate` (build into `dist/`, `cli:sync`, `instructions:sync`, `bkit upgrade`, render, graph refresh)
  - **UPDATE:** `docs/capabilities.md`: after `pnpm bkit:generate`, rebuild from the working tree with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, because the graph refresh inside `bkit:generate` reads the staged index
  - **UPDATE:** `DETAILS.md`: rebuilt by the same `build` and `register` run
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` at a terminal after this task's edits (Q8 A); no agent runs it
  - **READ:** `docs/testing.md`: § Tests lock, § Runner configuration (Text ceiling)
  - **DEPENDS ON:** 4, 5, 7
  - **DONE WHEN:** both docs and the templates bullet carry the machine-load rule; the clause carries the new reason in every carrying prompt, and the remediate prompt's line 113 carries it too; `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` pass; `pnpm bkit:generate` leaves no further diff on a second run; `pnpm bkit:graph:check` passes; this repo's `package.json` has `"maxLoadPerCore": 1` in `bkit.workflows`; after the owner's ceiling raise, `pnpm bkit:text:ceiling check` passes; `bkit check` passes.
  - **TEST FIRST:** n/a — docs, shared wording and regenerated files, no behaviour change

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Multi-file `tests base --diagnose`, `tests red`, `tests green` and `tests base` runs reset the load wait budget on every command, multiplying wait time past host timeouts under load
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:716` · **Round:** 1
  - **DONE WHEN:** One CLI invocation of `bkit tests base --diagnose` (`tests-base.ts:716`), `bkit tests base` (`tests-base.ts:1006`), `bkit tests red` (`tests.ts:3906,3941`) and `bkit tests green` (`tests.ts:4181`) shares a single remaining wait budget (`runTestFile` in `junit.ts:614` accepts an optional `budgetS` and returns `waitedS`, and each loop deducts waited seconds instead of starting a fresh `BKIT_LOCK_WAIT_S` budget per file or lint/test pair), matching `.bkit/workflows.md` § Tests lock and `docs/testing.md` § Tests lock so a multi-file run waits at most its budget in total and subsequent `--diagnose` files give up immediately once the budget is spent.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base --diagnose shares one wait budget across multiple failing test files` fails on the second failing file waiting a second full budget and recording waited 1 s instead of waited 0 s under a 1 s budget
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runTestFile honours an explicit budgetS and returns waitedS` fails on `runTestFile` ignoring a 0 s `budgetS` when the base env sets a longer wait and omitting `waitedS` from its result

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Non-finite `budgetS` or an overflowing `BKIT_LOCK_WAIT_S` / `LOCAL_STACK_LOCK_WAIT_S` digit string causes `waitForRoom` to hang indefinitely in `Atomics.wait` or an infinite poll loop
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:62` · **Round:** 1
  - **DONE WHEN:** `parseWaitSeconds` and `resolveLoadBudgetS` (`junit.ts:62-75`) reject `NaN`, `Infinity` and values whose millisecond conversion `n * 1_000` is non-finite or unsafe, falling back to the next env source or the 60 s default per `docs/security.md` § Input validation and `.bkit/workflows.md` § Tests lock, so `waitForRoom` never passes `NaN` or `Infinity` to `sleep` / `Atomics.wait`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings` fails on `resolveLoadBudgetS` returning NaN for NaN, Infinity for Infinity, and an overflowing value for a 306-digit `BKIT_LOCK_WAIT_S`
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom never passes NaN or Infinity to sleep on a non-finite budget` fails on `waitForRoom` invoking `sleep` with NaN when `budgetS` is NaN

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** `bkit tests base` reads `bkit.workflows.maxLoadPerCore` from the detached base-commit checkout instead of the current checkout, ignoring a local `maxLoadPerCore: 0` opt-out
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1006` · **Round:** 1
  - **DONE WHEN:** `runTestFile` (`junit.ts:614`) accepts an optional `configRoot` (defaulting to `top`) forwarded to `waitForRoom` for reading `readBkitConfig`, and `tests-base.ts:1006` passes `configRoot: top` (matching `readBkitConfig(top)` at `tests-base.ts:966,990`), so setting `maxLoadPerCore: 0` in the active checkout disables the load check in `bkit tests base` even when the base commit still enforces a positive limit (`.bkit/workflows.md` § Tests lock, `docs/testing.md` § Tests lock).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit` fails on `bkit tests base` skipping the base file and returning verdict unknown with a load give-up reason instead of running the file

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** Unredacted lock holder in `tests base` leaks local OS paths and sibling repository names into committed `status.jsonl` and tracker text
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1008` · **Round:** 1
  - **DONE WHEN:** `tests-base.ts` (`baseRun`) places `ran.lockStatus.holder` into `reason` only when `ran.lockStatus?.outcome === "load-high"` and non-empty (where the engine formats strictly the numeric `1-minute load …` sentence); for any other `lock-wait` outcome (`gave-up`, whose `holder` from `bkit-machine-lock.sh` carries an absolute local checkout path, OS username, PID, and potentially another repo's name on the same machine) it records `reason: "not run: tests lock held"` so `bkit decisions counts --base-check` never writes local paths or cross-repo names into git-tracked `status.jsonl` or tracker comments (`docs/security.md` § PII, § Public repo content; `.agents/rules.md` § Consumer names).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base redacts a tests-lock gave-up holder path from the base-commit reason` fails on `reason` containing the raw `/Users/...` lock-holder checkout path instead of `not run: tests lock held` when `bkit:test:file` writes `outcome=gave-up` with a local path holder and exits 75

<!-- bkit:task 12 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** `bkit tests base --diagnose` resets the load wait budget between `diagnoseFailures` and `baseRun`, waiting up to 2x `BKIT_LOCK_WAIT_S` in one CLI invocation and hitting host command timeouts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1004` · **Round:** 2
  - **DONE WHEN:** One invocation of `bkit tests base --diagnose` shares a single `remainingWaitS` budget initialized once in `testsBaseVerb.run` (`tests-base.ts:887`) across both `diagnoseFailures` (`tests-base.ts:710`, which accepts and returns the remaining budget instead of calling `resolveLoadBudgetS(process.env)` independently) and `baseRun` (`tests-base.ts:1004`), and `dist/` is rebuilt, so when `diagnoseFailures` exhausts `BKIT_LOCK_WAIT_S` under sustained load, `baseRun` inherits `0 s` remaining rather than waiting a second full budget (up to 2400 s on Claude Code, exceeding the host budget and risking a non-zero timeout kill that sends `bkit-build.md` to Failure Path), matching `.bkit/workflows.md` § Tests lock and `docs/testing.md` § Tests lock.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run` fails on the base-commit run waiting a second full budget instead of recording "waited 0 s" after the diagnostic pass already spent the 1 s budget

<!-- bkit:task 13 end -->
<!-- bkit:group 4 end -->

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
- [ ] **Unit (`.bkit/core/engine/commands/workflow/junit.test.ts`, `lib.test.ts`, `settings.test.ts`, `tests.test.ts`, `tests-base.test.ts`, `tests-changed.test.ts`, `.bkit/core/engine/commands/land.test.ts`):** the wait, the note cadence, the skip cases, the outcome mapping, the verbs' exit 81 and the landing skip; injected readers, or a tiny limit with a 0 s budget, force each outcome, so no test depends on how long a wait takes.
- [ ] **Integration (`tests-lock.integration.test.ts`, `branches-lock.integration.test.ts`, `core.integration.test.ts`):** real CLIs and real hooks in scratch consumers; each clears `BKIT_LOAD_CHECKED` and `CI` and sets its own limit.
- [ ] **Static (`local-gate-audit.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `agent-text-ceiling.test.ts`):** every red / green call site routes exit 81; the instruction store matches the edited lines; the word totals match the owner-raised ceilings.
- [ ] **Dogfood on a fresh scratch consumer:** `pnpm build`, then `node dist/cli.js install` and, in a second scratch consumer installed from the previous release, `node dist/cli.js upgrade`; both `package.json` files show `"maxLoadPerCore": 1` under `bkit.workflows`. Then run Manual Verification Steps 1-3 there and record their output (`.agents/rules.md` § Verify before complete).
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
