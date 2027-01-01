Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4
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

- Attempt 1 (at `6ac72ccad`): CONCERNS, 19 gaps.
- Attempt 2 (`bac4cfdcc`): CONCERNS, 7 gaps.
- Attempt 3 (`98a0c8fea`): CONCERNS, 1 gap.
- Attempt 4 (`16ba8b388`): CONCERNS, 2 gaps.
- Attempt 5 (`cf9fdfed1`): CONCERNS, 1 gap. Closed at `451db1c99`, as are the four proposals in its notes.

## Notes

Judged at `451db1c99`. Tasks 1 to 4 are satisfied. Task 5 is left off for one false sentence in a doc; no code gap was found.

**The group gate is expected to fail on a test that is not counted as a gap.** `.bkit/core/engine/audits/workflows/workflow-book-paths.test.ts`, test `bookkeeping commits are wired through bkit ledgers`, fails in both of two runs (1 failed, 19 passed): `expected 2 to be greater than or equal to 5`.

- It counts `"{BKIT}" ledgers commit|union|only-bookkeeping` calls in the workflow files. By text count there were 5 at the group's base `484b6f278` and at `028f3f9ff`, and 2 from `6ac72ccad` on. The test was not run at the base.
- The build caused it: the pre-worktree commits of design, plan and build moved into `workflows start`. The two calls left are `bkit-build.md:373` and `bkit-ship.md:586`. The code is right; the test's count and its comment (lines 69-71) are out of date.
- No `DONE WHEN` or `TEST FIRST` names the file, so the gate's own route handles it. Attempts 1 to 5 did not report it. It has no row in `docs/failures.jsonl`.

**Commit `451db1c99`** holds the approved edits, the texts and their generated copies, and nothing unexplained:

- `bkit-build.md:194`: only `status route` became `workflows start`. The plan's `Sensitive-file changes` list is unedited; since the base, the plan changed only in its five task checkboxes.
- `status.ts:575` and `status.test.ts:1986` say Step 1, which is where the runtime row is written.
- `render/hosts.ts`: the replacement rule is deleted, and its sentence is in no workflow, prompt, template or test.
- Texts at `workflows.md:1015`, `trackers.md:217` and `docs/testing.md:1034`: true against the code.
- Also in it: version fingerprints, two `dist/` files, one friction row, one `docs/failures.jsonl` update, the fix log and `status.jsonl`.

**Decision records:** neither accepts a gap. `build-decision-1-1.md` is a plan review accepted by the manager with `assumed: true` (assumed, not the owner's acceptance). `build-decision-1-2.md` is the manager's `Try again`; its questions 2 and 3 have no answer. The approvals for `451db1c99` were taken from the caller's task text; the issue comment was not opened.

**Test audit** (`build-tests-green-1-6.md`): `Enforced: true`, PASS, 0 gaps. Five tests are unproven, for the owner to answer at the end of the build:

- `workflows.test.ts`: `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`
- `workflows.test.ts`: `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`
- `workflows.test.ts`: `workflows start releases the lock before the run opens and keeps it with its token after`
- `workflows.test.ts`: `workflows start resumes the open run and prints the step to continue at`
- `workflows.integration.test.ts`: `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`

**Checks run:**

- 133 test files through the wrapper: 132 exit 0, and `workflow-book-paths.test.ts` fails.
- Exit 0: `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling check`, `tools/instructions.ts`, `tools/cli-doc.ts`, `pnpm bkit:graph:check`, `node dist/cli.js help`, `node dist/cli.js workflows start --help`, `node dist/cli.js check` (12 advisories).
- `bkit-text-ceiling.json`: the workflows ceiling went down from 59108 to 55281, with no `reason` change. No gap.

**Not run:** `pnpm build` and `node dist/cli.js upgrade` (they write files), `scripts/gate/bkit-gate-changed.test.mjs`, the full suite and the group gate. The line-by-line review of the other changed tests is carried over from attempts 1 and 2.

## Identified Gaps Log

TASK 5: `.bkit/core/.bkit/workflows.md` line 230 (and its copy `.bkit/workflows.md`) says "in every phase, Step 1 makes zero commits on `dev`". That is false since this build: the carry-over commit moved from Step 2 into Step 1's `workflows start`, which for design, plan and build commits dirty core ledgers of the main checkout, often on `dev` (lines 217, 228, 1620 and 1944 say so, and `workflows.test.ts` `workflows start commits dirty core ledgers before the worktree and pushes nothing` asserts that local `dev` moves). Say that Step 1 pushes nothing to `dev` and that its only commit there is the carry-over commit of design, plan and build, then re-render the copy. No test needed — Fixable: true
