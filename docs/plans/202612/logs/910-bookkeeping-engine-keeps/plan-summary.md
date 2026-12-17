Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- `910-run-state-fields-on-workflow-meta-rows`. Decided by step 3.
- `910-gate-boxes-name-their-checking-command`. Decided by step 2.
- `910-transport-fallback-switch-refused-twice`. Decided by step 3.
- `910-failure-path-inputs-derived-from-status`. Decided by step 3.
- `910-mcp-input-file-shapes-in-flag-help`. Decided by step 5.
- `910-retry-and-poll-counts-kept-by-their-commands`. Decided by step 3.
- `910-no-issue-warning-printed-by-engine`. Decided by step 5.
- `910-close-outputs-recorded-on-workflow-done-row`. Decided by step 5.
- `910-plan-route-facts-printed-by-their-commands`. Decided by step 5.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v1-draft.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/related-deferrals.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/related-failures.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` |
| plan-review | CONCERNS | 25 | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-review-1.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-review-2.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v2-reviewed.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v1-draft.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/related-deferrals.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/related-failures.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-review-1.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-review-2.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-v2-reviewed.md`, `docs/plans/202612/logs/910-bookkeeping-engine-keeps/plan-update-check.md` |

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

- **WHEN** ship's merge step uses up its attempts **→ THEN** the run records where `Try again` returns to with `status meta --state`, records the owner pause, and asks the Merge Question.
- **WHEN** the owner answers in a new session **→ THEN** `status resume` prints the open pause and the recorded return step, and the run returns to the same step an uninterrupted run would.
- **IF** the status file was written before the upgrade **→ THEN** every run-state key prints as null and the resume point is unchanged.
- **IF** a step sets an unregistered key or a value outside its allowed set **→ THEN** `status meta` exits 2 and writes nothing.
- **IF** a run that already switched from `gh` to the MCP tools records the switch again **→ THEN** `transport-row` writes no second row and exits 0, and `status route` prints `transportFallback: true`.
- **IF** a second failed plan check happens, or an exact-head gate still runs when its wait budget ends **→ THEN** the command refuses it and the step routes to the Failure Path.
- **IF** the run fails inside a pause, the Failure Path or a header duty **→ THEN** `workflows fail` names the step the run was in and writes the handover only when a recorded `failure-path` limit sent it there.

### Concrete Example

**Setup:** The owner runs `/bkit-ship 910` in a local session with `bkit.workflows.ship.merge` = `{ ask: true, maxAttempts: 2 }`. The PR's CI is red twice at Step 10, so the merge attempts are used up.

**Steps:**

1. Step 10 sub-step 1 gets exit 1 from the merge-attempt count → the orchestrator runs `status meta --state=LIMIT_NEXT=9` and goes to the **Merge Question**.
2. The Merge Question runs `status route` → it prints `runtimeHeadless: false` and `state.LIMIT_NEXT: 9`; the orchestrator records the `owner-pause` row and asks.
3. The session ends before the owner answers. The owner opens a new session and replies `B) Try again` → Steps 1-2 run again, and Step 2's `status resume` prints `pause.reason: merge` and `state.LIMIT_NEXT: 9`.
4. The orchestrator records the `owner-answer` row, grants one more merge allowance (`counters grant`, which also clears the recorded exceeded limit) and clears `LIMIT_NEXT` with `status meta --clear-state=LIMIT_NEXT` → Step 9.

