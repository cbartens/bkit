# Manager Check 1: The Red Tests of Test Round 2

The manager ordered this check on 2 January 2027. It is not a Step 12 result.

## The Test Rounds

- **Round 1** (attempt 1): every test passed. Only the `graph` stage was red, because the saved local graph was stale.
- **Round 2** (attempt 2) was cut off after an hour (exit 124) and has no verdict.
- **Round 3** (attempt 2 again) was stopped by the manager at about 08:25 UTC (exit 143) and has no verdict either. The engine's `test-run` row and `run-tests-2.md` say `FAIL` for it, but no test had failed. It is not a failure.

## Red Tests of Round 2

The 1-minute load was between 50 and 127 on 10 cores.

<!-- prettier-ignore -->
| File | Test | How it ended |
| --- | --- | --- |
| `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts` | `node — with no report path the test file is left as it was` | `AssertionError: expected 1 to be +0`. It runs `scripts/ci/bkit-test-awake.test.mjs`, where 2 of 42 tests failed: `nested shell cancellation preserves a nested machine-lock owner` (`the completed command must release its lock`, `null !== 0`) and `queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow` (an inner test `timed out after 2500ms`). |
| `.bkit/core/engine/commands/workflow/loops.test.ts` | `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff` | `git diff --name-only … did not finish within 25 ms (the running test's remaining time)` |
| `.bkit/core/engine/commands/workflow/loops.test.ts` | `latest matching repair supersedes a gate rerun in both build loops` | `git commit -qm initial plan did not finish within 533 ms (the running test's remaining time)` |
| `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | `isolates two overlapping executed gates sharing requested output paths` | `timed out waiting for …/sync/second-wrote` |
| `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | `keeps a queue-only contender from changing another gate's evidence` | `timed out waiting for …/sync/holder-wrote` |
| `.bkit/core/engine/commands/workflow/tests.test.ts` | `plan-check ignores a comment block in every container and hides no condition after it` | `git rev-parse --show-toplevel did not finish within 10 ms (the running test's remaining time)` |

Five of the six ended on a time limit. In the first one, one inner test ended on a time limit and the other on a failed assertion with no exit code.

## Results of the Single Runs

Each file ran alone and once with `pnpm bkit:test:file {file}`, from 08:45 UTC, then `pnpm bkit:graph:check` ran once. The commit was `1d0c07466`, and only run logs and ledger rows were uncommitted.

<!-- prettier-ignore -->
| Check | Result | Time (UTC) | 1-minute load at the start |
| --- | --- | --- | --- |
| `.bkit/core/engine/commands/workflow/loops.test.ts` | 35 passed, exit 0 | 08:45:10 to 08:47:40 | 22 |
| `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 54 passed, exit 0 | 08:47:54 to 08:53:14 | 56 |
| `.bkit/core/engine/commands/workflow/tests.test.ts` | 342 passed, exit 0 | 08:53:14 to 08:56:08 | 49 |
| `.bkit/core/engine/audits/repo/test-file-script.integration.test.ts` | 17 passed, exit 0 | 08:56:08 to 08:58:00 | 40 |
| `pnpm bkit:graph:check` | `docs/capabilities.md matches a rebuild at 1d0c07466`, exit 0 | 08:58:00 to 08:58:50 | not read |

None of the six tests was red again.
