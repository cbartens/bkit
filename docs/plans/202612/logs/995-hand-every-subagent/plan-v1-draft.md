# Hand every subagent the same run context Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Issue #995 asks that every subagent a workflow dispatches gets the same run context, the invocation id included. Workstreams: `[]` (the whole issue). Source: `docs/plans/202612/logs/995-hand-every-subagent/plan-input-1.md` (issue body, comments of 2026-11-17, 2026-11-25, 2026-11-26 and 2026-12-04, and audit `docs/audits/202611/failures-20261116T065554Z.md` findings failures-1 and failures-11). No earlier plan exists for this FID.

State read on this worktree at `bf1e88f61` (the issue's own counts of 41 blocks and 6 prompts are stale, as its 2026-12-04 comment says):

<!-- prettier-ignore -->
| Surface | Today | Where |
| --- | --- | --- |
| `**Subagent:** Invoke` dispatch blocks | 44: build 16, debug 6, design 10, plan 7, ship 5, auto 0 | `.bkit/core/workflows/bkit-*.md` |
| Dispatches whose Context names an invocation id | 7, in 4 different wordings (`Invocation id:`, `Invocation:`, `Your invocation id:`, `Its ledger appends run under invocation`) | `bkit-plan.md` (plan-generate, plan-update x2), `bkit-build.md` and `bkit-debug.md` (failure-remediate), `bkit-ship.md` (deferred-sweep) |
| Dispatches that issue their id with `--agent=` | 6 | `bkit-plan.md:275`, `:409`, `:541`; `bkit-build.md:1282`; `bkit-debug.md:661`; `bkit-ship.md:538` |
| Context leads off the shared clause `workflow-subagent-context` | 7: `Context: Build phase.` (x4), `Context: Debug phase.`, `Context: Ship phase.`, `Context: Your working directory is` (plan reviewers x3) | `bkit-build.md:368`, `:763`, `:944`, `:1053`; `bkit-debug.md:193`; `bkit-ship.md:867`; `bkit-plan.md:371`, `:375`, `:379` |
| Re-asks that reuse the first dispatch's id | 4 | `bkit-plan.md:282`, `:291`, `:425`, `:554` |
| Re-asks that issue no id at all | the `reask.agent` re-ask in each workflow's **Finish** convention, plus `bkit-build.md:743`, `:744`, `:772`, `:953`, `:1062` | five workflows |
| Prompts that run `bkit ledgers append` | 19; 12 workflow-dispatched ones carry none of `ledger-invocation-named`, `ledger-append-invocation`, `ledger-engine-attribution` | `.bkit/core/prompts/` |
| Doc telling a subagent to set `by.subagent` / `by.model` by hand | § Who Wrote It and the Write Idiom no-shell bullet | `.bkit/core/.bkit/jsonl.md:69`, `:174-179` |
| Engine refusal shown to a subagent that appends without an invocation | `subagent … row missing by.model (its prompt's frontmatter model:)` points at the hand-set field | `.bkit/core/engine/ledgers/telemetry.ts:499` |
| Round-2+ challenge diff base | `bkit review open --artifact` writes it but prints no base | `.bkit/core/engine/commands/workflow/review.ts:550-600` |

Owner decisions that bind this plan: `995-workflow-hands-run-id-to-subagents` (the workflow hands the id over in the Context, through one shared clause) and `860-explicit-invocation-context` (the id stays explicit; the engine never infers the run).

**Related Issues:**

- #995 — Hand every subagent the same run context, invocation id included (open) — https://github.com/cbartens/bkit/issues/995
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #860 — Move deterministic bookkeeping and safe recovery into the engine (closed) — https://github.com/cbartens/bkit/issues/860
- #345 — Failures triage (open) — https://github.com/cbartens/bkit/issues/345
- #968 — Sweep the deferrals and failures parked since v6.1.1 before v6.2 (closed) — https://github.com/cbartens/bkit/issues/968
- #1078 — Review consolidate improve rules across subagent prompts (closed) — https://github.com/cbartens/bkit/issues/1078
- #1106 — Subagents get uneven run context: invocation id on 2 of 41 dispatches (closed) — https://github.com/cbartens/bkit/issues/1106
- #753 — Area: Workflow engine, dispatch and resume (closed) — https://github.com/cbartens/bkit/issues/753
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A workflow starts each subagent with a `Context:` line. What that line hands over differs from one subagent to the next, so the records the subagents leave behind differ too.

### Success Criteria

- Every subagent dispatch block issues one invocation id with `bkit status invocation ... --agent=` and names it in the Context, wherever the step is registered.
- Every prompt that appends ledger rows carries clauses `ledger-invocation-named` and `ledger-append-invocation`, and no prompt tells the agent to write `by` or a model name by hand.
- Every Context names the same fixed set of facts in the same wording: phase, step, FID, working directory and invocation id, plus the diff base wherever the prompt reads a diff.
- Where a fact cannot apply (an agent with no shell, a step that reads no diff), the dispatch says so in one fixed form instead of leaving it out.
- A test fails when a dispatch block or a ledger-writing prompt leaves one of these out, so the gap cannot reopen.

### Process Sketch

- WHEN a workflow reaches a `**Subagent:**` dispatch → THEN it first runs `"{BKIT}" status invocation --workflow=<w> --step=<registered step> --file="{STATUS}" --agent=<agent>`, and the Context names phase, step, FID, working directory, that invocation id and the diff base.
- WHEN the dispatched prompt reads no diff → THEN the Context's diff base reads `` `none` (reads no diff) ``, the one fixed "does not apply" form.
- WHEN two or three subagents are dispatched in parallel → THEN each gets its own `status invocation` call and its own id.
- WHEN a step re-asks a subagent after a failed check → THEN the re-ask issues a fresh id for the same step and agent, and the status log holds one `invocation` row per attempt.
- WHEN a ledger-writing subagent appends a row with the id from its Context → THEN the engine fills `by` and the model fields, and the prompt never asks it to write them.
- WHEN a subagent appends with no `--invocation` → THEN the engine's refusal names `--invocation`, not the prompt's frontmatter `model:`.

### Concrete Example

**Setup:** The owner runs `/bkit-build 995` on a plan with one task group. The run's `status.jsonl` holds only the start and worktree rows.

**Steps:**

1. Step 8 runs `"{BKIT}" status invocation --workflow=build --step=build-plan-tests --file="{STATUS}" --agent=bkit-build-plan-tests --group=1`, holds `invocation` as `TESTS_INVOCATION` and dispatches `@bkit-build-plan-tests`.
2. Its Context reads `Context: You are a subagent in the Build phase. Step: `build-plan-tests`. FID: `995-hand-every-subagent`. Invocation id: `inv-…`. Diff base: `none` (reads no diff).` followed by the working-directory sentence.
3. The subagent appends a `docs/knowledge.jsonl` row with `bkit ledgers append --invocation=inv-… --operation=…`.
4. The gate refuses the tests once (exit 11), so the workflow issues a second id for `build-plan-tests` and re-asks with that id.
5. Step 13 writes the challenge diff, holds `base` as `DIFF_BASE`, and dispatches `@bkit-build-challenge-1` and `@bkit-build-challenge-2` with one id each and `Diff base: `{DIFF_BASE}``.

**Outcome:** `status.jsonl` holds one `type: "invocation"` row per dispatch and per re-ask, each naming its agent; the knowledge row carries `by.subagent: "bkit-build-plan-tests"`, `by.step: "build-plan-tests"` and `by.modelSource`; every Context line carries the same five facts plus the diff base.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Two subagents dispatched in parallel (the reviewers, the challengers, the brainstorm agents) | Each gets its own invocation id |
| A step re-invoked after a failed check | The retry gets a new id, and the status log shows both attempts |
| A subagent with no shell tool | It still gets an id in its Context, because issuing the id is what records its host and model |
| A run resumed in a new session | Dispatches after the resume issue ids the same way as before it |
| Two runs share one worktree | Each row gets its own run's id |
| A Failure Path or owner-Stop handover (`@bkit-debug-abort-handover`), which no registered step owns | The id is issued for the registered step the run stopped in, so `status invocation` never exits 2 on an unregistered step |
| A diff-reading dispatch whose `context diff` call failed and left the diff out | The Context reads `Diff base: `none` (diff not written)`, the fixed form, never a stale base |
| `status invocation` exits non-zero before a dispatch (status file outside the checkout, unregistered step) | The dispatch does not run; the workflow routes to **Failure Path** like any other failed engine call |
| A dispatch with no worktree (design and plan close rounds that run from `{REPO_ROOT}`) | The id is issued with `cd "{REPO_ROOT}"` and the `{REPO_ROOT}` status path, and the Context names the `{REPO_ROOT}` working-directory form |
| A prompt that issues its own runless id (`bkit-audit-generate`, `bkit-utility-update-*`) | It keeps `ledger-runless-invocation` and is not required to carry `ledger-invocation-named` |
| A Context line that carries extra per-step facts (plan caps, `BASE_SHA`, an Untrusted note, `{MERGE_TARGET}`) | The extra text stays after the fixed facts, so the tests that read it (`untrusted-fence.test.ts`, `ship-invariants.test.ts`) keep passing |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| every dispatch block in the five workflow files names an invocation id in its Context | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 3 |
| every prompt with `ledgers append` carries clause `ledger-invocation-named` | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 6 |
| every Context line names phase, step, FID and working directory in the fixed wording | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 4 |
| every dispatch is preceded, in its sub-step, by a `status invocation` whose `--agent=` names the dispatched agent | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 3 |
| parallel sibling dispatches each name a different invocation placeholder | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 3 |
| a dispatch whose `Read:` names a diff artifact names a held diff base; every other dispatch names the `none` form | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 4 |
| every re-ask names a fresh invocation id and none reuses the first dispatch's id | Unit | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | 5 |
| every prompt with `ledgers append` carries `ledger-append-invocation` and `ledger-engine-attribution` | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 6 |
| a subagent row with no model is refused with a message that names `--invocation` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 2 |
| `bkit review open --artifact` on round 2 prints the `base` its diff starts from, and the whole-run base on the fallback, against a real Git process in a temporary checkout | Unit | `.bkit/core/engine/commands/workflow/review.test.ts` | 1 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Breaking changes:** None for stored data: rows already written keep their shape, and new rows use existing fields (issue § Breaking Changes & Naming: "None expected; rows already written keep their shape.").
- **CLI output:** `bkit review open` gains a `base` field when `--artifact` is passed. Additive; no existing field changes.
- **Engine message:** the `writerProblem` missing-model refusal text changes. Only `telemetry.test.ts` asserts on it (`toContain("missing by.model")`, which still matches).
- **Workflow wording:** every subagent `Context:` line changes shape (44 dispatches). Tests that read Context lines (`untrusted-fence.test.ts`, `ship-invariants.test.ts:255`, `local-gate-audit.test.ts`, `sensitive-files.test.ts:212`, `workflow-shape.test.ts:1834`, `hosts.test.ts`, `ship-verdict.integration.test.ts:820`) keep their matched text, because per-step extras stay on the line.
- **New names:** clauses `workflow-subagent-run-context` and `workflow-reask-invocation`; held values `<X>_INVOCATION` per dispatch, `REASK_INVOCATION`, `DIFF_BASE`, `FAILED_STEP`; `review open` output field `base`.
- **Removed wordings:** `Invocation: \`{INVOCATION}\``, `Your invocation id: \`{INVOCATION}\``, `Its ledger appends run under invocation \`{INVOCATION}\``, the `Context: Build phase.` / `Debug phase.` / `Ship phase.` leads, and the plan reviewers' `Context: Your working directory is` lead.

**Sensitive-file changes:** None. The plan edits workflows, prompts, the `.bkit/instructions.md` register, bkit docs, two engine modules, tests and `dist/`. It does not edit `scripts/gate/bkit-text-ceiling.json` (the owner updates it, see Open Questions & Assumptions), `.github/workflows/*`, hooks, guards or settings.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Should finishing a step also record which agent run produced it?** Today only ledger appends and the `bkit runs` commands take the invocation id; the step-finished row cannot point back at the agent run (gap 5). Adding it is an engine change to `bkit steps finish` and to every call site. → The owner answers.
  - A) Leave it out of this plan — the plan stays on what subagents receive; the step row stays unlinked until #910 takes it up (deferral `995-oos-steps-finish-invocation-flag`).
  - B) Add `--invocation` to `bkit steps finish` here — closes gap 5 now, but adds an engine flag and touches every finish call in five workflows and nine prompts.
  - Recommended: A) — the issue lists it as not decided and needing an engine change; #910 is where engine bookkeeping lands (`Decision order` step 2, the owner's 2026-11-26 comment leaves it open).
  - Default if unanswered: the plan assumes A.
