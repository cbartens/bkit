<!-- bkit:anchor
baseSha: 2372ab7bbb3ec937978435c97383f88c0c88b90a
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Bookkeeping: the engine keeps what the orchestrator remembers Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

The orchestrator (the session that follows a workflow file) still routes on values it keeps only in its own context: values set in one step and tested in a later one, counts of its own attempts, gate boxes it ticks itself, Failure Path inputs it remembers, and hand-written files whose shape no document gives. A context compaction or a resume in a new session loses them, and no command prints them back. No design doc exists; the issue (an `idea`-shape issue routed straight to `/bkit-plan`) and its comments are the scope, newest text winning:

- **2026-11-17 (owner):** a gate box no command reads is deleted; a box a command can check from recorded evidence becomes an engine check; the deleted boxes are listed at the end, with no per-box approval. Working assumptions: new facts are fields on existing status rows, not new row types, and a status file written before the upgrade still resumes; the Design Grill counters stay with #908.
- **2026-11-27 (owner):** all four bookkeeping pieces stay in scope, including the changes to values passed between steps; reconcile the inventory against what landed first (decision `910-v63-includes-all-four-bookkeeping-pieces`).
- **2026-12-01:** #860 and #908 closed; #910 is unblocked.
- **2026-12-04:** findings K6 (debug loop values), N7 (design `REVIEW_SPIKE`, `SUMMARY_VERDICT`, `LOCK_TOKEN`, interview answers, `owner-answer` rows with no text) and O11 (plan "second exit 1", problem-kind scan, open-question check, verdict) from #964 fold in here.

**Inventory reconciled against `dev` at `2372ab7bb`** (counts from `grep -c` on `.bkit/core/workflows/*.md`):

<!-- prettier-ignore -->
| Issue group | Already engine-backed | Still held in memory (this plan) |
| --- | --- | --- |
| 1. Values | `DEBUG_MODE`, `CI_REPRODUCED`, `CI_FIX_DONE` (`status route --prompt-file`); `RUNTIME_HEADLESS` printed at debug Step 2 and design Step 3; ship records `--opened-pr` via `status meta` | ship `SHIP_OPENED_PR` (read back from memory at Step 2 sub-step 5), `RECONCILE_NEXT`, `RECONCILE_REQUIRED`, `REVALIDATE_REASON`, `LIMIT_NEXT`, Merge Question source, `RUNTIME_HEADLESS` at the Merge Question; debug `LOOP_POINT`, `LOOP_LIMIT`, `LOOP_ATTEMPT`, `LOOP_MAX`, `LOOP_ASK`, `LOOP_ARTIFACT` across the Loop Question's owner turn, `DIAGNOSE_MODE`; build "only if routed here" entries, `CONVERTED`, test exception written this pause, close outputs across a push retry, `SUMMARY_VERDICT` (`bkit-build.md:1328` → `:1367`); plan `REVIEW_PLAN`, `REVIEW_CHECK`, the block to re-run after exit 81, `SUMMARY_VERDICT` passed back as `steps finish --verdict` (`bkit-plan.md:463` → `:467`, `:485`), values held past the hard stop for the after-close owner-answers round (`bkit-plan.md:527-562`); design `REVIEW_SPIKE`, `SUMMARY_VERDICT`, `LOCK_TOKEN`, `PLANS` (the number of suggested plans, set at Step 11 and needed by the Step 12 label write), Grill turn and answers; every workflow's no-issue warning text, including the Failure Path STOP lines |
| 2. Counts | debug CI turn-loop attempts (`runs handoff` derives them, #860) | plan "second exit 1" (3 places, one in the after-close round); plan problem-kind scan "every `kind` is `format\|stray`" (`bkit-plan.md:289`) and the open-question check before close (`bkit-plan.md:491`); debug exact-head gate poll "at most six turns"; "Max 1 transition per run" (all five headers); Grill turn number |
| 3. Gate boxes | `steps gate` blocks: design 4, plan 4, build 5, debug 6, ship 8, auto 2 | 281 boxes: build 89, debug 57, ship 54, design 39, plan 35, auto 7 |
| 4. Failure Path | `--stderr-file` names `{workflow}-stderr.md` and the engine keeps 20 lines | `--max-exceeded` "only when a `counters route` exit 1 sent the run here" (build, debug, ship; clause `workflow-max-exceeded`); `--step-number` / `--step-title` / `--sub-step` from memory in all five Failure Paths (`bkit-design.md:95` and `bkit-plan.md:95` included), with no rule for a failure inside a pause, the Failure Path or a header duty; `--pr` from memory |
| 5. `gh` missing | ship facts files carry their shape (`ship-entry-facts.json`, `ship-gate-facts.json`); `gh` missing, unauthenticated (exit 4) or HTTP 403 already exits 80 (`ghUnavailable` in `.bkit/core/engine/commands/lib.ts`) | `issue-comments.json` shape not given (plan, design, build, ship fallbacks); debug `ci-evidence.json` "normalized" with no shape; `runtimeGithubCli` read from a status row by eye in 4 ship steps and in every header's clause `workflow-gh-fallback` (`.bkit/instructions.md:2932`) |
| 6. Smaller | the resume point, printed in Step 1 by `workflows start` once #1004 lands | ship coverage rows and `FEATURE_CODE_STATE` read by eye (`bkit-ship.md` Steps 5 and 6; Q2); owner answers after close committed by hand (plan `bkit-plan.md:562`, design `bkit-design.md:652`) |

`--header=From={...}` (`bkit-build.md:152` in the issue) no longer exists: the Decision Pause header lists the `From:` values and maps each to `FROM_STEP` inline (`bkit-build.md:200`, `:294`), so it needs no task.

**Related Issues:**

- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (OPEN) — https://github.com/cbartens/bkit/issues/910
- #860 — Move deterministic bookkeeping and safe recovery into the engine (CLOSED) — https://github.com/cbartens/bkit/issues/860
- #905 — Feature: Model-independent orchestrators (CLOSED) — https://github.com/cbartens/bkit/issues/905
- #908 — Design Grill: an agent prepares the interview, the orchestrator relays (CLOSED) — https://github.com/cbartens/bkit/issues/908
- #958 — Feature: Let agents write their records and the engine verify them (CLOSED) — https://github.com/cbartens/bkit/issues/958
- #964 — Tech debt review (OPEN) — https://github.com/cbartens/bkit/issues/964
- #1014 — Engine fills in what agents copy, count, hand-write or tick (OPEN) — https://github.com/cbartens/bkit/issues/1014
- #1206 — Area: Workflow engine, dispatch and resume (OPEN) — https://github.com/cbartens/bkit/issues/1206 — the parent; the closed #753 of the same name rolled into it
- #1077 — Manage: v6.3 milestone (CLOSED) — https://github.com/cbartens/bkit/issues/1077
- #1136 — Run all orchestrators on top tier and default non-grill ask to false (CLOSED) — https://github.com/cbartens/bkit/issues/1136
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (OPEN) — https://github.com/cbartens/bkit/issues/260
- #1080 — How to organise work in the tracker (OPEN) — https://github.com/cbartens/bkit/issues/1080

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

As the owner, I want every value, count and gate tick that a workflow step needs to be stored and printed back by a bkit command, so a run that is compacted or resumed in a new session takes the same route as one that never stopped.

### Success Criteria

1. No step routes on a value or count that exists only in the orchestrator's memory. A command prints each value in the step that tests it, and returns each count or refuses the extra attempt.
2. Every gate box is either checked by a command or gone.
3. `workflows fail` needs no input the orchestrator has to remember.
4. When `gh` is missing, each file the orchestrator writes by hand has its shape written down, or a command takes the MCP output and writes the file.
5. For each workflow, a test resumes a run after every step that sets a stored value, and reaches the same next step.

### Process Sketch

- **WHEN** ship's merge step uses up its attempts **→ THEN** the run records where `Try again` returns to with `status meta --state`, records the owner pause, and asks the Merge Question.
- **WHEN** the owner answers in a new session **→ THEN** Step 1's `workflows start` prints the open pause and the recorded return step in `resume`, and the run returns to the same step an uninterrupted run would.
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
3. The session ends before the owner answers. The owner opens a new session and replies `B) Try again` → Step 1's `workflows start` prints `resumed: true`, `resume.pause.reason: merge` and `resume.state.LIMIT_NEXT: 9`, and Step 2 runs again.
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

### Derived Test Matrix

All rows run offline. Integration rows run the built CLI (`pnpm build` first) on a real temporary consumer filesystem, with no mock of the status file or the lock file; they run the command lines each workflow step carries, extracted from the workflow file, so the rows they write are the rows the engine writes. `gh` is the reusable stub in `tests/fixtures/gh/`, because the live GitHub tier does not apply (`docs/testing.md` § Tiers this project has).

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| status meta --state records a registered key on the workflow-meta row | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| status meta refuses an unregistered state key | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| status meta refuses a value outside the key's allowed values | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| status meta --clear-state sets the key to null | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| status meta refuses a state key with no active run | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| every run-state key declares its workflow, source and allowed values | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| two workflow-meta rows of one workflow in the same second both fold, the later one winning | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 1 |
| status route prints each registered state key of the active run | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status resume prints the same state block as status route | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| state from a finished run does not reach a new run | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route prints runtimeHeadless and runtimeGithubCli from the runtime-resolved row | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route prints a step-sourced key from the latest DONE row of its step | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status resume reads a status file written before the upgrade with every state key null | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route prints the lock token of the lock this workflow and feature hold | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route prints transportFallback true when the active run has a fallback row | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route prints the latest finished run's number and state when no run is active | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route derives routedFrom from the latest finished step or answered pause | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status resume prints the open owner pause with its fields | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| an owner-answer row closes the open pause | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| status route counts this run's owner pauses of one reason as the turn | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| two owner pauses of one reason in the same second count as two turns | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| workflows start prints the state and pause of the open run inside resume | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| transport-row writes no second fallback row in the active run and exits 0 | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` | 4 |
| transport-row accepts a fallback in a new run after a finished one | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` | 4 |
| transport-row accepts a ship fallback after a finished build run in the same status file | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` | 4 |
| counters route --exceeded=failure-path records the exceeded limit on the active run | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 5 |
| a routing exit 1 whose --exceeded is a step records no limitExceeded | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 5 |
| counters grant clears a recorded exceeded limit | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 5 |
| workflows fail writes the handover when the active run recorded an exceeded limit | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows fail after a routing exit 1 writes no handover | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows fail names the step the run was in when no step number is given | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows fail --post with no --step-number posts the comment naming the resume-point step and writes the failed labels | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows fail derives ci-failed from the resume-point step title | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows fail reads the PR number from the run's rows when --pr is not given | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| runs gate --wait with --head polls until the selected workflow finishes | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| runs gate --wait with --head exits 11 when the budget runs out | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| runs gate --wait with --head polls the --branch, not dev | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| runs gate --wait with --head polls the selected workflow, not the configured one | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| runs gate --wait with --head exits 81 when the host cannot block on sleep | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| runs gate --wait with --head re-run after exit 81 spends only the rest of the first wait's budget | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| tests plan-check prints reviewable when every problem is format or stray and existence is empty | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 7 |
| tests plan-check prints reviewable false when an existence problem is listed | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 7 |
| workflows close for plan adds the one-by-one suggestion when the summary lists open questions | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| workflows close for plan adds no suggestion when the summary lists no open question | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| counters correction --operation-file with two plan contents in one run exits 0 then 1, and the same content again replays without spending | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 7 |
| counters correction after the plan run closed counts in that run under a per-round scope | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 7 |
| workflows close records its comment file and final return on the workflow-done row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| status route prints the close outputs of the latest workflow-done row | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 8 |
| steps finish --invocation writes the invocation id onto the step-done row | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 9 |
| steps gate refuses an invocation id that no step-done row in the active run carries | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 9 |
| steps gate refuses a worktree step when the cwd is not the run's worktree | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 9 |
| workflows input refuses a comments entry missing its body and names the field | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 10 |
| runs locate refuses an evidence file missing jobs and names the field | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 10 |
| every file a gh MCP fallback writes is read by a flag whose help states its shape | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| workflows close prints the no-issue warning first for an issue-less run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| workflows close prints no warning for a run with an issue | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| workflows fail prints the no-issue warning for an issue-less run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 11 |
| no workflow passes the no-issue warning to workflows close | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| steps finish reads the verdict and failures from an engine-written artifact header when no --verdict is given | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 12 |
| no Failure Path passes --max-exceeded or a remembered step number | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| no workflow passes a held summary verdict to steps finish | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| bkit-auto gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| bkit-build gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 14 |
| bkit-debug gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| bkit-ship gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 16 |
| bkit-plan gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| bkit-design gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| bkit-ship sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |
| bkit-ship routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |
| bkit-ship Merge Question reads its return step and headless flag from status route | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 18 |
| bkit-ship reads coverage rows and FEATURE_CODE_STATE from status route | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |
| ship resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 18 |
| bkit-debug sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| bkit-debug routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| bkit-debug Loop Question records its point and limit on the owner pause | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| bkit-debug waits for the exact-head gate with runs gate --wait | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 19 |
| debug resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 19 |
| bkit-build sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| bkit-build routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| bkit-build enters no step on a value not being held | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| bkit-build reads the close outputs after a push retry from status route | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| bkit-build commits a test exception with no held flag | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 20 |
| build resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 20 |
| bkit-plan sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| bkit-plan routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| bkit-plan bounds each plan-check retry, after close too, with counters correction --operation-file | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| bkit-plan routes the plan check on the printed reviewable field | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| bkit-plan leaves the open-question suggestion to workflows close | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| bkit-plan after-close round reads its run values from status route | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| bkit-plan commits after-close answers with ledgers commit | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 21 |
| plan resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 21 |
| bkit-design sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| bkit-design routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| bkit-design Grill reads its turn from status route | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| bkit-design Grill appends each turn's answers to design-grill-{RUN}.md before the next turn | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| bkit-design resumed Grill reads earlier answers back from design-grill-{RUN}.md | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| bkit-design commits after-close answers with ledgers commit | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| bkit-design records PLANS at Step 11 and reads it back in Step 12 | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 22 |
| design resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 22 |
| every workflow header routes the gh fallback on transportFallback instead of counting switches | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 23 |
| every workflow header reads runtimeGithubCli from status route | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 23 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like. _(Confirmed by owner on 2026-12-28)_

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit status meta` | Adds `--state=KEY=VALUE` (repeatable) and `--clear-state=KEY`; keys come from a new per-workflow registry `RUN_STATE` in `step-table.ts` and are written as top-level camelCase fields (e.g. `LIMIT_NEXT` → `limitNext`) on the existing `workflow-meta` row | The five workflow files | Additive; no new row type, so an old status file folds unchanged and prints every key as null. |
| `bkit status route` / `bkit status resume` | Print a `state` block (every registered key of the active run, null when unset, plus `transportFallback` and the derived `routedFrom`), a `pause` block (`reason`, `fields`, `turn`) and a `close` block (`commentFile`, `finalReturn` of the latest `workflow-done` row); with no active run, print the latest finished run's number and `state` with `runActive: false` | Every workflow step that routes on a held value; the after-close owner-answers rounds; the build push retry | Additive output keys. `workflows start` (#1004) prints what `status resume` prints as its `resume` object, so it carries `state`, `pause` and `close` too. `lockToken` is read from the lock file and printed, never written to `status.jsonl`. |
| Status fold (`identity` in `.bkit/core/engine/ledgers/status.ts`) | `workflow-meta` and `owner-pause` rows key on their full field set, so two rows written in the same second both fold and file order decides | Every `readRuns` reader (`status route`, `status resume`, `counters`, `workflows fail`, `steps gate`) | Rows that differ only in `at` were already distinct; rows identical in every field still fold as one. |
| `bkit prs transport-row --kind=fallback` | A repeat fallback in a run that already has a `transport-fallback` row writes no row, exits 0 and names the first switch | Clause `workflow-gh-fallback` in all five headers; debug Steps 3 and 11 | Behaviour change that keeps the stated "Max 1 transition per run" without failing a resumed run. |
| `bkit counters route` | On exit 1 with `--file` and `--exceeded=failure-path`, also appends a `workflow-meta` row with `limitExceeded: {name, point}`; a routing exit 1 whose `--exceeded` is a step records nothing; `counters grant` clears it, before its `allowance-granted` row | build, debug, ship, plan loops | Additive field on an existing row type. |
| `bkit counters correction` | New `--operation-file=<path>`: the operation id is the hash of that file's content | plan check retries, the after-close round | Additive flag; `--operation` stays for other callers. |
| `bkit workflows fail` | `--max-exceeded` removed (derived from `limitExceeded`); `--step-number` / `--step-title` / `--sub-step` default to the run's resume point, and `--post` posts without `--step-number`; `--pr` defaults to the run's recorded PR; prints the no-issue warning for an issue-less run | All five Failure Paths; clause `workflow-max-exceeded` | **Breaking flag removal.** Installed workflow text and the engine ship together through `bkit upgrade`, so no consumer workflow keeps passing the flag; no migration (`.agents/rules.md` § bkit migrations: agent-read text only). |
| `bkit workflows close` | `--warning` removed; the engine prints the no-issue warning as line 1 of `--final-return` when the FID has no issue; plan's `--final-return` adds the one-by-one suggestion when `plan-summary.md` lists an open question; the `workflow-done` row records `commentFile` and `finalReturn` | Close steps of all five workflows; clause `workflow-final-warning` | **Breaking flag removal**, shipped with the workflow text in the same change; open failure row `workflows-no-issue-warning-flag-inside-issue-only-block` becomes moot. |
| `bkit tests plan-check` | Prints `reviewable: true` when it exits 1 with only `format` / `stray` problems and no existence problem | plan Steps 3 and 4 | Additive output key. |
| `bkit steps finish` | With no `--verdict` and no `--agent`, reads `Verdict:` and `Failures:` from the `--artifact` header that `workflows summary` writes; new `--invocation=<id>` writes that invocation id onto the `step-done` row (decision `910-steps-finish-records-invocation`) | Summary steps of all five workflows; steps that finish a subagent's work | Additive; a call passing `--verdict` behaves as before, and a call with no `--invocation` writes no id. |
| `bkit runs gate --wait` | Accepted with `--head`: polls the `--ci-selection-file` workflow on `--branch`; with `--file`, a re-run after exit 81 spends only the rest of the first wait's budget | debug exact-head verify step | Additive. |
| `bkit workflows input --comments-file`, `bkit runs locate --evidence-file` | Flag help states the file shape; a refusal names the missing field | gh MCP fallback steps (plan, design, build, ship, debug) | Exit codes unchanged; message text only. |
| `bkit steps gate` | New `--invocation=<id>` (a `step-done` row in the active run carries that invocation id, written by `steps finish --invocation`) and `--worktree` (cwd is the run's recorded worktree) checks | Gate blocks of build, debug, ship, plan, design | Additive flags. |
| `bkit status resume` CLI label | `use` changes from `by-hand` to `workflow` | `.bkit/cli.md` | Label only. |
| Workflow gate checklists | Boxes no command reads are deleted; every remaining box names its checking command; each `workflow-gate-*` clause in `.bkit/instructions.md` that loses its last user is retired (Q5 answer A: the owner's 19 November approval `1014-workflow-gate-blocks-retired-with-the-boxes` covers this build, decision `910-carries-1014-gate-box-scope`) | Owners reading gate blocks | Owner decision 2026-11-17; the deleted-box list is written to `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md` for the wave-end post. |
| New names | Registry `RUN_STATE`; row fields `limitExceeded`, `limitNext`, `reconcileNext`, `reconcileRequired`, `revalidateReason`, `converted`, `diagnoseMode`, `gateWaitStart`, `commentFile`, `finalReturn`, `invocation` and design's `plans` (both on `step-done`); printed keys `routedFrom`, `transportFallback`, `runActive`, `reviewable`; flag `--operation-file`; test file `held-state-resume.integration.test.ts`; test helper `workflow-step-commands.ts` | — | Field names follow the existing camelCase meta fields (`debugMode`, `pushMode`, `openedPr`). |

**Sensitive-file changes:**

- `scripts/gate/bkit-text-ceiling.json`: every task that edits `.bkit/core/workflows/*.md` (Tasks 5 and 10-23) ends with `pnpm bkit:text:ceiling check` exiting 0. It keeps its edit word-neutral where it can; when its edit lowers the total (the gate-box deletions in Tasks 13-17 always do), it writes the `workflows` ceiling down to the total `check` prints, lowering only. The owner approved exactly this change on 17 December 2026 (Q4 answer B, decision `910-build-lowers-text-ceiling-only`): the task writes the lower total into `scripts/gate/bkit-text-ceiling.json` itself and never raises it. Raising stays the owner's: a total above the ceiling is never raised by the build, and the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` himself (`docs/security.md` § Word ceiling update).

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above. _(Confirmed by owner on 2026-12-28)_

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Narrative and success criteria:** No design exists, and the issue is an idea-shaped issue, so it has no Narrative and no change-shaped Success Criteria for the plan to copy. The plan may not write them itself, so both read as missing above. Please supply them; you may adopt the issue's Outcome and its six success criteria, but the plan format allows at most five criteria.
  - A) You write a one-to-two-sentence Narrative and at most five criteria, for example the issue's Outcome and its criteria with two of them merged — the plan then has a contract in your own words, within the format.
  - B) Adopt the issue's Outcome and all six criteria word for word — no rewording, but the plan is one criterion over the format's cap.
  - Recommended: A) — the five-criteria cap is a plan contract, and only you may reword your criteria (`Decision order` step 1).
  - Answer (Owner, 17 December 2026): A, with the owner's Narrative and five Success Criteria, now written word for word under `Acceptance Scenario`. Decision: none.
