# Brief: group 7 — Challenge round 2 findings (tests)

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
- Group 3: Who may answer, and the manager's answer command — done
  - TASK 5: Decide in the engine who may answer each option of a build pause — done
  - TASK 6: Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID — done
  - TASK 7: Refuse a manager answer that only the owner may give, before anything is written — done
  - TASK 12: Read a challenge task's severity and fixable line through `parsePlanBlocks` in `whoMayAnswer` — done
- Group 4: What the build reads and shows, and the docs — done
  - TASK 8: Make `bkit decisions answers` ignore a manager answer outside a bound managed run, and have the build ask the owner about it — done
  - TASK 9: Show who may answer each option, with the commands, at a bound managed-run pause — done
  - TASK 10: Bring the catalogs, rules and project docs in line with the new values and the manager command — done
- Group 5: Challenge round 1 findings — done
  - TASK 13: A manager answer silently replaces an answer the owner already recorded on the same question, so the owner's `Stop` becomes the manager's `Try again` or the owner's `Fix now` becomes `Accept (assumed)` — done
  - TASK 14: A worker that passes the wrong `--point` answers an owner-asked plan review itself, recorded as `why: ask:false`, because the new attended-run refusal trusts the flag instead of the decision file's header — done
  - TASK 15: An owner or manager `Stop` at a bound managed-run pause publishes the operator's absolute home-directory paths, because the new `Who may answer` block lands in `PAUSE_SHOW`, which the handover quotes into a tracked file and the tracker — done
- Group 6: This repository's run logs carry the migrated answer labels — done
  - TASK 16: Commit the upgrade migration's rewrite of this repository's tracked run logs, so `bkit check` stops reporting drift — done
- Group 7: Challenge round 2 findings — this group
  - TASK 17: A security weakness in `migrateStatusLogs`: told privately — open
  - TASK 18: A manager or owner who runs the owner command that a worktree build's `Who may answer` block prints gets a hard deny on Claude Code, Cursor, OpenCode and Antigravity, because the block quotes the worktree's bkit path while the guard accepts only the main checkout's — open
  - TASK 19: A manager who runs the printed `--by=manager` command from the main checkout is refused, with exit 7, every `Accept` of a fixable `MEDIUM` / `LOW` challenge finding that the `Who may answer` block says he may give, because the engine reads the main checkout's copy of the plan, which lacks the challenge tasks the build wrote into its worktree — open
  - TASK 20: A manager that sends its answer a second time (a repeated relay, a re-run of its own command) after the worker recorded the fix task or routed the pause replaces the row the build acted on, so the item loses its `fixTask`, a resume writes a second fix task block, and the summary keeps the verify FAIL — open

## The work

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** A security weakness in `migrateStatusLogs`: told privately
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/migrate.ts:189` · **Round:** 2
  - **DONE WHEN:** told privately; every test of it runs in a temporary repository.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged` fails on the case told privately

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** A manager or owner who runs the owner command that a worktree build's `Who may answer` block prints gets a hard deny on Claude Code, Cursor, OpenCode and Antigravity, because the block quotes the worktree's bkit path while the guard accepts only the main checkout's
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:336` · **Round:** 2
  - **DONE WHEN:** `whoMayAnswerParts` resolves the bkit path for the main checkout, as `repo info` does (`repoRoot` / `mainCheckoutRoot` of the decision file's folder), so a pause written in a linked worktree prints manager and owner commands whose quoted path equals the guard's `ownerBkitPath`; the `--file` path stays the decision file's absolute path, and `handoverShow` stays free of both.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts in a linked worktree prints the owner command with the main checkout's bkit path` fails on the other-hosts owner form quoting `<worktree>/node_modules/.bin/bkit` instead of `<main>/node_modules/.bin/bkit` when the main checkout and the linked worktree each hold a `node_modules/.bin/bkit`

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** A manager who runs the printed `--by=manager` command from the main checkout is refused, with exit 7, every `Accept` of a fixable `MEDIUM` / `LOW` challenge finding that the `Who may answer` block says he may give, because the engine reads the main checkout's copy of the plan, which lacks the challenge tasks the build wrote into its worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1692` · **Round:** 2
  - **DONE WHEN:** `apply --by=manager` reads the `Plan:` file from the decision file's own checkout, the root `whoMayAnswerParts` uses, so a call from the main checkout, a linked worktree or any other folder returns the same verdict as the printed `Who may answer` lines for the same file.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause` fails on exit 7 naming `workflow:build.hard-blocker-accept`, because the main checkout's plan holds no block for the `MEDIUM` task that only the linked worktree's plan holds

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** A manager that sends its answer a second time (a repeated relay, a re-run of its own command) after the worker recorded the fix task or routed the pause replaces the row the build acted on, so the item loses its `fixTask`, a resume writes a second fix task block, and the summary keeps the verify FAIL
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1690` · **Round:** 2
  - **DONE WHEN:** `apply --by=manager` exits 2 and writes no row for any question in the call when that question's folded answer already carries a `fixTask`, or when a `build-decision` `step-done` row names the decision file in `artifacts`, naming the question or the file and that the build already acted on it; a manager answer on an unrouted question with no recorded fix task is written as today.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question whose recorded answer already carries a fix task` fails on exit 0 and `decisions answers` then printing the item with `fixTask: null`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a pause a build-decision row already routed` fails on exit 0 and a new `by: manager` row for the routed file

<!-- bkit:task 20 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 1 |
| migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 1 |
| apply --by=worker records by worker with why ask:false at an ask:false point | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply --by=worker records why headless in a headless run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply --by=worker refuses an ask:true point in an attended run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply refuses a retired --by value and names owner, manager and worker (one `it.each` over `headless` and `rerun`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| route --rerun records Try again by owner with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| record writes by worker on every row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| route --rerun in a bound managed run records Try again by manager with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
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
| apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| apply --by=manager refuses a question the owner already answered | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 14 |
| counts shows the manager command and both owner command forms with the absolute decision file path | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| counts handover show holds no absolute checkout path in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| check prints the same handover show on resume | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| counts and check write no absolute checkout path to the decision file or the status log in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 17 |
| counts in a linked worktree prints the owner command with the main checkout's bkit path | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 18 |
| apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 19 |
| apply --by=manager refuses a question whose recorded answer already carries a fix task | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 20 |
| apply --by=manager refuses a pause a build-decision row already routed | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 20 |