- **Q2 — Should a ledger row written without any invocation carry an explicit "no run" mark?** After this plan every workflow subagent has an id, so such rows come only from the orchestrator or a direct chat, which already record `by.workflow` (`utility` for a chat). → The owner answers.
  - A) No mark — the existing `by.workflow` / `by.step` already say who wrote it; no engine change.
  - B) The engine stamps a "no run" field — one more schema field and reader update for a case the current fields already cover.
  - Recommended: A) — `.bkit/jsonl.md` § Who Wrote It already separates orchestrator and direct-chat rows (`Decision order` step 3).
  - Default if unanswered: the plan assumes A.
- **Q3 — Do the repeated run-context flags on workflow commands (audit finding failures-11) belong here?** Every workflow command repeats `--workflow`, `--step` and `--file`. → The owner answers.
  - A) No — leave them to #910, the audit's named home (deferral `995-oos-repeated-run-context-flags`).
  - B) Yes — fold a run-context file or env into this plan; a larger engine change that the owner's 2026-11-17 decision (keep the id explicit) points away from.
  - Recommended: A) — the audit names #910, and the 2026-11-17 decision keeps context explicit (`Decision order` step 2).
  - Default if unanswered: the plan assumes A.
- **Q4 — Where does the fixed Context wording live?** The issue's Task 3 asks for one shared clause; the alternative is the engine printing a ready-made Context line from `status invocation`. → The owner answers.
  - A) One shared clause `workflow-subagent-run-context` in `.bkit/instructions.md`, carried by all five workflows and checked by tests — what the issue and decision `995-workflow-hands-run-id-to-subagents` ask for.
  - B) `bkit status invocation` prints a `context` line the workflow pastes — fewer words in the workflows (`Fewer tokens`, `Engine over agents`), but an engine output contract the issue does not ask for and a larger change.
  - Recommended: A) — the owner's decision and the issue's task settle it (`Decision order` step 2); B is listed under Suggested Scope Expansion.
  - Default if unanswered: the plan assumes A.