**Outcome:** The resumed run re-validates CI at Step 9, the same step an uninterrupted run reaches, and no step read `LIMIT_NEXT` or the headless flag from memory.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A status file written before the upgrade is resumed | Every registered run-state key prints as null; `status resume` returns the same `number` as before the change. |
| `status meta --state` names an unregistered key | Exit 2 naming the allowed keys for the workflow; no row is written. |
| `status meta --state` gives a value outside the key's allowed set | Exit 2 naming the allowed values; no row is written. |
| `status meta --state` runs with no active `IN_PROGRESS` run | Exit 2; no row is written. |
| A key was set in a run that has since finished | The new run prints the key as null. |
| A key is set twice in one run | The latest `workflow-meta` row wins; `--clear-state` sets it to null. |
| Two `workflow-meta` rows are written in the same second (a set then a clear, or a limit record then a state write) | Both rows fold, and the later row in file order wins. |
| No run is active (the after-close owner-answers round) | `status route` prints the latest finished run's number and `state` block with `runActive: false`; `status meta --state` still exits 2. |
| The open owner pause is answered | The `owner-answer` row closes it; `status resume` prints `pause: null`. |
| Two owner pauses of one reason land in the same second | Both count, so `turn` is 2. |
| A second `transport-row --kind=fallback` in the same run (a resumed run, or debug Steps 3 and 11 both falling back) | Exit 0, no second row; the output names the first switch, and `status route` prints `transportFallback: true`. |
| A fallback row in a new run after a finished one, including a ship run after a finished build run in the same status file | Accepted: the switch is recorded once per run. |
| The same plan check fails a second time in one run | `counters correction --operation-file --limit=1` for that check's scope exits 1; the step routes to the Failure Path. |
| A plan check fails again with the plan file unchanged | `counters correction` reports `replayed: true`; the step routes to the Failure Path, because the fix changed nothing. |
| The after-close owner-answers check fails twice in one round | `counters correction` with the round's own scope exits 1; the round commits nothing. |
| The exact-head gate's selected workflow still runs when `runs gate --wait` ends its budget | Exit 11; the step routes to the Failure Path. |
| The exact-head gate's selected workflow differs from the configured one, on a branch other than `dev` | `runs gate --wait --head` polls the selected workflow on `--branch`. |
| The host cannot block on sleep during the exact-head wait | Exit 81; the step ends the turn and re-runs the block, and the re-run spends only what is left of the first wait's budget. |
| `counters route --exceeded=failure-path` exits 1 and the run then enters the Failure Path | `workflows fail` writes the handover with no `--max-exceeded` flag. |
| `counters route` exits 1 on a routing call whose `--exceeded` is a step (debug `--max=0` routers, the soak switch) | No `limitExceeded` is recorded; a later unrelated failure writes no handover. |
| `counters grant` after an exceeded limit | The recorded exceeded limit is cleared; a later unrelated failure writes no limit handover. |
| A failure inside the Decision Pause, the Failure Path or a header duty | `workflows fail` names the step the run was in, read from the run's resume point, when no `--step-number` is given. |
| `workflows fail --post` with no `--step-number` | The failure comment names the resume-point step, the failed labels are written, and the cause (`ci-failed`, `summary-failed`) is derived from that step's title. |
| `tests plan-check` exits 1 with only `format` or `stray` problems and no existence problem | It prints `reviewable: true`; the step continues to review. |
| `plan-summary.md` lists an open question when plan closes | `workflows close --final-return` adds the one-by-one suggestion itself. |
| A build push retry after `workflows close` | The comment file and final return are read back from the `workflow-done` row through `status route`; close does not run again. |
| `gh` is installed but not authenticated | Already handled: `ghUnavailable` in `.bkit/core/engine/commands/lib.ts` treats `gh` exit 4 and HTTP 403 as unavailable, so `gh`-calling verbs exit 80; no change. |
| An MCP-written comments file has an entry with no body | `workflows input` refuses it and names the missing field. |
| An MCP-written CI evidence file has no jobs list | `runs locate` refuses it and names the missing field. |
| An issue-less run closes or fails | `workflows close` and `workflows fail` print the no-issue warning as line 1; a run with an issue prints none. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Narrative and success criteria:** No design exists, and the issue is an idea-shaped issue, so it has no Narrative and no change-shaped Success Criteria for the plan to copy. The plan may not write them itself, so both read as missing above. Please supply them; you may adopt the issue's Outcome and its six success criteria, but the plan format allows at most five criteria.
  - A) You write a one-to-two-sentence Narrative and at most five criteria, for example the issue's Outcome and its criteria with two of them merged — the plan then has a contract in your own words, within the format.
  - B) Adopt the issue's Outcome and all six criteria word for word — no rewording, but the plan is one criterion over the format's cap.
  - Recommended: A) — the five-criteria cap is a plan contract, and only you may reword your criteria (`Decision order` step 1).
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q2 — Which reads to leave to sibling issues:** Some values this plan moves into the engine are also read by work that five other open issues plan. The question is whether this plan builds every reader now, or leaves some reads for those issues. The issue itself lists ship's coverage-row read as in-scope work, and only you can narrow the issue's scope. The siblings: #982 adds `bkit branches reuse` to read ship's coverage rows, #1003 has the merge gate print the next step, #1005 has close and pull-request steps print their route, #1013 has the engine read test verdicts, and #1000 has one command decide each build fix-loop round.
  - A) Build every reader here, including a small print of ship's coverage rows and `FEATURE_CODE_STATE` from `status route` that #982 can later replace — #910 meets all its criteria alone, and #982 later swaps one small reader.
  - B) Build every reader here except ship's coverage-row read and `FEATURE_CODE_STATE` comparison, which wait for #982 — no reader is built twice, but ship Steps 5 and 6 keep one read by eye until #982 lands, and the issue's scope is narrowed.
  - C) Also leave the merge-gate values to #1003 and the debug loop values to #1013 — the smallest plan, but #910's first criterion then depends on two other issues landing.
  - Recommended: A) — leaving an in-scope item out narrows the issue, which only you can do (`Decision order` step 1); the print reuses the step-sourced key path Task 2 builds, so #982 replaces a few lines, not a second reader.
  - Default if unanswered: the plan assumes A.
