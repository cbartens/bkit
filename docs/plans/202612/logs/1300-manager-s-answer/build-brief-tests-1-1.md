# Brief: group 1 — Rows name who decided (tests)

Plan: Record who answered each decision pause (owner, manager or worker) Implementation Plan

## Why and what

### Context

In a managed run, the manager may answer some build decision pauses itself, but no `bkit` command can record that answer. `bkit decisions apply` takes only `--by=headless`, `--by=owner` and `--by=rerun`, so the #1288 and #1046 builds recorded the manager's plan-review answer as the workflow agent's own `headless` answer with a false `why: ask:false`, on a point (`build.plan`) only the owner may answer.

This plan:

- Renames the `decision-answer.by` values per the owner's 2026-12-21 naming decision: `by` says who decided (`owner`, `manager`, `worker`), `why` says how (`headless`, `ask:false`, `settled`, `rerun`, `managed-run`).
- Adds `bkit decisions apply --by=manager`, which checks each chosen option against the managed-run authority rules and refuses an owner-only answer.
- Makes `bkit decisions answers` ignore a manager answer outside an active managed run bound to the decision file's FID.
- Prints, in a bound managed run, who may answer each option and the command for each (the issue's 2026-12-24 comment; settled as Assumption 7). The owner command takes the form for the manager's host, read from a `host` file the manager writes beside the run's `active` marker; a run with no `host` file prints both forms, each labelled with its host (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`). `/bkit-manage` (#1073) writes that file in each per-host copy, and until then the manual #260 manager prompt writes it; this plan does not plan that work.
- Fixes the readers that match `by` by exact value, and rewrites rows written before the rename once, during `bkit upgrade`, in the checkout it runs in and in every other live worktree (the owner's answers to Q2 and Q9, decision `1300-old-by-values-migrated-on-upgrade`).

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

- Group 1: Rows name who decided — this group
  - TASK 1: Rewrite old `by` values once during `bkit upgrade` — open
  - TASK 2: Switch the status-log readers to `worker`, `manager` and `owner` with `why: rerun` — open
  - TASK 3: Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary — open
  - TASK 4: Tell whether an active managed run lists a FID, and name the manager on a re-run answer in that run — open
- Group 2: Who may answer, and the manager's answer command — next
  - TASK 5: Decide in the engine who may answer each option of a build pause — open
  - TASK 6: Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID — open
  - TASK 7: Refuse a manager answer that only the owner may give, before anything is written — open
- Group 3: What the build reads and shows, and the docs — later
  - TASK 8: Make `bkit decisions answers` ignore a manager answer outside a bound managed run, and have the build ask the owner about it — open
  - TASK 9: Show who may answer each option, with the commands, at a bound managed-run pause — open
  - TASK 10: Bring the catalogs, rules and project docs in line with the new values and the manager command — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Rewrite old `by` values once during `bkit upgrade`
  - **UPDATE:** `.bkit/core/engine/ledgers/migrate.ts`: new exports `migrateStatusAnswerText(text)`, `migrateStatusLogs(root, dryRun)` and `isStatusLog(relPath)`, as `Architecture & Component Changes` describes: a `decision-answer` row with `by: "headless"` becomes `by: "worker"`, one with `by: "rerun"` becomes `by: "owner"` with `why: "rerun"`, every other line stays byte for byte, and an old copy whose rewrite is already in the file is dropped
  - **UPDATE:** `runBkitDocs` in `.bkit/core/engine/install/modules/core.ts`: calls the new `migrateDecisionAnswerBy(dryRun, ws, logPrefix)` after `migrateLedgerSchema`; it runs `migrateStatusLogs(process.cwd(), dryRun)`, records each rewritten file in the write set and logs one `core:` line per file, so a dry run computes the same writes
  - **UPDATE:** `mergeCanonicalHashes` in `.bkit/core/engine/install/version-file.ts`: also skips `isStatusLog` paths, so a rewritten run log never gets a drift hash
  - **UPDATE:** `activeRoots` in `.bkit/core/engine/commands/workflow/plans.ts`: exported; `migrateDecisionAnswerBy` also runs `migrateStatusLogs` on every other live worktree it lists, logging those files without recording them in the write set (the owner's answer to Q9)
  - **UPDATE:** `docs/migrations.md`: § Migrations row `Old decision-answer by values renamed` (where it runs, including every other live worktree, what it rewrites, release range "up to 6.3.x", the test files below)
  - **READ:** `migrateLedgerText` in `.bkit/core/engine/ledgers/migrate.ts`: the rewrite and old-copy pattern
  - **READ:** `migrateLedgers` in `.bkit/core/engine/ledgers/migrate.ts`: target lock, pending-intent refusal, temp file and rename
  - **READ:** `migrateLedgerSchema` in `.bkit/core/engine/install/modules/core.ts`: the write-set and log-line pattern
  - **READ:** `docs/migrations.md`: the `Rules` header
  - **READ:** `.agents/rules.md`: § Repo Authoring **bkit migrations**
  - **READ:** `docs/testing.md`: § Test first, § Key test files
  - **READ:** `docs/data-schema.md`: § Checkout records
  - **DONE WHEN:** the five tests below pass; `docs/migrations.md` holds the new row; `pnpm build` leaves `dist/` matching the source; `pnpm tsx .bkit/core/engine/cli.ts upgrade` rewrites this checkout's status logs, never a hand edit (36 tracked files and 210 rows on 2026-12-24), and after it `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing, a second upgrade run logs no status-log rewrite, `bkit check` passes, and `.bkit/version` holds no `status.jsonl` hash.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun` fails on `migrateStatusAnswerText` not being exported, so a `by: headless` row is never rewritten to `by: worker`
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row` fails on `migrateStatusAnswerText` not being exported
    - `.bkit/core/engine/install/version-file.test.ts` `mergeCanonicalHashes keeps status logs out of canonicalHashes` fails on a `docs/plans/…/status.jsonl` path keeping its hash
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes` fails on the seeded status log still holding `"by":"headless"` after `runBkitDocs`
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy rewrites the status logs of a linked worktree` fails on the linked worktree's status log still holding `"by":"headless"`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Switch the status-log readers to `worker`, `manager` and `owner` with `why: rerun`
  - **UPDATE:** `isAutomaticStop` in `.bkit/core/engine/commands/workflow/open-decision.ts`: matches `by === "worker"`
  - **UPDATE:** `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts`: the loop branch skips a row with `why === "rerun"`; the `UNSETTLED` branch and the `UNSETTLED` route check in `decisions.ts` (line 1846) stay as they are, because no re-run writer reaches an `UNSETTLED` pause
  - **UPDATE:** `gateRerunPause` in `.bkit/core/engine/commands/workflow/summary.ts`: the re-run match reads `why === "rerun"` whatever `by` says, because a re-run row names the owner or the manager; the in-session `Try again` accepts `owner`, `worker` or `manager` rows whose `why` is not `rerun`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: the `answer(by)` helper (line 833) takes a `why`; the gate re-run cases built with `answer("rerun")` (including `a holistic fix round FAIL is answered by the holistic gate passing on the re-run` and `a group fix round FAIL with no passing holistic verify after it is answered by that group's gate passing on the re-run`) use `by: "owner"` with `why: "rerun"`; in the `it.each` of `a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly`, the `headless` row reads `worker` and a `manager` row is added. These fixtures reach `buildSummary` without reading a file, so they carry the new values themselves.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: the fixtures that seed `by: "headless"` rows (lines 216, 229, 1078, 1093 and 1101) use `by: "worker"`, and the `by: "rerun"` row (line 543) uses `by: "owner"` with `why: "rerun"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: the fixture that seeds a `by: "headless"` row (line 758) uses `by: "worker"`
  - **READ:** `.bkit/core/engine/commands/workflow/summary.test.ts`: the `answer(by)` helper and its callers (lines 833-1167)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the six tests below pass; the updated existing cases in `summary.test.ts`, `open-decision.test.ts` and `counters.test.ts` pass with their assertions unchanged; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an automatic Stop by worker stays automatic in a live session` fails on the worker's `Stop` row settling the loop question instead of leaving it open
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `a Try again with why rerun does not count as the owner continuing` fails on `continuedByOwner` returning true for a re-run row
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate re-run answered by owner with why rerun resolves the failed gate` fails on the gate staying a FAIL because only `by: rerun` matches
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate re-run answered by manager with why rerun resolves the failed gate` fails on the gate staying a FAIL because only `by: rerun` matches
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly` (the existing `it.each` row, its fixture now `worker`) fails on the gate staying a FAIL because only `owner` and `headless` match
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly` (the new `it.each` row) fails on the gate staying a FAIL because `manager` is not accepted

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--by` takes `owner` or `worker`; the worker branch keeps the headless branch's `--point` and exit codes, takes `why` from `headlessRun` (→ `headless`) or the point's resolved `ask` (`frozenAskSetting`, else `askSetting`; false → `ask:false`), and exits 2 naming the point and `asks the owner` when `ask` is true in an attended run, writing nothing; any other value exits 2 with `--by must be owner, manager or worker`
  - **UPDATE:** `applyRecommendations` in `.bkit/core/engine/commands/workflow/decisions.ts`: rows carry `by: "worker"`; returns `WorkerAnswer` rows
  - **DELETE:** `HeadlessAnswer` in `.bkit/core/engine/commands/workflow/decisions.ts`: replaced by `WorkerAnswer`
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: removes the `--by=rerun` branch; `decisions route --rerun` stays the only re-run writer
  - **UPDATE:** `answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts`: writes `by: "owner"` and `why: "rerun"`; Task 4 adds the managed-run branch
  - **UPDATE:** `record` in `.bkit/core/engine/commands/workflow/decisions.ts`: every row carries `by: "worker"`
  - **UPDATE:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: adds `by`; comments list the `by` and `why` values
  - **UPDATE:** `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts`: prints `({by}, {why}, {runtime})` when the row has `by`
  - **READ:** `frozenAskSetting` in `.bkit/core/engine/commands/workflow/counters.ts`: the run's frozen `ask`
  - **READ:** `askSetting` in `.bkit/core/engine/commands/workflow/counters.ts`: the `package.json` `ask`
  - **READ:** `headlessRun` in `.bkit/core/engine/commands/workflow/runtime.ts`: headless detection
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md` before editing the workflow sentences
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the Limits bullet (line 113), Decision Pause step 3 and the step checklist read `--by=worker` (word-neutral)
  - **UPDATE:** `.bkit/instructions.md`: the shared checklist sentence, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated render snapshot
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the `apply --by=headless` cases call `--by=worker`; the `apply --by=rerun` cases move to `route --rerun` or are removed; the `From: plan` cases that call `--point=build.plan` (`routes a settled From: plan pause to build-plan-current`, `decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision`, `decisions pending clears earlier assumed PLAN_REVIEW pauses once owner confirms the latest PLAN_REVIEW pause`, `decisions pending keeps an assumed PLAN_REVIEW item listed after owner answers Q1=B Stop`, `refuses to route a From: plan pause answered Reject or marked rejected`) pin a not-asked `build.plan`: a headless runtime (`BKIT_RUNTIME=GITHUB_ACTION`) or frozen `limits` with `build.plan` `ask: false`, whichever keeps each case's other assertions unchanged, so they pass on a local attended gate as well as in CI; the fixtures that seed `by: "headless"` rows, and the expectations that read `by: "headless"` from folded pause items (line 2624) and from `decisions answers` output (line 4825), use `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: the fixtures that seed `by: "headless"` `decision-answer` rows (lines 421-862) use `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: the `by: "headless"` answer fixture (line 251) uses `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the fixtures that seed `by: "headless"` rows (lines 7098, 7437 and 7644) use `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: the `by: "headless"` fixture (line 3035) uses `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/checks/tips/index.test.ts`: the `by: "headless"` fixture (line 377) uses `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: `headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply`, `worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply` and `running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl` call `--by=worker` and pin a not-asked `build.plan` the same way, since `cliEnv` inherits the environment and the fixture `package.json` sets no asks
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: the `recordDesignAndBuild` helper (used by `the build, debug and design lines end in summaries listing every choice` and `ship rolls up a design grill assumption and a build assumed accept`) and the test `CLI decision provenance survives persistence and resume` look up the workflow line starting `"{BKIT}" decisions apply --by=worker`, and the `by: "headless"` fixture (line 770) uses `by: "worker"`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: `renders a build row with its point, choice, reason, why, runtime and file` builds its row with `by: "worker"` and expects `(worker, headless, GITHUB_ACTION)`; two new unit fixtures pass a `by: "manager"`, `why: "managed-run"` row to `buildSummary`, one for the build summary and one, with an assumed `Accept`, for ship. They replace the two planned built-CLI tests in `ship-verdict.integration.test.ts` (the owner's test-trim answer) and sit in this task, where `choiceLine` changes, because after this task they already pass, so as Task 6 tests they could not fail first.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: the `--by=headless` line patterns and the `passes its ask point` test read `--by=worker`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: the `decisions apply --by=headless` index reads `--by=worker`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the ten tests below pass; every test named on the `UPDATE` lines above passes, `ship rolls up a design grill assumption and a build assumed accept` included; `git grep -n -E 'by=headless|by=rerun|by: "headless"|by: "rerun"' -- .bkit/core/workflows ':(glob).bkit/core/engine/**/*.ts' ':!*.test.ts' ':!.bkit/core/engine/ledgers/migrate.ts'` prints nothing; `git grep -n -E 'by: "(headless|rerun)"|"by":"(headless|rerun)"' -- ':(glob).bkit/core/engine/**/*.test.ts' ':!.bkit/core/engine/ledgers/migrate.test.ts' ':!.bkit/core/engine/install/modules/core.integration.test.ts' ':!.bkit/core/engine/ledgers/status.test.ts'` prints nothing (the excluded files hold the migration's old-shape fixtures and an `owner-answer` row); `pnpm instructions:sync`, `pnpm cli:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `pnpm build` leave `bkit check` and `pnpm bkit:text:ceiling check` passing with `scripts/gate/bkit-text-ceiling.json` unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker records by worker with why ask:false at an ask:false point` fails on "--by must be headless, owner or rerun"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker records why headless in a headless run` fails on `worker` being refused as an unknown `--by` value
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses an ask:true point in an attended run` fails on the refusal not naming the point and "asks the owner"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply refuses a retired --by value and names owner, manager and worker` (one `it.each` over `headless` and `rerun`, its title without `%s`, so both rows report this name) fails on the `headless` row writing worker rows and the `rerun` row appending a `Try again` row, each with exit 0, instead of "--by must be owner, manager or worker"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun records Try again by owner with why rerun` fails on the raw status line holding `"by":"rerun"`, read straight from the file
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record writes by worker on every row` fails on the rows carrying no `by`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a choice line names who decided before how` fails on the line reading `(ask:false, LOCAL)` without the writer
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager answer in a managed run reaches the build summary` fails on the build summary line reading `(managed-run, LOCAL)` with no "(manager, managed-run" writer
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager Accept is listed as assumed, not confirmed by you, at ship` fails on the ship line for the assumed manager `Accept` lacking "(manager, managed-run", so it cannot be told apart from an owner's "Confirmed by you" line
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the build, debug and design lines end in summaries listing every choice` (an update to the existing test of this name, not a new test: it now finds the `decisions apply --by=worker` workflow line and expects `(worker, headless, GITHUB_ACTION)`) fails on "no line starting" the `decisions apply --by=worker` workflow line

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Tell whether an active managed run lists a FID, and name the manager on a re-run answer in that run
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: new export `managedRunFor(cwd, fid)` beside `isManagedRun`: returns the run folder `<outboxRoot>/manage/{N}` whose `active` has a line equal to the FID or its leading number, else `null`, so Task 9 can read the run's `host` file from it; the marker is found under the main `.git` (`--git-common-dir`) from the main checkout and from a linked worktree; an unreadable marker is not a match; `isManagedRun` keeps its one caller (`workflows.ts`)
  - **UPDATE:** `answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts`: writes `by: "manager"` with `why: "rerun"` when `managedRunFor(cwd, fid)` holds, else `by: "owner"` with `why: "rerun"` (the owner's answer to Q3, decision `1300-rerun-answers-only-through-route`)
  - **READ:** `outboxRoot` in `.bkit/core/engine/commands/lib.ts`: the `<git-common>/bkit-outbox` path
  - **READ:** `isManagedRun` in `.bkit/core/engine/commands/lib.ts`: the directory walk `managedRunFor` shares
  - **READ:** `.agents/rules.md`: § Manager Rules **Owner's answers**
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the three tests below pass, and `route --rerun records Try again by owner with why rerun` in `.bkit/core/engine/commands/workflow/decisions.test.ts` still passes; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `managedRunFor matches a marker line naming the FID or its issue number` fails on `managedRunFor` not being exported
    - `.bkit/core/engine/commands/lib.test.ts` `managedRunFor finds the marker from a linked worktree` fails on `managedRunFor` not being exported
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun in a bound managed run records Try again by manager with why rerun` fails on the raw status line holding `"by":"owner"`, read straight from the file

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 1 |
| migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 1 |
| mergeCanonicalHashes keeps status logs out of canonicalHashes | Unit | `.bkit/core/engine/install/version-file.test.ts` | 1 |
| migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| migrateDecisionAnswerBy rewrites the status logs of a linked worktree | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| an automatic Stop by worker stays automatic in a live session | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| a Try again with why rerun does not count as the owner continuing | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| a gate re-run answered by owner with why rerun resolves the failed gate | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| a gate re-run answered by manager with why rerun resolves the failed gate | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly (the existing `it.each`, with its `headless` row read as `worker` and a new `manager` row) | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| apply --by=worker records by worker with why ask:false at an ask:false point | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply --by=worker records why headless in a headless run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply --by=worker refuses an ask:true point in an attended run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| apply refuses a retired --by value and names owner, manager and worker (one `it.each` over `headless` and `rerun`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| route --rerun records Try again by owner with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| record writes by worker on every row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| a choice line names who decided before how | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| a manager answer in a managed run reaches the build summary | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| a manager Accept is listed as assumed, not confirmed by you, at ship | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 3 |
| the build, debug and design lines end in summaries listing every choice | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 3 |
| managedRunFor matches a marker line naming the FID or its issue number | Unit | `.bkit/core/engine/commands/lib.test.ts` | 4 |
| managedRunFor finds the marker from a linked worktree | Unit | `.bkit/core/engine/commands/lib.test.ts` | 4 |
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

### Planned tests that already exist

- TASK 3 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the build, debug and design lines end in summaries listing every choice` — exists at `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts:567`; update that test in place: add expectations, never remove or loosen one