- **Assumption [check this first]:** At a Failure Path or owner-Stop handover the orchestrator still knows the registered slug of the step the run stopped in, and holds it as `FAILED_STEP` for the handover's `status invocation`. → If it does not, `status invocation` exits 2 on an unregistered step and the handover never runs; the build must then pass the last `step-start` row's step instead, which `bkit status resume` already reads.
- **Assumption [check this first]:** A re-asked subagent gets a fresh id (Edge Case 2), and a row it appends again under that id with a new `--operation` is a deliberate later update of the same `key`. → If re-asked agents re-append the same rows, the ledgers gain duplicate same-key revisions; the re-ask texts already say "edit only those lines", which keeps this rare.
- **Assumption:** The change grows the workflow and prompt word counts past the ceilings in `scripts/gate/bkit-text-ceiling.json` (prompts 84952, workflows 56541; `pnpm bkit:text:ceiling check` passed before this plan). Raising a ceiling for new work is allowed, and the owner runs `pnpm bkit:text:ceiling update` himself (it needs a terminal and a typed `UPDATE`). → If the owner wants no raise, the run-context sentence must be shortened instead; no task edits the ceiling file.
- **Assumption:** The FID goes into every Context, as success criterion 3 lists it. → If the owner wants it only where the agent writes under the FID's folders, the clause slot set changes and the Context test loosens.
- **Assumption:** The Antigravity renderer's rewrite of the working-directory sentence (`.bkit/core/engine/render/hosts.ts:630`) matches it anywhere in the line, so a run-context sentence placed before it does not stop the rewrite. → If it is end-anchored after the change, `hosts.test.ts` goes red and the order of the two sentences must change.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

