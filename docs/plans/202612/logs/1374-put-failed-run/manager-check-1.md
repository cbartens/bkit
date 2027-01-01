# Manager-ordered check 1

- **Commit checked:** 51e61d471117e8af22b6f3bda561ea6f3d06e778
- **Base:** 7524db57f393f744cfc0b3918aed5bbfbf0fd268, the `dev` commit this branch merged
- **Node:** v24.24.0
- **Ordered by:** the manager, after the run closed. It is not a step of the run, and no status row records it.

## Gate

`pnpm bkit:gate:changed` ran once with the 236 files that differ from the base. It did not finish. The machine lock stopped it at the 3600-second limit with exit 124, during the second test stage. No test had failed by then.

<!-- prettier-ignore -->
| Part of the gate | Result | Where it ran |
| --- | --- | --- |
| Tests related to a changed file | 216 files, 12847 passed, 3 skipped | in the gate |
| Tests that name a changed file | 206 files: 170 passed in the gate or side by side; the other 36 passed by hand (1409 tests) | gate and by hand |
| Node tests | 4 files passed; `scripts/gate/bkit-gate-changed.test.mjs` needed the tests lock held (32 passed) | by hand |
| Shell tests | 27 passed | by hand |
| Types, lint, format, prose, slop, instructions, `bkit check`, graph, tables | passed | by hand |

Outside the tests lock, one test of `scripts/gate/bkit-gate-changed.test.mjs` failed in each run: the Vitest it starts gave up waiting for the lock after 60 seconds. It passes with the lock held, as the gate holds it.

## Side by side

15 test files passed together, 1771 tests: workflows, tests, plan blocks, loops, open decision, launch, instructions, docs and ledgers.

## Tests shown red

Each change was made in a throwaway clone and never committed.

<!-- prettier-ignore -->
| Change | Test that failed |
| --- | --- |
| The plan check reads the handovers | the three `takes no condition from a handover …` tests |
| A quoted handover heading is not marked | `still counts the conditions below a handover heading that a comment quotes` |
| Handover lines are removed, not emptied | `names the input's own line number for an unreadable line below a handover` |
| The plan comes before the handovers | `a build input keeps the earlier plan section and picks its own handover` |
| The environment is in the third place, or the setting is left out | `the listing for the shell starts no configured command` |

## Packed run

The package was packed from the commit above and installed in an empty repository. `bkit install`, `bkit upgrade`, `bkit check`, `workflows start`, `workflows fail`, `workflows handover` and `workflows input` all exited 0. The build input held one handover, word for word apart from the marked plan heading it quotes, and the plan as its last section. `tests plan-check` accepted the whole plan and refused one that had lost a condition.
