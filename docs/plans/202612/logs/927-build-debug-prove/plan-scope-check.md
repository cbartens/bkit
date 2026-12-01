Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **(plan edit) Missing build scope and verification for `bkit tests run`'s CI-fixed check on `ALREADY_FIXED`:** `Architecture & Component Changes` (`plan-v1-draft.md:342`), Task 3 (`:441`) and Task 4 (`:464`) explicitly scope CI-selected `/bkit-debug` runs with `Reproduced: ALREADY_FIXED` to set `ciFixDone` / `CI_FIX_DONE` and route to Step 3 so Step 3 verifies the local gate rather than re-importing the stale CI failure. However, `bkit tests run` in `.bkit/core/engine/commands/workflow/tests.ts:2355-2361` independently computes `fixed` using only `["debug-failure-remediate", "debug-failure-soak"].includes(s.step)` rather than reading `status.ts`'s `ciFixDone`. Without updating `tests.ts:2355-2360` to also treat a completed `debug-failure-reproduce` step with `reproduced === "ALREADY_FIXED"` as `fixed`, Step 3 will skip the local gate and re-import the stale CI failure (`Verdict: FAIL`). Update `Architecture & Component Changes` and Task 3 (`UPDATE:` and `DONE WHEN:`) to include `tests.ts:2355-2360`, and add a `Derived Test Matrix` row and Task 3 `TEST FIRST` test verifying that `bkit tests run` runs the local gate instead of re-importing CI evidence after `debug-failure-reproduce` records `reproduced: "ALREADY_FIXED"` in the active CI generation.

## OPTIONAL

- **`Open Questions & Assumptions` plain-English-first rule (`plan-v1-draft.md:158,173`):** In Q5's `Recommended:` line (`:173`), the reason after `—` opens immediately with code identifiers and filenames (`"red-at-parent"`, `RedState`, `RED_PROVEN`, `tests.ts`, `status.jsonl`, `build-tests-red-*.md`, `build-tests-green-*.md`, `alreadyLanded`, `unproven`) rather than giving the plain-English rationale before naming files or identifiers; Q2's `Recommended:` line (`:158`) similarly names prompt filenames mid-reason. Reword Q5 (and optionally Q2) so the plain-English reason precedes any file or identifier names.
- **Unstated `bkit tests prove` error/edge cases (`plan-v1-draft.md:75-88,94-110,333-336`):** `Architecture & Component Changes` (`:333-336`) specifies that `bkit tests prove` parses `Tests:` and verifies pass on `HEAD` before calling `proveAtParent`, cleaning up and rewriting to `Reproduced: NO` on failure, but `Edge Cases` and `Derived Test Matrix` do not explicitly cover (a) `Reproduced: ALREADY_FIXED` with `Tests: none` or malformed `Tests:` entries, or (b) a claimed `ALREADY_FIXED` test that actually fails on `HEAD` (or fails `bkit:lint:file`). Adding an `Edge Cases` row and exercising these cases in Task 3's `tests prove` unit tests removes ambiguity during implementation.
- **Combined Build and Debug scenarios in `Concrete Example` (`plan-v1-draft.md:59-71`):** `Concrete Example` interleaves a `/bkit-build` flow (Steps 1–4) and a `/bkit-debug` flow (Step 5) under a single Setup/Steps block. Separating or clearly sub-labeling the Build and Debug walkthroughs makes the contract easier for the owner to review at Gate 1.

## OUT OF SCOPE

None.
