# Brief: group 3 — Who may answer, and the manager's answer command (tests)

Plan: Record who answered each decision pause (owner, manager or worker) Implementation Plan

## Why and what

### Context

In a managed run, the manager may answer some build decision pauses itself, but no `bkit` command can record that answer. `bkit decisions apply` takes only `--by=headless`, `--by=owner` and `--by=rerun`, so the #1288 and #1046 builds recorded the manager's plan-review answer as the workflow agent's own `headless` answer with a false `why: ask:false`, on a point (`build.plan`) only the owner may answer.

This plan:

- Renames the `decision-answer.by` values per the owner's 2026-12-21 naming decision: `by` says who decided (`owner`, `manager`, `worker`), `why` says how (`headless`, `ask:false`, `settled`, `rerun`, `managed-run`).
- Adds `bkit decisions apply --by=manager`, which checks each chosen option against the managed-run authority rules and refuses an owner-only answer.
- Makes `bkit decisions answers` ignore a manager answer outside an active managed run bound to the decision file's FID.
- Prints, in a bound managed run, who may answer each option and the command for each (the issue's 2026-12-24 comment; settled as Assumption 7). The owner command takes the form for the manager's host, read from a `host` file the manager writes beside the run's `active` marker; a run with no `host` file prints both forms, each labelled with its host (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`). `/bkit-manage` (#1073) writes that file in each per-host copy, and until then the manual #260 manager prompt writes it; this plan does not plan that work.
- Fixes the readers that match `by` by exact value, and rewrites rows written before the rename once, during `bkit upgrade`, in the checkout it runs in only; another worktree's logs are rewritten by its own upgrade once it has merged the new engine (the owner's answers to Q2 and Q128, decision `1300-old-by-values-migrated-on-upgrade`).

**Source:** `docs/plans/202612/logs/1300-manager-s-answer/plan-input-1.md` (bug-shape issue body, four comments, owner naming decision). No design doc and no earlier plan exist. Workstreams: none named, so the whole issue is in scope. Plan caps: 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task.

**Workstream dependencies:** None.

**Ledger rows this change closes at ship:** the issue's 2026-12-21 comment marks three deferrals as covered and asks to close them when this lands. This plan closes two of them: `1153-runtime-typescript-ask-policy-registry` and `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba`. The third, `1153-manager-answer-command-and-attribution-readers`, is not closed by this plan: the plan builds only its command and summary parts, and its other parts are re-deferred under `1300-oos-manager-attribution-readers-rest` (`Out of Scope`); `Suggested Scope Expansion` row 1 leaves folding them in to the owner. The open failure `manager-try-again-rerun-grants-no-fix-round` is the same defect seen from the loop side: Task 6's route test covers it. No runbook task writes or closes a ledger row.

**Related Issues:**

- #1300 — A manager's answer can only be recorded as headless or owner (OPEN) — https://github.com/cbartens/bkit/issues/1300
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/1347
- #260 — Create and refine the bkit-manage prompt (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1153 — Who may answer each ask-the-human rule in a managed run (CLOSED) — https://github.com/cbartens/bkit/issues/1153
- #1193 — Status rows: one set of types for owner and manager directions (CLOSED) — https://github.com/cbartens/bkit/issues/1193
- #1288 — OpenCode v2 plugins miss read path, repo cwd and compaction (CLOSED) — https://github.com/cbartens/bkit/issues/1288
- #1046 — Measure idle time on Codex, OpenCode, Cursor and Antigravity (CLOSED) — https://github.com/cbartens/bkit/issues/1046
- #1234 — Let the owner answer from any chat through the host's Allow prompt (CLOSED) — https://github.com/cbartens/bkit/issues/1234
- #1342 — Batch owner decisions throughout managed runs (CLOSED) — https://github.com/cbartens/bkit/issues/1342
- #1341 — Feature: Reduce interruptions in managed runs across hosts (CLOSED) — https://github.com/cbartens/bkit/issues/1341
- #1335 — Plan review ignores its ask setting in managed runs and at ship (OPEN) — https://github.com/cbartens/bkit/issues/1335
- #1073 — Prepare and install /bkit-manage across all five hosts (OPEN) — https://github.com/cbartens/bkit/issues/1073

---

### Narrative

In a managed run, the manager answers a worker's decision pause with one command, and the run records that the manager decided and by which step, or refuses when only the owner may answer.

### Success Criteria

