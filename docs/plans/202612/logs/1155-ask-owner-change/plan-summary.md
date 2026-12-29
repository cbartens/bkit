Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1155-ask-owner-change/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1155-ask-owner-change/plan-v1-draft.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1155-ask-owner-change/related-deferrals.md`, `docs/plans/202612/logs/1155-ask-owner-change/related-failures.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-related-issues.md` |
| plan-review | CONCERNS | 7 | 1 | `docs/plans/202612/logs/1155-ask-owner-change/plan-review-1.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-review-2.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1155-ask-owner-change/plan-v2-reviewed.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1155-ask-owner-change/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1155-ask-owner-change/plan-v1-draft.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1155-ask-owner-change/related-deferrals.md`, `docs/plans/202612/logs/1155-ask-owner-change/related-failures.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1155-ask-owner-change/plan-review-1.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-review-2.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1155-ask-owner-change/plan-v2-reviewed.md`, `docs/plans/202612/logs/1155-ask-owner-change/plan-update-check.md` |

## Acceptance Scenario

### Narrative
One mechanic, used for every path that needs a person: **if the diff touches a listed path, the workflow asks a question.** It doesn't fail or abort the run.
### Success Criteria
- A build whose diff touches `.github/workflows/` stops at the Decision Pause before the PR, with the files and diffs listed. It is not sent to the Failure Path.
- A diff that touches no listed path runs as today, with no extra step.
- A project can add patterns in settings without editing a workflow.
- The question names the changed files and gives revert as one of its answers.
- The same scan runs wherever a workflow publishes a diff: build, debug and ship.
### Process Sketch
- **WHEN** a build reaches publication with a changed CI file **→ THEN** the engine supplies its path, full diff and task or finding attribution to a Decision Pause.
- **WHEN** the run is managed **→ THEN** the manager presents the CI diff, reason and recommendation to the owner and waits for that specific approval.
- **WHEN** the owner approves the reviewed change **→ THEN** the workflow resumes at the publication check and continues only while the reviewed protected diff remains current.
- **WHEN** the owner selects revert **→ THEN** the reviewed files return to their publication-base state, unrelated work remains, and validation runs again.
- **WHEN** the owner selects stop or has not answered **→ THEN** publication remains suspended with a resumable decision record.
- **WHEN** no listed path changes **→ THEN** the workflow follows its current route without a question.
- **WHEN** settings or a diff cannot be read safely **→ THEN** publication remains blocked with a diagnostic rather than treating the scan as clean.
### Concrete Example
**Setup:** An owner is supervising a managed build. A task changes a file under `.github/workflows/`, and the branch is ready for its publication step.

**Steps:**

1. The build reaches publication → the engine identifies the changed CI file and produces its full diff and task or finding attribution.
2. The manager receives the review → the manager presents the diff, reason and recommendation to the owner, with approve, revert and stop choices.
3. The owner approves that diff → the workflow records the answer, rechecks the protected diff and resumes publication while that approval is current.

**Outcome:** The actual CI change is reviewed by the owner before publication, and the workflow retains a durable record of the decision.
### Edge Cases
<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| No listed path changes. | No question or decision artifact is created; the existing route continues. |
| A project adds another protected pattern. | The shared setting applies to build, debug and ship without editing workflow files. |
| CI review occurs in a managed run. | The manager forwards the diff, reason and recommendation to the owner; a standing run grant or manager recommendation does not approve it. |
| An answer is missing, headless or assumed. | Publication remains paused; no default acceptance or Failure Path replaces the required answer. |
| The protected diff changes after approval or resume. | The prior approval cannot authorize the changed diff; another concrete review is required. |
| A protected file is added, deleted, renamed or has a binary diff. | The review includes the full change representation; both sides of a rename are checked and a binary change is identified with its object identities. |
| The owner selects revert. | Only the reviewed protected changes are restored to the publication base after checking the snapshot; unrelated files are preserved and affected gates rerun. |
| The owner selects stop, or the session is interrupted. | The decision remains durable and the run resumes at the protected-diff check without publication or failure routing. |
| A pattern is malformed, the base is unavailable or Git fails. | The command reports the exact problem, produces no clean or approval result and blocks publication. |
| A changed path has spaces or unusual characters. | Git paths are read as NUL-delimited values and passed as literal argv entries. |
| No task or finding can be proved to own a changed file. | The review says attribution is unavailable and shows the relevant commits; it does not invent an origin. |
| Publication pauses after close preparation or a previously DONE publication step. | Restart returns the same review identity and publication operation, preserves final-return data and performs close effects only once, using Q4's owner-confirmed lifecycle. |
| Extra protected patterns match review or answer records. | Q5's owner-confirmed storage policy prevents approval from approving its own changed snapshot; no configured file is silently excluded. |
| Debug replays selected commits after the remote base moves. | Review uses the prepared replay candidate and freshly resolved target on each attempt, excluding foreign local commits that are not replayed; revert uses that reviewed target. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section. Unanswered choices stop Gate 1.

- **Q1 — Where should projects list their extra protected files?** The owner chooses a shared publication policy or a separate setting for each workflow.
  - A) One shared list — every publishing workflow uses the same policy and projects configure it once.
  - B) A separate list for each workflow — projects can vary the policy, but lists can drift.
  - Recommended: A) One shared list — all three workflows must enforce the same protection. Proposed name: `bkit.workflows.approvalPaths`, read by `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q2 — How should patterns be written?** The owner chooses the scanner's existing regular-expression convention or shell-style wildcards.
  - A) Regular expressions on repository-relative paths — reuse the existing scanner directly and document literal directory matching.
  - B) Git path patterns — match other project settings, but add a second pattern interpretation to the scanner.
  - Recommended: A) Regular expressions — the current scanner already accepts them. The proposed mandatory CI pattern is `^\.github/workflows/`; additional entries are validated strings, deduplicated and matched against exact repository-relative Git paths. The mandatory CI entry cannot be removed with an empty list.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q3 — May a run prepare a reviewable CI change before asking?** The owner must confirm how the existing pre-edit rule should work with review of an actual proposed diff.
  - A) Prepare the candidate in the isolated branch, then ask before publication — the owner sees the actual change and can approve, revert or stop.
  - B) Ask before preparation and again on the actual diff — preserves the present pre-edit stop and adds another interruption.
  - Recommended: A) Prepare the candidate, then ask — this implements the requested diff review and replaces the unstructured wait. Update the `CI edits` rule only after this plan is confirmed. A standing run grant remains insufficient for either route's actual CI approval.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q4 — How should a review found after close return to the same run?** The owner chooses how to retain the publication operation while keeping close effects and the saved final answer intact.
  - A) Keep a publication continuation active through close preparation — resume follows an active operation, but close must separate preparation from final completion.
  - B) Recover the ended run's pending publication operation — close retains its existing completion order, but start and resume must recognize this specific ended-run continuation.
  - Recommended: B) Recover the pending operation — build and debug already close before their final push, so this preserves that order while explicitly recovering its review. Task 3 updates the existing lifecycle owners and Task 4 verifies once-only close behavior.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q5 — What should happen when protected paths include the review's own records?** Recording an answer can otherwise change the very diff the owner approved. The owner chooses where durable review evidence lives or whether that policy must be corrected before publication.
  - A) Store pending review and answer evidence outside the tracked candidate — every configured path stays protected, but restart must recover the private durable evidence without adding it to the outgoing diff.
  - B) Keep tracked evidence and pause with a diagnostic until the owner explicitly changes the policy or record location — keeps the current storage home, but a broad policy cannot complete publication automatically.
  - Recommended: A) Store pending evidence outside the tracked candidate — this avoids a self-invalidating approval without exempting configured files. Reuse existing private outbox storage; any tracked reference must be stable before the snapshot is selected, and later snapshot-changing status or answer writes stay outside the pending candidate. The owner must confirm this storage change before construction.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Assumption:** This protection is a publication condition, independent of optional loop `ask` settings → treating it as an ordinary recommendation would let headless or unattended runs publish unapproved CI changes.
- **Assumption:** CI protection is a mandatory floor and configured patterns add to it → allowing configuration to remove it would invalidate the owner's specific-diff approval policy.
- **Assumption:** A review is identified by its resolved publication base and exact protected content, including path, mode, additions and deletions → reusing approval after either changes could publish an unreviewed change.
- **Assumption:** Revert means restore the reviewed protected changes to their publication-base state, rather than undo an entire task or reset the branch → another interpretation could discard unrelated work. The engine refuses a changed snapshot and asks again.
- **Assumption:** For additional protected paths, a manager may relay an explicit owner answer but never invent approval → treating management delegation as approval would change the policy. Every CI approval remains owner-only.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1155
```
