# Record who answered each decision pause (owner, manager or worker) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

In a managed run, the manager may answer some build decision pauses itself, but no `bkit` command can record that answer. `bkit decisions apply` takes only `--by=headless`, `--by=owner` and `--by=rerun`, so the #1288 and #1046 builds recorded the manager's plan-review answer as the workflow agent's own `headless` answer with a false `why: ask:false`, on a point (`build.plan`) only the owner may answer.

This plan:

- Renames the `decision-answer.by` values per the owner's 2026-12-21 naming decision: `by` says who decided (`owner`, `manager`, `worker`), `why` says how (`headless`, `ask:false`, `settled`, `rerun`, `managed-run`).
- Adds `bkit decisions apply --by=manager`, which checks each chosen option against the managed-run authority rules and refuses an owner-only answer.
- Makes `bkit decisions answers` ignore a manager answer outside an active managed run bound to the decision file's FID.
- Prints, in a bound managed run, who may answer each option and the command for each (the issue's 2026-12-24 comment, Open Question Q4).
- Fixes the readers that match `by` by exact value, and reads rows written before the rename as the new values (Open Question Q2).

**Source:** `docs/plans/202612/logs/1300-manager-s-answer/plan-input-1.md` (bug-shape issue body, four comments, owner naming decision). No design doc and no earlier plan exist. Workstreams: none named, so the whole issue is in scope. Plan caps: 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task.

**Workstream dependencies:** None.

**Ledger rows this change closes at ship:** the issue's 2026-12-21 comment marks three deferrals as covered and asks to close them when this lands: `1153-manager-answer-command-and-attribution-readers`, `1153-runtime-typescript-ask-policy-registry` and `1153-may-answer-each-challenge-low-bkit-core-prompts-bkit-debug-failure-diagnose-md-79-b49646ba`. The open failure `manager-try-again-rerun-grants-no-fix-round` is the same defect seen from the loop side: Task 4's route test covers it. No runbook task writes or closes a ledger row.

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

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Process Sketch

- **WHEN** a bound managed-run build pauses **→ THEN** the pause's `show` lines name who may answer each option and the manager and owner commands.
- **WHEN** the manager answers a manager-answerable option with `--by=manager` **→ THEN** a `decision-answer` row records `by: manager`, `why: managed-run`, the deciding `step` and the point, and the build routes on it as it would on the owner's answer.
- **IF** the chosen option is owner-only (plan review, a hard blocker, a sensitive file, accepting a gap or a `HIGH` / `CRITICAL` / unfixable finding, or an unclassified pause) **→ THEN** the command exits 7, names the point and writes nothing.
- **IF** no active managed run lists the decision file's FID **→ THEN** `--by=manager` is refused, and `decisions answers` prints any manager answer as `null` with a `flag`.
- **WHEN** a worker takes recommendations with `--by=worker` **→ THEN** the row says `by: worker` and an honest `why`; **IF** the point has `ask: true` in an attended run **→ THEN** the command is refused.
- **WHEN** a run paused before the upgrade resumes after it **→ THEN** its `by: headless` and `by: rerun` rows read as `by: worker` and `by: owner` with `why: rerun`, so routing and the summary do not change.

### Concrete Example

**Setup:** The manager runs a managed run whose marker `<git-common>/bkit-outbox/manage/1094/active` lists `1288-opencode-v2-plugins`. That build holds two decision files: `build-decision-1-1.md` (`Question: PLAN_REVIEW`, `build.plan` has `ask: true`) and `build-decision-1-2.md` (`Question: VERIFY_GAPS`, `From: verify`, a used-up loop question Q1 and a fixable gap Q2).

**Steps:**

1. The worker runs `bkit decisions counts` for `build-decision-1-2.md` → the `show` lines end with a `Who may answer` block: Q1 lists A, B and C for the manager; Q2 lists B (`Fix now`) for the manager and A (`Accept`) as owner only; then the manager command and both owner command forms, each with the decision file's absolute path.
2. The manager runs `"<BKIT>" decisions apply --by=manager --file=<abs>/build-decision-1-2.md --answer=Q1=A --step=5 --reason="the gate failures fell after the last fix"` → exit 0; `status.jsonl` gains a `decision-answer` row with `by: manager`, `why: managed-run`, `step: 5`, `point: build.verify`.
3. The worker runs `bkit decisions route` → it prints `granted: true`, so one more fix round runs.
4. The manager runs `--by=manager --file=<abs>/build-decision-1-1.md --answer=Q1=A --step=3` → exit 7, `Q1 A (Accept) is owner only: ask:build.plan`; no row is written, and the manager asks the owner.
5. The build closes → `## Decisions Taken Without You` lists `build.verify Q1 … (manager, managed-run, LOCAL). Decided by step 5.`

**Outcome:** The status log shows the manager decided the verify loop and the owner was asked about the plan review. No row claims `headless` or `ask:false` for either pause.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `--by=manager` with no `<git-common>/bkit-outbox/manage/*/active` marker | Exit 2, `no active managed run lists {FID}`; nothing written. |
| An active marker lists other FIDs only | Exit 2 with the same message; nothing written. |
| `Question: PLAN_REVIEW`, `CHECK_HARM`, `UNSETTLED`, `UNPROVEN` or `CHANGED_TESTS` | Exit 7 naming `ask:build.plan`, `workflow:build.check-harm`, `workflow:build.unsettled` or `workflow:build.test-exception`; nothing written. |
| A `Question:` header the engine does not classify | Exit 7 naming `unclassified`; nothing written. |
| A challenge `Accept` on a `HIGH` or `CRITICAL` task, or a task whose `**Severity:**` cannot be read | Exit 7 naming `workflow:build.hard-blocker-accept`; `Fix now` on the same item is accepted. |
| An item with `Recommended: none`, or a title ending `Sensitive files` | Every option is owner only; exit 7. |
| One call answers Q1 (manager) and Q2 `Accept` (owner only) | The whole call is refused with exit 7; no row is written for Q1 either. |
| `--step` missing, outside 1-6, or 6 without `--goal`; `--reason` with a line break | Exit 2; nothing written. |
| A manager `Accept` on a fixable `MEDIUM` / `LOW` finding | Recorded as `Accept (assumed)` with `assumed: true`, so ship reports it as unconfirmed. |
| `--by=worker` at a point with `ask: true` in an attended run | Exit 2 naming the point and `asks the owner`; nothing written. |
| `--by=headless` or `--by=rerun` | Exit 2: `--by must be owner, manager or worker`. |
| `decisions route --rerun` | Writes Q1 `Try again` with `by: owner`, `why: rerun`; `continuedByOwner` and the `UNSETTLED` check ignore it, so no allowance is granted. |
| A manager `Try again` at a used-up `build.verify` loop | `decisions route` grants one more fix round, as for the owner. |
| A run paused before the upgrade with an automatic `Stop` written `by: headless` | Still read as an automatic `Stop`, so a live resume asks the stopped question. |
| A manager answer read by `decisions answers` after the managed run's marker is gone | `answer: null` and a `flag`, so a standalone fixer does not act on it. |
| A stale marker that still lists the FID | Treated as bound: the engine cannot tell a stale marker from a live one (Assumption 1). |
| Pause shown outside a bound managed run | `show` is unchanged. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration. `decisions.test.ts` is Unit with a real temporary git checkout (`docs/testing.md` § Key test files).

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| an automatic Stop by worker stays automatic in a live session | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| an answer written by headless before the upgrade folds as by worker | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| a re-run answer written by rerun before the upgrade folds as by owner | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| a gate re-run answered by owner with why rerun resolves the failed gate | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| an in-session Try again by worker resolves the failed gate | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| an in-session Try again by manager resolves the failed gate | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| a Try again with why rerun does not count as the owner continuing | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| apply --by=worker records by worker with why ask:false at an ask:false point | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| apply --by=worker records why headless in a headless run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| apply --by=worker refuses an ask:true point in an attended run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| apply --by=headless is refused and names owner, manager and worker | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| apply --by=rerun is refused | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| route --rerun records Try again by owner with why rerun | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| record writes by worker on every row | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| a choice line names who decided before how | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| the build, debug and design lines end in summaries listing every choice | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 2 |
| a verify loop question is the manager's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| a verify gap is the manager's to fix and the owner's to accept | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| a challenge Accept is the manager's for MEDIUM and the owner's for HIGH | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| a challenge finding with no readable severity is the owner's to accept | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| an item with no recommended option is the owner's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| a Sensitive files item is the owner's for every option | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| a plan review is the owner's and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| an unknown pause question is the owner's and reads unclassified | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| the engine's who-may-answer points match the authority table groups | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| apply --by=manager answers a verify loop question in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| apply --by=manager refuses a plan review and names ask:build.plan | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| apply --by=manager refuses outside an active managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| apply --by=manager refuses when no active marker lists the FID | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| apply --by=manager needs --step and --goal at step 6 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| apply --by=manager records Accept as Accept (assumed) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| a manager Try again at a used-up verify loop grants one more fix round | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| managedRunFor matches a marker line naming the FID or its issue number | Unit | `.bkit/core/engine/commands/lib.test.ts` | 4 |
| a manager answer in a managed run reaches the build summary | Integration | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | 4 |
| answers nulls a manager answer outside an active managed run and flags it | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 5 |
| answers nulls a manager answer when the active marker does not list the FID | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 5 |
| answers prints a manager answer inside a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 5 |
| counts shows who may answer each option in a bound managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| counts shows a plan review as owner only | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| counts shows the manager command and both owner command forms with the absolute decision file path | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| check shows the same who-may-answer lines on resume | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| counts show is unchanged outside a managed run | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| rendered mirrors, `cli.md`, shared instructions and word ceilings match the edited sources | Static | `pnpm bkit:gate:static` (`bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `bkit:text:ceiling check`) | 7 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Change | Kind | Who notices |
| --- | --- | --- |
| `bkit decisions apply --by=headless` becomes `--by=worker`; `--by=headless` exits 2 with `--by must be owner, manager or worker` | Breaking CLI flag | Any script or prompt that calls the old flag. bkit's only caller is `.bkit/core/workflows/bkit-build.md` Decision Pause step 3, updated in Task 2. |
| `bkit decisions apply --by=rerun` is removed | Breaking CLI flag | No workflow calls it; `bkit decisions route --rerun` stays the re-run writer. |
| `decision-answer.by` values: `owner`, `manager`, `worker`; `headless` and `rerun` are no longer written | Status row contract | Engine readers (Task 1), `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`. |
| `decision-answer.why` gains `rerun` and `managed-run` beside `headless`, `ask:false` and `settled` | Status row contract | Same readers and docs. |
| `bkit decisions record` rows carry `by: worker` | Status row contract | `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`. |
| `--by=worker` refuses a point whose resolved `ask` is `true` in an attended run | Behaviour | A workflow that ignored `PAUSE_ASK`; the shipped build already calls it only when `PAUSE_ASK` is false. |
| New `--by=manager` with `--answer` (repeatable), `--step`, `--goal`, `--reason`; new exit code `7` (`EXIT_OWNER_ONLY`) on `decisions apply` | New CLI contract | The manager; `.bkit/core/.bkit/cli.md`. |
| `bkit decisions answers` items gain a `flag` field, and a manager answer outside a bound managed run prints `answer: null` | Output contract | `bkit-build-plan-gaps-remediate` and `bkit-debug-failure-diagnose`, which read `answers`. |
| `bkit decisions counts` / `check` `show` gains a `Who may answer` block in a bound managed run | Output contract | The worker shows `PAUSE_SHOW` word for word and passes it to the manager. |
| `## Decisions Taken Without You` lines read `({by}, {why}, {runtime})` instead of `({why}, {runtime})` | Owner-facing summary text | The owner, in every workflow summary. |
| New names: `whoMayAnswer` (`open-decision.ts`), `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` (`shared/settings.ts`), `managedRunFor` (`commands/lib.ts`), `WorkerAnswer` (replaces `HeadlessAnswer`), `EXIT_OWNER_ONLY` (`decisions.ts`) | Naming | Engine code only. |

**Sensitive-file changes:** None. The plan touches no CI workflow, hook, guard, install permission, secret or release file. The workflow and rule edits stay word-neutral, so `scripts/gate/bkit-text-ceiling.json` does not change. The guard's owner-answer patterns (`.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/engine/install/shell-permissions.ts`) match only `--by[= ]owner`, so `--by=manager` and `--by=worker` need no guard change.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption 1 [check this first]:** A managed run's marker file lists the work it covers, one FID or bare issue number per line. On 2026-12-24 the local `<git-common>/bkit-outbox/manage/1094/active` held lines such as `1300-manager-s-answer` and `1073`. No file in this repository documents that format: the manual manager prompt on #260 writes it. The engine treats a run as bound when a line equals the FID or the FID's leading number, and it cannot tell a stale marker from a live one. → If the marker holds something else, `--by=manager` refuses every manager answer and `decisions answers` ignores every manager row.
- **Assumption 2:** The decision file's `Question:` and `From:` header lines decide which point a pause belongs to, so `--by=manager` takes no `--point` flag. → If a pause type is written without those headers, the engine treats it as unclassified and the owner must answer it.
- **Assumption 3:** A challenge finding's severity comes from the `**Severity:**` meta line of its plan task block, the line `challenge.ts` writes. A task with no readable severity is treated as owner-only to accept. → If challenge items stop naming a `TASK {N}`, every challenge `Accept` goes to the owner.
- **Assumption 4:** A worker answer at a point whose `ask` is `true` in an attended run is always wrong, because `.agents/rules.md` § Orchestrator Rules **Decide or ask** says such a point is asked (Decision order step 3). → If some flow legitimately needs it, that flow stops with exit 2 instead of recording a row.
- **Assumption 5:** Exit code `7` is unused by `bkit decisions apply` (it uses 2, 3, 4, 6 and 8 today). → If it is taken, Task 4 picks the next free code from `OWN_EXIT_MIN` to `OWN_EXIT_MAX` in `.bkit/core/engine/commands/lib.ts`.
- **Assumption 6:** #1335 lands in its own change. Both changes edit `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `decisions.ts`; the conflicts are textual. → If #1335 removes `workflow:ship.confirm-assumed` first, Task 7's table edit rebases onto that.

- **Q1 — The acceptance scenario has no source text:** The issue is a bug report, so it has no Narrative or Success Criteria fields, and this plan may not write them itself. The owner either adopts the wording below, which restates the issue's "What should happen" bullets, or writes his own. → The owner answers.
  - A) Adopt this Narrative: "In a managed run, the manager answers a worker's decision pause with one command, and the run records that the manager decided and by which step, or refuses when only the owner may answer." And these Success Criteria: (1) `bkit decisions apply --by=manager` records the manager's chosen option as a `decision-answer` row with `by: manager`, the deciding `step`, and `goal` when step 6 decided. (2) `--by=manager` refuses an owner-only point or option, including `build.plan` and any unclassified point, writes nothing and names the point. (3) Every `decision-answer` row's `by` is `owner`, `manager` or `worker`, and no `ask: true` point gets `why: ask:false`. (4) Owner-only readers (ship's confirmation lines, `UNSETTLED`, `CHECK_HARM`) still ignore manager rows, while a manager `Try again` continues a loop. (5) `bkit decisions answers` honours a `by: manager` row only inside an active managed run bound to the FID. — Matches the issue text; the owner can still edit it.
  - B) The owner writes his own Narrative and Success Criteria. — Takes owner time; the test matrix may need rework.
  - Recommended: A) Adopt the proposed wording — Decision order step 3: each sentence restates a "What should happen" bullet of the issue.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q2 — Rows written before the rename [check this first]:** 39 tracked `status.jsonl` files hold 209 rows with `"by":"headless"` and 10 with `"by":"rerun"`. Three engine readers match those values by exact text: the automatic-`Stop` check, the gate re-run check and the in-session `Try again` check. A build paused before the upgrade and resumed after it would misroute: an automatic `Stop` would stop again instead of asking, and a gate fixed by a re-run would be reported as a failure. `.agents/rules.md` § Repo Authoring **bkit migrations** makes any migration the owner's call. → The owner answers.
  - A) Read old rows as the new values: when the engine parses a status log, a `decision-answer` row with `by: headless` reads as `by: worker`, and one with `by: rerun` reads as `by: owner` with `why: rerun`. Files on disk are not rewritten (0 files in this repository). It also reaches runs paused in other worktrees. — One small mapping in `parseStatusLines`, registered in `docs/migrations.md` with release range "up to 6.3.x".
  - B) Rewrite old rows on disk during `bkit upgrade`. — Rewrites 39 tracked files in this repository and every consumer's run history, and misses run logs in other worktrees, which are the rows that matter.
  - C) No migration. — A run paused across the upgrade can misroute as described above.
  - Recommended: A) Read old rows as the new values — Decision order step 2: decision `build-plan-execute-renamed-to-build-plan-tasks-with-read-aliases-and-an-overrides-migration` already reads a renamed status value on read without rewriting files; step 5: it has the fewest moving parts and covers paused runs in every worktree.
  - Default if unanswered: the plan stops at Gate 1 until you answer. Under C, Task 1 drops the mapping and its two "before the upgrade" tests, and keeps its reader changes.
