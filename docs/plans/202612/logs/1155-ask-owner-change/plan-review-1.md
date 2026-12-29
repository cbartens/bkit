Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **C1 — Cover publication through handover (plan edit).** Task 4 in `plan-v1-draft.md:388` names normal pushes, PR creation and merging, but omits `workflows handover --push`. The source requires the same scan wherever build, debug or ship publishes a diff. All three workflows invoke this separate route: `.bkit/core/workflows/bkit-build.md:169`, `.bkit/core/workflows/bkit-debug.md:129` and `.bkit/core/workflows/bkit-ship.md:855`. In `.bkit/core/engine/commands/workflow/workflows.ts:1122`, `handoverVerb` stages and commits the feature checkout, then calls `pushBranch` directly with `mode: "abort"`; it does not pass through `pushVerb` or the PR command. With no open PR, that can publish the protected change after an unrelated failure. The plan lists `workflows.ts` only as READ, and none of its matrix rows identifies this path. Add explicit handover ownership and pass the review context through that caller to the shared publication check. Include the no-open-PR abort push in Task 4's real Git coverage, retaining a local resumable pause when approval is absent. Also account for configured protected paths in the shared-checkout handover/flush candidate; a logs-only candidate is not automatically unprotected under a project-supplied pattern.
- **C2 — Define how a publication pause resumes after the run has closed (plan edit).** Task 3 in `plan-v1-draft.md:361` promises durable resume but leaves `workflows.ts` and workflow `status.ts` READ-only and relies on their existing active-run lookup. Build and debug currently call `workflows close` before their final push (`.bkit/core/workflows/bkit-build.md:1412` and `.bkit/core/workflows/bkit-debug.md:788`). Close appends `workflow-done` (`.bkit/core/engine/commands/workflow/workflows.ts:1527`) and can delete the session folder. If Task 4's immediate publication recheck now finds stale approval or a newly protected close artifact, the pending review belongs to an ended run. `workflows start` resumes only `IN_PROGRESS` runs and otherwise starts a new run (`workflows.ts:2660`); `status resume` calls `openDecision` only when `point.active` is true (`.bkit/core/engine/commands/workflow/status.ts:864`). Extending `openDecision` alone cannot reach that review. Assign the missing lifecycle change explicitly: either retain an active publication continuation through close preparation, or teach the existing start/resume owners to recover the ended run's pending publication operation. Preserve once-only close effects and saved final-return data. Add a real status/CLI scenario that closes, encounters a protected publication pause, restarts, and resumes that same review without another close or an unapproved push.

## OPTIONAL

- **Name the actual candidate used by in-place debug.** `plan-v1-draft.md:249` selects the recorded starting snapshot, while line 272 requires the actual outgoing diff. `.bkit/core/engine/commands/workflow/branches.ts:1286` can replay only the run's commits onto a fresh remote base in a separate checkout, so the candidate can differ from the original checkout's start-to-HEAD diff. Clarify that Task 4 checks the prepared replay result and its resolved target before every transport attempt, and extend its existing changed-candidate test to cover foreign local commits and a moved remote base. This also makes the intended revert target unambiguous.
- **Define patterns that match the review's own records.** The proposed policy accepts extra repository paths, while the review writes its evidence and answer under the tracked feature log directory. A broad pattern covering that directory can make recording approval change the protected snapshot it approves. Specify the supported behavior and include it in the edge cases before implementation. Keep any exclusion explicit and subject to the owner's policy choice; do not silently exempt configured files.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- **#718 — Review and adopt Claude team patterns**; source: `plan-related-issues.md`, open issue #718; overlap: human review of sensitive paths and reliable revert routes; recommendation: keep the broader adoption exercise separate. This plan implements the specific approval requirement already assigned by #1155. The supplied `related-deferrals.md` and `related-failures.md` contain no candidate rows.
