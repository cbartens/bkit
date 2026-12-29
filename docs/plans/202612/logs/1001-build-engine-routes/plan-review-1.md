Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **C1 (plan edit) — Put the recovery integration test with the task that implements recovery.** Task 2 implements missing-commit recovery in `decisions.ts`, `status.ts` and `step-table.ts`, but Task 3 owns its only new non-mock CLI test (`real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer`). This leaves required verification of Task 2's Git, status-file and CLI boundary to a later task, contrary to the runbook contract that a logic task owns its tests and pairs boundary behavior with non-mock coverage. Redistribute the recovery implementation and test ownership together, updating the matrix and dependencies while retaining the stated 10-test / 3-test-file task caps and 5-task / 25-test group caps. Keep the fresh-pass, fresh-failure, group identity, no premature grant/tick and takeover-first assertions.
- **C2 (plan edit) — Make scratch-consumer dogfood a required Build check.** The only fresh-consumer install and footprint inspection is `Manual Verification` Step 1, beneath the explicit statement that these owner-run checks are advisory and block nothing. Task 5 and Gate 4 verify the producer checkout but never require the fresh consumer. `.agents/rules.md` § Repo Authoring, **Verify before complete**, requires a built CLI run on a fresh scratch consumer and inspection of its on-disk footprint before completion. Put that existing check into Task 5's completion criteria or the mandatory automated verification section, retaining all five host renders and the zero-drift check. This changes the future Build instructions; no build is requested during this planning review.

## OPTIONAL

- **Make the open-pause recovery transition explicit.** Task 4 requires Resume to honor the new target, but its detailed edits concentrate on `Resume → Gate rerun`. Today's `bkit-build.md` `Resume` gives an existing `openDecision` precedence over `status resume`'s step number, and its ordinary open-pause branch returns to Decision Pause. Task 2's proposed `decisions route --rerun` is eligible only for gate-only open pauses. Spell out how an open pause with unresolved gap items reaches automatic full verification when its commit is missing, how its unanswered items remain pending, and which existing matrix case proves that path. This removes a choice the implementer would otherwise have to infer from the broad recovery requirement.
- **Refresh the advisory candidate list from the supplied context.** `plan-related-issues.md` includes open #1159 (group verification skipped after handover) and #1197 (mechanical gaps reaching verify), while `related-deferrals.md` includes both open #1151 forbidden-step pause findings. These overlap the plan's resume, verification and Decision Pause surfaces but are absent from `Suggested Scope Expansion`. Add them as separate-work candidates; none is established as a prerequisite for #1001.
- **Remove already included work from Suggested Scope Expansion.** Its `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-381` row says Tasks 1 and 3 already resolve the defect through the shared settlement helper. The contract reserves this list for work outside the plan. Keep the traceability in source coverage or the existing ship sweep reference instead of presenting it as a scope choice.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- #1159 — `plan-related-issues.md`: handover/resume can omit group verification; overlaps `status resume` and group-verification routing. Keep separate and reproduce against current code before deciding whether it is covered incidentally.
- #1197 — `plan-related-issues.md`: mechanical omissions consume verification rounds; overlaps the group and whole-build verification steps. Keep its proposed pre-verification automation separate from missing-commit recovery.
- #1000, #907 and #1007 — #964's current disposition in `plan-related-issues.md`: fix-loop routing, strategy labels and residual audit findings overlap the edited workflow and decision surfaces. Retain separate issues and coordinate shared-file changes; the #1001 findings are already in scope.
- `1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-214` — `related-deferrals.md`: a forbidden downgrade is described as an opt-out choice at Decision Pause. Keep separate because changing that choice changes the owner's decision contract.
- `1151-rules-say-workflow-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-108` — `related-deferrals.md`: owner-only blocked work is treated as fixable and repeatedly retried. Keep separate; it concerns verification classification rather than recovery routing.
- `1038-pending-takeover-interruption` — `related-deferrals.md`: interrupted borrowed takeover tests lose the return route. Keep separate pending its recorded owner decision; preserve the current fallback.
- `958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-183` — `related-deferrals.md`: an empty pause appears settled. Keep separate from the shared nonempty-pause settlement change.
- `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290` and `903-build-owner-s-challenge-low-bkit-core-workflows-bkit-build-md-196` — `related-deferrals.md`: non-loop answer application and an already answered pause can stall. Keep these question-entry fixes separate from route consolidation.
- `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-463` and `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-464` — `related-deferrals.md`: empty limits and stale allowance comparisons affect loop wording. Keep broader Build limit semantics separate from Debug's planned validation.
- `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-390` — `related-deferrals.md`: an unrelated fix task can settle a pause. Keep provenance validation separate from deduplicating settlement rules.
- `58-status-jsonl-run-boundary-keys-on-last-run-overall` — `related-deferrals.md`: an interleaved workflow can reset the active run's budget. Keep separate; #1001 uses the existing run-boundary contract.
- `decisions-fix-task-keeps-headless-answerer` — `related-failures.md`: later owner fix-task application keeps headless attribution. Keep answer-provenance repair separate from route computation.
- `challenge-merge-drops-same-location-findings` — `related-failures.md`: challenge merge loses distinct findings at one location. Keep separate; #1001 consumes the existing challenge tasks and does not change merge identity.
