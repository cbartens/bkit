# Open Review Findings (plan-review, round 1)

## Open Findings

- **P1-1** [CRITICAL] `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:391` — Task 3 consumes workflow and mirror changes assigned to later tasks. Its completion condition requires the authority audit to pass, but Task 4 removes the ship question and Task 5 regenerates the installed authority table.
  - **Status:** open
- **P1-2** [OPTIONAL] `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:470` — Make the publication verification description agree with Task 5. The matrix and Task 5 require a separately authorized GitHub publication and read-back, but the Verification Plan says no network, external API or @live tier is introduced.
  - **Status:** open
- **P1-3** [CRITICAL] `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:351` — Two TEST FIRST cases describe behavior that already passes. Task 1 requires `plan ask still rejects malformed boolean values` and `ship merge retains frozen numeric allowances and grants` to fail before implementation, but both are existing behavior.
  - **Status:** open
- **P1-4** [CRITICAL] `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:407` — Removing the ship question leaves required audits asserting that it exists. Task 4 deletes Confirm/Reject, owner application and the wait, but neither it nor another task owns the existing audits that require those exact behaviors.
  - **Status:** open
- **P1-5** [CRITICAL] `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:345` — The changed preflight advisory has no regression row. Task 1 changes the operator-visible default printed by `detectInvalidAskSettings`, but the matrix only covers the pure validator and setting/counter results.
  - **Status:** open
- **P1-6** [CRITICAL] `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:344` — Numeric counter consumers have no contract for the new ask-only point. Task 1 removes the plan max and specifies `counters max` output, while `counters route` and `counters grant` still advertise every `ASK_POINTS` entry and feed the same setting into numeric arithmetic.
  - **Status:** open
- **P1-7** [CRITICAL] `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:386` — The runbook re-enters the known instruction-store deletion failure. Task 4 removes standing ship instructions, but Task 3 limits its `.bkit/instructions.md` edit to the Decide or ask clause and Task 5 relies on sync.
  - **Status:** open
- **P1-8** [OPTIONAL] `docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md:326` — Keep the covered high-risk boundaries explicit during execution. The saved settings shape, shared settings exports, owner-authority rule and shared summary renderer affect several workflows and hosts.
  - **Status:** open
- **P1-9** [CRITICAL] ``docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md` § Acceptance Scenario` — The acceptance contract is still missing. Narrative and Success Criteria retain the required missing-source markers; Q1 proposes useful wording but expressly excludes it from the contract until answered.
  - **Status:** open
- **P1-10** [CRITICAL] ``docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md` § Reuse Inventory, Tests and reference docs` — The test/reference reuse row does not name the files it decides. Replace the generic File cell with concrete existing paths, splitting rows as necessary, and retain their searches and owning tasks so each EXTEND traces to an explicit MODIFY and runbook scope.
  - **Status:** open
- **P1-11** [CRITICAL] ``docs/plans/202612/logs/1335-plan-review-ignores/plan-v1-draft.md` § Verification Plan` — Verification contradicts the required publication check. Reconcile Verification Plan with Task 5 and the matrix: retain the separately authorized real GitHub publication/read-back requirement, explain its execution and evidence outside the offline gate, and remove the claim that no network, external API or live tier is introduced.
  - **Status:** open
