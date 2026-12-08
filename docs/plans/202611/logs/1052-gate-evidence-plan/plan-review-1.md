Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Close the task group before the implementation gate (plan edit).** `plan-v1-draft.md` opens group 1 at line 345 but has no `<!-- bkit:group 1 end -->` after Task 4. The runbook's four tasks therefore lack the required enclosing group boundary. Insert the closing marker after the Task 4 end marker and before Gate 2. This is the known structural finding, independently confirmed in the draft; it needs correction before the reviewed plan can pass its structural check.

- **Make Task 4's red-first requirements executable against the held implementation (plan edit).** Task 4 requires `preserves diagnostic lock-wait and could-not-run outcomes` to fail because a lock outcome becomes a test result. The held implementation already maps non-gate lock outcomes to a null per-file verdict in `tests-base.ts`, and its integration suite already contains `diagnostic comparison preserves a verified lock wait without a test verdict`. Tasks 2 and 3 also explicitly preserve those mappings before Task 4 starts. The plan names no remaining behavior change that would make that preservation assertion fail at Task 4's starting state, yet Gate 2 requires every named test to have a recorded red. Move any new capture-specific lock/resume assertions into the task that introduces that behavior, with a concrete pre-change failure, and list the existing lock test as regression verification. Keep documentation work in the task that owns its behavior or use a correctly authorized test exception for a separate documentation-only task; do not manufacture a red or record an owner exception that was not given.

## OPTIONAL

- The dependency order is acyclic: Task 1 produces the capture and schema, Task 2 consumes it for identity matching, Task 3 extends provenance verification, and Task 4 verifies lifecycle integration and documents the contract. All five approved handoff outcomes map to tasks and to the derived test matrix. No source-design contradiction or required acceptance case parked outside scope was found.
- Make the implementation handoff precondition explicit at the start of Task 1: the original build worker must reconcile the held diagnostic at `23e46b6944b3d46e4e563baeba87108b67c50ca9` with the manager-landed plan before applying the supplemental tasks. The assumptions explain this correctly, but the pre-flight statement that no prerequisite plan is required can be mistaken for permission to implement solely on the pinned plan branch, which lacks the diagnostic.
- Clarify the expected result for a fresh formal gate that reuses an already-existing generated log/report path. The architecture permits exemptions only for outputs absent from the tested snapshot and rejects pre-existing source paths. State whether a prior producer receipt can prove an existing output's ownership, or whether that later diagnostic deliberately remains unknown. This is an edge clarification for the reused-log test, not a reason to exempt arbitrary pre-existing files.
- Keep the concrete capture contract in one place and shorten repeated copies in Data Schema Changes, Architecture and task descriptions. Preserve the testable conditions and exact task markers. This can reduce the reviewed plan's reading cost without changing scope.

## OUT OF SCOPE

None. This review proposes no implementation beyond the approved producer evidence, diagnostic consumer, compatibility, tests and documentation.

## SUGGESTED SCOPE EXPANSION

- `951-build-repeat-whole-challenge-low-bkit-core-engine-commands-ci-push-gate-ts-108`, from `related-deferrals.md`: another run's failed marker can be removed during lock-wait restoration. It overlaps evidence ownership and failure preservation; keep it separate because this plan does not change push-gate restoration.
- `1050-host-made-worktrees-challenge-low-bkit-core-engine-commands-lib-ts-1238`, from `related-deferrals.md`: a stale worktree status copy can be selected instead of the live run. It overlaps status selection; retain it as separate work and make the supplemental diagnostic's explicit status-file/run binding clear.
- `debug-ci-evidence-local-round-artifact-missing-in-pre-push`, from `related-failures.md`: an intermittently absent local evidence artifact overlaps capture-failure handling. Keep the existing failure open; the plan's unknown-evidence behavior must not be described as fixing that unreproduced cause.
- [#860 — Move deterministic bookkeeping and safe recovery into the engine](https://github.com/cbartens/bkit/issues/860), from `plan-related-issues.md`: the closed work supplies the existing ownership and unknown-attribution principles. Reuse those contracts; add no parallel metadata system.

Review coverage: the approved handoff, draft, input, provided related-context artifacts, applicable architecture/technology/security/testing/data-schema/observability documents, relevant active knowledge rows, the planning decision and held lock-classification implementation were inspected. The related deferral/failure artifacts are explicitly truncated; dropped source rows were not read and are not treated as absent. No tests, builds, implementation edits or permission-retried actions were performed.
