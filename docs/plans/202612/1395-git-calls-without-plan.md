# Git calls without an output limit Implementation Plan

## Context

Six Git calls in bkit set no `maxBuffer`, so Node stops reading at 1 MiB and each caller can carry on with a cut list (issue #1395). The fix raises the limit on each call and makes an unreadable list lead to the safe answer.

## Narrative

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

## Success Criteria

- Each of the six calls sets an output limit well above 1 MiB. Engine code uses the existing `OUTPUT_LIMIT`.
- `isTrackedByGit` treats a failed Git call inside a Git repo as "tracked", so `.bkit/.env` is not loaded, and the warning says why.
- The gate script ends with an error when Git's list could not be read in full.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The folder is not a Git repo, or Git is not installed | `.bkit/.env` loads, as today |
| Git exits 0 and Node reports an error | Treated as a failure, not as a complete list |
| `git grep` finds nothing (exit 1) | No tests named, as today |

## Derived Test Matrix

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

The first five rows are the issue's. The other six tighten them: one per Success Criteria or Edge Cases line, or gate call, that the five do not reach.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| `review-findings.ts` and the guard hook's Git helper in `guardrails-context.js`: they already take the safe side on an error. | Exempt | None |
| A shared Git helper, and any Git call other than the six | Exempt: the run's scope is the smallest fix | A follow-up issue if one is wanted |
| `.bkit/core/engine/commands/workflow/worktrees.ts`, `workflows.ts` and every workflow or prompt file | Exempt: other builds hold them | Those builds |

## Breaking Changes & Naming Review

No new names, and nothing is removed. Two behaviours get stricter:

- The launchers ignore `.bkit/.env` when Git fails inside a repo, where they loaded it before.
- bkit's gate and the gate template fail when Git cannot give a file list in full, where they could pass before.

**Sensitive-file changes:** approved by the owner on 29 December 2026 with "Q6 A" (comment id 8186127472 on the managed run's parent issue). Nothing beyond these two rows.

- `scripts/gate/bkit-gate-changed.mjs`: the Git calls in `trackedFiles`, `testsNaming` and `hasDeletedCeilingPath` get a large output limit, and a cut-off list of files fails the check instead of passing.
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the Git call in `testsNaming` gets a large output limit, and a cut-off list of files fails the check instead of passing.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Sensitive files:** both `bkit-gate-changed.mjs` files are gate scripts, so changing them needs the owner's approval of the exact edit. Given with "Q6 A", listed above.
- **Assumption [check this first]:** the compliance grader stays fail-open (it logs and goes on) when `diffPaths` errors, because it is advisory and the smallest fix corrects the error answer in `launch.ts` and the gate only → if an empty list counts as unsafe there, `diffPaths` needs a different error answer and a test.
- **Assumption [check this first]:** "inside a Git repo" means the folder or a parent holds a `.git` entry, read from disk, because Git itself has just failed → if Git has to decide this, a repo Git refuses to open (for example, one owned by another user) would load `.bkit/.env`.

## Alternative Approaches & Recommendations

- **Smallest fix (taken):** "Set the limit on all six calls and correct the error answer in `launch.ts`. It leaves out a shared Git helper for every call." It gives up one central place that would stop a new call from repeating the fault. The gate scripts also get the safe answer on an error, which the third Success Criteria line asks for.
- **How it was found:** "A test with the same fault failed in CI on 29 December 2026, because the list of tracked files in this repo had grown past 1 MiB. A search for the same pattern found these calls. The effects come from reading the code; none was reproduced."
- **Reuse `runGit` from `lib.ts` (rejected):** it trims output, which would change the text `blobText` returns, and it strips inherited `GIT_*` variables, which these calls do not all do today. It is also the shared helper the run's scope leaves out.
- **Run the ceiling test instead of failing when the deleted-file list is cut (rejected):** the third Success Criteria line asks for an error.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § File placement | covered | None. No component or placement change. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack | partial | No rule on Git output limits. Evidence: `OUTPUT_LIMIT` in `lib.ts` and knowledge row `586-spawnsync-enobufs-can-report-exit-0`. No doc change. |
| Security | `docs/security.md` | yes | `docs/security.md` § `.bkit/.env` scope | partial | It does not say what happens when Git fails. Updated in TASK 1. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Where tests live, § Test first and the Changed files line | covered | The Changed files line gains the cut-list failure in TASK 4. |
| Data schema | `docs/data-schema.md` | no: no database or ledger change | none | none | None |
| Design | `docs/design.md` | no: no UI | none | none | None |
| Observability | `docs/observability.md` | no: one console warning, no log or telemetry change | none | none | None |
| Deployments | `docs/deployments.md` | no: no release or CI workflow change | none | none | None |
| Noise and setup | `docs/noise.md`, `docs/setup.md` | no: no signal or local-setup change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Read a large tracked-file list and take the safe answer on an error | `.bkit/core/engine/commands/launch.ts` | `grep -rn "OUTPUT_LIMIT\|maxBuffer"` over the engine and scripts; `docs/capabilities.md` (no row for Git calls); Node `spawnSync` `maxBuffer` built-in | `OUTPUT_LIMIT` in `lib.ts` covers the limit; `runGit` in `lib.ts` covers limit and error but trims and strips `GIT_*` | EXTEND | Pass `OUTPUT_LIMIT` and correct the error answer in the existing call |
| Read a large diff list | `.bkit/core/engine/commands/comply.ts` | Same search | `OUTPUT_LIMIT` | EXTEND | Pass `OUTPUT_LIMIT` to the existing `execFileSync` |
| Read a large recorded blob | `.bkit/core/engine/commands/workflow/test-identity.ts` | Same search; `grep -rn "blobText"` | `OUTPUT_LIMIT` | EXTEND | Pass `OUTPUT_LIMIT` and treat `res.error` as unreadable |
| Fail bkit's gate on an unreadable Git list | `scripts/gate/bkit-gate-changed.mjs` | Same search | Its own `maxBuffer` in `runStaticStage` | EXTEND | Set the limit and check `res.error` in the three existing calls |
| Fail the template gate on an unreadable Git list | `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` | Same search | Its own `maxBuffer` in `runStaticStage` | EXTEND | Set the limit and check `res.error` in `testsNaming` |
| Tell whether a folder is in a Git repo after Git failed | `.bkit/core/engine/commands/launch.ts` | `grep -rn` for `existsSync(... ".git")` and for repo-root or inside-repo functions | `detectNotGitRepo` in `checks/before/repo.ts` looks only in the folder itself and returns a finding | EXTEND | Look for `.git` in the folder and its parents inside `launch.ts` |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Output limit and safe answer on the six Git calls

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Make the launcher ignore `.bkit/.env` when Git cannot give the full `.bkit` listing inside a repo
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

- [x] **TASK 2:** Let `diffPaths` return a changed-file list over 1 MiB
  - **READ:** `OUTPUT_LIMIT` in `.bkit/core/engine/commands/lib.ts`: the limit to pass
  - **UPDATE:** `realGitAdapter` in `.bkit/core/engine/commands/comply.ts`: `diffPaths` passes `maxBuffer: OUTPUT_LIMIT`; its error handling stays
  - **UPDATE:** `.bkit/core/engine/commands/comply.integration.test.ts`: the test below, against real Git
  - **DONE WHEN:** the test below passes and `comply.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/comply.integration.test.ts` `realGitAdapter diffPaths returns a changed-file list over 1 MiB in full` fails on an empty list being returned

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Let `blobText` return a large blob in full, and null on any Git error
  - **READ:** `OUTPUT_LIMIT` in `.bkit/core/engine/commands/lib.ts`: the limit to pass
  - **UPDATE:** `blobText` in `.bkit/core/engine/commands/workflow/test-identity.ts`: pass `maxBuffer: OUTPUT_LIMIT`, and return null when `res.error` is set, whatever the status
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-identity.test.ts`: the two tests below; the second puts a `git` stand-in on `PATH` that ignores `TERM` and `PIPE`, writes more than `OUTPUT_LIMIT` and exits 0
  - **DONE WHEN:** the two tests below pass, and `pnpm build` has refreshed `dist/` for the engine files of TASKS 1 to 3
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `blobText returns a blob over 1 MiB in full` fails on the blob reading as null or cut
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `blobText returns null when git output is cut and git still exits 0` fails on the cut text being returned as the whole blob

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Fail bkit's changed-files gate when a Git list cannot be read in full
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

- [x] **TASK 5:** Fail the gate template's named stage when `git grep`'s list cannot be read in full
  - **UPDATE:** `testsNaming` in `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: set `maxBuffer: 64 * 1024 * 1024`; `res.error` returns null like any status other than 0 or 1, and the message uses the error's text when there is no stderr
  - **UPDATE:** `scripts/gate/bkit-gate-changed.test.mjs`: the test below, running a copy of the template in a temporary repo with a `git` stand-in that cuts the list and still exits 0
  - **DEPENDS ON:** 4
  - **DONE WHEN:** the test below and the rest of `scripts/gate/bkit-gate-changed.test.mjs` pass
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `the template gate fails its named stage when git grep's list of tests is cut` fails on every stage passing after a partial `git grep` list

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->