- **Q2 — Which reads to leave to sibling issues:** Some values this plan moves into the engine are also read by work that five other open issues plan. The question is whether this plan builds every reader now, or leaves some reads for those issues. The issue itself lists ship's coverage-row read as in-scope work, and only you can narrow the issue's scope. The siblings: #982 adds `bkit branches reuse` to read ship's coverage rows, #1003 has the merge gate print the next step, #1005 has close and pull-request steps print their route, #1013 has the engine read test verdicts, and #1000 has one command decide each build fix-loop round.
  - A) Build every reader here, including a small print of ship's coverage rows and `FEATURE_CODE_STATE` from `status route` that #982 can later replace — #910 meets all its criteria alone, and #982 later swaps one small reader.
  - B) Build every reader here except ship's coverage-row read and `FEATURE_CODE_STATE` comparison, which wait for #982 — no reader is built twice, but ship Steps 5 and 6 keep one read by eye until #982 lands, and the issue's scope is narrowed.
  - C) Also leave the merge-gate values to #1003 and the debug loop values to #1013 — the smallest plan, but #910's first criterion then depends on two other issues landing.
  - Recommended: A) — leaving an in-scope item out narrows the issue, which only you can do (`Decision order` step 1); the print reuses the step-sourced key path Task 2 builds, so #982 replaces a few lines, not a second reader.
  - Answer (Owner, 17 December 2026): A confirmed. Build every reader here, including ship's coverage-row print. Decision: `910-build-every-reader-including-ship-coverage-print`.
- **Q3 — Grill turn counter without #908:** Your 2026-11-17 assumption kept the Design Grill counters with #908, and #908 was closed as not planned on 2026-12-01. The 2026-12-04 fold-in (N7) already brings the Grill's interview answers here, but not the turn counter.
  - A) Pull the turn counter in: `status route` counts the run's Grill owner pauses, and each answer is appended to the Grill's answers file in the run's log folder — the Grill then survives a resume like every other step.
  - B) Leave the turn counter out and file a new issue — the Grill keeps one memory-held count, so criterion 2 is not met for design.
  - Recommended: A) — the counter has one right answer, the work is one test and a few lines, and #908 no longer exists to take it (`Decision order` step 5, goal `Engine over agents`).
  - Answer (Owner, 17 December 2026): A confirmed. Pull the Grill's turn counter into #910. Decision: `910-grill-turn-counter-in-910`.
- **Q4 — Keeping the word ceiling exact during the build:** A repository test fails whenever the total word count of the workflow files differs from a recorded number, above or below. Deleting gate boxes lowers the count. The command that lowers the record counts only staged files, and the build's task agents may not stage files, so as the build works today every task that deletes boxes leaves its group red. Raising the record stays yours alone in every option.
  - A) You lower the record yourself: the run pauses after each box-deleting task, you stage the text and run `pnpm bkit:text:ceiling lower` — exact and uses the existing tool, but the run stops for you up to five times.
  - B) The task that lowers the count writes the new, lower total into `scripts/gate/bkit-text-ceiling.json` itself, lowering only, approved here as a sensitive-file change — the run finishes unattended; the hand edit skips the tool's own conflict checks, which a plain lowering on a feature branch does not need.
  - C) First change the build in a separate issue so its orchestrator stages text and runs `lower` at each group gate, and hold this plan until then — the cleanest end state, but a process change that blocks #910.
  - Recommended: B) — it is the only option that lets the run finish unattended, and lowering never loosens the check (`Decision order` step 6, goal `Runs finish unattended`).
  - Answer (Owner, 17 December 2026): B. The build task may write a lower total into `scripts/gate/bkit-text-ceiling.json` itself, and only lower, never raise; this is the owner's approval of exactly that sensitive-file change, recorded under `Sensitive-file changes`. Raising stays the owner's, through `pnpm bkit:text:ceiling update`. Decision: `910-build-lowers-text-ceiling-only`.
