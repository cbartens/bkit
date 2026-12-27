<!-- bkit:anchor
baseSha: 36fd28bc74199899191833d2d8428672d4d149bb
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Record who answered each decision pause (owner, manager or worker) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

In a managed run, the manager may answer some build decision pauses itself, but no `bkit` command can record that answer. `bkit decisions apply` takes only `--by=headless`, `--by=owner` and `--by=rerun`, so the #1288 and #1046 builds recorded the manager's plan-review answer as the workflow agent's own `headless` answer with a false `why: ask:false`, rather than as a `by: manager` answer on `build.plan`.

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

In a managed run, the manager answers a worker's decision pause with one command, and the run records that the manager decided and by which step, or refuses when only the owner may answer.

### Success Criteria

1. `bkit decisions apply --by=manager` records the manager's chosen option as a `decision-answer` row with `by: manager`, the deciding `step`, and `goal` when step 6 decided.
2. `--by=manager` refuses an owner-only point or option, including any unclassified point, writes nothing and names the point; the manager answers `build.plan` (plan review) as a Group 2 point.
3. Every `decision-answer` row's `by` is `owner`, `manager` or `worker`, and no `ask: true` point gets `why: ask:false`.
4. Owner-only readers (ship's confirmation lines, `UNSETTLED`, `CHECK_HARM`) still ignore manager rows, while a manager `Try again` continues a loop.
5. `bkit decisions answers` honours a `by: manager` row only inside an active managed run bound to the FID.

Source: the #1300 issue body, `### Narrative` and `### Success Criteria`, word for word; the owner had #1300 retyped as a Task with this wording on 2026-12-24 (answer to Q1).

### Process Sketch

- **WHEN** a bound managed-run build pauses **→ THEN** the pause's `show` lines name who may answer each option, the manager command and the owner command in the form for the host the run's `host` file names, or both owner forms, each labelled with its host, when the run has no `host` file.
- **WHEN** the manager answers a manager-answerable option with `--by=manager` **→ THEN** a `decision-answer` row records `by: manager`, `why: managed-run`, the deciding `step` and the point, and the build routes on it as it would on the owner's answer.
- **IF** the chosen option is owner-only (a hard blocker, a sensitive file, accepting a gap or a `HIGH` / `CRITICAL` / unfixable finding, or an unclassified pause) **→ THEN** the command exits 7, names the point and writes nothing. Plan review (`build.plan`) is answered by the manager as a Group 2 point.
- **IF** no active managed run lists the decision file's FID **→ THEN** `--by=manager` is refused, and `decisions answers` prints any manager answer as `null` with a `flag`.
- **WHEN** a worker takes recommendations with `--by=worker` **→ THEN** the row says `by: worker` and an honest `why`; **IF** the point has `ask: true` in an attended run **→ THEN** the command is refused.
- **WHEN** `bkit upgrade` runs over status logs written before the rename **→ THEN** it rewrites each `by: headless` row to `by: worker` and each `by: rerun` row to `by: owner` with `why: rerun`, once, in the checkout it runs in only, and leaves every other worktree's status logs byte for byte unchanged, so a build still running the old engine keeps reading the values it matches; that worktree's own upgrade rewrites its logs after it merges the new engine (the owner's answer to Q128).

### Concrete Example

**Setup:** The manager runs a managed run whose marker `<git-common>/bkit-outbox/manage/1094/active` lists `1288-opencode-v2-plugins`, and whose `host` file beside it holds `claude`. That build holds two decision files: `build-decision-1-1.md` (`Question: PLAN_REVIEW`, `build.plan` has `ask: true`) and `build-decision-1-2.md` (`Question: VERIFY_GAPS`, `From: verify`, a used-up loop question Q1 and a fixable gap Q2).

**Steps:**

1. The worker runs `bkit decisions counts` for `build-decision-1-2.md` → the `show` lines end with a `Who may answer` block: Q1 lists A, B and C for the manager; Q2 lists B (`Fix now`) for the manager and A (`Accept`) as owner only; then the manager command and the one owner command form for Claude Code (`"<BKIT>" decisions apply --by=owner …`), each with the decision file's absolute path.
2. The manager runs `"<BKIT>" decisions apply --by=manager --file=<abs>/build-decision-1-2.md --answer=Q1=A --step=5 --reason="the gate failures fell after the last fix"` → exit 0; `status.jsonl` gains a `decision-answer` row with `by: manager`, `why: managed-run`, `step: 5`, `point: build.verify`.
3. The worker runs `bkit decisions route` → it prints `granted: true`, so one more fix round runs.
4. The manager runs `--by=manager --file=<abs>/build-decision-1-1.md --answer=Q1=A --step=5 --reason="the plan is ready"` → exit 0; `status.jsonl` gains a `decision-answer` row with `by: manager`, `why: managed-run`, `step: 5`, `point: build.plan`, `assumed: true`, `Accept (assumed)`.
5. The build closes → `## Decisions Taken Without You` lists `build.plan Q1 … (manager, managed-run, LOCAL). Decided by step 5.` and `build.verify Q1 … (manager, managed-run, LOCAL). Decided by step 5.`

**Outcome:** The status log shows the manager decided both the plan review and the verify loop as `by: manager` assumptions. No row claims `headless` or `ask:false` for either pause.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `--by=manager` with no `<git-common>/bkit-outbox/manage/*/active` marker | Exit 2, `no active managed run lists {FID}`; nothing written. |
| An active marker lists other FIDs only | Exit 2 with the same message; nothing written. |
| `Question: PLAN_REVIEW` | Answered by the manager (`by: manager`, `point: build.plan`, `assumed: true` on `Accept`) as a Group 2 point. |
| `Question: CHECK_HARM`, `UNSETTLED`, `UNPROVEN` or `CHANGED_TESTS` | Exit 7 naming `workflow:build.check-harm`, `workflow:build.unsettled` or `workflow:build.test-exception`; nothing written. |
| A `Question:` header the engine does not classify | Exit 7 naming `unclassified`; nothing written. |
| A challenge `Accept` on a `HIGH` or `CRITICAL` task, or a task whose `**Severity:**` cannot be read | Exit 7 naming `workflow:build.hard-blocker-accept`; `Fix now` on the same item is accepted. |
| An item with `Recommended: none`, or a title ending `Sensitive files` | Every option is owner only; exit 7. |
| One call answers Q1 (manager) and Q2 `Accept` (owner only) | The whole call is refused with exit 7; no row is written for Q1 either. |
| `--step` missing, outside 1-6, or 6 without `--goal`; `--reason` with a line break | Exit 2; nothing written. |
| A manager `Accept` on a fixable `MEDIUM` / `LOW` finding | Recorded as `Accept (assumed)` with `assumed: true`, so ship reports it as unconfirmed. |
| `--by=worker` at a point with `ask: true` in an attended run | Exit 2 naming the point and `asks the owner`; nothing written. |
| `--by=headless` or `--by=rerun` | Exit 2: `--by must be owner, manager or worker`. |
| `decisions route --rerun` | Writes Q1 `Try again` with `by: owner`, `why: rerun`, or `by: manager`, `why: rerun` when an active managed run lists the FID; `continuedByOwner` ignores it, and no re-run reaches an `UNSETTLED` pause, so no allowance is granted. |
| A manager `Try again` at a used-up `build.verify` loop | `decisions route` grants one more fix round, as for the owner. |
| A run paused before the upgrade with an automatic `Stop` written `by: headless` | `bkit upgrade` rewrites the row to `by: worker`, so it is still read as an automatic `Stop` and a live resume asks the stopped question. |
| `bkit upgrade` runs twice, or over a status log another branch merged back with an old copy of a rewritten row | The second run changes nothing; an old copy whose rewrite is already in the file is dropped. |
| A status log in this checkout and a run paused in another worktree | The upgrade rewrites the logs of the checkout it runs in only; the other worktree's log stays byte for byte unchanged until that worktree merges the new engine and runs its own upgrade (the owner's answer to Q128). |
| A manager answer read by `decisions answers` after the managed run's marker is gone | `answer: null` and a `flag`, so a standalone fixer does not act on it. |
| A stale marker that still lists the FID | Treated as bound: the engine cannot tell a stale marker from a live one (Assumption 1). The owner accepted this (answer to Q8): Task 10 rewords the authority boundary sentence so that removing a finished run's marker is the manager's job. |
| Pause shown outside a bound managed run | `show` is unchanged. |
| The run's `host` file holds `codex` | The `Who may answer` block prints only the owner form `npx bkit decisions apply --by=owner …`. |
| The run's `host` file holds `claude`, `cursor`, `opencode` or `antigravity` | The block prints only the owner form `"<BKIT>" decisions apply --by=owner …`. |
| The run has no `host` file (a run started before this change), or the file names no host bkit knows | The block prints both owner forms, each labelled with its host. |
| A standalone resume after the marker is gone, where `decisions answers` flags the manager's `Fix now` | The build asks the owner about that item and records only his reply with `--by=owner`; it never records the manager's choice as the owner's. |
| `--reason`, `--step` or `--goal` with `--by=owner` or `--by=worker` | Exit 2 naming the flag; nothing written. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration. `decisions.test.ts` is Unit with a real temporary git checkout (`docs/testing.md` § Key test files). `migrate.test.ts` writes real status logs in a temporary directory, and `core.integration.test.ts` runs the real `runBkitDocs` upgrade path, so the migration's boundary (files on disk) is never mocked. A parameterised `it.each` whose title has no `%s` reports one name for every row, so its one `TEST FIRST` line covers each row.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 1 |
| migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 1 |
| mergeCanonicalHashes keeps status logs out of canonicalHashes | Unit | `.bkit/core/engine/install/version-file.test.ts` | 1 |
| migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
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
| a plan review's Accept is the manager's and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| an unknown pause question is the owner's and reads unclassified | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| each owner-only pause question names its table point | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| the engine's who-may-answer points match the authority table groups | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 5 |
| apply --by=manager answers a verify loop question in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager refuses when no active marker lists the FID | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager needs --step and --goal at step 6 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager records Accept as Accept (assumed) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| a manager Try again at a used-up verify loop grants one more fix round | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager records a plan review's Accept and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager writes no row when one answer in the call is owner only | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| apply --by=manager refuses an owner-only pause and route still waits for the owner (one `it.each` over `UNSETTLED` and `CHECK_HARM`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 7 |
| answers nulls a manager answer outside an active managed run and flags it | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| answers prints a manager answer inside a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| Decision Pause step 5 asks the owner about an item decisions answers flags | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| counts shows who may answer each option in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows an unclassified pause as owner only | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows the manager command and both owner command forms with the absolute decision file path (a run with no `host` file, or one naming no known host) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts shows only the owner command form for the host the run's host file names (one `it.each` over `codex` and `claude`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| check shows the same who-may-answer lines on resume | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| counts show is unchanged outside a managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| rendered mirrors, `cli.md`, shared instructions and word ceilings match the edited sources | Static | `pnpm bkit:gate:static` (`bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `bkit:text:ceiling check`) | 10 |
| migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 11 |
| route --rerun records Try again by owner with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
| whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 12 |
| apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| apply --by=manager refuses a question the owner already answered | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 13 |
| apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 14 |
| counts shows the manager command and both owner command forms with the absolute decision file path | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| counts handover show holds no absolute checkout path in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| check prints the same handover show on resume | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| counts and check write no absolute checkout path to the decision file or the status log in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 15 |
| Decision Pause step 7 quotes the handover show, never PAUSE_SHOW | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| this repository's tracked run logs hold no retired `by` value and `bkit check` reports no drift | Static | `pnpm bkit:gate:static` (`bkit check`) | 16 |
| migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged | Unit | `.bkit/core/engine/ledgers/migrate.test.ts` | 17 |
| counts in a linked worktree prints the owner command with the main checkout's bkit path | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 18 |
| apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 19 |
| apply --by=manager refuses a question whose recorded answer already carries a fix task | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 20 |
| apply --by=manager refuses a pause a build-decision row already routed | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 20 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Change | Kind | Who notices |
| --- | --- | --- |
| `bkit decisions apply --by=headless` becomes `--by=worker`; `--by=headless` exits 2 with `--by must be owner, manager or worker` | Breaking CLI flag | Any script or prompt that calls the old flag. bkit's callers are `.bkit/core/workflows/bkit-build.md` (the Limits bullet, Decision Pause step 3 and the step checklist), updated in Task 3, and the five manager prompt copies (`.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`), which now name `--by=worker`, `--by=manager` and the `host` file. A session that loaded the old workflow text before the upgrade gets exit 2 once; the message names the new values, so the agent can retry with `--by=worker`. |
| `bkit decisions apply --by=rerun` is removed | Breaking CLI flag | No workflow calls it. The five manager prompt copies called it for load-only red gates and now name `bkit decisions route --rerun`, which stays the re-run writer. |
| `decision-answer.by` values: `owner`, `manager`, `worker`; `headless` and `rerun` are no longer written. `ship`, written by `decisions pending --defer`, stays unchanged and is not rewritten. | Status row contract | Engine readers (Task 2), `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`. |
| `bkit upgrade` rewrites every `decision-answer` row with `by: headless` to `by: worker`, and every row with `by: rerun` to `by: owner` with `why: rerun`, in the status logs of the checkout it runs in only, once (Task 1, the owner's answer to Q128). On 2026-12-24 that is 36 tracked `status.jsonl` files and 210 rows (200 `headless`, 10 `rerun`) in this checkout. Another worktree's logs stay unchanged until that worktree merges the new engine and runs its own upgrade. | Upgrade migration | Every consumer's run history, one checkout per upgrade; `docs/migrations.md`. |
| `decision-answer.why` gains `rerun` and `managed-run` beside `headless`, `ask:false` and `settled`; a re-run row is recognised by `why: rerun` whatever its `by`; `decisions route --rerun` writes `by: manager` when an active managed run lists the FID, else `by: owner` | Status row contract | Same readers and docs. |
| `bkit decisions record` rows carry `by: worker` | Status row contract | `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`. |
| `--by=worker` refuses a point whose resolved `ask` is `true` in an attended run | Behaviour | A workflow that ignored `PAUSE_ASK`; the shipped build already calls it only when `PAUSE_ASK` is false. |
| New `--by=manager` with `--answer` (repeatable), `--step`, `--goal`, `--reason`; new exit code `7` (`EXIT_OWNER_ONLY`) on `decisions apply`; `--step`, `--goal` and `--reason` stay refused with `--by=owner` and `--by=worker` | New CLI contract | The manager; `.bkit/core/.bkit/cli.md`. |
| `bkit decisions answers` items gain a `flag` field, and a manager answer outside a bound managed run prints `answer: null` | Output contract | `.bkit/core/workflows/bkit-build.md` Decision Pause step 5 (updated in Task 8), and the prompts that read `answers`: `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-verify`, `bkit-debug-failure-diagnose` and `bkit-debug-failure-remediate`. |
| `/bkit-build` Decision Pause step 5 treats an item that `decisions answers` prints with a `flag` as unanswered: it asks the owner and records only his reply with `--by=owner` | Workflow behaviour | The owner, on a standalone resume of a build a managed run paused. |
| `bkit decisions counts` / `check` `show` gains a `Who may answer` block in a bound managed run | Output contract | The worker shows `PAUSE_SHOW` word for word and passes it to the manager. |
| New file `<git-common>/bkit-outbox/manage/{N}/host` beside the `active` marker: one line holding the manager's host name (`claude`, `codex`, `cursor`, `opencode` or `antigravity`, the host module names of `ModuleName` in `.bkit/core/engine/install/manifest.ts`), written by the manager at run start; the engine only reads it, and a missing file or unknown name prints both owner forms | New file contract | The manager: `/bkit-manage` (#1073) writes it in each per-host copy, and until then the manual #260 manager prompt; `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority (Task 10). |
| `## Decisions Taken Without You` lines read `({by}, {why}, {runtime})` instead of `({why}, {runtime})` | Owner-facing summary text | The owner, in every workflow summary. |
| New names: `whoMayAnswer` (`open-decision.ts`), `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` (`shared/settings.ts`), `managedRunFor` (`commands/lib.ts`, returns the bound run's folder or `null`), `WorkerAnswer` (replaces `HeadlessAnswer`), `EXIT_OWNER_ONLY` (`decisions.ts`), `migrateStatusAnswerText`, `migrateStatusLogs` and `isStatusLog` (`ledgers/migrate.ts`), `migrateDecisionAnswerBy` (`install/modules/core.ts`); `SEVERITY` moves from `summary.ts` to `plan-blocks.ts` | Naming | Engine code only. |

**Sensitive-file changes:**

- `.bkit/core/engine/install/version-file.ts` (Task 1): `mergeCanonicalHashes` also skips `docs/plans/*/logs/*/status.jsonl`, beside the ledgers it skips today, so `bkit check` never records a drift hash for a run log the upgrade rewrites. It removes no hash that exists today, because the install never wrote a status log. Listed because the file decides what `bkit check` treats as drift. Approved by the owner exactly as written: "Q115 A", 24 December 2026, https://github.com/cbartens/bkit/issues/1300#issuecomment-8033302510.

The plan touches no CI workflow, hook, guard, install permission, secret or release file. The workflow and rule edits stay word-neutral, so `scripts/gate/bkit-text-ceiling.json` does not change. The guard's owner-answer patterns (`.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/engine/install/shell-permissions.ts`) match only `--by[= ]owner`, so `--by=manager` and `--by=worker` need no guard change. The guard test fixtures that pass `--by=headless` (`guardrails-tiers.test.ts`, `shell-permissions.test.ts`, `install/modules/index.integration.test.ts`) stay unchanged: they prove the guard ignores a non-owner `--by` value, which any non-owner value shows, and guard tests are treated as sensitive files.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption 1 [check this first]:** A managed run's marker file lists the work it covers, one FID or bare issue number per line. On 2026-12-24 the local `<git-common>/bkit-outbox/manage/1094/active` held lines such as `1300-manager-s-answer` and `1073`. No file in this repository documents that format: the manual manager prompt on #260 writes it. The engine treats a run as bound when a line equals the FID or the FID's leading number, and it cannot tell a stale marker from a live one, so a leftover marker binds the run until the manager removes it (the owner's answer to Q8, decision `1300-manager-answers-honoured-only-in-bound-runs`). → If the marker holds something else, `--by=manager` refuses every manager answer and `decisions answers` ignores every manager row.
- **Assumption 2:** The decision file's `Question:` and `From:` header lines decide which point a pause belongs to, so `--by=manager` takes no `--point` flag. → If a pause type is written without those headers, the engine treats it as unclassified and the owner must answer it.
- **Assumption 3:** A challenge finding's severity comes from the `**Severity:**` meta line of its plan task block, the line `challenge.ts` writes. A task with no readable severity is treated as owner-only to accept. → If challenge items stop naming a `TASK {N}`, every challenge `Accept` goes to the owner.
- **Assumption 4:** A worker answer at a point whose `ask` is `true` in an attended run is always wrong, because `.agents/rules.md` § Orchestrator Rules **Decide or ask** says such a point is asked (Decision order step 3). → If some flow legitimately needs it, that flow stops with exit 2 instead of recording a row.
- **Assumption 5:** Exit code `7` is unused by `bkit decisions apply` (it uses 2, 3, 4, 6 and 8 today). → If it is taken, Task 7 picks the next free code from `OWN_EXIT_MIN` to `OWN_EXIT_MAX` in `.bkit/core/engine/commands/lib.ts`.
- **Assumption 6:** #1335 lands in its own change. Both changes edit `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `decisions.ts`; the conflicts are textual. → If #1335 removes `workflow:ship.confirm-assumed` first, Task 10's table edit rebases onto that.
- **Assumption 7 — Printing who may answer each question (settled Q4):** A) Include it: Task 9 adds a `Who may answer` block to the pause's `show` lines in a bound managed run, built from the same rules the refusal uses. Step: 3. Reason: the issue's newest comment records this as the owner's idea of 24 December 2026 and says it is for this issue's plan to work out, so the issue thread itself puts it in scope; it also lists the tests Task 9 plans. Evidence: https://github.com/cbartens/bkit/issues/1300#issuecomment-8021848794. An owner answer overrides it. → If the owner overrides it, Task 9, its two `decisions.test.ts` tests and their `Derived Test Matrix` rows leave the plan, and the manager keeps routing by memory.
- **Assumption 8 — The manager's host file (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`):** At run start the manager writes its host name into `<git-common>/bkit-outbox/manage/{N}/host`, beside the `active` marker, as one line holding `claude`, `codex`, `cursor`, `opencode` or `antigravity`. Workers do not carry the host. `/bkit-manage` (#1073) writes the file in each per-host copy, and until then the manual #260 manager prompt writes it; this plan does not plan that work. Task 9 reads the file from the folder `managedRunFor` returns, and Task 10 documents it in `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority. → If the writer uses another name, or no writer exists yet, the `Who may answer` block prints both owner forms, each labelled with its host, so the owner still gets a form that his host's guard accepts.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach — the issue's `Smallest fix` (source: issue body § Smallest fix, plus the owner's naming decision).** Add `--by=manager` with `--answer`, `--step` and `--goal`; refuse Group 4 and unknown points; rename `headless` to `worker` and fold `rerun` into `owner` with `why: rerun`; update every exact-value reader and doc; fix `why: ask:false` on `ask: true` points. It leaves out the `answers` binding check (in the issue's "What should happen"), the printed who-may-answer lines (2026-12-24 comment), any handling of old rows, `by` on `record` rows and the summary line. It gives up correct routing for runs paused across the upgrade, and a manager that learns the rules from the printed lines. **The plan takes it**, plus the `answers` check (in the issue text), the printed who-may-answer lines (in the issue thread, settled as Assumption 7), the upgrade rewrite of old rows (the owner's answer to Q2) and `by` on `record` rows with the summary line (the owner's answer to Q6).
2. **Trust a `--point` flag for `--by=manager`, as `--by=worker` does.** Rejected, Decision order step 1: an honest wrong flag would let the manager answer an owner-only pause (`UNSETTLED`, `CHECK_HARM`, `UNPROVEN` or `CHANGED_TESTS`). The decision file's own header decides (decision `1300-manager-answers-checked-per-option`).
3. **Classify per point, not per chosen option.** Rejected, Decision order step 3: `.agents/rules.md` § Manager Rules **Owner-only questions** reserves accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding to the owner, inside points the table gives the manager.
4. **Keep `--by=rerun` as a CLI mode that writes `by: owner`.** Rejected, Decision order step 2: decision `489-no-code-without-a-production-caller`; `decisions route --rerun` is the only caller (decision `1300-rerun-answers-only-through-route`).
5. **Write `--by=worker` rows at an `ask: true` point with a new `why`.** Rejected, Decision order step 3: **Decide or ask** says such a point is asked (decision `1300-worker-answers-follow-the-ask-setting`).
6. **Bind manager answers through prompt text only.** Rejected, Decision order step 3: `.bkit/workflows.md` § Managed-run ask-point authority limits Group 2 to a bound child FID, and the deferral this closes asks for the engine to check it (decision `1300-manager-answers-honoured-only-in-bound-runs`).
7. **Read old rows as the new values at parse time, or no migration.** Rejected by the owner's answer to Q2 (decision `1300-old-by-values-migrated-on-upgrade`): an idempotent migration rewrites the old rows once during `bkit upgrade`, as the **bkit migrations** rule requires, in the checkout the upgrade runs in only (the owner's answer to Q128).
8. **Parse the authority table at run time.** Rejected by the owner's answer to Q7 (decision `1300-who-may-answer-rules-in-engine-with-parity-test`): engine lists plus a parity test.
9. **A liveness check on the managed-run marker.** Rejected by the owner's answer to Q8 (decision `1300-manager-answers-honoured-only-in-bound-runs`): the boundary sentence makes marker removal the manager's job; the liveness contract itself is `Out of Scope`.
10. **Future phase:** a `decisions record --by=manager` for a manager answering `ask:design.grill` turns, and the harvest's split of manager-answered stops from owner waits. Both are listed under `Suggested Scope Expansion` for the owner, and the harvest split is also an `Out of Scope` row.

## Out of Scope

The issue has no `Out of Scope` section. The plan review and scope check named these exclusions; each has a `docs/deferrals.jsonl` row.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| A liveness contract for `<git-common>/bkit-outbox/manage/*/active` markers: who writes a marker, what it holds, and when it is removed (deferral `1300-oos-managed-run-marker-liveness`) | `Exempt`: the plan records and checks who answered; a liveness signal is a new contract with the manual manager prompt, which this repository does not hold; the owner chose to make marker removal the manager's job instead (answer to Q8). | The manager prompt on #260, or the managed-run marker work in #1073. |
| The rest of deferral `1153-manager-answer-command-and-attribution-readers`: `via` / `words` checks on `owner-answer` and `decision-answer` rows, the harvest and `status.ts` split of manager-answered stops from owner waits and `human-confirm` friction, and the `docs/observability.md` note (deferral `1300-oos-manager-attribution-readers-rest`) | `Exempt`: the manager's command, its checks and the summary listing meet the issue's goal; the rest adds reporting on top of them. | #260 WS-5 and WS-14, and #1073, as the original row names. |
| Failure `later-group-takeover-invisible-to-gate-rerun`: the gate re-run in `decisions route` looks for pending takeovers in the current group only (deferral `1300-oos-later-group-takeover-gate-rerun`) | `Exempt`: it concerns takeover scoping in `decisions route`, not who answers; the plan does not change that code. | Its own fix, from the failure row. |
| Reconcile authority row `prompt:gate-opt-out-forbidden` (Group `2`, workers may take a manager `Fix now` for an opt-out) with `whoMayAnswer`, which makes the `forbids it` hard blocker owner only for every option (deferral `1300-oos-gate-opt-out-authority-reconcile`) | `Exempt`: `whoMayAnswer` fails closed to the owner, which is safe; letting the manager answer it widens manager authority, which is an owner decision. | A later change to `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `whoMayAnswer`. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The rest of the covered deferral: `via` / `words` checks on `decision-answer` rows, the harvest and `status.ts` split of manager-answered stops from owner waits and `human-confirm` friction, and the `docs/observability.md` note | `docs/deferrals.jsonl` `1153-manager-answer-command-and-attribution-readers` | Manager attribution in status rows; Tasks 3 and 6 | Re-deferred under `1300-oos-manager-attribution-readers-rest` (`Out of Scope` row 2), so the original row is not closed by this plan. Fold the rest in only by human decision; the original row can then close with this change. |
| Close the deferral that parks `--by=manager` itself | `docs/deferrals.jsonl` `1180-oos-manager-answer-kind` (TRIAGED, "The manager answer identity remains in the manager landing workstream") | Tasks 6 and 7 build exactly that answer kind | Close it with this change, by human decision. |
| A manager's `Fix now` to a `Sensitive files` question recorded as the owner's | `docs/deferrals.jsonl` `1155-ask-owner-change-challenge-low-bkit-core-workflows-bkit-build-md-218-92f9b6fd` (TRIAGED) | Task 5 makes every option of a `Sensitive files` item owner only, and Task 7 refuses it | Close it with this change, by human decision, once Task 7's refusal lands. |
| Show owner-answer commands only in the guard's standard form | #1303 — Show owner-answer commands only in the guard's standard form (OPEN) | Task 9's printed owner commands | Keep separate; Task 9 prints only the guard's standard forms, one per the run's `host` file or both when it has none (the owner's answer to Q5), so #1303's planned check passes. |
| Owner waits answered through `decisions apply` are counted as idle | #1334 — Owner waits answered through decisions apply are counted as idle (OPEN) | Its fix closes an `owner-pause` on a `decision-answer` with `by: owner`, which after this plan also matches re-run rows | Keep separate; note on #1334 that it should skip `why: rerun`. |
| Let the manager accept test exceptions it can prove | #1333 — Let the manager accept test exceptions it can prove (OPEN) | `UNPROVEN` and `CHANGED_TESTS` in `OWNER_ONLY_QUESTIONS` (Task 5) | Keep separate; it depends on this issue. |
| `earlierUsedUpPause` should skip a pause settled by an owner or manager answer | `docs/deferrals.jsonl` `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-301-8243057c` (OPEN) | Task 6's manager `Try again` | Keep deferred unless the human folds it in. |
| A build interrupted between `decisions route --rerun` and `steps finish` does not resume the gate re-run | `docs/deferrals.jsonl` `1001-build-engine-routes-challenge-low-bkit-core-workflows-bkit-build-md-75-347c4673` (TRIAGED to #1000 — Build: one engine command decides each fix-loop round) | Its fix reads the re-run answer, which Task 3 writes as `by: owner` with `why: rerun` | Keep with #1000; note there that the re-run answer is keyed on `why: rerun`, not `by`. |
| Let the manager grant extra challenge rounds | `docs/deferrals.jsonl` `883-oos-manager-grants-challenge-rounds` (OPEN) | Task 5's owner-only `UNSETTLED` rule | Keep deferred. |
| List grill answers assumed because the owner stopped the interview (a `why: stopped` value) | `docs/deferrals.jsonl` `902-grill-stop-assumptions-not-listed` (OPEN) | Task 3's `why` value list | Keep deferred. |
| Refuse `--answer` (and a lone `--fix-task`) on `--by=worker`, which the old headless branch ignores silently | `docs/failures.jsonl` `later-group-takeover-invisible-to-gate-rerun` (a worker passed `--answer=Q1=A` with headless); plan review | `apply --by=worker` (Task 3) | Fold in by human decision: one check in the branch Task 3 rewrites, beside the `1214-…` row below. |
| Refuse a lone `--fix-task` passed with `--by` | `docs/deferrals.jsonl` `1214-build-recording-fix-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1125-79facc62` | `decisions apply` flag parsing (Tasks 3 and 6); removing `--by=rerun` removes half of it | Fold in by human decision: one check in the code Task 3 already rewrites. |
| `decisions record --from-grill` stamps `why: ask:false` after an owner-stopped grill | `docs/deferrals.jsonl` `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-342` | Honest `why` values on `record` rows (Task 3) | Keep deferred: it needs a design-workflow change, not an engine one. |
| A text-ceiling raise attributed only by a headless assumed answer | `docs/deferrals.jsonl` `1151-rules-say-workflow-challenge-low-scripts-gate-bkit-text-ceiling-json-3` | Who-decided attribution | Keep deferred: an owner-only file needs an owner gate, not a row value. |
| A manager answer for `ask:design.grill` through `decisions record --by=manager` | `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority row `ask:design.grill` | `decisions record` (Task 3) | Needs a design decision: `owner-answer` rows with `by: manager` already cover grill turns. |
| Drop the manager prompt's own routing text once the pause prints who may answer | #260 — Create and refine the bkit-manage prompt; issue comment 2026-12-24 | Task 9 output | Keep as a #260 prompt revision after this lands; the prompt is not in this repository. The same revision writes the run's `host` file until `/bkit-manage` (#1073) does (the owner's answer to Q5). |
| A repeat used-up pause drops `Decide` from its loop question | `docs/deferrals.jsonl` `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-698-6180b6f1` | `pauseDisplay` and loop questions (Task 9) | Keep deferred: separate loop-question wording defect. |
| The orchestrator's own Q1 on challenge, changed-tests and unproven pauses | `docs/deferrals.jsonl` `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290` | Decision Pause recording | Keep deferred. |
| The owner-answer guard misses a bkit path held in a shell variable | `docs/failures.jsonl` `guard-decisions-apply-owner-variable-bypass` | `decisions apply --by=owner` | Keep deferred: guard work, and guard files are sensitive. |
| Plan review honours its ask setting in managed runs and at ship | #1335 — Plan review ignores its ask setting in managed runs and at ship | `.bkit/core/.bkit/workflows.md` authority section, `decisions.ts`, ship confirmation | Keep separate; sequence the two changes (Integration Shape). |

## Security & Privacy

- [ ] **New API Route** — not applicable: bkit exposes no HTTP route.
- [ ] **New DB Table/Column** — not applicable: status rows are JSONL fields in a tracked file (`docs/data-schema.md` § Checkout records).
- [x] **Role-Gated Mutation** — the engine, not the prompt, checks who may answer: `--by=manager` refuses an owner-only option with exit 7 and refuses outside a bound managed run (Tasks 4 to 7); `decisions answers` hides an unbound manager answer, and `/bkit-build` asks the owner about it instead of recording it as his (Task 8). `--by=owner` keeps the host Allow-prompt guard from #1234, unchanged.
- [x] **User Input** — validated in the handler: `--answer` matches `Q{n}={letter}` against the file's options; `--step` is 1-6 with `--goal` only at 6 (`stepFlags`); `--reason` and `--goal` are single lines (`lineFlag`); the decision file path stays inside its checkout (`appendRow`). Marker lines are read as plain text and compared for equality only, and the run's `host` file is compared against the five host names only, never run or put into a path (`docs/security.md` § Input validation).
- [ ] **PII** — not applicable: rows carry no personal data.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

The threat model is `Agents mean well` (`.agents/rules.md` § Security & Data **Threat model**): the checks catch an honest manager picking the wrong command or a wrong flag. A forged marker line or a hand-written `by: manager` row is out of the threat model.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` are untouched.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` (2026-12-24) lists only dev-tool patch or minor gaps (`vitest` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.98.0, `prettier` 3.9.10 → 3.10.3, `tsx` 4.23.15 → 4.23.16) plus `cross-spawn` 7.1.2 → 8.0.0, `@types/node` 24 → 26 and `vite` 6 → 8 majors; none blocks this change. Node v24.22.0 matches `.nvmrc` (24); pnpm 10.34.9.
- [x] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`; every capability extends an existing module, and no new file is planned.
- [x] **User Context:** every file the plan names was opened in this worktree. The missing fact is Assumption 1 (marker format), in `Open Questions & Assumptions`; the acceptance text comes word for word from the #1300 issue body (the owner's answer to Q1).
- [x] **Project Context:** read `docs/decisions.jsonl` rows `1193-directed-status-rows`, `1153-managed-run-ask-point-authority`, `891-resume-reruns-a-red-gate-pause`, `902-apply-headless-point-flag`, `957-reruns-follow-answers`, `1180-headless-recommended-stop`, `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`, `489-no-code-without-a-production-caller` and `build-plan-execute-renamed-to-build-plan-tasks-with-read-aliases-and-an-overrides-migration`; `docs/knowledge.jsonl` row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`.
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md`; the tiers and test placement follow `docs/testing.md` (see `Documentation Consultation`).
- [x] **Prerequisite Plans:** None. #1335's plan touches the same files; see Assumption 6 and `Integration Shape` under the runbook.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered: no credential is added.
- [x] **Schema State:** the status-row contract is checked against `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md`; bkit has no database.
- [x] **Architecture & UI:** engine edits stay in `.bkit/core/engine/commands/`, `ledgers/` and `shared/` per `docs/architecture.md` § File placement; no UI.
- [x] **Observability:** no new log prefix; refusals print through the command's usage and exit codes; the summary line change is recorded in `docs/observability.md` § Bookkeeping effects and receipts (Task 10).
- [ ] **Deployments & Setup:** not triggered: no CI, release or setup change.
- [ ] **Notifications:** not triggered.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — engine file placement | `docs/architecture.md` § Package boundaries, § File placement | covered | None. |
| technology | `docs/technology.md` | yes — TypeScript engine, Vitest | `docs/technology.md` § Stack, § Conventions | covered | None. |
| security | `docs/security.md` | yes — who may answer is an authorization check | `docs/security.md` § Trust boundaries, § Authorization, § Input validation; `.agents/rules.md` § Security & Data **Threat model** | covered | None; the owner-answer guard row is unchanged. |
| testing | `docs/testing.md` | yes — tiers and test-first | `docs/testing.md` § Stack, § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Key test files, § A guard asserts the rule, not the sentence that explains it | covered | Task 10 updates only the § Key test files rows whose description this change makes wrong, and adds no row that copies a test name (the owner's answer to Q113). |
| data schema | `docs/data-schema.md` | yes — status `decision-answer` fields | `docs/data-schema.md` § Checkout records; `.bkit/core/.bkit/jsonl.md` § decision-answer notes | covered | Task 10 updates the `by` / `why` values. |
| migrations | `docs/migrations.md` | yes — the upgrade rewrite of old rows (the owner's answer to Q2) | `docs/migrations.md` § Migrations (row `Ledger rows moved to schema: 2`, the same rewrite-in-place pattern) and its `Rules` header; `.agents/rules.md` § Repo Authoring **bkit migrations** | covered | Task 1 adds a row with release range "up to 6.3.x" and its tests. |
| observability | `docs/observability.md` | yes — summary line | `docs/observability.md` § Bookkeeping effects and receipts, § Log Format | partial | No new prefix; Task 10 notes the summary line. |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no signal downgrade | none | none | None. |
| setup | `docs/setup.md` | no — no local setup change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` rows `Owner decisions`, `Persistent project knowledge` | partial | Product-level rows only; no row to change. |
| areas | `docs/areas.md` | yes — responsibility | `docs/areas.md` § Area breakdown (`Planning, delegation and human decisions`) | covered | None. |
| workflow catalog | `.bkit/workflows.md` | yes — ask points, authority table and the managed-run folder | `.bkit/core/.bkit/workflows.md` § Ask points, § Managed-run ask-point authority (its **Active-run boundary and resolution** bullets name the `active` marker and no `host` file), status row table | covered | Task 10 updates it, including the run's `host` file (the owner's answer to Q5); Task 5 checks parity. |
| host catalog | `.bkit/providers.md` | yes — the owner-answer guard row names `--by=headless` | `.bkit/core/.bkit/providers.md` § Guardrails, `Owner answers` row | covered | Task 10 updates the row to `--by=worker`; Task 9 reads it for the owner command forms. |
| CLI catalog | `.bkit/cli.md` | yes — `decisions apply` flags | `.bkit/core/.bkit/cli.md` `decisions` table; `pnpm cli:sync` | covered | Regenerated in Tasks 3, 6, 7, 8 and 10. |
| ledger format | `.bkit/jsonl.md` | yes — `decision-answer.by` | `.bkit/core/.bkit/jsonl.md` § Ledgers & Writers and status notes | covered | Task 10 updates the `by` note and the `--by=headless` example in § Ledgers & Writers. |
| authoring | `.bkit/authoring.md` | yes — rules and workflow edits | `.agents/rules.md` § Repo Authoring; knowledge row on word-neutral edits | covered | Tasks 3, 8 and 10 keep edits word-neutral. |
| shared instructions | `.bkit/instructions.md` | yes — rule and shared sentence | `.bkit/instructions.md` `Decide or ask` entries and the build checklist sentence | covered | Tasks 3, 8 and 10 run `pnpm instructions:sync`. |
| decisions | `docs/decisions.jsonl` | yes | rows listed under Pre-Flight **Project Context** | covered | Eight `1300-*` decision rows and four `1300-oos-*` deferral rows written (Ledger rows line). |
| knowledge | `docs/knowledge.jsonl` | yes | row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` | covered | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. The change is to the `decision-answer` row of each run's `status.jsonl` (`docs/data-schema.md` § Checkout records). `bkit upgrade` rewrites old `by` values in place, once (Task 1).

### Data Schema Usage

- **Input (Read):** `decision-answer.by`, `.why`, `.q`, `.answer`, `.file`; `decision-counts.loop`; `workflow-started.limits`; decision file headers `Question`, `From`, `Plan`; plan task `**Severity:**` meta lines; `<git-common>/bkit-outbox/manage/*/active` lines; the bound run's `<git-common>/bkit-outbox/manage/{N}/host` line.
- **Output (Write):** `decision-answer` rows from `decisions apply --by=manager|worker|owner`, `decisions route --rerun` and `decisions record`; rewritten `decision-answer` rows from the `bkit upgrade` migration.

### Data Schema Changes

- **MODIFY:** `decision-answer.by` (string): values `owner | manager | worker`, plus `ship` from `decisions pending --defer`, unchanged and not rewritten; `headless` and `rerun` are no longer written, and `bkit upgrade` rewrites them once to `worker` and `owner` + `why: rerun` (Task 1).
- **MODIFY:** `decision-answer.why` (string): values `headless | ask:false | settled | rerun | managed-run`; readers recognise a re-run row by `why: rerun` whatever its `by`; a re-run row says `by: manager` when an active managed run lists the FID, else `by: owner`.
- **MODIFY:** `decisions record` rows (`DecisionRecordRow`): add `by: worker`.
- **ADD:** on `--by=manager` rows: `by: manager`, `why: managed-run`, `point` (`build.plan`, `build.verify`, `build.holistic`, `build.tests` or `build.challenge`), `question`, `chose`, `reason`, `step`, `goal?`, `runtime`, `assumed` (true only for `Accept`).

## Reuse Inventory

Every capability below is a bkit-internal contract (status rows, decision files, the managed-run marker). No framework built-in or external practice covers it, so the `Search performed` cells record in-repo searches only.

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Manager answer command | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'by must be\|by === "' decisions.ts`; `find_symbol decisionsCommand`; `docs/capabilities.md` `Owner decisions` | `decisions apply` — has `--answer` parsing, `answerRow`, `stepFlags`, `lineFlag`; missing a `manager` branch | EXTEND | Add the `manager` branch beside `owner`, reusing the answer parser and row writer. |
| Worker answers with an honest `why` | `.bkit/core/engine/commands/workflow/decisions.ts` (`applyRecommendations`) | `git grep -n '"headless"'` across engine; `git grep -n frozenAskSetting\|askSetting counters.ts` | `applyRecommendations` and the `--by=headless` branch; `frozenAskSetting` / `askSetting` in `counters.ts` resolve `ask` | EXTEND | Rename the branch to `worker`, write `by: worker`, take `why` from the resolved setting. |
| Who-may-answer rules per option | `.bkit/core/engine/commands/workflow/open-decision.ts` | `git grep -n 'PLAN_REVIEW\|isPlanReviewHeader'`; `DecisionItem` read; `SEVERITY` in `summary.ts`; `parsePlanBlocks` in `plan-blocks.ts` | `decisionFileHeader`, `decisionItems`, `isPlanReviewHeader` parse what the rules need; no authority logic exists | EXTEND | Add `whoMayAnswer` beside the header and item readers; reuse `parsePlanBlocks` and the `SEVERITY` pattern. |
| Severity pattern shared by the summary and `whoMayAnswer` | `.bkit/core/engine/commands/workflow/plan-blocks.ts` | `git grep -n SEVERITY` in `commands/workflow/`; `summary.ts` imports from `open-decision.ts` | `SEVERITY` in `summary.ts` (module-private) | EXTEND | Move `SEVERITY` into `plan-blocks.ts`, the task-block parser both modules use, and import it in `summary.ts` and `open-decision.ts`; exporting it from `summary.ts` would make `open-decision.ts` and `summary.ts` import each other. |
| Who-may-answer point lists | `.bkit/core/engine/shared/settings.ts` | `git grep -n 'export const ASK_POINTS'`; deferral `1153-runtime-typescript-ask-policy-registry` | `ASK_POINTS`, `SETTLE_POINTS` | EXTEND | Add `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` beside `ASK_POINTS` (decision `1300-who-may-answer-rules-in-engine-with-parity-test`). |
| Table parity check | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | `git grep -l 'Managed-run ask-point authority' .bkit/core/engine` | The authority audit; builds `ASK_POINT_EXPECTED_GROUP` in the test | EXTEND | Assert the engine lists against the table's `Group` column. |
| Managed run bound to a FID | `.bkit/core/engine/commands/lib.ts` | `git grep -n 'isManagedRun\|bkit-outbox/manage'`; `.bkit/core/hooks/guardrails-context.js` `guardManaged` | `isManagedRun` walks `manage/*/active` but ignores the FID; the hook copy is shipped hook code | EXTEND | Add `managedRunFor(cwd, fid)` sharing the directory walk; `isManagedRun` keeps its one caller (`workflows.ts`). |
| Old row values rewritten on upgrade | `.bkit/core/engine/ledgers/migrate.ts` | `git grep -n 'migrateLedgers\|migrateLedgerText'`; `git grep -n 'migrateLedgerSchema'`; `docs/migrations.md` § Migrations | `migrateLedgerText` / `migrateLedgers` rewrite ledger rows in place (drop an old copy, temp file + rename, `withTargetLock`, `pendingLedgerIntentsFor`); they cover only `SCHEMA_LEDGERS`, not status logs | EXTEND | Add `migrateStatusAnswerText` and `migrateStatusLogs` beside them, on the same write path (decision `1300-old-by-values-migrated-on-upgrade`). |
| Upgrade-path call of the status rewrite | `.bkit/core/engine/install/modules/core.ts` | `git grep -n 'migrateLedgerSchema\|function runBkitDocs'` | `migrateLedgerSchema`, called by `runBkitDocs` on install and upgrade | EXTEND | Add `migrateDecisionAnswerBy` beside it, recorded in the write set the same way, so a dry run computes the same writes. |
| Status logs kept out of drift hashes | `.bkit/core/engine/install/version-file.ts` (`mergeCanonicalHashes`) | `git grep -n isSchemaLedger` | `isSchemaLedger` keeps ledgers out of `canonicalHashes` | EXTEND | Also skip paths `isStatusLog` matches, so a rewritten run log never gets a hash. |
| Exact-value readers | `open-decision.ts`, `summary.ts`, `counters.ts` | `git grep -n -E 'by (===\|!==) "(headless\|rerun\|owner\|manager)"'` | `isAutomaticStop`, `gateRerunPause`, `continuedByOwner` | EXTEND | Switch to the new values and skip `why: rerun` where only the owner's own answer counts. |
| Re-run writer | `.bkit/core/engine/commands/workflow/decisions.ts` (`answerRerun`) | `git grep -n 'answerRerun\|by=rerun'` | `answerRerun`, called by `route --rerun` and `apply --by=rerun` | EXTEND | Write `why: rerun` with `by: manager` when `managedRunFor` holds, else `by: owner`; drop the `apply` caller. |
| `record` rows say who | `.bkit/core/engine/commands/workflow/decisions.ts` (`record`) | read `record.run` | `base` row builder | EXTEND | Add `by: worker` to `base`. |
| Summary names who decided | `.bkit/core/engine/commands/workflow/summary.ts` (`choiceLine`) | `git grep -n choiceLine` | `choiceLine` prints `({why}, {runtime})` | EXTEND | Print `({by}, {why}, {runtime})` when `by` is set. |
| `answers` ignores unbound manager rows | `.bkit/core/engine/commands/workflow/decisions.ts` (`answers`) | read `answers.run` | `answers` emits items from `pauseOf` | EXTEND | Null the answer and add `flag` when `managedRunFor` is false. |
| The build asks the owner about a flagged manager answer | `.bkit/core/workflows/bkit-build.md` (Decision Pause step 5) | `git grep -n 'decisions answers' .bkit/core/workflows/bkit-build.md`; `workflow-shape.test.ts` `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now` | Step 5's `{ANSWER_FLAGS}` rule reads `decisions answers` | EXTEND | Treat an item `decisions answers` prints with a `flag` as unanswered, so the owner is asked and only his reply is recorded with `--by=owner`. |
| Who-may-answer lines at a pause | `.bkit/core/engine/commands/workflow/decisions.ts` (`pauseDisplay`) | `git grep -n pauseDisplay`; `git grep -n resolveBkitBinary` | `pauseDisplay` builds `show` for `counts` and `check`; `resolveBkitBinary` in `repo.ts` gives the bkit path | EXTEND | Append the block when bound; reuse `resolveBkitBinary`. |
| Owner command form for the manager's host | `.bkit/core/engine/commands/lib.ts` (`managedRunFor`) | `git grep -n -E 'bkit-outbox/manage\|"manage"'` across the engine and hooks; `git grep -n -E '"antigravity"'` for a host name list; `git grep -n -E 'export function (detectHost\|currentHost\|hostOf)'` | `isManagedRun` walks `manage/*/active` (the hooks hold their own copies); no reader of a `host` file and no runtime host detection exist; `ModuleName` in `install/manifest.ts` lists the five host names | EXTEND | `managedRunFor` returns the bound run's folder instead of a bare `true`, so `pauseDisplay` reads `host` from that folder with no second walk; the host names come from `ModuleName` (the owner's answer to Q5). |
| Owner-only exit code | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'EXIT_[A-Z_]* = [0-9]'` | `EXIT_HARD_BLOCKERS = 4`, `EXIT_BAD_DECISION = 6`; `EXIT_ROW_REFUSED = 8` in `ledgers.ts` | EXTEND | Add `EXIT_OWNER_ONLY = 7` beside them. |
| Built-CLI integration test | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | `git grep -l '"decisions"' -- '*.integration.test.ts'` | `choices taken without the owner reach the summary (headless, built CLI)` | EXTEND | Update the worker line and the `recordDesignAndBuild` helper; the manager summary and ship cases are unit fixtures in `summary.test.ts` (the owner's test-trim answer). |

## Architecture & Component Changes

**Ledger rows:** `1300-by-names-who-decided`, `1300-manager-answers-checked-per-option`, `1300-worker-answers-follow-the-ask-setting`, `1300-rerun-answers-only-through-route`, `1300-manager-answers-honoured-only-in-bound-runs`, `1300-old-by-values-migrated-on-upgrade`, `1300-who-may-answer-rules-in-engine-with-parity-test`, `1300-manager-host-file-picks-owner-command-form`, `1300-oos-managed-run-marker-liveness`, `1300-oos-manager-attribution-readers-rest`, `1300-oos-later-group-takeover-gate-rerun`, `1300-oos-gate-opt-out-authority-reconcile`

### Database Migrations

None. bkit has no database. The upgrade rewrite of old status rows (Task 1) is registered in `docs/migrations.md`.

### Engine — upgrade migration of old rows

#### [MODIFY] `.bkit/core/engine/ledgers/migrate.ts`

- **Existence Check:** exists; `migrateLedgerText`, `migrateLedgers`, `SCHEMA_LEDGERS`, `isSchemaLedger`.
- New export `migrateStatusAnswerText(text)`: a `decision-answer` line with `by: "headless"` becomes `by: "worker"`; one with `by: "rerun"` becomes `by: "owner"` with `why: "rerun"`; every other line (other row types, `by: "ship"`, rows already rewritten, lines that do not parse) stays byte for byte; an old line whose rewrite is already a line of the file is dropped, as `migrateLedgerText` drops an old copy.
- New export `migrateStatusLogs(root, dryRun)`: runs `migrateStatusAnswerText` over every `docs/plans/*/logs/*/status.jsonl` under `root`, under `withTargetLock` and through a temp file and rename, and refuses a file with pending ledger intents, as `migrateLedgers` does.
- New export `isStatusLog(relPath)`: true for a `docs/plans/*/logs/*/status.jsonl` path.

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`

- **Existence Check:** exists; `runBkitDocs` at line 326, `migrateLedgerSchema` at 535.
- New `migrateDecisionAnswerBy(dryRun, ws, logPrefix)`, called by `runBkitDocs` after `migrateLedgerSchema`: runs `migrateStatusLogs(process.cwd(), dryRun)`, records each rewritten file in the write set and logs one `core:` line per file. It reads no other worktree: it never calls `activeRoots` or `git worktree list`, so a build running the old engine elsewhere keeps its own log (the owner's answer to Q128).

#### [MODIFY] `.bkit/core/engine/install/version-file.ts`

- **Existence Check:** exists; `mergeCanonicalHashes` skips `isSchemaLedger` paths (lines 190 and 201).
- `mergeCanonicalHashes` also skips `isStatusLog` paths (Sensitive-file changes).

### Engine — status rows and readers

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** exists; `DecisionAnswerRow` at line 933, `DecisionRecordRow` after it.
- `DecisionRecordRow` gains `by`; doc comments list the `by` and `why` values.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** exists; `isAutomaticStop` at line 285, `decisionFileHeader`, `decisionItems`, `isPlanReviewHeader`.
- `isAutomaticStop` matches `by === "worker"`.
- New export `whoMayAnswer(read, rel, item, option)` → `{ by: "manager" | "owner", point }`: a `PLAN_REVIEW` pause (`Accept` and `Stop`), the loop question and `Fix now` / `Stop` / `Try again` / `Decide` on `VERIFY_GAPS` / `TESTS_LOOP` / `CHALLENGE` pauses → manager; `Accept` on a verify or holistic gap → owner; `Accept` on a challenge item → manager only for a `MEDIUM` / `LOW` task whose plan block reads `**Fixable:** true`; a hard blocker or a `Sensitive files` item → owner for every option; `OWNER_ONLY_QUESTIONS` → owner; anything else → owner, point `unclassified`. Owner-only options name their table row: `workflow:build.hard-blocker-accept` (gap or finding accepts, hard blockers), `workflow:build.sensitive-file`, or the `OWNER_ONLY_QUESTIONS` point.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** exists; `gateRerunPause` at line 252, `choiceLine` at 505, `SEVERITY` at 150.
- `gateRerunPause`: the re-run match reads `why === "rerun"` whatever `by` says (a re-run row names the owner or the manager); the in-session `Try again` accepts `owner`, `worker` or `manager` rows whose `why` is not `rerun`.
- `choiceLine`: `({by}, {why}, {runtime})` when `by` is set.
- Imports `SEVERITY` from `plan-blocks.ts` instead of declaring it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/plan-blocks.ts`

- **Existence Check:** exists; `parsePlanBlocks`, imported by `summary.ts` and `open-decision.ts`.
- Exports `SEVERITY`, moved from `summary.ts`, so `whoMayAnswer` reads it without an import cycle.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** exists; `continuedByOwner` at line 522.
- The loop branch (line 563) skips rows with `why === "rerun"`.
- The `UNSETTLED` branch (line 611) and the `UNSETTLED` route check in `decisions.ts` (line 1846) stay as they are: no re-run writer reaches an `UNSETTLED` pause (`route --rerun` needs `From:` verify, holistic or tests, and `apply --by=rerun` is deleted).

### Engine — decisions command

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** exists; `apply` at line 1298, `answers` at 1636, `record` at 1115, `answerRerun` at 413, `applyRecommendations` at 451, `pauseDisplay` at 284.
- `apply --by`: `owner | manager | worker`; `--by=worker` is the former headless branch with `by: "worker"` and `why` from the resolved `ask` (`headlessRun` → `headless`; setting off → `ask:false`; setting on and attended → exit 2 naming the point and `asks the owner`).
- `apply --by=manager`: needs `managedRunFor(cwd, fid)`; `--answer` (repeatable), `--step` (1-6), `--goal` at 6, `--reason` (one line); every answer passes `whoMayAnswer` before any row is written, else exit `EXIT_OWNER_ONLY = 7` naming each refused question and point; `Accept` is written `Accept (assumed)` with `assumed: true`; rows carry `point`, `question`, `chose`, `reason`, `why: "managed-run"`, `runtime`. `--step`, `--goal` and `--reason` stay refused with every other `--by` value.
- `apply --by=rerun` branch deleted; `answerRerun` writes `why: "rerun"` with `by: "manager"` when `managedRunFor(cwd, fid)` holds, else `by: "owner"` (decision `1300-rerun-answers-only-through-route`).
- `record`: every row carries `by: "worker"`.
- `answers`: a `by: "manager"` item outside a bound run prints `answer: null` and `flag: "manager answer outside an active managed run for {FID}"`.
- `pauseDisplay`: in a bound run, builds `Who may answer:`, one line per question, the manager command and the owner form for the host named in the `host` file of the folder `managedRunFor` returns (`codex` → `npx bkit decisions apply --by=owner …`; `claude`, `cursor`, `opencode` or `antigravity` → `"<BKIT>" decisions apply --by=owner …`), or both forms, each labelled with its host, when the file is missing, unreadable or names no known host (the owner's answer to Q5), each with the absolute decision file path and the bkit path from `resolveBkitBinary`. The block is built before the early return for a pause with no loop `decision-counts` row, so a `PLAN_REVIEW` or unclassified pause shows it too.

### Workflow — Decision Pause

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** exists; the Limits bullet (line 113), Decision Pause step 3 (line 265), step 5 (lines 296-314) and the step checklist (line 400).
- `--by=headless` → `--by=worker` (word-neutral).
- Step 5: an item that `decisions answers` prints with a `flag` is unanswered, so the owner is asked and only his reply is recorded with `--by=owner` (word-neutral).
- `HeadlessAnswer` renamed `WorkerAnswer`; summaries, flag help and output descriptions name `worker` and `manager`.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** exists; `isManagedRun` at line 1225, `outboxRoot` at 1219.
- New export `managedRunFor(cwd, fid)`: returns the run folder `<outboxRoot>/manage/{N}` whose `active` file has a line equal to `fid` or its leading number, else `null`; callers treat a folder as bound. An unreadable marker counts as not bound (fails closed for the manager). Task 9 reads the run's `host` file from the returned folder.

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** exists; `ASK_POINTS` at line 88.
- New exports `MANAGER_ANSWER_POINTS` (`PLAN_REVIEW` → `build.plan`, `VERIFY_GAPS` from `verify` → `build.verify`, from `holistic` → `build.holistic`, `TESTS_LOOP` → `build.tests`, `CHALLENGE` → `build.challenge`) and `OWNER_ONLY_QUESTIONS` (`CHECK_HARM` → `workflow:build.check-harm`, `UNSETTLED` → `workflow:build.unsettled`, `UNPROVEN` and `CHANGED_TESTS` → `workflow:build.test-exception`).

### Catalogs and rules

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.agents/rules.md`

- **Existence Check:** all exist.
- New `by` and `why` values; `--by=worker` and `--by=manager` in § Ask points and § Managed-run ask-point authority; the refusal exit and the `Who may answer` block; the run's `host` file and the owner form it picks (`workflows.md`); **Decide or ask** names `--by=worker` and `--by=manager` (word-neutral); `providers.md` § Guardrails `Owner answers` row names `--by=worker`; `cli.md` regenerated by `pnpm cli:sync`; host mirrors by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The `--by=headless` branch of `apply` in `.bkit/core/engine/commands/workflow/decisions.ts` | `apply --by=worker` | DELETE | Owner naming decision; no compatibility alias (`.agents/rules.md` § Repo Authoring **bkit migrations**: no fallback to an old name). Removed by Task 3's `apply` update. |
| The `--by=rerun` branch of `apply` in `.bkit/core/engine/commands/workflow/decisions.ts` | `decisions route --rerun` (unchanged caller of `answerRerun`) | DELETE | No production caller (decision `489-no-code-without-a-production-caller`). Removed by Task 3's `apply` update. |
| `HeadlessAnswer` in `.bkit/core/engine/commands/workflow/decisions.ts` | `WorkerAnswer` | DELETE | Renamed with the value (Task 3). |
| The module-private `SEVERITY` declaration in `.bkit/core/engine/commands/workflow/summary.ts` | the exported `SEVERITY` in `plan-blocks.ts` | DELETE | Moved so `summary.ts` and `open-decision.ts` share one copy without an import cycle (Task 5). |
| `describe("bkit decisions apply --by=rerun")` cases in `decisions.test.ts` | `route --rerun` cases | UPDATE: `.bkit/core/engine/commands/workflow/decisions.test.ts` | Cases that call `apply --by=rerun` move to `route --rerun` or go; the `apply --by=headless` describes switch to `--by=worker`; the five `From: plan` cases that call `--point=build.plan` pin a not-asked `build.plan`; the fixtures that seed `by: "headless"` rows and the expectations that read `by: "headless"` from folded items and `answers` output use `worker` (all Task 3). |
| Fixtures that seed `decision-answer` rows with `by: "headless"` or `by: "rerun"` in `open-decision.test.ts` and `counters.test.ts` | the same fixtures on `by: "worker"`, or `by: "owner"` with `why: "rerun"` | UPDATE: `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts` | The engine reads only the current shape (`.agents/rules.md` § Repo Authoring **bkit migrations**), and old rows on disk are rewritten by the upgrade, never read (Task 2). |
| Fixtures that seed `decision-answer` rows with `by: "headless"` in `plans.test.ts`, `tasks.test.ts`, `workflows.test.ts`, `challenge.test.ts`, `checks/tips/index.test.ts` and `ship-verdict.integration.test.ts` | the same fixtures on `by: "worker"` | UPDATE: `.bkit/core/engine/commands/workflow/plans.test.ts`, `.bkit/core/engine/commands/workflow/tasks.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/commands/workflow/challenge.test.ts`, `.bkit/core/engine/checks/tips/index.test.ts`, `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Same reason (Task 3). The `owner-answer` fixture in `.bkit/core/engine/ledgers/status.test.ts` (line 1038) is another row type and stays. |
| `bkit-build.md passes its ask point to decisions apply --by=headless` and the `--by=headless` line patterns in `owner-wait-rows.test.ts` | the same checks on `--by=worker` | UPDATE: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | The workflow line changes. |
| `decisions apply --by=headless` index check in `counter-prose-audit.test.ts` | the same check on `--by=worker` | UPDATE: `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | The workflow line changes. |
| Three plan-review cases that run `decisions apply --by=headless --point=build.plan` attended | the same cases on `--by=worker` with a not-asked `build.plan` | UPDATE: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | The flag changes, and `--by=worker` refuses an `ask: true` point in an attended run (Task 3). |
| The `recordDesignAndBuild` helper and test `CLI decision provenance survives persistence and resume`, which look up the `--by=headless` workflow line | the same lookups on the `--by=worker` line | UPDATE: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | The workflow line changes (Task 3). |
| The `answer("rerun")` gate re-run cases, the `headless` row of `a gate-only Try again by %s clears the no-code fixer's FAIL when its gate passes directly`, and `renders a build row with its point, choice, reason, why, runtime and file` | the same cases on `by: "owner"` with `why: "rerun"`, `by: "worker"`, and a `(worker, headless, GITHUB_ACTION)` line | UPDATE: `.bkit/core/engine/commands/workflow/summary.test.ts` | `summary.test.ts` passes rows to `buildSummary` without `parseStatusLines`, so its fixtures carry the new values themselves (Tasks 2 and 3). |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None planned. |
| `docs/decisions.jsonl` | Eight `1300-*` rows written with this plan (Ledger rows line). |
| `docs/deferrals.jsonl` | Four `1300-oos-*` rows written with this plan, one per `Out of Scope` row (Ledger rows line). |
| `docs/architecture.md` | None: no new component or boundary. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | § Checkout records: `decision-answer` `by` values (`owner`, `manager`, `worker`, and `ship` unchanged) and `why` values (`rerun`, `managed-run` added); the `point: "build.plan"` row reads "owner, worker or manager answers". |
| `docs/design.md` | None: no UI. |
| `docs/testing.md` | § Key test files: only the rows whose description this change makes wrong are updated, and no row copies a test name (the owner's test-trim answer). |
| `docs/observability.md` | § Bookkeeping effects and receipts: `## Decisions Taken Without You` lines name who decided. |
| `docs/migrations.md` | § Migrations: row for the upgrade rewrite of old `decision-answer.by` values in the checkout the upgrade runs in only (Task 1). |
| `.bkit/core/.bkit/workflows.md` (mirror `.bkit/workflows.md`) | Status row table `decision-answer` (line 316); the verify-pause coverage row on re-runs (line 539); § Ask points `--by=worker`, `by: worker` (lines 1020, 1024 and 1054); § Managed-run ask-point authority: the manager records with `bkit decisions apply --by=manager`, exit 7 refusal, the `Who may answer` block, the run's `host` file and the owner form it picks (Q5), and the stale-marker sentence per Q8. |
| `.bkit/core/.bkit/jsonl.md` (mirror `.bkit/jsonl.md`) | Replace the `headless` / `rerun` note with the `by` and `why` value lists; § Ledgers & Writers names `bkit decisions apply --by=worker`. |
| `.bkit/core/.bkit/providers.md` (mirror `.bkit/providers.md`) | § Guardrails `Owner answers` row: `--by=manager` and `--by=worker` get no ask and no refusal on any host. |
| `.bkit/core/workflows/bkit-build.md` (host mirrors) | `--by=worker` in the Limits bullet, Decision Pause step 3 and the step checklist (Task 3); step 5 asks the owner about an item `decisions answers` flags (Task 8). |
| `.bkit/core/.bkit/cli.md` (mirror `.bkit/cli.md`) | Regenerated by `pnpm cli:sync`. |
| `.bkit/core/.agents/rules.md` (mirror `.agents/rules.md`) and `.bkit/instructions.md` | **Decide or ask** names `--by=worker` and `--by=manager`; synced by `pnpm instructions:sync`. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None: no database. | Status rows are append-only text. |
| **Code** | `git revert {COMMIT}` of the change, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`. | The old engine does not read `by: worker` or `why: rerun`, and the revert does not undo the upgrade's rewrite of old rows, so a run paused across the revert can misroute: an automatic `Stop` would stop again, and a gate fixed by a re-run would read as a failure. Finish or restart such runs after the revert. |
| **Risk window** | Runs paused while the engine version changes, and sessions that loaded the old workflow text. | The upgrade migration (Task 1) covers old rows in the checkout it runs in; another worktree's old rows are covered by its own upgrade after it merges the new engine; nothing covers new rows read by an old engine. A session that loaded the old `bkit-build.md` calls `--by=headless` and gets exit 2 once, taking the Failure Path; the refusal names `owner, manager or worker`, so the agent can retry with `--by=worker`. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Build order: the upgrade migration first, so this checkout's old rows already hold the new values; then the readers; then the writers and the binding check; then the who-may-answer rules and the manager command; then its outputs and the docs. Every engine task ends with `pnpm build` so `dist/` lands with it (`.agents/rules.md` § Repo Authoring **Engine builds**).

**Integration Shape (advice):** one PR for all tasks is fine, with one commit per task group. #1335 edits the same authority section and `decisions.ts`; whichever lands second rebases onto the other.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Rows name who decided

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Rewrite old `by` values once during `bkit upgrade` — gaps carried by TASK 11
  - **UPDATE:** `.bkit/core/engine/ledgers/migrate.ts`: new exports `migrateStatusAnswerText(text)`, `migrateStatusLogs(root, dryRun)` and `isStatusLog(relPath)`, as `Architecture & Component Changes` describes: a `decision-answer` row with `by: "headless"` becomes `by: "worker"`, one with `by: "rerun"` becomes `by: "owner"` with `why: "rerun"`, every other line stays byte for byte, and an old copy whose rewrite is already in the file is dropped
  - **UPDATE:** `runBkitDocs` in `.bkit/core/engine/install/modules/core.ts`: calls the new `migrateDecisionAnswerBy(dryRun, ws, logPrefix)` after `migrateLedgerSchema`; it runs `migrateStatusLogs(process.cwd(), dryRun)`, records each rewritten file in the write set and logs one `core:` line per file, so a dry run computes the same writes
  - **UPDATE:** `mergeCanonicalHashes` in `.bkit/core/engine/install/version-file.ts`: also skips `isStatusLog` paths, so a rewritten run log never gets a drift hash
  - **UPDATE:** `migrateDecisionAnswerBy` in `.bkit/core/engine/install/modules/core.ts`: rewrites `process.cwd()` only and calls neither `activeRoots` nor `git worktree list`; `activeRoots` in `.bkit/core/engine/commands/workflow/plans.ts` stays module-private (the owner's answer to Q128)
  - **UPDATE:** `docs/migrations.md`: § Migrations row `Old decision-answer by values renamed` (where it runs: the checkout the upgrade runs in only, with another worktree migrated by its own upgrade; what it rewrites, release range "up to 6.3.x", the test files below)
  - **READ:** `migrateLedgerText` in `.bkit/core/engine/ledgers/migrate.ts`: the rewrite and old-copy pattern
  - **READ:** `migrateLedgers` in `.bkit/core/engine/ledgers/migrate.ts`: target lock, pending-intent refusal, temp file and rename
  - **READ:** `migrateLedgerSchema` in `.bkit/core/engine/install/modules/core.ts`: the write-set and log-line pattern
  - **READ:** `docs/migrations.md`: the `Rules` header
  - **READ:** `.agents/rules.md`: § Repo Authoring **bkit migrations**
  - **READ:** `docs/testing.md`: § Test first, § Key test files
  - **READ:** `docs/data-schema.md`: § Checkout records
  - **DONE WHEN:** the five tests below pass; `docs/migrations.md` holds the new row; `pnpm build` leaves `dist/` matching the source; `pnpm tsx .bkit/core/engine/cli.ts upgrade` rewrites this checkout's status logs, never a hand edit (36 tracked files and 210 rows on 2026-12-24), and after it `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing, a second upgrade run logs no status-log rewrite in this checkout, no other worktree's `status.jsonl` changes, `bkit check` passes, and `.bkit/version` holds no `status.jsonl` hash.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun` fails on `migrateStatusAnswerText` not being exported, so a `by: headless` row is never rewritten to `by: worker`
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row` fails on `migrateStatusAnswerText` not being exported
    - `.bkit/core/engine/install/version-file.test.ts` `mergeCanonicalHashes keeps status logs out of canonicalHashes` fails on a `docs/plans/…/status.jsonl` path keeping its hash
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes` fails on the seeded status log still holding `"by":"headless"` after `runBkitDocs`
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy leaves a linked worktree's status log byte for byte unchanged` fails on the linked worktree's status log being rewritten to `"by":"worker"` by an upgrade run in the main checkout of a temp-dir repo

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Switch the status-log readers to `worker`, `manager` and `owner` with `why: rerun`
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

- [x] **TASK 3:** Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary — gaps carried by TASK 11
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

- [x] **TASK 4:** Tell whether an active managed run lists a FID, and name the manager on a re-run answer in that run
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The upgrade migration stays in its own checkout

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Keep the status-log rename to the checkout the upgrade runs in, and clear the last retired `by` literal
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

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Who may answer, and the manager's answer command

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Decide in the engine who may answer each option of a build pause
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: new exports `MANAGER_ANSWER_POINTS` (`PLAN_REVIEW` → `build.plan`, `VERIFY_GAPS` from `verify` → `build.verify`, from `holistic` → `build.holistic`, `TESTS_LOOP` → `build.tests`, `CHALLENGE` → `build.challenge`) and `OWNER_ONLY_QUESTIONS` (`CHECK_HARM` → `workflow:build.check-harm`, `UNSETTLED` → `workflow:build.unsettled`, `UNPROVEN` and `CHANGED_TESTS` → `workflow:build.test-exception`), beside `ASK_POINTS`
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
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review's Accept is the manager's and names ask:build.plan` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an unknown pause question is the owner's and reads unclassified` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `each owner-only pause question names its table point` fails on `whoMayAnswer` not existing, so `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` and `CHANGED_TESTS` name no point
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups` fails on `MANAGER_ANSWER_POINTS` not being exported from `shared/settings.ts`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID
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

- [x] **TASK 7:** Refuse a manager answer that only the owner may give, before anything is written
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: with `--by=manager`, every `--answer` passes `whoMayAnswer` before any row is written; one refused answer refuses the whole call with exit `EXIT_OWNER_ONLY`, naming each refused question, option and point, and writes no row for the allowed answers either
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: new `EXIT_OWNER_ONLY = 7` beside `EXIT_HARD_BLOCKERS`, listed in `apply`'s `exitCodes`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 5's `whoMayAnswer` rules
  - **READ:** `decisions route` in `.bkit/core/engine/commands/workflow/decisions.ts`: the `UNSETTLED` and `CHECK_HARM` branches (lines 1842-1915) continue only on the owner's own answer
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** the four tests below pass; `pnpm cli:sync` and `pnpm build` leave `bkit check` passing; `decisions apply --help` lists exit code `7`. An unclassified pause is proven owner only by Task 5's `an unknown pause question is the owner's and reads unclassified`, which this task's refusal reads (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a plan review's Accept and names ask:build.plan` fails on exit 7 instead of recording the manager's plan-review `Accept (assumed)` with `point: build.plan`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding` fails on no manager row for `Fix now`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager writes no row when one answer in the call is owner only` fails on exit 2 with no "workflow:build.hard-blocker-accept" in the message
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an owner-only pause and route still waits for the owner` (one `it.each` over `UNSETTLED` and `CHECK_HARM`, its title without `%s`, so both rows report this name) fails on exit 2 with no "workflow:build.unsettled" or "workflow:build.check-harm" in the message; each row then seeds a `by: manager` answer (`Try again` for `UNSETTLED`, `Run check` for `CHECK_HARM`) and asserts `decisions route` does not continue the pause

<!-- bkit:task 7 end -->

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Read a challenge task's severity and fixable line through `parsePlanBlocks` in `whoMayAnswer`
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: looks the challenge task up in `parsePlanBlocks(text).tasks` and reads `SEVERITY` and `**Fixable:**` from that task's text; delete the hand-written task-marker and `**Fixable:**` regexes, so a task marker inside a fenced example or outside a group is never matched
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: the `whoPlan` fixture wraps its task blocks in a `<!-- bkit:group 1 start -->` / `<!-- bkit:group 1 end -->` group, so `parsePlanBlocks` counts them
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the `writePlan` fixture wraps its task blocks in a group the same way
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: the task list, fence handling and group membership
  - **READ:** `docs/plans/202612/logs/1300-manager-s-answer/build-plan-verify-3-1.md`: § Identified Gaps Log
  - **READ:** `docs/plans/202612/logs/1300-manager-s-answer/build-plan-gaps-remediate-3-1-log.md`: the `BLOCKED` reason
  - **DONE WHEN:** the two tests below pass; every Task 5, 6 and 7 test still passes; `git grep -n -E 'bkit:task .*start' -- .bkit/core/engine/commands/workflow/open-decision.ts` prints no regex over task markers; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer reads a challenge task's severity from the plan's task blocks, not a fenced example` fails on `whoMayAnswer` returning `owner` for a `MEDIUM` challenge task's `Accept` because a fenced example earlier in the plan shows the same task marker as `HIGH`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes a MEDIUM challenge Accept when a fenced example shows the same task as HIGH` fails on exit 7 (owner only) instead of exit 0

<!-- bkit:task 12 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: What the build reads and shows, and the docs

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Make `bkit decisions answers` ignore a manager answer outside a bound managed run, and have the build ask the owner about it
  - **UPDATE:** `answers` in `.bkit/core/engine/commands/workflow/decisions.ts`: an item whose `by` is `manager` prints `answer: null` and `flag: "manager answer outside an active managed run for {FID}"` unless `managedRunFor(cwd, fid)` holds; other items unchanged; the `output` description names `flag`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Decision Pause step 5 treats an item that `decisions answers` prints with a `flag` as unanswered: step 4 asks the owner about it, and step 5 records only his reply with `--by=owner`, never the manager's choice; word-neutral, balancing added words by trimming filler in the same file (knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`)
  - **UPDATE:** `.bkit/instructions.md`: the matching `## Local Instructions` lines, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated render snapshot
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/lib.ts`: Task 4's `managedRunFor` binding check
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md` before editing the workflow sentences
  - **READ:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now`, which keeps passing
  - **READ:** `docs/testing.md`: § A guard asserts the rule, not the sentence that explains it
  - **DEPENDS ON:** 3, 4, 6
  - **DONE WHEN:** the two tests below pass, and `answers prints a manager answer inside a bound managed run` in `.bkit/core/engine/commands/workflow/decisions.test.ts` and `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` pass; `pnpm instructions:sync`, `pnpm cli:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `pnpm build` leave `bkit check` and `pnpm bkit:text:ceiling check` passing with `scripts/gate/bkit-text-ceiling.json` unchanged. A marker that lists other FIDs is covered by Task 4's `managedRunFor` tests (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `answers nulls a manager answer outside an active managed run and flags it` fails on the manager's answer being printed with no `flag`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Decision Pause step 5 asks the owner about an item decisions answers flags` fails on step 5 holding no rule for an item `decisions answers` prints with a `flag`, so a flagged manager `Fix now` falls to `--by=owner --answer`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Show who may answer each option, with the commands, at a bound managed-run pause
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: when `managedRunFor` returns a run folder, build `Who may answer:`, one line per unanswered question (`Q{n}: manager may answer {letters and options}. Only the owner may answer {letters and options}.`, or `Q{n}: owner only ({point}).`), then the manager command and the owner command, each with the absolute decision file path and the bkit path from `resolveBkitBinary`; build the block before the early return for a pause with no loop `decision-counts` row (line 296), so a `PLAN_REVIEW` or unclassified pause shows it too
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: the owner command's form comes from the first line of `{run folder}/host`, trimmed: `codex` → the Codex form (`npx bkit decisions apply --by=owner …`); `claude`, `cursor`, `opencode` or `antigravity` → the other-hosts form (`"<BKIT>" decisions apply --by=owner …`); a missing or unreadable file, or any other name, → both forms, each labelled with its host (the owner's answer to Q5, decision `1300-manager-host-file-picks-owner-command-form`); the file is only compared against those names, never run or joined into a path
  - **READ:** `ModuleName` in `.bkit/core/engine/install/manifest.ts`: the five host module names the `host` file holds
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the absolute bkit path, which falls back to a `PATH` search; tests pin `node_modules/.bin/bkit` in the temporary checkout or assert the command's shape, so they do not depend on the machine
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 5's `whoMayAnswer` per-option answer
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails, the `Owner answers` row, for the two standard owner forms
  - **DEPENDS ON:** 4, 5, 6
  - **DONE WHEN:** the five tests below pass, and `counts show is unchanged outside a managed run` in `.bkit/core/engine/commands/workflow/decisions.test.ts` passes; `pnpm build` leaves `dist/` matching the source. A plan review is classified through `MANAGER_ANSWER_POINTS` (with `ask:build.plan` and `by: manager`), and Task 5's `a plan review's Accept is the manager's and names ask:build.plan` proves its point (the owner's test-trim answer).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows who may answer each option in a bound managed run` fails on `show` holding no "Who may answer" block
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows an unclassified pause as owner only` fails on `show` holding no "owner only (unclassified)" line
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path` (one `it.each` over a run with no `host` file and one whose `host` file names no known host, its title without `%s`, so both rows report this name) fails on `show` holding no `--by=manager` command line and no owner form labelled with its host
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows only the owner command form for the host the run's host file names` (one `it.each` over `codex` and `claude`, its title without `%s`, so both rows report this name) fails on `show` holding no owner command, or both owner forms, instead of only the form for the named host
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `check shows the same who-may-answer lines on resume` fails on the `check` output's `show` holding no "Who may answer" block

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Bring the catalogs, rules and project docs in line with the new values and the manager command
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: status row table `decision-answer` (`by` and `why` values, line 316, keeping `ship`); the verify-pause coverage row that says `by` = `rerun` records a resume (line 539) reads `why` = `rerun`; § Ask points `--by=worker` and `by: worker` (lines 1020, 1024 and 1054, naming `--by=headless` and `by` `headless`); § Managed-run ask-point authority: the manager records with `bkit decisions apply --by=manager`, an owner-only answer exits 7, and a bound pause shows the `Who may answer` block
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority **Active-run boundary and resolution** gains one bullet: at run start the manager writes its host name (`claude`, `codex`, `cursor`, `opencode` or `antigravity`) as one line into `<git-common>/bkit-outbox/manage/{N}/host`, beside `active`, and the `Who may answer` block prints that host's owner command form, or both forms, each labelled with its host, when the file is missing or names another host (the owner's answer to Q5); word-neutral, balanced by trimming filler in the same file
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority's stale-marker sentence says that removing a finished run's marker is the manager's job, because the engine treats any marker that lists the FID as live (the owner's answer to Q8)
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: replace the `headless` / `rerun` note with the `by` values (`owner`, `manager`, `worker`, and `ship` from `decisions pending --defer`) and the `why` values, including that a re-run row says `by: manager` in a bound managed run, else `by: owner`; § Ledgers & Writers names `bkit decisions apply --by=worker`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails `Owner answers` row (line 323): `--by=manager` and `--by=worker` get no ask and no refusal on any host
  - **UPDATE:** `.bkit/core/.agents/rules.md`: **Decide or ask** names `bkit decisions apply --by=worker` and records the manager's answer with `bkit decisions apply --by=manager`, word-neutral
  - **UPDATE:** `.bkit/instructions.md`: synced by `pnpm instructions:sync` after the dry run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records `decision-answer` rows (`by`, `why` values; `build.plan` row "owner, worker or manager answers")
  - **UPDATE:** `docs/testing.md`: § Key test files: only the rows whose description this change makes wrong (for example `owner-wait-rows.test.ts`, line 806, which names `--by=headless`); add no row that copies a test name (the owner's test-trim answer)
  - **UPDATE:** `docs/observability.md`: § Bookkeeping effects and receipts: `## Decisions Taken Without You` lines name who decided
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file rules.md` before editing the rule
  - **READ:** `docs/testing.md`: § Authoring rule test coverage for the tests a rule edit runs
  - **DEPENDS ON:** 1, 2, 3, 4, 6, 7, 8, 9
  - **DONE WHEN:** ``git grep -n -E 'by=headless|by: headless|by=rerun|by: rerun|`headless`, `rerun`|`by` = `rerun`|`by` `headless`' -- .bkit/core/.bkit .bkit/core/.agents .bkit/core/workflows docs/data-schema.md docs/testing.md`` prints nothing; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `pnpm bkit:gate:static` passes (`bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `ask-point-authority.test.ts`, `pnpm bkit:text:ceiling check` with `scripts/gate/bkit-text-ceiling.json` unchanged).
  - **TEST FIRST:** n/a — docs and generated mirrors only; the Static tier checks them.

<!-- bkit:task 10 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 13 start -->

- [x] **TASK 13:** A manager answer silently replaces an answer the owner already recorded on the same question, so the owner's `Stop` becomes the manager's `Try again` or the owner's `Fix now` becomes `Accept (assumed)`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1648` · **Round:** 1
  - **DONE WHEN:** `apply --by=manager` exits 7 (`EXIT_OWNER_ONLY`), names the question and that the owner already answered it, and writes no row for any question in the call whose folded answer is the owner's own (a `why: rerun` row excepted); the owner can still change his own answer with `--by=owner`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question the owner already answered` fails on exit 0 and a `by: manager` row that replaces the owner's Q1 answer in `decisions answers`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** A worker that passes the wrong `--point` answers an owner-asked plan review itself, recorded as `why: ask:false`, because the new attended-run refusal trusts the flag instead of the decision file's header
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1472` · **Round:** 1
  - **DONE WHEN:** in an attended run, `apply --by=worker` on a decision file whose header names an ask point (`PLAN_REVIEW` → `build.plan`, `VERIFY_GAPS` by `From`, `TESTS_LOOP`, `CHALLENGE`) reads that point's `ask` as well as `--point`'s, and exits 2 naming the header's point and `asks the owner`, writing nothing, when either asks the owner; the workflow's `UNPROVEN` → `build.verify` and `UNSETTLED` / `CHECK_HARM` → `build.challenge` mappings keep working.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses a plan review passed with another build point when build.plan asks the owner` fails on exit 0 and an `Accept (assumed)` row with `why: ask:false` on the `PLAN_REVIEW` file

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** An owner or manager `Stop` at a bound managed-run pause publishes the operator's absolute home-directory paths, because the new `Who may answer` block lands in `PAUSE_SHOW`, which the handover quotes into a tracked file and the tracker
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:342` · **Round:** 1
  - **DONE WHEN:** the owner's route 1 holds (decision file `build-decision-1-6.md` Q1): `decisions counts` and `decisions check` keep the live `show` unchanged, with the `Manager command:` and `Owner command` lines and their absolute paths, and also print `handoverShow`, the same lines without the command headings and command lines, so the per-question `Who may answer` lines stay; Decision Pause step 7 in `.bkit/core/workflows/bkit-build.md` holds `handoverShow` as `PAUSE_HANDOVER_SHOW` and its `@bkit-debug-abort-handover` Context quotes `PAUSE_HANDOVER_SHOW`, never `PAUSE_SHOW`, so `build-handover.md` and the handover comment hold no home-folder path; the decision file and the status log a bound pause writes hold no absolute checkout path; `.bkit/core/.bkit/cli.md` and `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority name `handoverShow`; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path` (Task 9's test, taken over) fails on the output holding no `handoverShow`, or a `handoverShow` that still holds the `--by=manager` and `--by=owner` command lines, while `show` keeps them
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts handover show holds no absolute checkout path in a bound managed run` fails on `handoverShow` missing, holding the absolute decision file path or the absolute bkit path, or dropping the `Who may answer:` question lines
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `check prints the same handover show on resume` fails on the `check` output holding no `handoverShow` equal to the one `counts` printed
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts and check write no absolute checkout path to the decision file or the status log in a bound managed run` fails on the decision file or a `status.jsonl` row written by the calls holding the temporary checkout's absolute path
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Decision Pause step 7 quotes the handover show, never PAUSE_SHOW` fails on step 7's `@bkit-debug-abort-handover` Context in `bkit-build.md` quoting `PAUSE_SHOW` or not quoting `PAUSE_HANDOVER_SHOW`

<!-- bkit:task 15 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: This repository's run logs carry the migrated answer labels

<!-- bkit:task 16 start -->

- [x] **TASK 16:** Commit the upgrade migration's rewrite of this repository's tracked run logs, so `bkit check` stops reporting drift
  - **UPDATE:** `docs/plans/**/status.jsonl`: in the tracked logs of other features, run `pnpm tsx .bkit/core/engine/cli.ts upgrade` in this worktree and keep only Task 1's `decision-answer` rewrite (`"by":"headless"` → `"by":"worker"`; `"by":"rerun"` → `"by":"owner"` with `"why":"rerun"`); every other byte of each log stays as it is on `dev`, and any other change a `dev` merge or the upgrade brings to another feature's log is restored to `dev`'s content (the owner's answer to Q2 of `build-decision-1-7.md`)
  - **UPDATE:** `.bkit/version`: only the hash pins the upgrade writes for files this change touches; it holds no hash for any `status.jsonl` (Task 1's `mergeCanonicalHashes`)
  - **READ:** `.bkit/core/engine/ledgers/migrate.ts`: `migrateStatusAnswerText`, the one rewrite this task commits
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing; `git diff dev -- 'docs/plans/**/status.jsonl' ':!docs/plans/202612/logs/1300-manager-s-answer/**'` shows only `by` (and `why: rerun`) changes on `decision-answer` rows; `node dist/cli.js check` exits 0 with no `DRIFT DETECTED`; no linked worktree's `status.jsonl` changed; the task log records the final file and row counts against the plan's 36 files and 210 rows.
  - **TEST FIRST:** n/a — committed migration output only; Task 1's `migrate.test.ts` and `core.integration.test.ts` tests cover the rewrite, and the Static tier's `bkit check` checks the repository's state.

<!-- bkit:task 16 end -->
<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 17 start -->

- [x] **TASK 17:** A security weakness in `migrateStatusLogs`: told privately
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/migrate.ts:189` · **Round:** 2
  - **DONE WHEN:** told privately; every test of it runs in a temporary repository.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusLogs leaves the target of a symbolic link at its temporary path unchanged` fails on the case told privately

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** A manager or owner who runs the owner command that a worktree build's `Who may answer` block prints gets a hard deny on Claude Code, Cursor, OpenCode and Antigravity, because the block quotes the worktree's bkit path while the guard accepts only the main checkout's
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:336` · **Round:** 2
  - **DONE WHEN:** `whoMayAnswerParts` resolves the bkit path for the main checkout, as `repo info` does (`repoRoot` / `mainCheckoutRoot` of the decision file's folder), so a pause written in a linked worktree prints manager and owner commands whose quoted path equals the guard's `ownerBkitPath`; the `--file` path stays the decision file's absolute path, and `handoverShow` stays free of both.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts in a linked worktree prints the owner command with the main checkout's bkit path` fails on the other-hosts owner form quoting `<worktree>/node_modules/.bin/bkit` instead of `<main>/node_modules/.bin/bkit` when the main checkout and the linked worktree each hold a `node_modules/.bin/bkit`

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** A manager who runs the printed `--by=manager` command from the main checkout is refused, with exit 7, every `Accept` of a fixable `MEDIUM` / `LOW` challenge finding that the `Who may answer` block says he may give, because the engine reads the main checkout's copy of the plan, which lacks the challenge tasks the build wrote into its worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1692` · **Round:** 2
  - **DONE WHEN:** `apply --by=manager` reads the `Plan:` file from the decision file's own checkout, the root `whoMayAnswerParts` uses, so a call from the main checkout, a linked worktree or any other folder returns the same verdict as the printed `Who may answer` lines for the same file.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager run from the main checkout takes a MEDIUM challenge Accept on a worktree pause` fails on exit 7 naming `workflow:build.hard-blocker-accept`, because the main checkout's plan holds no block for the `MEDIUM` task that only the linked worktree's plan holds

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** A manager that sends its answer a second time (a repeated relay, a re-run of its own command) after the worker recorded the fix task or routed the pause replaces the row the build acted on, so the item loses its `fixTask`, a resume writes a second fix task block, and the summary keeps the verify FAIL
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1690` · **Round:** 2
  - **DONE WHEN:** `apply --by=manager` exits 2 and writes no row for any question in the call when that question's folded answer already carries a `fixTask`, or when a `build-decision` `step-done` row names the decision file in `artifacts`, naming the question or the file and that the build already acted on it; a manager answer on an unrouted question with no recorded fix task is written as today.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a question whose recorded answer already carries a fix task` fails on exit 0 and `decisions answers` then printing the item with `fixTask: null`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a pause a build-decision row already routed` fails on exit 0 and a new `by: manager` row for the routed file

<!-- bkit:task 20 end -->
<!-- bkit:group 7 end -->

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
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** no E2E tier exists (`docs/testing.md` § Tiers this project has); `ship-verdict.integration.test.ts` runs the workflow's own `decisions apply --by=worker` line against the built CLI.
- [ ] **Build Configuration:** test files stay out of `dist/` through `tsconfig.json`; `pnpm build` then `pnpm bkit:check:dist` shows `dist/` matches the source.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/decisions.test.ts`, `open-decision.test.ts`, `summary.test.ts`, `counters.test.ts`, `.bkit/core/engine/ledgers/migrate.test.ts`, `.bkit/core/engine/install/version-file.test.ts`, `.bkit/core/engine/commands/lib.test.ts`, `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** every `Derived Test Matrix` Unit row passes; each test builds its own temporary checkout and its own `<git-common>/bkit-outbox/manage/{id}/active` marker, never the real one.
- [ ] **Integration (`.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`, `.bkit/core/engine/install/modules/core.integration.test.ts`):** the worker summary case passes against `dist/cli.js` under `BKIT_RUNTIME`, and the migration cases pass through the real `runBkitDocs` upgrade path.
- [ ] **Apply local migrations:** not applicable: no database.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer from `pnpm build` → `node dist/cli.js install` (`.agents/rules.md` § Repo Authoring **Verify before complete**), write a `VERIFY_GAPS` decision file with a loop question and a fixable gap, run `bkit decisions counts`, and create `<git-common>/bkit-outbox/manage/test/active` listing the FID. Expect `show` to end with the `Who may answer` block and both owner forms, each labelled with its host. Then write `codex` into `<git-common>/bkit-outbox/manage/test/host` and run `bkit decisions counts` again. Expect only the `npx bkit decisions apply --by=owner` form.
- [ ] **Step 2:** Run `bkit decisions apply --by=manager --file=<abs path> --answer=Q1=A --step=5 --reason="test"`. Expect exit 0 and a `status.jsonl` row with `"by":"manager"` and `"why":"managed-run"`.
- [ ] **Step 3:** Run the same command with `--answer=Q2=A` (`Accept` on the gap). Expect exit 7 naming `workflow:build.hard-blocker-accept` and no new row.
- [ ] **Step 4:** Delete the marker and run `bkit decisions answers --file=<abs path>`. Expect Q1 with `answer: null` and a `flag`.
- [ ] **Step 5:** Run `bkit decisions apply --by=headless …`. Expect exit 2 with `--by must be owner, manager or worker`.
- [ ] **Step 6:** In the scratch consumer, add a `decision-answer` row with `"by":"headless"` to a `docs/plans/{month}/logs/{fid}/status.jsonl`, then run `node dist/cli.js upgrade`. Expect the row to read `"by":"worker"`, a second upgrade to change nothing, and `.bkit/version` to hold no hash for that file.
