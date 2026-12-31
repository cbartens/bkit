Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

5 of 5

## Integration Gaps

0. The groups work together:

- `ownEnvFile` (group 4) judges the start folder and a linked checkout with one rule. It uses the disk-identity listing of group 1 (`findTracked`), the clean Git environment of group 2 (`runGit`), and the repo found on disk of group 3 (`gitRoot`).
- `launchApp` is the only caller of `loadBkitEnv` outside the tests, and the signature is unchanged.
- bkit's worktree setup writes an absolute link to the main checkout's `.bkit/.env`. The launcher follows that link, and it also follows a relative one.
- Both gaps in the log below have one cause inside `launch.ts`. They are not a mismatch between groups.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, for group 1 only.
- `build-plan-verify-holistic-1-2.md`: `PASS`, for groups 1 and 2. Groups 3 to 5 came afterwards.
- `build-plan-verify-3-2.md`: `CONCERNS` with 3 gaps (Tasks 9, 12 and 13). Group 4 replaced the link rules behind them, and `build-plan-verify-4-1.md` and `build-plan-verify-5-1.md` were `PASS`. The gaps logged here are another case, in the code that asks Git for its listing.

## Notes

- **Tests run at HEAD `4ac90d512`:** `launch.integration.test.ts` and `launch.test.ts`, 123 of 123 passed. The full suite, the type check and the gates were not run here; `build-plan-verify-5-1.md` records the type check as passing, and no code changed since.
- **Planned tests:** all 50 distinct names in the `TEST FIRST` fields exist and passed. Every `Derived Test Matrix` row has its test in a task's `DONE WHEN` or `TEST FIRST`, or in an existing test that Task 1 names. Compared with `dev`, neither test file loses a line.
- **Scratch repos:** about 35 layouts ran on `dist/commands/launch.js`, including sparse, split and conflicted indexes, submodules, worktrees of a bare repo, link loops and repos inside repos. Both gaps come from one of them. Results outside the plan went to the orchestrator in chat.
- **Tasks 1, 4, 5 and 9 to 13 on links:** judged with Task 14's sentence that it replaces what they say about links. The matrix row "A `.bkit` link to a folder that holds `.git` ... still load" and the matching guard in Task 1 describe the old rule for that link. Task 16 changed it, as the owner decided.
- **Owner decisions:** row `1435-launchers-follow-one-link-to-bkit-env` settles the two shapes. Task 6 is accepted in `build-decision-1-2.md` (Q1, by owner), and `docs/security.md` carries its sentence word for word.
- **Sensitive files:** the owner's `Accept` in `build-decision-1-1.md` covers `launch.ts` and `dist/commands/launch.js`.
- **Accepted by the manager:** a checkout with a hand-set local Git setting for its work tree stays as it is. No gap.
- **Copies:** `dist/commands/launch.js` differs from `launch.ts` only in layout once types and comments are removed. `.bkit/providers.md` differs from its source only in the managed marker, and its hash matches `.bkit/version`. `pnpm bkit:text:ceiling check` passed. `pnpm bkit:lint:prose` passed with 0 errors and 3 warnings, none in a file this build changed. No `bkit-text-ceiling.json` changed.
- **Test-first audits:** the final green audits of groups 1 to 5 all say `Enforced: true`, 0 gaps and 0 unproven. The taken-over tests are Task 4's one test from Task 2, seven tests in Task 15, one in Task 16, and the tests of Tasks 17 and 18. Each change matches the task that took the test over.
- **`BLOCKED` lines:** the two in the group 4 log are closed by Tasks 17 and 18. The one in the group 1 log is about the render tests of `bkit:generate`, which no `DONE WHEN` names.
- **Not a gap:** a repo that tracks a folder named `.bkit/.env` makes the launcher stop with `EISDIR`. Nothing loads.
- **Not a gap, ledger:** the four deferral rows that this plan closes are still `OPEN` in `docs/deferrals.jsonl`. No task asks for closing them, so a later step or the caller has to.
- **Limit:** only Git 2.56.0 on this Mac was tried. The open row `...launch-ts-68-243a05f6` covers Git older than 2.31.

## Identified Gaps Log

- TASK 13: `.bkit/core/engine/commands/launch.ts` `runGit` — DONE WHEN "The listing always comes from the repo that `gitRoot` finds on disk" is not met in one rare folder layout, so a tracked file loads with no warning; reported to the orchestrator in chat — Fixable: true
- TASK 14: `.bkit/core/engine/commands/launch.ts` `runGit` — DONE WHEN "When Git cannot answer for a checkout, the file is ignored" is not met in the same layout, same cause as the TASK 13 gap; reported to the orchestrator in chat — Fixable: true
