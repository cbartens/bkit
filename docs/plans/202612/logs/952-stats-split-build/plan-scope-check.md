Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **SC1 (plan edit) — Supersession Inventory omits the definitions Task 5 replaces.** `plan-v1-draft.md:423` says `None` because no file is deleted, but Task 5 replaces the existing `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, and `overlapMs` definitions with the shared module. The required inventory covers replaced artifacts, not only whole files. Add rows identifying the old definitions and their replacements, mark the duplicated definitions `DELETE`, and mirror those symbol removals in Architecture & Component Changes and Task 5. Keep the containing files and the already-planned imports/re-exports. This documents the approved consolidation and requires no new capability, migration, or task group.

## OPTIONAL

- **SC2 — Refresh the responsibility-map reference.** `plan-v1-draft.md:267` cites `docs/components.md` as the consulted current source, while `.agents/docs.md` registers `docs/areas.md`. Update that consultation reference to the current document and section; preserve the feature scope.

## OUT OF SCOPE

None.
