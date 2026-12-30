Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan: `docs/plans/202612/1399-cloud-code-push-plan.md`, TASKS 1 to 8 (issue TASKS 1, 2, 6, 7 and 8, plus two fix rounds). Checked at `9dd5fa3f9` against the merge base `a2be75e0e`. This sweep started no tests. Test results are quoted from the run's logs and from the issue's comments.

- **TASK 1, guard test without the machine's speed:** `Delivered`. `guardrails-tiers.test.ts:1605` classifies through `classifyPastDeadline(() => false)` (`:1620`), which controls both clocks the guard's limit reads (`guardrails-cmd.js:211`, `:302`, `:319`). The expected verdict and both time assertions are unchanged. `build-plan-verify-holistic-1-2.md` records a pass with the CPU clock forced past 200 ms.
- **TASK 2, what stays of it:** `Delivered`. The 6.2.0 hash is in `core.ts:1040` and `dist/install/modules/core.js:865`, and it equals the hash of the template at the tag `v6.2.0`. The templates of 6.1.0, 6.1.1 and 6.2.0 are all in the list, and 6.3.0 and 6.4.0 carry the current text, so `6.1.0-6.2.x` in `docs/migrations.md:48` is right. The packed upgrade run is recorded in `build-plan-tasks-1-log.md` and was repeated after TASK 8 (`build-plan-verify-holistic-1-2.md`).
- **TASK 3, `PATH` without `direnv`:** `Delivered`. `husky-pre-push.integration.test.ts:1474` keeps each folder and replaces only one that holds `direnv`. Both tests (`:1610`, `:1723`) keep their assertions. Recorded: 156 of 156 pass with the stand-in `rm` first on `PATH`, and also with a stand-in `direnv` on `PATH` (`build-plan-verify-1-1.md`).
- **TASK 4, a finished process counts as stopped:** `Delivered`. `machine-lock.integration.test.ts:2541` reads the state with `ps` and counts `Z` as stopped. Two `process.kill(pid, 0)` checks became `isRunning` checks (`bkit-test-awake.test.mjs:2467`, `:2487`). Recorded: 118 of 118 pass on Claude on the web.
- **TASK 5, tests without `root`'s two powers:** `Delivered`. `scripts/ci/bkit-test-powers.mjs:40` exports `startCommand`. The five start keys and `bkit:test:awake` in `package.json` (`:58`, `:67`, `:82`, `:85`, `:86`, `:105`) match the approved text, and `bkit-test-file.mjs:100` and `bkit-gate-changed.mjs:334` use it for Vitest only. After the merge of `dev`, all three Vitest stages of the changed-files gate still pass through `run` (`:724`, `:735`, `:754`). No shipped file holds the change.
- **TASK 6, what stays of it:** `Delivered`. The `setpriv` lookup runs only on Linux as `root`, and a folder that refuses the lookup counts as not holding it (`bkit-test-powers.mjs:17-37`). Test: `bkit-test-powers.test.mjs:45`.
- **TASK 7:** built, then taken out by TASK 8. See `Exempt Deferrals`.
- **TASK 8, the wrapper back at `723f2aa7f`:** `Delivered`. Both copies hash to `4bc1c11e9f053fe7eda0f3f894b982a885d8491953a09a54e31cee8f7d2e57e8`, the same as `723f2aa7f`. Both test copies are identical and differ from `723f2aa7f` only by the new Ctrl-C test and the two `isRunning` lines. The 6.4.0 hash, fixture and upgrade test are gone, and `docs/migrations.md`, both copies of `templates.md`, `.bkit/version` and `core.integration.test.ts` equal the merge base. The owner's "Q35 A" is on the issue (`issuecomment-8207577156`).
- **Shell test found by the gate:** `Delivered`. `tests/shell/bkit-graphify-refresh.bats` fails the snapshot with a nested repository without a commit. Its name and three assertions are unchanged.
- **Success criterion 1, the guard test no longer depends on speed:** `Delivered` by TASK 1. The Ctrl-C part is declared as not fixed. See `Exempt Deferrals`.
- **Success criterion 2, the failures on Claude on the web are gone:** `Delivered`. The full push of `cec4a6775` ran `bkit:gate:static-unit-integration` as `root` without the `setpriv` prefix and ended with exit 0: 11,217 unit, 3,008 integration, 61 shell and 44 `node --test` passes, 0 failures (`issuecomment-8212778455`).
- **Docs match the code:** `docs/testing.md:691` says which test starts drop the two powers, and that `bats` and `node --test` do not. That is what `package.json`, `bkit-test-file.mjs` and `bkit-gate-changed.mjs` do.

Limits:

- `dev` was merged after the full push, so no full run is on record for `9dd5fa3f9`.
- No run on macOS is on record in the inputs. The caller runs the affected tests there at the same time as this sweep.

Observations outside the deliverables. None blocks:

