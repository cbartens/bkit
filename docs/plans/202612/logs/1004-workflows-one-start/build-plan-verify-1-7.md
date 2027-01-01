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
- Attempt 5 (`cf9fdfed1`): CONCERNS, 1 gap.
- Attempt 6 (`451db1c99`): CONCERNS, 1 gap. Closed at `fdf77a62a`.

## Notes

Judged at `fdf77a62a`. Tasks 1 to 4 are satisfied. Task 5 is left off for one false sentence in the workflow guide. No code gap was found.

**The gap is older than the last fix.** `fdf77a62a` did not cause it, and attempts 1 to 6 did not report it. The sentence was already wrong about debug before this build, which then rewrote it to name `workflows start`.

**Every new sentence of `fdf77a62a` is true against the code:**

- "Step 1 pushes nothing to `dev`, commits there only the design / plan / build carry-over" (`workflows.md` lines 217, 228 and 230): `startFromPrompt` calls `commitDirtyCoreLedgers` for every workflow but ship and debug, and pushes nothing to `dev`. The setup's own carry commit lands in the feature worktree.
- "the run holds no lock: it failed before Step 1 took one, or `workflows start` released it" (lines 300 and 875, with their copies in `.bkit/instructions.md`; the comment in `failVerb`; the `fail --token` help): `releaseStartLock` releases the lock and prints `lockToken` as null before the run is open.
- A failure that holds no lock keeps `next:*` (lines 1527 and 1551): `failVerb` decides this by the missing token, and `transitionLabels` with `failed` alone removes no `next:*`.
- `workflow-book-paths.test.ts`: the two calls left are `bkit-build.md:373` and `bkit-ship.md:586`. The lower bound went from 5 to 2 and again equals the real count. It is not a planned test and no other assertion changed. It passes now (20 of 20).
- The rest of the commit is generated copies, `dist/`, one version fingerprint, one friction row and this run's own files.

**The sentence in the rules files** (`.agents/rules.md` and `.bkit/core/.agents/rules.md`, line 91, `Tracker failure label`): I agree with the fix log's account. "A locked run's failure otherwise clears `next:*`; a failure before the lock keeps the waiting `next:*`" leaves out a start that took the lock and released it, which also keeps `next:*`. The sentence is incomplete rather than false, and the engine decides the labels, so no run goes wrong. It is not part of this group: no task or `Documentation Updates` row names either file, and the group changed neither. No gap. Proposal for a separate change: "a failure that holds no lock keeps the waiting `next:*`", with the shared copy in `.bkit/instructions.md` line 1146.

**Test audit** (`build-tests-green-1-7.md`): `Enforced: true`, PASS, 0 gaps. Five tests are unproven, for the owner to answer at the end of the build:

- `workflows.test.ts`: `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`
- `workflows.test.ts`: `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`
- `workflows.test.ts`: `workflows start releases the lock before the run opens and keeps it with its token after`
- `workflows.test.ts`: `workflows start resumes the open run and prints the step to continue at`
- `workflows.integration.test.ts`: `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`

**Decision records:** neither accepts a gap. `build-decision-1-1.md` is the plan review, accepted by the manager with `assumed: true` (assumed, not the owner's acceptance). `build-decision-1-2.md` is the manager's `Try again`; its questions 2 and 3 have no answer.

**Checks run:**

- 47 named test files through `bkit-test-powers.mjs`, all exit 0. They cover every test file the group changed and every one the tasks name.
- Exit 0: `scripts/gate/bkit-check-dist.mjs --ref=HEAD`, `pnpm bkit:text:ceiling check`, `tools/instructions.ts`, `tools/cli-doc.ts`, `pnpm bkit:graph:check`, `node dist/cli.js help`, `node dist/cli.js workflows start --help`, `node dist/cli.js check` (12 advisories).
- The searches in the `DONE WHEN` of Tasks 3 and 4 find only what those tasks allow, plus the test that proves `--lock-held` is refused. Condition lines in Step 1: design 8, plan 8, build 10, debug 9, ship 10 (limit 10).
- `bkit-text-ceiling.json`: the workflows ceiling went down from 59108 to 55281, with no `reason` change. No gap.

**Not run or not repeated:** `pnpm build` and `node dist/cli.js upgrade` (they write files; the `dist/` check and a comparison of six guides with their copies stand in), the full suite and the group gate. The supplied diff has partial coverage, so git was used. The line-by-line review of the other changed tests is carried over from attempts 1 and 2.

## Identified Gaps Log

TASK 5: `.bkit/core/.bkit/workflows.md` line 898 (§ Rebase Conflict Tiering, and its copy `.bkit/workflows.md`) says that Step 1 of `/bkit-debug` rebases a resumed feature worktree onto its base through `bkit workflows start`. It does not: `worktrees.ts` lines 2631-2632 skip the rebase for debug ("preserving branch history for CI evidence; no rebase"), and lines 234 and 1448 of the same guide say so too. The claim about debug was already wrong at the group's base, but this build rewrote the sentence to name `workflows start` (`6ac72ccad`), and `DONE WHEN` asks that the guide match that command. Take `/bkit-debug` out of the list and "/ debug" out of "for build / debug", and add that debug starts no rebase and that only a rebase already in progress goes through the recovery below. Then re-render the copy. No test needed — Fixable: true
