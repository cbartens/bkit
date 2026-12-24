Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 4 deferral(s) from this run remain open

## Decisions Taken Without You

- plan.questions Q4 — Printing who may answer each question: settled as A) Include it: Task 9 adds a Who may answer block to the pause's show lines in a bound managed run, built from the same rules the refusal uses. — The issue's newest comment records this as the owner's idea of 24 December 2026 and says it is for this issue's plan to work out, so the issue thread itself puts it in scope; it also lists the tests Task 9 plans.; evidence https://github.com/cbartens/bkit/issues/1300#issuecomment-8021848794 (settled, LOCAL). Decided by step 3. Answer after close to override. (`docs/plans/202612/logs/1300-manager-s-answer/plan-settled-1.md`)
- `1300-by-names-who-decided`. Decided by step 2.
- `1300-manager-answers-checked-per-option`. Decided by step 3.
- `1300-worker-answers-follow-the-ask-setting`. Decided by step 3.
- `1300-rerun-answers-only-through-route`. Decided by step 2.
- `1300-manager-answers-honoured-only-in-bound-runs`. Decided by step 3.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1300-manager-s-answer/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1300-manager-s-answer/related-deferrals.md`, `docs/plans/202612/logs/1300-manager-s-answer/related-failures.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-related-issues.md` |
| plan-review | CONCERNS | 14 | 1 | `docs/plans/202612/logs/1300-manager-s-answer/plan-review-1.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-review-2.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1300-manager-s-answer/plan-v2-reviewed.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1300-manager-s-answer/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1300-manager-s-answer/plan-v1-draft.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1300-manager-s-answer/related-deferrals.md`, `docs/plans/202612/logs/1300-manager-s-answer/related-failures.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1300-manager-s-answer/plan-review-1.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-review-2.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1300-manager-s-answer/plan-v2-reviewed.md`, `docs/plans/202612/logs/1300-manager-s-answer/plan-update-check.md` |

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
| A stale marker that still lists the FID | Treated as bound: the engine cannot tell a stale marker from a live one (Assumption 1). This departs from the authority boundary sentence on stale markers, so Q8 asks the owner. |
| Pause shown outside a bound managed run | `show` is unchanged. |
| A standalone resume after the marker is gone, where `decisions answers` flags the manager's `Fix now` | The build asks the owner about that item and records only his reply with `--by=owner`; it never records the manager's choice as the owner's. |
| `--reason`, `--step` or `--goal` with `--by=owner` or `--by=worker` | Exit 2 naming the flag; nothing written. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption 1 [check this first]:** A managed run's marker file lists the work it covers, one FID or bare issue number per line. On 2026-12-24 the local `<git-common>/bkit-outbox/manage/1094/active` held lines such as `1300-manager-s-answer` and `1073`. No file in this repository documents that format: the manual manager prompt on #260 writes it. The engine treats a run as bound when a line equals the FID or the FID's leading number, and it cannot tell a stale marker from a live one; whether a stale marker may bind a run is Q8. → If the marker holds something else, `--by=manager` refuses every manager answer and `decisions answers` ignores every manager row.
- **Assumption 2:** The decision file's `Question:` and `From:` header lines decide which point a pause belongs to, so `--by=manager` takes no `--point` flag. → If a pause type is written without those headers, the engine treats it as unclassified and the owner must answer it.
- **Assumption 3:** A challenge finding's severity comes from the `**Severity:**` meta line of its plan task block, the line `challenge.ts` writes. A task with no readable severity is treated as owner-only to accept. → If challenge items stop naming a `TASK {N}`, every challenge `Accept` goes to the owner.
- **Assumption 4:** A worker answer at a point whose `ask` is `true` in an attended run is always wrong, because `.agents/rules.md` § Orchestrator Rules **Decide or ask** says such a point is asked (Decision order step 3). → If some flow legitimately needs it, that flow stops with exit 2 instead of recording a row.
- **Assumption 5:** Exit code `7` is unused by `bkit decisions apply` (it uses 2, 3, 4, 6 and 8 today). → If it is taken, Task 7 picks the next free code from `OWN_EXIT_MIN` to `OWN_EXIT_MAX` in `.bkit/core/engine/commands/lib.ts`.
- **Assumption 6:** #1335 lands in its own change. Both changes edit `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `decisions.ts`; the conflicts are textual. → If #1335 removes `workflow:ship.confirm-assumed` first, Task 10's table edit rebases onto that.
- **Assumption 7 — Printing who may answer each question (settled Q4):** A) Include it: Task 9 adds a `Who may answer` block to the pause's `show` lines in a bound managed run, built from the same rules the refusal uses. Step: 3. Reason: the issue's newest comment records this as the owner's idea of 24 December 2026 and says it is for this issue's plan to work out, so the issue thread itself puts it in scope; it also lists the tests Task 9 plans. Evidence: https://github.com/cbartens/bkit/issues/1300#issuecomment-8021848794. An owner answer overrides it. → If the owner overrides it, Task 9, its two `decisions.test.ts` tests and their `Derived Test Matrix` rows leave the plan, and the manager keeps routing by memory.

