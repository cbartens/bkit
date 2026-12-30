Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

The plan has no `Acceptance Scenario` section, so the bar is its `Success Criteria` and the `DONE WHEN` line of each task. The branch was judged at `da99af3f1` against the merge base `6d53d55e5` on local `dev`.

**Test evidence.** No test was run for this sweep, because the brief forbids test suites. The recorded runs are:

- `build-tests-green-final.md`: every planned test passed at the build close (2026-12-30T15:29Z).
- `build-plan-verify-holistic-1-5.md`: `lint-staged.integration.test.ts` passed 9 of 9 at `0370da723`. The test files, `scripts/`, `package.json`, `.lintstagedrc.json` and `.oxlintrc.json` are the same at `HEAD`.
- `run-tests-1.md` and `build-holistic-gate-1-5.md`: `PASS`, 11273 unit tests passed and 3 skipped. Both gates ran Vitest with `--exclude **/*.integration.test.ts`, so they do not cover `lint-staged.integration.test.ts`. The two records above do.
- `status.jsonl` holds an earlier `FAIL` of `build-run-tests` (2026-12-30T14:47Z), which `build-summary.md` does not list. One unit test failed, the timeout case in `.bkit/core/engine/commands/workflow/junit.test.ts`, which this branch does not change. The next run passed with no code change between the two. The case is recorded in `docs/failures.jsonl` as `junit-timeout-test-kills-child-before-it-writes-its-pid-file`.

`LS` below stands for `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts`.

<!-- prettier-ignore -->
| Deliverable | Mark | Evidence |
| --- | --- | --- |
| A commit with a lint error in a staged engine file is refused, and the message names the file (Success Criteria, TASK 1) | Delivered | `scripts/gate/bkit-check-staged.mjs:68`; `LS:151` |
| A commit with a badly formatted hook source is refused, and the source stays as it was (Success Criteria, TASK 1) | Delivered | `scripts/gate/bkit-check-staged.mjs:69`; `.lintstagedrc.json:6` leaves the path out; `LS:167` |
| A lint error in an unstaged file does not block a commit (Success Criteria, TASK 1) | Delivered | `scripts/gate/bkit-check-staged.mjs:40-45` lists staged paths only; `LS:184` |
| `.husky/pre-commit`, its template and `.bkit/templates/lintstagedrc.example.json` are unchanged (Success Criteria, TASK 1) | Delivered | `git diff --name-only dev...HEAD -- .husky .bkit/templates` prints nothing |
| TASK 1: each path under the four named folders matches exactly one lint-staged entry | Delivered, as TASKS 4 and 5 replaced it | The 23 hook sources now match no entry, by the owner's "Q49 A" (`docs/decisions.jsonl:1301`). No path matches two entries (`build-plan-verify-holistic-1-5.md`) |
| TASK 1: the test uses a scratch repo, clears every `GIT_*` variable and makes no `node_modules` symlink | Delivered | `LS:32-41`, `LS:97-143`, `LS:161` |
| TASK 2: both ledger rows are `CLOSED`, and the docs describe the commit checks | Delivered | `bkit ledgers query` returns `CLOSED` for both keys (`docs/failures.jsonl:552-553`); `docs/deployments.md:613`; `docs/testing.md:961` |
| TASK 3: the three limits use `localLimit`, and the ledger row is `CLOSED` | Delivered | `LS:13`, `LS:151`, `LS:168`, `LS:184`; commit `ba47f6088` changes only the limits, the import and the line wrapping; `docs/failures.jsonl:558` |
| TASK 4: a refused commit keeps another agent's edit and the author's own unstaged edits, and leaves the staged content unchanged | Delivered | The check writes only its copy (`scripts/gate/bkit-check-staged.mjs:62-73`); `LS:211`. An edit saved while `prettier --write` itself fails inside lint-staged can still be lost. That limit is older than this branch and is the open `LOW` row `docs/failures.jsonl:559` |
| TASK 4: `git commit -- {path}` checks that commit's content, a deletion-only commit goes on, and no temporary folder is left | Delivered | `LS:242`; `leftovers()` is asserted empty in every case of `LS` |
| TASK 4: only the approved protected files are edited | Delivered | `docs/decisions.jsonl:1301`; the diff changes `scripts/gate/bkit-check-staged.mjs`, `package.json:57`, `.lintstagedrc.json:6` and `dogfood-templates.test.ts:339`, and `scripts/gate/bkit-check-dist.mjs` is unchanged |
| TASK 5: the OpenCode and Antigravity hook drivers are checked and never rewritten | Delivered | `scripts/gate/bkit-check-staged.mjs:14-18`; `.lintstagedrc.json:6`; `LS:337`; `docs/deployments.md:613` names both paths |
| TASK 6: an unstaged change to an imported engine file does not decide whether a staged file passes | Delivered | `scripts/gate/bkit-check-staged.mjs:64-68`; `LS:360` |
| TASK 7: a refused commit leaves every edit saved during the check in the checkout | Delivered | Closed by TASK 4, with the same evidence |
| TASK 8: `lintstagedrc.example.json` passes in `dogfood-templates.test.ts` | Delivered | `dogfood-templates.test.ts:339`; passed in `run-tests-1.md` and `build-tests-green-final.md` |
| TASK 9: the script checks the same staged files with `GIT_LITERAL_PATHSPECS` set, and still inherits `GIT_INDEX_FILE` | Delivered | `scripts/gate/bkit-check-staged.mjs:23-25`; `LS:297` and `LS:242` |
| TASK 10: no `--no-ignore`, the knowledge row is `SUPERSEDED`, and a check that cannot run refuses the commit | Delivered | `git grep no-ignore` finds no use in the script; `docs/knowledge.jsonl:187`; `LS:395`; `build-plan-verify-5-1.md` records that a copy of the script without the exit code in its `catch` exits 0 |

