Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of 4 (group 1 holds tasks 1-5, group 2 holds task 6, group 3 holds tasks 7-9, group 4 holds task 10).

## Integration Gaps

0. The edit-tool side and the shell side now apply one rule on real paths. A path is scratch only when it is the repo-root `tmp` folder or under it, or when it is in a system temp folder (`os.tmpdir()`, `/tmp`, `/private/tmp`) or under one. On the edit-tool side, `isScratchPath` in `.bkit/core/hooks/gateguard-engine.js` is called from `prepareAdvice` (tasks 1, 2 and 10). On the shell side, `scratchTarget(st.top, abs)` in `.bkit/core/hooks/guardrails-shell.js` is called from `addEvidenceTarget` (tasks 3 and 10), and it keeps its own copy of the temp-folder list because OpenCode's guardrails plugin is spliced without `gateguard-engine.js`. `editTier` and `isScratchPath` share `editRepoRelative` and `editRelOutside`, and `editTier`, `editTierAdvice` and `editTierGate` keep their tiers and text. So an outside-repository edit is still refused once: its retry carries the checklist outside the temp folders and runs silent inside them. Task 8's moved file (`path.join(into, path.basename(src))`) goes through the same `addEvidenceTarget`, and shell per-file checklists still go through `shellTargetBlocks` and then `prepareAdvice`, so the shell evidence and the checklist agree on every target. Task 10 removed the task 7 main-checkout special case (`editMainCheckout`, `mainCheckout`, the `main` evidence field): `.bkit/core/hooks/guardrails-cmd.js` has no net change against `d437ec4c5`, and no source or mirror names either function. The `.bkit/core/.bkit/providers.md` rows and bullet (tasks 4, 9 and 10) and the `.bkit/core/.bkit/prompts.md` `GateGuard` row (task 4, reworded by `build-plan-gaps-remediate-4-1-log.md`) state the same rule, and their rendered copies match. All five gateguard mirrors carry `isScratchPath`, all five guardrails mirrors carry `scratchTarget`, and every mirror imports `os` (`require` in the `.cjs` mirrors, `import * as os from "node:os"` in the two OpenCode plugins).

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (holistic, attempt 1): CONCERNS, 1 gap. Task 3's outside-repository shell case used a path under `os.tmpdir()`. `build-plan-gaps-remediate-holistic-1-1-log.md` was BLOCKED, and `build-decision-1-1.md` Q1 "Fix now" led to task 6, which closed the gap.
- `build-plan-verify-holistic-1-2.md` (holistic, attempt 2): PASS, tasks 1-6. Challenge round 1 then led to `build-decision-1-2.md` and group 3.
- `build-plan-verify-holistic-1-3.md` (holistic, attempt 3): PASS, tasks 1-9. Challenge round 2 then led to `build-decision-1-3.md` and group 4.
- Group 4: `build-plan-verify-4-1.md` CONCERNS, 1 gap (the `prompts.md` `GateGuard` row still stated the old rule). `build-plan-gaps-remediate-4-1-log.md` fixed it, and `build-plan-verify-4-2.md` passed task 10.

## Notes

