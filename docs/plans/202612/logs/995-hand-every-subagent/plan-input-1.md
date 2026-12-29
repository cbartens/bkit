## Session Prompt — this run's, newer than everything below

/bkit-plan https://github.com/cbartens/bkit/issues/995

## Issue description — oldest

### Narrative

A workflow starts each subagent with a `Context:` line. What that line hands over differs from one subagent to the next, so the records the subagents leave behind differ too.

The biggest difference is the invocation id. An invocation id is a ticket the engine issues with `bkit status invocation` for one agent run. Issuing it writes a record of that run into the run's status log (agent, host, pinned model, the model the host reported, group, attempt). Passing it to `bkit ledgers append` makes the engine fill in who wrote each row, and makes a retried write safe.

Owner decision of 2026-11-17: the workflow hands the id to each subagent in its Context. The id stays explicit (decision `860-explicit-invocation-context`), and the engine does not guess it from the latest open run. Owner decision of 2026-11-26: every subagent gets the same run context, the invocation id included, wherever that is possible, and this issue holds every gap.

State read on `dev` at `e2cc5298b` on 2026-11-25, counted by hand over the 41 dispatch blocks that carry a `Context:` line in the five workflow files:

<!-- prettier-ignore -->
| # | Gap | Where | What it costs |
| --- | --- | --- | --- |
| 1 | The workflow issues an invocation id and passes it for 2 of 41 dispatch blocks. | Passed: `bkit-plan-generate`, `bkit-ship-deferred-sweep`. Not passed: every dispatch in `bkit-design.md`, `bkit-build.md` and `bkit-debug.md`, plus `bkit-plan-review-1`, `bkit-plan-review-2`, `bkit-plan-scope-check`, `bkit-plan-update`, `bkit-debug-abort-handover`, `bkit-ship-conflict-resolve` and `bkit-ship-update-docs`. | The status log holds a per-agent run record for two subagents only. For the rest, nothing records which host and model ran them. |
| 2 | Six of the 13 prompts that append ledger rows get no invocation id. | `bkit-plan-update`, `bkit-design-generate`, `bkit-debug-abort-handover`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`. | Their rows carry the prompt's pinned `model:` as `by.model`, not the model that ran, and no `by.host`, `by.modelSource` or `by.configuredModel`. A write retried after a lost response is not recognised as a repeat. |
| 3 | The agent fills in `by.step` itself on those six, from a step name its Context does not give. | `.bkit/core/.bkit/jsonl.md` § Who Wrote It says `by.step` is "the invoking workflow step, named in your Context". The Context lines at `bkit-design.md:394` and `bkit-plan.md:408` name the phase and no step. | The step on the row is whatever the agent works out. |
| 4 | Standalone agents issue their own id, workflow agents depend on the caller. | `bkit-audit-generate` and `bkit-utility-update-{decisions,deferrals,failures,knowledge}` run `bkit status invocation --standalone=...`. | The same ledger gets fully stamped rows from a utility run and partly stamped rows from a workflow run. |
| 5 | Only `bkit ledgers append` and the `bkit runs` commands accept `--invocation`. | `bkit steps finish` has no such flag. Nine prompts and all five workflows call it. | A step row cannot be tied to the agent run that produced it, even where an id exists. |
| 6 | The FID is named in the Context of 3 of 41 dispatch blocks. | `bkit-design-spike`, `bkit-build-plan-convert`, `bkit-ship-deferred-sweep`. | The others take it from a path. |
| 7 | A diff base is passed to 3 of 41. | `bkit-build-plan-current`, the first `bkit-build-plan-gaps-remediate` dispatch, `bkit-ship-deferred-sweep`. | Not checked: whether the other diff-reading prompts work out the same base. |

No reason for any of these differences is written down. The shared wording for the receiving side already exists as three clauses in `.bkit/instructions.md` § Clauses: `ledger-invocation-named`, `ledger-append-invocation` and `ledger-runless-invocation`. What is missing is the workflow side, plus the six prompts that do not carry the clauses.

Related, not the same work: [#910 — Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910) and [#860 — Move deterministic bookkeeping and safe recovery into the engine](https://github.com/cbartens/bkit/issues/860) move other bookkeeping into the engine.

### Success Criteria

- Every subagent dispatch block issues one invocation id with `bkit status invocation ... --agent=` and names it in the Context, wherever the step is registered.
- Every prompt that appends ledger rows carries clauses `ledger-invocation-named` and `ledger-append-invocation`, and no prompt tells the agent to write `by` or a model name by hand.
- Every Context names the same fixed set of facts in the same wording: phase, step, FID, working directory and invocation id, plus the diff base wherever the prompt reads a diff.
- Where a fact cannot apply (an agent with no shell, a step that reads no diff), the dispatch says so in one fixed form instead of leaving it out.
- A test fails when a dispatch block or a ledger-writing prompt leaves one of these out, so the gap cannot reopen.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Two subagents dispatched in parallel (the reviewers, the challengers, the brainstorm agents) | Each gets its own invocation id |
| A step re-invoked after a failed check | The retry gets a new id, and the status log shows both attempts |
| A subagent with no shell tool | It still gets an id in its Context, because issuing the id is what records its host and model |
| A run resumed in a new session | Dispatches after the resume issue ids the same way as before it |
| Two runs share one worktree | Each row gets its own run's id |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| every dispatch block in the five workflow files names an invocation id in its Context | unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` |
| every prompt with `ledgers append` carries clause `ledger-invocation-named` | unit | `.bkit/core/engine/tools/instructions.test.ts` |
| every Context line names phase, step, FID and working directory in the fixed wording | unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Same run context on every dispatch
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Issue and pass an invocation id on every dispatch
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: issue an id before each dispatch and name it in the Context
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same for the dispatches that lack it
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same for every dispatch
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same for every dispatch
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same for the dispatches that lack it
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: say that every dispatch carries an invocation id
  - **DONE WHEN:** a finished run's `status.jsonl` holds one `type: "invocation"` row per subagent dispatch
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `every dispatch block names an invocation id in its Context` fails today for 39 of 41 blocks
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Give the six ledger-writing prompts the invocation clauses
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: add the two invocation clauses
  - **UPDATE:** `.bkit/core/prompts/bkit-design-generate.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-abort-handover.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: the same
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the six rows
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: § Who Wrote It no longer tells a workflow subagent to set `by` by hand
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a row appended by any of the six carries `by.modelSource`
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every prompt with ledgers append carries clause ledger-invocation-named` fails today for six files
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** One fixed Context wording for phase, step, FID, working directory and diff base
  - **UPDATE:** `.bkit/instructions.md`: one shared clause for the Context facts
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: every Context line uses the clause
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same
  - **DEPENDS ON:** 1
  - **DONE WHEN:** every Context line carries the fixed facts, or the fixed "does not apply" form
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `every Context line names phase, step, FID and working directory` fails today
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- Not decided: whether `bkit steps finish` should accept `--invocation` (gap 5). It needs an engine change.
- Not decided: whether a row appended with no invocation should carry an explicit "no run" stamp. The earlier description asked for it; it also needs an engine change.
- Not checked: which prompts besides the three in gap 7 read a diff and so need the base.
- Not checked: whether every one of the 38 dispatches in gap 6 needs the FID, or only those that write under the FID's folders.
- Not decided: whether the repeated run-context flags on workflow commands (ledger key `audit-deterministic-bookkeeping-repeated-run-context-flags`) still belong here. The 2026-11-17 decision keeps the id explicit, which points the other way.
- The 41 is a hand count. Task 1's test makes it mechanical.

### Breaking Changes & Naming

None expected; rows already written keep their shape.

### Out of Scope

- Moving other bookkeeping into the engine: that is the two issues linked above.
- The engine working out the run or the agent by itself: decision `860-explicit-invocation-context` rules it out.

### References

**Audit reports:** docs/audits/202611/failures-20261116T065554Z.md (findings failures-1, failures-11)

Ledger keys covered (`docs/failures.jsonl`):

- `audit-deterministic-bookkeeping-manual-ledger-attribution`
- `audit-deterministic-bookkeeping-repeated-run-context-flags`

Evidence, read on `dev` at `e2cc5298b`:

- `.bkit/core/workflows/bkit-plan.md:273` and `.bkit/core/workflows/bkit-ship.md:537`: the only two `bkit status invocation ... --agent=` calls. The other `status invocation` calls are for the orchestrator's own close and CI-dispatch steps.
- `.bkit/core/workflows/bkit-plan.md:277` and `.bkit/core/workflows/bkit-ship.md:540`: the only two Context lines that name the id.
- `.bkit/core/engine/commands/workflow/status.ts:787-804`: the `invocation` record written into the status log.
- `.bkit/core/engine/commands/workflow/ledgers.ts:997` and `.bkit/core/engine/commands/workflow/runs.ts:3262`, `:3299`: the only commands that take the invocation flag.
- `.bkit/core/prompts/bkit-plan-generate.md:141-143`: the invocation block the six prompts lack.
- `.bkit/core/prompts/bkit-build-plan-tasks.md:125`, `bkit-build-plan-gaps-remediate.md:118`, `bkit-debug-failure-remediate.md:93`: these three mention the invocation id only to keep it out of the step log.

