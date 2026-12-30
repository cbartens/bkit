Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1395-git-calls-without-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a tracked .bkit/.env when the .bkit listing is over 1 MiB" | red | passed |
| 1 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv loads .bkit/.env outside a Git repo" | passed-accepted | passed |
| 1 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv loads .bkit/.env in a repo when git is not installed" | passed-accepted | passed |
| 1 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env and says why when git cannot list .bkit in a repo" | red | passed |
| 2 | `.bkit/core/engine/commands/comply.integration.test.ts` "realGitAdapter diffPaths returns a changed-file list over 1 MiB in full" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "blobText returns a blob over 1 MiB in full" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "blobText returns null when git output is cut and git still exits 0" | red | passed |
| 4 | `scripts/gate/bkit-gate-changed.test.mjs` "the gate ends with an error when git's list of tracked files is cut" | red | passed |
| 4 | `scripts/gate/bkit-gate-changed.test.mjs` "the gate ends with an error when git's list of deleted ceiling files is cut" | red | passed |
| 4 | `scripts/gate/bkit-gate-changed.test.mjs` "the gate fails its named stage when git grep's list of tests is cut" | red | passed |
| 5 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate fails its named stage when git grep's list of tests is cut" | red | passed |

## Gaps

None.

## Already landed

- Task 1 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv loads .bkit/.env outside a Git repo" — passed at the group's red, and the tests step accepted it: guards current behaviour; isTrackedByGit in .bkit/core/engine/commands/launch.ts answers false on a non-zero git status; no red is due
- Task 1 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv loads .bkit/.env in a repo when git is not installed" — passed at the group's red, and the tests step accepted it: guards current behaviour; isTrackedByGit in .bkit/core/engine/commands/launch.ts answers false on a spawn error; no red is due
