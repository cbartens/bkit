Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/plan-v1-draft.md`, `docs/plans/202611/logs/1079-feature-ship-opt/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/related-deferrals.md`, `docs/plans/202611/logs/1079-feature-ship-opt/related-failures.md`, `docs/plans/202611/logs/1079-feature-ship-opt/related-issues.md` |
| plan-review | CONCERNS | 7 | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/plan-review-1.md`, `docs/plans/202611/logs/1079-feature-ship-opt/plan-review-2.md`, `docs/plans/202611/logs/1079-feature-ship-opt/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/plan-v2-reviewed.md`, `docs/plans/202611/logs/1079-feature-ship-opt/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202611/logs/1079-feature-ship-opt/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/plan-v1-draft.md`, `docs/plans/202611/logs/1079-feature-ship-opt/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/related-deferrals.md`, `docs/plans/202611/logs/1079-feature-ship-opt/related-failures.md`, `docs/plans/202611/logs/1079-feature-ship-opt/related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/plan-review-1.md`, `docs/plans/202611/logs/1079-feature-ship-opt/plan-review-2.md`, `docs/plans/202611/logs/1079-feature-ship-opt/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202611/logs/1079-feature-ship-opt/plan-v2-reviewed.md`, `docs/plans/202611/logs/1079-feature-ship-opt/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> The owner confirms the feature's contract and the proposed names below.

### Narrative

Connecting a tracker gives bkit workflows a place to read and write issues. A new team still has to design its filing rules, hierarchy and forms. The shipped GitHub forms classify an idea and a well-defined change as `enhancement`. They also tie an idea to design although a feature may already be ready to plan. The audit filing instructions assign findings to the audit as children, which competes with the delivery hierarchy on trackers with one parent.

For the next update, ship one portable filing guide for GitHub, Linear and Jira. Every consumer migrates its responsibility map to `docs/areas.md`. Each team chooses whether to adopt the tracker guide and hierarchy. A consumer has already adopted the structure. Release acceptance ends with a fresh installation of the released version in bkit’s own repository and a successful rerun of its existing guide.

### Success Criteria

1. A team can create or reuse a self-contained local tracker guide with one sentence, then follow that issue on every subsequent run.
2. Filing forms, milestone and label descriptions, and agent instructions lead to the same local guide and preserve the team’s choices.
3. Every consumer has one canonical area map at `docs/areas.md`, with local content and links preserved through upgrade.
4. A team that opts in can align areas, delivery features and audits with owner approval, preserve existing records, and repeat setup with zero duplicates.
5. The guide passes the content and portability checks below, and the released version passes live GitHub dogfooding in bkit.

### Process Sketch

- **WHEN** a connected team uses the shipped adoption sentence **→ THEN** the agent inventories existing records and shows the complete proposal in the conversation.
- **WHEN** the owner declines or revises the proposal **→ THEN** adoption makes zero repository and tracker writes until an explicit approval covers the revised list.
- **WHEN** approved alignment runs **→ THEN** records retain their identities and histories, areas link both ways, and findings retain audit links under their delivery parents.
- **WHEN** an aligned team repeats the local guide **→ THEN** it reports zero changes and performs zero writes.
- **WHEN** installation or upgrade encounters an old area map **→ THEN** it preserves its contents and inbound links at the canonical area path, obtaining an owner decision for conflicting boundaries.
- **WHEN** the released version is installed in bkit **→ THEN** the owner-approved local guide refresh and live rerun supply the evidence required for feature acceptance.

### Concrete Example

**Setup:** A maintainer has a connected GitHub repository, customised forms, a populated responsibility map and open and closed audit findings. A guide may already exist.

**Steps:**

1. The maintainer runs the adoption sentence. The agent reads existing records and files and shows counts plus every proposed before-and-after change.
2. The maintainer requests a revision. The agent updates the proposal in the conversation and waits for explicit approval.
3. The maintainer approves the revised list. The agent reuses the guide and standing issues, applies only the approved changes and rereads the saved records.
4. The maintainer asks the agent to follow the local guide again. The agent uses the local text and reports zero changes.

**Outcome:** One guide identifies the project's filing rules, one area map preserves the repository's responsibilities, and the same issue histories supply delivery and audit evidence.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| No tracker is connected | Install or upgrade establishes the area map and skips remote setup and writes. |
| A tracker is connected and adoption is declined | Existing audit filing behavior continues. The canonical area-map migration still applies. |
| No local guide exists and approval is pending, declined or revised | The proposal stays in the conversation. Guide creation, preview comments and repository adoption edits wait for explicit approval. |
| An existing guide has local edits and discussion | Reuse its identity. A routine rerun reads it as written. Refresh only the owner-approved differences. |
| An approved list encounters new information | Show the added or changed action and obtain approval before applying that difference. |
| An aligned tracker is rerun | Report zero changes, perform zero writes and create zero duplicate issues or collections. |
| Only the old map exists | Preserve all authored material, meaningful anchors and inbound links while moving to the canonical path. |
| Only the new map exists | Preserve it and leave one canonical map. |
| Both paths exist with compatible content | Reconcile content and links without dropping either document's unique responsibilities or evidence. |
| Both paths contain conflicting boundaries or colliding anchors | Preserve both inputs and report the precise conflict. Complete retirement only after the owner resolves it. |
| Neither map exists | Create the canonical project-owned starter without changing tracker structure. |
| A map or an inbound-link target is a symlink, unreadable, concurrently changed or outside the checkout | Report the unsafe path and preserve the existing bytes. Retry after the owner or filesystem resolves the condition. |
| Forms have local fields or the repository's default branch has older forms | Preserve local fields during approved adoption. Use a plain issue or API filing until the three renamed forms reach the default branch. |
| A provider lacks the requested hierarchy, field, editable description or Mermaid support | Use the guide's verified provider fallback and state its limits. Use the text hierarchy when Mermaid is unavailable. |
| A finding is already closed | Preserve its state and history while applying approved delivery parent, milestone and audit/report links. |
| A feature has a later active phase or only child-level evidence | Preserve the later phase and apply child-only evidence to that child. |
| The package is built but has not been released | Code verification can finish. Feature acceptance remains pending the released-version reinstall and live guide rerun. |

## Open Questions

No unresolved product question prevents planning. The issue settles the guide title, adoption signal, form names and migration requirement.

- **Assumption:** A fresh project receives the unpopulated project-owned area starter when neither path exists. If this is wrong, a fresh consumer lacks the required canonical map and installation cannot satisfy outcome 3.
- **Assumption:** A meaningful area-boundary conflict requires the owner to reconcile the two definitions. If this is wrong, automatic reconciliation can discard a responsibility or change ownership. Installation reports the conflict and preserves both inputs until the owner resolves it.
- **Assumption:** The existing owner-controlled release process can publish the implementation before feature acceptance. If this ordering is unavailable, Task 13's live checks wait for publication and the feature remains open. The release owner records the pending and completed acceptance states on the feature and existing guide issues.
- **Settled requirement:** Setup inventories configuration-dependent GitHub types and project fields, identifies wider permissions before proposing changes and documents supported hierarchy fallbacks. An unavailable native type or field remains a reported acceptance gap until an approved supported mapping satisfies the guide.
- **Settled requirement:** Outcome 1 requires a closed, unassigned guide outside milestones. An existing local choice changes only through an approved refresh.
- **Settled requirement:** The issue permits optional live Linear and Jira tenants and requires documented walkthroughs and adapter checks. If official documentation and the adapter disagree, Task 11 identifies the exact missing required mapping, records a discriminating failure before a runtime edit and closes that gap.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1079
```
