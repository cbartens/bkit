Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **TASK 1:** satisfied. `devRef` picks the ref and `loggedOnDev` uses it. `designDoc` reads the disk, then `git ls-tree` on the ref, with one pick rule (`pickDesign`, `highestName`). `resolvePlanInputs` falls back to `git cat-file -t` and exits `7` only when both miss. The `design` summary, the exit `7` help and both `cli.md` copies name the ref.
- **TASK 2:** satisfied. `startFromPrompt` advises the planned line when `inputs.parent` is null, and Step 1 of `bkit-plan.md` already emits it.
- **Checks run here:** `fids.test.ts`, `plan-versions.test.ts` and `cli-doc.test.ts` passed (227 tests); `workflows.test.ts` passed (500 tests). `cli.ts check` exited 0 with no drift line. `bkit:text:ceiling check` passed.
- **Checked by reading only:** `dist/` was compared with the sources in the diff. It was not rebuilt, because this step does not build.
- **Unchanged as planned:** `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, the `bkit-plan` files, the snapshots and `bkit-text-ceiling.json` have no change after `c8c819a52`.
- **Deviations:** the checkout with no `docs/plans` folder is covered inside the first planned test. `namedFid` and the branch words in `workflows.ts` are untouched.
- **`.husky/pre-push`:** it changed after `c8c819a52`, in `6421f58fb`, authored by Christian Bartens before the build steps. No build step of this group touched it, so it is no gap.
- **Generated files:** `DETAILS.md`, `docs/capabilities.md` and `.bkit/version` changed only in generated counts, edges and a hash.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven.
- **Behaviour to know:** an unpromoted draft on disk wins over a promoted design on `origin/dev`, because the plan reads the ref only when the disk holds no design.

## Identified Gaps Log

None
