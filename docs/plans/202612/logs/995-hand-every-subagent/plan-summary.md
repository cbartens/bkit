Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS
- 4 deferral(s) from this run remain open

## Decisions Taken Without You

- `995-run-context-shared-clause`. Decided by step 2.
- `995-every-dispatch-issues-its-own-invocation`. Decided by step 3.
- `995-ledger-prompt-clause-corpus-test`. Decided by step 5.
- `995-review-open-prints-diff-base`. Decided by step 5.
- `995-invocation-row-is-status-invocation-evidence`. Decided by step 5.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/995-hand-every-subagent/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/995-hand-every-subagent/plan-v1-draft.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/995-hand-every-subagent/related-deferrals.md`, `docs/plans/202612/logs/995-hand-every-subagent/related-failures.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-related-issues.md` |
| plan-review | CONCERNS | 12 | 1 | `docs/plans/202612/logs/995-hand-every-subagent/plan-review-1.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-review-2.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/995-hand-every-subagent/plan-v2-reviewed.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/995-hand-every-subagent/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/995-hand-every-subagent/plan-v1-draft.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/995-hand-every-subagent/related-deferrals.md`, `docs/plans/202612/logs/995-hand-every-subagent/related-failures.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/995-hand-every-subagent/plan-review-1.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-review-2.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/995-hand-every-subagent/plan-v2-reviewed.md`, `docs/plans/202612/logs/995-hand-every-subagent/plan-update-check.md` |

## Acceptance Scenario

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

- WHEN a workflow reaches a `**Subagent:**` dispatch → THEN it first runs `"{BKIT}" status invocation --workflow=<w> --step=<registered step> --file="{STATUS}" --agent=<agent>` (plus `--group` and the held `--attempt` on a group-scoped step), and the Context names phase, step, FID, working directory, that invocation id and the diff base.
- WHEN the dispatched prompt reads no diff → THEN the Context's diff base reads `` `none` (reads no diff) ``, the one fixed "does not apply" form.
- WHEN a Failure Path or owner-Stop handover dispatches → THEN its id is issued for the step `bkit status resume` names, before `workflows fail` closes the run, and an id that could not be issued reads `` `none` (invocation not issued) `` instead of routing to **Failure Path** again.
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
| A Failure Path or owner-Stop handover (`@bkit-debug-abort-handover`), which no registered step owns | The id is issued for the registered step the run stopped in, held as `FAILED_STEP` from the `step` that `bkit status resume` prints, so `status invocation` never exits 2 on an unregistered step |
| A Failure Path handover in build, debug or ship, where `workflows fail` closes the run before the handover | The handover's id is issued before `workflows fail`, so its `invocation` row and any ledger row written under it bind to the run that failed, never to a next run number that never starts |
| A diff-reading dispatch whose `context diff` call failed and left the diff out | The Context reads `Diff base: `none` (diff not written)`, the fixed form, never a stale base |
| `status invocation` exits non-zero before a dispatch (status file outside the checkout, unregistered step) | The dispatch does not run; the workflow routes to **Failure Path** like any other failed engine call |
| `status invocation` exits non-zero, or `status resume` prints no step, before a handover that already runs inside **Failure Path** or an owner Stop | The handover still runs, and its Context reads `Invocation id: `none` (invocation not issued)`; the workflow does not route to **Failure Path** again |
| The Context form a no-shell subagent gets (the design and plan reviewers) | Its Context uses the third `workflow-subagent-cwd` form (`Your working directory is ...`) and still names its invocation id; the orchestrator appends any rows it hands back under that id |
| A dispatch with no worktree (design and plan close rounds that run from `{REPO_ROOT}`) | The id is issued with `cd "{REPO_ROOT}"` and the `{REPO_ROOT}` status path, and the Context names the `{REPO_ROOT}` working-directory form |
| A prompt that issues its own runless id (`bkit-audit-generate`, `bkit-utility-update-*`) | It keeps `ledger-runless-invocation` and is not required to carry `ledger-invocation-named` |
| A Context line that carries extra per-step facts (plan caps, `BASE_SHA`, an Untrusted note, `{MERGE_TARGET}`) | The extra text stays after the fixed facts, so the tests that read it (`untrusted-fence.test.ts`, `ship-invariants.test.ts`) keep passing |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Should finishing a step also record which agent run produced it?** Today only ledger appends and the `bkit runs` commands take the invocation id; the step-finished row cannot point back at the agent run (gap 5). Adding it is an engine change to `bkit steps finish` and to every call site. → The owner answers.
  - A) Leave it out of this plan — the plan stays on what subagents receive; the step row stays unlinked until #910 takes it up (deferral `995-oos-steps-finish-invocation-flag`).
  - B) Let the step-finished record name the agent run here — closes gap 5 now, but adds an `--invocation` flag to `bkit steps finish` and touches every finish call in five workflows and nine prompts.
  - Recommended: A) — the issue lists it as not decided and needing an engine change; #910 is where engine bookkeeping lands (`Decision order` step 2, the owner's 2026-11-26 comment leaves it open).
  - Default if unanswered: the plan assumes A.
- **Q2 — Should a ledger row written without any invocation carry an explicit "no run" mark?** After this plan every workflow subagent has an id, so such rows come only from the orchestrator or a direct chat, which already record `by.workflow` (`utility` for a chat). → The owner answers.
  - A) No mark — the existing `by.workflow` / `by.step` already say who wrote it; no engine change.
  - B) The engine stamps a "no run" field — one more schema field and reader update for a case the current fields already cover.
  - Recommended: A) — `.bkit/jsonl.md` § Who Wrote It already separates orchestrator and direct-chat rows (`Decision order` step 3).
  - Default if unanswered: the plan assumes A.
- **Q3 — Should this plan also stop workflow commands from repeating the same run facts on every line?** Every workflow command spells out which workflow, step and status file it belongs to, so one mistyped copy files a record in the wrong place. The audit raised this as finding failures-11, and the flags are `--workflow`, `--step` and `--file`. → The owner answers.
  - A) No — leave them to #910, the audit's named home (deferral `995-oos-repeated-run-context-flags`).
  - B) Yes — fold a run-context file or env into this plan; a larger engine change that the owner's 2026-11-17 decision (keep the id explicit) points away from.
  - Recommended: A) — the audit names #910, and the 2026-11-17 decision keeps context explicit (`Decision order` step 2).
  - Default if unanswered: the plan assumes A.
- **Q4 — Where does the fixed Context wording live?** The issue's Task 3 asks for one shared clause; the alternative is the engine printing a ready-made Context line from `status invocation`. → The owner answers.
  - A) One shared sentence kept in the instruction register and copied into all five workflows, with tests that fail when a dispatch leaves it out — what the issue and decision `995-workflow-hands-run-id-to-subagents` ask for. The sentence is clause `workflow-subagent-run-context` in `.bkit/instructions.md`.
  - B) The engine prints the whole Context line when it issues the id, and the workflow pastes it — fewer words in the workflows (`Fewer tokens`, `Engine over agents`), but a new engine output the issue does not ask for and a larger change. The command is `bkit status invocation`, which would gain a `context` output.
  - Recommended: A) — the owner's decision and the issue's task settle it (`Decision order` step 2); B is listed under Out of Scope.
  - Default if unanswered: the plan assumes A.
- **Assumption [check this first]:** At a Failure Path or owner-Stop handover, `bkit status resume --workflow=<w> --file="{STATUS}"`, run while the run is still `IN_PROGRESS` (before `workflows fail`), prints as `step` the registered slug of the step the run stopped in; the workflow holds it as `FAILED_STEP` for the handover's `status invocation`. → If it prints `null` (a step that writes no row) or another step, the handover runs with `Invocation id: `none` (invocation not issued)`, so no row is lost but that handover's run record is; the Task 3 handover test then needs a second engine source.
- **Assumption [check this first]:** A re-asked subagent gets a fresh id (Edge Case 2), and a row it appends again under that id with a new `--operation` is a deliberate later update of the same `key`. → If re-asked agents re-append the same rows, the ledgers gain duplicate same-key revisions; the re-ask texts already say "edit only those lines", which keeps this rare.
- **Assumption:** The change grows the workflow and prompt word counts past the ceilings in `scripts/gate/bkit-text-ceiling.json` (prompts 84952, workflows 56541; `pnpm bkit:text:ceiling check` passed before this plan). Raising a ceiling for new work is allowed, and the owner runs `pnpm bkit:text:ceiling update` himself at the two stops `Agent Execution Runbook` § Owner ceiling raise names (it needs a terminal and a typed `UPDATE`). → If the owner wants no raise, the run-context sentence must be shortened instead, and each task's edits must be word-neutral as knowledge row `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps` says; no task edits the ceiling file.
- **Assumption:** The FID goes into every Context, as success criterion 3 lists it. → If the owner wants it only where the agent writes under the FID's folders, the clause slot set changes and the Context test loosens.
- **Assumption:** The Antigravity renderer's rewrite of the working-directory sentence (`.bkit/core/engine/render/hosts.ts:630`) matches it anywhere in the line, so a run-context sentence placed before it does not stop the rewrite. → If it is end-anchored after the change, `hosts.test.ts` goes red and the order of the two sentences must change.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #995
```

Or, to address the reasons first: `/bkit-plan #995`
