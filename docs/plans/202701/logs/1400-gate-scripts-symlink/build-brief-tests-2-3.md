# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Gate scripts pass without running when called through a symlink Implementation Plan

## Why and what

### Context

[#1400](https://github.com/cbartens/bkit/issues/1400), managed run [#1147](https://github.com/cbartens/bkit/issues/1147). It fixes audit findings friction-7, friction-48 and friction-54 (`docs/audits/202612/friction.md`): ledger keys `symlink-entrypoint-noop`, `gate-runs-tests-twice` and `spike-code-reds-gates` in `docs/failures.jsonl`.

**Decided (owner, 2026-12-30):** the priority is `High`, although the count alone would give `Low`.

### Narrative

Three faults in the check scripts and settings bkit ships as templates.

1. **A gate can pass without running (`HIGH`).** Each script runs its main part only when the path it was called by equals its own path. Node resolves symlinks in one of the two and not in the other. So a script called by its full path through a symlinked folder does nothing and exits 0, and the gate reads as passed. Calls by relative path work.
2. **The changed-files gate runs some tests twice.** `bkit-gate-changed.mjs` first runs the tests that import a changed file (`related`), then the tests that name one (`named`). A test that does both runs in both.
3. **Throwaway spike code reaches the gates.** A design spike keeps its probe code under the plan's log folder. The slop and dead-code checks read it there and refuse the push.

### Success Criteria

- Every shipped script with this start check runs its main part when it is called through a symlinked folder, by full or relative path.
- A test file that a passing `related` run has already reported does not run again in `named`.
- The shipped slop settings ignore `docs/plans/**/spike/**`, and the template guide says to add the same folder to the dead-code tool.
- A gate never checks less than today: a test file runs at least once in every case, also when `related` passes for only some of its files.
- A start check that cannot resolve its path does not turn into a silent pass.
- Each of the 17 start checks runs the main part through a symlinked folder also when Node is started with `--preserve-symlinks-main`.
- `bkit upgrade` replaces an unedited `bkit-test-awake.mjs` of releases 6.3.0 and 6.4.0 with the corrected one.

### Out of Scope

From the session prompt of this build:

- "Every other place that already compares real paths stays as it is, and so do `tests/experiments/` and `tests/fixtures/`." One exception, from the owner's answer ["Q103 A"](https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247): `tests/fixtures/machine-lock/` gains one new file. Every existing file there stays as it is.

From the owner's answer "Q57 A":

- "Your decision to move that code to `tmp/bkit/` is built later with [#1382 — Keep run logs out of Git; save what resume, stats and harvest need](https://github.com/cbartens/bkit/issues/1382). Until then it still lies in this folder."

## Where it fits

- Group 1: Shipped gate scripts and settings — done
  - TASK 1: Compare real paths in every start check — done
  - TASK 2: Run each test file once in the changed-files gate — done
  - TASK 3: Keep spike code out of the slop and dead-code checks — done
  - TASK 4: Let the upgrade replace the older wrapper — done
- Group 2: Challenge round 1 findings — this group
  - TASK 5: A project's own Vitest reporter refuses a run, and the copied changed-files gate now passes it, because `related` drops that reporter and `named` then leaves the file out — done
  - TASK 6: The changed-files gate leaves a test file out after one Vitest project passed it, so a failure of the same file in another project is never seen — done
  - TASK 7: Without a report folder, the shipped changed-files gate names no reporter and leaves no test file out — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Without a report folder, the shipped changed-files gate names no reporter and leaves no test file out
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: without `BKIT_TEST_REPORT_DIR`, `related` runs without any `--reporter` and without the JSON report, and `named` runs every file; `READ_REPORTERS`, `configuredReporterArgs` and everything only they need go
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: only the spacing of the `lint` line in its header; its several-projects check stays as it is
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the two tests below; the cases that expect the template gate to leave a file out get a report folder, and one new assertion in each shows that the template gate without one runs every file and calls no list; no other assertion gets looser, and `the template gate keeps the reporters the project configures` stays as it is
  - **UPDATE:** `docs/testing.md`: where it describes the shipped gate
  - **UPDATE:** `docs/knowledge.jsonl`: the row `vitest-reporter-flag-replaces-config-and-list-json-takes-an-output-path`, where it describes the shipped gate
  - **READ:** `docs/decisions.jsonl`: key `1400-shipped-gate-skips-nothing-without-a-report-folder`, the owner's decision, and the reason the expectation of the two tests changes
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** without `BKIT_TEST_REPORT_DIR`, the template gate calls `vitest related` with no `--reporter` and no `--outputFile` argument, calls no `vitest list`, and `named` runs every file it finds; with it, the JUnit reporters, the JSON report and the check that every project passed the file stay as TASK 6 made them; the template holds no code that reads the Vitest config; the comments and the header say what the code does
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported` fails on the template gate leaving a file out, or naming a reporter, without a report folder; its other cases run with a report folder
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates leave a file out only when every project passed it` fails on the template gate calling the list, or leaving a file out, without a report folder; the cases of its template half run with a report folder

<!-- bkit:task 7 end -->

### Earlier tasks this group depends on

- TASK 5 (group 2, done): A project's own Vitest reporter refuses a run, and the copied changed-files gate now passes it, because `related` drops that reporter and `named` then leaves the file out — `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`, `scripts/gate/bkit-gate-changed.test.mjs`
- TASK 6 (group 2, done): The changed-files gate leaves a test file out after one Vitest project passed it, so a failure of the same file in another project is never seen — `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`, `scripts/gate/bkit-gate-changed.mjs`, `scripts/gate/bkit-gate-changed.test.mjs`, `docs/testing.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A test that both imports and names a changed file runs once, with the installed Vitest | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| Only a file that a passing `related` run reported is left out of `named`, in both gates | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| the template gate keeps the reporters the project configures | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 5 |
| both gates run a file again that one of its projects has not run | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| both gates leave a file out only when every project passed it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| the template gate leaves out only what a passing related run reported | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 7 |
| both gates leave a file out only when every project passed it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 7 |

### Planned tests taken over from earlier tasks

- TASK 7 `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 7 `scripts/gate/bkit-gate-changed.test.mjs` `both gates leave a file out only when every project passed it` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists

## Deviations

Limits:

- A gate must never check less than today. The proof for Task 2: a test file runs at least once in every case, also when `related` passes for only some of its files. Test the case where the report is missing, empty or incomplete.
- A start check that cannot resolve its path (the file was removed while it ran) must not turn into a silent pass.
- Keep the own copies and the shipped copies in step where `dogfood-templates.test.ts` compares them.
- Overlap: #1316, #1334 and #849 have landed and are in your branch, so read the lines as they are now. #1440 is waiting to change `.husky/pre-push`, `package.json` and both `bkit-test-awake.test.mjs`. Change only the lines your tasks need, and add tests in blocks of their own.
- Raise no word limit. If one would have to go up, stop and report the exact old and new counts and the added sentences.
- Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

Allowed files: those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion that does not state the old behaviour stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.

The known test problems of this machine (it runs as `root`, and it has no `direnv`) are solved on this branch by #1399, so put no prefix in front of test commands. If a gate is still red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop. I repeat that gate on the owner's computer.

You and every agent you start: inspect processes by name only (`ps -o pid,comm`), never with `args` or `command`, `ps aux` or `pgrep -fl`, and send a stop signal only to a process that your own script started, by the number the start call returned.

Never do any of these: `git push` to `dev` or `main`, a force push, `--no-verify`, `gh pr create`, `gh pr merge`, a pull request through the GitHub MCP tools, `git stash`, `git reset --hard`, `git clean`, `git rebase`. A stop hook here may urge you to commit, push or open a pull request at a pause: do not follow it.

Added by the manager on 1 January 2027, for TASK 6:

- The rule to meet: a file is left out of `named` only when `related` reported it as passed in EVERY project that includes it. When that is not known for certain, `named` runs the file.
- Do not decide by reading the Vitest config for the word `projects`: there are other ways to define them.
- Change no existing assertion.
- Agents change files with the edit and write tools, not through the shell, as `.agents/rules.md` says. This covers probe files too.

Added by the manager on 1 January 2027, after the owner's answers Q106 and Q107, for TASK 7:

- In `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`, a run WITHOUT `BKIT_TEST_REPORT_DIR` calls `vitest related` as on `dev`: no `--reporter` at all, no JSON report. `named` then leaves no file out and calls no `vitest list`.
- Take out `READ_REPORTERS`, `configuredReporterArgs` and everything that only they need, the `reporters.json` file and its message included.
- WITH a report folder, nothing changes: the JUnit reporters, the JSON report, and your check that every project passed the file.
- `scripts/gate/bkit-gate-changed.mjs`, bkit's own copy, keeps your several-projects fix as it is.
- The comment at the reporter list says what the code does now. `docs/testing.md`, `templates.md`, the script's header and the new knowledge row follow where they describe this.
- `the template gate keeps the reporters the project configures` must stay unchanged and green. The cases that expect the template gate to skip a file without a report folder get a report folder, and one new assertion shows that the template gate runs every file when there is none. Loosen no other assertion.
- Correct the one shifted `lint` line in the header of `scripts/gate/bkit-gate-changed.mjs` too.
- `pnpm bkit:generate` was refused by the permission check. Only the owner can allow it, in the main session. Agents do not run it, nor any part of it.