- **Q3 — Grill turn counter without #908:** Your 2026-11-17 assumption kept the Design Grill counters with #908, and #908 was closed as not planned on 2026-12-01. The 2026-12-04 fold-in (N7) already brings the Grill's interview answers here, but not the turn counter.
  - A) Pull the turn counter in: `status route` counts the run's Grill owner pauses, and each answer is appended to the Grill's answers file in the run's log folder — the Grill then survives a resume like every other step.
  - B) Leave the turn counter out and file a new issue — the Grill keeps one memory-held count, so criterion 2 is not met for design.
  - Recommended: A) — the counter has one right answer, the work is one test and a few lines, and #908 no longer exists to take it (`Decision order` step 5, goal `Engine over agents`).
  - Default if unanswered: the plan assumes A.
- **Q4 — Keeping the word ceiling exact during the build:** A repository test fails whenever the total word count of the workflow files differs from a recorded number, above or below. Deleting gate boxes lowers the count. The command that lowers the record counts only staged files, and the build's task agents may not stage files, so as the build works today every task that deletes boxes leaves its group red. Raising the record stays yours alone in every option.
  - A) You lower the record yourself: the run pauses after each box-deleting task, you stage the text and run `pnpm bkit:text:ceiling lower` — exact and uses the existing tool, but the run stops for you up to five times.
  - B) The task that lowers the count writes the new, lower total into `scripts/gate/bkit-text-ceiling.json` itself, lowering only, approved here as a sensitive-file change — the run finishes unattended; the hand edit skips the tool's own conflict checks, which a plain lowering on a feature branch does not need.
  - C) First change the build in a separate issue so its orchestrator stages text and runs `lower` at each group gate, and hold this plan until then — the cleanest end state, but a process change that blocks #910.
  - Recommended: B) — it is the only option that lets the run finish unattended, and lowering never loosens the check (`Decision order` step 6, goal `Runs finish unattended`).
  - Default if unanswered: the plan stops at Gate 1 until you answer, because B edits a sensitive file and needs your approval of that exact change.