Found by [#345 — Failures Triage](https://github.com/cbartens/bkit/issues/345). Raised by [#968 — Sweep the deferrals and failures parked since v6.1.1 before v6.2](https://github.com/cbartens/bkit/issues/968). Widened to every dispatch during [#1078 — Review consolidate improve rules across subagent prompts](https://github.com/cbartens/bkit/issues/1078). Duplicate closed into this one: [#1106 — Subagents get uneven run context: invocation id on 2 of 41 dispatches](https://github.com/cbartens/bkit/issues/1106).

**Audit provenance:** [#345 — Failures Triage](https://github.com/cbartens/bkit/issues/345).

## Issue comment — posted 2026-11-17T11:37:03.000Z

Owner decision for this issue, 2026-11-17 (v6.3 run): the workflow hands the run id over.

- The workflow gives each subagent the run id in its Context, and one shared clause replaces the seven separate wordings of `--invocation`.
- The id stays explicit, so decision `860-explicit-invocation-context` stands, and two runs sharing a worktree each stamp their own id.
- The engine does not infer the run from "the only open one".

## Issue comment — posted 2026-11-24T07:45:10.000Z

2026-11-24 · Tracker organisation

Filed [#995 — Ledger rows: the engine stamps who wrote them, not each prompt](https://github.com/cbartens/bkit/issues/995) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#345](https://github.com/cbartens/bkit/issues/345).

Former parent: [#345](https://github.com/cbartens/bkit/issues/345).

Status: Backlog · Priority: Low · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-25T10:05:59.000Z

## Related issue filed, and the counts in the description are out of date

[#1106 — Subagents get uneven run context: invocation id on 2 of 41 dispatches](https://github.com/cbartens/bkit/issues/1106) lists every difference in what the workflows hand to subagents, not only the ledger flag. It was found during [#1078 — Review consolidate improve rules across subagent prompts](https://github.com/cbartens/bkit/issues/1078). The two issues change the same `Context:` lines, so they should be done together.

Read on `dev` at `e2cc5298b`:

- 13 prompts contain `ledgers append`, not 14. Six have no invocation id, not seven: `bkit-plan-update`, `bkit-design-generate`, `bkit-debug-abort-handover`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`. `bkit-ship-update-docs` no longer appends ledger rows.
- The shared wording asked for in the 2026-11-17 decision already exists as clauses `ledger-invocation-named`, `ledger-append-invocation` and `ledger-runless-invocation` in `.bkit/instructions.md` § Clauses. `bkit-plan-generate` and `bkit-ship-deferred-sweep` use them.
- What is still missing is the workflow side: only `bkit-plan.md:273` and `bkit-ship.md:537` issue an id for a subagent and pass it in the Context.

The title and description of this issue still describe the engine stamping the row by itself. The 2026-11-17 decision replaced that with the workflow handing the id over. The description was not edited here.

## Issue comment — posted 2026-11-25T22:19:20.000Z

2026-11-26 · Owner decision

One issue holds this work. Every subagent is handed the same run context, the invocation id included, wherever that is possible, so all of them record the same kind of data.

- The description now lists all seven gaps across the 41 dispatch blocks, not only the ledger flag, and its tasks follow the 2026-11-17 decision (the workflow hands the id over).
- The title changed from "Ledger rows: the engine stamps who wrote them, not each prompt" to match.
- [#1106 — Subagents get uneven run context: invocation id on 2 of 41 dispatches](https://github.com/cbartens/bkit/issues/1106) is closed as a duplicate of this issue.
- Priority moved from Low to Medium, because the scope was widened during in-flight [#1078 — Review consolidate improve rules across subagent prompts](https://github.com/cbartens/bkit/issues/1078). Status and size are unchanged.

Not decided, listed under Open Questions: whether `bkit steps finish` takes the id, and whether a row with no invocation gets an explicit "no run" stamp. Both need an engine change.

## Issue comment — posted 2026-12-04T08:35:11.000Z

2026-12-04 · Moved from `next:build` to `next:plan`.

This changes the Context block handed to every subagent in all five workflows. That is a change to what one step passes to the next, which is one of the `/bkit-plan` triggers in `.bkit/workflows.md` § When to Run.

Before planning, five questions in the body still need the owner's answer. They are the ones marked "Not decided" or "Not checked", including whether `steps finish` takes `--invocation` and how a "no run" stamp is written. The counts are also out of date on `dev`: there are 47 Context lines, and about 12 prompts that call `ledgers append` lack the clause, not 6.

## Audit Report — docs/audits/202611/failures-20261116T065554Z.md — last committed 2026-11-16T07:23:00.000Z

<!-- bkit:anchor
baseSha: 2e4c12ff7979e6bdf93b041178bd3f2b0d67a816
baseRef: dev
bkitVersion: 6.1.1
bkitLatest: 6.1.1
-->
<!-- bkit:start -->

<!-- bkit:managed v6.1.1 — do not edit; run `bkit upgrade` to refresh -->

<!-- Note: @bkit-audit-generate filled this template. This report lives at `docs/audits/202611/failures-20261116T065554Z.md`. NEVER overwrite an earlier report. The report is stamped with a `bkit:anchor` block that records the audited commit (`baseSha`) and branch (`baseRef`). NEVER write or edit that block by hand. -->

# Failures Triage

> [!CAUTION]
> **Purpose:** A verdict on every open failure: reachable, already fixed, mis-framed, unconfirmed, or a repeat of a known defect.
>
> **Rules:**
>
> - NEVER append or edit a ledger line.
> - Write close, correction, regression, triage and knowledge rows in `Expected` only.
> - Never write `ts` in this report, because it is minted at append (`.bkit/jsonl.md` § Write Idiom).
> - Give a security row (`category: "security"`, or an auth, secrets or data-exposure hole) its key, verdict and severity only.
> - Keep a security row's `file:line` in the ledger row.
> - **If** the repo is public → report a security row through a draft repository security advisory, not this report.

## Universal Instructions

### Context & Goals

`docs/failures.jsonl` logs discovered bugs (`.bkit/jsonl.md` § Ledgers & Writers). Rows are appended at discovery and never re-validated. They drift in four ways:

- Silently fixed: the bug is fixed, and the row is not `CLOSED`.
- Mis-framed: the bug is not reachable, or its path moved.
- Understated: the row is one instance of a systemic defect.
- Untracked: the bug is reachable, and no issue carries it.

Row text that says the bug was found by reading and must be confirmed later is a hypothesis, not an established bug, and nothing forces the confirmation. The failure this audit targets is an open row for a bug the code has already fixed, or a live bug the row understates or never confirmed.

**Applies when:** `docs/failures.jsonl` exists, **or** agents append `kind: "failure"`. **If** neither holds → write one `N/A` row with its evidence, and never report the surface as "clean".

**Cadence:** Run once per ship cycle, and at least once a month when no cycle ships. Run an extra pass when a new `CRITICAL` row lands (its age target is 7 days), or after an incident on production or preview.

**Anchor Standards:**

- Problem management and the known-error database (e.g., ITIL 4; record the edition). The deferred and known-error review it describes (e.g., ITIL-aligned known-error monitoring).
- Postmortem action items (e.g., Google SRE Workbook, Postmortem Culture).
- Bug triage and resolution states, including an incomplete state for an unanswered reproduction request (e.g., Mozilla defect severity guide, Bugzilla triage).
- Age targets, set by this procedure: 7 days for `CRITICAL`, 30 days for `HIGH`, from the winning row's `firstTs` (`ts` when absent). No published standard.

### Scope

- Fold `docs/failures.jsonl` last-row-wins. A row is open when its winning row has `status != "CLOSED"`.
- Measure each row's age against its target.
- Check whether a CI gate on open `CRITICAL` failures is installed, and whether it reads this ledger.
- Verify every open row against source, including hypotheses, mis-framing and understatement.
- Check incident follow-ups, and whether each incident has a postmortem with a preventing action.
- Find recurrences and regressions.
- Check that each known error has a workaround on record.
- Count root-cause classes, and name the top class as a gate candidate.
- Route security rows without exploit detail.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why | Where it belongs |
| --- | --- | --- |
| Deliberate deferred work | It is in the deferral register | `bkit-audit-deferrals` |
| Exploit reproduction; auth and exposure as an attack sweep | The security sweep reads the ledger row | `bkit-audit-security` |
| Flake diagnosis in depth | The flake sweep covers it | `bkit-audit-flakes` |
| Log volume, alert rules, drain coverage | The log sweep covers it | `bkit-audit-logs` |
| Closing rows the code already finished; locator fixes; `TRIAGED` when an issue already exists | These are ledger writes. For `category: "testing"`, the utility closes a row only on a landed deterministic fix, never on a recent green run | `@bkit-utility-update-failures` |
| Opening issues; writing the failing test or the postmortem | The audit only reports | A plan made from this report |

### Verdicts

Give each verified row one verdict.

- **CONFIRMED:** the bug is real and reachable. It was reproduced, or its path was read end to end with a cited `file:line`. **If** the row is a security row → keep the citation out of the report. Record the reach: the flow, the roles that hit it, and live event counts when an error tracker is available. **If** no issue carries it → `Expected` names the issue to open. A bug that cannot be reproduced is not fixed on the row's word alone. The failing test is the next step, named in `Expected`, not written here.
- **FIXED:** the bug is already resolved. `Expected` = the `CLOSED` row with the same `key`, with the `references` that closed it, and the test that would fail if the bug returned. A fix with no such test is not FIXED: `Expected` = a `TRIAGED` row whose follow-up is the missing test.
- **MIS-FRAMED:** the row is wrong. The bug is not reachable, its component or path moved, or it is one instance of a systemic defect. `Expected` = the corrected row, or the `CLOSED` row with the close reason.
- **TRACKED:** the bug is real, and an open issue covers it. `Expected` = the issue to point the row at.
- **UNCONFIRMED:** the row is a hypothesis, not yet reproduced or read end to end. `Expected` = the probe or failing test that settles it. **If** it is still unsettled on its third run → `CLOSED` as not reproducible, and say so.
- **DUPLICATE:** the row is the same defect as another row under a different `key`. `Expected` = the canonical key, and the `CLOSED` row for this one.
- **OTHER:** it fits no other verdict. Say what it is, why, and where it goes. **If** the same `OTHER` shows up on 2 runs → propose a new verdict in `Process Improvements`.

**Close evidence:** FIXED and MIS-FRAMED are the verdicts most likely to hide a live bug, and language-server under-reporting biases the run toward them. Either verdict needs a positive reason: a fix commit, a deleted file or a changed guard. An empty query does not prove absence. **If** the error tracker shows events on the matching issue after the fix commit → the bug is not fixed.

Row text awaiting confirmation is UNCONFIRMED until the bug is reproduced or read end to end.

### Pre-Flight / Dependencies

#### Core

- [x] **Permissions:** every blocked call is recorded. No call was blocked. Reads used: `node dist/cli.js ledgers query`, `jq`, `git`, `direnv exec . gh issue view`.
- [x] **Ledger:** Steps 3-7 — `docs/failures.jsonl` and `.bkit/jsonl.md`. Fallback: **If** the file is absent → write one `N/A` row after Step 3, then **STOP**. `docs/failures.jsonl` at `HEAD` (362 lines, 270 keys), folded by `node dist/cli.js ledgers query --ledger=failures --limit=2000 --json`; the file did not change between the read and `2e4c12ff7`. Tool: `jq-1.8.2`.
- [x] **Git History:** Steps 2, 5 — commits since the previous report, and fix commits. Fallback: mark closures and regression-by-commit `Not Checked`. `git version 2.56.0`. Fix commits checked as ancestors of `HEAD`. Step 2 closures: fallback taken, marked `Not Checked`.
- [x] **Web:** Step 8 — fetch the anchor standards. Fallback: record the versions as unread. Fallback taken: no standard fetched; versions recorded as unread this run.

#### Conditional

- [x] **Language Server:** **If** the language is typed → Step 4 — the symbol at its current path, the caller chain, and diagnostics for one file without a full typecheck (e.g., Serena, `tsserver`). Fallback: text search. Reach and closes that need callers stay hypotheses until corroborated. Fallback taken: text search and file reads only.
- [x] **Error Tracker:** **If** production or preview events exist → Steps 4, 5 — event counts and flows after the fix commit (e.g., Sentry, platform logs). Log access: the `context-fetch` blocks below `bkit:end` in `.agents/context.md` are ready-made read-only readers. `bkit context list-blocks` prints each block's `context` and `body`. Set a body's `# Customise:` knobs to the audit window, and run it with `direnv exec . bash`. Fallback: code only. Mark event counts `Not Checked`. Not applicable: no production or preview events exist for this repo.
- [x] **Tracker:** **If** issues are wired → Steps 4, 7 — the issue carrying the bug, and the postmortem tracking issue. Fallback: mark issue pointers `Not Checked`. GitHub, read with `direnv exec . gh issue view <N> --json number,title,state,url,body` (`gh version 2.102.0`).
- [x] **CI Config:** **If** a workflow can fail the build → Step 3 — the gate on open `CRITICAL` failures. Fallback: mark the gate check `Not Checked`. No workflow under `.github/workflows/` fails on an open `CRITICAL` failure row.

### 🔒 Gate 1: Prerequisites Check

- [x] **Gaps named:** every missing item names its fallback and its `Not Checked` entry.
- [x] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

### Probe Steps

- [x] **Step 1 — Previous Run:** **Done when:** `Previous Run` holds the closure rate, or the run is marked baseline.
- [ ] **Step 2 — Closures:** Re-verify at `HEAD` every FIXED and MIS-FRAMED row from the previous report. Each one that no longer holds is a finding, with what changed. **Done when:** `Closures` holds every row, each failure and the failure rate, or the run is marked baseline. **Not done this run:** out of scope (`Not Checked`).
- [x] **Step 3 — Fold:** Fold the ledger last-row-wins per `key`, not per line. The ledger is append-only (`.gitattributes` `merge=union`), so editing a line leaves the stale copy beside its replacement. The highest numeric `ts` wins (`.bkit/jsonl.md` § Updating a Row).
  - **If** a `key`'s `ts` is not a number → the last line in the file is the latest.
  - Open means every winning row with `status != "CLOSED"`, including `TRIAGED` (diagnosed is not fixed), `RESOLVED`, `FIXED`, `SUPERSEDED`, and rows with no `status`. A word that looks finished does not make a row done.
  - **If** a `RESOLVED` or `FIXED` row is really done → put a `CLOSED` row in `Expected`, with the `references` that closed it.
  - Do not skip a row because its word looks finished.
  - Order the rows `CRITICAL`, then `HIGH`, then oldest `ts`.
  - Compare `severity` case-insensitively.
  - **If** a row has no `severity` → assign one with its verdict.
  - Measure age from the row's first `ts`, and list every `CRITICAL` older than 7 days and every `HIGH` older than 30 days.
  - Report whether a CI check is installed that goes red while any `CRITICAL` row has `status != "CLOSED"`. A green check beside such a row is a finding, because the gate is not reading the ledger.
  - **If** the check is absent → record that in `Checked`.
  - A large open set may get a partial pass, so record rows verified / rows open.
  - **If** a winning row has a future `ts` that would outrank a close → name its `key`.
  - Do not invent a later `ts`.

  **Done when:** `Trend` holds the open counts, the age-target breaches, the gate result, and verified / open, or holds `N/A`, then **STOP**.

- [x] **Step 4 — Source:** Give no verdict before this step. Under-reporting biases the run toward closing a live bug.

<!-- prettier-ignore -->
| Row claims | Check with |
| --- | --- |
| "`X` in `path` is broken" and the path looks stale | Language server, symbol lookup, at its current path. Settles MIS-FRAMED without a manual hunt |
| "Reachable from the API" or from a caller | Language server, references. A caller chain, not an assumption. No callers is a hint, not proof |
| "One instance of a systemic defect" | Text search for the literal signature, repo-wide. An understated row is a pattern question |
| A type or interop failure in one file | Language-server diagnostics for that file, not a full typecheck |
| A ledger, migration, workflow, SQL, config, or string literal | Text search. A language server reads one language |
| FIXED, or the reach of CONFIRMED | Error tracker and platform logs. Events after the fix commit mean not fixed. Counts and flows are the reach |

Pace the reference queries. Re-run an empty or surprisingly low result before giving a close verdict, because a partial answer looks the same as a real one. An empty result is inconclusive, not proof of absence. Packages and files outside the project graph, and mock-factory keys, are invisible to the language server, so use text search for them.

Incident rows (seen on production or preview, not in review) need their follow-ups checked. The remediation usually names more than the code fix: a regression test, a monitor, an alert or a doc change. Check that each one landed. **If** the fix landed **and** the test or monitor did not → the row is not FIXED. `Expected` names each missing follow-up and the issue to open.

Each incident needs a written postmortem, with at least one action that prevents or detects a repeat, an owner, and a tracking issue at top priority. A user-affecting outage needs at least one top-priority bug. A missing postmortem, or a postmortem with only mitigation items, is a finding, and `Expected` = the issue to open. **Done when:** every row verified this pass has its evidence and the tool on its finding. `Incidents` lists the follow-ups and postmortem gaps, or says `none`. Unverified rows stay counted in `Trend`, and are not passed.

- [ ] **Step 5 — Recurrences:** A same-`key` append that records the defect being seen again is a recurrence (`.bkit/jsonl.md` § Updating a Row). Leave out appends that only change `status`. For `category: "testing"`, the flake count is the winning row's `updates`, status-only appends included. Rank the open rows by count. Then find regressions. For each row `CLOSED` since the previous report, look for a later row with the same `key`, a new row for the same defect under another `key`, or error-tracker events on the matching issue after the close. Each one gets `Expected` = the `OPEN` row to append. **Done when:** `Recurrences` ranks the open rows and lists the regressions, or says `none`. **Partly done:** ranking done; regressions under a new key not searched (`Not Checked`).
- [x] **Step 6 — Classes:** (a) Known errors carry a workaround. For every `TRIAGED` or CONFIRMED row that agents keep hitting (2 or more recurrences in Step 5, or a parked row whose blocker is not in the winning row), check that `docs/knowledge.jsonl` has an `ACTIVE` row with the workaround. A missing one is a finding, and `Expected` = the knowledge row to append. (b) Count the open and recently closed rows by `category`, package and root-cause class. The top recurring class this run is a gate candidate; name it for `bkit-audit-gates`. **Done when:** `Classes` holds the workaround gaps, the counts and the gate candidate, or says `none`.
- [x] **Step 7 — Classify:** Give every row, as Step 4 left it, one verdict. This run does not append rows or open issues. A security row goes to `bkit-audit-security`, with only its key, verdict and severity in this report. A flaky test's diagnosis goes to `bkit-audit-flakes`. Older flake diagnoses may sit on tracker issues that predate that audit, so search those too.

<!-- prettier-ignore -->
| Finding | Expected |
| --- | --- |
| CONFIRMED | The issue to open if none carries it. The failing test is the next step |
| FIXED | The `CLOSED` row, with the `references` that closed it, and the regression test |
| Fix with no regression test, or an incident follow-up that did not land | The `TRIAGED` row, and the issue to open for each missing follow-up |
| Missing postmortem, or one with only mitigation items | The issue to open |
| MIS-FRAMED | The corrected row, or the `CLOSED` row with the close reason |
| TRACKED | The issue to point the row at |
| UNCONFIRMED | The probe or failing test. On its third run, the `CLOSED` row as not reproducible |
| DUPLICATE | The canonical key, and the `CLOSED` row for this one |
| Regression | The `OPEN` row to append |
| Known error with no workaround on record | The `docs/knowledge.jsonl` row to append |
| Top recurring root-cause class | Named for `bkit-audit-gates`, as a gate candidate |
| Security row | `bkit-audit-security`. Key, verdict, and severity only |
| Flaky test's diagnosis | `bkit-audit-flakes` |
| OTHER | Where it goes |

**Done when:** every verified row has one verdict, and the security rows in Findings carry no `file:line` and no exploit detail.

- [x] **Step 8 — Standards:** Confirm the current version of each anchor standard, and read what changed since the previous report's version. In `Standards Coverage`, give one row per practice (known-error records, proactive problem review, postmortem action items, triage resolution states, age targets), marked checked (with the step), not applicable (saying why) or finding. Mark each recommended practice the project does not apply as adopt (with a proposed step), reject (saying why) or not applicable. **Done when:** no row is empty. Fallback: versions unread this run.
- [x] **Step 9 — Anything Else:** (a) List everything changed since the previous report's commit that touches failures (the schema and writers in `.bkit/jsonl.md`, the steps and agents that append rows, the CI gate on open `CRITICAL` failures, the flake register `bkit-audit-flakes`, and error-tracker projects and alert rules), with a one-line verdict each. (b) In a bounded pass of about 30 minutes, note what a senior problem manager would flag that no step asks about. Read what happened since the previous run (incidents, `bkit-audit-logs` sweeps, vendor status incidents), and note what no step would catch. **Done when:** `Beyond the Steps` holds both passes, or says `none`. **If** one class of issue is seen on 2 runs → propose a step for it in `Process Improvements`.

### 🔒 Gate 2: Probes Check

- [ ] **Steps complete:** every step is `[x]`, or skipped with evidence that its surface is absent. **Does not hold:** Step 2 was not run and Step 5 is partial.
- [x] **Evidence:** every finding cites evidence someone can check again, and the tool that produced it.
- [x] **Read-only:** no ledger line, code or config changed.
- [x] **Rows proposed only:** every close, correction, regression, triage and knowledge row is in `Expected` only.
- [x] **Security:** security rows carry key, verdict and severity only.
- [x] **No exploit detail:** no security row carries exploit detail.
- [x] **No location:** no security row carries a `file:line`.
- [ ] **Gate 2 — Verified:** every item above holds. **Does not hold:** see "Steps complete".

## Findings

<!-- prettier-ignore -->
| Severity | Use |
| --- | --- |
| `CRITICAL` | A row records data loss, a security hole, or a broken workflow with no workaround, and is still open. That includes a row whose word looks finished. |
| `HIGH` | A row records real damage or a blocked path, with a workaround. A fix landed with no regression test. An incident's test or monitor did not land. A user-affecting outage has no preventing action. |
| `MEDIUM` | A row is mis-framed or understated. A defect recurred or regressed. A known error has no workaround on record. An age target is breached. A hypothesis is still open. |
| `LOW` | A key is duplicated. A path drifted without changing the reach. A row is missing `severity`. |

Within a severity, list the oldest `firstTs` first, using `ts` where `firstTs` is absent. A finding keeps its severity when it becomes a ledger row or an issue. A row's severity is its ledger `severity`, or the one its verdict assigned.

<!-- prettier-ignore -->
| ID | Severity | Verdict | Location | Evidence | Expected |
| --- | --- | --- | --- | --- | --- |
| failures-1 | MEDIUM (ledger: HIGH) | CONFIRMED · real work | `audit-deterministic-bookkeeping-manual-ledger-attribution` — .bkit/core/.bkit/jsonl.md:171; .bkit/core/engine/ledgers/telemetry.ts:484 | Every agent that writes a ledger row has to copy its own name and model into the row by hand from its instruction file, and a missing or wrong value gets the row refused or records the wrong author. Evidence: Half fixed. Commit 7ae1a3e8b (issue 860) lets the engine fill the author block when the caller passes a run ticket (`--invocation`): `git show HEAD:.bkit/core/engine/commands/workflow/ledgers.ts` line 1514 `function withInvocationBy(`, test `.bkit/core/engine/commands/workflow/ledgers.test.ts:1848` (HEAD) `rejects conflicting attribution and retains legacy writer restrictions`. Only 7 of the 14 prompts that append pass it. These 7 still do not: bkit-debug-abort-handover, bkit-build-plan-gaps-remediate, bkit-debug-failure-remediate, bkit-build-plan-tasks, bkit-plan-update, bkit-design-generate, bkit-ship-update-docs. For them the old rule is live: `.bkit/core/.bkit/jsonl.md:171-174` still says `Subagent: set these on every row you append, from your prompt file`, and `.bkit/core/engine/ledgers/telemetry.ts:484-485` still refuses with `subagent ${subagent} row missing by.model (its prompt's frontmatter model:)`. Note: Rated below the ledger's HIGH, because the failure is loud (a refusal with the reason), not silent, and half the writers are fixed. Whether leaving those seven prompts out was deliberate is not written down in the issue 860 plan. No open issue names this remainder: issue 910 `Bookkeeping: the engine keeps what the orchestrator remembers` is about values the orchestrator carries, which is adjacent, not this. | Open the issue in `Suggested Issues` row 3: 7 of the 14 prompts that append ledger rows still copy the agent name and model by hand (`.bkit/core/.bkit/jsonl.md:171`, `telemetry.ts:484`). |
| failures-2 | MEDIUM (ledger: HIGH) | FIXED · already done | `audit-deterministic-bookkeeping-validation-rejection-hard-stop` — .bkit/core/workflows/bkit-plan.md:16 (same clause in the other five workflow files); .bkit/core/engine/commands/lib.ts:116 | When bkit refused a ledger row or a similar piece of bookkeeping because it was badly formed, the whole workflow run stopped as failed instead of the agent being told to correct the one field and try again. Evidence: Fix commit 7ae1a3e8b `feat(860-move-deterministic-bookkeeping): move bookkeeping and safe recovery into the engine` (2026-11-12, after the row's 2026-11-05 date). `.bkit/core/workflows/bkit-plan.md:16` now reads `- **Failures:** Apply explicit recovery routes, including **Sandbox recovery**, **Read-only helper recovery** and **Bounded correction**, before **Failure Path**.`; a `**Bounded correction:**` clause is in all six workflow files. Engine side: `.bkit/core/engine/commands/lib.ts:116-124` (`NoWriteRejection`, reported as `effects: "none", correctable: true`) and `ledgers.ts:1668-1676` at HEAD (a refused row inside a workflow run becomes that correctable refusal). Tests that would fail if it came back: `.bkit/core/engine/tools/instructions.test.ts:1282` `renders one recovery precedence contract for all hosts and tracker adapters` (asserts Bounded correction comes before Failure Path, lines 1313-1316); `.bkit/core/engine/ledgers/journal.integration.test.ts:1376` describe `bounded correction on real ledgers`; `.bkit/core/engine/commands/lib.test.ts:1000` `bounded correction eligibility`. | Append a `CLOSED` row with the same `key`; `references`: commit `7ae1a3e8b`. Test that fails if the bug returns: `instructions.test.ts:1283`, `journal.integration.test.ts:1376`, `lib.test.ts:1000`. |
| failures-3 | MEDIUM | FIXED · already done | `ship-failure-diagnose-invoked-without-strategy` — removed | The ship workflow called the 'diagnose the failure' helper agent without a required input (the strategy), so that agent would refuse to run. Evidence: Fix commit b46431c0d `fix(911-ship-failed-merge): drop ship's unreachable diagnose and fix steps and name /bkit-debug on red CI stops` (2026-11-13, after the row's 2026-11-10 date) removed ship's Failure Diagnose and Failure Remediate steps. At HEAD `.bkit/core/workflows/bkit-ship.md` has `Step 11 — Update Local Dev` (:866) and `Step 12 — Close Workflow` (:883), and no call to the diagnose agent. Tests that would fail if the steps came back: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:235` (`not.toContain("Failure Diagnose")`); `.bkit/core/engine/commands/workflow/step-table.test.ts:296` `bkit status resume ignores ship rows for the removed failure steps`; `.bkit/core/engine/checks/status-holes.test.ts:462` `detectHoles reports a pre-change run's ship-failure rows as unexpected and no step as missing`. | Append a `CLOSED` row with the same `key`; `references`: commit `b46431c0d`. Test that fails if the bug returns: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:235`, `step-table.test.ts:297`, `status-holes.test.ts:462`. |
| failures-4 | MEDIUM | CONFIRMED · real work | `audit-dependencies-every-non-lockfile-renovate-pr-fails-copy-parity` — .github/renovate.json5:115 | Renovate (the bot that opens update pull requests) changes a file in the repo but is told to ignore the matching copy under the templates folder, so the test that demands both copies be identical fails on every such pull request and it can never merge by itself. Evidence: `.github/renovate.json5:115` `".bkit/templates/**",` is still in `ignorePaths`, and the rule that bumps the `pnpm` version (lines 316-325) still sits in the group with `automerge: true`. The parity tests are `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` and `.bkit/core/engine/audits/templates/template-action-pins.test.ts`. Commit 4a2804ef2 `chore(328): land the open Renovate ... bumps on dev in one commit` applied the pending bumps by hand to both copies and closed PRs 832-834; a comment on issue 482 dated 2026-11-14 says that this does not close the finding itself. Note: Affects the bkit repo only: projects that install bkit have no twin copy and no parity test. | Work it under the standing issue [482 "Dependency triage"](https://github.com/cbartens/bkit/issues/482) (open) (`.github/renovate.json5:115` still lists `.bkit/templates/**` in `ignorePaths`). bkit repo only. |
| failures-5 | MEDIUM | CONFIRMED · real work | `951-build-rebase-plan-v2-reviewed-add-add-conflict` — .bkit/core/engine/commands/workflow/branches.ts:271 (refusal); .bkit/core/engine/commands/workflow/branches.ts:3279-3295 (plan close keeps the branch unless dev was pushed and nothing is uncommitted) | A build cannot start when the planning phase left its branch behind: the plan documents are already on dev as one combined commit, the old branch still holds them as separate commits, and replaying one onto the other collides on the reviewed plan document. Evidence: Read end to end at HEAD. (1) Build setup finds the folder `.worktrees/{fid}` left by planning, treats the run as resumed and replays the branch on dev (`git show HEAD:.bkit/core/engine/commands/workflow/worktrees.ts`, about lines 1340-1400, `runGit(wt, ["rebase", "--rebase-merges", ...aside, onto])`). (2) dev already holds the plan documents as one combined commit (5cf3981e3 for 951), so replaying the branch's mid-history review commit adds `plan-v2-reviewed.md` a second time. (3) The resolver only knows `docs/plans/**/status.jsonl` among plan files, so for the plan document it reaches `.bkit/core/engine/commands/workflow/branches.ts:271` `return "refuse";` and backs the rebase out. No commit to `branches.ts` or `worktrees.ts` since 2026-11-11 changes this path. Note: Canonical row for one repeatable defect seen on 912, 916 and 951. Not written down anywhere: WHY the planning branch and its folder survived the plan close in these three runs. The plan workflow expects them gone (`.bkit/core/workflows/bkit-plan.md:578` `- [ ] Worktree removed and feature branch deleted`), and the engine only removes them when the push to dev succeeded and nothing was uncommitted. So the fix could be in either place: make plan close always clean up, or make build setup recognise a branch whose content is already on dev. No rebase log is tracked for 951, so its evidence is the row itself plus the same code path. No open issue covers this; issue 919 `Worktree setup tries a second worktree when the session already sits on feat/{FID}` is a different worktree bug. | Open the issue in `Suggested Issues` row 1. Next step is the failing test: start a build while the planning branch and its worktree survive the plan close and `dev` already holds the plan documents as one combined commit. Why the branch survives is not written down anywhere. |
| failures-6 | MEDIUM | CONFIRMED · real work | `ship-stop-handover-and-lock-release-in-one-block` — .bkit/core/workflows/bkit-ship.md:846-852 | When the owner answers 'Stop' to ship's merge question, the hand-over push and the lock release run in one shell block, so a hand-over that did not push either goes unnoticed or wrongly turns the owner's Stop into a failed run. Evidence: `.bkit/core/workflows/bkit-ship.md:846-852`: one block holds `"{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"` (:847) and `"{BKIT}" locks release ... >/dev/null \|\| exit 1` (:848), followed by `- **If** the handover exits non-zero → **Failure Path**.` (:851). The block's exit code is the lock release's, so the hand-over's exit is not visible. And the non-zero case is the normal one in ship: the branch being merged has an open PR, so `handover --push` exits 9 and pushes nothing (`branches.ts:1007-1011` returns `skipped: "open-pr"`; `EXIT_OPEN_PR_KEPT = 9` at `workflows.ts:168` at HEAD). If the agent does see the 9 it goes to Failure Path, which marks the run failed, although :845 says `NEVER run `workflows fail``. Debug has the corrected shape at `.bkit/core/workflows/bkit-debug.md:165-176` (fix 526d59002). Note: Same severity as the ledger. Worth adding to issue 913's task list, since 913 already edits these lines. Issue 964 names only the debug variant, which is fixed. | Add it to the acceptance criteria of [913 "Owner Stop writes the full handover in debug, build and ship"](https://github.com/cbartens/bkit/issues/913) (open) (`.bkit/core/workflows/bkit-ship.md:846-852`). |
| failures-7 | LOW (ledger: MEDIUM) | UNCONFIRMED · parked | `machine-lock-history-wait-returned-refusal` — .bkit/core/engine/audits/templates/machine-lock.integration.test.ts:504; .bkit/templates/scripts/ci/bkit-machine-lock.sh:428-443 | A test of the 'one test run at a time' lock expected a waiting run to give up politely (exit 75) and instead once got a hard refusal (exit 73); the row stays open for an earlier sighting that was never explained. Evidence: Test still present at `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:504` with `LOCAL_STACK_LOCK_WAIT_S: "1"` (:507) and `expect(waiting.status).toBe(75);` (:540). The mechanism that was reproduced is fixed by 259c7fc55 `feat(842-ship-fails-local)` (2026-11-10): `.bkit/templates/scripts/ci/bkit-machine-lock.sh:428-443` now keeps the partial reply (`_lsl_partial`) when a one-second read is cut short; regression tests in the same test file at :849 `preserves fragmented successful FIFO replies across timed reads` and :856 `stops and reaps an acquired holder after a malformed FIFO reply`. The logs the row cites for the earlier sighting (`tmp/release-6.1.1/release-gate-repaired.log`, `tmp/build-prepush-remediate-*.log`) are no longer on disk. | The probe named in Evidence settles it; the diagnosis belongs to `bkit-audit-flakes` and [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open). First run as UNCONFIRMED of three. The one reproduced cause was fixed by commit `259c7fc55`; the earlier sighting is unexplained. |
| failures-8 | LOW (ledger: MEDIUM) | UNCONFIRMED · parked | `upgrade-managed-marker-restamp-timeout-release-gate` — .bkit/core/engine/commands/install/upgrade.integration.test.ts:703 | One test of `bkit upgrade` took 73 seconds inside a release gate and ran over its time limit, with nothing actually wrong in its result, and nobody looked into why it was that slow. Evidence: Test still at `.bkit/core/engine/commands/install/upgrade.integration.test.ts:703` `it("check flags an old marker; upgrade restamps every marker with no conflict; check is then clean", () => {`, with no time limit of its own. Limits changed since the row: 36ae66b6c `fix(814-local-test-limits): use fixed local test limits that only catch hangs` (2026-11-15) made the limit for this kind of test a fixed 180 seconds on a developer machine (`vitest.timeout-budget.ts`, `LOCAL_HANG_FACTOR = 6`); on CI it is still 30 seconds. The recorded 73,629ms would pass locally today and fail on CI. The log the row cites under `tmp/release-6.1.1/` is no longer on disk. | The probe named in Evidence settles it; the diagnosis belongs to `bkit-audit-flakes` and [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open). First run as UNCONFIRMED of three. |
| failures-9 | LOW (ledger: MEDIUM) | FIXED · already done | `audit-deterministic-bookkeeping-ledger-read-fold-helpers` — .bkit/core/engine/commands/workflow/ledgers.ts:996 (HEAD) | Agents had to read a whole ledger file and work out by themselves which line is the current version of each row, because later lines replace earlier ones. Evidence: Commit 7ae1a3e8b (issue 860) added `bkit ledgers query` (`git show HEAD:.bkit/core/engine/commands/workflow/ledgers.ts` line 996: `Read one ledger's canonical winners (filtered after the fold), paged, with line diagnostics and coverage. Writes nothing.`). 13 files under `.bkit/core/prompts/` now call it, for example `.bkit/core/prompts/bkit-audit-generate.md:178`. Tests: `.bkit/core/engine/commands/workflow/ledgers.test.ts:2139` (HEAD) `pages canonical winners with diagnostics and rejects stale cursors` and `:2177` `marks a page with a next cursor as not clean`. | Append a `CLOSED` row with the same `key`; `references`: commit `7ae1a3e8b`. Test that fails if the bug returns: `.bkit/core/engine/commands/workflow/ledgers.test.ts:2139`. |
| failures-10 | LOW (ledger: MEDIUM) | TRACKED · tracked | `audit-deterministic-bookkeeping-agent-artifact-envelope-arithmetic` — .bkit/core/prompts/bkit-build-challenge-1.md:89 | Review agents were asked to count their own findings and type the totals and verdict into the report header by hand, which is arithmetic a program should do. Evidence: Half done. Commit 7ae1a3e8b (issue 860, 2026-11-12) added `bkit steps stub --result-file`, which lets the engine write the header and counts from one structured result (tests `.bkit/core/engine/commands/workflow/steps.test.ts:2272` `derives supported header fields and rejects stale bodies without false PASS` and `:2403` `renders and verifies the header of every prompt that declares one`). But the prompts still also tell the agent to do it by hand: `.bkit/core/prompts/bkit-build-challenge-1.md:89` `Set \`Failures\` in **Create** with \`Edit\` = the number of \`CRITICAL\` findings...`, directly followed at line 90 by the structured-result instruction. Open issue 974 names exactly these two lines and nine other prompts; open issue 958 covers agents hand-writing the result file and verdict lines. | Point the row at [974 "Review prompts ask for the report twice, with rules the engine refuses"](https://github.com/cbartens/bkit/issues/974) (open). [958 "Engine writes the files agents now hand-craft with shell scripts"](https://github.com/cbartens/bkit/issues/958) (open) covers the wider change. |
| failures-11 | LOW (ledger: MEDIUM) | CONFIRMED · real work | `audit-deterministic-bookkeeping-repeated-run-context-flags` — .bkit/core/workflows/bkit-plan.md:294 (one example of many) | Workflow files repeat the same facts about the run (which workflow, which step, which status file, which step number and title) on almost every command, so one mistyped copy puts a record in the wrong place. Evidence: The engine half landed in 7ae1a3e8b (issue 860): a run ticket that carries those facts exists (`.bkit/core/engine/commands/lib.ts:617` `INVOCATION_FLAG`; tests `.bkit/core/engine/commands/workflow/status.test.ts:1289` `issues invocation metadata from an explicit run and registered step` and `.bkit/core/engine/commands/lib.test.ts:901` `rejects stale cross-worktree invocation and conflicting overrides`). The workflows barely use it. Count of bkit commands that pass `--invocation=` at HEAD: plan 1 of 52, build 2 of 143, debug 4 of 98, design 1 of 50, ship 0 of 98. A typical line still spells everything out: `.bkit/core/workflows/bkit-plan.md:294` `steps finish --file="{STATUS}" --workflow=plan --step=plan-generate --attempt=1 ... --number=3 --post --title="Generate Plan" --link-ref=dev`. Note: Rated below the ledger's MEDIUM. It is an improvement idea filed in the failures ledger. No open issue names it exactly; issue 910 `Bookkeeping: the engine keeps what the orchestrator remembers` is the nearest. | An improvement idea rather than a bug. Nearest home: [910 "Bookkeeping: the engine keeps what the orchestrator remembers"](https://github.com/cbartens/bkit/issues/910) (open). |
| failures-12 | LOW (ledger: MEDIUM) | FIXED · already done | `audit-deterministic-bookkeeping-agent-ci-handoff-state` — .bkit/core/workflows/bkit-build.md:37; .bkit/core/engine/commands/workflow/runs.ts:2124 | While waiting for CI, the orchestrating agent had to remember by itself how many times it had checked, whether every check errored and whether it had already re-triggered the run, and pass those numbers back in. Evidence: Commit 7ae1a3e8b `move bookkeeping and safe recovery into the engine` (issue 860, 2026-11-12) added `bkit runs handoff`, which stores each check as a row and works the counters out itself. `.bkit/core/workflows/bkit-build.md:37` now says `The engine derives the attempts, errors and re-trigger state from the persisted rows; never supply a counter.` No file under `.bkit/core/workflows/` passes `--poll-result`, `--attempts=`, `--all-errored` or `--retriggered` any more. Test that fails if the engine stops deriving them: `.bkit/core/engine/commands/workflow/runs.test.ts:3780` `derives handoff decisions from persisted poll observations and target identity`. | Append a `CLOSED` row with the same `key`; `references`: commit `7ae1a3e8b`. Test that fails if the bug returns: `.bkit/core/engine/commands/workflow/runs.test.ts:3780`. |
| failures-13 | LOW (ledger: MEDIUM) | FIXED · already done | `audit-deterministic-bookkeeping-manual-audit-output-reconciliation` — .bkit/core/prompts/bkit-audit-generate.md:177 | The audit agent wrote the same findings out several times by hand (the report, the ledger rows, the tracker comment) and had to make the copies and their totals agree. Evidence: Commit 7ae1a3e8b (issue 860). `.bkit/core/prompts/bkit-audit-generate.md:177` now reads `Serialize the findings once: write the audit result JSON ...` and has the engine render the summary with `bkit steps stub --agent=bkit-audit-generate --result-file=<json> --to=<Create>`. Tests: `.bkit/core/engine/commands/workflow/steps.test.ts:2564` `derives audit IDs totals ledger payloads and coverage from one result` and `.bkit/core/engine/commands/workflow/issues.test.ts:857` `renders audit comments from validated result and preserves tracker adapters`. | Append a `CLOSED` row with the same `key`; `references`: commit `7ae1a3e8b`. Test that fails if the bug returns: `.bkit/core/engine/commands/workflow/steps.test.ts:2564`, `.bkit/core/engine/commands/workflow/issues.test.ts:857`. |
| failures-14 | LOW (ledger: MEDIUM) | FIXED · already done | `audit-deterministic-bookkeeping-ledger-append-replay-receipts` — .bkit/core/engine/commands/workflow/ledgers.ts:961 (HEAD) | When an agent's ledger write was interrupted and retried, nothing told it whether the first attempt had already landed, so it had to guess whether to write again. Evidence: Commit 7ae1a3e8b (issue 860) added an operation name to `bkit ledgers append` (`git show HEAD:.bkit/core/engine/commands/workflow/ledgers.ts` lines 961-963, flag `--operation`): a retry with the same name gets the stored receipt back instead of writing twice. Test: `.bkit/core/engine/commands/workflow/ledgers.test.ts:2224` (HEAD) `returns durable append receipt and permits a deliberate same-key update`, inside the block `bkit ledgers append --operation` at line 2201. | Append a `CLOSED` row with the same `key`; `references`: commit `7ae1a3e8b`. Test that fails if the bug returns: `.bkit/core/engine/commands/workflow/ledgers.test.ts:2224`. Only 7 of the 14 prompts that append rows pass `--operation`; the other 7 are the open row `audit-deterministic-bookkeeping-manual-ledger-attribution`. |
| failures-15 | LOW (ledger: MEDIUM) | TRACKED · tracked | `tracker-new-comment-budget-shell-observation-flake` — .bkit/core/engine/commands/workflow/tracker.test.ts:692-745 | A test of comment posting allows 200 thousandths of a second for a real helper program to start and leave a trace, which is too little on a busy machine, so it fails in full test runs and passes alone. Evidence: Test still at `.bkit/core/engine/commands/workflow/tracker.test.ts:692` `it("reserves new comment opportunity within total delivery budget", async () => {`, with bare `budgetMs: 200` at :720 and :733 and a read of the helper's trace file at :737 (`fs.readFileSync(path.join(fake, "slow-calls"), "utf8")`), which is the file reported missing. No commit has changed this test's timing since the last sighting: the newest commits to `tracker.test.ts` are 2d3c9cc37 (2026-11-12) and 8638b680a (2026-11-09). History in the ledger: opened 2026-11-05, closed the same day by 5a9d73742 (steadier fake helper), reopened 2026-11-09 after it failed in a full pre-push gate, recorded again 2026-11-14 by the dependencies audit at commit bcd1b8fc3. Open issue 964, finding D7, names `tracker.test.ts` around `:690-741` as a test that depends on timing and can fail at random. | Point the row at finding D7 of [964 "Review since v6.1.1: tech debt findings and consolidation work"](https://github.com/cbartens/bkit/issues/964) (open). That is an umbrella only: no dedicated issue exists, and this is the most-seen flake (10 sightings), so a task under [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open) is the better home. |
| failures-16 | LOW (ledger: MEDIUM) | UNCONFIRMED · parked | `lib-output-limit-fixture-git-stdin-stall` — .bkit/core/engine/commands/lib.test.ts:757-767 | A test helper that feeds a large blob of data into git once hung silently for about five minutes, and nobody found out why. Evidence: The helper is unchanged at `.bkit/core/engine/commands/lib.test.ts:757-767`: `const res = spawnSync("git", ["hash-object", "-w", "--stdin"], {` with `input: Buffer.alloc(bytes, "x")` and no time limit of its own. The cause of the stall was never identified. What changed since: 3415f750b `fix(929-hung-test-never)` (2026-11-14) added `vitest.child-deadline.ts` and `vitest.setup.ts:128-167`, which give every child process started without its own limit the running test's remaining time, kill it, and throw an error naming the command; guarded by `.bkit/core/engine/audits/repo/vitest-child-deadline.test.ts:22` `stops a spawnSync with no timeout at the remaining time and names it`. | The probe named in Evidence settles it; the diagnosis belongs to `bkit-audit-flakes` and [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open). First run as UNCONFIRMED of three. Commit `3415f750b` now puts a time limit on the stalled call (`lib.test.ts:757-767`). |
| failures-17 | LOW | FIXED · already done | `test-file-script-awake-nested-signal-json` — scripts/ci/bkit-test-awake.test.mjs:39-43 (run from .bkit/core/engine/audits/repo/test-file-script.integration.test.ts:54-58) | A test of the 'keep the Mac awake during tests' script failed once because it read a small status file while another process was still halfway through writing it. Evidence: Fix in commit 401363fa1 `feat(826-append-routine-workflow): debug-remediated (#886)` (2026-11-08, after the row's 2026-11-05 date). Before, the worker wrote the file in place (`fs.writeFileSync(file("ready"), JSON.stringify({`); now `scripts/ci/bkit-test-awake.test.mjs:39-43` writes `ready.tmp` and then `fs.renameSync(file("ready.tmp"), file("ready"));`, so a reader sees either no file or the whole file. The shipped copy `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:39-43` is the same. Test that would fail if the rename were removed, added in the same commit: `scripts/ci/bkit-test-awake.test.mjs:129` `shell cancellation reads complete readiness JSON when publication is interrupted` (it pauses the write halfway on purpose). | Append a `CLOSED` row with the same `key`; `references`: commit `401363fa1`. Test that fails if the bug returns: `scripts/ci/bkit-test-awake.test.mjs:129`. |
| failures-18 | LOW (ledger: MEDIUM) | FIXED · already done | `719-branches-rebase-continue-no-unmerged-paths` — .bkit/core/engine/commands/workflow/worktrees.ts:1392 (HEAD) and .bkit/core/engine/commands/workflow/branches.ts:624 | When a build picked up an existing feature branch and replayed it on top of the latest dev (a rebase), bkit's conflict resolver fixed three files and then stopped, saying git would not carry on although no file was still in conflict. Evidence: Commit 7843b02f1 `fix(888): keep the tree clean while a resume rebase is paused` (2026-11-08 18:26 +1000, after the row of 2026-11-08T01:47Z). Real cause, from closed issue 888 `Resumed rebase fails: setup writes the tracked rebase log mid-rebase`: `bkit worktrees setup` wrote its own note into a file git tracks while the rebase was paused, so git refused to continue. The note now goes into git's private folder: `git show HEAD:.bkit/core/engine/commands/workflow/worktrees.ts` line 1392 `const held = rebaseInProgress(wt) ? rebaseNoteFile(wt) : null;`. Tests that fail if it comes back: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts:650` `%s: a branch that tracks its rebase log can continue the paused rebase`, and `.bkit/core/engine/commands/workflow/branches.test.ts:513` `a refused --continue carries git's own reason`. | Append a `CLOSED` row with the same `key`; `references`: commit `7843b02f1`. Test that fails if the bug returns: `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts:650`, `.bkit/core/engine/commands/workflow/branches.test.ts:513`. Fixed under [888 "Resumed rebase fails: setup writes the tracked rebase log mid-rebase"](https://github.com/cbartens/bkit/issues/888) (closed). |
| failures-19 | LOW (ledger: MEDIUM) | FIXED · already done | `719-select-agent-federation-only-untested` — .bkit/templates/.github/workflows/bkit-cloud.yml:256 | The cloud workflow's step that picks which AI agent to run has a path for a Claude login without an API key (two federation variables instead), and no test covered that path. Evidence: Commit 8638b680a `feat(719-cloud-variants-add): add --auto=codex and allow any wired tracker (#893)` (2026-11-09, after the row of 2026-11-08T12:21Z) added the test `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1491` `recorded claude with both federation variables and no API key selects the claude job`. It runs the real step and expects the claude job to be selected, so deleting the federation clause makes it fail. Code under test: `.bkit/templates/.github/workflows/bkit-cloud.yml:256` `if [ -n "$BKIT_ANTHROPIC_API_KEY" ] \|\| { [ -n "$ANTHROPIC_FEDERATION_RULE_ID" ] && [ -n "$ANTHROPIC_ORGANIZATION_ID" ]; }; then have_claude=true; fi`. | Append a `CLOSED` row with the same `key`; `references`: commit `8638b680a`. Test that fails if the bug returns: `cloud-ctx-step.integration.test.ts:1491`. |
| failures-20 | LOW (ledger: MEDIUM) | FIXED · already done | `719-select-agent-opencode-branch-untested` — .bkit/templates/.github/workflows/bkit-cloud.yml:258 | The same agent-picking step has a path that selects the OpenCode agent when one of three provider keys is set, and no test covered that path. Evidence: Commit 8638b680a `feat(719-cloud-variants-add): add --auto=codex and allow any wired tracker (#893)` added `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:1500-1501`, an `it.each` over `BKIT_OPENCODE_API_KEY`, `BKIT_OPENROUTER_API_KEY` and `BKIT_OLLAMA_API_KEY` titled `recorded opencode with %s selects only the opencode job`. Dropping any one key from the line below fails one of the three cases. Code under test: `.bkit/templates/.github/workflows/bkit-cloud.yml:258` `if [ -n "$BKIT_OPENCODE_API_KEY" ] \|\| [ -n "$BKIT_OPENROUTER_API_KEY" ] \|\| [ -n "$BKIT_OLLAMA_API_KEY" ]; then have_opencode=true; fi`. | Append a `CLOSED` row with the same `key`; `references`: commit `8638b680a`. Test that fails if the bug returns: `cloud-ctx-step.integration.test.ts:1500-1501`. |
| failures-21 | LOW (ledger: MEDIUM) | MIS-FRAMED · superseded | `842-resume-rebase-branches-ts-conflict` — .bkit/core/engine/commands/workflow/branches.ts:271 | During the build of issue 842, replaying the feature branch on top of the latest dev hit a conflict in a source file, and bkit's resolver refused to touch it and backed the rebase out. Evidence: This records one event in one build, not a bug in bkit. The resolver only auto-fixes files it can merge safely (ledgers, lockfiles, generated registers, the install record); for anything else it ends at `.bkit/core/engine/commands/workflow/branches.ts:271` `return "refuse";`, which is the intended behaviour, pinned by `.bkit/core/engine/commands/workflow/branches.test.ts:298` `expect(classifyConflict(p)).toBe("refuse");`. The conflicting file was the resolver's own source, `.bkit/core/engine/commands/workflow/branches.ts`, which the 842 branch rewrote while dev changed it too (log: docs/plans/202611/logs/842-ship-fails-local/rebase-resolve-log.md, REFUSE at commit 19b3b1e03). Issue 842 `Ship fails when the local feature branch differs from GitHub's` is CLOSED and merged as 259c7fc55 (#896). | Append a `CLOSED` row with the same `key`. Reason: one event, not a bug. The conflict resolver refused a real source conflict, as designed (`.bkit/core/engine/commands/workflow/branches.ts:271`, test `.bkit/core/engine/commands/workflow/branches.test.ts:298`). |
| failures-22 | LOW (ledger: MEDIUM) | DUPLICATE · superseded | `locks-dead-process-identity-reclaim-flake` — .bkit/core/engine/commands/workflow/locks.test.ts:135 | A test that checks a lock left behind by a dead process can be taken over failed once inside a full run; the row has no description, only a root-cause note and a summary. Evidence: Same mechanism as `publication-lock-test-fails-under-load-30ms-ps-budget`. The recorded failure (`docs/plans/202611/logs/891-build-gate-stuck/build-group-gate-1-2.md:1642-1652`) is `TypeError: Cannot read properties of null (reading 'owner')` at `locks.test.ts:152:17` after 665ms. So the helper process finished normally and printed `null`: it was refused the lock. The row's root-cause note blames the 3000ms limit at `.bkit/core/engine/commands/workflow/locks.test.ts:148` (`timeout: 3000`), but a 3000ms kill would have failed the earlier check `expect(child.status).toBe(0)` and could not happen in 665ms. The real path is the 30ms budget at `.bkit/core/engine/commands/workflow/locks.test.ts:95` feeding `.bkit/core/engine/commands/workflow/locks.ts:133` `timeoutMs: Math.max(50, Math.min(1000, timeoutMs))`. | Append a `CLOSED` row with the same `key`. Canonical key: `publication-lock-test-fails-under-load-30ms-ps-budget`. This row has no `description`, and its `rootCause` names the wrong time limit. |
| failures-23 | LOW (ledger: MEDIUM) | UNCONFIRMED · parked | `machine-lock-waiting-run-gave-up-before-holder-finished` — .bkit/core/engine/audits/templates/machine-lock.integration.test.ts:711-721 | A test where a second run waits for the first to finish with the test lock failed once because the waiting run did not get the lock; the row has no description, only a root-cause note and a summary. Evidence: Test unchanged at `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:711-721`: `const env = envFor({ LOCAL_STACK_LOCK_WAIT_S: "20" });`, holder holds for 2 seconds, then `expect(second.stdout, second.stderr).toContain("got-it");`. The only record is a one-line summary at `docs/plans/202611/logs/891-build-gate-stuck/build-plan-verify-2-2.md:39`, with no error output. Commits to the lock since the row (872abbdca queue in arrival order, b6c6554fe process-group cleanup, caefc178e, 36ae66b6c, 54ebc648c) do not claim this failure, and the 20-second wait inside the script is a fixed number. | The probe named in Evidence settles it; the diagnosis belongs to `bkit-audit-flakes` and [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open). First run as UNCONFIRMED of three. Also append a correction row: the row has no `description`. |
| failures-24 | LOW (ledger: MEDIUM) | FIXED · already done | `ship-failure-diagnose-remediate-steps-reachable-only-on-resume` — removed | The ship workflow had two steps for diagnosing and fixing a failure that no normal path led to; they could only be entered when a stopped run was resumed. Evidence: Same fix commit b46431c0d `fix(911-ship-failed-merge): drop ship's unreachable diagnose and fix steps and name /bkit-debug on red CI stops` (2026-11-13). The two steps are gone from `.bkit/core/workflows/bkit-ship.md` (Steps 11 and 12 are now `Update Local Dev` :866 and `Close Workflow` :883), and the merge question at :819 reads `Asked from Step 9 or Step 10`. Test that would fail if a resume could reach them again: `.bkit/core/engine/commands/workflow/step-table.test.ts:296` `bkit status resume ignores ship rows for the removed failure steps`; also `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:235`. | Append a `CLOSED` row with the same `key`; `references`: commit `b46431c0d`. Test that fails if the bug returns: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:235`, `step-table.test.ts:297`, `status-holes.test.ts:462`. |
| failures-25 | LOW | CONFIRMED · real work | `design-plan-close-open-questions-file-unnamed` — .bkit/core/workflows/bkit-design.md:590 and :621; .bkit/core/workflows/bkit-plan.md:502 and :533 | The closing steps of the design and plan workflows tell the agent to look at `Open Questions` and ask each one, but never say which file that section is in, and three files have a section with that name or a near one. Evidence: `.bkit/core/workflows/bkit-design.md:590` and `.bkit/core/workflows/bkit-plan.md:502`: `**If** `Open Questions` lists any question → add `--suggest="Want me to ask you the open questions one by one...` ; `.bkit/core/workflows/bkit-design.md:621` and `.bkit/core/workflows/bkit-plan.md:533`: `**If** user requests the open questions one by one → ask each `Open Questions` item on its own, verbatim`. No file is named in any of the four lines. `summary.ts:706-708` and `:725-727` write the summary's `## Open Questions` and put `None` there when it is empty. Note: The row's line numbers have drifted (it cites design :575/:606 and plan :479/:510). Nobody has seen this go wrong in a run; it was found by reading. | `Suggested Issues` row 5 (`bkit-design.md:590`, `:621`; `bkit-plan.md:502`, `:533`). |
| failures-26 | LOW | TRACKED · tracked | `prompts-orchestrator-table-role-names-agent-work` — .bkit/core/.bkit/prompts.md:262-268 | The table that explains which AI model runs each workflow justifies the expensive model with work (merging reviews, resolving design conflicts, choosing a fix strategy) that helper agents and the engine actually do, not the workflow's main agent. Evidence: Still true at `.bkit/core/.bkit/prompts.md:262-265` (source) and the rendered `.bkit/prompts.md:262-265`: `/design` ... `Synthesizes conflicting brainstorms; resolves design ambiguity.`; `/plan` ... `Merges review (pair) + scope-check critiques in one pass; fixes what `tests plan-check` refuses after each plan write.`; `/debug` ... `Picks remediation path under uncertainty; Standard / Pivot / Final escalation.`; rule at :268 `**Rule:** Opus where the orchestrator resolves ambiguity, and Sonnet for a defined sequence.` The work is handed off at `bkit-design.md:392` (`@bkit-design-generate`), `bkit-plan.md:276` (`@bkit-plan-generate`), `bkit-plan.md:416`, `:420`, `:548` (`@bkit-plan-update`), and debug takes its route from `counters route` / `status route` (`bkit-debug.md:403-430`). Open issue 905 names this failures key in its 'Done when' list. | Point the row at [905 "Model-independent orchestrators"](https://github.com/cbartens/bkit/issues/905) (open). |
| failures-27 | LOW | CONFIRMED · real work | `workflows-pr-fallback-body-vs-bodyfile` — .bkit/core/workflows/bkit-design.md:602; bkit-plan.md:514; bkit-debug.md:791; bkit-build.md:1350; bkit-ship.md:316 | When the GitHub command-line tool is unavailable and the agent has to open the pull request another way, the header of each workflow says to take the description from a file, but the step itself says to use the description printed on screen. Evidence: Header line in every workflow (`bkit-design.md:53`, `bkit-plan.md:53`, `bkit-ship.md:53`, `bkit-debug.md:55`, `bkit-build.md:56`): `content of the printed `bodyFile` as `body`, byte-for-byte`. The steps still say `body`: `.bkit/core/workflows/bkit-design.md:602`, `.bkit/core/workflows/bkit-plan.md:514` and `.bkit/core/workflows/bkit-debug.md:791` `create_pull_request` with the printed `title` / `body` / `base` / `head``; `.bkit/core/workflows/bkit-build.md:1350` and `.bkit/core/workflows/bkit-ship.md:316` `with the printed `title`, `body`, `base` and `head``. The engine prints both fields (`.bkit/core/engine/commands/workflow/prs.ts:396-412`). Note: The row's line numbers have drifted. Five one-word edits (`body` to `bodyFile` content) would close it. Not seen in a run; found by reading. | `Suggested Issues` row 5 (`bkit-design.md:602`, `bkit-plan.md:514`, `bkit-debug.md:791`, `bkit-build.md:1350`, `bkit-ship.md:316`). |
| failures-28 | LOW | CONFIRMED · real work | `workflows-no-issue-warning-flag-inside-issue-only-block` — .bkit/core/workflows/bkit-build.md:1299-1306; .bkit/core/workflows/bkit-debug.md:727-734 | The instruction to pass on the 'this run has no tracker issue' warning sits inside a block that starts with 'skip this if there is no issue', so read literally the warning is never passed on. Evidence: True in two of the five workflows, not all five as the row says. `.bkit/core/workflows/bkit-build.md:1299` `**Skip if** `ISSUE_ID` empty. Re-read the issue:` opens the block and :1306 `**If** the no-issue warning was emitted → add `--warning="<that warning>"`.` is its last line; the same pair is at `.bkit/core/workflows/bkit-debug.md:727` and :734. In `bkit-design.md:587-589`, `bkit-plan.md:499-501` and `bkit-ship.md:894-896` the line stands in a block of its own with no 'Skip if', and that was already so at the row's date (commit 4b8e3c772). `--warning` becomes line 1 of the final message (`workflows.ts:1913` at HEAD). The existing test `.bkit/core/engine/commands/workflow/workflow-shape.test.ts:1795` checks the line's wording, not where it sits. Note: The row's other point (a render without a tracker strips the line) is harmless: the warning is only ever emitted in a render with a tracker (`bkit-build.md:380` is inside a tracker-only block). Fix is to move the line out of the 'Skip if' block in build and debug, as design, plan and ship already have it. Not seen in a run; found by reading. | `Suggested Issues` row 5. Correct the row too: it is true in build (`bkit-build.md:1299-1306`) and debug (`bkit-debug.md:727-734`) only, not in all five workflows. |
| failures-29 | LOW (ledger: MEDIUM) | DUPLICATE · superseded | `916-build-rebase-add-add-conflict-plan-logs` — .bkit/core/engine/commands/workflow/branches.ts:271 | The build of issue 916 could not start for the same reason: the reviewed plan document existed both on dev and on the leftover planning branch, and bkit's resolver refused the conflict. Evidence: Same defect as `951-build-rebase-plan-v2-reviewed-add-add-conflict`. For 916: plan documents landed on dev as one combined commit (efef85253), and the replay stopped on the `apply-review` commit 7adf3b980 (docs/plans/202611/logs/916-tests-lock-waiting/rebase-resolve-log.md). The refusal is `.bkit/core/engine/commands/workflow/branches.ts:271` `return "refuse";`. | Append a `CLOSED` row with the same `key`. Canonical key: `951-build-rebase-plan-v2-reviewed-add-add-conflict`. Carry this sighting into that row's count. |
| failures-30 | LOW | CONFIRMED · real work | `publication-lock-test-fails-under-load-30ms-ps-budget` — .bkit/core/engine/commands/workflow/locks.test.ts:95; .bkit/core/engine/commands/workflow/locks.ts:133 and :162-164 | Two tests of the lock that stops two runs posting the same comment give the code only 30 thousandths of a second, which is not enough when the machine is busy, so they fail at random. Evidence: `.bkit/core/engine/commands/workflow/locks.test.ts:95` `const options = { target: "github/o/r/12", invocation: "build/run-2", timeoutMs: 30 };`. `.bkit/core/engine/commands/workflow/locks.ts:162` sets the deadline from that 30ms, runs a git command, then at :164 calls `processStart(process.pid, end - performance.now())`, which starts the `ps` program with `timeoutMs: Math.max(50, Math.min(1000, timeoutMs))` (:133). If `ps` takes more than 50ms to start, no start time comes back, the lock is refused, and the tests at :115 and :135 fail. I read the path end to end; I did not measure how long `ps` takes under load. Note: This is the canonical row for the pair. Neither `locks.ts` nor `locks.test.ts` has had these lines changed since the row was written. | A task under [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open) (`locks.test.ts:95`, `locks.ts:133`, `:162-164`). Canonical row for `locks-dead-process-identity-reclaim-flake`. |
| failures-31 | LOW (ledger: MEDIUM) | DUPLICATE · superseded | `912-build-rebase-add-add-plan-v2-reviewed` — .bkit/core/engine/commands/workflow/branches.ts:271 | The build of issue 912 could not start because replaying the leftover planning branch on top of dev found the reviewed plan document added on both sides, and bkit's resolver refused it. Evidence: Same defect as `951-build-rebase-plan-v2-reviewed-add-add-conflict`; full mechanism is on that row. For 912: the planning phase landed the plan documents on dev as one combined commit (6400d7f97), the feature branch kept its original separate commits, and the replay stopped on the `apply-review` commit cd906fe85 (docs/plans/202611/logs/912-debug-loop-question/rebase-resolve-log.md). The refusal is `.bkit/core/engine/commands/workflow/branches.ts:271` `return "refuse";`. | Append a `CLOSED` row with the same `key`. Canonical key: `951-build-rebase-plan-v2-reviewed-add-add-conflict`. Carry this sighting into that row's count. |
| failures-32 | LOW (ledger: MEDIUM) | FIXED · already done | `audit-dependencies-renovate-pushes-to-open-pr-branches-every-day-ou` — .github/renovate.json5:90 | Renovate is meant to work only on Mondays, but it was re-pushing its already-open pull requests every day, which re-ran the whole CI each time. Evidence: Commit e2fef117a `fix(617-renovate-example-hardening): stop Renovate and Dependabot rebasing open PRs by themselves` (2026-11-14 11:08 +1000) set `.github/renovate.json5:90` `rebaseWhen: "never",` (same line in `.bkit/templates/.github/renovate.json5:90`). The row was written 30 minutes later from an audit that read the older commit bcd1b8fc3. At the Renovate version this repo runs (`.github/workflows/bkit-renovate.yml:88` `renovate-version: "44.221.6"`) the source file `lib/workers/repository/update/branch/reuse.ts:85-93` returns `skip-update` for an existing branch when `rebaseWhen` is `never`, so an open pull request's branch is not pushed to on any day. Test that fails if the setting is removed: `.bkit/core/engine/audits/templates/templates-content.test.ts:292` `never rebases a Renovate PR by itself (no CI re-run when another PR merges)`; the repo copy is tied to the template by `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:258`. | Append a `CLOSED` row with the same `key`; `references`: commit `e2fef117a`. Test that fails if the bug returns: `templates-content.test.ts:292`. Two things the close row should say: the fix is `rebaseWhen: "never"` (`.github/renovate.json5:90`), not what the row suggested, and it is on `dev` only; `origin/main` still has `rebaseWhen: "conflicted"`. |
| failures-33 | LOW (ledger: MEDIUM) | CONFIRMED · real work | `audit-dependencies-vite-6-4-5-is-in-range-of-vendor-only-critical-a` — withheld (security row) | Security row: key, verdict and severity only. | `bkit-audit-security`. The repo is public, so the template sends this row to a draft repository security advisory; this run files none. |
| failures-34 | LOW (ledger: MEDIUM) | CONFIRMED · real work | `audit-dependencies-cross-spawn-the-first-runtime-dependency-has-had` — package.json:251 | bkit ships with one outside library that its users also install (cross-spawn, which starts other programs), that library has had no release for a long time, and nobody recorded a decision to keep or replace it. Evidence: `package.json:251` `"cross-spawn": "7.0.6"` is still the pinned runtime dependency, and `grep -c cross-spawn docs/decisions.jsonl` returns 0, so no decision is recorded. Source of the row: docs/audits/202611/dependencies.md (audited bcd1b8fc3, 2026-11-14). Note: Rated below the ledger's MEDIUM. A one-line decision row (keep, with the reason) would close it. | A one-line decision row (`package.json:251`), under [482 "Dependency triage"](https://github.com/cbartens/bkit/issues/482) (open). |
| failures-35 | LOW | CONFIRMED · real work | `audit-dependencies-release-age-check-never-clears-for-updates-with-` — .github/renovate.json5:75 | Renovate waits a set number of days after a release before it lets an update through, and for updates that carry no release date that waiting check stays on hold for ever, so the pull request never becomes mergeable. Evidence: Checked live today with `gh pr checks`: PR 735 (lock file maintenance, opened 2026-10-29) and PR 898 (ubuntu image digest, opened 2026-11-09) both still show `renovate/stability-days` pending with `Updates have not met minimum release age requirement`, 18 and 7 days after opening. The config is unchanged: `.github/renovate.json5:75` `minimumReleaseAge: "7 days",` and the monthly `lockFileMaintenance` block at lines 81-84. Note: The symptom is confirmed; the cause (the updates have no publish date for Renovate to count from) is the audit's explanation and I did not confirm it in Renovate's source. The Trivy row below is related (same missing-date cause, per the audit) but is about a different update and a different symptom. | Work it under [482 "Dependency triage"](https://github.com/cbartens/bkit/issues/482) (open) (`.github/renovate.json5:75`; pull requests 735 and 898 are stuck on `renovate/stability-days`). |
| failures-36 | LOW | CONFIRMED · real work | `audit-dependencies-trivy-0-76-2-is-detected-on-the-dashboard-but-ne` — .github/workflows/bkit-trivy.yml:64 | Renovate can see that a newer version of Trivy (the vulnerability scanner the CI runs) exists, lists it on its dashboard, but never opens a pull request for it, so the scanner stays on the old version. Evidence: `.github/workflows/bkit-trivy.yml:64` still reads `uses: docker://ghcr.io/aquasecurity/trivy:0.75.0@sha256:af6acf9a...` (the template twin is the same). The dashboard issue 328 `Dependency Dashboard`, updated 2026-11-15T13:55Z, lists the update to 0.76.2 with no pull request and not under its pending-checks section. Trivy v0.76.2 was released 2026-11-05, so the 7-day wait is long over. Note: The audit groups this with the release-age row above (image tags on ghcr.io carry no publish date, and no rule here reads Trivy from GitHub releases, which do). I kept them separate because they are different updates with different symptoms: that one opens a pull request that never clears, this one never opens a pull request. | Work it under [482 "Dependency triage"](https://github.com/cbartens/bkit/issues/482) (open) (`.github/workflows/bkit-trivy.yml:64`). |
| failures-37 | LOW | UNCONFIRMED · parked | `workflow-tests-red-proved-row-spawnsync-etimedout-under-load` — .bkit/core/engine/commands/workflow/tests.test.ts:2752 | One test of the 'which tests still need running' code failed once because a helper process it started ran out of time while the machine was busy. Evidence: Test still at `.bkit/core/engine/commands/workflow/tests.test.ts:2752` `it("a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row", async () => {`, with no time limit of its own. The `spawnSync ETIMEDOUT` error comes from the rule added by 3415f750b (2026-11-14) that a helper process gets only the running test's remaining time. Since the row, 36ae66b6c (2026-11-15) raised that time on a developer machine from 5 seconds times a load factor to a fixed 30 seconds. 3e08269f7 (2026-11-15) touched the file but not this test. | The probe named in Evidence settles it; the diagnosis belongs to `bkit-audit-flakes` and [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open). First run as UNCONFIRMED of three. |
| failures-38 | LOW | DUPLICATE · superseded | `land-test-dev-moved-every-push-git-timeout-under-load` — .bkit/core/engine/commands/land.test.ts:440 | One test of the 'land on dev' code ran out of time on a git command once, while the machine was very busy, and passes when run alone. Evidence: Same test, same symptom as the older open row keyed `.bkit/core/engine/commands/land.test.ts pushToDev > dev moved before every push: exhausted, nothing landed` (first written 2026-11-03, MEDIUM, 2 updates: timed out in a full gate with no assertion mismatch, passed alone). The test is still at `.bkit/core/engine/commands/land.test.ts:440` `it("dev moved before every push: exhausted, nothing landed", async () => {`. No commit has touched `land.test.ts` or `land.ts` since this row's date (2026-11-14). What did change: 36ae66b6c `fix(814-local-test-limits): use fixed local test limits that only catch hangs` (2026-11-15) raised the limit for a unit test on a developer machine from 5 seconds times a load factor to a fixed 30 seconds. | Append a `CLOSED` row with the same `key`. Canonical key: the older open row `.bkit/core/engine/commands/land.test.ts pushToDev > dev moved before every push: exhausted, nothing landed` (first recorded before the release, so outside this run's window). |
| failures-39 | LOW | CONFIRMED · real work | `debug-failure-path-handover-exit-9-11-no-not-pushed-line` — .bkit/core/workflows/bkit-debug.md:119-122 | When a debug run fails and its hand-over note could not be pushed for one of two reasons (an open pull request was kept, or the local dev checkout failed), the final message does not tell the owner that the note exists only on their machine. Evidence: `.bkit/core/workflows/bkit-debug.md:119-122` (Failure Path step 5) routes only `**If** exit 80`, `**If** exit 10 → the record did not reach the remote: add the line `Record not pushed: ...`` and `**Else** → ... step 6`. Exits 9 and 11 land in Else and get no `Record not pushed` line. The owner-Stop path does it right at `.bkit/core/workflows/bkit-debug.md:171`: `with exit 9 and exit 11 taking the exit 10 route`. Both exits are real: `workflows.ts` at HEAD defines `EXIT_OPEN_PR_KEPT = 9` (:168) and `EXIT_FLUSH_FAILED = 11` (:172), and `branches.ts:1000-1011` returns `skipped: "open-pr"` when the branch has an open PR. Note: One-line fix: add `exit 9` and `exit 11` to the exit 10 branch at :121, as the Loop Question already says in words. `ship-stop-handover-and-lock-release-in-one-block` is the same family (hand-over exit codes) but a different file and a different defect. | `Suggested Issues` row 5 (`.bkit/core/workflows/bkit-debug.md:119-122`: exits 9 and 11 fall to Else with no `Record not pushed` line). |

**If** the run finds nothing → write one row: `None`.

## Report

### Summary

- **Audited commit:** `2e4c12ff7` on `dev` (the `bkit:anchor` `baseSha`). Line numbers in Evidence were read at commit `6bdafabc5`. This report is stamped at `2e4c12ff7`, one commit later; that commit adds 52 lines above the cited code in `.bkit/core/engine/commands/workflow/ledgers.ts`, moves the unguarded copy in `.bkit/core/engine/commands/workflow/worktrees.ts` from line 640 to 652, and also touches `.bkit/core/engine/commands/workflow/workflows.ts` and the three matching test files. Find cited code by its text, not its line, in those files.
- **Scope of this run:** run 2 of [968 "Sweep the deferrals and failures parked since v6.1.1 before v6.2"](https://github.com/cbartens/bkit/issues/968) (open): the 39 open rows first recorded since v6.1.1 (`firstTs >= 1793750400000`, 2026-11-04 UTC). Each was checked against the code by one of two read-only checkers; every FIXED row's commit and test, and three CONFIRMED rows, were re-read by hand.
- **Findings by severity:** CRITICAL 0 · HIGH 0 · MEDIUM 6 · LOW 33. One finding per ledger row. Severity is this run's reading of the bug's effect; the ledger's own value is shown beside it where the two differ. No row is rated above the ledger; the two `HIGH` rows in scope are read as `MEDIUM`.
- **Age-target breaches:** 0. No open `CRITICAL` row. The four open `HIGH` rows are all younger than 30 days: `capability-register-drift-shipped-by-pr-708-reds-dev-capstone` 20 days, `bkit-cloud-opencode-job-never-installs-repo-deps` 18 days, `audit-deterministic-bookkeeping-manual-ledger-attribution` 10 days, `audit-deterministic-bookkeeping-validation-rejection-hard-stop` 10 days.
- **Coverage:** 39 / 118 open rows verified (33.1%). Not verified: 62 rows first recorded between the previous report (2026-11-02) and the release line (2026-11-04) (MEDIUM 38 · LOW 24), and 17 older rows. See `Not Checked`.
- **Verdicts over the 39 verified rows:** CONFIRMED 14 · FIXED 12 · MIS-FRAMED 1 · TRACKED 3 · UNCONFIRMED 5 · DUPLICATE 4 · OTHER 0.
- **The five verdicts issue 968 asks for:** already done 12 · superseded 5 · tracked 3 · parked 5 · real work that should have been finished 14. Mapping: FIXED = already done; MIS-FRAMED and DUPLICATE = superseded; TRACKED = tracked; UNCONFIRMED = parked; CONFIRMED = real work.
- **What matters most:** 12 of the 39 rows describe bugs the code no longer has, each with a test that guards the fix, and can close now. One confirmed bug has no issue and has stopped a build three times (failures-5).
- **No CI check** goes red on an open `CRITICAL` failure; with no open `CRITICAL` row there is no green-beside-critical finding.
- **Not done by this run, on instruction:** no ledger row appended, no issue, comment or security advisory written, the template's `Project Instructions` left untouched, nothing committed.

### Previous Run

The previous report is `docs/audits/202611/failures.md` (commit `67a6e07e1`, 2026-11-02, bkit 6.0.0): 25 open rows, all 25 verified, 18 findings (HIGH 2 · MEDIUM 10 · LOW 6). Since then 57 keys became `CLOSED` in the ledger. This run did not match those closes to the previous report's findings one by one; the per-finding closure rate is in `Not Checked`.

### Closures

Not re-verified. The previous report's FIXED and MIS-FRAMED verdicts were not re-read at `HEAD`: this run was scoped to rows first recorded since v6.1.1, and all of those are newer than the previous report. Failure rate: not measured (`Not Checked`).

### Trend

<!-- prettier-ignore -->
| Measure | This run | Previous report |
| --- | --- | --- |
| Ledger lines / keys at `HEAD` | 362 / 270 | 139 / 120 |
| Open rows (winning `status != "CLOSED"`) | 118: `OPEN` 101, `TRIAGED` 17, no `status` 0 | 25: `OPEN` 22, `TRIAGED` 1, no `status` 2 |
| Open by severity | CRITICAL 0 · HIGH 4 · MEDIUM 69 · LOW 45 | CRITICAL 0 · HIGH 2 · MEDIUM 10 · LOW 13 |
| Closed since the previous report | 57 | 83 in the 30 days before it |
| Rows added (`ledgers.failures.added` over 81 `outcome` rows since the previous report) | 109 | not recorded |
| `CRITICAL` older than 7 days | 0 | 0 |
| `HIGH` older than 30 days | 0 (`capability-register-drift-shipped-by-pr-708-reds-dev-capstone` 20 days, `bkit-cloud-opencode-job-never-installs-repo-deps` 18 days, `audit-deterministic-bookkeeping-manual-ledger-attribution` 10 days, `audit-deterministic-bookkeeping-validation-rejection-hard-stop` 10 days) | 0 |
| Oldest open row | `github-mcp-search-issues-silently-returns-zero-private-repo`, `firstTs` 2026-07-14, 124 days (`MEDIUM`) | the same row, 110 days |
| Gate on open `CRITICAL` failures | Absent | Absent |
| Future `ts` | None | None |
| Rows verified / rows open | 39 / 118 | 25 / 25 |

Open rows by `category`: `testing` 74, `agentic` 15, `none` 12, `correctness` 5, `other` 3, `tooling` 3, `docs` 3, `ci` 1, `observability` 1, `infra` 1. The 39 rows in scope: `agentic` 13, `testing` 9, `none` 8, `correctness` 5, `docs` 3, `infra` 1.

Fold: `node dist/cli.js ledgers query --ledger=failures --limit=2000 --json` (last row wins per `key`), open = `status != "CLOSED"`.

### Incidents

none. No row in scope records an event on production or preview: bkit is a command-line tool with no deployed service, and every row was found in a local run, a review or CI. No postmortem is owed.

### Recurrences

Count = the winning row's `updates` (status-only appends included, as the template sets for `category: "testing"`).

<!-- prettier-ignore -->
| Rank | Key | Count | In this run's scope |
| --- | --- | --- | --- |
| 1 | `tracker-new-comment-budget-shell-observation-flake` | 10 | yes, failures-15 |
| 2 | `block-locality-audit-quote-mask-pairs-comment-apostrophe-across-lines` | 6 | no |
| 3 | `runs-wait-cli-found-flaky-under-full-gate` | 6 | no |
| 4 | `github-mcp-search-issues-silently-returns-zero-private-repo` | 5 | no |
| 5 | `instructions-corpus-store-timeout-under-full-gate` | 5 | no |
| 6 | `runs-test-ci-refuses-not-open-pr-timeout-under-full-suite` | 5 | no |
| 7 | `runs-revalidate-pr-head-auth-timeout-under-full-gate` | 4 | no |
| 8 | `runs-context-ref-labels-timeout-under-full-gate` | 4 | no |
| 9 | `gateguard-opencode-patch-tests-flaky-under-full-audits-run` | 4 | no |
| 10 | `instructions-retired-clause-timeout-under-full-gate` | 4 | no |

Previous report's ranking: `block-locality-audit-quote-mask-pairs-comment-apostrophe-across-lines` first with 4 appends, then four test rows at `updates` 2. All five are still in the top ten above, with higher counts.

Rows in scope seen more than once: failures-15 (10), failures-7 (2), failures-16 (2). One defect recurred under three different keys, which `updates` cannot show: failures-5 with its two duplicates.

Regressions: no `CLOSED` key has a later open row with the same `key` (the fold's winner is the latest row). A search for a closed defect that came back under a new key was not run across the 57 keys closed since the previous report (`Not Checked`). Error-tracker events after a close: not applicable, there is no error tracker.

### Classes

**(a) Known errors and their workaround.**

- failures-15 (10 sightings): `docs/knowledge.jsonl` has one `ACTIVE` row for timeouts under full local parallelism (`local-pnpm-test-full-parallelism-integration-timeouts-flake`), which covers the class. No row names this test. No new row proposed.
- failures-5 (three sightings under three keys): no `ACTIVE` knowledge row gives the workaround, and the failure row itself has no `remediation`. Finding. Expected: a `docs/knowledge.jsonl` row, once the debug run in `Suggested Issues` row 1 has established what the safe workaround is; this run did not establish it.

**(b) Counts.** Open rows by `category`: `testing` 74, `agentic` 15, `none` 12, `correctness` 5, `other` 3, `tooling` 3, `docs` 3, `ci` 1, `observability` 1, `infra` 1. 12 open rows have no `category`.

Top recurring class: tests that fail a wall-clock time limit when the machine is busy (`testing`, 74 of 118 open rows; 7 of the ten most-seen rows carry that category, and the most-seen row is a test flake with no `category`). Gate candidate for `bkit-audit-gates`: a check on new tests that assert a wall-clock limit.

Second class, new since the release: workflow steps whose wording sends a run down the wrong path, found by reading (`agentic`, 13 of the 39 rows in scope).

### Checked

- All 39 open rows first recorded since v6.1.1: claim read, code path read at `6bdafabc5` by text search and file reads, one verdict each.
- Every FIXED row: the fix commit is an ancestor of `HEAD` (`7843b02f1`, `8638b680a`, `e2fef117a`, `7ae1a3e8b`, `b46431c0d`, `401363fa1`), and the named test exists at the cited file. One checker citation was corrected: the ship test is at `.bkit/core/engine/audits/workflows/ship-invariants.test.ts:235`.
- Re-read by hand at `2e4c12ff7`: `.bkit/core/workflows/bkit-ship.md:846-852`, `.bkit/core/workflows/bkit-debug.md:119-122`, `.github/renovate.json5:115`.
- CI gate on open `CRITICAL` failures: absent, as in the previous report.
- Duplicate hunt across both ledgers: 4 duplicate keys in three sets.
- Rows with an empty `description`: failures-22 (`locks-dead-process-identity-reclaim-flake`), failures-23 (`machine-lock-waiting-run-gave-up-before-holder-finished`).

Rows first recorded since v6.1.1 that the ledger already shows `CLOSED` (18). Taken as recorded; not re-checked against code:

<!-- prettier-ignore -->
| Key | Severity | First recorded | Closed |
| --- | --- | --- | --- |
| `consumer-adoption-fixes-stale-capability-register` | LOW | 2026-11-04 | 2026-11-04 |
| `catalog-progress-authority-render-concurrency-timeout` | MEDIUM | 2026-11-05 | 2026-11-05 |
| `tracker-boundary-fault-matrix-concurrency-timeout` | MEDIUM | 2026-11-05 | 2026-11-15 |
| `landed-cleanup-discards-staged-index-content` | HIGH | 2026-11-05 | 2026-11-05 |
| `ship-reconciliation-refuses-tracked-run-bookkeeping` | HIGH | 2026-11-05 | 2026-11-05 |
| `ship-resolver-merge-target-flag-missing` | HIGH | 2026-11-05 | 2026-11-05 |
| `ship-coverage-omits-semantic-merge-results` | HIGH | 2026-11-05 | 2026-11-05 |
| `ship-late-feature-code-skips-reconciliation` | HIGH | 2026-11-05 | 2026-11-05 |
| `ship-mcp-gate-trusts-unscoped-nested-ci` | HIGH | 2026-11-05 | 2026-11-05 |
| `ship-raw-git-target-resolution-violates-workflow-boundary` | MEDIUM | 2026-11-05 | 2026-11-05 |
| `awake-readiness-json-publication-race` | MEDIUM | 2026-11-06 | 2026-11-08 |
| `worktree-own-env-copy-on-resume` | MEDIUM | 2026-11-07 | 2026-11-07 |
| `markdown-ci-url-label-parsing` | MEDIUM | 2026-11-07 | 2026-11-07 |
| `debug-setup-rebase-invalidates-ci-ancestry` | MEDIUM | 2026-11-07 | 2026-11-07 |
| `worktree-own-env-skip-windows-separators` | MEDIUM | 2026-11-07 | 2026-11-07 |
| `842-remote-branch-retention-unapproved` | MEDIUM | 2026-11-09 | 2026-11-09 |
| `debug-ci-evidence-local-round-artifact-missing-in-pre-push` | MEDIUM | 2026-11-13 | 2026-11-13 |
| `guardrails-cursor-dense-script-linear-time-flakes-under-load` | LOW | 2026-11-14 | 2026-11-15 |

**Issues and pull requests named in this report** (number, title, state on 2026-11-16, link):

<!-- prettier-ignore -->
| Number | Title | State | Link |
| --- | --- | --- | --- |
| 328 | Dependency Dashboard | open | https://github.com/cbartens/bkit/issues/328 |
| 481 | Flake triage | open | https://github.com/cbartens/bkit/issues/481 |
| 482 | Dependency triage | open | https://github.com/cbartens/bkit/issues/482 |
| 719 | Cloud variants: add --auto=codex and allow any tracker | closed | https://github.com/cbartens/bkit/issues/719 |
| 735 | chore(deps): Lock file maintenance | open | https://github.com/cbartens/bkit/pull/735 |
| 832 | chore(deps): Update github-actions | closed | https://github.com/cbartens/bkit/pull/832 |
| 842 | Ship fails when the local feature branch differs from GitHub's | closed | https://github.com/cbartens/bkit/issues/842 |
| 860 | Move deterministic bookkeeping and safe recovery into the engine | closed | https://github.com/cbartens/bkit/issues/860 |
| 886 | feat(826-append-routine-workflow): debug-remediated | merged | https://github.com/cbartens/bkit/pull/886 |
| 888 | Resumed rebase fails: setup writes the tracked rebase log mid-rebase | closed | https://github.com/cbartens/bkit/issues/888 |
| 893 | feat(719-cloud-variants-add): add --auto=codex and allow any wired tracker | merged | https://github.com/cbartens/bkit/pull/893 |
| 896 | feat(842-ship-fails-local): ship no longer fails when the local branch differs from GitHub's | merged | https://github.com/cbartens/bkit/pull/896 |
| 898 | chore(deps): Update ubuntu:26.04 Docker digest to 6a06111 | open | https://github.com/cbartens/bkit/pull/898 |
| 905 | Model-independent orchestrators | open | https://github.com/cbartens/bkit/issues/905 |
| 910 | Bookkeeping: the engine keeps what the orchestrator remembers | open | https://github.com/cbartens/bkit/issues/910 |
| 912 | Debug loop question asks Stop with failure counts "? → ?" | closed | https://github.com/cbartens/bkit/issues/912 |
| 913 | Owner Stop writes the full handover in debug, build and ship | open | https://github.com/cbartens/bkit/issues/913 |
| 916 | Tests lock: waiting runs win at random, so one can wait out its limit | closed | https://github.com/cbartens/bkit/issues/916 |
| 919 | Worktree setup tries a second worktree when the session already sits on feat/{FID} | open | https://github.com/cbartens/bkit/issues/919 |
| 951 | Build: repeat whole-feature checks re-check everything, costing hours | closed | https://github.com/cbartens/bkit/issues/951 |
| 958 | Engine writes the files agents now hand-craft with shell scripts | open | https://github.com/cbartens/bkit/issues/958 |
| 964 | Review since v6.1.1: tech debt findings and consolidation work | open | https://github.com/cbartens/bkit/issues/964 |
| 968 | Sweep the deferrals and failures parked since v6.1.1 before v6.2 | open | https://github.com/cbartens/bkit/issues/968 |
| 974 | Review prompts ask for the report twice, with rules the engine refuses | open | https://github.com/cbartens/bkit/issues/974 |

### Not Checked

- **Rows outside the scope line:** 79 open rows were not verified. 62 of them (MEDIUM 38 · LOW 24) were first recorded between the previous report (2026-11-02T00:14Z) and the release line (2026-11-04T00:00Z), so neither report covers them. The other 17 predate the previous report. Two of the four open `HIGH` rows are among the unverified.
- **Step 2, closures:** the previous report's FIXED and MIS-FRAMED verdicts were not re-verified at `HEAD`, and no per-finding closure rate was computed.
- **Step 5, regressions under a new key:** not searched across the keys closed since the previous report.
- **Tests:** none were run. Each regression test was located by file and line, not executed, so "the test fails if the bug returns" rests on reading it.
- **Error tracker:** not applicable; there is none, so no event counts.
- **Step 8, standards:** no anchor standard was fetched this run; versions stay as the previous report recorded them on 2026-11-02.
- **Language server:** not used. Reach was read from the workflow text and the code, not from a caller graph.
- **Security row:** the repo is public, and the template sends a security row to a draft repository security advisory. This run was told to write nothing to GitHub, so none was filed.
- **Line drift:** see the note in `Summary`.
- **Skipped on instruction:** the audit procedure's steps that edit the template's `Project Instructions`, post the report to an issue, and commit.

### Standards Coverage

No standard was re-read this run (`Not Checked`); the versions are those the previous report read on 2026-11-02.

<!-- prettier-ignore -->
| Practice | Status | Note |
| --- | --- | --- |
| Known-error records with a workaround | Finding, Step 6 | failures-5 was hit three times and has no workaround on record |
| Proactive problem review | Checked, Steps 3-7 | This run is the review, for the rows since the release only; 79 open rows had none |
| Postmortem action items | Not applicable | No incident row in scope (`Incidents`) |
| Triage resolution states, including "incomplete" | Checked, Step 7 | 5 rows are UNCONFIRMED, each with the probe that settles it; all on their first run |
| Age targets (7 days `CRITICAL`, 30 days `HIGH`) | Checked, Step 3 | 0 breaches. The oldest open `HIGH` row reaches its target in about 10 days |

### Beyond the Steps

**(a) Changes since the previous report that touch failures.**

- Commit `7ae1a3e8b` (the 860 build) moved ledger reads, appends and replay receipts into the engine. Verdict: it fixed five rows in scope (failures-12, failures-14, failures-9, failures-13, failures-2) and left one half done (failures-1).
- Commit `b46431c0d` removed ship's diagnose and remediate steps. Verdict: it fixed two rows in scope; neither row was closed by that build.
- Commit `3415f750b` put time limits on git calls in tests. Verdict: it bounds one unconfirmed stall (failures-16) without explaining it.
- CI gate on open `CRITICAL` failures: still absent.
- Flake register: [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open) is the standing home; the rows in `Suggested Issues` row 6 have no task there.

**(b) What an owner of this ledger would flag that no step asks about.**

- **Builds fix bugs without closing their rows.** 12 of the 39 rows in scope were already fixed, by six commits, and each row stayed open. The step that closes a failure row when its fix lands is not doing so.
- **The open count went from 25 to 118 in two weeks**, and 74 of those are test rows. Each load-related test failure gets a key of its own, so one cause (a busy machine) shows as dozens of rows.
- **One real bug is spread over three keys** (failures-5), so no single row showed that it had happened three times.
- **62 open rows belong to no run**: they fall between the previous report and this run's scope line, and 38 of them are `MEDIUM`.
- **Thin rows:** 2 rows in scope have no `description`, and 12 open rows have no `category`.

### Suggested Issues

<!-- prettier-ignore -->
| # | Title | Findings | Severity | Next Step | Reason |
| --- | --- | --- | --- | --- | --- |
| 1 | Build cannot start when the planning branch outlived the plan close | failures-5 | MEDIUM | `/bkit-debug` | Seen three times in five days under three keys. `dev` holds the plan documents as one combined commit, so replaying the surviving planning branch collides on `plan-v2-reviewed.md` and the resolver refuses, correctly (`branches.ts:271`). Why the branch survives the plan close is not written down. |
| 2 | Dependency triage: Renovate pull requests fail the template copy check, and four smaller rows | failures-4, failures-35, failures-36, failures-34, failures-33 | MEDIUM | manual | Work them as tasks under the standing issue [482 "Dependency triage"](https://github.com/cbartens/bkit/issues/482) (open); none has a task of its own there today. The security row goes to `bkit-audit-security`. |
| 3 | Ledger rows: let the engine stamp who wrote them in every appending prompt | failures-1, failures-11 | MEDIUM | `/bkit-build` | 7 of the 14 prompts that append ledger rows still copy the agent name and model by hand, so a row can name the wrong writer. The 860 build moved the other 7. Related: [910 "Bookkeeping: the engine keeps what the orchestrator remembers"](https://github.com/cbartens/bkit/issues/910) (open). |
| 4 | Ship Stop: the handover push and the lock release share one shell block | failures-6 | MEDIUM | manual | Add it to the acceptance criteria of [913 "Owner Stop writes the full handover in debug, build and ship"](https://github.com/cbartens/bkit/issues/913) (open). A failed lock release reads as a failed handover (`.bkit/core/workflows/bkit-ship.md:846-852`). |
| 5 | Workflow wording fixes (four rows) | failures-39, failures-25, failures-28, failures-27 | LOW | `/bkit-build` | Four small defects in workflow text, each read end to end. One build can take them together. |
| 6 | Flake triage: one confirmed load flake, five unconfirmed, and the most-seen flake | failures-30, failures-15, failures-7, failures-8, failures-16, failures-23, failures-37 | LOW | manual | Tasks under the standing issue [481 "Flake triage"](https://github.com/cbartens/bkit/issues/481) (open). The diagnosis belongs to `bkit-audit-flakes`. |
| 7 | Point two tracked rows at their issues | failures-10, failures-26 | LOW | manual | A ledger write for run 3: `TRIAGED`, with the issue in `references`. |
| 8 | Run 3 of issue 968: append the close rows | failures-2, failures-3, failures-9, failures-12, failures-13, failures-14, failures-17, failures-18, failures-19, failures-20, failures-21, failures-22, failures-24, failures-29, failures-31, failures-32, failures-38 | MEDIUM | manual | 17 rows: 12 fixed with a test that guards the fix, 1 mis-framed, 4 duplicate keys. Apply only after the owner has reviewed this report (`@bkit-utility-update-failures`). |

### Process Improvements

- **Universal** (proposed template changes; the template is untouched):
  - Step 3: add a rotation rule for a large open set, so a scoped run records where the next one starts and no rows fall between two runs.
  - Step 5: say how to count a defect that recurs under different keys; `updates` on one key misses it.
  - Step 4 or a new defect step: list an empty `description` and a missing `category` as data defects with an `Expected` correction row.
  - Findings severity table: say which severity a FIXED row and an UNCONFIRMED flake take; this report used the bug's own effect.
- **Project:** none applied. This run was told to write only the two reports, so `Project Instructions` below the `bkit:end` marker in `docs/templates/bkit-audit-failures.md` is unchanged.

### 🔒 Gate 3: Report Check

- [x] **No placeholders:** no `PENDING` is left.
- [x] **Summary:** `Summary` gives the count per severity.
- [x] **Age breaches:** `Summary` gives the age-target breach count.
- [x] **Coverage:** `Summary` gives rows verified / rows open.
- [x] **Series:** the report shows open count and the recurrence ranking beside the previous report's numbers, or marks the run as baseline.
- [x] **Writes:** this run changed only this report and the template's `Project Instructions`. This run changed only this report; the template was not edited.
- [x] **Throwaways removed:** every throwaway worktree or remote target is removed. No worktree or remote target was created. Scratch files stay in the gitignored `tmp/968/`.
- [x] **Process Improvements:** `Universal` and `Project` are both filled.
- [x] **Suggested Issues:** every `MEDIUM`+ finding ID is in exactly one `Suggested Issues` row.
- [x] **Next Step:** every `Suggested Issues` row has a `Next Step`.
- [x] **Gate 3 — Verified:** every item above holds.

<!-- bkit:end -->
