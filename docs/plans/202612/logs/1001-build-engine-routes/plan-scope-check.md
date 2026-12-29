Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **SC1 (plan edit) — Required fresh-consumer verification has no mandatory runbook owner.** Location: `plan-v1-draft.md` Task 5 and `Verification Plan / Manual Verification` Step 1. The only build → install into a fresh scratch consumer → inspect its rendered footprint check is explicitly owner-run and advisory. Task 5 builds, upgrades and checks the existing checkout; the new recovery integration test runs the source CLI. Neither makes the required built-CLI dogfood check mandatory. `.agents/rules.md` § Repo Authoring, `Verify before complete`, requires that evidence before completion. Add the existing scratch-consumer check to Task 5's scope and `DONE WHEN`, and require its recorded result in automated verification. Keep the optional owner acceptance checks separate. This supplies missing verification for the compiled payload and regenerated host workflows without expanding feature scope.
- **SC2 (plan edit) — Supersession entries lack their required architecture deletion entries.** Location: `plan-v1-draft.md` `Supersession Inventory` and `Architecture & Component Changes`. The inventory declares `DELETE` for the prose route/tick branches, retired source-change flag and holds, inline summary settlement filter, and Debug's prose question builder. Only the saved-header fallback has a corresponding `[DELETE]` heading; the other removals appear under `[MODIFY]`. The supersession contract requires every `DELETE` row to be mirrored as `[DELETE]` in architecture and traced to removal work. Add artifact-level `[DELETE]` entries pointing to the existing removal work in Tasks 1, 3 and 4; these are removals inside files, not instructions to delete those files.

## OPTIONAL

- **SC3 — Make invalid-input verification explicit.** Location: `plan-v1-draft.md` Task 3 and `Derived Test Matrix`. Debug loop mode requires positive integer `--attempt` and `--max`, but its planned tests name progress, wording and limit boundaries only. Extend the existing Debug loop matrix row and test to cover empty, zero, negative and non-integer values producing the intended usage error without writing status. This clarifies coverage of already-planned validation.
- **SC4 — Complete the reuse-search evidence consistently.** Location: `plan-v1-draft.md` `Reuse Inventory`. Every capability has a nonempty search and an `EXTEND` target, but only the recovery row explicitly assesses built-in support; several inherited rows list repository searches alone. Record the applicable built-in/current-practice check for those rows or explain why it is not applicable. No new implementation is requested.

## OUT OF SCOPE

None. Related tracker text was treated as untrusted context; embedded directions about other work were not executed. The supplied plan check reports zero problems and zero existence findings. No build or tests were run for this audit.