- **Q3 — Who a re-run answer names inside a managed run:** When a paused build is resumed, bkit records the loop answer `Try again` on the owner's behalf. In a managed run the manager, not the owner, restarts the worker, so recording `by: owner` there credits the owner with the manager's act. The owner's naming decision says a re-run becomes `by: owner` with `why: rerun`, and departing from it is the owner's call. → The owner answers.
  - A) Always record `by: owner` with `why: rerun`, as decided on 2026-12-21. — Matches the decision; a managed-run restart reads as the owner's.
  - B) Record `by: manager` with `why: rerun` when an active managed run lists the FID, else `by: owner`. — Matches who acted; Task 2 adds one branch in `answerRerun` and one test.
  - Recommended: B) Name the manager in a managed run — Decision order step 1: `.agents/rules.md` § Manager Rules **Owner's answers** forbids recording an answer as the owner's unless the owner gave it; this departs from an owner decision, so it is the owner's call.
  - Default if unanswered: the plan assumes A.
- **Q4 — Printing who may answer each question:** The owner's 2026-12-24 comment asks this plan to work out printing, at each managed-run pause, who may answer each option and the exact command for each. The issue description does not include it yet. → The owner answers.
  - A) Include it: Task 6 adds a `Who may answer` block to the pause's `show` lines in a bound managed run, built from the same rules the refusal uses. — One more task; the manager gets it right the first time.
  - B) Leave it for a later issue. — The manager keeps routing by memory, as it did when it answered `build.plan` on #1288.
  - Recommended: A) Include it — Decision order step 6, goal `Runs finish unattended`: a manager that picks the right command first needs no refusal and retry.
  - Default if unanswered: the plan as written (A).
