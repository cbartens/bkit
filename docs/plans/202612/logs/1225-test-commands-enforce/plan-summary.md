Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- `1225-load-wait-shares-host-budget-exit-81`. Decided by step 2.
- `1225-load-check-local-runtime-only`. Decided by step 2.
- `1225-load-measured-by-engine`. Decided by step 3.
- `1225-max-load-per-core-setting`. Decided by step 5.
- `1225-load-check-in-engine-runners`. Decided by step 5.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/plan-v1-draft.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/related-deferrals.md`, `docs/plans/202612/logs/1225-test-commands-enforce/related-failures.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-related-issues.md` |
| plan-review | CONCERNS | 14 | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/plan-review-1.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-review-2.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/plan-v2-reviewed.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1225-test-commands-enforce/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/plan-v1-draft.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/related-deferrals.md`, `docs/plans/202612/logs/1225-test-commands-enforce/related-failures.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/plan-review-1.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-review-2.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1225-test-commands-enforce/plan-v2-reviewed.md`, `docs/plans/202612/logs/1225-test-commands-enforce/plan-update-check.md` |

## Acceptance Scenario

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
| The `bkit tests base` base-commit run hits a load give-up | The base check stops there with verdict `unknown` and a reason that says the file was not run and names the load reading, never "no report from the base run". |
| A runner gives up on load | It writes the give-up line into the log it was handed (to the file descriptor when the log is one, as `runPushGate` passes stderr), so `tests changed`, `tests red` and `tests green` find the log they read straight after the run. |
| The load reading falls below the limit before any wait | The command gets the budget unchanged as `LOCAL_STACK_LOCK_WAIT_S`, so rounding never turns a 2 s budget into 1 s. |
| A landing gate (`checkLanding` or `gateMerged` through `runPushGate`) starts at high load | Follows Q7; under the recommended B the landing gate skips the check and runs, as it does today. |
| A human's plain `git push` runs the pre-push hook at high load | The push gate waits up to `BKIT_LOCK_WAIT_S`, else 60 s, then refuses with the reading; the push does not happen. |
| The repo's own Vitest suite spawns the CLI on fixture repos outside CI | `vitest.setup.ts` sets `BKIT_LOAD_CHECKED=1`, so fixtures never wait on the machine's real load; the new tests clear it on purpose. |

## Open Questions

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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1225
```

Or, to address the reasons first: `/bkit-plan #1225`
