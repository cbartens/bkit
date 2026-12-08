Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 groups verified.

## Integration Gaps

0. Cross-group contracts across Group 1 (Tasks 1–5) and Group 2 (Tasks 6–7) align cleanly: `commitOnePath` integrates Task 1's literal pathspec selection and directory/file-ancestor guards with Task 6's `root`-relative `ls-tree -z HEAD --` inspection (guarded by `hasHead`) and Task 7's `fs.lstatSync` error translation to `CommandError(EXIT_STAGE)` before any index or `HEAD` mutation; `checkOnlyBookkeeping` retains its default six-digit month check with `bookkeepingPush` as the sole production `allowAnyMonth: true` caller; `runGate` and `runRevalidate` reject invalid `--month` / `--fid` before external Git or CI calls; `resolveActiveRun` rejects malformed supplied identifiers before filesystem, Git, or scan IO; `decisions.test.ts` retains its discriminating refusal and valid control tests; and `dist/` plus rendered `.bkit/workflows.md` stay synchronized with their sources.

## Previously Attempted

- `build-plan-verify-1-1.md`: Group 1 verified `PASS` (Tasks 1–5 satisfied, 0 gaps).
- `build-plan-verify-holistic-1-1.md`: Holistic attempt 1 verified `PASS` (Tasks 1–5 satisfied, 0 gaps).
- `build-decision-1-1.md`: `DECIDED` (`bkit decisions answers` Q1 `Holistic verify` = `Try again — the owner resumed the run, so the gate runs again first (2026-11-25)`, `by: rerun`, `assumed: false`).
- `build-plan-verify-holistic-1-2.md`: Holistic attempt 2 verified `PASS` across Group 1 (Tasks 1–5, 1 of 1 groups prior to challenge round 1, 0 gaps).
- `build-plan-verify-2-1.md`: Group 2 verified `PASS` (Tasks 6–7 satisfied, 0 gaps).

## Notes

Verified the full feature diff (`tmp/bkit-diff-1057-ledger-commit-leftovers.md` and Group 2 delta `369d526ae..HEAD`), current sources, plan, Group 2 task log (`build-plan-tasks-2-log.md`), prior verification reports (`build-plan-verify-holistic-1-2.md`, `build-plan-verify-2-1.md`), test-first audits (`build-tests-green-1-1.md`, `build-tests-green-2-1.md`), decision record (`build-decision-1-1.md`), and ledgers. Plan caps (`bkit.workflows.tasks`) are respected across both groups: Group 1 has 5 tasks and 7 `TEST FIRST` tests (max 3 tests across 2 files per task); Group 2 has 2 tasks and 2 `TEST FIRST` tests (1 test in 1 file per task). All 10 `Derived Test Matrix` rows map to their task's `DONE WHEN` and exist on disk.

<!-- prettier-ignore -->
| Group | Tasks | Verification summary |
| --- | --- | --- |
| 1 | 1–5 | All Group 1 deliverables verified in `build-plan-verify-holistic-1-2.md` remain intact after Group 2 (`git diff 369d526ae..HEAD` touched only `ledgers.ts`, `dist/commands/workflow/ledgers.js`, `ledger-boundaries.test.ts`, `docs/deferrals.jsonl`, the plan, and run logs). `git grep` confirms `bookkeepingPush` (`.bkit/core/engine/commands/ci/ci.ts:894-899`) remains the sole production `allowAnyMonth: true` caller of `checkOnlyBookkeeping`. `resolveActiveRun` (`.bkit/core/engine/commands/lib.ts:556-561`), `runGate` / `runRevalidate` (`runs.ts`), `decisions.test.ts`, and `.bkit/core/.bkit/workflows.md:152-153` are unchanged since holistic attempt 2. |
| 2 | 6 | `commitOnePath` (`.bkit/core/engine/commands/workflow/ledgers.ts:1221-1264`) checks `hasHead` via `rev-parse -q --verify HEAD` and inspects both `inside` and every `parent` relative to `root` using `gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", ...])`, refusing non-tree `HEAD` ancestors (`headParent.status !== 0 \|\| (headParent.stdout !== "" && !headParent.stdout.startsWith("040000 tree "))`) before staging while permitting valid nested files under a subdirectory `root` even when a same-named top-level blob exists. `ledger-boundaries.test.ts` covers direct/deeper staged-deleted tracked file ancestors under `sub`, valid nested files with a top-level `shared` blob, and a literal `:(top)` directory ancestor (`subdirectory root checks HEAD ancestors relative to root`). |
| 2 | 7 | `commitOnePath` (`.bkit/core/engine/commands/workflow/ledgers.ts:1225-1239`) wraps `fs.lstatSync(abs, { throwIfNoEntry: false })` in `try/catch` and throws `CommandError(EXIT_STAGE, ...)` naming `--path` on any non-`ENOENT` error (`ENOTDIR`, `ELOOP`, `ENAMETOOLONG`, `EACCES`, or missing code) before mutating `HEAD` or the index. `ledger-boundaries.test.ts` verifies `runCommand` exits `4` (`EXIT_STAGE`) with empty stdout, `[bkit-ledgers]` and `--path` on stderr, and unchanged `HEAD` and `.git/index` for both `tracked.md/child.md` and `loop-a/child.md` (`non-directory and symlink-loop path ancestors fail with EXIT_STAGE`). |

- **Non-lock verification checks (current HEAD):** `pnpm bkit:check:dist` exited `0` (rebuilt `dist/commands/workflow/ledgers.js` and all other `dist/` outputs match sources); `pnpm bkit:text:ceiling check` exited `0` (`prompts 80087, workflows 57135`); `BKIT_ENGINE_JOURNAL=off node dist/cli.js check` exited `0` (`0 write(s) would occur`, confirming rendered `.bkit/workflows.md` matches `.bkit/core/.bkit/workflows.md`).
- **Test-first audits:** `build-tests-green-1-1.md` (Group 1: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, 7/7 red → passed) and `build-tests-green-2-1.md` (Group 2: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, 2/2 red → passed); no existing tests were modified or loosened.
- **Ledgers and decisions:** Independent `BKIT_ENGINE_JOURNAL=off node dist/cli.js ledgers query` confirms all 5 Group 1 deferrals (`ledgers-ts-1180`, `ledgers-ts-2393`, `lib-ts-575`, `decisions-test-ts-1698`, `ledgers-ts-1309`) fold to `CLOSED`, the 2 Group 2 `LOW` challenge-round-1 findings (`1057-ledger-commit-leftovers-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1250`, `1057-ledger-commit-leftovers-challenge-low-bkit-core-engine-commands-lib-ts-564`) are recorded `OPEN` with `reason: "low-severity"` (`coverage.clean: true`, 496 lines, 0 malformed), and `1057-ledger-commit-accepts-the-lock-recreate-race` in `docs/decisions.jsonl` records explicit owner acceptance (not assumed).
- **Test-run boundary:** Per `.bkit/core/.bkit/workflows.md` Step 10, no test suite was run during holistic verification; the caller's holistic gate executes the post-Group-2 test suite.

## Identified Gaps Log

None.