- **Q5 — Which owner command form the printed lines show:** The owner's own answer must use a host-specific form: `npx bkit decisions apply --by=owner …` on Codex, and the quoted absolute bkit path on other hosts. The command runs in the manager's chat, and bkit does not know the manager's host. → The owner answers.
  - A) Print both forms, each labelled with its host. — One extra line per pause; no new contract.
  - B) Have the manager prompt write its host into the run folder, and print one form. — A new file contract with the manual prompt on #260.
  - Recommended: A) Print both forms — Decision order step 5: fewest moving parts once built.
  - Default if unanswered: the plan assumes A.
- **Q6 — Two additions beyond the issue's smallest fix:** The issue's smallest fix covers the apply command and its readers. This plan also makes `bkit decisions record` rows say `by: worker`, and makes each `## Decisions Taken Without You` line name who decided. The second comes from the deferral this change closes (`1153-manager-answer-command-and-attribution-readers` lists the summary listing). → The owner answers.
  - A) Keep both. — Every choice row and summary line names who decided.
  - B) Drop both. — `record` rows stay without `by`, and the summary keeps `({why}, {runtime})`.
  - Recommended: A) Keep both — Decision order step 2: decision `1300-by-names-who-decided` says `by` names who decided on every row.
  - Default if unanswered: the plan as written.