- Mode `Holistic`. The verdict is judged against `tmp/bkit-diff-1173-skip-gateguard-checklists.md`, the full feature diff. Its non-plan files are the two hook sources, two test files, two doc sources and their rendered copies, ten hook mirrors, `.bkit/version` hashes, and rows in `.bkit/friction.jsonl`, `docs/deferrals.jsonl` and `docs/failures.jsonl`.
- Decision records, read with `bkit decisions answers`. All three have status `DECIDED` and `assumed: false`. `build-decision-1-1.md`: Q1 "Fix now", by `headless`, fixTask 6. `build-decision-1-2.md`: Q1 "Fix now", by `owner`, fixTask 7. `build-decision-1-3.md`: Q1 "Fix now", by `owner`, fixTask 10. These records directed tasks 6, 7 and 10. None accepts a gap.
- Task 7 is satisfied under task 10's direction. Its behaviour still holds through the general rule: from a linked worktree, a write into the main checkout keeps the shell verdict and the edit-tier refusal plus checklist. Its `DONE WHEN` text also names a main-checkout mechanism and says the main checkout's `tmp/` "stays scratch". Task 10, on the owner's answer in `build-decision-1-3.md`, deletes that mechanism and makes that `tmp/` not scratch. Likewise, task 3's `/opt` literal case (task 6) moved into task 10's new outside-temp test.
- Test run, verifier: `pnpm exec vitest run` on `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts` and `gateguard-dogfood.integration.test.ts` with `--reporter=verbose` exited 0. Result: 4 files, 584 tests passed, 0 failed (log `tmp/verify-holistic-a4/tests.log`). All 21 planned tests (14 `scratch ›` unit tests, 5 `scratch ›` integration tests, 2 `edit tiers ›` tests) pass under their exact planned names.
- `pnpm tsx .bkit/core/engine/cli.ts check` exited 0: "0 write(s) would occur", 0 blockers, 14 advisories (log `tmp/verify-holistic-a4/check.log`). This satisfies the `bkit check` part of tasks 5, 9 and 10.
- `git grep -n commondir -- .bkit/core/hooks/` is empty at HEAD and at `d437ec4c5`. The known-hit check `git grep -c commondir -- .bkit/core/` finds 2 hits in `guardrails-tiers.test.ts`, so the search works. `git grep` for `editMainCheckout` and `mainCheckout` across `.bkit/core` and the five mirror roots finds only unrelated names (`mainCheckoutRoot` in the engine, `LOST_WORK.mainCheckout` in tests).
- Cross-group behaviour, checked live with the rendered `.claude/hooks/bkit-gateguard.cjs` and `.claude/hooks/bkit-guardrails.cjs` on real `git` layouts under `tmp/verify-holistic-a4/probe`. The layouts are a `git worktree add` worktree, and a `git init` consumer under an outer repository's `tmp/`. The probe folder was removed afterwards.
  - From the worktree, the shell commands `echo x > ../../src/a.ts` and `echo x > ../../tmp/a.ts` (the main checkout's `tmp/`) print the shell-edit advisory. `echo x > tmp/a.ts` prints nothing. `mv tmp/draft.ts src/` prints the advisory naming `src/draft.ts`.
  - From the worktree, a `Write` to `<main>/tmp/notes.md` is refused once, and its retry carries the "New file" checklist. A `Write` to the worktree's own `tmp/x.md` prints nothing.
  - From the scratch consumer, `sed -i s/a/b/ ../../src/a.ts` prints the advisory. A `Write` to `<outer>/src/a.ts` is refused once, and its retry carries "First edit to".
  - A `Write` under `os.tmpdir()` is refused once, and its retry prints nothing. `echo x > /opt/bkit-scratch/notes.ts` prints the advisory naming that target.
- Task 5's fresh-consumer step: the mandate rules out builds and installs, so this verifier did not repeat `pnpm build` and `node dist/cli.js install --claude`. `build-plan-tasks-1-log.md` records that run, and the rendered-hook probes above cover the same output. No engine `.ts` file outside tests changed, and `dist/` holds no hook code (`git grep -l "function editTier" -- dist` is empty), so `dist/` has nothing to commit.
- Test-first audits: all seven `build-tests-green-*.md` show `Enforced: true`, `Verdict: PASS`, `Gaps: 0` and `Unproven: 0`. None has an `Unproven`, `Updated tests` or `Already landed` section.
- Taken over, from `build-tests-green-4-2.md`. Each test was judged against task 10's `DONE WHEN` and its matrix rows 84-86, and none is a gap:
  - `scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/`, taken over from task 7, now asserts false for the main checkout's `tmp/`. Its name still says "true". Task 10 directs a rename in one commit after the workflow's last step, and `docs/failures.jsonl` row `takeover-cannot-rename-earlier-planned-test` tracks it. Follow-up: rename the test.
  - `scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout`, taken over from task 6, now puts its outside target under `os.tmpdir()`, as task 10 directs. Test-strength observation, not a gap: `isQuietLiteral` already silences that absolute literal on macOS (`/var/folders/`) and Linux (`/tmp/`), so on the shell side this case does not depend on `scratchTarget`'s temp-folder branch. The plan accepts that the test "may pass before the code change". The edit-side temp rule is pinned by `scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder` (its `os.tmpdir()` assertion).
  - `scratch › isScratchPath is true for a path outside the repository`, taken over from task 1, now puts its absolute and relative outside paths under `os.tmpdir()`.
  - `build-tests-green-2-1.md`: task 6's takeover of task 3's test only swapped in the `/opt` literal, and removed no expectation.
- Mandatory checks: each of the 25 `Derived Test Matrix` rows maps to a `TEST FIRST` test of its task that the task's `DONE WHEN` covers, and every one of those tests exists and passes. Rows 1-4 are task 1, 5-9 task 2, 10-13 task 3, 14 task 6, 15-16 task 7, 17 task 8 and 18-25 task 10. Rows 22-24 are takeovers of rows 16, 14 and 2. The plan has no `Documentation Updates` section. The change adds no error path, and `editMainCheckout`'s file reads are gone, so `docs/observability.md` needs nothing.
- Out of scope, proposed for the ship step rather than gapped here: three OPEN `docs/deferrals.jsonl` rows from challenge round 1 now describe code that task 10 changed.
  - `...-guardrails-shell-js-48` (`prettier --write ..`): task 10's test now asserts the edit verdict.
  - `...-guardrails-cmd-js-294` (a sibling worktree): task 10 covers it with the `../y/src/a.ts` case.
  - `...-gateguard-engine-js-446` (a FIFO `commondir` in `editMainCheckout`): that function is deleted.
  - These rows could be closed as resolved.

## Identified Gaps Log

None