- **Q5 — Retiring the shared wording of deleted gate boxes:** Each gate box's wording lives once in a shared file and is copied into the workflows. Deleting the boxes leaves some of that shared wording with no user. The standing rule never deletes shared wording, and your 2026-11-19 approval to retire it covered the build of #1014 only (decision `1014-workflow-gate-blocks-retired-with-the-boxes`); #1014 is still open.
  - A) #910 carries out #1014's gate-box scope, including the approved retirement of the `workflow-gate-*` clauses, in Tasks 13-17 — one build edits the boxes and their shared wording together; you confirm that your approval reaches this build and mark that part of #1014 done.
  - B) #910 adds only the `steps gate` checks, and the box deletions and clause retirement stay with #1014's build — #910 then leaves the unread boxes in place, so its criterion "Every gate box is either checked by a command or gone" is met only once #1014 lands.
  - Recommended: A) — the 2026-11-17 owner answer already covers both issues for the boxes (`Decision order` step 2).
  - Answer (Owner, 17 December 2026): A. #910 does #1014's gate-box work, including retiring the `workflow-gate-*` shared clauses; the owner's 19 November approval (`1014-workflow-gate-blocks-retired-with-the-boxes`) now covers #910's build too. Decision: `910-carries-1014-gate-box-scope`.
- **Assumption [check this first]:** A run-state field set on a `workflow-meta` row stays inside its run: the fold in `readRuns` merges meta rows onto the run whose `IN_PROGRESS` row precedes them, so a key set in run 1 is null in run 2 → if the fold carries meta fields into the next run, a finished run's `LIMIT_NEXT` or `LOOP_POINT` would route a new run to the wrong step. Task 2's test `state from a finished run does not reach a new run` checks it before any workflow edit.
- **Assumption [check this first]:** The `runs gate --wait` loop that `--squash-of` uses can poll an exact-head gate once Task 6 passes `waitFor` the `--branch` and the workflow id and path from `--ci-selection-file`; today `waitFor` polls only the configured `cfg.ciWorkflow` on the PR's base branch (`runs.ts:2555-2563`, `:2007-2016`) → if the selection check needs a call that is unsafe to repeat, Task 6 needs a separate wait helper, and the debug step keeps a bounded turn loop through `runs handoff`.
- **Assumption:** Whether a run has an issue follows from its FID (`trackerTarget`, the same lookup `workflows close --final-return` uses for the issue link) → if an issue-shaped FID ever resolved no issue, the no-issue warning would be missed; Task 11's tests cover both FID shapes.
- **Assumption:** `counters correction --operation-file=<checked plan file> --limit=1` gives each plan check one retry per run: the operation id is the plan's content hash, so each fix attempt is a fresh id, a resumed run keeps the spent retry, and an unchanged plan replays (`replayed: true` routes to the Failure Path) → if two checks shared a scope name they would share one retry; Task 21 names a distinct scope per check (`plan-generate-check`, `plan-update-check`, and `plan-answers-check:{UPDATE_INVOCATION}` per after-close round, which counts in the closed run because `spendCorrection` counts from the workflow's latest `workflow-started` row).
- **Assumption:** `counters route` is called with `--file` and `--exceeded=failure-path` at every limit that can send a run to the Failure Path (`bkit-build.md:864`, `:1029`, `:1216`; `bkit-plan.md:351`; `bkit-ship.md:678-801`; `bkit-debug.md:482`) → a call without them records no `limitExceeded`, and `workflows fail` would miss the handover; Task 12's audit test checks every Failure-Path-bound `counters route` line.
- **Assumption:** `ledgers commit --path=<plan> --mode=commit` prints `nothing-to-commit` when the plan file has no change → Task 20 routes the test-exception commit on that printed result; if it errors instead, Task 20 needs a dirty-path check from the engine.
- **Assumption:** The gate-box deletions shrink the workflow text overall, and the held-value tasks stay close to word-neutral → if a task's new commands outweigh what it removes, `bkit:text:ceiling check` fails above the ceiling and the owner runs `update` himself (the build never raises a ceiling).

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-28)_

---

## Alternative Approaches & Recommendations

1. **Smallest approach (not taken):** add only `status meta --state` and print it from `status route`, and leave counts, gate boxes, Failure Path inputs and MCP file shapes as written. It leaves out criteria 2-5, and it gives up the gate-box clean-up the owner decided. The owner settled the scope in decision `910-v63-includes-all-four-bookkeeping-pieces` (2026-11-27: all four pieces), so the plan takes the full scope (`Decision order` step 1, owner decision).
2. **A new `run-state` row type with its own verb** — rejected: the owner's working assumption puts new facts on existing rows, and `workflow-meta` already merges fields onto the run (`Decision order` step 2, decision `910-run-state-fields-on-workflow-meta-rows`).
3. **A JSON file per run in the session folder** — rejected: the session folder is deleted when the run ends and is not committed, so a resume in a new session could not read it; `status.jsonl` is already the committed run record (`Decision order` step 3, `.bkit/core/.bkit/workflows.md` § Status).
4. **A new retry counter inside `tests plan-check`** — rejected: `counters correction --scope --limit` already spends and refuses a bounded retry per scope in the active run (`Decision order` step 2, `Improve over duplicate`).
5. **Counting exact-head gate polls through `runs handoff`** — rejected: handoff derives retrigger and reconcile actions for CI waits, which an exact-head gate must never take; one blocking `runs gate --wait` call has fewer moving parts (`Decision order` step 5, goal `Engine over agents`).
6. **Engine verbs that take raw MCP responses and write the files** — rejected for this plan: MCP response shapes differ by server and version, while the engine already parses and validates each file; stating the shape in flag help and naming the missing field gives the same result with no per-server adapter (`Decision order` step 5, decision `910-mcp-input-file-shapes-in-flag-help`).
7. **Keep unread gate boxes as a reading aid** — rejected by the owner (2026-11-17); a workflow-shape audit enforces it (`Decision order` step 1 and goal `Checks over instructions`, decision `910-gate-boxes-name-their-checking-command`).
8. **A `status resume` sub-step of its own in every workflow** — rejected: #1004 lands first, and its one `bkit workflows start` prints the resume point in Step 1 for a new and a resumed run, so a second call would read the same facts again (`Decision order` step 4, goal `Same job, same steps`, decision `1004-one-workflows-start-command`). This plan adds `state` and `pause` to what that call prints, through the reader both commands share. `workflows start` keeps printing `noIssueWarning`; Task 11 removes only the close-side `--warning`.
9. **Refusing a repeat `gh`-to-MCP switch with exit 1** — rejected: debug records a switch at Steps 3 and 11 of one run, and a resumed session cannot know a row exists, so a refusal fails honest runs; writing no second row keeps one switch per run with no failure (`Decision order` step 3, `bkit-debug.md:390`, `:784`; decision `910-transport-fallback-switch-refused-twice`).
10. **Accepting `--max-exceeded` and `--warning` as ignored flags for one release** — rejected: engine code reads only the current shape with no fallback (`Decision order` step 1, `.agents/rules.md` § bkit migrations); workflow text and engine ship together through `bkit upgrade`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| the calls that need judgment (the other sub-issues of the parent) | `Exempt`: issue #910 § Constraints and non-goals declares it; this plan moves only values with one right answer. Deferral `910-judgement-calls-out-of-scope`. | The other sub-issues of the parent #905; no work in this plan. |
| the recovery wording #860 rewrites | `Exempt`: issue #910 § Constraints and non-goals declares it; the Failures, Bounded correction and Recovery precedence header bullets stay as they are. Deferral `910-860-recovery-wording-out-of-scope`. | #860 (closed; its wording is final). |
| The Design Grill turn counter (owner assumption 2026-11-17: "stay with #908") | `pulled in`: Q3 answer A (owner, 17 December 2026, decision `910-grill-turn-counter-in-910`); `Derived Test Matrix` row "bkit-design Grill reads its turn from status route" needs it, because #908 closed not planned. | Task 3 (engine count) and Task 22 (design text). |
| Subagent-prompt steps in `.bkit/core/prompts/` that have the model sort, count against a cap or look up by fixed key | `Exempt`: this plan moves orchestrator memory only; prompt-side bookkeeping is #949's scope, and no task here touches a prompt. Deferral `910-subagent-prompt-bookkeeping-left-to-949`. | #949 — Review and adopt LongCapHarness patterns. |
| the repeated `--workflow`, `--step`, `--file` flags on workflow commands | `Exempt`: the owner keeps the 17 November decision that the id stays explicit on every call (decision `910-repeated-run-context-flags-dropped`). Deferral `995-oos-repeated-run-context-flags` is closed with that reason. | Nowhere; closed. |
| Marking #1014's gate-box criterion done on the tracker | `Exempt`: Q5 answer A gives #910 the gate-box scope (decision `910-carries-1014-gate-box-scope`); marking #1014's criterion done is a tracker-state step for the owner once Tasks 13-17 land. Deferral `910-1014-gate-box-criterion-tracker-state`. | #1014, after this plan lands. |
| `supersededPause` hiding a holistic pause written in the same second as its verification (`.bkit/core/engine/commands/workflow/open-decision.ts:898`) | `Exempt`: a LOW finding from another build; Task 1's identity change may cover it, and it joins only if you widen scope. Deferral `1001-build-engine-routes-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-898-7baf98a1`. | Its own fix; `Suggested Scope Expansion`. |
| `earlierUsedUpPause` counting an earlier pause as an unasked used-up limit (`.bkit/core/engine/commands/workflow/decisions.ts:301`) | `Exempt`: a LOW finding from another build; it joins only if you widen scope. Deferral `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-301-8243057c`. | Its own fix; `Suggested Scope Expansion`. |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Merge gate prints `next`, `limitNext`, `reconcileRequired`, `revalidateReason` | #1003 | Task 18 (ship values) | Keep separate; #1003 can print from the run-state fields this plan stores. |
| Close and pull-request steps print their route; debug `status route --next` loop values | #1005 | Tasks 11, 18, 19 | Keep separate; needs its own design (label `bkit:design`). |
| Engine reads the test verdict and routes the round | #1013 | Task 19 (debug loop values) | Keep separate; it builds on `pause.fields` from Task 3. |
| One engine command decides each build fix-loop round | #1000 | Task 20 ("only if routed here" entries) | Keep separate; its plan is approved, and Task 20 touches only the entry route, not the loop decision. |
| One start command for Step 1 of every workflow | #1004 | Tasks 2, 3, 11 and 23 | Keep separate; #1004 lands first, and its `workflows start` prints the resume point this plan extends (`Alternative Approaches` item 8). |
| Values the orchestrator holds in memory move to the engine | `docs/deferrals.jsonl` `958-orchestrator-held-values-move-to-engine` | Tasks 1-3, 18-22 | Covered by this plan; a human closes the row once it lands. |
| Engine-persisted held values across later steps | `docs/deferrals.jsonl` `1004-engine-persisted-held-values-across-later-steps` | Tasks 1-3 | Covered by this plan; a human closes the row once it lands. |
| No-issue `--warning` line sits inside an issue-only block | `docs/failures.jsonl` `workflows-no-issue-warning-flag-inside-issue-only-block` | Task 11 | Resolved by Task 11 removing the flag; a human closes the row once it lands. |
| Periodic transport-fallback frequency analysis | `docs/deferrals.jsonl` `341-periodic-transport-fallback-frequency-analysis` | Task 4 | Keep deferred; an analysis pass, not bookkeeping. |
| The "start a new run?" test keys on the last run of any workflow, not this one | `docs/deferrals.jsonl` `58-status-jsonl-run-boundary-keys-on-last-run-overall` (TRIAGED) | Tasks 2 and 4 (state and the fallback row must stay inside their own run, in a status file plan, build, ship and debug share) | Candidate: check whether Task 2's `state from a finished run does not reach a new run` and Task 4's ship-after-build test cover the same boundary; if they do, a human closes or cross-links the row. |
| Same-second `supersededPause` and `earlierUsedUpPause` findings (LOW) | `docs/deferrals.jsonl` rows for #1001 and #1180 | Task 3 (pause rows), Task 5 (limit grant), Task 1 (identity) | Keep separate (LOW, deferred `low-severity`); listed in `Out of Scope`; fold in only if you widen scope. |
| Review and adopt LongCapHarness patterns | #949 | None on this plan's files | Keep separate; listed in `Out of Scope`. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no network route.
- [ ] **New DB Table/Column** — not applicable: no database; new fields go on an existing `status.jsonl` row type.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — applies: `status meta --state` validates each key and value against the `RUN_STATE` registry before writing (Task 1), and the MCP-written files (`issue-comments.json`, `ci-evidence.json`) hold untrusted tracker and CI text that the engine parses as data and refuses field by field (Task 10, `docs/security.md` § Untrusted Content).
- [ ] **PII** — applies: owner answers stay out of `status.jsonl` (the `owner-answer` row stores only the chosen letter), and Grill answers go to the run's committed answers file `design-grill-{RUN}.md` as design artifacts already do; the lock token is printed to stdout and never written to `status.jsonl` (`docs/security.md` § Trust boundaries).
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable: no new secret or environment variable.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added; `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** `pnpm -s bkit:deps:outdated` ran on 2026-12-17: dev dependencies `@vitest/coverage-v8` 5.1.0→5.1.2, `vitest` 5.1.0→5.1.2, `oxlint` 1.92.0→1.97.0, `oxlint-tsgolint` 7.0.2006→7.0.2009, `prettier` 3.9.10→3.10.2, `lint-staged` 17.6.0→17.7.0, `@types/node` 24.19.2→26.6.11, `vite` 6.4.5→8.4.2; runtime `cross-spawn` 7.1.2→8.0.0. None blocks this plan (no new API from them is used). Toolchain: node v24.22.0, pnpm 10.34.9, gh 2.102.0.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** read and write access to the worktree confirmed; owner decisions Q1-Q5 answered on 17 December 2026.
- [ ] **Project Context:** decisions `910-v63-includes-all-four-bookkeeping-pieces`, `1014-gate-boxes-no-command-reads-are-deleted` and `1014-workflow-gate-blocks-retired-with-the-boxes`, knowledge `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `instructions-store-clause-text-and-local-entries-need-hand-edits` and `status-ci-evidence-identity-needs-generation-with-second-resolution-timestamps`, deferrals `958-orchestrator-held-values-move-to-engine` and `1004-engine-persisted-held-values-across-later-steps`, and open failure `workflows-no-issue-warning-flag-inside-issue-only-block` read.
- [ ] **Project Documents:** assessed through `.agents/docs.md`; see `Documentation Consultation`. The strategy matches `docs/testing.md` (Unit for engine verbs and Markdown invariants, Integration for the resume path through the built CLI).
- [ ] **Prerequisite Plans:** #1003, #1004, #1005 and #1013 land first (the issue's blocked-by list); #860, #905 and #1000 are closed; #982 overlaps but need not land first.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no new credential.
- [ ] **Schema State:** not triggered — no database; `docs/data-schema.md` does not apply.
- [ ] **Architecture & UI:** checked against `docs/architecture.md` § File placement: engine tests sit beside engine code, Markdown invariants under `.bkit/core/engine/audits/workflows/`. No UI.
- [ ] **Observability:** status-row fields follow `docs/observability.md` § Bookkeeping effects and receipts; no new log name.
- [ ] **Deployments & Setup:** not triggered — no CI, release or setup change.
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
| architecture | `docs/architecture.md` | yes — new test file and engine verbs | `docs/architecture.md` § File placement | covered | None. |
| technology | `docs/technology.md` | yes — TypeScript engine conventions | `docs/technology.md` § Conventions | covered | None. |
| security | `docs/security.md` | yes — untrusted MCP input, lock token, owner answers | `docs/security.md` § Trust boundaries, § Untrusted Content, § Word ceiling update | covered | None. |
| testing | `docs/testing.md` | yes — tier choice, coverage sections, the text ceiling and the changed-file gate | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Deterministic bookkeeping test coverage, § Counter derivation test coverage, the `Text ceiling` and `Changed files` bullets (lines 725-727), § Authoring rule test coverage | covered | Add the resume test and gate-box audit to § Deterministic bookkeeping test coverage (Task 24); every workflow-text task keeps `agent-text-ceiling.test.ts`, `instructions-coverage.test.ts` and `instructions.test.ts` green (Tasks 5 and 10-23). |
| observability | `docs/observability.md` | yes — new status-row fields | `docs/observability.md` § Bookkeeping effects and receipts, § Log Format | covered | None; fields are documented in `.bkit/core/.bkit/workflows.md`. |
| workflows index | `.bkit/workflows.md` (source `.bkit/core/.bkit/workflows.md`) | yes — every workflow edit, including gate shapes | `.bkit/core/.bkit/workflows.md` § Status row types (`workflow-meta` row), § No issue | partial | Row-type table lists no run-state fields; Tasks 1-23 update it (`.agents/rules.md` § Index updates). |
| CLI reference | `.bkit/cli.md` (source `.bkit/core/.bkit/cli.md`) | yes — verb flags change | `.bkit/core/.bkit/cli.md` counters table (`correction`, `route`, `grant`) | covered | `cli-doc.test.ts` compares the generated region with the verb specs, so every flag-changing task (1, 5, 6, 7, 9, 10, 11, 12, 23) runs `pnpm cli:sync`; Task 24 confirms it is current. |
| shared clauses and local instructions | `.bkit/instructions.md` | yes — header clauses `workflow-gh-fallback`, `workflow-max-exceeded`, `workflow-final-warning`, the `workflow-gate-*` clauses and § Local Instructions entries of every edited workflow line | `.bkit/instructions.md` § Clauses, § Local Instructions; `.agents/rules.md` § Shared instructions, § Shared wording sync | covered | Every workflow-text task (5 and 10-23) runs `pnpm instructions:show --file {basename}` first, edits its clauses (with `retired` blocks whose text is not a prefix of the new text) and Local Instructions entries, runs `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync`. |
| ledgers | `.bkit/jsonl.md` | yes — ledger rows written by this plan | `.bkit/jsonl.md` § Write Idiom, § Deferral Reason | covered | None. |
| data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design / UI | `docs/design.md` | no — no UI | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

