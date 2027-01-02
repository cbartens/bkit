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
  - TASK 5: A project's own Vitest reporter refuses a run, and the copied changed-files gate now passes it, because `related` drops that reporter and `named` then leaves the file out — open
  - TASK 6: The changed-files gate leaves a test file out after one Vitest project passed it, so a failure of the same file in another project is never seen — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A project's own Vitest reporter refuses a run, and the copied changed-files gate now passes it, because `related` drops that reporter and `named` then leaves the file out
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:579` · **Round:** 1
  - **DONE WHEN:** without `BKIT_TEST_REPORT_DIR`, the template's `related` run also runs the reporters the project's Vitest config sets, so a reporter that fails the run fails the gate; the JSON report is still written, and a file it shows as passed still runs once; `related` names each configured reporter beside `json`, read through `resolveConfig` of `vitest/node` in a child process, so config code cannot change the gate's own environment; when a reporter cannot be named without losing it or its options (an object, a relative path with options, the project's own `json`), or the config cannot be read, `related` runs without any `--reporter` argument, `named` leaves nothing out, and one line says so; one comment line at the reporter list for `BKIT_TEST_REPORT_DIR` says that a repo whose own Vitest config names other reporters must name them there too, because `--reporter` replaces them
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the `related` reporters, and the comment line
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the test below, as a new `test()` block; the fake tools of `reportingGate` also answer the config read, with no existing assertion changed
  - **READ:** `reportingGate` in `scripts/gate/bkit-gate-changed.test.mjs`: its scratch repository holds no `vitest` package today
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate keeps the reporters the project configures` fails on the template gate exiting 0, with the installed Vitest in a scratch repository whose configured reporter sets exit code 1 for a file that ran no test

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The changed-files gate leaves a test file out after one Vitest project passed it, so a failure of the same file in another project is never seen
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:748` · **Round:** 1
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: leave a file out only when `related` reported it as passed in every project that includes it
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: the same; the `named` line of its header names the exception
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the two tests below, as new `test()` blocks; the fake tool of `reportingGate` also answers `list`, with no existing assertion changed
  - **UPDATE:** `docs/testing.md`: the `Changed files` bullet says that every project must have passed the file
  - **DEPENDS ON:** 5
  - **DONE WHEN:** in both gates, `named` leaves a file out only when the `related` report holds at least as many passed entries for it as `vitest list --filesOnly {files} --json` prints, the list prints at least one, and the report holds no entry for it that is not passed; `--json` is the last argument, because Vitest reads a path after it as an output file; the list is called only when a file could be left out; when the call fails or prints something unreadable, nothing is left out and one line says so; neither script reads the Vitest config for the word `projects`
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates run a file again that one of its projects has not run` fails on a gate exiting 0, with the installed Vitest and two projects `a` and `b` that both include `two.test.ts`, which names `impl.a.js`, is related to it only in `a`, passes in `a` and fails in `b`
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates leave a file out only when every project passed it` fails on a file left out with fewer passed entries than the list prints, with an entry that is not passed, or after a list that failed, was unreadable or was empty; it also holds that a file with a passed entry for every project is left out, and that no list is called without a file to leave out

<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A test that both imports and names a changed file runs once, with the installed Vitest | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| Only a file that a passing `related` run reported is left out of `named`, in both gates | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| the template gate keeps the reporters the project configures | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 5 |
| both gates run a file again that one of its projects has not run | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |
| both gates leave a file out only when every project passed it | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 6 |

### Planned tests that already exist

- TASK 5 `scripts/gate/bkit-gate-changed.test.mjs` `the template gate keeps the reporters the project configures` — exists at `scripts/gate/bkit-gate-changed.test.mjs:1341`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `scripts/gate/bkit-gate-changed.test.mjs` `both gates run a file again that one of its projects has not run` — exists at `scripts/gate/bkit-gate-changed.test.mjs:1377`; update that test in place: add expectations, never remove or loosen one
- TASK 6 `scripts/gate/bkit-gate-changed.test.mjs` `both gates leave a file out only when every project passed it` — exists at `scripts/gate/bkit-gate-changed.test.mjs:1409`; update that test in place: add expectations, never remove or loosen one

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
