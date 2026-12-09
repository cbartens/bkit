Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/plan-v1-draft.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/related-deferrals.md`, `docs/plans/202612/logs/1180-rules-one-decision/related-failures.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-related-issues.md` |
| plan-review | CONCERNS | 8 | 1 | `docs/plans/202612/logs/1180-rules-one-decision/plan-review-1.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-review-2.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/plan-v2-reviewed.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1180-rules-one-decision/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/plan-v1-draft.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1180-rules-one-decision/related-deferrals.md`, `docs/plans/202612/logs/1180-rules-one-decision/related-failures.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/plan-review-1.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-review-2.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1180-rules-one-decision/plan-v2-reviewed.md`, `docs/plans/202612/logs/1180-rules-one-decision/plan-update-check.md` |

## Acceptance Scenario

### Narrative
Agents choose between options at many points between design and ship. So the same question can get a different answer depending on which agent meets it, and the owner cannot always see who decided.
### Success Criteria
- `.bkit/core/.agents/rules.md` holds `Decision order` and `Decide or ask` as in the target text. `Recommend, do not decide`, `Auto-apply`, the `rules-leaf` clause, the header line and the `## Project Goals` intro all point at them. Every prompt that chooses between options carries `Decision order`, and no prompt carries `Decide or ask`.
- Every recommendation a workflow or prompt writes names its deciding step, and the goal when a goal decided: grill questions, build pause files, design `Decisions`, plan `Alternative Approaches & Recommendations` and `decision-answer` rows. `bkit decisions check` refuses a new pause file whose `Recommended:` line names no step.
- Every choice taken without the owner is a `decision-answer` row carrying its step, listed in `## Decisions Taken Without You`, the debug SOAK switch included. With `ask: false`, loops and used-up limits take the option their question recommends. No workflow takes a choice reserved to the owner.
- `docs/decisions.jsonl` rows record who decided (`decided.by` `owner` or `agent`, filled by the engine). Agent rows written during a run are listed for the owner. Readers treat rows as strong pointers. The ledger corrector never rewrites an owner row. `.bkit/core/.bkit/jsonl.md` says which choices go to the ledger and which to run rows.
- No source keeps a competing tie-break ("picking the stronger side", "on merit"). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to sync, `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders every host mirror, and `pnpm tsx .bkit/core/engine/cli.ts check` shows no drift.
### Process Sketch
- **WHEN** the owner starts an unattended build with a question that recommends `Stop` **→ THEN** the run records its deciding step and stops with a resumable handover.
- **WHEN** the owner reads the run summary **→ THEN** it lists the decisions taken without them, including agent ledger recommendations and their deciding steps.
- **WHEN** a choice belongs to the owner **→ THEN** the agent recommends and leaves it open.
- **WHEN** an earlier owner decision contradicts today's evidence **→ THEN** it is asked again with the evidence.
- **WHEN** no step decides or no goals break a tie **→ THEN** the choice stays open.
- **WHEN** an old pause file has no step **→ THEN** answers still read it, while new pause files require a deciding step.
### Concrete Example
**Setup:** The owner has an existing build run with `ask: false`; its tests-loop question recommends `Stop`.

**Steps:**

1. The owner starts the run → the orchestrator ranks the available answers by `Decision order` and records the recommended answer and deciding step.
2. The tests loop reaches that question → the orchestrator takes `Stop` and produces the handover.
3. The owner reads `## Decisions Taken Without You` → it shows the answer and deciding step.

**Outcome:** The owner receives a stopped, resumable run and can see who made the choice and why.
### Edge Cases
<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The repo has no `## Project Goals`, or it is empty | Steps 4 and 5 have no goal to check against and step 6 none to break ties with. A tie stays open (step 7). |
| The ladder's best option works against a goal | It is dropped. The best remaining option that works with the goals wins. If none is left, the choice stays open. |
| The framework's recommended way works against a goal | The goal wins: that option is dropped and the ladder (step 5) ranks the rest. |
| No official page covers the case, or two sources disagree | Step 4 does not decide; the ladder (step 5) does. A practice is cited only from a page the agent fetched (`Fetched text`). |
| Two goals point different ways | The goal listed earlier wins, since the section lists goals most important first. |
| A `docs/decisions.jsonl` row contradicts today's evidence | The agent decides again and names the row's key and the evidence. Departing from a row with `decided.by: owner`, or from an architecture or technology decision, goes to the human (step 1). |
| A row has no `decided` block (written before this change) | It is read as a strong pointer of unknown origin. Departing from it goes to the human only when it records an architecture or technology decision. |
| A subagent meets a choice that belongs to the owner while `ask` is `false` | It still recommends and leaves the choice open. The orchestrator decides it under `Decide or ask`. |
| A build pause item that no step decides, in a run with `ask: false` | It is a hard blocker (`Recommended: none — no step decides: {why}`): asked in a session, Failure Path when headless. |
| A loop or used-up limit with `ask: false` whose question recommends `Stop` | The run stops with a handover and stays resumable, as the owner's `Stop` answer would. |
| A pause file written before this change (no step on its `Recommended:` line) | `bkit decisions answers` still reads it; only a new file is refused by `bkit decisions check`. |
| A grill answer the owner gave on an earlier run, contradicted by today's evidence | It is asked again with the evidence, not overridden by the agent. |
| A new recommendation has an invalid step or lacks the goal that decided it | Validation reports the item; no answer row is silently written with invented provenance. |
| An agent submits `decided.by` itself | Append refuses the caller-supplied attribution and leaves the ledger unchanged. |
| The same workflow resumes after a stopped run | Its existing decision rows remain readable and the summary retains their provenance. |

## Open Questions

The owner approved the size-L scope, all twelve issue tasks, the shared handoffs, the seven-step ranking, the optional attribution shape, and taking recommended `Stop` answers without the owner. The newer session instruction and owner comments settle the earlier defaults.

**Manager planning assumption — instruction budget:** The required wording fits through word-neutral edits within the already approved touched passages. Remove superseded decision clauses and shorten only those passages while preserving every rule, carrier and acceptance criterion, including the exact shared target text. Before Task 2, record each metered folder's committed total and ceiling; measure each folder again at every affected group boundary with `pnpm bkit:text:ceiling check`. The gate rejects shrinkage as well as growth, so each folder must equal its recorded ceiling. This is a manager assumption, not owner approval to change a ceiling. If it is wrong, the group cannot pass: stop at build time with the measured folder delta and actual text diff for the owner. No ceiling raise, override, unrelated text cut or advance approval is authorized.

The approved compatibility contract keeps old pause files and ledger rows readable. If that contract proves impossible in the current parser, the build returns the evidence to the owner before changing compatibility or adding a migration. No unconfirmed assumption authorizes a migration, an owner-only answer, a test exception or a change to delivery scope.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1180
```

Or, to address the reasons first: `/bkit-plan #1180`