No database. The run record is `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, an append-only NDJSON log folded into runs (`.bkit/core/.bkit/workflows.md` § Status); this plan adds fields to existing row types only.

### Data Schema Usage

- **Input (Read):** `workflow-meta` rows, `step-done` rows (`fields`, `status`), `runtime-resolved` (`runtimeHeadless`, `runtimeGithubCli`), `owner-pause` / `owner-answer` (`reason`, `fields`), `transport-fallback` rows, `invocation` rows (`id`, `step`, `at`), `workflow-done` rows, `correction-candidate` rows, the workflow lock file line `{at} {workflow} {fid} {token}`.
- **Output (Write):** new fields on `workflow-meta` rows (registered run-state fields, `limitExceeded`, `gateWaitStart`), on `workflow-done` rows (`commentFile`, `finalReturn`) and on `step-done` rows (`invocation`).

### Data Schema Changes

None — no database. The `workflow-meta`, `workflow-done` and `step-done` field lists are documented in `.bkit/core/.bkit/workflows.md` (Tasks 1, 5, 6, 8 and 9). The fold's row identity changes for `workflow-meta` and `owner-pause` rows (Tasks 1 and 3).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Store a value a later step routes on | `.bkit/core/engine/commands/workflow/status.ts` | `grep -n "META_FIELDS\|META_MARKS"` in status.ts; `rg -l "workflow-meta"` in docs and `.bkit/core/.bkit`; references to `debugStart` | `META_FIELDS` / `META_MARKS` in status.ts — stores `debugMode`, `pushMode`, `openedPr`; missing a registry of per-workflow keys | EXTEND | Add `--state` / `--clear-state` driven by a registry. |
| Registry of run-state keys per workflow | `.bkit/core/engine/commands/workflow/step-table.ts` | `rg -n "WORKFLOW_STEPS\|ROUTE_FIELDS"`; `find_symbol resumePoint` | `WORKFLOW_STEPS` in step-table.ts — the per-workflow step table | EXTEND | Add `RUN_STATE` beside the step table it refers to. |
| Print held values back | `.bkit/core/engine/commands/workflow/status.ts` | `find_symbol route`; `runOrStepField` / `lastRun` in `.bkit/core/engine/ledgers/status.ts` | `route` in status.ts — prints `ROUTE_FIELDS`; missing a state block | EXTEND | Print `state` and `pause` from the active run. |
| Read the lock token | `.bkit/core/engine/commands/workflow/locks.ts` | `rg -n "token" locks.ts`; `find_symbol readHolder` | `readHolder` in locks.ts — parses the lock line | EXTEND | Called by `route`; no change to locks.ts. |
| Keep two same-second rows apart in the fold | `.bkit/core/engine/ledgers/status.ts` | `rg -n "identity\|statusTimestamp" .bkit/core/engine/ledgers/status.ts`; knowledge `status-ci-evidence-identity-needs-generation-with-second-resolution-timestamps` | `identity` in status.ts — keys `workflow-meta` rows on `(type, workflow, at)`, with `ciSelection` as the one content key | EXTEND | Key `workflow-meta` and `owner-pause` rows on their full field set, as `ciSelection` rows already are. |
| Record a `gh`-to-MCP switch once per run | `.bkit/core/engine/commands/workflow/prs.ts` | `find_symbol transportRow`; `rg -n "transport-row" .bkit/core/workflows/` | `transportRow` in prs.ts — records the row on every call | EXTEND | Write no second row in a run that has one. |
| Bound a retried check | `.bkit/core/engine/commands/workflow/counters.ts` | `bkit counters correction --help`; `.bkit/core/.bkit/cli.md` counters table; `rg -n "spendCorrection"` | `spendCorrection` in counters.ts — two retries per scope, `--limit` stricter, counts from the workflow's latest `workflow-started` row; `--operation` required | EXTEND | Add `--operation-file` so the engine derives the operation id; plan workflow uses it (Task 21). |
| Bound an exact-head gate wait | `.bkit/core/engine/commands/workflow/runs.ts` | `bkit runs gate --help`; `bkit runs handoff --help`; `rg -n "budgetS" runs.ts`; read `waitFor` (`runs.ts:1983-2045`) | `runGate` in runs.ts — `--wait` with `--squash-of` only, polling `cfg.ciWorkflow` on the PR base branch; `runs handoff` — CI-wait retrigger logic, wrong semantics | EXTEND | Allow `--wait` with `--head`, polling the selected workflow on `--branch`. |
| Failure Path derives its inputs | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n "maxExceeded\|max-exceeded"`; `find_symbol failVerb`, `deriveFailureCause`; `rg -n "counters route" .bkit/core/workflows/` (limits use `--exceeded=failure-path`, routers a step) | `failVerb` / `deriveFailureCause` in workflows.ts — take flags; `countersCommand` in counters.ts records nothing on exit 1 | EXTEND | Record `limitExceeded` on a `failure-path` route exit 1; derive in `failVerb`. |
| Keep close outputs across a push retry | `.bkit/core/engine/commands/workflow/workflows.ts` | `find_symbol closeWorkflow`; `rg -n "workflow-done" .bkit/core/engine/ledgers/status.ts` | `closeWorkflow` — writes the `workflow-done` row with `parentSha`, `ending`, `publish` | EXTEND | Add `commentFile` and `finalReturn` to that row; `status route` prints them. |
| Record a summary step's verdict without passing it back | `.bkit/core/engine/commands/workflow/steps.ts` | `rg -n "readHeader\|flags.verdict\|--agent reads the verdict" steps.ts`; `rg -n "SUMMARY_VERDICT" .bkit/core/workflows/` | `steps finish` — reads a header only with `--agent` (a prompt's declared header); `readHeader` parses any `Verdict:` header | EXTEND | Read the `--artifact` header with the default verdict set when no `--verdict` and no `--agent` is given. |
| Route a plan check on its problem kinds | `.bkit/core/engine/commands/workflow/tests.ts` | `rg -l '"plan-check"' .bkit/core/engine/commands` | `tests plan-check` in tests.ts — prints `problems` and `existence` | EXTEND | Print `reviewable`. |
| Suggest the open questions at plan close | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n "suggest" workflows.ts`; `bkit-plan.md:491` | `closeWorkflow --final-return --suggest` — prints a passed suggestion; `--summary-file` already read | EXTEND | Add the suggestion when the summary lists an open question. |
| Commit after-close owner answers | `.bkit/core/workflows/bkit-plan.md` | `rg -n "commit" .bkit/core/.bkit/cli.md` | `bkit ledgers commit --path --mode=commit --message` | EXTEND | The after-close rounds call it instead of a hand commit. |
| Persist Grill answers per turn | `.bkit/core/workflows/bkit-design.md` | `rg -n "design-grill\|Grill decisions" .bkit/core/workflows/bkit-design.md` | `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` — the run's Grill decisions file, written at the end of the Grill | EXTEND | Append each turn's answers to it before the next turn. |
| No-issue warning | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n "issue-facts.json\|flags.warning"` in workflows.ts; `rg -n "no-issue warning" .bkit/instructions.md` | `closeWorkflow` / `--final-return` in workflows.ts — prints a passed warning; `trackerTarget` resolves the issue from the FID | EXTEND | Print the warning from the FID. |
| MCP input file shapes | `.bkit/core/engine/commands/workflow/issues.ts` | `find_symbol parseComments`; `rg -n "evidence-file" runs.ts` | `parseComments` in issues.ts; `locateCi` in runs.ts — parse but refuse with a generic message | EXTEND | State the shape in flag help; name the missing field. |
| Record which invocation finished a step | `.bkit/core/engine/commands/workflow/steps.ts` | `rg -l "invocation" .bkit/core/engine/commands/workflow/*.ts .bkit/core/engine/ledgers/*.ts`; `rg -n "InvocationEvent" .bkit/core/engine/ledgers/status.ts`; `rg -n "invocation" .bkit/core/engine/commands/workflow/steps.ts` (no match) | `steps finish` in steps.ts — writes the `step-done` row with no invocation field; `Step` in `.bkit/core/engine/ledgers/status.ts` — the `step-done` row fields; `InvocationEvent` — the `invocation` row (`id`, `step`), which the fold skips | EXTEND | Add `--invocation` to `steps finish` and an optional `invocation` field on `Step` (decision `910-steps-finish-records-invocation`). |
| Evidence-backed gate checks | `.bkit/core/engine/commands/workflow/steps.ts` | `bkit steps gate --help`; `find_symbol gateChecks` | `gateChecks` in steps.ts — placeholders, FID, lock, artifacts, verdict, status row | EXTEND | Add the invocation check, read from the `step-done` row's `invocation` field, and the worktree check. |
| Workflow text invariants | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `ls .bkit/core/engine/audits/workflows/`; `rg -l "second exit 1\|Max 1 transition"` in tests | workflow-shape.test.ts — per-workflow Markdown audits; ship-invariants.test.ts | EXTEND | Add the run-state, gate-box and Failure Path audits. |
| Resume reaches the same next step | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | `ls .bkit/core/engine/audits/workflows/`; `rg -l "status resume" --glob "*.integration.test.ts"`; `debug-ci-evidence.integration.test.ts` (runs real workflow command lines in a temp consumer) | `debug-ci-evidence.integration.test.ts` — debug CI evidence only; `workflows.integration.test.ts` — start/close, no per-workflow resume table | NEW | Reason (b): adding five per-workflow resume tables to `debug-ci-evidence.integration.test.ts` breaks its contract (it covers debug CI evidence only, and its callers are the debug CI audit); it reuses that file's command-extraction helpers through `workflow-step-commands.ts`. |
| Extract a workflow step's command lines for an integration test | `.bkit/core/engine/audits/workflows/workflow-step-commands.ts` | `grep -n "^function" .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`; `ls .bkit/core/engine/audits/workflows/` (no non-test helper module) | `stepText` and `command` — local functions inside `debug-ci-evidence.integration.test.ts` | NEW | Reason (b): exporting them from that test file breaks its contract with its caller, Vitest: importing a test file into another registers its `describe` blocks in the importer. The helpers move to this module, and `debug-ci-evidence.integration.test.ts` imports them. |
| Deleted gate-box list for the wave-end post | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md` | `ls docs/plans/202612/logs/910-bookkeeping-engine-keeps/`; `rg -l "deleted-gate-boxes"` | None — no list of deleted boxes exists | NEW | Reason (a): the searches find no candidate; the owner asked for the list at wave end. |

## Architecture & Component Changes

**Ledger rows:** `910-run-state-fields-on-workflow-meta-rows`, `910-gate-boxes-name-their-checking-command`, `910-transport-fallback-switch-refused-twice`, `910-failure-path-inputs-derived-from-status`, `910-mcp-input-file-shapes-in-flag-help`, `910-retry-and-poll-counts-kept-by-their-commands`, `910-no-issue-warning-printed-by-engine`, `910-judgement-calls-out-of-scope`, `910-860-recovery-wording-out-of-scope`, `910-ship-coverage-row-reuse-left-to-982`, `910-close-outputs-recorded-on-workflow-done-row`, `910-plan-route-facts-printed-by-their-commands`, `910-subagent-prompt-bookkeeping-left-to-949`, `910-1014-gate-box-criterion-tracker-state`, `1001-build-engine-routes-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-898-7baf98a1`, `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-301-8243057c`, `910-build-every-reader-including-ship-coverage-print`, `910-grill-turn-counter-in-910`, `910-build-lowers-text-ceiling-only`, `910-carries-1014-gate-box-scope`, `910-steps-finish-records-invocation`, `910-repeated-run-context-flags-dropped`, `995-oos-steps-finish-invocation-flag`, `995-oos-repeated-run-context-flags`

### Database Migrations

None — no database.

### Engine (`.bkit/core/engine/commands/workflow/`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** exists (`WORKFLOW_STEPS`, `resumePoint`).
- Adds `RUN_STATE`: per workflow, each key's row field, source (`meta`, `step:<name>`, `runtime`, `lock`, `pause`) and allowed values. Design's `PLANS` has row field `plans`, source `step:design-workstream-suggest` and a whole number of 0 or more.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** exists (`statusCommand`, `META_FIELDS`, `META_MARKS`, `route`).
- `status meta --state` / `--clear-state`; `status route` and `status resume` print `state` (with `transportFallback`, `routedFrom`, `runActive`), `pause` (`reason`, `fields`, `turn`) and `close` (`commentFile`, `finalReturn`); `status resume` is labelled `use: "workflow"`. `readResumeState` (#1004) returns the new blocks, so `workflows start` prints them inside `resume`.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** exists (`identity`, `fold`, `Step`).
- `identity` keys `workflow-meta` and `owner-pause` rows on their full field set.
- `Step` gains an optional `invocation` field for the `step-done` row (Task 9).

#### [MODIFY] `.bkit/core/engine/commands/workflow/prs.ts`

- **Existence Check:** exists (`transportRow`).
- Writes no second `transport-fallback` row in the active run; exits 0 and names the first switch.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** exists (`countersCommand`, `grantLoopAllowance`, `spendCorrection`).
- `route` exit 1 with `--file` and `--exceeded=failure-path` records `limitExceeded`; `grant` clears it before its `allowance-granted` row; `correction --operation-file` derives the operation id from the file's content.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** exists (`failVerb`, `deriveFailureCause`, `failState`, `closeWorkflow`, `finalReturnParts`).
- `fail`: drops `--max-exceeded`, derives it, the failed step, the sub-step and the PR; `--post` posts with the derived step; `fail` and `close --final-return` print the no-issue warning; `close` drops `--warning`, records `commentFile` and `finalReturn` on the `workflow-done` row, and adds plan's one-by-one suggestion from the summary; `input --comments-file` help states the shape.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** exists (`tests plan-check`).
- Prints `reviewable`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/issues.ts`