- Four rows in `docs/failures.jsonl` are still `OPEN`, although this branch fixes their cause: `advance-glob-linear-test-hits-guard-deadline-on-slow-machine`, `permission-based-vitest-cases-fail-under-uid-0`, `husky-pre-push-no-direnv-tests-link-claude-rm-stand-in` and `machine-lock-pid-alive-reads-unreaped-zombie-as-running`.
- The comment at `bkit-test-awake.test.mjs:2374`, in both copies, says that the wrapper records the job. The restored wrapper keeps no such record without a hold limit. `build-plan-verify-holistic-1-2.md` proposed a rewording, and no row holds it.
- The plan (`:162`) still says that a push has to prove TASK 8 inside a whole push. The push of `cec4a6775` did, and only the issue comment says so.
- `.claude/commands/manage.md:114` still tells cloud workers to put `setpriv` in front of test and gate commands. That stays harmless, and Vitest starts no longer need it.
- **After this sweep:** the second and third points (the comment at `:2374` and the plan's `:162`) are fixed, and the manager closes the four rows of the first point.

## Blocking Deferrals

None

## Test Coverage Review

`node dist/cli.js branches scan-diff --disabled-tests --base=a2be75e0e40840eee90f3efb504a54aba7a63a9a` returned a complete result: exit 1, `found: true`, 2 hits, the same line in the two identical copies of one test file.

- **Hits:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:2265` and `scripts/ci/bkit-test-awake.test.mjs:2265`. Disposition: `Preserved`.
  - **What the line is:** `t.skip(…)` inside the new test `a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back` (`:2260`). It is reached only when `python3 -c "import pty"` fails. The scanner names the older test `--hold-s passes on the exit status and output of a command that finishes first`, which is at `:2093` and unchanged.
  - **Base revision:** the test does not exist there, so no earlier coverage was turned off.
  - **Coverage:** the test is enabled, and its assertion at `:2381` checks that the wrapper has ended. It is recorded failing on the changed wrapper (`build-tests-red-3-1.md`) and passing, not skipped, in the full run (`run-tests-1.md:851`, 2,530 ms). The one skip in that run is the macOS-only test `holds a real macOS assertion only while the command runs`. On this Mac, `python3 -c "import pty"` exits 0, so the condition is not met here either.
  - **Runner entry point:** `pnpm bkit:test:awake` (`package.json:105`), called by `bkit:gate:static-unit`.
  - **Judgement:** the rule blocks a marker that skips a test. This one skipped nothing in the recorded runs, so it was not counted as one. On a machine without `python3` the test would skip and print the reason.
- **Second search:** a text search of all nine changed test files found no other added skip marker. The only removed assertion lines are the two `process.kill(pid, 0)` checks, once per copy, and each has its `isRunning` replacement at `:2467` and `:2487`.

## Exempt Deferrals

Declared in the plan (29 and 30 December 2026):

- **Issue TASK GROUP 2** (issue TASKS 3, 4 and 5, the three success criteria marked "After TASK GROUP 2" and the issue's five edge cases): it needs group 1 on GitHub's `dev` first. Plan `Out of Scope`. The issue stays open for it.
- **The wrapper changes of TASKS 2, 6 and 7:** taken out by TASK 8 on the owner's "Q35 A" of 30 December 2026, after a `MEDIUM` finding of the Build Challenge. Plan `Narrative` and TASK 8.
- **The wrapper's rare Ctrl-C failure on Codex** (issue TASK 2, 2 of 80 repeats): not fixed, and named in success criterion 1. Open row `awake-cancel-shell-misses-worker-orphaned-before-first-ps` (`docs/failures.jsonl:465`).
- **bkit's guards on Codex and Antigravity** (#1397), **cloud workers** (#1293) and **a faster full suite:** the issue's own `Out of Scope`.
- **The pattern that blocks force pushes** (`git push * +*`): an open question for the owner. Plan `Out of Scope`.
- **`.github/workflows/bkit-ci.yml:735` starts Vitest directly:** the runner is `ubuntu-latest` and not `root`. Plan `Out of Scope`.
- **No full gate runs `bkit-test-limits.test.mjs` or `bkit-gate-changed.test.mjs`:** plan `Open Questions & Assumptions`. Open row `script-tests-limits-and-gate-changed-run-by-no-full-check` (`docs/failures.jsonl:520`).
- **The box `Breaking Changes confirmed` is not ticked:** a plan precondition, so advisory only. The owner's approvals are linked in the plan ("Q19 A, Q20 A" and "Q35 A").

Rows in `docs/deferrals.jsonl`, all declared on 30 December 2026 with `reason` `low-severity`. `bkit ledgers triage` put all eight in `Exempt` and wrote no row:

- `1399-cloud-code-push-ctrl-c-rare-leftovers`, `OPEN`: after a Ctrl-C, the wrapper leaves a background job running or waits for it, depending on how fast the foreground command ends.
- `1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e`, `OPEN`: where `root` may not drop powers, every Vitest start ends with exit 127. A command that starts with `-` is read as an option of `setpriv`.
- `1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-41-9b25fa6f`, `OPEN`: `root` can lose write access to a mounted checkout of another user.
- `1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-49-77206e02`, `OPEN`: called by absolute path through a linked folder, the start script runs nothing and exits 0.
- `1399-cloud-code-push-challenge-low-bkit-core-engine-audits-templates-machine-lock-integration-test-ts-2541-60ea30f8`, `OPEN`: `pidAlive` reads a refused `ps -p` as a stopped process.
- `1399-cloud-code-push-hung-ps-holds-a-finished-shell-chain`, `CLOSED`: the code it describes is gone.
- `1399-cloud-code-push-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-240-b46502ce`, `CLOSED`: the code it describes is gone.
- `1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-45-6f9cf500`, `CLOSED`: merged into the `…-42-42ff413e` row, which is open.

Found by the run outside its tasks, each with an open row in `docs/failures.jsonl`:

- `pre-push-revert-head-skips-suites-for-untested-commits-below` (`:535`)
- `machine-lock-tests-lock-free-while-its-run-still-ends-after-ctrl-c` (`:531`)
- `guardrails-test-name-filter-held-as-env-file-read` (`:521`)

## Lazy Deferrals

None

## Handover Notes

None