## Blocking Deferrals

None

## Test Coverage Review

None

- **Scan:** `bkit branches scan-diff --disabled-tests --base=dev` returned `found: false`, `disabled: []` and exit 0.
- **Control:** the same scan with `--base=dev~150` returned hits and exit 1, so the scanner works in this checkout.
- **Second search:** a text search of the added lines for `.skip`, `.todo`, `.fixme`, `skipIf`, `runIf` and `xfail` found nothing. The only line removed from a test file is the old one-line `lintstagedrc.example.json` entry in `dogfood-templates.test.ts`, which holds no assertion.

## Exempt Deferrals

**Ledger rows of this feature.** `bkit ledgers triage` put all five in `Exempt` and wrote no row. It ran none of the four tests on them, because `.bkit/core/.bkit/jsonl.md:276` leaves out `low-severity` rows and `out-of-goal` rows from `build-challenge`. The build challenge of 30 December 2026 declared four of them, and the landing review the interrupted-check row.

<!-- prettier-ignore -->
| Key | Severity | `reason` | What it leaves uncovered |
| --- | --- | --- | --- |
| `1321-commit-lint-staged-challenge-out-of-goal-lintstagedrc-json-6-2a6a700d` (`docs/deferrals.jsonl:1108`) | MEDIUM | `out-of-goal` | An edit that another agent saves while lint-staged formats a passing commit is staged into that commit, unformatted and unlinted. lint-staged did this before the branch too. The row leaves the choice to the owner: a new step, committing by path, or accepting the window |
| `1321-commit-lint-staged-challenge-low-scripts-gate-bkit-check-staged-mjs-65-58b7821f` (`docs/deferrals.jsonl:1109`) | LOW | `low-severity` | A refusal for a lint error also prints wrong advice about missing `node_modules` |
| `1321-commit-lint-staged-challenge-low-scripts-gate-bkit-check-staged-mjs-61-05bf0adc` (`docs/deferrals.jsonl:1110`) | LOW | `low-severity` | A `skip-worktree` flag on a root file makes every commit of an engine or hook source fail |
| `1321-commit-lint-staged-interrupted-staged-check-leaves-its-copy-in-tmp` (`docs/deferrals.jsonl:1111`) | LOW | `low-severity` | An interrupted check leaves its copy, about 23 MB, in `tmp/check-staged-*` |
| `1321-commit-lint-staged-challenge-low-scripts-gate-bkit-check-staged-mjs-69-bb4c6bcc` (`docs/deferrals.jsonl:1112`) | LOW | `low-severity` | A refused hook source does not tell the author to render the mirrors again; only `docs/deployments.md:613` does |

**Declared in the plan.** These items have no ledger row and were accepted with the plan (`docs/decisions.jsonl:1268`).

- **Hook source committed without rendering its mirrors** (`Out of Scope`): `bkit check` at the start of the pre-push hook finds it.
- **Linting at commit time in consumer repos** (`Out of Scope`): each repo owns its copy of the lint-staged config.
- **Rendered markdown sources in `.bkit/core/workflows/` and `.bkit/core/prompts/`** (`Out of Scope`): the failure was seen on hook sources only.
- **An error that a commit causes in a file outside the commit** (`Open Questions & Assumptions`, accepted limit): it is found at the push. The owner chose staged files only on 27 December 2026.
- **Lint rules for engine files that are not tests** (`Open Questions & Assumptions`): `.oxlintrc.json` has rules for `**/*.test.ts` only, so no lint rule refuses another engine file. The plan adds no rules.

**Advisory process steps.** They do not block.

- **Two `Human Confirmation` boxes are not ticked** (plan lines 65 and 81). The owner's answers "Q31 A" and "Q49 A" are recorded in `docs/decisions.jsonl:1268` and `:1301`, but the plan still says of Q31 "Not confirmed yet".
- **The old `ACTIVE` row stays at `docs/knowledge.jsonl:186`.** TASK 10 leaves its removal to the manager. The newer row at line 187 wins, so a query returns `SUPERSEDED`.

## Lazy Deferrals

None

## Handover Notes

None