- **Q7 — Where the engine keeps the who-may-answer rules:** The authority table lives in `.bkit/core/.bkit/workflows.md`. The engine needs the same rules to refuse answers and print lines. The per-option rules (for example, `Accept` on a `HIGH` finding) are prose there, so code holds them either way. → The owner answers.
  - A) Keep the point lists in `.bkit/core/engine/shared/settings.ts` beside `ASK_POINTS`, and extend `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` so it fails when they disagree with the table. — Two copies kept equal by a failing check.
  - B) Parse the packaged table from `.bkit/core/.bkit/workflows.md` at run time. — One copy; the engine depends on a doc's table layout at run time.
  - Recommended: A) Engine lists plus a parity test — Decision order step 2: the deferral `1153-runtime-typescript-ask-policy-registry` and the `ASK_POINTS` parity check already chose a TypeScript registry checked against the table. Goal `One home per fact` favours B, so this stays your call.
  - Default if unanswered: the plan assumes A.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach — the issue's `Smallest fix` (source: issue body § Smallest fix, plus the owner's naming decision).** Add `--by=manager` with `--answer`, `--step` and `--goal`; refuse Group 4 and unknown points; rename `headless` to `worker` and fold `rerun` into `owner` with `why: rerun`; update every exact-value reader and doc; fix `why: ask:false` on `ask: true` points. It leaves out the `answers` binding check (in the issue's "What should happen"), the printed who-may-answer lines (2026-12-24 comment), the read-side handling of old rows, `by` on `record` rows and the summary line. It gives up correct routing for runs paused across the upgrade, and a manager that learns the rules from the printed lines. **The plan takes it**, plus the `answers` check (in the issue text) and the items in Q2, Q4 and Q6, each left open for the owner.
2. **Trust a `--point` flag for `--by=manager`, as `--by=worker` does.** Rejected, Decision order step 1: an honest wrong flag would let the manager answer a plan review. The decision file's own header decides (decision `1300-manager-answers-checked-per-option`).
3. **Classify per point, not per chosen option.** Rejected, Decision order step 3: `.agents/rules.md` § Manager Rules **Owner-only questions** reserves accepting a verify gap or a `HIGH`, `CRITICAL` or unfixable finding to the owner, inside points the table gives the manager.
4. **Keep `--by=rerun` as a CLI mode that writes `by: owner`.** Rejected, Decision order step 2: decision `489-no-code-without-a-production-caller`; `decisions route --rerun` is the only caller (decision `1300-rerun-answers-only-through-route`).
5. **Write `--by=worker` rows at an `ask: true` point with a new `why`.** Rejected, Decision order step 3: **Decide or ask** says such a point is asked (decision `1300-worker-answers-follow-the-ask-setting`).
6. **Bind manager answers through prompt text only.** Rejected, Decision order step 3: `.bkit/workflows.md` § Managed-run ask-point authority limits Group 2 to a bound child FID, and the deferral this closes asks for the engine to check it (decision `1300-manager-answers-honoured-only-in-bound-runs`).
7. **On-disk rewrite of old rows, or no migration.** Open as Q2; recommendation A (read-side), Decision order steps 2 and 5.
8. **Parse the authority table at run time.** Open as Q7; recommendation A (engine lists plus a parity test), Decision order step 2, against goal `One home per fact`.
9. **Future phase:** a `decisions record --by=manager` for a manager answering `ask:design.grill` turns, and the harvest's split of manager-answered stops from owner waits. Both are listed under `Suggested Scope Expansion` for the owner.

## Out of Scope

None. The issue has no `Out of Scope` section, and the plan excludes no issue item.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| The rest of the covered deferral: `via` / `words` checks on `decision-answer` rows, the harvest and `status.ts` split of manager-answered stops from owner waits and `human-confirm` friction, and the `docs/observability.md` note | `docs/deferrals.jsonl` `1153-manager-answer-command-and-attribution-readers` | Manager attribution in status rows; Tasks 2 and 4 | Needs a human decision: the issue's 2026-12-21 comment asks to close the row with this change, but this plan builds only its command and summary parts. Either fold the rest in, or re-defer it under a new key before ship closes the row. |
| Refuse a lone `--fix-task` passed with `--by` | `docs/deferrals.jsonl` `1214-build-recording-fix-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1125-79facc62` | `decisions apply` flag parsing (Tasks 2 and 4); removing `--by=rerun` removes half of it | Fold in by human decision: one check in the code Task 2 already rewrites. |
| `decisions record --from-grill` stamps `why: ask:false` after an owner-stopped grill | `docs/deferrals.jsonl` `902-show-every-choice-challenge-low-bkit-core-workflows-bkit-design-md-342` | Honest `why` values on `record` rows (Task 2) | Keep deferred: it needs a design-workflow change, not an engine one. |
| A text-ceiling raise attributed only by a headless assumed answer | `docs/deferrals.jsonl` `1151-rules-say-workflow-challenge-low-scripts-gate-bkit-text-ceiling-json-3` | Who-decided attribution | Keep deferred: an owner-only file needs an owner gate, not a row value. |
| A manager answer for `ask:design.grill` through `decisions record --by=manager` | `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority row `ask:design.grill` | `decisions record` (Task 2) | Needs a design decision: `owner-answer` rows with `by: manager` already cover grill turns. |
| Drop the manager prompt's own routing text once the pause prints who may answer | #260 — Create and refine the bkit-manage prompt; issue comment 2026-12-24 | Task 6 output | Keep as a #260 prompt revision after this lands; the prompt is not in this repository. |
| A repeat used-up pause drops `Decide` from its loop question | `docs/deferrals.jsonl` `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-698-6180b6f1` | `pauseDisplay` and loop questions (Task 6) | Keep deferred: separate loop-question wording defect. |
| The orchestrator's own Q1 on challenge, changed-tests and unproven pauses | `docs/deferrals.jsonl` `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290` | Decision Pause recording | Keep deferred. |
| The owner-answer guard misses a bkit path held in a shell variable | `docs/failures.jsonl` `guard-decisions-apply-owner-variable-bypass` | `decisions apply --by=owner` | Keep deferred: guard work, and guard files are sensitive. |
| Plan review honours its ask setting in managed runs and at ship | #1335 — Plan review ignores its ask setting in managed runs and at ship | `.bkit/core/.bkit/workflows.md` authority section, `decisions.ts`, ship confirmation | Keep separate; sequence the two changes (Integration Shape). |

## Security & Privacy

- [ ] **New API Route** — not applicable: bkit exposes no HTTP route.
- [ ] **New DB Table/Column** — not applicable: status rows are JSONL fields in a tracked file (`docs/data-schema.md` § Checkout records).
- [x] **Role-Gated Mutation** — the engine, not the prompt, checks who may answer: `--by=manager` refuses an owner-only option with exit 7 and refuses outside a bound managed run (Tasks 3 and 4); `decisions answers` hides an unbound manager answer (Task 5). `--by=owner` keeps the host Allow-prompt guard from #1234, unchanged.
- [x] **User Input** — validated in the handler: `--answer` matches `Q{n}={letter}` against the file's options; `--step` is 1-6 with `--goal` only at 6 (`stepFlags`); `--reason` and `--goal` are single lines (`lineFlag`); the decision file path stays inside its checkout (`appendRow`). Marker lines are read as plain text and compared for equality only (`docs/security.md` § Input validation).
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
- [x] **User Context:** every file the plan names was opened in this worktree. The missing facts are Assumption 1 (marker format) and Q1 (acceptance text), both in `Open Questions & Assumptions`.
- [x] **Project Context:** read `docs/decisions.jsonl` rows `1193-directed-status-rows`, `1153-managed-run-ask-point-authority`, `891-resume-reruns-a-red-gate-pause`, `902-apply-headless-point-flag`, `957-reruns-follow-answers`, `1180-headless-recommended-stop`, `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`, `489-no-code-without-a-production-caller` and `build-plan-execute-renamed-to-build-plan-tasks-with-read-aliases-and-an-overrides-migration`; `docs/knowledge.jsonl` row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`.
- [x] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed through `.agents/docs.md`; the tiers and test placement follow `docs/testing.md` (see `Documentation Consultation`).
- [x] **Prerequisite Plans:** None. #1335's plan touches the same files; see Assumption 6 and `Integration Shape` under the runbook.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered: no credential is added.
- [x] **Schema State:** the status-row contract is checked against `docs/data-schema.md` § Checkout records and `.bkit/core/.bkit/jsonl.md`; bkit has no database.
- [x] **Architecture & UI:** engine edits stay in `.bkit/core/engine/commands/`, `ledgers/` and `shared/` per `docs/architecture.md` § File placement; no UI.
- [x] **Observability:** no new log prefix; refusals print through the command's usage and exit codes; the summary line change is recorded in `docs/observability.md` § Bookkeeping effects and receipts (Task 7).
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
| testing | `docs/testing.md` | yes — tiers and test-first | `docs/testing.md` § Stack, § Tiers this project has, § Which tier does a behaviour need?, § Test first, § Key test files | covered | Task 7 updates the `decisions.test.ts`, `owner-wait-rows.test.ts` and `summary.test.ts` rows. |
| data schema | `docs/data-schema.md` | yes — status `decision-answer` fields | `docs/data-schema.md` § Checkout records; `.bkit/core/.bkit/jsonl.md` § decision-answer notes | covered | Task 7 updates the `by` / `why` values. |
| migrations | `docs/migrations.md` | yes — read-side handling of old rows (Q2) | `docs/migrations.md` § Migrations (row `Agent and step renamed to bkit-build-plan-tasks`) | covered | Task 1 adds a row. |
| observability | `docs/observability.md` | yes — summary line | `docs/observability.md` § Bookkeeping effects and receipts, § Log Format | partial | No new prefix; Task 7 notes the summary line. |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| noise | `docs/noise.md` | no — no signal downgrade | none | none | None. |
| setup | `docs/setup.md` | no — no local setup change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` rows `Owner decisions`, `Persistent project knowledge` | partial | Product-level rows only; no row to change. |
| areas | `docs/areas.md` | yes — responsibility | `docs/areas.md` § Area breakdown (`Planning, delegation and human decisions`) | covered | None. |
| workflow catalog | `.bkit/workflows.md` | yes — ask points and authority table | `.bkit/core/.bkit/workflows.md` § Ask points, § Managed-run ask-point authority, status row table | covered | Task 7 updates it; Task 3 checks parity. |
| CLI catalog | `.bkit/cli.md` | yes — `decisions apply` flags | `.bkit/core/.bkit/cli.md` `decisions` table; `pnpm cli:sync` | covered | Regenerated in Tasks 2, 4 and 7. |
| ledger format | `.bkit/jsonl.md` | yes — `decision-answer.by` | `.bkit/core/.bkit/jsonl.md` § Write Idiom and status notes | covered | Task 7 updates the `by` note. |
| authoring | `.bkit/authoring.md` | yes — rules and workflow edits | `.agents/rules.md` § Repo Authoring; knowledge row on word-neutral edits | covered | Tasks 2 and 7 keep edits word-neutral. |
| shared instructions | `.bkit/instructions.md` | yes — rule and shared sentence | `.bkit/instructions.md` `Decide or ask` entries and the build checklist sentence | covered | Tasks 2 and 7 run `pnpm instructions:sync`. |
| decisions | `docs/decisions.jsonl` | yes | rows listed under Pre-Flight **Project Context** | covered | Five `1300-*` rows written (Ledger rows line). |
| knowledge | `docs/knowledge.jsonl` | yes | row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` | covered | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. The change is to the `decision-answer` row of each run's `status.jsonl` (`docs/data-schema.md` § Checkout records). No file on disk is rewritten.

### Data Schema Usage

- **Input (Read):** `decision-answer.by`, `.why`, `.q`, `.answer`, `.file`; `decision-counts.loop`; `workflow-started.limits`; decision file headers `Question`, `From`, `Plan`; plan task `**Severity:**` meta lines; `<git-common>/bkit-outbox/manage/*/active` lines.
- **Output (Write):** `decision-answer` rows from `decisions apply --by=manager|worker|owner`, `decisions route --rerun` and `decisions record`.

### Data Schema Changes

- **MODIFY:** `decision-answer.by` (string): values `owner | manager | worker`; `headless` and `rerun` are no longer written and read as `worker` and `owner` + `why: rerun` (Q2).
- **MODIFY:** `decision-answer.why` (string): values `headless | ask:false | settled | rerun | managed-run`.
- **MODIFY:** `decisions record` rows (`DecisionRecordRow`): add `by: worker`.
- **ADD:** on `--by=manager` rows: `by: manager`, `why: managed-run`, `point` (`build.verify`, `build.holistic`, `build.tests` or `build.challenge`), `question`, `chose`, `reason`, `step`, `goal?`, `runtime`, `assumed` (true only for `Accept`).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Manager answer command | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'by must be\|by === "' decisions.ts`; `find_symbol decisionsCommand`; `docs/capabilities.md` `Owner decisions` | `decisions apply` — has `--answer` parsing, `answerRow`, `stepFlags`, `lineFlag`; missing a `manager` branch | EXTEND | Add the `manager` branch beside `owner`, reusing the answer parser and row writer. |
| Worker answers with an honest `why` | `.bkit/core/engine/commands/workflow/decisions.ts` (`applyRecommendations`) | `git grep -n '"headless"'` across engine; `git grep -n frozenAskSetting\|askSetting counters.ts` | `applyRecommendations` and the `--by=headless` branch; `frozenAskSetting` / `askSetting` in `counters.ts` resolve `ask` | EXTEND | Rename the branch to `worker`, write `by: worker`, take `why` from the resolved setting. |
| Who-may-answer rules per option | `.bkit/core/engine/commands/workflow/open-decision.ts` | `git grep -n 'PLAN_REVIEW\|isPlanReviewHeader'`; `DecisionItem` read; `SEVERITY` in `summary.ts`; `parsePlanBlocks` in `plan-blocks.ts` | `decisionFileHeader`, `decisionItems`, `isPlanReviewHeader` parse what the rules need; no authority logic exists | EXTEND | Add `whoMayAnswer` beside the header and item readers; reuse `parsePlanBlocks` and the exported `SEVERITY` pattern. |
| Who-may-answer point lists | `.bkit/core/engine/shared/settings.ts` | `git grep -n 'export const ASK_POINTS'`; deferral `1153-runtime-typescript-ask-policy-registry` | `ASK_POINTS`, `SETTLE_POINTS` | EXTEND | Add `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` beside `ASK_POINTS` (Q7). |
| Table parity check | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | `git grep -l 'Managed-run ask-point authority' .bkit/core/engine` | The authority audit; builds `ASK_POINT_EXPECTED_GROUP` in the test | EXTEND | Assert the engine lists against the table's `Group` column. |
| Managed run bound to a FID | `.bkit/core/engine/commands/lib.ts` | `git grep -n 'isManagedRun\|bkit-outbox/manage'`; `.bkit/core/hooks/guardrails-context.js` `guardManaged` | `isManagedRun` walks `manage/*/active` but ignores the FID; the hook copy is shipped hook code | EXTEND | Add `managedRunFor(cwd, fid)` sharing the directory walk; `isManagedRun` keeps its one caller (`workflows.ts`). |
| Old row values read as new | `.bkit/core/engine/ledgers/status.ts` (`parseStatusLines`) | `git grep -n RENAMED_STEPS`; `git grep -n 'parseStatusLines('` (12 callers) | `RENAMED_STEPS` in `commands/workflow/status.ts` (`parseStatusRows`) — not on the path `open-decision.ts` reads | EXTEND | Map in `parseStatusLines`, the parser every status reader shares (Q2). |
| Exact-value readers | `open-decision.ts`, `summary.ts`, `counters.ts` | `git grep -n -E 'by (===\|!==) "(headless\|rerun\|owner\|manager)"'` | `isAutomaticStop`, `gateRerunPause`, `continuedByOwner` | EXTEND | Switch to the new values and skip `why: rerun` where only the owner's own answer counts. |
| Re-run writer | `.bkit/core/engine/commands/workflow/decisions.ts` (`answerRerun`) | `git grep -n 'answerRerun\|by=rerun'` | `answerRerun`, called by `route --rerun` and `apply --by=rerun` | EXTEND | Write `by: owner`, `why: rerun`; drop the `apply` caller. |
| `record` rows say who | `.bkit/core/engine/commands/workflow/decisions.ts` (`record`) | read `record.run` | `base` row builder | EXTEND | Add `by: worker` to `base`. |
| Summary names who decided | `.bkit/core/engine/commands/workflow/summary.ts` (`choiceLine`) | `git grep -n choiceLine` | `choiceLine` prints `({why}, {runtime})` | EXTEND | Print `({by}, {why}, {runtime})` when `by` is set. |
| `answers` ignores unbound manager rows | `.bkit/core/engine/commands/workflow/decisions.ts` (`answers`) | read `answers.run` | `answers` emits items from `pauseOf` | EXTEND | Null the answer and add `flag` when `managedRunFor` is false. |
| Who-may-answer lines at a pause | `.bkit/core/engine/commands/workflow/decisions.ts` (`pauseDisplay`) | `git grep -n pauseDisplay`; `git grep -n resolveBkitBinary` | `pauseDisplay` builds `show` for `counts` and `check`; `resolveBkitBinary` in `repo.ts` gives the bkit path | EXTEND | Append the block when bound; reuse `resolveBkitBinary`. |
| Owner-only exit code | `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'EXIT_[A-Z_]* = [0-9]'` | `EXIT_HARD_BLOCKERS = 4`, `EXIT_BAD_DECISION = 6`; `EXIT_ROW_REFUSED = 8` in `ledgers.ts` | EXTEND | Add `EXIT_OWNER_ONLY = 7` beside them. |
| Built-CLI integration test | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | `git grep -l '"decisions"' -- '*.integration.test.ts'` | `choices taken without the owner reach the summary (headless, built CLI)` | EXTEND | Add the manager case to the same describe; update the worker line. |

## Architecture & Component Changes

**Ledger rows:** `1300-by-names-who-decided`, `1300-manager-answers-checked-per-option`, `1300-worker-answers-follow-the-ask-setting`, `1300-rerun-answers-only-through-route`, `1300-manager-answers-honoured-only-in-bound-runs`

### Database Migrations

None. bkit has no database. The read-side mapping for old status rows (Q2) is registered in `docs/migrations.md`.

### Engine — status rows and readers

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** exists; `parseStatusLines` at line 979, `DecisionAnswerRow` at 933, `DecisionRecordRow` after it.
- `parseStatusLines`: a `decision-answer` row with `by: "headless"` is returned as `by: "worker"`; with `by: "rerun"` as `by: "owner"` plus `why: "rerun"`. Rows on disk are untouched (Q2).
- `DecisionRecordRow` gains `by`; doc comments list the `by` and `why` values.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** exists; `isAutomaticStop` at line 285, `decisionFileHeader`, `decisionItems`, `isPlanReviewHeader`.
- `isAutomaticStop` matches `by === "worker"`.
- New export `whoMayAnswer(read, rel, item, option)` → `{ by: "manager" | "owner", point }`: loop question and `Fix now` / `Stop` / `Try again` / `Decide` on `VERIFY_GAPS` / `TESTS_LOOP` / `CHALLENGE` pauses → manager; `Accept` on a verify or holistic gap → owner; `Accept` on a challenge item → manager only for a `MEDIUM` / `LOW` task whose plan block reads `**Fixable:** true`; a hard blocker or a `Sensitive files` item → owner for every option; `OWNER_ONLY_QUESTIONS` → owner; anything else → owner, point `unclassified`. Owner-only options name their table row: `workflow:build.hard-blocker-accept` (gap or finding accepts, hard blockers), `workflow:build.sensitive-file`, or the `OWNER_ONLY_QUESTIONS` point.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** exists; `gateRerunPause` at line 252, `choiceLine` at 505, `SEVERITY` at 150.
- `gateRerunPause`: the re-run match reads `by === "owner" && why === "rerun"`; the in-session `Try again` accepts `owner`, `worker` or `manager`.
- `choiceLine`: `({by}, {why}, {runtime})` when `by` is set.
- Export `SEVERITY` for `whoMayAnswer`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** exists; `continuedByOwner` at line 522.
- The loop branch (line 563) and the `UNSETTLED` branch (line 611) skip rows with `why === "rerun"`.

### Engine — decisions command

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** exists; `apply` at line 1298, `answers` at 1636, `record` at 1115, `answerRerun` at 413, `applyRecommendations` at 451, `pauseDisplay` at 284.
- `apply --by`: `owner | manager | worker`; `--by=worker` is the former headless branch with `by: "worker"` and `why` from the resolved `ask` (`headlessRun` → `headless`; setting off → `ask:false`; setting on and attended → exit 2 naming the point and `asks the owner`).
- `apply --by=manager`: needs `managedRunFor(cwd, fid)`; `--answer` (repeatable), `--step` (1-6), `--goal` at 6, `--reason` (one line); every answer passes `whoMayAnswer` before any row is written, else exit `EXIT_OWNER_ONLY = 7` naming each refused question and point; `Accept` is written `Accept (assumed)` with `assumed: true`; rows carry `point`, `question`, `chose`, `reason`, `why: "managed-run"`, `runtime`.
- `apply --by=rerun` branch deleted; `answerRerun` writes `by: "owner"`, `why: "rerun"`.
- `record`: every row carries `by: "worker"`.
- `answers`: a `by: "manager"` item outside a bound run prints `answer: null` and `flag: "manager answer outside an active managed run for {FID}"`.
- `pauseDisplay`: in a bound run, appends `Who may answer:`, one line per question, the manager command and both owner forms (Q5), each with the absolute decision file path from `resolveBkitBinary`.
- `HeadlessAnswer` renamed `WorkerAnswer`; summaries, flag help and output descriptions name `worker` and `manager`.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** exists; `isManagedRun` at line 1225, `outboxRoot` at 1219.
- New export `managedRunFor(cwd, fid)`: true when a line of some `<outboxRoot>/manage/*/active` file equals `fid` or its leading number. An unreadable marker counts as not bound (fails closed for the manager).

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** exists; `ASK_POINTS` at line 88.
- New exports `MANAGER_ANSWER_POINTS` (`VERIFY_GAPS` from `verify` → `build.verify`, from `holistic` → `build.holistic`, `TESTS_LOOP` → `build.tests`, `CHALLENGE` → `build.challenge`) and `OWNER_ONLY_QUESTIONS` (`PLAN_REVIEW` → `ask:build.plan`, `CHECK_HARM` → `workflow:build.check-harm`, `UNSETTLED` → `workflow:build.unsettled`, `UNPROVEN` and `CHANGED_TESTS` → `workflow:build.test-exception`).

### Workflows, catalogs and rules

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** exists; lines 265 and 400 name `--by=headless`.
- `--by=headless` → `--by=worker` (word-neutral).

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.agents/rules.md`

- **Existence Check:** all exist.
- New `by` and `why` values; `--by=worker` and `--by=manager` in § Ask points and § Managed-run ask-point authority; the refusal exit and the `Who may answer` block; **Decide or ask** names `--by=worker` and `--by=manager` (word-neutral); `cli.md` regenerated by `pnpm cli:sync`; host mirrors by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The `--by=headless` branch of `apply` in `.bkit/core/engine/commands/workflow/decisions.ts` | `apply --by=worker` | DELETE | Owner naming decision; no compatibility alias (`.agents/rules.md` § Repo Authoring **bkit migrations**: no fallback to an old name). Removed by Task 2's `apply` update. |
| The `--by=rerun` branch of `apply` in `.bkit/core/engine/commands/workflow/decisions.ts` | `decisions route --rerun` (unchanged caller of `answerRerun`) | DELETE | No production caller (decision `489-no-code-without-a-production-caller`). Removed by Task 2's `apply` update. |
| `HeadlessAnswer` in `.bkit/core/engine/commands/workflow/decisions.ts` | `WorkerAnswer` | DELETE | Renamed with the value (Task 2). |
| `describe("bkit decisions apply --by=rerun")` cases in `decisions.test.ts` | `route --rerun` cases | UPDATE: `.bkit/core/engine/commands/workflow/decisions.test.ts` | Cases that call `apply --by=rerun` move to `route --rerun` or go; the `apply --by=headless` describes switch to `--by=worker`. |
| `bkit-build.md passes its ask point to decisions apply --by=headless` and the `--by=headless` line patterns in `owner-wait-rows.test.ts` | the same checks on `--by=worker` | UPDATE: `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | The workflow line changes. |
| `decisions apply --by=headless` index check in `counter-prose-audit.test.ts` | the same check on `--by=worker` | UPDATE: `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | The workflow line changes. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None planned. |
| `docs/decisions.jsonl` | Five `1300-*` rows written with this plan (Ledger rows line). |
| `docs/architecture.md` | None: no new component or boundary. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | § Checkout records: `decision-answer` `by` values (`owner`, `manager`, `worker`) and `why` values (`rerun`, `managed-run` added); the `point: "build.plan"` row reads "owner or worker answers". |
| `docs/design.md` | None: no UI. |
| `docs/testing.md` | § Key test files: the `decisions.test.ts`, `summary.test.ts`, `open-decision.test.ts` and `owner-wait-rows.test.ts` rows name the new values, `--by=manager` and the who-may-answer cases. |
| `docs/observability.md` | § Bookkeeping effects and receipts: `## Decisions Taken Without You` lines name who decided. |
| `docs/migrations.md` | § Migrations: row for reading old `decision-answer.by` values (Task 1, Q2). |
| `.bkit/core/.bkit/workflows.md` (mirror `.bkit/workflows.md`) | Status row table `decision-answer`; § Ask points `--by=worker`, `by: worker`; § Managed-run ask-point authority: the manager records with `bkit decisions apply --by=manager`, exit 7 refusal, the `Who may answer` block. |
| `.bkit/core/.bkit/jsonl.md` (mirror `.bkit/jsonl.md`) | Replace the `headless` / `rerun` note with the `by` and `why` value lists. |
| `.bkit/core/.bkit/cli.md` (mirror `.bkit/cli.md`) | Regenerated by `pnpm cli:sync`. |
| `.bkit/core/.agents/rules.md` (mirror `.agents/rules.md`) and `.bkit/instructions.md` | **Decide or ask** names `--by=worker` and `--by=manager`; synced by `pnpm instructions:sync`. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None: no database. | Status rows are append-only text. |
| **Code** | `git revert {COMMIT}` of the change, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`. | The old engine does not read `by: worker` or `by: owner` + `why: rerun`, so a run paused between the upgrade and the revert can misroute as Q2 describes, in reverse. Finish or restart such runs after the revert. |
| **Risk window** | Runs paused while the engine version changes. | Q2 A covers old rows read by the new engine; nothing covers new rows read by an old engine. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Build order: the readers first, so rows written under either value set read the same; then the writers; then the who-may-answer rules; then the manager command and its outputs; then the docs. Every engine task ends with `pnpm build` so `dist/` lands with it (`.agents/rules.md` § Repo Authoring **Engine builds**).

**Integration Shape (advice):** one PR for all tasks is fine, with one commit per task group. #1335 edits the same authority section and `decisions.ts`; whichever lands second rebases onto the other.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Rows name who decided, and the rules for who may answer

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Read old `by` values as the new ones, and switch the exact-value readers to `worker` and `owner` with `why: rerun`
  - **UPDATE:** `parseStatusLines` in `.bkit/core/engine/ledgers/status.ts`: a `decision-answer` row with `by: "headless"` returns `by: "worker"`; one with `by: "rerun"` returns `by: "owner"` and `why: "rerun"`; other rows and the file on disk unchanged
  - **UPDATE:** `isAutomaticStop` in `.bkit/core/engine/commands/workflow/open-decision.ts`: matches `by === "worker"`
  - **UPDATE:** `gateRerunPause` in `.bkit/core/engine/commands/workflow/summary.ts`: the re-run match reads `by === "owner"` with `why === "rerun"`; the in-session `Try again` accepts `owner`, `worker` or `manager`
  - **UPDATE:** `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts`: the loop branch and the `UNSETTLED` branch skip a row with `why === "rerun"`
  - **UPDATE:** `docs/migrations.md`: § Migrations row for reading old `decision-answer.by` values (read side only, nothing rewritten, release range up to 6.3.x, the three test files below)
  - **READ:** `RENAMED_STEPS` in `.bkit/core/engine/commands/workflow/status.ts`: the read-alias precedent
  - **READ:** `docs/testing.md`: § Test first, § Key test files
  - **READ:** `docs/data-schema.md`: § Checkout records
  - **DONE WHEN:** the seven tests below pass; existing tests that seed `by: "headless"` or `by: "rerun"` rows still pass; `docs/migrations.md` holds the new row; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an automatic Stop by worker stays automatic in a live session` fails on the worker's `Stop` row settling the loop question instead of leaving it open
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an answer written by headless before the upgrade folds as by worker` fails on the folded item's `by` reading "headless"
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a re-run answer written by rerun before the upgrade folds as by owner` fails on the folded item's `by` reading "rerun"
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate re-run answered by owner with why rerun resolves the failed gate` fails on the gate staying a FAIL because only `by: rerun` matches
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an in-session Try again by worker resolves the failed gate` fails on the gate staying a FAIL because only `owner` and `headless` match
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an in-session Try again by manager resolves the failed gate` fails on the gate staying a FAIL because `manager` is not accepted
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `a Try again with why rerun does not count as the owner continuing` fails on `continuedByOwner` returning true for a re-run row

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Write `by: worker` with an honest `why`, retire `--by=headless` and `--by=rerun`, and name who decided in the summary
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--by` takes `owner` or `worker`; the worker branch keeps the headless branch's `--point` and exit codes, takes `why` from `headlessRun` (→ `headless`) or the point's resolved `ask` (`frozenAskSetting`, else `askSetting`; false → `ask:false`), and exits 2 naming the point and `asks the owner` when `ask` is true in an attended run, writing nothing; any other value exits 2 with `--by must be owner, manager or worker`
  - **UPDATE:** `applyRecommendations` in `.bkit/core/engine/commands/workflow/decisions.ts`: rows carry `by: "worker"`; returns `WorkerAnswer` rows
  - **DELETE:** `HeadlessAnswer` in `.bkit/core/engine/commands/workflow/decisions.ts`: replaced by `WorkerAnswer`
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: removes the `--by=rerun` branch; `decisions route --rerun` stays the only re-run writer
  - **UPDATE:** `answerRerun` in `.bkit/core/engine/commands/workflow/decisions.ts`: writes `by: "owner"` and `why: "rerun"`
  - **UPDATE:** `record` in `.bkit/core/engine/commands/workflow/decisions.ts`: every row carries `by: "worker"`
  - **UPDATE:** `DecisionRecordRow` in `.bkit/core/engine/ledgers/status.ts`: adds `by`; comments list the `by` and `why` values
  - **UPDATE:** `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts`: prints `({by}, {why}, {runtime})` when the row has `by`
  - **READ:** `frozenAskSetting` in `.bkit/core/engine/commands/workflow/counters.ts`: the run's frozen `ask`
  - **READ:** `askSetting` in `.bkit/core/engine/commands/workflow/counters.ts`: the `package.json` `ask`
  - **READ:** `headlessRun` in `.bkit/core/engine/commands/workflow/runtime.ts`: headless detection
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md` before editing the workflow sentences
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Decision Pause step 3 and the step checklist read `--by=worker` (word-neutral)
  - **UPDATE:** `.bkit/instructions.md`: the shared checklist sentence, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated render snapshot
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the `apply --by=headless` cases call `--by=worker`; the `apply --by=rerun` cases move to `route --rerun` or are removed
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: the `--by=headless` line patterns and the `passes its ask point` test read `--by=worker`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: the `decisions apply --by=headless` index reads `--by=worker`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the nine tests below pass; `git grep -n -E 'by=headless|by=rerun|by: "headless"|by: "rerun"' -- .bkit/core/workflows ':(glob).bkit/core/engine/**/*.ts' ':!*.test.ts'` prints nothing; `pnpm instructions:sync`, `pnpm cli:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `pnpm build` leave `bkit check` and `pnpm bkit:text:ceiling check` passing with `scripts/gate/bkit-text-ceiling.json` unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker records by worker with why ask:false at an ask:false point` fails on "--by must be headless, owner or rerun"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker records why headless in a headless run` fails on `worker` being refused as an unknown `--by` value
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses an ask:true point in an attended run` fails on the refusal not naming the point and "asks the owner"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=headless is refused and names owner, manager and worker` fails on headless rows being written with exit 0
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=rerun is refused` fails on a `Try again` row being appended with exit 0
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun records Try again by owner with why rerun` fails on the raw status line holding `"by":"rerun"`, read straight from the file so Task 1's mapping cannot hide it
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record writes by worker on every row` fails on the rows carrying no `by`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a choice line names who decided before how` fails on the line reading `(ask:false, LOCAL)` without the writer
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the build, debug and design lines end in summaries listing every choice` fails on "no line starting" the `decisions apply --by=worker` workflow line, the existing test updated to that line and to `(worker, headless, GITHUB_ACTION)`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Decide in the engine who may answer each option of a build pause
  - **UPDATE:** `.bkit/core/engine/shared/settings.ts`: new exports `MANAGER_ANSWER_POINTS` (`VERIFY_GAPS` from `verify` → `build.verify`, from `holistic` → `build.holistic`, `TESTS_LOOP` → `build.tests`, `CHALLENGE` → `build.challenge`) and `OWNER_ONLY_QUESTIONS` (`PLAN_REVIEW` → `ask:build.plan`, `CHECK_HARM` → `workflow:build.check-harm`, `UNSETTLED` → `workflow:build.unsettled`, `UNPROVEN` and `CHANGED_TESTS` → `workflow:build.test-exception`), beside `ASK_POINTS`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: new export `whoMayAnswer(read, rel, item, option)` returning `{ by: "manager" | "owner", point }` per the rules in `Architecture & Component Changes`; a challenge `Accept` reads the task's `**Severity:**` and `**Fixable:**` from the `Plan:` file through `parsePlanBlocks`, and an unreadable task is owner only
  - **UPDATE:** `SEVERITY` in `.bkit/core/engine/commands/workflow/summary.ts`: exported for `whoMayAnswer`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: asserts every `MANAGER_ANSWER_POINTS` point is a Group `2` row and every `OWNER_ONLY_QUESTIONS` point a Group `4` row of the canonical table
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: task blocks and their meta lines
  - **READ:** `DecisionItem` in `.bkit/core/engine/commands/workflow/open-decision.ts`: `recommended`, `title`, `options`
  - **READ:** `.bkit/core/.bkit/workflows.md`: § Managed-run ask-point authority
  - **READ:** `.bkit/core/.agents/rules.md`: § Manager Rules **Owner-only questions**
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the nine tests below pass; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a verify loop question is the manager's for every option` fails on `whoMayAnswer` not existing, so the test file does not load
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a verify gap is the manager's to fix and the owner's to accept` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a challenge Accept is the manager's for MEDIUM and the owner's for HIGH` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a challenge finding with no readable severity is the owner's to accept` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an item with no recommended option is the owner's for every option` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a Sensitive files item is the owner's for every option` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a plan review is the owner's and names ask:build.plan` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an unknown pause question is the owner's and reads unclassified` fails on `whoMayAnswer` not existing
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `the engine's who-may-answer points match the authority table groups` fails on `MANAGER_ANSWER_POINTS` not being exported from `shared/settings.ts`

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The manager's answer command, its readers and the docs

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Add `bkit decisions apply --by=manager`, bound to an active managed run that lists the FID
  - **UPDATE:** `apply` in `.bkit/core/engine/commands/workflow/decisions.ts`: `--by` also takes `manager`; it needs `managedRunFor(cwd, fid)` (else exit 2, `no active managed run lists {FID}`), `--answer=Q{n}={letter}` (repeatable), `--step` (1-6, `stepFlags`), `--goal` at step 6 and `--reason` (one line, `lineFlag`); it checks every answer with `whoMayAnswer` before writing any row and exits `EXIT_OWNER_ONLY` naming each refused question, option and point; rows carry `by: "manager"`, `why: "managed-run"`, `point`, `question`, `chose`, `reason`, `step`, `goal`, `runtime`, and an `Accept` is written `Accept (assumed)` with `assumed: true`; `--fix-task` works with it as with `--by=owner`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: new `EXIT_OWNER_ONLY = 7` beside `EXIT_HARD_BLOCKERS`, listed in `apply`'s `exitCodes`; flag help names `--by=manager`
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: new export `managedRunFor(cwd, fid)` beside `isManagedRun`: true when a line of some `<outboxRoot>/manage/*/active` equals the FID or its leading number; an unreadable marker is not a match
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 3's `whoMayAnswer` rules
  - **READ:** `stepFlags` in `.bkit/core/engine/commands/workflow/decisions.ts`: step and goal checks
  - **READ:** `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts`: already accepts a manager `Try again`
  - **READ:** `docs/security.md`: § Input validation
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** the ten tests below pass; `pnpm cli:sync` and `pnpm build` leave `bkit check` passing; `decisions apply --help` lists `manager`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager answers a verify loop question in a bound managed run` fails on "--by must be owner, manager or worker" refusing `manager`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a plan review and names ask:build.plan` fails on exit 2 with no "ask:build.plan" in the message
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager takes Fix now and refuses Accept on a HIGH challenge finding` fails on no manager row for `Fix now`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses outside an active managed run` fails on the message lacking "no active managed run lists"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses when no active marker lists the FID` fails on the message lacking "no active managed run lists"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager needs --step and --goal at step 6` fails on the refusal naming the `--by` value instead of `--step`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records Accept as Accept (assumed)` fails on no row being written
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a manager Try again at a used-up verify loop grants one more fix round` fails on `decisions route` printing `granted: false` after the manager's answer is refused
    - `.bkit/core/engine/commands/lib.test.ts` `managedRunFor matches a marker line naming the FID or its issue number` fails on `managedRunFor` not being exported
    - `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `a manager answer in a managed run reaches the build summary` fails on the built CLI refusing `--by=manager`, so the summary has no "(manager, managed-run" line

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Make `bkit decisions answers` ignore a manager answer outside a bound managed run
  - **UPDATE:** `answers` in `.bkit/core/engine/commands/workflow/decisions.ts`: an item whose `by` is `manager` prints `answer: null` and `flag: "manager answer outside an active managed run for {FID}"` unless `managedRunFor(cwd, fid)` holds; other items unchanged; the `output` description names `flag`
  - **READ:** `.bkit/core/engine/commands/lib.ts`: Task 4's `managedRunFor` binding check
  - **DEPENDS ON:** 4
  - **DONE WHEN:** the two tests below pass, and `answers prints a manager answer inside a bound managed run` in `.bkit/core/engine/commands/workflow/decisions.test.ts` passes; `pnpm cli:sync` and `pnpm build` leave `bkit check` passing.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `answers nulls a manager answer outside an active managed run and flags it` fails on the manager's answer being printed with no `flag`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `answers nulls a manager answer when the active marker does not list the FID` fails on the manager's answer being printed with no `flag`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Show who may answer each option, with the commands, at a bound managed-run pause
  - **UPDATE:** `pauseDisplay` in `.bkit/core/engine/commands/workflow/decisions.ts`: when `managedRunFor` holds, append `Who may answer:`, one line per unanswered question (`Q{n}: manager may answer {letters and options}. Only the owner may answer {letters and options}.`, or `Q{n}: owner only ({point}).`), then the manager command, the Codex owner form (`npx bkit decisions apply --by=owner …`) and the other-hosts owner form (`"<BKIT>" decisions apply --by=owner …`), each with the absolute decision file path and the bkit path from `resolveBkitBinary`
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the absolute bkit path
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 3's `whoMayAnswer` per-option answer
  - **READ:** `.bkit/core/.bkit/providers.md`: § Guardrails, the `Owner answers` row, for the two standard owner forms
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** the four tests below pass, and `counts show is unchanged outside a managed run` in `.bkit/core/engine/commands/workflow/decisions.test.ts` passes; `pnpm build` leaves `dist/` matching the source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows who may answer each option in a bound managed run` fails on `show` holding no "Who may answer" block
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows a plan review as owner only` fails on `show` holding no "owner only (ask:build.plan)" line
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path` fails on `show` holding no `--by=manager` command line
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `check shows the same who-may-answer lines on resume` fails on the `check` output's `show` holding no "Who may answer" block

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Bring the catalogs, rules and project docs in line with the new values and the manager command
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: status row table `decision-answer` (`by` and `why` values); § Ask points `--by=worker` and `by: worker` (lines naming `--by=headless` and `by headless`); § Managed-run ask-point authority: the manager records with `bkit decisions apply --by=manager`, an owner-only answer exits 7, and a bound pause shows the `Who may answer` block
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: replace the `headless` / `rerun` note with the `by` values (`owner`, `manager`, `worker`) and the `why` values
  - **UPDATE:** `.bkit/core/.agents/rules.md`: **Decide or ask** names `bkit decisions apply --by=worker` and records the manager's answer with `bkit decisions apply --by=manager`, word-neutral
  - **UPDATE:** `.bkit/instructions.md`: synced by `pnpm instructions:sync` after the dry run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`
  - **UPDATE:** `docs/data-schema.md`: § Checkout records `decision-answer` rows (`by`, `why` values; `build.plan` row "owner or worker answers")
  - **UPDATE:** `docs/testing.md`: § Key test files rows for `decisions.test.ts`, `summary.test.ts`, `open-decision.test.ts` and `owner-wait-rows.test.ts`
  - **UPDATE:** `docs/observability.md`: § Bookkeeping effects and receipts: `## Decisions Taken Without You` lines name who decided
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerated by `pnpm cli:sync`
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file rules.md` before editing the rule
  - **READ:** `docs/testing.md`: § Authoring rule test coverage for the tests a rule edit runs
  - **DEPENDS ON:** 1, 2, 4, 5, 6
  - **DONE WHEN:** `git grep -n -E 'by=headless|by: headless|by=rerun|by: rerun' -- .bkit/core/.bkit .bkit/core/.agents docs/data-schema.md docs/testing.md` prints nothing; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors; `pnpm bkit:gate:static` passes (`bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `ask-point-authority.test.ts`, `pnpm bkit:text:ceiling check` with `scripts/gate/bkit-text-ceiling.json` unchanged).
  - **TEST FIRST:** n/a — docs and generated mirrors only; the Static tier checks them.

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
- [ ] **Unit (`.bkit/core/engine/commands/workflow/decisions.test.ts`, `open-decision.test.ts`, `summary.test.ts`, `counters.test.ts`, `.bkit/core/engine/commands/lib.test.ts`, `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`):** every `Derived Test Matrix` Unit row passes; each test builds its own temporary checkout and its own `<git-common>/bkit-outbox/manage/{id}/active` marker, never the real one.
- [ ] **Integration (`.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`):** the worker and manager summary cases pass against `dist/cli.js` under `BKIT_RUNTIME`.
- [ ] **Apply local migrations:** not applicable: no database.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer from `pnpm build` → `node dist/cli.js install` (`.agents/rules.md` § Repo Authoring **Verify before complete**), write a `VERIFY_GAPS` decision file with a loop question and a fixable gap, run `bkit decisions counts`, and create `<git-common>/bkit-outbox/manage/test/active` listing the FID. Expect `show` to end with the `Who may answer` block.
- [ ] **Step 2:** Run `bkit decisions apply --by=manager --file=<abs path> --answer=Q1=A --step=5 --reason="test"`. Expect exit 0 and a `status.jsonl` row with `"by":"manager"` and `"why":"managed-run"`.
- [ ] **Step 3:** Run the same command with `--answer=Q2=A` (`Accept` on the gap). Expect exit 7 naming `workflow:build.hard-blocker-accept` and no new row.
- [ ] **Step 4:** Delete the marker and run `bkit decisions answers --file=<abs path>`. Expect Q1 with `answer: null` and a `flag`.
- [ ] **Step 5:** Run `bkit decisions apply --by=headless …`. Expect exit 2 with `--by must be owner, manager or worker`.