1. `bkit decisions apply --by=manager` records the manager's chosen option as a `decision-answer` row with `by: manager`, the deciding `step`, and `goal` when step 6 decided.
2. `--by=manager` refuses an owner-only point or option, including `build.plan` and any unclassified point, writes nothing and names the point.
3. Every `decision-answer` row's `by` is `owner`, `manager` or `worker`, and no `ask: true` point gets `why: ask:false`.
4. Owner-only readers (ship's confirmation lines, `UNSETTLED`, `CHECK_HARM`) still ignore manager rows, while a manager `Try again` continues a loop.
5. `bkit decisions answers` honours a `by: manager` row only inside an active managed run bound to the FID.

Source: the #1300 issue body, `### Narrative` and `### Success Criteria`, word for word; the owner had #1300 retyped as a Task with this wording on 2026-12-24 (answer to Q1).

### Out of Scope

The issue has no `Out of Scope` section. The plan review and scope check named these exclusions; each has a `docs/deferrals.jsonl` row.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| A liveness contract for `<git-common>/bkit-outbox/manage/*/active` markers: who writes a marker, what it holds, and when it is removed (deferral `1300-oos-managed-run-marker-liveness`) | `Exempt`: the plan records and checks who answered; a liveness signal is a new contract with the manual manager prompt, which this repository does not hold; the owner chose to make marker removal the manager's job instead (answer to Q8). | The manager prompt on #260, or the managed-run marker work in #1073. |
| The rest of deferral `1153-manager-answer-command-and-attribution-readers`: `via` / `words` checks on `owner-answer` and `decision-answer` rows, the harvest and `status.ts` split of manager-answered stops from owner waits and `human-confirm` friction, and the `docs/observability.md` note (deferral `1300-oos-manager-attribution-readers-rest`) | `Exempt`: the manager's command, its checks and the summary listing meet the issue's goal; the rest adds reporting on top of them. | #260 WS-5 and WS-14, and #1073, as the original row names. |
| Failure `later-group-takeover-invisible-to-gate-rerun`: the gate re-run in `decisions route` looks for pending takeovers in the current group only (deferral `1300-oos-later-group-takeover-gate-rerun`) | `Exempt`: it concerns takeover scoping in `decisions route`, not who answers; the plan does not change that code. | Its own fix, from the failure row. |
| Reconcile authority row `prompt:gate-opt-out-forbidden` (Group `2`, workers may take a manager `Fix now` for an opt-out) with `whoMayAnswer`, which makes the `forbids it` hard blocker owner only for every option (deferral `1300-oos-gate-opt-out-authority-reconcile`) | `Exempt`: `whoMayAnswer` fails closed to the owner, which is safe; letting the manager answer it widens manager authority, which is an owner decision. | A later change to `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `whoMayAnswer`. |

### Sensitive-file changes

**Sensitive-file changes:**
- `.bkit/core/engine/install/version-file.ts` (Task 1): `mergeCanonicalHashes` also skips `docs/plans/*/logs/*/status.jsonl`, beside the ledgers it skips today, so `bkit check` never records a drift hash for a run log the upgrade rewrites. It removes no hash that exists today, because the install never wrote a status log. Listed because the file decides what `bkit check` treats as drift. Approved by the owner exactly as written: "Q115 A", 24 December 2026, https://github.com/cbartens/bkit/issues/1300#issuecomment-8033302510.

## Where it fits

- Group 1: Rows name who decided — done
  - TASK 1: Rewrite old `by` values once during `bkit upgrade` — gaps carried by TASK 11 — done
  - TASK 2: Switch the status-log readers to `worker`, `manager` and `owner` with `why: rerun` — done
  - TASK 3: Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary — gaps carried by TASK 11 — done
  - TASK 4: Tell whether an active managed run lists a FID, and name the manager on a re-run answer in that run — done
- Group 2: The upgrade migration stays in its own checkout — done
  - TASK 11: Keep the status-log rename to the checkout the upgrade runs in, and clear the last retired `by` literal — done
- Group 3: Who may answer, and the manager's answer command — this group
  - TASK 5: Decide in the engine who may answer each option of a build pause — open
  - TASK 6: Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID — open
  - TASK 7: Refuse a manager answer that only the owner may give, before anything is written — open
- Group 4: What the build reads and shows, and the docs — next
  - TASK 8: Make `bkit decisions answers` ignore a manager answer outside a bound managed run, and have the build ask the owner about it — open
  - TASK 9: Show who may answer each option, with the commands, at a bound managed-run pause — open
  - TASK 10: Bring the catalogs, rules and project docs in line with the new values and the manager command — open

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Decide in the engine who may answer each option of a build pause
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: new exports `MANAGER_ANSWER_POINTS` (`VERIFY_GAPS` from `verify` → `build.verify`, from `holistic` → `build.holistic`, `TESTS_LOOP` → `build.tests`, `CHALLENGE` → `build.challenge`) and `OWNER_ONLY_QUESTIONS` (`PLAN_REVIEW` → `ask:build.plan`, `CHECK_HARM` → `workflow:build.check-harm`, `UNSETTLED` → `workflow:build.unsettled`, `UNPROVEN` and `CHANGED_TESTS` → `workflow:build.test-exception`), beside `ASK_POINTS`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: new export `whoMayAnswer(read, rel, item, option)` returning `{ by: "manager" | "owner", point }` per the rules in `Architecture & Component Changes`; a challenge `Accept` reads the task's `**Severity:**` and `**Fixable:**` from the `Plan:` file through `parsePlanBlocks`, and an unreadable task is owner only
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plan-blocks.ts`: exports `SEVERITY`, moved from `summary.ts`, for `whoMayAnswer`
  - **DELETE:** `SEVERITY` in `.bkit/core/engine/commands/workflow/summary.ts`: the module-private declaration; `summary.ts` imports it from `plan-blocks.ts`, which avoids `open-decision.ts` and `summary.ts` importing each other
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: asserts every `MANAGER_ANSWER_POINTS` point is a Group `2` row and every `OWNER_ONLY_QUESTIONS` point a Group `4` row of the canonical table
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: task blocks and their meta lines
  - **READ:** `DecisionItem` in `.bkit/core/engine/commands/workflow/open-decision.ts`: `recommended`, `title`, `options`
  - **READ:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority
  - **READ:** `.bkit/core/.agents/rules.md`: § Manager Rules **Owner-only questions**
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the ten tests below pass; `summary.ts` imports `SEVERITY` from `plan-blocks.ts` and declares no copy; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a verify loop question is the manager's for every option` fails on `whoMayAnswer` not existing, so the test file does not load
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a verify gap is the manager's to fix and the owner's to accept` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a challenge Accept is the manager's for MEDIUM and the owner's for HIGH` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a challenge finding with no readable severity is the owner's to accept` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an item with no recommended option is the owner's for every option` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Sensitive files item is the owner's for every option` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review is the owner's and names ask:build.plan` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an unknown pause question is the owner's and reads unclassified` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `each owner-only pause question names its table point` fails on `whoMayAnswer` not existing, so `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS` name no point
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups` fails on `MANAGER_ANSWER_POINTS` not being exported from `shared/settings.ts`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--by` also takes `manager`; it needs `managedRunFor(cwd, fid)` (else exit 2, `no active managed run lists {FID}`), `--answer=Q{n}={letter}` (repeatable), `--step` (1-6, `stepFlags`), `--goal` at step 6 and `--reason` (one line, `lineFlag`); rows carry `by: "manager"`, `why: "managed-run"`, `point`, `question`, `chose`, `reason`, `step`, `goal`, `runtime`, and an `Accept` is written `Accept (assumed)` with `assumed: true`; `--fix-task` works with it as with `--by=owner`; `--step`, `--goal` and `--reason` stay refused as unknown flags with `--by=owner` and `--by=worker`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: flag help names `--by=manager`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/lib.ts`: Task 4's `managedRunFor` binding check
  - **READ:** `stepFlags` in `.bkit/core/engine/commands/workflow/decisions.ts`: step and goal checks
  - **READ:** `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts`: already accepts a manager `Try again`
  - **READ:** `isOwnerAccepted` in `.bkit/core/engine/commands/workflow/summary.ts`: ship's "Confirmed by you" lines count only the owner's own answer
  - **READ:** `stateAtShip` in `.bkit/core/engine/commands/workflow/summary.ts`: the ship state line an assumed manager `Accept` reaches
  - **READ:** `docs/security.md`: § Input validation
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** the five tests below pass; the existing test `refuses --reason as an unknown flag` in `.bkit/core/engine/commands/workflow/decisions.test.ts` still passes; Task 3's `a manager answer in a managed run reaches the build summary` and `a manager Accept is listed as assumed, not confirmed by you, at ship` in `.bkit/core/engine/commands/workflow/summary.test.ts` still pass; `pnpm cli:sync` and `pnpm build` leave `bkit check` passing; `decisions apply --help` lists `manager`. The single-line `--reason` check reuses `lineFlag`, whose existing tests cover a line break, and the missing-marker case is covered by Task 4's `managedRunFor` tests (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager answers a verify loop question in a bound managed run` fails on "--by must be owner, manager or worker" refusing `manager`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses when no active marker lists the FID` fails on the message lacking "no active managed run lists"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager needs --step and --goal at step 6` fails on the refusal naming the `--by` value instead of `--step`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records Accept as Accept (assumed)` fails on no row being written
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a manager Try again at a used-up verify loop grants one more fix round` fails on `decisions route` printing `granted: false` after the manager's answer is refused

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Refuse a manager answer that only the owner may give, before anything is written
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: with `--by=manager`, every `--answer` passes `whoMayAnswer` before any row is written; one refused answer refuses the whole call with exit `EXIT_OWNER_ONLY`, naming each refused question, option and point, and writes no row for the allowed answers either
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: new `EXIT_OWNER_ONLY = 7` beside `EXIT_HARD_BLOCKERS`, listed in `apply`'s `exitCodes`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 5's `whoMayAnswer` rules
  - **READ:** `decisions route` in `.bkit/core/engine/commands/workflow/decisions.ts`: the `UNSETTLED` and `CHECK_HARM` branches (lines 1842-1915) continue only on the owner's own answer
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** the four tests below pass; `pnpm cli:sync` and `pnpm build` leave `bkit check` passing; `decisions apply --help` lists exit code `7`. An unclassified pause is proven owner only by Task 5's `an unknown pause question is the owner's and reads unclassified`, which this task's refusal reads (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a plan review and names ask:build.plan` fails on exit 2 with no "ask:build.plan" in the message
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding` fails on no manager row for `Fix now`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager writes no row when one answer in the call is owner only` fails on exit 2 with no "workflow:build.hard-blocker-accept" in the message
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an owner-only pause and route still waits for the owner` (one `it.each` over `UNSETTLED` and `CHECK_HARM`, its title without `%s`, so both rows report this name) fails on exit 2 with no "workflow:build.unsettled" or "workflow:build.check-harm" in the message; each row then seeds a `by: manager` answer (`Try again` for `UNSETTLED`, `Run check` for `CHECK_HARM`) and asserts `decisions route` does not continue the pause

<!-- bkit:task 7 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Switch the status-log readers to `worker`, `manager` and `owner` with `why: rerun` — `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`
- TASK 3 (group 1, done): Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary — gaps carried by TASK 11 — `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `.bkit/core/.bkit/cli.md`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/plans.test.ts`, `.bkit/core/engine/commands/workflow/tasks.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `.bkit/core/engine/checks/tips/index.test.ts`, `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`, `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`
- TASK 4 (group 1, done): Tell whether an active managed run lists a FID, and name the manager on a re-run answer in that run — `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| an automatic Stop by worker stays automatic in a live session | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| apply --by=worker records by worker with why ask:false at an ask:false point | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply --by=worker records why headless in a headless run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply --by=worker refuses an ask:true point in an attended run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply refuses a retired --by value and names owner, manager and worker (one `it.each` over `headless` and `rerun`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| route --rerun records Try again by owner with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| record writes by worker on every row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| route --rerun in a bound managed run records Try again by manager with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| a verify loop question is the manager's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a verify gap is the manager's to fix and the owner's to accept | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a challenge Accept is the manager's for MEDIUM and the owner's for HIGH | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a challenge finding with no readable severity is the owner's to accept | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| an item with no recommended option is the owner's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a Sensitive files item is the owner's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| a plan review is the owner's and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| an unknown pause question is the owner's and reads unclassified | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| each owner-only pause question names its table point | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| the engine's who-may-answer points match the authority table groups | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 5 |
| apply --by=manager answers a verify loop question in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager refuses when no active marker lists the FID | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager needs --step and --goal at step 6 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager records Accept as Accept (assumed) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| a manager Try again at a used-up verify loop grants one more fix round | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager refuses a plan review and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager writes no row when one answer in the call is owner only | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager refuses an owner-only pause and route still waits for the owner (one `it.each` over `UNSETTLED` and `CHECK_HARM`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| answers nulls a manager answer outside an active managed run and flags it | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| answers prints a manager answer inside a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| counts shows who may answer each option in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows an unclassified pause as owner only | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows the manager command and both owner command forms with the absolute decision file path (a run with no `host` file, or one naming no known host) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows only the owner command form for the host the run's host file names (one `it.each` over `codex` and `claude`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| check shows the same who-may-answer lines on resume | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts show is unchanged outside a managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| route --rerun records Try again by owner with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