- **Q1 — The acceptance scenario has no source text:** The issue is a bug report, so it has no Narrative or Success Criteria fields, and this plan may not write them itself. The owner either adopts the wording below, which restates the issue's "What should happen" bullets, or writes his own. → The owner answers.
  - A) Adopt this Narrative: "In a managed run, the manager answers a worker's decision pause with one command, and the run records that the manager decided and by which step, or refuses when only the owner may answer." And these Success Criteria: (1) `bkit decisions apply --by=manager` records the manager's chosen option as a `decision-answer` row with `by: manager`, the deciding `step`, and `goal` when step 6 decided. (2) `--by=manager` refuses an owner-only point or option, including `build.plan` and any unclassified point, writes nothing and names the point. (3) Every `decision-answer` row's `by` is `owner`, `manager` or `worker`, and no `ask: true` point gets `why: ask:false`. (4) Owner-only readers (ship's confirmation lines, `UNSETTLED`, `CHECK_HARM`) still ignore manager rows, while a manager `Try again` continues a loop. (5) `bkit decisions answers` honours a `by: manager` row only inside an active managed run bound to the FID. — Matches the issue text; the owner can still edit it.
  - B) The owner writes his own Narrative and Success Criteria. — Takes owner time; the test matrix may need rework.
  - Recommended: A) Adopt the proposed wording — Decision order step 3: each sentence restates a "What should happen" bullet of the issue.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q2 — Rows written before the rename [check this first]:** Should bkit read answers recorded before this change under their new names? A build paused before the upgrade and resumed after it holds rows with the old values, and three engine checks look for exact values: the automatic-`Stop` check, the gate re-run check and the in-session `Try again` check. Without handling, the resumed build misroutes: an automatic `Stop` would stop again instead of asking, and a gate fixed by a re-run would be reported as a failure. In this repository, 39 tracked `status.jsonl` files hold 209 rows with `"by":"headless"` and 10 with `"by":"rerun"`. `.agents/rules.md` § Repo Authoring **bkit migrations** makes any migration the owner's call and says a migration sits in the install / upgrade path. → The owner answers.
  - A) Read old rows as the new values: when the engine parses a status log, a `decision-answer` row with `by: headless` reads as `by: worker`, and one with `by: rerun` reads as `by: owner` with `why: rerun`. Files on disk are not rewritten (0 files in this repository). It also reaches runs paused in other worktrees. This mapping runs at read time, outside the install / upgrade path, so choosing A also approves that departure from the **bkit migrations** rule. — One small mapping in `parseStatusLines`, registered in `docs/migrations.md` with release range "up to 6.3.x".
  - B) Rewrite old rows on disk during `bkit upgrade`. — Rewrites 39 tracked files in this repository and every consumer's run history, and misses run logs in other worktrees, which are the rows that matter.
  - C) No migration. — A run paused across the upgrade can misroute as described above.
  - Recommended: A) Read old rows as the new values — Decision order step 1: the **bkit migrations** rule makes any migration the owner's call and places it in the install / upgrade path; A departs from that location clause, so your answer approves the departure explicitly. Among the options you may approve, step 2 favours A (decision `build-plan-execute-renamed-to-build-plan-tasks-with-read-aliases-and-an-overrides-migration` already reads a renamed status value on read without rewriting files), and so does step 5 (fewest moving parts; it covers paused runs in every worktree).
  - Default if unanswered: the plan stops at Gate 1 until you answer. Under C, Task 1 drops the mapping, its two "before the upgrade" tests and its `parseStatusLines` test, and keeps its reader changes.
