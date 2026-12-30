# Brief: group 1 — Output limit and safe answer on the six Git calls (tests)

Plan: Git calls without an output limit Implementation Plan

## Why and what

### Context

Six Git calls in bkit set no `maxBuffer`, so Node stops reading at 1 MiB and each caller can carry on with a cut list (issue #1395). The fix raises the limit on each call and makes an unreadable list lead to the safe answer.

### Narrative

bkit asks Git for file lists in many places. Node stops reading a command's output at 1 MiB unless the call sets `maxBuffer`. Past that limit Node reports an error, but Git itself can still exit 0 and the list can be cut short.

**What happens:** six calls set no limit, and each one then carries on as if nothing had happened.

<!-- prettier-ignore -->
| Call | What a stopped call leads to |
| --- | --- |
| `isTrackedByGit` in `.bkit/core/engine/commands/launch.ts` | It answers "not tracked", so bkit loads a `.bkit/.env` that came with a cloned repo. Preventing that is the reason for this check. |
| `diffPaths` in `.bkit/core/engine/commands/comply.ts` | It logs the error and goes on with an empty list of changed files. |
| `trackedFiles` in `scripts/gate/bkit-gate-changed.mjs` | It checks only the exit status, so a cut list passes as complete. |
| `testsNaming` in `scripts/gate/bkit-gate-changed.mjs` and in `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | The same: tests that name a changed file can be missed. |
| `hasDeletedCeilingPath` in `scripts/gate/bkit-gate-changed.mjs` | A deleted file can be missed. |
| `blobText` in `.bkit/core/engine/commands/workflow/test-identity.ts` | A recorded test file over 1 MiB reads as missing or cut. |

**What should happen:** each call allows a large output, and an error leads to the safe answer.

**How likely it is:** rare. No call is known to be near the limit in this repo; the output of the first one is 71 KB, and the others were not measured. It takes a very large repo, or a cloned repo with an unusually large `.bkit` folder.

### Success Criteria

- Each of the six calls sets an output limit well above 1 MiB. Engine code uses the existing `OUTPUT_LIMIT`.
- `isTrackedByGit` treats a failed Git call inside a Git repo as "tracked", so `.bkit/.env` is not loaded, and the warning says why.
- The gate script ends with an error when Git's list could not be read in full.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `review-findings.ts` and the guard hook's Git helper in `guardrails-context.js`: they already take the safe side on an error. | Exempt | None |
| A shared Git helper, and any Git call other than the six | Exempt: the run's scope is the smallest fix | A follow-up issue if one is wanted |
| `.bkit/core/engine/commands/workflow/worktrees.ts`, `workflows.ts` and every workflow or prompt file | Exempt: other builds hold them | Those builds |

## Where it fits

- Group 1: Output limit and safe answer on the six Git calls — this group
  - TASK 1: Make the launcher ignore `.bkit/.env` when Git cannot give the full `.bkit` listing inside a repo — open
  - TASK 2: Let `diffPaths` return a changed-file list over 1 MiB — open
  - TASK 3: Let `blobText` return a large blob in full, and null on any Git error — open
  - TASK 4: Fail bkit's changed-files gate when a Git list cannot be read in full — open
  - TASK 5: Fail the gate template's named stage when `git grep`'s list cannot be read in full — open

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

- [ ] **TASK 1:** Make the launcher ignore `.bkit/.env` when Git cannot give the full `.bkit` listing inside a repo
  - **READ:** `OUTPUT_LIMIT` in `.bkit/core/engine/commands/lib.ts`: the limit to pass
  - **READ:** `.bkit/core/engine/commands/launch.test.ts`: its mocked `spawnSync` returns status 1 in a folder outside any repo, which must still load the file
  - **READ:** `docs/knowledge.jsonl`: row `586-spawnsync-enobufs-can-report-exit-0`, treat `res.error` as failure whatever the status says
  - **UPDATE:** `isTrackedByGit` in `.bkit/core/engine/commands/launch.ts`: pass `maxBuffer: OUTPUT_LIMIT`; a spawn error with code `ENOENT` (Git not installed) stays "not tracked"; any other error or non-zero exit counts as "tracked" when `repoRoot` or a parent holds a `.git` entry, else "not tracked"
  - **UPDATE:** `loadBkitEnv` in `.bkit/core/engine/commands/launch.ts`: for a failed Git call, warn that the file is ignored and name the cause (Node's error message, else the `git ls-files` exit status); keep the tracked-file warning as it is
  - **UPDATE:** `.bkit/core/engine/commands/launch.integration.test.ts`: the four tests below, against real Git
  - **UPDATE:** `docs/security.md`: § `.bkit/.env` scope also says the file is ignored when Git cannot be read inside a repo
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the **Binary override** line says the same, following `.bkit/authoring.md`
  - **UPDATE:** `.bkit/providers.md`: re-rendered with `pnpm tsx .bkit/core/engine/cli.ts upgrade`, never by hand, with the `.bkit/version` re-pin that goes with it
  - **DONE WHEN:** the four tests below pass, `launch.test.ts` passes unchanged, and the two docs and the `.bkit/providers.md` mirror say the new behaviour. The outside-repo and Git-not-installed tests guard current behaviour, so they pass before the code too and are logged `PASSES`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB` fails on the file being loaded because the cut listing reads as not tracked
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv loads .bkit/.env outside a Git repo` fails on the file being refused in a folder that is no Git repo
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv loads .bkit/.env in a repo when git is not installed` fails on the file being refused when the git program is missing
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo` fails on the file being loaded, with no warning, when the repo index is unreadable

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Let `diffPaths` return a changed-file list over 1 MiB
  - **READ:** `OUTPUT_LIMIT` in `.bkit/core/engine/commands/lib.ts`: the limit to pass
  - **UPDATE:** `realGitAdapter` in `.bkit/core/engine/commands/comply.ts`: `diffPaths` passes `maxBuffer: OUTPUT_LIMIT`; its error handling stays
  - **UPDATE:** `.bkit/core/engine/commands/comply.integration.test.ts`: the test below, against real Git
  - **DONE WHEN:** the test below passes and `comply.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/comply.integration.test.ts` `realGitAdapter diffPaths returns a changed-file list over 1 MiB in full` fails on an empty list being returned

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Let `blobText` return a large blob in full, and null on any Git error
  - **READ:** `OUTPUT_LIMIT` in `.bkit/core/engine/commands/lib.ts`: the limit to pass
  - **UPDATE:** `blobText` in `.bkit/core/engine/commands/workflow/test-identity.ts`: pass `maxBuffer: OUTPUT_LIMIT`, and return null when `res.error` is set, whatever the status
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-identity.test.ts`: the two tests below; the second puts a `git` stand-in on `PATH` that ignores `TERM` and `PIPE`, writes more than `OUTPUT_LIMIT` and exits 0
  - **DONE WHEN:** the two tests below pass, and `pnpm build` has refreshed `dist/` for the engine files of TASKS 1 to 3
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `blobText returns a blob over 1 MiB in full` fails on the blob reading as null or cut
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `blobText returns null when git output is cut and git still exits 0` fails on the cut text being returned as the whole blob

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Fail bkit's changed-files gate when a Git list cannot be read in full
  - **UPDATE:** `trackedFiles` in `scripts/gate/bkit-gate-changed.mjs`: set `maxBuffer: 64 * 1024 * 1024`; on `res.error` or a non-zero status, throw an error naming `git ls-files` and the cause
  - **UPDATE:** `hasDeletedCeilingPath` in `scripts/gate/bkit-gate-changed.mjs`: the same limit; on `res.error` or a non-zero status, throw an error naming `git diff` and the cause
  - **UPDATE:** `testsNaming` in `scripts/gate/bkit-gate-changed.mjs`: the same limit; `res.error` returns null like any status other than 0 or 1, and the message uses the error's text when there is no stderr
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the three tests below, each running the gate with a `git` stand-in that cuts one list and still exits 0, and asserting the output names that failed Git call
  - **UPDATE:** `docs/testing.md`: the **Changed files** line says a Git list that cannot be read in full fails the gate
  - **DONE WHEN:** `node --test scripts/gate/bkit-gate-changed.test.mjs` passes, and `git grep` exit 1 still names no tests
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the gate ends with an error when git's list of tracked files is cut` fails on the gate passing after a partial `git ls-files` list
    - `scripts/gate/bkit-gate-changed.test.mjs` `the gate ends with an error when git's list of deleted ceiling files is cut` fails on a partial `git diff` list passing with no Git error reported
    - `scripts/gate/bkit-gate-changed.test.mjs` `the gate fails its named stage when git grep's list of tests is cut` fails on every stage passing after a partial `git grep` list

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Fail the gate template's named stage when `git grep`'s list cannot be read in full
  - **UPDATE:** `testsNaming` in `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: set `maxBuffer: 64 * 1024 * 1024`; `res.error` returns null like any status other than 0 or 1, and the message uses the error's text when there is no stderr
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the test below, running a copy of the template in a temporary repo with a `git` stand-in that cuts the list and still exits 0
  - **DEPENDS ON:** 4
  - **DONE WHEN:** the test below and the rest of `scripts/gate/bkit-gate-changed.test.mjs` pass
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate fails its named stage when git grep's list of tests is cut` fails on every stage passing after a partial `git grep` list

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A repo whose `.bkit` listing is over 1 MiB and holds a tracked `.bkit/.env` does not get that file loaded | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| Outside a Git repo, `.bkit/.env` still loads | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| `diffPaths` returns a list over 1 MiB in full | integration | `.bkit/core/engine/commands/comply.integration.test.ts` | 2 |
| `blobText` returns a blob over 1 MiB in full | unit | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | 3 |
| The gate ends with an error when Git's list is cut | unit | `scripts/gate/bkit-gate-changed.test.mjs` | 4 |
| In a repo, with Git not installed, `.bkit/.env` still loads | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| A failed Git call inside a repo leaves `.bkit/.env` unloaded, and the warning says why | integration | `.bkit/core/engine/commands/launch.integration.test.ts` | 1 |
| `blobText` returns null when Git exits 0 and Node reports an error | unit | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | 3 |
| The gate ends with an error when the list of deleted ceiling files is cut | unit | `scripts/gate/bkit-gate-changed.test.mjs` | 4 |
| The gate ends with an error when the list of tests naming a changed file is cut | unit | `scripts/gate/bkit-gate-changed.test.mjs` | 4 |
| The template gate ends with an error when the list of tests naming a changed file is cut | unit | `scripts/gate/bkit-gate-changed.test.mjs` | 5 |

## Deviations

- **Merge dev:** run `git merge dev --no-edit` in the worktree once it exists, and again right before the Build Challenge step. If it conflicts, abort the merge and report. `dev` moved the rows of `.bkit/friction.jsonl` to the harvest store: after a merge that file may hold only rows your own branch added.
- **Allowed files:** the source files of the six calls in the issue's table; the five test files in its matrix; an installed or template copy that must stay the same as its source; `.bkit/version`; `dist/`, `CHANGELOG.md`, docs and ledger rows that a rule requires; the run's own plan files. Not `.bkit/core/engine/commands/workflow/worktrees.ts`, `workflows.ts`, any workflow or prompt file: other builds hold them.
- **`Removes:`** nothing.
- **Protected edits, approved by the owner on 29 December 2026 with "Q6 A"** (list: comment id 8186127472 on the managed run's parent issue): `scripts/gate/bkit-gate-changed.mjs` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`, so that a cut-off list of files fails the check instead of passing. Nothing beyond that. Name both files and that change under `Sensitive-file changes` in the plan, because the convert step tends to write `None`. If you need any other protected edit, report the file, the exact change and the reason.
- **Scope:** the smallest fix from the issue: a limit on each of the six calls (engine code uses the existing `OUTPUT_LIMIT`) and the safe answer on an error. No shared Git helper, no other call.
- **Ask rules on this host:** you run in bypass-permissions mode. bkit's guard refuses some commands once and lets the identical retry through; read the refusal first. Any other refusal is final: report it word for word, and never try the same thing another way. Claude Code also holds commands that it cannot read safely: use plain syntax that bash and zsh both read, no zsh-only expansions such as `${(f)x}` or `${x:A}`, and no `rm` with a variable in its path. Pass this on to every agent you start.
- **Forbidden, exactly:** `git push` (any form), `gh pr create`, `gh pr merge`, `git commit` on `dev` or `main`, `bkit workflows handover --push`, `git stash`, `git reset --hard`, `git clean`.
