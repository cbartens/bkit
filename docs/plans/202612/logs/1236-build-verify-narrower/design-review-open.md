# Open Review Findings (design-review, round 1)

## Open Findings

- **D1-1** [OPTIONAL] ``docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` § Data Model and Risks & Open Questions` — Name the usage-source limitation before trial scheduling. Add the known harvest estimate and the required validation of the chosen host usage source to the trial-readiness checklist; retain the existing inconclusive result when complete counts cannot be obtained.
  - **Status:** open
- **D1-2** [OPTIONAL] ``docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` § Architecture and Decisions` — Distinguish coverage eligibility from the existing clean-round predicate. State that a candidate baseline needs validated complete coverage, even if a current helper classifies its verdict as clean; identify baseline selection as a future extension rather than relying on a current `cleanBase` field.
  - **Status:** open
- **D1-3** [OPTIONAL] ``docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` § Components / Flows` — Include history visibility and repeat counts in the registered protocol. Specify what historical Git objects and report files each replay can see, and fix the number of repeated runs before measurement so hindsight or selective reruns cannot change the comparison.
  - **Status:** open
- **D1-4** [OPTIONAL] ``docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` §§ Architecture, Data Model, Risks & Open Questions.` — Make an interrupted full expansion reconstructable. Specify what the existing context/report artifacts retain before expansion starts and require resume to finish that full review under the existing interruption and attempt limits; include this failure mode in Risks & Open Questions.
  - **Status:** open
- **D1-5** [OPTIONAL] ``docs/plans/202612/logs/1236-build-verify-narrower/design-v1-draft.md` §§ Components / Flows, Risks & Open Questions.` — Give later monitoring a restoration runbook. Before rollout, name who handles the weekly result, how the affected review type returns to full scope, how that is verified, and what happens when weekly cost or downstream-failure evidence is missing; add the missing-evidence case to Risks & Open Questions.
  - **Status:** open