- **Q3 — Who a re-run answer names inside a managed run:** When a paused build is resumed, bkit records the loop answer `Try again` on the owner's behalf. In a managed run the manager, not the owner, restarts the worker, so recording `by: owner` there credits the owner with the manager's act. The owner's naming decision says a re-run becomes `by: owner` with `why: rerun`, and departing from it is the owner's call. → The owner answers.
  - A) Always record `by: owner` with `why: rerun`, as decided on 2026-12-21. — Matches the decision; a managed-run restart reads as the owner's.
  - B) Record `by: manager` with `why: rerun` when an active managed run lists the FID, else `by: owner`. — Matches who acted; Task 3 adds one branch in `answerRerun` and the test `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun in a bound managed run records Try again by manager with why rerun`, with its `Derived Test Matrix` row and Task 3 `TEST FIRST` line, which fails on the raw status line holding `"by":"owner"`. Task 2's summary reader matches `why: rerun` whatever `by` says, so a manager re-run clears the failed gate under either option.
  - Recommended: B) Name the manager in a managed run — Decision order step 1: `.agents/rules.md` § Manager Rules **Owner's answers** forbids recording an answer as the owner's unless the owner gave it; this departs from an owner decision, so it is the owner's call.
  - Default if unanswered: the plan assumes A.
- **Q5 — Which owner command form the printed lines show:** The owner's own answer must use a host-specific form: `npx bkit decisions apply --by=owner …` on Codex, and the quoted absolute bkit path on other hosts. The command runs in the manager's chat, and bkit does not know the manager's host. → The owner answers.
  - A) Print both forms, each labelled with its host. — One extra line per pause; no new contract.
  - B) Have the manager prompt write its host into the run folder, and print one form. — A new file contract with the manual prompt on #260.
  - Recommended: A) Print both forms — Decision order step 5: fewest moving parts once built.
  - Default if unanswered: the plan assumes A.
- **Q6 — Two additions beyond the issue's smallest fix:** Should every recorded choice, and every line of the summary that lists choices taken without you, name who decided? The issue's smallest fix covers only the apply command and its readers. This plan also makes rows written by `bkit decisions record` say `by: worker`, and makes each `## Decisions Taken Without You` line name who decided. The second comes from the deferral this change covers in part (`1153-manager-answer-command-and-attribution-readers` lists the summary listing). → The owner answers.
  - A) Keep both. — Every choice row and summary line names who decided.
  - B) Drop both. — `record` rows stay without `by`, and the summary keeps `({why}, {runtime})`.
  - Recommended: A) Keep both — Decision order step 2: decision `1300-by-names-who-decided` says `by` names who decided on every row.
  - Default if unanswered: the plan assumes A.
- **Q7 — Where the engine keeps the who-may-answer rules:** Should the engine keep its own copy of the who-may-answer rules, checked against the owner-facing authority table, or read that table at run time? The engine needs the same rules to refuse answers and print lines. The authority table lives in `.bkit/core/.bkit/workflows.md`. The per-option rules (for example, `Accept` on a `HIGH` finding) are prose there, so code holds them either way. → The owner answers.
  - A) Keep the point lists in `.bkit/core/engine/shared/settings.ts` beside `ASK_POINTS`, and extend `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` so it fails when they disagree with the table. — Two copies kept equal by a failing check.
  - B) Parse the packaged table from `.bkit/core/.bkit/workflows.md` at run time. — One copy; the engine depends on a doc's table layout at run time.
  - Recommended: A) Engine lists plus a parity test — Decision order step 2: the deferral `1153-runtime-typescript-ask-policy-registry` and the `ASK_POINTS` parity check already chose a TypeScript registry checked against the table. Goal `One home per fact` favours B, so this stays your call.
  - Default if unanswered: the plan assumes A.
- **Q8 — A leftover managed-run marker [check this first]:** Should a manager's answer still count after the managed run that listed the build has ended but left its marker file behind? The engine cannot tell a leftover marker from a live one, so as planned a leftover marker that lists the FID still binds the build: `--by=manager` keeps working, and a standalone build or debug run on the same FID acts on an old manager answer. The authority rules you approved say stale markers never activate manager answers (`.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority, decision `1153-managed-run-ask-point-authority`), and this plan's decision `1300-manager-answers-honoured-only-in-bound-runs` cites that sentence. → The owner answers.
  - A) Accept that the engine cannot tell a leftover marker from a live one, and reword the boundary sentence so that removing a finished run's marker is the manager's job. — No new contract; Task 10 rewords the sentence in `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority; a leftover marker still binds the build until the manager removes it.
  - B) Give the marker a liveness signal the engine checks before it binds a run. — Enforces the sentence as written; needs a new marker contract with the manual manager prompt on #260, which `Out of Scope` places with #260 and #1073, so this plan would wait for it.
  - Recommended: A) Reword the boundary and make marker removal the manager's job — Decision order step 1: both options depart from or extend an owner decision, so the choice is yours; among them, step 5 favours A, which has the fewest moving parts once built.
  - Default if unanswered: the plan stops at Gate 1 until you answer.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1300
```

Or, to address the reasons first: `/bkit-plan #1300`
