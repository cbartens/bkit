Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **Task 1 has an invalid READ reference.** Split its two symbols into separate reference lines. (plan edit)
  **Location:** `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md:244`
  **Confidence:** proven
  **Evidence:** Supplied `plan-generate-check.md`: `format` — TASK 1: READ is neither `symbol` in `file`: what nor `file`: what

- **Task 2 has an invalid READ reference.** Split its two symbols into separate reference lines. (plan edit)
  **Location:** `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md:262`
  **Confidence:** proven
  **Evidence:** Supplied `plan-generate-check.md`: `format` — TASK 2: READ is neither `symbol` in `file`: what nor `file`: what

- **The test matrix does not give each testable behavior its own traceable row.** Split discovery, JSON exclusion, missing-directory, depth and node_modules behaviors into individual rows; reconcile the promised five-host CLI coverage with the four named integration cases and the scratch check that only requires a new host. Name the exact retained test or task that verifies each behavior, including Claude CLI coverage if retaining that promise. (plan edit)
  **Location:** `docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md` § Derived Test Matrix and Task 2
  **Confidence:** likely
  **Evidence:** The detector row combines five distinct behaviors. The CLI row promises each host, Task 2 names only Cursor, Codex, OpenCode and Antigravity cases, and Task 3 requires only a new host hook. The group-total paragraph claims a Claude CLI baseline without assigning a concrete check that guarantees it.

## OPTIONAL

None.

## OUT OF SCOPE

None.