1. **Smallest approach (the issue's own three tasks, verbatim scope).** Source: issue #995 § Tasks plus the owner decisions of 2026-11-17 and 2026-11-26 (`995-workflow-hands-run-id-to-subagents`). It issues an id before each dispatch, adds one shared Context clause, and gives the ledger-writing prompts the invocation clauses. What it leaves out: re-asks, the round-2 challenge diff base and the engine's refusal message. What it gives up: Edge Case 2 (a retry gets its own id) and success criterion 3 for round-2 challengers, and a subagent refused for a missing model is still pointed at its frontmatter. The plan takes this approach and adds only those three pieces, each needed by a Success Criterion or Edge Case (`Decision order` step 2 — the issue's own criteria; goal `Quality code out`).
2. **Engine-rendered Context (rejected for now, Q4 B).** `bkit status invocation` would print the whole run-context line and the workflow would paste it. Fewer workflow words (`Fewer tokens`) and one right answer in the engine (`Engine over agents`), but it is an engine output contract the issue does not ask for and the owner chose the clause route. `Decision order` step 2 keeps the owner decision; listed in Suggested Scope Expansion for a later phase.
3. **The engine infers the run from the only open one (rejected).** Ruled out by decision `860-explicit-invocation-context` and the 2026-11-17 owner decision: two runs sharing a worktree would stamp each other's id. `Decision order` step 1 (an owner decision; changing it goes to the human).
4. **One id per step, shared by its re-asks (rejected).** Fewer `status invocation` calls, but the status log shows one attempt for two agent runs, against Edge Case 2. `Decision order` step 2.
5. **A new `if-ledger-append` clause mode instead of a corpus test (rejected).** Adds a mode to the clause grammar in `.bkit/core/engine/tools/instructions.ts` for one use. The corpus test in `instructions.test.ts` derives both lists from the prompts and adds no moving part. `Decision order` step 5 (maintainability), decision `995-ledger-prompt-clause-corpus-test`.
6. **The workflow reads the round-1 step row to find the round-2 diff base (rejected).** Agent work for a value with one right answer that `review open` already computes. `Decision order` step 5, decision `995-review-open-prints-diff-base`.
7. **New registered Failure Path steps for the handover (rejected).** Would change resume and hole detection in `step-table.ts`; the handover runs inside the step that failed, so it takes that step's slug. `Decision order` step 5, decision `995-every-dispatch-issues-its-own-invocation`.
8. **Future phase:** pass `--host` and `--configured-model` (or let the engine read them) so the `invocation` row records host and pin; today every row reads `host: null`. Needs a design decision; see Suggested Scope Expansion.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Moving other bookkeeping into the engine: that is the two issues linked above. | `Exempt` — issue #995 § Out of Scope; this plan only changes what subagents receive. Deferral `995-oos-other-bookkeeping-into-engine` (`scope-declared`). | #910 (#860 closed) |
| The engine working out the run or the agent by itself: decision `860-explicit-invocation-context` rules it out. | `Exempt` — issue #995 § Out of Scope and owner decision. Deferral `995-oos-engine-infers-run-or-agent` (`scope-declared`). | A new owner decision superseding `860-explicit-invocation-context` |
| `bkit steps finish --invocation` (gap 5) | `Exempt` — Q1 default A; an engine flag the issue leaves undecided. Deferral `995-oos-steps-finish-invocation-flag` (`scope-declared`). | #910, or this plan if the owner answers Q1 with B |
| Repeated run-context flags on workflow commands (audit finding failures-11, `LOW`) | `Exempt` — Q3 default A; the audit names #910. Deferral `995-oos-repeated-run-context-flags` (`scope-declared`). | #910 |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Pass `--host` and `--configured-model` on each `status invocation` (or let the engine read them), so the `invocation` row records host and pin; today every row reads `host: null` | This plan's investigation (`status.ts:788-830` flags; this run's own invocation row) | Every dispatch block Tasks 3-5 touch | Needs a design decision (which host knows what, per-host parity) |
| Engine-rendered Context line from `status invocation` (Q4 B) | This plan, Alternative 2 | Clause `workflow-subagent-run-context`, all five workflows | Needs a design decision; revisit if the word ceiling becomes the constraint |
| Close failure rows the build resolves | `docs/failures.jsonl` `audit-deterministic-bookkeeping-manual-ledger-attribution`, `jsonl-doc-subagent-by-model-conflicts-with-invocation` | Task 6 | Keep for the `/bkit-ship` deferred sweep or `bkit-utility-update-failures`; no runbook task writes ledger rows |
| Build Decision Pause owner Accept decision row refused without `--invocation` | `docs/failures.jsonl` `bkit-build-owner-accept-decision-row-unwritable` | `bkit-build.md:294`, which now passes `--invocation` | Verify and close through `bkit-utility-update-failures`; likely already fixed |
| Plan apply-review dispatch does not list `plan-input-{RUN}.md` in `Read` | `docs/deferrals.jsonl` `1178-plans-carry-issue-challenge-low-bkit-core-workflows-bkit-plan-md-409` | `bkit-plan.md:410`, `:414` dispatches Tasks 3-4 rewrite | Fold in by owner decision (one `Read` entry); else keep deferred |
| Leftover `bkit-outbox/invocations/*.json` cache files | `docs/deferrals.jsonl` `1008-leftover-outbox-invocation-cache-files` | More invocations per run write more receipts | Keep deferred; receipts are a different folder |
| Same-invocation replay and corrected `--step` / `--goal` in decision appends | `docs/deferrals.jsonl` `1180-rules-one-decision-challenge-low-*` (14 rows) | `ledgers append --invocation`, now used by 12 more prompts | Keep deferred |

## Security & Privacy

- [ ] **New API Route** — not applicable: no route.
- [ ] **New DB Table/Column** — not applicable: no database.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — not applicable: the new held values (`<X>_INVOCATION`, `DIFF_BASE`, `FAILED_STEP`) are engine stdout or registered step slugs, never issue, PR or web text; the Untrusted fence on `context-*` reads stays on its Context lines.
- [ ] **PII** — not applicable: invocation ids and commit SHAs carry no personal data; no log changes.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable.

None of the rows apply: the change adds no input source, route, secret or stored field (`docs/security.md` § Trust boundaries).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package is added or removed; `package.json` and `pnpm-lock.yaml` stay unchanged.
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` (= `pnpm outdated`) on 2026-12-17 lists only dev-tool updates (`vitest` / `@vitest/coverage-v8` 5.1.0 → 5.1.2, `oxlint` 1.92.0 → 1.97.0, `oxlint-tsgolint`, `lint-staged`, `prettier` 3.9.10 → 3.10.2, `@types/node` 24 → 26, `vite` 6 → 8) and `cross-spawn` 7 → 8; none blocks this work, which adds no dependency. Toolchain: Node `v24.22.0` matches `.nvmrc` `24`; pnpm `10.34.9`.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** read and write access to `.bkit/core/workflows/`, `.bkit/core/prompts/`, `.bkit/core/.bkit/`, `.bkit/instructions.md` and `.bkit/core/engine/` is confirmed in this worktree; the owner choices are listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** read decisions `995-workflow-hands-run-id-to-subagents`, `860-explicit-invocation-context`, `826-progress-invocation-lifecycle` (superseded); failures `audit-deterministic-bookkeeping-manual-ledger-attribution`, `audit-deterministic-bookkeeping-repeated-run-context-flags`, `jsonl-doc-subagent-by-model-conflicts-with-invocation`, `bkit-build-owner-accept-decision-row-unwritable`; knowledge `instructions-store-clause-text-and-local-entries-need-hand-edits` (a clause's own text never syncs by itself) and `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed in `Documentation Consultation`; the plan's test tiers follow `docs/testing.md` § tiers and § A guard asserts the rule, not the sentence that explains it.
- [ ] **Prerequisite Plans:** None.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered — no credential or env var is added.
- [ ] **Schema State:** not triggered for a database (bkit has none); the `status.jsonl` `invocation` event and the ledger `by` block are checked against `docs/data-schema.md` (Status invocation event, Ledger `decided`) and stay unchanged.
- [ ] **Architecture & UI:** checked against `docs/architecture.md` — engine code stays in `.bkit/core/engine/`, workflow and prompt sources in `.bkit/core/workflows/` and `.bkit/core/prompts/`, tests beside the code or under `audits/`; no UI.
- [ ] **Observability:** not triggered — no new log line, span or audit table; the engine's refusal message text changes only (`docs/observability.md` read, nothing to add).
- [ ] **Deployments & Setup:** not triggered — no CI, release or setup change; installed copies are re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade` (`.agents/rules.md` § Install to mirror).
- [ ] **Notifications:** not triggered — no alert or toast.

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
| architecture | `docs/architecture.md` | yes — engine, workflow and prompt files change | `docs/architecture.md` file placement and § Knowledge / Decisions JSONL Ledgers, Decision append to summary | covered | None. |
| technology | `docs/technology.md` | yes — Node, TypeScript and Vitest conventions | `docs/technology.md` stack and test runner | covered | None. |
| security | `docs/security.md` | yes — subagent Context is a trust boundary for paths and untrusted notes | `docs/security.md` § Trust boundaries, § Shell Injection | covered | None; no new input source, route or secret. The held `DIFF_BASE` and invocation ids are engine output, never untrusted text. |
| testing | `docs/testing.md` | yes — new unit tests | `docs/testing.md` tiers table, § Test first, § A guard asserts the rule, not the sentence that explains it, § Authoring rule test coverage | covered | The agent-prose rule says a test asserts a rule's labelled bullet or clause, never its sentence: the new workflow tests read the clause text from `.bkit/instructions.md` and assert slots and commands, not prose. |
| data-schema | `docs/data-schema.md` | yes — reads the status `invocation` event and ledger `by` block | `docs/data-schema.md` Status invocation event, Ledger `decided`, local invocation receipts | covered | None; more rows of an existing type, no new field. |
| observability | `docs/observability.md` | no — no new log, span or audit table | `docs/observability.md` helper observations | covered | None. |
| capabilities | `docs/capabilities.md` | yes — reuse search | `docs/capabilities.md` (generated capability table) | partial | No capability row covers invocation issuing; the in-repo search in `Reuse Inventory` is the evidence. |
| deployments | `docs/deployments.md` | no — no CI, release or branch change | none | none | None. |
| knowledge | `docs/knowledge.jsonl` | yes — clause and register gotchas | `bkit ledgers query --ledger=knowledge` rows `instructions-store-clause-text-and-local-entries-need-hand-edits`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale` | covered | Carried into Tasks 3-6 as the dry-check then sync order. |
| bkit workflow index | `.bkit/core/.bkit/workflows.md` | yes — § Subagent Invocation describes the Context convention | `.bkit/core/.bkit/workflows.md:760` § Subagent Invocation | partial | Names phase only; Task 4 adds the run-context facts and Task 3 the invocation rule. |
| bkit prompt index | `.bkit/core/.bkit/prompts.md` | yes — prompt edits | `.bkit/core/.bkit/prompts.md:488` Special Behaviors row Engine-owned model evidence | partial | Task 6 names the 12 prompts that now carry the invocation clauses. |
| ledger doc | `.bkit/core/.bkit/jsonl.md` | yes — § Who Wrote It | `.bkit/core/.bkit/jsonl.md:61-70` § Write Idiom, `:165-183` § Who Wrote It | partial | Tells a subagent to set `by.*` by hand; Task 6 rewrites it. |

## Data Schema Integration

bkit has no database. The feature writes more rows of two existing file shapes: the `type: "invocation"` event in a run's `status.jsonl`, and the `by` block the engine fills on a ledger row appended with `--invocation`. No field is added or changed. `bkit review open` gains one stdout output field (`base`), which is CLI output, not stored data.

### Data Schema Usage

- **Output (Write):** `status.jsonl` invocation event `id`, `worktree`, `bookRoot`, `statusPath`, `agent`, `group`, `attempt` (`docs/data-schema.md` Status invocation event), one per dispatch and per re-ask; local invocation receipts under the outbox (`docs/data-schema.md` Local invocation receipts).
- **Output (Write):** ledger rows' `by.workflow`, `by.step`, `by.subagent`, `by.model`, `by.modelSource`, `by.configuredModel`, `by.host`, filled by `bkit ledgers append --invocation` (existing engine behaviour).
- **Input (Read):** `status.jsonl` `step-done` rows (`parentSha`, `commit`) read by `bkit review open` for the round-2 base (existing behaviour).

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Issue one invocation id per dispatch and per re-ask | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` | `grep -n 'status invocation' .bkit/core/workflows/*.md`; `node dist/cli.js status invocation --help`-equivalent read of `status.ts:788-830`; `grep -c '\*\*Subagent:\*\* Invoke'`; `docs/capabilities.md` | `bkit status invocation` (`.bkit/core/engine/commands/workflow/status.ts`) — covers issuing, `--agent`, `--group`, `--attempt`; 6 dispatches already call it — missing on 38 dispatches and every re-ask | EXTEND | Each dispatch block gains the `status invocation` call; no engine change for issuing. |
| Fixed Context wording for step, FID, invocation id and diff base | `.bkit/instructions.md` | `pnpm instructions:show`-equivalent `grep -n 'workflow-subagent' .bkit/instructions.md`; read of clauses `workflow-subagent-context`, `workflow-subagent-cwd` | `workflow-subagent-context` (phase) and `workflow-subagent-cwd` (working directory) — cover two of the facts, missing step, FID, id, diff base | EXTEND | One new clause entry `workflow-subagent-run-context` in the existing register § Clauses, carried by the five workflows. |
| Fresh id on every re-ask | `.bkit/instructions.md` | `grep -n 'reask.agent\|again\|once more' .bkit/core/workflows/*.md`; read of the **Finish** clause texts in `.bkit/instructions.md` | The **Finish** convention clauses route re-asks but name no id; `bkit-plan.md:282`, `:291`, `:425`, `:554` reuse the first id | EXTEND | One new convention clause `workflow-reask-invocation` (a `**Re-ask:**` bullet) carried by the five workflows; the four plan re-asks name its id. |
| Dispatch and Context tests | `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` | `grep -rln 'Subagent:\*\* Invoke' .bkit/core/engine --include=*.test.ts`; read of the file (163 lines) | Its describes "an invocation id handed to a subagent names that subagent" and "a decision-writing subagent is handed an Invocation id" check 6 and 3 dispatches | EXTEND | New per-workflow cases over every dispatch; the two narrower cases are removed (Supersession Inventory). |
| Ledger-prompt clause test | `.bkit/core/engine/tools/instructions.test.ts` | `grep -n 'it(' .bkit/core/engine/tools/instructions.test.ts`; read of clause carriers in `.bkit/instructions.md` | `has no findings` checks listed carriers only; nothing derives the carrier set from `ledgers append` | EXTEND | Corpus test deriving ledger-writing prompts from their text (decision `995-ledger-prompt-clause-corpus-test`). |
| Invocation clauses in the 12 ledger-writing prompts | `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md` and the 11 others named in Task 6 | `rg -l 'ledgers append' .bkit/core/prompts`; `rg -c 'your Context names an invocation id'` per file | Clauses `ledger-invocation-named`, `ledger-append-invocation`, `ledger-engine-attribution`, carried by `bkit-plan-generate` and `bkit-ship-deferred-sweep` | EXTEND | Add the three clause lines and the carriers; no new clause. |
| Refusal that points a subagent at `--invocation` | `.bkit/core/engine/ledgers/telemetry.ts` | `grep -rn 'missing by.model' .bkit/core`; callers of `writerProblem` (`journal.ts:241`, `ledgers.ts:2011`) | `writerProblem` — refuses correctly, names the hand-set frontmatter field | EXTEND | Change the message text only; the check is unchanged. |
| Round-2 challenge diff base | `.bkit/core/engine/commands/workflow/review.ts` | `node dist/cli.js review open --help`; `node dist/cli.js context diff --help`; `grep -n 'fallbackWholeDiff' review.ts` | `review open` computes `baseSha` / `fallback.base`, prints neither; `context diff` already prints `base` | EXTEND | Emit `base` beside `fallbackWholeDiff` when `--artifact` is passed (decision `995-review-open-prints-diff-base`). |
| Docs: who fills `by`, the Context convention, the prompt index | `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/prompts.md` | `grep -n 'by\.model\|frontmatter .model' .bkit/core/.bkit/*.md`; read of § Subagent Invocation and the Engine-owned model evidence row | Existing sections cover the topic and are stale | EXTEND | Rewrite the stale lines in place. |

No `NEW` row: every capability extends an existing file.

## Architecture & Component Changes

The workflow side changes; the engine gains one output field and one message. Every dispatch block takes this shape (clause text in `.bkit/instructions.md`, slots in `{{…}}`):

```text
N. Hold `invocation` of `"{BKIT}" status invocation --workflow=<w> --step=<registered step> --file="{STATUS}" --agent=<agent>[ --group="{GROUP}"]` as `<X>_INVOCATION`.
   **Subagent:** Invoke `@<agent>` using `Agent` tool:
   Context: You are a subagent in the <Phase> phase[ <modifier>]. Step: `<registered step>`. FID: `{FID}`. Invocation id: `{<X>_INVOCATION}`. Diff base: `{DIFF_BASE}` | `none` (<reason>). <working-directory clause sentence> [<per-step extras>]
```

**Ledger rows:** `995-run-context-shared-clause`, `995-every-dispatch-issues-its-own-invocation`, `995-ledger-prompt-clause-corpus-test`, `995-review-open-prints-diff-base`, `995-oos-other-bookkeeping-into-engine`, `995-oos-engine-infers-run-or-agent`, `995-oos-steps-finish-invocation-flag`, `995-oos-repeated-run-context-flags`

### Database Migrations

None.

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/review.ts`

- **Existence Check:** the file exists; `review open` emits at `:674-683`.
- `review open --artifact` emits `base`: the round-1 step commit when it resolves, else the whole-run fallback base; round 1 emits the default range base. The field is absent without `--artifact`. The command's `output` help gains the `base` line.

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** the file exists; `writerProblem` at `:487-509`.
- The missing-model message becomes ``subagent ${subagent} row missing by.model: append it with --invocation, the id your Context names``. The check and both callers (`journal.ts:241`, `ledgers.ts:2011`) stay as they are.

#### [MODIFY] `dist/`

- **Existence Check:** built output exists; `pnpm build && git add dist/` after the two engine edits (`.agents/rules.md` § Engine builds).

### Shared instructions

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the register exists; § Clauses holds `workflow-subagent-context` and `workflow-subagent-cwd`.
- New clause `workflow-subagent-run-context` (`workflow: repeatable`, carriers `workflow all except bkit-auto`), text ``Step: `{{step}}`. FID: `{FID}`. Invocation id: `{{invocation}}`. Diff base: {{base}}.``
- New clause `workflow-reask-invocation` (`workflow: required`, carriers `workflow all except bkit-auto`, so `pnpm instructions` reports a workflow that drops it), text: a `**Re-ask:**` bullet saying every re-ask first holds `invocation` of `status invocation` for the same step, agent and group as `REASK_INVOCATION` and ends the re-ask text with ``Invocation id: `{REASK_INVOCATION}`.``
- Carriers of `ledger-invocation-named`, `ledger-append-invocation`, `ledger-engine-attribution` gain the 12 prompts; `## Local Instructions` entries of every changed workflow and prompt are hand-edited (knowledge `instructions-store-clause-text-and-local-entries-need-hand-edits`).

### Workflows

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`

- **Existence Check:** all five exist; 44 dispatches in total.
- Every dispatch issues its own id (parallel siblings one each; group-scoped build steps pass `--group`). Failure Path and owner-Stop handovers pass `--step="{FAILED_STEP}"`, the registered step the run stopped in. Design and plan close rounds issue from `{REPO_ROOT}`.
- Every Context line opens with `workflow-subagent-context`, then `workflow-subagent-run-context`, then a `workflow-subagent-cwd` form; per-step extras follow. The seven off-clause leads are normalised.
- Diff readers (the five `@bkit-debug-abort-handover` dispatches, `@bkit-build-plan-verify` group and holistic, `@bkit-build-challenge-1` / `-2`, `@bkit-ship-deferred-sweep`) hold `base` from `context diff` (or `review open`) as `DIFF_BASE` instead of discarding stdout; every other dispatch names `` `none` (reads no diff) ``, and a diff that was not written names `` `none` (diff not written) ``.
- Each workflow carries the `**Re-ask:**` convention; the four plan re-asks name `{REASK_INVOCATION}` instead of the first id.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`

- **Existence Check:** § Subagent Invocation at `:760`.
- The per-step convention block names the run-context facts, the `none` form, the per-dispatch and per-re-ask id, and the Failure Path step rule.

### Prompts

#### [MODIFY] the 12 ledger-writing prompts

- **Existence Check:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-verify.md`, `bkit-debug-abort-handover.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md`, `bkit-design-generate.md`, `bkit-design-update.md`, `bkit-plan-update.md` all exist.
- Each gains the three clause lines nested under the bullet that runs its append, as in `bkit-plan-generate.md:131-133`; `bkit-plan-update.md:101`'s own "`--invocation` from your Context" wording gives way to the clause.

#### [MODIFY] `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/jsonl.md`

- **Existence Check:** both exist.
- `prompts.md:488` Engine-owned model evidence row names every ledger-writing prompt. `jsonl.md` § Who Wrote It drops the "set these on every row you append" list for a subagent (pass the Context's id, the engine fills `by`), and the Write Idiom no-shell bullet says the orchestrator appends a no-shell subagent's rows with that subagent's invocation.

### Tests

#### [MODIFY] `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`, `.bkit/core/engine/commands/workflow/review.test.ts`

- **Existence Check:** all four exist.
- New cases per `Derived Test Matrix`; two narrower cases removed (Supersession Inventory).

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| The four per-dispatch invocation wordings in `bkit-plan.md`, `bkit-build.md:1285`, `bkit-debug.md:663`, `bkit-ship.md:541` | Clause `workflow-subagent-run-context` | DELETE | One home for the wording (owner decision `995-workflow-hands-run-id-to-subagents`). |
| Off-clause Context leads (`Context: Build phase.` x4, `Debug phase.`, `Ship phase.`, plan reviewers' `Context: Your working directory is`) | Clause `workflow-subagent-context` + `workflow-subagent-run-context` | DELETE | Every Context opens the same way (success criterion 3). |
| Re-asks reusing `{INVOCATION}` / `{UPDATE_INVOCATION}` at `bkit-plan.md:282`, `:291`, `:425`, `:554` | `{REASK_INVOCATION}` from clause `workflow-reask-invocation` | DELETE | A retry gets a new id (Edge Case 2). |
| `.bkit/core/.bkit/jsonl.md` § Who Wrote It "Subagent: set these on every row you append" list and the Write Idiom no-shell bullet's "with `by.subagent` and `by.model` already set" | The engine-fills-`by` paragraph already in § Who Wrote It | DELETE | Success criterion 2; closes the conflict in failure row `jsonl-doc-subagent-by-model-conflicts-with-invocation`. |
| `.bkit/core/prompts/bkit-plan-update.md:101` local "and `--invocation` from your Context" wording | Clauses `ledger-invocation-named` + `ledger-append-invocation` | DELETE | One shared wording per the 2026-11-17 decision. |
| UPDATE: `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` describe "an invocation id handed to a subagent names that subagent" | Case "every dispatch is preceded by a `status invocation` whose `--agent=` names the dispatched agent" | DELETE | Same rule over all 44 dispatches instead of the 6 it found. |
| UPDATE: `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` case "every dispatch of a decision-writing subagent hands it an Invocation id" | Case "every dispatch block names an invocation id in its Context" | DELETE | Its three agents are a subset of every dispatch. The Step 14 guard case in the same describe stays, because it tests a different rule (the call sits outside the resume-only guard). |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/knowledge.jsonl` | None planned; a gotcha found during the build is appended by the build subagents. |
| `docs/decisions.jsonl` | Rows `995-run-context-shared-clause`, `995-every-dispatch-issues-its-own-invocation`, `995-ledger-prompt-clause-corpus-test`, `995-review-open-prints-diff-base` (written by this plan). |
| `docs/architecture.md` | None — no topology or file-placement change. |
| `docs/technology.md` | None. |
| `docs/data-schema.md` | None — no new field; `invocation` events and `by` fields already documented. |
| `docs/testing.md` | None — the new cases follow § A guard asserts the rule, not the sentence that explains it. |
| `docs/observability.md` | None — no new log or span. |
| `.bkit/core/.bkit/workflows.md` | § Subagent Invocation: run-context facts, the `none` form, per-dispatch and per-re-ask ids, the Failure Path step rule (Tasks 3-5). |
| `.bkit/core/.bkit/prompts.md` | Engine-owned model evidence row names the ledger-writing prompts (Task 6). |
| `.bkit/core/.bkit/jsonl.md` | § Who Wrote It and § Write Idiom rewritten (Task 6). |
| `.bkit/instructions.md` | Two new clauses, three carrier lists, local entries of changed files (Tasks 4-6). |
| Installed copies (`.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/`, `docs/templates/`) | Re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade` (Task 7). |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None — no database and no stored-shape change. | Ledger and status rows written during the change keep valid shapes after a revert. |
| **Code** | `git revert {COMMIT}` of the build's commits, then `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` to re-render installed copies. | A consumer picks the old wording up on the next `bkit upgrade`. |
| **Risk window** | None — no migration; a run started before the revert finishes on the wording it loaded. | Extra `invocation` rows already written stay valid. |

## Agent Execution Runbook

Build order: engine output and message first (Tasks 1-2), then the workflow dispatches (Tasks 3-5), then the prompts and docs (Task 6), then the installed copies (Task 7). Before editing a workflow or prompt, run `pnpm instructions:show --file {basename}` (`.agents/rules.md` § Shared instructions). After any `.bkit/instructions.md` change, run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (dry check) before `pnpm instructions:sync`, then hand-edit the `## Local Instructions` entries it names. Run a single test file with `pnpm bkit:test:file {file}`.

Integration shape (advice, not a gate): one PR; Group 1 and Group 2 can be one commit each.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Every dispatch issues its own id and names the same run context

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit review open` prints the base of the diff it writes
  - **READ:** `docs/testing.md`: tiers table (a real Git process in a temporary checkout is Unit) and § Test first
  - **READ:** `docs/architecture.md`: engine file placement
  - **READ:** `.bkit/core/engine/commands/workflow/context.ts`: how `context diff` emits `base`, to match its meaning
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.ts`: the `open` command emits `base` (round-1 step commit when it resolves, else the whole-run fallback base; the default range base on round 1) when `--artifact` is passed, and add `base` to the command's `output` help
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.test.ts`: the round-2 `base` case, next to the existing `fallbackWholeDiff` cases
  - **DONE WHEN:** `pnpm build && git add dist/` has run; `node dist/cli.js review open --help` lists `base`; `review.test.ts` passes; `review.integration.test.ts` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/review.test.ts` `open --artifact on round 2 prints the base its diff starts from` fails on `review open` printing no `base` field, so the round-2 commit is never reported

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The missing-model refusal points a subagent at `--invocation`
  - **READ:** `.bkit/core/.bkit/jsonl.md`: § Who Wrote It, the engine-fills-`by` paragraph
  - **READ:** `.bkit/core/engine/ledgers/journal.ts`: the `writerProblem` call passes the message through as the error text
  - **READ:** `.bkit/core/engine/commands/workflow/ledgers.ts`: the `writerProblem` call passes the message to `refuse`
  - **UPDATE:** `writerProblem` in `.bkit/core/engine/ledgers/telemetry.ts`: the missing-`by.model` message names `--invocation` and the Context's id instead of the frontmatter `model:`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: new case beside "holds model to subagent rows"
  - **DONE WHEN:** `pnpm build && git add dist/` has run; `telemetry.test.ts` passes, including the existing "holds model to subagent rows" case; `grep -rn "frontmatter model:" .bkit/core/engine/ledgers/telemetry.ts` finds nothing.
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `points a subagent row without a model to --invocation` fails on the refusal still sending the agent to "its prompt's frontmatter model:" instead of naming `--invocation`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Issue and pass an invocation id on every dispatch
  - **READ:** `docs/testing.md`: § A guard asserts the rule, not the sentence that explains it
  - **READ:** `.bkit/core/engine/commands/workflow/status.ts`: the `invocation` command's flags `--agent`, `--group`, `--attempt`; the step must be registered
  - **READ:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: the registered slugs each dispatch names
  - **READ:** `.bkit/core/engine/render/hosts.ts`: the Antigravity rewrites of the working-directory sentence and the re-asks, which must still match
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: issue an id before each dispatch and name it in the Context (brainstorm x3, generate, review x2, spike, update, organise, close-round update from `{REPO_ROOT}`)
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same for the dispatches that lack it (review-1, review-2, scope-check)
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same for every dispatch; group-scoped steps pass `--group="{GROUP}"`; both Failure Path and owner-Stop handovers pass `--step="{FAILED_STEP}"`, held on entry from the step the run stopped in
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same for every dispatch, handovers included
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same for the dispatches that lack it (conflict-resolve, update-docs, both handovers)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Subagent Invocation says every dispatch, parallel sibling included, issues its own id for its registered step, and a handover uses the step the run stopped in
  - **UPDATE:** `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`: the three cases below; remove the describe "an invocation id handed to a subagent names that subagent" and the case "every dispatch of a decision-writing subagent hands it an Invocation id" (Supersession Inventory); keep the Step 14 guard case
  - **UPDATE:** `.bkit/instructions.md`: `## Local Instructions` entries of the five workflows whose standing lines changed, after the dry check
  - **DONE WHEN:** a finished run's `status.jsonl` holds one `type: "invocation"` row per subagent dispatch; in the codebase, each workflow's count of `**Subagent:** Invoke` lines equals its count of `status invocation` calls carrying `--agent=`, `telemetry-workflow-writers.test.ts` passes, and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `every dispatch block names an invocation id in its Context` fails today for 37 of 44 blocks, which name no `{…INVOCATION}` placeholder
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `every dispatch is preceded by a status invocation naming its agent` fails on 38 dispatches with no `status invocation … --agent=<agent>` in their sub-step
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `parallel dispatches each name their own invocation` fails on sibling dispatches (brainstorm, design review, plan review, challenge) sharing one placeholder or naming none

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** One fixed Context wording for phase, step, FID, working directory and diff base
  - **READ:** `.bkit/instructions.md`: § Clauses `workflow-subagent-context`, `workflow-subagent-cwd`, and the Format and Mode tables
  - **READ:** `.bkit/core/engine/commands/workflow/context.ts`: the `diff` command's printed `base`
  - **UPDATE:** `.bkit/instructions.md`: one shared clause `workflow-subagent-run-context` for the Context facts (`workflow: repeatable`, carriers `workflow all except bkit-auto`), then the dry check, `pnpm instructions:sync`, and the local entries it names
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: every Context line uses the clause
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same; the three reviewer leads become `Context: You are a subagent in the Plan phase …`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same; normalise the four `Context: Build phase.` leads; plan-verify (group and holistic), challenge-1 / -2 and both handovers hold `base` from `context diff` or `review open` as `DIFF_BASE` instead of `>/dev/null`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same; normalise `Context: Debug phase.`; both handovers hold `DIFF_BASE`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same; normalise `Context: Ship phase.`; deferred-sweep and both handovers hold `DIFF_BASE`; keep `{MERGE_TARGET}` on its Context line
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Subagent Invocation convention block lists the fixed facts and the `none` form
  - **UPDATE:** `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`: the two cases below, reading the clause text from `.bkit/instructions.md` rather than hard-coding it
  - **DEPENDS ON:** 1, 3
  - **DONE WHEN:** every Context line carries the fixed facts, or the fixed "does not apply" form; `telemetry-workflow-writers.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `untrusted-fence.test.ts`, `ship-invariants.test.ts`, `local-gate-audit.test.ts`, `sensitive-files.test.ts`, `workflow-shape.test.ts` and `hosts.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `every Context line names phase, step, FID and working directory` fails today, because no Context carries the `workflow-subagent-run-context` clause and seven leads skip `workflow-subagent-context`
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `a dispatch that reads a diff names its diff base` fails on diff-reading dispatches (handovers, plan-verify, challenge, deferred-sweep) naming no held base, and on others not naming the `none` form

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Every re-ask issues a fresh id
  - **READ:** `.bkit/instructions.md`: the **Finish** convention clause texts that route `reask.agent` re-asks
  - **UPDATE:** `.bkit/instructions.md`: clause `workflow-reask-invocation` (`workflow: required`, carriers `workflow all except bkit-auto`), a `**Re-ask:**` convention bullet; then the dry check, `pnpm instructions:sync`, and the local entries it names
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: carry the `**Re-ask:**` bullet after **Finish**
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same; the re-asks at `:282`, `:291`, `:425`, `:554` name `{REASK_INVOCATION}` instead of `{INVOCATION}` / `{UPDATE_INVOCATION}`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the same bullet; the re-asks at `:743`, `:744`, `:772`, `:953`, `:1062` and the challenge reformat re-run name `{REASK_INVOCATION}`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same bullet
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same bullet
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Subagent Invocation says a re-ask issues its own id
  - **UPDATE:** `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`: the case below
  - **DEPENDS ON:** 3, 4
  - **DONE WHEN:** no line in the five workflows re-asks with a first dispatch's id; every explicit re-ask names `{REASK_INVOCATION}`; `telemetry-workflow-writers.test.ts`, `instructions.test.ts` and `hosts.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts` `every re-ask names a fresh invocation id` fails on the plan re-asks reusing `{INVOCATION}` / `{UPDATE_INVOCATION}`, the build re-asks naming no id, and workflows without the `**Re-ask:**` bullet

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Ledger-writing prompts take the id; installed copies

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Give the ledger-writing prompts the invocation clauses
  - **READ:** `.bkit/core/prompts/bkit-plan-generate.md`: the nested clause block at `:131-133`, the pattern to copy
  - **READ:** `.bkit/instructions.md`: clauses `ledger-invocation-named`, `ledger-append-invocation`, `ledger-engine-attribution`, `ledger-runless-invocation`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: add the invocation clauses; drop the local "`--invocation` from your Context" wording at `:101`
  - **UPDATE:** `.bkit/core/prompts/bkit-design-generate.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-abort-handover.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-reproduce.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the same
  - **UPDATE:** `.bkit/core/prompts/bkit-design-update.md`: the same
  - **UPDATE:** `.bkit/instructions.md`: the three clauses' carriers gain the 12 prompts; local entries the dry check names
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the Engine-owned model evidence row (`:488`) and the rows of the 12 prompts
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: § Who Wrote It no longer tells a workflow subagent to set `by` by hand; the § Write Idiom no-shell bullet says the orchestrator appends those rows with the subagent's invocation
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: the two cases below
  - **DEPENDS ON:** 3
  - **DONE WHEN:** a row appended by any of the six carries `by.modelSource`; in the codebase, every `.bkit/core/prompts/*.md` naming `ledgers append` carries the clauses, `grep -n 'by\.model\b' .bkit/core/.bkit/jsonl.md` finds no instruction to set it, and `instructions.test.ts` and `instructions-coverage.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every prompt with ledgers append carries clause ledger-invocation-named` fails today for 12 files
    - `.bkit/core/engine/tools/instructions.test.ts` `every prompt with ledgers append carries ledger-append-invocation and ledger-engine-attribution` fails today for the same 12 files

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Re-render the installed copies and run the local gate
  - **READ:** `.agents/rules.md`: § Install to mirror and § Verify before complete
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts upgrade` exits 0 and re-renders the installed copies in `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `.agents/`, `.bkit/` and `docs/templates/`; `node dist/cli.js check` reports no drift; a second `pnpm instructions:sync` prints nothing; `pnpm bkit:gate:static-unit` passes; a fresh scratch consumer installed with `node dist/cli.js install` holds installed workflow copies whose dispatches carry the `status invocation` call and the run-context sentence; the `pnpm bkit:text:ceiling check` result is recorded in the build summary for the owner.
  - **TEST FIRST:** n/a — re-rendering installed copies and running the gate change no behaviour; every behaviour test lands in Tasks 1-6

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit` and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** the Context-reading tests `untrusted-fence.test.ts`, `ship-invariants.test.ts`, `local-gate-audit.test.ts`, `sensitive-files.test.ts`, `workflow-shape.test.ts`, `hosts.test.ts`, `status.test.ts`, `instructions-coverage.test.ts` and `ship-verdict.integration.test.ts` pass unchanged or with their Context matches updated in the task that moved them.
- [ ] **Build Configuration:** new cases live in existing `*.test.ts` files, which `tsconfig` already keeps out of `dist/`.
- [ ] **Unit (`.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts`):** dispatch id, `--agent`, parallel-sibling, Context-facts, diff-base and re-ask cases (Tasks 3-5).
- [ ] **Unit (`.bkit/core/engine/tools/instructions.test.ts`):** the two ledger-prompt clause cases (Task 6) and `has no findings` with the new clauses.
- [ ] **Unit (`.bkit/core/engine/ledgers/telemetry.test.ts`):** the refusal names `--invocation` (Task 2).
- [ ] **Unit (`.bkit/core/engine/commands/workflow/review.test.ts`):** `review open` prints `base` on round 2 and on the fallback (Task 1), against a real Git process in a temporary checkout.
- [ ] **Apply local migrations:** not applicable — no database.
- [ ] **Run all tests:** `pnpm test:coverage:unit` and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run one `/bkit-plan` or `/bkit-build` on a small issue with the new copies installed, then `grep -c '"type":"invocation"' docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and compare it with the dispatches and re-asks the run made; each row names its `agent`.
- [ ] **Step 2:** In the same run, `bkit ledgers query --ledger=knowledge --key=<a row a subagent appended>` shows `by.subagent`, `by.step` and `by.modelSource`.
- [ ] **Step 3:** Run `pnpm bkit:text:ceiling check`; if it reports growth past the ceiling, decide whether to run `pnpm bkit:text:ceiling update` (owner-only, interactive).
- [ ] **Step 4:** Read one rendered Antigravity workflow copy and confirm the working-directory sentence was rewritten to the `run_command` form next to the new run-context sentence.
