Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1288-opencode-v2-plugins-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Fix OpenCode v2 read path, detached-daemon cwd and compaction re-arm | 5 | 9 | 9.3 |
| 2 | Keep new top-level names out of the OpenCode managed blocks | 2 | 2 | 2.7 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 1 |
| 2 | 1 | 1 | 1 |
| 3 | 1 | 4 | 1 |
| 4 | 1 | 0 | 0 |
| 5 | 1 | 1 | 1 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1288-opencode-v2-plugins-plan.md:326` TASK 7 takes over "skips tmp/ checklist and holds outside-repo write when process.cwd is outside the repo" in `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` from TASK 2 — the build records it failing again