- **Existence Check:** exists (`parseComments`).
- Returns the missing field so `workflows input` names it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/runs.ts`

- **Existence Check:** exists (`runGate`, `waitFor`, `waitLoop`, `locateCi`).
- `gate --wait` with `--head` polls the selected workflow on `--branch`, bounded across exit 81 by `gateWaitStart`; `locate --evidence-file` help states the shape and refusals name the field.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** exists (`gateChecks`, `readHeader`).
- `gate`: `--invocation` (reads the id from the active run's `step-done` rows) and `--worktree` checks; `finish`: reads the `--artifact` header when given no `--verdict` and no `--agent`, and `--invocation=<id>` writes the id onto the `step-done` row.

### Workflows and shared text

#### [MODIFY] `.bkit/core/workflows/bkit-ship.md`, `bkit-debug.md`, `bkit-build.md`, `bkit-plan.md`, `bkit-design.md`, `bkit-auto.md`

- **Existence Check:** all exist.
- Unread gate boxes deleted and every remaining box names its command (first, Tasks 13-17); then held values set with `status meta --state` and read from the `status route` / `status resume` the testing step runs; counts replaced by `counters correction --operation-file`, `runs gate --wait` and the `transport-row` record; Failure Path flags dropped in all five; `--warning` dropped; after-close answers committed with `ledgers commit`. The resume point comes from Step 1's `workflows start`.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** exists (clauses `workflow-gh-fallback`, `workflow-max-exceeded`, `workflow-final-warning`, `workflow-gate-*`; § Local Instructions).
- Clause text matches the new behaviour, with `retired` blocks; `workflow-gate-*` clauses with no user left are retired (Q5); Local Instructions entries follow every edited workflow line; `pnpm instructions:sync` re-renders the carriers.

#### [MODIFY] `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** exists.
- The `workflows` ceiling is lowered to the new total by the tasks that lower it (Q4).

#### [MODIFY] `.bkit/core/engine/render/__snapshots__/bkit-{build,debug,design,plan,ship}.none.txt`

- **Existence Check:** exist.
- Re-rendered after each workflow-text task, once its diff is reviewed (`trackers.test.ts:412-417`).

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** exists.
- `workflow-meta` row fields, run-state keys, Failure Path inputs, gate-box rule.

### Tests

#### [new] `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts`

- **Reuse Check:** `Reuse Inventory` row "Resume reaches the same next step", reason (b).
- For each of design, plan, build, debug and ship: runs the command lines each step that sets a run-state key carries (extracted from the workflow file) against the built CLI in a temp consumer, runs `status resume` in a fresh process, and asserts the printed `number` and `state` equal those of the uninterrupted run.

#### [new] `.bkit/core/engine/audits/workflows/workflow-step-commands.ts`

- **Reuse Check:** `Reuse Inventory` row "Extract a workflow step's command lines", reason (b).
- `stepText` and `command`, moved from `debug-ci-evidence.integration.test.ts`, which imports them.

#### [new] `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`

- **Reuse Check:** `Reuse Inventory` row "Deleted gate-box list", reason (a).
- One table per workflow: deleted box text and the reason (no command reads it).

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `--max-exceeded` flag of `workflows fail` in `.bkit/core/engine/commands/workflow/workflows.ts` | `limitExceeded` recorded by `counters route` | DELETE | The engine derives it; no caller outside the workflow text bkit ships. |
| Clause `workflow-max-exceeded` sentence "`--max-exceeded` only when a `counters route` exit 1 ... sent the run here" in `.bkit/instructions.md` | Derived handover in `workflows fail` | DELETE | No flag left to pass. |
| `--warning` flag of `workflows close` in `.bkit/core/engine/commands/workflow/workflows.ts` | Warning printed from the FID | DELETE | The engine derives it. |
| "**If** the no-issue warning was emitted → add `--warning=...`" lines in the five workflow close steps | Warning printed by the engine | DELETE | No flag left to pass. |
| "**If** this is the second exit 1" routes (`bkit-plan.md` Steps 3, 4 and the after-close answers round) | `counters correction --operation-file --limit=1` per check scope | DELETE | The command counts and refuses. |
| "every `kind` is `format\|stray` **and** `existence` is empty" scan (`bkit-plan.md:289`) | `reviewable` printed by `tests plan-check` | DELETE | The command decides. |
| "**If** `## Open Questions` ... lists any question → add `--suggest=...`" (`bkit-plan.md:491`) | Suggestion added by `workflows close` | DELETE | The command reads the summary. |
| `--verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES}` and "Hold `verdict` as `SUMMARY_VERDICT`" on the summary `steps finish` of all five workflows (`bkit-plan.md:463-467`, `bkit-design.md:527-531`, `bkit-build.md:1328-1332`, `bkit-debug.md:746-750`, `bkit-ship.md:599-603`) | `steps finish` reading the summary artifact's header; later routes read `SUMMARY_VERDICT` from `status route` | DELETE | The command reads and records the verdict. |
| Hand commit of after-close owner answers (`bkit-plan.md:562`, `bkit-design.md:652`) | `ledgers commit --path --mode=commit` | DELETE | One `bkit` command commits the listed paths. |
| "poll this exact-head gate once per turn for at most six turns" (`bkit-debug.md` verify step) | `runs gate --wait --head` | DELETE | One bounded call replaces the turn count. |
| "Max 1 transition per run" sentence and the by-eye `runtimeGithubCli` read in clause `workflow-gh-fallback` | `transport-row` once-per-run record; `status route`'s `runtimeGithubCli` and `transportFallback` | DELETE | The commands keep and print it. |
| "Line 1 of the final message = the no-issue warning, when one was emitted" in the Failure Path STOP lines | Warning printed by `workflows fail` | DELETE | The engine prints it. |
| Gate boxes no command reads (all six workflows) | Deleted; list in `deleted-gate-boxes.md` | DELETE | Owner decision 2026-11-17. |
| `workflow-gate-*` clauses in `.bkit/instructions.md` with no user left after the box deletions | Retired with `retired` blocks | DELETE | Q5 answer A (decisions `1014-workflow-gate-blocks-retired-with-the-boxes` and `910-carries-1014-gate-box-scope`). |
| `stepText` and `command` local functions in `debug-ci-evidence.integration.test.ts` | `workflow-step-commands.ts` | DELETE | Moved, so the resume test and the debug CI test share one copy. |
| `workflows.test.ts` cases `--max-exceeded says a handover is due without any sentinel` and the two `runValid` cases passing `--max-exceeded` | Task 5 tests | UPDATE | Same behaviour, now from a recorded `limitExceeded` row. |
| `counters.test.ts` cases reading the last row after `counters grant` (`:692`, `:788-789`, `:829-830`) | Task 5 grant order | UPDATE | The clear row is written before `allowance-granted`, so the assertions hold; any that still break are fixed in Task 5. |
| `workflows.test.ts` case passing `--warning=No issue was found for this run.` | Task 11 tests | UPDATE | The flag is gone. |
| `workflow-shape.test.ts` assertions on `second exit 1` (lines 2159, 2162, 2187) and on `--warning=` close lines (2613, 2762) | Tasks 11 and 21 audits | UPDATE | They assert the superseded wording. |
| `ship-invariants.test.ts` assertion `Max 1 transition per run` (line 271) and `runtime-prose-audit.test.ts:132-145` (identical fallback line) | Task 23 audit | UPDATE | The sentence is replaced by the once-per-run record. |
| `render/__snapshots__/bkit-{build,debug,design,plan,ship}.none.txt` | Re-rendered by each workflow-text task | UPDATE | They hold `--max-exceeded`, `--warning=` and "Max 1 transition per run". |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None planned. |
| `docs/decisions.jsonl` | Rows on the `**Ledger rows:**` line (written at plan time). |
| `docs/architecture.md` | None — the new test file kind is already placed. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | Not applicable. |
| `docs/design.md` | Not applicable. |
| `docs/testing.md` | § Deterministic bookkeeping test coverage: the held-state resume test and the gate-box audit (Task 24). |
| `docs/observability.md` | None — no new log name; fields documented in the workflows index. |
| `.bkit/core/.bkit/workflows.md` | `workflow-meta` and `workflow-done` fields, run-state keys, fold identity, Failure Path inputs, no-issue warning, once-per-run transport record, gate-box rule (Tasks 1-23). |
| `.bkit/core/.bkit/cli.md` | Regenerated by `pnpm cli:sync` in every flag-changing task (1, 5, 6, 7, 9, 10, 11, 12, 23); checked current in Task 24. |
| `.bkit/instructions.md` | Clauses `workflow-max-exceeded` (Tasks 5, 12), `workflow-final-warning` (Task 11), `workflow-gate-*` (Tasks 13-17, Q5), `workflow-gh-fallback` (Task 23); § Local Instructions entries of every edited workflow line (Tasks 5, 10-23). |
| `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt` | Re-rendered by each task that edits the matching workflow. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | Status files written with the new fields stay readable: the previous engine folds unknown `workflow-meta` fields onto the run and ignores them. |
| **Code** | `git revert {COMMIT}` of the feature merge, then `pnpm build` and `bkit upgrade` re-render the previous workflow text. | Engine and workflow text revert together, so no workflow passes a flag the reverted engine lacks; the lowered `workflows` ceiling in `scripts/gate/bkit-text-ceiling.json` reverts in the same commit. |
| **Risk window** | A run started under the new text and resumed under the reverted text. | The reverted text re-adds `--max-exceeded` and `--warning`, which the reverted engine accepts; a held value the new text stored is re-derived by the old prose. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Integration shape (advice): one PR for all groups is fine; one commit per group keeps the engine change apart from the workflow text it serves.

