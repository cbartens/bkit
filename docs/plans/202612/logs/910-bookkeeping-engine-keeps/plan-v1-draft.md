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
| 1. Values | `DEBUG_MODE`, `CI_REPRODUCED`, `CI_FIX_DONE` (`status route --prompt-file`); `RUNTIME_HEADLESS` printed at debug Step 2 and design Step 3; ship records `--opened-pr` via `status meta` | ship `SHIP_OPENED_PR` (read back from memory at Step 2 sub-step 5), `RECONCILE_NEXT`, `RECONCILE_REQUIRED`, `REVALIDATE_REASON`, `LIMIT_NEXT`, Merge Question source, `RUNTIME_HEADLESS` at the Merge Question; debug `LOOP_POINT`, `LOOP_LIMIT`, `LOOP_ATTEMPT`, `LOOP_MAX`, `LOOP_ASK`, `LOOP_ARTIFACT` across the Loop Question's owner turn, `DIAGNOSE_MODE`; build "only if routed here" entries, `CONVERTED`, test exception written this pause, close outputs across a push retry; plan `REVIEW_PLAN`, `REVIEW_CHECK`, the block to re-run after exit 81, values held past the hard stop; design `REVIEW_SPIKE`, `SUMMARY_VERDICT`, `LOCK_TOKEN`, Grill turn and answers; every workflow's no-issue warning text |
| 2. Counts | debug CI turn-loop attempts (`runs handoff` derives them, #860) | plan "second exit 1" (3 places); debug exact-head gate poll "at most six turns"; "Max 1 transition per run" (all five headers); Grill turn number |
| 3. Gate boxes | `steps gate` blocks: design 4, plan 4, build 5, debug 6, ship 8, auto 2 | 281 boxes: build 89, debug 57, ship 54, design 39, plan 35, auto 7 |
| 4. Failure Path | `--stderr-file` names `{workflow}-stderr.md` and the engine keeps 20 lines | `--max-exceeded` "only when a `counters route` exit 1 sent the run here" (build, debug, ship; clause `workflow-max-exceeded`); `--step-number` / `--step-title` / `--sub-step` from memory, with no rule for a failure inside a pause, the Failure Path or a header duty |
| 5. `gh` missing | ship facts files carry their shape (`ship-entry-facts.json`, `ship-gate-facts.json`); `gh` missing, unauthenticated (exit 4) or HTTP 403 already exits 80 (`ghUnavailable` in `.bkit/core/engine/commands/lib.ts`) | `issue-comments.json` shape not given; debug `ci-evidence.json` "normalized" with no shape; `runtimeGithubCli` read from a status row by eye in 4 ship steps |
| 6. Smaller | — | `status resume` run by no numbered step; ship coverage rows read by eye (left to #982, Q2); owner answers after close committed by hand (plan, design) |

`--header=From={...}` (`bkit-build.md:152` in the issue) no longer exists: the Decision Pause header lists the `From:` values and maps each to `FROM_STEP` inline (`bkit-build.md:200`, `:294`), so it needs no task.

**Related Issues:**

- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (OPEN) — https://github.com/cbartens/bkit/issues/910
- #860 — Move deterministic bookkeeping and safe recovery into the engine (CLOSED) — https://github.com/cbartens/bkit/issues/860
- #905 — Feature: Model-independent orchestrators (CLOSED) — https://github.com/cbartens/bkit/issues/905
- #908 — Design Grill: an agent prepares the interview, the orchestrator relays (CLOSED) — https://github.com/cbartens/bkit/issues/908
- #958 — Feature: Let agents write their records and the engine verify them (CLOSED) — https://github.com/cbartens/bkit/issues/958
- #964 — Tech debt review (OPEN) — https://github.com/cbartens/bkit/issues/964
- #1014 — Engine fills in what agents copy, count, hand-write or tick (OPEN) — https://github.com/cbartens/bkit/issues/1014
- #753 — Area: Workflow engine, dispatch and resume (CLOSED) — https://github.com/cbartens/bkit/issues/753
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

⚠️ MISSING: no design doc, no issue Narrative and no audit report — human must provide before plan proceeds

### Success Criteria

- No step routes on a value that exists only in the orchestrator's memory. Each such value is printed by a command in the step that tests it.
- No step asks the orchestrator to count its own attempts. A command returns the count or refuses the extra attempt.
- Every gate box is either checked by a command or gone (see Open questions).
- `workflows fail` needs no input the orchestrator has to remember.
- When `gh` is missing, each file the orchestrator writes by hand has its shape written down, or a command takes the MCP output and writes the file.
- For each workflow, a test resumes a run after every step that sets one of the values in group 1 and reaches the same next step.

### Process Sketch

- **WHEN** ship's merge step uses up its attempts **→ THEN** the run records where `Try again` returns to with `status meta --state`, records the owner pause, and asks the Merge Question.
- **WHEN** the owner answers in a new session **→ THEN** `status resume` prints the open pause and the recorded return step, and the run returns to the same step an uninterrupted run would.
- **IF** the status file was written before the upgrade **→ THEN** every run-state key prints as null and the resume point is unchanged.
- **IF** a step sets an unregistered key or a value outside its allowed set **→ THEN** `status meta` exits 2 and writes nothing.
- **IF** a second `gh`-to-MCP switch or a second failed plan check happens, or an exact-head gate still runs when its wait budget ends **→ THEN** the command refuses it and the step routes to the Failure Path.
- **IF** the run fails inside a pause, the Failure Path or a header duty **→ THEN** `workflows fail` names the step the run was in and writes the handover when a recorded limit sent it there.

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
| The open owner pause is answered | The `owner-answer` row closes it; `status resume` prints `pause: null`. |
| A second `transport-row --kind=fallback` in the same run | Refused with exit 1 naming the first switch; no row is written. |
| A fallback row in a new run after a finished one | Accepted: the limit is per run. |
| The same plan check fails a second time in one run | `counters correction --limit=1` for that check's scope exits 1; the step routes to the Failure Path. |
| The exact-head gate's selected workflow still runs when `runs gate --wait` ends its budget | Exit 11; the step routes to the Failure Path. |
| `counters route` exits 1 and the run then enters the Failure Path | `workflows fail` writes the handover with no `--max-exceeded` flag. |
| `counters grant` after an exceeded limit | The recorded exceeded limit is cleared; a later unrelated failure writes no limit handover. |
| A failure inside the Decision Pause, the Failure Path or a header duty | `workflows fail` names the step the run was in, read from the run's resume point, when no `--step-number` is given. |
| `gh` is installed but not authenticated | Already handled: `ghUnavailable` in `.bkit/core/engine/commands/lib.ts` treats `gh` exit 4 and HTTP 403 as unavailable, so `gh`-calling verbs exit 80; no change. |
| An MCP-written comments file has an entry with no body | `workflows input` refuses it and names the missing field. |
| An MCP-written CI evidence file has no jobs list | `runs locate` refuses it and names the missing field. |
| An issue-less run closes or fails | `workflows close` and `workflows fail` print the no-issue warning as line 1; a run with an issue prints none. |

### Derived Test Matrix

All rows run offline. Integration rows run the built CLI on a real temporary consumer filesystem, with no mock of the status file or the lock file; `gh` is the reusable stub in `tests/fixtures/gh/`, because the live GitHub tier does not apply (`docs/testing.md` § Tiers this project has).

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| status meta --state records a registered key on the workflow-meta row | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| status meta refuses an unregistered state key | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| status meta refuses a value outside the key's allowed values | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| status meta --clear-state sets the key to null | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| status meta refuses a state key with no active run | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| every run-state key declares its workflow, source and allowed values | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| status route prints each registered state key of the active run | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status resume prints the same state block as status route | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| state from a finished run does not reach a new run | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route prints runtimeHeadless and runtimeGithubCli from the runtime-resolved row | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route prints a step-sourced key from the latest DONE row of its step | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status resume reads a status file written before the upgrade with every state key null | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status route prints the lock token of the lock this workflow and feature hold | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| status resume prints the open owner pause with its fields | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| an owner-answer row closes the open pause | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| status route counts this run's owner pauses of one reason as the turn | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| transport-row refuses a second fallback row in the active run | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` | 4 |
| transport-row accepts a fallback in a new run after a finished one | Unit | `.bkit/core/engine/commands/workflow/prs.test.ts` | 4 |
| counters route records the exceeded limit on the active run | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 5 |
| counters grant clears a recorded exceeded limit | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 5 |
| workflows fail writes the handover when the active run recorded an exceeded limit | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| workflows fail names the step the run was in when no step number is given | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| no Failure Path passes --max-exceeded or a remembered step number | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| runs gate --wait with --head polls until the selected workflow finishes | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| runs gate --wait with --head exits 11 when the budget runs out | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 6 |
| workflows input refuses a comments entry missing its body and names the field | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| runs locate refuses an evidence file missing jobs and names the field | Unit | `.bkit/core/engine/commands/workflow/runs.test.ts` | 7 |
| every file a gh MCP fallback writes is read by a flag whose help states its shape | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| workflows close prints the no-issue warning first for an issue-less run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| workflows close prints no warning for a run with an issue | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| workflows fail prints the no-issue warning for an issue-less run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| no workflow passes the no-issue warning to workflows close | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| bkit-ship sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| bkit-ship routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| bkit-ship Merge Question reads its return step and headless flag from status route | Unit | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | 9 |
| bkit-debug sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| bkit-debug routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| bkit-debug Loop Question records its point and limit on the owner pause | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| bkit-debug waits for the exact-head gate with runs gate --wait | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| bkit-build sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| bkit-build routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| bkit-build enters no step on a value not being held | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 11 |
| bkit-plan sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| bkit-plan routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| bkit-plan bounds each plan-check retry with counters correction | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| bkit-design sets run-state keys only through status meta | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| bkit-design routes on run-state keys only in steps that print them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| bkit-design Grill reads its turn from status route | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 12 |
| every workflow runs status resume in a numbered step | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| every workflow header names the transport-row refusal instead of counting switches | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 13 |
| bkit-auto gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 14 |
| steps gate refuses a step whose subagent has no finished invocation row | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 14 |
| steps gate refuses a worktree step when the cwd is not the run's worktree | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 14 |
| bkit-build gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| bkit-debug gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 16 |
| bkit-ship gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 17 |
| bkit-plan gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |
| bkit-design gate boxes each name the command that checks them | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 18 |
| design resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 19 |
| plan resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 19 |
| build resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 19 |
| debug resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 19 |
| ship resumes after each step that sets run state and reaches the same next step | Integration | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | 19 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit status meta` | Adds `--state=KEY=VALUE` (repeatable) and `--clear-state=KEY`; keys come from a new per-workflow registry `RUN_STATE` in `step-table.ts` and are written as top-level camelCase fields (e.g. `LIMIT_NEXT` → `limitNext`) on the existing `workflow-meta` row | The five workflow files | Additive; no new row type, so an old status file folds unchanged and prints every key as null. |
| `bkit status route` / `bkit status resume` | Print a `state` block (every registered key of the active run, null when unset) and a `pause` block (`reason`, `fields`, `turn`) | Every workflow step that routes on a held value | Additive output keys. `lockToken` is read from the lock file and printed, never written to `status.jsonl`. |
| `bkit prs transport-row --kind=fallback` | Exit 1 and no row when the active run already has a `transport-fallback` row | Clause `workflow-gh-fallback` in all five headers | Behaviour change that enforces the stated "Max 1 transition per run". |
| `bkit counters route` | On exit 1 with `--file`, also appends a `workflow-meta` row with `limitExceeded: {name, point}`; `counters grant` clears it | build, debug, ship loops | Additive field on an existing row type. |
| `bkit workflows fail` | `--max-exceeded` removed (derived from `limitExceeded`); `--step-number` / `--step-title` default to the run's resume point; prints the no-issue warning for an issue-less run | build, debug, ship Failure Paths; clause `workflow-max-exceeded` | **Breaking flag removal.** Installed workflow text and the engine ship together through `bkit upgrade`, so no consumer workflow keeps passing the flag; no migration (`.agents/rules.md` § bkit migrations: agent-read text only). |
| `bkit workflows close` | `--warning` removed; the engine prints the no-issue warning as line 1 of `--final-return` when the FID has no issue | Close steps of all five workflows | **Breaking flag removal**, shipped with the workflow text in the same change; open failure row `workflows-no-issue-warning-flag-inside-issue-only-block` becomes moot. |
| `bkit runs gate --wait` | Accepted with `--head` (today only with `--squash-of`) | debug exact-head verify step | Additive. |
| `bkit workflows input --comments-file`, `bkit runs locate --evidence-file` | Flag help states the file shape; a refusal names the missing field | gh MCP fallback steps (plan, design, build, debug) | Exit codes unchanged; message text only. |
| `bkit steps gate` | New `--invocation=<id>` (the subagent's invocation has a finished row) and `--worktree` (cwd is the run's worktree) checks | Gate blocks of build, debug, ship, plan, design | Additive flags. |
| Workflow gate checklists | Boxes no command reads are deleted; every remaining box names its checking command | Owners reading gate blocks | Owner decision 2026-11-17; the deleted-box list is written to `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md` for the wave-end post. |
| New names | Registry `RUN_STATE`; row fields `limitExceeded`, `limitNext`, `reconcileNext`, `reconcileRequired`, `revalidateReason`, `converted`, `diagnoseMode`, `routedFrom`; test file `held-state-resume.integration.test.ts` | — | Field names follow the existing camelCase meta fields (`debugMode`, `pushMode`, `openedPr`). |

**Sensitive-file changes:**

- `scripts/gate/bkit-text-ceiling.json`: Task 20 runs `pnpm bkit:text:ceiling lower`, which rewrites the `workflows` (and, if it changed, `prompts`) ceiling down to the new total after the gate-box deletions. A total above the ceiling is never raised by the build: the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` himself (`docs/security.md` § Word ceiling update).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Six success criteria:** The issue lists six success criteria, and the plan format allows at most five. The plan copies the issue's six word for word because it must not invent or merge them; you decide whether that stands.
  - A) Keep all six as the issue wrote them — the plan is one row over the format's cap, but no criterion is reworded.
  - B) Merge the `gh`-missing criterion into the first one — meets the cap, but rewrites your wording.
  - Recommended: A) — the word-for-word rule protects your intent; the cap exists to stop invented criteria, and none are invented here (`Decision order` step 1).
  - Default if unanswered: the plan assumes A.
- **Q2 — Overlap with open sibling issues:** Five open issues change some of the same workflow lines: #982 adds `bkit branches reuse` to read ship's coverage rows, #1003 has the merge gate print the next step, #1005 has close and pull-request steps print their route, #1013 has the engine read test verdicts, and #1000 has one command decide each build fix-loop round. This plan stores every held value now; the question is which reads to leave to those issues.
  - A) Move every held value here, including the coverage-row read — #910 meets all its criteria alone, but #982 would later delete the reader this plan adds.
  - B) Move every held value here except the ship coverage-row read and `FEATURE_CODE_STATE` comparison, which stay for #982 — no reader is built twice; ship Steps 5 and 6 keep one by-eye read until #982 lands.
  - C) Also leave the merge-gate values to #1003 and the debug loop values to #1013 — the smallest plan, but #910's first criterion then depends on two other issues landing.
  - Recommended: B) — #982's design already owns that exact read, so building a second reader breaks `Improve over duplicate` (`Decision order` step 2); the other siblings print values this plan stores, so they build on it instead of competing.
  - Default if unanswered: the plan assumes B.
- **Q3 — Grill turn counter without #908:** Your 2026-11-17 assumption kept the Design Grill counters with #908, and #908 was closed as not planned on 2026-12-01. The 2026-12-04 fold-in (N7) already brings the Grill's interview answers here, but not the turn counter.
  - A) Pull the turn counter in: `status route` counts the run's Grill owner pauses, and each answer is appended to the Grill's answers file in the run's log folder — the Grill then survives a resume like every other step.
  - B) Leave the turn counter out and file a new issue — the Grill keeps one memory-held count, so criterion 2 is not met for design.
  - Recommended: A) — the counter has one right answer, the work is one test and a few lines, and #908 no longer exists to take it (`Decision order` step 5, goal `Engine over agents`).
  - Default if unanswered: the plan assumes A.
- **Assumption [check this first]:** A run-state field set on a `workflow-meta` row stays inside its run: the fold in `readRuns` merges meta rows onto the run whose `IN_PROGRESS` row precedes them, so a key set in run 1 is null in run 2 → if the fold carries meta fields into the next run, a finished run's `LIMIT_NEXT` or `LOOP_POINT` would route a new run to the wrong step. Task 2's test `state from a finished run does not reach a new run` checks it before any workflow edit.
- **Assumption [check this first]:** The `runs gate --wait` loop that `--squash-of` uses today can also poll an exact-head gate with `--ci-selection-file`, because each poll only reads run state through `gh` → if the selection check needs a call that is unsafe to repeat, Task 6 needs a separate wait helper, and the debug step keeps a bounded turn loop through `runs handoff`.
- **Assumption:** Whether a run has an issue follows from its FID (`trackerTarget`, the same lookup `workflows close --final-return` uses for the issue link) → if an issue-shaped FID ever resolved no issue, the no-issue warning would be missed; Task 8's tests cover both FID shapes.
- **Assumption:** `counters correction --scope=<check> --limit=1` gives each plan check one retry per run, and a resumed run keeps the spent retry → if two checks shared a scope name they would share one retry; Task 12 names a distinct scope per check (`plan-generate-check`, `plan-update-check`, `plan-answers-check`).
- **Assumption:** `counters route` is called with `--file` at every limit that can send a run to the Failure Path → a `counters route` call without `--file` records no `limitExceeded`, and `workflows fail` would miss the handover; Task 5's audit test checks every Failure-Path-bound `counters route` line.
- **Assumption:** The gate-box deletions shrink the workflow text overall → if the new commands outweigh them, `bkit:text:ceiling check` fails and the owner runs `update` himself (the build never raises a ceiling).

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (not taken):** add only `status meta --state` and print it from `status route`, and leave counts, gate boxes, Failure Path inputs and MCP file shapes as written. It leaves out criteria 2-5, and it gives up the gate-box clean-up the owner decided. The owner settled the scope in decision `910-v63-includes-all-four-bookkeeping-pieces` (2026-11-27: all four pieces), so the plan takes the full scope (`Decision order` step 1, owner decision).
2. **A new `run-state` row type with its own verb** — rejected: the owner's working assumption puts new facts on existing rows, and `workflow-meta` already merges fields onto the run (`Decision order` step 2, decision `910-run-state-fields-on-workflow-meta-rows`).
3. **A JSON file per run in the session folder** — rejected: the session folder is deleted when the run ends and is not committed, so a resume in a new session could not read it; `status.jsonl` is already the committed run record (`Decision order` step 3, `.bkit/core/.bkit/workflows.md` § Status).
4. **A new retry counter inside `tests plan-check`** — rejected: `counters correction --scope --limit` already spends and refuses a bounded retry per scope in the active run (`Decision order` step 2, `Improve over duplicate`).
5. **Counting exact-head gate polls through `runs handoff`** — rejected: handoff derives retrigger and reconcile actions for CI waits, which an exact-head gate must never take; one blocking `runs gate --wait` call has fewer moving parts (`Decision order` step 5, goal `Engine over agents`).
6. **Engine verbs that take raw MCP responses and write the files** — rejected for this plan: MCP response shapes differ by server and version, while the engine already parses and validates each file; stating the shape in flag help and naming the missing field gives the same result with no per-server adapter (`Decision order` step 5, decision `910-mcp-input-file-shapes-in-flag-help`).
7. **Keep unread gate boxes as a reading aid** — rejected by the owner (2026-11-17); a workflow-shape audit enforces it (`Decision order` step 1 and goal `Checks over instructions`, decision `910-gate-boxes-name-their-checking-command`).
8. **Future phase:** once #1004's `workflows begin` lands, Step 1's `status resume` call can move into it; recorded in deferral `1004-engine-persisted-held-values-across-later-steps`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| the calls that need judgment (the other sub-issues of the parent) | `Exempt`: issue #910 § Constraints and non-goals declares it; this plan moves only values with one right answer. Deferral `910-judgement-calls-out-of-scope`. | The other sub-issues of the parent #905; no work in this plan. |
| the recovery wording #860 rewrites | `Exempt`: issue #910 § Constraints and non-goals declares it; the Failures, Bounded correction and Recovery precedence header bullets stay as they are. Deferral `910-860-recovery-wording-out-of-scope`. | #860 (closed; its wording is final). |
| The ship coverage-row read and `FEATURE_CODE_STATE` comparison in `bkit-ship.md` Steps 5 and 6 | `Exempt` under Q2 default B: #982's design adds `bkit branches reuse` for exactly this read. Deferral `910-ship-coverage-row-reuse-left-to-982`. | #982 |
| The Design Grill turn counter (owner assumption 2026-11-17: "stay with #908") | `pulled in`: Q3 default A; `Derived Test Matrix` row "bkit-design Grill reads its turn from status route" needs it, because #908 closed not planned. | Task 3 (engine count) and Task 12 (design text). |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Merge gate prints `next`, `limitNext`, `reconcileRequired`, `revalidateReason` | #1003 | Task 9 (ship values) | Keep separate; #1003 can print from the run-state fields this plan stores. |
| Close and pull-request steps print their route; debug `status route --next` loop values | #1005 | Tasks 8, 9, 10 | Keep separate; needs its own design (label `bkit:design`). |
| Engine reads the test verdict and routes the round | #1013 | Task 10 (debug loop values) | Keep separate; it builds on `pause.fields` from Task 3. |
| One engine command decides each build fix-loop round | #1000 | Task 11 ("only if routed here" entries) | Keep separate; its plan is approved, and Task 11 touches only the entry route, not the loop decision. |
| Engine fills in what agents copy, count, hand-write or tick | #1014 | Tasks 14-18 (gate boxes) | This plan delivers #1014's gate-box criterion; needs a human decision to mark that part of #1014 done. |
| One start command for Step 1 of every workflow | #1004 | Task 13 (`status resume` in a numbered step) | Keep separate; `workflows begin` can absorb the call later. |
| Values the orchestrator holds in memory move to the engine | `docs/deferrals.jsonl` `958-orchestrator-held-values-move-to-engine` | Tasks 1-3, 9-12 | Covered by this plan; a human closes the row once it lands. |
| Engine-persisted held values across later steps | `docs/deferrals.jsonl` `1004-engine-persisted-held-values-across-later-steps` | Tasks 1-3 | Covered by this plan; a human closes the row once it lands. |
| No-issue `--warning` line sits inside an issue-only block | `docs/failures.jsonl` `workflows-no-issue-warning-flag-inside-issue-only-block` | Task 8 | Resolved by Task 8 removing the flag; a human closes the row once it lands. |
| Periodic transport-fallback frequency analysis | `docs/deferrals.jsonl` `341-periodic-transport-fallback-frequency-analysis` | Task 4 | Keep deferred; an analysis pass, not bookkeeping. |

## Security & Privacy

- [ ] **New API Route** — not applicable: no network route.
- [ ] **New DB Table/Column** — not applicable: no database; new fields go on an existing `status.jsonl` row type.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — applies: `status meta --state` validates each key and value against the `RUN_STATE` registry before writing (Task 1), and the MCP-written files (`issue-comments.json`, `ci-evidence.json`) hold untrusted tracker and CI text that the engine parses as data and refuses field by field (Task 7, `docs/security.md` § Untrusted Content).
- [ ] **PII** — applies: owner answers stay out of `status.jsonl` (the `owner-answer` row stores only the chosen letter), and Grill answers go to the run's committed answers file as design artifacts already do; the lock token is printed to stdout and never written to `status.jsonl` (`docs/security.md` § Trust boundaries).
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable: no new secret or environment variable.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added; `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** `pnpm -s bkit:deps:outdated` ran on 2026-12-17: dev dependencies `@vitest/coverage-v8` 5.1.0→5.1.2, `vitest` 5.1.0→5.1.2, `oxlint` 1.92.0→1.97.0, `oxlint-tsgolint` 7.0.2006→7.0.2009, `prettier` 3.9.10→3.10.2, `lint-staged` 17.6.0→17.7.0, `@types/node` 24.19.2→26.6.11, `vite` 6.4.5→8.4.2; runtime `cross-spawn` 7.1.2→8.0.0. None blocks this plan (no new API from them is used). Toolchain: node v24.22.0, pnpm 10.34.9, gh 2.102.0.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** read and write access to the worktree confirmed; owner decisions needed are Q1-Q3.
- [ ] **Project Context:** decisions `910-v63-includes-all-four-bookkeeping-pieces` and `1014-gate-boxes-no-command-reads-are-deleted`, deferrals `958-orchestrator-held-values-move-to-engine` and `1004-engine-persisted-held-values-across-later-steps`, and open failure `workflows-no-issue-warning-flag-inside-issue-only-block` read.
- [ ] **Project Documents:** assessed through `.agents/docs.md`; see `Documentation Consultation`. The strategy matches `docs/testing.md` (Unit for engine verbs and Markdown invariants, Integration for the resume path through the built CLI).
- [ ] **Prerequisite Plans:** None — #860 and #905 are closed; #1000, #982, #1003, #1004, #1005 and #1013 overlap but none must land first.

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
| testing | `docs/testing.md` | yes — tier choice and coverage sections | `docs/testing.md` § Tiers this project has, § Which tier does a behaviour need?, § Deterministic bookkeeping test coverage, § Counter derivation test coverage | covered | Add the resume test and gate-box audit to § Deterministic bookkeeping test coverage (Task 19). |
| observability | `docs/observability.md` | yes — new status-row fields | `docs/observability.md` § Bookkeeping effects and receipts, § Log Format | covered | None; fields are documented in `.bkit/core/.bkit/workflows.md`. |
| workflows index | `.bkit/workflows.md` (source `.bkit/core/.bkit/workflows.md`) | yes — every workflow edit | `.bkit/core/.bkit/workflows.md` § Status row types (`workflow-meta` row), § No issue | partial | Row-type table lists no run-state fields; Tasks 1, 5, 8-13 update it. |
| CLI reference | `.bkit/cli.md` (source `.bkit/core/.bkit/cli.md`) | yes — verb flags change | `.bkit/core/.bkit/cli.md` counters table (`correction`, `route`, `grant`) | covered | Regenerated by `pnpm cli:sync` (Task 20). |
| shared clauses | `.bkit/instructions.md` | yes — header clauses `workflow-gh-fallback`, `workflow-max-exceeded` | `.bkit/instructions.md` § Clauses | covered | Tasks 5, 8, 13 edit clauses, then `pnpm instructions:sync`. |
| ledgers | `.bkit/jsonl.md` | yes — ledger rows written by this plan | `.bkit/jsonl.md` § Write Idiom, § Deferral Reason | covered | None. |
| data schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design / UI | `docs/design.md` | no — no UI | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

No database. The run record is `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, an append-only NDJSON log folded into runs (`.bkit/core/.bkit/workflows.md` § Status); this plan adds fields to existing row types only.

### Data Schema Usage

- **Input (Read):** `workflow-meta` rows, `step-done` rows (`fields`, `status`), `runtime-resolved` (`runtimeHeadless`, `runtimeGithubCli`), `owner-pause` / `owner-answer` (`reason`, `fields`), `transport-fallback` rows, the workflow lock file line `{at} {workflow} {fid} {token}`.
- **Output (Write):** new fields on `workflow-meta` rows (registered run-state fields, `limitExceeded`).

### Data Schema Changes

None — no database. The `workflow-meta` field list is documented in `.bkit/core/.bkit/workflows.md` (Tasks 1 and 5).

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Store a value a later step routes on | `.bkit/core/engine/commands/workflow/status.ts` | `grep -n "META_FIELDS\|META_MARKS"` in status.ts; `rg -l "workflow-meta"` in docs and `.bkit/core/.bkit`; references to `debugStart` | `META_FIELDS` / `META_MARKS` in status.ts — stores `debugMode`, `pushMode`, `openedPr`; missing a registry of per-workflow keys | EXTEND | Add `--state` / `--clear-state` driven by a registry. |
| Registry of run-state keys per workflow | `.bkit/core/engine/commands/workflow/step-table.ts` | `rg -n "WORKFLOW_STEPS\|ROUTE_FIELDS"`; `find_symbol resumePoint` | `WORKFLOW_STEPS` in step-table.ts — the per-workflow step table | EXTEND | Add `RUN_STATE` beside the step table it refers to. |
| Print held values back | `.bkit/core/engine/commands/workflow/status.ts` | `find_symbol route`; `runOrStepField` / `lastRun` in `.bkit/core/engine/ledgers/status.ts` | `route` in status.ts — prints `ROUTE_FIELDS`; missing a state block | EXTEND | Print `state` and `pause` from the active run. |
| Read the lock token | `.bkit/core/engine/commands/workflow/locks.ts` | `rg -n "token" locks.ts`; `find_symbol readHolder` | `readHolder` in locks.ts — parses the lock line | EXTEND | Called by `route`; no change to locks.ts. |
| Refuse a second transport switch | `.bkit/core/engine/commands/workflow/prs.ts` | `find_symbol transportRow` | `transportRow` in prs.ts — records the row, no refusal | EXTEND | Check the active run for an earlier row. |
| Bound a retried check | `.bkit/core/engine/commands/workflow/counters.ts` | `bkit counters correction --help`; `.bkit/core/.bkit/cli.md` counters table; `rg -n "spendCorrection"` | `spendCorrection` in counters.ts — two retries per scope, `--limit` stricter | EXTEND | No engine change; plan workflow uses it (Task 12). |
| Bound an exact-head gate wait | `.bkit/core/engine/commands/workflow/runs.ts` | `bkit runs gate --help`; `bkit runs handoff --help`; `rg -n "budgetS" runs.ts` | `runGate` in runs.ts — `--wait` with `--squash-of` only; `runs handoff` — CI-wait retrigger logic, wrong semantics | EXTEND | Allow `--wait` with `--head`. |
| Failure Path derives its inputs | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n "maxExceeded\|max-exceeded"`; `find_symbol failVerb`, `deriveFailureCause` | `failVerb` / `deriveFailureCause` in workflows.ts — take flags; `countersCommand` in counters.ts records nothing on exit 1 | EXTEND | Record `limitExceeded` on route exit 1; derive in `failVerb`. |
| No-issue warning | `.bkit/core/engine/commands/workflow/workflows.ts` | `rg -n "issue-facts.json\|flags.warning"` in workflows.ts; `rg -n "no-issue warning" .bkit/instructions.md` | `closeWorkflow` / `--final-return` in workflows.ts — prints a passed warning; `trackerTarget` resolves the issue from the FID | EXTEND | Print the warning from the FID. |
| MCP input file shapes | `.bkit/core/engine/commands/workflow/issues.ts` | `find_symbol parseComments`; `rg -n "evidence-file" runs.ts` | `parseComments` in issues.ts; `locateCi` in runs.ts — parse but refuse with a generic message | EXTEND | State the shape in flag help; name the missing field. |
| Evidence-backed gate checks | `.bkit/core/engine/commands/workflow/steps.ts` | `bkit steps gate --help`; `find_symbol gateChecks` | `gateChecks` in steps.ts — placeholders, FID, lock, artifacts, verdict, status row | EXTEND | Add invocation and worktree checks. |
| Workflow text invariants | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `ls .bkit/core/engine/audits/workflows/`; `rg -l "second exit 1\|Max 1 transition"` in tests | workflow-shape.test.ts — per-workflow Markdown audits; ship-invariants.test.ts | EXTEND | Add the run-state, gate-box and Failure Path audits. |
| Resume reaches the same next step | `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` | `ls .bkit/core/engine/audits/workflows/`; `rg -l "status resume" --glob "*.integration.test.ts"`; `debug-ci-evidence.integration.test.ts` (runs real workflow command lines in a temp consumer) | `debug-ci-evidence.integration.test.ts` — debug CI evidence only; `workflows.integration.test.ts` — start/close, no per-workflow resume table | NEW | Reason (b): adding five per-workflow resume tables to `debug-ci-evidence.integration.test.ts` breaks its contract (it covers debug CI evidence only, and its callers are the debug CI audit); it reuses that file's command-extraction helper. |
| Deleted gate-box list for the wave-end post | `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md` | `ls docs/plans/202612/logs/910-bookkeeping-engine-keeps/`; `rg -l "deleted-gate-boxes"` | None — no list of deleted boxes exists | NEW | Reason (a): the searches find no candidate; the owner asked for the list at wave end. |

## Architecture & Component Changes

**Ledger rows:** `910-run-state-fields-on-workflow-meta-rows`, `910-gate-boxes-name-their-checking-command`, `910-transport-fallback-switch-refused-twice`, `910-failure-path-inputs-derived-from-status`, `910-mcp-input-file-shapes-in-flag-help`, `910-retry-and-poll-counts-kept-by-their-commands`, `910-no-issue-warning-printed-by-engine`, `910-judgement-calls-out-of-scope`, `910-860-recovery-wording-out-of-scope`, `910-ship-coverage-row-reuse-left-to-982`

### Database Migrations

None — no database.

### Engine (`.bkit/core/engine/commands/workflow/`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** exists (`WORKFLOW_STEPS`, `resumePoint`).
- Adds `RUN_STATE`: per workflow, each key's row field, source (`meta`, `step:<name>`, `runtime`, `lock`, `pause`) and allowed values.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** exists (`statusCommand`, `META_FIELDS`, `META_MARKS`, `route`).
- `status meta --state` / `--clear-state`; `status route` and `status resume` print `state` and `pause` (`reason`, `fields`, `turn`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/prs.ts`

- **Existence Check:** exists (`transportRow`).
- Refuses a second `transport-fallback` row in the active run (exit 1).

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** exists (`countersCommand`, `grantLoopAllowance`, `spendCorrection`).
- `route` exit 1 with `--file` records `limitExceeded`; `grant` clears it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** exists (`failVerb`, `deriveFailureCause`, `closeWorkflow`).
- `fail`: drops `--max-exceeded`, derives it and the failed step; `fail` and `close --final-return` print the no-issue warning; `close` drops `--warning`; `input --comments-file` help states the shape.

#### [MODIFY] `.bkit/core/engine/commands/workflow/issues.ts`

- **Existence Check:** exists (`parseComments`).
- Returns the missing field so `workflows input` names it.

#### [MODIFY] `.bkit/core/engine/commands/workflow/runs.ts`

- **Existence Check:** exists (`runGate`, `locateCi`).
- `gate --wait` with `--head`; `locate --evidence-file` help states the shape and refusals name the field.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** exists (`gateChecks`).
- `--invocation` and `--worktree` checks.

### Workflows and shared text

#### [MODIFY] `.bkit/core/workflows/bkit-ship.md`, `bkit-debug.md`, `bkit-build.md`, `bkit-plan.md`, `bkit-design.md`, `bkit-auto.md`

- **Existence Check:** all exist.
- Held values set with `status meta --state` and read from the `status route` / `status resume` the testing step runs; counts replaced by `counters correction`, `runs gate --wait` and the `transport-row` refusal; Failure Path flags dropped; `--warning` dropped; unread gate boxes deleted and every remaining box names its command; Step 2 (resume) runs `status resume` as a numbered sub-step.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** exists (clauses `workflow-gh-fallback`, `workflow-max-exceeded`).
- Clause text matches the new behaviour; `pnpm instructions:sync` re-renders the five headers.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** exists.
- `workflow-meta` row fields, run-state keys, Failure Path inputs, gate-box rule.

### Tests

#### [new] `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts`

- **Reuse Check:** `Reuse Inventory` row "Resume reaches the same next step", reason (b).
- For each of design, plan, build, debug and ship: writes the status rows a run leaves after each step that sets a run-state key, runs the built CLI's `status resume`, and asserts the printed `number` and `state` equal those of the uninterrupted run.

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
| "**If** this is the second exit 1" routes (`bkit-plan.md` Steps 3, 4 and the close answers round) | `counters correction --limit=1` per check scope | DELETE | The command counts and refuses. |
| "poll this exact-head gate once per turn for at most six turns" (`bkit-debug.md` verify step) | `runs gate --wait --head` | DELETE | One bounded call replaces the turn count. |
| "Max 1 transition per run" sentence in clause `workflow-gh-fallback` | `transport-row` refusal | DELETE | The command enforces it. |
| Gate boxes no command reads (all six workflows) | Deleted; list in `deleted-gate-boxes.md` | DELETE | Owner decision 2026-11-17. |
| `workflows.test.ts` cases `--max-exceeded says a handover is due without any sentinel` and the two `runValid` cases passing `--max-exceeded` | Task 5 tests | UPDATE | Same behaviour, now from a recorded `limitExceeded` row. |
| `workflows.test.ts` case passing `--warning=No issue was found for this run.` | Task 8 tests | UPDATE | The flag is gone. |
| `workflow-shape.test.ts` assertions on `second exit 1` (lines 2159, 2162, 2187) and on `--warning=` close lines (2613, 2762) | Tasks 8 and 12 audits | UPDATE | They assert the superseded wording. |
| `ship-invariants.test.ts` assertion `Max 1 transition per run` (line 271) | Task 13 audit | UPDATE | The sentence is replaced by the refusal. |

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
| `docs/testing.md` | § Deterministic bookkeeping test coverage: the held-state resume test and the gate-box audit (Task 19). |
| `docs/observability.md` | None — no new log name; fields documented in the workflows index. |
| `.bkit/core/.bkit/workflows.md` | `workflow-meta` fields, run-state keys, Failure Path inputs, no-issue warning, transport refusal, gate-box rule (Tasks 1, 5, 8-13, 18). |
| `.bkit/core/.bkit/cli.md` | Regenerated by `pnpm cli:sync` (Task 20). |
| `.bkit/instructions.md` | Clauses `workflow-gh-fallback` and `workflow-max-exceeded` (Tasks 5, 13). |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database. | Status files written with the new fields stay readable: the previous engine folds unknown `workflow-meta` fields onto the run and ignores them. |
| **Code** | `git revert {COMMIT}` of the feature merge, then `pnpm build` and `bkit upgrade` re-render the previous workflow text. | Engine and workflow text revert together, so no workflow passes a flag the reverted engine lacks. |
| **Risk window** | A run started under the new text and resumed under the reverted text. | The reverted text re-adds `--max-exceeded` and `--warning`, which the reverted engine accepts; a held value the new text stored is re-derived by the old prose. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

Integration shape (advice): one PR for all groups is fine; one commit per group keeps the engine change apart from the workflow text it serves.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Run state the engine stores and prints back

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Register run-state keys and record them with `status meta`
  - **UPDATE:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: add `RUN_STATE` beside it, one entry per key with its workflow, row field, source and allowed values (inventory in `Context`).
  - **UPDATE:** `META_FIELDS` in `.bkit/core/engine/commands/workflow/status.ts`: `--state=KEY=VALUE` (repeatable) and `--clear-state=KEY` write registered keys as top-level fields of the `workflow-meta` row; exit 2 with nothing written for an unregistered key, a value outside its set, or no active run.
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: flag help for `--state` and `--clear-state`.
  - **READ:** `docs/testing.md`: § Deterministic bookkeeping test coverage.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `workflow-meta` row lists the run-state fields.
  - **DONE WHEN:** `status meta --state=LIMIT_NEXT=9` appends a `workflow-meta` row carrying `limitNext: 9`, and the six tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta --state records a registered key on the workflow-meta row` fails on the flag being unknown and no row written
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta refuses an unregistered state key` fails on an unknown key being written
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta refuses a value outside the key's allowed values` fails on any value being accepted
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta --clear-state sets the key to null` fails on the key keeping its old value
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status meta refuses a state key with no active run` fails on a row written after a finished run
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `every run-state key declares its workflow, source and allowed values` fails on `RUN_STATE` being absent

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Print run state in `status route` and `status resume`
  - **UPDATE:** `route` in `.bkit/core/engine/commands/workflow/status.ts`: print a `state` block with every registered key of the active run, from meta fields, the latest DONE row of its step, the `runtime-resolved` row, or the lock file.
  - **UPDATE:** `resumePoint` in `.bkit/core/engine/commands/workflow/step-table.ts`: the resume output carries the same `state` block.
  - **READ:** `runOrStepField` in `.bkit/core/engine/ledgers/status.ts`: per-run field lookup.
  - **READ:** `readHolder` in `.bkit/core/engine/commands/workflow/locks.ts`: the lock line with its token.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `status route` and `status resume` print `state` with each registered key, null when unset, and the seven tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints each registered state key of the active run` fails on no `state` block printed
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume prints the same state block as status route` fails on resume printing no state
    - `.bkit/core/engine/commands/workflow/status.test.ts` `state from a finished run does not reach a new run` fails on a finished run's key printing in the new run
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints runtimeHeadless and runtimeGithubCli from the runtime-resolved row` fails on both printing null
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints a step-sourced key from the latest DONE row of its step` fails on an older row's value being printed
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume reads a status file written before the upgrade with every state key null` fails on the resume number changing
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route prints the lock token of the lock this workflow and feature hold` fails on `lockToken` printing null

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Print the open owner pause and its turn count
  - **UPDATE:** `route` in `.bkit/core/engine/commands/workflow/status.ts`: `pause` = the active run's latest `owner-pause` row with no later `owner-answer`, with its `reason` and `fields`; `turn` = the count of the run's `owner-pause` rows of that reason.
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: `status resume` prints `pause` too.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `status resume` prints `pause` with `reason`, `fields` and `turn`, or `pause: null` after an `owner-answer` row, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume prints the open owner pause with its fields` fails on no `pause` printed
    - `.bkit/core/engine/commands/workflow/status.test.ts` `an owner-answer row closes the open pause` fails on an answered pause still printing
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route counts this run's owner pauses of one reason as the turn` fails on `turn` counting pauses of another reason or run

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Refuse a second `gh`-to-MCP switch in one run
  - **UPDATE:** `transportRow` in `.bkit/core/engine/commands/workflow/prs.ts`: `--kind=fallback` exits 1, naming the first switch, when the active run already has a `transport-fallback` row.
  - **DONE WHEN:** a second fallback in one run exits 1 with no row written, and the two tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `transport-row refuses a second fallback row in the active run` fails on a second row being written
    - `.bkit/core/engine/commands/workflow/prs.test.ts` `transport-row accepts a fallback in a new run after a finished one` fails on the previous run's row refusing the new one

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Derive the Failure Path's limit handover and failed step from status
  - **UPDATE:** `countersCommand` in `.bkit/core/engine/commands/workflow/counters.ts`: `route` exit 1 with `--file` appends a `workflow-meta` row with `limitExceeded: {name, point}`.
  - **UPDATE:** `grantLoopAllowance` in `.bkit/core/engine/commands/workflow/counters.ts`: a grant clears `limitExceeded`.
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: remove `--max-exceeded`; derive it from the active run's `limitExceeded`; with no `--step-number`, name the step from the run's resume point.
  - **UPDATE:** `deriveFailureCause` in `.bkit/core/engine/commands/workflow/workflows.ts`: the cause comes from the recorded limit.
  - **UPDATE:** `.bkit/instructions.md`: clause `workflow-max-exceeded` drops the flag sentence; run `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Failure Path passes no `--max-exceeded` and no remembered step number.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: `--max-exceeded says a handover is due without any sentinel` and the two `runValid` cases passing `--max-exceeded` record a `limitExceeded` row instead.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: Failure Path inputs.
  - **READ:** `docs/observability.md`: § Bookkeeping effects and receipts.
  - **DONE WHEN:** no workflow passes `--max-exceeded`, `workflows fail` writes the handover after a recorded exceeded limit, and the five tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters route records the exceeded limit on the active run` fails on no `limitExceeded` row after exit 1
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant clears a recorded exceeded limit` fails on `limitExceeded` surviving the grant
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail writes the handover when the active run recorded an exceeded limit` fails on no handover without the flag
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail names the step the run was in when no step number is given` fails on `state.lastStep` being named instead of the resume point
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `no Failure Path passes --max-exceeded or a remembered step number` fails on the flag still in build, debug and ship

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Engine refusals and outputs that replace hand-kept inputs

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Let `runs gate --wait` bound an exact-head gate
  - **UPDATE:** `runGate` in `.bkit/core/engine/commands/workflow/runs.ts`: `--wait`, `--budget-s` and `--interval-s` accepted with `--head` (and `--ci-selection-file`); a selected workflow still running when the budget ends exits 11.
  - **DONE WHEN:** `runs gate --head=<sha> --ci-selection-file=<f> --wait` polls to a verdict or exits 11 at budget, and the two tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --wait with --head polls until the selected workflow finishes` fails on `--wait` being refused without `--squash-of`
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --wait with --head exits 11 when the budget runs out` fails on the gate returning after one poll

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** State each MCP-written file's shape in the flag help that reads it
  - **UPDATE:** `parseComments` in `.bkit/core/engine/commands/workflow/issues.ts`: report the first entry's missing field.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.ts`: `workflows input --comments-file` help states the shape (oldest first; `author`, `body`, `createdAt`); a refusal names the missing field.
  - **UPDATE:** `locateCi` in `.bkit/core/engine/commands/workflow/runs.ts`: `--evidence-file` help states the shape (`run`, `jobs`); a refusal names the missing field.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the `ci-evidence.json` step points to the flag help instead of "normalized".
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the `issue-comments.json` fallback points to the flag help.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: gh MCP fallback files.
  - **READ:** `docs/security.md`: § Untrusted Content.
  - **DONE WHEN:** each refusal names the missing field, the workflows point to the flag help, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows input refuses a comments entry missing its body and names the field` fails on the generic "is not a list of comments" message
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs locate refuses an evidence file missing jobs and names the field` fails on no field named
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every file a gh MCP fallback writes is read by a flag whose help states its shape` fails on `ci-evidence.json` having no stated shape

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Print the no-issue warning from the engine
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: remove `--warning`; `--final-return` prints the no-issue warning as line 1 when the FID resolves no issue.
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the failure message starts with the same warning for an issue-less run.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: drop the `--warning` line from the close step.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the same.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the case passing `--warning=No issue was found for this run.` asserts the derived warning.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the `close --warning` assertions are replaced by the Task 8 audit.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § No issue.
  - **DEPENDS ON:** 5
  - **DONE WHEN:** no workflow passes `--warning`, an issue-less run's close and failure output start with the warning, and the four tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close prints the no-issue warning first for an issue-less run` fails on no warning without the flag
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows close prints no warning for a run with an issue` fails on a warning printed for an issue-backed FID
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail prints the no-issue warning for an issue-less run` fails on the failure message lacking the warning
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `no workflow passes the no-issue warning to workflows close` fails on the `--warning=` lines still in the close steps

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Workflow text routes on printed values

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Ship stores and reads its held values through the engine
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: `RECONCILE_NEXT`, `RECONCILE_REQUIRED`, `REVALIDATE_REASON`, `LIMIT_NEXT` set with `status meta --state` and cleared with `--clear-state`; `SHIP_OPENED_PR` read from `openedPr`; the Merge Question and the facts-file steps read `LIMIT_NEXT`, `runtimeHeadless` and `runtimeGithubCli` from the `status route` they run; the coverage-row read stays (Q2).
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: assertions on the held-value prose follow the new lines.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the ship row of run-state keys.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** every ship step that routes on a held value runs `status route` or `status resume` first, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship sets run-state keys only through status meta` fails on "set `RECONCILE_NEXT`" prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship routes on run-state keys only in steps that print them` fails on the Merge Question routing on `LIMIT_NEXT` with no `status route`
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship Merge Question reads its return step and headless flag from status route` fails on "(`LIMIT_NEXT` held)"

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Debug stores its loop values and bounds its gate wait through the engine
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the Loop Question records `LOOP_POINT`, `LOOP_LIMIT`, `LOOP_ATTEMPT`, `LOOP_MAX`, `LOOP_ASK` and `LOOP_ARTIFACT` as `--field=` values of its `owner-pause` row and reads them back from `status resume`; `DIAGNOSE_MODE` set with `status meta --state`; the exact-head verify step runs `runs gate --wait` and routes exit 11 to the Failure Path.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the debug row of run-state keys.
  - **DEPENDS ON:** 3, 6
  - **DONE WHEN:** no debug step holds a loop value across an owner turn or counts gate polls, and the four tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug sets run-state keys only through status meta` fails on "hold `DIAGNOSE_MODE`" prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug routes on run-state keys only in steps that print them` fails on `LOOP_ATTEMPT` read with no `status resume`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug Loop Question records its point and limit on the owner pause` fails on the `owner-pause` row carrying only `reason=loop`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug waits for the exact-head gate with runs gate --wait` fails on "at most six turns"

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Build enters each step from a recorded route
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the steps marked "Run only if ... routed here" read `routedFrom` from `status route`; `CONVERTED` set with `status meta --state`; the test-exception-written flag and the close outputs across a push retry read from the recorded rows.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the build row of run-state keys.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** no build step is entered on a value only memory holds, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build sets run-state keys only through status meta` fails on "hold `CONVERTED`" prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build routes on run-state keys only in steps that print them` fails on a step routing on `CONVERTED` with no `status route`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build enters no step on a value not being held` fails on "Run only if ... routed here" with no printed route

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Plan and design store their held values and bound their retries through the engine
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: `REVIEW_PLAN` and `REVIEW_CHECK` read from `status route`; each "second exit 1" route becomes `counters correction --scope=<check> --limit=1` (scopes `plan-generate-check`, `plan-update-check`, `plan-answers-check`); the block to re-run after exit 81 set with `status meta --state`.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: `REVIEW_SPIKE` and `SUMMARY_VERDICT` read from `status route`; `LOCK_TOKEN` read from `lockToken`; the Grill reads its turn from `pause.turn` and appends each answer to the Grill answers file in the run's log folder.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the `second exit 1` assertions (lines 2159, 2162, 2187) follow the `counters correction` route.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the plan and design rows of run-state keys.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** no plan or design step holds a value across steps or counts its own retries, and the six tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan sets run-state keys only through status meta` fails on the exit-81 re-run block held in memory
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan routes on run-state keys only in steps that print them` fails on `REVIEW_PLAN` read with no `status route`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan bounds each plan-check retry with counters correction` fails on "second exit 1"
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design sets run-state keys only through status meta` fails on "hold `REVIEW_SPIKE`" prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design routes on run-state keys only in steps that print them` fails on `LOCK_TOKEN` used with no `status route`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design Grill reads its turn from status route` fails on "turn `{k}`" counted by the orchestrator

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Shared headers: resume in a numbered step and the transport refusal
  - **UPDATE:** `.bkit/instructions.md`: clause `workflow-gh-fallback` replaces "Max 1 transition per run" with "a second switch is refused by `transport-row` → **Failure Path**"; run `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: Step 2 runs `status resume` as a numbered sub-step.
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: the `Max 1 transition per run` assertion follows the new clause.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: resume step and transport refusal.
  - **DEPENDS ON:** 4, 9, 10, 11, 12
  - **DONE WHEN:** every workflow's resume step runs `status resume` and no header counts switches, and the two tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every workflow runs status resume in a numbered step` fails on `status resume` appearing in no numbered step
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every workflow header names the transport-row refusal instead of counting switches` fails on "Max 1 transition per run"

<!-- bkit:task 13 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Gate boxes are checked by a command or gone

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Gate-box audit, evidence-backed `steps gate` checks and the auto workflow
  - **UPDATE:** `gateChecks` in `.bkit/core/engine/commands/workflow/steps.ts`: `--invocation=<id>` passes only when that invocation has a finished row; `--worktree` passes only when the cwd is the run's recorded worktree.
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: flag help for both.
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: delete the boxes no command reads; each remaining box names its command.
  - **CREATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-auto` table of deleted boxes.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the gate-box rule.
  - **DONE WHEN:** `steps gate` has both checks, every `bkit-auto.md` box names a command, and the three tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-auto gate boxes each name the command that checks them` fails on "Run context recovered" naming no command
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps gate refuses a step whose subagent has no finished invocation row` fails on `--invocation` being unknown
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps gate refuses a worktree step when the cwd is not the run's worktree` fails on `--worktree` being unknown

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** Build gate boxes
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: delete the boxes no command reads; each remaining box names its command (e.g. "Worktree ready" → `steps gate --worktree`).
  - **UPDATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-build` table.
  - **DEPENDS ON:** 11, 14
  - **DONE WHEN:** every `bkit-build.md` box names a command, and the test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build gate boxes each name the command that checks them` fails on "Plan not revised" naming no command

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Debug gate boxes
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: delete the boxes no command reads; each remaining box names its command.
  - **UPDATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-debug` table.
  - **DEPENDS ON:** 10, 14
  - **DONE WHEN:** every `bkit-debug.md` box names a command, and the test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug gate boxes each name the command that checks them` fails on a box naming no command

<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Ship gate boxes
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: delete the boxes no command reads; each remaining box names its command.
  - **UPDATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-ship` table.
  - **DEPENDS ON:** 9, 14
  - **DONE WHEN:** every `bkit-ship.md` box names a command, and the test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship gate boxes each name the command that checks them` fails on a box naming no command

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** Plan and design gate boxes
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: delete the boxes no command reads; each remaining box names its command.
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the same.
  - **UPDATE:** `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md`: the `bkit-plan` and `bkit-design` tables.
  - **DEPENDS ON:** 12, 14
  - **DONE WHEN:** every box in both files names a command, and the two tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-plan gate boxes each name the command that checks them` fails on a box naming no command
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-design gate boxes each name the command that checks them` fails on a box naming no command

<!-- bkit:task 18 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Resume proof, generated docs and mirrors

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** A resume after each value-setting step reaches the same next step
  - **CREATE:** `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts`: per workflow, a table of the steps that set a run-state key; for each, the status rows an uninterrupted run leaves, the built CLI's `status resume` in a fresh temp consumer, and the expected `number` and `state`.
  - **READ:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: its built-CLI temp-consumer harness.
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **UPDATE:** `docs/testing.md`: § Deterministic bookkeeping test coverage lists the resume test and the gate-box audit.
  - **DEPENDS ON:** 13, 18
  - **DONE WHEN:** `pnpm test:integration` runs the new file and the five tests below pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `design resumes after each step that sets run state and reaches the same next step` fails on `REVIEW_SPIKE` printing null after a resume
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `plan resumes after each step that sets run state and reaches the same next step` fails on the exit-81 re-run block missing after a resume
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `build resumes after each step that sets run state and reaches the same next step` fails on `CONVERTED` printing null after a resume
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `debug resumes after each step that sets run state and reaches the same next step` fails on the Loop Question's `pause.fields` missing after a resume
    - `.bkit/core/engine/audits/workflows/held-state-resume.integration.test.ts` `ship resumes after each step that sets run state and reaches the same next step` fails on `LIMIT_NEXT` printing null after a resume

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** Rebuild, regenerate docs and mirrors, lower the text ceiling
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: `pnpm cli:sync` after `pnpm build`.
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: `pnpm bkit:text:ceiling lower` (owner-approved under `Sensitive-file changes`); a total above the ceiling stops here for the owner's `update`.
  - **READ:** `docs/security.md`: § Word ceiling update.
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `pnpm bkit:generate` leaves no diff on a second run, `dist/` is staged with the engine change, `pnpm bkit:text:ceiling check` exits 0 and `bkit check` reports no drift.
  - **TEST FIRST:** n/a — rebuild, generated docs and re-rendered mirrors; no behaviour change.

<!-- bkit:task 20 end -->

<!-- bkit:group 5 end -->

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
- [ ] **Test Synchronization:** the `UPDATE` rows of `Supersession Inventory` (`workflows.test.ts`, `workflow-shape.test.ts`, `ship-invariants.test.ts`) pass with the new wording.
- [ ] **Build Configuration:** test files stay out of `dist/` (`tsconfig` excludes `*.test.ts`); `pnpm build` output has no test file.
- [ ] **Unit (`.bkit/core/engine/commands/workflow/*.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`):** `pnpm test` covers Tasks 1-18; each test builds its own temp status file.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test` and `pnpm test:integration` pass, including `held-state-resume.integration.test.ts`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch consumer (`pnpm build`, then `node dist/cli.js`), start a ship run, run `status meta --state=LIMIT_NEXT=9`, and confirm `status resume` in a new shell prints `state.LIMIT_NEXT: 9`.
- [ ] **Step 2:** Record two `transport-row --kind=fallback` rows in one run and confirm the second exits 1 with no row written.
- [ ] **Step 3:** Run `counters route` past a limit with `--file`, then `workflows fail` with no `--max-exceeded`, and confirm the handover is written.
- [ ] **Step 4:** Read `docs/plans/202612/logs/910-bookkeeping-engine-keeps/deleted-gate-boxes.md` and confirm each deleted box had no command reading it.

<!-- bkit:end -->