- **Q5 — Retiring the shared wording of deleted gate boxes:** Each gate box's wording lives once in a shared file and is copied into the workflows. Deleting the boxes leaves some of that shared wording with no user. The standing rule never deletes shared wording, and your 2026-11-19 approval to retire it covered the build of #1014 only (decision `1014-workflow-gate-blocks-retired-with-the-boxes`); #1014 is still open.
  - A) #910 carries out #1014's gate-box scope, including the approved retirement of the `workflow-gate-*` clauses, in Tasks 13-17 — one build edits the boxes and their shared wording together; you confirm that your approval reaches this build and mark that part of #1014 done.
  - B) #910 adds only the `steps gate` checks, and the box deletions and clause retirement stay with #1014's build — #910 then leaves the unread boxes in place, so its criterion "Every gate box is either checked by a command or gone" is met only once #1014 lands.
  - Recommended: A) — the 2026-11-17 owner answer already covers both issues for the boxes (`Decision order` step 2).
  - Default if unanswered: the plan stops at Gate 1 until you answer, because retiring shared wording needs your yes.
- **Assumption [check this first]:** A run-state field set on a `workflow-meta` row stays inside its run: the fold in `readRuns` merges meta rows onto the run whose `IN_PROGRESS` row precedes them, so a key set in run 1 is null in run 2 → if the fold carries meta fields into the next run, a finished run's `LIMIT_NEXT` or `LOOP_POINT` would route a new run to the wrong step. Task 2's test `state from a finished run does not reach a new run` checks it before any workflow edit.
- **Assumption [check this first]:** The `runs gate --wait` loop that `--squash-of` uses can poll an exact-head gate once Task 6 passes `waitFor` the `--branch` and the workflow id and path from `--ci-selection-file`; today `waitFor` polls only the configured `cfg.ciWorkflow` on the PR's base branch (`runs.ts:2555-2563`, `:2007-2016`) → if the selection check needs a call that is unsafe to repeat, Task 6 needs a separate wait helper, and the debug step keeps a bounded turn loop through `runs handoff`.
- **Assumption:** Whether a run has an issue follows from its FID (`trackerTarget`, the same lookup `workflows close --final-return` uses for the issue link) → if an issue-shaped FID ever resolved no issue, the no-issue warning would be missed; Task 11's tests cover both FID shapes.
- **Assumption:** `counters correction --operation-file=<checked plan file> --limit=1` gives each plan check one retry per run: the operation id is the plan's content hash, so each fix attempt is a fresh id, a resumed run keeps the spent retry, and an unchanged plan replays (`replayed: true` routes to the Failure Path) → if two checks shared a scope name they would share one retry; Task 21 names a distinct scope per check (`plan-generate-check`, `plan-update-check`, and `plan-answers-check:{UPDATE_INVOCATION}` per after-close round, which counts in the closed run because `spendCorrection` counts from the workflow's latest `workflow-started` row).
- **Assumption:** `counters route` is called with `--file` and `--exceeded=failure-path` at every limit that can send a run to the Failure Path (`bkit-build.md:864`, `:1029`, `:1216`; `bkit-plan.md:351`; `bkit-ship.md:678-801`; `bkit-debug.md:482`) → a call without them records no `limitExceeded`, and `workflows fail` would miss the handover; Task 12's audit test checks every Failure-Path-bound `counters route` line.
- **Assumption:** `ledgers commit --path=<plan> --mode=commit` prints `nothing-to-commit` when the plan file has no change → Task 20 routes the test-exception commit on that printed result; if it errors instead, Task 20 needs a dirty-path check from the engine.
- **Assumption:** The gate-box deletions shrink the workflow text overall, and the held-value tasks stay close to word-neutral → if a task's new commands outweigh what it removes, `bkit:text:ceiling check` fails above the ceiling and the owner runs `update` himself (the build never raises a ceiling).

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #910
```

Or, to address the reasons first: `/bkit-plan #910`