Every task that edits `.bkit/core/engine/**/*.ts` ends with `pnpm build`, so `dist/` lands in its group's commit (`.agents/rules.md` § Engine builds). Every task that edits a `.bkit/core/workflows/*.md` file first runs `pnpm instructions:show --file {basename}`, edits the § Local Instructions entries of each line it changes (and any clause it names, with a `retired` block whose text is not a prefix of the new text), runs `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and then `pnpm instructions:sync`, re-renders the matching `.bkit/core/engine/render/__snapshots__/bkit-*.none.txt` after reviewing its diff, and ends with `pnpm bkit:text:ceiling check` exiting 0; when the total drops, it writes the `workflows` ceiling down to the printed total (Q4 answer B). Those tasks' `DONE WHEN` names `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/render/trackers.test.ts` and `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`. Every task that adds or removes a flag runs `pnpm cli:sync`, so `.bkit/core/engine/tools/cli-doc.test.ts` passes. Workflow-shape audit rows (`workflow-shape.test.ts` `{workflow} calls only verbs and flags the CLI has`) fail when a removed flag is still in a workflow, so the task removing a flag also removes it from the workflow text.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Run state the engine stores and prints back

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Register run-state keys and record them with `status meta`
  - **UPDATE:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: add `RUN_STATE` beside it, one entry per key with its workflow, row field, source and allowed values (inventory in `Context`).
  - **UPDATE:** `META_FIELDS` in `.bkit/core/engine/commands/workflow/status.ts`: `--state=KEY=VALUE` (repeatable) and `--clear-state=KEY` write registered keys as top-level fields of the `workflow-meta` row; exit 2 with nothing written for an unregistered key, a value outside its set, or no active run.
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: flag help for `--state` and `--clear-state`.
  - **UPDATE:** `identity` in `.bkit/core/engine/ledgers/status.ts`: a `workflow-meta` row is keyed on its full field set, as `ciSelection` rows already are, so a set and a clear (or a limit record and a state write) in the same second both fold and the later row in file order wins.
  - **READ:** `statusTimestamp` in `.bkit/core/engine/ledgers/status.ts`: second-resolution `at`.
  - **READ:** `docs/testing.md`: § Deterministic bookkeeping test coverage.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `workflow-meta` row lists the run-state fields and the fold identity.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the two new flags.
  - **DONE WHEN:** `status meta --state=LIMIT_NEXT=9` appends a `workflow-meta` row carrying `limitNext: 9`, `pnpm build` has run, `cli-doc.test.ts` passes, and the seven tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta --state records a registered key on the workflow-meta row` fails on the flag being unknown and no row written
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta refuses an unregistered state key` fails on an unknown key being written
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta refuses a value outside the key's allowed values` fails on any value being accepted
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta --clear-state sets the key to null` fails on the key keeping its old value
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta refuses a state key with no active run` fails on a row written after a finished run
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `every run-state key declares its workflow, source and allowed values` fails on `RUN_STATE` being absent
    - `.bkit/core/engine/ledgers/status.test.ts` `two workflow-meta rows of one workflow in the same second both fold, the later one winning` fails on the fold keeping only the first row of that second

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Print run state in `status route` and `status resume`
  - **UPDATE:** `route` in `.bkit/core/engine/commands/workflow/status.ts`: print a `state` block with every registered key of the active run, from meta fields, the latest DONE row of its step, the `runtime-resolved` row, or the lock file; `transportFallback` is true when the active run has a `transport-fallback` row; `routedFrom` is the latest finished step or answered owner pause of the run (it also names the Merge Question's source in ship); with no active run, print the latest finished run's `number` and `state` with `runActive: false`.
  - **UPDATE:** `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts`: the resume output carries the same `state` block.
  - **READ:** `runOrStepField` in `.bkit/core/engine/ledgers/status.ts`: per-run field lookup.
  - **READ:** `readHolder` in `.bkit/core/engine/commands/workflow/locks.ts`: the lock line with its token.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: `status route` output (`state`, `transportFallback`, `routedFrom`, `runActive`).
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `status route` and `status resume` print `state` with each registered key, null when unset, `pnpm build` has run, and the ten tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints each registered state key of the active run` fails on no `state` block printed
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume prints the same state block as status route` fails on resume printing no state
    - `.bkit/core/engine/commands/workflow/status.test.ts` `state from a finished run does not reach a new run` fails on a finished run's key printing in the new run
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints runtimeHeadless and runtimeGithubCli from the runtime-resolved row` fails on both printing null
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints a step-sourced key from the latest DONE row of its step` fails on an older row's value being printed
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume reads a status file written before the upgrade with every state key null` fails on the resume number changing
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints the lock token of the lock this workflow and feature hold` fails on `lockToken` printing null
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints transportFallback true when the active run has a fallback row` fails on `transportFallback` absent or false after a fallback row
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints the latest finished run's number and state when no run is active` fails on `state` printing null and no `runActive: false` after close
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route derives routedFrom from the latest finished step or answered pause` fails on `routedFrom` absent

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Print the open owner pause and its turn count
  - **UPDATE:** `route` in `.bkit/core/engine/commands/workflow/status.ts`: `pause` = the active run's latest `owner-pause` row with no later `owner-answer`, with its `reason` and `fields`; `turn` = the count of the run's `owner-pause` rows of that reason.
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: `readResumeState` returns `pause` too, so `status resume` prints it and `workflows start` prints it inside `resume`.
  - **UPDATE:** `identity` in `.bkit/core/engine/ledgers/status.ts`: an `owner-pause` row is keyed on its full field set, so two pauses of one reason in the same second both fold.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: `pause` output and the `owner-pause` identity.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `status resume` prints `pause` with `reason`, `fields` and `turn`, or `pause: null` after an `owner-answer` row, `workflows start` prints the same `state` and `pause` inside `resume`, `pnpm build` has run, and the five tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume prints the open owner pause with its fields` fails on no `pause` printed
    - `.bkit/core/engine/commands/workflow/status.test.ts` `an owner-answer row closes the open pause` fails on an answered pause still printing
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route counts this run's owner pauses of one reason as the turn` fails on `turn` counting pauses of another reason or run
    - `.bkit/core/engine/commands/workflow/status.test.ts` `two owner pauses of one reason in the same second count as two turns` fails on `turn` printing 1
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start prints the state and pause of the open run inside resume` fails on `resume` carrying no `pause`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Record a `gh`-to-MCP switch once per run
  - **UPDATE:** `transportRow` in `.bkit/core/engine/commands/workflow/prs.ts`: `--kind=fallback` writes no row and exits 0, naming the first switch, when the active run of the `--workflow` given already has a `transport-fallback` row; a run is found by the row's `at` inside the run's span, since fallback rows carry no `workflow` field.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the once-per-run transport record.
  - **DONE WHEN:** a second fallback in one run exits 0 with no second row written, `pnpm build` has run, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `transport-row writes no second fallback row in the active run and exits 0` fails on a second row being written
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `transport-row accepts a fallback in a new run after a finished one` fails on the previous run's row blocking the new one
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `transport-row accepts a ship fallback after a finished build run in the same status file` fails on the build run's row blocking the ship run's row

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Engine refusals and outputs that replace hand-kept inputs

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Derive the Failure Path's limit handover, failed step and PR from status
  - **UPDATE:** `countersCommand` in `.bkit/core/engine/commands/workflow/counters.ts`: `route` exit 1 with `--file` and `--exceeded=failure-path` appends a `workflow-meta` row with `limitExceeded: {name, point}`; a routing exit 1 whose `--exceeded` names a step (debug `--max=0` routers, the soak switch) records nothing.
  - **UPDATE:** `grantLoopAllowance` in `.bkit/core/engine/commands/workflow/counters.ts`: a grant writes the row clearing `limitExceeded` before its `allowance-granted` row, so callers reading the last row still see the grant.
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: remove `--max-exceeded`; derive it from the active run's `limitExceeded`; with no `--step-number`, name the step, its title and sub-step from the run's resume point; with no `--pr`, read the PR number from the run's rows; `--post` posts the comment and writes the failed labels with the derived step.
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: no refusal of `--post` without `--step-number`.
  - **UPDATE:** `deriveFailureCause` in `.bkit/core/engine/commands/workflow/workflows.ts`: the cause comes from the recorded limit, or from the resume-point step title (`ci-failed`, `summary-failed`).
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md`, `bkit-debug.md` and `bkit-ship.md`.
  - **UPDATE:** `.bkit/instructions.md`: clause `workflow-max-exceeded` drops the flag sentence, with a `retired` block; the Local Instructions entries of the edited lines; run the report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the Failure Path passes no `--max-exceeded` (the flag and its "only when" condition removed).
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: the same.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total (Q4 answer B).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `--max-exceeded says a handover is due without any sentinel` and the two `runValid` cases passing `--max-exceeded` record a `limitExceeded` row instead.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: the cases reading the last row after `counters grant` (`:692`, `:788-789`, `:829-830`) stay green with the new row order.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Failure Path inputs.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the removed flag.
  - **READ:** `docs/observability.md`: § Bookkeeping effects and receipts.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** no workflow passes `--max-exceeded`, `workflows fail` writes the handover only after a recorded `failure-path` limit, `pnpm build` has run, `workflow-shape.test.ts`, `cli-doc.test.ts`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the nine tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters route --exceeded=failure-path records the exceeded limit on the active run` fails on no `limitExceeded` row after exit 1
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `a routing exit 1 whose --exceeded is a step records no limitExceeded` fails on a router's exit 1 recording a limit
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant clears a recorded exceeded limit` fails on `limitExceeded` surviving the grant
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail writes the handover when the active run recorded an exceeded limit` fails on no handover without the flag
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail after a routing exit 1 writes no handover` fails on a handover written after a router's exit 1
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail names the step the run was in when no step number is given` fails on `state.lastStep` being named instead of the resume point
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail --post with no --step-number posts the comment naming the resume-point step and writes the failed labels` fails on `--post` being refused without `--step-number`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail derives ci-failed from the resume-point step title` fails on the cause staying unset with no `--step-title`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail reads the PR number from the run's rows when --pr is not given` fails on the failure output naming no PR

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Let `runs gate --wait` bound an exact-head gate
  - **UPDATE:** `runGate` in `.bkit/core/engine/commands/workflow/runs.ts`: `--wait`, `--budget-s` and `--interval-s` accepted with `--head` (and `--ci-selection-file`, `--branch`); a selected workflow still running when the budget ends exits 11; with `--file`, the first wait records `gateWaitStart` on a `workflow-meta` row, so a re-run after exit 81 spends only the rest of the budget.
  - **UPDATE:** `waitFor` in `.bkit/core/engine/commands/workflow/runs.ts`: with `--head`, poll the workflow `--ci-selection-file` selects on `--branch`, not `cfg.ciWorkflow` on `info?.baseRefName ?? DEV`.
  - **READ:** `waitLoop` in `.bkit/core/engine/commands/workflow/runs.ts`: exit 81 (`AGENT_WAIT`) when the host cannot block on sleep.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: `gateWaitStart` on the `workflow-meta` row.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the widened flags.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `runs gate --head=<sha> --ci-selection-file=<f> --branch=<b> --wait` polls the selected workflow on that branch to a verdict, exits 11 at budget or 81 when the host cannot sleep, `pnpm build` has run, `cli-doc.test.ts` passes, and the six tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --wait with --head polls until the selected workflow finishes` fails on `--wait` being refused without `--squash-of`
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --wait with --head exits 11 when the budget runs out` fails on the gate returning after one poll
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --wait with --head polls the --branch, not dev` fails on the poll asking for branch `dev`
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --wait with --head polls the selected workflow, not the configured one` fails on the poll asking for `cfg.ciWorkflow`
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --wait with --head exits 81 when the host cannot block on sleep` fails on the gate sleeping or exiting 11
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --wait with --head re-run after exit 81 spends only the rest of the first wait's budget` fails on the re-run starting a full new budget

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Print the plan route facts the plan workflow now counts or scans by eye
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: `tests plan-check` prints `reviewable: true` when every listed problem's `kind` is `format` or `stray` and `existence` is empty, else `reviewable: false`.
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: for `--workflow=plan`, `--final-return` adds the one-by-one suggestion itself when the `--summary-file` lists a question under its open-questions heading.
  - **UPDATE:** `spendCorrection` in `.bkit/core/engine/commands/workflow/counters.ts`: `counters correction --operation-file=<path>` derives the operation id from the file's content hash; exactly one of `--operation` and `--operation-file` is required.
  - **UPDATE:** `countersCommand` in `.bkit/core/engine/commands/workflow/counters.ts`: flag help for `--operation-file`.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: `reviewable`, the plan close suggestion and `--operation-file`.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the new flag.
  - **DONE WHEN:** `tests plan-check` prints `reviewable`, plan's `--final-return` carries the suggestion with no `--suggest`, `counters correction --operation-file` works without `--operation`, `pnpm build` has run, `cli-doc.test.ts` passes, and the six tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests plan-check prints reviewable when every problem is format or stray and existence is empty` fails on no `reviewable` field printed
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `tests plan-check prints reviewable false when an existence problem is listed` fails on `reviewable` absent or true
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close for plan adds the one-by-one suggestion when the summary lists open questions` fails on no suggestion printed without `--suggest`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close for plan adds no suggestion when the summary lists no open question` fails on a suggestion printed for a summary with none
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters correction --operation-file with two plan contents in one run exits 0 then 1, and the same content again replays without spending` fails on `--operation-file` being unknown
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters correction after the plan run closed counts in that run under a per-round scope` fails on `--operation-file` being unknown in the after-close round

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Record the close outputs so a push retry reads them back
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: the `workflow-done` row records `commentFile` and `finalReturn`.
  - **UPDATE:** `route` in `.bkit/core/engine/commands/workflow/status.ts`: print a `close` block with `commentFile` and `finalReturn` of the latest `workflow-done` row of the workflow.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `workflow-done` row fields and the `close` block.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** after `workflows close`, `status route` prints the comment file and the final return, `pnpm build` has run, and the two tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close records its comment file and final return on the workflow-done row` fails on the row carrying neither field
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints the close outputs of the latest workflow-done row` fails on no `close` block printed

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Evidence-backed `steps gate` checks the gate-box tasks name

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Evidence-backed `steps gate` checks for subagent and worktree boxes, with `steps finish` recording the invocation id
  - **UPDATE:** `finish` in `.bkit/core/engine/commands/workflow/steps.ts`: new `--invocation=<id>` writes that invocation id onto the `step-done` row it appends; a call with no `--invocation` writes no id (decision `910-steps-finish-records-invocation`).
  - **UPDATE:** `gateChecks` in `.bkit/core/engine/commands/workflow/steps.ts`: `--invocation=<id>` passes only when a `step-done` row in the active run carries that invocation id, written by `steps finish --invocation`; `--worktree` passes only when the cwd is the run's recorded worktree.
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: flag help for `finish --invocation` and the two `gate` checks.
  - **UPDATE:** `Step` in `.bkit/core/engine/ledgers/status.ts`: optional `invocation` field on the `step-done` row.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `step-done` row's `invocation` field, `steps finish --invocation` and the two `steps gate` checks.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the new flags.
  - **DONE WHEN:** `steps finish --invocation` writes the id onto the `step-done` row, `steps gate` has both checks and `--invocation` reads the id from that row, `pnpm build` has run, `cli-doc.test.ts` passes, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish --invocation writes the invocation id onto the step-done row` fails on the row carrying no `invocation` field
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps gate refuses an invocation id that no step-done row in the active run carries` fails on `--invocation` being unknown
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps gate refuses a worktree step when the cwd is not the run's worktree` fails on `--worktree` being unknown

<!-- bkit:task 9 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Engine-read inputs, the Failure Path text and the first gate boxes

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** State each MCP-written file's shape in the flag help that reads it
  - **UPDATE:** `parseComments` in `.bkit/core/engine/commands/workflow/issues.ts`: report the first entry's missing field.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: `workflows input --comments-file` help states the shape (oldest first; `author`, `body`, `createdAt`); a refusal names the missing field.
  - **UPDATE:** `locateCi` in `.bkit/core/engine/commands/workflow/runs.ts`: `--evidence-file` help states the shape (`request`, `run`, complete `jobs`, `complete: true`); a refusal names the missing field.
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file` for each of the five workflow files below.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the `ci-evidence.json` step points to the flag help instead of "normalized".
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the `issue-comments.json` fallback points to the flag help.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same.
  - **UPDATE:** `.bkit/instructions.md`: Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: the same.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: gh MCP fallback files.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the changed help.
  - **READ:** `docs/security.md`: § Untrusted Content.
  - **DONE WHEN:** each refusal names the missing field, all five workflows point to the flag help, `pnpm build` has run, `cli-doc.test.ts`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows input refuses a comments entry missing its body and names the field` fails on the generic "is not a list of comments" message
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs locate refuses an evidence file missing jobs and names the field` fails on no field named
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every file a gh MCP fallback writes is read by a flag whose help states its shape` fails on `ci-evidence.json` having no stated shape

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Print the no-issue warning from the engine
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: remove `--warning`; `--final-return` prints the no-issue warning as line 1 when the FID resolves no issue. `workflows start` keeps printing `noIssueWarning`.
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the failure message starts with the same warning for an issue-less run.
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file` for each of the five workflow files below.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: drop the `--warning` line from the close step and the "Line 1 of the final message = the no-issue warning" line from the Failure Path STOP lines.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the same.
  - **UPDATE:** `.bkit/instructions.md`: clause `workflow-final-warning` retired with a `retired` block; Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: the same.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total (Q4 answer B).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the case passing `--warning=No issue was found for this run.` asserts the derived warning.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the `close --warning` assertions (lines 2613, 2762) are replaced by the Task 11 audit.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § No issue.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the removed flag.
  - **DEPENDS ON:** 5, 8
  - **DONE WHEN:** no workflow passes `--warning` or carries the warning line, an issue-less run's close and failure output start with the warning, `pnpm build` has run, `cli-doc.test.ts`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the four tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close prints the no-issue warning first for an issue-less run` fails on no warning without the flag
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close prints no warning for a run with an issue` fails on a warning printed for an issue-backed FID
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail prints the no-issue warning for an issue-less run` fails on the failure message lacking the warning
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `no workflow passes the no-issue warning to workflows close` fails on the `--warning=` lines still in the close steps

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Failure Path and summary steps in all five workflows pass only what the engine cannot derive
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: `steps finish` with an `--artifact` whose header has a `Verdict:` line, and with no `--verdict` and no `--agent`, reads the verdict and `Failures:` from that header (`readHeader`, default verdict set); flag help says so.
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file` for each of the five workflow files below.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the Failure Path (`:95`) passes no `--step-number`, `--step-title`, `--sub-step` or `--pr` from memory and reads `--token` from the `lockToken` its `status route` prints; its STOP line reads `SUMMARY_VERDICT` from `status route`; the summary step's `steps finish` passes no `--verdict` or `--failures` and drops "Hold `verdict` as `SUMMARY_VERDICT`".
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same (`:95`, `:110`, `:463-467`).
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same (`:176`, `:1328-1332`).
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same (`:136`, `:746-750`).
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same (`:116`, `:124`, `:599-603`).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.ts`: `RUN_STATE` (added by Task 1) gains `SUMMARY_VERDICT` per workflow, sourced from its summary step's DONE row.
  - **UPDATE:** `.bkit/instructions.md`: clause `workflow-max-exceeded` and the Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: the same.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total (Q4 answer B).
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Failure Path call and the summary step's finish.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the changed help.
  - **DEPENDS ON:** 2, 5, 11
  - **DONE WHEN:** no Failure Path passes a remembered step, sub-step or PR, no summary step passes a held verdict, every `counters route` line whose exit 1 leads to the Failure Path carries `--file` and `--exceeded=failure-path`, `pnpm build` has run, `cli-doc.test.ts`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish reads the verdict and failures from an engine-written artifact header when no --verdict is given` fails on the step row recording no verdict
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `no Failure Path passes --max-exceeded or a remembered step number` fails on `--step-number=` still passed in the design and plan Failure Paths, or a Failure-Path-bound `counters route` line with no `--exceeded=failure-path`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `no workflow passes a held summary verdict to steps finish` fails on "--verdict={SUMMARY_VERDICT}"

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Gate-box audit, the gate-box rule and the auto workflow
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-auto.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: delete the boxes no command reads; each remaining box names its command.
  - **UPDATE:** `.bkit/instructions.md`: retire each `workflow-gate-*` clause this deletion leaves with no user, with a `retired` block (Q5 answer A, decision `1014-workflow-gate-blocks-retired-with-the-boxes`); Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total (Q4 answer B).
  - **CREATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-auto` table of deleted boxes.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the gate-box rule.
  - **DEPENDS ON:** 9
  - **DONE WHEN:** every `bkit-auto.md` box names a command, the instructions and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-auto gate boxes each name the command that checks them` fails on "Run context recovered" naming no command

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Build gate boxes
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: delete the boxes no command reads; each remaining box names its command (e.g. "Worktree ready" → `steps gate --worktree`).
  - **UPDATE:** `.bkit/instructions.md`: retire each `workflow-gate-*` clause left with no user, with a `retired` block (Q5 answer A); Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total (Q4 answer B).
  - **UPDATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-build` table.
  - **DEPENDS ON:** 9, 13
  - **DONE WHEN:** every `bkit-build.md` box names a command, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build gate boxes each name the command that checks them` fails on "Plan not revised" naming no command

<!-- bkit:task 14 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: The remaining gate boxes, then ship and debug held values

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Debug gate boxes
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-debug.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: delete the boxes no command reads; each remaining box names its command.
  - **UPDATE:** `.bkit/instructions.md`: retire each `workflow-gate-*` clause left with no user, with a `retired` block (Q5 answer A); Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total (Q4 answer B).
  - **UPDATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-debug` table.
  - **DEPENDS ON:** 9, 13
  - **DONE WHEN:** every `bkit-debug.md` box names a command, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug gate boxes each name the command that checks them` fails on a box naming no command

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Ship gate boxes
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-ship.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: delete the boxes no command reads; each remaining box names its command.
  - **UPDATE:** `.bkit/instructions.md`: retire each `workflow-gate-*` clause left with no user, with a `retired` block (Q5 answer A); Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total (Q4 answer B).
  - **UPDATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-ship` table.
  - **DEPENDS ON:** 9, 13
  - **DONE WHEN:** every `bkit-ship.md` box names a command, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship gate boxes each name the command that checks them` fails on a box naming no command

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Plan and design gate boxes
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-plan.md` and `bkit-design.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: delete the boxes no command reads; each remaining box names its command.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the same.
  - **UPDATE:** `.bkit/instructions.md`: retire each `workflow-gate-*` clause left with no user, with a `retired` block (Q5 answer A); Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: the same.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total (Q4 answer B).
  - **UPDATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-plan` and `bkit-design` tables.
  - **DEPENDS ON:** 9, 13
  - **DONE WHEN:** every box in both files names a command, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the two tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan gate boxes each name the command that checks them` fails on a box naming no command
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design gate boxes each name the command that checks them` fails on a box naming no command

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** Ship stores and reads its held values through the engine, with the resume test harness
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.ts`: `RUN_STATE` (added by Task 1) gains ship's coverage rows and `FEATURE_CODE_STATE` as step-sourced keys (Q2 answer A).
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-ship.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: `RECONCILE_NEXT`, `RECONCILE_REQUIRED`, `REVALIDATE_REASON`, `LIMIT_NEXT` set with `status meta --state` and cleared with `--clear-state`; `SHIP_OPENED_PR` read from `openedPr`; the Merge Question reads `LIMIT_NEXT`, its source (`routedFrom`) and `runtimeHeadless`, and the facts-file steps read `runtimeGithubCli`, from the `status route` they run; Steps 5 and 6 read the coverage rows and `FEATURE_CODE_STATE` from `status route`.
  - **UPDATE:** `.bkit/instructions.md`: Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total when it drops (Q4 answer B).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: assertions on the held-value prose follow the new lines.
  - **CREATE:** `.bkit/core/engine/audits/workflows/workflow-step-commands.ts`: `stepText` and `command`, moved from `debug-ci-evidence.integration.test.ts`, taking the workflow file name.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: imports `stepText` and `command` from `workflow-step-commands.ts`; its tests stay green.
  - **CREATE:** `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts`: per workflow, a table of the steps that set a run-state key; for each, the command lines that step carries (extracted from the workflow file with `workflow-step-commands.ts`) run against the built CLI in a fresh temp consumer, then `status resume` in a new process, asserting the `number` and `state` an uninterrupted run reaches. This task adds the ship table.
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the ship row of run-state keys.
  - **DEPENDS ON:** 3, 16
  - **DONE WHEN:** every ship step that routes on a held value runs `status route` or `status resume` first, `pnpm build` runs before `pnpm test:integration`, `debug-ci-evidence.integration.test.ts`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the five tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship sets run-state keys only through status meta` fails on "set `RECONCILE_NEXT`" prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship routes on run-state keys only in steps that print them` fails on the Merge Question routing on `LIMIT_NEXT` with no `status route`
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship Merge Question reads its return step and headless flag from status route` fails on "(`LIMIT_NEXT` held)"
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship reads coverage rows and FEATURE_CODE_STATE from status route` fails on Steps 5 and 6 reading the coverage rows by eye
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `ship resumes after each step that sets run state and reaches the same next step` fails on `LIMIT_NEXT` printing null after a resume, because the extracted ship lines set no key

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Debug stores its loop values and bounds its gate wait through the engine
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-debug.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the Loop Question records `LOOP_POINT`, `LOOP_LIMIT`, `LOOP_ATTEMPT`, `LOOP_MAX`, `LOOP_ASK` and `LOOP_ARTIFACT` as `--field=` values of its `owner-pause` row and reads them back from `status resume`; `DIAGNOSE_MODE` set with `status meta --state`; the exact-head verify step runs `runs gate --wait --head --ci-selection-file --branch --file`, routes exit 11 to the Failure Path and exit 81 to "end the turn, then re-run this block"; the two `prs transport-row --kind=fallback` lines (`:390`, `:784`) carry the flags the verb requires.
  - **UPDATE:** `.bkit/instructions.md`: Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total when it drops (Q4 answer B).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts`: the debug table.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the debug row of run-state keys.
  - **DEPENDS ON:** 3, 6, 15, 18
  - **DONE WHEN:** no debug step holds a loop value across an owner turn or counts gate polls, `pnpm build` runs before `pnpm test:integration`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the five tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug sets run-state keys only through status meta` fails on "hold `DIAGNOSE_MODE`" prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug routes on run-state keys only in steps that print them` fails on `LOOP_ATTEMPT` read with no `status resume`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug Loop Question records its point and limit on the owner pause` fails on the `owner-pause` row carrying only `reason=loop`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug waits for the exact-head gate with runs gate --wait` fails on "at most six turns"
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `debug resumes after each step that sets run state and reaches the same next step` fails on the Loop Question's `pause.fields` missing after a resume

<!-- bkit:task 19 end -->

<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Build, plan and design held values, shared headers, then docs and mirrors

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** Build enters each step from a recorded route
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-build.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the steps marked "Run only if ... routed here" read `routedFrom` from `status route`; `CONVERTED` set with `status meta --state`; the routes at `:1351` and `:1367` read `SUMMARY_VERDICT` from `status route`; the test exception is committed with `ledgers commit --path=<plan> --mode=commit`, routing on its printed result (`committed` or `nothing-to-commit`) instead of a held "written this pause" flag; a push retry after close reads the comment file and final return from the `close` block of `status route`.
  - **UPDATE:** `.bkit/instructions.md`: Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total when it drops (Q4 answer B).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts`: the build table.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the build row of run-state keys.
  - **DEPENDS ON:** 3, 8, 12, 14, 18
  - **DONE WHEN:** no build step is entered on a value only memory holds, `pnpm build` runs before `pnpm test:integration`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the six tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build sets run-state keys only through status meta` fails on "hold `CONVERTED`" prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build routes on run-state keys only in steps that print them` fails on a step routing on `CONVERTED` with no `status route`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build enters no step on a value not being held` fails on "Run only if ... routed here" with no printed route
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build reads the close outputs after a push retry from status route` fails on the push retry reusing a held comment file
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build commits a test exception with no held flag` fails on "written this pause" held in memory
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `build resumes after each step that sets run state and reaches the same next step` fails on `CONVERTED` printing null after a resume

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** Plan stores its held values and bounds its retries through the engine, after close too
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-plan.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: `REVIEW_PLAN` and `REVIEW_CHECK` read from `status route`; each "second exit 1" route becomes `counters correction --operation-file=<checked plan file> --scope=<check> --limit=1` (scopes `plan-generate-check`, `plan-update-check`, and `plan-answers-check:{UPDATE_INVOCATION}` per after-close round), with `replayed: true` routed to the Failure Path; Steps 3 and 4 route on the printed `reviewable` instead of scanning problem kinds (`:289`); the block to re-run after exit 81 set with `status meta --state`; Step 5 and Step 8's "Run only if" (`:470`, `:485`) read `SUMMARY_VERDICT` from `status route`; the close step drops the hand-written `--suggest` line (`:491`); the after-close owner-answers round (`:527-562`) reads its run values from `status route` (`runActive: false`) and commits with `ledgers commit --path --mode=commit`.
  - **UPDATE:** `.bkit/instructions.md`: Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total when it drops (Q4 answer B).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the `second exit 1` assertions (lines 2159, 2162, 2187) follow the `counters correction` route.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts`: the plan table.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the plan row of run-state keys.
  - **DEPENDS ON:** 3, 7, 12, 17, 18
  - **DONE WHEN:** no plan step holds a value across steps or counts its own retries, `pnpm build` runs before `pnpm test:integration`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the eight tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan sets run-state keys only through status meta` fails on the exit-81 re-run block held in memory
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan routes on run-state keys only in steps that print them` fails on `REVIEW_PLAN` read with no `status route`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan bounds each plan-check retry, after close too, with counters correction --operation-file` fails on "second exit 1"
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan routes the plan check on the printed reviewable field` fails on the "every `kind` is" scan
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan leaves the open-question suggestion to workflows close` fails on the hand-written `--suggest=` line
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan after-close round reads its run values from status route` fails on the round using values held past the hard stop
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan commits after-close answers with ledgers commit` fails on a hand `git commit` in the round
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `plan resumes after each step that sets run state and reaches the same next step` fails on the exit-81 re-run block missing after a resume

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** Design stores its held values and its Grill answers through the engine
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file bkit-design.md`.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: `REVIEW_SPIKE`, and `SUMMARY_VERDICT` at `:534`, `:551` and `:584`, read from `status route`; `LOCK_TOKEN` read from `lockToken`; Step 11's `steps finish` records the number of parsed plans with `--field=plans={count}`, and Step 12 reads it back as `PLANS` from a `status route` it runs before `workflows close`, so `NEXT` is plan for 0 or 1 and none for 2 or more; the Grill reads its turn from `pause.turn`, appends each turn's answers to `docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md` before the next turn, and a resumed Grill reads earlier answers back from that file; the after-close owner answers (`:652`) are committed with `ledgers commit --path --mode=commit`.
  - **UPDATE:** `.bkit/instructions.md`: Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total when it drops (Q4 answer B).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts`: the design table.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the design row of run-state keys.
  - **DEPENDS ON:** 3, 12, 17, 18
  - **DONE WHEN:** no design step holds a value across steps or turns, `pnpm build` runs before `pnpm test:integration`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the eight tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design sets run-state keys only through status meta` fails on "hold `REVIEW_SPIKE`" prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design routes on run-state keys only in steps that print them` fails on `LOCK_TOKEN` used with no `status route`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design Grill reads its turn from status route` fails on "turn `{k}`" counted by the orchestrator
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design Grill appends each turn's answers to design-grill-{RUN}.md before the next turn` fails on the answers written only at the end of the Grill
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design resumed Grill reads earlier answers back from design-grill-{RUN}.md` fails on a resumed Grill with no read of earlier answers
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design commits after-close answers with ledgers commit` fails on a hand `git commit` after close
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design records PLANS at Step 11 and reads it back in Step 12` fails on Step 11 recording no `plans` field and Step 12 routing on a remembered `PLANS`
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `design resumes after each step that sets run state and reaches the same next step` fails on `REVIEW_SPIKE`, or `PLANS` in Step 12, printing null after a resume

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** Shared headers: the gh fallback routed on printed values
  - **READ:** `.bkit/instructions.md`: `pnpm instructions:show --file` for each of the five workflow files below.
  - **UPDATE:** `.bkit/instructions.md`: clause `workflow-gh-fallback` (`:2932`) replaces "Max 1 transition per run" and the by-eye `runtimeGithubCli` read with "use the MCP tools when `status route` prints `runtimeGithubCli: false` or `transportFallback: true`; `prs transport-row` records the first switch once per run", with a `retired` block; Local Instructions entries of the edited lines; report, then `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the header's `gh` fallback line follows the clause.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same.
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: the `status resume` verb's `use` label changes from `by-hand` to `workflow`.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: re-rendered after its diff is reviewed.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: the same.
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: the same.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `workflows` ceiling lowered to the printed total when it drops (Q4 answer B).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: the `Max 1 transition per run` assertion (line 271) follows the new clause.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts`: the identical fallback line (`:132-145`) follows the new clause.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the once-per-run transport record.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` for the changed label.
  - **DEPENDS ON:** 2, 4, 18, 19, 20, 21, 22
  - **DONE WHEN:** no header counts switches or reads `runtimeGithubCli` by eye, `pnpm build` has run, `cli-doc.test.ts`, `ship-invariants.test.ts`, `runtime-prose-audit.test.ts`, the instructions, render and text-ceiling tests pass, `pnpm bkit:text:ceiling check` exits 0, and the two tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every workflow header routes the gh fallback on transportFallback instead of counting switches` fails on "Max 1 transition per run"
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every workflow header reads runtimeGithubCli from status route` fails on the header reading `runtimeGithubCli` from a status row by eye

<!-- bkit:task 23 end -->

<!-- bkit:task 24 start -->

- [ ] **TASK 24:** Test-coverage doc, rebuild, regenerate docs and mirrors, and a dogfood run
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **UPDATE:** `docs/testing.md`: § Deterministic bookkeeping test coverage lists the resume test and the gate-box audit.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` after `pnpm build` leaves no diff.
  - **READ:** `docs/security.md`: § Word ceiling update.
  - **DEPENDS ON:** 23
  - **DONE WHEN:** `pnpm build` has run, `pnpm bkit:generate` leaves no diff on a second run, `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors, `pnpm bkit:text:ceiling check` exits 0 with no raise, `bkit check` reports no drift, and a dogfood run (`node dist/cli.js` on a fresh scratch consumer: `status meta --state`, `status resume`, `transport-row` twice, `workflows fail` after a `counters route --exceeded=failure-path` exit 1) shows the rows and output on disk that the Manual Verification steps describe.
  - **TEST FIRST:** n/a — docs, rebuild, generated docs, re-rendered mirrors and a dogfood run; no behaviour change.

<!-- bkit:task 24 end -->

<!-- bkit:group 6 end -->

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
- [ ] **Test Synchronization:** the `UPDATE` rows of `Supersession Inventory` (`workflows.test.ts`, `counters.test.ts`, `workflow-shape.test.ts`, `ship-invariants.test.ts`, `runtime-prose-audit.test.ts`, `debug-ci-evidence.integration.test.ts`, the five `bkit-*.none.txt` render snapshots) pass with the new wording, and `instructions-coverage.test.ts`, `instructions.test.ts`, `cli-doc.test.ts` and `agent-text-ceiling.test.ts` pass.
- [ ] **Build Configuration:** test files stay out of `dist/` (`tsconfig` excludes `*.test.ts`); `pnpm build` output has no test file, and `workflow-step-commands.ts` (an audit helper under `.bkit/core/engine/audits/`) is not imported by any shipped module.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/*.test.ts`, `.bkit/core/engine/ledgers/status.test.ts`, `.bkit/core/engine/audits/workflows/*.test.ts`):** `pnpm test` covers Tasks 1-23; each test builds its own temp status file.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass, including `held-state-resume.integration.test.ts`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer (`pnpm build`, then `node dist/cli.js`), start a ship run, run `status meta --state=LIMIT_NEXT=9`, and confirm `status resume` in a new shell prints `state.LIMIT_NEXT: 9`.
- [ ] **Step 2:** Record two `transport-row --kind=fallback` rows in one run and confirm the second exits 0 with no second row written, and `status route` prints `transportFallback: true`.
- [ ] **Step 3:** Run `counters route` past a limit with `--file` and `--exceeded=failure-path`, then `workflows fail` with no `--max-exceeded`, and confirm the handover is written.
- [ ] **Step 4:** Read `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md` and confirm each deleted box had no command reading it.

<!-- bkit:end -->
