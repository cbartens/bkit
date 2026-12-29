# Brief: group 2 — The upgrade migration stays in its own checkout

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
- Group 2: The upgrade migration stays in its own checkout — this group
  - TASK 11: Keep the status-log rename to the checkout the upgrade runs in, and clear the last retired `by` literal — open
- Group 3: Who may answer, and the manager's answer command — next
  - TASK 5: Decide in the engine who may answer each option of a build pause — open
  - TASK 6: Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID — open
  - TASK 7: Refuse a manager answer that only the owner may give, before anything is written — open
- Group 4: What the build reads and shows, and the docs — later
  - TASK 8: Make `bkit decisions answers` ignore a manager answer outside a bound managed run, and have the build ask the owner about it — open
  - TASK 9: Show who may answer each option, with the commands, at a bound managed-run pause — open
  - TASK 10: Bring the catalogs, rules and project docs in line with the new values and the manager command — open

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Keep the status-log rename to the checkout the upgrade runs in, and clear the last retired `by` literal
  - **UPDATE:** `migrateDecisionAnswerBy` in `.bkit/core/engine/install/modules/core.ts`: rewrites `process.cwd()` only; delete the loop over `activeRoots(process.cwd())` and the `activeRoots` import, so it calls neither `activeRoots` nor `git worktree list` (the owner's answer to Q128, decision `1300-old-by-values-migrated-on-upgrade`)
  - **UPDATE:** `activeRoots` in `.bkit/core/engine/commands/workflow/plans.ts`: module-private again, with no export
  - **UPDATE:** `docs/migrations.md`: § Migrations row `Old decision-answer by values renamed` says it rewrites the checkout the upgrade runs in only, and that another worktree is migrated by its own upgrade after it merges the new engine
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: the test `migrateDecisionAnswerBy rewrites the status logs of a linked worktree` is replaced by the `TEST FIRST` test below; every test of the migration runs in a temporary repository, never the real checkout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: in `route --rerun records Try again by owner with why rerun`, the negative check on the raw status line reads the parsed row's `by` instead of holding the retired literal, so Task 3's search for retired `by` values prints nothing
  - **READ:** `docs/plans/202612/logs/1300-manager-s-answer/build-plan-verify-1-2.md`: § Identified Gaps Log
  - **READ:** `docs/plans/202612/logs/1300-manager-s-answer/build-decision-1-2.md`: Q2-Q5
  - **DONE WHEN:** the two tests below pass; `git grep -n -E 'activeRoots|worktree", "list' -- .bkit/core/engine/install/modules/core.ts` prints nothing; `git grep -n -E 'by: "(headless|rerun)"|"by":"(headless|rerun)"' -- ':(glob).bkit/core/engine/**/*.test.ts' ':!.bkit/core/engine/ledgers/migrate.test.ts' ':!.bkit/core/engine/install/modules/core.integration.test.ts'` prints nothing; `docs/migrations.md` names the checkout the upgrade runs in only; `pnpm build` leaves `dist/` matching the source; a dry run of the built `dist/` (`node dist/cli.js check`) logs no status-log rename outside this checkout.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` fails on the linked worktree's status log being rewritten to `"by":"worker"` by an upgrade run in the main checkout of a temp-dir repo
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun records Try again by owner with why rerun` fails on the parsed status row's `by` not being `"owner"` or its `why` not being `"rerun"`, checked on the parsed row instead of a retired literal

<!-- bkit:task 11 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Upgrade-path call of the status rewrite | `.bkit/core/engine/install/modules/core.ts` | `git grep -n 'migrateLedgerSchema\|function runBkitDocs'` | `migrateLedgerSchema`, called by `runBkitDocs` on install and upgrade | EXTEND | Add `migrateDecisionAnswerBy` beside it, recorded in the write set the same way, so a dry run computes the same writes. |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** exists; `runBkitDocs` at line 326, `migrateLedgerSchema` at 535.
- New `migrateDecisionAnswerBy(dryRun, ws, logPrefix)`, called by `runBkitDocs` after `migrateLedgerSchema`: runs `migrateStatusLogs(process.cwd(), dryRun)`, records each rewritten file in the write set and logs one `core:` line per file. It reads no other worktree: it never calls `activeRoots` or `git worktree list`, so a build running the old engine elsewhere keeps its own log (the owner's answer to Q128).

#### [MODIFY] `.bkit/core/engine/commands/workflow/plans.ts`

- **Existence Check:** exists; module-private `activeRoots` at line 495.
- Exports `activeRoots` for `migrateDecisionAnswerBy`.
