# Brief: group 1 — Shipped gate scripts and settings (tests)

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

- Group 1: Shipped gate scripts and settings — this group
  - TASK 1: Compare real paths in every start check — open
  - TASK 2: Run each test file once in the changed-files gate — open
  - TASK 3: Keep spike code out of the slop and dead-code checks — open
  - TASK 4: Let the upgrade replace the older wrapper — open

### Skills to read

- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Compare real paths in every start check
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs`: start check, exactly as listed under `Sensitive-file changes`
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-capstone.mjs`: the same, with its import swap
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs`: the same
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the same
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: the same, with its imports
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-unit-budget.mjs`: the same, with its imports
  - **UPDATE:** `.bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same, with its import, keeping `?? ""`
  - **UPDATE:** `.bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs`: the same
  - **UPDATE:** `scripts/ci/bkit-check-capstone.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-check-dependency-audit.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/ci/bkit-test-file.mjs`: start check
  - **UPDATE:** `scripts/ci/bkit-test-powers.mjs`: start check
  - **UPDATE:** `scripts/ci/lanes/bkit-resolve-push-base.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/cleanup/bkit-tmp-prune.mjs`: the same bytes as its template
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: start check
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: start check
  - **UPDATE:** `.bkit/core/engine/audits/templates/ci-scripts.test.ts`: the three tests below, in a block of their own
  - **READ:** `scripts/gate/bkit-text-ceiling.mjs`: its start check already resolves both paths
  - **READ:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: which own copies must match their template byte for byte
  - **DONE WHEN:** `git grep -nE 'path\.resolve\(process\.argv\[1\]\)|pathToFileURL\(process\.argv\[1\]' -- .bkit/templates/scripts scripts` prints nothing, so no template or own copy compares an unresolved `process.argv[1]`; each of the 17 start checks also resolves the script's own path, exactly as listed; no start check catches a failure of `fs.realpathSync`; the symlink tests call each script by full and by relative path, and each of the 17 also by full path with `--preserve-symlinks-main`, from a scratch folder so no script acts on this checkout (`bkit-harvest.mjs` under `tsx`); importing a script still runs no main part; `dogfood-templates.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` fails on a script that exits 0 without output, in a normal start or with `--preserve-symlinks-main`
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder` fails on a script that exits 0 without output, in a normal start or with `--preserve-symlinks-main`
    - `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `a start check that cannot resolve its path does not pass` fails on a script that runs or ends without the resolve error when `fs.realpathSync` throws for its called path

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Run each test file once in the changed-files gate
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: `related` writes a Vitest JSON report to a fresh temporary path, and `named` leaves out the files it shows as passed, only when `related` exited 0
  - **UPDATE:** `scripts/gate/bkit-gate-changed.mjs`: the same
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the three tests below, as new `test()` blocks
  - **UPDATE:** `docs/testing.md`: the `Changed files` bullet says `named` leaves out what a passing `related` run reported
  - **READ:** `runnerCommand` in `scripts/ci/bkit-test-file.mjs`: how the `named` batch starts Vitest
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a test that imports and names a changed file runs once; a failed `related` run, or a missing, empty, truncated or partial report, leaves every unreported file in `named`; no Vitest run starts with an empty file list; `node` and `bats` files are never left out; the `related` run keeps every reporter it has today (a `--reporter` argument replaces the configured ones, so the console and JUnit reporters are named too); the report is removed afterwards
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `a test reported by related is left out of named` fails on the second run of a test that imports and names a changed file, with the installed Vitest in a scratch repository
    - `scripts/gate/bkit-gate-changed.test.mjs` `the gate leaves out only what a passing related run reported` fails on a reported file running again in `named`; it also holds that an unreported file, a failed run and a missing, empty or truncated report keep their files in `named`
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate leaves out only what a passing related run reported` fails on a reported file running again in `named`; it holds the same cases for the template copy

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Keep spike code out of the slop and dead-code checks
  - **UPDATE:** `.bkit/templates/slop-scan.config.json`: ignore `docs/plans/**/spike/**`
  - **UPDATE:** `slop-scan.config.json`: the same
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: say to add the same folder to the dead-code tool's ignore list
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: the test below, in a block of its own
  - **READ:** `.bkit/authoring.md`: the sections its `Which Sections Apply` table lists for `.bkit/*.md`
  - **DONE WHEN:** probe code in a spike folder raises no slop finding; `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered the installed guide and `pnpm bkit check` reports no drift; `pnpm bkit:lint:prose` and `dogfood-templates.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `slop settings ignore the spike folder` fails on the missing pattern

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Let the upgrade replace the older wrapper
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: the `SHIPPED_AWAKE_HASHES` entry, exactly as listed under `Sensitive-file changes`
  - **CREATE:** `tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs`: byte for byte `git show v6.4.0:.bkit/templates/scripts/ci/bkit-test-awake.mjs`
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: the test below, beside the 6.1.1 one; it reads the fixture inside the test, so a missing file fails only this test
  - **UPDATE:** `docs/migrations.md`: the versions of the row `Machine-lock copies without the hold limit`, as listed
  - **UPDATE:** `dist/install/modules/core.js`: rebuilt by `pnpm build`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the SHA-256 of the fixture is the new entry; an unedited copy of that text becomes the current template, and an edited copy stays as it is; `pnpm build` leaves no further change in `dist/`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once` fails on the older wrapper staying in place

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Each template script with a start check runs its main part through a symlinked folder, also with `--preserve-symlinks-main` | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| Each of bkit's own scripts with a start check runs its main part through a symlinked folder, also with `--preserve-symlinks-main` | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| A start check that cannot resolve its path ends with an error | Unit | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | 1 |
| A test that both imports and names a changed file runs once, with the installed Vitest | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| Only a file that a passing `related` run reported is left out of `named`, in both gates | Unit | `scripts/gate/bkit-gate-changed.test.mjs` | 2 |
| The shipped slop settings ignore the spike folder | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 3 |
| The upgrade replaces an unedited 6.4.0 `bkit-test-awake.mjs` with the current template | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 4 |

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
